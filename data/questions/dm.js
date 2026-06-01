/*
 * dm.js — Decision Making SEED questions (Phase 0).
 *
 * Proves every DM engine path with 6 SEED items:
 *   - syllogism      (dragYesNo, marks:2)
 *   - logicPuzzle    (mcq, 4 options)
 *   - venn           (mcq, 4 options, numeric — carries `check`)
 *   - probability    (mcq, 4 options, numeric — carries `check` fraction)
 *   - evalArgument   (mcq, 4 options)
 *   - interpretInfo  (dragYesNo, marks:2)
 *
 * Real DM is 35 questions / 37 minutes, calculator AVAILABLE. dragYesNo items
 * score up to 2 marks (1 for partially correct). Numeric items include a `check`
 * object so tools/validate.js can independently RECOMPUTE the stored answer.
 * All items source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into window.UCAT_DATA (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] dm.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ---- syllogism (dragYesNo) -------------------------------------------- */
  DATA.questions.push({
    id: "dm-0001",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All registered nurses at the clinic are trained in phlebotomy. Some staff " +
      "at the clinic are registered nurses. No receptionist is a registered nurse. " +
      "Decide whether each conclusion follows logically from these statements.",
    statements: [
      "Some staff at the clinic are trained in phlebotomy.",
      "All staff at the clinic are trained in phlebotomy.",
      "No receptionist at the clinic is trained in phlebotomy.",
      "Some registered nurses at the clinic are staff."
    ],
    answerKey: [true, false, false, true],
    marks: 2,
    workedSolution:
      "S1 follows: some staff are nurses, and all nurses are phlebotomy-trained, so " +
      "some staff are trained — Yes. S2 does not: only the nurse subset is known to be " +
      "trained, not all staff — No. S3 does not: nurses being excluded from receptionists " +
      "says nothing about whether a receptionist could be trained another way — No. S4 " +
      "follows: 'some staff are nurses' converts to 'some nurses are staff' — Yes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- logicPuzzle (mcq) ------------------------------------------------ */
  DATA.questions.push({
    id: "dm-0002",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four doctors — P, Q, R, S — are on call on four consecutive days, Monday to " +
      "Thursday, one per day. Q is on call the day immediately before R. P is on " +
      "call on Thursday. S is not on call on Monday. Who is on call on Monday?",
    options: ["P", "Q", "R", "S"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. P is fixed on Thursday, so P cannot be on Monday.",
      "Correct. With P on Thursday and S not on Monday, Monday must be Q or R; since Q is immediately before R, the only arrangement is Q–Mon, R–Tue, S–Wed, P–Thu.",
      "Incorrect. R must immediately follow Q, so R cannot be first (Monday).",
      "Incorrect. The clue explicitly states S is not on call on Monday."
    ],
    marks: 1,
    workedSolution:
      "P = Thursday (given). S ≠ Monday (given), so Monday is Q or R. The Q-immediately-" +
      "before-R block cannot start with R, and it must fit in Mon–Wed (P takes Thu). " +
      "Placing Q–Mon, R–Tue leaves S–Wed, which satisfies every clue. So Monday is Q.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- venn (mcq, numeric with check) ----------------------------------- */
  DATA.questions.push({
    id: "dm-0003",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a survey of 120 students, 70 study Biology, 50 study Chemistry, and 25 " +
      "study both. How many students study NEITHER Biology nor Chemistry?",
    options: ["25", "20", "45", "30"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Biology-or-Chemistry = 70 + 50 − 25 = 95; neither = 120 − 95 = 25.",
      "Incorrect. 20 omits the double-counted overlap; subtracting 25 twice understates the union.",
      "Incorrect. 45 is the Biology-only count (70 − 25), not the 'neither' count.",
      "Incorrect. 30 forgets to add back nothing and miscounts the union as 90."
    ],
    marks: 1,
    workedSolution:
      "Union via inclusion–exclusion: |B ∪ C| = |B| + |C| − |B ∩ C| = 70 + 50 − 25 = 95. " +
      "Neither = total − union = 120 − 95 = 25.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "120 - (70 + 50 - 25)", format: "int" }
  });

  /* ---- probability (mcq, numeric with check fraction) ------------------- */
  DATA.questions.push({
    id: "dm-0004",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A bag holds 4 red, 5 blue, and 3 green counters. One counter is drawn at " +
      "random. What is the probability that it is green?",
    options: ["1/6", "1/4", "3/5", "1/3"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 1/6 would require 2 green out of 12, but there are 3 green.",
      "Correct. There are 3 green out of 4 + 5 + 3 = 12 counters: 3/12 reduces to 1/4.",
      "Incorrect. 3/5 ignores the red counters and treats the bag as 5 counters.",
      "Incorrect. 1/3 would require 4 green out of 12, but there are only 3."
    ],
    marks: 1,
    workedSolution:
      "Total counters = 4 + 5 + 3 = 12. Green = 3. P(green) = 3/12, which reduces to 1/4.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 3, den: 12 }
  });

  /* ---- evalArgument (mcq) ----------------------------------------------- */
  DATA.questions.push({
    id: "dm-0005",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "\"The city should ban cars from the centre. After the seafront road was " +
      "closed to traffic last year, the air quality monitor there recorded lower " +
      "pollution.\" Which is the STRONGEST argument that this reasoning is flawed?",
    options: [
      "The improvement at one monitor on a closed road does not show that a centre-wide ban would improve air quality across the whole centre.",
      "Cars are a convenient way for shoppers to reach the city centre.",
      "Air quality is also affected by factory emissions and the weather.",
      "Other cities that banned cars saw their air quality improve."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. It identifies the hasty generalisation: a single closed road's monitor cannot be extrapolated to a centre-wide policy, which is exactly the inferential leap the argument makes.",
      "Incorrect. Shopper convenience is a cost-of-the-policy point, not a flaw in the evidence-to-conclusion reasoning.",
      "Incorrect. While true, it weakens the data only generally; it does not pinpoint the specific over-generalisation in the argument.",
      "Incorrect. This would strengthen, not undermine, the case for a ban."
    ],
    marks: 1,
    workedSolution:
      "The argument generalises from one road's monitor to the whole centre. The " +
      "strongest objection names that gap directly (option A). B raises a separate " +
      "cost; C is a true but weaker point about other factors; D supports the argument.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- interpretInfo (dragYesNo) ---------------------------------------- */
  DATA.questions.push({
    id: "dm-0006",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A clinic recorded 200 appointments in March: 120 were routine check-ups, 50 " +
      "were follow-ups, and the rest were urgent. 30% of the urgent appointments " +
      "were with children. Decide whether each statement can be concluded from this " +
      "information.",
    statements: [
      "There were 30 urgent appointments in March.",
      "9 of the urgent appointments were with children.",
      "More than half of all March appointments were routine check-ups.",
      "There were fewer follow-up appointments than urgent appointments."
    ],
    answerKey: [true, true, true, false],
    marks: 2,
    workedSolution:
      "Urgent = 200 − 120 − 50 = 30, so S1 is Yes. Children = 30% of 30 = 9, so S2 is " +
      "Yes. Routine 120 of 200 = 60%, which is more than half, so S3 is Yes. Follow-ups " +
      "(50) versus urgent (30): 50 is greater than 30, so it is NOT true that there were " +
      "fewer follow-ups than urgent — S4 is No.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
