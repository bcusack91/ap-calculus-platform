/**
 * Entrance Quiz — Inferences (ACT Reading)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rin-ent-1a',
    question: `The bakery on Fenn Street used to open at 7 a.m. Since the train station moved its first departure to 5:40, the bakery's lights have come on at 5, and by 5:30 a line of people carrying briefcases and backpacks reaches the door.

It can reasonably be inferred from the passage that the bakery:`,
    options: [
      `has raised its prices since the schedule changed.`,
      `is the only bakery within reach of the station.`,
      `opens earlier in order to serve train commuters.`,
      `will soon move to a space inside the station.`,
    ],
    correctIndex: 2,
    explanation: `The bakery began opening at 5 only after the first train moved to 5:40, and the early line is made up of people with briefcases and backpacks. Those two clues together support an earlier opening aimed at commuters. Prices, other bakeries, and a move into the station are never mentioned, so each of those choices is outside the text.`,
    partNumber: 1,
    partTitle: 'The Supported Inference',
  },
  {
    id: 'rin-ent-1b',
    question: `Of the 50 students who joined the school garden club last fall, 41 were still coming in the spring. The club's adviser said that a few of those who left had taken after-school jobs.

Which statement is best supported by the passage?`,
    options: [
      `Most members stayed in the club through the spring.`,
      `Every member who left the club had taken a job.`,
      `The garden club is the most popular club at school.`,
      `Students with after-school jobs dislike gardening.`,
    ],
    correctIndex: 0,
    explanation: `Forty-one of 50 is most of the members, so the modest claim matches the numbers. "Every member who left" is too strong because the adviser says only "a few" of them took jobs. The passage compares the club with no other club and says nothing about how working students feel about gardening, so those choices are outside the text.`,
    partNumber: 1,
    partTitle: 'The Supported Inference',
  },
  {
    id: 'rin-ent-2a',
    question: `Ellis set his science project on the judges' table, then moved it an inch to the left, then back again. He wiped his palms on his jeans. When the first judge smiled at him, he forgot the opening line he had practiced all week.

It can reasonably be inferred that Ellis feels:`,
    options: [
      `bored by the long wait for the judges.`,
      `nervous about presenting his project.`,
      `certain that his project will win.`,
      `angry at the judge who smiled at him.`,
    ],
    correctIndex: 1,
    explanation: `Fussing with the project, wiping his palms, and forgetting a line he had practiced all week are all signs of nerves. Boredom and confidence are reversed: neither fits sweaty palms and a blank mind. The judge only smiles, and nothing shows Ellis reacting with anger, so that choice is unsupported.`,
    partNumber: 2,
    partTitle: 'Feelings and Motives in Narrative',
  },
  {
    id: 'rin-ent-2b',
    question: `Every evening Mrs. Okoye left her porch light on until her son, who drove a late delivery route, had parked in the driveway. Only then did she switch it off and go up to bed.

Mrs. Okoye most likely leaves the porch light on because she:`,
    options: [
      `often forgets to switch it off at night.`,
      `is afraid to be in the house after dark.`,
      `wants the neighbors to know she is home.`,
      `is waiting to see her son get home safely.`,
    ],
    correctIndex: 3,
    explanation: `The light stays on exactly until her son parks, and "only then" does she turn it off and go to bed, so the light is tied to his return. Forgetting is contradicted because she switches it off at the same point every night. Fear of the dark and the neighbors are outside the text: the passage mentions neither.`,
    partNumber: 2,
    partTitle: 'Feelings and Motives in Narrative',
  },
  {
    id: 'rin-ent-3a',
    question: `A principal noticed that students who eat breakfast in the school cafeteria miss fewer days of school than students who do not. She concluded that giving every student a free breakfast would raise attendance across the school.

The principal's conclusion depends on the assumption that:`,
    options: [
      `eating the breakfast is what improves attendance.`,
      `most students do not eat any breakfast at home.`,
      `free breakfast costs less than other programs.`,
      `students who miss school dislike the cafeteria.`,
    ],
    correctIndex: 0,
    explanation: `She sees breakfast and attendance together and concludes that more breakfast will produce more attendance. That works only if the breakfast itself is the reason those students come to school more. If, say, they simply arrive early for other reasons, the plan fails. What students eat at home, the cost, and feelings about the cafeteria are outside the text and are not needed for her reasoning.`,
    partNumber: 3,
    partTitle: 'Assumptions and Generalizations',
  },
  {
    id: 'rin-ent-3b',
    question: `The diner's owner knew which of her regulars took cream in their coffee. She held the corner booth every Friday for a retired couple, and she once drove across town to return an umbrella a customer had left behind.

Based on the passage, the owner can best be described as:`,
    options: [
      `eager to open a second, larger diner.`,
      `worried about losing money on the diner.`,
      `attentive to the people she serves.`,
      `impatient with customers she does not know.`,
    ],
    correctIndex: 2,
    explanation: `Remembering coffee orders, saving a booth, and returning an umbrella share one thing: close attention to her customers. Plans to expand and money worries are outside the text. Nothing shows how she treats strangers, and the customer with the umbrella is not called a regular, so "impatient" is unsupported.`,
    partNumber: 3,
    partTitle: 'Assumptions and Generalizations',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'The Supported Inference' },
    { partNumber: 2, partTitle: 'Feelings and Motives in Narrative' },
    { partNumber: 3, partTitle: 'Assumptions and Generalizations' },
  ]
}
