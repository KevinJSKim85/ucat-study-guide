/*
 * lessons-vr.js — Verbal Reasoning skill lessons (Phase 1).
 *
 * 5 lessons covering: overview & timing, True/False/Can't Tell,
 * best-answer questions, reading strategy, and common traps.
 *
 * Lesson shape (SCHEMA §4.6): { id, section, title, html, skillTags:[] }.
 * Delivery model: pushes into window.UCAT_DATA.lessons (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] lessons-vr.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.lessons.push(

    /* ------------------------------------------------------------------ */
    /* 1. VR overview & timing                                              */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-vr-timing",
      section: "VR",
      title: "VR Overview & Timing",
      html:
        "<h3>The Verbal Reasoning section at a glance</h3>" +
        "<p>Verbal Reasoning (VR) gives you <strong>44 questions in 22 minutes</strong> — " +
        "roughly <strong>30 seconds per question</strong>. The section is structured as " +
        "<strong>11 passages, each followed by 4 questions</strong>, so you have " +
        "approximately 2 minutes per passage-plus-questions block.</p>" +

        "<h3>What the section actually tests</h3>" +
        "<p>VR is a <strong>reading-comprehension test, not a general knowledge test</strong>. " +
        "Every single answer can be found in — or directly inferred from — the passage in " +
        "front of you. Your prior knowledge about the topic is irrelevant and can actively " +
        "mislead you if you let it.</p>" +
        "<p>Two question formats appear:</p>" +
        "<ul>" +
        "<li><strong>True / False / Can't Tell (tfct)</strong> — you judge a statement " +
        "against the passage. These have 3 options.</li>" +
        "<li><strong>Best-answer (free-text style)</strong> — you pick the best-supported " +
        "option from 4 choices (main idea, inference, author's view, etc.).</li>" +
        "</ul>" +

        "<h3>No negative marking</h3>" +
        "<p>There is <strong>no penalty for a wrong answer</strong>. A blank response scores " +
        "0; a guess scores 0 or 1. Always submit an answer — never leave a question blank.</p>" +

        "<h3>The 30-second budget</h3>" +
        "<table>" +
        "<thead><tr><th>Activity</th><th>Target time</th></tr></thead>" +
        "<tbody>" +
        "<tr><td>Skim / structure the passage</td><td>~45 s</td></tr>" +
        "<tr><td>Answer 4 questions (scan + decide)</td><td>~1 min 15 s</td></tr>" +
        "<tr><td>Total per passage block</td><td>~2 min</td></tr>" +
        "</tbody>" +
        "</table>" +
        "<p>If a passage is dense or a question is ambiguous, use the <strong>flag-and-move-on</strong> " +
        "strategy: commit a best guess, flag it, and return only if time allows. Spending " +
        "3 minutes on one passage means another passage gets almost no time at all.</p>",
      skillTags: ["timing", "pacing", "tfct", "bestAnswer", "overview"]
    },

    /* ------------------------------------------------------------------ */
    /* 2. True / False / Can't Tell                                         */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-vr-tfct",
      section: "VR",
      title: "True / False / Can't Tell — Precise Definitions",
      html:
        "<h3>The three options defined exactly</h3>" +
        "<ul>" +
        "<li><strong>True</strong> — the passage <em>supports</em> the statement. The text " +
        "explicitly says it, or it follows as a direct, unavoidable inference.</li>" +
        "<li><strong>False</strong> — the passage <em>contradicts</em> the statement. The " +
        "text says something that is incompatible with the statement being true.</li>" +
        "<li><strong>Can't Tell</strong> — the passage <em>neither confirms nor denies</em> " +
        "the statement. The information needed to decide is simply absent from the text.</li>" +
        "</ul>" +

        "<h3>The single most important rule</h3>" +
        "<p><strong>Judge only from the passage. Never use outside knowledge.</strong> " +
        "If the passage does not address a claim, the answer is Can't Tell — even if you " +
        "personally know the claim to be true or false in the real world.</p>" +
        "<blockquote>" +
        "\"Can't Tell\" does not mean you are uncertain. It means the passage is silent on " +
        "the matter. If the text simply does not mention something, Can't Tell is correct " +
        "regardless of how obvious the real-world fact might seem." +
        "</blockquote>" +

        "<h3>Worked mini-examples</h3>" +
        "<p><strong>Passage extract:</strong> <em>\"The average adult requires between seven " +
        "and nine hours of sleep per night to maintain optimal cognitive function.\"</em></p>" +

        "<p><strong>Statement A:</strong> \"Six hours of sleep is insufficient for most adults.\"<br>" +
        "<strong>Answer: True.</strong> The passage states a minimum of seven hours; six falls " +
        "below this range, so the passage directly supports the statement.</p>" +

        "<p><strong>Statement B:</strong> \"Teenagers require more sleep than adults.\"<br>" +
        "<strong>Answer: Can't Tell.</strong> The passage mentions only adults; it says nothing " +
        "about teenagers. Even though this is true in reality, the passage gives no basis to " +
        "confirm or deny it.</p>" +

        "<p><strong>Statement C:</strong> \"Ten hours of sleep is recommended for adults.\"<br>" +
        "<strong>Answer: False.</strong> The passage caps the recommended range at nine hours, " +
        "directly contradicting the claim that ten is recommended.</p>" +

        "<h3>A reliable decision procedure</h3>" +
        "<ol>" +
        "<li>Find the sentence(s) in the passage that are relevant to the statement.</li>" +
        "<li>Ask: does the passage <em>say</em> or <em>directly imply</em> this? → True.</li>" +
        "<li>Ask: does the passage <em>say</em> something incompatible? → False.</li>" +
        "<li>If no relevant sentence exists, or if the passage is ambiguous: → Can't Tell.</li>" +
        "</ol>",
      skillTags: ["tfct", "critical-reading", "inference", "cant-tell"]
    },

    /* ------------------------------------------------------------------ */
    /* 3. Best-answer (free-text style) questions                           */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-vr-best-answer",
      section: "VR",
      title: "Best-Answer Questions — Elimination Strategy",
      html:
        "<h3>What makes best-answer questions hard</h3>" +
        "<p>Best-answer (free-text style) questions present <strong>4 options that all sound " +
        "reasonable</strong>. The trap is that 3 of them look plausible but are subtly " +
        "wrong. Your job is to find the one option that is <em>directly supported</em> by " +
        "the passage — not the one that is most interesting or most true in general.</p>" +

        "<h3>The three distractor types</h3>" +
        "<ul>" +
        "<li><strong>Overstatement</strong> — the option takes something the passage implies " +
        "mildly and claims it absolutely. Watch for words like <em>always, never, all, " +
        "completely, definitively</em> attached to claims the passage only hints at.</li>" +
        "<li><strong>Out-of-scope</strong> — the option discusses a topic the passage does " +
        "not address, or draws a conclusion that requires information not in the text. It " +
        "feels logical but is not grounded in what you read.</li>" +
        "<li><strong>True-but-irrelevant</strong> — the option states something the passage " +
        "does say, but it does not answer <em>this particular question</em>. It tests whether " +
        "you are selecting for relevance, not just accuracy.</li>" +
        "</ul>" +

        "<h3>Elimination method</h3>" +
        "<ol>" +
        "<li><strong>Read the question stem first</strong> before re-reading the passage. " +
        "Know what you are looking for (main idea? author's view? an inference?).</li>" +
        "<li><strong>Find the passage anchor</strong> — the specific sentence or paragraph " +
        "the question is asking about. Scan for the key noun or concept in the stem.</li>" +
        "<li><strong>Eliminate distractors</strong> — cross out any option that overstates, " +
        "leaves the passage's scope, or is accurate but does not answer the question.</li>" +
        "<li><strong>Select the survivor</strong> — the remaining option should be traceable " +
        "to a specific part of the passage. If two options survive, return to the passage " +
        "and find which one the text more directly supports.</li>" +
        "</ol>" +

        "<h3>Quick example</h3>" +
        "<p><strong>Passage:</strong> <em>\"Urban tree planting has been shown to reduce " +
        "local temperatures by up to 2°C in summer months. Several city councils have begun " +
        "pilot programmes, though funding constraints have limited wider rollout.\"</em></p>" +
        "<p><strong>Question:</strong> Which statement best reflects the author's view of " +
        "urban tree planting?</p>" +
        "<ul>" +
        "<li>A. Urban tree planting is the most effective solution to urban heat. " +
        "<em>(Overstatement — 'most effective' is not supported.)</em></li>" +
        "<li>B. City councils have no interest in urban tree planting. " +
        "<em>(False — pilot programmes have begun.)</em></li>" +
        "<li>C. Urban tree planting offers temperature benefits but faces funding challenges. " +
        "<em><strong>Correct</strong> — directly supported by both sentences.)</em></li>" +
        "<li>D. A 2°C temperature reduction is insufficient to address climate change. " +
        "<em>(Out-of-scope — climate change is not discussed.)</em></li>" +
        "</ul>",
      skillTags: ["bestAnswer", "elimination", "distractors", "inference"]
    },

    /* ------------------------------------------------------------------ */
    /* 4. Reading strategy — skim, scan, clock management                  */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-vr-reading-strategy",
      section: "VR",
      title: "Reading Strategy — Skim, Scan, and the Clock",
      html:
        "<h3>Do not read every word</h3>" +
        "<p>Reading every word of every VR passage will cost you the section. A typical " +
        "passage is 200–300 words. At normal reading speed that takes around 90 seconds, " +
        "leaving almost no time for the questions. Instead, use a two-phase approach: " +
        "<strong>skim for structure, then scan for the answer</strong>.</p>" +

        "<h3>Phase 1 — Skim for structure (~30–45 seconds)</h3>" +
        "<p>On your first pass, read only enough to answer these questions mentally:</p>" +
        "<ul>" +
        "<li>What is the passage <em>about</em> (one sentence)?</li>" +
        "<li>How is it organised — cause/effect, argument/counterargument, " +
        "chronological, descriptive?</li>" +
        "<li>Where does the tone shift, if at all?</li>" +
        "</ul>" +
        "<p>This gives you a <em>mental map</em>. You are not memorising facts; you are " +
        "noting where facts live so you can retrieve them in phase 2.</p>" +

        "<h3>Phase 2 — Scan per question (~20–25 seconds each)</h3>" +
        "<p>Read the question stem. Identify the <strong>keyword or concept</strong> being " +
        "asked about. Return to the passage and scan for that keyword — or its synonym. " +
        "UCAT questions frequently rephrase the passage using different words; train " +
        "yourself to scan for <em>meaning</em>, not just identical text.</p>" +

        "<blockquote>" +
        "Key skill: synonyms. If the passage says 'diminished' and the question says " +
        "'reduced', those are the same claim. If the passage says 'some researchers' and " +
        "the question says 'all experts', that is an overstatement — not a synonym." +
        "</blockquote>" +

        "<h3>Skim cues to prioritise</h3>" +
        "<ul>" +
        "<li><strong>First and last sentence of each paragraph</strong> — carry the main " +
        "idea and the conclusion of that paragraph.</li>" +
        "<li><strong>Signpost words</strong> — <em>however, therefore, although, " +
        "nevertheless</em> signal a shift in argument and are high-value targets for " +
        "inference questions.</li>" +
        "<li><strong>Numbers and proper nouns</strong> — scan anchors for specific-fact " +
        "questions (percentages, names, dates).</li>" +
        "</ul>" +

        "<h3>Clock management per passage block</h3>" +
        "<p>Keep a rough eye on the on-screen timer. Aim to finish each passage block in " +
        "<strong>under 2 minutes</strong>. If you hit 1 minute 45 seconds and still have " +
        "2 questions left, force a decision and move on. A partially-guessed passage is " +
        "better than a skipped one.</p>",
      skillTags: ["skimming", "scanning", "pacing", "synonyms", "structure"]
    },

    /* ------------------------------------------------------------------ */
    /* 5. Common traps & timing tactics                                     */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-vr-traps",
      section: "VR",
      title: "Common Traps & Timing Tactics",
      html:
        "<h3>Trap 1 — Extreme words</h3>" +
        "<p>Options containing <strong>always, never, all, none, every, impossible, " +
        "certain, definitively</strong> are almost always wrong in VR. Passages typically " +
        "hedge — they say 'may', 'can', 'some', 'in certain contexts'. An option that " +
        "removes that hedge is an overstatement.</p>" +
        "<p><strong>Test:</strong> can you find a single sentence in the passage that " +
        "says this absolute claim without qualification? If not, it is an overstatement — " +
        "eliminate it.</p>" +

        "<h3>Trap 2 — Partial matches</h3>" +
        "<p>A partial-match option is one where <em>part</em> of the statement is true " +
        "but <em>part</em> is wrong or unsupported. UCAT rewards precision: an option is " +
        "True only if the <em>whole</em> statement is supported. Likewise, an option is " +
        "False only if the passage directly contradicts it — not just fails to fully " +
        "confirm it.</p>" +
        "<blockquote>" +
        "\"The passage supports the first half of this statement\" is not enough. " +
        "If the second half is not supported or is contradicted, the answer is Can't Tell " +
        "or False, not True." +
        "</blockquote>" +

        "<h3>Trap 3 — Importing outside knowledge</h3>" +
        "<p>This is the most common high-performer mistake. You read a claim, you know it " +
        "is true from school or general reading, and you mark True — but the passage never " +
        "said it. The UCAT is testing whether you can <strong>suspend world knowledge and " +
        "work only from the text</strong>. If the passage is wrong by real-world standards, " +
        "you still answer from the passage.</p>" +

        "<h3>Trap 4 — Confusing 'not mentioned' with 'disproved'</h3>" +
        "<p>If the passage does not mention a topic, the statement about that topic is " +
        "<strong>Can't Tell</strong>, not False. False requires an active contradiction in " +
        "the text. Absence of evidence is not evidence of falseness.</p>" +

        "<h3>Timing tactics</h3>" +
        "<ul>" +
        "<li><strong>Flag and move on.</strong> If a question is taking more than 45 " +
        "seconds, commit to your best guess, flag it, and continue. Return only if you " +
        "finish the section early.</li>" +
        "<li><strong>Always guess.</strong> There is no negative marking. A random guess " +
        "gives you a 1-in-3 (tfct) or 1-in-4 (best-answer) chance of a mark. A blank " +
        "gives you zero.</li>" +
        "<li><strong>Do not re-read the full passage per question.</strong> Use your " +
        "mental map from the skim to jump directly to the relevant paragraph.</li>" +
        "<li><strong>Watch for 'easy wins'.</strong> Some passages are significantly " +
        "shorter or simpler than others. Bank time on these to spend on the harder ones.</li>" +
        "</ul>",
      skillTags: ["traps", "extreme-words", "outside-knowledge", "pacing", "flagging", "cant-tell"]
    }

  );

})(typeof window !== "undefined" ? window : this);
