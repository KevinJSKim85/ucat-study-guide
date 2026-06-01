/*
 * lessons.js — SEED lesson stubs (Phase 0): one per UCAT section.
 *
 * Each lesson is a short orientation to its section that the Learn view renders
 * as HTML. Phase 1–3 expand these into full skill lessons (see the plan doc).
 *
 * Lesson shape (SCHEMA §4.6): { id, section, title, html, skillTags:[] }.
 * Delivery model: pushes into window.UCAT_DATA.lessons (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] lessons.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.lessons.push(
    {
      id: "lesson-vr-overview",
      section: "VR",
      title: "Verbal Reasoning — orientation",
      html:
        "<p><strong>Verbal Reasoning</strong> gives you 44 questions in 22 minutes — " +
        "roughly 30 seconds each — across reading passages. There is no calculator " +
        "and no outside knowledge: every answer is decided by the text in front of " +
        "you.</p>" +
        "<p>Two question styles appear in this seed build:</p>" +
        "<ul>" +
        "<li><strong>True / False / Can't Tell</strong> — judge a statement against " +
        "the passage. Choose <em>Can't Tell</em> only when the passage neither " +
        "confirms nor contradicts the statement.</li>" +
        "<li><strong>Best-answer</strong> — pick the option best supported by the " +
        "passage (main idea, inference, author's view).</li>" +
        "</ul>" +
        "<p><strong>Pace tip:</strong> skim the passage for structure first, then " +
        "let each question send you back to the exact sentence that settles it.</p>",
      skillTags: ["tfct", "bestAnswer", "skimming", "pacing"]
    },
    {
      id: "lesson-dm-overview",
      section: "DM",
      title: "Decision Making — orientation",
      html:
        "<p><strong>Decision Making</strong> gives you 35 questions in 37 minutes and " +
        "<em>does</em> provide an on-screen calculator. Question formats include " +
        "syllogisms, logic puzzles, Venn/set problems, probability, evaluating " +
        "arguments, and interpreting information.</p>" +
        "<p>Some items are <strong>drag Yes/No</strong>: you judge several statements " +
        "and these score up to <strong>2 marks</strong> (1 for a partially correct " +
        "set). The rest are standard 4-option multiple choice.</p>" +
        "<p><strong>Tip:</strong> for syllogisms, accept a conclusion only if it must " +
        "be true given the statements — not merely if it could be true.</p>",
      skillTags: ["syllogism", "logicPuzzle", "venn", "probability", "evalArgument", "interpretInfo"]
    },
    {
      id: "lesson-qr-overview",
      section: "QR",
      title: "Quantitative Reasoning — orientation",
      html:
        "<p><strong>Quantitative Reasoning</strong> gives you 36 questions in 26 " +
        "minutes with an on-screen calculator. Questions are data-driven: tables, " +
        "charts, and short scenarios. <strong>QR multiple-choice items have 5 " +
        "options.</strong></p>" +
        "<p>The maths is GCSE-level — percentages, ratios, rates, averages — but the " +
        "pressure is time and careful reading of the data. There is no negative " +
        "marking, so never leave a question blank.</p>" +
        "<p><strong>Tip:</strong> identify the base value before computing any " +
        "percentage change; mixing up the base is the most common error.</p>",
      skillTags: ["qrData", "percentages", "averages", "rates"]
    },
    {
      id: "lesson-sj-overview",
      section: "SJ",
      title: "Situational Judgement — orientation",
      html:
        "<p><strong>Situational Judgement</strong> gives you 69 questions in 26 " +
        "minutes. It is reported as a <strong>Band (1–4)</strong>, separately from " +
        "the scaled cognitive sections, and there is no calculator.</p>" +
        "<p>You rate responses or considerations on a fixed 4-point scale " +
        "(appropriateness or importance), or pick the most and least appropriate " +
        "actions. Adjacent answers earn partial credit, so a near-miss still scores.</p>" +
        "<p><strong>Tip:</strong> reason from professional principles — patient " +
        "safety, honesty, confidentiality, and respect — rather than from what feels " +
        "personally convenient.</p>",
      skillTags: ["sjAppropriate", "sjImportant", "sjMostLeast", "ethics", "professionalism"]
    }
  );

})(typeof window !== "undefined" ? window : this);
