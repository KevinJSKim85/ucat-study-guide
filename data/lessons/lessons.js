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
  );

})(typeof window !== "undefined" ? window : this);
