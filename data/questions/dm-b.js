/*
 * dm-b.js — Decision Making question BANK B (Original practice content).
 *
 * 34 MCQ items (interaction "mcq", 4 options each, marks:1), split:
 *   - 18 logicPuzzle  (dm-0141..dm-0158): constraint scenarios with a UNIQUE
 *                      deducible answer; the other 3 options are eliminated.
 *   - 16 evalArgument (dm-0159..dm-0174): a claim/question with 4 candidate
 *                      arguments; exactly one is the STRONGEST by UCAT criteria
 *                      (directly relevant, addresses the claim, not easily
 *                      dismissed); distractors are weak (irrelevant, popularity/
 *                      tradition appeals, claim restatements, or side issues).
 *
 * Real DM is 35 questions / 37 minutes, calculator AVAILABLE; DM MCQs have 4
 * options and score 1 mark. Every item carries a workedSolution and a
 * perOptionRationale of length 4. Correct-answer positions are varied across
 * the four indices to avoid clustering. All items
 * source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into window.UCAT_DATA (created by loader.js). This file
 * defines NO new buckets and modifies no shared file; it only .push()es items.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] dm-b.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ====================================================================== *
   * SECTION 1 — LOGIC PUZZLES (logicPuzzle, mcq, 4 options)  dm-0141..0158
   * ====================================================================== */

  /* dm-0141 — ordering (answerIndex 0) */
  DATA.questions.push({
    id: "dm-0141",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Five runners — Ama, Ben, Cal, Dev, Eli — finished a race in distinct " +
      "positions 1st to 5th (no ties). Ben finished immediately ahead of Cal. " +
      "Ama finished 1st. Dev finished ahead of Ben but behind Ama. Eli finished " +
      "last. Who finished 3rd?",
    options: ["Ben", "Dev", "Cal", "Eli"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Ama=1st and Eli=5th are fixed. Dev is ahead of Ben, so the order of the middle three is Dev, Ben, Cal in positions 2–4. That puts Ben in 3rd.",
      "Incorrect. Dev is ahead of Ben but behind Ama, so Dev takes 2nd, not 3rd.",
      "Incorrect. Cal is immediately behind Ben, so Cal takes 4th, not 3rd.",
      "Incorrect. Eli is stated to finish last, i.e. 5th."
    ],
    marks: 1,
    workedSolution:
      "Fix Ama=1, Eli=5. The remaining slots 2,3,4 go to Dev, Ben, Cal. 'Dev ahead " +
      "of Ben' and 'Ben immediately ahead of Cal' force the block order Dev(2), " +
      "Ben(3), Cal(4). Therefore 3rd is Ben — the unique solution.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0142 — matching people to drinks (answerIndex 2) */
  DATA.questions.push({
    id: "dm-0142",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Three colleagues — Priya, Quinn, Rosa — each ordered a different drink: " +
      "tea, coffee, or juice. Priya did not order coffee. Quinn ordered juice. " +
      "Which statement must be true?",
    options: [
      "Priya ordered coffee.",
      "Rosa ordered juice.",
      "Priya ordered tea.",
      "Quinn ordered tea."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. Priya explicitly did not order coffee.",
      "Incorrect. Quinn ordered the juice, so Rosa did not.",
      "Correct. Quinn=juice, so Priya and Rosa share tea and coffee. Priya did not order coffee, so Priya=tea (leaving Rosa=coffee).",
      "Incorrect. Quinn ordered juice, not tea."
    ],
    marks: 1,
    workedSolution:
      "Quinn=juice removes juice from the others. Priya is restricted to tea or " +
      "coffee, and 'not coffee' forces Priya=tea. Rosa then takes the only drink " +
      "left, coffee. So 'Priya ordered tea' must be true.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0143 — scheduling days (answerIndex 1) */
  DATA.questions.push({
    id: "dm-0143",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "A shop assigns four part-time staff — W, X, Y, Z — to exactly one shift " +
      "each across Monday, Tuesday, Wednesday, Thursday (one person per day). " +
      "W works the day after X. Y works on Monday. Z does not work on Thursday. " +
      "Who works on Thursday?",
    options: ["X", "W", "Y", "Z"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. W works the day after X, so X cannot be on Thursday (W would have no day to follow).",
      "Correct. Y=Monday and Z≠Thursday leave Thursday to W or X; since W follows X, X must precede W, so the X→W pair sits on Tue→Wed or Wed→Thu. Only X(Wed),W(Thu) leaves Z a valid day (Tue), so W=Thursday.",
      "Incorrect. Y is fixed on Monday.",
      "Incorrect. Z is explicitly not on Thursday."
    ],
    marks: 1,
    workedSolution:
      "Y=Mon is fixed, so X, W, Z fill Tue, Wed, Thu. The consecutive block X→W " +
      "must fit in Tue–Thu: options are X(Tue)W(Wed) or X(Wed)W(Thu). If X(Tue)" +
      "W(Wed), Z=Thu — but Z≠Thu, contradiction. So X(Wed)W(Thu), leaving Z=Tue. " +
      "Thursday is W — the unique solution.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0144 — seating in a row (answerIndex 3) */
  DATA.questions.push({
    id: "dm-0144",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four friends — Finn, Gita, Hugo, Iris — sit in seats numbered 1 to 4 in a " +
      "straight row. Gita sits in seat 2. Hugo sits somewhere to the right of Iris. " +
      "Finn sits in seat 1. Who sits in seat 4?",
    options: ["Finn", "Gita", "Iris", "Hugo"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. Finn is fixed in seat 1.",
      "Incorrect. Gita is fixed in seat 2.",
      "Incorrect. Hugo sits to the right of Iris, so Iris cannot be in the rightmost seat (4).",
      "Correct. Finn=1 and Gita=2 leave seats 3 and 4 for Iris and Hugo. 'Hugo to the right of Iris' forces Iris=3, Hugo=4."
    ],
    marks: 1,
    workedSolution:
      "Finn=1, Gita=2 are fixed, so seats 3 and 4 hold Iris and Hugo. Since Hugo " +
      "is to the right of Iris, Iris=3 and Hugo=4. Seat 4 is Hugo — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0145 — matching house colours (answerIndex 2) */
  DATA.questions.push({
    id: "dm-0145",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Three houses stand in a row at positions 1 (left), 2 (middle), 3 (right), " +
      "each painted a different colour: red, blue, or green. The green house is " +
      "immediately to the right of the red house. The blue house is at position 1. " +
      "What colour is the MIDDLE house?",
    options: ["Green", "Blue", "Red", "Cannot be determined"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. Green is immediately to the right of red, so green sits at position 3, not the middle.",
      "Incorrect. Blue is fixed at position 1, so it is not the middle house.",
      "Correct. Blue=1 is given, so the red→green adjacent pair (red on the left) must occupy positions 2 and 3: Red(2), Green(3). The middle house is red.",
      "Incorrect. Blue=1 plus the red→green adjacency fixes the whole row, so the middle is determinable."
    ],
    marks: 1,
    workedSolution:
      "Blue is fixed at position 1. The remaining positions 2 and 3 must hold the " +
      "red→green block, and since green is immediately to the right of red, red=2 " +
      "and green=3. The full row is Blue(1), Red(2), Green(3), so the middle house " +
      "is red — the unique solution.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0146 — ranking by height (answerIndex 0) */
  DATA.questions.push({
    id: "dm-0146",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four trees — oak, pine, birch, elm — have distinct heights. The oak is " +
      "taller than the pine. The birch is taller than the oak. The elm is the " +
      "shortest of the four. Which tree is the tallest?",
    options: ["Birch", "Oak", "Pine", "Elm"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Birch > oak > pine, and elm is shortest, so nothing is taller than the birch. The birch is tallest.",
      "Incorrect. The birch is explicitly taller than the oak.",
      "Incorrect. The oak is taller than the pine, so the pine is not tallest.",
      "Incorrect. The elm is stated to be the shortest."
    ],
    marks: 1,
    workedSolution:
      "Chain the comparisons: birch > oak > pine, and elm is the shortest overall. " +
      "Nothing exceeds the birch, so the birch is the tallest — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0147 — circular seating (answerIndex 3) */
  DATA.questions.push({
    id: "dm-0147",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Five people — J, K, L, M, N — sit at evenly spaced seats around a round " +
      "table. K sits directly opposite no one (odd number of seats), but the " +
      "following hold: J sits immediately to K's left. L sits immediately to K's " +
      "right. M sits immediately to L's right. Who sits immediately to N's right?",
    options: ["L", "M", "K", "J"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. L sits immediately to K's right, i.e. between K and M, not to N's right.",
      "Incorrect. M sits immediately to L's right; the only seat left for N is between M and J.",
      "Incorrect. K's right-hand neighbour is L, not N.",
      "Correct. Going clockwise from K: K, L, M, then the only remaining person N, then back to J (who is immediately to K's left = K's clockwise-last neighbour). So N's clockwise (right) neighbour is J."
    ],
    marks: 1,
    workedSolution:
      "Place clockwise order = the 'to the right' direction. From K: K→L→M (each " +
      "immediately right of the previous). Five seats remain to be filled by N, " +
      "then J, who is immediately to K's LEFT, i.e. the seat just before K " +
      "clockwise. So the clockwise cycle is K, L, M, N, J, back to K. Immediately " +
      "to N's right (clockwise) is J — uniquely.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0148 — matching pets (answerIndex 1) */
  DATA.questions.push({
    id: "dm-0148",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Three children — Tom, Uma, Vik — each own exactly one pet: a cat, a dog, " +
      "or a fish. Tom owns a furry pet (cat or dog). Uma does not own the dog. " +
      "Vik owns the fish. Which child owns the dog?",
    options: ["Uma", "Tom", "Vik", "Cannot be determined"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. Uma is stated not to own the dog.",
      "Correct. Vik=fish, so the cat and dog belong to Tom and Uma. Uma≠dog, so Uma=cat and Tom=dog. (Tom's pet is furry, consistent with dog.)",
      "Incorrect. Vik owns the fish, which is not the dog.",
      "Incorrect. The clues pin the dog to exactly one child."
    ],
    marks: 1,
    workedSolution:
      "Vik=fish removes the fish from the others, leaving cat and dog for Tom and " +
      "Uma. Uma≠dog forces Uma=cat, so Tom=dog. Tom's pet being furry is consistent. " +
      "The dog owner is Tom — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0149 — ordering with 'between' (answerIndex 1) */
  DATA.questions.push({
    id: "dm-0149",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Five books — P, Q, R, S, T — are stacked vertically (positions 1 = bottom " +
      "to 5 = top). R is directly above S. P is at the bottom. T is directly above " +
      "P. Q is above R. Which book is on top (position 5)?",
    options: ["R", "Q", "S", "T"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. Q is above R, so R is not the topmost book.",
      "Correct. P=1, T=2 (directly above P). S and R must be adjacent with R above S, and Q above R. The only consistent stack is P(1), T(2), S(3), R(4), Q(5). The top is Q.",
      "Incorrect. R is directly above S, so S sits below R and cannot be on top.",
      "Incorrect. T is directly above P at position 2, not on top."
    ],
    marks: 1,
    workedSolution:
      "P=1 and T directly above P gives T=2. Remaining positions 3,4,5 hold S, R, Q. " +
      "'R directly above S' makes S,R consecutive, and 'Q above R' forces Q on top. " +
      "Thus S=3, R=4, Q=5. The top book is Q — uniquely.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0150 — day-of-week deduction (answerIndex 3) */
  DATA.questions.push({
    id: "dm-0150",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "A nurse worked exactly three consecutive days last week (Monday to Sunday) " +
      "and rested the other four. Thursday was the middle one of her three worked " +
      "days. Which other two days did she work?",
    options: [
      "Tuesday and Wednesday",
      "Friday and Saturday",
      "Tuesday and Saturday",
      "Wednesday and Friday"
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. Tuesday and Wednesday with Thursday gives the block Tue–Wed–Thu, in which Thursday is the LAST day, not the middle.",
      "Incorrect. Friday and Saturday with Thursday gives Thu–Fri–Sat, in which Thursday is the FIRST day, not the middle.",
      "Incorrect. Tuesday, Thursday and Saturday are not three consecutive days, which the stem requires.",
      "Correct. If Thursday is the middle of three consecutive days, the day before is Wednesday and the day after is Friday, giving Wed–Thu–Fri. So the other two days are Wednesday and Friday."
    ],
    marks: 1,
    workedSolution:
      "Three consecutive days with Thursday in the middle are fixed: the day " +
      "immediately before Thursday is Wednesday and the day immediately after is " +
      "Friday. The block is therefore Wednesday, Thursday, Friday, so the other two " +
      "worked days are Wednesday and Friday — the unique solution.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0151 — matching subjects to teachers (answerIndex 0) */
  DATA.questions.push({
    id: "dm-0151",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Three teachers — Adler, Bose, Cho — each teach exactly one of Maths, Physics, " +
      "Chemistry, and no subject is shared. Adler does not teach Physics. Bose " +
      "teaches Chemistry. Cho does not teach Maths. Which subject does Adler teach?",
    options: ["Maths", "Physics", "Chemistry", "Cannot be determined"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Bose=Chemistry. Cho≠Maths, so Cho=Physics (the only non-Chemistry, non-Maths option left). That leaves Maths for Adler, consistent with Adler≠Physics.",
      "Incorrect. Adler is stated not to teach Physics.",
      "Incorrect. Bose teaches Chemistry, so Adler cannot.",
      "Incorrect. The constraints determine each teacher's subject exactly."
    ],
    marks: 1,
    workedSolution:
      "Bose=Chemistry. The remaining subjects Maths and Physics go to Adler and Cho. " +
      "Cho≠Maths forces Cho=Physics, leaving Adler=Maths (which also satisfies " +
      "Adler≠Physics). Adler teaches Maths — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0152 — ordering by age (answerIndex 2) */
  DATA.questions.push({
    id: "dm-0152",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four siblings — Lena, Marc, Nora, Omar — have distinct ages. Lena is older " +
      "than Marc. Nora is younger than Marc. Omar is older than Lena. List from " +
      "oldest to youngest, who is the second oldest?",
    options: ["Omar", "Marc", "Lena", "Nora"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. Omar is older than Lena, who is older than Marc, so Omar is the oldest, not second.",
      "Incorrect. Marc is younger than Lena and older than Nora, placing Marc third.",
      "Correct. Omar > Lena > Marc > Nora. Omar is oldest and Lena is the second oldest.",
      "Incorrect. Nora is younger than Marc, making Nora the youngest."
    ],
    marks: 1,
    workedSolution:
      "Combine: Omar > Lena (given), Lena > Marc (given), Marc > Nora (given). The " +
      "single ordering is Omar > Lena > Marc > Nora. Second oldest is Lena — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0153 — grid logic, floors (answerIndex 3) */
  DATA.questions.push({
    id: "dm-0153",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four flats occupy floors 1 (ground) to 4 of a building, one tenant each: " +
      "Dana, Esa, Faye, Gus. Faye lives on floor 1. Esa lives directly below Gus " +
      "(Gus is one floor higher than Esa). Dana lives two floors above Esa. On which " +
      "floor does Dana live?",
    options: ["Floor 1", "Floor 2", "Floor 3", "Floor 4"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. Faye lives on floor 1, so Dana cannot.",
      "Incorrect. Dana lives two floors above Esa, and the lowest free floor for Esa is 2, so Dana is at least floor 4 — not floor 2.",
      "Incorrect. Esa, Gus, Dana fill floors 2, 3, 4; with Gus = Esa+1 and Dana = Esa+2, Dana takes the top floor, not floor 3.",
      "Correct. Faye=1, so Esa, Gus, Dana occupy floors 2, 3, 4. Gus = Esa+1 and Dana = Esa+2 force Esa=2, Gus=3, Dana=4 (Esa=3 would put Dana on floor 5, off the building). Dana lives on floor 4."
    ],
    marks: 1,
    workedSolution:
      "Faye=1 is fixed, so floors 2, 3, 4 hold Esa, Gus, Dana. The clues give Gus = " +
      "Esa+1 and Dana = Esa+2. Esa must be low enough that Esa+2 ≤ 4, so Esa=2; then " +
      "Gus=3 and Dana=4. (Esa=3 would need floor 5, which does not exist.) Dana lives " +
      "on floor 4 — the unique solution.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0154 — tournament results (answerIndex 1) */
  DATA.questions.push({
    id: "dm-0154",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "In a four-team round, each team — Reds, Blues, Greens, Yellows — earned a " +
      "distinct number of points from {1, 2, 3, 4}. The Reds scored more than the " +
      "Blues. The Greens scored the most. The Yellows scored exactly 1. How many " +
      "points did the Blues score?",
    options: ["1", "2", "3", "4"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The Yellows scored exactly 1, so the Blues did not.",
      "Correct. Greens=4 (most) and Yellows=1, leaving 2 and 3 for Reds and Blues. Reds > Blues forces Reds=3 and Blues=2.",
      "Incorrect. Reds scored more than Blues, so the higher of the two remaining values (3) is the Reds', not the Blues'.",
      "Incorrect. The Greens scored the most (4), so the Blues did not score 4."
    ],
    marks: 1,
    workedSolution:
      "Greens=4 (the most) and Yellows=1 are fixed, leaving the values 2 and 3 for " +
      "Reds and Blues. 'Reds > Blues' assigns Reds=3 and Blues=2. The Blues scored 2 " +
      "— uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0155 — left-right positioning (answerIndex 2) */
  DATA.questions.push({
    id: "dm-0155",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four paintings — V, W, X, Y — hang in a row of four hooks (1 leftmost to 4 " +
      "rightmost). W hangs immediately left of X. V hangs on hook 4. Y hangs " +
      "somewhere left of W. On which hook does W hang?",
    options: ["Hook 1", "Hook 4", "Hook 2", "Hook 3"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. Y hangs left of W, so W cannot be on hook 1 (Y would have no hook to its left).",
      "Incorrect. V hangs on hook 4, so W cannot.",
      "Correct. V=4. The W–X pair is adjacent with W left of X, and Y is left of W. The only fit in hooks 1–3 is Y=1, W=2, X=3, with V=4. W hangs on hook 2.",
      "Incorrect. If W=3 then X=4, but hook 4 is V, a contradiction."
    ],
    marks: 1,
    workedSolution:
      "V=4 is fixed, so hooks 1–3 hold W, X, Y. 'W immediately left of X' needs W,X " +
      "consecutive; 'Y left of W' puts Y before them. The only arrangement is Y=1, " +
      "W=2, X=3. W hangs on hook 2 — uniquely.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0156 — comparative reasoning (answerIndex 0) */
  DATA.questions.push({
    id: "dm-0156",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four boxes — red, blue, green, yellow — have distinct weights. The red box " +
      "is heavier than the blue box. The green box is lighter than the blue box. " +
      "The yellow box is heavier than the red box. Which box is the lightest?",
    options: ["Green", "Blue", "Red", "Yellow"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Yellow > red > blue > green. Nothing is lighter than the green box, so green is the lightest.",
      "Incorrect. Blue is heavier than green, so blue is not the lightest.",
      "Incorrect. Red is heavier than blue, which is heavier than green.",
      "Incorrect. Yellow is the heaviest (heavier than red), not the lightest."
    ],
    marks: 1,
    workedSolution:
      "Chain: yellow > red (given), red > blue (given), blue > green (given). The " +
      "ordering is yellow > red > blue > green, so green is the lightest — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* dm-0157 — scheduling appointments by time (answerIndex 2) */
  DATA.questions.push({
    id: "dm-0157",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "A clinic books four patients — A, B, C, D — at 9am, 10am, 11am, noon, one " +
      "each. B is seen before A. C is seen at 9am. D is seen immediately after A. " +
      "At what time is patient A seen?",
    options: ["9am", "10am", "11am", "noon"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. C is seen at 9am, so A is not.",
      "Incorrect. D is immediately after A, and B is before A; if A=10am then B must be 9am, but 9am is C, a contradiction.",
      "Correct. C=9am. B before A and D immediately after A means the order from 10am is B, A, D, so A=11am with B=10am and D=noon.",
      "Incorrect. D is immediately after A, so A cannot be at the last slot (noon)."
    ],
    marks: 1,
    workedSolution:
      "C=9am is fixed. The slots 10am, 11am, noon hold A, B, D. 'D immediately after " +
      "A' makes A,D consecutive, and 'B before A' puts B first. The only fit is " +
      "B=10am, A=11am, D=noon. Patient A is seen at 11am — uniquely.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0158 — matching colours to people (answerIndex 1) */
  DATA.questions.push({
    id: "dm-0158",
    section: "DM",
    type: "logicPuzzle",
    interaction: "mcq",
    stem:
      "Four runners wear distinct bib colours — red, blue, green, white. The runner " +
      "in red finished ahead of the runner in blue. The runner in green finished " +
      "last. The runner in white finished first. Which colour finished second?",
    options: ["Blue", "Red", "Green", "White"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. Red finished ahead of blue, so blue is behind red and cannot be second when red is available for that slot.",
      "Correct. White=1st and green=4th (last). Red and blue fill 2nd and 3rd, and red is ahead of blue, so red=2nd and blue=3rd.",
      "Incorrect. Green finished last (4th), not second.",
      "Incorrect. White finished first, not second."
    ],
    marks: 1,
    workedSolution:
      "White=1st and green=4th are fixed, leaving 2nd and 3rd for red and blue. " +
      "'Red ahead of blue' assigns red=2nd and blue=3rd. Second place is red — uniquely.",
    difficulty: "easy",
    source: SRC
  });

  /* ====================================================================== *
   * SECTION 2 — EVALUATING ARGUMENTS (evalArgument, mcq, 4 options)
   *             dm-0159..dm-0174  (16 items)
   * The keyed option is the STRONGEST: directly relevant, addresses the
   * claim, and not easily dismissed. Distractors are weak: irrelevant,
   * appeals to popularity/tradition, restatements of the claim, or side issues.
   * ====================================================================== */

  /* dm-0159 — answerIndex 1 (strongest = directly relevant evidence) */
  DATA.questions.push({
    id: "dm-0159",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a hospital introduce a 24-hour on-site pharmacist? Select the " +
      "STRONGEST argument in favour.",
    options: [
      "Yes, because most large hospitals already employ on-site pharmacists.",
      "Yes, because audits show that medication errors at night, when no pharmacist checks prescriptions, cause measurable patient harm that an on-site pharmacist would catch.",
      "Yes, because pharmacists are highly trained professionals who deserve full-time roles.",
      "Yes, because patients generally expect a hospital to be well staffed."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Weak. An appeal to what other hospitals do (popularity) does not show the measure benefits this hospital's patients.",
      "Strongest. It ties the proposal directly to the harm it would prevent — night-time medication errors — with evidence, addressing the claim head-on and being hard to dismiss.",
      "Weak. The pharmacists' deserts are about staff welfare, not whether the round-the-clock role improves patient care.",
      "Weak. A vague appeal to patient expectations does not establish a concrete benefit of the 24-hour role."
    ],
    marks: 1,
    workedSolution:
      "The claim is about introducing a 24-hour pharmacist. The strongest argument " +
      "links the measure to a specific, evidenced benefit (catching night-time " +
      "medication errors). The others appeal to popularity, staff deserts, or vague " +
      "expectations, none of which directly support patient benefit.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0160 — answerIndex 3 */
  DATA.questions.push({
    id: "dm-0160",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should the council replace its old street lights with LED lights? Select the " +
      "STRONGEST argument in favour.",
    options: [
      "Yes, because LED lights are the modern choice and old lamps look dated.",
      "Yes, because residents have always wanted brighter streets.",
      "Yes, because changing the lights would give the maintenance team something to do.",
      "Yes, because LED lights use far less electricity, so the council would recover the installation cost in lower energy bills within a few years."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Weak. 'Modern' and 'dated' are matters of appearance, not a substantive benefit of switching.",
      "Weak. An appeal to long-standing wishes (tradition) does not show the switch is worthwhile now.",
      "Weak. Creating busywork for staff is irrelevant to whether the change benefits the council.",
      "Strongest. It identifies a concrete, quantifiable payoff — lower energy use that recovers the cost — directly supporting the decision and resistant to easy rebuttal."
    ],
    marks: 1,
    workedSolution:
      "The decision turns on whether replacing the lights is worthwhile. The energy-" +
      "saving payback argument is directly relevant and evidence-based. Appearance, " +
      "'always wanted', and giving staff work are weak or irrelevant.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0161 — answerIndex 0 */
  DATA.questions.push({
    id: "dm-0161",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a school ban smartphones during lessons? Select the STRONGEST " +
      "argument in favour.",
    options: [
      "Yes, because a controlled study in comparable schools found that lesson-time phone bans raised average test scores without reducing pupil wellbeing.",
      "Yes, because phones did not exist when today's teachers were at school.",
      "Yes, because most parents would probably support the idea.",
      "Yes, because banning phones would mean fewer phones are used in lessons."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Strongest. Evidence from comparable schools that the ban raises attainment without harming wellbeing speaks directly to the claim and is difficult to dismiss.",
      "Weak. What was true in the teachers' era (tradition) does not establish a present benefit.",
      "Weak. An appeal to likely parental support (popularity) does not show the ban improves learning.",
      "Weak. This merely restates the claim — banning phones reduces phone use — without giving an independent reason."
    ],
    marks: 1,
    workedSolution:
      "The claim concerns banning phones in lessons. The controlled-study evidence " +
      "directly supports a benefit (higher scores, no wellbeing cost). The others " +
      "appeal to tradition, popularity, or restate the claim circularly.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0162 — answerIndex 2 */
  DATA.questions.push({
    id: "dm-0162",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a company allow staff to work from home two days a week? Select the " +
      "STRONGEST argument against.",
    options: [
      "No, because working from home is a recent fashion that may not last.",
      "No, because the chief executive prefers to see everyone in the office.",
      "No, because the company's work depends on secure lab equipment that cannot be accessed from home, so remote days would halt key tasks.",
      "No, because some employees might enjoy home working more than others."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Weak. Dismissing the idea as a 'fashion' is an appeal to novelty, not a reason it would harm the company.",
      "Weak. A leader's personal preference is not evidence that remote work would damage operations.",
      "Strongest. It names a concrete obstacle — essential lab equipment is on-site only — that directly defeats the proposal for this company.",
      "Weak. Differing enjoyment among staff is a side issue, not a reason against the policy."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to permit two home-working days. The strongest objection " +
      "identifies a concrete blocker specific to this company (on-site-only lab " +
      "equipment). The others appeal to novelty, a preference, or a side issue.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0163 — answerIndex 3 */
  DATA.questions.push({
    id: "dm-0163",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a city add a protected cycle lane to a busy main road? Select the " +
      "STRONGEST argument in favour.",
    options: [
      "Yes, because cycling is a traditional and wholesome activity.",
      "Yes, because many other cities have cycle lanes too.",
      "Yes, because the road already has a wide pavement.",
      "Yes, because collision data show that protected cycle lanes on similar roads cut cyclist injuries substantially, and this road has a high cyclist-injury rate."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Weak. Calling cycling 'traditional and wholesome' is an appeal to sentiment, not a reason the lane helps here.",
      "Weak. Other cities' choices (popularity) do not show the lane benefits this road.",
      "Weak. An existing wide pavement is a side detail that does not establish the lane's safety benefit.",
      "Strongest. It connects the proposal to a measured safety gain on similar roads and to this road's high injury rate, directly and robustly supporting the lane."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to add a protected cycle lane. The collision-data " +
      "argument is directly relevant: it shows the intervention reduces injuries on " +
      "comparable roads and that this road needs it. The others appeal to sentiment, " +
      "popularity, or an unrelated detail.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0164 — answerIndex 1 */
  DATA.questions.push({
    id: "dm-0164",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a university make a final-year research project compulsory for all " +
      "science students? Select the STRONGEST argument against.",
    options: [
      "No, because research projects have never been compulsory before.",
      "No, because the department lacks enough supervisors, so each student would receive too little guidance for the project to be worthwhile.",
      "No, because some students dislike writing long reports.",
      "No, because most rival universities do not require it."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Weak. That it was not compulsory before (tradition) does not show making it compulsory would fail.",
      "Strongest. A supervisor shortage directly undermines the project's value, addressing whether the requirement can actually work.",
      "Weak. Personal dislike of reports is a side preference, not a reason the requirement would be ineffective.",
      "Weak. What rival universities do (popularity) does not establish that the requirement is unsound here."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to require a final-year project. The strongest objection " +
      "shows a structural reason it would not deliver value (too few supervisors). " +
      "The others appeal to tradition, personal taste, or rivals' practice.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0165 — answerIndex 2 */
  DATA.questions.push({
    id: "dm-0165",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a town fluoridate its public water supply to reduce tooth decay? " +
      "Select the STRONGEST argument in favour.",
    options: [
      "Yes, because fluoride toothpaste is sold in every supermarket.",
      "Yes, because dentists are respected experts who recommend many things.",
      "Yes, because long-term studies of fluoridated towns show significantly lower rates of childhood tooth decay than in comparable non-fluoridated towns.",
      "Yes, because the water company has spare capacity to add it."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Weak. The availability of fluoride toothpaste is a side fact, not evidence that fluoridating the supply works.",
      "Weak. A general appeal to dentists' authority does not specifically support water fluoridation's benefit.",
      "Strongest. Comparative long-term outcomes (lower childhood decay where water is fluoridated) bear directly on the claim and are hard to dismiss.",
      "Weak. Spare capacity addresses feasibility of adding it, not whether it reduces decay."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether fluoridation reduces decay. The comparative-study " +
      "argument directly evidences that benefit. The others raise availability, " +
      "generic authority, or feasibility — none establishes the health effect.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0166 — answerIndex 0 */
  DATA.questions.push({
    id: "dm-0166",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should an airline charge passengers extra for checked baggage? Select the " +
      "STRONGEST argument against.",
    options: [
      "No, because the policy would push many passengers to overfill cabin bags, slowing boarding and creating safety hazards that cost the airline more than the fees raise.",
      "No, because airlines used to include baggage in the ticket price.",
      "No, because passengers do not enjoy paying extra fees.",
      "No, because some rival airlines have attractive cabin designs."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Strongest. It shows a concrete counter-effect — cabin-bag overcrowding raising costs and safety risk — that directly challenges whether the fee benefits the airline.",
      "Weak. Past practice (tradition) does not show the fee is a bad policy now.",
      "Weak. That passengers dislike fees is expected and does not, by itself, defeat the business case.",
      "Weak. Rivals' cabin designs are an unrelated side issue."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to charge for checked bags. The strongest objection " +
      "identifies a direct, costly side effect (cabin overcrowding and safety/boarding " +
      "costs) that can outweigh the fees. The others appeal to tradition, dislike, or " +
      "an unrelated detail.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0167 — answerIndex 2 */
  DATA.questions.push({
    id: "dm-0167",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a library extend its opening hours into the evening? Select the " +
      "STRONGEST argument in favour.",
    options: [
      "Yes, because libraries are a cherished part of our heritage.",
      "Yes, because the library has plenty of empty shelves.",
      "Yes, because a survey of local users shows strong evening demand from shift workers and students who cannot attend during the day, and footfall counts confirm they are currently turned away.",
      "Yes, because other towns keep their libraries open late."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Weak. Appealing to heritage is sentiment, not evidence that evening hours are needed.",
      "Weak. Empty shelves are unrelated to whether extending hours serves users.",
      "Strongest. Direct evidence of unmet evening demand (survey plus footfall) shows the extension would serve people currently excluded, addressing the claim squarely.",
      "Weak. Other towns' choices (popularity) do not establish demand here."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to extend hours. The survey-plus-footfall argument " +
      "directly demonstrates real unmet evening demand. The others appeal to " +
      "heritage, an unrelated fact, or popularity.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0168 — answerIndex 0 */
  DATA.questions.push({
    id: "dm-0168",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a factory install solar panels on its roof? Select the STRONGEST " +
      "argument in favour.",
    options: [
      "Yes, because the roof receives strong year-round sun and engineering estimates show the panels would supply a large share of the factory's daytime electricity, paying for themselves within their warranted lifetime.",
      "Yes, because solar panels are popular with environmentally minded customers.",
      "Yes, because the roof is currently bare and unused.",
      "Yes, because renewable energy is widely seen as the way of the future."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Strongest. Site-specific evidence (strong sun, large daytime supply, payback within lifetime) directly supports the investment and resists easy rebuttal.",
      "Weak. Customer popularity is a side benefit, not proof the panels are worthwhile for this factory.",
      "Weak. A bare roof is an opportunity, not evidence the panels would pay off.",
      "Weak. A general appeal to the 'way of the future' is sentiment, not a concrete case for this roof."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to install panels. The strongest argument grounds the " +
      "decision in site-specific generation and payback evidence. The others rely on " +
      "popularity, an unused roof, or vague futurism.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0169 — answerIndex 2 */
  DATA.questions.push({
    id: "dm-0169",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a city introduce a congestion charge for vehicles entering the centre " +
      "at peak times? Select the STRONGEST argument against.",
    options: [
      "No, because drivers have always been free to enter the centre.",
      "No, because charging schemes are unpopular with motorists.",
      "No, because the centre has no viable public-transport alternative, so the charge would simply tax essential journeys without reducing traffic.",
      "No, because the charge would require new signs to be installed."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Weak. Past freedom of entry (tradition) does not show the charge would fail.",
      "Weak. Unpopularity with motorists is expected and does not, by itself, show the scheme is ineffective.",
      "Strongest. Without an alternative to driving, the charge cannot shift behaviour and just taxes necessary trips — a direct, hard-to-dismiss objection to its core purpose.",
      "Weak. The need for new signs is a minor implementation detail, not a reason the scheme is unsound."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to introduce a congestion charge. The strongest objection " +
      "attacks its mechanism: with no transport alternative, it cannot reduce traffic " +
      "and merely penalises essential journeys. The others appeal to tradition, " +
      "unpopularity, or a trivial detail.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0170 — answerIndex 3 */
  DATA.questions.push({
    id: "dm-0170",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a clinic send automated text reminders before appointments? Select " +
      "the STRONGEST argument in favour.",
    options: [
      "Yes, because text messaging is a modern and convenient technology.",
      "Yes, because most patients own a mobile phone.",
      "Yes, because the clinic's reception staff like the idea.",
      "Yes, because a trial at similar clinics found that text reminders cut missed appointments by a quarter, freeing slots and reducing wasted clinician time."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Weak. Calling texting 'modern and convenient' is an appeal to novelty, not evidence of benefit.",
      "Weak. Phone ownership is a precondition, not proof the reminders reduce missed appointments.",
      "Weak. Staff approval is a side point, not evidence the reminders work.",
      "Strongest. Trial evidence of a measured drop in missed appointments directly supports the claim and is difficult to dismiss."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to send text reminders. The trial-evidence argument " +
      "directly shows the intended effect (fewer missed appointments, freed slots). " +
      "The others appeal to novelty, a precondition, or staff approval.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0171 — answerIndex 1 */
  DATA.questions.push({
    id: "dm-0171",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a supermarket remove single-use plastic bags from its checkouts? " +
      "Select the STRONGEST argument against.",
    options: [
      "No, because plastic bags have been offered at checkouts for decades.",
      "No, because the only available alternative bags are far more carbon-intensive to make, so unless customers reuse them many times the change would increase total emissions.",
      "No, because some customers prefer the look of plastic bags.",
      "No, because rival supermarkets still offer plastic bags."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Weak. Long-standing practice (tradition) does not show the removal is misguided.",
      "Strongest. It raises a direct, evidence-based counter-effect — higher-footprint substitutes can raise net emissions unless heavily reused — challenging the environmental rationale itself.",
      "Weak. Aesthetic preference is a side issue, not a substantive objection.",
      "Weak. What rivals do (popularity) does not establish that the change is wrong."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to remove plastic bags. The strongest objection targets " +
      "the policy's own goal: the substitute bags' high manufacturing footprint can " +
      "increase emissions unless reused many times. The others appeal to tradition, " +
      "taste, or rivals.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0172 — answerIndex 2 */
  DATA.questions.push({
    id: "dm-0172",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a school start the day one hour later for teenage pupils? Select the " +
      "STRONGEST argument in favour.",
    options: [
      "Yes, because pupils would enjoy the extra hour in bed.",
      "Yes, because the school timetable has always started early out of habit.",
      "Yes, because sleep research shows adolescents are biologically wired to sleep later, and trials of later start times produced measurable gains in attendance and grades.",
      "Yes, because some teachers also find early mornings difficult."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Weak. Pupil enjoyment is a side benefit, not evidence the change improves outcomes.",
      "Weak. Appealing to habit/tradition gives no reason the later start is beneficial.",
      "Strongest. Biological evidence plus trial results (better attendance and grades) directly support the change and are hard to dismiss.",
      "Weak. Teachers' difficulty with early mornings is a side issue, not about pupil benefit."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to start later for teenagers. The strongest argument " +
      "combines the biological basis with trial evidence of improved attendance and " +
      "grades. The others cite enjoyment, habit, or a staff side issue.",
    difficulty: "medium",
    source: SRC
  });

  /* dm-0173 — answerIndex 0 */
  DATA.questions.push({
    id: "dm-0173",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a government fund a national screening programme for a particular " +
      "cancer? Select the STRONGEST argument in favour.",
    options: [
      "Yes, because trials show that screening for this cancer detects it early enough to cut deaths substantially, at a cost per life saved below the threshold the health service already uses.",
      "Yes, because screening programmes are a sign of a caring society.",
      "Yes, because many people are afraid of cancer.",
      "Yes, because other countries run screening programmes of various kinds."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Strongest. It shows both effectiveness (fewer deaths from early detection) and cost-effectiveness against an accepted threshold — directly and robustly supporting funding.",
      "Weak. 'A caring society' is sentiment, not evidence the programme works or is affordable.",
      "Weak. Public fear of cancer does not establish that this screening is effective or worthwhile.",
      "Weak. Other countries' varied programmes (popularity) do not show this one is justified."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to fund screening for this cancer. The strongest argument " +
      "supplies the two decisive facts — mortality reduction and cost per life saved " +
      "within the accepted threshold. The others appeal to sentiment, fear, or " +
      "popularity.",
    difficulty: "hard",
    source: SRC
  });

  /* dm-0174 — answerIndex 1 */
  DATA.questions.push({
    id: "dm-0174",
    section: "DM",
    type: "evalArgument",
    interaction: "mcq",
    stem:
      "Should a company replace its annual staff appraisal with continuous monthly " +
      "feedback? Select the STRONGEST argument against.",
    options: [
      "No, because annual appraisals are the established way of doing things.",
      "No, because monthly feedback would demand so much manager time that, given current workloads, managers could not complete it properly, leaving staff worse informed than before.",
      "No, because some staff dislike receiving feedback at all.",
      "No, because few competitor firms have adopted monthly feedback."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Weak. That annual appraisals are 'established' (tradition) is not a reason monthly feedback would fail.",
      "Strongest. A concrete capacity problem — managers lack the time to do monthly feedback well — directly undermines whether the new system can deliver, the crux of the claim.",
      "Weak. Some staff disliking feedback is a side issue that applies to any appraisal system.",
      "Weak. Low adoption by competitors (popularity) does not show the change is unworkable."
    ],
    marks: 1,
    workedSolution:
      "The claim is whether to switch to monthly feedback. The strongest objection " +
      "shows a feasibility failure: insufficient manager time would make the new " +
      "system worse than the old. The others appeal to tradition, individual dislike, " +
      "or competitors' behaviour.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
