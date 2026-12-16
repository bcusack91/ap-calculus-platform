import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-text-structure-function`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What are the three steps for an overall structure question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student labels the four sentences of a text: 'common view; doubt; evidence for the doubt; what it means.' Which summary compresses these labels into beats correctly?`,
        options: [r`A view is stated, supported with evidence, and an implication is drawn.`, r`An implication is drawn, a view is stated, and evidence questions it.`, r`A view is stated, questioned with evidence, and an implication is drawn.`, r`A view is stated, questioned with evidence, and a new method is proposed.`],
        correctAnswer: 2,
        explanation: r`The doubt and its evidence do one job together, so the four labels become three beats: view, questioned with evidence, implication. 'Supported' reverses the relationship, putting the implication first changes the order, and a new method is a beat the labels do not contain.`,
      },
      {
        question: r`A text reads: 'Bakers in Lyle could not get bread to rise at high altitude. A local miller began selling flour blended for thin air. Within a year, every bakery in town used it.' A choice reads 'It presents a solution and then describes the problem that it solved.' Which part of the beat-by-beat match fails?`,
        options: [r`The beats: the text contains no solution at all`, r`The order: the problem comes before the solution`, r`The relationship: the solution makes things worse`, r`The count: the text has four beats and not two`],
        correctAnswer: 1,
        explanation: r`The choice names real beats, a problem and a solution, but the text gives the problem first, so the order fails. The flour is a solution, it helps, and the text compresses naturally to problem, solution and result, so the other three objections do not hold.`,
      },
    ],
  },
  [r`"Many assume X. However, a study found Y." Which structure pattern is this?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Fermented foods are found in nearly every cuisine. Korean kimchi, for instance, is cabbage left to sour in brine for weeks. Which choice best describes the overall structure of the text?`,
        options: [r`It states a common view and then presents a challenge to it.`, r`It describes a problem and then explains how it was solved.`, r`It gives one specific case and then draws a general lesson.`, r`It makes a general statement and then gives one specific case.`],
        correctAnswer: 3,
        explanation: r`'Nearly every cuisine' is general and 'for instance' introduces one case, so the pattern is general, then specific. Kimchi fits the statement, so nothing is challenged. No problem appears, and the specific case comes second, not first.`,
      },
      {
        question: r`Which pair of sentences follows the pattern observation, then explanation?`,
        options: [r`Flamingos stand on one leg. Doing so cuts the heat they lose to water.`, r`Flamingos stand on one leg. Many assume this is tiring, but it is not.`, r`Flamingos were losing nesting sites. A reserve built them new islands.`, r`Flamingos are wading birds. The greater flamingo is the largest kind.`],
        correctAnswer: 0,
        explanation: r`The pair about standing on one leg and losing heat reports something seen and then gives a reason for it. The pair with 'Many assume... but' is view, then challenge. The nesting-site pair is problem, then solution, and the wading-bird pair moves from a general group to a specific member.`,
      },
    ],
  },
  [r`The last beat of a structure choice: which words fit a final sentence that (a) says what a finding means, (b) says where it may not apply, (c) grants the other side a point?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reports that soil sensors let test farms use a third less water. Which final sentence would make a structure choice end with 'and then draws an implication'?`,
        options: [r`The study, though, looked only at farms that grow winter wheat.`, r`Farmers, then, may be able to water far less than they do now.`, r`Critics are right, of course, that the sensors remain costly.`, r`One farm in the study, for example, was located near Fresno.`],
        correctAnswer: 1,
        explanation: r`'Then' introduces what the finding means for farmers, which is an implication. The sentence about winter wheat notes a limit, the one about critics concedes a point, and the Fresno sentence adds an example.`,
      },
      {
        question: r`A text reads: 'The new tram line has cut travel times across the city by a third. Its critics are right, to be sure, that fares rose to pay for it.' How should a structure choice describe the text's last move?`,
        options: [r`It draws an implication from a reported benefit`, r`It rejects a claim that the first sentence made`, r`It acknowledges a point made by the other side`, r`It limits the benefit to one part of the city`],
        correctAnswer: 2,
        explanation: r`'Its critics are right, to be sure' grants the critics a point, which is a concession. The sentence does not say what the faster trips mean, it leaves the first sentence's claim standing, and it does not restrict the benefit to any area.`,
      },
    ],
  },
  [r`Supports, complicates (or qualifies), rejects: how do these relationship words differ?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two choices survive: 'presents a finding that complicates a theory' and 'presents a finding that rejects a theory.' The text says the finding shows that the theory 'holds for adults but not for children.' Which word is right, and why?`,
        options: [r`'Rejects', because the theory fails for every group tested`, r`'Complicates', because the theory still holds in some cases`, r`'Rejects', because any exception at all disproves a theory`, r`'Complicates', because the finding fully agrees with it`],
        correctAnswer: 1,
        explanation: r`The finding partly disagrees with the theory: it works for adults and fails for children. That is complicating, not rejecting. The theory does not fail for every group, the text does not treat one exception as disproof, and a finding that fully agreed would support the theory.`,
      },
      {
        question: r`A text reads: 'Lang claimed the coins were minted in Rome. Metal tests show that they contain a tin alloy used only in Gaul, so they cannot have come from Rome.' How do the tests relate to Lang's claim?`,
        options: [r`They reject it: the tests rule the claim out entirely`, r`They qualify it: the tests limit the claim to some coins`, r`They support it: the tests agree with what Lang claimed`, r`They complicate it: the tests show it is partly correct`],
        correctAnswer: 0,
        explanation: r`'Cannot have come from Rome' leaves no part of the claim standing, so the tests reject it. Nothing limits the claim to some coins or leaves it partly correct, and 'support' reverses the relationship.`,
      },
    ],
  },
  [r`Two tests for the function of a sentence: what are the deletion test and the receipt test?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'The lab's first batch of cells died within a day. The second batch was kept two degrees cooler. It lived for a month.' Using the receipt test, what was the second sentence for?`,
        options: [r`It concedes that the lab's first batch of cells had been flawed`, r`It gives an example of the failure the first sentence reports`, r`It draws the implication of the result in the last sentence`, r`It introduces the change that the next sentence shows mattered`],
        correctAnswer: 3,
        explanation: r`The next sentence is the receipt: the cooler batch lived, so sentence 2 was there to introduce the change that made the difference. It grants no point to anyone, the second batch is not a failure, and a sentence cannot draw an implication from a result that has not yet been given.`,
      },
      {
        question: r`The sentence 'Sales doubled.' appears in two texts. In one, the next sentence is 'The new label, it seems, had worked.' In the other, the next sentence is 'Yet profits fell, because each sale lost money.' What does this show about the function of 'Sales doubled'?`,
        options: [r`It stays the same in both: it reports a fact about sales`, r`It cannot be known until the next sentence is deleted`, r`It changes with its neighbors: a result here, a setup there`, r`It is set by position: a short sentence is always evidence`],
        correctAnswer: 2,
        explanation: r`Function is relative to the surrounding sentences. Before 'had worked', the sentence is the result that shows success; before 'Yet profits fell', it sets up a turn. Reporting a fact about sales is the content, which stays the same, but the job does not. Deleting the neighbor or counting words does not settle it.`,
      },
    ],
  },
  [r`"Admittedly," "to be sure," "that may be true": what job do these cues signal, and what does that job NOT do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Critic Dana Wu calls the film the year's best. Its plot, she admits, is thin. Its images, though, are unlike anything else on screen.' After the sentence 'Its plot, she admits, is thin,' what should a reader conclude about Wu's view?`,
        options: [r`She has dropped it; the thin plot outweighs her praise`, r`She still holds it; she has only granted one weakness`, r`She never held it; the first sentence was sarcastic`, r`She has reversed it; the film is now the year's worst`],
        correctAnswer: 1,
        explanation: r`'She admits' marks a concession, and a concession does not give up the argument: 'though' turns straight back to praise. Nothing suggests that she has dropped or reversed her view, or that the opening sentence was not sincere.`,
      },
      {
        question: r`A text defends a costly new bridge. Which sentence in it would function as a concession?`,
        options: [r`For instance, the bridge carries nine thousand cyclists every day.`, r`In other words, the bridge has paid for itself in under a decade.`, r`The bridge has therefore been a sound use of the city's money.`, r`Admittedly, the bridge cost twice what its planners had promised.`],
        correctAnswer: 3,
        explanation: r`'Admittedly' grants the other side a point: the cost overrun. 'For instance' introduces an example, 'In other words' restates or draws out a point, and 'therefore' draws a conclusion in the bridge's favor.`,
      },
    ],
  },
  [r`A sentence says a finding holds "only" for one group, or "at least in" one setting. What is its function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which sentence, placed after 'Planting trees cools city streets,' would qualify that claim?`,
        options: [r`The effect is strong, as shown by readings from forty streets.`, r`The effect is a myth, since trees trap heat beneath them.`, r`The effect is strong, at least in cities with humid summers.`, r`The effect matters, so cities should plant many more trees.`],
        correctAnswer: 2,
        explanation: r`'At least in' sets a limit on where the claim applies, so that sentence qualifies it. The sentence with readings adds evidence, the one calling the effect a myth rejects the claim, and "so cities should plant many more trees" draws a recommendation from it.`,
      },
      {
        question: r`A text reads: 'Remote work raised output at the firm. This held only for staff with a quiet room at home; others produced less.' A choice says the second sentence 'provides further evidence that remote work raises output.' Why is that choice wrong?`,
        options: [r`The sentence narrows the claim; it does not add support for it`, r`The sentence rejects the claim; remote work lowered all output`, r`The sentence repeats the claim; it says nothing that is new`, r`The sentence explains the claim; it gives the cause of the rise`],
        correctAnswer: 0,
        explanation: r`'Only for staff with a quiet room' restricts the claim to one group, which is qualifying, not supporting. Output did rise for that group, so the claim is not rejected. The sentence adds new information, and it limits the rise without explaining its cause.`,
      },
    ],
  },
  [r`"This is not to say that..." or "One might think that...": what function do these cues signal?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The lake's fish carry twice the mercury they did in 1990. No factory has opened nearby. The mercury, this suggests, is arriving by air from far away. Which choice best describes the function of the last sentence in the text as a whole?`,
        options: [r`It answers an objection a reader might raise.`, r`It grants a point to those who blame factories.`, r`It limits the finding to one species of fish.`, r`It states what the two facts before it point to.`],
        correctAnswer: 3,
        explanation: r`'This suggests' signals an implication drawn from the two facts: more mercury, no local source. The possible objection about factories is dealt with in the second sentence, not the last. Nothing is granted to anyone, and no species is singled out.`,
      },
      {
        question: r`A text argues that zoos help protect rare species. Which sentence in it would head off an objection?`,
        options: [r`Thus, a species lost in the wild can survive and later be returned.`, r`For instance, the Arabian oryx was bred in zoos and then released.`, r`One might think cages harm animals, but modern enclosures are vast.`, r`Zoos in one survey, in fact, held a third of all threatened birds.`],
        correctAnswer: 2,
        explanation: r`'One might think' names a point a reader could raise, and 'but' answers it at once. 'Thus' draws an implication, 'For instance' gives an example, and the survey sentence adds evidence.`,
      },
    ],
  },
  [r`Evidence or example: what cues mark each function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Naps may sharpen memory. In one study, researchers found that adults who slept for an hour after learning a word list recalled a third more words than adults who stayed awake. Which choice best describes the function of the second sentence in the text as a whole?`,
        options: [r`It presents a concession that weakens the claim before it.`, r`It presents an objection that a reader might raise to it.`, r`It presents a limit on the groups to which the claim applies.`, r`It presents research findings that back the claim before it.`],
        correctAnswer: 3,
        explanation: r`'In one study, researchers found' and the figures mark evidence for the claim about naps. The finding agrees with the claim, so it is neither a concession nor an objection, and it does not restrict the claim to any group.`,
      },
      {
        question: r`A text opens 'A single invention can reshape a whole trade.' The author wants the next sentence to function as an example. Which sentence does that?`,
        options: [r`Researchers who surveyed 200 trades found that most changed after an invention.`, r`Admittedly, many trades have gone on for centuries with no change in their tools.`, r`The sewing machine, for one, cut the time to make a shirt from hours to minutes.`, r`This holds only for trades in which the work was once done wholly by hand.`],
        correctAnswer: 2,
        explanation: r`A named case with 'for one' is a specific instance of the general statement. The survey of 200 trades is evidence, not a single instance. 'Admittedly' makes a concession, and 'only' qualifies the claim.`,
      },
    ],
  },
  [r`Function by position: what does a first sentence, a last sentence, and a very short sentence usually do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Most people think of moss as a sign of damp neglect. Botanist Kei Ito sees a pioneer: moss is often the first plant to grow on bare rock, building the soil that others need. Which choice best describes the function of the first sentence in the text as a whole?`,
        options: [r`It sets up a common view that the text then answers.`, r`It draws the implication of the botanist's research.`, r`It gives the evidence for the botanist's main claim.`, r`It notes a limit on where the botanist's claim holds.`],
        correctAnswer: 0,
        explanation: r`First sentences usually set up, and 'Most people think' is a common view that Ito's picture of moss replies to. An implication or a limit would come after her claim, not before it, and the evidence is in the second sentence.`,
      },
      {
        question: r`Engineers coated a ship's hull with a film modeled on shark skin. Barnacles could not grip it. Shipping firms, in short, may soon spend far less on scraping hulls. Which choice best describes the function of the last sentence in the text as a whole?`,
        options: [r`It opens the text by stating the claim to be supported.`, r`It closes the text by stating what the result could mean.`, r`It turns the text against the result with a blunt verdict.`, r`It supports the result by reporting a second experiment.`],
        correctAnswer: 1,
        explanation: r`Last sentences usually close, and 'in short' with 'may soon' draws out what the barnacle result could mean for shipping. It does not come first, it agrees with the result, and it reports no new experiment.`,
      },
    ],
  },
  [r`A function choice says: "It states that the town's bridge was built in 1910." The sentence does say that. Why is the choice still wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'Many think lightning never strikes the same place twice. The Empire State Building is hit about twenty times a year.' Which choice names the job of the second sentence?`,
        options: [r`It states that a building is hit about twenty times a year.`, r`It mentions how often lightning strikes one tall building.`, r`It says that the Empire State Building is struck often.`, r`It offers a case that contradicts the belief just stated.`],
        correctAnswer: 3,
        explanation: r`The building's record is a counterexample to the belief, and naming that relationship names the job. The other three choices all repeat what the sentence says in slightly different words, which is content, not function.`,
      },
      {
        question: r`A student must pick between two function choices, and both are true of the sentence. One begins 'It describes the color of' and only restates the sentence; the other begins 'It provides an example of'. Which should the student pick, and why?`,
        options: [r`The second: it names what the sentence does for the text`, r`The first: it stays closest to the sentence's own words`, r`The first: a true statement can never be a wrong answer`, r`The second: examples are the function tested most often`],
        correctAnswer: 0,
        explanation: r`A function answer must name a job. A choice that restates the sentence is true but answers a different question, so being close to the wording is a warning sign, not a strength. "It provides an example of" is right because of what it names, not because examples are common.`,
      },
    ],
  },
  [r`A function choice names a real job done in the text, but a different sentence does it. What is this trap, and how do you catch it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: '(1) Farmers in Kell long blamed crows for lost seed. (2) Cameras set in the fields told another story. (3) Nearly all the seed was taken by mice at night.' Which choice describes the function of sentence 2 itself and not the job of a neighbor?`,
        options: [r`It introduces the belief that the rest of the text overturns.`, r`It signals that the farmers' belief is about to be overturned.`, r`It identifies the animal that was in fact taking the seed.`, r`It reports the finding that settles what took the seed.`],
        correctAnswer: 1,
        explanation: r`'Told another story' is the turn: it announces that the belief in sentence 1 will not survive. Introducing the belief is the job of sentence 1. Naming the mice and reporting the finding are both the job of sentence 3.`,
      },
      {
        question: r`A question asks about the function of 'the last sentence.' One choice accurately describes a concession that the text makes in its first sentence. What should the student do with that choice?`,
        options: [r`Keep it: any job that the text performs is a valid answer`, r`Keep it: first and last sentences usually share one job`, r`Eliminate it: the job is real but belongs to another sentence`, r`Eliminate it: no text makes a concession in a first sentence`],
        correctAnswer: 2,
        explanation: r`This is the wrong-target trap: an accurate description of the wrong sentence. A function answer must fit the sentence the question points to. First and last sentences usually do different jobs, and the reason to eliminate is the target, not any rule about where concessions go.`,
      },
    ],
  },
  [r`A structure choice's first beat fits the text, but its last beat never happens. Is it right, wrong or partly right?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: 'A museum found that visitors skipped its long wall labels. It cut each label to fifty words. Visitors now read most of them.' A structure choice reads 'It describes a problem, a change made in response, and a debate the change set off among curators.' What is the verdict?`,
        options: [r`Right: two of the three beats fit, which is enough for a match`, r`Wrong: the first two beats fit, but no debate appears in the text`, r`Wrong: the text has no problem, so the first beat fails as well`, r`Right: a debate among curators is a reasonable thing to assume`],
        correctAnswer: 1,
        explanation: r`The problem and the change are in the text, but the last beat should be a result, and no debate is mentioned. One invented beat makes the whole choice wrong. Skipped labels are a problem, so the first beat does fit, and answers come from the text, not from what seems likely.`,
      },
      {
        question: r`Which habit protects against the half-right trap on a structure question?`,
        options: [r`Testing each beat of a choice against the text, through the last word`, r`Selecting the first choice whose opening beat matches the text`, r`Favoring whichever choice names the largest number of beats`, r`Skipping any choice that reuses words from the text's first line`],
        correctAnswer: 0,
        explanation: r`Half-right choices are built to match at the start and fail later, so only a check of every beat catches them. Stopping at a matching first beat is exactly how the trap works. The number of beats and reused words say nothing about whether each beat happens.`,
      },
    ],
  },
  [r`In a story or poem, structure is built around a turn. What are the common turns, and what does a function question target?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The following text is from a poem.

I thought the house would feel too large alone, / Each room an echo, every stair a cliff. / But morning came in gold across the floor, / And I walked through it singing, room by room.

Which choice best describes the function of the third line in the text as a whole?`,
        options: [r`It sets up the fear that the rest of the poem goes on to confirm.`, r`It explains why the speaker came to be living in the house alone.`, r`It states that morning light fell across the floor of the house.`, r`It marks the turn from what the speaker feared to what they found.`],
        correctAnswer: 3,
        explanation: r`'But' is the turn: before it, the speaker expects emptiness; after it, they walk through the house singing. The fear is set up in the first two lines and is not confirmed. The poem never says why the speaker is alone, and describing the light repeats the line without naming its job.`,
      },
      {
        question: r`The following text is from a novel.

Inez had pictured the famous lake as wide and blue. It turned out to be a gray pond behind a parking lot. She laughed, took a photo anyway, and sent it to her sister.

Which choice best describes the function of the last sentence in the text as a whole?`,
        options: [r`It shows how the character responds once her expectation fails.`, r`It sets up the expectation that the next sentence overturns.`, r`It marks the moment when expectation gives way to reality.`, r`It reveals that the character regrets ever making the trip.`],
        correctAnswer: 0,
        explanation: r`The turn is in the second sentence ('turned out'); the last sentence shows its result, Inez laughing and sharing the photo. The expectation is set up in the first sentence. Regret is an over-reading: she laughs and takes a photo anyway.`,
      },
    ],
  },
}
