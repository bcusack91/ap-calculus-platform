/**
 * Entrance Quiz — Semicolons, Colons, Dashes & Apostrophes (ACT English)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'epm-ent-1a', question: `The recital was scheduled for [Friday, the] pianist arrived on Thursday to practice.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `Friday the`, `Friday; the`, `Friday; and the`], correctIndex: 2, explanation: `"The recital was scheduled for Friday" and "the pianist arrived on Thursday to practice" are both complete sentences, so a semicolon can join them. A comma alone cannot join two sentences, and no mark at all runs them together. A semicolon is never followed by "and."`, partNumber: 1, partTitle: 'Semicolons & Colons' },
  { id: 'epm-ent-1b', question: `Three rivers cross the [county: the] Alder, the Finch, and the Little Marrow.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `county; the`, `county the`, `county, including: the`], correctIndex: 0, explanation: `"Three rivers cross the county" is a complete sentence, and a list that names the rivers follows, so the colon is correct. A semicolon needs a complete sentence after it, and a list of names is not one. No mark at all runs the list into the sentence, and a colon cannot follow "including."`, partNumber: 1, partTitle: 'Semicolons & Colons' },
  { id: 'epm-ent-2a', question: `Our neighbor walks both of her [dog's] before sunrise.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `dogs`, `dogs'`, `dogs's`], correctIndex: 1, explanation: `The dogs own nothing in this sentence (the next word is "before"), so the plain plural "dogs" is needed. An apostrophe shows ownership and never makes a noun plural, which rules out "dog's" and "dogs'." "Dogs's" is not a correct form.`, partNumber: 2, partTitle: 'Apostrophes' },
  { id: 'epm-ent-2b', question: `The campers pitched [there] tents on the flat ground beside the creek.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `they're`, `their`, `theirs`], correctIndex: 2, explanation: `The tents belong to the campers, so the ownership form "their" is needed. "There" names a place, and "they're" expands to "they are," which gives "pitched they are tents." "Theirs" stands alone and cannot come directly before the noun "tents."`, partNumber: 2, partTitle: 'Apostrophes' },
  { id: 'epm-ent-3a', question: `My grandmother's violin — a gift from her own [teacher, hangs] on the wall of our music room.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `teacher hangs`, `teacher) hangs`, `teacher — hangs`], correctIndex: 3, explanation: `A dash opens the extra information after "violin," so a dash must close it. Lifting it out leaves "My grandmother's violin hangs on the wall of our music room." A comma or a parenthesis does not match the opening dash, and no mark at all leaves the extra information unclosed.`, partNumber: 3, partTitle: 'Dashes, Parentheses & End Marks' },
  { id: 'epm-ent-3b', question: `The ranger asked the hikers whether they had seen any bears near the [lake?]\n\nWhich choice is correct?`, options: [`NO CHANGE`, `lake.`, `lake!`, `lake?"`], correctIndex: 1, explanation: `The sentence reports what the ranger asked without quoting the question, so it is a statement and ends with a period. A question mark is only for a question asked directly. An exclamation point does not fit the calm tone, and a closing quotation mark has no opening partner.`, partNumber: 3, partTitle: 'Dashes, Parentheses & End Marks' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Semicolons & Colons' },
    { partNumber: 2, partTitle: 'Apostrophes' },
    { partNumber: 3, partTitle: 'Dashes, Parentheses & End Marks' },
  ]
}
