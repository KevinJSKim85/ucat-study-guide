/*
 * vr-b.js — Verbal Reasoning practice questions (set B).
 *
 * Authors 10 original passages (vr-p-111 .. vr-p-120) on Humanities & Society
 * themes and 40 items (vr-0141 .. vr-0180) across both VR engines:
 *   - tfct       (True / False / Can't Tell — 3 options, mcq)   ~35%
 *   - bestAnswer (4 options, mcq)                               ~65%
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
      "[UCAT] vr-b.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ====================================================================== */
  /* PASSAGE vr-p-111 — Coffee houses: the decline angle                    */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-111",
    title: "Why the Coffee House Faded",
    body:
      "By the middle of the eighteenth century the English coffee house, once the " +
      "noisy heart of public conversation, had begun to lose its grip on social " +
      "life. Several pressures worked against it at once. The most exclusive houses " +
      "started to charge subscriptions and admit members only, gradually hardening " +
      "into the private gentlemen's clubs of a later age. A room that had welcomed " +
      "anyone with a penny became a room that welcomed only those on a list.\n\n" +
      "Taste was shifting as well. Tea, cheaper to brew at home and easy to serve to " +
      "guests, drew sociable drinking back into the household and especially gave " +
      "women a respectable beverage to offer in a setting the coffee house had " +
      "rarely opened to them. At the same time the newspapers and journals that " +
      "customers had once gone out to read were now delivered to subscribers' doors, " +
      "so the house lost its near-monopoly on fresh news.\n\n" +
      "None of this happened by decree, and the coffee house did not vanish; many " +
      "simply changed function, becoming chop-houses, auction rooms, or offices for " +
      "the trades that had first gathered in them. What disappeared was the " +
      "particular thing the coffee house had been: a cheap, open, talkative space " +
      "where strangers of different ranks met as equals over a shared table.",
    source: SRC
  });

  /* ---- vr-0141: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0141",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-111",
    stem:
      "Statement: The decline of the coffee house was caused mainly by a royal " +
      "ban on the houses.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage states 'None of this happened by decree', which rules out an official ban as the cause.",
      "Correct. The passage explicitly says the change came about through subscriptions, the rise of tea, and home-delivered news, and that 'None of this happened by decree' — directly contradicting the idea of a royal ban.",
      "Incorrect. The passage gives enough information to judge the statement: it names the actual pressures and denies that any decree was involved, so the answer is not undetermined."
    ],
    marks: 1,
    workedSolution:
      "The statement claims a royal ban was the main cause. The passage lists three " +
      "non-governmental pressures (private subscriptions, the spread of tea, " +
      "home-delivered news) and says plainly 'None of this happened by decree'. A " +
      "decree is exactly what a royal ban would be, so the text contradicts the " +
      "statement: False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0142: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0142",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-111",
    stem:
      "According to the passage, why did the spread of tea contribute to the coffee " +
      "house's decline?",
    options: [
      "Tea moved sociable drinking back into the home and gave women a respectable drink to serve there.",
      "Tea was healthier than coffee and kept customers more alert.",
      "Tea was banned in coffee houses, so drinkers had to go elsewhere.",
      "Tea was more expensive, so only wealthy members could afford it."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says tea, 'cheaper to brew at home', 'drew sociable drinking back into the household' and gave women 'a respectable beverage to offer' in a setting coffee houses had rarely opened to them.",
      "Incorrect. The passage makes no claim about tea being healthier or about alertness; that idea is not in the text.",
      "Incorrect. The passage never says tea was banned in coffee houses; the shift was about home drinking, not a prohibition.",
      "Incorrect. The passage describes tea as 'cheaper to brew at home', the opposite of more expensive."
    ],
    marks: 1,
    workedSolution:
      "Find the tea sentence. It gives two linked reasons: tea was cheaper to brew " +
      "at home, pulling sociable drinking into the household, and it suited women in " +
      "a domestic setting the coffee house had rarely admitted them to. Option A " +
      "captures both. B introduces health/alertness not in the text; C invents a " +
      "ban; D reverses the stated price.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0143: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0143",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-111",
    stem:
      "Which statement best describes what the passage says happened to coffee-house " +
      "buildings themselves?",
    options: [
      "Many survived but changed function, becoming chop-houses, auction rooms, or trade offices.",
      "Almost all were demolished once subscriptions were introduced.",
      "They were converted by law into private clubs across the country.",
      "They were left empty because news was now delivered to homes."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states 'the coffee house did not vanish; many simply changed function, becoming chop-houses, auction rooms, or offices for the trades that had first gathered in them.'",
      "Incorrect. The passage says the houses 'did not vanish'; it does not mention demolition.",
      "Incorrect. Only 'the most exclusive houses' hardened into clubs, and the passage says the change happened without decree, not by law.",
      "Incorrect. Home-delivered news is given as one pressure on the institution, not as a reason the buildings stood empty; the passage says many were reused."
    ],
    marks: 1,
    workedSolution:
      "The closing paragraph distinguishes the institution from the buildings: the " +
      "particular social space disappeared, but the premises often survived with new " +
      "uses (chop-houses, auction rooms, trade offices). Option A matches that " +
      "directly. B and D contradict 'did not vanish'; C overgeneralises the clubs " +
      "point, which applied only to the most exclusive houses.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0144: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0144",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-111",
    stem: "Which of the following best expresses the main point of the passage?",
    options: [
      "The coffee house lost its distinctive role as an open, cheap, mixed-rank meeting place through several gradual social changes rather than by any single ban.",
      "Tea permanently replaced coffee as the nation's favourite drink.",
      "Private gentlemen's clubs were a worse institution than the coffee houses they replaced.",
      "Newspapers destroyed the coffee house by making it unnecessary to leave home."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage attributes the decline to a combination of subscriptions, tea, and home-delivered news ('Several pressures worked against it at once'), stresses 'None of this happened by decree', and defines what was lost as the open, cheap, equal-rank space.",
      "Incorrect. The passage discusses tea as one social pressure; it makes no claim that tea 'permanently' became the national favourite.",
      "Incorrect. The passage describes the shift to clubs neutrally and offers no judgement that clubs were 'worse'.",
      "Incorrect. Home-delivered news is only one of several causes; singling it out as the destroyer misrepresents the passage's emphasis on combined pressures."
    ],
    marks: 1,
    workedSolution:
      "A main-point answer must cover the whole passage and match its emphasis. The " +
      "text repeatedly frames the decline as gradual and multi-causal ('Several " +
      "pressures', 'None of this happened by decree') and ends by naming exactly what " +
      "was lost. Option A states that thesis. B, C, and D each elevate one detail or " +
      "add a judgement the passage does not make.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-112 — Urban planning & green space                        */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-112",
    title: "Room to Breathe",
    body:
      "When the reformer Ebenezer Howard set out his idea of the 'garden city' at " +
      "the end of the nineteenth century, he was reacting to towns that had grown " +
      "faster than anyone could plan for. Factory districts had filled in almost " +
      "every open plot, and many working families lived far from any park or field. " +
      "Howard's proposal was for new, deliberately limited towns ringed by farmland, " +
      "in which housing, industry, and green space were laid out together from the " +
      "start rather than added as an afterthought.\n\n" +
      "Two such towns were eventually built in England, and although neither grew to " +
      "the size Howard imagined, the principle behind them spread widely. Planners " +
      "came to treat parks, allotments, and tree-lined streets not as decoration but " +
      "as part of the basic equipment of a healthy town. Later studies of city life " +
      "lent support to the instinct: residents living within a short walk of a park " +
      "reported using it often, and districts with more greenery tended to be cooler " +
      "in summer because plants shade surfaces and release moisture.\n\n" +
      "Green space is not free, however. Land set aside for a park cannot be sold for " +
      "housing, and parks must be maintained year after year. Howard's own answer was " +
      "that the town should own its land collectively, so that rising land values " +
      "paid for the upkeep of the very amenities that raised them. Whether or not " +
      "that mechanism is adopted, his central claim has proved durable: a town is " +
      "planned badly if it leaves no room to breathe.",
    source: SRC
  });

  /* ---- vr-0145: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0145",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-112",
    stem:
      "Statement: More than two garden cities were eventually built in England.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says 'Two such towns were eventually built in England', which is not more than two.",
      "Correct. The passage states exactly 'Two such towns were eventually built in England', so the claim of more than two is contradicted.",
      "Incorrect. The passage gives a specific number (two), so the statement can be judged rather than left undetermined."
    ],
    marks: 1,
    workedSolution:
      "The passage states a precise figure: 'Two such towns were eventually built in " +
      "England.' 'More than two' conflicts with 'two', so the statement is False. A " +
      "stated number makes this determinable, not a Can't Tell.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0146: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0146",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-112",
    stem:
      "Statement: Districts with more greenery tended to be cooler in summer than " +
      "districts with less.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states that 'districts with more greenery tended to be cooler in summer because plants shade surfaces and release moisture.'",
      "Incorrect. The passage affirms the cooling effect of greenery rather than denying it, so the statement is not contradicted.",
      "Incorrect. The passage directly reports the comparison and even gives the mechanism, so it can be determined."
    ],
    marks: 1,
    workedSolution:
      "Locate the studies sentence. It says directly that greener districts 'tended " +
      "to be cooler in summer', with the mechanism (shade and released moisture). " +
      "The statement restates this, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0147: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0147",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-112",
    stem:
      "What does the passage identify as the distinctive feature of Howard's garden " +
      "city proposal?",
    options: [
      "Housing, industry, and green space were planned together from the start rather than added afterwards.",
      "The towns were intended to grow without any limit on their size.",
      "Parks were to be funded entirely by the national government.",
      "Factories were to be banned from the new towns altogether."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says housing, industry, and green space were to be 'laid out together from the start rather than added as an afterthought.'",
      "Incorrect. The passage describes the towns as 'deliberately limited', the opposite of unlimited growth.",
      "Incorrect. Howard's answer was collective town ownership of land, not national-government funding; the passage names no national funder.",
      "Incorrect. The proposal integrated industry into the plan; it did not ban factories."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph contrasts unplanned towns with Howard's idea: limited " +
      "towns in which the three elements were 'laid out together from the start'. " +
      "Option A states that integration. B reverses 'deliberately limited'; C swaps " +
      "in a funder the passage does not mention; D contradicts the inclusion of " +
      "industry.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0148: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0148",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-112",
    stem:
      "How did Howard propose to pay for maintaining a town's green space?",
    options: [
      "Through collective town ownership of land, so rising land values funded the upkeep of the amenities that raised them.",
      "By charging an entry fee to every park in the town.",
      "By selling some park land for housing whenever upkeep was due.",
      "By relying on private donations from wealthy residents."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'the town should own its land collectively, so that rising land values paid for the upkeep of the very amenities that raised them.'",
      "Incorrect. The passage mentions no entry fees; the funding mechanism described is collective land ownership.",
      "Incorrect. The passage presents selling land for housing as the cost of green space, not as Howard's funding method.",
      "Incorrect. Private donations are not mentioned anywhere in the passage."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph poses the cost problem and gives Howard's answer verbatim: " +
      "collective land ownership letting rising land values pay for upkeep. Option A " +
      "matches. B and D introduce funding methods absent from the text; C describes " +
      "the trade-off the proposal was meant to avoid.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-113 — How languages borrow words                          */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-113",
    title: "Words on Loan",
    body:
      "No living language keeps to itself. When speakers of one tongue meet speakers " +
      "of another through trade, conquest, migration, or simple curiosity, words " +
      "cross between them. Linguists call these travellers 'loanwords', though the " +
      "term is misleading: a borrowed word is never given back, and the lending " +
      "language loses nothing by the exchange. English is an unusually heavy " +
      "borrower. Its everyday core is Germanic, yet centuries of contact have laid " +
      "down thick layers of French, Latin, and Norse, alongside scattered terms from " +
      "dozens of other languages.\n\n" +
      "Borrowing usually follows need or prestige. A community that meets an " +
      "unfamiliar object, food, or idea often takes the foreign name along with the " +
      "thing itself, which is why words for spices and fabrics so frequently travel. " +
      "Where one language carries social prestige, its words may be adopted even when " +
      "a native equivalent already exists, lending an air of learning or fashion. " +
      "Over time a loanword may be reshaped to fit its new home, its sounds and " +
      "spelling adjusted until speakers no longer sense it as foreign at all.\n\n" +
      "Purists have often resisted the traffic, urging that native words be coined " +
      "instead of foreign ones admitted. Such campaigns occasionally succeed for a " +
      "single term, but they rarely hold a language as a whole. The pattern of " +
      "history runs the other way: the languages that borrow most freely are usually " +
      "those whose speakers have had the widest contact with the world.",
    source: SRC
  });

  /* ---- vr-0149: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0149",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-113",
    stem:
      "Statement: The term 'loanword' is misleading because a borrowed word is " +
      "never returned to the language it came from.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states the term is misleading because 'a borrowed word is never given back, and the lending language loses nothing by the exchange.'",
      "Incorrect. The passage agrees the term is misleading for this reason rather than denying it.",
      "Incorrect. The passage states the reason explicitly, so the statement can be judged true."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph calls 'loanword' misleading and explains why: the word is " +
      "'never given back'. The statement restates that reasoning, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0150: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0150",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-113",
    stem:
      "According to the passage, why do words for spices and fabrics travel between " +
      "languages so often?",
    options: [
      "An unfamiliar object is frequently taken into a language together with its foreign name.",
      "Spices and fabrics are the only goods ever traded between language communities.",
      "Such words are always easier to pronounce than native words.",
      "Purists have specifically encouraged the borrowing of trade terms."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says a community meeting 'an unfamiliar object, food, or idea often takes the foreign name along with the thing itself, which is why words for spices and fabrics so frequently travel.'",
      "Incorrect. The passage gives spices and fabrics as examples, not as the only traded goods; this overstates the text.",
      "Incorrect. Ease of pronunciation is not given as the reason; the passage cites taking the name with the object.",
      "Incorrect. Purists in the passage resist borrowing rather than encourage it."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph links borrowing to need: a new object brings its foreign " +
      "name with it, the stated reason spice and fabric words travel. Option A " +
      "matches. B overgeneralises the example; C invents a pronunciation reason; D " +
      "reverses the purists' role.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0151: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0151",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-113",
    stem:
      "What does the passage say can happen to a loanword over time?",
    options: [
      "Its sounds and spelling may be reshaped until speakers no longer sense it as foreign.",
      "It is eventually returned to the language that lent it.",
      "It always keeps its original foreign spelling unchanged.",
      "It must be replaced by a native equivalent within a generation."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states a loanword 'may be reshaped to fit its new home, its sounds and spelling adjusted until speakers no longer sense it as foreign at all.'",
      "Incorrect. The passage explicitly says a borrowed word is 'never given back', so it is not returned.",
      "Incorrect. The passage describes spelling being 'adjusted', contradicting the idea that it stays unchanged.",
      "Incorrect. The passage says purist replacement campaigns 'rarely hold'; it does not say replacement is required."
    ],
    marks: 1,
    workedSolution:
      "The end of the second paragraph describes assimilation: sounds and spelling " +
      "adjusted until the word no longer feels foreign. Option A states this. B " +
      "contradicts 'never given back'; C contradicts 'adjusted'; D contradicts the " +
      "claim that replacement campaigns rarely succeed.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0152: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0152",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-113",
    stem:
      "Which of the following best captures the passage's overall view of " +
      "linguistic borrowing?",
    options: [
      "Borrowing is a normal result of contact between peoples, and the languages that borrow most freely are usually those whose speakers have had the widest contact with the world.",
      "Borrowing weakens a language and should be resisted wherever possible.",
      "Borrowing happens only when one language is forced upon another by conquest.",
      "Borrowing is a recent development confined to the English language."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage opens by saying 'No living language keeps to itself' and closes that the freest borrowers are those 'whose speakers have had the widest contact with the world', framing borrowing as a natural outcome of contact.",
      "Incorrect. The passage notes the lending language 'loses nothing' and treats borrowing as normal; it does not endorse the purist view that borrowing weakens a language.",
      "Incorrect. The passage lists 'trade, conquest, migration, or simple curiosity' as routes; conquest is only one, so 'only when forced' is too narrow.",
      "Incorrect. The passage presents borrowing as a general historical pattern across many languages, not a recent or English-only phenomenon."
    ],
    marks: 1,
    workedSolution:
      "The framing sentences bookend the passage: borrowing is universal among living " +
      "languages and correlates with breadth of contact. Option A states both. B " +
      "adopts the purist stance the passage rejects; C and D narrow a broad, " +
      "multi-route, cross-language pattern to a single cause or language.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-114 — Museum artefact repatriation                        */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-114",
    title: "Whose Past Is It?",
    body:
      "Few debates divide the museum world as sharply as the question of " +
      "repatriation: whether objects taken from one country, often during a period " +
      "of empire, should be returned to the place they came from. Those who argue " +
      "for return stress that many artefacts left their homelands under coercion or " +
      "outright theft, and that a community has a strong claim to the things its " +
      "ancestors made. To keep such objects abroad, they say, is to keep a wound " +
      "open.\n\n" +
      "Defenders of the large 'universal' museums answer differently. They point out " +
      "that gathering the works of many cultures under one roof lets visitors compare " +
      "civilisations they could never travel to see, and that a free public museum " +
      "makes that encounter available to anyone. Some add a practical worry: that a " +
      "returned object might go to an institution with less money for conservation, " +
      "though supporters of return reject this as condescending and point to " +
      "well-equipped museums in the requesting countries.\n\n" +
      "In recent years the ground has shifted toward compromise. Rather than treating " +
      "the choice as all-or-nothing, some museums have agreed to long-term loans, " +
      "shared ownership, or the return of a few especially significant pieces while " +
      "keeping the rest. Such arrangements rarely satisfy everyone, but they reflect " +
      "a growing sense that the question is less about who holds legal title than " +
      "about how the holders of the past choose to treat the communities whose " +
      "history they keep.",
    source: SRC
  });

  /* ---- vr-0153: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0153",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-114",
    stem:
      "Statement: Supporters of returning artefacts accept that requesting countries " +
      "generally lack museums equipped to conserve them.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says supporters of return 'reject this as condescending and point to well-equipped museums in the requesting countries', so they do not accept it.",
      "Correct. The passage states that supporters of return reject the conservation worry as condescending and cite well-equipped museums in the requesting countries, directly contradicting the statement.",
      "Incorrect. The passage records the supporters' response explicitly, so the statement can be judged rather than left undetermined."
    ],
    marks: 1,
    workedSolution:
      "The conservation worry belongs to defenders of universal museums. The passage " +
      "says supporters of return 'reject this as condescending' and point to " +
      "well-equipped museums in requesting countries. That is the opposite of " +
      "accepting a lack of facilities, so the statement is False.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0154: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0154",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-114",
    stem:
      "Statement: The author believes artefacts should always be returned to their " +
      "country of origin.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage presents both sides and favours compromise; it does not state that the author endorses always returning artefacts.",
      "Incorrect. The passage does not argue against return either; it describes arguments on both sides without declaring the author's own verdict.",
      "Correct. The passage lays out the arguments for and against return and notes a shift toward compromise, but it never states the author's personal position, so a fixed 'always return' view cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "Watch for an opinion the passage never voices. The author reports both camps " +
      "and a trend toward compromise but does not endorse a blanket 'always return' " +
      "rule. With no stated authorial verdict, the statement cannot be confirmed or " +
      "denied: Can't Tell.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0155: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0155",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-114",
    stem:
      "What is the main argument the passage attributes to defenders of large " +
      "'universal' museums?",
    options: [
      "Gathering many cultures under one roof lets a wide public compare civilisations they could not otherwise see.",
      "Artefacts legally belong to whoever first removed them from their homeland.",
      "Returning objects is always cheaper than keeping them.",
      "Communities have no genuine claim to the works of their ancestors."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says such museums let 'visitors compare civilisations they could never travel to see' and that a free public museum 'makes that encounter available to anyone.'",
      "Incorrect. The passage frames the issue as moving beyond legal title; it does not have the defenders rest their case on a right of the remover.",
      "Incorrect. Cost is raised only as a conservation worry, not as a claim that return is cheaper.",
      "Incorrect. Denying the community's claim is not the defenders' argument; the passage gives that claim to the pro-return side and does not have defenders reject it outright."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph states the defenders' core point: a single collection " +
      "enables comparison across cultures for a broad public. Option A matches. B and " +
      "D attribute positions the passage does not give the defenders; C misuses the " +
      "conservation point.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0156: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0156",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-114",
    stem:
      "What does the passage say has changed in the repatriation debate in recent " +
      "years?",
    options: [
      "Some museums now pursue compromises such as long-term loans, shared ownership, or returning a few key pieces.",
      "All major museums have agreed to return their entire collections.",
      "Requesting countries have stopped asking for objects back.",
      "Courts have settled the question by awarding legal title to the museums."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'some museums have agreed to long-term loans, shared ownership, or the return of a few especially significant pieces while keeping the rest.'",
      "Incorrect. The compromises involve keeping most objects while returning a few; the passage does not describe wholesale return.",
      "Incorrect. The passage does not say requesting countries have stopped asking; the shift is on the museums' side.",
      "Incorrect. The passage says the question is now seen as 'less about who holds legal title', so it has not been settled in court."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph describes a move toward compromise: loans, shared " +
      "ownership, or selective return. Option A states this. B overshoots to total " +
      "return; C invents a halt in requests; D contradicts the passage's downplaying " +
      "of legal title.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-115 — The printing press                                  */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-115",
    title: "The Press and Its Discontents",
    body:
      "The printing press with movable metal type, developed in Europe in the " +
      "middle of the fifteenth century, is often credited with transforming the " +
      "spread of knowledge. The claim is fair, but it is worth being precise about " +
      "what changed. Books had been copied for centuries before the press, by hand, " +
      "in workshops where a single volume might take months. Printing did not invent " +
      "the book; it made the book cheap and abundant, so that a text once owned by a " +
      "handful of institutions could be held by thousands of readers.\n\n" +
      "Abundance had effects beyond simple availability. When many identical copies " +
      "of a work existed, scholars in different cities could refer to the very same " +
      "page, and errors could be corrected across a whole edition at once rather than " +
      "creeping in copy by copy. New kinds of writing flourished: cheap pamphlets " +
      "could answer one another within weeks, and ideas spread faster than any " +
      "authority could review them.\n\n" +
      "That last point cut both ways. The same machine that carried learning also " +
      "carried propaganda, libel, and error, and rulers who at first welcomed the " +
      "press soon tried to license and censor it. Printing, in short, did not by " +
      "itself decide what people would read or believe. It enlarged the audience and " +
      "quickened the exchange, and left the harder questions of truth and authority " +
      "exactly where they had always been.",
    source: SRC
  });

  /* ---- vr-0157: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0157",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-115",
    stem:
      "Statement: Before the printing press, books did not exist.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says books 'had been copied for centuries before the press, by hand', so they existed.",
      "Correct. The passage states books were copied by hand for centuries before printing and that printing 'did not invent the book', directly contradicting the claim that books did not exist.",
      "Incorrect. The passage clearly addresses pre-press books, so the statement can be judged false rather than left undetermined."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph says books were hand-copied for centuries before the press " +
      "and that printing 'did not invent the book'. So books existed beforehand, and " +
      "the statement is False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0158: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0158",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-115",
    stem:
      "According to the passage, what did the printing press primarily change about " +
      "books?",
    options: [
      "It made books cheap and abundant, so a text once held by a few institutions could reach thousands of readers.",
      "It invented the book for the first time.",
      "It made every book error-free and impossible to censor.",
      "It allowed a single book to be produced more slowly but more beautifully."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says printing 'made the book cheap and abundant, so that a text once owned by a handful of institutions could be held by thousands of readers.'",
      "Incorrect. The passage explicitly states printing 'did not invent the book.'",
      "Incorrect. The passage says the press also carried 'propaganda, libel, and error' and that rulers tried to censor it, so neither error-free nor uncensorable.",
      "Incorrect. The passage says printing made books faster and more abundant, not slower; hand-copying was the slow method."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph pins down the change: not invention but cheapness and " +
      "abundance, widening ownership. Option A matches. B contradicts 'did not invent " +
      "the book'; C ignores the libel/censorship points; D reverses the speed of " +
      "production.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0159: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0159",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-115",
    stem:
      "Why, according to the passage, did the existence of many identical copies " +
      "help scholarship?",
    options: [
      "Scholars in different cities could cite the same page, and errors could be corrected across a whole edition at once.",
      "It meant no book ever again contained a mistake.",
      "It allowed each scholar to keep a unique handwritten version.",
      "It prevented rulers from ever licensing printed works."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says scholars 'could refer to the very same page, and errors could be corrected across a whole edition at once rather than creeping in copy by copy.'",
      "Incorrect. The passage describes correcting errors across an edition, not eliminating all mistakes forever.",
      "Incorrect. Unique handwritten versions describe the pre-press situation the passage contrasts with printing.",
      "Incorrect. The passage says rulers did try to license and censor the press, so it did not prevent licensing."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph gives two benefits of identical copies: shared reference " +
      "to the same page and edition-wide correction. Option A states both. B " +
      "overstates correction into perfection; C describes the older hand-copy world; " +
      "D contradicts the censorship point.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0160: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0160",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-115",
    stem: "Which statement best expresses the passage's overall argument?",
    options: [
      "The press enlarged the audience for writing and quickened the exchange of ideas, but did not by itself resolve questions of truth and authority.",
      "The press guaranteed that accurate knowledge would always defeat propaganda.",
      "The press was harmful overall because it spread libel and error.",
      "The press mattered only because it produced more beautiful books."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The closing paragraph says printing 'enlarged the audience and quickened the exchange, and left the harder questions of truth and authority exactly where they had always been.'",
      "Incorrect. The passage stresses that the press carried propaganda as readily as learning, so it did not guarantee truth's victory.",
      "Incorrect. The passage is balanced, noting both learning and abuse; it does not conclude the press was harmful overall.",
      "Incorrect. Beauty of books is not the passage's point; abundance and quickened exchange are."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph is explicitly even-handed: the press widened and quickened " +
      "circulation but left truth and authority unresolved. Option A restates that " +
      "thesis. B and C take one side of an argument the passage deliberately " +
      "balances; D fixes on a detail the passage does not emphasise.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-116 — Public libraries                                    */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-116",
    title: "The Free Shelf",
    body:
      "The idea that a town should provide books to all its residents at no charge " +
      "is younger than it seems. For most of history, large collections of books " +
      "belonged to monasteries, universities, or private owners, and a reader " +
      "without connections had little hope of reaching them. Subscription libraries, " +
      "which lent books to members who paid an annual fee, widened access in the " +
      "eighteenth century, but they still shut out anyone who could not afford the " +
      "subscription.\n\n" +
      "The tax-funded public library, free at the point of use, was a deliberate " +
      "break with that pattern. Its champions argued that an educated population " +
      "benefited everyone, and that reading should not be a privilege of those who " +
      "could pay. Critics replied that taxpayers should not be made to fund the " +
      "reading of others, and that charity or subscription could do the job without " +
      "public money. Where public libraries were established, they were usually " +
      "funded by local rates and run by the local council rather than the national " +
      "government.\n\n" +
      "What a library offered, its supporters insisted, was not only books but a kind " +
      "of room rare in a crowded city: warm, quiet, and open to anyone, regardless " +
      "of whether they borrowed anything at all. That promise, of a public space " +
      "with no entry fee and no expectation of purchase, helps explain why libraries " +
      "have survived long after cheap paperbacks and, later, the internet were " +
      "supposed to make them obsolete.",
    source: SRC
  });

  /* ---- vr-0161: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0161",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-116",
    stem:
      "Statement: Subscription libraries allowed anyone to borrow books regardless " +
      "of ability to pay.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says subscription libraries 'still shut out anyone who could not afford the subscription', so access was not open to all.",
      "Correct. The passage states subscription libraries lent only to fee-paying members and 'shut out anyone who could not afford the subscription', contradicting the statement.",
      "Incorrect. The passage describes the fee barrier directly, so the statement can be judged false."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph says subscription libraries lent to members who paid a fee " +
      "and shut out those who could not afford it. That contradicts 'anyone " +
      "regardless of ability to pay', so the statement is False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0162: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0162",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-116",
    stem:
      "What argument does the passage attribute to critics of the tax-funded public " +
      "library?",
    options: [
      "Taxpayers should not be made to fund others' reading, which charity or subscription could support instead.",
      "Books were already too cheap for a library to be worthwhile.",
      "Libraries should be run by the national government, not local councils.",
      "An educated population brought no benefit to the wider community."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says critics replied 'that taxpayers should not be made to fund the reading of others, and that charity or subscription could do the job without public money.'",
      "Incorrect. The cheap-paperback point appears later as something libraries outlasted, not as a critic's argument.",
      "Incorrect. The national-versus-local point is raised as a fact about how libraries were run, not as a criticism.",
      "Incorrect. The benefit of an educated population is the champions' argument; the passage does not have critics deny it."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph states the critics' case directly: objection to public " +
      "funding plus the claim that charity or subscription could substitute. Option A " +
      "matches. B, C, and D pull in points from elsewhere or invert who said them.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0163: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0163",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-116",
    stem:
      "Beyond lending books, what value does the passage say supporters claimed for " +
      "libraries?",
    options: [
      "A warm, quiet public room open to anyone, with no entry fee and no expectation of purchase.",
      "A guaranteed source of profit for the local council.",
      "A place reserved for residents who held a paid membership.",
      "A replacement for schools and universities."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says a library offered 'a kind of room ... warm, quiet, and open to anyone', a 'public space with no entry fee and no expectation of purchase.'",
      "Incorrect. The passage describes libraries as tax-funded and free, not as a profit source.",
      "Incorrect. Paid membership describes subscription libraries, which the public library was a break from.",
      "Incorrect. The passage does not claim libraries replaced schools or universities."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph names the extra value: an open, fee-free public room. " +
      "Option A states it. B contradicts 'free at the point of use'; C describes the " +
      "subscription model; D adds a claim absent from the text.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0164: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0164",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-116",
    stem:
      "Which of the following best states the main idea of the passage?",
    options: [
      "The free public library was a deliberate departure from earlier paid or restricted access, and its appeal as an open public space has helped it survive predictions of obsolescence.",
      "Subscription libraries were always superior to public ones.",
      "Public libraries failed once cheap paperbacks and the internet appeared.",
      "Libraries matter only because they store books that cannot be found elsewhere."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage traces the move from restricted collections to the free public library and ends by explaining its survival through the appeal of an open, fee-free space.",
      "Incorrect. The passage presents the public library as a deliberate improvement on subscription access, not the reverse.",
      "Incorrect. The passage says libraries 'survived long after' paperbacks and the internet were 'supposed to make them obsolete', i.e. they did not fail.",
      "Incorrect. The passage stresses the library as a public space, not merely as unique storage; this misses its central point."
    ],
    marks: 1,
    workedSolution:
      "The passage's arc runs from restricted access to a free public institution and " +
      "explains its endurance by the open-space promise. Option A captures both the " +
      "history and the survival point. B inverts the comparison; C contradicts " +
      "'survived'; D reduces the argument to storage.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-117 — Folklore & oral tradition                           */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-117",
    title: "Tales Without Authors",
    body:
      "A folk tale has no author in the ordinary sense. It is told, heard, and told " +
      "again, and at each retelling the teller may shorten a scene, sharpen a joke, " +
      "or bend the ending toward a listening audience. Over generations a story can " +
      "drift far from any single origin, until what survives is less a fixed text " +
      "than a shape that many tellers have worn smooth. For this reason scholars " +
      "speak of 'versions' rather than of a correct original.\n\n" +
      "When folklorists in the nineteenth century began writing such tales down, they " +
      "changed the thing they studied. A printed version freezes one performance and " +
      "lends it an authority the oral tale never claimed, and collectors sometimes " +
      "tidied the language or stitched several tellings into one. The written record " +
      "preserved stories that might otherwise have been lost, yet it also risked " +
      "presenting a single version as the story, flattening the variety that was the " +
      "tradition's living feature.\n\n" +
      "Oral tradition carries more than entertainment. Tales encode warnings, " +
      "customs, and the values a community wants its young to absorb, and the act of " +
      "telling binds a group together in a shared evening. A society without writing " +
      "is not a society without memory; it simply keeps its memory in voices rather " +
      "than on shelves, and trusts the next generation to carry the telling onward.",
    source: SRC
  });

  /* ---- vr-0165: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0165",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-117",
    stem:
      "Statement: Writing folk tales down can give one telling an authority that the " +
      "spoken tale never claimed.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states 'A printed version freezes one performance and lends it an authority the oral tale never claimed.'",
      "Incorrect. The passage affirms this effect of writing rather than denying it.",
      "Incorrect. The passage states the point directly, so it can be judged true rather than left undetermined."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph says a printed version 'lends it an authority the oral " +
      "tale never claimed'. The statement restates this, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0166: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0166",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-117",
    stem:
      "Statement: The folk tales collected in the nineteenth century were more " +
      "popular with audiences than the operas of the same period.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage makes no comparison between folk tales and operas, so it cannot support the claim.",
      "Incorrect. The passage neither denies nor addresses any comparison with operas, so it does not contradict the claim.",
      "Correct. The passage never mentions operas or compares the popularity of folk tales with any other form, so the statement cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "Scan for any mention of operas or a popularity comparison. The passage " +
      "discusses how tales were told and recorded but says nothing about operas or " +
      "relative popularity. With no relevant information, the answer is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0167: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0167",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-117",
    stem:
      "Why do scholars speak of 'versions' of a folk tale rather than a correct " +
      "original?",
    options: [
      "Each retelling can alter the story, so over generations it drifts from any single origin.",
      "The original author's name has usually been forgotten.",
      "Folk tales were never told the same way twice on purpose, to confuse outsiders.",
      "Printed versions are always more accurate than spoken ones."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says at each retelling the teller may change the tale, so 'a story can drift far from any single origin', which is why scholars speak of versions.",
      "Incorrect. The passage says a folk tale 'has no author in the ordinary sense', not that a known author was forgotten.",
      "Incorrect. The passage attributes changes to natural retelling, not to a deliberate aim of confusing outsiders.",
      "Incorrect. The passage warns that printed versions can mislead by freezing one telling; it does not call them more accurate."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph explains 'versions': retellings change the tale until it " +
      "drifts from any origin, leaving no single correct text. Option A states this. " +
      "B assumes a forgotten author the passage denies; C invents a motive; D " +
      "contradicts the passage's caution about printed tales.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0168: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0168",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-117",
    stem:
      "Which statement best captures the passage's view of oral tradition?",
    options: [
      "A society without writing still preserves its memory and values, keeping them in voices rather than on shelves.",
      "Oral tradition is purely a form of entertainment with no deeper purpose.",
      "A society without writing necessarily forgets its past within a generation.",
      "Oral tradition became worthless once folklorists began writing tales down."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states 'A society without writing is not a society without memory; it simply keeps its memory in voices rather than on shelves.'",
      "Incorrect. The passage says tales 'encode warnings, customs, and ... values', so they carry 'more than entertainment.'",
      "Incorrect. The passage explicitly denies that a writingless society lacks memory; it carries memory onward through telling.",
      "Incorrect. The passage credits writing with preserving stories while warning of its costs; it does not say oral tradition became worthless."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph states the thesis: oral cultures keep memory and values in " +
      "voices, not on shelves. Option A restates it. B ignores the 'more than " +
      "entertainment' line; C contradicts 'not a society without memory'; D " +
      "overstates the costs of writing.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-118 — The history of cartography                          */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-118",
    title: "The Map Is Not the Territory",
    body:
      "A map is a claim about the world as much as a picture of it. Every map leaves " +
      "things out, for to show a coastline at full size would require a sheet the " +
      "size of the coast itself. The mapmaker must choose a scale, decide which " +
      "features matter, and find a way to flatten a curved earth onto a flat page. " +
      "None of these choices is neutral, and each one shapes what the user of the " +
      "map can see.\n\n" +
      "The problem of flattening is unavoidable. Any attempt to represent the round " +
      "surface of the earth on a plane must distort something: areas, shapes, " +
      "distances, or directions. A projection useful for steering a ship along a " +
      "constant compass bearing, for instance, badly exaggerates the size of land " +
      "near the poles, so that on such a map a northern island can loom far larger " +
      "than a tropical continent that in truth dwarfs it. There is no single correct " +
      "projection, only projections suited to different purposes.\n\n" +
      "Because maps direct attention, they have always carried more than geography. A " +
      "ruler might commission a map that placed the capital at the centre of the " +
      "known world, and a frontier drawn boldly could assert a claim no treaty had " +
      "yet settled. To read an old map well is therefore to ask not only what it " +
      "shows but who made it, for whom, and what they wished the viewer to believe.",
    source: SRC
  });

  /* ---- vr-0169: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0169",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-118",
    stem:
      "Statement: It is possible to flatten the earth's surface onto a page without " +
      "distorting anything.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says any attempt to flatten the earth 'must distort something', so distortion-free flattening is not possible.",
      "Correct. The passage states 'Any attempt to represent the round surface of the earth on a plane must distort something', directly contradicting the statement.",
      "Incorrect. The passage settles the matter explicitly, so the statement can be judged false rather than left open."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph states the rule plainly: flattening the round earth 'must " +
      "distort something'. That makes distortion-free flattening impossible, so the " +
      "statement is False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0170: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0170",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-118",
    stem:
      "Why, according to the passage, must every map leave things out?",
    options: [
      "Showing a coastline at full size would need a sheet as large as the coast itself.",
      "Mapmakers are not skilled enough to include every feature.",
      "Including everything would make a map politically dangerous.",
      "Users prefer maps that show as little as possible."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'to show a coastline at full size would require a sheet the size of the coast itself', which is why maps must omit.",
      "Incorrect. The passage attributes omission to the impossibility of full-size representation, not to a lack of skill.",
      "Incorrect. Political uses of maps appear later, but they are not given as the reason maps must leave things out.",
      "Incorrect. The passage does not claim users prefer minimal maps; omission follows from scale, not preference."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph gives the reason for omission: a full-size map would need " +
      "an impossibly large sheet, so a scale must be chosen. Option A states this. B, " +
      "C, and D substitute skill, politics, or preference for the scale argument the " +
      "passage actually makes.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0171: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0171",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-118",
    stem:
      "What does the passage say about a projection useful for steering a ship along " +
      "a constant compass bearing?",
    options: [
      "It badly exaggerates the size of land near the poles, so a northern island can look larger than a much bigger tropical continent.",
      "It shows every landmass at its true relative size.",
      "It is the single correct projection for all purposes.",
      "It cannot be used for navigation at all."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says such a projection 'badly exaggerates the size of land near the poles, so that ... a northern island can loom far larger than a tropical continent that in truth dwarfs it.'",
      "Incorrect. The passage says this projection distorts polar sizes, so it does not show true relative sizes.",
      "Incorrect. The passage states 'There is no single correct projection', contradicting this option.",
      "Incorrect. The passage presents this projection as useful precisely for navigation by compass bearing."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph describes the navigation-friendly projection's trade-off: " +
      "polar exaggeration that makes a northern island loom over a larger tropical " +
      "continent. Option A matches. B and C contradict the stated distortion and the " +
      "'no single correct projection' line; D denies its navigational use.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0172: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0172",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-118",
    stem:
      "Which of the following best expresses the main idea of the passage?",
    options: [
      "Because a map must select, distort, and direct attention, reading one well means asking who made it and what they wanted the viewer to believe.",
      "Maps have become accurate enough that their choices no longer matter.",
      "The only real difficulty in mapmaking is flattening a curved earth.",
      "Old maps are unreliable and should not be studied."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage argues that a map's choices 'shape what the user ... can see' and closes that reading a map well means asking 'who made it, for whom, and what they wished the viewer to believe.'",
      "Incorrect. The passage insists the choices behind a map always matter; it never claims accuracy has made them irrelevant.",
      "Incorrect. Flattening is one of several issues; the passage also stresses selection and persuasion, so this is too narrow.",
      "Incorrect. The passage urges careful reading of old maps, not that they be ignored as unreliable."
    ],
    marks: 1,
    workedSolution:
      "The passage builds from selection and distortion to persuasion, ending with " +
      "the questions a careful reader must ask. Option A captures that whole arc. B " +
      "contradicts the emphasis on choices; C narrows it to flattening; D inverts the " +
      "call to read old maps closely.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-119 — Changing meanings of leisure                        */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-119",
    title: "Time Off",
    body:
      "What people mean by 'leisure' has shifted more than once. In many older " +
      "societies the word carried a flavour of dignity: leisure was the freedom of " +
      "those who did not have to labour, the condition in which study, politics, and " +
      "the arts could be pursued. Work was what one escaped; leisure was the higher " +
      "state. On this view, free time was not a reward for work but the very thing " +
      "that work, ideally, existed to make possible.\n\n" +
      "The spread of industrial wage labour rearranged the picture. When the day was " +
      "divided into paid hours and unpaid ones, leisure came to mean simply the time " +
      "left over once work was done: the evening, the weekend, the holiday. It became " +
      "the opposite of work in a new sense, defined by the clock rather than by rank. " +
      "Campaigns to shorten the working day were, in effect, campaigns to enlarge " +
      "this leftover time, and the two-day weekend that many now take for granted was " +
      "won, not given.\n\n" +
      "A further shift came with the rise of industries built to fill free time. " +
      "Leisure became something one could buy: a ticket, a holiday package, a " +
      "subscription. Critics worried that rest was turning into another kind of " +
      "consumption, busy and bought rather than free and chosen. Whether that worry " +
      "is justified, it shows how far the idea has travelled from the older sense of " +
      "leisure as the unhurried freedom of a fortunate few.",
    source: SRC
  });

  /* ---- vr-0173: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0173",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-119",
    stem:
      "Statement: The two-day weekend was won through campaigns rather than simply " +
      "granted.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'the two-day weekend that many now take for granted was won, not given.'",
      "Incorrect. The passage affirms the weekend was won through campaigns rather than denying it.",
      "Incorrect. The passage states this directly, so the statement can be judged true."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph ends 'the two-day weekend ... was won, not given', and " +
      "frames shorter-hours campaigns as the means. The statement restates this, so " +
      "it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0174: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0174",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-119",
    stem:
      "Statement: The author concludes that buying leisure is worse for people than " +
      "the older idea of leisure.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage reports a worry that rest is becoming consumption but does not itself conclude that bought leisure is worse.",
      "Incorrect. The passage does not declare bought leisure better either; it withholds a verdict, saying 'Whether that worry is justified'.",
      "Correct. The passage attributes the concern to unnamed critics and explicitly leaves open 'Whether that worry is justified', so the author's own judgement cannot be determined."
    ],
    marks: 1,
    workedSolution:
      "The third paragraph gives the criticism to 'Critics' and then says 'Whether " +
      "that worry is justified' without resolving it. Because the author states no " +
      "verdict of their own, the statement cannot be confirmed or denied: Can't Tell.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0175: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0175",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-119",
    stem:
      "How did the spread of industrial wage labour change the meaning of leisure, " +
      "according to the passage?",
    options: [
      "Leisure came to mean the time left over after paid work, defined by the clock rather than by rank.",
      "Leisure disappeared entirely for industrial workers.",
      "Leisure became a duty imposed by employers.",
      "Leisure regained its older meaning of dignified freedom."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says leisure 'came to mean simply the time left over once work was done' and was now 'defined by the clock rather than by rank.'",
      "Incorrect. The passage describes leisure as redefined (the leftover time), not as having disappeared.",
      "Incorrect. The passage does not present leisure as an employer-imposed duty under wage labour.",
      "Incorrect. The older dignified sense is what the new clock-based meaning departed from, not what it restored."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph defines the shift: with paid and unpaid hours, leisure " +
      "became the leftover time, set by the clock not by rank. Option A states this. " +
      "B, C, and D misread the change as disappearance, duty, or a return to the old " +
      "sense.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0176: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0176",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-119",
    stem:
      "Which statement best expresses the main idea of the passage?",
    options: [
      "The meaning of leisure has changed repeatedly, from the dignified freedom of a few, to leftover time set by the clock, to something increasingly bought.",
      "Leisure has always meant exactly the same thing throughout history.",
      "Leisure is best understood purely as the opposite of paid work.",
      "Industries built to fill free time have made leisure more dignified than ever."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage traces three successive senses of leisure: a dignified condition, leftover clock-time, and a purchasable good, showing how far the idea has travelled.",
      "Incorrect. The passage's whole point is that the meaning 'has shifted more than once', not that it stayed the same.",
      "Incorrect. The clock-based 'opposite of work' sense is only one stage in the passage's account, not the full idea.",
      "Incorrect. The passage reports a worry that bought leisure may be less free, not a claim that it is more dignified."
    ],
    marks: 1,
    workedSolution:
      "The passage is organised as a sequence of changing meanings across three " +
      "paragraphs. Option A names all three stages and the overall drift. B " +
      "contradicts the opening; C captures only the middle stage; D inverts the " +
      "critics' concern.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== */
  /* PASSAGE vr-p-120 — Standardised time and time zones                    */
  /* ====================================================================== */
  DATA.passages.push({
    id: "vr-p-120",
    title: "Setting the Clocks Together",
    body:
      "For most of human history, time was a local affair. A town set its clocks by " +
      "the sun, so that noon meant the moment the sun stood highest over that " +
      "particular place. Because the sun reaches its peak at slightly different " +
      "moments as one travels east or west, two towns a short distance apart kept " +
      "clocks that disagreed by a few minutes, and no one thought this a problem. A " +
      "traveller on foot or horseback simply reset a watch on arrival.\n\n" +
      "The railway broke this comfortable patchwork. Trains ran to printed " +
      "timetables, and a timetable is useless if every station along the line keeps " +
      "its own private time. A difference of minutes between towns, harmless to a " +
      "walker, could mean a missed connection or, worse, two trains scheduled onto " +
      "the same track. Railway companies therefore began to impose a single standard " +
      "time along their routes, often the time of a major city, regardless of local " +
      "sun.\n\n" +
      "From this practical need grew the wider system of time zones, in which broad " +
      "bands of territory agree to share one clock and to differ from their " +
      "neighbours by whole hours. The arrangement is a convention, not a law of " +
      "nature; it trades the old fidelity to local noon for the greater convenience " +
      "of clocks that agree across long distances. That trade, once strange, now " +
      "feels so ordinary that the older world of local time is hard to imagine.",
    source: SRC
  });

  /* ---- vr-0177: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0177",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-120",
    stem:
      "Statement: Before standard time, two nearby towns could keep clocks that " +
      "differed by a few minutes.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states 'two towns a short distance apart kept clocks that disagreed by a few minutes, and no one thought this a problem.'",
      "Incorrect. The passage affirms that nearby towns differed by minutes rather than denying it.",
      "Incorrect. The passage describes this difference directly, so the statement can be judged true."
    ],
    marks: 1,
    workedSolution:
      "The first paragraph says nearby towns kept clocks that 'disagreed by a few " +
      "minutes' because each set time by the local sun. The statement restates this, " +
      "so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0178: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0178",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-120",
    stem:
      "Why did the railway make local time a problem, according to the passage?",
    options: [
      "Trains ran to printed timetables, and minute differences between stations could cause missed connections or two trains on one track.",
      "Trains travelled too slowly for passengers to reset their watches.",
      "Railway companies were legally required to use the sun's position.",
      "Passengers refused to travel unless every town kept its own time."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says 'a timetable is useless if every station ... keeps its own private time' and that minute differences could mean 'a missed connection or ... two trains scheduled onto the same track.'",
      "Incorrect. The passage links the problem to timetables and safety, not to train speed or watch-resetting.",
      "Incorrect. The passage says companies imposed a single standard time 'regardless of local sun', the opposite of a requirement to follow the sun.",
      "Incorrect. The passage does not mention passengers refusing to travel; the driver of change was the timetable."
    ],
    marks: 1,
    workedSolution:
      "The second paragraph explains the conflict: timetables require shared time, and " +
      "local differences risk missed connections or collisions. Option A states both " +
      "consequences. B, C, and D substitute speed, a sun requirement, or passenger " +
      "refusal for the timetable logic.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0179: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0179",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-120",
    stem:
      "How does the passage describe the system of time zones?",
    options: [
      "As a convention in which broad bands of territory share one clock and differ from neighbours by whole hours.",
      "As a law of nature that could not have been otherwise.",
      "As a system that preserves each town's fidelity to local noon.",
      "As an arrangement imposed by a single international treaty before the railways."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says time zones are bands of territory that 'agree to share one clock and to differ from their neighbours by whole hours', and calls the arrangement 'a convention, not a law of nature.'",
      "Incorrect. The passage explicitly calls time zones 'a convention, not a law of nature.'",
      "Incorrect. The passage says the system 'trades the old fidelity to local noon' away, so it does not preserve it.",
      "Incorrect. The passage says time zones 'grew' from the railways' practical need, not from a treaty predating them."
    ],
    marks: 1,
    workedSolution:
      "The third paragraph defines time zones as whole-hour bands sharing one clock " +
      "and stresses they are a convention that gives up local noon. Option A matches. " +
      "B contradicts 'not a law of nature'; C contradicts 'trades ... local noon'; D " +
      "reverses the order, since zones grew from the railways.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0180: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0180",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-120",
    stem:
      "Which of the following best expresses the main point of the passage?",
    options: [
      "Standard time and time zones arose from the practical demands of the railway, trading fidelity to local noon for clocks that agree across distance.",
      "Local time was abandoned because the sun became an unreliable guide.",
      "Time zones existed long before railways and merely became more popular.",
      "The railway proved that local time had always been more convenient."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage moves from local time, to the railway's need for shared time, to time zones, framing the system as a convenience-for-locality trade driven by the railway.",
      "Incorrect. The passage says local time was set aside for the convenience of agreeing clocks, not because the sun became unreliable.",
      "Incorrect. The passage says time zones 'grew' from the railway's need, so they did not predate railways.",
      "Incorrect. The passage shows the railway exposed the inconvenience of local time, the opposite of proving it more convenient."
    ],
    marks: 1,
    workedSolution:
      "The passage's structure runs local time -> railway problem -> time zones, and " +
      "names the trade-off explicitly. Option A captures the cause (railway) and the " +
      "trade (local noon for agreement). B, C, and D misstate the cause, the " +
      "chronology, or the conclusion.",
    difficulty: "hard",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
