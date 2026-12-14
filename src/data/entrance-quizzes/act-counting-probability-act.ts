/**
 * Entrance Quiz — Counting & Probability (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'cpr-ent-1a', question: 'A phone case comes in 6 colors and 3 materials, and each case is sold either with a strap or without one. How many different cases are possible?', options: ['11', '18', '20', '36'], correctIndex: 3, explanation: 'Multiply the choices: $6 \\times 3 \\times 2 = 36$. 11 adds the three numbers instead of multiplying. 18 leaves out the strap choice, and 20 multiplies only two of the numbers and adds the third ($6 \\times 3 + 2$).', partNumber: 1, partTitle: 'Counting: Slots, Permutations & Combinations' },
  { id: 'cpr-ent-1b', question: 'A teacher will choose 2 of her 6 aides to hand out papers. Both aides do the same job. How many different pairs of aides are possible?', options: ['12', '15', '30', '36'], correctIndex: 1, explanation: 'Order does not matter, so count the ordered picks and divide by 2: $\\frac{6 \\times 5}{2} = 15$. 30 counts each pair twice, once in each order. 36 lets the same aide be chosen twice, and 12 multiplies 6 by 2.', partNumber: 1, partTitle: 'Counting: Slots, Permutations & Combinations' },
  { id: 'cpr-ent-2a', question: 'A bag holds 4 red beads, 5 green beads, and 11 purple beads. One bead is drawn at random. What is the probability that it is green?', options: ['$\\frac{1}{5}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{5}{11}$'], correctIndex: 1, explanation: 'There are $4 + 5 + 11 = 20$ beads and 5 are green: $\\frac{5}{20} = \\frac{1}{4}$. $\\frac{1}{3}$ divides by the 15 beads that are not green, and $\\frac{5}{11}$ compares green to purple. $\\frac{1}{5}$ would need only 4 green beads.', partNumber: 2, partTitle: 'Probability: Not, Or, and And' },
  { id: 'cpr-ent-2b', question: 'A fair coin is flipped once and a fair six-sided die is rolled once. What is the probability that the coin lands tails and the die shows a number less than 3?', options: ['$\\frac{1}{12}$', '$\\frac{1}{6}$', '$\\frac{1}{4}$', '$\\frac{5}{6}$'], correctIndex: 1, explanation: 'The events are independent, so multiply: $\\frac{1}{2} \\times \\frac{2}{6} = \\frac{1}{6}$. $\\frac{5}{6}$ adds the two probabilities instead of multiplying. $\\frac{1}{4}$ counts 1, 2, and 3 as less than 3, and $\\frac{1}{12}$ counts only one die face.', partNumber: 2, partTitle: 'Probability: Not, Or, and And' },
  { id: 'cpr-ent-3a', question: 'The table shows the results of 80 driving tests.\n\n| | Passed | Failed | Total |\n|---|---|---|---|\n| Morning | 24 | 12 | 36 |\n| Afternoon | 36 | 8 | 44 |\n| Total | 60 | 20 | 80 |\n\nIf one of the morning tests is chosen at random, what is the probability that it was passed?', options: ['$\\frac{3}{10}$', '$\\frac{2}{5}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$'], correctIndex: 2, explanation: 'Only the 36 morning tests count, and 24 of them were passed: $\\frac{24}{36} = \\frac{2}{3}$. $\\frac{3}{10}$ is $\\frac{24}{80}$, which divides by all the tests. $\\frac{2}{5}$ is $\\frac{24}{60}$, the share of passed tests that were in the morning, and $\\frac{3}{4}$ is the pass rate for the whole day.', partNumber: 3, partTitle: 'Two-Way Tables, Expected Value & Geometric Probability' },
  { id: 'cpr-ent-3b', question: 'A spinner lands on 2 with probability 0.5, on 4 with probability 0.3, and on 10 with probability 0.2. What is the expected value of one spin?', options: ['2', '4', '4.2', '5.3'], correctIndex: 2, explanation: 'Multiply each value by its probability and add: $2(0.5) + 4(0.3) + 10(0.2) = 1 + 1.2 + 2 = 4.2$. 5.3 is the plain average of 2, 4, and 10, which ignores the probabilities. 2 is the most likely value and 4 is the middle value; neither is the long-run average.', partNumber: 3, partTitle: 'Two-Way Tables, Expected Value & Geometric Probability' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Counting: Slots, Permutations & Combinations' },
    { partNumber: 2, partTitle: 'Probability: Not, Or, and And' },
    { partNumber: 3, partTitle: 'Two-Way Tables, Expected Value & Geometric Probability' },
  ]
}
