/*
 * dm-c.js — Decision Making batch C: Venn/Sets & Probability (32 items).
 *
 * dm-0181..dm-0196  type:"venn"         (inclusion–exclusion, numeric MCQ)
 * dm-0197..dm-0212  type:"probability"  (basic/combined events, numeric MCQ)
 *
 * Every item carries a `check` object so tools/validate.js can independently
 * recompute the keyed answer. All items source:"Original — written to UCAT 2026 format".
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] dm-c.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ================================================================
   * VENN / SETS  (dm-0181 – dm-0196)
   * ================================================================ */

  /* dm-0181 -------------------------------------------------------- */
  // |A|=60, |B|=45, |A∩B|=20, total=100. Neither = 100-(60+45-20)=15
  DATA.questions.push({
    id: "dm-0181",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a group of 100 students, 60 play football, 45 play basketball, and 20 " +
      "play both sports. How many students play NEITHER football nor basketball?",
    options: ["15", "25", "35", "5"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Union = 60 + 45 − 20 = 85; neither = 100 − 85 = 15.",
      "Incorrect. 25 results from forgetting to subtract the overlap: 100 − (60 + 45) + 20 is wrong arithmetic.",
      "Incorrect. 35 comes from subtracting only one set from the total.",
      "Incorrect. 5 confuses the 'both' count with a subtraction from the neither count."
    ],
    marks: 1,
    workedSolution:
      "By inclusion–exclusion: |F ∪ B| = 60 + 45 − 20 = 85. " +
      "Neither = 100 − 85 = 15.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "100 - (60 + 45 - 20)", format: "int" }
  });

  /* dm-0182 -------------------------------------------------------- */
  // |A|=80, |B|=55, |A∩B|=30, total=150. Neither = 150-(80+55-30)=45
  DATA.questions.push({
    id: "dm-0182",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "A survey of 150 workers found that 80 drink tea, 55 drink coffee, and 30 " +
      "drink both. How many workers drink NEITHER tea nor coffee?",
    options: ["55", "45", "35", "65"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 55 equals the coffee count, not the neither count.",
      "Correct. Union = 80 + 55 − 30 = 105; neither = 150 − 105 = 45.",
      "Incorrect. 35 omits the overlap correction: 150 − (80 + 55) = −15, not 35.",
      "Incorrect. 65 double-counts the overlap by not adding it back in the union."
    ],
    marks: 1,
    workedSolution:
      "By inclusion–exclusion: |T ∪ C| = 80 + 55 − 30 = 105. " +
      "Neither = 150 − 105 = 45.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "150 - (80 + 55 - 30)", format: "int" }
  });

  /* dm-0183 -------------------------------------------------------- */
  // |A|=35, |B|=40, |A∩B|=15, total=80. Neither = 80-(35+40-15)=20
  DATA.questions.push({
    id: "dm-0183",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "Out of 80 patients, 35 have high blood pressure, 40 have high cholesterol, " +
      "and 15 have both conditions. How many patients have NEITHER condition?",
    options: ["30", "25", "10", "20"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 30 forgets to add back the overlap: 80 − (35 + 40) = 5, not 30.",
      "Incorrect. 25 applies the wrong arithmetic to the complement.",
      "Incorrect. 10 is the overlap minus 5, not the neither count.",
      "Correct. Union = 35 + 40 − 15 = 60; neither = 80 − 60 = 20."
    ],
    marks: 1,
    workedSolution:
      "By inclusion–exclusion: |H ∪ C| = 35 + 40 − 15 = 60. " +
      "Neither = 80 − 60 = 20.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "80 - (35 + 40 - 15)", format: "int" }
  });

  /* dm-0184 -------------------------------------------------------- */
  // |A|=50, |B|=60, |A∩B|=25, total=120. Exactly-one = (50-25)+(60-25)=25+35=60
  DATA.questions.push({
    id: "dm-0184",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a class of 120 pupils, 50 study French, 60 study Spanish, and 25 study " +
      "both. How many pupils study EXACTLY ONE of the two languages?",
    options: ["85", "60", "75", "50"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 85 is the union |F ∪ S|, not the exactly-one count.",
      "Correct. French-only = 50 − 25 = 25; Spanish-only = 60 − 25 = 35; exactly one = 25 + 35 = 60.",
      "Incorrect. 75 adds the individual set sizes and subtracts only the overlap once instead of twice.",
      "Incorrect. 50 is the French set size, not the exactly-one count."
    ],
    marks: 1,
    workedSolution:
      "French-only = 50 − 25 = 25. Spanish-only = 60 − 25 = 35. " +
      "Exactly one = 25 + 35 = 60.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(50 - 25) + (60 - 25)", format: "int" }
  });

  /* dm-0185 -------------------------------------------------------- */
  // |A|=44, |B|=38, |A∩B|=18, total=90. Neither = 90-(44+38-18)=26
  DATA.questions.push({
    id: "dm-0185",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "A gym surveyed 90 members: 44 use the swimming pool, 38 use the gym floor, " +
      "and 18 use both facilities. How many members use NEITHER facility?",
    options: ["10", "26", "20", "8"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 10 understates the union by omitting one of the single-facility groups.",
      "Correct. Union = 44 + 38 − 18 = 64; neither = 90 − 64 = 26.",
      "Incorrect. 20 results from subtracting the overlap twice from the total incorrectly.",
      "Incorrect. 8 confuses the 'both' count with a remainder calculation."
    ],
    marks: 1,
    workedSolution:
      "By inclusion–exclusion: |S ∪ G| = 44 + 38 − 18 = 64. " +
      "Neither = 90 − 64 = 26.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "90 - (44 + 38 - 18)", format: "int" }
  });

  /* dm-0186 -------------------------------------------------------- */
  // Three sets: |A|=40, |B|=35, |C|=30, |A∩B|=10, |A∩C|=8, |B∩C|=7, |A∩B∩C|=3
  // Union = 40+35+30-10-8-7+3 = 83. Neither = 110-83 = 27
  DATA.questions.push({
    id: "dm-0186",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a group of 110 students: 40 study Maths, 35 study Physics, and 30 study " +
      "Chemistry. 10 study both Maths and Physics, 8 study both Maths and Chemistry, " +
      "7 study both Physics and Chemistry, and 3 study all three. How many students " +
      "study NONE of the three subjects?",
    options: ["27", "17", "30", "22"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Union = 40 + 35 + 30 − 10 − 8 − 7 + 3 = 83; neither = 110 − 83 = 27.",
      "Incorrect. 17 omits adding back the triple-overlap in the inclusion–exclusion formula.",
      "Incorrect. 30 equals the Chemistry set size, not the neither count.",
      "Incorrect. 22 results from incorrectly applying only pairwise subtractions without restoring the triple."
    ],
    marks: 1,
    workedSolution:
      "Three-set inclusion–exclusion: |M ∪ P ∪ C| = 40 + 35 + 30 − 10 − 8 − 7 + 3 = 83. " +
      "Neither = 110 − 83 = 27.",
    difficulty: "hard",
    source: SRC,
    check: { kind: "expr", expr: "110 - (40 + 35 + 30 - 10 - 8 - 7 + 3)", format: "int" }
  });

  /* dm-0187 -------------------------------------------------------- */
  // |A|=72, |B|=58, |A∩B|=?. Given neither=20, total=200.
  // Union=200-20=180. Both=72+58-180=130-180? No — let me set up differently.
  // total=200, |A|=72, |B|=58, neither=20 → union=180 → both=72+58-180=-50 — bad.
  // Reframe: total=200, |A|=90, |B|=80, neither=20 → union=180 → both=90+80-180=-10 — bad.
  // Use: total=200, |A|=110, |B|=90, neither=20 → union=180 → both=110+90-180=20
  // Question: how many in both? answer=20
  DATA.questions.push({
    id: "dm-0187",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "A school has 200 students. 110 play chess, 90 play draughts, and 20 play " +
      "neither game. How many students play BOTH chess and draughts?",
    options: ["30", "20", "15", "25"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 30 over-estimates the overlap by using the wrong union size.",
      "Correct. Union = 200 − 20 = 180; both = 110 + 90 − 180 = 20.",
      "Incorrect. 15 under-estimates by treating the overlap as a fraction of the smaller set.",
      "Incorrect. 25 arises from incorrectly setting union = 175 instead of 180."
    ],
    marks: 1,
    workedSolution:
      "Union = total − neither = 200 − 20 = 180. " +
      "By inclusion–exclusion: both = 110 + 90 − 180 = 20.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "110 + 90 - (200 - 20)", format: "int" }
  });

  /* dm-0188 -------------------------------------------------------- */
  // |A|=65, |B|=55, |A∩B|=25, total=130. Exactly-one = (65-25)+(55-25)=40+30=70
  DATA.questions.push({
    id: "dm-0188",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a survey of 130 people, 65 own a cat, 55 own a dog, and 25 own both. " +
      "How many people own EXACTLY ONE type of pet (cat or dog, but not both)?",
    options: ["95", "70", "80", "45"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 95 is the union |C ∪ D|, not the exactly-one count.",
      "Correct. Cat-only = 65 − 25 = 40; dog-only = 55 − 25 = 30; exactly one = 40 + 30 = 70.",
      "Incorrect. 80 adds one set to the other without accounting for the overlap correctly.",
      "Incorrect. 45 subtracts both overlaps separately rather than just once."
    ],
    marks: 1,
    workedSolution:
      "Cat-only = 65 − 25 = 40. Dog-only = 55 − 25 = 30. " +
      "Exactly one = 40 + 30 = 70.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(65 - 25) + (55 - 25)", format: "int" }
  });

  /* dm-0189 -------------------------------------------------------- */
  // Three sets: |A|=50, |B|=45, |C|=40, |A∩B|=15, |A∩C|=12, |B∩C|=10, |A∩B∩C|=5
  // Union = 50+45+40-15-12-10+5 = 103. Neither = 130-103 = 27
  DATA.questions.push({
    id: "dm-0189",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "Of 130 hospital patients: 50 have diabetes, 45 have hypertension, and 40 have " +
      "asthma. 15 have both diabetes and hypertension, 12 have both diabetes and " +
      "asthma, 10 have both hypertension and asthma, and 5 have all three conditions. " +
      "How many patients have NONE of the three conditions?",
    options: ["22", "35", "27", "18"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 22 forgets to restore the triple-overlap in the formula.",
      "Incorrect. 35 uses total − (sum of individual sets) without applying inclusion–exclusion.",
      "Correct. Union = 50 + 45 + 40 − 15 − 12 − 10 + 5 = 103; neither = 130 − 103 = 27.",
      "Incorrect. 18 arises from double-subtracting the pairwise overlaps."
    ],
    marks: 1,
    workedSolution:
      "Three-set inclusion–exclusion: |D ∪ H ∪ A| = 50 + 45 + 40 − 15 − 12 − 10 + 5 = 103. " +
      "Neither = 130 − 103 = 27.",
    difficulty: "hard",
    source: SRC,
    check: { kind: "expr", expr: "130 - (50 + 45 + 40 - 15 - 12 - 10 + 5)", format: "int" }
  });

  /* dm-0190 -------------------------------------------------------- */
  // |A|=48, |B|=36, |A∩B|=12, total=100. Neither = 100-(48+36-12)=28
  DATA.questions.push({
    id: "dm-0190",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "A library surveyed 100 members: 48 borrowed fiction books, 36 borrowed " +
      "non-fiction books, and 12 borrowed both. How many members borrowed NEITHER " +
      "fiction nor non-fiction?",
    options: ["16", "28", "40", "24"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 16 is the fiction-only count minus a miscalculation of the overlap.",
      "Correct. Union = 48 + 36 − 12 = 72; neither = 100 − 72 = 28.",
      "Incorrect. 40 ignores the overlap entirely: 100 − (48 + 36) + 24, a wrong formula.",
      "Incorrect. 24 results from subtracting the overlap twice."
    ],
    marks: 1,
    workedSolution:
      "By inclusion–exclusion: |F ∪ N| = 48 + 36 − 12 = 72. " +
      "Neither = 100 − 72 = 28.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "100 - (48 + 36 - 12)", format: "int" }
  });

  /* dm-0191 -------------------------------------------------------- */
  // |A|=30, |B|=50, neither=10, total=80. Both = 30+50-(80-10)=80-70=10
  DATA.questions.push({
    id: "dm-0191",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a class of 80 students, 30 study Art and 50 study Music. If 10 students " +
      "study neither subject, how many study BOTH Art and Music?",
    options: ["20", "5", "10", "15"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 20 adds the neither count to the overlap rather than using it to find the union.",
      "Incorrect. 5 halves the overlap without justification.",
      "Correct. Union = 80 − 10 = 70; both = 30 + 50 − 70 = 10.",
      "Incorrect. 15 results from calculating 80 − 30 − 50 + 15, an incorrect assumption."
    ],
    marks: 1,
    workedSolution:
      "Union = 80 − 10 = 70. By inclusion–exclusion: both = 30 + 50 − 70 = 10.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "30 + 50 - (80 - 10)", format: "int" }
  });

  /* dm-0192 -------------------------------------------------------- */
  // |A|=75, |B|=60, |A∩B|=30, total=160. Exactly-one = (75-30)+(60-30)=45+30=75
  DATA.questions.push({
    id: "dm-0192",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a survey of 160 employees, 75 have a driving licence, 60 have a first-aid " +
      "certificate, and 30 have both. How many employees have EXACTLY ONE of the two " +
      "qualifications?",
    options: ["105", "90", "75", "60"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 105 is the union |D ∪ F|, not the exactly-one count.",
      "Incorrect. 90 equals the sum of both sets minus the overlap counted once, an over-count.",
      "Correct. Driving-only = 75 − 30 = 45; first-aid-only = 60 − 30 = 30; exactly one = 45 + 30 = 75.",
      "Incorrect. 60 equals the first-aid set size, not the exactly-one count."
    ],
    marks: 1,
    workedSolution:
      "Driving-only = 75 − 30 = 45. First-aid-only = 60 − 30 = 30. " +
      "Exactly one = 45 + 30 = 75.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(75 - 30) + (60 - 30)", format: "int" }
  });

  /* dm-0193 -------------------------------------------------------- */
  // Three sets: |A|=60, |B|=50, |C|=40, |A∩B|=20, |A∩C|=15, |B∩C|=10, |A∩B∩C|=5
  // Union = 60+50+40-20-15-10+5 = 110. Neither = 160-110 = 50
  DATA.questions.push({
    id: "dm-0193",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "A company surveyed 160 staff: 60 use the canteen, 50 use the gym, and 40 use " +
      "the car park. 20 use both canteen and gym, 15 use both canteen and car park, " +
      "10 use both gym and car park, and 5 use all three. How many staff use NONE of " +
      "the three facilities?",
    options: ["40", "60", "50", "45"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 40 equals the car-park set size, not the neither count.",
      "Incorrect. 60 equals the canteen set size, not the neither count.",
      "Correct. Union = 60 + 50 + 40 − 20 − 15 − 10 + 5 = 110; neither = 160 − 110 = 50.",
      "Incorrect. 45 arises from forgetting to add back the triple-overlap."
    ],
    marks: 1,
    workedSolution:
      "Three-set inclusion–exclusion: |C ∪ G ∪ P| = 60 + 50 + 40 − 20 − 15 − 10 + 5 = 110. " +
      "Neither = 160 − 110 = 50.",
    difficulty: "hard",
    source: SRC,
    check: { kind: "expr", expr: "160 - (60 + 50 + 40 - 20 - 15 - 10 + 5)", format: "int" }
  });

  /* dm-0194 -------------------------------------------------------- */
  // |A|=55, |B|=45, neither=25, total=125. Both = 55+45-(125-25)=100-100=0
  // That's a boring answer. Let me use: total=125, neither=15, |A|=55, |B|=45
  // Both = 55+45-(125-15) = 100-110 = -10 — impossible.
  // Use: total=100, neither=10, |A|=55, |B|=50. Both=55+50-90=15
  DATA.questions.push({
    id: "dm-0194",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a survey of 100 people, 55 subscribe to a streaming service and 50 subscribe " +
      "to a music service. 10 people subscribe to neither. How many people subscribe " +
      "to BOTH services?",
    options: ["5", "20", "15", "25"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 5 subtracts neither from the overlap without applying the full formula.",
      "Incorrect. 20 results from setting union = 80 (incorrect) and computing both = 55.",
      "Correct. Union = 100 − 10 = 90; both = 55 + 50 − 90 = 15.",
      "Incorrect. 25 over-estimates by using union = 80 and computing a higher overlap."
    ],
    marks: 1,
    workedSolution:
      "Union = 100 − 10 = 90. By inclusion–exclusion: both = 55 + 50 − 90 = 15.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "55 + 50 - (100 - 10)", format: "int" }
  });

  /* dm-0195 -------------------------------------------------------- */
  // |A|=42, |B|=38, |A∩B|=16, total=90. Neither = 90-(42+38-16)=26
  DATA.questions.push({
    id: "dm-0195",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "In a cohort of 90 medical students, 42 have completed the anatomy module, " +
      "38 have completed the physiology module, and 16 have completed both modules. " +
      "How many students have completed NEITHER module?",
    options: ["10", "26", "32", "18"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 10 subtracts only one set from the total without using the union formula.",
      "Correct. Union = 42 + 38 − 16 = 64; neither = 90 − 64 = 26.",
      "Incorrect. 32 adds the two set sizes and subtracts the total, which is wrong.",
      "Incorrect. 18 uses the difference of the two set sizes as the neither count."
    ],
    marks: 1,
    workedSolution:
      "By inclusion–exclusion: |A ∪ P| = 42 + 38 − 16 = 64. " +
      "Neither = 90 − 64 = 26.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "90 - (42 + 38 - 16)", format: "int" }
  });

  /* dm-0196 -------------------------------------------------------- */
  // Three sets: |A|=70, |B|=60, |C|=50, |A∩B|=25, |A∩C|=20, |B∩C|=15, |A∩B∩C|=8
  // Union = 70+60+50-25-20-15+8 = 128. Neither = 200-128 = 72
  DATA.questions.push({
    id: "dm-0196",
    section: "DM",
    type: "venn",
    interaction: "mcq",
    stem:
      "A city surveyed 200 residents about three apps: 70 use App A, 60 use App B, " +
      "and 50 use App C. 25 use both A and B, 20 use both A and C, 15 use both B " +
      "and C, and 8 use all three apps. How many residents use NONE of the three apps?",
    options: ["80", "72", "64", "78"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 80 omits adding back the triple-overlap in the union formula.",
      "Correct. Union = 70 + 60 + 50 − 25 − 20 − 15 + 8 = 128; neither = 200 − 128 = 72.",
      "Incorrect. 64 applies the pairwise subtractions twice instead of once.",
      "Incorrect. 78 uses an incorrect union of 122 by missing one pairwise overlap."
    ],
    marks: 1,
    workedSolution:
      "Three-set inclusion–exclusion: |A ∪ B ∪ C| = 70 + 60 + 50 − 25 − 20 − 15 + 8 = 128. " +
      "Neither = 200 − 128 = 72.",
    difficulty: "hard",
    source: SRC,
    check: { kind: "expr", expr: "200 - (70 + 60 + 50 - 25 - 20 - 15 + 8)", format: "int" }
  });

  /* ================================================================
   * PROBABILITY  (dm-0197 – dm-0212)
   * ================================================================ */

  /* dm-0197 -------------------------------------------------------- */
  // Bag: 3 red, 5 blue, 2 green = 10 total. P(blue) = 5/10 = 1/2
  DATA.questions.push({
    id: "dm-0197",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A bag contains 3 red, 5 blue, and 2 green counters. One counter is drawn at " +
      "random. What is the probability of drawing a BLUE counter?",
    options: ["1/3", "1/2", "5/8", "3/10"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 1/3 would require 10/3 blue counters, which is not possible.",
      "Correct. Total = 3 + 5 + 2 = 10. P(blue) = 5/10 = 1/2.",
      "Incorrect. 5/8 ignores the 2 green counters and treats the total as 8.",
      "Incorrect. 3/10 is the probability of drawing a red counter, not blue."
    ],
    marks: 1,
    workedSolution:
      "Total counters = 3 + 5 + 2 = 10. Blue = 5. P(blue) = 5/10, which reduces to 1/2.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 5, den: 10 }
  });

  /* dm-0198 -------------------------------------------------------- */
  // Spinner: 8 equal sections — 3 red, 2 blue, 3 yellow. P(red) = 3/8
  DATA.questions.push({
    id: "dm-0198",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A spinner has 8 equal sections: 3 are red, 2 are blue, and 3 are yellow. " +
      "What is the probability of landing on RED?",
    options: ["1/4", "3/5", "1/3", "3/8"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 1/4 = 2/8, which is the probability for blue, not red.",
      "Incorrect. 3/5 treats the total as 5 sections, ignoring the blue sections.",
      "Incorrect. 1/3 would require exactly one-third of 8 sections to be red, which is not an integer.",
      "Correct. P(red) = 3/8; the fraction is already fully reduced since gcd(3, 8) = 1."
    ],
    marks: 1,
    workedSolution:
      "Total sections = 8. Red sections = 3. P(red) = 3/8 (already in lowest terms).",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 3, den: 8 }
  });

  /* dm-0199 -------------------------------------------------------- */
  // Cards 1–20 numbered. P(multiple of 3) = 6/20 = 3/10
  // Multiples of 3 up to 20: 3,6,9,12,15,18 = 6 cards
  DATA.questions.push({
    id: "dm-0199",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "Cards numbered 1 to 20 are placed face-down. One card is picked at random. " +
      "What is the probability that the number is a MULTIPLE OF 3?",
    options: ["3/10", "1/4", "1/5", "2/5"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Multiples of 3 up to 20: 3, 6, 9, 12, 15, 18 — that is 6 cards. P = 6/20 = 3/10.",
      "Incorrect. 1/4 = 5/20, implying 5 multiples of 3, but there are 6.",
      "Incorrect. 1/5 = 4/20, implying only 4 multiples of 3.",
      "Incorrect. 2/5 = 8/20, implying 8 multiples of 3 up to 20, which is too many."
    ],
    marks: 1,
    workedSolution:
      "Multiples of 3 up to 20: 3, 6, 9, 12, 15, 18 → 6 numbers. " +
      "P = 6/20 = 3/10.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 6, den: 20 }
  });

  /* dm-0200 -------------------------------------------------------- */
  // Two fair coins tossed. P(exactly one head) = 2/4 = 1/2
  DATA.questions.push({
    id: "dm-0200",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "Two fair coins are tossed simultaneously. What is the probability of getting " +
      "EXACTLY ONE head?",
    options: ["1/4", "3/4", "1/2", "2/3"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/4 is the probability of two heads (HH only), not exactly one head.",
      "Incorrect. 3/4 is the probability of at least one head, which includes two heads.",
      "Correct. Sample space: {HH, HT, TH, TT}. Exactly one head: {HT, TH} — 2 outcomes out of 4. P = 2/4 = 1/2.",
      "Incorrect. 2/3 is not a valid probability for this experiment with 4 equally likely outcomes."
    ],
    marks: 1,
    workedSolution:
      "Sample space = {HH, HT, TH, TT}, 4 equally likely outcomes. " +
      "Exactly one head: {HT, TH} = 2 outcomes. P = 2/4 = 1/2.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 2, den: 4 }
  });

  /* dm-0201 -------------------------------------------------------- */
  // Bag: 4 red, 6 blue. Draw one, not replaced, draw another.
  // P(both red) = (4/10) * (3/9) = 12/90 = 2/15
  DATA.questions.push({
    id: "dm-0201",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A bag contains 4 red balls and 6 blue balls. Two balls are drawn one after " +
      "the other WITHOUT replacement. What is the probability that BOTH balls are red?",
    options: ["4/25", "1/6", "2/15", "1/5"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 4/25 = (4/10) × (4/10), which is sampling with replacement, not without.",
      "Incorrect. 1/6 = (4/10) × (3/10), incorrectly keeping the denominator as 10 for the second draw.",
      "Correct. P(1st red) = 4/10; P(2nd red | 1st red) = 3/9. Joint = (4/10) × (3/9) = 12/90 = 2/15.",
      "Incorrect. 1/5 = 18/90, an overestimate that fails to account for the reduced pool."
    ],
    marks: 1,
    workedSolution:
      "P(1st red) = 4/10. After removing one red, 3 red remain from 9. " +
      "P(both red) = (4/10) × (3/9) = 12/90 = 2/15.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "fraction", num: 12, den: 90 }
  });

  /* dm-0202 -------------------------------------------------------- */
  // Die rolled once. P(prime) — primes on a d6: 2,3,5 = 3/6 = 1/2
  DATA.questions.push({
    id: "dm-0202",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A fair six-sided die is rolled once. What is the probability of rolling a " +
      "PRIME number?",
    options: ["1/3", "2/3", "1/2", "1/6"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/3 = 2/6, implying only 2 prime faces, but there are 3 (2, 3, 5).",
      "Incorrect. 2/3 = 4/6, implying 4 prime faces on a standard die.",
      "Correct. Prime numbers on a d6: 2, 3, 5 — that is 3 faces. P = 3/6 = 1/2.",
      "Incorrect. 1/6 is the probability of any single specific face, not all primes."
    ],
    marks: 1,
    workedSolution:
      "Primes on a d6: 2, 3, 5 → 3 outcomes out of 6. P(prime) = 3/6 = 1/2.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 3, den: 6 }
  });

  /* dm-0203 -------------------------------------------------------- */
  // Deck of 52 cards. P(king or heart) = P(K)+P(H)-P(K of H) = 4/52+13/52-1/52=16/52=4/13
  DATA.questions.push({
    id: "dm-0203",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A card is drawn at random from a standard 52-card deck. What is the probability " +
      "that the card is a KING or a HEART?",
    options: ["17/52", "4/13", "5/13", "1/4"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 17/52 counts the king of hearts twice: 4 kings + 13 hearts = 17, but the king of hearts has been double-counted.",
      "Correct. P(K ∪ H) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.",
      "Incorrect. 5/13 = 20/52, which over-counts by not subtracting the overlap.",
      "Incorrect. 1/4 = 13/52 is just the probability of a heart, not king or heart."
    ],
    marks: 1,
    workedSolution:
      "Using addition rule: P(K ∪ H) = P(K) + P(H) − P(K ∩ H) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "fraction", num: 16, den: 52 }
  });

  /* dm-0204 -------------------------------------------------------- */
  // Box: 5 defective, 15 not-defective = 20 total. P(defective) = 5/20 = 1/4
  DATA.questions.push({
    id: "dm-0204",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A box contains 20 light bulbs, of which 5 are defective. One bulb is selected " +
      "at random. What is the probability of selecting a NON-DEFECTIVE bulb?",
    options: ["1/4", "4/5", "3/4", "3/5"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/4 = 5/20 is the probability of a defective bulb, not a non-defective one.",
      "Incorrect. 4/5 = 16/20 implies 16 non-defective bulbs, but there are only 15.",
      "Correct. Non-defective = 20 − 5 = 15. P(non-defective) = 15/20 = 3/4.",
      "Incorrect. 3/5 = 12/20 implies only 12 non-defective bulbs."
    ],
    marks: 1,
    workedSolution:
      "Non-defective bulbs = 20 − 5 = 15. P(non-defective) = 15/20 = 3/4.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 15, den: 20 }
  });

  /* dm-0205 -------------------------------------------------------- */
  // Two dice rolled. P(sum = 7) = 6/36 = 1/6
  // Pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 outcomes
  DATA.questions.push({
    id: "dm-0205",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "Two fair six-sided dice are rolled. What is the probability that the sum of " +
      "the two dice equals 7?",
    options: ["1/9", "5/36", "1/6", "7/36"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/9 = 4/36 implies only 4 ways to make 7, but there are 6.",
      "Incorrect. 5/36 under-counts the combinations that sum to 7.",
      "Correct. Pairs summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) — 6 outcomes out of 36. P = 6/36 = 1/6.",
      "Incorrect. 7/36 counts 7 outcomes; there are only 6 distinct ordered pairs summing to 7."
    ],
    marks: 1,
    workedSolution:
      "Total outcomes = 6 × 6 = 36. Pairs summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) — " +
      "6 outcomes. P = 6/36 = 1/6.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "fraction", num: 6, den: 36 }
  });

  /* dm-0206 -------------------------------------------------------- */
  // Jar: 8 red, 4 yellow, 4 green = 16 total. P(not red) = 8/16 = 1/2
  DATA.questions.push({
    id: "dm-0206",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A jar contains 8 red sweets, 4 yellow sweets, and 4 green sweets. One sweet " +
      "is chosen at random. What is the probability of choosing a sweet that is " +
      "NOT red?",
    options: ["1/4", "3/8", "1/2", "1/3"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/4 = 4/16 equals the probability of yellow or green individually, not combined.",
      "Incorrect. 3/8 = 6/16 implies 6 non-red sweets, but there are 8.",
      "Correct. Not-red = 4 + 4 = 8. Total = 16. P(not red) = 8/16 = 1/2.",
      "Incorrect. 1/3 does not correspond to any integer count out of 16."
    ],
    marks: 1,
    workedSolution:
      "Not-red sweets = 4 yellow + 4 green = 8. Total = 16. " +
      "P(not red) = 8/16 = 1/2.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 8, den: 16 }
  });

  /* dm-0207 -------------------------------------------------------- */
  // Bag: 2 red, 3 blue, 5 green = 10 total. P(red or blue) = 5/10 = 1/2
  DATA.questions.push({
    id: "dm-0207",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A bag contains 2 red marbles, 3 blue marbles, and 5 green marbles. One marble " +
      "is drawn at random. What is the probability of drawing a RED or BLUE marble?",
    options: ["2/5", "3/10", "1/2", "1/4"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 2/5 = 4/10 would require 4 red-or-blue marbles, but there are 5.",
      "Incorrect. 3/10 is the probability of drawing only a blue marble.",
      "Correct. Red + blue = 2 + 3 = 5. Total = 10. P(red or blue) = 5/10 = 1/2.",
      "Incorrect. 1/4 = 2.5/10, which is not a whole-number count."
    ],
    marks: 1,
    workedSolution:
      "Red or blue = 2 + 3 = 5 marbles. Total = 10. P(red or blue) = 5/10 = 1/2.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 5, den: 10 }
  });

  /* dm-0208 -------------------------------------------------------- */
  // Independent events: P(A)=1/2, P(B)=1/3. P(A and B) = 1/6
  DATA.questions.push({
    id: "dm-0208",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "The probability that a student passes Exam A is 1/2 and the probability that " +
      "the student passes Exam B is 1/3. Assuming the two exams are independent, " +
      "what is the probability that the student passes BOTH exams?",
    options: ["5/6", "1/4", "2/3", "1/6"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 5/6 is the probability of passing at least one exam, not both.",
      "Incorrect. 1/4 would arise from multiplying 1/2 × 1/2, using the wrong probability for Exam B.",
      "Incorrect. 2/3 is the probability of failing Exam B, not passing both.",
      "Correct. For independent events: P(A ∩ B) = P(A) × P(B) = (1/2) × (1/3) = 1/6."
    ],
    marks: 1,
    workedSolution:
      "Independent events: P(A ∩ B) = P(A) × P(B) = (1/2) × (1/3) = 1/6.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "fraction", num: 1, den: 6 }
  });

  /* dm-0209 -------------------------------------------------------- */
  // Cards 1-15. P(even) = 7/15 (even numbers: 2,4,6,8,10,12,14 = 7)
  DATA.questions.push({
    id: "dm-0209",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "Cards numbered 1 to 15 are shuffled. One card is drawn at random. What is " +
      "the probability of drawing an EVEN-numbered card?",
    options: ["1/2", "8/15", "7/15", "4/15"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/2 would require equal numbers of odd and even cards; 15 cards cannot split evenly.",
      "Incorrect. 8/15 would require 8 even numbers from 1 to 15, but there are only 7.",
      "Correct. Even numbers from 1 to 15: 2, 4, 6, 8, 10, 12, 14 — that is 7. P = 7/15.",
      "Incorrect. 4/15 implies only 4 even numbers from 1 to 15."
    ],
    marks: 1,
    workedSolution:
      "Even numbers from 1 to 15: 2, 4, 6, 8, 10, 12, 14 → 7 numbers. " +
      "P(even) = 7/15.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 7, den: 15 }
  });

  /* dm-0210 -------------------------------------------------------- */
  // Bag: 6 black, 4 white = 10. Draw one without replacement, then another.
  // P(1st black, 2nd white) = (6/10) × (4/9) = 24/90 = 4/15
  DATA.questions.push({
    id: "dm-0210",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A bag contains 6 black balls and 4 white balls. Two balls are drawn one after " +
      "the other WITHOUT replacement. What is the probability that the FIRST is black " +
      "and the SECOND is white?",
    options: ["8/45", "4/15", "6/25", "2/9"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 8/45 arises from multiplying (4/10) × (2/9) — using the white-ball count (4) for the first draw instead of the black-ball count (6).",
      "Correct. P(1st black) = 6/10; P(2nd white | 1st black) = 4/9. Joint = 24/90 = 4/15.",
      "Incorrect. 6/25 = (6/10) × (4/10) uses replacement incorrectly.",
      "Incorrect. 2/9 = 10/45 is not equal to 24/90."
    ],
    marks: 1,
    workedSolution:
      "P(1st black) = 6/10. After removing one black ball, 4 white remain from 9. " +
      "P(both in order) = (6/10) × (4/9) = 24/90 = 4/15.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "fraction", num: 24, den: 90 }
  });

  /* dm-0211 -------------------------------------------------------- */
  // P(A)=3/5, independent. P(not A) = 2/5.
  // Two trials: P(fails both) = (2/5)^2 = 4/25
  DATA.questions.push({
    id: "dm-0211",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "The probability that a machine produces a faulty component is 2/5. The machine " +
      "produces two components independently. What is the probability that BOTH " +
      "components are faulty?",
    options: ["4/5", "2/5", "4/25", "1/5"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 4/5 would be the probability of at least one non-faulty component.",
      "Incorrect. 2/5 is the probability for a single faulty component, not two.",
      "Correct. P(both faulty) = (2/5) × (2/5) = 4/25 (independent events).",
      "Incorrect. 1/5 = 5/25, implying a different product than (2/5)²."
    ],
    marks: 1,
    workedSolution:
      "Independent events: P(both faulty) = P(faulty) × P(faulty) = (2/5) × (2/5) = 4/25.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "fraction", num: 4, den: 25 }
  });

  /* dm-0212 -------------------------------------------------------- */
  // Bag: 5 red, 3 blue, 2 yellow = 10 total.
  // P(yellow) = 2/10 = 1/5
  DATA.questions.push({
    id: "dm-0212",
    section: "DM",
    type: "probability",
    interaction: "mcq",
    stem:
      "A bag holds 5 red tokens, 3 blue tokens, and 2 yellow tokens. One token is " +
      "drawn at random. What is the probability of drawing a YELLOW token?",
    options: ["1/4", "3/10", "1/5", "1/6"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 1/4 = 2/8 would require only 8 tokens in the bag; the yellow count is correct but the total is wrong.",
      "Incorrect. 3/10 is the probability of drawing a blue token, not a yellow one.",
      "Correct. Yellow = 2. Total = 5 + 3 + 2 = 10. P(yellow) = 2/10 = 1/5.",
      "Incorrect. 1/6 arises from mistakenly treating the total as 12 — adding the yellow count a second time to the denominator."
    ],
    marks: 1,
    workedSolution:
      "Total tokens = 5 + 3 + 2 = 10. Yellow = 2. P(yellow) = 2/10 = 1/5.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "fraction", num: 2, den: 10 }
  });

})(typeof window !== "undefined" ? window : this);
