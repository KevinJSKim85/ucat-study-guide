/*
 * manifest.js — canonical PRODUCTION data load order for the UCAT study site.
 *
 * Single source of truth for which data files ship and in what order they load.
 *
 * Ordering contract (dependency order; engine buckets first):
 *   0. assets/js/engine/loader.js runs BEFORE this manifest's files and creates
 *      every bucket on window.UCAT_DATA. (Listed here for completeness; the page
 *      and the validator load it first.)
 *   1. Passage/scenario producers and the question files load before mocks, so a
 *      mock's referenced ids resolve. VR question files author their own passages;
 *      SJ question files author their own scenarios.
 *   2. Mocks load after questions (they only reference ids, author nothing new).
 *   3. Auxiliary singletons (lessons, schedule, reference) are independent and
 *      load last.
 *
 * Usage:
 *   - Browser: index.html includes these files as <script> tags in THIS ORDER,
 *     after loader.js and before the engine modules.
 *   - Node/validator: `node tools/validate.js` defaults to this set.
 *
 * Keep this list and the <script> block in index.html in sync.
 */
(function (root) {
  "use strict";

  // Paths are relative to the site root (where index.html lives).
  var PRODUCTION_DATA_FILES = [
    // --- Question producers (each authors its own passages/scenarios) ---
    "data/questions/vr.js",
    "data/questions/vr-a.js",
    "data/questions/vr-b.js",
    "data/questions/vr-c.js",
    "data/questions/dm.js",
    "data/questions/dm-a.js",
    "data/questions/dm-b.js",
    "data/questions/dm-c.js",
    "data/questions/qr.js",
    "data/questions/qr-a.js",
    "data/questions/qr-b.js",
    "data/questions/qr-c.js",
    "data/scenarios/sj-scenarios.js",
    "data/questions/sj.js",
    "data/questions/sj-a.js",
    "data/questions/sj-b.js",
    "data/questions/sj-c.js",

    // --- Mocks (reference ids only) ---
    "data/mocks/mock-01.js",
    "data/mocks/mock-02.js",
    "data/mocks/mock-03.js",
    "data/mocks/mock-04.js",

    // --- Auxiliary singletons (independent) ---
    "data/lessons/lessons.js",
    "data/lessons/lessons-vr.js",
    "data/lessons/lessons-dm.js",
    "data/lessons/lessons-qr.js",
    "data/lessons/lessons-sj.js",
    "data/schedule.js",
    "data/reference.js"
  ];

  // Expose for any tooling/bundler. Node (validator) reads module.exports;
  // the browser gets window.UCAT_PRODUCTION_FILES.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = PRODUCTION_DATA_FILES;
  }
  if (root) {
    root.UCAT_PRODUCTION_FILES = PRODUCTION_DATA_FILES;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
