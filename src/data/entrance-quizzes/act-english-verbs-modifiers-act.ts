/**
 * Entrance Quiz — Verbs, Modifiers & Parallelism (ACT English)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const P1 = 'Verb Tense and Verb Forms'
const P2 = 'Modifiers'
const P3 = 'Parallelism and Logical Comparisons'

const questions: EntranceQuizQuestion[] = [
  { id: 'evm-ent-1a', question: `Yesterday the bus arrived ten minutes late, so Kenji [misses] the first part of the assembly.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `missed`, `will miss`, `has missed`], correctIndex: 1, explanation: `"Yesterday" and "arrived" put the sentence in the past, so the verb must be the simple past "missed." "Misses" shifts to the present and "will miss" to the future with no change in time. "Has missed" ties the action to the present, but "yesterday" names a finished time.`, partNumber: 1, partTitle: P1 },
  { id: 'evm-ent-1b', question: `The twins have [rode] the same bus to school since kindergarten.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `ride`, `riding`, `ridden`], correctIndex: 3, explanation: `After the helping verb "have," the verb "ride" takes its past participle, "ridden." "Rode" is the simple past, which never follows a helping verb. "Have ride" and "have riding" are not verb forms at all.`, partNumber: 1, partTitle: P1 },
  { id: 'evm-ent-2a', question: `Tired after the long practice, [the couch looked inviting to Sam].\n\nWhich choice is correct?`, options: [`NO CHANGE`, `Sam's couch looked inviting`, `Sam thought the couch looked inviting`, `there was an inviting couch for Sam`], correctIndex: 2, explanation: `Sam is the one who was tired, so "Sam" must be the first noun after the comma. In the original and in "Sam's couch," the noun after the comma is the couch, so the couch seems to be tired. "There was" gives the opening phrase nothing to describe.`, partNumber: 2, partTitle: P2 },
  { id: 'evm-ent-2b', question: `The puppy waited [patiently] by the door until the children came home.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `patient`, `patience`, `more patient`], correctIndex: 0, explanation: `The word tells how the puppy "waited," a verb, so the adverb "patiently" is correct as written. "Patient" and "more patient" are adjectives, which describe nouns, and "more" adds a comparison the sentence does not make. "Patience" is a noun.`, partNumber: 2, partTitle: P2 },
  { id: 'evm-ent-3a', question: `On weekends Lucia enjoys baking bread, painting, and [to ride] her bike.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `riding`, `she rides`, `rides`], correctIndex: 1, explanation: `The first two items in the list are "-ing" words, "baking" and "painting," so the third must be "riding." "To ride" switches to a "to" verb, and "she rides" and "rides" switch to a present-tense verb. None of those matches the pattern the list has set.`, partNumber: 3, partTitle: P3 },
  { id: 'evm-ent-3b', question: `The battery in the new phone lasts longer than [the old phone].\n\nWhich choice is correct?`, options: [`NO CHANGE`, `those in the old phone`, `the one in the old phone`, `the old phone was`], correctIndex: 2, explanation: `A battery must be compared with a battery, and "the one in the old phone" supplies it. The original and "the old phone was" compare a battery with a whole phone. "Those" is plural, so it cannot stand for the single battery.`, partNumber: 3, partTitle: P3 },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: P1 },
    { partNumber: 2, partTitle: P2 },
    { partNumber: 3, partTitle: P3 },
  ]
}
