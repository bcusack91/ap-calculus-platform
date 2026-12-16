import type { ExitQuizQuestion } from './sat-linear-equations-inequalities'

/**
 * Reading and Writing items as the frozen SAT practice-test forms were built
 * with them: items of the OLD exit pools corrected on 2026-12-16 (a wrong key,
 * a second defensible option, or a stem the key did not fit). The companion of
 * sat-hard-tier-form-originals.ts, which does the same for the 700-800 tier.
 *
 * Exit quizzes, the diagnostic, the question bank and the daily question use
 * the corrected text in the pool files. Practice tests are rebuilt from a
 * deterministic draw to grade and review past attempts, and their item ids are
 * text hashes, so the form builder (opts.frozenForms) reads these originals and
 * forms v1-v4 stay byte-identical (tests/lib/sat-form-v*.test.ts).
 *
 * Never edit an entry here. Most of these originals are already off form v4.
 * The ones it still serves are in SAT_FORM_ORIGINALS_STILL_ON_V4: the next form
 * version should exclude those ids.
 */
export interface FormOriginal {
  question: string
  correct: string
  /** Authored order: the seeded shuffle must see the options as it did when the forms were frozen. */
  wrong: [string, string, string]
  explanation: string
  category: string
}

export const SAT_RW_FORM_ORIGINALS: Record<string, FormOriginal> = {
  // sat-grammar-conventions
  "gc-q3": {
    question: "Every summer, the coastal town of Seaside hosts a three-day cultural celebration that draws visitors from across the region. _______\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "The festival features live music, artisanal food vendors, and interactive art installations.",
    wrong: ["The festival features live music, artisanal food vendors and interactive art installations.","The festival features live music artisanal food vendors, and interactive art installations.","The festival features, live music, artisanal food vendors, and interactive art installations."],
    explanation: "Items in a series of three or more should be separated by commas, including a comma before \"and\" (the Oxford comma) for clarity.",
    category: "Commas",
  },
  "gc-q5": {
    question: "The Basque Country spans the border between Spain and France, giving it a unique cultural identity that blends elements of both nations. The _______ cuisine, for example, incorporates French culinary techniques with Spanish ingredients, producing dishes that are celebrated in Michelin-starred restaurants worldwide.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "region; its",
    wrong: ["region, its","region its","region: its"],
    explanation: "Two closely related independent clauses not joined by a coordinating conjunction require a semicolon between them.",
    category: "Semicolons",
  },
  "gc-q6": {
    question: "In her commencement address, the university president told graduates that success in any field depends on _______\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "three qualities: intellectual curiosity, emotional resilience, and a willingness to collaborate.",
    wrong: ["three qualities, intellectual curiosity, emotional resilience, and a willingness to collaborate.","three qualities; intellectual curiosity, emotional resilience, and a willingness to collaborate.","three qualities—intellectual curiosity, emotional resilience, and a willingness to collaborate."],
    explanation: "A colon is used after an independent clause to introduce a list. \"Success depends on three qualities\" is a complete thought, so a colon properly introduces the list that follows.",
    category: "Colons",
  },
  "gc-q7": {
    question: "After reviewing months of economic data and consulting with independent analysts, the committee reached a _______ increase would disproportionately affect small businesses in rural areas.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "conclusion: the proposed tax",
    wrong: ["conclusion, the proposed tax","conclusion; the proposed tax","conclusion the proposed tax"],
    explanation: "A colon can follow an independent clause to introduce a statement that explains or elaborates on the preceding clause. \"The committee reached a conclusion\" is complete, and the colon introduces what the conclusion is.",
    category: "Colons",
  },
  "gc-q9": {
    question: "After interviewing more than one hundred successful entrepreneurs, the business journalist concluded that they all shared a _______\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "single trait—the ability to adapt quickly to changing circumstances.",
    wrong: ["single trait; the ability to adapt quickly to changing circumstances.","single trait, the ability to adapt quickly to changing circumstances.","single trait the ability to adapt quickly to changing circumstances."],
    explanation: "A dash can be used after an independent clause to introduce a dramatic or emphatic elaboration. Here, the dash sets off the specific trait being identified.",
    category: "Dashes",
  },
  "gc-q11": {
    question: "Although the initial trial involved only a small sample, _______ were consistent with those of several larger studies. The team plans to expand the experiment to include participants from multiple age groups and geographic regions.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "the researchers' findings",
    wrong: ["the researcher's findings","the researchers findings","the researchers's findings"],
    explanation: "Multiple researchers possess the findings. The plural possessive \"researchers'\" (apostrophe after the s) is correct.",
    category: "Possessives",
  },
  "gc-q18": {
    question: "The researchers initially planned to recruit 500 participants, but budget constraints forced them to reduce the sample size. This change significantly limited the statistical power of the _______ could not be generalized to the broader population with confidence.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "experiment; the results",
    wrong: ["experiment, the results","experiment the results","experiment: the results"],
    explanation: "Two independent clauses not joined by a coordinating conjunction require a semicolon between them. A comma would create a comma splice.",
    category: "Semicolons",
  },
  "gc-q23": {
    question: "In 2023, the California state legislature passed an ambitious environmental protection _______ constructed after January 1, 2025, must include rooftop solar panels and meet stringent energy efficiency standards.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "mandate: every new building",
    wrong: ["mandate, every new building","mandate; every new building","mandate every new building"],
    explanation: "A colon follows an independent clause and introduces a specification or elaboration. \"The legislature passed a mandate\" is complete, and the colon introduces the content of the mandate.",
    category: "Colons",
  },
  "gc-q24": {
    question: "The startup founder's original _______ transformed into a company valued at over two billion dollars. Her persistence in the face of skepticism became a commonly cited example of entrepreneurial resilience.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "idea—one that many investors initially dismissed as impractical—eventually",
    wrong: ["idea—one that many investors initially dismissed as impractical eventually","idea, one that many investors initially dismissed as impractical, eventually","idea—one that many investors initially dismissed as impractical, eventually"],
    explanation: "The parenthetical phrase \"one that many investors initially dismissed as impractical\" interrupts the sentence and should be enclosed by matching dashes. While commas could also work, the question asks which choice conforms to conventions, and the dashes correctly set off the emphatic aside.",
    category: "Dashes",
  },
  // sat-grammar-usage
  "gu-q5": {
    question: "Political scientist Amara Osei published a comprehensive review of voter participation data. The data from her analysis of three election cycles _______ that early voting options increase turnout among young adults by approximately fifteen percent.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "suggests",
    wrong: ["suggest","are suggesting","were suggesting"],
    explanation: "\"Data\" can be treated as singular or plural, but in context with \"The data from her analysis\" acting as a unified body of information, the singular \"suggests\" is the best choice on the SAT.",
    category: "Subject-Verb Agreement",
  },
  "gu-q10": {
    question: "The literary award committee reviewed submissions from over two hundred novelists. The author _______ the committee ultimately selected had published only one previous book, a slim collection of interconnected short stories set in rural Appalachia.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "whom",
    wrong: ["who","which","that"],
    explanation: "\"Whom\" is the object of \"selected\" (the committee selected whom). Use the objective case for objects of verbs and prepositions.",
    category: "Pronoun Usage",
  },
  "gu-q12": {
    question: "Medical researchers at Johns Hopkins University are studying how first-year residents cope with the emotional demands of clinical rotations. The study found that when _______ difficult patient outcomes for the first time, having an experienced mentor significantly reduces the likelihood of burnout.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "they encounter",
    wrong: ["it encounters","one encounters","he or she encounters"],
    explanation: "The antecedent is \"first-year residents\" (plural), so the plural pronoun \"they\" with the plural verb \"encounter\" is correct: \"when they encounter difficult patient outcomes.\"",
    category: "Pronoun Usage",
  },
  "gu-q17": {
    question: "NASA's Artemis program aims to return astronauts to the lunar surface by 2027. If the current timeline holds, the agency _______ more than a decade of preparation before the first crewed landing mission launches.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "will have completed",
    wrong: ["will complete","has completed","completed"],
    explanation: "The future perfect \"will have completed\" is used for an action that will be finished before a specific future point (\"before the first crewed landing mission launches\").",
    category: "Verb Tense",
  },
  "gu-q27": {
    question: "Wetland ecosystems are among the most biologically _______ that inhabit them have adapted to conditions of both flooding and drought, these environments support an unusually diverse range of species.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "complex. Because the organisms",
    wrong: ["complex, because the organisms","complex because the organisms","complex; because the organisms"],
    explanation: "A period after \"complex\" creates two complete sentences. \"Because\" introduces a dependent clause that attaches to the second independent clause. A semicolon before \"because\" is incorrect because \"because\" introduces a dependent clause.",
    category: "Sentence Structure",
  },
  "gu-q29": {
    question: "During the 2024 archaeological season, a pair of elaborately carved wooden masks _______ unearthed near the site of an ancient trading post. The masks, estimated to be at least three thousand years old, appear to depict ceremonial figures.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "were",
    wrong: ["was","has been","is"],
    explanation: "\"A pair of masks\" takes a plural verb when referring to the individual items (the masks were unearthed). In SAT usage, \"a pair of [plural noun]\" typically takes a plural verb.",
    category: "Subject-Verb Agreement",
  },
  "gu-q31": {
    question: "In her 1962 book Silent Spring, biologist Rachel Carson _______ about the environmental dangers of widespread pesticide use. The book sparked a national conversation about chemical pollution and ultimately led to the creation of the Environmental Protection Agency.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "wrote",
    wrong: ["writes","has written","had written"],
    explanation: "The passage narrates a completed historical event (\"In her 1962 book\"). Simple past tense \"wrote\" is correct and consistent with the narrative about historical events.",
    category: "Verb Tense",
  },
  "gu-q32": {
    question: "For centuries, farmers in the Nile Delta _______ on the river's annual flooding cycle to deposit nutrient-rich silt across their fields. Today, however, the Aswan High Dam regulates the river's flow, and modern agriculture increasingly depends on synthetic fertilizers.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "have relied",
    wrong: ["relied","had relied","rely"],
    explanation: "\"For centuries\" to \"Today\" spans past to present, requiring the present perfect \"have relied\" to show an action that began in the past and has ongoing relevance.",
    category: "Verb Tense",
  },
  "gu-q36": {
    question: "Using advanced laser-guided instruments, modern surveyors can measure property boundaries _______ their predecessors could a century ago. The technology has reduced boundary disputes and improved accuracy in land-use planning.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "as precisely as",
    wrong: ["as precisely than","more precisely as","so precisely as"],
    explanation: "The correlative construction \"as...as\" is used for equal comparisons. \"As precisely as\" is the correct form.",
    category: "Comparisons",
  },
  "gu-q38": {
    question: "The bonobo, a great ape _______, shares approximately 98.7% of its DNA with humans. Unlike chimpanzees, bonobos tend to resolve conflicts through social bonding rather than aggression.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "whom researchers have long studied",
    wrong: ["who researchers have long studied","whom have long been studied by researchers","who have long been studied by researchers"],
    explanation: "\"Whom\" is the object of \"studied\" (researchers studied whom). The relative pronoun \"whom\" is used because it functions as the object in the relative clause.",
    category: "Mixed Review",
  },
  // sat-subject-verb-agreement
  "sva-q2": {
    question: "The collection of rare manuscripts housed in the university's special archives _______ attracted scholars from around the world. The documents, some dating to the fifteenth century, include letters, maps, and illuminated religious texts.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?",
    correct: "has",
    wrong: ["have","are having","had"],
    explanation: "The subject is \"collection\" (singular). \"Of rare manuscripts housed in the university's special archives\" is a prepositional phrase that modifies \"collection\" but does not change its number.",
    category: "Intervening Phrases",
  },
  // sat-effective-language-use
  "elu-q17": {
    question: "Proponents of year-round schooling argue that eliminating the traditional summer break would reduce learning loss and improve academic outcomes for students from low-income families. _______ the evidence supporting this claim is mixed: some studies show modest gains in reading and mathematics, while others find no statistically significant difference in achievement between year-round and traditional calendar students.\n\nWhich choice completes the text with the most logical transition?",
    correct: "Admittedly,",
    wrong: ["Undoubtedly,","Surprisingly,","Coincidentally,"],
    explanation: "The second sentence concedes a weakness in the proponents' argument (mixed evidence). \"Admittedly\" signals a concession—acknowledging a point that qualifies or weakens the preceding claim.",
    category: "Transitions",
  },
  "elu-q18": {
    question: "The city of Copenhagen has set an ambitious goal of becoming carbon-neutral by 2025. _______ officials have invested heavily in cycling infrastructure, wind energy, and energy-efficient public buildings, making the city a global model for sustainable urban development.\n\nWhich choice completes the text with the most logical transition?",
    correct: "To that end,",
    wrong: ["Even so,","In retrospect,","By comparison,"],
    explanation: "The second sentence describes actions taken to achieve the goal stated in the first sentence. \"To that end\" means \"in order to achieve that goal,\" connecting the actions to the objective.",
    category: "Transitions",
  },
  // sat-vocabulary-context
  "vocab-q14": {
    question: "In many newsrooms, traditional print journalism has been largely _______ by digital media. Reporters who once focused exclusively on writing long-form articles now produce podcasts, video segments, and social media content as well, fundamentally altering the nature of their work.\n\nWhich choice completes the text with the most logical and precise word or phrase?",
    correct: "supplanted",
    wrong: ["complemented","preceded","mimicked"],
    explanation: "\"Supplanted\" means superseded or replaced. The passage describes digital media taking over the role previously held by print journalism, making \"supplanted\" the best fit.",
    category: "Precise Meaning",
  },
  // sat-punctuation
  "pu-q31": {
    question: "Which word typically follows a semicolon? \"She studied; ___, she passed.\"",
    correct: "therefore",
    wrong: ["because","although","even though"],
    explanation: "Conjunctive adverbs (therefore, however, moreover) follow semicolons. Subordinating conjunctions like \"because\" and \"although\" start dependent clauses, which cannot follow a semicolon.",
    category: "Semicolons",
  },
  // sat-punctuation-commas-semicolons
  "pc-q2": {
    question: "Which is correctly punctuated?",
    correct: "In 2024, the program expanded to three new states.",
    wrong: ["In 2024 the program expanded to three new states.","In, 2024 the program expanded to three new states.","In 2024, the program, expanded to three new states."],
    explanation: "Introductory prepositional phrases are typically followed by a comma.",
    category: "Introductory Commas",
  },
  "pc-q12": {
    question: "Correct punctuation with a conjunctive adverb:",
    correct: "The project was challenging; nevertheless, the team succeeded.",
    wrong: ["The project was challenging, nevertheless the team succeeded.","The project was challenging; nevertheless the team succeeded.","The project was challenging nevertheless, the team succeeded."],
    explanation: "Semicolon before the conjunctive adverb, comma after: \"; nevertheless,\"",
    category: "Semicolons",
  },
  "pc-q21": {
    question: "On the SAT, the preferred possessive of \"James\":",
    correct: "James's book",
    wrong: ["James' book","Jameses' book","Jame's book"],
    explanation: "The SAT follows the convention of adding 's even after names ending in s: James's.",
    category: "Apostrophes",
  },
  // sat-pronoun-agreement
  "pa-q31": {
    question: "\"The team celebrated ___ victory.\" (Team acting as individuals celebrating)",
    correct: "their",
    wrong: ["its","his or her","our"],
    explanation: "When team members act individually (each celebrating), \"their\" is appropriate.",
    category: "SAT-Style",
  },
  "pa-q32": {
    question: "\"If a driver sees a red light, ___ must stop.\" (Formal, singular)",
    correct: "he or she",
    wrong: ["they","him or her","his or her"],
    explanation: "\"A driver\" is singular and the pronoun is the subject of \"must stop\" → formal agreement requires the subject form \"he or she.\"",
    category: "SAT-Style",
  },
  "pa-q37": {
    question: "\"Neither of the girls forgot ___ lunch.\" Correct pronoun? (Formal)",
    correct: "her",
    wrong: ["their","hers","his"],
    explanation: "\"Neither\" is singular. Context indicates female → \"her.\" \"Hers\" stands alone and cannot come before a noun.",
    category: "Number Agreement",
  },
}

