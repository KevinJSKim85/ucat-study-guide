#!/usr/bin/env node
/*
 * tools/validate.js — offline content validator for the UCAT study site.
 *
 * Runs under Node (`node tools/validate.js`) with NO dependencies. It loads the
 * engine loader and the data files into a minimal window shim, then validates
 * every object against data/SCHEMA.md.
 *
 * Checks (all must pass with 0 errors):
 *   1. Required fields per object shape (SCHEMA §4).
 *   2. Per-interaction invariants for every question (mcq / dragYesNo /
 *      ratingScale / mostLeast).
 *   3. Namespaced-ID format + correct section prefix (SCHEMA §3).
 *   4. type -> interaction mapping (SCHEMA §3).
 *   5. Global ID uniqueness across all buckets.
 *   6. Referential integrity: VR passageId, SJ scenarioId, every mock qid.
 *   7. Range checks: answerIndex, ratingKey, mostIndex/leastIndex, answerKey booleans.
 *   8. perOptionRationale.length === options.length on every MCQ.
 *   9. NUMERIC RECOMPUTE (SCHEMA §5.1): items carrying a `check` object have their
 *      answer independently recomputed; a mismatch FAILS.
 *  10. Labeling: every item's source === "Original — written to UCAT 2026 format".
 *  11. Mock counts: full-length check, skipped gracefully when sample:true.
 *
 * Usage:
 *   node tools/validate.js                 # validates the production manifest
 *   node tools/validate.js <file1> [file2] # validates the given data files
 *
 * Exit code 0 = pass, 1 = failures found.
 */
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.resolve(__dirname, "..");

/* --- contract constants (mirror data/SCHEMA.md) ------------------------- */
var SECTIONS = ["VR", "DM", "QR", "SJ"];
var INTERACTIONS = ["mcq", "dragYesNo", "ratingScale", "mostLeast"];
var SCALES = ["appropriateness", "importance"];
var SOURCE = "Original — written to UCAT 2026 format";

// type -> { section, interaction, options? } (options = exact MCQ option count)
var TYPE_SPEC = {
  tfct:          { section: "VR", interaction: "mcq", options: 3 },
  bestAnswer:    { section: "VR", interaction: "mcq", options: 4 },
  syllogism:     { section: "DM", interaction: "dragYesNo" },
  logicPuzzle:   { section: "DM", interaction: "mcq", options: 4 },
  venn:          { section: "DM", interaction: "mcq", options: 4 },
  probability:   { section: "DM", interaction: "mcq", options: 4 },
  evalArgument:  { section: "DM", interaction: "mcq", options: 4 },
  interpretInfo: { section: "DM", interaction: "dragYesNo" },
  qrData:        { section: "QR", interaction: "mcq", options: 5 },
  sjAppropriate: { section: "SJ", interaction: "ratingScale", scale: "appropriateness" },
  sjImportant:   { section: "SJ", interaction: "ratingScale", scale: "importance" },
  sjMostLeast:   { section: "SJ", interaction: "mostLeast" }
};

// Full-length section counts (mock count check, skipped for sample mocks).
var FULL_COUNTS = { VR: 44, DM: 35, QR: 36, SJ: 69 };

var ID_PATTERNS = {
  question: /^(vr|dm|qr|sj)-\d{4,}$/,
  passage: /^vr-p-\d{3,}$/,
  scenario: /^sj-s-\d{3,}$/,
  mock: /^mock-\d{2,}$/,
  lesson: /^lesson-(vr|dm|qr|sj)-[a-z0-9-]+$/
};

/* --- error collection -------------------------------------------------- */
var errors = [];
var warnings = [];
var mostIndexCounts = [0, 0, 0]; // counts for mostIndex 0, 1, 2
function err(id, msg) { errors.push((id ? "[" + id + "] " : "") + msg); }
function warn(msg) { warnings.push("WARNING: " + msg); }
function isNonEmptyString(v) { return typeof v === "string" && v.trim().length > 0; }
function isInt(v) { return typeof v === "number" && v % 1 === 0; }

/* --- tiny arithmetic evaluator (no eval) ------------------------------- *
 * Shunting-yard over + - * / ( ) and decimal literals, then RPN evaluation.
 * Only these tokens are allowed; anything else throws (caught by the caller).
 */
