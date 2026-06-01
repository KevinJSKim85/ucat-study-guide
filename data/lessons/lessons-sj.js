/*
 * lessons-sj.js — Situational Judgement learn lessons (5 lessons).
 *
 * Lesson shape (SCHEMA §4.6): { id, section, title, html, skillTags:[] }.
 * IDs follow the pattern lesson-sj-<slug> (lowercase kebab).
 * Delivery: pushes into window.UCAT_DATA.lessons (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] lessons-sj.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.lessons.push(

    /* ------------------------------------------------------------------ */
    /* 1. SJ Overview                                                      */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-sj-overview",
      section: "SJ",
      title: "Situational Judgement — format and scoring",
      html:
        "<h3>What the section looks like</h3>" +
        "<p><strong>Situational Judgement (SJ)</strong> contains <strong>69 questions " +
        "in 26 minutes</strong> — roughly <strong>23 seconds per question</strong>. " +
        "The section is built around approximately <strong>22 scenarios</strong>, each " +
        "describing a realistic situation a medical student or junior doctor might face. " +
        "Two or more questions follow each scenario.</p>" +
        "<p>There is <strong>no calculator</strong> and no factual knowledge to recall. " +
        "Everything is judged against professional values.</p>" +

        "<h3>Question types</h3>" +
        "<ul>" +
        "<li><strong>Appropriateness rating</strong> — rate one action on a 4-point scale " +
        "from <em>A very appropriate thing to do</em> down to <em>A very inappropriate " +
        "thing to do</em>.</li>" +
        "<li><strong>Importance rating</strong> — rate one consideration on a 4-point scale " +
        "from <em>Very important</em> down to <em>Not important at all</em>.</li>" +
        "<li><strong>Most / Least</strong> — given exactly three options, identify the " +
        "<em>single most</em> and <em>single least</em> appropriate action.</li>" +
        "</ul>" +

        "<h3>How SJ is scored — and why it is different</h3>" +
        "<p>SJ is reported as a <strong>Band (1–4)</strong>, where <strong>Band 1 is the " +
        "best</strong> performance and Band 4 is the weakest. Crucially, this band is " +
        "<strong>entirely separate</strong> from the cognitive scaled score: it does " +
        "<strong>not</strong> contribute to the 900–2700 total that VR, DM, and QR " +
        "produce.</p>" +
        "<p>Medical schools weight SJ differently — many use it as a threshold, some " +
        "include it in a composite. Check each school's admissions policy.</p>" +

        "<h3>Partial credit</h3>" +
        "<p>Answers are compared to those of an <strong>expert panel of doctors and " +
        "medical educators</strong>. An answer that is <em>adjacent</em> to the expert " +
        "response on the rating scale (one step away) earns <strong>partial credit</strong>, " +
        "so a near-miss is never zero. This means you should always commit to your best " +
        "judgment rather than leaving any question blank.</p>" +

        "<h3>Pacing</h3>" +
        "<p>At ~23 seconds per item, SJ demands instinctive, principle-driven reasoning. " +
        "The goal is to internalise the ethical framework so deeply that it operates " +
        "automatically under time pressure.</p>",
      skillTags: ["sjAppropriate", "sjImportant", "sjMostLeast", "pacing", "banding"]
    },

    /* ------------------------------------------------------------------ */
    /* 2. The ethical framework (GMC Good Medical Practice)               */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-sj-ethical-framework",
      section: "SJ",
      title: "The ethical framework — GMC Good Medical Practice",
      html:
        "<h3>The anchor for all SJ judgements</h3>" +
        "<p>SJ answers are not matters of personal opinion: they are calibrated against " +
        "the professional duties set out in <strong>GMC Good Medical Practice</strong>. " +
        "You do not need to memorise the document verbatim, but you must reason from its " +
        "core duties. Every SJ scenario has an answer that follows logically from these " +
        "principles.</p>" +

        "<h3>The six core duties</h3>" +
        "<ul>" +
        "<li><strong>Make patient care and safety the first concern.</strong> When in " +
        "doubt, the action that most protects the patient is almost always appropriate. " +
        "No administrative inconvenience, personal embarrassment, or friendship loyalty " +
        "outweighs a patient safety risk.</li>" +

        "<li><strong>Be honest and act with integrity.</strong> Lying, concealing errors, " +
        "or misleading patients, relatives, or colleagues is never appropriate — even " +
        "when the truth is uncomfortable. Honesty is a non-negotiable floor.</li>" +

        "<li><strong>Work within your competence.</strong> A medical student or junior " +
        "doctor must not perform tasks they are not trained or authorised to do. If a " +
        "task exceeds your competence, you seek guidance from a senior rather than " +
        "attempting it alone.</li>" +

        "<li><strong>Respect confidentiality and obtain consent.</strong> Patient " +
        "information is shared only on a need-to-know basis. Consent must be genuinely " +
        "informed and freely given. Overriding confidentiality is justified only when " +
        "there is a serious, identifiable risk to a third party.</li>" +

        "<li><strong>Treat people fairly and with respect.</strong> Every patient and " +
        "colleague deserves dignity regardless of background, condition, or behaviour. " +
        "Dismissiveness, rudeness, or discrimination is inappropriate.</li>" +

        "<li><strong>Raise concerns appropriately.</strong> If you witness unsafe " +
        "practice, you have a professional duty to speak up. The GMC is explicit: " +
        "staying silent about patient safety concerns is itself a failure of duty. " +
        "Concerns should be raised through proper channels (supervisor, clinical lead, " +
        "governance team) — not ignored and not broadcast publicly.</li>" +
        "</ul>" +

        "<h3>How to apply this in SJ</h3>" +
        "<p>Before rating any action, ask: <em>Does this serve patient safety and " +
        "honesty? Does it stay within competence? Does it raise concerns through the " +
        "right channels?</em> Actions that satisfy all three tend toward <em>very " +
        "appropriate</em>; actions that violate any one of them tend toward " +
        "<em>inappropriate</em>.</p>" +

        "<blockquote>The framework is not about being the perfect hero doctor — it is " +
        "about behaving like a trustworthy, professional member of a team who puts " +
        "patients first.</blockquote>",
      skillTags: ["ethics", "professionalism", "gmcGoodMedicalPractice", "patientSafety"]
    },

    /* ------------------------------------------------------------------ */
    /* 3. Appropriateness ratings                                          */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-sj-appropriateness",
      section: "SJ",
      title: "Appropriateness ratings — the 4-point scale",
      html:
        "<h3>The four labels</h3>" +
        "<p>Appropriateness items ask you to rate a single action. The four options, " +
        "from best to worst, are:</p>" +
        "<ul>" +
        "<li><strong>0 — A very appropriate thing to do:</strong> safe, honest, stays " +
        "within competence, and handled through proper channels. You would want every " +
        "doctor you know to do this.</li>" +
        "<li><strong>1 — Appropriate, but not ideal:</strong> professionally acceptable " +
        "but misses the most effective or thorough response. No harm is done; it is " +
        "just not the best available choice.</li>" +
        "<li><strong>2 — Inappropriate, but not awful:</strong> contrary to good " +
        "practice, but the consequences are limited or recoverable. A supervisor seeing " +
        "this would be concerned.</li>" +
        "<li><strong>3 — A very inappropriate thing to do:</strong> seriously wrong — " +
        "risks patient safety, involves dishonesty, grossly oversteps competence, or " +
        "is extreme, public, or irreversible. A supervisor seeing this would escalate " +
        "immediately.</li>" +
        "</ul>" +

        "<h3>Trends toward appropriate (0 or 1)</h3>" +
        "<ul>" +
        "<li>The action directly addresses a patient safety concern.</li>" +
        "<li>The response is honest, even if uncomfortable.</li>" +
        "<li>The person escalates to a senior when something exceeds their role.</li>" +
        "<li>Concerns are raised through an established channel (supervisor, audit, " +
        "incident form).</li>" +
        "<li>The patient's autonomy and dignity are preserved.</li>" +
        "</ul>" +

        "<h3>Trends toward inappropriate (2 or 3)</h3>" +
        "<ul>" +
        "<li>Ignoring or covering up a risk to a patient.</li>" +
        "<li>Dishonesty — lying, omitting, or misleading to avoid embarrassment.</li>" +
        "<li>Acting beyond your competence without seeking help.</li>" +
        "<li>Confrontational, public, or extreme reactions (e.g., arguing with a " +
        "consultant in front of patients; posting about a colleague on social media).</li>" +
        "<li>Retaliatory or self-interested motives driving the action.</li>" +
        "</ul>" +

        "<h3>Worked mini-example</h3>" +
        "<p><em>Scenario:</em> You are a medical student on ward rounds. You notice that " +
        "a senior nurse has given a patient the wrong medication dose. The nurse " +
        "realises and says nothing. The patient appears unharmed so far.</p>" +
        "<p><em>Action to rate:</em> Quietly inform your supervising doctor as soon as " +
        "possible after leaving the bedside.</p>" +
        "<p><strong>Rating: A very appropriate thing to do (0).</strong> This action " +
        "addresses a patient safety issue honestly, escalates to the appropriate person " +
        "within your team, and avoids a public confrontation that could undermine care. " +
        "Even if the patient is currently unharmed, the error must be documented and " +
        "monitored. Staying silent would be very inappropriate; a public confrontation " +
        "at the bedside would be inappropriate despite being well-intentioned.</p>",
      skillTags: ["sjAppropriate", "appropriatenessScale", "patientSafety", "escalation"]
    },

    /* ------------------------------------------------------------------ */
    /* 4. Importance ratings                                               */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-sj-importance",
      section: "SJ",
      title: "Importance ratings — the 4-point scale",
      html:
        "<h3>The four labels</h3>" +
        "<p>Importance items ask you to rate how important a given <em>consideration</em> " +
        "is when deciding how to respond in a scenario. The options are:</p>" +
        "<ul>" +
        "<li><strong>0 — Very important:</strong> this factor should be central to your " +
        "decision. Ignoring it would lead to a clearly wrong or unsafe outcome.</li>" +
        "<li><strong>1 — Important:</strong> this factor should influence your response " +
        "but is not the single most critical element. A reasonable doctor would weigh it.</li>" +
        "<li><strong>2 — Of minor importance:</strong> a peripheral factor — relevant " +
        "in a loose sense but unlikely to change the core decision.</li>" +
        "<li><strong>3 — Not important at all:</strong> this factor is irrelevant or " +
        "actively the wrong lens (e.g., protecting your own reputation rather than the " +
        "patient).</li>" +
        "</ul>" +

        "<h3>What tends to be Very important (0)</h3>" +
        "<ul>" +
        "<li>Whether there is a risk to patient safety.</li>" +
        "<li>Whether the action requires honesty or involves potential dishonesty.</li>" +
        "<li>Whether the person is acting within their competence.</li>" +
        "<li>Whether the patient has given informed consent.</li>" +
        "<li>Whether a duty to escalate or disclose a concern exists.</li>" +
        "</ul>" +

        "<h3>What tends to be Not important at all (3)</h3>" +
        "<ul>" +
        "<li>Your own convenience, comfort, or career reputation.</li>" +
        "<li>How popular the decision will make you with colleagues.</li>" +
        "<li>Avoiding an awkward conversation.</li>" +
        "<li>The seniority or status of the person involved (a consultant's error is " +
        "still an error).</li>" +
        "<li>Peripheral procedural details that do not affect the patient outcome.</li>" +
        "</ul>" +

        "<h3>Worked mini-example</h3>" +
        "<p><em>Scenario:</em> You are a medical student and you suspect that a fellow " +
        "student copied notes during an OSCE exam.</p>" +
        "<p>Rate the importance of each consideration:</p>" +
        "<ul>" +
        "<li><em>Whether the suspected student is a close friend of yours.</em> " +
        "<strong>Not important at all (3).</strong> Personal relationships do not alter " +
        "the professional duty to act with integrity.</li>" +
        "<li><em>Whether academic misconduct undermines the integrity of the " +
        "qualification.</em> <strong>Very important (0).</strong> A medical qualification " +
        "ultimately impacts patient safety; dishonest assessment undermines that " +
        "foundation.</li>" +
        "<li><em>Whether reporting would cause embarrassment to the medical school.</em> " +
        "<strong>Not important at all (3).</strong> Institutional reputation should not " +
        "be a reason to overlook dishonesty.</li>" +
        "<li><em>Whether you are certain of what you saw before raising a concern.</em> " +
        "<strong>Important (1).</strong> Accuracy matters before making an allegation, " +
        "though uncertainty does not mean staying silent — you can raise it as a concern " +
        "rather than a definitive accusation.</li>" +
        "</ul>",
      skillTags: ["sjImportant", "importanceScale", "ethics", "professionalism"]
    },

    /* ------------------------------------------------------------------ */
    /* 5. Most / Least & exam mindset                                      */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-sj-most-least",
      section: "SJ",
      title: "Most / Least questions and exam mindset",
      html:
        "<h3>How Most / Least works</h3>" +
        "<p>You are given <strong>exactly three options</strong> and asked to select the " +
        "<em>single most appropriate</em> action and the <em>single least appropriate</em> " +
        "action. The middle option is not explicitly selected, but your two choices " +
        "define it implicitly. Full marks require both selections to match the expert " +
        "panel; partial credit is available if one is correct.</p>" +
        "<p>The three options are usually all <em>somewhat plausible</em> — that is the " +
        "challenge. Look for the option that most directly addresses patient safety or " +
        "honesty while staying within your role, and the option that is most harmful, " +
        "most dishonest, or most reckless.</p>" +

        "<h3>Key student-specific principles</h3>" +
        "<ul>" +
        "<li><strong>You are junior — escalate rather than act alone.</strong> As a " +
        "medical student or foundation doctor, your first instinct when something " +
        "exceeds your training should be to involve a senior. Acting beyond your role " +
        "without oversight is inappropriate even when the intention is good.</li>" +

        "<li><strong>Never stay silent about a patient-safety risk.</strong> If you " +
        "know of a risk and do nothing, you share responsibility for any resulting " +
        "harm. The SJ expert panel will never reward silence on a safety issue, " +
        "regardless of how junior you are.</li>" +

        "<li><strong>Never be dishonest to avoid trouble.</strong> Covering up an error " +
        "you made, misrepresenting a situation to a supervisor, or downplaying a risk " +
        "to spare yourself embarrassment will always be rated very inappropriate. The " +
        "GMC is explicit: honesty is not optional.</li>" +

        "<li><strong>Concerns go through proper channels, not public forums.</strong> " +
        "Confronting a colleague loudly in front of patients, texting a friend outside " +
        "the team, or posting on social media are all inappropriate — even if your " +
        "concern is entirely valid. The right channel is your supervisor or the " +
        "relevant governance system.</li>" +
        "</ul>" +

        "<h3>Common scenario archetypes</h3>" +
        "<ul>" +
        "<li><strong>Unsafe colleague:</strong> a peer or senior is behaving unsafely " +
        "(drunk on shift, ignoring an allergy flag, working beyond fatigue limits). " +
        "Best: speak to the colleague first if safe to do so, then escalate to your " +
        "supervisor. Worst: ignore it or confront them aggressively in public.</li>" +

        "<li><strong>Error you made:</strong> you gave the wrong dose, recorded " +
        "something incorrectly, or missed a finding. Best: report immediately to your " +
        "supervisor and document accurately. Worst: hope no one notices and stay silent.</li>" +

        "<li><strong>Confidentiality dilemma:</strong> a patient tells you something " +
        "that could harm others (e.g., an untreated infectious disease, a driving " +
        "licence issue). Best: discuss with your supervisor; disclose only if there is " +
        "a serious, identifiable risk. Worst: disclose casually or stay silent when " +
        "danger is clear.</li>" +

        "<li><strong>Consent question:</strong> a patient appears not to understand what " +
        "they have agreed to. Best: pause the procedure, revisit the explanation, " +
        "involve the consenting doctor. Worst: proceed because the form is already signed.</li>" +

        "<li><strong>Boundary pressure:</strong> a patient, relative, or colleague " +
        "pressures you to act outside your role. Best: politely decline and explain " +
        "your limits; involve a senior. Worst: comply to avoid confrontation.</li>" +
        "</ul>" +

        "<h3>Exam mindset summary</h3>" +
        "<blockquote>Ask yourself: <em>What would a trustworthy, honest, junior team " +
        "member do — someone who puts patients first, stays within their lane, raises " +
        "concerns through proper channels, and never covers up a mistake?</em> That " +
        "answer is almost always the most appropriate option.</blockquote>",
      skillTags: ["sjMostLeast", "escalation", "patientSafety", "professionalism", "examTechnique"]
    }

  );

})(typeof window !== "undefined" ? window : this);
