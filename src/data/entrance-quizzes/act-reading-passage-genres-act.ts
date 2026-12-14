/**
 * Entrance Quiz — The Four Passage Types (ACT Reading)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'rpg-ent-1a',
    question: `Wes carried his sister's science project six blocks to school in the rain, holding his jacket over the cardboard instead of over himself. At the classroom door he handed it to her and said, "It's just cardboard. Don't make a big deal."

Wes's actions in the passage most strongly suggest that he:`,
    options: [
      `thinks his sister's project is poorly made.`,
      `wants the teacher to give him some credit.`,
      `cares more than his words let on.`,
      `dislikes walking to school in the rain.`,
    ],
    correctIndex: 2,
    explanation: `Wes gets wet to keep the project dry, then plays the favor down. The gap between what he does and what he says shows that he cares more than he admits. Nothing shows a low opinion of the project or a wish for credit, so those choices are unsupported. Disliking the rain may be true of anyone, but it is not what his protective gesture shows.`,
    partNumber: 1,
    partTitle: 'Literary Narrative',
  },
  {
    id: 'rpg-ent-1b',
    question: `At fourteen I thought my aunt's habit of saving string was the silliest thing about her, and I said so to anyone who would listen. I now have a drawer of my own, full of twist ties and rubber bands, and I understand her perfectly.

Over the course of the passage, the narrator's view of the aunt's habit shifts from:`,
    options: [
      `mockery to understanding.`,
      `understanding to mockery.`,
      `envy to indifference.`,
      `worry to admiration.`,
    ],
    correctIndex: 0,
    explanation: `Before: "the silliest thing about her," said to anyone who would listen, which is mockery. After: "I understand her perfectly." The choice that puts understanding first reverses the shift. Envy and worry do not match the first sentence, so those pairs fail at their first word.`,
    partNumber: 1,
    partTitle: 'Literary Narrative',
  },
  {
    id: 'rpg-ent-2a',
    question: `For years, managers at Corliss Mills believed that workers quit mainly over pay. When researcher Ana Duarte interviewed 300 former employees, 58 percent said that unpredictable schedules were their main reason for leaving, and 21 percent named pay.

According to the passage, the reason most former employees gave for leaving was:`,
    options: [
      `low pay.`,
      `unpredictable schedules.`,
      `unsafe conditions.`,
      `poor management.`,
    ],
    correctIndex: 1,
    explanation: `Duarte's evidence is stated directly: 58 percent named unpredictable schedules, against 21 percent for pay. Low pay is the managers' older belief, which the survey overturns. Unsafe conditions and poor management are never mentioned in the passage.`,
    partNumber: 2,
    partTitle: 'Social Science & Natural Science',
  },
  {
    id: 'rpg-ent-2b',
    question: `Botanist Rui Tanaka suspected that a certain moss grows faster in red light than in blue light. He grew identical trays of the moss under each color for six weeks and then weighed them. The trays kept under red light had gained 40 percent more mass.

Tanaka's hypothesis was that the moss:`,
    options: [
      `gained 40 percent more mass in red light.`,
      `needs six weeks to grow a full tray.`,
      `cannot grow at all in blue light.`,
      `grows faster in red light than in blue.`,
    ],
    correctIndex: 3,
    explanation: `"Suspected" marks the hypothesis: the moss grows faster in red light than in blue. The 40 percent figure is the result of the test, true but from a different stage. Six weeks is part of the method, and "cannot grow at all" is too strong, since the blue-light trays were weighed and compared.`,
    partNumber: 2,
    partTitle: 'Social Science & Natural Science',
  },
  {
    id: 'rpg-ent-3a',
    question: `Critics called the mural on the old cannery "cheerful clutter." I have walked past it every morning for a decade, and I keep finding figures I had missed: a boy with a kite, a woman mending a net. Clutter does not reward a tenth year of looking.

The author's attitude toward the mural is best described as:`,
    options: [
      `appreciative.`,
      `dismissive.`,
      `indifferent.`,
      `embarrassed.`,
    ],
    correctIndex: 0,
    explanation: `The author speaks from "I have walked past it": ten years of finding new figures, and a last sentence that rejects the critics' word. That is appreciation. "Dismissive" is the critics' attitude, not the author's. Someone who looks every morning for a decade is not indifferent, and nothing suggests embarrassment.`,
    partNumber: 3,
    partTitle: 'Humanities & Reading by Type',
  },
  {
    id: 'rpg-ent-3b',
    question: `To make paper by hand, a worker first soaks plant fibers until they soften, then beats them into a pulp. A screen is dipped into the pulp and lifted, so that a thin layer of fibers settles on it as the water drains away. The sheet is then pressed and hung to dry.

The passage is best described as:`,
    options: [
      `a personal memory of learning a craft.`,
      `an argument in favor of handmade paper.`,
      `an explanation of how something is made.`,
      `a story about a worker's daily struggles.`,
    ],
    correctIndex: 2,
    explanation: `Each sentence gives the next step (soak, beat, dip, press, dry), so the passage explains a process. There is no "I" and no memory, so it is not a personal account. It never claims handmade paper is better, and the worker has no feelings or conflict, so it is neither an argument nor a story.`,
    partNumber: 3,
    partTitle: 'Humanities & Reading by Type',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Literary Narrative' },
    { partNumber: 2, partTitle: 'Social Science & Natural Science' },
    { partNumber: 3, partTitle: 'Humanities & Reading by Type' },
  ]
}
