/**
 * Entrance Quiz — Sentence Structure (ACT English)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const P1 = 'Complete Sentences and Fragments'
const P2 = 'Run-Ons, Comma Splices and the Legal Joins'
const P3 = 'Dependent Clauses and Choosing the Connector'

const questions: EntranceQuizQuestion[] = [
  { id: 'ess-ent-1a', question: `The city council approved plans for the new [park. Which] will include a playground and a skating rink.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `park; which`, `park, which`, `park, it`], correctIndex: 2, explanation: `"Which will include a playground and a skating rink" is a dependent clause, so it cannot stand alone after a period or a semicolon. A comma attaches it to the sentence it describes. "It will include a playground" is a complete sentence, so joining it with only a comma creates a comma splice.`, partNumber: 1, partTitle: P1 },
  { id: 'ess-ent-1b', question: `The hikers who reached the summit before [sunrise, watching] the valley slowly fill with light.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `sunrise watched`, `sunrise, who watched`, `sunrise and watching`], correctIndex: 1, explanation: `"Who reached the summit before sunrise" describes the hikers, so the subject "The hikers" still needs a main verb; "watched" supplies it. "Watching" with no helper is not a main verb, after a comma or after "and." "Who watched" starts a second describing clause and leaves the sentence a fragment.`, partNumber: 1, partTitle: P1 },
  { id: 'ess-ent-2a', question: `Our flight was delayed for three [hours, we] missed the connection in Denver.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `hours we`, `hours, then we`, `hours, so we`], correctIndex: 3, explanation: `Both halves are complete sentences, so they need a legal join; a comma plus the FANBOYS word "so" is one. A comma alone is a comma splice, and no punctuation is a run-on. "Then" is not a FANBOYS word, so a comma before it is still a splice.`, partNumber: 2, partTitle: P2 },
  { id: 'ess-ent-2b', question: `Marcus washed the [dishes, and] put them away before his parents came home.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `dishes and`, `dishes; and`, `dishes, and,`], correctIndex: 1, explanation: `Marcus is the only subject, and he does two things, so "and" joins two verbs, not two sentences, and takes no comma. A comma would be right only if a new subject followed "and." A semicolon needs a complete sentence on each side, and a comma after "and" splits the conjunction from its verb.`, partNumber: 2, partTitle: P2 },
  { id: 'ess-ent-3a', question: `Although the test was [difficult, but most] students finished early.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `difficult; most`, `difficult, most`, `difficult. Most`], correctIndex: 2, explanation: `"Although the test was difficult" is a dependent opener, so it needs a comma and then an independent clause. Keeping "but" gives the sentence two connectors and no clause that can stand alone. A semicolon or a period needs a complete sentence before it, and the "Although" clause is not one.`, partNumber: 3, partTitle: P3 },
  { id: 'ess-ent-3b', question: `The picnic was moved indoors [because] rain was forecast for the afternoon.\n\nWhich choice most logically connects the two parts of the sentence?`, options: [`NO CHANGE`, `although`, `unless`, `so`], correctIndex: 0, explanation: `The forecast is the reason for the move, and "because" introduces a reason. "Although" signals a contrast that is not there, and "unless" sets a condition. "So" points the wrong way: it would make the forecast a result of moving the picnic.`, partNumber: 3, partTitle: P3 },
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
