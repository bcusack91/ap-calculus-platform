import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-sentence-structure-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What three things must a group of words have to be a complete sentence (an independent clause)?`]: {
    question: r`Each group of words below is punctuated as a sentence. Which one passes all three parts of the test for a complete sentence?`,
    options: [
      r`The tailor who hemmed the curtains.`,
      r`Because the tailor hemmed the curtains.`,
      r`The tailor hemmed the curtains by hand.`,
      r`Hemming the curtains by hand all day.`,
    ],
    correctAnswer: 2,
    explanation: r`"The tailor hemmed the curtains by hand" has a subject, a main verb that goes with it, and a complete thought. In "The tailor who hemmed the curtains," the verb belongs to "who," so the tailor has no main verb. "Because" leaves the reader waiting, so that group is not a complete thought, and "Hemming the curtains" has no subject and no main verb.`,
  },
  [r`'The ferry leaving at noon.' and 'To carry forty cars.' Why is neither one a sentence?`]: {
    question: r`The new art [teacher hoping] to start a mural club in the spring.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`teacher hopes`, r`teacher, hoping`, r`teacher to hope`],
    correctAnswer: 1,
    explanation: r`The subject "The new art teacher" needs a main verb, and "hopes" is one. "Hoping" with no helper is not a main verb, with or without a comma in front of it, and "to hope" is a to + verb form, which is not a main verb either. Each of those choices leaves a fragment.`,
  },
  [r`The choices differ only in the mark at one spot: 'spring. Covering', 'spring; covering', 'spring, covering'. How do you decide?`]: {
    question: r`Which version attaches the -ing phrase correctly?`,
    options: [
      r`The goats grazed all day. Trimming the grass by the wall.`,
      r`The goats grazed all day; trimming the grass by the wall.`,
      r`The goats grazed all day, they trimmed the grass by the wall.`,
      r`The goats grazed all day, trimming the grass by the wall.`,
    ],
    correctAnswer: 3,
    explanation: r`"Trimming the grass by the wall" has no subject and no main verb, so a comma attaches it to the sentence it describes. A period or a semicolon needs a complete sentence on both sides, so each of those leaves a fragment. "They trimmed the grass" is a complete sentence, so joining it with only a comma makes a comma splice.`,
  },
  [r`'The river froze.' is a sentence. Why is 'When the river froze.' not, and how is it fixed?`]: {
    question: r`The swim meet will move [indoors. If] the wind picks up after lunch.

Which choice is correct?`,
    options: [r`NO CHANGE`, r`indoors; if`, r`indoors, and if`, r`indoors if`],
    correctAnswer: 3,
    explanation: r`"If the wind picks up after lunch" is a dependent clause: it leaves the reader waiting, so it cannot stand alone after a period or a semicolon. Attached to the end of the main clause, it needs no punctuation. Adding "and" gives the conjunction nothing complete to join on its right side, so that choice still leaves a fragment.`,
  },
  [r`'The old mill that stands beside the river, grinding corn.' The choices swap verb forms (grinding, which grinds, grinds). What check finds the error?`]: {
    question: r`Apply the cross-out check to this sentence: "The canoe, which was carved from a single cedar log in 1890, resting in the town museum today." What does the check show?`,
    options: [
      r`Fragment: "The canoe resting in the town museum today" lacks a main verb.`,
      r`Complete: "was carved" is the main verb that goes with "The canoe."`,
      r`Complete: "The canoe resting in the town museum today" has its verb.`,
      r`Fragment: the "which" clause has no subject of its own to go with it.`,
    ],
    correctAnswer: 0,
    explanation: r`Crossing out the "which" clause between the commas leaves "The canoe resting in the town museum today," and "resting" with no helper is not a main verb, so the sentence is a fragment. "Was carved" belongs to "which," not to the canoe. The "which" clause does have a subject, "which," but that does not give the canoe a verb.`,
  },
  [r`'The bell rang the hall filled.' and 'The bell rang, the hall filled.' Name each error.`]: {
    question: r`Name the error in this sentence: "The fog lifted by noon the boats headed out."`,
    options: [
      r`A comma splice: two clauses joined by only a comma`,
      r`A run-on: two clauses with nothing between them`,
      r`A fragment: the second part has no main verb`,
      r`No error: both clauses are short enough to join`,
    ],
    correctAnswer: 1,
    explanation: r`"The fog lifted by noon" and "the boats headed out" are both complete sentences, and nothing at all separates them, so the sentence is a run-on. It would be a comma splice only if a comma stood between them. "Headed" is a main verb, so neither part is a fragment, and short clauses still need a legal join.`,
  },
  [r`What are the four legal ways to join two independent clauses?`]: {
    question: r`"The power went out" and "the candles were already lit" are both complete sentences. Which version joins them legally?`,
    options: [
      r`The power went out, the candles were already lit.`,
      r`The power went out the candles were already lit.`,
      r`The power went out, but the candles were already lit.`,
      r`The power went out, then the candles were already lit.`,
    ],
    correctAnswer: 2,
    explanation: r`A comma plus a FANBOYS word such as "but" is one of the four legal joins. A comma alone is a comma splice, and no punctuation is a run-on. "Then" is not a FANBOYS word, so a comma before it still leaves a splice.`,
  },
  [r`'The pools are shallow, they warm quickly.' Why is this error easy to miss?`]: {
    question: r`Which sentence is punctuated correctly?`,
    options: [
      r`The kittens are tiny, they fit in a shoebox.`,
      r`The kittens are tiny, it is easy to hold them.`,
      r`The kittens are tiny, this lets them nap in a box.`,
      r`The kittens are tiny, so they fit in a shoebox.`,
    ],
    correctAnswer: 3,
    explanation: r`A pronoun such as "they," "it" or "this" is a full subject, so each clause after the comma is a complete sentence and needs a legal join. Adding "so" makes a comma plus a FANBOYS join. The other three versions join two complete sentences with only a comma, which is a comma splice.`,
  },
  [r`'Dana tuned the guitar, and began to play.' Does the comma before 'and' belong?`]: {
    question: r`Which version punctuates the word "and" correctly?`,
    options: [
      r`Omar mowed the lawn and raked the leaves.`,
      r`Omar mowed the lawn, and raked the leaves.`,
      r`Omar mowed the lawn; and raked the leaves.`,
      r`Omar mowed the lawn and, raked the leaves.`,
    ],
    correctAnswer: 0,
    explanation: r`Cover "and": "raked the leaves" has no subject of its own, because Omar does both actions, so "and" joins two verbs and takes no comma. A comma before "and" belongs only when a new subject and verb follow. A semicolon needs a complete sentence on each side, and a comma after "and" splits it from its verb.`,
  },
  [r`'The trail was steep, however the view was worth it.' What is wrong, and where does the semicolon go?`]: {
    question: r`Which version joins the two sentences around "therefore" correctly?`,
    options: [
      r`The tickets sold out, therefore a second show was added.`,
      r`The tickets sold out; therefore, a second show was added.`,
      r`The tickets sold out, therefore; a second show was added.`,
      r`The tickets sold out therefore, a second show was added.`,
    ],
    correctAnswer: 1,
    explanation: r`"Therefore" is not a FANBOYS word, so the two complete sentences need a semicolon where the first one ends, after "out," with a comma after "therefore." A comma before "therefore" is a comma splice. A semicolon after "therefore" leaves "The tickets sold out, therefore" before it, which still joins the first sentence with only a comma, and no mark at all after "out" makes a run-on.`,
  },
  [r`'Because the road flooded, the bus was late.' has a comma, but 'The bus was late because the road flooded.' has none. What is the rule?`]: {
    question: r`Which version punctuates the opening clause correctly?`,
    options: [
      r`Because lightning struck nearby the game was delayed.`,
      r`Because lightning struck nearby; the game was delayed.`,
      r`Because lightning struck nearby, the game was delayed.`,
      r`Because lightning struck nearby. The game was delayed.`,
    ],
    correctAnswer: 2,
    explanation: r`"Because lightning struck nearby" is a dependent clause that comes first, so a comma goes after it. A semicolon or a period would need a complete sentence before it, and the "Because" clause is not one; a stronger mark never repairs a fragment. With no comma, the opener runs into the subject "the game."`,
  },
  [r`'Although the road flooded, but the bus arrived on time.' What is wrong?`]: {
    question: r`Which version uses its connecting words correctly?`,
    options: [
      r`Although the train was crowded, but we found seats.`,
      r`Although the train was crowded; but we found seats.`,
      r`Although the train was crowded, yet we found seats.`,
      r`Although the train was crowded, we found seats.`,
    ],
    correctAnswer: 3,
    explanation: r`"Although" is already the connector, so the sentence needs a comma and then an independent clause, "we found seats." Adding "but" or "yet" gives the sentence two connectors, which leaves no clause able to stand alone. Changing the comma to a semicolon does not remove the extra connector, and the "Although" clause cannot stand before a semicolon anyway.`,
  },
  [r`'The orchard has forty trees, most of them are pears.' Name two ways to fix this splice by changing words.`]: {
    question: r`Which version joins the clause about the members correctly?`,
    options: [
      r`The club has thirty members, most of whom live nearby.`,
      r`The club has thirty members, most of them live nearby.`,
      r`The club has thirty members. Most of whom live nearby.`,
      r`The club has thirty members; most of whom live nearby.`,
    ],
    correctAnswer: 0,
    explanation: r`"Most of whom live nearby" is a dependent clause, so a comma can attach it. "Most of them live nearby" is a complete sentence, so a comma alone makes a comma splice. After a period or a semicolon, "Most of whom live nearby" is a fragment, because those marks need a complete sentence on each side.`,
  },
  [r`Only the connecting word changes across the choices (and, so, because, even though). How do you choose?`]: {
    question: r`The ice on the pond was thick enough to hold a [truck, so] the rangers refused to let anyone skate on it.

Which choice most logically connects the two parts of the sentence?`,
    options: [r`NO CHANGE`, r`truck, but`, r`truck, for`, r`truck because`],
    correctAnswer: 1,
    explanation: r`Cover the connector: the ice was strong enough to hold a truck, yet the rangers refused to let anyone skate. The second fact is surprising given the first, which is contrast, and "but" signals contrast. "So" makes the refusal a result of safe ice, which makes no sense, and "for" and "because" both make the rangers' refusal the cause of the thick ice.`,
  },
  [r`'Because' and 'so' both signal cause. Which introduces the cause and which the result?`]: {
    question: r`The battery died, and as a result the phone shut off. Which sentence states this correctly?`,
    options: [
      r`The battery died because the phone shut off.`,
      r`The phone shut off, so the battery died.`,
      r`The phone shut off because the battery died.`,
      r`The battery died, for the phone shut off.`,
    ],
    correctAnswer: 2,
    explanation: r`The dead battery is the cause, and "because" introduces the cause, so "because the battery died" is right. "Because the phone shut off" and "for the phone shut off" both make the phone the cause, since "for" also means "because." "So the battery died" makes the dead battery the result, which reverses the direction.`,
  },
  [r`'The lights stayed on; although the game had ended.' The connector means the right thing. Why is it still wrong?`]: {
    question: r`Which version uses the semicolon and "although" correctly?`,
    options: [
      r`The shop stayed open; although the storm had started, few came in.`,
      r`The shop stayed open; although the storm had started.`,
      r`The shop stayed open, although the storm had started, few came in.`,
      r`The shop stayed open. Although the storm had started.`,
    ],
    correctAnswer: 0,
    explanation: r`After the semicolon comes a full sentence, "although the storm had started, few came in," which opens with a dependent clause and then has an independent one, so the semicolon is legal. With nothing after "started," the part after the semicolon or the period cannot stand alone. The version with two commas joins "The shop stayed open" and "few came in" with commas alone, a comma splice.`,
  },
}
