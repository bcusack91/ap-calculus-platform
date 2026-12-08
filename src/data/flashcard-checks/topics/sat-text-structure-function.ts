import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-text-structure-function`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What are the three steps for an overall structure question?`]: {
    question: r`(1) Old glass windows are often thicker at the bottom. (2) Tour guides say the glass has slowly flowed downward. (3) But glass that old cannot flow at room temperature. (4) The panes were simply made uneven and set thick side down. Which choice best describes the overall structure of the text?`,
    options: [r`It notes an observation and a popular explanation, then replaces that explanation.`, r`It notes an observation and a popular explanation, then confirms that explanation.`, r`It replaces a popular explanation and then notes the observation that it explained.`, r`It notes an observation and a popular explanation, then proposes a rule for guides.`],
    correctAnswer: 0,
    explanation: r`The labels are observation, popular explanation, objection, and a different explanation, which compress to: observation and popular explanation, then a replacement. 'Confirms' gets the relationship wrong, the choice that starts with the replacement gets the order wrong, and no rule for guides is ever proposed.`,
  },
  [r`"Many assume X. However, a study found Y." Which structure pattern is this?`]: {
    question: r`A text reads: 'Why do some rivers run red after rain? Geologist Pia Sorensen guessed that iron in the soil was the cause. She sampled twelve rivers and found iron-rich soil upstream of every red one.' Which pattern does the text follow?`,
    options: [r`View, then challenge, then concession`, r`Problem, then solution, then a limit`, r`Question, then hypothesis, then test`, r`General claim, then specific example`],
    correctAnswer: 2,
    explanation: r`The text asks why, gives Sorensen's guess, and then reports how she checked it. No common view is challenged, nothing is solved, and the text does not move from a general claim to one example.`,
  },
  [r`The last beat of a structure choice: which words fit a final sentence that (a) says what a finding means, (b) says where it may not apply, (c) grants the other side a point?`]: {
    question: r`A drug cut migraines by half in a trial of 300 adults. The trial, however, included no one over sixty, so its results may not hold for older patients. Which choice best describes the overall structure of the text?`,
    options: [r`It reports a finding and then notes a limit on how far it applies.`, r`It reports a finding and then draws out what the finding means.`, r`It reports a finding and then adds a second study that agrees.`, r`It reports a finding and then rejects the trial that produced it.`],
    correctAnswer: 0,
    explanation: r`The last sentence says where the result may not apply (patients over sixty), which is noting a limit. It does not say what the finding means for anyone, it reports no second study, and a result that 'may not hold' for one group has been limited, not rejected.`,
  },
  [r`Supports, complicates (or qualifies), rejects: how do these relationship words differ?`]: {
    question: r`A text reads: 'Textbooks credit the telegraph with speeding up the news. That is true as far as it goes. But telegraph fees were so high that for decades most small-town papers still got their news by mail.' How does the last sentence relate to the textbook view?`,
    options: [r`It rejects the view by showing that it is entirely false`, r`It supports the view by giving an example that fits it`, r`It restates the view in terms that are easier to follow`, r`It complicates the view by showing that it is incomplete`],
    correctAnswer: 3,
    explanation: r`The author accepts the view 'as far as it goes' and then shows what it leaves out, which complicates it. The view is not called false, so 'rejects' is too strong. The small-town papers do not fit the view, so they neither support nor restate it.`,
  },
  [r`Two tests for the function of a sentence: what are the deletion test and the receipt test?`]: {
    question: r`A text reads: '(1) Not every desert plant stores water. (2) The creosote bush has thin, waxy leaves and no swollen stem. (3) It survives by sending roots far out to catch rain before it sinks.' Apply the deletion test to sentence 2. What would the text lose?`,
    options: [r`The specific plant that shows the first sentence is true`, r`The general claim that the other sentences then support`, r`The account of how the plant survives without storage`, r`The implication that the author draws from the example`],
    correctAnswer: 0,
    explanation: r`Without sentence 2, the claim in sentence 1 has no instance, and sentence 3 has no plant to refer to. The general claim is sentence 1 and the account of survival is sentence 3, so those would remain. The text draws no implication.`,
  },
  [r`"Admittedly," "to be sure," "that may be true": what job do these cues signal, and what does that job NOT do?`]: {
    question: r`The city should fund more community gardens. To be sure, a single plot yields only a few baskets of food a year. But gardens teach skills and bring neighbors together. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It abandons the claim that the author made in the first sentence.`, r`It gives the main evidence for the claim in the first sentence.`, r`It grants a point to skeptics before the author returns to the claim.`, r`It states how many baskets of food a single plot yields in a year.`],
    correctAnswer: 2,
    explanation: r`'To be sure' signals a concession, and 'But' brings the author back to the case for gardens. The claim is not abandoned. A small harvest is a point against the claim, not evidence for it, and restating the basket count names no job.`,
  },
  [r`A sentence says a finding holds "only" for one group, or "at least in" one setting. What is its function?`]: {
    question: r`Music lessons improved children's reading scores in a large study. The gain appeared, however, only among children who practiced daily. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It rejects the finding by showing that the study was flawed.`, r`It limits the finding to one group of the children studied.`, r`It supports the finding with a second and larger study.`, r`It concedes that reading scores are hard to measure well.`],
    correctAnswer: 1,
    explanation: r`'Only among children who practiced daily' narrows the finding to one group, which is a qualification. The finding still stands for that group, so it is not rejected. No second study is mentioned, and nothing is said about measuring scores.`,
  },
  [r`"This is not to say that..." or "One might think that...": what function do these cues signal?`]: {
    question: r`Taking notes by hand helps students remember lectures. This is not to say that laptops have no place in class; they are simply better suited to other tasks. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It draws out an implication of the author's claim.`, r`It heads off a likely objection to the author's claim.`, r`It offers a specific example of the author's claim.`, r`It withdraws the claim made in the first sentence.`],
    correctAnswer: 1,
    explanation: r`'This is not to say' answers a reader who might take the claim as an attack on laptops. It does not say what the claim means in practice, it is not a case of handwriting helping memory, and the claim about handwriting is left standing.`,
  },
  [r`Evidence or example: what cues mark each function?`]: {
    question: r`Some birds use tools. The woodpecker finch of the Galápagos, for instance, pries insects out of bark with a cactus spine. Which choice best describes the function of the second sentence in the text as a whole?`,
    options: [r`It reports a study whose data support the statement before it.`, r`It gives a specific case of the general statement before it.`, r`It notes an exception to the general statement before it.`, r`It states that a finch uses a cactus spine to reach insects.`],
    correctAnswer: 1,
    explanation: r`'For instance' and a named bird mark an example of the general statement that some birds use tools. No study or data appear. The finch fits the statement, so it is no exception, and saying what the finch does only repeats the sentence.`,
  },
  [r`Function by position: what does a first sentence, a last sentence, and a very short sentence usually do?`]: {
    question: r`For years, coaches told runners to stretch before a race. They were wrong. Trials now show that long stretches just before running slow sprinters down. Which choice best describes the function of the sentence "They were wrong" in the text as a whole?`,
    options: [r`It supplies the trial data that show the advice to be mistaken.`, r`It sets up the common advice that the text goes on to examine.`, r`It concedes that the coaches had good reasons for their advice.`, r`It delivers a blunt verdict that turns the text against the advice.`],
    correctAnswer: 3,
    explanation: r`A very short sentence is usually a pivot or a verdict, and this one judges the advice and turns the text. The trial data come in the last sentence and the advice is set up in the first. Nothing is granted to the coaches.`,
  },
  [r`A function choice says: "It states that the town's bridge was built in 1910." The sentence does say that. Why is the choice still wrong?`]: {
    question: r`A text reads: 'City trees do more than give shade. A single mature oak can take up 400 liters of stormwater in a day. Planted along streets, such trees ease the load on drains.' Which choice about the second sentence gives its content and not its function?`,
    options: [r`It gives a specific figure that backs the claim made before it.`, r`It says that a mature oak can absorb 400 liters of water a day.`, r`It illustrates one of the benefits the first sentence points to.`, r`It supports the opening claim that trees do more than shade.`],
    correctAnswer: 1,
    explanation: r`Saying what the oak absorbs only repeats the sentence. The other three each name a job the sentence does for the text: backing, illustrating or supporting the claim in the first sentence.`,
  },
  [r`A function choice names a real job done in the text, but a different sentence does it. What is this trap, and how do you catch it?`]: {
    question: r`A text reads: '(1) Coral reefs are noisy places. (2) Fish grunt, shrimp snap and urchins scrape. (3) Young fish drifting at sea use that noise to find a reef to settle on.' A question asks for the function of sentence 2. One choice reads 'It explains how the reef's noise is useful to young fish.' Which trap is this?`,
    options: [r`Wrong target: that job belongs to the third sentence`, r`Reversed: the sentence says the noise harms young fish`, r`Content only: it repeats what the second sentence says`, r`Half right: its first beat fits and its second does not`],
    correctAnswer: 0,
    explanation: r`Explaining how the noise helps young fish is a real job in the text, but sentence 3 does it. Sentence 2 gives the sources of the noise. The choice does not reverse anything, it does not repeat sentence 2, and it names a single job, not a pair of beats.`,
  },
  [r`A structure choice's first beat fits the text, but its last beat never happens. Is it right, wrong or partly right?`]: {
    question: r`A text reads: 'Kelp forests off the coast were vanishing. Divers found urchins eating the kelp unchecked. Once sea stars that eat urchins returned, the kelp grew back.' Which structure choice fits the text at first and then adds a beat that never happens?`,
    options: [r`It describes a decline and its cause, then reports a recovery.`, r`It reports a recovery and then describes the decline before it.`, r`It poses a question about kelp and then lists three hypotheses.`, r`It describes a decline and its cause, then calls for a ban on diving.`],
    correctAnswer: 3,
    explanation: r`The decline and its cause match the first two sentences, but no ban is ever called for, so that choice is half right. The choice ending in a recovery matches every beat. The one that starts with the recovery fails from its first beat, as does the one with a question and hypotheses.`,
  },
  [r`In a story or poem, structure is built around a turn. What are the common turns, and what does a function question target?`]: {
    question: r`The following text is from a short story.

Every Friday, Mr. Abara closed the shop at six and walked straight home. This Friday he locked the door, stood a moment, and turned toward the station instead.

Which choice best describes the overall structure of the text?`,
    options: [r`It describes a character's hopes and then how they are dashed.`, r`It describes a break from routine and then the routine itself.`, r`It describes a character's routine and then a break from it.`, r`It describes a character's routine and then explains its origin.`],
    correctAnswer: 2,
    explanation: r`'Every Friday... This Friday... instead' is routine, then break. No hopes are mentioned, the routine comes first and not second, and the text never says how the routine began.`,
  },
}
