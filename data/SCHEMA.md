# UCAT 2026 Study Site — Data Schema Contract

> **Status:** Frozen at end of Phase 0. Every content lane builds against this contract.
> All content is delivered as JavaScript assignment files (NOT fetched JSON) so the
> site works over `file://` with no server and no CDN. Each data file pushes into
> buckets on the global `window.UCAT_DATA` object, which `loader.js` initialises
> **before** any data script runs.

---

## 1. Delivery model

- `assets/js/engine/loader.js` runs first and creates `window.UCAT_DATA` with all
  expected buckets as empty arrays/objects.
- Each data file (e.g. `data/questions/vr.js`) appends to a bucket, e.g.
  `window.UCAT_DATA.questions.push({ ... })`.
- `loader.js` holds an **expected-bucket manifest**. After data scripts load, a
  consumer calls `UCAT_DATA.assertBuckets()`; a missing/undefined bucket raises a
  visible `console.error` (catches silently-missing data).

### Buckets on `window.UCAT_DATA`

| Bucket | Type | Holds |
|---|---|---|
| `passages` | array | VR passage objects |
| `questions` | array | unified question objects (all sections / interactions) |
| `scenarios` | array | SJ scenario objects |
| `mocks` | array | mock-exam objects |
| `lessons` | array | lesson modules |
| `schedule` | array | study-schedule entries |
| `reference` | object | scoring explainer / glossary / FAQ container (SCHEMA §1) |
| `orientation` | object | "what the UCAT is" / format / timeline (reference.js) |
| `scoring` | object | scoring-explainer payload rendered by the Reference view |
| `glossary` | array | reference.js: vocabulary / reasoning terms |
| `faq` | array | reference.js: common student questions |

---

## 2. UCAT 2026 facts baked into this contract (verified)

| Section | Token | Questions | Time | Calculator | Options | Notes |
|---|---|---|---|---|---|---|
| Verbal Reasoning | `VR` | 44 | 22 min | No | 3 (T/F/CT) or 4 | passages + question sets |
| Decision Making | `DM` | 35 | 37 min | Yes | 4 (MCQ) / Yes-No drag / 5 | dragYesNo scores up to 2 |
| Quantitative Reasoning | `QR` | 36 | 26 min | Yes | 5 (MCQ) | data-table driven, numeric |
| Situational Judgement | `SJ` | 69 | 26 min | No | rating / most-least | banded 1–4, not scaled |

- **Abstract Reasoning was removed in 2025 — it is NOT a section here.**
- Section order is fixed: **VR → DM → QR → SJ**.
- **No negative marking** anywhere.
- Cognitive sections (VR, DM, QR) are each scaled **300–900**; total **900–2700**.
- SJ is reported as **Band 1–4** (Band 1 best).
- All scaled scores shown in this app are **ESTIMATES** — UCAT's real scaling is
  undisclosed. The UI labels every scaled/banded figure as an estimate. See §6.

---

## 3. Namespaced ID convention (MANDATORY)

IDs are globally unique across **all** buckets and follow fixed patterns. The
validator rejects any non-conforming ID and any global collision.

| Object | ID pattern | Example | Notes |
|---|---|---|---|
| Question | `<sec>-NNNN` | `vr-0001` | `<sec>` ∈ `vr` `dm` `qr` `sj`; `NNNN` = 4+ digits |
| VR passage | `vr-p-NNN` | `vr-p-001` | referenced by VR items via `passageId` |
| SJ scenario | `sj-s-NNN` | `sj-s-001` | referenced by SJ items via `scenarioId` |
| Mock | `mock-NN` | `mock-01` | two-digit, zero-padded |
| Lesson | `lesson-<sec>-<slug>` | `lesson-vr-skimming` | slug is kebab-case |

**Sections** (`section`): `VR`, `DM`, `QR`, `SJ`.

**Types** (`type`), grouped by section:

| Section | `type` tokens |
|---|---|
| VR | `tfct`, `bestAnswer` |
| DM | `syllogism`, `logicPuzzle`, `venn`, `probability`, `evalArgument`, `interpretInfo`, `qrData`* |
| QR | `qrData` |
| SJ | `sjAppropriate`, `sjImportant`, `sjMostLeast` |

\* `qrData` is a QR type; it is listed once and owned by QR.

**Interactions** (`interaction`): `mcq`, `dragYesNo`, `ratingScale`, `mostLeast`.

Type → interaction mapping (enforced by the validator):

