/*
 * scoring.js — raw marks -> ESTIMATED UCAT scores.
 *
 * UCAT does NOT publish its raw->scaled conversion, so this module implements the
 * transparent approximation documented in data/SCHEMA.md §6 and ALWAYS labels its
 * output "estimated". Pure functions (scaledEstimate, sjBandEstimate, etc.) are
 * unit-testable and have no DOM dependency.
 *
 * Cognitive (VR/DM/QR): scaledEst = round(300 + (earned/max)*600), clamp 300..900.
 * Total = sum of the three cognitive estimates (900..2700).
 * SJ: proportion of marks -> estimated Band 1..4 (Band 1 best).
 *
 * No dependencies; works over file://. Exposes window.UCATScoring.
 */
(function (root) {
  "use strict";

  var SCALE_MIN = 300, SCALE_MAX = 900, SCALE_SPAN = SCALE_MAX - SCALE_MIN; // 600
  var COGNITIVE = ["VR", "DM", "QR"];

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /**
   * scaledEstimate — map a section's raw (earned, max) to an estimated 300..900.
   * If max is 0 (no scored items), returns null (caller shows "—").
   */
  function scaledEstimate(earned, max) {
    if (!max || max <= 0) return null;
    var p = clamp(earned / max, 0, 1);
    return Math.round(SCALE_MIN + p * SCALE_SPAN);
  }

  /**
   * sjBandEstimate — proportion of SJ marks -> estimated band 1..4 (1 best).
   * Returns { band:Number, label:String } or null when max is 0.
   */
  function sjBandEstimate(earned, max) {
    if (!max || max <= 0) return null;
    var p = clamp(earned / max, 0, 1);
    var band;
    if (p >= 0.85) band = 1;
    else if (p >= 0.65) band = 2;
    else if (p >= 0.45) band = 3;
    else band = 4;
    return { band: band, label: "Band " + band + " (estimated)" };
  }

  /**
   * scoreMock — given per-section raw totals, produce the estimated report.
   * @param {Object} raw  { VR:{earned,max}, DM:{...}, QR:{...}, SJ:{...} }
   *   (any section may be missing; missing cognitive sections are skipped in the
   *   total, and a note records that the total is partial.)
   * @returns {Object} {
   *   perSection: { VR:{earned,max,scaledEst}, ... , SJ:{earned,max,band,bandLabel} },
   *   totalScaledEst: Number|null,   // sum of present cognitive estimates
   *   cognitivePresent: [..],        // which cognitive sections contributed
   *   sjBandEst: Number|null,
   *   isEstimate: true
   * }
   */
  function scoreMock(raw) {
    raw = raw || {};
    var perSection = {};
    var total = 0;
    var present = [];

    COGNITIVE.forEach(function (code) {
      var r = raw[code];
      if (r && r.max > 0) {
        var s = scaledEstimate(r.earned, r.max);
        perSection[code] = { earned: r.earned, max: r.max, scaledEst: s };
        total += s;
        present.push(code);
      } else if (r) {
        perSection[code] = { earned: r.earned || 0, max: r.max || 0, scaledEst: null };
      }
    });

    var sj = raw.SJ;
    var sjBand = null;
    if (sj && sj.max > 0) {
      var b = sjBandEstimate(sj.earned, sj.max);
      perSection.SJ = { earned: sj.earned, max: sj.max, band: b.band, bandLabel: b.label };
      sjBand = b.band;
    } else if (sj) {
      perSection.SJ = { earned: sj.earned || 0, max: sj.max || 0, band: null, bandLabel: null };
    }

    return {
      perSection: perSection,
      totalScaledEst: present.length ? total : null,
      cognitivePresent: present,
      sjBandEst: sjBand,
      isEstimate: true
    };
  }

  /** band descriptor text for the estimated SJ bands (for UI tooltips/notes). */
  var SJ_BAND_NOTES = {
    1: "Judgement very similar to the expert panel (estimated).",
    2: "Good judgement, some differences from the experts (estimated).",
    3: "Moderate judgement, several differences (estimated).",
    4: "Large differences from the experts (estimated)."
  };

  root.UCATScoring = {
    scaledEstimate: scaledEstimate,
    sjBandEstimate: sjBandEstimate,
    scoreMock: scoreMock,
    SCALE_MIN: SCALE_MIN,
    SCALE_MAX: SCALE_MAX,
    COGNITIVE: COGNITIVE,
    SJ_BAND_NOTES: SJ_BAND_NOTES
  };
})(typeof window !== "undefined" ? window : this);
