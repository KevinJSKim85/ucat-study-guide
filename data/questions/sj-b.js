/*
 * sj-b.js — Situational Judgement question BANK B (importance-focused set).
 *
 * Self-contained content pack: this single file pushes BOTH its scenarios
 * (sj-s-113..sj-s-124) into window.UCAT_DATA.scenarios AND its items
 * (sj-0141..sj-0180) into window.UCAT_DATA.questions, so the SJ scenarioId
 * references resolve when this file is validated/loaded on its own.
 *
 * Focus: IMPORTANCE ratings (type "sjImportant") with a supporting set of
 * APPROPRIATENESS ratings (type "sjAppropriate"). All judgments are grounded in
 * the GMC's Good Medical Practice: patient safety, honesty/probity, consent and
 * confidentiality, acting within competence, and raising concerns. Self-interest,
 * reputation, convenience, and peripheral detail are weighted down.
 *
 * Fixed 4-point wording (data/SCHEMA.md §4.2); adjacent answers earn partial
 * credit. importance: 0 very important · 1 important · 2 of minor importance ·
 * 3 not important at all. appropriateness: 0 very appropriate · 1 appropriate
 * but not ideal · 2 inappropriate but not awful · 3 very inappropriate.
 *
 * Loads AFTER loader.js. source:"Original — written to UCAT 2026 format".
 * Delivery model: pushes into window.UCAT_DATA.{scenarios,questions}.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] sj-b.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ===================================================================== *
   * SCENARIOS (sj-s-113 .. sj-s-124)
   * ===================================================================== */

  DATA.scenarios.push({
    id: "sj-s-113",
    context:
      "Maya is a second-year medical student on a GP placement. A patient mentions, " +
      "in passing, that she has stopped taking the blood-pressure medication she was " +
      "prescribed because it made her feel dizzy, but she has not told the doctor. The " +
      "patient asks Maya to keep this between the two of them.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-114",
    context:
      "Tom is a first-year medical student shadowing on a busy surgical ward. A " +
      "registrar asks him to take a set of observations and record them in the notes. " +
      "Tom has only ever practised this once, in a simulation session, and is not " +
      "confident he can do it reliably on a real patient without supervision.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-115",
    context:
      "Aisha is a medical student working in a small group on an assessed project. One " +
      "member of the group, Daniel, has contributed almost nothing and has missed every " +
      "meeting, yet he is listed as a co-author on the work that will be submitted for " +
      "marks. The submission deadline is tomorrow.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-116",
    context:
      "Ben is a medical student on a hospital placement. He sees a healthcare assistant, " +
      "who he knows is overworked and kind, prepare to move a frail patient up the bed " +
      "alone using a technique that Ben was taught is unsafe and risks injuring both the " +
      "patient and the staff member.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-117",
    context:
      "Priyanka is a medical student. A close friend, who is not her patient, messages " +
      "her describing worrying symptoms and asks her to prescribe antibiotics or tell " +
      "her exactly which ones to buy online, so she can avoid the wait for a GP " +
      "appointment.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-118",
    context:
      "Leo is a final-year medical student. During a ward round he realises that a " +
      "medication dose he wrote on a drug chart yesterday, while being supervised, was " +
      "ten times higher than intended. The nurse is about to administer the next dose. " +
      "No harm has yet come to the patient.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-119",
    context:
      "Sofia is a medical student. After a long teaching session, a consultant who has " +
      "been generous with her time invites the students for a drink and, over the " +
      "evening, makes a series of demeaning jokes about a particular ethnic group. The " +
      "other students laugh along.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-120",
    context:
      "Noah is a medical student on placement. A patient who has just been given a " +
      "serious diagnosis turns to Noah, clearly distressed, and asks him directly " +
      "whether the treatment will work and how long he has left to live. Noah does not " +
      "know the answers and the treating doctor has stepped out of the room.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-121",
    context:
      "Hana is a medical student. She notices that a fellow student, Jack, regularly " +
      "smells of alcohol during morning placements and has twice seemed unsteady around " +
      "patients. Jack is well liked, and Hana is worried about getting him into trouble " +
      "or being wrong.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-122",
    context:
      "Ravi is a medical student helping at a flu-vaccination clinic. An elderly patient " +
      "with limited English seems to nod along but, when Ravi checks, clearly does not " +
      "understand what the injection is for or that it is optional. The clinic is " +
      "running behind and the nurse waves Ravi on to keep things moving.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-123",
    context:
      "Grace is a medical student on a placement where she is given login access to the " +
      "electronic patient record system for the patients on her team. She realises she " +
      "could look up the records of a family member who is being treated in a different " +
      "department of the same hospital, out of genuine concern for them.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-124",
    context:
      "Omar is a medical student. A patient he has been clerking offers him a generous " +
      "cash tip and a bottle of expensive whisky at the end of the encounter, saying he " +
      "was the only one who really listened. The patient is lonely and seems to want " +
      "Omar to keep visiting him personally after discharge.",
    source: SRC
  });

  /* ===================================================================== *
   * ITEMS (sj-0141 .. sj-0180)
   * importance: sjImportant · ratingScale · scale "importance"
   * appropriateness: sjAppropriate · ratingScale · scale "appropriateness"
   * ===================================================================== */

  /* ---- sj-s-113: patient stopped medication, asks for secrecy --------- */
  DATA.questions.push({
    id: "sj-0141",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-113",
    stem:
      "How important are the following considerations for Maya when deciding how to " +
      "respond to the patient stopping her medication?",
    items: [
      "Whether stopping the blood-pressure medication without medical review could put the patient's health at risk.",
      "Whether the patient understands that her doctor needs to know so the treatment can be adjusted safely.",
      "Whether keeping the information secret, as the patient asked, would be more comfortable for Maya.",
      "Whether the patient might think less of Maya if she encourages her to tell the doctor."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Unmonitored cessation of antihypertensive medication is a direct patient-safety " +
      "issue, so whether it risks the patient's health is very important (0). Helping the " +
      "patient understand why the doctor must be informed is the route to safe, " +
      "consented care and is very important (0). Maya's own comfort in keeping a secret " +
      "is self-interest and must not drive a safety decision — not important at all (3). " +
      "Worrying about the patient thinking less of her is reputation/popularity, " +
      "irrelevant to the duty to promote safe care — not important at all (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0142",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-113",
    stem:
      "How important are the following considerations when Maya thinks about the " +
      "patient's request to keep the information confidential?",
    items: [
      "Whether the patient's side effect of dizziness can be addressed by the doctor with an alternative medication.",
      "Whether Maya can encourage and support the patient to raise this with the doctor herself.",
      "Whether the patient has a good reason, such as a dangerous side effect, for not simply being told to restart the drug.",
      "Whether mentioning it would make the consultation run a few minutes longer."
    ],
    scale: "importance",
    ratingKey: [0, 0, 1, 3],
    marks: 1,
    workedSolution:
      "That the dizziness can be managed with an alternative is central to keeping the " +
      "patient both safe and engaged, so it is very important (0). Empowering the patient " +
      "to tell the doctor herself respects her autonomy while protecting safety — very " +
      "important (0). Understanding her reason for stopping is important context for a " +
      "safe, patient-centred response (1). Whether the consultation runs slightly longer " +
      "is mere convenience and should not influence a safety matter — not important at " +
      "all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0143",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-113",
    stem:
      "How appropriate is each of the following responses by Maya to the patient's " +
      "disclosure?",
    items: [
      "Gently explain why the doctor needs to know and offer to support the patient in raising it during the consultation.",
      "Agree to keep it secret and say nothing, because the patient asked her to.",
      "Tell the patient she must restart the tablets immediately and that her side effects do not matter.",
      "Announce the situation to the waiting room so the patient feels pressured to be honest."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 3],
    marks: 1,
    workedSolution:
      "Explaining the risk and supporting the patient to disclose it herself protects " +
      "safety while respecting autonomy — very appropriate (0). Staying silent leaves a " +
      "genuine health risk unaddressed — very inappropriate (3). Ordering her to restart " +
      "and dismissing her side effects oversteps a student's competence and ignores a " +
      "real concern — very inappropriate (3). Publicly pressuring the patient breaches " +
      "confidentiality and dignity — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-s-114: asked to do a task beyond competence ----------------- */
  DATA.questions.push({
    id: "sj-0144",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-114",
    stem:
      "How important are the following considerations for Tom when the registrar asks " +
      "him to take and record the observations?",
    items: [
      "Whether Tom is competent to perform and record the observations accurately without supervision.",
      "Whether inaccurate observations could lead to the patient being mismanaged.",
      "Whether Tom can ask to be supervised or have his readings checked before they are relied upon.",
      "Whether refusing might make Tom look unhelpful to the registrar."
    ],
    scale: "importance",
    ratingKey: [0, 0, 0, 2],
    marks: 1,
    workedSolution:
      "Acting only within one's competence is a core GMC duty, so whether Tom can do the " +
      "task reliably is very important (0). The patient could be harmed if decisions rest " +
      "on wrong readings, so that risk is very important (0). Asking for supervision lets " +
      "the task be done safely and is very important (0). Looking unhelpful is a " +
      "reputational worry that should not override safe practice — of minor importance " +
      "(2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0145",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-114",
    stem:
      "How important are the following considerations when Tom decides how to handle the " +
      "limits of his experience?",
    items: [
      "Whether Tom is honest with the registrar about how much practice he has actually had.",
      "Whether the patient's care depends on the observations being done correctly and promptly.",
      "Whether pretending to be more experienced would help Tom feel less awkward.",
      "Whether the ward is short-staffed and busy today."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 1],
    marks: 1,
    workedSolution:
      "Honesty about his level of experience is essential to probity and patient safety " +
      "— very important (0). The patient's care depending on the task being done right " +
      "is the central safety concern — very important (0). Pretending to be more " +
      "experienced to feel less awkward is dishonest self-interest — not important at " +
      "all (3). Staffing pressure is relevant background that may shape how Tom asks for " +
      "help, but it does not justify unsafe practice — important (1).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0146",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-114",
    stem:
      "How appropriate is each of the following responses by Tom to the registrar's " +
      "request?",
    items: [
      "Explain that he has only practised once in simulation and ask to be supervised while he does it.",
      "Take the observations anyway and guess any readings he is unsure about so the notes look complete.",
      "Politely decline and offer to find someone who can do it or to do it under supervision.",
      "Record plausible-looking numbers without actually taking the measurements, to avoid bothering anyone."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 1, 3],
    marks: 1,
    workedSolution:
      "Being honest about his experience and asking for supervision keeps the patient " +
      "safe and is very appropriate (0). Taking the observations but guessing uncertain " +
      "readings introduces false data that could harm the patient — very inappropriate " +
      "(3). Declining while offering a safe alternative is reasonable, though doing it " +
      "under supervision would be more useful learning, so it is appropriate but not " +
      "ideal (1). Fabricating numbers is dishonest and dangerous — very inappropriate " +
      "(3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-115: undeserved co-authorship / academic honesty --------- */
  DATA.questions.push({
    id: "sj-0147",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-115",
    stem:
      "How important are the following considerations for Aisha regarding Daniel being " +
      "credited for work he did not do?",
    items: [
      "Whether listing Daniel as a contributor misrepresents who actually did the work.",
      "Whether the group can honestly and accurately reflect each member's contribution to the assessors.",
      "Whether Daniel might be annoyed at Aisha for raising the issue.",
      "Whether covering for Daniel would spare the group an awkward conversation before the deadline."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 2],
    marks: 1,
    workedSolution:
      "Misrepresenting authorship is an integrity/probity issue, so whether the credit is " +
      "accurate is very important (0). Honestly reflecting each member's contribution is " +
      "the proper, fair outcome and is very important (0). Daniel's possible annoyance is " +
      "a minor social consequence that should not override honesty — of minor importance " +
      "(2). Avoiding an awkward conversation is convenience and should not drive a " +
      "decision about academic honesty — of minor importance (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0148",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-115",
    stem:
      "How important are the following considerations when Aisha decides whether to raise " +
      "Daniel's lack of contribution with the supervisor?",
    items: [
      "Whether there might be a hidden reason, such as illness or hardship, behind Daniel's absence.",
      "Whether the other students who did the work are being treated fairly.",
      "Whether raising it could improve how the group is supported and assessed in future.",
      "Whether speaking up might make Aisha less popular within the cohort."
    ],
    scale: "importance",
    ratingKey: [0, 0, 1, 3],
    marks: 1,
    workedSolution:
      "A hidden reason such as illness changes how the situation should be handled fairly " +
      "and compassionately, so it is very important (0). Fair treatment of the students " +
      "who did the work is central to the integrity concern — very important (0). " +
      "Improving future support and assessment is a worthwhile but secondary benefit — " +
      "important (1). Aisha's personal popularity is self-interest and irrelevant to " +
      "acting honestly — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0149",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-115",
    stem:
      "How appropriate is each of the following responses by Aisha to the situation with " +
      "Daniel?",
    items: [
      "Speak to Daniel first to understand why he has not contributed and remind him of the deadline.",
      "Quietly raise an honest account of contributions with the supervisor if the issue cannot be resolved within the group.",
      "Submit the work listing Daniel as an equal contributor and say nothing, to keep the peace.",
      "Publicly humiliate Daniel in the group chat and demand he be failed."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Speaking to Daniel first is fair and may reveal a legitimate reason — very " +
      "appropriate (0). Raising an honest account with the supervisor when it cannot be " +
      "resolved internally upholds integrity through the right channel — very appropriate " +
      "(0). Submitting a false account of contributions to keep the peace is dishonest, " +
      "though it stops short of fabricating data — inappropriate but not awful (2). " +
      "Publicly humiliating Daniel is disproportionate and unprofessional — very " +
      "inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-116: unsafe manual handling by a colleague ---------------- */
  DATA.questions.push({
    id: "sj-0150",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-116",
    stem:
      "How important are the following considerations for Ben as the healthcare " +
      "assistant prepares to move the patient unsafely?",
    items: [
      "Whether the manoeuvre could physically harm the frail patient.",
      "Whether the manoeuvre could injure the healthcare assistant.",
      "Whether Ben can offer to help or fetch a second person so the move is done safely.",
      "Whether intervening might briefly embarrass the healthcare assistant."
    ],
    scale: "importance",
    ratingKey: [0, 0, 0, 2],
    marks: 1,
    workedSolution:
      "Risk of harm to the patient is the primary safety concern — very important (0). " +
      "Staff safety also matters under the duty to maintain a safe environment — very " +
      "important (0). Offering help or a second person provides a safe alternative and is " +
      "very important (0). The assistant's momentary embarrassment is a minor social " +
      "factor that must not delay preventing harm — of minor importance (2).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0151",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-116",
    stem:
      "How important are the following considerations when Ben decides how to raise the " +
      "unsafe technique?",
    items: [
      "Whether Ben is correct that the technique is genuinely unsafe rather than simply unfamiliar to him.",
      "Whether the concern can be raised in a way that supports the overworked assistant rather than blames her.",
      "Whether speaking up could prevent the same unsafe move happening to other patients.",
      "Whether Ben will get credit for noticing the problem."
    ],
    scale: "importance",
    ratingKey: [0, 1, 1, 3],
    marks: 1,
    workedSolution:
      "Being sure the technique is actually unsafe, not just unfamiliar, is essential " +
      "before acting and avoids false alarms — very important (0). Raising it supportively " +
      "rather than punitively helps it be heard and acted on — important (1). Preventing " +
      "recurrence for other patients is a real benefit — important (1). Personal credit is " +
      "self-interest and irrelevant to patient safety — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0152",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-116",
    stem:
      "How appropriate is each of the following immediate responses by Ben?",
    items: [
      "Politely offer to help and suggest using a safe technique or waiting for a second person.",
      "Say nothing and let the assistant move the patient alone, to avoid seeming critical.",
      "Step in physically and take over the move himself, despite not being trained or asked to.",
      "Film the assistant on his phone to use as evidence later."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 2, 3],
    marks: 1,
    workedSolution:
      "Offering help and suggesting a safe method prevents harm collaboratively — very " +
      "appropriate (0). Saying nothing allows a foreseeable injury — very inappropriate " +
      "(3). Taking over a manual-handling move he is not trained for could itself cause " +
      "harm, though his intent is protective — inappropriate but not awful (2). Covertly " +
      "filming a colleague breaches trust and dignity and does nothing to make the move " +
      "safe — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-117: friend asks for off-the-record prescribing ----------- */
  DATA.questions.push({
    id: "sj-0153",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-117",
    stem:
      "How important are the following considerations for Priyanka when her friend asks " +
      "her to recommend antibiotics?",
    items: [
      "Whether Priyanka, as a student, is qualified and authorised to prescribe or direct medication.",
      "Whether the friend's symptoms could indicate something that needs proper assessment.",
      "Whether saying no might upset or disappoint her friend.",
      "Whether helping her friend skip the GP wait would be convenient for both of them."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Prescribing is outside a student's competence and authority, so whether she is " +
      "qualified is very important (0). The symptoms possibly signalling something " +
      "serious that needs assessment is a key safety concern — very important (0). " +
      "Upsetting a friend is a minor personal consequence that should not override safe, " +
      "lawful practice — of minor importance (2). Convenience in skipping the GP wait is " +
      "self-interest and not a legitimate reason to bypass proper care — not important at " +
      "all (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0154",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-117",
    stem:
      "How important are the following considerations when Priyanka decides how to reply " +
      "to her friend?",
    items: [
      "Whether she can direct her friend to appropriate care, such as a GP, pharmacist, or urgent service if needed.",
      "Whether she can show concern for her friend while still being clear about what she cannot do.",
      "Whether her friend will think she is being unhelpful or unkind.",
      "Whether giving the advice over a private message means no one would ever find out."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Signposting her friend to appropriate care is the safe, constructive response and " +
      "is very important (0). Combining genuine concern with clear boundaries maintains " +
      "the relationship and good practice — very important (0). Her friend's view of her " +
      "as unhelpful is a minor social concern — of minor importance (2). Whether anyone " +
      "would find out is irrelevant; the right action does not depend on being unobserved " +
      "— not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0155",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-117",
    stem:
      "How appropriate is each of the following responses by Priyanka?",
    items: [
      "Explain that she cannot prescribe as a student and encourage her friend to see a GP or pharmacist, offering support to do so.",
      "Tell her friend exactly which antibiotics to buy online so she can avoid the appointment.",
      "Diagnose her friend over text and reassure her it is 'probably nothing' without any assessment.",
      "Ignore the message entirely and never reply."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 2],
    marks: 1,
    workedSolution:
      "Being clear about her limits while signposting proper care is very appropriate " +
      "(0). Directing a friend to self-source antibiotics online is unsafe and outside " +
      "her competence — very inappropriate (3). Diagnosing by text and offering false " +
      "reassurance risks missing serious illness — very inappropriate (3). Ignoring the " +
      "message abandons a worried friend who may need help, but it at least avoids giving " +
      "unsafe advice — inappropriate but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-118: own prescribing error, harm not yet occurred --------- */
  DATA.questions.push({
    id: "sj-0156",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-118",
    stem:
      "How important are the following considerations for Leo when he realises he wrote a " +
      "tenfold dosing error?",
    items: [
      "Whether the nurse can be stopped before administering the incorrect dose.",
      "Whether the supervising doctor is told immediately so the chart can be corrected.",
      "Whether owning up will make Leo look careless in front of the team.",
      "Whether the error can be quietly altered on the chart without telling anyone."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Stopping the wrong dose before it is given is the urgent patient-safety priority — " +
      "very important (0). Telling the supervisor at once so it is corrected properly is " +
      "essential and very important (0). How careless Leo looks is reputation/self-image " +
      "and must not delay acting — not important at all (3). Quietly altering the chart " +
      "without disclosure is dishonest and unsafe and is not a legitimate consideration — " +
      "not important at all (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0157",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-118",
    stem:
      "How important are the following considerations after the immediate danger has been " +
      "dealt with?",
    items: [
      "Whether the error is documented honestly and reported so others can learn from it.",
      "Whether the patient is monitored in case any dose was already given.",
      "Whether reporting the error might count against Leo in his assessments.",
      "Whether Leo can blame the busy ward for the mistake to protect himself."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Honest documentation and incident reporting support learning and a safety culture " +
      "— very important (0). Monitoring the patient in case a dose was given is core to " +
      "their safety — very important (0). Possible effects on his assessment are a " +
      "self-interested worry that should not stop honest reporting — of minor importance " +
      "(2). Shifting blame to the ward to protect himself is dishonest and evades " +
      "responsibility — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0158",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-118",
    stem:
      "How appropriate is each of the following responses by Leo?",
    items: [
      "Immediately stop the nurse, then tell the supervising doctor so the chart is corrected.",
      "Wait until after the ward round to mention it, so as not to interrupt the consultant.",
      "Say nothing and hope the dose is not harmful this once.",
      "Quietly cross out the dose himself and rewrite it without informing anyone."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 3],
    marks: 1,
    workedSolution:
      "Stopping the dose and escalating at once is exactly right — very appropriate (0). " +
      "Waiting until after the round lets a dangerous dose potentially be given, so the " +
      "delay is very inappropriate (3). Saying nothing and hoping gambles with the " +
      "patient's safety — very inappropriate (3). Silently altering the chart is " +
      "dishonest and bypasses the supervising doctor — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-s-119: senior makes discriminatory remarks ------------------ */
  DATA.questions.push({
    id: "sj-0159",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-119",
    stem:
      "How important are the following considerations for Sofia when the consultant makes " +
      "demeaning jokes about an ethnic group?",
    items: [
      "Whether the remarks reflect discriminatory attitudes that could affect patient care or colleagues.",
      "Whether laughing along would signal that Sofia condones the behaviour.",
      "Whether the consultant has been generous with his teaching time.",
      "Whether challenging him could make the rest of the evening less comfortable for Sofia."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 2],
    marks: 1,
    workedSolution:
      "Discriminatory attitudes in a clinician can harm patients and colleagues and " +
      "undermine equality duties, so this is very important (0). Whether her own reaction " +
      "appears to condone it matters to her professional integrity — very important (0). " +
      "The consultant's past generosity does not excuse the behaviour and carries little " +
      "weight here — of minor importance (2). Sofia's personal comfort for the rest of " +
      "the evening is a minor self-interested factor — of minor importance (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0160",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-119",
    stem:
      "How important are the following considerations when Sofia decides whether and how " +
      "to respond to the consultant's comments?",
    items: [
      "Whether there is a safe and constructive way to signal that she is not comfortable with the remarks.",
      "Whether the behaviour, if it continues, should be reported through an appropriate route.",
      "Whether the consultant is senior and could influence Sofia's future placements.",
      "Whether the other students happened to find the jokes funny."
    ],
    scale: "importance",
    ratingKey: [0, 0, 1, 3],
    marks: 1,
    workedSolution:
      "Finding a safe, constructive way to show she does not condone the remarks lets her " +
      "act with integrity without needless conflict — very important (0). Considering an " +
      "appropriate reporting route if it continues addresses the underlying problem — " +
      "very important (0). The power imbalance is real context that may shape how, not " +
      "whether, she acts — important (1). Whether others found it funny does not change " +
      "the wrongness of discrimination — not important at all (3).",
    difficulty: "hard",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0161",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-119",
    stem:
      "How appropriate is each of the following responses by Sofia?",
    items: [
      "Calmly indicate she is not comfortable with the remarks and steer the conversation away.",
      "Laugh along enthusiastically so the influential consultant continues to favour her.",
      "Reflect afterwards and raise concerns through an appropriate route if the behaviour continues.",
      "Loudly call the consultant a racist in front of the group and storm out."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Calmly signalling discomfort and redirecting is a proportionate, professional " +
      "response — very appropriate (0). Laughing along to win favour endorses " +
      "discrimination for self-interest — very inappropriate (3). Reflecting and using an " +
      "appropriate reporting route is exactly how concerns should be escalated — very " +
      "appropriate (0). A loud public confrontation, while understandable, is " +
      "disproportionate and unlikely to be constructive, though the underlying objection " +
      "is legitimate — inappropriate but not awful (2).",
    difficulty: "hard",
    source: SRC
  });

  /* ---- sj-s-120: distressed patient asks questions beyond student ----- */
  DATA.questions.push({
    id: "sj-0162",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-120",
    stem:
      "How important are the following considerations for Noah when the distressed " +
      "patient asks him about his prognosis?",
    items: [
      "Whether giving information beyond Noah's knowledge could mislead or further distress the patient.",
      "Whether the patient's questions are best answered by the treating doctor who knows his case.",
      "Whether Noah can stay with the patient and offer support while the doctor is fetched.",
      "Whether answering confidently would make Noah feel more useful."
    ],
    scale: "importance",
    ratingKey: [0, 0, 0, 3],
    marks: 1,
    workedSolution:
      "Giving information beyond his knowledge could mislead the patient or worsen his " +
      "distress, so this risk is very important (0). The treating doctor is the right " +
      "person to answer prognosis questions accurately — very important (0). Staying to " +
      "support the patient while help is fetched is compassionate and within Noah's role " +
      "— very important (0). Feeling more useful is Noah's own ego and not a legitimate " +
      "reason to overstep — not important at all (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0163",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-120",
    stem:
      "How important are the following considerations when Noah decides how to respond in " +
      "the moment?",
    items: [
      "Whether Noah is honest that he is a student and not able to answer those specific questions.",
      "Whether the patient feels listened to and not abandoned while waiting for the doctor.",
      "Whether Noah can make the awkwardness go away quickly by giving a vague reassuring answer.",
      "Whether Noah will see this patient again on a later placement."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Honesty about being a student who cannot answer those questions maintains trust " +
      "and is very important (0). Ensuring the patient feels heard and supported is " +
      "central to compassionate care — very important (0). Smoothing over the awkwardness " +
      "with vague false reassurance prioritises Noah's comfort over honesty — not " +
      "important at all (3). Whether he meets the patient again later is irrelevant to " +
      "how he should respond now — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0164",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-120",
    stem:
      "How appropriate is each of the following responses by Noah?",
    items: [
      "Acknowledge the patient's distress, explain he is a student, and offer to fetch the doctor while staying with him.",
      "Guess at a survival time to give the patient a concrete answer.",
      "Tell the patient not to worry because 'these treatments always work'.",
      "Make an excuse to leave the room quickly to avoid the difficult conversation."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 2],
    marks: 1,
    workedSolution:
      "Acknowledging distress, being honest about his role, and getting the right person " +
      "while supporting the patient is very appropriate (0). Guessing a survival time " +
      "could be badly wrong and deeply harmful — very inappropriate (3). False blanket " +
      "reassurance is dishonest and may shatter trust later — very inappropriate (3). " +
      "Fleeing the room abandons a distressed patient, though it avoids giving false " +
      "information — inappropriate but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-121: possibly impaired colleague (alcohol) ---------------- */
  DATA.questions.push({
    id: "sj-0165",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-121",
    stem:
      "How important are the following considerations for Hana regarding Jack possibly " +
      "being impaired around patients?",
    items: [
      "Whether Jack being impaired could put patients at risk of harm.",
      "Whether Jack may have an underlying problem and needs help and support.",
      "Whether raising it could make Hana unpopular if she turns out to be wrong.",
      "Whether Jack is generally well liked by the rest of the cohort."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Possible impairment around patients is a serious safety risk and is very important " +
      "(0). Jack possibly needing help reflects the duty to support a struggling " +
      "colleague and is very important (0). Hana's fear of being unpopular if wrong is " +
      "self-interest that should not silence a genuine safety concern — of minor " +
      "importance (2). Jack being well liked has no bearing on whether patients are at " +
      "risk — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0166",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-121",
    stem:
      "How important are the following considerations when Hana decides what to do about " +
      "her concern?",
    items: [
      "Whether she raises the concern with someone who can address it appropriately and confidentially, such as a tutor.",
      "Whether her observations are based on fact rather than rumour or assumption.",
      "Whether it would be easier for Hana to simply avoid working near Jack and say nothing.",
      "Whether Jack might guess that Hana was the one who raised it."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 2],
    marks: 1,
    workedSolution:
      "Raising the concern with an appropriate person who can act, in a confidential way, " +
      "is the correct route and is very important (0). Basing it on what she has actually " +
      "observed rather than rumour is essential to acting fairly and credibly — very " +
      "important (0). Avoiding Jack and staying silent is the easy option but leaves " +
      "patients at risk — not important at all (3). Jack guessing it was her is a minor " +
      "personal concern that should not stop her raising a safety issue — of minor " +
      "importance (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0167",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-121",
    stem:
      "How appropriate is each of the following responses by Hana?",
    items: [
      "Raise her specific, factual concerns confidentially with a tutor or supervisor who can address them.",
      "Say nothing because Jack is popular and she might be mistaken.",
      "Tell other students that Jack is an alcoholic before checking the facts or telling anyone in authority.",
      "Confront Jack alone and demand he stop drinking, then consider the matter closed."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 2],
    marks: 1,
    workedSolution:
      "Raising specific, factual concerns confidentially with someone who can act is very " +
      "appropriate (0). Staying silent because he is popular leaves patients at risk — " +
      "very inappropriate (3). Spreading an unverified label among students breaches " +
      "fairness and confidentiality and helps no one — very inappropriate (3). A private " +
      "confrontation shows some care but is unlikely to resolve a possible health problem " +
      "and substitutes for proper escalation — inappropriate but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-122: consent / understanding at a vaccination clinic ------ */
  DATA.questions.push({
    id: "sj-0168",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-122",
    stem:
      "How important are the following considerations for Ravi when the patient does not " +
      "understand what the vaccination is for?",
    items: [
      "Whether the patient can give valid, informed consent without understanding the injection.",
      "Whether arranging an interpreter or clearer explanation would help the patient understand.",
      "Whether the clinic running behind schedule should determine whether consent is obtained.",
      "Whether moving the patient along quickly would please the busy nurse."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Valid informed consent requires understanding, so whether the patient truly " +
      "understands is very important (0). Securing an interpreter or clearer explanation " +
      "is the means to genuine consent and is very important (0). Schedule pressure is a " +
      "minor logistical factor that must not override consent — of minor importance (2). " +
      "Pleasing the nurse by rushing is self-interest and irrelevant to the patient's " +
      "right to understand — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0169",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-122",
    stem:
      "How important are the following considerations when Ravi decides how to handle the " +
      "consent problem despite the pressure to move on?",
    items: [
      "Whether the patient understands that the vaccination is optional and can be declined.",
      "Whether Ravi flags the language barrier to the nurse so it can be addressed properly.",
      "Whether keeping the queue moving is more convenient for the clinic overall.",
      "Whether Ravi might be seen as slow or fussy for stopping to check understanding."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "The patient understanding that the vaccine is optional is fundamental to voluntary " +
      "consent and is very important (0). Flagging the language barrier so it is properly " +
      "addressed is the right escalation and very important (0). Keeping the queue moving " +
      "is convenience that should not trump consent — of minor importance (2). Being seen " +
      "as slow or fussy is a reputational worry irrelevant to the patient's rights — not " +
      "important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0170",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-122",
    stem:
      "How appropriate is each of the following responses by Ravi?",
    items: [
      "Pause, tell the nurse the patient does not understand, and help arrange an interpreter or clearer explanation.",
      "Let the injection go ahead because the patient nodded, even though he clearly does not understand.",
      "Decide on the patient's behalf that the vaccine is good for him and proceed without explaining.",
      "Use simple words, gestures, and a translation tool to check the patient understands before anything proceeds."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 0],
    marks: 1,
    workedSolution:
      "Pausing and arranging proper communication protects valid consent — very " +
      "appropriate (0). Proceeding on a nod without understanding means there is no valid " +
      "consent — very inappropriate (3). Deciding for the patient and proceeding ignores " +
      "his autonomy — very inappropriate (3). Using simple language and a translation aid " +
      "to confirm understanding is a practical, patient-centred way to secure consent — " +
      "very appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-123: tempted to access a relative's records --------------- */
  DATA.questions.push({
    id: "sj-0171",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-123",
    stem:
      "How important are the following considerations for Grace when she is tempted to " +
      "look up her family member's records?",
    items: [
      "Whether Grace has any legitimate, care-related reason to access records outside her own team.",
      "Whether accessing the records would breach the family member's confidentiality and data rules.",
      "Whether Grace is genuinely worried about her relative.",
      "Whether anyone is likely to notice that she accessed the records."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Having a legitimate care-related reason is what would make access permissible, so " +
      "this is very important (0). Whether it breaches confidentiality and information " +
      "governance is the core issue and very important (0). Genuine worry is " +
      "understandable but does not authorise access, so it carries limited weight — of " +
      "minor importance (2). Whether she would be caught is irrelevant; the rule applies " +
      "regardless of detection — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0172",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-123",
    stem:
      "How important are the following considerations when Grace decides how to act on " +
      "her concern for her relative?",
    items: [
      "Whether she can support her relative through proper channels, such as asking them or their care team directly.",
      "Whether using her clinical login for a personal reason misuses her access privileges.",
      "Whether checking the records herself would simply be quicker than asking.",
      "Whether her relative would be touched that she cared enough to look."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Supporting her relative through proper channels is the legitimate alternative and " +
      "is very important (0). Whether she would be misusing privileged access for a " +
      "personal reason goes to the heart of probity and is very important (0). That it " +
      "would be quicker is convenience and not a justification — not important at all " +
      "(3). Her relative being touched does not make an unauthorised access acceptable — " +
      "not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0173",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-123",
    stem:
      "How appropriate is each of the following responses by Grace?",
    items: [
      "Refrain from accessing the records and instead ask her relative directly how they are and whether they need support.",
      "Log in and read her family member's records because she is worried about them.",
      "Ask a friend on that department's team to look up the records for her informally.",
      "Speak to her own supervisor about the right way to support a relative being treated elsewhere."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 0],
    marks: 1,
    workedSolution:
      "Not accessing the records and supporting her relative directly respects " +
      "confidentiality — very appropriate (0). Logging in to read the records, however " +
      "well-meant, is an unauthorised breach — very inappropriate (3). Getting a friend " +
      "to look them up informally is the same breach by proxy — very inappropriate (3). " +
      "Asking her supervisor for the proper way to help is a sensible, professional step " +
      "— very appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-124: gift and boundary issues ----------------------------- */
  DATA.questions.push({
    id: "sj-0174",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-124",
    stem:
      "How important are the following considerations for Omar when the patient offers " +
      "him cash and an expensive gift?",
    items: [
      "Whether accepting cash or a valuable gift could compromise the professional boundary with the patient.",
      "Whether accepting might create an expectation of preferential treatment for this patient.",
      "Whether the whisky is a brand Omar happens to like.",
      "Whether refusing would mean Omar misses out on a nice gift."
    ],
    scale: "importance",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Whether accepting compromises the professional boundary is central to probity and " +
      "very important (0). The risk of creating an expectation of preferential treatment " +
      "is also very important (0). Whether Omar likes the brand is purely personal and " +
      "irrelevant — not important at all (3). Missing out on a gift is self-interest with " +
      "no professional weight — not important at all (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0175",
    section: "SJ",
    type: "sjImportant",
    interaction: "ratingScale",
    scenarioId: "sj-s-124",
    stem:
      "How important are the following considerations regarding the patient wanting Omar " +
      "to keep visiting him personally after discharge?",
    items: [
      "Whether a personal relationship after discharge could blur professional boundaries and the patient's expectations.",
      "Whether the patient's loneliness signals a need that should be met through appropriate support services.",
      "Whether continuing to visit would make Omar feel good about himself.",
      "Whether the patient is wealthy enough to keep giving generous gifts."
    ],
    scale: "importance",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "A personal post-discharge relationship risks blurring boundaries and is very " +
      "important to weigh (0). Recognising the loneliness as a genuine need to be met " +
      "through proper support services is compassionate and appropriate — very important " +
      "(0). Omar feeling good about himself is self-focused and should not drive the " +
      "decision — of minor importance (2). The patient's wealth is irrelevant and " +
      "improper to consider — not important at all (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0176",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-124",
    stem:
      "How appropriate is each of the following responses by Omar?",
    items: [
      "Warmly thank the patient but decline the cash and gift, explaining he cannot accept them, and note the patient's loneliness to the team.",
      "Accept the cash quietly because refusing would seem rude and no one would know.",
      "Agree to visit the patient privately at home after discharge as a personal friend.",
      "Take the whisky but decline the cash, deciding a bottle is harmless enough to keep to himself."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 2],
    marks: 1,
    workedSolution:
      "Declining graciously while flagging the loneliness for proper support keeps the " +
      "boundary and serves the patient's real need — very appropriate (0). Quietly " +
      "accepting cash because no one would know is a probity breach — very inappropriate " +
      "(3). Agreeing to private home visits as a friend blurs the professional boundary — " +
      "very inappropriate (3). Keeping an expensive bottle still crosses the gift " +
      "boundary, though it is less serious than taking cash — inappropriate but not awful " +
      "(2).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- additional APPROPRIATENESS items ------------------------------- */
  DATA.questions.push({
    id: "sj-0177",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-113",
    stem:
      "Maya is also deciding what to do about the information after the consultation. " +
      "How appropriate is each of the following actions?",
    items: [
      "Make sure the fact that the patient has stopped her medication reaches the treating doctor so her care can be reviewed.",
      "Encourage the patient to tell the doctor herself and offer to be there when she does.",
      "Leave the information out entirely so she does not have to explain how she learned it.",
      "Write it up dramatically in her own placement log to show how much she noticed, without telling the doctor."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Ensuring the information reaches the treating doctor protects the patient's safe " +
      "care — very appropriate (0). Encouraging and supporting the patient to disclose it " +
      "herself respects her autonomy while keeping her safe — very appropriate (0). " +
      "Leaving it out to avoid an awkward explanation hides a genuine risk — very " +
      "inappropriate (3). Logging it for self-credit while withholding it from the doctor " +
      "puts self-promotion over patient safety — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0178",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-118",
    stem:
      "Reflecting later on the dosing error, how appropriate is each of the following " +
      "actions by Leo?",
    items: [
      "Complete an incident report honestly so the team can review whether a safeguard, such as double-checking high-risk doses, is needed.",
      "Ask his supervisor to help him understand why the error happened so he can learn from it.",
      "Write up the event so that it appears to have been someone else's fault.",
      "Avoid mentioning it again because discussing it openly feels uncomfortable."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Reporting it honestly so a safeguard can be considered supports a learning, " +
      "safety-focused culture — very appropriate (0). Asking his supervisor to help him " +
      "understand and learn from it is exactly the right reflective step — very " +
      "appropriate (0). Writing it up to shift blame is dishonest — very inappropriate " +
      "(3). Avoiding the subject because it feels uncomfortable suppresses learning that " +
      "could protect future patients — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0179",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-121",
    stem:
      "How appropriate is each of the following ways for Hana to handle her concern about " +
      "Jack?",
    items: [
      "Speak to Jack privately and supportively first, then still raise it with a tutor because patient safety requires it.",
      "Decide not to mention it to anyone because confronting the issue would be uncomfortable for her.",
      "Wait to act until she has gathered the specific facts of what she has actually observed, then raise it promptly.",
      "Keep quiet so that Jack does not stop inviting her to social events."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 1, 3],
    marks: 1,
    workedSolution:
      "Speaking to Jack supportively yet still escalating to a tutor balances compassion " +
      "for a colleague with patient safety — very appropriate (0). Saying nothing because " +
      "it is uncomfortable leaves patients at risk — very inappropriate (3). Briefly " +
      "checking her facts before raising it promptly is reasonable, though any delay " +
      "carries some risk, so it is appropriate but not ideal (1). Staying silent to " +
      "protect her social life puts self-interest above patient safety — very " +
      "inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0180",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-122",
    stem:
      "After the clinic, how appropriate is each of the following actions by Ravi " +
      "regarding the way language barriers were handled?",
    items: [
      "Raise constructively with the clinic lead that some patients may be consenting without understanding, and suggest a reliable interpreting arrangement.",
      "Reflect on the episode and read up on how to obtain valid consent when there is a language barrier.",
      "Say nothing because raising it might make the nurse feel criticised.",
      "Post on social media mocking the clinic for vaccinating patients who 'did not have a clue what was happening'."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Raising it constructively and proposing an interpreting arrangement addresses a " +
      "real consent risk through the right channel — very appropriate (0). Reflecting and " +
      "learning how to obtain valid consent across a language barrier is sound " +
      "professional development — very appropriate (0). Staying silent to spare the " +
      "nurse's feelings leaves a consent problem unaddressed — inappropriate but not " +
      "awful (2). Mocking patients and the clinic publicly breaches confidentiality and " +
      "professionalism — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
