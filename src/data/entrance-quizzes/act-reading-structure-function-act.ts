/**
 * Entrance Quiz — Text Structure & Function (ACT Reading)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rsf-ent-1a',
    question: `To make maple syrup, a producer first drills a small hole in the trunk of a sugar maple in late winter. Next, a spout is tapped into the hole, and sap drips into a bucket or a tube. The sap is then boiled for hours until most of its water is gone. Finally, the thick syrup is filtered and bottled while it is still hot.\n\nThe passage is organized primarily by:`,
    options: [
      `comparing two ways of making syrup`,
      `listing the steps of a process in order`,
      `stating a problem and offering a solution`,
      `making a claim and answering its critics`,
    ],
    correctIndex: 1,
    explanation: `"First," "Next," "then" and "Finally" mark four steps in time order, from drilling the tree to bottling the syrup. Only one way of making syrup is described, so the comparison answer is unsupported, and the passage contains no problem to solve and no claim that anyone disputes.`,
    partNumber: 1,
    partTitle: 'Passage Maps & Organization Patterns',
  },
  {
    id: 'rsf-ent-1b',
    question: `Paragraph 1: Many gardeners believe that watering at midday scorches leaves, because water droplets act as tiny lenses.\n\nParagraph 2: When researchers tested the idea on smooth-leaved plants, they found no burns at all; the droplets evaporated too quickly.\n\nParagraph 3: Only on leaves covered with fine hairs, which hold droplets above the surface, did any marks appear.\n\nParagraph 4: Midday watering, then, wastes water to evaporation but rarely harms a plant.\n\nThe passage as a whole can best be described as moving from:`,
    options: [
      `a research finding, to a common belief, to a second belief, to a warning`,
      `a gardener's problem, to two rival solutions, to a choice between them`,
      `a conclusion, to the history behind it, to a forecast, to an exception`,
      `a common belief, to a test of it, to an exception, to a conclusion`,
    ],
    correctIndex: 3,
    explanation: `Map the paragraphs: what gardeners believe, a test that found no burns, the one exception (hairy leaves), and the conclusion signaled by "then." The answer that starts with a research finding has the first two links reversed, and the answer that starts with a conclusion puts the last paragraph first. No rival solutions are offered.`,
    partNumber: 1,
    partTitle: 'Passage Maps & Organization Patterns',
  },
  {
    id: 'rsf-ent-2a',
    question: `Paragraph 1: The town of Edda holds a kite festival every April.\n\nParagraph 2: The custom began in 1952, when a teacher had her students build kites to study the wind, and parents came out to watch them fly.\n\nParagraph 3: Today more than two thousand kites go up over the school field each year.\n\nThe main function of the second paragraph is to:`,
    options: [
      `explain how the festival got its start`,
      `describe the size of the festival today`,
      `argue that the festival should be moved`,
      `compare the festival with others nearby`,
    ],
    correctIndex: 0,
    explanation: `"The custom began in 1952" announces the paragraph's job: it gives the festival's origin. The festival's present size is true of the passage but belongs to the third paragraph, the usual wrong answer on function questions. Nothing argues for moving the festival, and no other festival is mentioned.`,
    partNumber: 2,
    partTitle: 'The Function of a Paragraph or Sentence',
  },
  {
    id: 'rsf-ent-2b',
    question: `People often say that goldfish have a three-second memory. Experiments suggest otherwise. In one, fish learned to press a lever for food, and when the lever was set to work only at a certain hour, the fish gathered near it at that hour each day. Months later, they still remembered.\n\nThe first sentence of the passage mainly serves to:`,
    options: [
      `report the main result of the lever experiment`,
      `give the author's own opinion about goldfish`,
      `state a popular belief that the passage corrects`,
      `explain how the feeding lever was designed`,
    ],
    correctIndex: 2,
    explanation: `"People often say" marks a popular belief, and the next sentence ("Experiments suggest otherwise") turns against it. The author's own position is the opposite of the first sentence, so calling it the author's opinion is contradicted. The experiment's result comes later, which makes that answer a description of a different sentence.`,
    partNumber: 2,
    partTitle: 'The Function of a Paragraph or Sentence',
  },
  {
    id: 'rsf-ent-3a',
    question: `The old mill on Tanner Road is a handsome building, with red brick walls and tall arched windows that catch the evening sun. Its history is less pretty. For forty years, children as young as ten worked twelve-hour shifts at its looms, and the owners fought every law meant to shorten the working day.\n\nThe passage shifts from:`,
    options: [
      `the mill's owners to the mill's architects`,
      `praise for labor laws to criticism of them`,
      `the mill's troubling past to its appearance`,
      `the mill's appearance to its troubling past`,
    ],
    correctIndex: 3,
    explanation: `"Its history is less pretty" is the pivot: before it, brick walls and arched windows; after it, child labor and the owners' resistance to reform. The answer with the same two pieces in the opposite order is reversed. No architects appear, and the laws are neither praised nor criticized by the author.`,
    partNumber: 3,
    partTitle: 'Shifts in Focus & Time',
  },
  {
    id: 'rsf-ent-3b',
    question: `Nell tightened the last string and plucked it. The note wavered, then held. Thirty years ago her father had tuned this same guitar on the back steps, humming to find the pitch because he owned no tuning fork. She hummed now, without meaning to, and began to play.\n\nThe sentence beginning "Thirty years ago" marks a shift from:`,
    options: [
      `the present moment to a memory`,
      `a memory to the present moment`,
      `Nell's thoughts to her father's`,
      `a real event to an imagined one`,
    ],
    correctIndex: 0,
    explanation: `The first two sentences happen now; "Thirty years ago" and "had tuned" step back to Nell's memory of her father. The move from memory to present happens one sentence later, at "She hummed now," so that answer is reversed for this sentence. The father's thoughts are never given, and the memory is presented as real.`,
    partNumber: 3,
    partTitle: 'Shifts in Focus & Time',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Passage Maps & Organization Patterns' },
    { partNumber: 2, partTitle: 'The Function of a Paragraph or Sentence' },
    { partNumber: 3, partTitle: 'Shifts in Focus & Time' },
  ]
}
