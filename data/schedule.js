/*
 * schedule.js — study-plan stub (Phase 0).
 *
 * A short, concrete week-by-week plan the Schedule view renders. Phase 1+ may
 * expand it; the seed proves the renderer and gives the learner a real starting
 * structure. Each entry: { week, theme, goals:[], focus:[] }.
 *
 * Delivery model: pushes into window.UCAT_DATA.schedule (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] schedule.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.schedule.push(
    {
      week: 1,
      theme: "Orientation & diagnostics",
      goals: [
        "Read the Reference scoring explainer and the 'no past papers' note.",
        "Sit the Diagnostic Mini-Mock to feel all four section timers."
      ],
      focus: ["VR", "DM", "QR", "SJ"]
    },
    {
      week: 2,
      theme: "Verbal Reasoning fundamentals",
      goals: [
        "Work the VR lesson and drill True/False/Can't Tell vs best-answer.",
        "Practise reading for structure under a 30-second-per-question pace."
      ],
      focus: ["VR"]
    },
    {
      week: 3,
      theme: "Decision Making fundamentals",
      goals: [
        "Drill syllogisms and interpreting-information (drag Yes/No) items.",
        "Get fluent with the on-screen calculator on Venn and probability items."
      ],
      focus: ["DM"]
    },
    {
      week: 4,
      theme: "Quantitative Reasoning fundamentals",
      goals: [
        "Drill data-table questions; always identify the base before a % change.",
        "Build speed on percentages, ratios, rates, and averages."
      ],
      focus: ["QR"]
    },
    {
      week: 5,
      theme: "Situational Judgement & full mocks",
      goals: [
        "Practise appropriateness, importance, and most/least items from principles.",
        "Sit timed mocks across all four sections and review every item."
      ],
      focus: ["SJ", "VR", "DM", "QR"]
    }
  );

})(typeof window !== "undefined" ? window : this);
