/**
 * Entrance Quiz — Commas (ACT English)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'ecm-ent-1a', question: `To reach the summit before [noon the climbers] left camp at four in the morning.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `noon, the climbers`, `noon the climbers,`, `noon, the climbers,`], correctIndex: 1, explanation: `"To reach the summit before noon" comes before the subject "the climbers," so it is an opener and takes one comma after "noon." A comma after "climbers" would separate the subject from its verb "left." With no comma, the opener runs straight into the main clause.`, partNumber: 1, partTitle: 'Openers, Lists & Adjectives' },
  { id: 'ecm-ent-1b', question: `The emergency kit includes a [flashlight, two batteries, and,] a folding map.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `flashlight two batteries, and`, `flashlight, two batteries, and`, `flashlight, two batteries and,`], correctIndex: 2, explanation: `Three items are listed, so a comma follows the first and the second, and nothing follows "and." The original and "flashlight, two batteries and," both put a comma after "and," which cuts the conjunction off from the final item. Dropping the comma after "flashlight" runs the first two items together.`, partNumber: 1, partTitle: 'Openers, Lists & Adjectives' },
  { id: 'ecm-ent-2a', question: `My grandmother's [garden which she planted in 1975,] still produces tomatoes every summer.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `garden which she planted in 1975`, `garden, which she planted in 1975`, `garden, which she planted in 1975,`], correctIndex: 3, explanation: `"Which she planted in 1975" can be lifted out and "My grandmother's garden still produces tomatoes every summer" is still complete, so the clause is extra and needs a comma on each side. The original closes the pair without opening it, and the choice with a comma only after "garden" opens it without closing it. No commas at all treats the clause as essential, but she has only one garden.`, partNumber: 2, partTitle: 'Extra Information and Essential Information' },
  { id: 'ecm-ent-2b', question: `The [bicycle, that Omar repaired last week,] already has a flat tire.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `bicycle that Omar repaired last week`, `bicycle that Omar repaired last week,`, `bicycle, that Omar repaired last week`], correctIndex: 1, explanation: `The clause beginning with "that" tells which bicycle is meant, so it is essential and takes no commas. A pair of commas treats it as extra information. A single comma after "week" separates the subject from its verb "has," and a single comma after "bicycle" opens a pair that never closes.`, partNumber: 2, partTitle: 'Extra Information and Essential Information' },
  { id: 'ecm-ent-3a', question: `The lights along the edge of the [stage, flickered] twice before the show began.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `stage; flickered`, `stage flickered,`, `stage flickered`], correctIndex: 3, explanation: `"The lights along the edge of the stage" is the whole subject and "flickered" is its verb, so no punctuation goes between them. The comma and the semicolon both cut the subject off from its verb. A comma after "flickered" separates the verb from "twice," the word that completes it.`, partNumber: 3, partTitle: 'Unnecessary Commas' },
  { id: 'ecm-ent-3b', question: `Priya practices the [cello, and the piano] for an hour every evening.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `cello and, the piano`, `cello and the piano`, `cello, and the piano,`], correctIndex: 2, explanation: `Only two instruments are named, and two items joined by "and" form a pair, which takes no comma. The original treats the pair as a list of three. A comma after "and" splits the conjunction from the item it introduces, and a comma after "piano" separates the object from the rest of the sentence.`, partNumber: 3, partTitle: 'Unnecessary Commas' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Openers, Lists & Adjectives' },
    { partNumber: 2, partTitle: 'Extra Information and Essential Information' },
    { partNumber: 3, partTitle: 'Unnecessary Commas' },
  ]
}
