/*
 * vr-c.js — Verbal Reasoning practice questions (set C: Business, Environment
 * & General themes).
 *
 * Original passages (vr-p-121 .. vr-p-130) with ~4 items each (vr-0181 ..
 * vr-0220), proving both VR engines:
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
      "[UCAT] vr-c.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  var SRC = "Original — written to UCAT 2026 format";

  /* ====================================================================== *
   * PASSAGE vr-p-121 — Remote work & productivity
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-121",
    title: "Measuring the Output of the Home Office",
    body:
      "When large numbers of office staff began working from home, employers " +
      "expected productivity to suffer. Many feared that without supervision, " +
      "workers would drift. The early evidence was mixed. Some firms reported that " +
      "tasks with clear, measurable outputs — processing claims, writing code, " +
      "handling support calls — were completed at least as quickly at home as in " +
      "the office, and sometimes faster, because employees avoided the commute and " +
      "the interruptions of an open-plan floor.\n\n" +
      "Yet the same studies warned that productivity is not a single thing. Work " +
      "that depends on quick, informal exchange — mentoring a junior colleague, " +
      "brainstorming a new product, resolving a misunderstanding before it hardens " +
      "— proved harder to do at a distance. Managers also noticed that remote " +
      "workers put in longer hours, blurring the line between work and rest, and " +
      "that this pattern was linked to reported exhaustion over time. The most " +
      "common conclusion was not that home working is better or worse in general, " +
      "but that it suits some tasks far more than others. Several companies " +
      "therefore moved towards a hybrid arrangement, asking staff to attend the " +
      "office on the days when collaboration mattered most and to work remotely " +
      "when concentration was the priority. Whether such arrangements raise output " +
      "over the long run, the researchers cautioned, will not be clear for years.",
    source: SRC
  });

  /* ---- vr-0181: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0181",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-121",
    stem:
      "According to the passage, why were some tasks completed at least as quickly at " +
      "home as in the office?",
    options: [
      "Because managers supervised remote workers more closely than office workers.",
      "Because such tasks no longer required any measurable output.",
      "Because employees avoided the commute and the interruptions of an open-plan floor.",
      "Because the firms had abandoned all forms of brainstorming and mentoring."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage says employers feared workers would drift without supervision; it does not credit closer supervision at home.",
      "Incorrect. The tasks are described precisely as those with 'clear, measurable outputs', so the requirement did not disappear.",
      "Correct. The passage attributes the speed to workers who 'avoided the commute and the interruptions of an open-plan floor'.",
      "Incorrect. Brainstorming and mentoring are named as harder at a distance, not abandoned, and they are not the reason measurable tasks went faster."
    ],
    marks: 1,
    workedSolution:
      "Find the sentence on measurable-output tasks: they were done at least as quickly " +
      "'because employees avoided the commute and the interruptions of an open-plan " +
      "floor'. Option C states that cause; the others contradict or misuse details.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0182: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0182",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-121",
    stem: "Which statement best captures the passage's overall conclusion about remote work?",
    options: [
      "Whether remote work helps or harms productivity depends largely on the type of task involved.",
      "Remote work reliably increases productivity because employees avoid commuting and interruptions.",
      "Remote work reduces productivity because collaboration becomes harder at a distance.",
      "Hybrid arrangements have been proven to raise long-term output more than any alternative."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states the most common conclusion was 'not that home working is better or worse in general, but that it suits some tasks far more than others'.",
      "Incorrect. The commuting advantage applies only to measurable-output tasks; the passage explicitly rejects a blanket productivity gain.",
      "Incorrect. Harder collaboration is only one side; the passage refuses to call remote work worse overall.",
      "Incorrect. The passage says the long-term effect of hybrid arrangements 'will not be clear for years', so nothing is proven."
    ],
    marks: 1,
    workedSolution:
      "The conclusion sentence balances both findings: remote work 'suits some tasks " +
      "far more than others'. Option A restates that task-dependence. B and C each " +
      "take only one half of the evidence; D claims proof the passage denies.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0183: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0183",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-121",
    stem:
      "Statement: Remote workers in these studies earned more than their office-based " +
      "colleagues.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage discusses hours worked and productivity, not pay levels, so it cannot support this.",
      "Incorrect. The passage never compares pay, so it does not contradict the claim either.",
      "Correct. Earnings are not mentioned anywhere in the passage; the comparison cannot be determined from the text alone."
    ],
    marks: 1,
    workedSolution:
      "Scan for any reference to pay or earnings. The passage covers speed, hours, " +
      "and exhaustion, but says nothing about how much workers were paid. With no " +
      "information either way, the answer is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0184: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0184",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-121",
    stem:
      "According to the passage, why did several companies adopt hybrid arrangements?",
    options: [
      "Because remote work had been shown to cause exhaustion in all employees.",
      "So that staff could collaborate in the office and concentrate remotely, matching each task to the better setting.",
      "Because employers wanted to reduce the number of hours staff worked.",
      "Because the office had been proven more productive than the home for every kind of task."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage links longer hours to reported exhaustion but does not say all employees were affected, nor that this drove hybrid policy.",
      "Correct. The passage says firms asked staff to attend 'on the days when collaboration mattered most' and work remotely 'when concentration was the priority'.",
      "Incorrect. Nothing in the passage says employers introduced hybrid work to cut hours.",
      "Incorrect. The passage explicitly denies that one setting is better for every task."
    ],
    marks: 1,
    workedSolution:
      "Locate the hybrid sentence: office attendance for collaboration days, remote " +
      "work for concentration. Option A mirrors that split. B, C and D each assert a " +
      "motive or claim the passage does not make.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-122 — Renewable energy grids
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-122",
    title: "Keeping the Lights On With Wind and Sun",
    body:
      "Electricity grids were built around power stations that could be turned up " +
      "or down on demand. Wind and solar generators are different: they produce " +
      "power when the weather allows, not when operators ask. As their share of " +
      "supply grows, the central problem is no longer the cost of building them — " +
      "which has fallen sharply — but matching a variable supply to a demand that " +
      "peaks in the early evening, often after the sun has set.\n\n" +
      "Several tools address this. Batteries store surplus midday solar power for " +
      "use after dark, though today's batteries discharge over hours rather than " +
      "days. Long transmission lines move power from regions where the wind is " +
      "blowing to those where it is calm, so that a wide network is rarely short " +
      "everywhere at once. 'Demand response' schemes pay large users to pause " +
      "consumption when supply is tight. None of these is a complete answer by " +
      "itself, and grid operators increasingly speak of a portfolio of measures " +
      "rather than a single fix. Critics note that the hardest hours to cover are " +
      "the rare, still, cloudy stretches in winter, when neither wind nor solar " +
      "contributes much for days. For those periods, planners still expect to keep " +
      "some controllable backup capacity in reserve, even if it runs only " +
      "occasionally. The transition, in short, is less about any one technology " +
      "than about managing the times when the favoured ones fall quiet together.",
    source: SRC
  });

  /* ---- vr-0185: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0185",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-122",
    stem: "Which of the following best states the central problem the passage identifies?",
    options: [
      "Matching a weather-dependent supply to demand that peaks when the sun has often set.",
      "The high and rising cost of building wind and solar generators.",
      "The refusal of grid operators to consider more than one solution at a time.",
      "The complete inability of batteries to store any solar power for later use."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states the central problem is 'matching a variable supply to a demand that peaks in the early evening, often after the sun has set'.",
      "Incorrect. The passage says building costs 'have fallen sharply' and are no longer the central problem.",
      "Incorrect. Operators are described as favouring a 'portfolio of measures', the opposite of refusing multiple solutions.",
      "Incorrect. The passage says batteries do store surplus solar power, only that they discharge over hours, not days."
    ],
    marks: 1,
    workedSolution:
      "The second sentence of paragraph one names the 'central problem': matching " +
      "variable supply to evening-peaking demand. Option A restates it. B contradicts " +
      "the falling-cost claim; C and D contradict other details.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0186: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0186",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-122",
    stem:
      "Statement: The passage claims that a single technology will be enough to manage " +
      "a grid dominated by wind and solar.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage argues the opposite, favouring a 'portfolio of measures'.",
      "Correct. The passage says 'None of these is a complete answer by itself' and that the transition is 'less about any one technology', contradicting the statement.",
      "Incorrect. The passage takes a clear position against a single-technology solution, so the statement can be judged false."
    ],
    marks: 1,
    workedSolution:
      "Check whether the text endorses one technology. It explicitly says no measure " +
      "is a complete answer alone and that the transition is 'less about any one " +
      "technology'. That contradicts the statement, so it is False.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0187: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0187",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-122",
    stem:
      "What role does long-distance transmission play, according to the passage?",
    options: [
      "It stores surplus solar power for use over several days.",
      "It pays large users to reduce their consumption when supply is tight.",
      "It removes the need to keep any controllable backup capacity in reserve.",
      "It moves power from windy regions to calm ones so the whole network is rarely short everywhere at once."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. Storing power is the role of batteries, and the passage limits even those to hours, not days.",
      "Incorrect. Paying users to cut consumption describes demand response, not transmission.",
      "Incorrect. The passage says planners still expect to keep backup capacity for the hardest hours.",
      "Correct. The passage says long lines 'move power from regions where the wind is blowing to those where it is calm, so that a wide network is rarely short everywhere at once'."
    ],
    marks: 1,
    workedSolution:
      "Each option matches a different tool in the passage. Transmission is the one " +
      "that relocates power across regions. Option A is that description; B is " +
      "batteries, C is demand response, and D contradicts the backup-capacity point.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0188: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0188",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-122",
    stem:
      "Statement: Wind and solar generators now supply more than half of electricity " +
      "in most countries.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage discusses a growing share but never states it has passed half in most countries.",
      "Incorrect. The passage does not deny a majority share either; it gives no figures by country.",
      "Correct. The passage refers only to a rising share without quantifying it by country, so the claim cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "The passage says the renewables' share 'grows' but gives no national " +
      "percentages. Without any figure, whether they exceed half 'in most countries' " +
      "is undetermined, so the answer is Can't Tell.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-123 — Global supply chains
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-123",
    title: "The Long Road of a Simple Product",
    body:
      "A single finished good may cross several borders before it reaches a shop. " +
      "Designers in one country may specify a product whose components are made in " +
      "a second, assembled in a third, and shipped through a fourth. For decades " +
      "firms pursued this dispersion deliberately, locating each step wherever it " +
      "was cheapest and holding little spare stock, a method known as 'just in " +
      "time'. The reward was lower cost; the price was fragility. When one link " +
      "failed — a closed port, a shortage of a single chip — the disruption " +
      "travelled the whole chain.\n\n" +
      "Recent shocks have pushed some companies to rethink the balance. A few have " +
      "moved production closer to their customers, a practice sometimes called " +
      "'nearshoring', accepting higher costs in exchange for shorter, more " +
      "predictable routes. Others keep their distant suppliers but now hold larger " +
      "buffers of stock, or qualify a second supplier so that no single factory can " +
      "halt them. Analysts caution that none of these moves is free: spare " +
      "inventory ties up money, and duplicate suppliers cost more to manage. The " +
      "question facing managers is therefore not whether resilience is desirable, " +
      "which few dispute, but how much of it to buy and at what price. Firms that " +
      "guess wrong in either direction — too lean and exposed, or too padded and " +
      "expensive — may find themselves at a disadvantage when the next shock, of a " +
      "kind no one predicted, arrives.",
    source: SRC
  });

  /* ---- vr-0189: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0189",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-123",
    stem: "Which option best expresses the main argument of the passage?",
    options: [
      "Firms must decide how much costly resilience to add to supply chains that cheap dispersion made fragile.",
      "Nearshoring is the only sensible response to disruptions in global supply chains.",
      "Just-in-time production should never have been adopted because it is too fragile.",
      "Holding larger stock buffers is always cheaper than qualifying a second supplier."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage frames the central question as 'how much' resilience to buy and at what price, after explaining the fragility of cheap dispersion.",
      "Incorrect. Nearshoring is presented as one option among several, not the only sensible response.",
      "Incorrect. The passage notes just-in-time delivered lower cost and does not say it should never have been used.",
      "Incorrect. The passage gives no general cost ranking between buffers and second suppliers; it says both cost more."
    ],
    marks: 1,
    workedSolution:
      "The closing paragraph states the real question is 'how much' resilience to buy " +
      "and at what price. Option A captures that trade-off across the whole passage. " +
      "B, C and D each overstate or invent a claim the text does not make.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0190: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0190",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-123",
    stem:
      "Statement: 'Just in time' production was designed to reduce costs by holding " +
      "little spare stock.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says firms located each step where it was cheapest and held 'little spare stock', a method called 'just in time', and that 'the reward was lower cost'.",
      "Incorrect. The passage affirms exactly this purpose, so it does not contradict the statement.",
      "Incorrect. The cost-saving aim of holding little stock is stated, so the statement can be judged true."
    ],
    marks: 1,
    workedSolution:
      "Find the definition of just-in-time: little spare stock, each step placed where " +
      "cheapest, 'the reward was lower cost'. That matches the statement's claim of " +
      "reducing costs by holding little stock, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0191: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0191",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-123",
    stem:
      "According to the passage, what do analysts say about the various resilience measures?",
    options: [
      "They eliminate the risk of any future supply-chain disruption.",
      "They are all cheaper than the just-in-time method they replace.",
      "Each carries a cost, whether in money tied up in stock or in the expense of managing extra suppliers.",
      "They are unnecessary because few managers think resilience is desirable."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage warns that an unpredicted shock may still arrive, so risk is not eliminated.",
      "Incorrect. The passage says these measures cost more, not less, than lean production.",
      "Correct. The passage says 'none of these moves is free: spare inventory ties up money, and duplicate suppliers cost more to manage'.",
      "Incorrect. The passage says 'few dispute' that resilience is desirable, the opposite of this option."
    ],
    marks: 1,
    workedSolution:
      "Locate the analysts' caution: 'none of these moves is free'. Option A restates " +
      "the two example costs. B, C and D contradict the passage on risk, cost, and the " +
      "value of resilience respectively.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0192: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0192",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-123",
    stem:
      "Statement: Most firms that adopted nearshoring reported higher profits within " +
      "a year of doing so.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage mentions higher costs and shorter routes but reports no profit outcomes for nearshoring firms.",
      "Incorrect. The passage does not state that profits fell either; it gives no profit data at all.",
      "Correct. The passage never reports profit results or timeframes for nearshoring firms, so the claim cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "Search for any profit figures or one-year results. The passage describes " +
      "nearshoring's trade-offs (higher cost, shorter routes) but never its profit " +
      "outcomes. With no such data, the answer is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-124 — The economics of recycling
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-124",
    title: "What Happens After the Bin",
    body:
      "Putting an item in a recycling bin is only the start of a process that must " +
      "pay for itself. Collected materials are sorted, cleaned, and sold to firms " +
      "that turn them back into new goods. Whether this works depends heavily on " +
      "the material. Aluminium and steel keep their quality through many cycles and " +
      "fetch a reliable price, so recycling them is usually profitable. Glass and " +
      "paper are recycled widely but earn less, and their economics swing with " +
      "demand.\n\n" +
      "Plastics are the hardest case. There are many types, they are easily " +
      "contaminated by food or by being mixed together, and recycled plastic often " +
      "competes against new plastic made cheaply from oil. When the oil price is " +
      "low, recyclers may struggle to sell their output at all. For years some " +
      "exporting countries shipped mixed waste abroad for processing, but several " +
      "importers have since restricted what they will accept, forcing exporters to " +
      "deal with more of their own waste. Commentators draw two lessons. The first " +
      "is that recycling is not automatically green or cheap; it is an industry " +
      "subject to prices like any other. The second is that the easiest way to cut " +
      "the cost and waste of disposal is to design products to use less material " +
      "and fewer mixed substances in the first place, so that less needs sorting " +
      "later. Collection alone, they argue, was never going to be enough.",
    source: SRC
  });

  /* ---- vr-0193: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0193",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-124",
    stem:
      "According to the passage, what makes recycling aluminium and steel usually profitable?",
    options: [
      "They are collected in far larger quantities than any other material.",
      "They keep their quality through many cycles and fetch a reliable price.",
      "They are never contaminated by food or by being mixed together.",
      "They are exported abroad for processing more easily than other materials."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says nothing about the relative quantities in which metals are collected.",
      "Correct. The passage says these metals 'keep their quality through many cycles and fetch a reliable price, so recycling them is usually profitable'.",
      "Incorrect. Contamination is raised as a problem for plastics, not as the reason metals are profitable.",
      "Incorrect. Exporting mixed waste is discussed for plastics; the passage does not tie it to metals' profitability."
    ],
    marks: 1,
    workedSolution:
      "Locate the metals sentence: they 'keep their quality through many cycles and " +
      "fetch a reliable price', hence usually profitable. Option B states that reason; " +
      "the others borrow unrelated details from the plastics discussion.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0194: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0194",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-124",
    stem: "Why does the passage describe plastics as 'the hardest case'?",
    options: [
      "Because plastics cannot be recycled under any circumstances.",
      "Because importing countries are eager to accept all the plastic waste exporters send.",
      "Because plastics always sell for a higher price than recycled metals.",
      "Because plastics come in many easily contaminated types and compete against cheap new plastic from oil."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. The passage says recyclers may 'struggle to sell' output when oil is cheap, not that plastics can never be recycled.",
      "Incorrect. The passage says several importers have 'restricted what they will accept', the opposite of eager acceptance.",
      "Incorrect. The passage says recycled metals fetch a reliable price; it does not claim plastics sell higher.",
      "Correct. The passage cites many types, easy contamination, and competition with cheap new plastic from oil as the reasons plastics are hardest."
    ],
    marks: 1,
    workedSolution:
      "Paragraph two lists why plastics are hardest: many types, contamination, and " +
      "competition with cheap oil-based plastic. Option A gathers those reasons. The " +
      "others contradict specific statements in the passage.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0195: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0195",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-124",
    stem: "Which of the following best summarises the lessons the commentators draw?",
    options: [
      "Recycling is always green and cheap, so collection is all that is required.",
      "Exporting mixed waste abroad remains the most reliable long-term solution.",
      "The oil price has no bearing on whether recycled plastic can be sold.",
      "Recycling is a price-driven industry, and designing products to use less mixed material is the most effective response."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. The passage explicitly says recycling is 'not automatically green or cheap' and that collection alone was never enough.",
      "Incorrect. The passage notes importers have restricted waste, undermining export as a reliable solution.",
      "Incorrect. The passage says low oil prices can leave recyclers unable to sell output, so price clearly matters.",
      "Correct. The commentators' two lessons are that recycling is 'an industry subject to prices' and that the best fix is to design products to use less, mixed material."
    ],
    marks: 1,
    workedSolution:
      "The final paragraph states both lessons plainly: prices govern recycling, and " +
      "smarter design beats collection alone. Option A combines them. B, C and D each " +
      "contradict an explicit statement.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0196: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0196",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-124",
    stem:
      "Statement: Glass earns recyclers more money than aluminium does.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage indicates the reverse: glass 'earns less', while aluminium fetches a reliable, profitable price.",
      "Correct. The passage says glass and paper 'earn less' and that metals fetch a reliable price and are usually profitable, contradicting the claim that glass earns more.",
      "Incorrect. The passage gives enough comparison to judge the claim false, so it is not undetermined."
    ],
    marks: 1,
    workedSolution:
      "Compare the two materials. Glass 'earns less' and its economics 'swing', while " +
      "aluminium fetches a reliable, profitable price. So glass does not earn more than " +
      "aluminium, making the statement False.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-125 — Tourism's impact on small towns
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-125",
    title: "When the Visitors Outnumber the Residents",
    body:
      "A small town that becomes a popular destination faces a mixed blessing. " +
      "Visitor spending supports cafes, guides, and craft shops that a town of a " +
      "few thousand could not otherwise sustain, and the jobs they create can " +
      "persuade young people to stay rather than leave for a city. Yet the same " +
      "flow of visitors brings strains. When demand for short-term holiday lets " +
      "rises, landlords may convert homes that locals once rented, and housing " +
      "costs climb beyond what residents on local wages can pay.\n\n" +
      "The seasonal pattern adds a further difficulty. Many such towns are crowded " +
      "for a few months and quiet for the rest of the year, so businesses must earn " +
      "in summer what must last through winter, and much of the work they offer is " +
      "temporary. Some councils have tried to manage the pressure: capping the " +
      "number of holiday lets, charging a small visitor levy to fund local " +
      "services, or steering tourists towards quieter seasons and lesser-known " +
      "sites. Whether these measures preserve the character that drew visitors in " +
      "the first place is debated, and a town that discourages tourism too firmly " +
      "may lose the income it has come to depend on. The challenge, observers " +
      "suggest, is to welcome enough visitors to prosper without so many that the " +
      "place stops working as a home for the people who live there year-round.",
    source: SRC
  });

  /* ---- vr-0197: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0197",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-125",
    stem: "Which statement best captures the central tension the passage describes?",
    options: [
      "Tourism can sustain a small town economically while also straining its housing and year-round life.",
      "Tourism always destroys the character of the small towns that attract it.",
      "Small towns should discourage tourists as firmly as possible to protect residents.",
      "Visitor levies have been shown to solve every problem tourism creates."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage presents tourism as a 'mixed blessing', supporting businesses and jobs while raising housing costs and offering only seasonal work.",
      "Incorrect. The passage lists real benefits and calls the effect mixed, not uniformly destructive.",
      "Incorrect. The passage warns that discouraging tourism 'too firmly' may cost a town income it depends on.",
      "Incorrect. The passage says whether such measures preserve a town's character 'is debated', not that they solve everything."
    ],
    marks: 1,
    workedSolution:
      "The opening 'mixed blessing' and closing 'welcome enough … without so many' " +
      "frame the tension between prosperity and liveability. Option A states both " +
      "sides. B, C and D each take an extreme the passage rejects.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0198: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0198",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-125",
    stem:
      "Statement: According to the passage, rising demand for short-term holiday lets " +
      "can push up housing costs for local residents.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage says when demand for holiday lets rises, landlords may convert rented homes and 'housing costs climb beyond what residents on local wages can pay'.",
      "Incorrect. The passage affirms this effect, so it does not contradict the statement.",
      "Incorrect. The link between holiday lets and rising housing costs is stated directly, so the statement can be judged true."
    ],
    marks: 1,
    workedSolution:
      "Find the holiday-lets sentence: landlords convert homes and housing costs climb " +
      "beyond local wages. That matches the statement, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0199: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0199",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-125",
    stem:
      "Why does the passage say the seasonal pattern adds a difficulty for these towns?",
    options: [
      "Because tourists visit evenly throughout the year, leaving no quiet season.",
      "Because councils are forbidden from charging any visitor levy.",
      "Because young people always leave such towns regardless of the jobs available.",
      "Because businesses must earn in a few busy months what has to last all year, and much of the work is temporary."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. The passage says visitors come for only a few months, not evenly all year.",
      "Incorrect. The passage gives a visitor levy as one option councils have tried, not as forbidden.",
      "Incorrect. The passage says tourism jobs can persuade young people to stay, contradicting 'always leave'.",
      "Correct. The passage says towns are 'crowded for a few months and quiet for the rest', so businesses 'must earn in summer what must last through winter', with temporary work."
    ],
    marks: 1,
    workedSolution:
      "Paragraph two explains the seasonal squeeze: concentrated earning and temporary " +
      "work. Option A restates it. B contradicts the crowded-then-quiet pattern; C and " +
      "D contradict other details.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0200: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0200",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-125",
    stem:
      "Statement: The visitor levies described in the passage are set at the same rate " +
      "in every town that uses them.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage mentions a 'small visitor levy' as one option but never states its rate or whether it is uniform.",
      "Incorrect. The passage does not deny a common rate either; it gives no rate information at all.",
      "Correct. The passage refers to a small levy without specifying any rate or comparing towns, so uniformity cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "Look for any levy rate or cross-town comparison. The passage only calls the levy " +
      "'small' and gives no figures, so whether the rate is identical everywhere is " +
      "undetermined: Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-126 — The gig economy
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-126",
    title: "Working by the Task",
    body:
      "Digital platforms now let people earn by completing discrete tasks — a " +
      "delivery, a ride, a short piece of design — arranged through an app rather " +
      "than a long-term job. Supporters praise the flexibility: a worker can in " +
      "principle log on when it suits them and off when it does not, fitting paid " +
      "work around study or family. For some, this freedom is the main attraction, " +
      "and they value controlling their own hours more than the security of a " +
      "salaried post.\n\n" +
      "Critics answer that the flexibility is often more apparent than real. " +
      "Because pay per task can be low, many workers must stay logged on for long " +
      "stretches to earn enough, so the freedom to choose hours narrows in " +
      "practice. Gig workers also typically lack the benefits attached to " +
      "employment — paid sick leave, holiday pay, a pension contribution — and bear " +
      "risks, such as a slow day or a sudden change in the platform's rates, that a " +
      "salaried employee would not. The legal question of whether such workers are " +
      "self-employed contractors or employees entitled to those protections has " +
      "been contested in several courts, with different outcomes in different " +
      "places. What is clear is that the same arrangement can look like liberation " +
      "to one worker and precarity to another, depending on whether they treat it " +
      "as a chosen supplement or rely on it as their only income.",
    source: SRC
  });

  /* ---- vr-0201: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0201",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-126",
    stem: "Which of the following best expresses the passage's overall view of gig work?",
    options: [
      "Gig work is straightforwardly better than salaried employment for everyone.",
      "Gig work offers no genuine flexibility to any worker.",
      "Courts have settled that all gig workers are self-employed contractors.",
      "The same arrangement can appear liberating or precarious depending on the worker's circumstances."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. The passage gives serious criticisms, so it does not call gig work better for everyone.",
      "Incorrect. The passage says some workers genuinely value the flexibility, so it is not denied to all.",
      "Incorrect. The passage says the legal question has had 'different outcomes in different places', not that it is settled.",
      "Correct. The passage concludes the arrangement 'can look like liberation to one worker and precarity to another', depending on circumstances."
    ],
    marks: 1,
    workedSolution:
      "The final sentence balances both views: liberation for some, precarity for " +
      "others. Option A states that balance. B and C take one side; D contradicts the " +
      "'different outcomes' note.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0202: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0202",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-126",
    stem:
      "Which of the following does the passage list as a benefit that gig workers typically lack?",
    options: [
      "A guaranteed minimum number of tasks each day.",
      "The freedom to log on and off at any time.",
      "Paid sick leave, holiday pay, and a pension contribution.",
      "Legal recognition as self-employed contractors."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage does not mention any guaranteed minimum number of tasks among the benefits workers lack.",
      "Incorrect. Logging on and off freely is described as the attraction of gig work, not a benefit workers lack.",
      "Correct. The passage says gig workers 'typically lack the benefits attached to employment — paid sick leave, holiday pay, a pension contribution'.",
      "Incorrect. Whether workers are contractors or employees is a contested legal question in the passage, not a benefit they lack."
    ],
    marks: 1,
    workedSolution:
      "The benefits sentence names paid sick leave, holiday pay, and a pension " +
      "contribution as what gig workers lack. Option C lists exactly those; the others " +
      "draw on different parts of the passage.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0203: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0203",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-126",
    stem:
      "On what grounds do critics argue that the flexibility of gig work is 'more apparent than real'?",
    options: [
      "Because platforms legally require workers to accept a fixed schedule.",
      "Because gig workers receive more generous benefits than salaried employees.",
      "Because courts have ruled that gig workers must work full-time hours.",
      "Because low pay per task forces many workers to stay logged on for long stretches to earn enough."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. The passage does not mention any platform-imposed fixed schedule; the issue is economic pressure, not a rule.",
      "Incorrect. The passage says gig workers lack the benefits of employment, the opposite of receiving more.",
      "Incorrect. The passage describes contested legal outcomes, not a ruling requiring full-time hours.",
      "Correct. The passage says that because pay per task can be low, 'many workers must stay logged on for long stretches', so the freedom to choose hours 'narrows in practice'."
    ],
    marks: 1,
    workedSolution:
      "The critics' point is economic: low per-task pay forces long hours, shrinking " +
      "real flexibility. Option A states that mechanism. The others invent rules or " +
      "contradict the benefits and legal details.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0204: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0204",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-126",
    stem:
      "Statement: Most gig workers would prefer a salaried job if one were offered to them.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage says some workers value controlling their hours over salaried security, but never reports what most would prefer.",
      "Incorrect. The passage does not deny such a preference either; it gives no data on the majority's wishes.",
      "Correct. The passage describes differing attitudes without stating the preferences of most workers, so the claim cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "The passage notes that for some, freedom is the main attraction, but offers no " +
      "count of who would swap for a salary. Without majority data, the answer is " +
      "Can't Tell.",
    difficulty: "hard",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-127 — The history of advertising
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-127",
    title: "From the Town Crier to the Targeted Ad",
    body:
      "Advertising is older than print. Long before newspapers, traders relied on " +
      "painted signs and the shouts of a town crier to draw custom. The printing " +
      "press multiplied the possibilities, and by the nineteenth century newspapers " +
      "carried columns of notices for goods, services, and remedies, some of them " +
      "making claims no seller could prove. As advertising grew, so did concern " +
      "about honesty, and the first rules and trade bodies appeared to curb the " +
      "wildest promises.\n\n" +
      "The twentieth century brought new channels and new methods. Radio and then " +
      "television let advertisers reach millions at once and tie products to images " +
      "of a desirable life rather than mere description. Agencies began to study " +
      "what made people buy, borrowing from the young field of psychology. The most " +
      "recent shift, however, is less about the channel than the aim. Where an old " +
      "poster spoke to everyone who passed it, an online advertisement can be " +
      "directed at particular people thought likely to want the product, using " +
      "records of what they have searched for or bought. Supporters say this makes " +
      "advertising more relevant and less wasteful; critics worry about how much is " +
      "known about each viewer and how that knowledge is used. The basic purpose — " +
      "to persuade someone to choose one thing over another — has not changed in " +
      "centuries; what has changed is the precision with which a message can be " +
      "aimed.",
    source: SRC
  });

  /* ---- vr-0205: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0205",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-127",
    stem: "Which statement best expresses the main idea of the passage?",
    options: [
      "Advertising's purpose has stayed the same for centuries while the precision of its targeting has changed dramatically.",
      "Advertising began only with the invention of the printing press.",
      "Television was the most important advertising medium ever created.",
      "Targeted online advertising has been universally welcomed as an improvement."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The closing lines state the purpose 'has not changed in centuries' while 'the precision with which a message can be aimed' has.",
      "Incorrect. The passage says advertising is 'older than print', predating the printing press.",
      "Incorrect. The passage discusses television as one channel but never ranks it the most important ever.",
      "Incorrect. The passage reports that critics worry about targeted advertising, so it is not universally welcomed."
    ],
    marks: 1,
    workedSolution:
      "The final sentence contrasts an unchanged purpose with changed precision. Option " +
      "A states that contrast across the whole history. B contradicts 'older than " +
      "print'; C and D overstate or misreport the text.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0206: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0206",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-127",
    stem:
      "Which of the following does the passage offer as evidence that advertising is older than print?",
    options: [
      "Newspaper columns of notices for goods and remedies in the nineteenth century.",
      "Radio and television advertisements that reached millions at once.",
      "Painted signs and the shouts of a town crier used to draw custom.",
      "Online advertisements directed at particular people likely to want a product."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. Newspaper notices came after the printing press multiplied the possibilities, so they are not pre-print evidence.",
      "Incorrect. Radio and television are twentieth-century channels, long after print.",
      "Correct. The passage says that 'long before newspapers, traders relied on painted signs and the shouts of a town crier to draw custom'.",
      "Incorrect. Targeted online advertising is the most recent development, not evidence of advertising before print."
    ],
    marks: 1,
    workedSolution:
      "The pre-print evidence is the painted signs and town crier used before " +
      "newspapers. Option C names them; the other options describe later eras of " +
      "advertising in the passage.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0207: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0207",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-127",
    stem:
      "According to the passage, what most distinguishes recent online advertising from an old poster?",
    options: [
      "It abandons any attempt to persuade people to choose one product over another.",
      "It can be aimed at particular people using records of what they have searched for or bought.",
      "It reaches fewer people than a town crier ever could.",
      "It makes claims that no seller is able to prove."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says the persuasive purpose 'has not changed', so it is not abandoned.",
      "Correct. The passage says an online advertisement 'can be directed at particular people … using records of what they have searched for or bought', unlike a poster seen by everyone.",
      "Incorrect. The passage stresses precise targeting, not a smaller reach, and never compares numbers to a crier.",
      "Incorrect. Unprovable claims are linked to nineteenth-century newspaper notices, not to what distinguishes online targeting."
    ],
    marks: 1,
    workedSolution:
      "The distinguishing feature is targeting by personal records. Option A states it. " +
      "B contradicts the unchanged purpose; C and D misplace details from elsewhere in " +
      "the passage.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0208: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0208",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-127",
    stem:
      "Statement: The psychology that advertising agencies borrowed from was a long-" +
      "established science by the time they used it.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage calls it the 'young field of psychology', not a long-established science.",
      "Correct. The passage describes psychology as a 'young field' when agencies borrowed from it, contradicting the claim that it was long-established.",
      "Incorrect. The passage characterises psychology as young, giving enough to judge the statement false rather than undetermined."
    ],
    marks: 1,
    workedSolution:
      "Find how the passage describes psychology: the 'young field of psychology'. " +
      "'Young' contradicts 'long-established', so the statement is False.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-128 — National parks & conservation
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-128",
    title: "Drawing a Line Around the Wild",
    body:
      "The idea of setting aside large areas of land for protection, free from " +
      "farming or building, spread widely over the last century and a half. The " +
      "stated aims vary: to preserve scenery, to shelter wildlife, to safeguard the " +
      "sources of clean water, and to give city dwellers somewhere to walk. A " +
      "park's boundary, however, is a line on a map, and nature does not respect " +
      "lines. Animals migrate across borders, rivers carry pollution in from " +
      "outside, and a species protected within a park can still decline if the land " +
      "around it is degraded.\n\n" +
      "There is also the question of people. Some early parks were created by " +
      "removing the communities who had long lived on and managed the land, a " +
      "practice now widely regretted. More recent conservation often tries instead " +
      "to involve local residents, granting them a share of any tourist revenue or " +
      "a role in managing the area, on the reasoning that protection lasts longer " +
      "when those nearby gain from it rather than lose. Results are uneven. Where " +
      "communities benefit and enforcement is steady, protected areas can hold or " +
      "even recover their wildlife; where a park exists only on paper, with no " +
      "funding to patrol it, the designation may do little. Conservationists " +
      "increasingly argue that a park is not an end in itself but one tool, whose " +
      "value depends on how it is managed and on whether the wider landscape around " +
      "it is healthy too.",
    source: SRC
  });

  /* ---- vr-0209: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0209",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-128",
    stem: "Which of the following best states the main argument of the passage?",
    options: [
      "Drawing a boundary around land is always enough to protect the wildlife inside it.",
      "National parks should be abolished because nature does not respect their borders.",
      "A protected area is only one tool, whose value depends on management and on the health of the surrounding land.",
      "Removing local communities is the most effective way to protect a park."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage stresses that a boundary alone is not enough, since nature crosses lines and surrounding degradation matters.",
      "Incorrect. The passage argues for better management, not abolition of parks.",
      "Correct. The passage concludes a park is 'not an end in itself but one tool, whose value depends on how it is managed' and on the wider landscape.",
      "Incorrect. The passage says removing communities is 'now widely regretted', not effective."
    ],
    marks: 1,
    workedSolution:
      "The closing sentence frames a park as one tool dependent on management and " +
      "surroundings. Option A restates it. B contradicts the boundary critique; C and D " +
      "take positions the passage explicitly rejects.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0210: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0210",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-128",
    stem:
      "The passage observes that 'nature does not respect lines'. Which detail does it give to support this?",
    options: [
      "Parks are funded well enough to patrol their entire boundary.",
      "Animals migrate across borders and rivers carry pollution in from outside.",
      "Local communities are always granted a share of tourist revenue.",
      "A park's stated aims include preserving scenery and clean water."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says some parks lack funding to patrol them at all, which does not support the boundary point.",
      "Correct. The passage says 'Animals migrate across borders, rivers carry pollution in from outside', showing nature crossing the lines on a map.",
      "Incorrect. Revenue-sharing concerns the role of people, not the way nature ignores boundaries; and the passage says results are uneven, not that it always happens.",
      "Incorrect. The stated aims explain why parks are created, not why a boundary fails to contain nature."
    ],
    marks: 1,
    workedSolution:
      "The support for 'nature does not respect lines' is migration across borders and " +
      "pollution carried in from outside. Option B names both; the others describe " +
      "funding, people, or aims rather than the boundary problem.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0211: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0211",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-128",
    stem:
      "According to the passage, why does more recent conservation often try to involve local residents?",
    options: [
      "Because local residents are legally required to fund the park themselves.",
      "Because involving residents guarantees that every park will recover its wildlife.",
      "Because early parks that involved communities were widely regretted.",
      "On the reasoning that protection lasts longer when those nearby gain from the park rather than lose."
    ],
    answerIndex: 3,
    perOptionRationale: [
      "Incorrect. The passage mentions residents receiving a share of revenue, not a requirement to fund the park.",
      "Incorrect. The passage says results are 'uneven', so involvement guarantees nothing.",
      "Incorrect. What was regretted was removing communities, not involving them.",
      "Correct. The passage says recent conservation involves residents 'on the reasoning that protection lasts longer when those nearby gain from it rather than lose'."
    ],
    marks: 1,
    workedSolution:
      "The stated reasoning is that locals who benefit will sustain protection longer. " +
      "Option A quotes it. B, C and D invent a requirement, overstate results, or " +
      "misattribute the regret.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0212: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0212",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-128",
    stem:
      "Statement: Most national parks in the world are now managed jointly with local communities.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage says recent conservation 'often' involves residents but never states what most parks worldwide currently do.",
      "Incorrect. The passage does not deny it either; it gives no global proportion.",
      "Correct. The passage describes a trend toward involvement without quantifying how many parks now use it, so the claim cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "The passage notes a tendency ('often tries') but provides no worldwide count. " +
      "Whether 'most' parks are co-managed is unquantified, so the answer is Can't Tell.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-129 — Electric vehicles
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-129",
    title: "Counting the True Cost of an Electric Car",
    body:
      "Comparing an electric car with a petrol one is harder than it first appears, " +
      "because the two spread their costs and emissions differently over time. " +
      "Building an electric car, and especially its battery, typically produces " +
      "more emissions than building a comparable petrol car. An electric car that " +
      "never moved would therefore start with a larger environmental debt. The " +
      "balance shifts once the car is driven, because an electric motor uses energy " +
      "more efficiently and, where the electricity comes from low-carbon sources, " +
      "emits little while running.\n\n" +
      "How quickly the electric car repays its initial debt depends on two things: " +
      "how far it is driven and how clean the local electricity is. Driven a long " +
      "way on a grid rich in wind, hydro, or nuclear power, an electric car can pull " +
      "ahead of a petrol equivalent within a few years. Driven little, or charged " +
      "from electricity generated mainly by burning coal, the advantage shrinks and " +
      "arrives later. The money side follows a similar shape: electric cars often " +
      "cost more to buy but less to fuel and maintain, so whether they save money " +
      "depends again on distance and on local prices. The lesson, analysts stress, " +
      "is that there is no single answer to whether an electric car is cleaner or " +
      "cheaper; it depends on how and where the particular car is used.",
    source: SRC
  });

  /* ---- vr-0213: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0213",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-129",
    stem: "Which statement best captures the passage's conclusion?",
    options: [
      "Whether an electric car is cleaner or cheaper depends on how far and where it is driven.",
      "Electric cars are always cleaner and cheaper than petrol cars from the moment they are built.",
      "Electric cars are never able to repay the emissions created when they are built.",
      "The source of local electricity has no effect on an electric car's emissions."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage concludes 'there is no single answer … it depends on how and where the particular car is used'.",
      "Incorrect. The passage says building an electric car produces more emissions, so it does not start out cleaner.",
      "Incorrect. The passage says an electric car 'can pull ahead' within a few years under the right conditions, so the debt can be repaid.",
      "Incorrect. The passage says how clean the local electricity is directly affects emissions."
    ],
    marks: 1,
    workedSolution:
      "The final sentence denies a single answer and points to usage and location. " +
      "Option A states that. B, C and D each contradict a specific claim about building " +
      "emissions, repayment, or the electricity source.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0214: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0214",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-129",
    stem:
      "According to the passage, why would an electric car that never moved start with a larger environmental debt than a petrol car?",
    options: [
      "Because an electric motor uses energy less efficiently than a petrol engine.",
      "Because building the car, and especially its battery, typically produces more emissions.",
      "Because the electricity used to charge it always comes from burning coal.",
      "Because electric cars cost more to buy than petrol cars do."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says the electric motor uses energy more efficiently, not less, so this is the reverse of the text.",
      "Correct. The passage says building an electric car 'and especially its battery, typically produces more emissions', giving it a larger initial debt before it is driven.",
      "Incorrect. The passage treats the electricity source as variable; coal is only one possibility, and charging is irrelevant to a car that never moves.",
      "Incorrect. Purchase price is part of the money comparison, not the environmental debt of building the car."
    ],
    marks: 1,
    workedSolution:
      "The initial debt comes from manufacturing emissions, 'especially its battery'. " +
      "Option B states that. A reverses the efficiency claim; C and D introduce factors " +
      "that do not apply to a car that never moves.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0215: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0215",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-129",
    stem:
      "According to the passage, under which conditions does an electric car repay its initial emissions debt fastest?",
    options: [
      "When it is driven very little and charged mainly from coal-fired electricity.",
      "When it is never moved from where it was built.",
      "When it is driven a long way on a grid rich in wind, hydro, or nuclear power.",
      "When the price of petrol happens to be unusually high."
    ],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage says driving little or charging from coal makes the advantage shrink and arrive later, not faster.",
      "Incorrect. The passage says a car that never moved would keep its larger initial debt, so it never repays it.",
      "Correct. The passage says that 'driven a long way on a grid rich in wind, hydro, or nuclear power, an electric car can pull ahead … within a few years'.",
      "Incorrect. Petrol price affects money saved, not the speed of repaying the emissions debt."
    ],
    marks: 1,
    workedSolution:
      "The fastest repayment combines long distance with clean electricity. Option A " +
      "states both. B and C describe the slow or never cases; D confuses the money side " +
      "with the emissions side.",
    difficulty: "hard",
    source: SRC
  });

  /* ---- vr-0216: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0216",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-129",
    stem:
      "Statement: Electric cars are cheaper to buy than petrol cars.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage says electric cars 'often cost more to buy', not less.",
      "Correct. The passage states electric cars 'often cost more to buy but less to fuel and maintain', contradicting the claim that they are cheaper to buy.",
      "Incorrect. The passage gives information on purchase cost, so the statement can be judged false rather than left undecided."
    ],
    marks: 1,
    workedSolution:
      "Check the money sentence: electric cars 'often cost more to buy but less to fuel " +
      "and maintain'. 'Cost more to buy' contradicts 'cheaper to buy', so the statement " +
      "is False.",
    difficulty: "medium",
    source: SRC
  });

  /* ====================================================================== *
   * PASSAGE vr-p-130 — Food waste
   * ====================================================================== */
  DATA.passages.push({
    id: "vr-p-130",
    title: "The Meal That Never Gets Eaten",
    body:
      "A large share of the food grown for people is never eaten. Losses occur at " +
      "every stage. On farms, crops may be left unharvested because they are " +
      "misshapen or because prices are too low to justify picking them. In " +
      "transport and storage, food spoils where refrigeration is poor. In shops and " +
      "homes, items are thrown away because they pass a printed date, are bought in " +
      "excess, or are simply forgotten at the back of a shelf. Where in this chain " +
      "the waste concentrates differs from place to place.\n\n" +
      "The pattern tends to divide along lines of wealth. In lower-income regions, " +
      "most waste happens early, before food reaches the consumer, because storage " +
      "and transport are limited. In higher-income regions, more is wasted late, in " +
      "retail and in the home, where food is relatively cheap and easily discarded. " +
      "This distinction matters because it changes the remedy. Better roads, " +
      "storage, and cooling address losses near the farm; clearer date labels, " +
      "smaller portions, and changed habits address waste in the home. A measure " +
      "aimed at the wrong stage achieves little. Beyond the food itself, waste " +
      "represents the water, land, and labour spent growing what no one consumes, " +
      "which is why many analysts treat cutting it as among the cheaper ways to " +
      "feed more people and ease pressure on the environment at the same time, " +
      "without bringing any new land into cultivation.",
    source: SRC
  });

  /* ---- vr-0217: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0217",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-130",
    stem: "Which of the following best expresses the main point of the passage?",
    options: [
      "Where food waste concentrates differs by region, so the right remedy depends on which stage is at fault.",
      "Food waste happens only in the home and never on farms or in transport.",
      "Food waste is the same at every stage in every country.",
      "Reducing food waste requires bringing large amounts of new land into cultivation."
    ],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage shows waste falls at different stages in poorer and richer regions and stresses that 'a measure aimed at the wrong stage achieves little'.",
      "Incorrect. The passage describes losses at farms, in transport and storage, and in the home, not only at home.",
      "Incorrect. The passage explicitly says where waste concentrates 'differs from place to place'.",
      "Incorrect. The passage says cutting waste can feed more people 'without bringing any new land into cultivation'."
    ],
    marks: 1,
    workedSolution:
      "The passage ties the stage of waste to the appropriate remedy and warns against " +
      "targeting the wrong stage. Option A captures that. B, C and D each contradict an " +
      "explicit statement.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0218: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0218",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-130",
    stem:
      "Statement: According to the passage, in lower-income regions most food waste " +
      "happens before the food reaches the consumer.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 0,
    perOptionRationale: [
      "Correct. The passage states that in lower-income regions 'most waste happens early, before food reaches the consumer, because storage and transport are limited'.",
      "Incorrect. The passage affirms this pattern, so it does not contradict the statement.",
      "Incorrect. The timing of waste in lower-income regions is stated directly, so the statement can be judged true."
    ],
    marks: 1,
    workedSolution:
      "Find the lower-income sentence: 'most waste happens early, before food reaches " +
      "the consumer'. That matches the statement, so it is True.",
    difficulty: "easy",
    source: SRC
  });

  /* ---- vr-0219: bestAnswer ---------------------------------------------- */
  DATA.questions.push({
    id: "vr-0219",
    section: "VR",
    type: "bestAnswer",
    interaction: "mcq",
    passageId: "vr-p-130",
    stem:
      "Why, according to the passage, does the distinction between early and late waste matter?",
    options: [
      "Because it proves that food waste cannot be reduced at all.",
      "Because it changes the remedy, since a measure aimed at the wrong stage achieves little.",
      "Because early waste and late waste require exactly the same solutions.",
      "Because waste near the farm is impossible to address."
    ],
    answerIndex: 1,
    perOptionRationale: [
      "Incorrect. The passage describes effective remedies for each stage, so it does not say waste cannot be reduced.",
      "Correct. The passage says the distinction matters 'because it changes the remedy' and that 'a measure aimed at the wrong stage achieves little'.",
      "Incorrect. The passage gives different remedies for early waste (roads, storage, cooling) and late waste (labels, portions, habits).",
      "Incorrect. The passage says better roads, storage, and cooling do address losses near the farm."
    ],
    marks: 1,
    workedSolution:
      "The passage links the early/late distinction to choosing the right remedy. " +
      "Option A states that reasoning. B, C and D contradict the remedy discussion in " +
      "the passage.",
    difficulty: "medium",
    source: SRC
  });

  /* ---- vr-0220: tfct ---------------------------------------------------- */
  DATA.questions.push({
    id: "vr-0220",
    section: "VR",
    type: "tfct",
    interaction: "mcq",
    passageId: "vr-p-130",
    stem:
      "Statement: Cutting food waste is the single cheapest way to feed more people.",
    options: ["True", "False", "Can't Tell"],
    answerIndex: 2,
    perOptionRationale: [
      "Incorrect. The passage calls cutting waste 'among the cheaper ways', not the single cheapest, so it does not support this.",
      "Incorrect. The passage does not deny that it could be cheapest either; it only says it is among the cheaper options.",
      "Correct. The passage says cutting waste is 'among the cheaper ways' without ranking it the single cheapest, so the claim cannot be determined from the text."
    ],
    marks: 1,
    workedSolution:
      "The passage says cutting waste is 'among the cheaper ways' to feed more people. " +
      "'Among the cheaper' is not the same as 'the single cheapest', and no ranking is " +
      "given, so the answer is Can't Tell.",
    difficulty: "hard",
    source: SRC
  });

})(typeof window !== "undefined" ? window : this);