function evalExpr(expr) {
  if (!/^[0-9+\-*/(). ]+$/.test(expr)) throw new Error("illegal characters in expr");
  var tokens = expr.match(/\d+\.\d+|\d+|[+\-*/()]/g);
  if (!tokens) throw new Error("no tokens");
  var prec = { "+": 1, "-": 1, "*": 2, "/": 2 };
  var out = [], ops = [];
  tokens.forEach(function (tk) {
    if (/^\d/.test(tk)) out.push(parseFloat(tk));
    else if (tk === "(") ops.push(tk);
    else if (tk === ")") {
      while (ops.length && ops[ops.length - 1] !== "(") out.push(ops.pop());
      if (!ops.length) throw new Error("mismatched )");
      ops.pop();
    } else {
      while (ops.length && ops[ops.length - 1] !== "(" && prec[ops[ops.length - 1]] >= prec[tk]) out.push(ops.pop());
      ops.push(tk);
    }
  });
  while (ops.length) { var o = ops.pop(); if (o === "(") throw new Error("mismatched ("); out.push(o); }
  var st = [];
  out.forEach(function (t) {
    if (typeof t === "number") st.push(t);
    else {
      var b = st.pop(), a = st.pop();
      if (a === undefined || b === undefined) throw new Error("bad RPN");
      st.push(t === "+" ? a + b : t === "-" ? a - b : t === "*" ? a * b : (b === 0 ? NaN : a / b));
    }
  });
  if (st.length !== 1) throw new Error("bad expression");
  return st[0];
}

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }

/* --- option canonicalization for distinctness check -------------------- *
 * Returns a canonical string for comparison purposes:
 *   - Fraction "a/b" → reduced to lowest terms, e.g. "2/8" → "1/4"
 *   - Numeric string (after stripping thousands separators, units, %, £$€, whitespace)
 *     → parsed as float, returned as a normalised string so "50.0" == "50"
 *   - Plain text → trimmed string (no numeric parse)
 * Returns null if the value is not parseable as a number/fraction (plain text).
 */
function canonicaliseOption(raw) {
  var s = String(raw).trim();
  // Strip thousands separators and currency symbols for numeric testing
  var stripped = s.replace(/,/g, "").replace(/^[£$€]\s?/, "").replace(/%$/, "").trim();
  // Fraction detection: digits/digits (allow optional sign, spaces around /)
  var fracMatch = stripped.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (fracMatch) {
    var num = parseInt(fracMatch[1], 10);
    var den = parseInt(fracMatch[2], 10);
    if (den === 0) return s; // degenerate; treat as plain text
    var g = gcd(Math.abs(num), den);
    return (num / g) + "/" + (den / g);
  }
  // Numeric detection
  var n = parseFloat(stripped);
  if (!isNaN(n) && stripped !== "") {
    // normalise: remove trailing zeros after decimal
    return String(n);
  }
  // Plain text — return trimmed for comparison
  return null; // signal: compare as trimmed string instead
}

/* --- CHECK (a): inter-option distinctness (hard error) ----------------- */
function checkOptionDistinctness(q) {
  if (!Array.isArray(q.options) || q.options.length < 2) return;
  var seen = {}; // canonical value -> first option index
  for (var i = 0; i < q.options.length; i++) {
    var raw = q.options[i];
    var canon = canonicaliseOption(raw);
    // For plain text options, fall back to trimmed string comparison
    var key = (canon !== null) ? ("NUM:" + canon) : ("TXT:" + String(raw).trim());
    if (seen.hasOwnProperty(key)) {
      err(q.id, "DISTINCTNESS: options[" + seen[key] + "] '" + q.options[seen[key]] +
          "' and options[" + i + "] '" + raw +
          "' are equal in value (canonical: '" + (canon !== null ? canon : String(raw).trim()) + "')");
    } else {
      seen[key] = i;
    }
  }
}

