/*
 * mock-01.js — SEED "Diagnostic Mini-Mock" (Phase 0).
 *
 * A deliberately TINY mock whose only job is to prove the four-section timed
 * runner end-to-end. It references a handful of the seed question ids per
 * section (it authors NO new content). Flagged `sample: true` so the validator
 * skips the full-length count check (VR 44 / DM 35 / QR 36 / SJ 69) gracefully.
 *
 * Full-length mocks (3 of them) arrive in Phase 4 — see the plan doc.
 *
 * Mock shape (SCHEMA §4.5). Delivery model: pushes into window.UCAT_DATA.mocks.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] mock-01.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.mocks.push({
    id: "mock-01",
    name: "Diagnostic Mini-Mock",
    sections: {
      VR: ["vr-0001", "vr-0002"],
      DM: ["dm-0001", "dm-0002", "dm-0003"],
      QR: ["qr-0001", "qr-0002"],
      SJ: ["sj-0001", "sj-0002", "sj-0003"]
    },
    sample: true
  });

})(typeof window !== "undefined" ? window : this);
