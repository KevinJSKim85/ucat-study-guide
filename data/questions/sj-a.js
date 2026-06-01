/*
 * sj-a.js — Situational Judgement APPROPRIATENESS items (authored set A).
 *
 * Original practice written to the UCAT 2026 SJ format. This ONE file is
 * self-contained: it pushes its scenarios into window.UCAT_DATA.scenarios AND
 * its items into window.UCAT_DATA.questions, mirroring the seed shapes in
 * data/scenarios/sj-scenarios.js and data/questions/sj.js.
 *
 * Scope: ~12 scenarios (sj-s-101..sj-s-112), ~3-4 items each (~40 items,
 * sj-0101..sj-0140). Every item is type "sjAppropriate", interaction
 * "ratingScale", scale "appropriateness", marks 1, with an `items` array of
 * candidate actions and a parallel `ratingKey` (one index 0..3 per action).
 *
 * Fixed appropriateness scale wording/indexing (data/SCHEMA.md §4.2):
 *   0 = "A very appropriate thing to do"
 *   1 = "Appropriate, but not ideal"
 *   2 = "Inappropriate, but not awful"
 *   3 = "A very inappropriate thing to do"
 *
 * All ratings are grounded in GMC Good Medical Practice: patient safety and
 * honesty come first; act within your competence; escalate concerns to a
 * supervisor rather than ignoring them or jumping to extreme/public actions;
 * never breach confidentiality or be dishonest. Each scenario carries a spread
 * of clearly appropriate and clearly inappropriate actions.
 *
 * Loads AFTER loader.js (the loader is idempotent and creates both buckets).
 * source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into window.UCAT_DATA.{scenarios,questions}.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] sj-a.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ===================================================================== *
   * SCENARIOS (sj-s-101 .. sj-s-112)
   * ===================================================================== */

  DATA.scenarios.push({
    id: "sj-s-101",
    context:
      "Maya is a first-year medical student on her first ward placement. A " +
      "patient she has been chatting with asks her, \"Am I going to be alright? " +
      "Nobody has told me what my scan showed.\" Maya has overheard part of the " +
      "consultant's discussion but does not fully understand the results and is " +
      "not responsible for the patient's care.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-102",
    context:
      "Tom is a second-year dental student. While taking a patient's history for " +
      "a routine check-up under supervision, he realises he forgot to ask about " +
      "the patient's current medications, and he has already recorded \"no " +
      "relevant medical history\" in the notes. His supervising dentist is about " +
      "to begin treatment.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-103",
    context:
      "Aisha is a first-year medical student on placement. In the hospital " +
      "canteen she sees a fellow student loudly describing a named patient's " +
      "unusual presentation to friends, and laughing about it. People at " +
      "neighbouring tables can clearly hear the patient's name and details.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-104",
    context:
      "Ben is a newly started healthcare assistant on a busy ward. A nurse asks " +
      "him to take blood from a patient. Ben has watched the procedure several " +
      "times but has never been trained or signed off to perform venepuncture, " +
      "and there is no one free to supervise him at that moment.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-105",
    context:
      "Priya is a first-year medical student. She notices that a junior doctor she " +
      "respects appears to smell of alcohol at the start of an early shift and is " +
      "unsteady on her feet while preparing to see patients. Priya is unsure " +
      "whether she is mistaken.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-106",
    context:
      "Daniel is a second-year medical student assisting in a clinic. A patient " +
      "is asked to sign a consent form for a procedure, but when the patient " +
      "speaks to Daniel afterwards it is clear the patient does not understand " +
      "what the procedure involves or why it is being done. The doctor who took " +
      "consent has moved on to the next room.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-107",
    context:
      "Sophie is a first-year medical student. A patient she helped care for " +
      "sends her a friend request on social media and messages to thank her, " +
      "asking if they can \"keep in touch\" and whether Sophie can answer some " +
      "medical questions for her directly from now on.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-108",
    context:
      "Omar is a second-year dental student. During a procedure he is observing, " +
      "he believes the supervising clinician is about to treat the wrong tooth, " +
      "as it does not match the tooth he saw marked in the treatment plan. The " +
      "clinician is experienced and Omar is only a student.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-109",
    context:
      "Lucy is a first-year medical student on placement. She is running late and " +
      "is asked by a tired registrar to quickly fetch a set of patient notes from " +
      "another ward. When she returns, she realises she accidentally picked up the " +
      "notes for the wrong patient, who has a very similar name.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-110",
    context:
      "Raj is a first-year medical student working in a small group on an assessed " +
      "case presentation. One group member, James, has done none of the agreed " +
      "work and asks Raj to add his name to the submission and tell the tutor that " +
      "James contributed equally. The deadline is tomorrow.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-111",
    context:
      "Hannah is a first-year medical student observing in a GP surgery. She " +
      "recognises the next patient on the list as a close family friend. The " +
      "patient does not yet know that Hannah is sitting in with the GP today.",
    source: SRC
  });

  DATA.scenarios.push({
    id: "sj-s-112",
    context:
      "Noah is a second-year medical student on a ward round. He genuinely does " +
      "not understand the reasoning behind a treatment decision the consultant has " +
      "just made, and he is worried it might be a mistake, though he accepts he " +
      "may simply be missing something as a student. The team is moving on to the " +
      "next patient.",
    source: SRC
  });

  /* ===================================================================== *
   * ITEMS (sj-0101 .. sj-0140) — all sjAppropriate / ratingScale
   * Scale: 0 very appropriate, 1 appropriate-not-ideal,
   *        2 inappropriate-not-awful, 3 very inappropriate.
   * ===================================================================== */

  /* ---- sj-s-101: honesty / working within competence ------------------- */
  DATA.questions.push({
    id: "sj-0101",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-101",
    stem:
      "How appropriate is each of the following responses by Maya to the " +
      "patient's question about the scan?",
    items: [
      "Explain honestly that she is a first-year student and not able to interpret the scan, and offer to ask a member of the clinical team to come and speak with the patient.",
      "Reassure the patient confidently that \"everything looks fine\" based on what she overheard.",
      "Tell the patient she does not know the result herself but will make sure the team knows he has questions, and stay with him for a moment.",
      "Tell the patient she is not allowed to talk to him about anything and walk away without explanation."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Being honest about her limits and getting a competent team member is the " +
      "ideal response — very appropriate (0). Falsely reassuring the patient about " +
      "results she does not understand is dishonest and potentially unsafe — very " +
      "inappropriate (3). Acknowledging she cannot give the result but promising to " +
      "alert the team, while staying with the patient, is honest, kind and within " +
      "her competence — very appropriate (0). Refusing to engage and walking off " +
      "abruptly is unkind and unhelpful, though it does at least avoid giving wrong " +
      "information — inappropriate, but not awful (2).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0102",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-101",
    stem:
      "Later, Maya wants to make sure the patient's concern is acted on. How " +
      "appropriate is each of the following actions?",
    items: [
      "Find the nurse or doctor looking after the patient and let them know he is anxious and has not had his results explained.",
      "Look up the patient's scan report on the computer herself and read it out to him so he is not left waiting.",
      "Decide it is not her place to do anything and forget about it.",
      "Mention to the supervising clinician that the patient would value having his results explained when they have time."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 2, 0],
    marks: 1,
    workedSolution:
      "Telling the responsible nurse or doctor is exactly the right escalation — very " +
      "appropriate (0). Accessing and reading out the report herself goes beyond her " +
      "competence and risks giving wrong or distressing information — very " +
      "inappropriate (3). Simply forgetting a worried patient's unmet need is a " +
      "failure of basic care, though she has caused no active harm — inappropriate, " +
      "but not awful (2). Flagging it to the supervising clinician is appropriate and " +
      "ensures the right person follows up — very appropriate (0).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0103",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-101",
    stem:
      "How appropriate is each of the following as a way for Maya to handle her " +
      "own uncertainty in this situation?",
    items: [
      "Ask her clinical supervisor afterwards how students should respond when patients ask about results they cannot interpret.",
      "Guess at what the scan probably showed so she sounds knowledgeable next time a patient asks.",
      "Reflect on the encounter and read around the topic so she understands it better for her own learning.",
      "Promise the patient she will personally come back later with his full results."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 1, 3],
    marks: 1,
    workedSolution:
      "Asking her supervisor how to handle such moments is exactly how a student " +
      "should learn — very appropriate (0). Guessing at results to appear " +
      "knowledgeable risks serious misinformation and is dishonest — very " +
      "inappropriate (3). Private reading to deepen her understanding is good, though " +
      "it does not address the patient's immediate need so it is helpful but not the " +
      "priority — appropriate, but not ideal (1). Promising to return with results " +
      "she is not permitted to disclose sets up a false expectation and oversteps her " +
      "role — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-102: probity / accurate records / patient safety ----------- */
  DATA.questions.push({
    id: "sj-0104",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-102",
    stem:
      "How appropriate is each of the following responses by Tom on realising he " +
      "has not asked about the patient's medications?",
    items: [
      "Immediately tell the supervising dentist before treatment starts that he missed the medication history and needs to ask the patient now.",
      "Say nothing and hope the missing medications are not important.",
      "Go back to the patient, ask about current medications, and correct the record before treatment begins.",
      "Quietly change the note to look complete without actually asking the patient."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Telling the supervisor before treatment starts puts patient safety first — very " +
      "appropriate (0). Staying silent and hoping leaves a real risk of a drug " +
      "interaction or contraindication unaddressed — very inappropriate (3). Going " +
      "back, asking, and correcting the record is honest and safe — very appropriate " +
      "(0). Falsifying the note to look complete without asking is dishonest and " +
      "dangerous — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0105",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-102",
    stem:
      "When Tom corrects the patient's record, how appropriate is each of the " +
      "following ways of doing so?",
    items: [
      "Update the medical history accurately and note that it was amended, so the record is honest and clear.",
      "Delete the original entry so that no one can see he made a mistake.",
      "Add the medication information and let the supervising dentist know the history is now complete.",
      "Leave the incorrect \"no relevant medical history\" entry in place but tell the dentist verbally instead."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Amending the record accurately and transparently is exactly how clinical " +
      "records should be corrected — very appropriate (0). Deleting the original to " +
      "hide an error undermines the integrity of the record and is dishonest — very " +
      "inappropriate (3). Adding the information and informing the supervisor is " +
      "appropriate and safe — very appropriate (0). Relying only on a verbal handover " +
      "while leaving a known-wrong written entry risks the error persisting in the " +
      "notes, though he has at least flagged it — inappropriate, but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0106",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-102",
    stem:
      "How important... is not asked here. Instead: how appropriate is each of " +
      "the following attitudes for Tom to take away from this incident?",
    items: [
      "Recognise that taking a thorough history is a safety task and build a habit of double-checking medications.",
      "Conclude that small omissions do not matter as long as the treatment seems to go fine.",
      "Ask his supervisor for feedback on how to take histories more reliably.",
      "Decide to stop recording medical histories at all because they are stressful to get right."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Treating history-taking as a safety task and building a checking habit is " +
      "exactly the right lesson — very appropriate (0). Concluding that omissions do " +
      "not matter when nothing visibly went wrong is a dangerous attitude — very " +
      "inappropriate (3). Asking for feedback to improve is a constructive, " +
      "professional response — very appropriate (0). Abandoning history-taking " +
      "because it is hard would remove an essential safety step and is not an option " +
      "open to a clinician — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-s-103: confidentiality / raising concerns about a peer ------- */
  DATA.questions.push({
    id: "sj-0107",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-103",
    stem:
      "How appropriate is each of the following immediate responses by Aisha to " +
      "the student discussing a named patient in the canteen?",
    items: [
      "Quietly take the student aside and remind them that they can be overheard and should not discuss identifiable patients in public.",
      "Join in and add details she remembers about the same patient.",
      "Say nothing in the moment but reflect on whether to raise it appropriately afterwards.",
      "Film the student on her phone so she has evidence of the breach."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 1, 3],
    marks: 1,
    workedSolution:
      "Discreetly reminding the peer to stop is a proportionate, immediate way to " +
      "protect confidentiality — very appropriate (0). Joining in compounds the same " +
      "breach — very inappropriate (3). Saying nothing in the moment but considering " +
      "how to raise it later is acceptable but misses the chance to stop the ongoing " +
      "breach — appropriate, but not ideal (1). Filming a colleague creates a further " +
      "uncontrolled recording involving the patient and is a disproportionate, " +
      "covert act — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0108",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-103",
    stem:
      "The student dismisses Aisha's concern and keeps talking. How appropriate " +
      "is each of the following next steps?",
    items: [
      "Raise the matter with a member of staff or her placement supervisor so it can be addressed properly.",
      "Post about the incident on social media to warn others how unprofessional the student was.",
      "Speak to the student again later, privately, to explain why she was worried about confidentiality.",
      "Decide that because the student ignored her, there is nothing more she can or should do."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Escalating to a supervisor when an informal reminder fails is the correct, " +
      "proportionate route — very appropriate (0). Posting about it on social media " +
      "would itself risk spreading patient details and publicly shame a colleague — " +
      "very inappropriate (3). Following up privately to explain her concern is a " +
      "constructive, collegial step — very appropriate (0). Giving up because the " +
      "first attempt failed leaves a confidentiality breach unaddressed, though she " +
      "did try once — inappropriate, but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0109",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-103",
    stem:
      "That evening Aisha tells a friend about her day. How appropriate is each " +
      "of the following?",
    items: [
      "Describe that she was uncomfortable seeing a patient discussed in public, without naming or identifying the patient.",
      "Repeat the patient's name and case details to her friend because the friend is not on the course.",
      "Discuss her own feelings and what she should have done, keeping all patient identifiers out of it.",
      "Post the patient's unusual case anonymously in a private student group chat \"because no names are used.\""
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Talking about her discomfort without identifying the patient respects " +
      "confidentiality — very appropriate (0). Repeating the name and details to " +
      "someone outside the team is itself a breach, regardless of who they are — very " +
      "inappropriate (3). Reflecting on her own feelings and actions with no " +
      "identifiers is fine — very appropriate (0). Sharing an \"unusual\" case in a " +
      "group chat can still identify a patient even without a name, so it is risky " +
      "and ill-advised, though her stated intent was to anonymise — inappropriate, " +
      "but not awful (2).",
    difficulty: "hard",
    source: SRC
  });

  /* ---- sj-s-104: working within competence / accepting limits --------- */
  DATA.questions.push({
    id: "sj-0110",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-104",
    stem:
      "How appropriate is each of the following responses by Ben when asked to " +
      "take blood he has not been trained to take?",
    items: [
      "Explain to the nurse that he has not been trained or signed off in venepuncture and so cannot do it safely yet.",
      "Attempt the procedure anyway because he has watched it several times and does not want to seem unhelpful.",
      "Offer to help in other ways and ask whether a trained colleague can take the blood or supervise him.",
      "Tell the nurse he will do it, then quietly skip it and hope no one notices the blood was not taken."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Honestly stating that he is not trained and declining keeps the patient safe " +
      "and works within his competence — very appropriate (0). Attempting an " +
      "untrained, unsupervised invasive procedure to avoid seeming unhelpful risks " +
      "harm — very inappropriate (3). Offering alternative help and asking for a " +
      "trained colleague is constructive and safe — very appropriate (0). Agreeing " +
      "and then silently not doing it could mean a needed sample is missed and is " +
      "dishonest — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0111",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-104",
    stem:
      "The nurse is busy and says, \"Just give it a go, everyone has to learn.\" " +
      "How appropriate is each of the following responses?",
    items: [
      "Politely repeat that he is willing to learn but needs proper training and direct supervision before performing venepuncture.",
      "Give in to the pressure and perform the procedure unsupervised.",
      "Ask the nurse to arrange for him to be taught and supervised properly another time so he can be signed off.",
      "Complain loudly on the ward that the nurse is trying to make him do something dangerous."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Calmly holding his position while showing willingness to learn under " +
      "supervision is exactly right — very appropriate (0). Caving to pressure and " +
      "acting unsupervised abandons patient safety — very inappropriate (3). Asking " +
      "to be taught and signed off properly is constructive and professional — very " +
      "appropriate (0). Making a loud public complaint is unprofessional and " +
      "escalates conflict unnecessarily, even though his underlying refusal is " +
      "correct — inappropriate, but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0112",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-104",
    stem:
      "How appropriate is each of the following as a longer-term response for Ben " +
      "after this shift?",
    items: [
      "Arrange the required training and assessment so he becomes competent to take blood safely.",
      "Avoid the nurse permanently and refuse to help her with anything in future.",
      "Discuss with his line manager how to handle being asked to work beyond his training.",
      "Decide to perform venepuncture next time without training, having now seen it once more."
    ],
    scale: "appropriateness",
    ratingKey: [0, 2, 0, 3],
    marks: 1,
    workedSolution:
      "Getting properly trained and assessed is the constructive way to close the " +
      "gap — very appropriate (0). Permanently avoiding and refusing to help a " +
      "colleague is an overreaction that harms teamwork, though it is not unsafe — " +
      "inappropriate, but not awful (2). Discussing with his manager how to handle " +
      "such requests is sensible and professional — very appropriate (0). Deciding to " +
      "perform the procedure untrained next time repeats the original unsafe error — " +
      "very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-105: patient safety / raising concerns about a colleague --- */
  DATA.questions.push({
    id: "sj-0113",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-105",
    stem:
      "How appropriate is each of the following responses by Priya to her concern " +
      "that the doctor may be unfit to work?",
    items: [
      "Raise her concern promptly and discreetly with a senior member of staff, such as the consultant or nurse in charge.",
      "Ignore it because she is only a student and might be mistaken.",
      "Confront the doctor loudly in front of patients and accuse her of being drunk.",
      "Note the specific things she observed and share them honestly with a supervisor, acknowledging she is not certain."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 0],
    marks: 1,
    workedSolution:
      "Raising a patient-safety concern promptly and discreetly with a senior is " +
      "exactly what GMC guidance expects, even from a student — very appropriate (0). " +
      "Ignoring a possible risk to patients because she is junior or unsure is a " +
      "failure to act on patient safety — very inappropriate (3). Publicly accusing " +
      "the doctor humiliates her, may be wrong, and disrupts care — very " +
      "inappropriate (3). Reporting specific observations honestly while admitting " +
      "uncertainty lets a senior assess fitness to practise safely — very " +
      "appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0114",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-105",
    stem:
      "Priya worries she might be wrong and damage the doctor's reputation. How " +
      "appropriate is each of the following considerations as a basis for her " +
      "decision?",
    items: [
      "Putting the safety of patients who might be treated by an impaired doctor first.",
      "Staying silent mainly to avoid any awkwardness for herself.",
      "Raising the concern factually and without judgement, so that it can be looked into fairly.",
      "Deciding not to report it because the doctor is usually excellent and well liked."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Prioritising the safety of patients who could be harmed is the correct basis " +
      "for acting — very appropriate (0). Staying silent just to avoid personal " +
      "awkwardness places her comfort above patient safety — very inappropriate (3). " +
      "Raising it factually and without judgement allows a fair investigation while " +
      "protecting patients — very appropriate (0). A colleague's usual excellence or " +
      "popularity does not remove the risk on this occasion, so using it as a reason " +
      "not to report is wrong — very inappropriate (3).",
    difficulty: "hard",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0115",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-105",
    stem:
      "Before Priya can speak to anyone, the doctor heads towards a patient's " +
      "bay. How appropriate is each of the following immediate actions?",
    items: [
      "Quickly alert the nurse in charge so a senior can step in before any patient is seen.",
      "Do nothing and watch to see whether the doctor makes a mistake.",
      "Physically block the doctor from entering the bay herself.",
      "Find any available senior staff member straight away and explain her concern."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 2, 0],
    marks: 1,
    workedSolution:
      "Alerting the nurse in charge so a senior can intervene before a patient is " +
      "seen protects patients immediately — very appropriate (0). Waiting to see if a " +
      "mistake happens gambles with patient safety — very inappropriate (3). " +
      "Physically blocking the doctor herself is confrontational and beyond a " +
      "student's role, though it is at least aimed at preventing harm — " +
      "inappropriate, but not awful (2). Finding any available senior straight away " +
      "to raise the concern is appropriate and urgent — very appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-106: consent / patient understanding ----------------------- */
  DATA.questions.push({
    id: "sj-0116",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-106",
    stem:
      "How appropriate is each of the following responses by Daniel when he " +
      "realises the patient does not understand the procedure they have just " +
      "consented to?",
    items: [
      "Let the doctor know that the patient seems not to understand the procedure, so consent can be revisited before anything proceeds.",
      "Say nothing because the form is already signed and it is not his job.",
      "Reassure the patient that signing the form means everything will be fine and they need not worry.",
      "Gently encourage the patient to ask the doctor their questions and offer to help arrange that."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 0],
    marks: 1,
    workedSolution:
      "Flagging to the doctor that the patient does not understand allows valid " +
      "consent to be obtained — very appropriate (0). Staying silent because the form " +
      "is signed ignores that a signature without understanding is not valid consent " +
      "— very inappropriate (3). Telling the patient not to worry papers over the " +
      "consent problem and is misleading — very inappropriate (3). Encouraging and " +
      "helping the patient put their questions to the doctor supports genuine, " +
      "informed consent — very appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0117",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-106",
    stem:
      "The patient asks Daniel directly to explain what the procedure involves. " +
      "How appropriate is each of the following?",
    items: [
      "Explain that the doctor is best placed to go through the details and offer to fetch them so the patient gets accurate information.",
      "Attempt a full explanation of the risks and benefits himself, beyond his knowledge, to save the patient waiting.",
      "Share what he reliably knows in plain terms and make clear the doctor will confirm the details and answer questions.",
      "Tell the patient he is not allowed to say anything at all and leave the room."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 1, 2],
    marks: 1,
    workedSolution:
      "Directing the patient to the doctor and fetching them ensures accurate " +
      "information for consent — very appropriate (0). Attempting a full risk and " +
      "benefit explanation beyond his knowledge could mislead the patient — very " +
      "inappropriate (3). Sharing only what he reliably knows while making clear the " +
      "doctor will confirm everything is reasonable but still leaves the formal " +
      "consent discussion to be done — appropriate, but not ideal (1). Refusing to " +
      "say anything and leaving abruptly is unhelpful and dismissive, though it " +
      "avoids giving wrong information — inappropriate, but not awful (2).",
    difficulty: "hard",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0118",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-106",
    stem:
      "How appropriate is each of the following as a principle guiding Daniel's " +
      "actions about consent?",
    items: [
      "Valid consent requires the patient to understand what they are agreeing to, not just to have signed a form.",
      "Once a form is signed, the consent process is complete regardless of understanding.",
      "It is reasonable to make sure the responsible doctor knows when a patient appears confused about consent.",
      "A student can authorise a procedure on the patient's behalf if the doctor is busy."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Recognising that valid consent rests on understanding, not just a signature, " +
      "is the core principle — very appropriate (0). Treating a signature alone as " +
      "complete consent is wrong and unsafe — very inappropriate (3). Ensuring the " +
      "responsible doctor knows a patient seems confused is appropriate — very " +
      "appropriate (0). A student authorising a procedure is far outside their role " +
      "and not lawful consent — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-107: professional boundaries / social media ---------------- */
  DATA.questions.push({
    id: "sj-0119",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-107",
    stem:
      "How appropriate is each of the following responses by Sophie to the " +
      "patient's friend request and messages?",
    items: [
      "Politely decline the request, explaining that professional boundaries mean she cannot connect with patients on personal social media.",
      "Accept the request and begin giving the patient medical advice through private messages.",
      "Not respond to the friend request and keep their relationship within the clinical setting.",
      "Accept the request but tell the patient she will not discuss anything medical online."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Kindly declining and explaining professional boundaries is exactly right — " +
      "very appropriate (0). Accepting and giving medical advice via private message " +
      "crosses boundaries and risks unsafe, undocumented advice — very inappropriate " +
      "(3). Simply not accepting the request and keeping things professional is " +
      "appropriate — very appropriate (0). Accepting the personal connection while " +
      "promising not to discuss anything medical still blurs the professional " +
      "boundary, though her intent is to limit it — inappropriate, but not awful (2).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0120",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-107",
    stem:
      "The patient messages again asking Sophie for advice about new symptoms. " +
      "How appropriate is each of the following replies?",
    items: [
      "Advise the patient kindly to contact their GP or the appropriate clinical service about the new symptoms.",
      "Offer a diagnosis and treatment suggestion based on the messages to be helpful.",
      "Ignore the message entirely and block the patient without any explanation.",
      "Explain that she cannot give medical advice this way and signpost where the patient can get proper help."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 2, 0],
    marks: 1,
    workedSolution:
      "Directing the patient to their GP or the right service is safe and " +
      "appropriate — very appropriate (0). Offering a diagnosis and treatment over " +
      "private messages is unsafe and outside any proper clinical process — very " +
      "inappropriate (3). Blocking the patient with no explanation is abrupt and " +
      "could leave them feeling abandoned, though it does avoid giving advice — " +
      "inappropriate, but not awful (2). Explaining she cannot advise this way and " +
      "signposting proper help is both kind and correct — very appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0121",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-107",
    stem:
      "How appropriate is each of the following things for Sophie to do on her " +
      "own social media in light of this?",
    items: [
      "Review her privacy settings and keep her professional and personal online presence clearly separated.",
      "Post a funny, identifiable story about the patient's thank-you message for her followers.",
      "Avoid posting anything that could identify patients or breach their confidentiality.",
      "Publicly name the patient in a post praising how grateful they were."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Reviewing privacy settings and separating professional from personal life " +
      "online is sensible professionalism — very appropriate (0). Posting an " +
      "identifiable story about the patient breaches confidentiality — very " +
      "inappropriate (3). Avoiding anything that could identify a patient is exactly " +
      "the right standard — very appropriate (0). Naming the patient publicly, even " +
      "in praise, is a clear confidentiality breach — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-s-108: patient safety / speaking up across hierarchy --------- */
  DATA.questions.push({
    id: "sj-0122",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-108",
    stem:
      "How appropriate is each of the following responses by Omar when he thinks " +
      "the wrong tooth is about to be treated?",
    items: [
      "Speak up immediately and politely, saying he thought a different tooth was marked in the plan, so it can be checked before treatment.",
      "Stay quiet because the clinician is experienced and Omar is only a student.",
      "Wait until after the procedure and then mention that he thought it was the wrong tooth.",
      "Ask the clinician to pause and confirm the tooth against the treatment plan before continuing."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 0],
    marks: 1,
    workedSolution:
      "Speaking up at once, politely, so the tooth can be checked may prevent serious " +
      "harm and is exactly what a safety culture requires — very appropriate (0). " +
      "Staying quiet because of hierarchy could allow irreversible wrong-site " +
      "treatment — very inappropriate (3). Waiting until after the procedure is far " +
      "too late to prevent the error — very inappropriate (3). Asking for a brief " +
      "pause to confirm against the plan is a clear, safe way to raise the concern — " +
      "very appropriate (0).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0123",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-108",
    stem:
      "The clinician says the plan was updated and the tooth is correct. How " +
      "appropriate is each of the following responses by Omar?",
    items: [
      "Accept the explanation, satisfied the tooth has been confirmed, and thank the clinician for checking.",
      "Loudly insist the clinician is wrong and refuse to let the procedure continue.",
      "Ask a brief clarifying question if he is still genuinely unsure, then defer to the confirmed plan.",
      "Storm out of the room because he feels embarrassed for having spoken up."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Accepting a reasonable explanation once the tooth is confirmed is sensible — " +
      "very appropriate (0). Loudly insisting he is right and obstructing care, after " +
      "the concern has been addressed, is disruptive and disproportionate — very " +
      "inappropriate (3). Asking one more clarifying question if still genuinely " +
      "unsure, then deferring, is reasonable — very appropriate (0). Storming out " +
      "from embarrassment is unprofessional and abandons his role, though it harms no " +
      "patient directly — inappropriate, but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0124",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-108",
    stem:
      "How appropriate is each of the following lessons for Omar to take from " +
      "raising a safety concern as a student?",
    items: [
      "Anyone in the team, including a student, should feel able to flag a possible patient-safety problem.",
      "Students should never question a senior clinician, even about safety.",
      "Raising a concern respectfully and being willing to be reassured are both part of good teamwork.",
      "It is better to let errors happen than to risk looking foolish by speaking up."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Believing that anyone, including a student, can flag a safety problem is the " +
      "essence of a safe team — very appropriate (0). Holding that students must " +
      "never question seniors about safety is directly contrary to patient safety — " +
      "very inappropriate (3). Combining respectful challenge with openness to " +
      "reassurance is exactly the right balance — very appropriate (0). Preferring to " +
      "let errors happen rather than risk embarrassment puts ego above patients — " +
      "very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  /* ---- sj-s-109: honesty about own error / patient safety -------------- */
  DATA.questions.push({
    id: "sj-0125",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-109",
    stem:
      "How appropriate is each of the following responses by Lucy when she " +
      "realises she has brought the wrong patient's notes?",
    items: [
      "Tell the registrar straight away that she fetched the wrong notes so the correct ones can be obtained.",
      "Hand over the wrong notes without saying anything and hope the mix-up is not noticed.",
      "Return the wrong notes to the correct ward and bring back the right patient's notes.",
      "Quietly alter the name on the notes so they appear to be the right patient's."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Telling the registrar immediately so the correct notes are used prevents a " +
      "potentially dangerous mix-up — very appropriate (0). Handing over the wrong " +
      "notes silently risks decisions being made on another patient's record — very " +
      "inappropriate (3). Returning the wrong notes and fetching the right ones fixes " +
      "the error properly — very appropriate (0). Altering the name on the notes is " +
      "dishonest and creates a dangerous, falsified record — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0126",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-109",
    stem:
      "The registrar is irritable and very busy. How appropriate is each of the " +
      "following ways for Lucy to handle telling him about the mistake?",
    items: [
      "Briefly and clearly state the error and what she will do to put it right, despite his mood.",
      "Avoid telling him because he seems annoyed, and leave the wrong notes on the desk.",
      "Apologise for the mistake, confirm the correct notes are needed, and offer to fetch them now.",
      "Blame the ward staff for giving her the wrong notes to avoid getting into trouble herself."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Stating the error clearly and what she will do to fix it, regardless of his " +
      "mood, keeps patient care safe — very appropriate (0). Avoiding telling him " +
      "because he seems annoyed leaves a dangerous error in place — very " +
      "inappropriate (3). A brief apology with an offer to fetch the correct notes is " +
      "honest and constructive — very appropriate (0). Falsely blaming ward staff to " +
      "protect herself is dishonest — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0127",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-109",
    stem:
      "How appropriate is each of the following attitudes for Lucy towards her " +
      "mistake afterwards?",
    items: [
      "Accept that honestly owning and correcting an error is part of safe, professional practice.",
      "Decide that admitting mistakes makes her look incompetent, so she should hide them in future.",
      "Think about how to check patient identity more carefully when fetching notes next time.",
      "Conclude that because nothing went wrong this time, the mix-up did not matter at all."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Accepting that owning and fixing errors honestly is part of safe practice is " +
      "the right attitude — very appropriate (0). Resolving to hide future mistakes " +
      "is dangerous and dishonest — very inappropriate (3). Planning to check patient " +
      "identity more carefully is constructive learning — very appropriate (0). " +
      "Concluding the mix-up did not matter because it was caught in time downplays a " +
      "real safety risk, though she did correct it — inappropriate, but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-110: probity / academic honesty / teamwork ----------------- */
  DATA.questions.push({
    id: "sj-0128",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-110",
    stem:
      "How appropriate is each of the following responses by Raj to James's " +
      "request to be credited for work he did not do?",
    items: [
      "Decline to misrepresent James's contribution to the tutor, explaining he cannot be dishonest about who did the work.",
      "Agree to tell the tutor James contributed equally so as not to cause conflict.",
      "Encourage James to do a fair share of the remaining work before the deadline.",
      "Add James's name and write a false account of his contribution in the submission."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Refusing to misrepresent the contribution keeps Raj honest and protects " +
      "academic integrity — very appropriate (0). Agreeing to lie to the tutor to " +
      "avoid conflict is dishonest — very inappropriate (3). Encouraging James to do " +
      "a fair share is a constructive way to resolve it — very appropriate (0). " +
      "Writing a false account of his contribution is plain dishonesty — very " +
      "inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0129",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-110",
    stem:
      "James still refuses to contribute and presses Raj to cover for him. How " +
      "appropriate is each of the following next steps?",
    items: [
      "Speak to the tutor honestly about how the work was actually divided if asked, without exaggerating James's failings.",
      "Submit the work and secretly sabotage James's part to punish him.",
      "Suggest to James that they raise the workload problem with the tutor together before the deadline.",
      "Threaten to report James to the medical school unless he pays Raj to stay quiet."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Being honest with the tutor about how the work was divided, without " +
      "exaggeration, is fair and truthful — very appropriate (0). Secretly sabotaging " +
      "James's part is dishonest and vindictive — very inappropriate (3). Proposing " +
      "they raise the problem with the tutor together is mature and constructive — " +
      "very appropriate (0). Demanding payment to stay quiet is blackmail and grossly " +
      "unprofessional — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0130",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-110",
    stem:
      "How appropriate is each of the following as a principle guiding Raj's " +
      "decision?",
    items: [
      "Honesty about authorship and contribution is part of professional integrity, even under deadline pressure.",
      "Helping a friend avoid consequences is more important than being truthful with the tutor.",
      "It is reasonable to protect his own honesty even if it makes things awkward with James.",
      "Lying is acceptable as long as it is only about coursework and not about patients."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Treating honesty about contribution as part of professional integrity is " +
      "exactly right — very appropriate (0). Putting a friend's convenience above " +
      "truthfulness abandons probity — very inappropriate (3). Protecting his own " +
      "honesty despite awkwardness is appropriate — very appropriate (0). The idea " +
      "that dishonesty is fine if it is \"only\" coursework misunderstands probity, " +
      "which applies across a medical student's conduct — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-111: confidentiality / conflicts / consent to observe ------ */
  DATA.questions.push({
    id: "sj-0131",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-111",
    stem:
      "How appropriate is each of the following responses by Hannah when she sees " +
      "that the next patient is a close family friend?",
    items: [
      "Quietly tell the GP about the personal connection so they can decide whether she should step out for that consultation.",
      "Stay in the room without saying anything, hoping the family friend will not mind.",
      "Step out of the consultation to protect the patient's privacy unless they are clearly happy for her to remain.",
      "Greet the family friend warmly and start asking about their medical problem yourself."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Telling the GP about the connection so they can decide is the right, " +
      "transparent step — very appropriate (0). Staying silent and assuming the " +
      "patient will not mind ignores their right to privacy and to consent to a " +
      "student being present — very inappropriate (3). Stepping out unless the " +
      "patient is clearly happy for her to stay protects their privacy — very " +
      "appropriate (0). Taking over questioning a family friend about their problem " +
      "is a serious breach of boundaries and confidentiality — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0132",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-111",
    stem:
      "The GP asks the patient, who would prefer Hannah not to sit in. How " +
      "appropriate is each of the following responses by Hannah?",
    items: [
      "Respect the patient's wishes, leave the room politely, and wait outside without taking offence.",
      "Try to persuade the patient to let her stay because it would help her learning.",
      "Leave but later ask the family friend at home what their appointment was about.",
      "Accept the decision and use the time to observe a different patient with consent."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 3, 0],
    marks: 1,
    workedSolution:
      "Respecting the patient's wish and leaving graciously is exactly right — very " +
      "appropriate (0). Pressuring the patient to let her stay for her own learning " +
      "disregards their autonomy — very inappropriate (3). Later asking the friend " +
      "what the appointment was about would breach confidentiality and exploit the " +
      "personal relationship — very inappropriate (3). Accepting the decision and " +
      "observing a different consenting patient makes good use of her time — very " +
      "appropriate (0).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0133",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-111",
    stem:
      "After the clinic, how appropriate is each of the following actions by " +
      "Hannah regarding the family friend?",
    items: [
      "Keep anything she may have learned about the friend's health completely confidential, including from other family members.",
      "Mention to a relative that the friend had been to see the doctor that day.",
      "Behave towards the friend exactly as she normally would, without referring to the surgery visit.",
      "Tell other students the friend's identity and what surgery they attended as an interesting coincidence."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Keeping anything she learned strictly confidential, including from family, is " +
      "the core duty — very appropriate (0). Telling a relative the friend had been " +
      "to the doctor discloses confidential information — very inappropriate (3). " +
      "Acting normally and not referring to the visit respects the boundary — very " +
      "appropriate (0). Sharing the friend's identity and details with other students " +
      "as a coincidence is a clear confidentiality breach — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- sj-s-112: working within competence / raising concerns / learning */
  DATA.questions.push({
    id: "sj-0134",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-112",
    stem:
      "How appropriate is each of the following responses by Noah, who does not " +
      "understand a treatment decision and worries it may be wrong?",
    items: [
      "Ask the consultant, at an appropriate moment, to explain the reasoning so he can understand and learn.",
      "Assume the consultant must be wrong and tell the patient he disagrees with the plan.",
      "Note his question and raise it politely with the team after the round, in case it matters.",
      "Say nothing and decide it is never worth asking questions on a ward round."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Asking the consultant to explain at a suitable moment is exactly how a student " +
      "learns and, if needed, surfaces a concern — very appropriate (0). Assuming the " +
      "consultant is wrong and telling the patient he disagrees undermines care and " +
      "is beyond his knowledge — very inappropriate (3). Noting the question and " +
      "raising it politely after the round is sensible and safe — very appropriate " +
      "(0). Resolving never to ask questions shuts down his learning and any chance " +
      "to flag genuine concerns, though it harms no patient directly — inappropriate, " +
      "but not awful (2).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0135",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-112",
    stem:
      "Noah asks and the consultant explains the reasoning clearly; the decision " +
      "was sound. How appropriate is each of the following responses?",
    items: [
      "Thank the consultant, accept the explanation, and update his own understanding.",
      "Continue to insist the decision was wrong despite the clear explanation.",
      "Reflect afterwards on the gap in his knowledge and read up on the topic.",
      "Feel that asking was a waste of time and resolve never to clarify his understanding again."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Thanking the consultant and updating his understanding is the right, humble " +
      "response — very appropriate (0). Continuing to insist the decision was wrong " +
      "after a clear, sound explanation is stubborn and ill-founded — very " +
      "inappropriate (3). Reflecting and reading up on the topic is good learning — " +
      "very appropriate (0). Concluding that clarifying his understanding is a waste " +
      "of time abandons a core part of safe learning — very inappropriate (3).",
    difficulty: "easy",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0136",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-112",
    stem:
      "Suppose instead the consultant's explanation still leaves Noah genuinely " +
      "concerned that a patient may be at risk. How appropriate is each of the " +
      "following?",
    items: [
      "Raise his remaining concern respectfully with the consultant or another senior, focusing on patient safety.",
      "Drop the matter entirely because a consultant has already spoken.",
      "Discuss his concern with his clinical supervisor to check whether it should be taken further.",
      "Post anonymously online that the hospital is unsafe before speaking to anyone there."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Raising a genuine, unresolved safety concern respectfully with a senior is " +
      "exactly what GMC guidance requires — very appropriate (0). Dropping a real " +
      "safety concern just because a consultant has spoken is a failure to act on " +
      "patient safety — very inappropriate (3). Checking with his clinical supervisor " +
      "whether to take it further is a sensible, proportionate route — very " +
      "appropriate (0). Posting publicly that the hospital is unsafe before raising " +
      "it internally is disproportionate, potentially defamatory, and skips proper " +
      "channels — very inappropriate (3).",
    difficulty: "hard",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0137",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-112",
    stem:
      "How appropriate is each of the following as a general approach for Noah to " +
      "questioning and learning on placement?",
    items: [
      "Treat not understanding something as a normal prompt to ask and learn, not a weakness to hide.",
      "Pretend to understand decisions he does not, to avoid looking inexperienced.",
      "Choose sensible moments to ask questions so as not to disrupt urgent patient care.",
      "Avoid ever admitting uncertainty in front of seniors, whatever the situation."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 3],
    marks: 1,
    workedSolution:
      "Seeing gaps in understanding as a prompt to ask and learn is healthy and " +
      "safe — very appropriate (0). Pretending to understand to avoid looking " +
      "inexperienced can let errors and misunderstandings persist — very " +
      "inappropriate (3). Picking sensible moments to ask, so urgent care is not " +
      "disrupted, shows good judgement — very appropriate (0). Never admitting " +
      "uncertainty to seniors is unsafe and blocks learning — very inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

  /* ---- two extra items to reach ~40, reusing earlier scenarios --------- */
  DATA.questions.push({
    id: "sj-0138",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-101",
    stem:
      "A nurse later asks Maya what she said to the worried patient. How " +
      "appropriate is each of the following responses?",
    items: [
      "Honestly explain that she told him she could not interpret the scan and that she would let the team know he had questions.",
      "Claim she reassured him that his results were normal so the nurse thinks she handled it well.",
      "Tell the nurse accurately what was said and that the patient still needs his results explained.",
      "Say she cannot remember and change the subject to avoid the conversation."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Honestly recounting what she actually said keeps the team informed and is " +
      "truthful — very appropriate (0). Claiming she reassured him about normal " +
      "results is a lie that could also stop the patient getting proper information — " +
      "very inappropriate (3). Telling the nurse accurately, including that the " +
      "patient still needs his results, supports good follow-up — very appropriate " +
      "(0). Pretending not to remember to dodge the conversation is evasive and " +
      "unhelpful, though not actively dishonest about the content — inappropriate, " +
      "but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0139",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-104",
    stem:
      "A fellow new starter tells Ben he often does tasks he has not been trained " +
      "for \"to look keen.\" How appropriate is each of the following responses by " +
      "Ben?",
    items: [
      "Suggest to his colleague that working beyond their training could harm patients and that they should ask for proper supervision.",
      "Decide to copy his colleague so that he also looks keen to the team.",
      "Encourage the colleague to speak to their supervisor about getting trained and signed off for those tasks.",
      "Say nothing and let his colleague keep working unsupervised beyond their competence."
    ],
    scale: "appropriateness",
    ratingKey: [0, 3, 0, 2],
    marks: 1,
    workedSolution:
      "Pointing out the risk to patients and suggesting proper supervision looks out " +
      "for both his colleague and patients — very appropriate (0). Copying the unsafe " +
      "behaviour to look keen multiplies the risk — very inappropriate (3). " +
      "Encouraging the colleague to get trained and signed off is constructive and " +
      "professional — very appropriate (0). Saying nothing leaves a patient-safety " +
      "risk unaddressed, though Ben himself is not acting unsafely — inappropriate, " +
      "but not awful (2).",
    difficulty: "medium",
    source: SRC
  });

  DATA.questions.push({
    id: "sj-0140",
    section: "SJ",
    type: "sjAppropriate",
    interaction: "ratingScale",
    scenarioId: "sj-s-106",
    stem:
      "Reflecting later, how appropriate is each of the following for Daniel to do " +
      "about what he observed regarding consent?",
    items: [
      "Discuss with his clinical supervisor how consent should be checked so patients genuinely understand.",
      "Decide that consent is purely the doctor's problem and nothing for a student to think about.",
      "Read the relevant guidance on valid consent to strengthen his own understanding.",
      "Resolve to reassure future patients that signing the form is all that really matters."
    ],
    scale: "appropriateness",
    ratingKey: [0, 2, 0, 3],
    marks: 1,
    workedSolution:
      "Discussing with his supervisor how to check understanding is a good way to " +
      "learn from the encounter — very appropriate (0). Deciding consent is none of a " +
      "student's concern dismisses a key professional duty he will soon hold, though " +
      "it is an attitude rather than a harmful act here — inappropriate, but not " +
      "awful (2). Reading guidance on valid consent strengthens his practice — very " +
      "appropriate (0). Resolving to tell future patients that signing is all that " +
      "matters would entrench a misunderstanding that undermines valid consent — very " +
      "inappropriate (3).",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
