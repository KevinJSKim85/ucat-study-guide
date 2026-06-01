/*
 * mock.js — mock helpers: resolve a mock's ids to question objects, tally raw
 * marks per section, and build the estimated score report.
 *
 * The four sections run in the FIXED UCAT order VR -> DM -> QR -> SJ. Scoring is
 * delegated to UCATScoring (estimated 300-900 per cognitive section + estimated
 * SJ band). This module stays free of the page-flow wiring (that lives in
 * app.js); it provides the pure/resolution pieces so they are reusable + testable.
 *
 * No hard dependency beyond UCATScoring (+ UCATEngine._el for the report DOM).
 * Works over file://. Exposes window.UCATMock.
 */
(function (root) {
  "use strict";

  var SECTION_ORDER = ["VR", "DM", "QR", "SJ"];
  var CALC_SECTIONS = { DM: true, QR: true };

  var SECTION_NAMES = {
    VR: "Verbal Reasoning",
    DM: "Decision Making",
    QR: "Quantitative Reasoning",
    SJ: "Situational Judgement"
  };

  function E(tag, attrs, children) {
    if (root.UCATEngine && root.UCATEngine._el) return root.UCATEngine._el(tag, attrs, children);
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }

  /**
   * resolveMock — expand a mock's per-section id arrays into question objects
   * using window.UCAT_DATA. Returns { mock, sections:{VR:[q..],..}, passagesById,
   * scenariosById } or null if data is missing.
   */
  function resolveMock(mock) {
    var DATA = root.UCAT_DATA;
    if (!DATA || !mock) return null;
    var qById = {};
    (DATA.questions || []).forEach(function (q) { qById[q.id] = q; });
    var passagesById = {};
    (DATA.passages || []).forEach(function (p) { passagesById[p.id] = p; });
    var scenariosById = {};
    (DATA.scenarios || []).forEach(function (s) { scenariosById[s.id] = s; });

    var sections = {};
    SECTION_ORDER.forEach(function (code) {
      var ids = (mock.sections && mock.sections[code]) || [];
      sections[code] = ids.map(function (id) { return qById[id]; }).filter(Boolean);
    });

    return { mock: mock, sections: sections, passagesById: passagesById, scenariosById: scenariosById };
  }

  /**
   * sectionMax — sum of `marks` over a list of question objects (the raw maximum).
   */
  function sectionMax(questions) {
    return (questions || []).reduce(function (sum, q) {
      return sum + (typeof q.marks === "number" ? q.marks : 1);
    }, 0);
  }

  /**
   * tallyRaw — from a per-question earned-marks map, produce per-section
   * { earned, max } totals suitable for UCATScoring.scoreMock.
   * @param {Object} resolved  output of resolveMock
   * @param {Object} earnedById  questionId -> earned marks (missing = 0)
   */
  function tallyRaw(resolved, earnedById) {
    var raw = {};
    SECTION_ORDER.forEach(function (code) {
      var qs = resolved.sections[code] || [];
      var max = sectionMax(qs);
      var earned = qs.reduce(function (sum, q) {
        var e = earnedById[q.id];
        return sum + (typeof e === "number" ? e : 0);
      }, 0);
      raw[code] = { earned: earned, max: max };
    });
    return raw;
  }

  /**
   * buildScoreReport — DOM node summarising a completed mock as ESTIMATES.
   * @param {Object} report  output of UCATScoring.scoreMock(tallyRaw(...))
   */
  function buildScoreReport(report) {
    var wrap = E("section", { class: "score-report", "aria-label": "Estimated mock score report" }, [
      E("h2", { text: "Estimated score report" }),
      E("p", { class: "honesty-note small", text: "All figures below are ESTIMATES from a fixed approximation — UCAT does not publish its scaling. Use them to track progress only." })
    ]);

    var table = E("table", { class: "bands-table" });
    table.appendChild(E("caption", { text: "Per-section (estimated)" }));
    table.appendChild(E("thead", {}, [E("tr", {}, [
      E("th", { scope: "col", text: "Section" }),
      E("th", { scope: "col", text: "Raw marks" }),
      E("th", { scope: "col", text: "Estimated result" })
    ])]));
    var tb = E("tbody");
    SECTION_ORDER.forEach(function (code) {
      var ps = report.perSection[code];
      if (!ps) return;
      var resultText;
      if (code === "SJ") resultText = ps.bandLabel || "—";
      else resultText = (ps.scaledEst === null ? "—" : ps.scaledEst + " / 900 (est.)");
      tb.appendChild(E("tr", {}, [
        E("td", {}, [E("strong", { text: SECTION_NAMES[code] })]),
        E("td", { text: ps.earned + " / " + ps.max }),
        E("td", { text: resultText })
      ]));
    });
    table.appendChild(tb);
    wrap.appendChild(table);

    var totalText = report.totalScaledEst === null
      ? "Estimated cognitive total: — (no cognitive sections scored)."
      : "Estimated cognitive total: " + report.totalScaledEst + " / 2700" +
        (report.cognitivePresent.length < 3 ? " (partial — " + report.cognitivePresent.join(", ") + " only)." : ".");
    wrap.appendChild(E("p", { class: "score-headline", text: totalText }));

    if (report.sjBandEst !== null) {
      var note = (root.UCATScoring && root.UCATScoring.SJ_BAND_NOTES) ? root.UCATScoring.SJ_BAND_NOTES[report.sjBandEst] : "";
      wrap.appendChild(E("p", { class: "score-band", text: "Estimated SJ band: Band " + report.sjBandEst + ". " + (note || "") }));
    }
    return wrap;
  }

  root.UCATMock = {
    resolveMock: resolveMock,
    sectionMax: sectionMax,
    tallyRaw: tallyRaw,
    buildScoreReport: buildScoreReport,
    SECTION_ORDER: SECTION_ORDER,
    SECTION_NAMES: SECTION_NAMES,
    CALC_SECTIONS: CALC_SECTIONS
  };
})(typeof window !== "undefined" ? window : this);
