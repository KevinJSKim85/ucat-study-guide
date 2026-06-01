/*
 * qr.js — Quantitative Reasoning SEED questions (Phase 0).
 *
 * 2 qrData MCQs (5 options each, calculator AVAILABLE) sharing one small data
 * table embedded in the stem. Both carry a `check` object so tools/validate.js
 * can independently RECOMPUTE the stored numeric answer.
 *
 * Real QR is 36 questions / 26 minutes; QR MCQs have 5 options. No negative
 * marking. All items source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into window.UCAT_DATA (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] qr.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  // Shared data table, rendered as plain text inside each stem so the items are
  // self-contained over file:// (no external assets). Phase 1+ may move shared
  // tables into a richer table widget; the seed keeps it inline.
  var TABLE =
    "Monthly visitor numbers at the Riverside Museum:\n" +
    "  January: 8,000   February: 9,000   March: 12,000   April: 15,000\n";

  /* ---- Q1: percentage change (Jan -> Mar) ------------------------------- */
  DATA.questions.push({
    id: "qr-0001",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE +
      "\nBy what percentage did visitor numbers increase from January to March?",
    options: ["25%", "33.3%", "40%", "50%", "66.7%"],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. 25% would be an increase of 2,000 on 8,000, but the rise was 4,000.",
      "Incorrect. 33.3% treats 12,000 as the base; percentage change uses the starting value, 8,000.",
      "Incorrect. 40% corresponds to a rise of 3,200 on 8,000, not 4,000.",
      "Correct. Increase = 12,000 − 8,000 = 4,000; as a percentage of January's 8,000 that is 4,000 / 8,000 = 50%.",
      "Incorrect. 66.7% would be a rise of about 5,333 on 8,000."
    ],
    marks: 1,
    workedSolution:
      "Percentage increase = (new − old) / old × 100 = (12,000 − 8,000) / 8,000 × 100 " +
      "= 4,000 / 8,000 × 100 = 50%.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(12000 - 8000) / 8000 * 100", format: "percent1" }
  });

  /* ---- Q2: mean of the four months -------------------------------------- */
  DATA.questions.push({
    id: "qr-0002",
    section: "QR",
    type: "qrData",
    interaction: "mcq",
    stem:
      TABLE +
      "\nWhat was the mean (average) number of visitors per month over the four " +
      "months shown?",
    options: ["10,000", "11,000", "11,500", "12,000", "44,000"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. 10,000 is below the true mean; it ignores the larger March and April figures.",
      "Correct. Total = 8,000 + 9,000 + 12,000 + 15,000 = 44,000; divided by 4 months = 11,000.",
      "Incorrect. 11,500 over-counts; the total is 44,000, and 44,000 ÷ 4 = 11,000, not 11,500.",
      "Incorrect. 12,000 is March's figure, not the four-month average.",
      "Incorrect. 44,000 is the total across all four months, not the mean."
    ],
    marks: 1,
    workedSolution:
      "Mean = sum ÷ count. Sum = 8,000 + 9,000 + 12,000 + 15,000 = 44,000. There are 4 " +
      "months, so mean = 44,000 ÷ 4 = 11,000.",
    difficulty: "easy",
    source: SRC,
    check: { kind: "expr", expr: "(8000 + 9000 + 12000 + 15000) / 4", format: "int" }
  });

})(typeof window !== "undefined" ? window : this);
