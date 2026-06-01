/*
 * lessons-dm.js — Decision Making skill lessons (6 lessons, section "DM").
 *
 * Lesson shape (SCHEMA §4.6): { id, section, title, html, skillTags:[] }.
 * Delivery model: pushes into window.UCAT_DATA.lessons (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] lessons-dm.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.lessons.push(

    /* ------------------------------------------------------------------ */
    /* 1. DM Overview                                                       */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-dm-overview",
      section: "DM",
      title: "Decision Making — section overview",
      html:
        "<h3>Format at a glance</h3>" +
        "<p><strong>Decision Making (DM)</strong> gives you <strong>35 questions in " +
        "37 minutes</strong> — roughly <strong>63 seconds per question</strong>. An " +
        "<strong>on-screen calculator</strong> is available throughout. Your raw " +
        "score is converted to an estimated scaled score of <strong>300–900</strong>; " +
        "there is <strong>no negative marking</strong>.</p>" +

        "<h3>Question formats</h3>" +
        "<table>" +
        "<tr><th>Format</th><th>Interaction</th><th>Marks</th></tr>" +
        "<tr><td>Standard MCQ</td><td>4 options, select one</td><td>1</td></tr>" +
        "<tr><td>Drag Yes/No</td><td>Judge 2–5 statements Yes or No</td><td>up to 2</td></tr>" +
        "</table>" +
        "<p>The <strong>drag Yes/No</strong> items are the only multi-mark questions: " +
        "you earn <strong>2 marks</strong> if every statement is correct, " +
        "<strong>1 mark</strong> if at least one statement is correct, and " +
        "<strong>0</strong> otherwise. Always attempt every statement — partial " +
        "credit is real.</p>" +

        "<h3>Topic mix</h3>" +
        "<ul>" +
        "<li><strong>Syllogisms</strong> — deductive validity from premises to conclusion</li>" +
        "<li><strong>Logic puzzles</strong> — constraint-based grid or ordering problems</li>" +
        "<li><strong>Venn diagrams / sets</strong> — inclusion–exclusion arithmetic</li>" +
        "<li><strong>Probability</strong> — single events, combined rules, replacement</li>" +
        "<li><strong>Interpreting information</strong> — judge conclusions strictly from data</li>" +
        "<li><strong>Evaluating arguments</strong> — pick the strongest argument for/against a proposal</li>" +
        "</ul>" +

        "<h3>Strategy tips</h3>" +
        "<ul>" +
        "<li>Use the calculator only for probability and Venn arithmetic — not for syllogisms or logic puzzles.</li>" +
        "<li>Manage time actively: flag hard items and return at the end.</li>" +
        "<li>On drag Yes/No, commit all statements before submitting — leaving one blank costs you the partial mark.</li>" +
        "</ul>",
      skillTags: ["syllogism", "logicPuzzle", "venn", "probability", "evalArgument", "interpretInfo", "pacing"]
    },

    /* ------------------------------------------------------------------ */
    /* 2. Syllogisms                                                        */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-dm-syllogisms",
      section: "DM",
      title: "Syllogisms — deductive validity",
      html:
        "<h3>The core rule</h3>" +
        "<p>A syllogism question gives you two or three <em>premises</em> and asks " +
        "whether a <em>conclusion</em> follows. In DM, <strong>follows</strong> means " +
        "<em>necessarily true in every situation allowed by the premises</em> — not " +
        "just possibly true or probably true.</p>" +

        "<h3>Quantifier cheat-sheet</h3>" +
        "<table>" +
        "<tr><th>Statement</th><th>What it guarantees</th></tr>" +
        "<tr><td>All A are B</td><td>Every A is also a B. Does <strong>not</strong> guarantee any B is an A.</td></tr>" +
        "<tr><td>No A are B</td><td>A and B share no members. Symmetric: No B are A is equally true.</td></tr>" +
        "<tr><td>Some A are B</td><td>At least one A is a B. Says nothing about the rest of A.</td></tr>" +
        "<tr><td>Some A are not B</td><td>At least one A is outside B. The others might still be B.</td></tr>" +
        "</table>" +

        "<h3>Key traps</h3>" +
        "<ul>" +
        "<li><strong>No existential import:</strong> \"All A are B\" does <em>not</em> " +
        "imply \"Some A are B\" in UCAT logic. If the premises allow for an empty set A, " +
        "the universal still holds but the particular does not follow.</li>" +
        "<li><strong>Illicit conversion:</strong> \"All A are B\" does NOT give " +
        "\"All B are A\". Reversing the subject and predicate of a universal " +
        "affirmative is a classic error.</li>" +
        "<li><strong>Affirming the consequent:</strong> \"If A then B; B is true\" " +
        "does NOT mean A is true. Multiple causes could produce B.</li>" +
        "<li><strong>Possible vs necessary:</strong> If a conclusion <em>could</em> " +
        "be true but the premises also allow for it to be false, the answer is No / " +
        "Does not follow.</li>" +
        "</ul>" +

        "<h3>Worked example</h3>" +
        "<blockquote>" +
        "<p><strong>Premises:</strong><br>" +
        "1. All surgeons are doctors.<br>" +
        "2. Some doctors are researchers.</p>" +
        "<p><strong>Conclusion A:</strong> Some surgeons are researchers.<br>" +
        "<strong>Conclusion B:</strong> No researcher is a surgeon.<br>" +
        "<strong>Conclusion C:</strong> All doctors are surgeons.</p>" +
        "</blockquote>" +
        "<p><strong>A — Does not follow.</strong> The researchers who are doctors might " +
        "be a completely separate subset from the surgeons. The premises do not force " +
        "any overlap between surgeons and researchers.</p>" +
        "<p><strong>B — Does not follow.</strong> A researcher could happen to be a " +
        "surgeon; the premises do not rule this out.</p>" +
        "<p><strong>C — Does not follow.</strong> Premise 1 runs A → B, not B → A; " +
        "reversing it is illicit conversion.</p>" +

        "<h3>Method</h3>" +
        "<ol>" +
        "<li>Draw a quick Euler/Venn sketch of the premises.</li>" +
        "<li>Test whether the conclusion holds in <em>all</em> valid diagrams, not just one.</li>" +
        "<li>If you can construct even one valid diagram where the conclusion is false, choose <strong>No</strong>.</li>" +
        "</ol>",
      skillTags: ["syllogism", "deduction", "quantifiers", "fallacies"]
    },

    /* ------------------------------------------------------------------ */
    /* 3. Logic puzzles                                                     */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-dm-logic-puzzles",
      section: "DM",
      title: "Logic puzzles — constraint elimination",
      html:
        "<h3>What the question looks like</h3>" +
        "<p>Logic puzzle items describe a set of objects (people, slots, items) and " +
        "give a series of constraints: A is before B, C is not next to D, exactly two " +
        "are selected, and so on. You must determine a specific fact from the " +
        "scenario — for example, who occupies position 3, or which pair is impossible.</p>" +

        "<h3>The grid method</h3>" +
        "<p>Set up a grid with the objects on one axis and the possible values " +
        "(positions, categories, assignments) on the other. Work through the " +
        "constraints in order:</p>" +
        "<ol>" +
        "<li><strong>Place definite facts first</strong> — any constraint that gives " +
        "a single forced assignment fills a cell immediately.</li>" +
        "<li><strong>Eliminate impossibles</strong> — if A cannot be in slots 1 or 2, " +
        "cross them out.</li>" +
        "<li><strong>Chain deductions</strong> — each elimination may force another. " +
        "Continue until no more progress, then try each remaining option.</li>" +
        "<li><strong>Check uniqueness</strong> — a well-formed puzzle has exactly one " +
        "solution. If you reach a contradiction, backtrack.</li>" +
        "</ol>" +

        "<h3>Common constraint types</h3>" +
        "<ul>" +
        "<li><strong>Ordering:</strong> \"A is directly before B\" restricts both " +
        "A and B to adjacent positions.</li>" +
        "<li><strong>Grouping:</strong> \"At least 2 of A, B, C are selected\" — " +
        "enumerate the sub-cases (AB, AC, BC, ABC).</li>" +
        "<li><strong>Exclusion:</strong> \"No two adjacent items are the same type\" — " +
        "alternating-pattern recognition.</li>" +
        "</ul>" +

        "<h3>Worked example</h3>" +
        "<blockquote>" +
        "<p>Five people (1–5) sit in a row. Anna sits next to Ben. Chen is not next " +
        "to Anna. Dana sits at one end. Eli is in position 3.</p>" +
        "<p><strong>Question:</strong> Which position does Anna occupy?</p>" +
        "</blockquote>" +
        "<p><strong>Step 1:</strong> Eli = 3 (given).</p>" +
        "<p><strong>Step 2:</strong> Dana = 1 or 5 (end).</p>" +
        "<p><strong>Step 3:</strong> Anna and Ben are adjacent. Remaining positions are " +
        "1, 2, 4, 5 (Eli has 3). Possible adjacent pairs: (1,2), (2,1), (4,5), (5,4).</p>" +
        "<p><strong>Step 4:</strong> Chen is not next to Anna. If Anna = 2, neighbours " +
        "are 1 and 3. Eli is at 3, so Chen ≠ 1. Dana occupies one end. If Dana = 1, " +
        "then Chen and the remaining person fill 4 and 5 — no contradiction. " +
        "If Anna = 2 and Ben = 1, that blocks Dana from 1, so Dana = 5. " +
        "Chen then gets 4. Position 2 is adjacent to 1 (Ben) and 3 (Eli), " +
        "and Chen at 4 is not next to Anna at 2. <strong>Anna = 2.</strong></p>" +

        "<h3>Time tip</h3>" +
        "<p>Logic puzzles reward structure over trial-and-error. A neat three-column " +
        "scratch table drawn in 20 seconds usually saves 60 seconds of mental juggling.</p>",
      skillTags: ["logicPuzzle", "grid", "elimination", "deduction"]
    },

    /* ------------------------------------------------------------------ */
    /* 4. Venn diagrams & sets                                              */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-dm-venn-sets",
      section: "DM",
      title: "Venn diagrams & sets — inclusion–exclusion",
      html:
        "<h3>Two-set problems</h3>" +
        "<p>Label your two sets A and B. Every element in the universe of discourse " +
        "falls into exactly one of four regions:</p>" +
        "<ul>" +
        "<li><strong>A only</strong> (in A but not B)</li>" +
        "<li><strong>B only</strong> (in B but not A)</li>" +
        "<li><strong>Both A and B</strong> (the intersection)</li>" +
        "<li><strong>Neither A nor B</strong></li>" +
        "</ul>" +
        "<p>The <strong>inclusion–exclusion formula</strong> for the union:</p>" +
        "<blockquote><strong>|A ∪ B| = |A| + |B| − |A ∩ B|</strong></blockquote>" +
        "<p>Rearrange to find any missing quantity: " +
        "<strong>|A ∩ B| = |A| + |B| − |A ∪ B|</strong></p>" +

        "<h3>Three-set problems</h3>" +
        "<p>With sets A, B, C there are seven non-empty regions (eight if you count " +
        "\"neither\"). The formula extends to:</p>" +
        "<blockquote><strong>|A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|</strong></blockquote>" +
        "<p>Work from the <em>innermost</em> region outward: fill in the " +
        "triple-overlap first, then each pairwise overlap, then the \"only A / only B " +
        "/ only C\" regions, then \"neither\".</p>" +

        "<h3>Key vocabulary</h3>" +
        "<table>" +
        "<tr><th>Phrase</th><th>Region(s)</th></tr>" +
        "<tr><td>Neither A nor B</td><td>Outside both circles</td></tr>" +
        "<tr><td>Exactly one of A, B</td><td>(A only) + (B only) — excludes the overlap</td></tr>" +
        "<tr><td>At least one of A, B</td><td>|A ∪ B| — the whole union</td></tr>" +
        "<tr><td>Both A and B</td><td>|A ∩ B| only</td></tr>" +
        "</table>" +

        "<h3>Worked example</h3>" +
        "<blockquote>" +
        "<p>In a class of 30 students: 18 study French, 14 study Spanish, and " +
        "5 study neither. How many study both?</p>" +
        "</blockquote>" +
        "<p><strong>Step 1:</strong> Students studying at least one language = " +
        "30 − 5 = <strong>25</strong> (total minus neither).</p>" +
        "<p><strong>Step 2:</strong> Apply inclusion–exclusion:<br>" +
        "|F ∩ S| = |F| + |S| − |F ∪ S| = 18 + 14 − 25 = <strong>7</strong>.</p>" +
        "<p>Seven students study both French and Spanish.</p>" +

        "<h3>Common errors</h3>" +
        "<ul>" +
        "<li>Forgetting to subtract the intersection when adding |A| + |B| — you " +
        "double-count the overlap.</li>" +
        "<li>Confusing \"at least one\" (union) with \"exactly one\" (symmetric difference).</li>" +
        "<li>In three-set problems, adding back |A∩B∩C| once — not zero or twice.</li>" +
        "</ul>",
      skillTags: ["venn", "sets", "inclusion-exclusion", "counting"]
    },

    /* ------------------------------------------------------------------ */
    /* 5. Probability                                                       */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-dm-probability",
      section: "DM",
      title: "Probability — rules and worked examples",
      html:
        "<h3>Core rules</h3>" +
        "<table>" +
        "<tr><th>Rule</th><th>Formula</th><th>When to use</th></tr>" +
        "<tr><td>Single event</td><td>P(A) = favourable outcomes ÷ total equally-likely outcomes</td><td>One draw, one event</td></tr>" +
        "<tr><td>Complement</td><td>P(not A) = 1 − P(A)</td><td>\"At least one\" or \"does not happen\"</td></tr>" +
        "<tr><td>Addition (mutually exclusive)</td><td>P(A or B) = P(A) + P(B)</td><td>A and B cannot both occur</td></tr>" +
        "<tr><td>Multiplication (independent)</td><td>P(A and B) = P(A) × P(B)</td><td>Two events, neither affects the other</td></tr>" +
        "<tr><td>Multiplication (dependent)</td><td>P(A then B) = P(A) × P(B | A)</td><td>Without-replacement draws</td></tr>" +
        "</table>" +

        "<h3>With vs without replacement</h3>" +
        "<p><strong>With replacement:</strong> the item is returned before the next " +
        "draw, so the denominator stays the same each time. Events are independent.</p>" +
        "<p><strong>Without replacement:</strong> the item is removed, so the " +
        "denominator shrinks by 1 (and the numerator may shrink too). Events are " +
        "dependent — use the conditional rule.</p>" +

        "<h3>Worked example — without replacement</h3>" +
        "<blockquote>" +
        "<p>A bag contains 4 red balls and 6 blue balls. Two balls are drawn without " +
        "replacement. What is the probability that both are red?</p>" +
        "</blockquote>" +
        "<p><strong>P(1st red)</strong> = 4/10 = 2/5.</p>" +
        "<p><strong>P(2nd red | 1st was red)</strong> = 3/9 = 1/3 " +
        "(3 red remain out of 9 total).</p>" +
        "<p><strong>P(both red)</strong> = (4/10) × (3/9) = 12/90 = <strong>2/15</strong>.</p>" +

        "<h3>Worked example — complement</h3>" +
        "<blockquote>" +
        "<p>A fair die is rolled twice. What is the probability of getting at least " +
        "one six?</p>" +
        "</blockquote>" +
        "<p><strong>P(no six on one roll)</strong> = 5/6.</p>" +
        "<p><strong>P(no six on either roll)</strong> = (5/6) × (5/6) = 25/36.</p>" +
        "<p><strong>P(at least one six)</strong> = 1 − 25/36 = <strong>11/36</strong>.</p>" +

        "<h3>Calculator tips</h3>" +
        "<ul>" +
        "<li>Convert fractions to decimals early when multiplying several terms " +
        "together; multiply, then convert back if the answer options are fractions.</li>" +
        "<li>Probabilities must always be between 0 and 1. If your answer exceeds 1, " +
        "you have added where you should have multiplied (or vice versa).</li>" +
        "</ul>",
      skillTags: ["probability", "complement", "independent", "without-replacement"]
    },

    /* ------------------------------------------------------------------ */
    /* 6. Interpreting information & evaluating arguments                  */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-dm-interpret-eval",
      section: "DM",
      title: "Interpreting information & evaluating arguments",
      html:
        "<h3>Part A — Interpreting information (drag Yes/No)</h3>" +
        "<p>You are given a short passage, chart, or set of facts, then asked to judge " +
        "several conclusions. Apply a strict rule: <strong>a conclusion follows only " +
        "if the data explicitly support it</strong>. Silence in the data means No.</p>" +

        "<h3>Common traps in interpretation</h3>" +
        "<ul>" +
        "<li><strong>Real-world knowledge:</strong> Do not use outside facts. A " +
        "passage that never mentions profit cannot support a conclusion about profit, " +
        "even if that conclusion seems reasonable from general knowledge.</li>" +
        "<li><strong>Over-strong conclusions:</strong> \"X always\" or \"X never\" " +
        "fail unless the data explicitly say so. Look for hedged versions: " +
        "\"X is more likely\" may follow even if \"X always\" does not.</li>" +
        "<li><strong>Correlation vs causation:</strong> The data may show a " +
        "correlation; a conclusion claiming causation does not follow unless the " +
        "passage explicitly states it.</li>" +
        "<li><strong>Partial matches:</strong> A conclusion covering three sub-groups " +
        "fails if the data only address two of them.</li>" +
        "</ul>" +

        "<h3>Part B — Evaluating arguments (MCQ)</h3>" +
        "<p>You are given a proposal and four arguments for or against it. Select the " +
        "<strong>strongest argument</strong>: the one that is <em>directly relevant " +
        "to the proposal and directly addresses its core claim</em>.</p>" +

        "<h3>Argument quality checklist</h3>" +
        "<table>" +
        "<tr><th>Criterion</th><th>Strong</th><th>Weak</th></tr>" +
        "<tr><td>Relevance</td><td>Directly about the proposal's specific claim</td><td>Addresses a side issue or a different topic</td></tr>" +
        "<tr><td>Evidence basis</td><td>Cites a mechanism or concrete consequence</td><td>Appeals to popularity (\"most people think\") or tradition (\"it has always been done\")</td></tr>" +
        "<tr><td>Logic</td><td>The conclusion follows from the reasoning</td><td>Non-sequitur: the reasoning doesn't connect to the proposal</td></tr>" +
        "<tr><td>Specificity</td><td>Speaks to this proposal</td><td>Could apply to almost any proposal</td></tr>" +
        "</table>" +

        "<h3>Automatic disqualifiers</h3>" +
        "<ul>" +
        "<li><strong>Appeals to popularity:</strong> \"Many people support this\" is " +
        "not an argument for the proposal's merit.</li>" +
        "<li><strong>Appeals to tradition:</strong> \"We have always done it this way\" " +
        "is not evidence the proposal is good or bad.</li>" +
        "<li><strong>Restatements:</strong> An argument that simply restates the " +
        "proposal in different words adds no logical force.</li>" +
        "<li><strong>Unrelated consequences:</strong> If the consequence described " +
        "would occur regardless of the proposal, it is not an argument about the " +
        "proposal.</li>" +
        "</ul>" +

        "<h3>Decision rule</h3>" +
        "<p>Cross out any argument that fails relevance or logic first. Among those " +
        "remaining, pick the one that most directly and forcefully addresses " +
        "<em>why</em> the proposal is (or is not) a good idea.</p>",
      skillTags: ["interpretInfo", "evalArgument", "critical-thinking", "argument-strength"]
    }

  );

})(typeof window !== "undefined" ? window : this);
