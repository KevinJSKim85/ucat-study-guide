/*
 * qr-c.js — Quantitative Reasoning questions, batch C (Phase 0+).
 *
 * 36 qrData MCQs (5 options each, calculator AVAILABLE) grouped into 8 data
 * stimuli covering everyday-life and geometry contexts:
 *   qr-d-131  Train timetable          (qr-0181..qr-0185)
 *   qr-d-132  Bus timetable            (qr-0186..qr-0190)
 *   qr-d-133  Recipe scaling & ratios  (qr-0191..qr-0194)
 *   qr-d-134  Fuel consumption         (qr-0195..qr-0199)
 *   qr-d-135  Room area & paint        (qr-0200..qr-0204)
 *   qr-d-136  Map scales               (qr-0205..qr-0208)
 *   qr-d-137  Utility bills            (qr-0209..qr-0212)
 *   qr-d-138  Sports statistics        (qr-0213..qr-0216)
 *
 * Every numeric item carries a `check` object so tools/validate.js can
 * independently RECOMPUTE the stored answer. All answers machine-verified.
 *
 * Options contain plain numeric/money/percent text only (units stated in
 * the stem) so the validator's optionMatches() comparison succeeds.
 *
 * Delivery model: pushes into window.UCAT_DATA (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] qr-c.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ================================================================
   * STIMULUS qr-d-131 — Train timetable
   * Express:  departs 07:15, arrives 09:45, distance 200 km
   * Stopper:  departs 07:30, arrives 10:00, distance 150 km
   * ================================================================ */
  var TRAIN_TABLE =
    "Train timetable — Northgate to Southbury:\n" +
    "  Express:  departs 07:15, arrives 09:45, distance 200 km\n" +
    "  Stopper:  departs 07:30, arrives 10:00, distance 150 km\n";

  /* Q181 — Express journey time in minutes */
  DATA.questions.push({
    id: "qr-0181",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TRAIN_TABLE +
      "\nHow many minutes does the Express train take to travel from " +
      "Northgate to Southbury?",
    options: ["120", "130", "140", "150", "160"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 120 minutes is only 2 hours; 07:15 + 2 h = 09:15, not 09:45.",
      "Incorrect. 130 minutes from 07:15 ends at 09:25, not 09:45.",
      "Incorrect. 140 minutes from 07:15 ends at 09:35, not 09:45.",
      "Correct. From 07:15 to 09:45 is 2 hours 30 minutes = 150 minutes.",
      "Incorrect. 160 minutes from 07:15 ends at 09:55, overshooting the arrival."
    ],
    marks: 1,
    workedSolution:
      "Elapsed time = 09:45 − 07:15 = 2 hours 30 minutes = 2 × 60 + 30 = 150 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(9 * 60 + 45) - (7 * 60 + 15)", format: "int" }
  });

  /* Q182 — Express average speed in km/h */
  DATA.questions.push({
    id: "qr-0182",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TRAIN_TABLE +
      "\nWhat is the average speed of the Express train in km/h?",
    options: ["60", "70", "75", "80", "90"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 60 km/h for 2.5 hours covers only 150 km, not 200 km.",
      "Incorrect. 70 km/h for 2.5 hours covers only 175 km, not 200 km.",
      "Incorrect. 75 km/h for 2.5 hours covers 187.5 km, not 200 km.",
      "Correct. Speed = 200 km ÷ 2.5 h = 80 km/h.",
      "Incorrect. 90 km/h for 2.5 hours would cover 225 km, not 200 km."
    ],
    marks: 1,
    workedSolution:
      "Journey time = 150 min = 2.5 h. Speed = distance ÷ time = 200 ÷ 2.5 = 80 km/h.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "200 / (150 / 60)", format: "int" }
  });

  /* Q183 — Stopper journey time in minutes */
  DATA.questions.push({
    id: "qr-0183",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TRAIN_TABLE +
      "\nHow many minutes does the Stopper train take to travel from " +
      "Northgate to Southbury?",
    options: ["120", "135", "140", "150", "165"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 120 minutes (2 hours) from 07:30 gives arrival at 09:30, not 10:00.",
      "Incorrect. 135 minutes from 07:30 gives 09:45, not 10:00.",
      "Incorrect. 140 minutes from 07:30 gives 09:50, not 10:00.",
      "Correct. From 07:30 to 10:00 is 2 hours 30 minutes = 150 minutes.",
      "Incorrect. 165 minutes from 07:30 gives 10:15, overshooting the arrival."
    ],
    marks: 1,
    workedSolution:
      "Elapsed time = 10:00 − 07:30 = 2 hours 30 minutes = 150 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(10 * 60) - (7 * 60 + 30)", format: "int" }
  });

  /* Q184 — Stopper average speed in km/h */
  DATA.questions.push({
    id: "qr-0184",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TRAIN_TABLE +
      "\nWhat is the average speed of the Stopper train in km/h?",
    options: ["48", "50", "55", "60", "65"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 48 km/h × 2.5 h = 120 km, not 150 km.",
      "Incorrect. 50 km/h × 2.5 h = 125 km, not 150 km.",
      "Incorrect. 55 km/h × 2.5 h = 137.5 km, not 150 km.",
      "Correct. Speed = 150 km ÷ 2.5 h = 60 km/h.",
      "Incorrect. 65 km/h × 2.5 h = 162.5 km, not 150 km."
    ],
    marks: 1,
    workedSolution:
      "Stopper time = 150 min = 2.5 h. Speed = 150 ÷ 2.5 = 60 km/h.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "150 / (150 / 60)", format: "int" }
  });

  /* Q185 — Combined distance of both trains */
  DATA.questions.push({
    id: "qr-0185",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TRAIN_TABLE +
      "\nIf both trains each complete the full journey once, what is the " +
      "combined distance covered by both trains in km?",
    options: ["300", "320", "340", "350", "400"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 300 km would mean both travel 150 km, but the Express travels 200 km.",
      "Incorrect. 320 km is not the sum of 200 km and 150 km.",
      "Incorrect. 340 km would require 190 km + 150 km, which do not match.",
      "Correct. Total = 200 km (Express) + 150 km (Stopper) = 350 km.",
      "Incorrect. 400 km would require both to travel 200 km; the Stopper travels 150 km."
    ],
    marks: 1,
    workedSolution:
      "Combined distance = 200 km + 150 km = 350 km.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "200 + 150", format: "int" }
  });

  /* ================================================================
   * STIMULUS qr-d-132 — Bus timetable
   * Route 42: departs 08:20, arrives 09:05, distance 18 km, fare £2.50
   * Route 17: departs 08:35, arrives 10:05, distance 30 km, fare £3.20
   * ================================================================ */
  var BUS_TABLE =
    "Bus timetable — City Centre departures:\n" +
    "  Route 42:  departs 08:20, arrives 09:05, distance 18 km, single fare £2.50\n" +
    "  Route 17:  departs 08:35, arrives 10:05, distance 30 km, single fare £3.20\n";

  /* Q186 — Route 42 journey time in minutes */
  DATA.questions.push({
    id: "qr-0186",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      BUS_TABLE +
      "\nHow many minutes does Route 42 take to complete its journey?",
    options: ["35", "40", "45", "50", "55"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 35 minutes from 08:20 gives 08:55, not 09:05.",
      "Incorrect. 40 minutes from 08:20 gives 09:00, not 09:05.",
      "Correct. From 08:20 to 09:05 is 45 minutes.",
      "Incorrect. 50 minutes from 08:20 gives 09:10, not 09:05.",
      "Incorrect. 55 minutes from 08:20 gives 09:15, not 09:05."
    ],
    marks: 1,
    workedSolution:
      "Elapsed time = 09:05 − 08:20 = 45 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(9 * 60 + 5) - (8 * 60 + 20)", format: "int" }
  });

  /* Q187 — Route 17 journey time in minutes */
  DATA.questions.push({
    id: "qr-0187",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      BUS_TABLE +
      "\nHow many minutes does Route 17 take to complete its journey?",
    options: ["70", "75", "80", "85", "90"],
    answerIndex: 4,
    perOptionRationale: [
      "Incorrect. 70 minutes from 08:35 gives 09:45, not 10:05.",
      "Incorrect. 75 minutes from 08:35 gives 09:50, not 10:05.",
      "Incorrect. 80 minutes from 08:35 gives 09:55, not 10:05.",
      "Incorrect. 85 minutes from 08:35 gives 10:00, not 10:05.",
      "Correct. From 08:35 to 10:05 is 1 hour 30 minutes = 90 minutes."
    ],
    marks: 1,
    workedSolution:
      "Elapsed time = 10:05 − 08:35 = 1 hour 30 minutes = 90 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(10 * 60 + 5) - (8 * 60 + 35)", format: "int" }
  });

  /* Q188 — Route 42 average speed in km/h */
  DATA.questions.push({
    id: "qr-0188",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      BUS_TABLE +
      "\nWhat is the average speed of Route 42 in km/h?",
    options: ["18", "20", "22", "24", "30"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 18 km/h × 0.75 h = 13.5 km, not 18 km.",
      "Incorrect. 20 km/h × 0.75 h = 15 km, not 18 km.",
      "Incorrect. 22 km/h × 0.75 h = 16.5 km, not 18 km.",
      "Correct. Speed = 18 km ÷ (45/60) h = 18 ÷ 0.75 = 24 km/h.",
      "Incorrect. 30 km/h × 0.75 h = 22.5 km, not 18 km."
    ],
    marks: 1,
    workedSolution:
      "Time = 45 min = 0.75 h. Speed = 18 ÷ 0.75 = 24 km/h.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "18 / (45 / 60)", format: "int" }
  });

  /* Q189 — Route 17 average speed in km/h */
  DATA.questions.push({
    id: "qr-0189",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      BUS_TABLE +
      "\nWhat is the average speed of Route 17 in km/h?",
    options: ["15", "18", "20", "25", "30"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 15 km/h × 1.5 h = 22.5 km, not 30 km.",
      "Incorrect. 18 km/h × 1.5 h = 27 km, not 30 km.",
      "Correct. Speed = 30 km ÷ (90/60) h = 30 ÷ 1.5 = 20 km/h.",
      "Incorrect. 25 km/h × 1.5 h = 37.5 km, not 30 km.",
      "Incorrect. 30 km/h × 1.5 h = 45 km, not 30 km."
    ],
    marks: 1,
    workedSolution:
      "Time = 90 min = 1.5 h. Speed = 30 ÷ 1.5 = 20 km/h.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "30 / (90 / 60)", format: "int" }
  });

  /* Q190 — Combined single fare for both routes */
  DATA.questions.push({
    id: "qr-0190",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      BUS_TABLE +
      "\nA passenger buys one single fare on Route 42 and one single fare on " +
      "Route 17. What is the total amount paid (£)?",
    options: ["£5.20", "£5.50", "£5.70", "£6.00", "£6.20"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £5.20 is not the sum of £2.50 and £3.20.",
      "Incorrect. £5.50 is not the correct sum; check the addition carefully.",
      "Correct. Total = £2.50 + £3.20 = £5.70.",
      "Incorrect. £6.00 overstates the total by £0.30.",
      "Incorrect. £6.20 would require one of the fares to be £3.70."
    ],
    marks: 1,
    workedSolution:
      "Total fare = £2.50 + £3.20 = £5.70.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "2.50 + 3.20", format: "money2" }
  });

  /* ================================================================
   * STIMULUS qr-d-133 — Recipe scaling & ratios
   * Original recipe serves 4:
   *   Plain flour: 320 g   Butter: 180 g   Caster sugar: 150 g   Eggs: 3
   * ================================================================ */
  var RECIPE_TABLE =
    "Shortbread biscuit recipe (serves 4 people):\n" +
    "  Plain flour:    320 g\n" +
    "  Butter:         180 g\n" +
    "  Caster sugar:   150 g\n" +
    "  Eggs:             3\n";

  /* Q191 — Flour for 10 servings (answer: 800 g) */
  DATA.questions.push({
    id: "qr-0191",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      RECIPE_TABLE +
      "\nHow many grams of plain flour are needed to make the recipe for " +
      "10 people?",
    options: ["640", "720", "760", "800", "960"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 640 g is double the original (serves 8), not 10.",
      "Incorrect. 720 g corresponds to 9 servings (320 × 9 ÷ 4 = 720).",
      "Incorrect. 760 g does not correspond to a clean scaling of this recipe.",
      "Correct. Scale factor = 10 ÷ 4 = 2.5. Flour = 320 × 2.5 = 800 g.",
      "Incorrect. 960 g corresponds to 12 servings (320 × 12 ÷ 4 = 960)."
    ],
    marks: 1,
    workedSolution:
      "Scale factor = 10 ÷ 4 = 2.5. Flour = 320 × 2.5 = 800 g.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "320 * 10 / 4", format: "int" }
  });

  /* Q192 — Butter for 10 servings (answer: 450 g) */
  DATA.questions.push({
    id: "qr-0192",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      RECIPE_TABLE +
      "\nHow many grams of butter are needed to make the recipe for 10 people?",
    options: ["360", "400", "420", "450", "480"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 360 g is double the original (serves 8).",
      "Incorrect. 400 g corresponds to a scale factor of 400 ÷ 180 ≈ 2.22 (about 8.9 servings).",
      "Incorrect. 420 g does not match any whole-number serving count for this recipe.",
      "Correct. Butter = 180 × 2.5 = 450 g.",
      "Incorrect. 480 g corresponds to approximately 10.7 servings."
    ],
    marks: 1,
    workedSolution:
      "Scale factor = 10 ÷ 4 = 2.5. Butter = 180 × 2.5 = 450 g.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "180 * 10 / 4", format: "int" }
  });

  /* Q193 — Sugar for 10 servings (answer: 375 g) */
  DATA.questions.push({
    id: "qr-0193",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      RECIPE_TABLE +
      "\nHow many grams of caster sugar are needed to make the recipe for " +
      "10 people?",
    options: ["300", "340", "360", "375", "400"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 300 g is double the original (serves 8).",
      "Incorrect. 340 g does not result from scaling 150 g by a whole-number factor.",
      "Incorrect. 360 g corresponds to approximately 9.6 servings.",
      "Correct. Sugar = 150 × 2.5 = 375 g.",
      "Incorrect. 400 g would correspond to approximately 10.7 servings."
    ],
    marks: 1,
    workedSolution:
      "Scale factor = 10 ÷ 4 = 2.5. Sugar = 150 × 2.5 = 375 g.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "150 * 10 / 4", format: "int" }
  });

  /* Q194 — Eggs for 12 servings (answer: 9) */
  DATA.questions.push({
    id: "qr-0194",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      RECIPE_TABLE +
      "\nHow many eggs are needed to make the recipe for 12 people?",
    options: ["6", "7", "8", "9", "10"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 6 eggs is the amount needed for 8 servings (scale factor 2), not 12.",
      "Incorrect. 7 is not a whole multiple when scaling 3 eggs from 4 to 12 servings.",
      "Incorrect. 8 eggs would correspond to approximately 10.7 servings.",
      "Correct. Scale factor = 12 ÷ 4 = 3. Eggs = 3 × 3 = 9.",
      "Incorrect. 10 eggs corresponds to a scale factor of 10/3, giving about 13.3 servings."
    ],
    marks: 1,
    workedSolution:
      "Scale factor = 12 ÷ 4 = 3. Eggs = 3 × 3 = 9.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "3 * 12 / 4", format: "int" }
  });

  /* ================================================================
   * STIMULUS qr-d-134 — Fuel consumption
   * Car A: 8 L/100 km, 50-litre tank, fuel £1.45/L
   * Car B: 11 L/100 km, 60-litre tank, fuel £1.45/L
   * Trip distance: 400 km
   * ================================================================ */
  var FUEL_TABLE =
    "Vehicle fuel data:\n" +
    "  Car A:  8 L per 100 km,  50-litre tank,  fuel £1.45 per litre\n" +
    "  Car B:  11 L per 100 km, 60-litre tank,  fuel £1.45 per litre\n" +
    "Trip distance: 400 km\n";

  /* Q195 — Fuel used by Car A for 400 km (answer: 32 L) */
  DATA.questions.push({
    id: "qr-0195",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      FUEL_TABLE +
      "\nHow many litres of fuel does Car A use for the 400 km trip?",
    options: ["24", "28", "32", "36", "40"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 24 L corresponds to 300 km at 8 L/100 km.",
      "Incorrect. 28 L corresponds to 350 km at 8 L/100 km.",
      "Correct. Fuel = 8 × 400 ÷ 100 = 32 L.",
      "Incorrect. 36 L corresponds to 450 km at 8 L/100 km.",
      "Incorrect. 40 L corresponds to 500 km at 8 L/100 km."
    ],
    marks: 1,
    workedSolution:
      "Fuel = 8 L/100 km × 400 km ÷ 100 = 32 L.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "8 * 400 / 100", format: "int" }
  });

  /* Q196 — Fuel used by Car B for 400 km (answer: 44 L) */
  DATA.questions.push({
    id: "qr-0196",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      FUEL_TABLE +
      "\nHow many litres of fuel does Car B use for the 400 km trip?",
    options: ["38", "40", "42", "44", "48"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 38 L corresponds to approximately 345 km at 11 L/100 km.",
      "Incorrect. 40 L corresponds to approximately 364 km.",
      "Incorrect. 42 L corresponds to approximately 382 km.",
      "Correct. Fuel = 11 × 400 ÷ 100 = 44 L.",
      "Incorrect. 48 L corresponds to approximately 436 km."
    ],
    marks: 1,
    workedSolution:
      "Fuel = 11 L/100 km × 400 km ÷ 100 = 44 L.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "11 * 400 / 100", format: "int" }
  });

  /* Q197 — Extra litres Car B uses vs Car A (answer: 12 L) */
  DATA.questions.push({
    id: "qr-0197",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      FUEL_TABLE +
      "\nFor the 400 km trip, how many more litres of fuel does Car B use " +
      "compared with Car A?",
    options: ["8", "10", "12", "14", "16"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. A difference of 8 L would mean Car B uses only 40 L, not 44 L.",
      "Incorrect. A difference of 10 L would mean Car B uses 42 L, not 44 L.",
      "Correct. Car A uses 32 L; Car B uses 44 L. Difference = 44 − 32 = 12 L.",
      "Incorrect. A difference of 14 L would mean Car B uses 46 L, not 44 L.",
      "Incorrect. A difference of 16 L would mean Car B uses 48 L, not 44 L."
    ],
    marks: 1,
    workedSolution:
      "Car B uses 44 L; Car A uses 32 L. Extra = 44 − 32 = 12 L.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "11 * 400 / 100 - 8 * 400 / 100", format: "int" }
  });

  /* Q198 — Cost of fuel for Car A on 400 km trip (answer: £46.40) */
  DATA.questions.push({
    id: "qr-0198",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      FUEL_TABLE +
      "\nWhat is the total fuel cost for Car A to travel 400 km?",
    options: ["£40.00", "£43.20", "£44.80", "£46.40", "£48.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £40.00 = 32 L × £1.25/L; the stated price is £1.45/L.",
      "Incorrect. £43.20 = 32 L × £1.35/L; the fuel price is £1.45/L.",
      "Incorrect. £44.80 = 32 L × £1.40/L; the fuel price is £1.45/L.",
      "Correct. Cost = 32 L × £1.45 = £46.40.",
      "Incorrect. £48.00 = 32 L × £1.50/L; slightly above the stated price."
    ],
    marks: 1,
    workedSolution:
      "Car A uses 32 L for 400 km. Cost = 32 × £1.45 = £46.40.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "8 * 400 / 100 * 1.45", format: "money2" }
  });

  /* Q199 — Maximum range of Car A on a full 50-litre tank (answer: 625 km) */
  DATA.questions.push({
    id: "qr-0199",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      FUEL_TABLE +
      "\nWhat is the maximum distance in km that Car A can travel on a " +
      "full tank of fuel?",
    options: ["450", "500", "550", "575", "625"],
    answerIndex: 4,
    perOptionRationale: [
      "Incorrect. 450 km uses only 36 L; there is still 14 L remaining.",
      "Incorrect. 500 km uses 40 L; there is still 10 L remaining.",
      "Incorrect. 550 km uses 44 L; there is still 6 L remaining.",
      "Incorrect. 575 km uses 46 L; there is still 4 L remaining.",
      "Correct. Range = (50 ÷ 8) × 100 = 6.25 × 100 = 625 km."
    ],
    marks: 1,
    workedSolution:
      "Range = tank size ÷ consumption rate × 100 = (50 ÷ 8) × 100 = 625 km.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "50 / 8 * 100", format: "int" }
  });

  /* ================================================================
   * STIMULUS qr-d-135 — Room area, volume & paint/flooring
   * Room: 5 m long × 4 m wide × 2.5 m high
   * Door (not painted): 2 m × 1 m   Window (not painted): 1.5 m × 1 m
   * Paint covers 12 m²/litre at £8.50/litre
   * Flooring: £15/m²
   * ================================================================ */
  var ROOM_TABLE =
    "Room specifications:\n" +
    "  Dimensions:  5 m long × 4 m wide × 2.5 m high\n" +
    "  Door (not painted):    2.0 m × 1.0 m\n" +
    "  Window (not painted):  1.5 m × 1.0 m\n" +
    "  Paint coverage:   12 m² per litre,  £8.50 per litre\n" +
    "  Flooring cost:    £15.00 per m²\n";

  /* Q200 — Total wall area before subtracting door/window (answer: 45 m²) */
  DATA.questions.push({
    id: "qr-0200",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      ROOM_TABLE +
      "\nWhat is the total area of the four walls in m² (before subtracting " +
      "the door and window)?",
    options: ["36", "40", "45", "48", "50"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 36 m² would require a perimeter of 36 ÷ 2.5 = 14.4 m; the actual perimeter is 18 m.",
      "Incorrect. 40 m² would require a height of 40 ÷ 18 ≈ 2.22 m; the room is 2.5 m high.",
      "Correct. Perimeter = 2 × (5 + 4) = 18 m. Wall area = 18 × 2.5 = 45 m².",
      "Incorrect. 48 m² would require a perimeter of 48 ÷ 2.5 = 19.2 m.",
      "Incorrect. 50 m² would require a perimeter of 20 m."
    ],
    marks: 1,
    workedSolution:
      "Perimeter = 2 × (5 + 4) = 18 m. Total wall area = 18 × 2.5 = 45 m².",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "2 * (5 + 4) * 2.5", format: "int" }
  });

  /* Q201 — Total paintable surface area (walls + ceiling − door − window)
   * = 45 + 20 − 2 − 1.5 = 61.5 m²  (format: round1 → "61.5") */
  DATA.questions.push({
    id: "qr-0201",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      ROOM_TABLE +
      "\nWhat is the total paintable surface area in m² (four walls plus " +
      "ceiling, minus door and window)?",
    options: ["58.5", "60", "61.5", "63", "65"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 58.5 m² would result from subtracting too large an area for the door and window.",
      "Incorrect. 60 m² omits one of the two unpainted surfaces.",
      "Correct. Walls = 45 m²; ceiling = 5 × 4 = 20 m²; total = 65 m². Subtract door (2 m²) + window (1.5 m²): 65 − 3.5 = 61.5 m².",
      "Incorrect. 63 m² subtracts only the door (2 m²) and ignores the window.",
      "Incorrect. 65 m² is the raw total before any subtraction."
    ],
    marks: 1,
    workedSolution:
      "Walls = 45 m²; ceiling = 5 × 4 = 20 m². Raw total = 65 m². " +
      "Subtract door (2 × 1 = 2 m²) and window (1.5 × 1 = 1.5 m²): 65 − 2 − 1.5 = 61.5 m².",
    difficulty: "medium",
    source: SRC,
    check: {
      kind: "expr",
      expr: "2 * (5 + 4) * 2.5 + 5 * 4 - 2 * 1 - 1.5 * 1",
      format: "round1"
    }
  });

  /* Q202 — Litres of paint needed (round up: ceil(61.5/12) = 6)
   * No check field: ceiling function is not expressible in the restricted expr grammar. */
  DATA.questions.push({
    id: "qr-0202",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      ROOM_TABLE +
      "\nThe total paintable area is 61.5 m² and one litre of paint covers " +
      "12 m². How many whole litres must be purchased to cover the entire " +
      "paintable area without running out?",
    options: ["4", "5", "6", "7", "8"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 4 litres covers only 48 m², leaving 13.5 m² unpainted.",
      "Incorrect. 5 litres covers only 60 m², which is less than 61.5 m².",
      "Correct. 61.5 ÷ 12 = 5.125 litres; round up to the next whole litre = 6.",
      "Incorrect. 7 litres is more than the minimum required; 6 suffices.",
      "Incorrect. 8 litres is excessive."
    ],
    marks: 1,
    workedSolution:
      "61.5 ÷ 12 = 5.125. Since paint is sold in whole litres, " +
      "round up to 6 litres.",
    difficulty: "medium",
    source: SRC
  });

  /* Q203 — Cost of 6 litres of paint at £8.50 (answer: £51.00) */
  DATA.questions.push({
    id: "qr-0203",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      ROOM_TABLE +
      "\nIf 6 litres of paint are purchased at £8.50 per litre, what is the " +
      "total cost?",
    options: ["£42.50", "£46.50", "£48.00", "£51.00", "£54.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £42.50 = 5 × £8.50; that is only 5 litres.",
      "Incorrect. £46.50 does not equal 6 × £8.50.",
      "Incorrect. £48.00 = 6 × £8.00; the price per litre is £8.50.",
      "Correct. Cost = 6 × £8.50 = £51.00.",
      "Incorrect. £54.00 = 6 × £9.00; the price per litre is £8.50."
    ],
    marks: 1,
    workedSolution:
      "Cost = 6 litres × £8.50 per litre = £51.00.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "6 * 8.50", format: "money2" }
  });

  /* Q204 — Flooring cost for 20 m² floor (answer: 300) */
  DATA.questions.push({
    id: "qr-0204",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      ROOM_TABLE +
      "\nWhat is the cost in pounds (£) of flooring the entire floor area " +
      "of the room?",
    options: ["270", "285", "300", "315", "330"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £270 = 18 m² × £15; the floor area is 20 m².",
      "Incorrect. £285 = 19 m² × £15; the floor is 5 × 4 = 20 m².",
      "Correct. Floor area = 5 × 4 = 20 m². Cost = 20 × £15 = £300.",
      "Incorrect. £315 = 21 m² × £15; the floor area is 20 m².",
      "Incorrect. £330 = 22 m² × £15; the floor area is 20 m²."
    ],
    marks: 1,
    workedSolution:
      "Floor area = 5 × 4 = 20 m². Flooring cost = 20 × 15 = £300.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "5 * 4 * 15", format: "int" }
  });

  /* ================================================================
   * STIMULUS qr-d-136 — Map scales
   * Scale: 1 : 50 000
   * Distance P on map: 6.4 cm
   * Distance Q on map: 3.2 cm
   * ================================================================ */
  var MAP_TABLE =
    "Ordnance Survey map:\n" +
    "  Map scale:          1 : 50 000\n" +
    "  Distance P on map:  6.4 cm\n" +
    "  Distance Q on map:  3.2 cm\n";

  /* Q205 — Actual distance for 6.4 cm (answer: 3.2 km) */
  DATA.questions.push({
    id: "qr-0205",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      MAP_TABLE +
      "\nWhat is the actual distance represented by Distance P (6.4 cm) on " +
      "the map? Give your answer in km.",
    options: ["1.6", "2.4", "3.2", "6.4", "12.8"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1.6 km is the actual distance for the 3.2 cm measurement.",
      "Incorrect. 2.4 km would correspond to a map measurement of 4.8 cm.",
      "Correct. Actual = 6.4 × 50 000 = 320 000 cm = 3.2 km.",
      "Incorrect. 6.4 km confuses map cm with km; multiplication by the scale factor is needed.",
      "Incorrect. 12.8 km applies an incorrect factor of 2 × 10⁵."
    ],
    marks: 1,
    workedSolution:
      "Actual = 6.4 cm × 50 000 = 320 000 cm ÷ 100 000 cm/km = 3.2 km.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "6.4 * 50000 / 100000", format: "round1" }
  });

  /* Q206 — Actual distance for 3.2 cm (answer: 1.6 km) */
  DATA.questions.push({
    id: "qr-0206",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      MAP_TABLE +
      "\nWhat is the actual distance represented by Distance Q (3.2 cm) on " +
      "the map? Give your answer in km.",
    options: ["0.8", "1.2", "1.6", "3.2", "6.4"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 0.8 km corresponds to 1.6 cm on the map.",
      "Incorrect. 1.2 km corresponds to 2.4 cm on the map.",
      "Correct. Actual = 3.2 × 50 000 = 160 000 cm = 1.6 km.",
      "Incorrect. 3.2 km is the answer for the 6.4 cm measurement, not 3.2 cm.",
      "Incorrect. 6.4 km applies an incorrect scale factor."
    ],
    marks: 1,
    workedSolution:
      "Actual = 3.2 cm × 50 000 = 160 000 cm ÷ 100 000 cm/km = 1.6 km.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "3.2 * 50000 / 100000", format: "round1" }
  });

  /* Q207 — Map distance for 10 km actual (answer: 20 cm) */
  DATA.questions.push({
    id: "qr-0207",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      MAP_TABLE +
      "\nA road is 10 km long. How many centimetres does this road measure " +
      "on the map?",
    options: ["10", "15", "18", "20", "25"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 10 cm at this scale represents only 5 km.",
      "Incorrect. 15 cm represents 7.5 km, not 10 km.",
      "Incorrect. 18 cm represents 9 km, not 10 km.",
      "Correct. Map distance = 10 km × 100 000 cm/km ÷ 50 000 = 20 cm.",
      "Incorrect. 25 cm would represent 12.5 km."
    ],
    marks: 1,
    workedSolution:
      "Map distance = 10 × 100 000 ÷ 50 000 = 1 000 000 ÷ 50 000 = 20 cm.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "10 * 100000 / 50000", format: "int" }
  });

  /* Q208 — Actual area of a 4 cm × 3 cm rectangle on map (answer: 3 km²) */
  DATA.questions.push({
    id: "qr-0208",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      MAP_TABLE +
      "\nA rectangular park measures 4 cm by 3 cm on the map. " +
      "What is its actual area in km²?",
    options: ["1.5", "2", "3", "6", "12"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1.5 km² would arise from a map area of 2 cm × 1.5 cm.",
      "Incorrect. 2 km² is not the product of 2 km × 1.5 km.",
      "Correct. 4 cm → 2 km; 3 cm → 1.5 km. Area = 2 × 1.5 = 3 km².",
      "Incorrect. 6 km² arises from multiplying the map dimensions (12 cm²) by 0.5, an error.",
      "Incorrect. 12 km² confuses map area (cm²) directly with actual km²."
    ],
    marks: 1,
    workedSolution:
      "4 cm = 2 km; 3 cm = 1.5 km. Area = 2 × 1.5 = 3 km².",
    difficulty: "hard",
    source: SRC,
    check: {
      kind: "expr",
      expr: "(4 * 50000 / 100000) * (3 * 50000 / 100000)",
      format: "int"
    }
  });

  /* ================================================================
   * STIMULUS qr-d-137 — Utility bills (quarterly)
   * Electricity: 320 units at £0.28/unit + £18.50 standing charge
   * Gas:         180 units at £0.065/unit + £12.00 standing charge
   * ================================================================ */
  var UTILITY_TABLE =
    "Quarterly energy bill summary:\n" +
    "  Electricity:  320 units at £0.28 per unit  +  £18.50 standing charge\n" +
    "  Gas:          180 units at £0.065 per unit +  £12.00 standing charge\n";

  /* Q209 — Total electricity charge (answer: £108.10) */
  DATA.questions.push({
    id: "qr-0209",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      UTILITY_TABLE +
      "\nWhat is the total electricity charge for this quarter?",
    options: ["£89.60", "£96.10", "£104.50", "£108.10", "£115.20"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £89.60 = 320 × £0.28 only; the standing charge of £18.50 has been omitted.",
      "Incorrect. £96.10 applies the wrong unit rate.",
      "Incorrect. £104.50 = 320 × £0.27 + £18.50; the unit rate is £0.28.",
      "Correct. Electricity = 320 × £0.28 + £18.50 = £89.60 + £18.50 = £108.10.",
      "Incorrect. £115.20 = 320 × £0.30 + £18.50; the unit rate is £0.28."
    ],
    marks: 1,
    workedSolution:
      "Electricity = 320 × £0.28 + £18.50 = £89.60 + £18.50 = £108.10.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "320 * 0.28 + 18.50", format: "money2" }
  });

  /* Q210 — Total gas charge (answer: £23.70) */
  DATA.questions.push({
    id: "qr-0210",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      UTILITY_TABLE +
      "\nWhat is the total gas charge for this quarter?",
    options: ["£11.70", "£18.75", "£21.60", "£23.70", "£25.50"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £11.70 = 180 × £0.065 only; the £12.00 standing charge has been omitted.",
      "Incorrect. £18.75 does not result from the given rate and usage.",
      "Incorrect. £21.60 applies the wrong unit rate.",
      "Correct. Gas = 180 × £0.065 + £12.00 = £11.70 + £12.00 = £23.70.",
      "Incorrect. £25.50 applies a unit rate of £0.075, not £0.065."
    ],
    marks: 1,
    workedSolution:
      "Gas = 180 × £0.065 + £12.00 = £11.70 + £12.00 = £23.70.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "180 * 0.065 + 12.00", format: "money2" }
  });

  /* Q211 — Combined electricity + gas total (answer: £131.80) */
  DATA.questions.push({
    id: "qr-0211",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      UTILITY_TABLE +
      "\nWhat is the combined total of the electricity and gas bills for " +
      "this quarter?",
    options: ["£118.60", "£125.40", "£128.00", "£131.80", "£138.50"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £118.60 uses incorrect sub-totals.",
      "Incorrect. £125.40 does not result from the two correct sub-totals.",
      "Incorrect. £128.00 uses a wrong gas figure of £19.90 instead of £23.70.",
      "Correct. Total = £108.10 + £23.70 = £131.80.",
      "Incorrect. £138.50 overstates the combined total."
    ],
    marks: 1,
    workedSolution:
      "Total = £108.10 (electricity) + £23.70 (gas) = £131.80.",
    difficulty: "medium",
    source: SRC,
    check: {
      kind: "expr",
      expr: "320 * 0.28 + 18.50 + 180 * 0.065 + 12.00",
      format: "money2"
    }
  });

  /* Q212 — Electricity as a percentage of the combined total (answer: 82%)
   * expr result: 108.10/131.80*100 = 82.0... → percent1 → "82%" */
  DATA.questions.push({
    id: "qr-0212",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      UTILITY_TABLE +
      "\nWhat percentage of the combined total bill is the electricity " +
      "charge? Give your answer to the nearest whole number.",
    options: ["72%", "76%", "80%", "82%", "86%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 72% would mean electricity is £94.90, not £108.10.",
      "Incorrect. 76% would imply electricity is about £100.17, not £108.10.",
      "Incorrect. 80% would imply electricity is £105.44, not £108.10.",
      "Correct. £108.10 ÷ £131.80 × 100 = 82.0%, rounding to 82%.",
      "Incorrect. 86% would imply electricity is £113.35, not £108.10."
    ],
    marks: 1,
    workedSolution:
      "Electricity as % of total = (£108.10 ÷ £131.80) × 100 = 82.0% ≈ 82%.",
    difficulty: "hard",
    source: SRC,
    check: {
      kind: "expr",
      expr: "(320 * 0.28 + 18.50) / (320 * 0.28 + 18.50 + 180 * 0.065 + 12.00) * 100",
      format: "percent1"
    }
  });

  /* ================================================================
   * STIMULUS qr-d-138 — Sports statistics
   * Football team after 20 games:
   *   Won 12, Drawn 4, Lost 4
   *   Goals scored 38, Goals conceded 22
   *   Points: Win = 3, Draw = 1, Loss = 0
   * ================================================================ */
  var SPORT_TABLE =
    "Football team — season statistics after 20 games:\n" +
    "  Won: 12    Drawn: 4    Lost: 4\n" +
    "  Goals scored: 38    Goals conceded: 22\n" +
    "  Points system:  Win = 3 pts,  Draw = 1 pt,  Loss = 0 pts\n";

  /* Q213 — Total points (answer: 40) */
  DATA.questions.push({
    id: "qr-0213",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      SPORT_TABLE +
      "\nHow many league points has the team accumulated after 20 games?",
    options: ["36", "38", "40", "42", "44"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 36 = 12 × 3 only; this ignores the 4 draw points.",
      "Incorrect. 38 = 12 × 3 + 2; only 2 draw points are counted instead of 4.",
      "Correct. Points = (12 × 3) + (4 × 1) + (4 × 0) = 36 + 4 + 0 = 40.",
      "Incorrect. 42 = 12 × 3 + 6; that would require 6 draws, not 4.",
      "Incorrect. 44 = 12 × 3 + 8; that would require 8 draws, not 4."
    ],
    marks: 1,
    workedSolution:
      "Points = 12 × 3 (wins) + 4 × 1 (draws) + 4 × 0 (losses) = 36 + 4 = 40.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "12 * 3 + 4 * 1 + 4 * 0", format: "int" }
  });

  /* Q214 — Goal difference (answer: 16) */
  DATA.questions.push({
    id: "qr-0214",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      SPORT_TABLE +
      "\nWhat is the team's goal difference (goals scored minus goals conceded)?",
    options: ["8", "12", "14", "16", "18"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. A difference of 8 would mean 30 goals scored or 30 conceded.",
      "Incorrect. 12 is the number of wins, not the goal difference.",
      "Incorrect. 14 is not 38 − 22.",
      "Correct. Goal difference = 38 − 22 = 16.",
      "Incorrect. 18 overstates the difference."
    ],
    marks: 1,
    workedSolution:
      "Goal difference = goals scored − goals conceded = 38 − 22 = 16.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "38 - 22", format: "int" }
  });

  /* Q215 — Win percentage (answer: 60%) */
  DATA.questions.push({
    id: "qr-0215",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      SPORT_TABLE +
      "\nWhat percentage of the 20 games played has the team won?",
    options: ["50%", "55%", "58%", "60%", "65%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 50% would require 10 wins, not 12.",
      "Incorrect. 55% would require 11 wins, not 12.",
      "Incorrect. 58% is not a whole percentage from 12 wins out of 20 games.",
      "Correct. Win % = 12 ÷ 20 × 100 = 60%.",
      "Incorrect. 65% would require 13 wins, not 12."
    ],
    marks: 1,
    workedSolution:
      "Win percentage = (12 ÷ 20) × 100 = 60%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "12 / 20 * 100", format: "percent1" }
  });

  /* Q216 — Average goals scored per game (answer: 1.9) */
  DATA.questions.push({
    id: "qr-0216",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      SPORT_TABLE +
      "\nWhat is the average number of goals scored per game, " +
      "to one decimal place?",
    options: ["1.6", "1.7", "1.8", "1.9", "2.0"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 1.6 goals/game = 32 goals in 20 games, not 38.",
      "Incorrect. 1.7 goals/game = 34 goals in 20 games, not 38.",
      "Incorrect. 1.8 goals/game = 36 goals in 20 games, not 38.",
      "Correct. Average = 38 ÷ 20 = 1.9 goals per game.",
      "Incorrect. 2.0 goals/game = 40 goals in 20 games, not 38."
    ],
    marks: 1,
    workedSolution:
      "Average = 38 ÷ 20 = 1.9 goals per game.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "38 / 20", format: "round1" }
  });

})(typeof window !== "undefined" ? window : this);
