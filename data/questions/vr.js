/*
 * vr.js — Verbal Reasoning SEED questions (Phase 0).
 *
 * Authors its own passages (vr-p-NNN) and 2 SEED items proving both VR engines:
 *   - tfct       (True / False / Can't Tell — 3 options, mcq)
 *   - bestAnswer (4 options, mcq)
 *
 * Real VR is 44 questions / 22 minutes, calculator NOT available. Items are
 * answerable from the passage ALONE with no outside knowledge. All items are
 * source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into buckets that loader.js created on window.UCAT_DATA.
 * Must load AFTER loader.js. English only.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] vr.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ---- PASSAGE ---------------------------------------------------------- */
  DATA.passages.push({
    id: "vr-p-001",
    title: "The Quiet Spread of the Coffee House",
    body:
      "The first coffee houses appeared in the Ottoman cities of the sixteenth " +
      "century and reached London by the 1650s. Within a few decades they had " +
      "become fixtures of urban life. For the price of a single penny — which is " +
      "why they were nicknamed 'penny universities' — a customer could sit for " +
      "hours, read the newspapers provided, and join whatever conversation was " +
      "underway. Unlike taverns, which served alcohol and were associated with " +
      "disorder, coffee houses kept patrons alert and talkative, and they drew a " +
      "mixed clientele of merchants, writers, and men of science.\n\n" +
      "Because news circulated so freely in them, particular houses became known " +
      "for particular trades. Marine insurers gathered at one; stock-jobbers at " +
      "another. The institution that became Lloyd's of London began as a coffee " +
      "house whose owner collected shipping news for his customers. Critics " +
      "complained that the houses bred idleness and rumour, and the Crown briefly " +
      "tried to suppress them in 1675, but the attempt collapsed within days under " +
      "public objection. What the coffee house offered was not merely a drink but " +
      "a place where information could be exchanged cheaply, and that, more than " +
      "the novelty of the beverage, explains why it endured.",
    source: SRC
  });

  /* ---- Q1: tfct (3 options) --------------------------------------------- */
  DATA.questions.push({
    id: "vr-0001",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-001",
    stem:
      "Statement: The Crown's attempt to suppress coffee houses in 1675 failed " +
      "because of public objection.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states the 1675 attempt to suppress them 'collapsed within days under public objection', which directly supports the statement.",
      "Incorrect. The passage does not say the attempt succeeded or failed for some other reason; it explicitly attributes the collapse to public objection.",
      "Incorrect. The cause is stated in the passage, so the statement can be judged true rather than left undecided."
    ],
    marks: 1,
    workedSolution:
      "Locate the 1675 suppression. The passage says the attempt 'collapsed within " +
      "days under public objection'. 'Collapsed' = failed; 'under public objection' " +
      "= because of public objection. The statement matches the text exactly, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- Q2: bestAnswer (4 options) --------------------------------------- */
  DATA.questions.push({
    id: "vr-0002",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-001",
    stem: "Which of the following best expresses the main point of the passage?",
    options: [
      "Coffee houses endured because they provided a cheap place to exchange information, not merely because coffee was new.",
      "Coffee houses were more respectable than taverns because they did not serve alcohol.",
      "Lloyd's of London proves that coffee houses were essential to the insurance industry.",
      "The Crown was right to regard coffee houses as places that bred idleness and rumour."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The final sentence states the houses offered 'not merely a drink but a place where information could be exchanged cheaply, and that … explains why it endured' — the passage's central claim.",
      "Incorrect. The tavern contrast is a supporting detail used to explain the houses' character, not the overall point.",
      "Incorrect. Lloyd's is one illustrative example; the passage does not claim coffee houses were 'essential' to insurance.",
      "Incorrect. The author reports the 'idleness and rumour' charge as a critics' complaint and does not endorse it."
    ],
    marks: 1,
    workedSolution:
      "A main-point answer must cover the whole passage and match its emphasis. The " +
      "closing sentence makes the thesis explicit: cheap information exchange, more " +
      "than the novelty of coffee, explains the institution's endurance. Option A " +
      "restates exactly that. B and D are sub-points or misattributed views; C " +
      "overstates a single example.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
