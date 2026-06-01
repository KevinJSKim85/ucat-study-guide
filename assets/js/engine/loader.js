/*
 * loader.js — initialises window.UCAT_DATA BEFORE any data script runs.
 *
 * Phase 0 / data-as-JS delivery model (mirrors the LNAT study-site loader):
 *   - Creates every expected bucket so data files can safely .push(...) / assign.
 *   - Holds an expected-bucket manifest.
 *   - Exposes UCAT_DATA.assertBuckets(): raises a VISIBLE console.error if any
 *     manifest bucket is missing/undefined, so silently-missing data is caught.
 *
 * No fetch, no imports, no CDN. Works over file:// and under a Node sandbox
 * (used by tools/validate.js). This script MUST be the first UCAT script on a page.
 */
(function (root) {
  "use strict";

  // Expected buckets. Array buckets start as []; object buckets as {}.
  // The manifest covers EVERY production bucket a data file writes to, so a
  // silently-missing data <script> is caught by assertBuckets().
  var ARRAY_BUCKETS = [
    "passages",   // VR reading passages
    "questions",  // unified question objects (all sections/interactions)
    "scenarios",  // SJ scenarios
    "mocks",      // mock-exam definitions
    "lessons",    // per-section lesson modules
    "schedule",   // study-plan entries
    "glossary",   // reference.js: vocabulary / reasoning terms
    "faq"         // reference.js: common student questions
  ];
  // Object buckets. `reference` is the canonical SCHEMA §1 container; reference.js
  // also exposes scoring/orientation as standalone objects for the engine.
  var OBJECT_BUCKETS = ["reference", "orientation", "scoring"];

  // If a previous script already created UCAT_DATA, reuse it (idempotent).
  var DATA = root.UCAT_DATA || {};

  ARRAY_BUCKETS.forEach(function (b) {
    if (!Array.isArray(DATA[b])) DATA[b] = [];
  });
  OBJECT_BUCKETS.forEach(function (b) {
    if (!DATA[b] || typeof DATA[b] !== "object") DATA[b] = {};
  });

  // Manifest of every bucket the engine expects to exist after data load.
  DATA.__manifest = ARRAY_BUCKETS.concat(OBJECT_BUCKETS);

  /**
   * assertBuckets — verify every manifest bucket is present and of the right
   * shape. Returns true when clean; on any problem logs a single visible
   * console.error listing the missing buckets and returns false.
   */
  DATA.assertBuckets = function assertBuckets() {
    var missing = [];
    ARRAY_BUCKETS.forEach(function (b) {
      if (!Array.isArray(DATA[b])) missing.push(b + " (expected array)");
    });
    OBJECT_BUCKETS.forEach(function (b) {
      if (!DATA[b] || typeof DATA[b] !== "object" || Array.isArray(DATA[b])) {
        missing.push(b + " (expected object)");
      }
    });
    if (missing.length) {
      (root.console || { error: function () {} }).error(
        "[UCAT] Data manifest assertion FAILED — missing/invalid bucket(s): " +
          missing.join(", ") +
          ". A data <script> may have failed to load."
      );
      return false;
    }
    return true;
  };

  root.UCAT_DATA = DATA;
})(typeof window !== "undefined" ? window : this);