/** 700-800 tier items corrected on 2026-12-16, original text (read by hardTierForForms). */
export const SAT_TIER_FORM_ORIGINALS_2026_12_16: Record<string, ExitQuizQuestion> = {
  'sat-punctuation-hard-17': { id: 'sat-punctuation-hard-17', question: `Most of the crew had never sailed north of the Arctic Circle ______ navigator, for example, had spent her entire career in the Caribbean charter trade.

Which choice completes the text so that it conforms to the conventions of Standard English?`, options: [`, the`, `; the`, ` the`, `: the`], correctIndex: 1, explanation: `Both sides of the blank are independent clauses, so a semicolon is required; the transitional phrase 'for example' sits inside the second clause and cannot join anything. The comma yields a comma splice, and omitting punctuation fuses the clauses. The colon fails because the second clause offers a single illustrative case rather than the specification or explanation a colon promises, and the clause's own 'for example' already marks that relationship.`, category: 'Hard Tier', difficulty: 'hard' },
  'sat-punctuation-hard-19': { id: 'sat-punctuation-hard-19', question: `The petition gathered signatures from residents of three neighborhoods ______ Hollow, whose wells had run dry twice; Marsh End, the district nearest the outfall; and Halloran Heights.

Which choice completes the text so that it conforms to the conventions of Standard English?`, options: [`; Cedar`, `, Cedar`, ` -- Cedar`, `: Cedar`], correctIndex: 3, explanation: `A complete clause precedes the blank and a list of names follows, so a colon introduces it. The semicolon needs an independent clause on the right and would also duplicate the marks already dividing the three items. The comma cannot launch a list after a complete clause. The dash would be defensible only for an aside the sentence then closes, but this list runs to the period, and the item-internal semicolons show that the writer is presenting a formal list rather than an interruption.`, category: 'Hard Tier', difficulty: 'hard' },
  'sat-vocabulary-context-hard-21': { id: 'sat-vocabulary-context-hard-21', question: `Two of the three cameras failed in the first week, and the surviving unit covered less than a third of the study area. Rather than abandon the season, Okonjo changed the question. She could not estimate population density with one camera, but she could compare the times of day at which animals passed a single point, a measure that does not depend on coverage. The revised design does not ______ the lost equipment so much as work around its absence, and its findings answer a narrower question than the one the season began with.

Which choice completes the text with the most logical and precise word?`, options: [`replace`, `explain`, `compensate for`, `conceal`], correctIndex: 2, explanation: `The contrast is with 'work around its absence,' so the blank must name what the design does NOT do: make up for the loss. 'Compensate for' is that idea. 'Replace' is the near-miss, but one cannot replace equipment with a study design, and the passage's own limitation - 'its findings answer a narrower question' - shows the loss was not made good. 'Explain' and 'conceal' both attribute to the design a purpose regarding the failure that the passage never mentions.`, category: 'Hard Tier', difficulty: 'hard' },
}