/* --- CHECK (c): VR bestAnswer worked-solution label -------------------- */
// Conservative regex: matches "Option X is correct", "Option X is the answer",
// "Option X." at end of sentence, or "the answer is Option X".
var VR_LABEL_RE = /\bOption\s+([A-E])\b(?:\s+is\s+(?:correct|the\s+answer|the\s+correct\s+answer)|\s+restates|\s+states|\s+captures|\s+matches|\s+names|\s+describes|\s+mirrors|\s+gathers|\.)/i;
// We use a stricter pattern that only fires on a definitive answer claim:
var VR_ANSWER_CLAIM_RE = /(?:the\s+(?:correct\s+)?answer\s+is\s+Option\s+([A-E]))|(?:\bOption\s+([A-E])\s+is\s+(?:correct|the\s+(?:correct\s+)?answer))/i;
function checkVrLabel(q) {
  if (q.type !== "bestAnswer" || q.section !== "VR") return;
  if (!isNonEmptyString(q.workedSolution)) return;
  var m = VR_ANSWER_CLAIM_RE.exec(q.workedSolution);
  if (!m) return;
  var letter = (m[1] || m[2]).toUpperCase();
  var expected = ["A", "B", "C", "D", "E"].indexOf(letter); // 0-based
  if (expected === -1) return;
  if (q.answerIndex !== expected) {
    err(q.id, "VR-LABEL: workedSolution claims 'Option " + letter + "' but answerIndex=" +
        q.answerIndex + " (" + ["A","B","C","D","E"][q.answerIndex] + ")");
  }
}

