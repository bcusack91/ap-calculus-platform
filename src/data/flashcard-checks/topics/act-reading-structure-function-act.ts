import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-reading-structure-function-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`As you finish each paragraph of a passage, what goes in your passage map, and what should you leave out?`]: {
    question: r`Paragraph 1: Many orchard owners once assumed that bats were pests that damaged their fruit.

Paragraph 2: A two-year survey of pear orchards in the Tell valley found that the bats there ate mostly moths, the same moths whose larvae bore into pears.

Paragraph 3: Several growers have since put up bat boxes along their rows.

A student mapping the passage wants a note for Paragraph 2 that follows the passage-map method. Which note is best?`,
    options: [
      r`two years, pear orchards, Tell valley`,
      r`moths, larvae, bat diet, the fruit`,
      r`complicates old view with evidence`,
      r`concludes that the bats harm pears`,
    ],
    correctAnswer: 2,
    explanation: r`A map note names the paragraph's job in a few words starting with a job verb, and Paragraph 2 brings in evidence that goes against the owners' belief, so it complicates the old view. The notes listing years, orchards, moths and larvae record facts rather than the paragraph's job. The note saying the bats harm pears uses a job verb but gets the content backward, since the survey shows the bats help.`,
  },
  [r`A 'best described as moving from' choice gets the first two paragraphs right, then puts the last two in the wrong order. Keep or reject?`]: {
    question: r`Paragraph 1: For generations, the people of Kesh carried salt from the coast by camel caravan.

Paragraph 2: In the 1960s a paved highway reached the town, and within a decade trucks had made the caravans unprofitable.

Paragraph 3: A few families kept their camels anyway and began leading tourists along the old salt route.

Paragraph 4: Those tours now bring more money into Kesh than the salt trade ever did.

Which sequence best traces the passage from beginning to end?`,
    options: [
      r`an old trade, to a change that ended it, to an adaptation, to its payoff`,
      r`an old trade, to a change that ended it, to its payoff, to an adaptation`,
      r`an old trade, to a rival trade, to a debate between them, to a new law`,
      r`a present business, to its origins, to a threat to it, to a forecast`,
    ],
    correctAnswer: 0,
    explanation: r`Map the paragraphs: the caravan trade, the highway that ended it, the families' switch to tours, and the money the tours now bring. The choice that ends "to its payoff, to an adaptation" starts correctly but swaps the last two links, and one link out of order sinks a choice. No rival trade, debate or law appears, and the passage opens in the past rather than the present.`,
  },
  [r`Which organization patterns do these signals mark: 'first, then, finally' and 'shortage, answered, as a result'?`]: {
    question: r`Each spring, the footpath along the Mire River flooded, and children who walked it to school either waded through cold water or stayed home. The county answered the problem in 2019 by building a raised boardwalk on steel posts. As a result, the path stayed open through the wettest April on record, and school absences in the area fell by a third.

Which organization pattern does the passage mainly follow?`,
    options: [
      r`chronological: steps of a process in time order`,
      r`claim-evidence: a point and support for it`,
      r`compare-contrast: two things set side by side`,
      r`problem-solution: a difficulty, a response, a result`,
    ],
    correctAnswer: 3,
    explanation: r`The flooded path is the difficulty, "answered" introduces the county's response, and "As a result" gives the outcome, which is the problem-solution pattern. The date 2019 does not make the passage a series of steps in time order. Nothing is argued and then supported, and no two things are set side by side.`,
  },
  [r`Which organization patterns do these signals mark: 'for example, consider, in one study' and 'while, whereas, both, unlike'?`]: {
    question: r`Alpacas and llamas are cousins, but herders treat them very differently. Llamas, which can weigh twice as much, are raised mainly to carry loads, whereas alpacas are raised for their fine wool. Unlike the calm alpaca, a llama will often guard a flock of sheep against coyotes. Both animals, however, hum softly to one another and spit when annoyed.

Which words best reveal how the passage is organized, and what pattern do they mark?`,
    options: [
      r`'twice as much' and 'mainly': a claim backed by evidence`,
      r`'whereas' and 'unlike': two animals compared side by side`,
      r`'often' and 'softly': events told in the order they occur`,
      r`'however' and 'when': a problem followed by its solution`,
    ],
    correctAnswer: 1,
    explanation: r`"Whereas" and "unlike" each set a llama trait against an alpaca trait, and "Both" later names what they share, so the passage is compare-contrast. "Twice as much" and "mainly" describe the animals but signal no claim and support. "Often" and "softly" are not time-order words, and no problem or solution appears.`,
  },
  [r`A passage that argues one claim mentions three dates along the way. Is it organized chronologically?`]: {
    question: r`The pencil eraser deserves more credit than it gets. Consider the office clerk. In 1858, when erasers were first fixed to the ends of pencils, a mistake could be fixed in seconds. A century earlier, in 1750, clerks rubbed out errors with balls of damp bread, which smeared the page, so a single slip often meant copying a whole letter again. Few tools have saved so much wasted labor.

The passage is organized mainly as:`,
    options: [
      r`a history told in order from 1750 to 1858`,
      r`a debate between two inventors of erasers`,
      r`a claim about a tool, backed by an example`,
      r`a set of steps for making a rubber eraser`,
    ],
    correctAnswer: 2,
    explanation: r`The first sentence makes a claim, "Consider" brings in the clerk as the example, and the last sentence restates the claim, so claim-evidence fits most of the passage. The dates tempt a chronological answer, but they even appear out of order, and time order does not hold the passage together. No inventors debate, and no steps for making anything are given.`,
  },
  [r`'The main function of the second paragraph is to...' What should the right answer look like?`]: {
    question: r`Paragraph 1: Doctors once told patients with back pain to stay in bed until the pain passed.

Paragraph 2: In a study of two hundred office workers with sudden back pain, those who kept walking each day returned to work about a week sooner than those who rested.

Paragraph 3: Most doctors now advise gentle movement from the first day.

Which choice best states the main function of the second paragraph?`,
    options: [
      r`It reports that two hundred office workers were studied`,
      r`It explains why doctors first prescribed bed rest`,
      r`It states the advice most doctors give today`,
      r`It supplies evidence that undercuts the earlier advice`,
    ],
    correctAnswer: 3,
    explanation: r`The right answer names the paragraph's job: the study gives evidence against the bed-rest advice of Paragraph 1. The choice about two hundred workers is true but only repeats a fact without saying what the paragraph does for the passage. Today's advice belongs to Paragraph 3, and the passage never says why bed rest was first prescribed.`,
  },
  [r`You are unsure what a paragraph does for the passage. How does the deletion test find its job?`]: {
    question: r`Paragraph 1: In 2015 the city of Varro set out to cool its apartments in summer by painting the rooftops white.

Paragraph 2: Crews coated more than four thousand roofs over two summers, working mostly at night.

Paragraph 3: The next July, indoor temperatures in the painted buildings averaged five degrees lower than in nearby buildings.

Paragraph 4: Several neighboring cities have since asked Varro for its paint formula.

If the third paragraph were deleted, the passage would lose its:`,
    options: [
      r`evidence that the plan achieved its goal`,
      r`account of how the crews did the work`,
      r`statement of why the city acted at all`,
      r`report of how other cities responded`,
    ],
    correctAnswer: 0,
    explanation: r`Without Paragraph 3, the reader would never learn whether the white roofs actually cooled the apartments, so its job is to show the plan worked. The crews' work is in Paragraph 2, the city's reason is in Paragraph 1, and the other cities' response is in Paragraph 4, so those losses belong to deleting other paragraphs.`,
  },
  [r`On a paragraph-function question, how does the neighbor test work?`]: {
    question: r`Paragraph 1: Early charts of the northern sea showed a large island called Halla, and mapmakers copied it for nearly a century.

Paragraph 2: The mistake lasted partly because copying was cheaper than exploring. A printer could trace a rival's chart in a day, while a voyage to check the coast took years.

Paragraph 3: Only when a whaling captain sailed straight across the spot where Halla should have been, in 1791, did the island begin to vanish from new charts.

In relation to the paragraphs around it, the second paragraph mainly:`,
    options: [
      r`introduces the island that later charts removed`,
      r`explains why the error described before it lasted`,
      r`reports the voyage that finally ended the error`,
      r`argues that explorers were careless mapmakers`,
    ],
    correctAnswer: 1,
    explanation: r`Paragraph 1 ends with the error being copied for a century, and Paragraph 2 explains why that happened, so its job is to account for the error just described. Introducing the island is Paragraph 1's job, and the captain's voyage is Paragraph 3's. The passage blames cheap copying, not careless explorers.`,
  },
  [r`On a paragraph-function question, a choice is a true statement about the passage. Why is it still the most common wrong answer?`]: {
    question: r`Paragraph 1: When the Brevik public library began lending garden tools in 2018, the staff expected a handful of curious borrowers.

Paragraph 2: Instead, the waiting list passed three hundred names within a month, and the library bought six more sets of tools.

Paragraph 3: Librarians now say the tools brought in patrons who had not used a library card in years.

The main function of the first paragraph is to:`,
    options: [
      r`show that demand quickly outran the supply`,
      r`describe the new patrons the tools attracted`,
      r`explain why the staff chose to lend tools`,
      r`set up a modest expectation that is then exceeded`,
    ],
    correctAnswer: 3,
    explanation: r`Paragraph 1 gives the staff's small expectation, and "Instead" in Paragraph 2 shows it was far exceeded. The choices about demand outrunning supply and about new patrons are true of the passage, but they describe Paragraphs 2 and 3. The passage never gives the staff's reason for lending tools.`,
  },
  [r`'The third sentence mainly serves to...' How much of the passage do you reread, and what is the usual trap?`]: {
    question: r`For years the town pool in Garrow closed at six, the hour the last lifeguard went home. Parents complained, but the budget allowed no more staff. Then a retired swim coach offered to train volunteers. By August, twenty residents had passed the lifeguard test, and the pool stayed open until nine on summer evenings.

The third sentence ("Then a retired swim coach offered to train volunteers") mainly serves to:`,
    options: [
      r`report how many residents passed the lifeguard test`,
      r`explain why the parents objected to the early closing`,
      r`introduce the offer that gets around the staff limit`,
      r`describe the pool's hours before the change was made`,
    ],
    correctAnswer: 2,
    explanation: r`The sentence before says the budget allowed no more staff, and the sentence after shows volunteers trained as lifeguards, so this sentence brings in the way around that limit. The number who passed the test comes in the next sentence, the usual trap. The early hours are in the first sentence, and the parents' reasons are never spelled out.`,
  },
  [r`A sentence opens 'Most people think...' and the next begins 'In fact'. Later, a short sentence begins 'Yet'. What job does each of these two sentences do?`]: {
    question: r`Most people think of a desert as a place where almost nothing grows. In fact, the Tavel Desert holds more than four hundred kinds of plants. Many of them spend most of the year as seeds buried in the sand. After a heavy rain, they sprout, flower and drop new seeds in less than a month, then vanish until the next storm.

The first sentence of the passage mainly serves to:`,
    options: [
      r`present a view that the next sentence corrects`,
      r`state the main claim that the passage defends`,
      r`pose a question that the passage then answers`,
      r`concede a point before the author's own view`,
    ],
    correctAnswer: 0,
    explanation: r`"Most people think" marks a common view, and "In fact" in the next sentence corrects it with four hundred kinds of plants. The author argues against that view, so calling it the main claim is reversed. The sentence is a statement, not a question, and the author does not grant it as true before going on.`,
  },
  [r`One sentence begins 'It is true that...'. Another is a question that the rest of the passage answers. What job does each do?`]: {
    question: r`School gardens are often dismissed as a pleasant extra. It is true that a garden will not raise reading scores on its own, and it costs money to keep up. But in schools that have tried them, students who tended gardens ate twice as many vegetables at lunch, and teachers used the beds to teach measurement, weather and soil.

The sentence beginning "It is true that" mainly serves to:`,
    options: [
      r`pose a question that the rest of the passage answers`,
      r`grant a limit before the author argues for gardens`,
      r`state the author's final verdict that gardens fail`,
      r`give evidence that gardens improve students' diets`,
    ],
    correctAnswer: 1,
    explanation: r`"It is true that" concedes two drawbacks, and "But" then turns to the author's case for gardens. The author's verdict is favorable, so the choice saying gardens fail reverses it. The evidence about vegetables comes in the next sentence, and the sentence is not a question.`,
  },
  [r`'The passage shifts from...' How do you find the shift and build the answer?`]: {
    question: r`Small towns across the plains have lost their grocery stores as shoppers drove to larger chains. Without a store, older residents who no longer drive must rely on neighbors for food. Still, one town found a way back. In Ardley, two hundred residents each bought a share in a new market, and the store has turned a profit every year since it opened.

The focus of the passage shifts from:`,
    options: [
      r`one town's market to the trend across the plains`,
      r`older residents' needs to the profits of chains`,
      r`a widespread loss to one town's answer to it`,
      r`a store's opening to the reasons it later closed`,
    ],
    correctAnswer: 2,
    explanation: r`The pivot is "Still, one town found a way back." Before it, the passage describes stores closing across the plains; after it, Ardley's shared market. The choice starting with one town's market has the halves reversed. Chains' profits are never discussed, and the Ardley store has not closed.`,
  },
  [r`A shift choice names two real parts of the passage, but in the opposite order. Keep or reject?`]: {
    question: r`Paragraph 1: The Merrow rail tunnel took eleven years to dig, and forty workers died in its flooded shafts before the two crews finally met beneath the mountain.

Paragraph 2: Today it is a quiet stretch of track. Commuters doze through it in ninety seconds, and few of them know its name.

Which choice correctly describes the shift in the passage?`,
    options: [
      r`from its unnoticed present to its deadly construction`,
      r`from its deadly construction to plans for its repair`,
      r`from a dispute among workers to a commuter's memories`,
      r`from its deadly construction to its unnoticed present`,
    ],
    correctAnswer: 3,
    explanation: r`Paragraph 1 tells of the costly digging, and "Today" turns to commuters who barely notice the tunnel, so the shift runs from construction to present. The choice that starts with the unnoticed present uses both real pieces but in reverse order. No repair plans, worker dispute or commuter memories appear.`,
  },
  [r`In a narrative, what do 'had stood', 'now' and 'would later' each signal about time?`]: {
    question: r`Inez locked the shop for the last time and stood on the curb. The sign above the door still read KELLER HARDWARE. Her father had painted it himself the spring she was born, balancing on a ladder her mother held. Now the paint was flaking. She would later say that she did not cry until she reached the bus stop.

Which sentence is the first to step back to a time before the opening scene?`,
    options: [
      r`"The sign above the door still read"`,
      r`"Her father had painted it himself"`,
      r`"Now the paint was flaking"`,
      r`"She would later say that she did"`,
    ],
    correctAnswer: 1,
    explanation: r`"Had painted" is the "had" plus verb signal that steps back to an earlier time, the spring Inez was born. The sentence about the sign is still in the present scene, "Now" marks the return to the present, and "would later" looks ahead to after the scene rather than back.`,
  },
  [r`A story opens on a porch today, recalls a childhood summer, then returns to the porch. Why is 'events told in the order they occurred' wrong?`]: {
    question: r`The gym was empty except for Marcus, who sank free throws until his arms ached. Six years earlier, in this same gym, he had missed two of them with no time left, and the crowd had gone silent. His coach had found him in the locker room and said only, "Again tomorrow." Marcus picked up the ball and shot again.

Which choice best describes the order in which the passage presents events?`,
    options: [
      r`a present practice, a recalled loss, then the practice again`,
      r`a recalled loss, the coach's advice, then a later victory`,
      r`a game, the locker room, then practice, in the order lived`,
      r`a practice, then a forecast of the next season's games`,
    ],
    correctAnswer: 0,
    explanation: r`The passage opens with Marcus practicing now, steps back six years with "had missed," and returns to the practice in the last sentence. The choice that lists game, locker room, practice gives the order lived, not the order told. No later victory and no forecast appear.`,
  },
}