/** Original-text ids form v4 still draws from: exclude them in the next form version. */
export const SAT_FORM_ORIGINALS_STILL_ON_V4: Readonly<Record<string, string>> = {
  'gc-q11': 'sat-grammar-conventions#d2vndn',
  'gu-q12': 'sat-grammar-usage#13doi59',
  'gu-q17': 'sat-grammar-usage#6v7qa2',
  'gu-q31': 'sat-grammar-usage#h0iyci',
  'gu-q36': 'sat-grammar-usage#1ustmng',
  'sva-q2': 'sat-subject-verb-agreement#15kc88t',
  'elu-q17': 'sat-effective-language-use#yc89f3',
  'elu-q18': 'sat-effective-language-use#1t9xegc',
  'sat-punctuation-hard-17': 'sat-punctuation#1ewp73l',
  'sat-punctuation-hard-19': 'sat-punctuation#1nni0d1',
}

/**
 * A pool template's question: the corrected one, or with `frozenForms` the
 * original. Both shuffle four options once, so the seeded draw is the same.
 */
export function generateItem(
  template: { id: string; generate: () => ExitQuizQuestion; generateForForms?: () => ExitQuizQuestion },
  frozenForms: boolean | undefined,
  shuffle: <T>(arr: T[]) => T[],
): ExitQuizQuestion {
  if (frozenForms && template.generateForForms) return template.generateForForms()
  const o = frozenForms ? SAT_RW_FORM_ORIGINALS[template.id] : undefined
  if (!o) return template.generate()
  const options = shuffle([o.correct, ...o.wrong])
  return { id: template.id, category: o.category, question: o.question, options, correctIndex: options.indexOf(o.correct), explanation: o.explanation }
}
