/**
 * Entrance Quiz — English Strategy & Pacing (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'eps-ent-1a', question: 'Last winter, the pond behind the school froze by early December. Skaters [arrive] every afternoon and stayed until dark.\n\nWhich choice is correct?', options: ['NO CHANGE', 'arrived', 'will arrive', 'have arrived'], correctIndex: 1, explanation: 'The verbs around the bracket set the tense: "froze" and "stayed" are simple past, and "Last winter" places the events in the past, so the verb is "arrived." "Arrive" is present and "will arrive" is future, and "have arrived" ties the action to the present; none of them matches "stayed" in the same sentence.', partNumber: 1, partTitle: 'Read in Context, Read the Choices' },
  { id: 'eps-ent-1b', question: 'After the rain [stopped the] children ran back outside to finish their game.\n\nWhich choice is correct?', options: ['NO CHANGE', 'stopped; the', 'stopped. The', 'stopped, the'], correctIndex: 3, explanation: 'The choices change only the punctuation after "stopped," so test the two sides. "After the rain stopped" is not a complete sentence; it is an introductory clause, and a comma sets it off from the main clause. A semicolon and a period both need a complete sentence before them, and no punctuation at all lets the reader run "stopped the children" together.', partNumber: 1, partTitle: 'Read in Context, Read the Choices' },
  { id: 'eps-ent-2a', question: 'The puppies in the wicker basket [are] only three weeks old.\n\nWhich choice is correct?', options: ['NO CHANGE', 'is', 'was', 'has been'], correctIndex: 0, explanation: 'Test the original against the rule the choices point to, which is agreement. The subject is "puppies," which is plural, and "are" is the only plural verb offered, so the original is correct. "Is," "was" and "has been" are singular forms that agree with "basket," the noun nearest the verb, which is not the subject.', partNumber: 2, partTitle: 'NO CHANGE and the Shortest Answer' },
  { id: 'eps-ent-2b', question: 'The scientist repeated the experiment [again a second time] to confirm the result.\n\nWhich choice is correct?', options: ['NO CHANGE', 'again for a second time', 'once more again', 'DELETE the bracketed portion'], correctIndex: 3, explanation: 'To repeat something is to do it again, so every version of the bracketed words restates "repeated." With the words deleted, the sentence is complete and loses no information: "The scientist repeated the experiment to confirm the result." The other three choices keep the repetition and only change its wording.', partNumber: 2, partTitle: 'NO CHANGE and the Shortest Answer' },
  { id: 'eps-ent-3a', question: 'The hikers reached the summit at noon. [They had started early.]\n\nWhich choice best describes what the hikers could see from the summit?', options: ['NO CHANGE', 'They were tired but pleased.', 'The valley lay far below them.', 'The trail had been very steep.'], correctIndex: 2, explanation: 'The stem asks for what the hikers could see, and only the valley lying far below them is a view. The early start, the hikers\' mood and the steep trail all belong in a story about a climb, but they describe timing, feelings and the route, not what was visible from the top.', partNumber: 3, partTitle: 'Pacing and Common Traps' },
  { id: 'eps-ent-3b', question: 'By the time we reached the stop, the last bus [should of] left already.\n\nWhich choice is correct?', options: ['NO CHANGE', 'should have', 'should had', 'should of had'], correctIndex: 1, explanation: '"Should of" is what "should\'ve" sounds like in speech, but "of" is not a verb; the written form is "should have," followed by "left." "Should had" puts a past form after "should," which always takes the base form "have," and "should of had" keeps the wrong word and adds another.', partNumber: 3, partTitle: 'Pacing and Common Traps' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Read in Context, Read the Choices' },
    { partNumber: 2, partTitle: 'NO CHANGE and the Shortest Answer' },
    { partNumber: 3, partTitle: 'Pacing and Common Traps' },
  ]
}
