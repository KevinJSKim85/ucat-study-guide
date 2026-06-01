/*
 * reference.js — UCAT study-site reference data (Phase 0).
 *
 * Populates four reference sub-buckets on window.UCAT_DATA:
 *   orientation — what the UCAT is, exact section format, 2026 timeline note
 *   scoring     — the scoring explainer (scaled-estimate mapping + SJ bands +
 *                 the "no past papers / estimates only" honesty note)
 *   glossary    — vocabulary / reasoning terms
 *   faq         — common student questions with grounded answers
 *
 * IMPORTANT: every scaled score / band this site shows is an ESTIMATE. UCAT's
 * real scaling is undisclosed and it publishes no past papers. Re-verify all
 * dates, fees, and section details at the official UCAT website before registering.
 *
 * Delivery model: loads AFTER loader.js. Assigns/pushes into window.UCAT_DATA.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] reference.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  /* Defensive bucket init — safe whether loader.js pre-created these or not. */
  DATA.orientation = DATA.orientation || {};
  DATA.scoring     = DATA.scoring     || {};
  DATA.glossary    = DATA.glossary    || [];
  DATA.faq         = DATA.faq         || [];
  DATA.reference   = DATA.reference   || {};

  /* ====================================================================== *
   * 1. ORIENTATION                                                         *
   * ====================================================================== */
  DATA.orientation = {
    _sourceNote:
      "Section names, question counts, and timings reflect the UCAT 2026 format. " +
      "Re-verify all dates, fees, and details at the official UCAT website before you register.",

    overview:
      "The UCAT (University Clinical Aptitude Test) is a computer-based admissions " +
      "test used by many UK and international medical and dental schools. It does not " +
      "test scientific knowledge; it assesses verbal reasoning, decision making, " +
      "quantitative reasoning, and situational judgement. Abstract Reasoning was " +
      "removed from the test in 2025 and is not included.",

    format: {
      order: ["VR", "DM", "QR", "SJ"],
      sections: [
        { code: "VR", name: "Verbal Reasoning",      questions: 44, minutes: 22, calculator: false, note: "Reading passages. True/False/Can't Tell items have 3 options." },
        { code: "DM", name: "Decision Making",        questions: 35, minutes: 37, calculator: true,  note: "Syllogisms, logic, Venn, probability, arguments. Drag Yes/No items score up to 2 marks." },
        { code: "QR", name: "Quantitative Reasoning", questions: 36, minutes: 26, calculator: true,  note: "Data tables and charts. QR multiple-choice items have 5 options." },
        { code: "SJ", name: "Situational Judgement",  questions: 69, minutes: 26, calculator: false, note: "Rate appropriateness/importance or pick most/least. Reported as a Band, 1–4." }
      ],
      negativeMarking: false,
      negativeMarkingNote: "There is no negative marking in any section — always attempt every question."
    },

    timelineNote:
      "The UCAT is normally sat in the summer/early autumn of the year before entry. " +
      "Booking, test, and results windows change each cycle — confirm the current " +
      "dates on the official UCAT website."
  };

  /* ====================================================================== *
   * 2. SCORING EXPLAINER (with the mandatory honesty note)                 *
   * ====================================================================== */
  DATA.scoring = {
    headline: "How UCAT scoring works — and what this site estimates",

    official:
      "Each cognitive section (Verbal Reasoning, Decision Making, Quantitative " +
      "Reasoning) is scaled to a score between 300 and 900, and the three are summed " +
      "for a total between 900 and 2700. Situational Judgement is reported separately " +
      "as a Band from 1 (best) to 4. There is no negative marking anywhere.",

    estimateDisclaimer:
      "UCAT does NOT publish the exact conversion from raw marks to scaled scores. " +
      "Every scaled score and band shown in this site is an ESTIMATE produced by a " +
      "transparent, fixed approximation, for practice feedback only — it is not a " +
      "prediction of an official result.",

    cognitiveMapping:
      "Estimated scaled score = 300 + (marks earned ÷ marks available) × 600, " +
      "clamped to 300–900. So 0% maps to 300, 100% maps to 900, and the scale is " +
      "linear in between. The estimated total is the sum of the three cognitive " +
      "estimates (900–2700).",

    sjMapping: [
      { band: "Band 1 (estimated)", rule: "≥ 85% of SJ marks earned", meaning: "Judgement very similar to the panel of experts." },
      { band: "Band 2 (estimated)", rule: "65–84% of SJ marks earned", meaning: "Good, with some differences from the experts." },
      { band: "Band 3 (estimated)", rule: "45–64% of SJ marks earned", meaning: "Moderate; several differences from the experts." },
      { band: "Band 4 (estimated)", rule: "< 45% of SJ marks earned",  meaning: "Large differences from the experts." }
    ],

    noPastPapers:
      "The UCAT publishes no past papers; these are original practice questions " +
      "written to the 2026 format.",

    sourceNote:
      "Scaling thresholds here are an explicit approximation of UCAT's published band " +
      "descriptors, not an official conversion. Re-verify section details at the " +
      "official UCAT website before you register."
  };

  /* ====================================================================== *
   * 3. GLOSSARY                                                            *
   * ====================================================================== */
  DATA.glossary.push(
    { term: "Scaled score", definition: "A cognitive-section score from 300 to 900. In this site it is always an estimate, since UCAT does not publish its conversion." },
    { term: "Band (SJ)", definition: "Situational Judgement is reported as Band 1 (best) to Band 4, separately from the scaled cognitive sections." },
    { term: "Can't Tell", definition: "In True/False/Can't Tell items, the response chosen when the passage neither confirms nor contradicts the statement." },
    { term: "Syllogism", definition: "A logical argument where a conclusion is drawn from given statements; accept it only if it must be true, not merely could be true." },
    { term: "Inclusion–exclusion", definition: "For two sets, |A ∪ B| = |A| + |B| − |A ∩ B|; used to avoid double-counting overlaps in Venn problems." },
    { term: "Percentage change", definition: "(new − old) ÷ old × 100. The base is the ORIGINAL value; using the new value is the most common error." },
    { term: "Partial credit", definition: "On drag Yes/No (DM) and rating-scale (SJ) items, a partly-correct answer still earns some marks rather than zero." },
    { term: "No negative marking", definition: "Wrong answers do not lose marks on the UCAT, so you should never leave a question blank." }
  );

  /* ====================================================================== *
   * 4. FAQ                                                                 *
   * ====================================================================== */
  DATA.faq.push(
    {
      question: "Are the scores this site shows my real UCAT score?",
      answer:
        "No. UCAT does not release its raw-to-scaled conversion, so every scaled " +
        "score and band here is an estimate from a fixed, documented approximation. " +
        "Use it to track progress, not to predict an official result."
    },
    {
      question: "Why is there no Abstract Reasoning section?",
      answer:
        "Abstract Reasoning was removed from the UCAT in 2025. The current test has " +
        "four sections: Verbal Reasoning, Decision Making, Quantitative Reasoning, " +
        "and Situational Judgement."
    },
    {
      question: "Where can I use the calculator?",
      answer:
        "Only in Decision Making and Quantitative Reasoning. Verbal Reasoning and " +
        "Situational Judgement do not provide a calculator."
    },
    {
      question: "Are these real past UCAT questions?",
      answer:
        "No. The UCAT publishes no past papers. Every question in this site is " +
        "original practice written to the 2026 UCAT format."
    },
    {
      question: "Is there negative marking?",
      answer:
        "No. There is no negative marking in any section, so always attempt every " +
        "question — even a guess can only help."
    }
  );

})(typeof window !== "undefined" ? window : this);
