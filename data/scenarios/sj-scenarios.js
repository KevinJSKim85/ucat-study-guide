/*
 * sj-scenarios.js — Situational Judgement SEED scenarios (Phase 0).
 *
 * Authors the SJ scenario(s) referenced by data/questions/sj.js. Loads BEFORE
 * sj.js so scenarioId references resolve. All content is grounded in everyday
 * medical-school / clinical-team ethics (consent, honesty, patient safety,
 * professionalism) at a level a pre-clinical applicant can reason about.
 *
 * source:"Original — written to UCAT 2026 format". Delivery model: pushes into
 * window.UCAT_DATA.scenarios (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] sj-scenarios.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  DATA.scenarios.push({
    id: "sj-s-001",
    context:
      "Priya is a first-year medical student on a hospital placement. While walking " +
      "through the ward she notices that a junior colleague, Sam, has left a " +
      "computer logged in to a patient records system and stepped away to take a " +
      "personal phone call. Several patients and visitors are nearby, and the " +
      "screen is visible to them.",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
