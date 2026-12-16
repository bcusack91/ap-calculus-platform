import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-punctuation-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is a clause?`]: {
    question: r`Which of these groups of words is a clause?`,
    options: [r`under the old wooden bridge`, r`the tired runner with a cramp`, r`the dog chased a squirrel`, r`after a long day at practice`],
    correctAnswer: 2,
    explanation: r`A clause needs a subject and a verb. In "the dog chased a squirrel," the subject is "dog" and the verb is "chased." "The tired runner with a cramp" names someone but has no verb, and the other two groups have no subject doing anything.`,
  },
  [r`What makes a clause independent?`]: {
    question: r`End punctuation has been left off. Which group of words could stand alone as a complete sentence?`,
    options: [r`the store closed at nine`, r`because the store closed`, r`when the store is closed`, r`the store near the bank`],
    correctAnswer: 0,
    explanation: r`"The store closed at nine" has a subject, a verb and a finished thought. "Because" and "when" leave the reader waiting for more. "The store near the bank" never says what the store does, so it has no verb.`,
  },
  [r`What is a comma splice?`]: {
    question: r`Which of these sentences is a comma splice?`,
    options: [r`The pizza was cold, but we ate it.`, r`Cold pizza is good, even at lunch.`, r`Although the pizza was cold, we ate it.`, r`The pizza was cold, we ate it anyway.`],
    correctAnswer: 3,
    explanation: r`"The pizza was cold" and "we ate it anyway" are both complete sentences, and only a comma joins them. Adding "but" after the comma makes the join correct. "Even at lunch" and "Although the pizza was cold" cannot stand alone, so those commas are not joining two sentences.`,
  },
  [r`What are the three ways to join two complete sentences?`]: {
    question: r`You want to join these two sentences: "Maya missed the bus." "She walked to school." Which version is correct?`,
    options: [r`Maya missed the bus, she walked to school.`, r`Maya missed the bus, so she walked to school.`, r`Maya missed the bus she walked to school.`, r`Maya missed the bus so, she walked to school.`],
    correctAnswer: 1,
    explanation: r`A comma plus a FANBOYS word, here "so," correctly joins two complete sentences. A comma alone makes a comma splice, and no punctuation makes a run-on. The comma goes before "so," not after it.`,
  },
  [r`What does a semicolon do?`]: {
    question: r`Which of these sentences uses the semicolon correctly?`,
    options: [r`The gym was packed; we waited for a machine.`, r`Because the gym was packed; we had to wait.`, r`We waited at the gym; for an open machine.`, r`The gym has three things; mats, bikes and ropes.`],
    correctAnswer: 0,
    explanation: r`A semicolon needs a complete sentence on both sides, and "The gym was packed" and "we waited for a machine" both qualify. "Because the gym was packed" and "for an open machine" cannot stand alone. "Mats, bikes and ropes" is only a list, so a semicolon cannot introduce it.`,
  },
  [r`What must come BEFORE a colon?`]: {
    question: r`Which of these sentences uses the colon correctly?`,
    options: [r`The recipe calls for: three eggs, flour and milk.`, r`For this recipe: we need eggs, flour and milk.`, r`The recipe needs: three items, eggs, flour and milk.`, r`The recipe needs three items: eggs, flour and milk.`],
    correctAnswer: 3,
    explanation: r`The words before a colon must be a complete sentence, and "The recipe needs three items" is one. "The recipe calls for" and "The recipe needs" stop before saying what is needed. "For this recipe" has no subject and verb.`,
  },
  [r`Where does the comma go when a sentence starts with an opening phrase?`]: {
    question: r`One comma is missing: "During the long drive to the beach we played word games." Where does it belong?`,
    options: [r`After the word "drive"`, r`After the word "beach"`, r`After the word "played"`, r`After the word "we"`],
    correctAnswer: 1,
    explanation: r`The opening phrase is "During the long drive to the beach," and the main sentence starts at "we," so the comma goes after "beach." A comma after "drive" cuts the opening phrase in half. A comma after "we" or "played" breaks up the main sentence.`,
  },
  [r`How do you punctuate extra information dropped into the middle of a sentence?`]: {
    question: r`Which of these sentences is punctuated correctly?`,
    options: [r`My neighbor, a retired nurse checked my ankle.`, r`My neighbor a retired nurse, checked my ankle.`, r`My neighbor, a retired nurse, checked my ankle.`, r`My neighbor, a retired nurse; checked my ankle.`],
    correctAnswer: 2,
    explanation: r`"A retired nurse" is extra information in the middle, so it needs a comma on both sides. Two of the other versions have a comma on only one side. The version with a semicolon after "nurse" mixes a comma with a semicolon, but the two marks must match.`,
  },
}
