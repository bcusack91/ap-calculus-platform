/**
 * Entrance Quiz — Word Choice & Concision (ACT English)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'ewc-ent-1a', question: `The climbers planned to [ascend up] the ridge before sunrise.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `ascend`, `ascend upward on`, `climb up and ascend`], correctIndex: 1, explanation: `"Ascend" already means "go up," so "up" and "upward on" repeat it. "Climb up and ascend" says the same action twice. The single word "ascend" keeps the full meaning.`, partNumber: 1, partTitle: 'Concision: Redundancy and Wordiness' },
  { id: 'ewc-ent-1b', question: `[At this point in time,] the town library is open only on weekdays.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `At the present moment in time,`, `Currently,`, `As of this current time,`], correctIndex: 2, explanation: `"Currently" does in one word what "At this point in time" does in five. "At the present moment in time" and "As of this current time" are just other padded ways of saying "now."`, partNumber: 1, partTitle: 'Concision: Redundancy and Wordiness' },
  { id: 'ewc-ent-2a', question: `The sequel earned more money in its first week [then] the original film did in a month.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `that`, `as`, `than`], correctIndex: 3, explanation: `The sentence compares two amounts of money, and "more" is completed by "than." "Then" refers to time. "More money that" and "more money as" are not standard ways to finish a comparison.`, partNumber: 2, partTitle: 'The Right Word: Confused Pairs, Idioms and Precision' },
  { id: 'ewc-ent-2b', question: `The twins look so much alike that few people can distinguish one [than] the other.\n\nWhich choice is correct?`, options: [`NO CHANGE`, `from`, `to`, `with`], correctIndex: 1, explanation: `The idiom is "distinguish one from the other." "Than" belongs after a comparison word such as "taller" or "more," and "distinguish to" and "distinguish with" are not standard English.`, partNumber: 2, partTitle: 'The Right Word: Confused Pairs, Idioms and Precision' },
  { id: 'ewc-ent-3a', question: `The council's report outlines three plans for reducing traffic downtown. According to its authors, the first plan [is kind of a letdown].\n\nWhich choice best maintains the tone of the passage?`, options: [`NO CHANGE`, `is a real bummer`, `is disappointing`, `stinks, frankly`], correctIndex: 2, explanation: `The passage describes a government report in a plain, formal voice, and "is disappointing" matches it. "Kind of a letdown," "a real bummer" and "stinks, frankly" are all casual expressions that belong in conversation, not in this passage.`, partNumber: 3, partTitle: 'Style, Tone and Combining Sentences' },
  { id: 'ewc-ent-3b', question: `The garden opens in April. The garden is run by volunteers.\n\nWhich choice most effectively combines the two sentences?`, options: [`The garden, which is run by volunteers, opens in April.`, `The garden opens in April, it is run by volunteers.`, `The garden opens in April, and the garden is one that is run by volunteers.`, `Run by volunteers, April is when the garden opens.`], correctIndex: 0, explanation: `The "which" clause folds the second fact in beside "garden," so the subject appears once. Two full sentences joined by only a comma make a comma splice. The "and the garden is one that" version repeats the subject and pads the sentence, and "Run by volunteers, April" says that the month is run by volunteers.`, partNumber: 3, partTitle: 'Style, Tone and Combining Sentences' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Concision: Redundancy and Wordiness' },
    { partNumber: 2, partTitle: 'The Right Word: Confused Pairs, Idioms and Precision' },
    { partNumber: 3, partTitle: 'Style, Tone and Combining Sentences' },
  ]
}