| `type` | `interaction` |
|---|---|
| `tfct` | `mcq` (3 options: True / False / Can't Tell) |
| `bestAnswer` | `mcq` (4 options) |
| `logicPuzzle` | `mcq` (4 options) |
| `venn` | `mcq` (4 options, numeric) |
| `probability` | `mcq` (4 options, numeric) |
| `evalArgument` | `mcq` (4 options) |
| `qrData` | `mcq` (5 options, numeric) |
| `syllogism` | `dragYesNo` |
| `interpretInfo` | `dragYesNo` |
| `sjAppropriate` | `ratingScale` (scale `appropriateness`) |
| `sjImportant` | `ratingScale` (scale `importance`) |
| `sjMostLeast` | `mostLeast` |

---

## 4. Object shapes

### 4.1 Unified question object

```js
{
  id: "vr-0001",                 // <sec>-NNNN
  section: "VR",                 // "VR" | "DM" | "QR" | "SJ"
  type: "tfct",                  // see §3 type list
  interaction: "mcq",            // "mcq" | "dragYesNo" | "ratingScale" | "mostLeast"
  passageId: "vr-p-001",         // REQUIRED for VR items; must resolve
  scenarioId: "sj-s-001",        // REQUIRED for SJ items; must resolve

  stem: "Question or statement text.",

  // interaction === "mcq":
  options: ["...", "..."],       // 3 for tfct, 4 for most MCQ, 5 for qrData
  answerIndex: 2,                // integer index into options of the single key
  perOptionRationale: ["...",…], // EXACTLY options.length entries, parallel

  // interaction === "dragYesNo" (DM syllogism / interpretInfo):
  statements: ["s1","s2",…],     // 1..5 statements to judge Yes/No
  answerKey: [true,false,…],     // parallel to statements; Yes === true
                                 // marks: 2 if all correct, 1 if >=1 correct (partial), else 0

  // interaction === "ratingScale" (SJ appropriateness / importance):
  items: ["a1","a2",…],          // 1..N response options to rate
  scale: "appropriateness",      // "appropriateness" | "importance"
  ratingKey: [0,2,3,…],          // parallel to items; index 0..3 into the 4-point scale
                                 // per item: exact = full, adjacent (±1) = partial

  // interaction === "mostLeast" (SJ):
  options: ["o1","o2","o3"],     // EXACTLY 3
  mostIndex: 0,                  // index of the MOST appropriate
  leastIndex: 2,                 // index of the LEAST appropriate (!== mostIndex)

  // common:
  marks: 1,                      // 1 for MCQ/ratingScale/mostLeast; 2 for dragYesNo
  workedSolution: "How to reach the answer / rationale.",
  difficulty: "medium",          // "easy" | "medium" | "hard"
  source: "Original — written to UCAT 2026 format"
}
```

**Invariants enforced by the validator (per interaction):**

- `mcq`: `options` length is 3 (tfct), 5 (qrData), else 4; `perOptionRationale.length === options.length`; `0 <= answerIndex < options.length`.
- `dragYesNo`: `statements` and `answerKey` are non-empty, equal length, ≤ 5; every `answerKey` entry is boolean; `marks === 2`.
- `ratingScale`: `items` non-empty; `scale` ∈ {`appropriateness`,`importance`}; `ratingKey` parallel to `items`; every entry an integer `0..3`.
- `mostLeast`: `options.length === 3`; `mostIndex`/`leastIndex` are integers `0..2` and distinct.
- VR items REQUIRE a resolvable `passageId`; SJ items REQUIRE a resolvable `scenarioId`.
- `source` must equal `"Original — written to UCAT 2026 format"` on every item.

### 4.2 Fixed rating-scale wording

These strings are canonical (rendered by `interactions.js`; do NOT vary the wording):

**appropriateness** (index → label):
- `0` "A very appropriate thing to do"
- `1` "Appropriate, but not ideal"
- `2` "Inappropriate, but not awful"
- `3` "A very inappropriate thing to do"

**importance** (index → label):
- `0` "Very important"
- `1` "Important"
- `2` "Of minor importance"
- `3` "Not important at all"

### 4.3 Passage object (VR)

```js
{ id: "vr-p-001", title: "…", body: "para1\n\npara2", source: "Original — written to UCAT 2026 format" }
```
Required: `id`, `title`, `body`, `source`. `body` paragraphs split on `\n\n`.

### 4.4 Scenario object (SJ)

```js
{ id: "sj-s-001", context: "…the situation a candidate faces…", source: "Original — written to UCAT 2026 format" }
```
Required: `id`, `context`, `source`.

### 4.5 Mock object

```js
{
  id: "mock-01",
  name: "Diagnostic Mini-Mock",
  sections: {
    VR: ["vr-0001", "vr-0002"],   // ordered qids; each must resolve
    DM: ["dm-0001", …],
    QR: ["qr-0001", …],
    SJ: ["sj-0001", …]
  },
  sample: true                    // OPTIONAL. true = reduced sample; full-length
                                  // count checks are skipped gracefully.
}
```
Required: `id`, `name`, `sections` (with `VR`/`DM`/`QR`/`SJ` arrays). Every qid
must resolve to a question in the matching section. A full-length mock targets the
real counts (VR 44, DM 35, QR 36, SJ 69); `sample: true` skips that count check.

### 4.6 Lesson object

```js
{ id: "lesson-vr-overview", section: "VR", title: "…", html: "<p>…</p>", skillTags: ["skimming","tone"] }
```
Required: `id`, `section`, `title`, `html`, `skillTags` (non-empty string array).

### 4.7 Reference / scoring / orientation (objects)

`reference.js` populates:
- `UCAT_DATA.orientation` — `{ overview, format{}, timeline, _sourceNote }`.
- `UCAT_DATA.scoring` — the scoring explainer rendered in Reference (mapping below,
  the "no past papers" note, and the estimate disclaimer).
- `UCAT_DATA.glossary` — array of `{ term, definition }`.
- `UCAT_DATA.faq` — array of `{ question, answer }`.
- `UCAT_DATA.reference` — canonical SCHEMA §1 container (kept for alignment).

### 4.8 Progress (runtime, written by `progress.js`)

Not authored content. Namespace key: `ucat.progress.v1`.

```js
{
  version: "ucat.progress.v1",
  attempts: { "vr-0001": { earned: 1, marks: 1, ts: 0 } }, // questionId -> attempt
  sectionStats: { "VR": { earned: 12, marks: 18 } },        // section -> raw totals
  mockScores: [ { mockId, perSection:{VR:{scaledEst},…}, totalScaledEst, sjBandEst, ts } ],
  lessonsViewed: { "lesson-vr-overview": 0 }
}
```

---

## 5. Validator coverage (`tools/validate.js`)

Runnable via `node tools/validate.js` (no dependencies). Passes only with 0 errors:

1. **Required fields** present per object shape (§4).
2. **Per-interaction invariants** (§4.1) for every question.
3. **Namespaced-ID format** for every object (§3 patterns) and correct section prefix.
4. **Type → interaction** mapping matches §3.
5. **Global ID uniqueness** across all buckets.
6. **Referential integrity:** VR `passageId`, SJ `scenarioId`, and every mock qid resolve.
7. **Range checks:** `answerIndex`, `ratingKey`, `mostIndex`/`leastIndex`, `answerKey` booleans.
8. **`perOptionRationale.length === options.length`** on every MCQ.
9. **Numeric RECOMPUTE** (§5.1): for items that declare a machine-checkable
   computation, recompute the answer and FAIL if the stored `answerIndex` disagrees.
10. **Labeling:** every item's `source === "Original — written to UCAT 2026 format"`.
11. **Mock counts:** full-length count check, skipped gracefully when `sample: true`.

### 5.1 Numeric recompute contract (`check` field)

Numeric `qrData`, `venn`, and `probability` items SHOULD carry an optional `check`
object so the validator can independently verify the stored answer. The validator
evaluates `check`, formats the result with `check.format`, and asserts the value at
`answerIndex` matches.

```js
check: {
  kind: "expr",            // "expr" (arithmetic) | "fraction" (a/b reduced)
  // kind === "expr":
  expr: "(120-90)/90*100", // a restricted arithmetic string (digits + - * / ( ) . and spaces)
  format: "round1",        // "int" | "round1" | "round2" | "money2" | "percent1" | "raw"
  // kind === "fraction":
  num: 1, den: 6           // reduces and formats as "1/6"
}
```

`check.expr` is evaluated by a **tiny in-validator arithmetic parser** (no `eval`,
shunting-yard over `+ - * / ( )` and decimals). The formatted result must appear,
verbatim, as the trimmed text of `options[answerIndex]` (a leading currency symbol
in the option is tolerated for `money2`). Items without `check` skip recompute but
still undergo every structural check.

---

## 6. Scaled-score estimate mapping (transparent approximation)

UCAT does not publish its raw→scaled conversion. This app uses a **documented,
deterministic linear approximation** so progress is comparable across attempts. It
is labelled "estimated" everywhere it appears (`scoring.js` always renders the word).

**Cognitive sections (VR, DM, QR) → estimated 300–900:**

```
scaledEst = round( 300 + (rawEarned / rawMax) * 600 )   // clamped to [300, 900]
```

where `rawMax` is the sum of `marks` over the section's scored items and
`rawEarned` is the marks the candidate earned (partial credit included for DM
dragYesNo). 0% → 300, 100% → 900, linear between. **Total** = sum of the three
cognitive estimates, range **900–2700**.

**SJ raw → estimated Band 1–4** (Band 1 best) by proportion of the SJ marks earned:

```
p = sjEarned / sjMax
p >= 0.85 -> Band 1   (estimated)
p >= 0.65 -> Band 2   (estimated)
p >= 0.45 -> Band 3   (estimated)
else      -> Band 4   (estimated)
```

These thresholds are an explicit, conservative approximation of UCAT's published
band descriptors (Band 1 = "excellent", Band 4 = "low") and are **not** an official
conversion. They exist only to give the learner a directional signal.

---

## 7. "No past papers" honesty note (must ship in Reference)

> The UCAT publishes no past papers, and its exact scaled-score conversion is not
> released. Every question in this site is **original practice written to the 2026
> UCAT format**, and every scaled score or band shown here is an **estimate** for
> practice only — not a prediction of an official result. Re-verify all dates,
> fees, and section details at the official UCAT website before you register.
