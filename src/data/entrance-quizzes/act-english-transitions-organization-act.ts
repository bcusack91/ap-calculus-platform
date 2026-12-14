/**
 * Entrance Quiz — Transitions & Organization (ACT English)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'eto-ent-1a',
    question: `The road to the lake was closed for repairs. [Transition] we took the longer route through the hills.\n\nWhich transition best fits here?`,
    options: ['However,', 'For example,', 'Therefore,', 'Similarly,'],
    correctIndex: 2,
    explanation: `The closed road is the reason for the longer route, so the relationship is cause and "Therefore" fits. "However" would mean the longer route goes against the closure. "For example" treats the detour as one case of a closed road, and "Similarly" treats the two events as alike instead of linked.`,
    partNumber: 1,
    partTitle: 'Transition Words',
  },
  {
    id: 'eto-ent-1b',
    question: `Coach Alvarez is known for her strict practices. [Moreover,] her players describe her as the kindest teacher at the school.\n\nWhich choice is correct?`,
    options: ['NO CHANGE', 'Still,', 'Thus,', 'For instance,'],
    correctIndex: 1,
    explanation: `Strict practices and a reputation for kindness pull in opposite directions, so the sentence needs a contrast word, and "Still" is the only one offered. "Moreover" would present kindness as one more piece of strictness. "Thus" makes strictness the cause of the kindness, and "For instance" makes kindness an example of strictness.`,
    partNumber: 1,
    partTitle: 'Transition Words',
  },
  {
    id: 'eto-ent-2a',
    question: `[Opening sentence] On Saturdays, farmers sell peaches and sweet corn from folding tables. A band plays near the fountain, and children chase pigeons across the bricks. By noon, every bench is full.\n\nWhich choice most effectively introduces the paragraph?`,
    options: [
      'Peaches are at their best in the middle of summer.',
      'Many old towns were built around a central square.',
      'The fountain was repaired by the town two years ago.',
      'Weller Square is the liveliest place in town on weekends.',
    ],
    correctIndex: 3,
    explanation: `Every sentence in the paragraph shows a busy weekend scene in one place, and the choice naming Weller Square as the liveliest place in town states that idea. The peach sentence and the fountain repair each pick up a single detail. The sentence about many old towns is too broad for a paragraph about one square.`,
    partNumber: 2,
    partTitle: 'Opening and Closing Sentences',
  },
  {
    id: 'eto-ent-2b',
    question: `Jun practiced the speech in front of a mirror every night for two weeks. He timed himself, cut the slow parts, and memorized the opening lines. [Closing sentence]\n\nWhich choice best concludes the paragraph?`,
    options: [
      'When he finally stepped up to the microphone, he was ready.',
      'Mirrors were once made of polished metal instead of glass.',
      'His sister, by contrast, liked to write poems in her room.',
      'Public speaking is taught in many high schools these days.',
    ],
    correctIndex: 0,
    explanation: `The paragraph describes Jun's preparation, and the sentence about being ready at the microphone gives the result of that preparation. The history of mirrors and the sister's poems are new topics. The statement about public speaking in schools is too broad to finish a paragraph about one speech.`,
    partNumber: 2,
    partTitle: 'Opening and Closing Sentences',
  },
  {
    id: 'eto-ent-3a',
    question: `[1] Dara adopted a gray kitten from the shelter in May. [2] It hid under the couch for the first three days. [3] Now it sleeps on her pillow every night. [4] On the fourth day, it crept out to eat from her hand.\n\nFor the sake of logic and cohesion, Sentence 4 should be placed:`,
    options: ['where it is now.', 'after Sentence 1.', 'after Sentence 2.', 'before Sentence 1.'],
    correctIndex: 2,
    explanation: `"On the fourth day" continues the count begun by "the first three days" in Sentence 2, so Sentence 4 belongs right after it. Where it is now, the story jumps back in time after "Now." After Sentence 1 the fourth day comes before the first three, and before Sentence 1 "it" has no kitten to refer to.`,
    partNumber: 3,
    partTitle: 'Sentence and Paragraph Order',
  },
  {
    id: 'eto-ent-3b',
    question: `[1] Then stir in the rice and let it toast for a minute. [2] First, heat a spoonful of oil in a deep pan. [3] Finally, pour in the broth and cover the pan. [4] Rice pilaf takes only three steps.\n\nWhich sequence of sentences makes the paragraph most logical?`,
    options: ['2, 1, 3, 4', '4, 2, 1, 3', '4, 1, 2, 3', '2, 4, 1, 3'],
    correctIndex: 1,
    explanation: `Sentence 4 introduces the topic, and "First," "Then" and "Finally" put the steps in the order 2, 1, 3. Ending with Sentence 4 announces the three steps after they are over, and placing it second interrupts the steps. The order 4, 1, 2, 3 puts "Then" ahead of "First."`,
    partNumber: 3,
    partTitle: 'Sentence and Paragraph Order',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Transition Words' },
    { partNumber: 2, partTitle: 'Opening and Closing Sentences' },
    { partNumber: 3, partTitle: 'Sentence and Paragraph Order' },
  ]
}
