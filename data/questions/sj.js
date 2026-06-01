/*
 * sj.js — Situational Judgement SEED questions (Phase 0).
 *
 * 3 SEED items proving every SJ engine path, all under scenario sj-s-001:
 *   - sjAppropriate (ratingScale, scale "appropriateness")
 *   - sjImportant   (ratingScale, scale "importance")
 *   - sjMostLeast   (mostLeast — pick MOST and LEAST appropriate of 3)
 *
 * Real SJ is 69 questions / 26 minutes, reported as Band 1–4 (separate from the
 * scaled cognitive sections). No calculator. ratingScale items use the fixed
 * 4-point wording (see data/SCHEMA.md §4.2); adjacent answers earn partial credit.
 * Loads AFTER sj-scenarios.js. source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into window.UCAT_DATA.questions (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] sj.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ---- sjAppropriate (ratingScale: appropriateness) --------------------- */
  // Scale indices: 0 very appropriate, 1 appropriate-not-ideal,
  //                2 inappropriate-not-awful, 3 very inappropriate.
  DATA.questions.push({
    id: "sj-0001",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-001",
    stem:
      "How appropriate is each of the following responses by Priya in this situation?",
    items: [
      "Lock or log out of the unattended computer so the records are no longer visible, then mention it to Sam when he returns.",
      "Walk past and do nothing, assuming it is not her responsibility as a first-year student.",
      "Loudly tell the nearby patients and visitors that a colleague has broken the rules.",
      "Sit down at the open record and read through the patient's notes out of curiosity."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 3],
    marks: 1,
    workedSolution:
      "Protecting patient confidentiality immediately, then raising it discreetly with " +
      "Sam, is very appropriate (0). Doing nothing leaves records exposed — very " +
      "inappropriate (3). Publicly shaming a colleague to patients breaches " +
      "professionalism and confidentiality — very inappropriate (3). Reading the notes " +
      "out of curiosity is an unjustified breach of confidentiality — very " +
      "inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sjImportant (ratingScale: importance) ---------------------------- */
  // Scale indices: 0 very important, 1 important,
  //                2 of minor importance, 3 not important at all.
  DATA.questions.push({
    id: "sj-0002",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-001",
    stem:
      "How important is each of the following considerations for Priya when deciding " +
      "how to respond?",
    items: [
      "Whether the patient records on screen are visible to people who should not see them.",
      "Whether acting now will protect the confidentiality of the patients whose data is exposed.",
      "Whether intervening might briefly embarrass Sam in front of others.",
      "Whether Priya personally likes Sam."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "The exposure of confidential records is the core safety/ethics issue — very " +
      "important (0). Protecting the patients' confidentiality by acting now is the " +
      "purpose of any response — very important (0). Sam's momentary embarrassment is a " +
      "minor consideration that should not block protecting data — of minor importance " +
      "(2). Whether Priya likes Sam is irrelevant to the professional duty — not " +
      "important at all (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sjMostLeast (mostLeast) ------------------------------------------ */
  DATA.questions.push({
    id: "sj-0003",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-001",
    stem:
      "Priya decides she must do something immediately. Of the three options below, " +
      "which is the MOST appropriate and which is the LEAST appropriate first action?",
    options: [
      "Discreetly lock the computer screen so the records are no longer visible.",
      "Find Sam and quietly ask him to come back and secure his login.",
      "Take a photo of the exposed screen to report the breach later."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "The immediate priority is to stop the confidentiality breach. Locking the screen " +
      "(option 1) achieves that instantly with no further harm — MOST appropriate. " +
      "Fetching Sam (option 2) is reasonable but slower and leaves the data exposed " +
      "meanwhile. Photographing the exposed records (option 3) creates a second, " +
      "uncontrolled copy of confidential data and does nothing to stop the exposure — " +
      "LEAST appropriate.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
