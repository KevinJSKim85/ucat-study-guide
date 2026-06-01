/*
 * vr-a.js — Verbal Reasoning practice questions (Set A: Science & Medicine).
 *
 * 10 original passages (vr-p-101 .. vr-p-110), 200–300 words each, on science
 * and medicine themes. 40 items (vr-0101 .. vr-0140), ~4 per passage:
 *   - tfct       (True / False / Can't Tell — 3 options, mcq)
 *   - bestAnswer (4 options, mcq)
 *
 * Real VR is 44 questions / 22 minutes, calculator NOT available. Every item is
 * answerable from its passage ALONE with no outside knowledge. All items are
 * source:"Original — written to UCAT 2026 format".
 *
 * Delivery model: pushes into buckets that loader.js created on window.UCAT_DATA.
 * Must load AFTER loader.js. English only.
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] vr-a.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ====================================================================== */
  /* PASSAGE 101 — Antibiotic resistance                                    */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-101",
    title: "When the Drugs Stop Working",
    body:
      "Antibiotics transformed medicine in the twentieth century, turning once-fatal " +
      "infections into routine complaints. Yet bacteria reproduce quickly, and every " +
      "large population contains a few cells that, through chance mutation, can " +
      "withstand a given drug. When an antibiotic is taken, it kills the vulnerable " +
      "cells but leaves the resistant ones to multiply. Over many such cycles, a " +
      "resistant strain can come to dominate. This is not the bacteria 'learning' to " +
      "fight the drug; it is ordinary natural selection acting on variation that was " +
      "already present.\n\n" +
      "The problem is worsened by how the drugs are used. Patients who stop a course " +
      "early, or who demand antibiotics for viral illnesses against which the drugs do " +
      "nothing, expose bacteria to doses that select for resistance without clearing " +
      "the infection. Agriculture contributes too: in some countries antibiotics are " +
      "given routinely to healthy livestock to promote growth, maintaining a vast " +
      "reservoir of drug-exposed bacteria.\n\n" +
      "Resistance genes can also pass directly between bacteria, even between species, " +
      "on small loops of DNA called plasmids, so resistance that arises in one setting " +
      "need not stay there. Developing wholly new classes of antibiotic is slow and " +
      "commercially unattractive, since a new drug is held in reserve and used " +
      "sparingly to protect its usefulness. For these reasons many researchers argue " +
      "that conserving the antibiotics we already have, through careful prescribing and " +
      "tighter agricultural rules, matters at least as much as discovering new ones.",
    source: SRC
  });

  /* ---- vr-0101: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0101",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-101",
    stem:
      "Statement: According to the passage, bacteria become resistant by learning to " +
      "fight off antibiotics they are exposed to.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage explicitly rejects this description rather than supporting it.",
      "Correct. The passage states resistance 'is not the bacteria \"learning\" to fight the drug; it is ordinary natural selection acting on variation that was already present', directly contradicting the statement.",
      "Incorrect. The text directly addresses and denies the 'learning' account, so the statement can be judged false rather than left undecided."
    ],
    marks: 1,
    workedSolution:
      "Find where the passage discusses how resistance arises. It says plainly that this " +
      "is 'not the bacteria learning' but natural selection on pre-existing variation. The " +
      "statement asserts the opposite of what the passage says, so it is False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0102: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0102",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-101",
    stem:
      "Why does the passage say a newly developed class of antibiotic is commercially " +
      "unattractive?",
    options: [
      "A new drug is held in reserve and used sparingly, limiting how much of it is sold.",
      "New antibiotics are always less effective than the drugs they replace.",
      "Patients refuse to take antibiotics they have not heard of before.",
      "Governments forbid companies from selling any newly invented antibiotic."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says a new drug 'is held in reserve and used sparingly to protect its usefulness', which is given as the reason it is commercially unattractive.",
      "Incorrect. The passage does not compare the effectiveness of new and old antibiotics; it discusses how sparingly new ones are used.",
      "Incorrect. Patient refusal is not mentioned as a reason; the passage attributes the commercial problem to restricted use.",
      "Incorrect. The passage describes drugs being held in reserve and used sparingly, not legally banned from sale."
    ],
    marks: 1,
    workedSolution:
      "Locate 'commercially unattractive'. The clause immediately after explains it: a new " +
      "antibiotic is kept in reserve and used sparingly to preserve its usefulness, so little " +
      "is sold. Option A restates this. The other options introduce reasons the passage never gives.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0103: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0103",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-101",
    stem:
      "Which conclusion about controlling resistance is best supported by the passage?",
    options: [
      "Preserving existing antibiotics through careful use is at least as important as finding new ones.",
      "Resistance can be eliminated entirely if every patient finishes their course of antibiotics.",
      "Banning antibiotics in agriculture would by itself solve the resistance problem.",
      "Discovering new classes of antibiotic is the only effective response to resistance."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The final sentence states that many researchers argue conserving existing antibiotics 'matters at least as much as discovering new ones'.",
      "Incorrect. The passage says finishing courses helps, but never claims this would eliminate resistance entirely; that overstates the text.",
      "Incorrect. Agriculture is one contributing factor; the passage does not claim restricting it alone would solve the problem.",
      "Incorrect. The passage explicitly weighs conservation against discovery, so it does not treat new discovery as the only response."
    ],
    marks: 1,
    workedSolution:
      "The passage's closing argument balances two responses: conserving current drugs and " +
      "developing new ones, judging the former to matter at least as much. Option A captures " +
      "this balance. The distractors each overstate a single factor into a complete solution, " +
      "which the measured wording of the passage does not support.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0104: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0104",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-101",
    stem:
      "Statement: Antibiotic use in livestock is banned in every country mentioned in " +
      "the passage.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage indicates the opposite — that such use occurs in some countries.",
      "Correct. The passage says that 'in some countries antibiotics are given routinely to healthy livestock', which contradicts the claim that the practice is banned everywhere.",
      "Incorrect. The passage gives enough information to contradict the statement, so it is not undetermined."
    ],
    marks: 1,
    workedSolution:
      "Find the agriculture sentence. It states that in some countries antibiotics are given " +
      "routinely to healthy livestock, which means the practice is permitted in at least those " +
      "places. The statement claims a universal ban, which the text contradicts, so it is False.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 102 — The placebo effect                                       */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-102",
    title: "The Power of Expectation",
    body:
      "A placebo is a treatment with no active ingredient — a sugar pill, a saline " +
      "injection — given in the form of a real medicine. For decades placebos were " +
      "treated mainly as a nuisance in drug trials, a baseline against which a genuine " +
      "drug had to prove itself. Yet patients given placebos often report real " +
      "improvement, and in conditions such as pain, nausea, and depression the effect " +
      "can be substantial. Researchers now study the placebo response in its own right.\n\n" +
      "The effect appears to be driven by expectation. A patient who believes a " +
      "treatment will help may experience measurable changes: in some pain studies, " +
      "placebos trigger the release of the body's own opioid chemicals, and blocking " +
      "those chemicals reduces the placebo's effect. Context matters as well. A larger " +
      "pill, a more elaborate ritual, or a confident clinician can all strengthen the " +
      "response, which suggests the effect depends partly on the meaning a patient " +
      "attaches to the encounter, not the pill alone.\n\n" +
      "Strikingly, some studies report benefit even when patients are told openly that " +
      "they are receiving a placebo, though why such 'open-label' placebos work is not " +
      "settled. None of this means the underlying disease has changed: a placebo may " +
      "ease a patient's experience of pain without shrinking a tumour or mending a bone. " +
      "For this reason researchers are careful to distinguish feeling better, which " +
      "placebos can genuinely produce, from being cured, which they cannot.",
    source: SRC
  });

  /* ---- vr-0105: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0105",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-102",
    stem: "Which of the following best expresses the main point of the passage?",
    options: [
      "Placebos can genuinely improve how patients feel, through expectation, without curing the underlying disease.",
      "Placebos are useful only as a baseline for testing real drugs in clinical trials.",
      "Larger pills are always more effective than smaller ones, whatever they contain.",
      "Open-label placebos prove that patients cannot tell real medicine from fake."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage argues placebos produce real improvement driven by expectation while distinguishing 'feeling better' from 'being cured', which is its central claim.",
      "Incorrect. The passage notes this was the older view but then explains placebos are now studied in their own right, so it is not the main point.",
      "Incorrect. The passage says a larger pill can strengthen the response, but this is one detail, not the overall point, and 'whatever they contain' overgeneralises it.",
      "Incorrect. Open-label placebos are mentioned as a striking case, not as proof that patients cannot tell medicines apart."
    ],
    marks: 1,
    workedSolution:
      "A main-point answer must span the whole passage. The text builds toward the closing " +
      "distinction: placebos can make patients feel better but cannot cure disease, and the " +
      "effect runs on expectation. Option A captures both halves. B is the superseded view; " +
      "C and D inflate single details into sweeping claims.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0106: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0106",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-102",
    stem:
      "What evidence does the passage give that the placebo response can involve the body's " +
      "own opioid chemicals?",
    options: [
      "Blocking those chemicals reduces the placebo's effect in some pain studies.",
      "Placebos contain a small dose of opioid as an active ingredient.",
      "Patients given placebos request stronger painkillers afterwards.",
      "Opioid chemicals are released only when a real drug is given."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says placebos can trigger the body's own opioid chemicals and that 'blocking those chemicals reduces the placebo's effect', which is the evidence given.",
      "Incorrect. A placebo has no active ingredient, so it does not contain a dose of opioid; the passage attributes the effect to the body's own opioids.",
      "Incorrect. The passage does not mention patients requesting stronger painkillers afterwards.",
      "Incorrect. The passage says placebos themselves can trigger opioid release, so it is not limited to real drugs."
    ],
    marks: 1,
    workedSolution:
      "Find the opioid evidence. The passage notes placebos can trigger the body's own opioids and " +
      "that blocking these reduces the placebo's effect — a cause-and-effect test. Option A states " +
      "this. The distractors contradict the no-active-ingredient nature of a placebo or invent " +
      "details the passage does not give.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0107: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0107",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-102",
    stem:
      "Statement: Researchers have established why open-label placebos work.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says the opposite — that the reason is not settled.",
      "Correct. The passage states that 'why such \"open-label\" placebos work is not settled', so the claim that researchers have established why is contradicted.",
      "Incorrect. The passage explicitly comments on the state of knowledge here, so the statement is not merely undetermined; it is contradicted."
    ],
    marks: 1,
    workedSolution:
      "Find the open-label sentence. It reports benefit but adds that why they work 'is not " +
      "settled'. The statement says researchers have established why, which the text directly " +
      "denies, so it is False. (Note: 'not settled' is an explicit statement, so the answer is " +
      "False, not Can't Tell.)",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0108: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0108",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-102",
    stem:
      "The passage suggests that the strength of a placebo response depends partly on " +
      "which of the following?",
    options: [
      "The meaning a patient attaches to the treatment encounter.",
      "The exact chemical formula of the active ingredient in the pill.",
      "The number of other patients receiving the same treatment.",
      "Whether the disease is physical rather than psychological."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says context such as pill size, ritual, and clinician confidence matters and concludes the effect 'depends partly on the meaning a patient attaches to the encounter'.",
      "Incorrect. A placebo has no active ingredient, so a chemical formula is not the factor; the passage attributes the effect to expectation and meaning.",
      "Incorrect. The number of other patients receiving treatment is never mentioned as a factor.",
      "Incorrect. The passage does not say the physical-versus-psychological nature of the disease determines response strength; it points to meaning and expectation."
    ],
    marks: 1,
    workedSolution:
      "The middle paragraph lists context factors — pill size, ritual, clinician confidence — " +
      "and sums them up as the patient's attached meaning. Option A names exactly this. The " +
      "distractors cite factors (chemical formula, patient numbers, disease type) the passage " +
      "does not connect to response strength.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 103 — Sleep & circadian rhythms                                */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-103",
    title: "The Clock Within",
    body:
      "Almost every living thing keeps time. In humans, a master clock sits in a small " +
      "cluster of cells in the brain called the suprachiasmatic nucleus, which runs on a " +
      "cycle of close to, but not exactly, twenty-four hours. Left in constant darkness, " +
      "the body would drift slightly each day; what keeps the clock aligned with the " +
      "outside world is light, which the clock reads through the eyes and uses to reset " +
      "itself each morning.\n\n" +
      "This internal clock governs far more than the urge to sleep. Body temperature, " +
      "hormone release, alertness, and even the timing of cell repair all rise and fall on " +
      "a daily rhythm. The hormone melatonin, which signals darkness to the body, " +
      "normally rises in the evening; bright light at night, including the light of " +
      "screens, can suppress it and push the whole rhythm later. People who work night " +
      "shifts must stay awake when their internal clock is calling for sleep, and the " +
      "resulting mismatch is associated with poorer health over time.\n\n" +
      "Because biological processes follow this rhythm, the time of day at which a drug " +
      "is taken can affect how well it works — a field sometimes called chronotherapy. " +
      "The clock also explains jet lag: after a long flight, the internal clock still " +
      "keeps the departure city's time, and it takes several days of exposure to local " +
      "light for it to catch up. Sleep, in this picture, is not simply rest but one " +
      "output of a timing system that organises the whole body's day.",
    source: SRC
  });

  /* ---- vr-0109: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0109",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-103",
    stem:
      "What keeps the body's master clock aligned with the outside world, according to " +
      "the passage?",
    options: [
      "Light, which the clock reads through the eyes and uses to reset each morning.",
      "The exact twenty-four-hour length of the body's natural cycle.",
      "The release of melatonin during daylight hours.",
      "The regular timing of meals throughout the day."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states that 'what keeps the clock aligned with the outside world is light, which the clock reads through the eyes and uses to reset itself each morning'.",
      "Incorrect. The passage says the cycle is close to but not exactly twenty-four hours, so the body would drift without correction; the cycle length is not what aligns it.",
      "Incorrect. Melatonin signals darkness and rises in the evening, not daylight; it is not described as the aligning factor.",
      "Incorrect. Meal timing is never mentioned in the passage."
    ],
    marks: 1,
    workedSolution:
      "Find what aligns the clock. The first paragraph says the cycle is not exactly 24 hours, " +
      "so the body would drift, and that light is what keeps it aligned, resetting it each " +
      "morning. Option A states this. B contradicts the passage; C misdescribes melatonin; D is " +
      "out of scope.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0110: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0110",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-103",
    stem:
      "According to the passage, what effect can bright light at night, including screen light, " +
      "have on the body?",
    options: [
      "It can suppress melatonin and push the whole rhythm later.",
      "It can permanently shorten the body's internal cycle.",
      "It causes the suprachiasmatic nucleus to stop functioning.",
      "It raises melatonin levels and brings the rhythm earlier."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'bright light at night, including the light of screens, can suppress it [melatonin] and push the whole rhythm later'.",
      "Incorrect. The passage does not say night light permanently shortens the cycle; it describes suppressing melatonin and delaying the rhythm.",
      "Incorrect. The passage does not say night light stops the suprachiasmatic nucleus functioning.",
      "Incorrect. This reverses the passage: night light suppresses melatonin and pushes the rhythm later, not earlier."
    ],
    marks: 1,
    workedSolution:
      "Find the melatonin sentence. Bright light at night, including screens, suppresses melatonin " +
      "and pushes the rhythm later. Option A states this. Option D reverses it, and B and C add " +
      "effects the passage never states.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0111: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0111",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-103",
    stem:
      "Statement: Night-shift work is the leading cause of poor health worldwide.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage links shift work to poorer health but never ranks it against other causes, so 'True' overstates the text.",
      "Incorrect. The passage does not deny this either; it simply does not compare shift work with other causes of poor health.",
      "Correct. The passage says the mismatch from night-shift work 'is associated with poorer health over time' but says nothing about it being the leading cause worldwide, so this cannot be determined."
    ],
    marks: 1,
    workedSolution:
      "The passage associates shift work with poorer health over time, but gives no ranking " +
      "against other causes and no global comparison. Without that information the statement can " +
      "be neither confirmed nor denied, so the answer is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0112: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0112",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-103",
    stem: "Why does the passage say jet lag occurs after a long flight?",
    options: [
      "The internal clock still keeps the departure city's time and needs days of local light to catch up.",
      "Air travel permanently shortens the body's natural daily cycle.",
      "Melatonin stops being produced entirely while a person is travelling.",
      "The suprachiasmatic nucleus is damaged by changes in air pressure."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage explains that after a long flight 'the internal clock still keeps the departure city's time, and it takes several days of exposure to local light for it to catch up'.",
      "Incorrect. The passage does not say travel permanently shortens the cycle; it describes a temporary mismatch that resolves with local light.",
      "Incorrect. The passage does not claim melatonin production stops entirely during travel.",
      "Incorrect. No damage to the suprachiasmatic nucleus from air pressure is mentioned; the cause is the clock lagging behind local time."
    ],
    marks: 1,
    workedSolution:
      "Find the jet-lag explanation. The clock keeps the old time zone and needs several days of " +
      "local light to realign. Option A restates this. The distractors invent permanent or " +
      "physical damage that the passage, which describes a temporary realignment, does not support.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 104 — The human microbiome                                     */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-104",
    title: "The Multitude Within",
    body:
      "A human body is not a single organism but a community. Trillions of bacteria, " +
      "together with viruses and fungi, live on the skin and especially in the gut, and " +
      "this collection is called the microbiome. For most of medical history these " +
      "microbes were studied chiefly as causes of disease. More recently, attention has " +
      "shifted to the larger population of microbes that cause no harm and may bring " +
      "benefit.\n\n" +
      "Gut bacteria help digest food the body cannot break down on its own, releasing " +
      "nutrients and producing certain vitamins. They also occupy space and resources " +
      "that might otherwise be taken by harmful organisms, and they help train the " +
      "immune system, which must learn to tolerate helpful microbes while attacking " +
      "dangerous ones. A microbiome thrown out of balance, whether by illness, diet, or " +
      "a course of antibiotics that kills helpful bacteria along with harmful ones, has " +
      "been linked in studies to a range of conditions.\n\n" +
      "Such links, however, are easy to misread. Showing that a particular mix of gut " +
      "bacteria accompanies a disease does not establish that the bacteria caused it; " +
      "the disease, or its treatment, might equally have changed the bacteria. " +
      "Untangling cause from effect is one of the central difficulties of the field. " +
      "Researchers are nonetheless exploring whether deliberately altering the " +
      "microbiome — through diet, through cultures of live bacteria, or through " +
      "transplanting gut microbes from a healthy donor — might treat disease, while " +
      "cautioning that the science is still young.",
    source: SRC
  });

  /* ---- vr-0113: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0113",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-104",
    stem:
      "According to the passage, why is it a mistake to assume that a particular mix of " +
      "gut bacteria causes a disease it accompanies?",
    options: [
      "The disease or its treatment might instead have changed the bacteria.",
      "Gut bacteria are never involved in human disease at all.",
      "The microbiome cannot be measured accurately enough to draw conclusions.",
      "All gut bacteria are harmful and so cannot bring any benefit."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states that an accompanying mix of bacteria 'does not establish that the bacteria caused it; the disease, or its treatment, might equally have changed the bacteria'.",
      "Incorrect. The passage describes ways gut bacteria contribute to disease and health, so this contradicts the text.",
      "Incorrect. Measurement accuracy is not the reason given; the issue is the direction of cause and effect.",
      "Incorrect. The passage stresses that many microbes 'cause no harm and may bring benefit', so this contradicts it."
    ],
    marks: 1,
    workedSolution:
      "Find the cause-and-effect warning. The passage says correlation between a bacterial mix " +
      "and a disease does not prove the bacteria caused it, because the disease or its treatment " +
      "could have changed the bacteria. Option A states exactly this. The others contradict the " +
      "passage or cite reasons it never gives.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0114: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0114",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-104",
    stem:
      "Which of the following is named in the passage as a way gut bacteria help the body?",
    options: [
      "They help train the immune system to tolerate helpful microbes while attacking dangerous ones.",
      "They replace the need for the body to digest any food at all.",
      "They prevent the immune system from ever attacking any microbe.",
      "They guarantee that no harmful organism can ever enter the gut."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says gut bacteria 'help train the immune system, which must learn to tolerate helpful microbes while attacking dangerous ones'.",
      "Incorrect. The passage says gut bacteria help digest food the body cannot break down on its own, not that they replace all digestion.",
      "Incorrect. The passage says the immune system must still attack dangerous microbes, so it does not stop it attacking any microbe.",
      "Incorrect. The passage says gut bacteria occupy space that harmful organisms might take, not that they guarantee none can ever enter."
    ],
    marks: 1,
    workedSolution:
      "Find what the passage says gut bacteria do. The list includes helping digest food, occupying " +
      "space against harmful organisms, and training the immune system to tolerate helpful microbes " +
      "while attacking dangerous ones. Option A matches the immune-training point. The distractors " +
      "overstate these roles into absolute guarantees the passage does not make.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0115: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0115",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-104",
    stem:
      "Which of the following best describes how the study of the microbiome has changed, " +
      "according to the passage?",
    options: [
      "From treating microbes mainly as causes of disease to studying those that are harmless or beneficial.",
      "From ignoring gut bacteria entirely to regarding them as the main cause of all illness.",
      "From transplanting gut microbes routinely to abandoning the practice as unsafe.",
      "From focusing on skin bacteria to focusing only on viruses and fungi."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says microbes were once studied 'chiefly as causes of disease' and that attention has 'shifted to the larger population of microbes that cause no harm and may bring benefit'.",
      "Incorrect. The passage does not say gut bacteria were once ignored entirely, nor that they are now seen as the cause of all illness; this overstates the shift.",
      "Incorrect. The passage presents transplantation as something researchers are exploring, not a routine practice that was abandoned.",
      "Incorrect. The passage does not describe a move from skin bacteria to viruses and fungi; the shift is from disease-causing to beneficial microbes."
    ],
    marks: 1,
    workedSolution:
      "The opening paragraph frames the change: microbes were studied mainly as disease causes, " +
      "and attention has moved to harmless or beneficial ones. Option A captures this contrast. " +
      "The distractors exaggerate or invent a different change not stated in the passage.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0116: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0116",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-104",
    stem:
      "Statement: Transplanting gut microbes from a healthy donor has been proven to cure " +
      "disease.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage presents this as something being explored, not proven, so 'True' is not supported.",
      "Correct. The passage says researchers are 'exploring whether' such methods 'might treat disease, while cautioning that the science is still young', which contradicts the claim that a cure has been proven.",
      "Incorrect. The passage does address the status of this approach — describing it as young and exploratory — so the statement is contradicted rather than undetermined."
    ],
    marks: 1,
    workedSolution:
      "Find the transplant discussion. The passage says researchers are exploring whether " +
      "altering the microbiome might treat disease and warns the science is still young. 'Might " +
      "treat' and 'still young' contradict 'has been proven to cure', so the statement is False.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 105 — History of anaesthesia                                   */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-105",
    title: "The Conquest of Surgical Pain",
    body:
      "Before the 1840s, surgery was an ordeal endured fully awake. Surgeons prized " +
      "speed above all, because every second under the knife was agony, and patients " +
      "were held down by assistants. The drugs available — chiefly alcohol and opium — " +
      "dulled pain only partly and could not make a patient insensible without grave " +
      "danger. Operations were therefore few, brief, and confined to the surface of the " +
      "body.\n\n" +
      "The change came with inhaled gases. In 1846, at a hospital in Boston, a dentist " +
      "publicly demonstrated that a patient breathing ether could undergo surgery " +
      "without feeling pain, and news of the demonstration spread quickly across the " +
      "Atlantic. Ether was soon joined by chloroform, which acted faster and smelled " +
      "less harsh, though it proved more dangerous and occasionally killed patients whose " +
      "hearts stopped under its influence. The choice between agents involved a trade-off " +
      "that early anaesthetists weighed carefully.\n\n" +
      "Anaesthesia did not merely spare suffering; it reshaped surgery itself. Freed from " +
      "the need for haste, surgeons could attempt longer and more delicate operations, " +
      "and procedures once unthinkable became possible. Yet a new hazard emerged: a " +
      "patient who felt nothing might be operated on for far longer, and without clean " +
      "technique the risk of fatal infection rose. Only when anaesthesia was later paired " +
      "with antiseptic methods did the full promise of painless surgery begin to be " +
      "realised. The conquest of pain, in other words, was a first step rather than the " +
      "whole journey.",
    source: SRC
  });

  /* ---- vr-0117: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0117",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-105",
    stem:
      "Before the 1840s, why did surgeons prize speed above all, according to the passage?",
    options: [
      "Every second under the knife was agony for the fully awake patient.",
      "Faster operations produced larger fees from patients.",
      "The available gases lost their effect after only a few seconds.",
      "Hospitals limited each surgeon to a fixed amount of operating time."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says surgeons 'prized speed above all, because every second under the knife was agony', as patients were operated on awake.",
      "Incorrect. The passage does not mention fees; speed is attributed to the patient's pain.",
      "Incorrect. Inhaled gases were not yet in use before the 1840s, so their duration cannot be the reason given.",
      "Incorrect. No hospital time limits are mentioned; the reason given is the patient's suffering."
    ],
    marks: 1,
    workedSolution:
      "Find why speed mattered before the 1840s. The passage states plainly that every second " +
      "was agony for the awake patient. Option A restates this. The distractors offer reasons " +
      "(fees, gas duration, time limits) absent from the text.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0118: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0118",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-105",
    stem:
      "Statement: Chloroform acted faster than ether but was more dangerous.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says chloroform 'acted faster and smelled less harsh, though it proved more dangerous and occasionally killed patients'.",
      "Incorrect. The passage affirms both that chloroform acted faster and that it was more dangerous, so the statement is not contradicted.",
      "Incorrect. Both halves of the statement are stated in the passage, so it can be confirmed."
    ],
    marks: 1,
    workedSolution:
      "Locate the chloroform sentence. It says chloroform acted faster, smelled less harsh, but " +
      "was more dangerous. The statement captures the speed and the danger, both stated, so it " +
      "is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0119: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0119",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-105",
    stem:
      "Which statement best captures the passage's overall view of anaesthesia's importance?",
    options: [
      "Anaesthesia was a crucial first step, but painless surgery was only fully realised once antiseptic methods were added.",
      "Anaesthesia instantly made all surgery safe and complete on its own.",
      "Anaesthesia mattered less than the speed of the surgeons who came before it.",
      "Anaesthesia was valuable only because it allowed surgeons to charge for longer operations."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage concludes that only when anaesthesia 'was later paired with antiseptic methods did the full promise of painless surgery begin to be realised' and calls it 'a first step rather than the whole journey'.",
      "Incorrect. The passage describes a new hazard of infection, so anaesthesia did not make surgery instantly safe and complete on its own.",
      "Incorrect. The passage credits anaesthesia with reshaping surgery, so it does not rate it below the earlier reliance on speed.",
      "Incorrect. Fees are never mentioned; the passage values anaesthesia for sparing suffering and enabling new procedures."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph frames anaesthesia as a first step whose promise was realised only " +
      "alongside antiseptic methods. Option A captures this 'necessary but not sufficient' view. " +
      "B ignores the infection hazard; C and D contradict or invent claims the passage does not make.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0120: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0120",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-105",
    stem:
      "Statement: The dentist who demonstrated ether in 1846 went on to demonstrate " +
      "chloroform as well.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage never says the same dentist demonstrated chloroform, so 'True' is unsupported.",
      "Incorrect. The passage does not deny it either; it simply gives no information about who introduced chloroform.",
      "Correct. The passage describes the ether demonstration and separately notes ether 'was soon joined by chloroform', but says nothing about who demonstrated chloroform, so this cannot be determined."
    ],
    marks: 1,
    workedSolution:
      "The passage credits a dentist with the 1846 ether demonstration and notes chloroform " +
      "came later, but it never names who introduced chloroform or links it to the same person. " +
      "With no such information, the statement is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 106 — Nutrition science                                        */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-106",
    title: "Why Nutrition Advice Keeps Changing",
    body:
      "Few sciences attract as much public frustration as nutrition. One decade warns " +
      "against dietary fat; the next turns its suspicion to sugar. To outsiders the " +
      "reversals can look like incompetence, but they often reflect the genuine " +
      "difficulty of studying what people eat.\n\n" +
      "The cleanest way to test a cause is a controlled trial, in which one group " +
      "receives a treatment and a similar group does not. Diet resists this method. " +
      "Asking thousands of people to follow an assigned menu precisely for years, while " +
      "a comparison group eats differently, is rarely practical, so much nutrition " +
      "research instead observes what people already eat and tracks their health. Such " +
      "observational studies can reveal associations, but they struggle to prove cause, " +
      "because people who eat a certain way often differ in other ways too. A group that " +
      "eats more vegetables may also exercise more or smoke less, and disentangling these " +
      "influences is hard.\n\n" +
      "There is a further complication: people are unreliable witnesses to their own " +
      "diets. When asked to recall what they ate, they forget, misjudge portions, and " +
      "tend to under-report foods they feel they should avoid. A single striking study " +
      "can then be amplified by headlines into firm advice before it has been confirmed. " +
      "Seen this way, the shifting guidance is less a sign of a failing science than of " +
      "an honest one revising its conclusions as better evidence arrives — though that " +
      "is little comfort to a public asked to change its habits every few years.",
    source: SRC
  });

  /* ---- vr-0121: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0121",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-106",
    stem:
      "According to the passage, why does much nutrition research rely on observational " +
      "studies rather than controlled trials?",
    options: [
      "Asking many people to follow an assigned diet precisely for years is rarely practical.",
      "Controlled trials are illegal when they involve food.",
      "Observational studies are always more accurate than controlled trials.",
      "Researchers prefer observational studies because they are more exciting."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage explains that having thousands of people 'follow an assigned menu precisely for years … is rarely practical, so much nutrition research instead observes what people already eat'.",
      "Incorrect. The passage cites impracticality, not illegality, as the reason.",
      "Incorrect. The passage actually says observational studies 'struggle to prove cause', so it does not call them more accurate.",
      "Incorrect. Researchers' preferences for excitement are never mentioned; the reason is the impracticality of controlled diet trials."
    ],
    marks: 1,
    workedSolution:
      "Find why controlled trials are avoided. The passage says it is rarely practical to make " +
      "people follow assigned diets for years, so research observes existing eating instead. " +
      "Option A restates this. The distractors give reasons (illegality, accuracy, excitement) " +
      "the passage never offers.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0122: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0122",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-106",
    stem:
      "The passage uses the example of a group that eats more vegetables mainly to " +
      "illustrate which point?",
    options: [
      "People who eat a certain way often differ in other ways, making cause hard to isolate.",
      "Vegetables are the single most important part of a healthy diet.",
      "Exercise is more important to health than diet is.",
      "Observational studies cannot detect any associations at all."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The example follows the claim that people who eat a certain way 'often differ in other ways too', noting such a group 'may also exercise more or smoke less'.",
      "Incorrect. The passage does not rank vegetables as the single most important food; the example is about confounding differences, not vegetables' value.",
      "Incorrect. The passage does not claim exercise outranks diet; exercise is named as one confounding difference.",
      "Incorrect. The passage says observational studies 'can reveal associations', so this contradicts the text."
    ],
    marks: 1,
    workedSolution:
      "Trace why the vegetable example appears. It supports the sentence that people who eat a " +
      "certain way differ in other ways (exercise, smoking), which confounds cause. Option A " +
      "names this purpose. The distractors treat the example as being about vegetables, exercise, " +
      "or the failure of associations, none of which is its point.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0123: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0123",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-106",
    stem:
      "Statement: People tend to under-report foods they feel they should avoid when " +
      "recalling their diets.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says that when asked to recall what they ate, people 'tend to under-report foods they feel they should avoid'.",
      "Incorrect. The passage affirms this tendency rather than contradicting it.",
      "Incorrect. The claim is stated directly in the passage, so it can be confirmed."
    ],
    marks: 1,
    workedSolution:
      "Locate the recall sentence. It says people forget, misjudge portions, and under-report " +
      "foods they feel they should avoid. The statement matches the last point, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0124: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0124",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-106",
    stem:
      "Which of the following best expresses the author's overall attitude to the changing " +
      "nature of nutrition advice?",
    options: [
      "It largely reflects an honest science revising its conclusions as better evidence arrives.",
      "It proves that nutrition science is fundamentally incompetent.",
      "It shows that dietary advice should simply be ignored.",
      "It demonstrates that fat is more harmful than sugar after all."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage concludes the shifting guidance is 'less a sign of a failing science than of an honest one revising its conclusions as better evidence arrives'.",
      "Incorrect. The passage explicitly rejects the 'incompetence' reading, calling the science honest rather than failing.",
      "Incorrect. The passage does not advise ignoring dietary guidance; it explains why it changes.",
      "Incorrect. The fat-versus-sugar example illustrates changing focus; the passage does not settle which is worse."
    ],
    marks: 1,
    workedSolution:
      "The closing sentence states the author's view directly: the changes reflect an honest " +
      "science updating with better evidence, not incompetence. Option A matches this. B " +
      "contradicts it; C and D draw conclusions the passage avoids.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 107 — Vision and optics                                        */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-107",
    title: "How the Eye Forms an Image",
    body:
      "Seeing begins with the bending of light. As light enters the eye it is refracted, " +
      "first by the transparent dome at the front called the cornea and then by the lens " +
      "behind it. Together these focus the light onto the retina, a layer of " +
      "light-sensitive cells lining the back of the eye. Most of the bending is done by " +
      "the cornea, whose curvature is fixed; the lens makes finer adjustments, changing " +
      "shape to focus on objects at different distances, a process called accommodation.\n\n" +
      "When the focused image falls exactly on the retina, vision is sharp. In many eyes, " +
      "though, the shape of the eyeball throws the focus slightly off. If the eyeball is " +
      "too long, distant objects are focused in front of the retina rather than on it, and " +
      "they appear blurred — the condition known as short-sightedness. If the eyeball is " +
      "too short, the focus falls behind the retina instead. Lenses in spectacles correct " +
      "these errors by bending the incoming light before it reaches the eye, shifting the " +
      "focus back onto the retina.\n\n" +
      "The image that lands on the retina is, curiously, upside down, because light from " +
      "the top of an object crosses to the lower part of the retina as it passes through " +
      "the lens. The brain reinterprets this inverted image so that the world appears the " +
      "right way up. Vision, then, is not a simple recording but the product of optics and " +
      "interpretation working together: the eye gathers and focuses light, and the brain " +
      "makes sense of what arrives.",
    source: SRC
  });

  /* ---- vr-0125: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0125",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-107",
    stem:
      "According to the passage, what happens in an eyeball that is too long?",
    options: [
      "Distant objects are focused in front of the retina and appear blurred.",
      "Distant objects are focused exactly on the retina and appear sharp.",
      "The cornea changes shape to compensate automatically.",
      "The image is no longer inverted when it reaches the retina."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says that if the eyeball is too long, 'distant objects are focused in front of the retina rather than on it, and they appear blurred'.",
      "Incorrect. Sharp focus occurs when the image falls exactly on the retina; a too-long eyeball focuses in front of it.",
      "Incorrect. The passage says the cornea's curvature is fixed; the lens, not the cornea, changes shape.",
      "Incorrect. The passage says the retinal image is inverted regardless; eyeball length does not change that."
    ],
    marks: 1,
    workedSolution:
      "Find the too-long eyeball case. The passage says distant objects focus in front of the " +
      "retina and look blurred (short-sightedness). Option A states this. B describes normal " +
      "vision; C contradicts the fixed cornea; D confuses focus error with image inversion.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0126: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0126",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-107",
    stem:
      "Statement: Most of the bending of light in the eye is done by the lens rather than " +
      "the cornea.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage assigns most of the bending to the cornea, not the lens.",
      "Correct. The passage states 'Most of the bending is done by the cornea … the lens makes finer adjustments', which contradicts the statement.",
      "Incorrect. The passage clearly states which structure does most of the bending, so the statement is contradicted rather than undetermined."
    ],
    marks: 1,
    workedSolution:
      "Locate which structure bends light most. The passage says the cornea does most of the " +
      "bending and the lens makes finer adjustments. The statement reverses this, so it is False.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0127: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0127",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-107",
    stem:
      "What does the passage say the lens does that the cornea does not?",
    options: [
      "It changes shape to focus on objects at different distances.",
      "It does most of the bending of the incoming light.",
      "It forms the transparent dome at the front of the eye.",
      "It turns the retinal image the right way up."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says the cornea's curvature is fixed while 'the lens makes finer adjustments, changing shape to focus on objects at different distances, a process called accommodation'.",
      "Incorrect. The passage says the cornea, not the lens, does most of the bending.",
      "Incorrect. The transparent dome at the front is the cornea, not the lens.",
      "Incorrect. The passage credits the brain, not the lens, with making the world appear upright."
    ],
    marks: 1,
    workedSolution:
      "Find the contrast between cornea and lens. The cornea's curvature is fixed and does most of " +
      "the bending; the lens changes shape to focus at different distances (accommodation). Option A " +
      "names this. B and C describe the cornea, and D describes the brain.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0128: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0128",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-107",
    stem: "Which of the following best expresses the main idea of the passage?",
    options: [
      "Vision results from optics and interpretation together: the eye focuses light and the brain makes sense of it.",
      "Spectacles are the only way to achieve sharp vision in any eye.",
      "The lens does all the work of focusing while the cornea plays no role.",
      "The retina records images exactly as a camera film does, with no further processing."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The closing sentence states vision 'is not a simple recording but the product of optics and interpretation working together: the eye gathers and focuses light, and the brain makes sense of what arrives'.",
      "Incorrect. Spectacles correct certain errors but the passage does not claim they are the only route to sharp vision; many eyes focus correctly unaided.",
      "Incorrect. The passage says the cornea does most of the bending, so it does not credit the lens with all the work.",
      "Incorrect. The passage explicitly denies that vision is a simple recording, so the camera-film comparison contradicts it."
    ],
    marks: 1,
    workedSolution:
      "A main-idea answer must cover the whole passage. The final sentence states the thesis: " +
      "vision combines optics (focusing) and brain interpretation. Option A restates it. The " +
      "distractors each contradict a stated point (cornea's role, simple recording) or overstate " +
      "a detail (spectacles).",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 108 — Vaccination history                                      */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-108",
    title: "From Variolation to Vaccine",
    body:
      "Long before the germ theory of disease, people noticed that surviving smallpox " +
      "granted lifelong protection against it. This observation gave rise to " +
      "variolation, a deliberate and risky practice in which material from a mild case " +
      "was introduced into a healthy person in the hope of producing a survivable " +
      "infection that would confer immunity. Variolation spread along trade routes and " +
      "was practised in parts of Asia and Africa for generations before it reached " +
      "Europe in the early eighteenth century. It worked more often than not, but it " +
      "could cause full-blown smallpox and could spread the disease to others.\n\n" +
      "A safer method emerged at the end of the century. It was widely observed that " +
      "milkmaids who had caught cowpox, a mild disease of cattle, rarely fell ill with " +
      "smallpox. A physician tested the idea that deliberately giving someone cowpox " +
      "might protect them, and found that it did, without the dangers of variolation. " +
      "Because cowpox was known in Latin as 'vaccinia', the new procedure was called " +
      "vaccination, and the word later widened to cover protection against many diseases.\n\n" +
      "The principle behind both practices is the same: exposing the body to a harmless " +
      "or weakened form of a threat so that its defences are prepared in advance. What " +
      "vaccination added was safety, replacing a dangerous infection with a mild one that " +
      "did not spread smallpox. The achievement is striking because it long predated any " +
      "understanding of why it worked; the immune mechanisms behind it were not explained " +
      "until much later.",
    source: SRC
  });

  /* ---- vr-0129: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0129",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-108",
    stem:
      "According to the passage, what was the main advantage of vaccination over " +
      "variolation?",
    options: [
      "It was safer, replacing a dangerous infection with a mild one that did not spread smallpox.",
      "It produced immunity that lasted longer than the immunity from variolation.",
      "It was the first method to be based on the germ theory of disease.",
      "It could be carried out without introducing anything into the body."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says cowpox protected 'without the dangers of variolation' and that vaccination 'added … safety, replacing a dangerous infection with a mild one that did not spread smallpox'.",
      "Incorrect. The passage does not compare how long the two forms of immunity lasted; it contrasts their safety.",
      "Incorrect. The passage says both practices long predated and did not rely on germ theory, so this contradicts the text.",
      "Incorrect. Vaccination still involved deliberately giving someone cowpox, so it did introduce material into the body."
    ],
    marks: 1,
    workedSolution:
      "Find the contrast between the two methods. The passage stresses that vaccination added " +
      "safety, swapping a dangerous infection for a mild, non-spreading one. Option A states " +
      "this. B, C, and D introduce comparisons or claims the passage does not make or contradicts.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0130: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0130",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-108",
    stem:
      "Statement: Variolation was practised in parts of Asia and Africa before it reached " +
      "Europe.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says variolation 'was practised in parts of Asia and Africa for generations before it reached Europe in the early eighteenth century'.",
      "Incorrect. The passage affirms this sequence rather than contradicting it.",
      "Incorrect. The order is stated directly in the passage, so it can be confirmed."
    ],
    marks: 1,
    workedSolution:
      "Locate where variolation spread. The passage says it was practised in Asia and Africa for " +
      "generations before reaching Europe in the early eighteenth century. The statement matches " +
      "this, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0131: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0131",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-108",
    stem:
      "Statement: The immune mechanisms that explain why vaccination works were understood " +
      "at the time vaccination was first used.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says the opposite — that the mechanisms were not explained until much later.",
      "Correct. The passage states the achievement 'long predated any understanding of why it worked; the immune mechanisms behind it were not explained until much later', contradicting the statement.",
      "Incorrect. The passage directly addresses the timing of this understanding, so the statement is contradicted rather than undetermined."
    ],
    marks: 1,
    workedSolution:
      "Find the comment on understanding. The passage says vaccination predated any explanation " +
      "and that the immune mechanisms were not explained until much later. The statement claims " +
      "they were understood at the time, which the text denies, so it is False.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0132: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0132",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-108",
    stem: "How does the passage explain the origin of the word 'vaccination'?",
    options: [
      "It came from 'vaccinia', the Latin name for cowpox, the disease used in the procedure.",
      "It was named after the physician who first tested the method.",
      "It came from a Latin word meaning 'protection against many diseases'.",
      "It was derived from the practice of variolation that preceded it."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says that 'because cowpox was known in Latin as \"vaccinia\", the new procedure was called vaccination'.",
      "Incorrect. The passage attributes the name to the Latin word for cowpox, not to the physician.",
      "Incorrect. The passage says the word later widened to cover many diseases, but its origin was the Latin name for cowpox, not a word meaning broad protection.",
      "Incorrect. The passage derives the word from 'vaccinia', not from variolation."
    ],
    marks: 1,
    workedSolution:
      "Find the word's origin. The passage states vaccination comes from 'vaccinia', the Latin " +
      "name for cowpox. Option A states this. B and D misattribute the source; C confuses the " +
      "word's later broadening with its origin.",
    difficulty: "easy",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 109 — Blood donation and transfusion                           */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-109",
    title: "Matching the Gift of Blood",
    body:
      "For centuries, attempts to transfuse blood from one person to another ended in " +
      "disaster as often as in rescue. Some patients recovered; others suffered violent " +
      "reactions and died. The reason remained hidden until the discovery, around 1900, " +
      "that human blood comes in different types. The surface of red blood cells can " +
      "carry markers known as A and B; a person may have one, both, or neither, giving " +
      "the four groups A, B, AB, and O. The plasma, meanwhile, carries antibodies " +
      "against whichever markers the person lacks.\n\n" +
      "This is why mismatched transfusions are dangerous. If blood carrying the A marker " +
      "is given to someone whose plasma holds anti-A antibodies, the antibodies attack " +
      "the donated cells, causing them to clump. Group O red cells, carrying neither " +
      "marker, can be given to patients of any group, which is why group O donors are " +
      "sometimes called universal donors; group AB individuals, whose plasma carries " +
      "neither antibody, can in turn receive red cells from any group.\n\n" +
      "A second marker, the Rhesus factor, adds a further layer: blood is described as " +
      "positive or negative according to whether this factor is present. The discovery of " +
      "blood groups turned transfusion from a gamble into a routine and life-saving " +
      "procedure, and it underlies the modern blood-donation services on which surgery " +
      "and emergency medicine depend. Donated blood, however, cannot be stored " +
      "indefinitely, so these services rely on a steady supply of new donors rather than " +
      "a permanent stock.",
    source: SRC
  });

  /* ---- vr-0133: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0133",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-109",
    stem:
      "Why, according to the passage, can group O red cells be given to patients of any " +
      "blood group?",
    options: [
      "Group O red cells carry neither the A nor the B marker.",
      "Group O plasma carries antibodies against every marker.",
      "Group O blood lacks the Rhesus factor entirely.",
      "Group O is the most common blood group in the population."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'Group O red cells, carrying neither marker, can be given to patients of any group', which is why they are called universal donors.",
      "Incorrect. The passage explains the safety of group O cells by their lack of markers, not by their plasma antibodies.",
      "Incorrect. The passage does not link group O to the Rhesus factor; group O is defined by lacking the A and B markers.",
      "Incorrect. The passage never discusses how common group O is; its universal-donor status comes from carrying neither marker."
    ],
    marks: 1,
    workedSolution:
      "Find why group O cells suit any patient. The passage says they carry neither the A nor B " +
      "marker, so no anti-A or anti-B antibody attacks them. Option A states this. The distractors " +
      "cite plasma antibodies, the Rhesus factor, or frequency, none of which is the stated reason.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0134: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0134",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-109",
    stem:
      "According to the passage, what happens when blood carrying the A marker is given to " +
      "someone whose plasma holds anti-A antibodies?",
    options: [
      "The antibodies attack the donated cells, causing them to clump.",
      "The donated cells lose their A marker and become group O.",
      "The recipient's plasma stops producing any antibodies.",
      "The Rhesus factor is transferred to the recipient's blood."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says that in this case 'the antibodies attack the donated cells, causing them to clump', which is why mismatched transfusions are dangerous.",
      "Incorrect. The passage does not say donated cells lose their marker; it says the antibodies attack and clump them.",
      "Incorrect. The passage does not say the recipient's plasma stops producing antibodies; the antibodies act against the donated cells.",
      "Incorrect. The Rhesus factor is introduced separately as another marker, not as something transferred in this reaction."
    ],
    marks: 1,
    workedSolution:
      "Find why mismatched transfusions are dangerous. The passage says anti-A antibodies attack " +
      "A-marked donated cells and make them clump. Option A states this. The distractors invent " +
      "outcomes (marker loss, antibody shutdown, Rhesus transfer) the passage does not describe.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0135: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0135",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-109",
    stem:
      "Statement: Blood donation services keep a permanent stock of blood that never needs " +
      "replacing.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage indicates the opposite — that a steady supply of new donors is needed.",
      "Correct. The passage says donated blood 'cannot be stored indefinitely, so these services rely on a steady supply of new donors rather than a permanent stock', contradicting the statement.",
      "Incorrect. The passage directly addresses storage and supply, so the statement is contradicted rather than undetermined."
    ],
    marks: 1,
    workedSolution:
      "Find the comment on storage. The passage says blood cannot be stored indefinitely and that " +
      "services rely on new donors rather than a permanent stock. The statement claims a permanent " +
      "stock that never needs replacing, which the text denies, so it is False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0136: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0136",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-109",
    stem:
      "Which of the following best states the significance the passage attaches to the " +
      "discovery of blood groups?",
    options: [
      "It turned transfusion from a gamble into a routine, life-saving procedure.",
      "It eliminated the need for blood donors altogether.",
      "It proved that all human blood is essentially the same.",
      "It made the Rhesus factor irrelevant to transfusion."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says the discovery of blood groups 'turned transfusion from a gamble into a routine and life-saving procedure'.",
      "Incorrect. The passage stresses continued reliance on a steady supply of donors, so it did not remove the need for them.",
      "Incorrect. The discovery showed blood comes in different types, the opposite of all blood being the same.",
      "Incorrect. The passage presents the Rhesus factor as an added layer that still matters, not as something made irrelevant."
    ],
    marks: 1,
    workedSolution:
      "Find the passage's statement of significance. It says the discovery turned transfusion from " +
      "a gamble into a routine, life-saving procedure. Option A restates this. The distractors " +
      "contradict the passage on donors, blood variety, or the Rhesus factor.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE 110 — Fever as a defence                                       */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-110",
    title: "The Uses of a Fever",
    body:
      "A fever feels like the illness itself, and for much of history it was treated as " +
      "an enemy to be driven down at once. Modern understanding is more cautious. A rise " +
      "in body temperature during infection is not a malfunction but a coordinated " +
      "response, set in motion by the body's own signalling chemicals when it detects " +
      "certain invaders. The brain effectively shifts its target temperature upward, and " +
      "the body works to reach it.\n\n" +
      "There are reasons to think a moderate fever can help. Many bacteria and viruses " +
      "reproduce best within a narrow temperature range, and raising the body's " +
      "temperature can slow them. Some defensive processes of the immune system also " +
      "appear to work more efficiently when the body is warmer. This does not mean fever " +
      "is always beneficial or always safe: a very high temperature can itself become " +
      "dangerous, particularly in the very young, and a fever may leave a person too " +
      "exhausted to rest or take in fluids.\n\n" +
      "The practical question is therefore not whether to abolish fever but when to let a " +
      "mild one run and when to intervene. Medicines that lower temperature can bring " +
      "real comfort, yet treating every fever automatically may, in some cases, blunt a " +
      "useful response. The passage's caution cuts both ways: a fever is neither simply a " +
      "symptom to be erased nor a cure to be welcomed, but a defence whose value depends " +
      "on its degree and on the person who has it.",
    source: SRC
  });

  /* ---- vr-0137: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0137",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-110",
    stem: "According to the passage, what is a fever during infection?",
    options: [
      "A coordinated response set in motion by the body's own signalling chemicals.",
      "A malfunction of the body's temperature control.",
      "A direct effect of bacteria heating the blood.",
      "A harmless event with no influence on the course of an infection."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says a fever 'is not a malfunction but a coordinated response, set in motion by the body's own signalling chemicals'.",
      "Incorrect. The passage explicitly states a fever is 'not a malfunction', so this contradicts the text.",
      "Incorrect. The passage attributes the temperature rise to the body's signalling and an upward shift in its target temperature, not to bacteria directly heating the blood.",
      "Incorrect. The passage says a fever can slow pathogens and aid immune processes, so it is not described as having no influence."
    ],
    marks: 1,
    workedSolution:
      "Find how the passage defines a fever. It calls it not a malfunction but a coordinated " +
      "response driven by the body's own signalling chemicals. Option A states this. B contradicts " +
      "'not a malfunction'; C and D misstate the cause or effect described.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0138: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0138",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-110",
    stem:
      "Statement: A very high temperature can itself become dangerous, especially in the " +
      "very young.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'a very high temperature can itself become dangerous, particularly in the very young'.",
      "Incorrect. The passage affirms this, so the statement is not contradicted.",
      "Incorrect. The claim is stated directly, so it can be confirmed."
    ],
    marks: 1,
    workedSolution:
      "Locate the caution about high temperature. The passage says a very high temperature can " +
      "become dangerous, particularly in the very young. The statement matches this, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0139: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0139",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-110",
    stem:
      "Which of the following best captures the passage's overall position on treating fever?",
    options: [
      "Whether to lower a fever depends on its degree and on the individual, rather than always treating it.",
      "Every fever should be lowered with medicine as quickly as possible.",
      "Fever should never be treated, because it is always beneficial.",
      "Fever has no real effect on infection and so can be safely ignored."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage concludes a fever is 'a defence whose value depends on its degree and on the person who has it', and asks 'when to let a mild one run and when to intervene'.",
      "Incorrect. The passage warns that treating every fever automatically may blunt a useful response, so it does not endorse always lowering fever quickly.",
      "Incorrect. The passage says fever is not always beneficial or safe, so it does not claim fever should never be treated.",
      "Incorrect. The passage describes fever slowing pathogens and aiding immunity, so it does not say fever has no effect."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph states the position: fever is neither simply a symptom to erase nor a " +
      "cure to welcome, and whether to treat it depends on degree and person. Option A captures " +
      "this balance. B, C, and D each take one extreme the passage explicitly rejects.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0140: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0140",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-110",
    stem:
      "Statement: Medicines that lower fever are more expensive than they were in the past.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage mentions fever-lowering medicines but says nothing about their cost, so 'True' is unsupported.",
      "Incorrect. The passage does not deny anything about their cost either; it simply does not discuss price.",
      "Correct. The passage notes that medicines lowering temperature 'can bring real comfort' but gives no information about their cost or how it has changed, so this cannot be determined."
    ],
    marks: 1,
    workedSolution:
      "The passage discusses what fever-lowering medicines do (bring comfort, possibly blunt a " +
      "useful response) but never mentions their price or any change in it. With no such " +
      "information, the statement is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
