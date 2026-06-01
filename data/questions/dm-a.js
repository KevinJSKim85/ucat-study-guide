/*
 * dm-a.js — Decision Making EXTRA questions (drag Yes/No bank A).
 *
 * 34 dragYesNo items (marks:2, EXACTLY 5 statements each):
 *   - 18 syllogism     (dm-0101..dm-0118) — Aristotelian quantifier deduction.
 *   - 16 interpretInfo (dm-0119..dm-0134) — Yes/No strictly from given data.
 *
 * Logical contract: a statement is keyed Yes (true) ONLY when it follows in EVERY
 * model of the premises / is necessarily supported by the data. "some" never
 * implies "all"; "no A are B" is symmetric; affirming the consequent is invalid;
 * data silence is No. Modern reading: "all A are B" carries no existential import.
 * All items source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into window.UCAT_DATA (created by loader.js). Mirrors the
 * dm.js seed IIFE/push pattern exactly.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] dm-a.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ===================================================================== *
   * SYLLOGISMS (dm-0101..dm-0118)
   * ===================================================================== */

  /* ---- dm-0101 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0101",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All cardiologists are doctors. All doctors are graduates. Some graduates " +
      "are researchers. Decide whether each conclusion follows logically from " +
      "these statements.",
    statements: [
      "All cardiologists are graduates.",
      "Some researchers are graduates.",
      "All graduates are doctors.",
      "Some cardiologists are researchers.",
      "All researchers are doctors."
    ],
    answerKey: [true, true, false, false, false],
    marks: 2,
    workedSolution:
      "S1 Yes: cardiologists ⊆ doctors ⊆ graduates, so every cardiologist is a graduate " +
      "(hypothetical syllogism). S2 Yes: 'some graduates are researchers' converts to " +
      "'some researchers are graduates'. S3 No: 'all doctors are graduates' does not " +
      "reverse — some graduates need not be doctors. S4 No: nothing links cardiologists " +
      "to the researcher subset of graduates. S5 No: researchers are only known to overlap " +
      "graduates, not to be doctors.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0102 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0102",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "No reptile is warm-blooded. All snakes are reptiles. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "No snake is warm-blooded.",
      "No warm-blooded animal is a reptile.",
      "Some reptiles are not snakes.",
      "All reptiles are snakes.",
      "No warm-blooded animal is a snake."
    ],
    answerKey: [true, true, false, false, true],
    marks: 2,
    workedSolution:
      "S1 Yes: snakes ⊆ reptiles and no reptile is warm-blooded, so no snake is " +
      "(Celarent). S2 Yes: 'no reptile is warm-blooded' is symmetric to 'no warm-blooded " +
      "animal is a reptile'. S3 No: the premises do not assert any reptile exists outside " +
      "snakes. S4 No: 'all snakes are reptiles' does not reverse. S5 Yes: no snake is " +
      "warm-blooded (from S1), and that converts to 'no warm-blooded animal is a snake'.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0103 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0103",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some musicians are painters. All painters are artists. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "Some musicians are artists.",
      "All musicians are artists.",
      "Some artists are musicians.",
      "Some artists are painters.",
      "All artists are painters."
    ],
    answerKey: [true, false, true, true, false],
    marks: 2,
    workedSolution:
      "S1 Yes: some musicians are painters, and all painters are artists, so those " +
      "musicians are artists (Darii). S2 No: only some musicians are known to be painters/" +
      "artists, not all. S3 Yes: S1's 'some musicians are artists' converts. S4 Yes: the " +
      "painters established to exist are artists, so some artists are painters. S5 No: " +
      "'all painters are artists' does not reverse.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0104 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0104",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All squares are rectangles. No rectangle is a triangle. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "No square is a triangle.",
      "No triangle is a square.",
      "Some rectangles are squares.",
      "All rectangles are squares.",
      "No triangle is a rectangle."
    ],
    answerKey: [true, true, false, false, true],
    marks: 2,
    workedSolution:
      "S1 Yes: squares ⊆ rectangles and no rectangle is a triangle, so no square is " +
      "(Celarent). S2 Yes: S1 is symmetric. S3 No: the premises assert no square exists, " +
      "so 'some rectangles are squares' is not guaranteed. S4 No: 'all squares are " +
      "rectangles' does not reverse. S5 Yes: 'no rectangle is a triangle' converts to " +
      "'no triangle is a rectangle'.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0105 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0105",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some teachers are not parents. All parents are adults. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "Some teachers are not adults.",
      "Some teachers are adults.",
      "No teacher is a parent.",
      "Some adults are parents.",
      "All adults are parents."
    ],
    answerKey: [false, false, false, false, false],
    marks: 2,
    workedSolution:
      "S1 No: 'some teachers are not parents' says nothing about those teachers being " +
      "non-adults — they could still be adults. S2 No: the non-parent teachers are not " +
      "established as adults; no teacher is necessarily an adult. S3 No: 'some are not' " +
      "does not become 'none are'. S4 No: no parent is asserted to exist, so the overlap " +
      "is not guaranteed. S5 No: 'all parents are adults' does not reverse.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0106 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0106",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All pilots are licensed. Some licensed people are over sixty. No person " +
      "over sixty is a trainee. Decide whether each conclusion follows logically " +
      "from these statements.",
    statements: [
      "Some pilots are over sixty.",
      "Some licensed people are not trainees.",
      "No pilot is a trainee.",
      "Some over-sixty people are licensed.",
      "All licensed people are pilots."
    ],
    answerKey: [false, true, false, true, false],
    marks: 2,
    workedSolution:
      "S1 No: the over-sixty licensed people need not be pilots. S2 Yes: some licensed " +
      "people are over sixty, and no over-sixty person is a trainee, so those licensed " +
      "people are not trainees. S3 No: nothing links the pilot subset to trainees. S4 " +
      "Yes: 'some licensed people are over sixty' converts. S5 No: 'all pilots are " +
      "licensed' does not reverse.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0107 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0107",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "No vegetarian eats beef. Some athletes eat beef. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "Some athletes are not vegetarians.",
      "No athlete is a vegetarian.",
      "Some vegetarians are athletes.",
      "No beef-eater is a vegetarian.",
      "All athletes eat beef."
    ],
    answerKey: [true, false, false, true, false],
    marks: 2,
    workedSolution:
      "S1 Yes: the athletes who eat beef cannot be vegetarians (no vegetarian eats beef), " +
      "so some athletes are not vegetarians. S2 No: only the beef-eating athletes are " +
      "excluded; other athletes could be vegetarians. S3 No: no overlap of vegetarians " +
      "and athletes is established. S4 Yes: 'no vegetarian eats beef' is symmetric to " +
      "'no beef-eater is a vegetarian'. S5 No: only 'some' athletes eat beef.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0108 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0108",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All mammals are vertebrates. All whales are mammals. Some vertebrates live " +
      "in water. Decide whether each conclusion follows logically from these " +
      "statements.",
    statements: [
      "All whales are vertebrates.",
      "Some water-dwellers are vertebrates.",
      "Some whales live in water.",
      "All vertebrates are mammals.",
      "Some mammals are vertebrates."
    ],
    answerKey: [true, true, false, false, false],
    marks: 2,
    workedSolution:
      "S1 Yes: whales ⊆ mammals ⊆ vertebrates. S2 Yes: 'some vertebrates live in water' " +
      "converts to 'some water-dwellers are vertebrates'. S3 No: the water-dwelling " +
      "vertebrates need not be whales. S4 No: 'all mammals are vertebrates' does not " +
      "reverse. S5 No: although all mammals are vertebrates, no mammal is asserted to " +
      "exist, so 'some mammals are vertebrates' is not guaranteed (no existential import).",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0109 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0109",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some books are illustrated. No illustrated item is cheap. All cheap items " +
      "are popular. Decide whether each conclusion follows logically from these " +
      "statements.",
    statements: [
      "Some books are not cheap.",
      "No cheap item is illustrated.",
      "Some books are popular.",
      "No illustrated item is popular.",
      "Some illustrated items are not cheap."
    ],
    answerKey: [true, true, false, false, true],
    marks: 2,
    workedSolution:
      "S1 Yes: the illustrated books exist and no illustrated item is cheap, so those " +
      "books are not cheap. S2 Yes: 'no illustrated item is cheap' is symmetric. S3 No: " +
      "books are not linked to the cheap-and-popular chain. S4 No: cheap items are " +
      "popular, but illustrated (non-cheap) items have no stated popularity. S5 Yes: " +
      "illustrated items exist (the illustrated books) and none are cheap, so some " +
      "illustrated items are not cheap.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0110 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0110",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All nurses are employees. No employee is unpaid. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "No nurse is unpaid.",
      "All employees are nurses.",
      "No unpaid person is an employee.",
      "Some employees are nurses.",
      "No unpaid person is a nurse."
    ],
    answerKey: [true, false, true, false, true],
    marks: 2,
    workedSolution:
      "S1 Yes: nurses ⊆ employees and no employee is unpaid, so no nurse is (Celarent). " +
      "S2 No: 'all nurses are employees' does not reverse. S3 Yes: 'no employee is unpaid' " +
      "is symmetric. S4 No: no nurse is asserted to exist, so the overlap is not " +
      "guaranteed (no existential import). S5 Yes: no nurse is unpaid (S1), which converts " +
      "to 'no unpaid person is a nurse'.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0111 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0111",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some engineers are managers. All managers attend the meeting. No one who " +
      "attends the meeting is off-site. Decide whether each conclusion follows " +
      "logically from these statements.",
    statements: [
      "Some engineers attend the meeting.",
      "Some engineers are not off-site.",
      "All engineers are managers.",
      "No manager is off-site.",
      "Some managers are off-site."
    ],
    answerKey: [true, true, false, true, false],
    marks: 2,
    workedSolution:
      "S1 Yes: some engineers are managers, and all managers attend, so those engineers " +
      "attend. S2 Yes: those attending engineers are not off-site (no attendee is), so " +
      "some engineers are not off-site. S3 No: only some engineers are managers. S4 Yes: " +
      "all managers attend and no attendee is off-site, so no manager is off-site. S5 No: " +
      "this directly contradicts S4.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0112 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0112",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All roses are flowers. Some flowers are red. Some red things are expensive. " +
      "Decide whether each conclusion follows logically from these statements.",
    statements: [
      "Some roses are red.",
      "Some flowers are expensive.",
      "Some red things are flowers.",
      "All flowers are roses.",
      "Some expensive things are red."
    ],
    answerKey: [false, false, true, false, true],
    marks: 2,
    workedSolution:
      "S1 No: the red flowers need not be roses. S2 No: the expensive red things need not " +
      "be flowers, and the red flowers are not stated to be expensive. S3 Yes: 'some " +
      "flowers are red' converts to 'some red things are flowers'. S4 No: 'all roses are " +
      "flowers' does not reverse. S5 Yes: 'some red things are expensive' converts to " +
      "'some expensive things are red'.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0113 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0113",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "No politician is a scientist. All chemists are scientists. Decide whether " +
      "each conclusion follows logically from these statements.",
    statements: [
      "No chemist is a politician.",
      "No politician is a chemist.",
      "Some scientists are chemists.",
      "No scientist is a politician.",
      "All scientists are chemists."
    ],
    answerKey: [true, true, false, true, false],
    marks: 2,
    workedSolution:
      "S1 Yes: chemists ⊆ scientists and no scientist is a politician (symmetric to the " +
      "premise), so no chemist is a politician. S2 Yes: S1 is symmetric. S3 No: no chemist " +
      "is asserted to exist, so the overlap is not guaranteed. S4 Yes: 'no politician is a " +
      "scientist' is symmetric. S5 No: 'all chemists are scientists' does not reverse.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0114 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0114",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some students are not athletes. All athletes are fit. Some fit people are " +
      "tall. Decide whether each conclusion follows logically from these statements.",
    statements: [
      "Some students are not fit.",
      "Some fit people are athletes.",
      "Some students are tall.",
      "All fit people are athletes.",
      "Some tall people are fit."
    ],
    answerKey: [false, false, false, false, true],
    marks: 2,
    workedSolution:
      "S1 No: 'some students are not athletes' does not make them unfit; non-athletes can " +
      "still be fit. S2 No: no athlete is asserted to exist, so the overlap is not " +
      "guaranteed. S3 No: nothing links students to the tall fit people. S4 No: 'all " +
      "athletes are fit' does not reverse. S5 Yes: 'some fit people are tall' converts to " +
      "'some tall people are fit'.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0115 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0115",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All diamonds are hard. No soft material is hard. Decide whether each " +
      "conclusion follows logically from these statements.",
    statements: [
      "No diamond is soft.",
      "No soft material is a diamond.",
      "Some hard things are diamonds.",
      "All hard things are diamonds.",
      "No hard thing is soft."
    ],
    answerKey: [true, true, false, false, true],
    marks: 2,
    workedSolution:
      "S1 Yes: diamonds are hard, and no soft material is hard (so nothing soft is hard), " +
      "meaning no diamond is soft. S2 Yes: S1 is symmetric. S3 No: no diamond is asserted " +
      "to exist, so the overlap is not guaranteed. S4 No: 'all diamonds are hard' does not " +
      "reverse. S5 Yes: 'no soft material is hard' is symmetric to 'no hard thing is soft'.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0116 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0116",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some lawyers are golfers. No golfer is a smoker. All smokers are insured. " +
      "Decide whether each conclusion follows logically from these statements.",
    statements: [
      "Some lawyers are not smokers.",
      "No smoker is a golfer.",
      "Some golfers are insured.",
      "Some lawyers are insured.",
      "No golfer is insured."
    ],
    answerKey: [true, true, false, false, false],
    marks: 2,
    workedSolution:
      "S1 Yes: the lawyers who are golfers cannot be smokers (no golfer is a smoker), so " +
      "some lawyers are not smokers. S2 Yes: 'no golfer is a smoker' is symmetric. S3 No: " +
      "only smokers are insured here; golfers are non-smokers, so their insurance is " +
      "unknown. S4 No: lawyers are not linked to the smoker→insured chain. S5 No: nothing " +
      "states golfers are uninsured; their status is simply unknown.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0117 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0117",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "All sopranos are singers. All singers are performers. No performer is shy. " +
      "Decide whether each conclusion follows logically from these statements.",
    statements: [
      "No soprano is shy.",
      "All sopranos are performers.",
      "No shy person is a singer.",
      "Some performers are singers.",
      "All performers are sopranos."
    ],
    answerKey: [true, true, true, false, false],
    marks: 2,
    workedSolution:
      "S1 Yes: sopranos ⊆ singers ⊆ performers, and no performer is shy, so no soprano is. " +
      "S2 Yes: sopranos ⊆ singers ⊆ performers. S3 Yes: singers are performers and no " +
      "performer is shy, so no singer is shy, which converts to 'no shy person is a " +
      "singer'. S4 No: no singer is asserted to exist, so the overlap is not guaranteed. " +
      "S5 No: 'all sopranos/singers are performers' does not reverse.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- dm-0118 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0118",
    section: "DM",
    type: "syllogism",
    interaction: "dragYesNo",
    stem:
      "Some computers are laptops. All laptops are portable. No portable device " +
      "is fixed. Decide whether each conclusion follows logically from these " +
      "statements.",
    statements: [
      "Some computers are portable.",
      "Some computers are not fixed.",
      "All computers are portable.",
      "No laptop is fixed.",
      "Some portable devices are computers."
    ],
    answerKey: [true, true, false, true, true],
    marks: 2,
    workedSolution:
      "S1 Yes: some computers are laptops, and all laptops are portable, so those " +
      "computers are portable. S2 Yes: those portable computers are not fixed (no portable " +
      "device is), so some computers are not fixed. S3 No: only some computers are known " +
      "to be laptops/portable. S4 Yes: laptops are portable and no portable device is " +
      "fixed, so no laptop is fixed. S5 Yes: the portable computers (from S1) make 'some " +
      "portable devices are computers' true.",
    difficulty: "medium",
    source: SRC
  });

  /* ===================================================================== *
   * INTERPRETING INFORMATION (dm-0119..dm-0134)
   * ===================================================================== */

  /* ---- dm-0119 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0119",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A hospital ward admitted 240 patients in one quarter. 90 were admitted in " +
      "January, 70 in February, and the rest in March. Decide whether each " +
      "statement can be concluded from this information.",
    statements: [
      "80 patients were admitted in March.",
      "More patients were admitted in January than in February.",
      "Fewer than half of the quarter's patients were admitted in January.",
      "The same number of patients were admitted in February and March.",
      "Most of the quarter's admissions occurred in March."
    ],
    answerKey: [true, true, true, false, false],
    marks: 2,
    workedSolution:
      "March = 240 − 90 − 70 = 80, so S1 is Yes. January 90 > February 70, so S2 is Yes. " +
      "January 90 of 240 = 37.5%, which is below half, so S3 is Yes. February 70 vs March " +
      "80 are not equal, so S4 is No. March 80 of 240 is a third, not a majority, so S5 " +
      "is No.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- dm-0120 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0120",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A café sold drinks one morning:\n" +
      "  Coffee 60, Tea 40, Juice 25, Water 15.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "140 drinks were sold in total.",
      "Coffee accounted for more than 40% of drinks sold.",
      "Juice outsold water.",
      "Tea accounted for exactly a quarter of all drinks sold.",
      "More cups of coffee were sold than tea and juice combined."
    ],
    answerKey: [true, true, true, false, false],
    marks: 2,
    workedSolution:
      "Total = 60 + 40 + 25 + 15 = 140, so S1 is Yes. Coffee 60 of 140 ≈ 42.9% > 40%, so " +
      "S2 is Yes. Juice 25 > water 15, so S3 is Yes. Tea 40 of 140 ≈ 28.6%, not exactly " +
      "25%, so S4 is No. Tea + juice = 40 + 25 = 65 > coffee 60, so S5 is No.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- dm-0121 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0121",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A class of 30 students sat a test. The mean mark was 60 out of 100. The " +
      "highest mark was 95 and the lowest was 28. Decide whether each statement " +
      "can be concluded from this information.",
    statements: [
      "The total of all marks was 1800.",
      "At least one student scored above the mean.",
      "Exactly half the class scored below 60.",
      "Every student scored at least 28.",
      "The median mark was 60."
    ],
    answerKey: [true, true, false, true, false],
    marks: 2,
    workedSolution:
      "Total = mean × count = 60 × 30 = 1800, so S1 is Yes. The highest mark (95) exceeds " +
      "the mean, so at least one student scored above it — S2 is Yes. The mean tells us " +
      "nothing about how many fell below 60, so S3 is No. The lowest mark was 28, so no " +
      "one scored under 28 — S4 is Yes. The mean does not fix the median, so S5 is No.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0122 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0122",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A survey asked 500 commuters their main mode of travel:\n" +
      "  Car 200, Bus 150, Train 100, Cycle 50.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "Exactly 40% of commuters travel mainly by car.",
      "More commuters use public transport (bus or train) than drive a car.",
      "Cycling is the least common main mode reported.",
      "Half of the commuters who do not drive use the bus.",
      "Fewer than 100 commuters cycle."
    ],
    answerKey: [true, true, true, true, true],
    marks: 2,
    workedSolution:
      "Car 200 of 500 = 40%, so S1 is Yes. Bus + train = 150 + 100 = 250 > car 200, so S2 " +
      "is Yes. Cycle 50 is the smallest count, so S3 is Yes. Non-drivers = 500 − 200 = " +
      "300; bus 150 is exactly half of 300, so S4 is Yes. Cycle 50 < 100, so S5 is Yes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0123 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0123",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A shop's takings (in £) over four days were:\n" +
      "  Mon 800, Tue 600, Wed 900, Thu 700.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "Total takings over the four days were £3,000.",
      "Mean daily takings were £750.",
      "Wednesday had the highest takings of the four days.",
      "Takings rose every day from Monday to Thursday.",
      "Thursday's takings were lower than Monday's."
    ],
    answerKey: [true, true, true, false, true],
    marks: 2,
    workedSolution:
      "Total = 800 + 600 + 900 + 700 = 3000, so S1 is Yes. Mean = 3000 ÷ 4 = 750, so S2 " +
      "is Yes. Wednesday's 900 is the largest, so S3 is Yes. Takings fell Mon→Tue (800→" +
      "600), so they did not rise every day — S4 is No. Thursday 700 < Monday 800, so S5 " +
      "is Yes.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- dm-0124 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0124",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "In a town of 8,000 residents, 25% are children, 60% are working-age adults, " +
      "and the rest are pensioners. Decide whether each statement can be concluded " +
      "from this information.",
    statements: [
      "There are 2,000 children in the town.",
      "There are 1,200 pensioners in the town.",
      "Working-age adults outnumber children and pensioners combined.",
      "More than half the residents are working-age adults.",
      "There are more children than pensioners."
    ],
    answerKey: [true, true, true, true, true],
    marks: 2,
    workedSolution:
      "Children = 25% of 8000 = 2000, so S1 is Yes. Pensioners = 100% − 25% − 60% = 15%; " +
      "15% of 8000 = 1200, so S2 is Yes. Adults 4800 vs children + pensioners 2000 + 1200 " +
      "= 3200; 4800 > 3200, so S3 is Yes. Adults 60% > 50%, so S4 is Yes. Children 2000 > " +
      "pensioners 1200, so S5 is Yes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0125 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0125",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A library lent books across three genres last week:\n" +
      "  Fiction 120, Non-fiction 80, Children's 100.\n" +
      "40% of the fiction loans were to members aged under 18. Decide whether each " +
      "statement can be concluded from this information.",
    statements: [
      "300 books were lent in total last week.",
      "48 fiction loans were to members aged under 18.",
      "Fiction was the most-borrowed genre.",
      "A majority of all loans were fiction.",
      "More children's books were lent than non-fiction."
    ],
    answerKey: [true, true, true, false, true],
    marks: 2,
    workedSolution:
      "Total = 120 + 80 + 100 = 300, so S1 is Yes. Under-18 fiction = 40% of 120 = 48, so " +
      "S2 is Yes. Fiction 120 is the largest genre count, so S3 is Yes. Fiction 120 of 300 " +
      "= 40%, which is not a majority, so S4 is No. Children's 100 > non-fiction 80, so S5 " +
      "is Yes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0126 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0126",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A factory produced 1,000 units in a day. 30 units failed inspection. Of the " +
      "failures, one third were due to a paint defect. Decide whether each " +
      "statement can be concluded from this information.",
    statements: [
      "The failure rate was 3%.",
      "970 units passed inspection.",
      "10 failures were due to a paint defect.",
      "Paint defects were the most common cause of failure.",
      "Two thirds of the failures were due to causes other than paint."
    ],
    answerKey: [true, true, true, false, true],
    marks: 2,
    workedSolution:
      "Failure rate = 30 ÷ 1000 = 3%, so S1 is Yes. Passed = 1000 − 30 = 970, so S2 is " +
      "Yes. Paint failures = one third of 30 = 10, so S3 is Yes. The remaining 20 failures " +
      "are not broken down, so paint (10) is not shown to be the most common single cause " +
      "— S4 is No. Non-paint = 30 − 10 = 20 = two thirds of 30, so S5 is Yes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0127 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0127",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "Two clinics recorded patient visits in a week:\n" +
      "  Clinic A: Mon 50, Wed 60, Fri 40.\n" +
      "  Clinic B: Mon 30, Wed 30, Fri 80.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "Clinic A recorded more visits than Clinic B over the three days.",
      "On Friday, Clinic B recorded twice as many visits as Clinic A.",
      "Clinic A's busiest of the three days was Wednesday.",
      "On Monday, the two clinics together recorded 80 visits.",
      "Clinic B recorded more visits on Wednesday than on any other recorded day."
    ],
    answerKey: [true, true, true, true, false],
    marks: 2,
    workedSolution:
      "Clinic A total = 50 + 60 + 40 = 150; Clinic B total = 30 + 30 + 80 = 140; A's 150 > " +
      "B's 140, so S1 is Yes. Friday: B 80 = 2 × A 40, so S2 is Yes. A's days are 50/60/40; " +
      "Wednesday 60 is the highest, so S3 is Yes. Monday: A 50 + B 30 = 80, so S4 is Yes. " +
      "B's days are 30/30/80; Friday 80 is the highest, not Wednesday, so S5 is No.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0128 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0128",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A train operator reported that 90% of its 400 weekday services arrived on " +
      "time. Of the late services, half were delayed by signalling faults. Decide " +
      "whether each statement can be concluded from this information.",
    statements: [
      "40 services arrived late.",
      "20 late services were delayed by signalling faults.",
      "360 services arrived on time.",
      "Signalling faults were the single biggest cause of all delays.",
      "Every late service that was not delayed by signalling had a different cause each."
    ],
    answerKey: [true, true, true, false, false],
    marks: 2,
    workedSolution:
      "Late = 10% of 400 = 40, so S1 is Yes. Signalling = half of 40 = 20, so S2 is Yes. " +
      "On time = 400 − 40 = 360 (= 90% of 400), so S3 is Yes. The other 20 late services " +
      "are not broken down, so signalling (20) being the single biggest cause is not " +
      "established — S4 is No. Nothing states the remaining 20 each had distinct causes, " +
      "so S5 is No.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0129 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0129",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A poll of 1,200 people found 540 support a proposal, 480 oppose it, and the " +
      "remainder are undecided. Decide whether each statement can be concluded from " +
      "this information.",
    statements: [
      "180 people are undecided.",
      "Supporters outnumber opponents.",
      "A majority of those polled support the proposal.",
      "45% of those polled support the proposal.",
      "If every undecided person ended up opposing, opponents would outnumber supporters."
    ],
    answerKey: [true, true, false, true, true],
    marks: 2,
    workedSolution:
      "Undecided = 1200 − 540 − 480 = 180, so S1 is Yes. Supporters 540 > opponents 480, " +
      "so S2 is Yes. Supporters 540 of 1200 = 45%, below half, so it is not a majority — " +
      "S3 is No. 540 ÷ 1200 = 45%, so S4 is Yes. Opponents 480 + undecided 180 = 660 > " +
      "supporters 540, so S5 is Yes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0130 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0130",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A bakery's output (loaves) over three days:\n" +
      "  Day 1: 120, Day 2: 150, Day 3: 180.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "Output rose by 30 loaves each day.",
      "Day 3 output was 50% higher than Day 1 output.",
      "Total output over the three days was 450 loaves.",
      "Mean daily output was 150 loaves.",
      "Output on Day 3 was double that of Day 1."
    ],
    answerKey: [true, true, true, true, false],
    marks: 2,
    workedSolution:
      "Day 1→2 is +30 (120→150) and Day 2→3 is +30 (150→180), so S1 is Yes. Day 3 180 vs " +
      "Day 1 120: (180−120)/120 = 50%, so S2 is Yes. Total = 120 + 150 + 180 = 450, so S3 " +
      "is Yes. Mean = 450 ÷ 3 = 150, so S4 is Yes. Double of 120 would be 240, but Day 3 " +
      "is 180, so S5 is No.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- dm-0131 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0131",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A school reported exam results: 80 students sat Biology and 60% passed; 50 " +
      "students sat Physics and 70% passed. Decide whether each statement can be " +
      "concluded from this information.",
    statements: [
      "48 students passed Biology.",
      "35 students passed Physics.",
      "More students passed Biology than Physics.",
      "The pass rate was higher in Physics than in Biology.",
      "More than half of all Biology candidates failed."
    ],
    answerKey: [true, true, true, true, false],
    marks: 2,
    workedSolution:
      "Biology passes = 60% of 80 = 48, so S1 is Yes. Physics passes = 70% of 50 = 35, so " +
      "S2 is Yes. Biology 48 > Physics 35, so S3 is Yes. Physics 70% > Biology 60%, so S4 " +
      "is Yes. Biology failures = 40% (32 students), which is less than half, so S5 is No.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0132 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0132",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A delivery company logged parcels by region one day:\n" +
      "  North 300, South 250, East 200, West 250.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "1,000 parcels were delivered in total.",
      "The North handled the most parcels of any region.",
      "South and West handled an equal number of parcels.",
      "The East handled exactly 20% of all parcels.",
      "The North handled more parcels than the East and West combined."
    ],
    answerKey: [true, true, true, true, false],
    marks: 2,
    workedSolution:
      "Total = 300 + 250 + 200 + 250 = 1000, so S1 is Yes. North 300 is the largest count, " +
      "so S2 is Yes. South 250 = West 250, so S3 is Yes. East 200 of 1000 = 20%, so S4 is " +
      "Yes. East + West = 200 + 250 = 450 > North 300, so S5 is No.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0133 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0133",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A gym has 600 members. 40% attend a class at least weekly, and of those, " +
      "a quarter attend a yoga class. Decide whether each statement can be " +
      "concluded from this information.",
    statements: [
      "240 members attend a class at least weekly.",
      "60 members attend a yoga class at least weekly.",
      "60% of members do not attend a class at least weekly.",
      "Yoga is the most popular class at the gym.",
      "More than half the members attend a class at least weekly."
    ],
    answerKey: [true, true, true, false, false],
    marks: 2,
    workedSolution:
      "Weekly attenders = 40% of 600 = 240, so S1 is Yes. Yoga = a quarter of 240 = 60, so " +
      "S2 is Yes. Non-attenders = 100% − 40% = 60%, so S3 is Yes. No comparison of class " +
      "types is given, so yoga being most popular is unsupported — S4 is No. Only 40% " +
      "attend weekly, which is not more than half, so S5 is No.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- dm-0134 ----------------------------------------------------------- */
  DATA.questions.push({
    id: "dm-0134",
    section: "DM",
    type: "interpretInfo",
    interaction: "dragYesNo",
    stem:
      "A company's monthly revenue (in £000s) was:\n" +
      "  Jan 50, Feb 45, Mar 55, Apr 60.\n" +
      "Decide whether each statement can be concluded from this information.",
    statements: [
      "Total revenue over the four months was £210,000.",
      "April had the highest revenue of the four months.",
      "Revenue increased every month from January to April.",
      "February's revenue was the lowest of the four months.",
      "April's revenue was 20% higher than January's."
    ],
    answerKey: [true, true, false, true, true],
    marks: 2,
    workedSolution:
      "Total = 50 + 45 + 55 + 60 = 210 (£000s) = £210,000, so S1 is Yes. April 60 is the " +
      "largest, so S2 is Yes. Revenue fell Jan→Feb (50→45), so it did not rise every month " +
      "— S3 is No. February 45 is the smallest, so S4 is Yes. April 60 vs January 50: " +
      "(60−50)/50 = 20%, so S5 is Yes.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
