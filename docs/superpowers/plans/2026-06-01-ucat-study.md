# UCAT 2026 Study Site — Implementation Plan

- **Status:** Phase 0 (Foundation) complete; Phases 1–5 pending.
- **Created:** 2026-06-01
- **Stack:** Vanilla JS, zero runtime dependencies, offline-first (`file://`).
- **Architecture:** Mirrors the LNAT study site — data shipped as JS modules that
  push into a global (`window.UCAT_DATA`), multi-file source + a Node bundler that
  inlines everything into one self-contained `ucat-study.html`, a storage
  abstraction (localStorage → IndexedDB → in-memory) with export/import, and a
  no-dependency Node validator.
- **Test harness (this project's reality):** there is **no unit-test framework**
  (matching LNAT). The harness is: (1) `node tools/validate.js` — schema + ID +
  reference checks **and numeric recomputation** of QR/venn/probability answers;
  (2) the headless smoke-test pattern in §Verification; (3) manual browser
  interaction checks. TDD is adapted as "validator + recompute + manual browser"
  red→green: write/validate data and engines, run the validator (fails on any
  schema or numeric mismatch), fix to green, then sanity-check in the browser.
- **Honesty rule baked in everywhere:** UCAT publishes no past papers and no
  official scaling. All questions are original; **all scaled scores / bands are
  ESTIMATES** and are labelled so in the UI and data (`scoring.js`, `reference.js`).

## UCAT 2026 facts (verified, fixed across all phases)

| Section | Order | Q | Time | Calculator | Options | Scoring |
|---|---|---|---|---|---|---|
| Verbal Reasoning (VR) | 1 | 44 | 22 min | No | 3 (T/F/CT) or 4 | scaled 300–900 (est.) |
| Decision Making (DM) | 2 | 35 | 37 min | Yes | 4 / Yes-No drag | scaled 300–900 (est.) |
| Quantitative Reasoning (QR) | 3 | 36 | 26 min | Yes | 5 | scaled 300–900 (est.) |
| Situational Judgement (SJ) | 4 | 69 | 26 min | No | rating / most-least | Band 1–4 (est.) |

Abstract Reasoning was removed in 2025 — excluded. No negative marking anywhere.
DM drag-Yes/No items score up to 2 marks (1 partial). Cognitive total 900–2700.

---

## Phase 0 — Foundation (THIS task) — COMPLETE

- [x] `git init` the project at `/Users/kevinmacbookpro/Documents/ucat-study/`.
- [x] `assets/js/engine/loader.js` — `window.UCAT_DATA` buckets + `assertBuckets()`.
- [x] `data/SCHEMA.md` — the frozen content contract (unified question object,
      per-interaction invariants, ID patterns, the `check` recompute contract,
      and the transparent scaled-score estimate mapping in §6).
- [x] `data/manifest.js` — production load order.
- [x] Engine modules:
  - [x] `engine.js` — MCQ render + self-mark + reveal (3/4/5 options; answer never
        in DOM before submit; colour+shape+text feedback).
  - [x] `interactions.js` — `dragYesNo` (up to 2 marks, 1 partial), `ratingScale`
        (4-point fixed wording; adjacent = partial), `mostLeast` (Most+Least of 3).
  - [x] `calculator.js` — floating basic calculator (+ − × ÷, decimal, C/CE, %, ±),
        toggle button + Alt+C; mounted for DM/QR only.
  - [x] `timer.js` — per-section countdowns (VR 22 / DM 37 / QR 26 / SJ 26), yellow
        under 5:00, auto-submit at 0.
  - [x] `scoring.js` — raw → estimated 300–900 per cognitive section, sum 900–2700,
        SJ raw → estimated Band 1–4; always renders "estimated".
  - [x] `mock.js` — resolve mock ids, tally raw marks per section, build estimated
        report; fixed section order VR→DM→QR→SJ.
  - [x] `progress.js` — ported storage abstraction (localStorage→IndexedDB→memory) +
        export/import + non-blocking persistence banner; `ucat.progress.v1`.
  - [x] `nav.js` — 6-view hash router; mock keyboard shortcuts (Alt+N/P/F/C, A–E);
        flag-for-review model (warn on flagged/incomplete before a section ends).
- [x] `app.js` — bootstrap + the 6 section views (Home, Learn, Practice, Mocks,
      Progress, Reference); wires the 4-section timed mock runner.
- [x] `assets/css/styles.css` — clinical teal/green theme tokens, 17px base,
      tabular-nums timers, `@media print`, AA contrast, focus rings, skip link.
- [x] `index.html` — entry; script order = manifest; teal favicon.
- [x] Seed content (small — just prove the engines), all
      `source: "Original — written to UCAT 2026 format"`:
  - [x] VR: 1 `tfct` + 1 `bestAnswer` under `vr-p-001`.
  - [x] DM: `syllogism` (dragYesNo) + `logicPuzzle` (mcq) + `venn` (mcq, numeric) +
        `probability` (mcq, numeric) + `evalArgument` (mcq) + `interpretInfo` (dragYesNo).
  - [x] QR: 2 `qrData` MCQs (5 options, numeric, shared data table).
  - [x] SJ: 1 `sjAppropriate` + 1 `sjImportant` (ratingScale) + 1 `sjMostLeast`
        under `sj-s-001`.
  - [x] 1 lesson stub per section; `reference.js` (scoring explainer + glossary +
        FAQ + "no past papers / estimates" note); `schedule.js`; 1 tiny
        `mock-01` (`sample:true`) that runs the timed runner across the seeds.
- [x] `tools/validate.js` — schema + per-interaction + ID + reference +
      range checks; **recomputes** numeric answers (`check` contract) and fails on
      mismatch (proven by a negative test).
- [x] `tools/bundle.js` — inlines CSS/JS/data → single `ucat-study.html`.
- [x] Verify: `node tools/validate.js` PASSES; `node tools/bundle.js` produces the
      bundle; headless smoke-test of scoring/mock logic passes.
- [x] Initial git commit.

---

## Phase 1 — Verbal Reasoning content (~100 verified items + lessons)

- [ ] `data/questions/vr.js` (+ split into `vr-a.js`…`vr-d.js` if large): ~100
      items across `tfct` (3 options) and `bestAnswer` (4 options), ~12–15
      passages (`vr-p-0NN`), 4+ items per passage. Calibrate: answerable from the
      passage ALONE; T/F/CT keys spread; one defensible best-answer key with three
      distractors each wrong for a stateable reason.
- [ ] Expand `lessons.js` VR lessons: skimming for structure, T/F/CT decision
      rules (when "Can't Tell"), best-answer trap patterns, 22-minute pacing.
- [ ] Verification: validator passes (every `passageId` resolves;
      `perOptionRationale.length === options.length`); manual browser check that VR
      renders, self-marks, and never shows the key pre-submit.

## Phase 2 — Decision Making + Quantitative Reasoning content (~100 each, numeric verified by code)

- [ ] `data/questions/dm.js`: ~100 across `syllogism`/`interpretInfo` (dragYesNo,
      marks 2) + `logicPuzzle`/`venn`/`probability`/`evalArgument` (mcq). Every
      numeric `venn`/`probability` item carries a `check` so the validator
      recomputes it.
- [ ] `data/questions/qr.js`: ~100 `qrData` MCQs (5 options), grouped under shared
      data tables; **every** item carries a `check` (`expr` or `fraction`) so the
      validator independently confirms the answer. Cover percentages, ratios,
      rates, averages, proportion, and table/chart reading.
- [ ] Expand `lessons.js` DM + QR lessons (syllogism validity, set diagrams,
      probability basics; percentage-change base, unit conversions, calculator use).
- [ ] Verification: `node tools/validate.js` recompute path must pass for **all**
      numeric items (this is the TDD red/green gate for this phase); browser check
      of dragYesNo partial-credit and the DM/QR calculator.

## Phase 3 — Situational Judgement content (~110 items, GMC-ethics grounded)

- [ ] `data/scenarios/sj-scenarios.js`: ~25–30 scenarios grounded in professional
      principles (patient safety, honesty/probity, confidentiality, consent,
      working in teams, raising concerns) — pitched for pre-clinical applicants.
- [ ] `data/questions/sj.js`: ~110 across `sjAppropriate`/`sjImportant`
      (ratingScale, fixed 4-point wording) and `sjMostLeast`. Every item resolves a
      `scenarioId`; `ratingKey` in 0..3; most/least distinct.
- [ ] Expand `lessons.js` SJ lesson: principle-based reasoning, the appropriateness
      vs importance distinction, why adjacent answers earn partial credit, band
      interpretation.
- [ ] Verification: validator passes; browser check of rating partial-credit and
      most/least marking; sanity review that keys reflect defensible ethics.

## Phase 2 — Decision Making + Quantitative Reasoning content (~100 each, numeric verified by code)

- [ ] `data/questions/dm.js`: ~100 across `syllogism`/`interpretInfo` (dragYesNo,
      marks 2) + `logicPuzzle`/`venn`/`probability`/`evalArgument` (mcq). Every
      numeric `venn`/`probability` item carries a `check` so the validator
      recomputes it.
- [ ] **Syllogism authoring note:** the real UCAT presents **5 conclusion
      statements** per syllogism item. The Phase 0 seed syllogism has 4 — all
      Phase 2 syllogism items must use exactly 5 statements in `statements[]` and
      a parallel 5-entry `answerKey[]`.
- [ ] `data/questions/qr.js`: ~100 `qrData` MCQs (5 options), grouped under shared
      data tables; **every** item carries a `check` (`expr` or `fraction`) so the
      validator independently confirms the answer. Cover percentages, ratios,
      rates, averages, proportion, and table/chart reading.
- [ ] Expand `lessons.js` DM + QR lessons (syllogism validity, set diagrams,
      probability basics; percentage-change base, unit conversions, calculator use).
- [ ] Verification: `node tools/validate.js` recompute path must pass for **all**
      numeric items (this is the TDD red/green gate for this phase); browser check
      of dragYesNo partial-credit and the DM/QR calculator.

## Phase 4 — Three full-length mocks + scoring polish

- [ ] `data/mocks/mock-01.js`…`mock-03.js`: full-length (VR 44, DM 35, QR 36, SJ
      69), referencing Phase 1–3 items; remove `sample:true` so the validator
      enforces exact section counts. Keep mock items disjoint from a "drill-only"
      pool if a Practice/Mock split is desired (decide and document).
- [ ] **One-question-at-a-time pagination in mock mode.** The current runner shows
      all questions in a single scrollable list; the real UCAT displays one question
      at a time with next/previous navigation and a question-palette. Implement true
      one-at-a-time pagination (show/hide `qb-item` blocks, update a palette, wire
      Alt+N / Alt+P to advance/retreat) when building the full 44/35/36/69-question
      mocks. The existing keyboard-shortcut and flag-for-review infrastructure in
      `nav.js` + `app.js` is already in place — this is a rendering change in
      `startSection` only.
- [ ] Polish `scoring.js` presentation if the estimate mapping is refined; keep it
      documented in SCHEMA §6 and keep the "estimated" labelling.
- [ ] Verification: validator passes the full-count checks; browser run of a full
      timed mock end-to-end (all four section timers, calculator on DM/QR,
      flag-for-review, estimated report, progress recorded).

## Phase 5 — Accessibility / QA pass, bundle, deploy to Vercel

- [ ] Accessibility sweep: keyboard-only run of every interaction; screen-reader
      pass on reveal/feedback; confirm no answer key in the DOM before submit;
      verify colour-independent feedback; check focus management on view changes.
- [ ] Cross-browser `file://` check (Chrome/Edge/Firefox persist; Safari shows the
      non-blocking banner + Export works).
- [ ] `node tools/validate.js` green on the full content set; `node tools/bundle.js`
      regenerates `ucat-study.html`; spot-check the bundle opens offline.
- [ ] Deploy to Vercel (static). Repo: private `KevinJSKim85/ucat-study-guide`
      (add remote + push when ready — NOT during Phase 0).

---

## Per-phase targets (summary)

| Phase | New items | Files touched | Verification gate |
|---|---|---|---|
| 1 | ~100 VR | `data/questions/vr*.js`, `lessons.js` | validator + browser |
| 2 | ~100 DM, ~100 QR | `data/questions/dm*.js`, `qr*.js`, `lessons.js` | validator **recompute** + browser |
| 3 | ~110 SJ | `data/scenarios/*`, `data/questions/sj*.js`, `lessons.js` | validator + browser |
| 4 | 3 full mocks | `data/mocks/mock-0N.js`, `scoring.js` | validator full-count + browser run |
| 5 | — | a11y, bundle, deploy | validator + bundle + manual a11y |

Verification for every phase = **validator passes + browser interaction check +
(for numeric) recomputation passes**.