// Strip a trailing ".0"/".00" so "50.0" -> "50" to match clean option text.
function trimZeros(s) { return s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1"); }

// Format a recomputed numeric value per the check.format token.
function formatValue(value, format) {
  switch (format) {
    case "int": return String(Math.round(value));
    case "round1": return trimZeros(value.toFixed(1));
    case "round2": return trimZeros(value.toFixed(2));
    case "money2": return value.toFixed(2);
    case "percent1": return trimZeros(value.toFixed(1)) + "%";
    case "raw": return String(value);
    default: return String(value);
  }
}

// Compute the expected option text for a `check` object.
function expectedFromCheck(check) {
  if (check.kind === "fraction") {
    var g = gcd(check.num, check.den);
    return (check.num / g) + "/" + (check.den / g);
  }
  // kind === "expr"
  var v = evalExpr(check.expr);
  if (!isFinite(v)) throw new Error("non-finite result");
  return formatValue(v, check.format || "raw");
}

// Does the stored option text match the expected? Tolerates a leading currency
// symbol (money2), surrounding spaces, and thousands separators in the option
// (UCAT data tables group digits, e.g. "11,000") by comparing comma-stripped forms.
function optionMatches(optionText, expected, format) {
  var got = String(optionText).trim();
  if (got === expected) return true;
  if (format === "money2") {
    var stripped = got.replace(/^[£$€]\s?/, "");
    if (stripped === expected) return true;
    got = stripped;
  }
  // Strip thousands separators from BOTH sides for numeric comparison.
  var gotNum = got.replace(/,/g, "");
  var expNum = String(expected).replace(/,/g, "");
  if (gotNum === expNum) return true;
  return false;
}

/* --- load loader.js + data files into a sandbox ------------------------ */
function loadData(dataFiles) {
  var consoleErrors = [];
  var sandbox = {
    window: {},
    console: {
      error: function () { consoleErrors.push(Array.prototype.join.call(arguments, " ")); },
      warn: function () {}, log: function () {}
    }
  };
  sandbox.window.console = sandbox.console;
  sandbox.self = sandbox.window;
  var context = vm.createContext(sandbox);

  var loaderPath = path.join(ROOT, "assets/js/engine/loader.js");
  if (!fs.existsSync(loaderPath)) { err(null, "loader.js not found at " + loaderPath); return null; }
  vm.runInContext(fs.readFileSync(loaderPath, "utf8"), context, { filename: loaderPath });

  dataFiles.forEach(function (f) {
    var p = path.isAbsolute(f) ? f : path.join(ROOT, f);
    if (!fs.existsSync(p)) { err(null, "data file not found: " + p); return; }
    vm.runInContext(fs.readFileSync(p, "utf8"), context, { filename: p });
  });

  return { data: sandbox.window.UCAT_DATA, consoleErrors: consoleErrors };
}

/* --- per-object validators --------------------------------------------- */
function checkPassage(p) {
  if (!p || typeof p !== "object") return err(null, "passage is not an object");
  if (!ID_PATTERNS.passage.test(p.id)) err(p.id, "passage id does not match vr-p-NNN");
  if (!isNonEmptyString(p.title)) err(p.id, "passage missing title");
  if (!isNonEmptyString(p.body)) err(p.id, "passage missing body");
  if (p.source !== SOURCE) err(p.id, "passage.source must be the canonical source string");
}

function checkScenario(s) {
  if (!s || typeof s !== "object") return err(null, "scenario is not an object");
  if (!ID_PATTERNS.scenario.test(s.id)) err(s.id, "scenario id does not match sj-s-NNN");
  if (!isNonEmptyString(s.context)) err(s.id, "scenario missing context");
  if (s.source !== SOURCE) err(s.id, "scenario.source must be the canonical source string");
}

function checkLesson(l) {
  if (!l || typeof l !== "object") return err(null, "lesson is not an object");
  if (!ID_PATTERNS.lesson.test(l.id)) err(l.id, "lesson id does not match lesson-<sec>-<slug>");
  if (SECTIONS.indexOf(l.section) === -1) err(l.id, "lesson.section invalid: " + l.section);
  // id prefix must match section
  var pre = (l.id.split("-")[1] || "").toUpperCase();
  if (pre !== l.section) err(l.id, "lesson id section prefix (" + pre + ") != section (" + l.section + ")");
  if (!isNonEmptyString(l.title)) err(l.id, "lesson missing title");
  if (!isNonEmptyString(l.html)) err(l.id, "lesson missing html");
  if (!Array.isArray(l.skillTags) || !l.skillTags.length || !l.skillTags.every(isNonEmptyString)) {
    err(l.id, "lesson.skillTags must be a non-empty string array");
  }
}

function checkQuestion(q, passageIds, scenarioIds) {
  if (!q || typeof q !== "object") return err(null, "question is not an object");
  if (!ID_PATTERNS.question.test(q.id)) { err(q.id, "question id does not match <sec>-NNNN"); return; }
  if (SECTIONS.indexOf(q.section) === -1) err(q.id, "question.section invalid: " + q.section);
  if (INTERACTIONS.indexOf(q.interaction) === -1) err(q.id, "question.interaction invalid: " + q.interaction);

  var spec = TYPE_SPEC[q.type];
  if (!spec) { err(q.id, "question.type invalid: " + q.type); return; }

  // section prefix in id must match section
  var pre = (q.id.split("-")[0] || "").toUpperCase();
  if (pre !== q.section) err(q.id, "id prefix (" + pre + ") != section (" + q.section + ")");
  // type's canonical section + interaction must match the item
  if (spec.section !== q.section) err(q.id, "type " + q.type + " belongs to section " + spec.section + ", not " + q.section);
  if (spec.interaction !== q.interaction) err(q.id, "type " + q.type + " requires interaction " + spec.interaction + ", got " + q.interaction);
  if (spec.scale && q.scale !== spec.scale) err(q.id, "type " + q.type + " requires scale " + spec.scale + ", got " + q.scale);

  if (!isNonEmptyString(q.stem)) err(q.id, "question missing stem");
  if (!isNonEmptyString(q.workedSolution)) err(q.id, "question missing workedSolution");
  if (["easy", "medium", "hard"].indexOf(q.difficulty) === -1) err(q.id, "difficulty invalid: " + q.difficulty);
  if (q.source !== SOURCE) err(q.id, "question.source must be the canonical source string");

  // referential integrity for VR / SJ
  if (q.section === "VR") {
    if (!isNonEmptyString(q.passageId)) err(q.id, "VR item missing passageId");
    else if (passageIds.indexOf(q.passageId) === -1) err(q.id, "passageId does not resolve: " + q.passageId);
  }
  if (q.section === "SJ") {
    if (!isNonEmptyString(q.scenarioId)) err(q.id, "SJ item missing scenarioId");
    else if (scenarioIds.indexOf(q.scenarioId) === -1) err(q.id, "scenarioId does not resolve: " + q.scenarioId);
  }

  // per-interaction invariants
  if (q.interaction === "mcq") checkMcq(q, spec);
  else if (q.interaction === "dragYesNo") checkDragYesNo(q);
  else if (q.interaction === "ratingScale") checkRatingScale(q);
  else if (q.interaction === "mostLeast") checkMostLeast(q);
}

function checkMcq(q, spec) {
  if (!Array.isArray(q.options) || !q.options.every(isNonEmptyString)) {
    return err(q.id, "mcq must have a non-empty options array of strings");
  }
  if (spec.options && q.options.length !== spec.options) {
    err(q.id, "type " + q.type + " requires exactly " + spec.options + " options, got " + q.options.length);
  }
  if (!isInt(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= q.options.length) {
    err(q.id, "answerIndex must be an integer within options range");
  }
  if (!Array.isArray(q.perOptionRationale) || q.perOptionRationale.length !== q.options.length || !q.perOptionRationale.every(isNonEmptyString)) {
    err(q.id, "perOptionRationale must have exactly options.length non-empty entries");
  }
  if (q.marks !== 1) err(q.id, "mcq marks must be 1");

  // (a) inter-option distinctness
  checkOptionDistinctness(q);

  // (c) VR bestAnswer label check
  checkVrLabel(q);

  // numeric recompute (if a check is declared)
  if (q.check) recompute(q);
}

function checkDragYesNo(q) {
  if (!Array.isArray(q.statements) || !q.statements.length || q.statements.length > 5 || !q.statements.every(isNonEmptyString)) {
    err(q.id, "dragYesNo statements must be 1..5 non-empty strings");
  }
  if (!Array.isArray(q.answerKey) || q.answerKey.length !== (q.statements || []).length || !q.answerKey.every(function (b) { return typeof b === "boolean"; })) {
    err(q.id, "dragYesNo answerKey must be booleans parallel to statements");
  }
  if (q.marks !== 2) err(q.id, "dragYesNo marks must be 2");
}

function checkRatingScale(q) {
  if (!Array.isArray(q.items) || !q.items.length || !q.items.every(isNonEmptyString)) {
    err(q.id, "ratingScale items must be a non-empty string array");
  }
  if (SCALES.indexOf(q.scale) === -1) err(q.id, "ratingScale scale invalid: " + q.scale);
  if (!Array.isArray(q.ratingKey) || q.ratingKey.length !== (q.items || []).length) {
    err(q.id, "ratingKey must be parallel to items");
  } else if (!q.ratingKey.every(function (n) { return isInt(n) && n >= 0 && n <= 3; })) {
    err(q.id, "ratingKey entries must be integers 0..3");
  }
  if (q.marks !== 1) err(q.id, "ratingScale marks must be 1");
}

function checkMostLeast(q) {
  if (!Array.isArray(q.options) || q.options.length !== 3 || !q.options.every(isNonEmptyString)) {
    err(q.id, "mostLeast must have exactly 3 non-empty options");
  }
  if (!isInt(q.mostIndex) || q.mostIndex < 0 || q.mostIndex > 2) err(q.id, "mostIndex must be an integer 0..2");
  else mostIndexCounts[q.mostIndex]++; // (b) collect for position-bias check
  if (!isInt(q.leastIndex) || q.leastIndex < 0 || q.leastIndex > 2) err(q.id, "leastIndex must be an integer 0..2");
  if (q.mostIndex === q.leastIndex) err(q.id, "mostIndex and leastIndex must differ");
  if (q.marks !== 1) err(q.id, "mostLeast marks must be 1");
}

// RECOMPUTE: independently evaluate q.check and assert options[answerIndex] matches.
function recompute(q) {
  var c = q.check;
  if (c.kind !== "expr" && c.kind !== "fraction") { err(q.id, "check.kind must be 'expr' or 'fraction'"); return; }
  var expected;
  try { expected = expectedFromCheck(c); }
  catch (e) { err(q.id, "check failed to evaluate: " + e.message); return; }
  var got = q.options[q.answerIndex];
  if (got === undefined) { err(q.id, "answerIndex out of range for recompute"); return; }
  if (!optionMatches(got, expected, c.format)) {
    err(q.id, "RECOMPUTE mismatch: computed '" + expected + "' but options[" + q.answerIndex + "] = '" + got + "'");
  }
}

function checkMock(m, questionsBySection) {
  if (!m || typeof m !== "object") return err(null, "mock is not an object");
  if (!ID_PATTERNS.mock.test(m.id)) err(m.id, "mock id does not match mock-NN");
  if (!isNonEmptyString(m.name)) err(m.id, "mock missing name");
  if (!m.sections || typeof m.sections !== "object") return err(m.id, "mock.sections missing");

  SECTIONS.forEach(function (code) {
    var ids = m.sections[code];
    if (!Array.isArray(ids)) { err(m.id, "mock.sections." + code + " must be an array"); return; }
    var bySec = questionsBySection[code] || {};
    ids.forEach(function (qid) {
      if (!bySec[qid]) err(m.id, "sections." + code + " id does not resolve to a " + code + " question: " + qid);
    });
    if (m.sample !== true && ids.length !== FULL_COUNTS[code]) {
      err(m.id, "full mock section " + code + " must have " + FULL_COUNTS[code] + " questions (got " + ids.length + ")");
    }
  });
  if (m.sample === true) {
    console.log("  note: " + m.id + " is sample:true -> full-length count checks skipped gracefully");
  }
}

/* --- global uniqueness ------------------------------------------------- */
function checkGlobalUniqueness(data) {
  var seen = {};
  var buckets = ["passages", "questions", "scenarios", "mocks", "lessons"];
  buckets.forEach(function (b) {
    (data[b] || []).forEach(function (o) {
      if (!o || typeof o.id === "undefined") return;
      if (seen[o.id]) err(o.id, "duplicate id (also in bucket '" + seen[o.id] + "'); ids must be globally unique");
      else seen[o.id] = b;
    });
  });
}

/* --- main -------------------------------------------------------------- */
function main() {
  var args = process.argv.slice(2);
  var productionFiles = require(path.join(ROOT, "data/manifest.js"));
  var dataFiles = args.length ? args : productionFiles;

  console.log("UCAT content validator");
  console.log("======================");
  console.log("Loading: " + dataFiles.join(", "));

  var loaded = loadData(dataFiles);
  if (!loaded || !loaded.data) { err(null, "window.UCAT_DATA was not initialised (loader.js failure?)"); return report(); }
  var data = loaded.data;

  if (loaded.consoleErrors.length) {
    loaded.consoleErrors.forEach(function (m) { err(null, "loader console.error: " + m); });
  }

  var passageIds = (data.passages || []).map(function (p) { return p.id; });
  var scenarioIds = (data.scenarios || []).map(function (s) { return s.id; });

  // index questions by section for mock resolution
  var questionsBySection = {};
  SECTIONS.forEach(function (c) { questionsBySection[c] = {}; });
  (data.questions || []).forEach(function (q) {
    if (questionsBySection[q.section]) questionsBySection[q.section][q.id] = q;
  });

  (data.passages || []).forEach(checkPassage);
  (data.scenarios || []).forEach(checkScenario);
  (data.questions || []).forEach(function (q) { checkQuestion(q, passageIds, scenarioIds); });
  (data.lessons || []).forEach(checkLesson);
  (data.mocks || []).forEach(function (m) { checkMock(m, questionsBySection); });
  checkGlobalUniqueness(data);

  // (b) mostLeast position-bias check (warning only)
  var totalMostLeast = mostIndexCounts[0] + mostIndexCounts[1] + mostIndexCounts[2];
  if (totalMostLeast > 0) {
    for (var mi = 0; mi <= 2; mi++) {
      if (mostIndexCounts[mi] / totalMostLeast > 0.50) {
        warn("mostLeast position bias: mostIndex=" + mi + " appears in " +
             mostIndexCounts[mi] + "/" + totalMostLeast + " items (" +
             (mostIndexCounts[mi] / totalMostLeast * 100).toFixed(1) + "%) — exceeds 50%");
      }
    }
  }

  var counts = {
    passages: (data.passages || []).length,
    questions: (data.questions || []).length,
    scenarios: (data.scenarios || []).length,
    mocks: (data.mocks || []).length,
    lessons: (data.lessons || []).length,
    schedule: (data.schedule || []).length,
    glossary: (data.glossary || []).length,
    faq: (data.faq || []).length
  };
  // section breakdown
  var bySec = { VR: 0, DM: 0, QR: 0, SJ: 0 };
  (data.questions || []).forEach(function (q) { if (bySec[q.section] !== undefined) bySec[q.section]++; });
  report(counts, bySec);
}

function report(counts, bySec) {
  console.log("");
  if (counts) {
    console.log("Bucket counts:");
    Object.keys(counts).forEach(function (k) { console.log("  " + k + ": " + counts[k]); });
    if (bySec) console.log("  questions by section: VR " + bySec.VR + " · DM " + bySec.DM + " · QR " + bySec.QR + " · SJ " + bySec.SJ);
    console.log("");
  }
  if (warnings.length > 0) {
    warnings.forEach(function (w) { console.log("  " + w); });
    console.log("");
  }
  if (errors.length === 0) {
    console.log("RESULT: PASS — 0 errors" + (warnings.length ? ", " + warnings.length + " warning(s)." : "."));
    process.exit(0);
  } else {
    console.log("RESULT: FAIL — " + errors.length + " error(s):");
    errors.forEach(function (e) { console.log("  - " + e); });
    process.exit(1);
  }
}

main();
