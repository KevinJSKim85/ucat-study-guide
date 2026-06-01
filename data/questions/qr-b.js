/*
 * qr-b.js — Quantitative Reasoning questions, set B (Phase 1).
 *
 * 40 qrData MCQs (5 options each, calculator AVAILABLE) grouped into 8 data
 * stimuli on health/science themes.  Every item carries a `check` object so
 * tools/validate.js can independently RECOMPUTE the stored numeric answer.
 *
 * Stimulus IDs : qr-d-116 .. qr-d-123
 * Question IDs : qr-0141  .. qr-0180
 *
 * All items: source "Original — written to UCAT 2026 format", marks 1,
 * interaction mcq, type qrData, section QR.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] qr-b.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ====================================================================== *
   * Stimulus qr-d-116 — A&E department average wait times (minutes)        *
   * Mon 42 | Tue 35 | Wed 58 | Thu 47 | Fri 63 | Sat 71 | Sun 55          *
   * ====================================================================== */
  var TABLE_116 =
    "Average A&E wait times (minutes) — Riverside General Hospital:\n" +
    "  Monday: 42   Tuesday: 35   Wednesday: 58\n" +
    "  Thursday: 47   Friday: 63   Saturday: 71   Sunday: 55\n";

  /* qr-0141: mean over all 7 days = (42+35+58+47+63+71+55)/7 = 371/7 = 53 */
  DATA.questions.push({
    id: "qr-0141",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem: TABLE_116 + "\nWhat was the mean (average) wait time across all seven days?",
    options: ["49", "51", "53", "55", "57"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 49 min is too low; the total is 371 min, which divided by 7 gives 53 min.",
      "Incorrect. 51 min under-counts; verify by summing all seven values: 371 ÷ 7 = 53.",
      "Correct. Sum = 42+35+58+47+63+71+55 = 371; mean = 371 ÷ 7 = 53 min.",
      "Incorrect. 55 min is Sunday's figure, not the mean.",
      "Incorrect. 57 min over-estimates; the true mean is 53 min."
    ],
    marks: 1,
    workedSolution:
      "Add all seven values: 42 + 35 + 58 + 47 + 63 + 71 + 55 = 371 minutes. " +
      "Divide by 7 days: 371 ÷ 7 = 53 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(42+35+58+47+63+71+55)/7", format: "int" }
  });

  /* qr-0142: % increase Mon→Fri = (63-42)/42*100 = 50% */
  DATA.questions.push({
    id: "qr-0142",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_116 +
      "\nBy what percentage did the average wait time increase from Monday to Friday?",
    options: ["33.3%", "40.0%", "45.2%", "50%", "55.0%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 33.3% uses the wrong base or wrong increase value.",
      "Incorrect. 40% would require a rise of 16.8 min on 42 min, but the rise was 21 min.",
      "Incorrect. 45.2% is not the result of (63−42)÷42×100.",
      "Correct. Percentage increase = (63 − 42) ÷ 42 × 100 = 21 ÷ 42 × 100 = 50.0%.",
      "Incorrect. 55% over-states the rise; the increase is exactly 21 min on a base of 42 min."
    ],
    marks: 1,
    workedSolution:
      "Percentage increase = (new − old) ÷ old × 100 = (63 − 42) ÷ 42 × 100 " +
      "= 21 ÷ 42 × 100 = 50.0%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(63-42)/42*100", format: "percent1" }
  });

  /* qr-0143: difference Sat − Tue = 71 − 35 = 36 */
  DATA.questions.push({
    id: "qr-0143",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_116 +
      "\nHow many minutes longer was the average wait on Saturday than on Tuesday?",
    options: ["28", "32", "36", "38", "44"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 28 min is the difference between Thursday (47) and Saturday (71) minus 4; recalculate directly.",
      "Incorrect. 32 min is not 71 − 35.",
      "Correct. Saturday wait = 71 min; Tuesday wait = 35 min; difference = 71 − 35 = 36 min.",
      "Incorrect. 38 min would correspond to Saturday 73 and Tuesday 35, which is not the case.",
      "Incorrect. 44 min over-states the gap; the correct difference is 36 min."
    ],
    marks: 1,
    workedSolution:
      "Saturday = 71 min; Tuesday = 35 min. Difference = 71 − 35 = 36 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "71-35", format: "int" }
  });

  /* qr-0144: total Mon–Fri = 42+35+58+47+63 = 245 */
  DATA.questions.push({
    id: "qr-0144",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_116 +
      "\nWhat is the total combined wait time across the five weekdays " +
      "(Monday to Friday)?",
    options: ["225", "235", "240", "245", "256"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 225 min omits or under-counts at least one day's figure.",
      "Incorrect. 235 min is 10 short of the correct total.",
      "Incorrect. 240 min is 5 short; recheck Friday's value of 63.",
      "Correct. 42 + 35 + 58 + 47 + 63 = 245 minutes across the five weekdays.",
      "Incorrect. 256 min over-counts; the correct sum of Mon–Fri is 245."
    ],
    marks: 1,
    workedSolution:
      "Mon 42 + Tue 35 + Wed 58 + Thu 47 + Fri 63 = 245 minutes.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "42+35+58+47+63", format: "int" }
  });

  /* qr-0145: % of days with wait > 50 min → Wed58, Fri63, Sat71, Sun55 = 4/7 = 57.1% */
  DATA.questions.push({
    id: "qr-0145",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_116 +
      "\nWhat percentage of days had an average wait time greater than 50 minutes? " +
      "Give your answer to one decimal place.",
    options: ["42.9%", "50.0%", "57.1%", "62.5%", "71.4%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 42.9% = 3/7; only three days are at or below 50 min, not above.",
      "Incorrect. 50% would mean 3.5 out of 7 days, which is not possible.",
      "Correct. Days above 50 min: Wed (58), Fri (63), Sat (71), Sun (55) = 4 days. 4 ÷ 7 × 100 = 57.1%.",
      "Incorrect. 62.5% = 5/8; there are 7 days, not 8.",
      "Incorrect. 71.4% = 5/7; only 4 of the 7 days exceed 50 min."
    ],
    marks: 1,
    workedSolution:
      "Days exceeding 50 min: Wednesday 58, Friday 63, Saturday 71, Sunday 55 — " +
      "that is 4 days. Percentage = 4 ÷ 7 × 100 = 57.142…% ≈ 57.1%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "4/7*100", format: "percent1" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-117 — Paediatric medication dosage by weight             *
   * Child A 20 kg 4 mg/kg | B 25 kg 4 mg/kg | C 30 kg 3 mg/kg             *
   * D 15 kg 5 mg/kg | E 40 kg 2 mg/kg                                     *
   * ====================================================================== */
  var TABLE_117 =
    "Paediatric antibiotic dosing — Ward 4:\n" +
    "  Child A: weight 20 kg, dose rate 4 mg/kg\n" +
    "  Child B: weight 25 kg, dose rate 4 mg/kg\n" +
    "  Child C: weight 30 kg, dose rate 3 mg/kg\n" +
    "  Child D: weight 15 kg, dose rate 5 mg/kg\n" +
    "  Child E: weight 40 kg, dose rate 2 mg/kg\n";

  /* qr-0146: total dose = 80+100+90+75+80 = 425 mg */
  DATA.questions.push({
    id: "qr-0146",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_117 +
      "\nWhat is the total dose (mg) to be prepared for all five children combined?",
    options: ["395", "410", "415", "425", "440"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 395 mg omits or under-states one or more individual doses.",
      "Incorrect. 410 mg is 15 short of the correct total; recheck Child C (90 mg) and Child D (75 mg).",
      "Incorrect. 415 mg is 10 short; verify Child D = 15 × 5 = 75 mg.",
      "Correct. A: 20×4=80, B: 25×4=100, C: 30×3=90, D: 15×5=75, E: 40×2=80. Total = 80+100+90+75+80 = 425 mg.",
      "Incorrect. 440 mg over-counts; the correct total is 425 mg."
    ],
    marks: 1,
    workedSolution:
      "Individual doses — A: 20×4=80 mg; B: 25×4=100 mg; C: 30×3=90 mg; " +
      "D: 15×5=75 mg; E: 40×2=80 mg. Total = 80+100+90+75+80 = 425 mg.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "20*4+25*4+30*3+15*5+40*2", format: "int" }
  });

  /* qr-0147: Child B dose in grams = 100/1000 = 0.1 g */
  DATA.questions.push({
    id: "qr-0147",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_117 +
      "\nChild B's total dose expressed in grams is:",
    options: ["0.04", "0.08", "0.1", "0.25", "1"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 0.04 g = 40 mg; Child B's dose is 100 mg.",
      "Incorrect. 0.08 g = 80 mg; that is Child A's dose, not Child B's.",
      "Correct. Child B dose = 25 kg × 4 mg/kg = 100 mg = 100 ÷ 1000 = 0.1 g.",
      "Incorrect. 0.25 g = 250 mg; far higher than Child B's actual dose.",
      "Incorrect. 1 g = 1000 mg; this is ten times Child B's dose."
    ],
    marks: 1,
    workedSolution:
      "Child B dose = 25 × 4 = 100 mg. Converting to grams: 100 ÷ 1000 = 0.1 g.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "100/1000", format: "round1" }
  });

  /* qr-0148: mean dose = 425/5 = 85 mg */
  DATA.questions.push({
    id: "qr-0148",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_117 +
      "\nWhat is the mean dose across all five children?",
    options: ["75", "80", "85", "90", "95"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 75 mg is Child D's individual dose, not the mean of all five.",
      "Incorrect. 80 mg is Child A's (or E's) dose; the mean is higher.",
      "Correct. Total = 425 mg across 5 children; mean = 425 ÷ 5 = 85 mg.",
      "Incorrect. 90 mg is Child C's individual dose.",
      "Incorrect. 95 mg is above the true mean of 85 mg."
    ],
    marks: 1,
    workedSolution:
      "Total dose = 425 mg (calculated above). Mean = 425 ÷ 5 = 85 mg.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(20*4+25*4+30*3+15*5+40*2)/5", format: "int" }
  });

  /* qr-0149: % more Child E vs Child D = (80-75)/75*100 = 6.7% */
  DATA.questions.push({
    id: "qr-0149",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_117 +
      "\nBy what percentage is Child E's dose greater than Child D's dose? " +
      "Give your answer to one decimal place.",
    options: ["5.0%", "6.3%", "6.7%", "7.1%", "8.3%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 5.0% would imply a difference of 3.75 mg on a base of 75 mg.",
      "Incorrect. 6.3% uses the wrong base; use Child D (75 mg) as the denominator.",
      "Correct. E = 80 mg, D = 75 mg. Difference = 5 mg. 5 ÷ 75 × 100 = 6.666…% ≈ 6.7%.",
      "Incorrect. 7.1% incorrectly uses Child E's dose (80 mg) as the base.",
      "Incorrect. 8.3% = 5/60; neither 60 nor that ratio matches the data."
    ],
    marks: 1,
    workedSolution:
      "Child E = 40×2 = 80 mg; Child D = 15×5 = 75 mg. " +
      "Percentage difference = (80−75) ÷ 75 × 100 = 5 ÷ 75 × 100 = 6.7%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(80-75)/75*100", format: "percent1" }
  });

  /* qr-0150: doses of Child C if concentration 15 mg/mL = 90/15 = 6 mL */
  DATA.questions.push({
    id: "qr-0150",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_117 +
      "\nThe antibiotic is supplied as a suspension at 15 mg/mL. " +
      "What volume (in mL) should be drawn up for Child C?",
    options: ["4", "5", "6", "7", "9"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 4 mL × 15 mg/mL = 60 mg; Child C requires 90 mg.",
      "Incorrect. 5 mL × 15 mg/mL = 75 mg; still 15 mg short of Child C's dose.",
      "Correct. Child C dose = 30×3 = 90 mg. Volume = 90 ÷ 15 mg/mL = 6 mL.",
      "Incorrect. 7 mL × 15 mg/mL = 105 mg; this exceeds Child C's requirement.",
      "Incorrect. 9 mL × 15 mg/mL = 135 mg; far too high."
    ],
    marks: 1,
    workedSolution:
      "Child C dose = 30 kg × 3 mg/kg = 90 mg. " +
      "Volume = dose ÷ concentration = 90 ÷ 15 = 6 mL.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(30*3)/15", format: "int" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-118 — Hospital ward occupancy                            *
   * Ward A: 40 beds, 34 occupied | B: 25, 20 | C: 50, 47 | D: 30, 27      *
   * E: 20, 14                                                               *
   * ====================================================================== */
  var TABLE_118 =
    "Ward occupancy — St Clement's Hospital (current snapshot):\n" +
    "  Ward A: 40 beds total, 34 occupied\n" +
    "  Ward B: 25 beds total, 20 occupied\n" +
    "  Ward C: 50 beds total, 47 occupied\n" +
    "  Ward D: 30 beds total, 27 occupied\n" +
    "  Ward E: 20 beds total, 14 occupied\n";

  /* qr-0151: total beds = 40+25+50+30+20 = 165 */
  DATA.questions.push({
    id: "qr-0151",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_118 + "\nWhat is the total number of beds across all five wards?",
    options: ["145", "155", "160", "165", "170"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 145 is the total of occupied beds, not total capacity.",
      "Incorrect. 155 omits 10 beds; recheck by summing all five ward capacities.",
      "Incorrect. 160 is 5 short; ensure Ward C's 50 beds are included.",
      "Correct. 40 + 25 + 50 + 30 + 20 = 165 beds total.",
      "Incorrect. 170 over-counts; the correct sum of capacities is 165."
    ],
    marks: 1,
    workedSolution:
      "Total beds = 40 (Ward A) + 25 (B) + 50 (C) + 30 (D) + 20 (E) = 165.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "40+25+50+30+20", format: "int" }
  });

  /* qr-0152: overall occupancy % = 142/165*100 = 86.1% */
  DATA.questions.push({
    id: "qr-0152",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_118 +
      "\nWhat is the overall occupancy rate across all five wards? " +
      "Give your answer to one decimal place.",
    options: ["84.2%", "85.0%", "85.6%", "86.1%", "88.5%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 84.2% uses an incorrect total for either occupied beds or capacity.",
      "Incorrect. 85.0% is not the result of 142 ÷ 165 × 100.",
      "Incorrect. 85.6% rounds or totals incorrectly; check that occupied total is 142.",
      "Correct. Total occupied = 34+20+47+27+14 = 142; total beds = 165. Rate = 142÷165×100 = 86.1%.",
      "Incorrect. 88.5% over-estimates; verify with 142 ÷ 165."
    ],
    marks: 1,
    workedSolution:
      "Total occupied = 34+20+47+27+14 = 142. Total beds = 165. " +
      "Occupancy = 142 ÷ 165 × 100 = 86.060…% ≈ 86.1%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "142/165*100", format: "percent1" }
  });

  /* qr-0153: Ward C occupancy = 47/50*100 = 94% */
  DATA.questions.push({
    id: "qr-0153",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_118 + "\nWhat is the occupancy rate of Ward C?",
    options: ["88%", "90%", "92%", "94%", "96%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 88% = 44/50; Ward C has 47 occupied, not 44.",
      "Incorrect. 90% = 45/50; still 2 beds fewer than Ward C's occupied count.",
      "Incorrect. 92% = 46/50; Ward C has 47 of 50 beds filled.",
      "Correct. Ward C: 47 occupied ÷ 50 total × 100 = 94%.",
      "Incorrect. 96% = 48/50; Ward C has 47 occupied beds, not 48."
    ],
    marks: 1,
    workedSolution:
      "Ward C occupancy = 47 ÷ 50 × 100 = 94%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "47/50*100", format: "percent1" }
  });

  /* qr-0154: empty beds Ward A = 40-34 = 6 */
  DATA.questions.push({
    id: "qr-0154",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_118 + "\nHow many beds in Ward A are currently unoccupied?",
    options: ["2", "4", "6", "8", "10"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 2 empty beds would mean 38 are occupied; the table shows 34.",
      "Incorrect. 4 empty beds would mean 36 occupied; not the case for Ward A.",
      "Correct. Ward A: 40 total − 34 occupied = 6 unoccupied beds.",
      "Incorrect. 8 empty would mean only 32 occupied; Ward A has 34 occupied.",
      "Incorrect. 10 empty would mean 30 occupied; the table gives 34."
    ],
    marks: 1,
    workedSolution: "Unoccupied beds Ward A = 40 − 34 = 6.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "40-34", format: "int" }
  });

  /* qr-0155: capacity difference largest-smallest ward = 50-20 = 30 */
  DATA.questions.push({
    id: "qr-0155",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_118 +
      "\nHow many more beds does the largest ward have compared with the smallest ward?",
    options: ["20", "25", "30", "35", "40"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 20 is Ward E's total capacity, not the difference between wards.",
      "Incorrect. 25 beds difference would place the smallest ward at 25 beds; but Ward E has 20.",
      "Correct. Largest ward = Ward C (50 beds); smallest = Ward E (20 beds). Difference = 50 − 20 = 30.",
      "Incorrect. 35 beds would mean the smallest has 15 beds; Ward E has 20.",
      "Incorrect. 40 beds difference is Ward A's total capacity, not the gap between largest and smallest."
    ],
    marks: 1,
    workedSolution:
      "Largest ward: Ward C (50 beds). Smallest ward: Ward E (20 beds). " +
      "Difference = 50 − 20 = 30 beds.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "50-20", format: "int" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-119 — Patient BMI data (weight and height)               *
   * A: 70 kg, 1.75 m | B: 85 kg, 1.80 m | C: 60 kg, 1.65 m               *
   * D: 95 kg, 1.70 m | E: 55 kg, 1.60 m                                   *
   * BMI = weight(kg) / height(m)^2                                         *
   * ====================================================================== */
  var TABLE_119 =
    "Patient body-mass index data — Nutrition Clinic:\n" +
    "  Patient A: weight 70 kg, height 1.75 m\n" +
    "  Patient B: weight 85 kg, height 1.80 m\n" +
    "  Patient C: weight 60 kg, height 1.65 m\n" +
    "  Patient D: weight 95 kg, height 1.70 m\n" +
    "  Patient E: weight 55 kg, height 1.60 m\n" +
    "  (BMI = weight ÷ height²; normal range 18.5–24.9)\n";

  /* qr-0156: BMI Patient A = 70/1.75/1.75 = 22.9 */
  DATA.questions.push({
    id: "qr-0156",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_119 + "\nCalculate Patient A's BMI to one decimal place.",
    options: ["20.4", "21.6", "22.4", "22.9", "23.5"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 20.4 uses an incorrect height or weight; check 70 ÷ (1.75 × 1.75).",
      "Incorrect. 21.6 is not the result of 70 ÷ 3.0625.",
      "Incorrect. 22.4 rounds in the wrong direction; 70 ÷ 3.0625 = 22.857…",
      "Correct. BMI = 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625 = 22.857… ≈ 22.9.",
      "Incorrect. 23.5 is too high; Patient A's BMI is 22.9."
    ],
    marks: 1,
    workedSolution:
      "BMI = weight ÷ height² = 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625 = 22.857… ≈ 22.9.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "70/(1.75*1.75)", format: "round1" }
  });

  /* qr-0157: BMI Patient D = 95/1.70/1.70 = 32.9 */
  DATA.questions.push({
    id: "qr-0157",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_119 + "\nCalculate Patient D's BMI to one decimal place.",
    options: ["29.8", "30.4", "31.6", "32.9", "34.1"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 29.8 is too low; check 95 ÷ (1.70 × 1.70).",
      "Incorrect. 30.4 — verify: 1.70 × 1.70 = 2.89; 95 ÷ 2.89 = 32.87, not 30.4.",
      "Incorrect. 31.6 under-estimates Patient D's BMI.",
      "Correct. BMI = 95 ÷ (1.70 × 1.70) = 95 ÷ 2.89 = 32.871… ≈ 32.9.",
      "Incorrect. 34.1 over-states Patient D's BMI; the correct value is 32.9."
    ],
    marks: 1,
    workedSolution:
      "BMI = 95 ÷ (1.70²) = 95 ÷ 2.89 = 32.871… ≈ 32.9.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "95/(1.70*1.70)", format: "round1" }
  });

  /* qr-0158: weight difference D − A = 95 − 70 = 25 kg */
  DATA.questions.push({
    id: "qr-0158",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_119 +
      "\nBy how many kilograms does Patient D outweigh Patient A?",
    options: ["15", "20", "25", "30", "35"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 15 kg would put Patient D at 85 kg; the table states 95 kg.",
      "Incorrect. 20 kg would mean Patient D is 90 kg; check the table again.",
      "Correct. Patient D = 95 kg; Patient A = 70 kg. Difference = 95 − 70 = 25 kg.",
      "Incorrect. 30 kg over-states the gap; 95 − 70 = 25.",
      "Incorrect. 35 kg is too large; Patient D weighs 95 kg and Patient A weighs 70 kg."
    ],
    marks: 1,
    workedSolution: "Weight difference = 95 − 70 = 25 kg.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "95-70", format: "int" }
  });

  /* qr-0159: BMI Patient E = 55/1.60/1.60 = 21.5 */
  DATA.questions.push({
    id: "qr-0159",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_119 + "\nCalculate Patient E's BMI to one decimal place.",
    options: ["20.3", "21.0", "21.5", "22.1", "23.3"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 20.3 is too low; 55 ÷ (1.60 × 1.60) = 55 ÷ 2.56 = 21.484…",
      "Incorrect. 21.0 rounds in the wrong direction.",
      "Correct. BMI = 55 ÷ (1.60 × 1.60) = 55 ÷ 2.56 = 21.484… ≈ 21.5.",
      "Incorrect. 22.1 is higher than the correct rounded BMI of 21.5.",
      "Incorrect. 23.3 is the BMI you would get if using the wrong weight or height."
    ],
    marks: 1,
    workedSolution:
      "BMI = 55 ÷ (1.60²) = 55 ÷ 2.56 = 21.484… ≈ 21.5.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "55/(1.60*1.60)", format: "round1" }
  });

  /* qr-0160: mean height = (1.75+1.80+1.65+1.70+1.60)/5 = 8.50/5 = 1.7 m */
  DATA.questions.push({
    id: "qr-0160",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_119 +
      "\nWhat is the mean height (in metres) of the five patients? " +
      "Give your answer to two decimal places.",
    options: ["1.65", "1.68", "1.7", "1.72", "1.75"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1.65 m is Patient C's height; the mean of all five is higher.",
      "Incorrect. 1.68 m under-estimates the mean; check by summing all five heights.",
      "Correct. Sum = 1.75+1.80+1.65+1.70+1.60 = 8.50 m; mean = 8.50 ÷ 5 = 1.70 m.",
      "Incorrect. 1.72 m over-estimates; the total is 8.50 m and 8.50 ÷ 5 = 1.70.",
      "Incorrect. 1.75 m is Patient A's height, not the group mean."
    ],
    marks: 1,
    workedSolution:
      "Sum of heights = 1.75+1.80+1.65+1.70+1.60 = 8.50 m. " +
      "Mean = 8.50 ÷ 5 = 1.70 m.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(1.75+1.80+1.65+1.70+1.60)/5", format: "round2" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-120 — Haemoglobin levels (g/dL) over five weeks          *
   * Patient A (anaemia recovery): 11.2 11.8 12.1 12.4 12.9                 *
   * Patient B (declining):        13.5 13.2 12.8 12.5 12.1                 *
   * Patient C (improving):         9.8 10.2 10.5 10.9 11.3                 *
   * ====================================================================== */
  var TABLE_120 =
    "Haemoglobin levels (g/dL) — Haematology follow-up clinic:\n" +
    "              Wk 1   Wk 2   Wk 3   Wk 4   Wk 5\n" +
    "  Patient A:  11.2   11.8   12.1   12.4   12.9\n" +
    "  Patient B:  13.5   13.2   12.8   12.5   12.1\n" +
    "  Patient C:   9.8   10.2   10.5   10.9   11.3\n";

  /* qr-0161: Patient A rise wk1→wk5 = 12.9 − 11.2 = 1.7 g/dL */
  DATA.questions.push({
    id: "qr-0161",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_120 +
      "\nBy how many g/dL did Patient A's haemoglobin increase from Week 1 to Week 5?",
    options: ["1.1", "1.3", "1.5", "1.7", "2"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 1.1 g/dL is the difference between Week 1 (11.2) and Week 3 (12.1) — not Week 5.",
      "Incorrect. 1.3 g/dL is not 12.9 − 11.2.",
      "Incorrect. 1.5 g/dL is Patient C's Week 1 to Week 5 rise, not Patient A's.",
      "Correct. Patient A: 12.9 − 11.2 = 1.7 g/dL.",
      "Incorrect. 2.0 g/dL over-states the rise; Patient A goes from 11.2 to 12.9."
    ],
    marks: 1,
    workedSolution:
      "Patient A Week 5 − Week 1 = 12.9 − 11.2 = 1.7 g/dL.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "12.9-11.2", format: "round1" }
  });

  /* qr-0162: Patient B % decrease wk1→wk5 = (13.5-12.1)/13.5*100 = 10.4% */
  DATA.questions.push({
    id: "qr-0162",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_120 +
      "\nBy what percentage did Patient B's haemoglobin decrease from Week 1 to Week 5? " +
      "Give your answer to one decimal place.",
    options: ["8.9%", "9.6%", "10.4%", "10.9%", "11.5%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 8.9% under-estimates the fall; use (13.5 − 12.1) ÷ 13.5 × 100.",
      "Incorrect. 9.6% uses an incorrect value for change or base.",
      "Correct. Decrease = 13.5 − 12.1 = 1.4. Percentage = 1.4 ÷ 13.5 × 100 = 10.370…% ≈ 10.4%.",
      "Incorrect. 10.9% uses Week 5 (12.1) as the base instead of Week 1 (13.5).",
      "Incorrect. 11.5% over-states the percentage fall."
    ],
    marks: 1,
    workedSolution:
      "Decrease = 13.5 − 12.1 = 1.4 g/dL. " +
      "Percentage decrease = 1.4 ÷ 13.5 × 100 = 10.370…% ≈ 10.4%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(13.5-12.1)/13.5*100", format: "percent1" }
  });

  /* qr-0163: mean Week 3 all 3 patients = (12.1+12.8+10.5)/3 = 35.4/3 = 11.8 */
  DATA.questions.push({
    id: "qr-0163",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_120 +
      "\nWhat was the mean haemoglobin level across all three patients at Week 3?",
    options: ["11.2", "11.5", "11.8", "12.1", "12.4"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 11.2 is Patient A's Week 1 value; the Week 3 mean is higher.",
      "Incorrect. 11.5 g/dL is not (12.1 + 12.8 + 10.5) ÷ 3.",
      "Correct. Week 3 values: A = 12.1, B = 12.8, C = 10.5. Mean = 35.4 ÷ 3 = 11.8 g/dL.",
      "Incorrect. 12.1 is Patient A's Week 3 value alone, not the group mean.",
      "Incorrect. 12.4 is Patient A's Week 4 value."
    ],
    marks: 1,
    workedSolution:
      "Week 3: A = 12.1, B = 12.8, C = 10.5. Sum = 35.4. Mean = 35.4 ÷ 3 = 11.8 g/dL.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(12.1+12.8+10.5)/3", format: "round1" }
  });

  /* qr-0164: Patient C rise wk1→wk5 = 11.3 − 9.8 = 1.5 g/dL */
  DATA.questions.push({
    id: "qr-0164",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_120 +
      "\nBy how many g/dL did Patient C's haemoglobin increase from Week 1 to Week 5?",
    options: ["1.1", "1.3", "1.5", "1.7", "1.9"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1.1 g/dL is the rise from Week 1 to Week 3 (9.8 to 10.9) — not Week 5.",
      "Incorrect. 1.3 g/dL is not 11.3 − 9.8.",
      "Correct. Patient C Week 5 − Week 1 = 11.3 − 9.8 = 1.5 g/dL.",
      "Incorrect. 1.7 g/dL is Patient A's overall rise, not Patient C's.",
      "Incorrect. 1.9 g/dL over-states the rise for Patient C."
    ],
    marks: 1,
    workedSolution: "Patient C rise = 11.3 − 9.8 = 1.5 g/dL.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "11.3-9.8", format: "round1" }
  });

  /* qr-0165: total of all Patient A values = 11.2+11.8+12.1+12.4+12.9 = 60.4 */
  DATA.questions.push({
    id: "qr-0165",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_120 +
      "\nWhat is the sum of all five of Patient A's haemoglobin readings?",
    options: ["58.9", "59.5", "60.4", "61.0", "62.3"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 58.9 g/dL sums fewer values or uses incorrect ones.",
      "Incorrect. 59.5 g/dL is too low; check Week 5 = 12.9.",
      "Correct. 11.2 + 11.8 + 12.1 + 12.4 + 12.9 = 60.4 g/dL.",
      "Incorrect. 61.0 g/dL over-counts by 0.6.",
      "Incorrect. 62.3 g/dL is well above the correct total of 60.4."
    ],
    marks: 1,
    workedSolution:
      "Sum = 11.2 + 11.8 + 12.1 + 12.4 + 12.9 = 60.4 g/dL.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "11.2+11.8+12.1+12.4+12.9", format: "round1" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-121 — Childhood vaccination rates                        *
   * Region, Population, Vaccinated                                          *
   * North 12000 10200 | South 8500 6375 | East 15000 13500                 *
   * West 9000 8100 | Central 11000 9790                                    *
   * ====================================================================== */
  var TABLE_121 =
    "Childhood vaccination coverage by region (under-5 population):\n" +
    "  North:   population 12,000  vaccinated 10,200\n" +
    "  South:   population  8,500  vaccinated  6,375\n" +
    "  East:    population 15,000  vaccinated 13,500\n" +
    "  West:    population  9,000  vaccinated  8,100\n" +
    "  Central: population 11,000  vaccinated  9,790\n";

  /* qr-0166: North rate per 1000 = 10200/12000*1000 = 850 */
  DATA.questions.push({
    id: "qr-0166",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_121 +
      "\nWhat is the vaccination rate per 1,000 children in the North region?",
    options: ["780", "800", "825", "850", "900"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 780 per 1,000 implies 9,360 vaccinated; the table shows 10,200.",
      "Incorrect. 800 per 1,000 = 80%; the North's rate is 85%.",
      "Incorrect. 825 per 1,000 = 9,900 vaccinated out of 12,000; not what the table shows.",
      "Correct. Rate = 10,200 ÷ 12,000 × 1,000 = 850 per 1,000.",
      "Incorrect. 900 per 1,000 = 10,800 vaccinated; the table shows 10,200."
    ],
    marks: 1,
    workedSolution:
      "Rate per 1,000 = (vaccinated ÷ population) × 1,000 = 10,200 ÷ 12,000 × 1,000 = 850.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "10200/12000*1000", format: "int" }
  });

  /* qr-0167: South rate per 1000 = 6375/8500*1000 = 750 */
  DATA.questions.push({
    id: "qr-0167",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_121 +
      "\nWhat is the vaccination rate per 1,000 children in the South region?",
    options: ["700", "725", "740", "750", "780"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 700 per 1,000 = 5,950 vaccinated; the South has 6,375.",
      "Incorrect. 725 per 1,000 = 6,162.5 vaccinated; not the table figure.",
      "Incorrect. 740 per 1,000 = 6,290 vaccinated; still below the actual count.",
      "Correct. Rate = 6,375 ÷ 8,500 × 1,000 = 750 per 1,000.",
      "Incorrect. 780 per 1,000 = 6,630 vaccinated; above the actual figure."
    ],
    marks: 1,
    workedSolution:
      "Rate = 6,375 ÷ 8,500 × 1,000 = 750 per 1,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "6375/8500*1000", format: "int" }
  });

  /* qr-0168: total vaccinated = 10200+6375+13500+8100+9790 = 47965 */
  DATA.questions.push({
    id: "qr-0168",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_121 +
      "\nHow many children were vaccinated in total across all five regions?",
    options: ["45,965", "46,500", "47,150", "47,965", "48,500"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 45,965 omits 2,000 from the total; recheck all five figures.",
      "Incorrect. 46,500 under-counts; verify Central (9,790).",
      "Incorrect. 47,150 is still 815 short of the correct total.",
      "Correct. 10,200 + 6,375 + 13,500 + 8,100 + 9,790 = 47,965.",
      "Incorrect. 48,500 over-counts by 535."
    ],
    marks: 1,
    workedSolution:
      "Total vaccinated = 10,200 + 6,375 + 13,500 + 8,100 + 9,790 = 47,965.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "10200+6375+13500+8100+9790", format: "int" }
  });

  /* qr-0169: East rate per 1000 = 13500/15000*1000 = 900 */
  DATA.questions.push({
    id: "qr-0169",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_121 +
      "\nWhat is the vaccination rate per 1,000 children in the East region?",
    options: ["820", "850", "875", "900", "950"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 820 per 1,000 = 12,300 vaccinated; the East has 13,500.",
      "Incorrect. 850 per 1,000 = 12,750 vaccinated; still below 13,500.",
      "Incorrect. 875 per 1,000 = 13,125; the actual figure is 13,500.",
      "Correct. Rate = 13,500 ÷ 15,000 × 1,000 = 900 per 1,000.",
      "Incorrect. 950 per 1,000 = 14,250 vaccinated; above the actual count."
    ],
    marks: 1,
    workedSolution:
      "Rate = 13,500 ÷ 15,000 × 1,000 = 900 per 1,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "13500/15000*1000", format: "int" }
  });

  /* qr-0170: % of Central vaccinated = 9790/11000*100 = 89.0% → trimZeros → "89%" */
  DATA.questions.push({
    id: "qr-0170",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_121 +
      "\nWhat percentage of children in the Central region were vaccinated?",
    options: ["85%", "87%", "88%", "89%", "91%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 85% = 9,350 out of 11,000; the table shows 9,790.",
      "Incorrect. 87% = 9,570 out of 11,000; not the figure given.",
      "Incorrect. 88% = 9,680 out of 11,000; the actual vaccinated count is 9,790.",
      "Correct. 9,790 ÷ 11,000 × 100 = 89.0% ≈ 89%.",
      "Incorrect. 91% = 10,010 out of 11,000; above the actual number vaccinated."
    ],
    marks: 1,
    workedSolution:
      "Percentage = 9,790 ÷ 11,000 × 100 = 89.0% ≈ 89%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "9790/11000*100", format: "percent1" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-122 — Heart rate ranges by activity level                *
   * Activity | Min HR | Max HR | Mean HR                                   *
   * Rest: 60, 70, 65 | Light: 71, 100, 85 | Moderate: 101, 130, 115       *
   * Vigorous: 131, 160, 145 | Max effort: 161, 185, 173                    *
   * ====================================================================== */
  var TABLE_122 =
    "Heart rate zones (beats per minute) — Exercise Physiology Unit:\n" +
    "  Activity level   Min HR   Max HR   Mean HR\n" +
    "  Rest              60       70        65\n" +
    "  Light exercise    71      100        85\n" +
    "  Moderate         101      130       115\n" +
    "  Vigorous         131      160       145\n" +
    "  Maximum effort   161      185       173\n";

  /* qr-0171: range at Moderate = 130 − 101 = 29 bpm */
  DATA.questions.push({
    id: "qr-0171",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_122 +
      "\nWhat is the range (max − min) of heart rates in the Moderate zone?",
    options: ["25", "27", "29", "31", "33"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 25 bpm would mean Min=105 or Max=126; neither matches.",
      "Incorrect. 27 bpm corresponds to 130 − 103 = 27; the Moderate min is 101.",
      "Correct. Moderate: Max = 130, Min = 101. Range = 130 − 101 = 29 bpm.",
      "Incorrect. 31 bpm = 130 − 99; the Moderate zone starts at 101 bpm.",
      "Incorrect. 33 bpm corresponds to a wider zone than the table specifies."
    ],
    marks: 1,
    workedSolution:
      "Moderate zone: Max HR = 130 bpm; Min HR = 101 bpm. Range = 130 − 101 = 29 bpm.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "130-101", format: "int" }
  });

  /* qr-0172: Mean HR difference Vigorous vs Rest = 145 − 65 = 80 bpm */
  DATA.questions.push({
    id: "qr-0172",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_122 +
      "\nHow much higher is the mean heart rate during Vigorous exercise than during Rest?",
    options: ["65", "70", "75", "80", "85"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 65 bpm is the mean HR at rest, not the difference.",
      "Incorrect. 70 bpm would give Vigorous = 135 bpm; the table states 145.",
      "Incorrect. 75 bpm is the difference between Vigorous mean and Light mean (145 − 85 — no, 145 − 85 = 60). Recheck: 145 − 65 = 80.",
      "Correct. Vigorous mean = 145; Rest mean = 65. Difference = 145 − 65 = 80 bpm.",
      "Incorrect. 85 bpm is the mean HR during Light exercise, not the difference."
    ],
    marks: 1,
    workedSolution:
      "Vigorous mean HR = 145 bpm; Rest mean HR = 65 bpm. Difference = 145 − 65 = 80 bpm.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "145-65", format: "int" }
  });

  /* qr-0173: % increase mean HR Light→Vigorous = (145-85)/85*100 = 70.6% */
  DATA.questions.push({
    id: "qr-0173",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_122 +
      "\nBy what percentage does the mean heart rate increase from Light exercise to " +
      "Vigorous exercise? Give your answer to one decimal place.",
    options: ["60.0%", "65.5%", "68.2%", "70.6%", "74.1%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 60.0% would require the increase to be exactly 51 bpm on a base of 85.",
      "Incorrect. 65.5% does not result from (145 − 85) ÷ 85 × 100.",
      "Incorrect. 68.2% under-estimates; verify: 60 ÷ 85 × 100 = 70.588…",
      "Correct. Increase = 145 − 85 = 60 bpm. Percentage = 60 ÷ 85 × 100 = 70.588…% ≈ 70.6%.",
      "Incorrect. 74.1% over-states the percentage rise from Light to Vigorous."
    ],
    marks: 1,
    workedSolution:
      "Increase = 145 − 85 = 60 bpm. " +
      "Percentage increase = 60 ÷ 85 × 100 = 70.588…% ≈ 70.6%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(145-85)/85*100", format: "percent1" }
  });

  /* qr-0174: total of all mean HRs = 65+85+115+145+173 = 583 bpm */
  DATA.questions.push({
    id: "qr-0174",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_122 +
      "\nWhat is the sum of the mean heart rates across all five activity levels?",
    options: ["553", "563", "573", "583", "593"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 553 bpm omits 30 bpm; recheck the maximum-effort mean (173).",
      "Incorrect. 563 bpm is 20 short of the correct total.",
      "Incorrect. 573 bpm is 10 short; verify each mean value in the table.",
      "Correct. 65 + 85 + 115 + 145 + 173 = 583 bpm.",
      "Incorrect. 593 bpm over-counts by 10."
    ],
    marks: 1,
    workedSolution:
      "Sum of mean HRs = 65 + 85 + 115 + 145 + 173 = 583 bpm.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "65+85+115+145+173", format: "int" }
  });

  /* qr-0175: mean of Min HRs = (60+71+101+131+161)/5 = 524/5 = 104.8 bpm */
  DATA.questions.push({
    id: "qr-0175",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_122 +
      "\nWhat is the mean of the minimum heart rates across the five activity levels? " +
      "Give your answer to one decimal place.",
    options: ["100.0", "102.4", "104.8", "107.2", "110.5"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 100.0 bpm would require a total of 500; the actual total is 524.",
      "Incorrect. 102.4 bpm uses an incorrect sum or count.",
      "Correct. Min HRs: 60+71+101+131+161 = 524. Mean = 524 ÷ 5 = 104.8 bpm.",
      "Incorrect. 107.2 bpm over-estimates; the total is 524, not 536.",
      "Incorrect. 110.5 bpm is too high; check by summing 60+71+101+131+161."
    ],
    marks: 1,
    workedSolution:
      "Min HRs: 60 + 71 + 101 + 131 + 161 = 524. Mean = 524 ÷ 5 = 104.8 bpm.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(60+71+101+131+161)/5", format: "round1" }
  });

  /* ====================================================================== *
   * Stimulus qr-d-123 — Drug stock unit conversions                        *
   * Drug | Total stock | Unit | Dose per admin                              *
   * Amoxicillin 250 g / 500 mg | Ibuprofen 1.5 kg / 400 mg                 *
   * Paracetamol 500 g / 1000 mg | Metformin 0.8 kg / 850 mg                *
   * Aspirin 120 g / 75 mg                                                   *
   * ====================================================================== */
  var TABLE_123 =
    "Pharmacy drug stock — dispensary inventory:\n" +
    "  Drug           Total stock   Dose per administration\n" +
    "  Amoxicillin    250 g         500 mg\n" +
    "  Ibuprofen      1.5 kg        400 mg\n" +
    "  Paracetamol    500 g       1,000 mg\n" +
    "  Metformin      0.8 kg        850 mg\n" +
    "  Aspirin        120 g          75 mg\n" +
    "  (1 g = 1,000 mg; 1 kg = 1,000 g = 1,000,000 mg)\n";

  /* qr-0176: doses of Amoxicillin = 250000/500 = 500 */
  DATA.questions.push({
    id: "qr-0176",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_123 +
      "\nHow many doses of Amoxicillin can be dispensed from the current stock?",
    options: ["250", "400", "500", "625", "1,000"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 250 doses would imply a dose of 1,000 mg; the dose is 500 mg.",
      "Incorrect. 400 doses = 200,000 mg used from 250,000 mg stock.",
      "Correct. Stock = 250 g = 250,000 mg. Doses = 250,000 ÷ 500 = 500.",
      "Incorrect. 625 doses would require each dose to be 400 mg, not 500 mg.",
      "Incorrect. 1,000 doses would require a 250 mg dose, not 500 mg."
    ],
    marks: 1,
    workedSolution:
      "Convert stock: 250 g = 250,000 mg. Doses = 250,000 ÷ 500 mg = 500 doses.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "250000/500", format: "int" }
  });

  /* qr-0177: doses of Ibuprofen = 1500000/400 = 3750 */
  DATA.questions.push({
    id: "qr-0177",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_123 +
      "\nHow many doses of Ibuprofen can be dispensed from the current stock?",
    options: ["2,500", "3,000", "3,500", "3,750", "4,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 2,500 doses = 1,000,000 mg used from 1,500,000 mg stock.",
      "Incorrect. 3,000 doses = 1,200,000 mg; 300,000 mg of stock would remain.",
      "Incorrect. 3,500 doses = 1,400,000 mg; still 100,000 mg left unused.",
      "Correct. Stock = 1.5 kg = 1,500,000 mg. Doses = 1,500,000 ÷ 400 = 3,750.",
      "Incorrect. 4,000 doses = 1,600,000 mg; greater than the 1,500,000 mg stock."
    ],
    marks: 1,
    workedSolution:
      "Convert: 1.5 kg = 1,500,000 mg. Doses = 1,500,000 ÷ 400 = 3,750.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "1500000/400", format: "int" }
  });

  /* qr-0178: doses of Aspirin = 120000/75 = 1600 */
  DATA.questions.push({
    id: "qr-0178",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_123 +
      "\nHow many doses of Aspirin can be dispensed from the current stock?",
    options: ["1,200", "1,400", "1,500", "1,600", "2,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 1,200 doses = 90,000 mg used; 30,000 mg would remain.",
      "Incorrect. 1,400 doses = 105,000 mg; still 15,000 mg of stock left.",
      "Incorrect. 1,500 doses = 112,500 mg; not exactly 120,000 mg.",
      "Correct. Stock = 120 g = 120,000 mg. Doses = 120,000 ÷ 75 = 1,600.",
      "Incorrect. 2,000 doses = 150,000 mg; exceeds the 120,000 mg stock."
    ],
    marks: 1,
    workedSolution:
      "Convert: 120 g = 120,000 mg. Doses = 120,000 ÷ 75 = 1,600.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "120000/75", format: "int" }
  });

  /* qr-0179: doses of Metformin = 800000/850 = 941.176... → round1 → "941.2" */
  DATA.questions.push({
    id: "qr-0179",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_123 +
      "\nHow many complete doses of Metformin can theoretically be dispensed from the " +
      "current stock? Give your answer to one decimal place.",
    options: ["880.5", "905.9", "929.4", "941.2", "970.6"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 880.5 does not equal 800,000 ÷ 850.",
      "Incorrect. 905.9 corresponds to a different stock or dose value.",
      "Incorrect. 929.4 is not the result of 800,000 ÷ 850.",
      "Correct. Stock = 0.8 kg = 800,000 mg. Doses = 800,000 ÷ 850 = 941.176…≈ 941.2.",
      "Incorrect. 970.6 over-estimates; 800,000 ÷ 850 = 941.176…"
    ],
    marks: 1,
    workedSolution:
      "Convert: 0.8 kg = 800,000 mg. Doses = 800,000 ÷ 850 = 941.176…≈ 941.2.",
    difficulty: "hard",
    source: SRC,
    check: { kind: "expr", expr: "800000/850", format: "round1" }
  });

  /* qr-0180: total Amoxicillin + Aspirin stock in mg = 250000+120000 = 370000 */
  DATA.questions.push({
    id: "qr-0180",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_123 +
      "\nWhat is the combined stock of Amoxicillin and Aspirin expressed in milligrams?",
    options: ["310,000", "340,000", "355,000", "370,000", "395,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 310,000 mg omits significant stock; check both conversions.",
      "Incorrect. 340,000 mg — Aspirin alone is 120,000 mg; 120,000 + 250,000 = 370,000.",
      "Incorrect. 355,000 mg is 15,000 mg short of the correct total.",
      "Correct. Amoxicillin = 250 g = 250,000 mg; Aspirin = 120 g = 120,000 mg. Total = 370,000 mg.",
      "Incorrect. 395,000 mg over-counts; the correct total is 370,000 mg."
    ],
    marks: 1,
    workedSolution:
      "Amoxicillin: 250 g = 250,000 mg. Aspirin: 120 g = 120,000 mg. " +
      "Combined = 250,000 + 120,000 = 370,000 mg.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "250000+120000", format: "int" }
  });

})(typeof window !== "undefined" ? window : this);
