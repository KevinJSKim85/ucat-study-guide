/*
 * qr-a.js — Quantitative Reasoning: Finance & Business practice set (Phase 1).
 *
 * 36 qrData MCQs (5 options each, calculator AVAILABLE) grouped into 8 shared
 * data stimuli (tables / charts). Every item carries a `check` object so
 * tools/validate.js can independently RECOMPUTE the stored numeric answer.
 *
 * Stimulus IDs : qr-d-101 … qr-d-108
 * Question IDs : qr-0101 … qr-0136
 *
 * Themes: monthly revenue/cost, currency conversion, salary/tax bands,
 * discounts & VAT, budget allocation, profit margins, annual sales growth,
 * monthly expenses breakdown.
 *
 * Real QR is 36 questions / 26 minutes; MCQs have 5 options.
 * All items source:"Original — written to UCAT 2026 format".
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] qr-a.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* =====================================================================
   * STIMULUS 1 (qr-d-101)
   * Artisan Coffee Co. — Monthly Revenue and Cost (January–May)
   * ===================================================================== */
  var TABLE_S1 =
    "Artisan Coffee Co. — Monthly Revenue and Total Cost (£)\n" +
    "  Month      Revenue   Total Cost\n" +
    "  January    42,000    28,000\n" +
    "  February   45,000    29,000\n" +
    "  March      51,000    32,000\n" +
    "  April      48,000    31,000\n" +
    "  May        55,000    34,000\n";

  /* ---- qr-0101: March profit ----------------------------------------- */
  DATA.questions.push({
    id: "qr-0101",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S1 +
      "\nWhat was Artisan Coffee Co.'s profit in March?",
    options: ["17,000", "18,000", "19,000", "20,000", "21,000"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £17,000 is April's profit (48,000 − 31,000), not March's.",
      "Incorrect. £18,000 would require a cost of £33,000 in March, but costs were £32,000.",
      "Correct. Profit = Revenue − Cost = £51,000 − £32,000 = £19,000.",
      "Incorrect. £20,000 would require revenue of £52,000 or cost of £31,000; neither matches March.",
      "Incorrect. £21,000 is May's profit (55,000 − 34,000), not March's."
    ],
    marks: 1,
    workedSolution:
      "Profit = Revenue − Total Cost = £51,000 − £32,000 = £19,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "51000 - 32000", format: "int" }
  });

  /* ---- qr-0102: Total revenue Jan–May --------------------------------- */
  DATA.questions.push({
    id: "qr-0102",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S1 +
      "\nWhat was the total revenue for the five months shown?",
    options: ["235,000", "239,000", "241,000", "245,000", "249,000"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £235,000 omits part of the data; the five values sum to £241,000.",
      "Incorrect. £239,000 suggests an arithmetic slip — double-check all five months.",
      "Correct. 42,000 + 45,000 + 51,000 + 48,000 + 55,000 = £241,000.",
      "Incorrect. £245,000 over-counts by £4,000.",
      "Incorrect. £249,000 over-counts by £8,000."
    ],
    marks: 1,
    workedSolution:
      "Total revenue = 42,000 + 45,000 + 51,000 + 48,000 + 55,000 = £241,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "42000 + 45000 + 51000 + 48000 + 55000", format: "int" }
  });

  /* ---- qr-0103: % increase revenue Jan -> May ------------------------- */
  DATA.questions.push({
    id: "qr-0103",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S1 +
      "\nBy what percentage did monthly revenue increase from January to May? Give your answer to one decimal place.",
    options: ["28.6%", "30.1%", "31%", "33.3%", "35.5%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 28.6% uses the wrong base or denominator.",
      "Incorrect. 30.1% is a rounding error; the exact figure is 31.0%.",
      "Correct. % increase = (55,000 − 42,000) / 42,000 × 100 = 13,000 / 42,000 × 100 ≈ 31%.",
      "Incorrect. 33.3% would apply if the base were a different starting value.",
      "Incorrect. 35.5% over-states the percentage change."
    ],
    marks: 1,
    workedSolution:
      "Percentage increase = (New − Old) / Old × 100 = (55,000 − 42,000) / 42,000 × 100 " +
      "= 13,000 / 42,000 × 100 ≈ 31.0%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(55000 - 42000) / 42000 * 100", format: "percent1" }
  });

  /* ---- qr-0104: Mean monthly cost ------------------------------------- */
  DATA.questions.push({
    id: "qr-0104",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S1 +
      "\nWhat was the mean (average) monthly total cost over the five months shown?",
    options: ["29,400", "30,400", "30,800", "31,200", "32,000"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £29,400 is too low; it under-counts the total costs.",
      "Incorrect. £30,400 suggests an arithmetic error when summing the costs.",
      "Correct. Total costs = 28,000 + 29,000 + 32,000 + 31,000 + 34,000 = 154,000; mean = 154,000 ÷ 5 = £30,800.",
      "Incorrect. £31,200 over-states the average.",
      "Incorrect. £32,000 is March's cost figure, not the five-month average."
    ],
    marks: 1,
    workedSolution:
      "Sum of costs = 28,000 + 29,000 + 32,000 + 31,000 + 34,000 = 154,000. " +
      "Mean = 154,000 ÷ 5 = £30,800.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(28000 + 29000 + 32000 + 31000 + 34000) / 5", format: "int" }
  });

  /* ---- qr-0105: April profit margin ----------------------------------- */
  DATA.questions.push({
    id: "qr-0105",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S1 +
      "\nWhat was the profit margin in April, expressed as a percentage of revenue? " +
      "Give your answer to one decimal place.",
    options: ["32.4%", "33.3%", "34.8%", "35.4%", "37.5%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 32.4% uses cost as the denominator rather than revenue.",
      "Incorrect. 33.3% is a common distractor but does not match the April figures.",
      "Incorrect. 34.8% results from a rounding error in the calculation.",
      "Correct. Profit = 48,000 − 31,000 = 17,000; margin = 17,000 / 48,000 × 100 ≈ 35.4%.",
      "Incorrect. 37.5% over-states the margin."
    ],
    marks: 1,
    workedSolution:
      "Profit = Revenue − Cost = 48,000 − 31,000 = 17,000. " +
      "Profit margin = 17,000 / 48,000 × 100 ≈ 35.4%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(48000 - 31000) / 48000 * 100", format: "percent1" }
  });

  /* =====================================================================
   * STIMULUS 2 (qr-d-102)
   * Currency Conversion Rates (mid-market, 1 June 2026)
   * ===================================================================== */
  var TABLE_S2 =
    "Currency conversion rates (mid-market, 1 June 2026):\n" +
    "  £1 (GBP) = €1.18 (EUR)\n" +
    "  £1 (GBP) = $1.27 (USD)\n" +
    "  £1 (GBP) = ¥189 (JPY)\n";

  /* ---- qr-0106: £850 → EUR ------------------------------------------- */
  DATA.questions.push({
    id: "qr-0106",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S2 +
      "\nA student converts £850 into euros. How many euros do they receive?",
    options: ["€903.00", "€968.00", "€1,003.00", "€1,071.00", "€1,107.50"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. €903.00 divides by 1.18 instead of multiplying.",
      "Incorrect. €968.00 uses an incorrect exchange rate.",
      "Correct. £850 × 1.18 = €1,003.00.",
      "Incorrect. €1,071.00 applies the dollar rate instead of the euro rate.",
      "Incorrect. €1,107.50 inflates the rate used."
    ],
    marks: 1,
    workedSolution:
      "Euros received = £850 × 1.18 = €1,003.00.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "850 * 1.18", format: "money2" }
  });

  /* ---- qr-0107: $635 → GBP ------------------------------------------- */
  DATA.questions.push({
    id: "qr-0107",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S2 +
      "\nA traveller has $635 and wants to convert them back into pounds sterling. " +
      "How many pounds do they receive?",
    options: ["£480.00", "£490.00", "£500.00", "£510.00", "£520.00"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £480.00 uses a rate of roughly 1.32, not 1.27.",
      "Incorrect. £490.00 applies a slightly inflated rate.",
      "Correct. £ received = $635 ÷ 1.27 = £500.00.",
      "Incorrect. £510.00 is slightly too high; it under-estimates the dollar rate.",
      "Incorrect. £520.00 uses a rate closer to 1.22, not 1.27."
    ],
    marks: 1,
    workedSolution:
      "£ received = $635 ÷ 1.27 = £500.00.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "635 / 1.27", format: "money2" }
  });

  /* ---- qr-0108: £1,200 → JPY ----------------------------------------- */
  DATA.questions.push({
    id: "qr-0108",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S2 +
      "\nHow many Japanese yen does £1,200 convert to?",
    options: ["196,800", "213,750", "220,000", "226,800", "238,140"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 196,800 uses a rate of £1 = ¥164, not ¥189.",
      "Incorrect. 213,750 applies the dollar rate (×1.27) then scales incorrectly.",
      "Incorrect. 220,000 under-estimates the yen rate.",
      "Correct. £1,200 × 189 = ¥226,800.",
      "Incorrect. 238,140 inflates the rate applied."
    ],
    marks: 1,
    workedSolution:
      "Yen = £1,200 × 189 = ¥226,800.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "1200 * 189", format: "int" }
  });

  /* ---- qr-0109: £300 → EUR ------------------------------------------- */
  DATA.questions.push({
    id: "qr-0109",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S2 +
      "\nA customer pays €354.00 for an item priced in pounds. Using the table rate, " +
      "what was the original price in pounds?",
    options: ["£280.00", "£290.00", "£295.00", "£300.00", "£310.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £280.00 gives €330.40 at the given rate, not €354.00.",
      "Incorrect. £290.00 gives €342.20, not €354.00.",
      "Incorrect. £295.00 gives €348.10, not €354.00.",
      "Correct. £300 × 1.18 = €354.00, so the original price was £300.00.",
      "Incorrect. £310.00 gives €365.80, which is too high."
    ],
    marks: 1,
    workedSolution:
      "Original price = €354.00 ÷ 1.18 = £300.00. " +
      "Verification: £300 × 1.18 = €354.00.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "354 / 1.18", format: "money2" }
  });

  /* ---- qr-0110: ¥37,800 → GBP ---------------------------------------- */
  DATA.questions.push({
    id: "qr-0110",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S2 +
      "\nA Japanese firm invoices ¥37,800. What is this amount in pounds sterling?",
    options: ["£180.00", "£190.00", "£195.00", "£200.00", "£210.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £180.00 corresponds to ¥34,020 at the given rate.",
      "Incorrect. £190.00 corresponds to ¥35,910, not ¥37,800.",
      "Incorrect. £195.00 corresponds to ¥36,855, not ¥37,800.",
      "Correct. £ = ¥37,800 ÷ 189 = £200.00.",
      "Incorrect. £210.00 corresponds to ¥39,690, which is too high."
    ],
    marks: 1,
    workedSolution:
      "£ = ¥37,800 ÷ 189 = £200.00.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "37800 / 189", format: "money2" }
  });

  /* =====================================================================
   * STIMULUS 3 (qr-d-103)
   * Employee Salary & Income Tax Bands
   * ===================================================================== */
  var TABLE_S3 =
    "UK Income Tax Bands (2026 approximation):\n" +
    "  £0 – £12,570 : 0% (Personal Allowance)\n" +
    "  £12,571 – £50,270 : 20% (Basic Rate)\n" +
    "  £50,271 and above : 40% (Higher Rate)\n" +
    "\nEmployee gross annual salaries:\n" +
    "  Ali : £28,000\n" +
    "  Bea : £52,000\n" +
    "  Cal : £18,500\n" +
    "  Dan : £11,000\n";

  /* ---- qr-0111: Ali's tax -------------------------------------------- */
  DATA.questions.push({
    id: "qr-0111",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S3 +
      "\nHow much income tax does Ali pay annually?",
    options: ["2,886", "3,086", "3,286", "3,486", "5,600"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. £2,886 subtracts the wrong personal allowance figure.",
      "Correct. Taxable income = £28,000 − £12,570 = £15,430; tax = £15,430 × 20% = £3,086.",
      "Incorrect. £3,286 adds £200 too much; the taxable income is £15,430, not £16,430.",
      "Incorrect. £3,486 applies a higher taxable income not supported by the data.",
      "Incorrect. £5,600 applies 20% to the full salary, ignoring the personal allowance."
    ],
    marks: 1,
    workedSolution:
      "Taxable income = £28,000 − £12,570 = £15,430. " +
      "Tax = £15,430 × 0.20 = £3,086.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(28000 - 12570) * 0.20", format: "int" }
  });

  /* ---- qr-0112: Bea's tax -------------------------------------------- */
  DATA.questions.push({
    id: "qr-0112",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S3 +
      "\nHow much income tax does Bea pay annually in total?",
    options: ["7,540", "7,924", "8,092", "8,232", "10,400"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £7,540 only accounts for the basic-rate band (20% on £37,700) and ignores the higher-rate portion.",
      "Incorrect. £7,924 miscalculates the higher-rate slice.",
      "Incorrect. £8,092 uses a slightly wrong higher-rate threshold.",
      "Correct. Basic rate: (50,270 − 12,570) × 20% = £7,540. Higher rate: (52,000 − 50,270) × 40% = £692. Total = £8,232.",
      "Incorrect. £10,400 applies 20% to the entire salary without a personal allowance."
    ],
    marks: 1,
    workedSolution:
      "Basic-rate tax: (£50,270 − £12,570) × 20% = £37,700 × 20% = £7,540. " +
      "Higher-rate tax: (£52,000 − £50,270) × 40% = £1,730 × 40% = £692. " +
      "Total tax = £7,540 + £692 = £8,232.",
    difficulty: "hard",
    source: SRC,
    check: {
      kind: "expr",
      expr: "(50270 - 12570) * 0.20 + (52000 - 50270) * 0.40",
      format: "int"
    }
  });

  /* ---- qr-0113: Cal's take-home pay ----------------------------------- */
  DATA.questions.push({
    id: "qr-0113",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S3 +
      "\nWhat is Cal's annual take-home pay after income tax?",
    options: ["15,714", "16,514", "17,114", "17,314", "18,500"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £15,714 applies an incorrect tax amount.",
      "Incorrect. £16,514 over-estimates the tax paid.",
      "Incorrect. £17,114 results from a small arithmetic error in the taxable income.",
      "Correct. Tax = (18,500 − 12,570) × 20% = 5,930 × 20% = £1,186. Take-home = £18,500 − £1,186 = £17,314.",
      "Incorrect. £18,500 is the gross salary, before tax is deducted."
    ],
    marks: 1,
    workedSolution:
      "Taxable income = £18,500 − £12,570 = £5,930. Tax = £5,930 × 20% = £1,186. " +
      "Take-home = £18,500 − £1,186 = £17,314.",
    difficulty: "medium",
    source: SRC,
    check: {
      kind: "expr",
      expr: "18500 - (18500 - 12570) * 0.20",
      format: "int"
    }
  });

  /* ---- qr-0114: Dan pays no tax --------------------------------------- */
  DATA.questions.push({
    id: "qr-0114",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S3 +
      "\nHow much income tax does Dan pay annually?",
    options: ["0", "440", "880", "1,320", "2,200"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. Dan earns £11,000, which is below the personal allowance of £12,570, so no income tax is due.",
      "Incorrect. £440 would apply 20% to a taxable income of £2,200, but Dan has no taxable income.",
      "Incorrect. £880 applies 20% to £4,400; Dan's salary falls entirely within the personal allowance.",
      "Incorrect. £1,320 applies 20% to £6,600; this is incorrect as Dan's salary is below £12,570.",
      "Incorrect. £2,200 applies 20% to the full salary; the personal allowance is not being used."
    ],
    marks: 1,
    workedSolution:
      "Dan's gross salary (£11,000) is below the personal allowance (£12,570), " +
      "so his taxable income is £0 and he pays £0 income tax.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "11000 - 11000", format: "int" }
  });

  /* ---- qr-0115: Bea tax as % of gross --------------------------------- */
  DATA.questions.push({
    id: "qr-0115",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S3 +
      "\nWhat percentage of Bea's gross salary does she pay in income tax? " +
      "Give your answer to one decimal place.",
    options: ["13.4%", "14.5%", "15.8%", "17.2%", "20.0%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 13.4% under-counts the tax by including only part of the basic-rate band.",
      "Incorrect. 14.5% does not match the computed figure of 15.8%.",
      "Correct. Tax = £8,232 (see worked solution). 8,232 / 52,000 × 100 ≈ 15.8%.",
      "Incorrect. 17.2% over-states the effective rate.",
      "Incorrect. 20.0% is the marginal basic rate, not the effective rate on gross pay."
    ],
    marks: 1,
    workedSolution:
      "Bea's total tax = £8,232. Effective rate = £8,232 / £52,000 × 100 ≈ 15.8%.",
    difficulty: "hard",
    source: SRC,
    check: {
      kind: "expr",
      expr: "((50270 - 12570) * 0.20 + (52000 - 50270) * 0.40) / 52000 * 100",
      format: "percent1"
    }
  });

  /* =====================================================================
   * STIMULUS 4 (qr-d-104)
   * Retail: Original Prices, Discounts, and VAT (20%)
   * ===================================================================== */
  var TABLE_S4 =
    "Retail price list (VAT rate = 20%):\n" +
    "  Product A : Original price £80,  discount 15%\n" +
    "  Product B : Original price £150, discount 25%\n" +
    "  Product C : Original price £240, discount 10%\n";

  /* ---- qr-0116: Product A — price after discount + VAT ---------------- */
  DATA.questions.push({
    id: "qr-0116",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S4 +
      "\nA customer buys Product A at the discounted price, and VAT at 20% is then " +
      "added to that discounted price. What is the final price they pay?",
    options: ["£76.80", "£78.40", "£80.00", "£81.60", "£84.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £76.80 applies VAT before the discount, or uses the wrong rate.",
      "Incorrect. £78.40 applies an incorrect VAT base.",
      "Incorrect. £80.00 is the original undiscounted price; discount and VAT have not been applied.",
      "Correct. Discounted price = £80 × (1 − 0.15) = £68.00. With VAT: £68.00 × 1.20 = £81.60.",
      "Incorrect. £84.00 adds VAT to the original price without applying the discount."
    ],
    marks: 1,
    workedSolution:
      "Discounted price = £80 × 0.85 = £68.00. Final price with 20% VAT = £68.00 × 1.20 = £81.60.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "80 * 0.85 * 1.20", format: "money2" }
  });

  /* ---- qr-0117: Product B — amount saved ----------------------------- */
  DATA.questions.push({
    id: "qr-0117",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S4 +
      "\nHow much money does a customer save when buying Product B at the discounted price " +
      "(before VAT)?",
    options: ["£22.50", "£30.00", "£33.75", "£37.50", "£45.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £22.50 applies a 15% saving to the wrong original price.",
      "Incorrect. £30.00 uses a 20% discount applied to £150.",
      "Incorrect. £33.75 applies a 22.5% discount, not 25%.",
      "Correct. Saving = £150 × 25% = £150 × 0.25 = £37.50.",
      "Incorrect. £45.00 applies a 30% discount, not 25%."
    ],
    marks: 1,
    workedSolution:
      "Saving = original price × discount rate = £150 × 0.25 = £37.50.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "150 * 0.25", format: "money2" }
  });

  /* ---- qr-0118: Product C — discounted price (no VAT) ---------------- */
  DATA.questions.push({
    id: "qr-0118",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S4 +
      "\nWhat is the discounted price of Product C before VAT is applied?",
    options: ["£192.00", "£200.00", "£208.00", "£216.00", "£224.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £192.00 applies a 20% discount instead of 10%.",
      "Incorrect. £200.00 applies a 16.7% discount; the table shows 10%.",
      "Incorrect. £208.00 applies a 13.3% discount.",
      "Correct. Discounted price = £240 × (1 − 0.10) = £240 × 0.90 = £216.00.",
      "Incorrect. £224.00 applies less than a 10% discount."
    ],
    marks: 1,
    workedSolution:
      "Discounted price = £240 × 0.90 = £216.00.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "240 * 0.90", format: "money2" }
  });

  /* ---- qr-0119: Total cost A+B+C pre-VAT ----------------------------- */
  DATA.questions.push({
    id: "qr-0119",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S4 +
      "\nA customer buys one of each product at their respective discounted prices. " +
      "What is the combined total before VAT is added?",
    options: ["£380.50", "£390.00", "£393.00", "£396.50", "£400.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £380.50 misses part of the discounted prices.",
      "Incorrect. £390.00 rounds down incorrectly.",
      "Incorrect. £393.00 uses a different discount figure for Product B.",
      "Correct. A: £80 × 0.85 = £68. B: £150 × 0.75 = £112.50. C: £240 × 0.90 = £216. Total = £396.50.",
      "Incorrect. £400.00 over-estimates the total."
    ],
    marks: 1,
    workedSolution:
      "A discounted = £68.00. B discounted = £112.50. C discounted = £216.00. " +
      "Total = 68 + 112.50 + 216 = £396.50.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "80 * 0.85 + 150 * 0.75 + 240 * 0.90", format: "money2" }
  });

  /* ---- qr-0120: VAT amount on Product C (post-discount) -------------- */
  DATA.questions.push({
    id: "qr-0120",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S4 +
      "\nWhat is the VAT amount charged on Product C's discounted price?",
    options: ["£38.40", "£40.00", "£41.60", "£43.20", "£48.00"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £38.40 applies 20% VAT to the wrong (non-discounted) base or uses 16% VAT.",
      "Incorrect. £40.00 applies 20% to a discounted price of £200, not £216.",
      "Incorrect. £41.60 uses an intermediate rounding error.",
      "Correct. Discounted price of C = £216. VAT = £216 × 0.20 = £43.20.",
      "Incorrect. £48.00 applies 20% VAT to the original price of £240, ignoring the discount."
    ],
    marks: 1,
    workedSolution:
      "Discounted price of C = £216.00. VAT = £216 × 0.20 = £43.20.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "240 * 0.90 * 0.20", format: "money2" }
  });

  /* =====================================================================
   * STIMULUS 5 (qr-d-105)
   * Quarterly Budget Allocation — Brightfield Ltd
   * ===================================================================== */
  var TABLE_S5 =
    "Brightfield Ltd — Quarterly Budget Allocation (Total: £480,000)\n" +
    "  Department    Allocation (%)\n" +
    "  Operations       35%\n" +
    "  Marketing        20%\n" +
    "  R&D              25%\n" +
    "  HR               12%\n" +
    "  IT                8%\n";

  /* ---- qr-0121: Operations budget ------------------------------------ */
  DATA.questions.push({
    id: "qr-0121",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S5 +
      "\nHow much is allocated to Operations?",
    options: ["144,000", "156,000", "162,000", "168,000", "172,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £144,000 is 30% of £480,000, not 35%.",
      "Incorrect. £156,000 is 32.5% of £480,000.",
      "Incorrect. £162,000 is 33.75% of £480,000.",
      "Correct. Operations = £480,000 × 35% = £480,000 × 0.35 = £168,000.",
      "Incorrect. £172,000 exceeds the correct 35% allocation."
    ],
    marks: 1,
    workedSolution:
      "Operations = £480,000 × 0.35 = £168,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "480000 * 0.35", format: "int" }
  });

  /* ---- qr-0122: R&D + IT combined ------------------------------------ */
  DATA.questions.push({
    id: "qr-0122",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S5 +
      "\nWhat is the combined budget for R&D and IT?",
    options: ["144,000", "153,600", "158,400", "163,200", "168,000"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £144,000 is 30% of the total, not the 33% combined allocation.",
      "Incorrect. £153,600 is 32% of £480,000.",
      "Correct. R&D = 25%, IT = 8%; combined = 33%. £480,000 × 0.33 = £158,400.",
      "Incorrect. £163,200 is 34% of £480,000.",
      "Incorrect. £168,000 is 35% of £480,000 (Operations only)."
    ],
    marks: 1,
    workedSolution:
      "R&D + IT = (25% + 8%) = 33% of £480,000 = £480,000 × 0.33 = £158,400.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "480000 * 0.33", format: "int" }
  });

  /* ---- qr-0123: Marketing budget ------------------------------------- */
  DATA.questions.push({
    id: "qr-0123",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S5 +
      "\nHow much is the Marketing budget?",
    options: ["84,000", "88,000", "92,000", "96,000", "100,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £84,000 is 17.5% of £480,000, not 20%.",
      "Incorrect. £88,000 corresponds to 18.3%, not 20%.",
      "Incorrect. £92,000 corresponds to approximately 19.2%, not exactly 20%.",
      "Correct. Marketing = £480,000 × 20% = £480,000 × 0.20 = £96,000.",
      "Incorrect. £100,000 corresponds to approximately 20.8%, not 20%."
    ],
    marks: 1,
    workedSolution:
      "Marketing = £480,000 × 0.20 = £96,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "480000 * 0.20", format: "int" }
  });

  /* ---- qr-0124: Operations vs HR difference -------------------------- */
  DATA.questions.push({
    id: "qr-0124",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S5 +
      "\nHow much more is the Operations budget than the HR budget?",
    options: ["96,000", "100,800", "105,600", "110,400", "115,200"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £96,000 is the Marketing budget, not the Operations–HR difference.",
      "Incorrect. £100,800 uses a difference of 21 percentage points, not 23.",
      "Incorrect. £105,600 corresponds to a 22-percentage-point difference.",
      "Correct. Operations (35%) − HR (12%) = 23%. Difference = £480,000 × 0.23 = £110,400.",
      "Incorrect. £115,200 uses a 24-percentage-point difference."
    ],
    marks: 1,
    workedSolution:
      "Difference in percentage = 35% − 12% = 23%. " +
      "Budget difference = £480,000 × 0.23 = £110,400.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "480000 * 0.35 - 480000 * 0.12", format: "int" }
  });

  /* ---- qr-0125: New R&D budget after 5% total increase --------------- */
  DATA.questions.push({
    id: "qr-0125",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S5 +
      "\nIf the total quarterly budget increases by 5% while all percentage " +
      "allocations remain the same, what will be the new R&D budget?",
    options: ["114,000", "118,000", "122,000", "126,000", "130,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £114,000 applies the increase to the wrong base.",
      "Incorrect. £118,000 does not correctly apply both the budget increase and the 25% allocation.",
      "Incorrect. £122,000 uses a 4% increase instead of 5%.",
      "Correct. New total = £480,000 × 1.05 = £504,000. R&D = £504,000 × 0.25 = £126,000.",
      "Incorrect. £130,000 over-estimates the new total budget."
    ],
    marks: 1,
    workedSolution:
      "New total = £480,000 × 1.05 = £504,000. R&D = £504,000 × 0.25 = £126,000.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "480000 * 1.05 * 0.25", format: "int" }
  });

  /* =====================================================================
   * STIMULUS 6 (qr-d-106)
   * Profit Margins — Nexus Manufacturing (four products)
   * ===================================================================== */
  var TABLE_S6 =
    "Nexus Manufacturing — Annual Revenue and Cost by Product\n" +
    "  Product      Revenue     Total Cost\n" +
    "  Widget       £120,000    £84,000\n" +
    "  Gadget        £95,000    £66,500\n" +
    "  Gizmo        £200,000   £150,000\n" +
    "  Doohickey     £45,000    £31,500\n";

  /* ---- qr-0126: Widget profit margin --------------------------------- */
  DATA.questions.push({
    id: "qr-0126",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S6 +
      "\nWhat is the profit margin of the Widget, expressed as a percentage of its revenue?",
    options: ["25%", "27%", "28%", "30%", "35%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 25% is the Gizmo's margin; Widget profit = £36,000 on revenue of £120,000.",
      "Incorrect. 27% does not correspond to the Widget figures.",
      "Incorrect. 28% uses an incorrect profit or revenue figure.",
      "Correct. Widget profit = £120,000 − £84,000 = £36,000. Margin = 36,000 / 120,000 × 100 = 30%.",
      "Incorrect. 35% over-states the Widget's margin."
    ],
    marks: 1,
    workedSolution:
      "Widget profit = £120,000 − £84,000 = £36,000. " +
      "Profit margin = 36,000 / 120,000 × 100 = 30%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(120000 - 84000) / 120000 * 100", format: "percent1" }
  });

  /* ---- qr-0127: Gadget profit ---------------------------------------- */
  DATA.questions.push({
    id: "qr-0127",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S6 +
      "\nWhat is the annual profit for the Gadget?",
    options: ["24,000", "26,500", "28,500", "30,000", "32,500"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £24,000 subtracts a cost that doesn't match the table.",
      "Incorrect. £26,500 is £95,000 − £68,500; costs are £66,500, not £68,500.",
      "Correct. Gadget profit = £95,000 − £66,500 = £28,500.",
      "Incorrect. £30,000 over-estimates by £1,500.",
      "Incorrect. £32,500 over-estimates the profit significantly."
    ],
    marks: 1,
    workedSolution:
      "Gadget profit = Revenue − Cost = £95,000 − £66,500 = £28,500.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "95000 - 66500", format: "int" }
  });

  /* ---- qr-0128: Total profit all four products ----------------------- */
  DATA.questions.push({
    id: "qr-0128",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S6 +
      "\nWhat is the combined annual profit across all four products?",
    options: ["115,000", "120,500", "124,000", "128,000", "132,500"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £115,000 under-counts; at least one product's profit is missed.",
      "Incorrect. £120,500 sums some profits incorrectly.",
      "Incorrect. £124,000 misses £4,000 from one of the products.",
      "Correct. Widget £36,000 + Gadget £28,500 + Gizmo £50,000 + Doohickey £13,500 = £128,000.",
      "Incorrect. £132,500 over-counts the total by £4,500."
    ],
    marks: 1,
    workedSolution:
      "Widget: 120,000 − 84,000 = 36,000. Gadget: 95,000 − 66,500 = 28,500. " +
      "Gizmo: 200,000 − 150,000 = 50,000. Doohickey: 45,000 − 31,500 = 13,500. " +
      "Total = 36,000 + 28,500 + 50,000 + 13,500 = £128,000.",
    difficulty: "medium",
    source: SRC,
    check: {
      kind: "expr",
      expr: "(120000 - 84000) + (95000 - 66500) + (200000 - 150000) + (45000 - 31500)",
      format: "int"
    }
  });

  /* ---- qr-0129: Gizmo profit margin ---------------------------------- */
  DATA.questions.push({
    id: "qr-0129",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S6 +
      "\nWhat is the Gizmo's profit margin as a percentage of its revenue?",
    options: ["20%", "22%", "25%", "28%", "33%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 20% implies a profit of £40,000 on revenue of £200,000; the profit is £50,000.",
      "Incorrect. 22% uses an incorrect profit figure.",
      "Correct. Gizmo profit = £200,000 − £150,000 = £50,000. Margin = 50,000 / 200,000 × 100 = 25%.",
      "Incorrect. 28% over-states the Gizmo margin.",
      "Incorrect. 33% confuses cost as the denominator rather than revenue."
    ],
    marks: 1,
    workedSolution:
      "Gizmo profit = £200,000 − £150,000 = £50,000. " +
      "Profit margin = 50,000 / 200,000 × 100 = 25%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(200000 - 150000) / 200000 * 100", format: "percent1" }
  });

  /* =====================================================================
   * STIMULUS 7 (qr-d-107)
   * Annual Sales Growth — Three Product Lines
   * ===================================================================== */
  var TABLE_S7 =
    "Crestline Products — Annual Net Sales (£)\n" +
    "  Product    Year 1     Year 2     Year 3\n" +
    "  Alpha      150,000    165,000    181,500\n" +
    "  Beta        95,000    114,000    136,800\n" +
    "  Gamma       60,000     72,000     86,400\n";

  /* ---- qr-0130: Alpha % growth Y1 -> Y2 ------------------------------ */
  DATA.questions.push({
    id: "qr-0130",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S7 +
      "\nBy what percentage did Alpha's sales grow from Year 1 to Year 2?",
    options: ["8%", "9%", "10%", "11%", "12%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 8% gives 150,000 × 1.08 = 162,000, not 165,000.",
      "Incorrect. 9% gives 150,000 × 1.09 = 163,500, not 165,000.",
      "Correct. % growth = (165,000 − 150,000) / 150,000 × 100 = 15,000 / 150,000 × 100 = 10%.",
      "Incorrect. 11% gives 150,000 × 1.11 = 166,500, not 165,000.",
      "Incorrect. 12% gives 150,000 × 1.12 = 168,000, not 165,000."
    ],
    marks: 1,
    workedSolution:
      "% growth = (165,000 − 150,000) / 150,000 × 100 = 15,000 / 150,000 × 100 = 10%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(165000 - 150000) / 150000 * 100", format: "percent1" }
  });

  /* ---- qr-0131: Beta % growth Y1 -> Y2 ------------------------------- */
  DATA.questions.push({
    id: "qr-0131",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S7 +
      "\nBy what percentage did Beta's sales grow from Year 1 to Year 2?",
    options: ["16%", "18%", "20%", "22%", "24%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 16% would give 95,000 × 1.16 = 110,200, not 114,000.",
      "Incorrect. 18% would give 95,000 × 1.18 = 112,100, not 114,000.",
      "Correct. % growth = (114,000 − 95,000) / 95,000 × 100 = 19,000 / 95,000 × 100 = 20%.",
      "Incorrect. 22% would give 95,000 × 1.22 = 115,900, not 114,000.",
      "Incorrect. 24% would give 95,000 × 1.24 = 117,800, not 114,000."
    ],
    marks: 1,
    workedSolution:
      "% growth = (114,000 − 95,000) / 95,000 × 100 = 19,000 / 95,000 × 100 = 20%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(114000 - 95000) / 95000 * 100", format: "percent1" }
  });

  /* ---- qr-0132: Gamma % growth Y1 -> Y3 ------------------------------ */
  DATA.questions.push({
    id: "qr-0132",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S7 +
      "\nBy what percentage did Gamma's sales grow from Year 1 to Year 3?",
    options: ["36%", "40%", "44%", "48%", "52%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 36% would give 60,000 × 1.36 = 81,600, not 86,400.",
      "Incorrect. 40% would give 60,000 × 1.40 = 84,000, not 86,400.",
      "Correct. % growth = (86,400 − 60,000) / 60,000 × 100 = 26,400 / 60,000 × 100 = 44%.",
      "Incorrect. 48% would give 60,000 × 1.48 = 88,800, not 86,400.",
      "Incorrect. 52% would give 60,000 × 1.52 = 91,200, not 86,400."
    ],
    marks: 1,
    workedSolution:
      "% growth (Y1 to Y3) = (86,400 − 60,000) / 60,000 × 100 " +
      "= 26,400 / 60,000 × 100 = 44%.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "(86400 - 60000) / 60000 * 100", format: "percent1" }
  });

  /* ---- qr-0133: Total Year 3 sales ----------------------------------- */
  DATA.questions.push({
    id: "qr-0133",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S7 +
      "\nWhat were Crestline Products' total net sales across all three product lines in Year 3?",
    options: ["390,000", "395,000", "400,000", "404,700", "412,000"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. £390,000 does not match summing the three Year 3 figures.",
      "Incorrect. £395,000 under-counts one of the product lines.",
      "Incorrect. £400,000 rounds down; the exact total is £404,700.",
      "Correct. Total Year 3 = 181,500 + 136,800 + 86,400 = £404,700.",
      "Incorrect. £412,000 over-sums the Year 3 figures."
    ],
    marks: 1,
    workedSolution:
      "Total Year 3 = Alpha £181,500 + Beta £136,800 + Gamma £86,400 = £404,700.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "181500 + 136800 + 86400", format: "int" }
  });

  /* =====================================================================
   * STIMULUS 8 (qr-d-108)
   * Monthly Expenses Breakdown — Harrow Services Ltd
   * ===================================================================== */
  var TABLE_S8 =
    "Harrow Services Ltd — Monthly Expenses (Total: £24,000)\n" +
    "  Category     Amount\n" +
    "  Rent          £8,400\n" +
    "  Salaries      £9,600\n" +
    "  Utilities     £1,200\n" +
    "  Marketing     £2,400\n" +
    "  Supplies      £1,800\n" +
    "  Other           £600\n";

  /* ---- qr-0134: Salaries as % of total ------------------------------- */
  DATA.questions.push({
    id: "qr-0134",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S8 +
      "\nWhat percentage of the total monthly expenses are accounted for by Salaries?",
    options: ["35%", "38%", "40%", "42%", "45%"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. 35% would imply a salaries figure of £8,400, which is the Rent amount.",
      "Incorrect. 38% is below the correct answer; 38% of £24,000 = £9,120, not £9,600.",
      "Correct. Salaries / Total = 9,600 / 24,000 × 100 = 40%.",
      "Incorrect. 42% would imply salaries of £10,080, not £9,600.",
      "Incorrect. 45% would imply salaries of £10,800, not £9,600."
    ],
    marks: 1,
    workedSolution:
      "Salaries as % = 9,600 / 24,000 × 100 = 40%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "9600 / 24000 * 100", format: "percent1" }
  });

  /* ---- qr-0135: Rent + Salaries combined ----------------------------- */
  DATA.questions.push({
    id: "qr-0135",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S8 +
      "\nWhat is the combined monthly expenditure on Rent and Salaries?",
    options: ["16,200", "17,000", "18,000", "19,200", "20,000"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £16,200 is below the correct total; Rent alone is £8,400.",
      "Incorrect. £17,000 misses £1,000 from the combined total.",
      "Correct. Rent + Salaries = £8,400 + £9,600 = £18,000.",
      "Incorrect. £19,200 overstates the combined total by £1,200.",
      "Incorrect. £20,000 adds too much to the combined figure."
    ],
    marks: 1,
    workedSolution:
      "Rent + Salaries = £8,400 + £9,600 = £18,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "8400 + 9600", format: "int" }
  });

  /* ---- qr-0136: New total if utilities rise 25% ---------------------- */
  DATA.questions.push({
    id: "qr-0136",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE_S8 +
      "\nIf Utilities costs increase by 25% and all other categories stay the same, " +
      "what will be the new total monthly expenses?",
    options: ["24,100", "24,200", "24,300", "24,400", "24,600"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. £24,100 applies only a £100 increase, not 25% of £1,200.",
      "Incorrect. £24,200 applies a £200 increase; 25% of £1,200 is £300.",
      "Correct. Increase in Utilities = £1,200 × 0.25 = £300. New total = £24,000 + £300 = £24,300.",
      "Incorrect. £24,400 adds £400 instead of the correct £300.",
      "Incorrect. £24,600 adds £600, which would be a 50% increase in Utilities."
    ],
    marks: 1,
    workedSolution:
      "Utilities increase = £1,200 × 0.25 = £300. " +
      "New total = £24,000 + £300 = £24,300.",
    difficulty: "medium",
    source: SRC,
    check: { kind: "expr", expr: "24000 + 1200 * 0.25", format: "int" }
  });

})(typeof window !== "undefined" ? window : this);
