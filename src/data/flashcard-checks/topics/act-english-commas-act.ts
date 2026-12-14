import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-commas-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Every choice keeps the same words and only the commas move. How do you pick the answer?`]: {
    question: r`All four versions use the same words. In which version does every comma have a job that a comma rule calls for?`,
    options: [
      r`Tomas, our neighbor grows beans, squash, and corn, in raised beds.`,
      r`Tomas our neighbor, grows beans, squash and, corn in raised beds.`,
      r`Tomas, our neighbor, grows beans, squash, and corn in raised beds.`,
      r`Tomas, our neighbor, grows, beans, squash, and corn in raised beds.`,
    ],
    correctAnswer: 2,
    explanation: r`The commas around "our neighbor" are a pair around extra information, and the commas after "beans" and "squash" separate a list of three. The version with a comma after "grows" splits the verb from its object. The version with a comma before "in raised beds" puts one before a preposition and leaves "our neighbor" with half a pair, and the version with "and," places a comma after a conjunction.`,
  },
  [r`Where does the comma go after an opener such as 'After a long climb' or 'When the bell rang'?`]: {
    question: r`As the tide from the [bay rose, the] gulls lifted off the rocks and circled the harbor.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`bay, rose the`, r`bay rose the`, r`bay, rose, the`],
    correctAnswer: 0,
    explanation: r`The opener is the whole clause "As the tide from the bay rose," and the main clause's subject is "the gulls," so the one comma goes after "rose," just before that subject. A comma after "bay" falls partway through the opener and splits "the tide from the bay" from its verb. With no comma the opener runs into the subject, and the two-comma choice still puts one inside the opener.`,
  },
  [r`'The crew patched the roof, replaced two windows, and, painted the porch.' Where is the error?`]: {
    question: r`Before the book sale, the volunteers sorted the donations, labeled the [shelves and,] swept the floor.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`shelves; and`, r`shelves, and,`, r`shelves, and`],
    correctAnswer: 3,
    explanation: r`The volunteers did three things: sorted, labeled, and swept. In a list of three, a comma follows each item except the last, including the one before "and," and nothing follows "and." The original and the choice with commas on both sides of "and" put a comma after the conjunction. A semicolon needs a complete sentence on each side, and "and swept the floor" is not one.`,
  },
  [r`'The hiker packed a map, and a compass.' Does the comma before 'and' belong?`]: {
    question: r`The museum's new wing displays fossils from the [cliffs, and] bones from the river caves.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`cliffs and`, r`cliffs and,`, r`cliffs; and`],
    correctAnswer: 1,
    explanation: r`Count what "and" joins: "fossils from the cliffs" and "bones from the river caves." Two items make a pair, and a pair takes no comma. A comma after "and" cuts the conjunction off from the second item, and a semicolon needs a complete sentence on each side.`,
  },
  [r`What test decides whether two adjectives before a noun take a comma between them?`]: {
    question: r`On the hottest afternoons, the hikers rested under a [tall, leafy,] maple near the spring.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`tall leafy,`, r`tall, leafy`, r`tall leafy`],
    correctAnswer: 2,
    explanation: r`"A leafy, tall maple" and "a tall and leafy maple" both work, so the adjectives swap and a comma goes between them. No comma may stand between the last adjective, "leafy," and the noun "maple," which rules out the original and "tall leafy,". Leaving out every comma ignores the swap test.`,
  },
  [r`'two old stone bridges': how many commas, and why?`]: {
    question: r`At the estate sale, the collector bought [three, old, silver] coins for a display case.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`three old silver`, r`three old, silver`, r`three, old silver`],
    correctAnswer: 1,
    explanation: r`None of these words swap: "old three silver coins" and "silver old coins" both fail, because number, age, and material words keep their order. Adjectives that do not swap take no commas. Each choice that keeps a comma treats one of these words as if it could trade places with its neighbor.`,
  },
  [r`'The Rialto, which opened in 1931, still shows films.' What test proves the two commas are right?`]: {
    question: r`Kai is checking this sentence: "The Vance Library, which reopened last spring, now lends tools as well as books." Kai covers the words between the commas. What should Kai conclude?`,
    options: [
      r`Keep both commas, because what is left is complete with the same meaning.`,
      r`Remove both commas, because the clause cannot stand alone as a sentence.`,
      r`Keep only the first comma, because the clause follows the name directly.`,
      r`Remove both commas, because what is left is complete with the same meaning.`,
    ],
    correctAnswer: 0,
    explanation: r`Covering the clause leaves "The Vance Library now lends tools as well as books," a complete sentence with the same basic meaning, so the clause is extra information and keeps a comma on each side. Whether the clause could stand alone does not matter; extra clauses never can. Removing the commas when the rest is complete reverses the test, and keeping only one comma opens a pair that never closes.`,
  },
  [r`Extra information comes at the very end of a sentence. How many commas does it need?`]: {
    question: r`The relay team finally broke the record set by Dana [Pruitt a sprinter] from the class of 1998.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`Pruitt a sprinter,`, r`Pruitt, a sprinter,`, r`Pruitt, a sprinter`],
    correctAnswer: 3,
    explanation: r`"A sprinter from the class of 1998" renames Dana Pruitt and can be lifted out, so a comma goes before it. Because the phrase ends the sentence, the period closes the pair and no second comma is needed. A comma after "sprinter" splits that noun from "from the class of 1998," the phrase that describes it, and no comma at all runs the description into the name.`,
  },
  [r`The choices move commas around a describing phrase in the middle of a sentence. Which wrong answer does the ACT offer most often?`]: {
    question: r`Our town's [mayor a pilot,] flies the medical plane to the island clinic twice a week.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`mayor, a pilot`, r`mayor, a pilot,`, r`mayor a pilot`],
    correctAnswer: 2,
    explanation: r`Lift out "a pilot" and "Our town's mayor flies the medical plane" is complete, so "a pilot" is extra and takes a comma on each side. The original closes a pair that never opened, and "mayor, a pilot" opens one that never closes; these one-comma choices are the trap. No commas at all would treat "a pilot" as essential, but the mayor is already one specific person.`,
  },
  [r`'The trail that follows the creek is closed.' Why are there no commas around 'that follows the creek'?`]: {
    question: r`Last weekend, volunteers repaired the [bench, that] stands nearest the fountain.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`bench that,`, r`bench; that`, r`bench that`],
    correctAnswer: 3,
    explanation: r`The clause "that stands nearest the fountain" tells which bench was repaired, so it is essential and takes no comma, and a comma never goes before "that." A comma after "that" splits it from its own verb "stands." A semicolon needs a complete sentence after it, and "that stands nearest the fountain" is not one.`,
  },
  [r`'the poet Mira Castellan' has no commas, but 'the festival's founder, Mira Castellan,' has two. Why?`]: {
    question: r`Which of these sentences about the book fair is punctuated correctly?`,
    options: [
      r`The library's director Ada Brandt opened the book fair.`,
      r`The novelist Ada Brandt opened the book fair.`,
      r`Novelist, Ada Brandt, opened the book fair.`,
      r`The novelist, Ada Brandt opened the book fair.`,
    ],
    correctAnswer: 1,
    explanation: r`"The novelist" could be many people, so the name tells which one and takes no commas. "The library's director" already points to one person, so that name would need a comma on each side. A word used as a title right before a name, as in "Novelist Ada Brandt," takes no comma, and a single comma after "novelist" opens a pair that never closes.`,
  },
  [r`'The trees along the river, lose their leaves early.' What is wrong, and how do you check a long subject?`]: {
    question: r`The students who signed up for the robotics [club built] a working rover in only six weeks.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`club, built`, r`club; built`, r`club built,`],
    correctAnswer: 0,
    explanation: r`Ask who built the rover: "The students who signed up for the robotics club." That whole phrase is the subject, so no comma may stand between it and the verb "built," however long it is. A comma or semicolon after "club" splits the subject from its verb, and a comma after "built" splits the verb from its object, "a working rover."`,
  },
  [r`One choice has no commas and the others put a comma in different places. What do you do first?`]: {
    question: r`Researchers at the station recorded [how quickly, the] ice melted each spring.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`how quickly the`, r`how, quickly the`, r`how quickly the,`],
    correctAnswer: 1,
    explanation: r`Test the no-comma choice first: "how quickly the ice melted each spring" is the object of "recorded," and nothing in it is an opener, a list, a pair of swappable adjectives, or extra information. So no comma has a job here. A comma after "quickly" or after "how" breaks the clause open, and a comma after "the" separates that word from its noun.`,
  },
  [r`'a basket, of apples' and 'fruits such as, plums': what rule does each break?`]: {
    question: r`The [cabin, by the lake] has no electricity or running water.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`cabin by the lake,`, r`cabin by the lake`, r`cabin by, the lake`],
    correctAnswer: 2,
    explanation: r`"By the lake" is a prepositional phrase that follows the word it describes and tells which cabin, so no comma goes before it. A comma after "by" separates the preposition from its object. A comma after "lake" splits the subject "The cabin by the lake" from its verb "has."`,
  },
  [r`'The shop was small, but, it was always busy.' Which comma must go?`]: {
    question: r`[Although the] trail was steep and muddy, the scouts kept a steady pace all morning.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`Although, the`, r`Although; the`, r`Although the,`],
    correctAnswer: 0,
    explanation: r`"Although" opens the clause "Although the trail was steep and muddy," and a comma never follows "although" on its own; the opener's one comma already comes after "muddy." A semicolon after "Although" needs a complete sentence before it. A comma after "the" separates that word from its noun "trail."`,
  },
  [r`'The crew sealed the cracks, and repainted the deck.' Does the comma before 'and' belong?`]: {
    question: r`The town council voted to repair the [dam, but refused] to raise taxes to pay for it.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`dam, but, refused`, r`dam but, refused`, r`dam but refused`],
    correctAnswer: 3,
    explanation: r`"The town council" is the only subject, with two verbs, "voted" and "refused," so "but" joins a pair and no comma goes before it. A comma also never follows "but" on its own, which rules out the two choices with a comma after "but." Only "dam but refused" keeps the pair together.`,
  },
}
