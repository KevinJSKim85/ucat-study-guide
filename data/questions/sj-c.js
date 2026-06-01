/*
 * sj-c.js — Situational Judgement practice (Set C: GMC professional standards).
 *
 * 12 original scenarios (sj-s-125 .. sj-s-136) and 30 items (sj-0181 .. sj-0210)
 * grounded in GMC Good Medical Practice (patient safety first, honesty/probity,
 * consent and confidentiality, working within competence, escalating
 * appropriately, raising concerns, professional behaviour, no negative marking).
 *
 *   - sjMostLeast (mostLeast)  : EXACTLY 3 candidate actions; pick the single MOST
 *                                appropriate and the single LEAST appropriate.
 *                                18 items, marks 1 each.
 *   - sjAppropriate (ratingScale, scale "appropriateness"): rate each response on
 *                                the fixed 4-point scale (0 very appropriate ..
 *                                3 very inappropriate). 12 items, marks 1 each.
 *
 * Real SJ is 69 questions / 26 minutes, reported as Band 1–4 (separate from the
 * scaled cognitive sections). No calculator. ratingScale items use the fixed
 * 4-point wording (see data/SCHEMA.md §4.2); adjacent answers earn partial credit.
 * Every option set is written so the MOST and LEAST are unambiguous under
 * mainstream UK medical-ethics consensus. source:"Original — written to UCAT
 * 2026 format".
 *
 * Delivery model: pushes scenarios into window.UCAT_DATA.scenarios and items into
 * window.UCAT_DATA.questions (both created by loader.js). Each scenario is pushed
 * BEFORE the items that reference it so scenarioId resolves. Must load AFTER
 * loader.js. English only.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] sj-c.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ====================================================================== */
  /* SCENARIO 125 — Wrong-dose prescription spotted on the drug chart       */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-125",
    context:
      "Dr Okafor is a foundation-year doctor on a busy medical ward. Reviewing a " +
      "patient's drug chart before the morning round, she notices that a senior " +
      "colleague has prescribed ten times the usual dose of a heart medication. The " +
      "first dose is not due for another two hours, and the prescribing consultant " +
      "is currently in clinic elsewhere in the hospital.",
    source: SRC
  });

  /* ---- sj-0181: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0181",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-125",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Dr Okafor to take?",
    options: [
      "Contact the prescribing consultant or the on-call senior straight away to check the dose before it is given, and make sure the dose is not administered until it has been clarified.",
      "Cross out the prescription and write what she believes is the correct dose herself, without speaking to anyone, so the round can continue on time.",
      "Leave the chart unchanged and wait for the consultant to return from clinic in a few hours, since the first dose is not due yet."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "Patient safety comes first, and a possible ten-fold overdose must be clarified " +
      "before the drug is given. Contacting a senior to check the dose while ensuring " +
      "it is held (option 1) protects the patient and respects the limits of her own " +
      "authority — MOST appropriate. Silently rewriting a senior's prescription on her " +
      "own judgement (option 2) is unsafe and oversteps her competence: if she is " +
      "mistaken she could cause harm, and the change is unverified — LEAST appropriate. " +
      "Simply waiting (option 3) is poor because it risks the wrong dose being given by " +
      "someone else before the consultant returns, but at least it does not introduce a " +
      "new unchecked error, so it sits between the two.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-0182: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0182",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-125",
    stem:
      "How appropriate is each of the following responses by Dr Okafor to the " +
      "possible prescribing error?",
    items: [
      "Place a clear note on the chart that the dose is queried and tell the nurse looking after the patient not to give it until the dose has been confirmed.",
      "Ask a colleague at her own level to double-check the dose against the formulary before she escalates, so she is sure there really is a problem.",
      "Say nothing to anyone but quietly resolve to keep an eye on the patient herself after the dose is given.",
      "Administer the prescribed dose as written, on the basis that a senior colleague wrote it and must know best."
    ],
    scale: "appropriateness",
    ratingKey: [0, 1, 3, 3],
    marks: 1,
    workedSolution:
      "Flagging the chart and telling the nurse to hold the dose stops a possible " +
      "overdose immediately — very appropriate (0). Sense-checking against the " +
      "formulary with a peer is reasonable and quick, though it should not delay " +
      "escalation of a clear ten-fold error, so it is appropriate but not ideal (1). " +
      "Saying nothing and merely watching the patient leaves the overdose to be given — " +
      "very inappropriate (3). Giving an apparent ten-fold overdose because a senior " +
      "wrote it abandons her own duty to question unsafe prescriptions — very " +
      "inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 126 — Patient asks about a result that is not yet back        */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-126",
    context:
      "Tomas is a medical student attached to a GP surgery. A patient he has just " +
      "helped to examine asks him directly whether her biopsy result shows cancer. " +
      "Tomas has seen the result in the notes and it does suggest a serious problem, " +
      "but the GP has not yet seen it and no plan has been made to discuss it with " +
      "the patient.",
    source: SRC
  });

  /* ---- sj-0183: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0183",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-126",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate response for Tomas to give?",
    options: [
      "Tell the patient honestly that he is a student and is not the right person to interpret the result, and that he will make sure the doctor speaks with her about it as soon as possible.",
      "Tell the patient the result looks like cancer, because she has asked him a direct question and he believes patients have a right to honesty.",
      "Reassure the patient that everything looks completely fine so that she does not worry while she waits for the doctor."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Tomas must be honest about his role and ensure the patient is not left without " +
      "support. Explaining that he cannot interpret the result and arranging for the " +
      "doctor to discuss it (option 1) is honest, stays within his competence, and gets " +
      "the patient proper care — MOST appropriate. Telling her it 'looks like cancer' " +
      "(option 2) breaks significant news he is not competent or authorised to deliver, " +
      "with no support in place, which could cause serious harm. Falsely reassuring her " +
      "that all is fine (option 3) is a direct lie that is both dishonest and unsafe, " +
      "and may delay her engaging with treatment — LEAST appropriate.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0184: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0184",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-126",
    stem:
      "How appropriate is each of the following things for Tomas to do in this " +
      "situation?",
    items: [
      "Acknowledge that the wait is worrying, explain that results must be discussed by her doctor, and let the GP know promptly that the patient is anxious and asking.",
      "Promise to find out and quietly print the result to hand to the patient himself before the doctor has reviewed it.",
      "Refuse to engage at all and walk away without saying anything, to avoid getting involved.",
      "Make up a vague answer about it 'probably being nothing' to move the conversation on."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 2, 3],
    marks: 1,
    workedSolution:
      "Validating her worry, being clear about who should discuss results, and " +
      "promptly informing the GP is honest and patient-centred — very appropriate (0). " +
      "Handing over a serious result before the doctor has reviewed it bypasses safe, " +
      "supported communication — very inappropriate (3). Walking away in silence leaves " +
      "a frightened patient unsupported and is unprofessional, though it at least avoids " +
      "giving false or harmful information — inappropriate, but not awful (2). Inventing " +
      "a reassuring 'probably nothing' is dishonest and could be misleading about a " +
      "serious result — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 127 — Colleague appears to be drinking before shifts          */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-127",
    context:
      "Dr Bryce is a junior doctor who has noticed that a fellow trainee, Dr Hale, " +
      "has smelled of alcohol on two recent morning shifts and seemed unsteady and " +
      "forgetful while reviewing patients. Dr Hale is well liked and is going through " +
      "a difficult divorce. The two are friends and often cover for each other.",
    source: SRC
  });

  /* ---- sj-0185: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0185",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-127",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Dr Bryce to take?",
    options: [
      "Speak to Dr Hale privately about his concern, encourage him to seek help, and raise the concern with a supervising senior because patient safety may be at risk.",
      "Quietly take on extra checks of Dr Hale's patients himself and cover any mistakes, so his friend does not get into trouble while things are hard at home.",
      "Say nothing for now and wait to see whether a patient actually comes to harm before deciding whether to act."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "A doctor who may be impaired at work is a patient-safety risk that must be " +
      "addressed. Talking to Dr Hale, encouraging help, and escalating to a senior " +
      "(option 1) balances compassion with the overriding duty to protect patients — " +
      "MOST appropriate. Covering for him and hiding mistakes (option 2) protects the " +
      "friend at patients' expense and is dishonest, but it does at least involve some " +
      "extra checking of the patients. Waiting for actual harm before acting (option 3) " +
      "knowingly leaves patients exposed to a foreseeable risk and is the clearest " +
      "failure of the duty to act — LEAST appropriate.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0186: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0186",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-127",
    stem:
      "Dr Bryce decides he should raise his concern. Of the three options below, " +
      "which is the MOST appropriate and which is the LEAST appropriate way to do so?",
    options: [
      "Arrange to speak in confidence with his educational supervisor or the responsible consultant, describing factually what he has observed.",
      "Post an anonymous warning in the doctors' group chat suggesting people keep an eye on Dr Hale's patients.",
      "Confront Dr Hale loudly at the nurses' station in front of patients and staff and tell him to go home."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Concerns about a colleague should be raised factually through a responsible " +
      "person. Speaking in confidence to a supervisor with the facts (option 1) is the " +
      "correct, fair, and effective route — MOST appropriate. An anonymous group-chat " +
      "warning (option 2) is unprofessional and unfair to Dr Hale and unlikely to " +
      "trigger proper support, but it does not publicly humiliate him in front of " +
      "patients. A loud confrontation at the nurses' station (option 3) breaches " +
      "confidentiality and dignity, is unprofessional in front of patients, and could " +
      "destabilise care on the spot — LEAST appropriate.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 128 — Gift offered by a grateful patient                      */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-128",
    context:
      "Dr Singh has looked after an elderly patient through a long admission. On " +
      "discharge the patient's family offers her an envelope which they say contains " +
      "£500 in cash, 'to thank her personally' for her care. They are insistent and " +
      "say they will be offended if she refuses.",
    source: SRC
  });

  /* ---- sj-0187: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0187",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-128",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate response by Dr Singh?",
    options: [
      "Thank the family warmly, decline the cash gift with a clear explanation that she cannot accept it, and suggest they donate to the ward or hospital charity if they wish.",
      "Quietly accept the envelope to avoid offending the family, and tell no one about it.",
      "Decline the money but tell the family she would happily accept the same amount as a gift card instead."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "Accepting a large personal cash gift can compromise professional judgement and " +
      "must be handled openly. Politely declining, explaining why, and redirecting to a " +
      "charity donation (option 1) preserves the relationship while respecting probity " +
      "— MOST appropriate. Secretly pocketing £500 (option 2) is the clearest breach of " +
      "probity and transparency — LEAST appropriate. Declining cash but asking for an " +
      "equivalent gift card (option 3) still accepts a large personal benefit and merely " +
      "changes its form, so it is better than secret cash but clearly worse than " +
      "declining and redirecting it.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-0188: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0188",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-128",
    stem:
      "How appropriate is each of the following ways for Dr Singh to handle the " +
      "offered gift?",
    items: [
      "Explain kindly that accepting personal cash gifts is not allowed, and let the family know they could write to thank the team or donate to the unit instead.",
      "Accept a small token such as a box of chocolates for the whole team to share, while declining the cash.",
      "Take the cash but immediately spend it on equipment for the ward, telling no one.",
      "Accept the £500 and keep it, reasoning that she earned it through hard work."
    ],
    scale: "appropriateness",
    ratingKey: [0, 1, 2, 3],
    marks: 1,
    workedSolution:
      "Declining the cash with a kind explanation and offering a charitable route is " +
      "open and proper — very appropriate (0). Accepting a small shared token such as " +
      "chocolates for the team is a modest, transparent courtesy that is generally " +
      "acceptable — appropriate, but not ideal (1). Taking the cash and spending it on " +
      "the ward in secret has a good motive but is non-transparent and bypasses proper " +
      "process — inappropriate, but not awful (2). Keeping £500 for herself because she " +
      "'earned it' is a clear breach of probity — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 129 — Friend asks for medical advice and a private supply     */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-129",
    context:
      "Dr Mensah is a newly qualified doctor. At a party, a close friend explains " +
      "that he has been feeling low and anxious for months and asks Dr Mensah to " +
      "diagnose him and to write him a private prescription for antidepressants so " +
      "that he can avoid the embarrassment of seeing his own GP.",
    source: SRC
  });

  /* ---- sj-0189: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0189",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-129",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate response by Dr Mensah?",
    options: [
      "Listen with empathy, explain that he should not diagnose or prescribe for a friend outside a proper clinical setting, and encourage and help his friend to see his own GP.",
      "Write the prescription as a one-off favour, since his friend trusts him and clearly needs help quickly.",
      "Tell his friend to simply buy supplements online and 'tough it out' rather than bothering a doctor at all."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "Doctors should avoid treating people close to them and must not prescribe " +
      "outside a proper assessment. Showing empathy, declining to prescribe, and " +
      "steering his friend to appropriate care (option 1) is supportive and within the " +
      "rules — MOST appropriate. Writing an antidepressant prescription for a friend at " +
      "a party (option 2) abandons objectivity, skips proper assessment and follow-up, " +
      "and is the clearest breach of prescribing standards — LEAST appropriate. Telling " +
      "him to take supplements and 'tough it out' (option 3) is poor advice that " +
      "dismisses a real problem, but it does not involve unsafe prescribing, so it sits " +
      "in between.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0190: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0190",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-129",
    stem:
      "How appropriate is each of the following responses by Dr Mensah to his " +
      "friend's request?",
    items: [
      "Offer to sit with his friend and help him book an appointment with his own GP, and reassure him that low mood is common and treatable.",
      "Decline to prescribe, but give general information about what kinds of support and treatment exist so his friend feels less alone.",
      "Agree to 'unofficially' assess his friend's symptoms now and promise to email a prescription in the morning.",
      "Refuse curtly and tell his friend not to discuss personal health problems with him again."
    ],
    scale: "appropriateness",
    ratingKey: [0, 1, 3, 2],
    marks: 1,
    workedSolution:
      "Helping his friend access his own GP and offering reassurance is supportive and " +
      "correct — very appropriate (0). Declining to prescribe while sharing general " +
      "information about available support is helpful, though signposting to formal " +
      "assessment matters more than general talk — appropriate, but not ideal (1). " +
      "Agreeing to assess informally and email a prescription later is still prescribing " +
      "for a friend without proper assessment — very inappropriate (3). A curt refusal " +
      "that shuts the friend down is unkind and unsupportive, but it does not involve " +
      "unsafe prescribing — inappropriate, but not awful (2).",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 130 — Consent and a patient who wants to refuse treatment     */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-130",
    context:
      "Dr Lin is caring for an adult patient with capacity who, after a clear " +
      "explanation of the risks, refuses a blood transfusion that the team believes " +
      "she needs. She is calm, understands the consequences, and is firm in her " +
      "decision. A relative pulls Dr Lin aside and demands that the transfusion be " +
      "given anyway 'for her own good'.",
    source: SRC
  });

  /* ---- sj-0191: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0191",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-130",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Dr Lin to take?",
    options: [
      "Respect the patient's informed refusal, ensure she has all the information and support she needs, and continue to offer alternative care she will accept.",
      "Reassure the relative by quietly arranging to give the transfusion once the patient is asleep, so no one has to argue about it.",
      "Tell the patient bluntly that if she refuses she is on her own and the team can do nothing further for her."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "An adult with capacity has the right to refuse treatment even if the decision " +
      "seems unwise. Respecting her informed refusal while supporting her and offering " +
      "acceptable alternatives (option 1) upholds autonomy and continues her care — " +
      "MOST appropriate. Sedating or waiting until she is asleep to transfuse against " +
      "her wishes (option 2) is treating without consent — effectively an assault on a " +
      "competent patient — LEAST appropriate. Telling her she is 'on her own' (option 3) " +
      "is an unkind, coercive abandonment of care, which is wrong but does not override " +
      "her bodily autonomy by force, so it sits between the two.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0192: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0192",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-130",
    stem:
      "How appropriate is each of the following responses by Dr Lin to the patient " +
      "and her relative?",
    items: [
      "Check sensitively that the patient has understood the risks and has not been pressured, then document her decision and the discussion carefully.",
      "Explain to the relative that, because the patient has capacity, the decision is hers to make and her confidentiality must be respected.",
      "Ask the patient to reconsider once more, calmly offering to answer any further questions, while making clear the choice remains entirely hers.",
      "Hand the relative the patient's notes so they can 'see for themselves' how serious it is and help change her mind."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 1, 3],
    marks: 1,
    workedSolution:
      "Confirming understanding, checking for coercion, and documenting the discussion " +
      "is core good practice — very appropriate (0). Explaining to the relative that a " +
      "patient with capacity decides for herself and that her confidentiality stands is " +
      "also clearly correct — very appropriate (0). Gently inviting her to reconsider " +
      "while stressing the choice is hers is acceptable as long as it is not coercive, " +
      "so it is appropriate but borders on pressure — appropriate, but not ideal (1). " +
      "Showing the relative her confidential notes to recruit them against her decision " +
      "breaches confidentiality and undermines her autonomy — very inappropriate (3).",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 131 — Social-media post about an unusual case                 */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-131",
    context:
      "Aisha is a medical student who has just seen a striking and unusual case on a " +
      "surgical placement. Excited, she is about to post about it on her public social " +
      "media account, including the patient's age, the name of the hospital, and a " +
      "photograph of the operation she took on her phone.",
    source: SRC
  });

  /* ---- sj-0193: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0193",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-131",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Aisha to take?",
    options: [
      "Decide not to post any patient details or photographs, and instead reflect on what she learned privately or discuss it anonymously with her tutor.",
      "Post the story but remove the hospital name, while keeping the patient's age and the photograph because she thinks the patient is unrecognisable.",
      "Post the full story, hospital name, age, and photograph, because she has not used the patient's name and finds the case fascinating."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Patient confidentiality covers photographs and any combination of details that " +
      "could identify someone, and clinical images must not be shared without consent " +
      "and proper authorisation. Not posting any details or images and instead " +
      "reflecting privately (option 1) fully protects confidentiality — MOST " +
      "appropriate. Removing only the hospital name but keeping the age and an " +
      "operative photo (option 2) still risks identification and shares a clinical image " +
      "without consent, but it does reduce the identifying detail. Posting everything " +
      "including the photograph (option 3) is the most serious breach of confidentiality " +
      "— LEAST appropriate.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-0194: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0194",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-131",
    stem:
      "How appropriate is each of the following actions by Aisha regarding the case?",
    items: [
      "Delete the operative photograph from her phone, as she had no consent or clinical reason to take it.",
      "Write up the case for a tutorial with all identifying details removed and no images, to share the learning point appropriately.",
      "Send the photograph privately to a few friends on her course instead of posting it publicly, since it is 'just for educational interest'.",
      "Add the post to a private story visible only to her followers, keeping the age and photograph but adding a note saying 'no names used'."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Deleting an unauthorised clinical photograph she should never have taken is the " +
      "right corrective step — very appropriate (0). Writing an anonymised, image-free " +
      "case for a tutorial shares the learning properly — very appropriate (0). Sending " +
      "the photograph to friends 'for educational interest' still distributes a " +
      "confidential clinical image without consent — very inappropriate (3). Posting the " +
      "age and photo to followers with a 'no names used' note still shares identifiable " +
      "confidential material — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 132 — A mistake the doctor made on a previous shift           */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-132",
    context:
      "Dr Adeyemi realises that on her previous shift she charted the wrong fluids " +
      "for a patient, who has since received them overnight. The patient appears " +
      "stable so far, but the error could have consequences and should be reviewed. " +
      "No one else has noticed the mistake.",
    source: SRC
  });

  /* ---- sj-0195: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0195",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-132",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Dr Adeyemi to take?",
    options: [
      "Tell a senior straight away so the patient can be reviewed and any harm managed, be honest with the patient as appropriate, and complete an incident report.",
      "Quietly correct the chart now and watch the patient closely, planning to mention it only if the patient becomes unwell.",
      "Amend the notes to make it look as though the correct fluids were charted all along, so the error cannot be traced back to her."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Doctors must be open about mistakes, put things right, and learn from them " +
      "(the duty of candour). Escalating for review, being honest with the patient, and " +
      "reporting the incident (option 1) protects the patient and is fully honest — " +
      "MOST appropriate. Silently fixing the chart and only speaking up if the patient " +
      "deteriorates (option 2) delays a needed review and is not open, but it is not " +
      "actively deceptive. Falsifying the notes to hide the error (option 3) is " +
      "dishonest, obstructs care and learning, and is the most serious breach — LEAST " +
      "appropriate.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-0196: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0196",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-132",
    stem:
      "How appropriate is each of the following responses by Dr Adeyemi after " +
      "realising the error?",
    items: [
      "Inform the patient's current team and the patient honestly, apologise, and make sure the patient is monitored for any effects.",
      "Reflect on why the error happened and discuss it openly at the next team meeting so others can avoid the same mistake.",
      "Ask a colleague who knows about it to keep quiet, promising to be more careful in future.",
      "Decide that, since the patient seems fine, there is no need to tell anyone or document anything."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Informing the team and patient honestly, apologising, and ensuring monitoring is " +
      "exactly what candour and patient safety require — very appropriate (0). " +
      "Reflecting and sharing the learning so others avoid the error is also clearly " +
      "good practice — very appropriate (0). Asking a colleague to stay silent conceals " +
      "a patient-safety incident and pressures another professional to be dishonest — " +
      "very inappropriate (3). Deciding not to tell or document anything because the " +
      "patient 'seems fine' hides an error that still needs review — very inappropriate " +
      "(3).",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 133 — Overloaded rota and an unsafe ask                       */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-133",
    context:
      "Dr Pereira is a foundation doctor asked by a stretched rota coordinator to " +
      "cover a high-dependency unit alone overnight, performing procedures she has " +
      "never been trained to do. She feels under pressure to help the struggling team " +
      "but is worried she is not competent to provide safe care there.",
    source: SRC
  });

  /* ---- sj-0197: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0197",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-133",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate response by Dr Pereira?",
    options: [
      "Explain clearly that she is willing to help but is not trained for those procedures, and ask for appropriate senior cover or a safe alternative arrangement.",
      "Accept the shift and attempt the unfamiliar procedures as best she can, hoping nothing goes wrong because the team is desperate.",
      "Reluctantly agree to be present on the unit but quietly plan to call the on-call senior immediately for anything beyond her competence."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "Doctors must recognise the limits of their competence and not provide care they " +
      "are not trained for. Stating willingness to help while being honest about her " +
      "limits and asking for proper senior cover (option 1) protects patients and the " +
      "team — MOST appropriate. Accepting and attempting untrained procedures and " +
      "'hoping' (option 2) directly endangers patients and is the clearest breach of " +
      "working within competence — LEAST appropriate. Agreeing to be present but " +
      "planning to call seniors for anything beyond her competence (option 3) is risky " +
      "if she is the only cover, yet it keeps her within her limits by escalating, so it " +
      "sits between the two.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0198: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0198",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-133",
    stem:
      "The coordinator says there is genuinely no one else available tonight. Of the " +
      "three options below, which is the MOST appropriate and which is the LEAST " +
      "appropriate next step for Dr Pereira?",
    options: [
      "Escalate the staffing gap to the on-call consultant or site manager so a safe plan can be put in place and the risk is formally recognised.",
      "Keep her concerns to herself and just get on with it, so she is not seen as someone who refuses to be a team player.",
      "Agree to help with tasks within her competence while insisting that a suitably trained senior is contactable and that the gap is documented."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "A genuine safe-staffing gap should be escalated so those responsible can put a " +
      "safe plan in place. Escalating to the consultant or site manager (option 1) gets " +
      "the problem to people who can fix it and formally records the risk — MOST " +
      "appropriate. Staying silent to avoid seeming unhelpful (option 2) leaves patients " +
      "exposed and abandons her duty to raise concerns — LEAST appropriate. Helping " +
      "within competence while ensuring senior backup and documenting the gap (option 3) " +
      "is a reasonable interim step that keeps her within her limits, so it sits between " +
      "the two.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 134 — Interpreter needed for valid consent                    */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-134",
    context:
      "Dr Haddad needs to take consent for a procedure from a patient who speaks " +
      "very little English. The patient's teenage son is present and offers to " +
      "translate. A professional interpreter is available but would take about thirty " +
      "minutes to arrange, and the clinic is running late.",
    source: SRC
  });

  /* ---- sj-0199: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0199",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-134",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Dr Haddad to take, assuming the procedure is not " +
      "an emergency?",
    options: [
      "Wait for the professional interpreter so the patient can be given the information in a way she understands and can give valid consent.",
      "Use the teenage son to translate the key points quickly so the clinic does not fall further behind.",
      "Proceed on the basis of the patient nodding along, taking the nods as agreement even though she may not have understood."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Valid consent requires that the patient genuinely understands the information. " +
      "Waiting for a professional interpreter (option 1) ensures real understanding and " +
      "proper consent for a non-urgent procedure — MOST appropriate. Using the teenage " +
      "son (option 2) risks inaccurate translation, breaches the patient's privacy, and " +
      "places an unfair burden on a child, but the patient does at least receive some " +
      "explanation. Treating ambiguous nods as consent (option 3) means proceeding with " +
      "no real understanding at all, which is effectively acting without valid consent " +
      "— LEAST appropriate.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0200: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0200",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-134",
    stem:
      "How appropriate is each of the following actions by Dr Haddad while arranging " +
      "consent for this non-emergency procedure?",
    items: [
      "Apologise to the patient for the wait, explain through the interpreter why proper translation matters, and rebook if there is genuinely not enough time today.",
      "Use a few words of the patient's language that she knows plus simple diagrams as a stopgap, while still booking the professional interpreter before consent is finalised.",
      "Let the son translate the risks but ask him to promise to relay everything exactly, to save time.",
      "Hand the patient a consent form in English to sign now and arrange the interpreter only if she later complains."
    ],
    scale: "appropriateness",
    ratingKey: [0, 1, 2, 3],
    marks: 1,
    workedSolution:
      "Apologising, explaining the need for an interpreter, and rebooking if necessary " +
      "respects the patient and consent standards — very appropriate (0). Using a few " +
      "known words and diagrams as a stopgap while still arranging the interpreter " +
      "before consent helps communication without bypassing proper translation — " +
      "appropriate, but not ideal (1). Relying on the son to translate risks, even with " +
      "a promise, still uses an untrained child interpreter for complex information — " +
      "inappropriate, but not awful (2). Getting an English consent form signed now and " +
      "arranging translation only if she complains obtains a signature without " +
      "understanding — very inappropriate (3).",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 135 — Bullying of a colleague witnessed on the ward           */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-135",
    context:
      "Dr Novak repeatedly sees a senior surgeon humiliate a nurse in front of " +
      "patients and colleagues, shouting at her and belittling her work. The nurse " +
      "looks increasingly distressed, and other staff seem afraid to say anything " +
      "because the surgeon is powerful and influential in the hospital.",
    source: SRC
  });

  /* ---- sj-0201: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0201",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-135",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate action for Dr Novak to take?",
    options: [
      "Check that the nurse is alright, and raise the behaviour through an appropriate channel such as a supervisor, educational lead, or the hospital's concerns process.",
      "Stay out of it entirely, reasoning that challenging a powerful surgeon could damage his own career.",
      "Confront the surgeon aggressively in front of everyone and threaten to report him, to put him in his place."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "Bullying undermines teamwork and patient safety, and doctors should treat " +
      "colleagues with respect and challenge unacceptable behaviour appropriately. " +
      "Supporting the nurse and raising the behaviour through a proper channel " +
      "(option 1) is constructive and effective — MOST appropriate. Doing nothing to " +
      "protect his own career (option 2) abandons a distressed colleague and lets a " +
      "harmful culture continue, failing the duty to act — LEAST appropriate. An " +
      "aggressive public confrontation (option 3) is unprofessional and could inflame " +
      "the situation and disrupt care, but it does at least attempt to stop the " +
      "behaviour, so it sits between the two.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0202: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0202",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-135",
    stem:
      "How appropriate is each of the following responses by Dr Novak to the " +
      "surgeon's behaviour?",
    items: [
      "Speak privately to the nurse afterwards to check how she is and let her know she can be supported in raising it.",
      "Keep a factual record of the incidents he has witnessed in case it is needed when the concern is formally raised.",
      "Wait to see whether anyone more senior than him chooses to act before he does anything at all.",
      "Join in with light teasing of the nurse himself so the surgeon sees him as part of the in-group."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Checking on the nurse and supporting her to raise the issue is compassionate and " +
      "constructive — very appropriate (0). Keeping a factual record of what he " +
      "witnessed strengthens any formal concern and is sensible — very appropriate (0). " +
      "Waiting to see whether someone senior acts first delays addressing ongoing " +
      "distress and passes off his own responsibility, but it does not add to the harm " +
      "— inappropriate, but not awful (2). Joining in teasing the nurse to fit in makes " +
      "him a participant in the bullying — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0203: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0203",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-135",
    stem:
      "Dr Novak decides to raise a formal concern but worries about being identified. " +
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate course of action?",
    options: [
      "Raise the concern honestly through the proper process, giving his name and a factual account, and seek advice from his defence body or a senior mentor if he is unsure.",
      "Drop the matter because raising it might be uncomfortable and could expose who reported it.",
      "Spread the story among colleagues to build a case against the surgeon before deciding whether to report it."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Concerns about patient safety and professional behaviour should be raised " +
      "honestly and openly through the correct process. Raising it factually under his " +
      "own name and seeking advice if unsure (option 1) is the proper, fair route — " +
      "MOST appropriate. Dropping it because it is uncomfortable (option 2) leaves the " +
      "behaviour unchallenged but at least does not unfairly damage anyone behind their " +
      "back. Spreading the story among colleagues to 'build a case' (option 3) is " +
      "gossip that can unfairly prejudice a process and damage reputations outside any " +
      "fair procedure — LEAST appropriate.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* SCENARIO 136 — Capacity, confidentiality, and a worried parent         */
  /* ====================================================================== */
  DATA.scenarios.push({
    id: "sj-s-136",
    context:
      "Dr Reyes sees a competent 16-year-old who has come alone to discuss " +
      "contraception and asks that her parents not be told. After assessment Dr Reyes " +
      "judges that the young person understands the issues and is not at risk of harm. " +
      "Later that day the patient's mother telephones the surgery and asks Dr Reyes " +
      "directly what her daughter came in for.",
    source: SRC
  });

  /* ---- sj-0204: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0204",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-136",
    stem:
      "Of the three options below, which is the MOST appropriate and which is the " +
      "LEAST appropriate response by Dr Reyes to the mother's call?",
    options: [
      "Explain in general terms that he cannot share information about another person's consultation without their consent, without confirming or denying any details.",
      "Tell the mother exactly what her daughter discussed, because as a parent she has a right to know what is happening with her child.",
      "Deny that the daughter attended at all, to protect her confidentiality."
    ],
    mostIndex: 0,
    leastIndex: 1,
    marks: 1,
    workedSolution:
      "A competent young person is owed the same confidentiality as an adult. Explaining " +
      "that he cannot share another person's consultation without consent, without " +
      "confirming or denying details (option 1), protects confidentiality honestly — " +
      "MOST appropriate. Telling the mother everything (option 2) breaches the patient's " +
      "confidentiality and her trust, against the duty owed to a competent young person " +
      "— LEAST appropriate. Flatly denying she attended (option 3) protects " +
      "confidentiality but does so by lying, which is dishonest and could unravel; it is " +
      "worse than a neutral refusal but not as harmful as disclosing the content, so it " +
      "sits between the two.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- sj-0205: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0205",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-136",
    stem:
      "How appropriate is each of the following responses by Dr Reyes to the " +
      "situation with the 16-year-old and her mother?",
    items: [
      "During the consultation, encourage the young person to consider involving a parent or trusted adult, while respecting her decision if she declines.",
      "Tell the mother on the phone that, as a matter of policy, the surgery keeps all consultations confidential and he cannot discuss anyone's visit.",
      "Email the daughter's records to the mother so she can read them and decide for herself whether to be concerned.",
      "Promise the mother he will secretly watch the daughter's future appointments and report back to her."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 3, 3],
    marks: 1,
    workedSolution:
      "Encouraging the young person to involve a parent while respecting her choice if " +
      "she declines is good, supportive practice — very appropriate (0). Telling the " +
      "mother that all consultations are kept confidential as a general policy protects " +
      "the patient without disclosing anything — very appropriate (0). Emailing the " +
      "daughter's records to the mother is a serious breach of confidentiality — very " +
      "inappropriate (3). Promising to secretly monitor and report on the daughter's " +
      "appointments betrays the patient's trust and confidentiality — very " +
      "inappropriate (3).",
    difficulty: "hard",
    source: SRC
  });

  /* ---- sj-0206: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0206",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-136",
    stem:
      "Suppose that during the consultation Dr Reyes had instead judged the young " +
      "person to be at real risk of serious harm. Of the three options below, which is " +
      "the MOST appropriate and which is the LEAST appropriate action?",
    options: [
      "Explain to the young person why he is worried, tell her he may need to share information to keep her safe, and involve the appropriate safeguarding lead.",
      "Do nothing differently and keep everything confidential regardless, because she asked him not to tell anyone.",
      "Immediately phone the mother with the full details without telling the young person he is going to do so."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Confidentiality is important but not absolute: it can be overridden to protect a " +
      "young person from serious harm, ideally with their knowledge and through the " +
      "right safeguarding route. Explaining his worry, being honest that he may need to " +
      "share information, and involving the safeguarding lead (option 1) protects her " +
      "appropriately — MOST appropriate. Keeping everything confidential despite a real " +
      "risk of serious harm (option 2) wrongly treats confidentiality as absolute and " +
      "leaves her in danger, but it does not itself disclose her information " +
      "inappropriately. Phoning the mother with full details and without telling the " +
      "patient (option 3) discloses confidential information in an uncontrolled way and " +
      "destroys her trust without due process — LEAST appropriate.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- sj-0207: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0207",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-125",
    stem:
      "Returning to Dr Okafor and the suspected ten-fold overdose: before the dose is " +
      "due, how appropriate is each of the following considerations in guiding what " +
      "she does next?",
    items: [
      "Whether the dose could seriously harm the patient if it is given as written.",
      "Whether she can reach a senior quickly to confirm or correct the prescription.",
      "Whether questioning the prescription might irritate the consultant who wrote it.",
      "Whether raising the issue could make her look inexperienced in front of the team."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Whether the dose could seriously harm the patient is the central safety " +
      "question and a very appropriate thing to weigh (0). Whether she can reach a " +
      "senior quickly to confirm or correct it directly shapes the safest next step and " +
      "is also very appropriate (0). Worrying about irritating the consultant is a minor " +
      "consideration that should not stop her acting on a safety concern — inappropriate, " +
      "but not awful, to give it weight (2). Worrying about looking inexperienced is a " +
      "self-protective concern that should carry no weight against patient safety — a " +
      "very inappropriate basis for her decision (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0208: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0208",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-128",
    stem:
      "Returning to Dr Singh and the grateful family: after she has declined the cash, " +
      "the family leaves the envelope on her desk and walks off. Of the three options " +
      "below, which is the MOST appropriate and which is the LEAST appropriate next " +
      "step?",
    options: [
      "Hand the envelope to a senior or the appropriate administrative office, explaining what happened so it can be returned or dealt with transparently.",
      "Leave the envelope in an unlocked drawer and decide what to do about it some other time.",
      "Keep the cash since the family insisted, and say nothing further about it."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Handling an unwanted cash gift transparently keeps Dr Singh's probity intact. " +
      "Passing the envelope to a senior or administrative office with an explanation " +
      "(option 1) deals with it openly and properly — MOST appropriate. Leaving the cash " +
      "in an unlocked drawer to deal with later (option 2) is careless and unresolved, " +
      "but she has not taken the money for herself. Keeping the cash and staying silent " +
      "(option 3) is exactly the non-transparent personal benefit she should avoid — " +
      "LEAST appropriate.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0209: appropriateness ---------------------------------------- */
  DATA.questions.push({
    id: "sj-0209",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-133",
    stem:
      "Returning to Dr Pereira and the request to cover the high-dependency unit: how " +
      "appropriate is each of the following considerations in deciding what to do?",
    items: [
      "Whether patients on the unit would be safe with the level of supervision actually available to her.",
      "Whether suitably trained senior help can be reached quickly if a patient deteriorates.",
      "Whether refusing might mean she is seen as unwilling to help the team out.",
      "Whether agreeing without question would help her avoid an awkward conversation tonight."
    ],
    scale: "appropriateness",
    ratingKey: [0, 0, 2, 3],
    marks: 1,
    workedSolution:
      "Whether patients would actually be safe given the supervision available is the " +
      "core question and a very appropriate thing to weigh (0). Whether trained senior " +
      "help can be reached quickly directly affects patient safety and is also very " +
      "appropriate (0). Worry about being seen as unwilling to help is a minor " +
      "consideration that should not override safety — inappropriate, but not awful, to " +
      "let it weigh (2). Agreeing without question just to dodge an awkward conversation " +
      "puts her own comfort above patient safety — a very inappropriate basis for the " +
      "decision (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-0210: mostLeast ---------------------------------------------- */
  DATA.questions.push({
    id: "sj-0210",
    section: "SJ",
    type: "sjMostLeast",
    interaction: "mostLeast",
    scenarioId: "sj-s-132",
    stem:
      "Returning to Dr Adeyemi's fluid-charting error: when she speaks to the patient " +
      "about what happened, which of the three approaches below is the MOST appropriate " +
      "and which is the LEAST appropriate?",
    options: [
      "Explain honestly and in plain language what went wrong, apologise, set out what is being done to check he is safe, and answer his questions.",
      "Give a vague account that something 'might not have been quite right' without making clear that an error occurred.",
      "Tell the patient that the overnight team is entirely to blame for the mistake, to keep his confidence in her."
    ],
    mostIndex: 0,
    leastIndex: 2,
    marks: 1,
    workedSolution:
      "Being open and honest when something goes wrong means giving a clear account, " +
      "apologising, and explaining what is being done. A plain, honest explanation with " +
      "an apology and a safety plan (option 1) fulfils the duty of candour — MOST " +
      "appropriate. A vague account that hides that an error occurred (option 2) is " +
      "evasive and falls short of true candour, but it is not an active falsehood about " +
      "who was responsible. Blaming the overnight team for her own error (option 3) is " +
      "dishonest and unfairly shifts responsibility onto colleagues — LEAST " +
      "appropriate.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
