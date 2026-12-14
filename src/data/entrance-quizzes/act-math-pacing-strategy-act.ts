/**
 * Entrance Quiz — Math Strategy & Pacing (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'mps-ent-1a', question: 'If $4x + 3 = 27$, what is the value of $x - 2$?', options: ['$4$', '$6$', '$8$', '$24$'], correctIndex: 0, explanation: 'Subtract 3 to get $4x = 24$, so $x = 6$ and $x - 2 = 4$. 6 is the value of $x$, the most common stopping point, and 24 is the value of $4x$. 8 adds 2 to $x$ instead of subtracting it.', partNumber: 1, partTitle: 'Pacing and the Question Asked' },
  { id: 'mps-ent-1b', question: 'A machine fills 45 bottles per minute. At this rate, how many bottles does the machine fill in 2 hours?', options: ['90', '2,700', '5,400', '324,000'], correctIndex: 2, explanation: 'Convert first: 2 hours is 120 minutes, and $45 \\times 120 = 5{,}400$ bottles. 90 multiplies by 2 without converting hours to minutes. 2,700 is the count for 1 hour, and 324,000 converts 2 hours to 7,200 seconds and treats the rate as bottles per second.', partNumber: 1, partTitle: 'Pacing and the Question Asked' },
  { id: 'mps-ent-2a', question: 'A quiz has 20 questions. Each correct answer earns 5 points and each incorrect answer loses 2 points. Tomas answered every question and scored 65 points. How many questions did Tomas answer correctly?', options: ['5', '13', '15', '17'], correctIndex: 2, explanation: 'Test 15: 15 correct earn 75 points and 5 incorrect lose 10, for a score of 65. 5 is the number of incorrect answers, not correct ones. 13 divides 65 by 5 and ignores the lost points (13 correct would score $65 - 14 = 51$), and 17 correct would score $85 - 6 = 79$.', partNumber: 2, partTitle: 'Backsolving and Plugging In Numbers' },
  { id: 'mps-ent-2b', question: 'For $x \\neq 3$, which of the following is equivalent to $\\frac{x^2 - 9}{x - 3} + x$?', options: ['$x + 3$', '$2x - 3$', '$x^2 + x - 3$', '$2x + 3$'], correctIndex: 3, explanation: 'Pick $x = 4$: $\\frac{16 - 9}{1} + 4 = 11$, and only $2x + 3$ equals 11. By algebra, the fraction is $\\frac{(x + 3)(x - 3)}{x - 3} = x + 3$, and adding $x$ gives $2x + 3$. $x + 3 = 7$ leaves off the added $x$, $2x - 3 = 5$ has a sign error in the factoring, and $x^2 + x - 3 = 17$ cancels only the constants in the fraction.', partNumber: 2, partTitle: 'Backsolving and Plugging In Numbers' },
  { id: 'mps-ent-3a', question: 'A restaurant bill is 61.50 dollars. Which of the following is closest to an 18% tip on the bill, in dollars?', options: ['110', '11', '3.40', '1.10'], correctIndex: 1, explanation: 'Estimate: 20% of 60 is 12, and 18% is a little less, so the tip is about 11 dollars (exactly 11.07). 110 and 1.10 have the right digits with the decimal point in the wrong place, and the estimate rules both out. 3.40 divides 61.50 by 18 instead of taking 18 percent.', partNumber: 3, partTitle: 'Estimation, the Calculator and Diagrams' },
  { id: 'mps-ent-3b', question: 'Points $A$, $B$, $C$ and $D$ lie on a line in that order. If $AC = 14$, $BD = 17$ and $AD = 23$, what is $BC$?', options: ['9', '8', '6', '3'], correctIndex: 1, explanation: 'Sketch the line and label it: $AC$ and $BD$ overlap on $BC$, so $AC + BD = AD + BC$, and $BC = 14 + 17 - 23 = 8$. 9 is $AD - AC$, which is the length of $CD$, and 6 is $AD - BD$, the length of $AB$. 3 subtracts $AC$ from $BD$.', partNumber: 3, partTitle: 'Estimation, the Calculator and Diagrams' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Pacing and the Question Asked' },
    { partNumber: 2, partTitle: 'Backsolving and Plugging In Numbers' },
    { partNumber: 3, partTitle: 'Estimation, the Calculator and Diagrams' },
  ]
}
