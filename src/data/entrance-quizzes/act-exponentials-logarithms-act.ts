/**
 * Entrance Quiz — Exponentials & Logarithms (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'exl-ent-1a', question: 'A lake holds 5,000 fish, and the number of fish decreases by 8% each year. Which expression gives the number of fish in the lake after $t$ years?', options: ['$5{,}000(0.92)^t$', '$5{,}000(0.08)^t$', '$5{,}000(1.08)^t$', '$5{,}000 - 0.08t$'], correctIndex: 0, explanation: 'An 8% decrease leaves 92% each year, so the factor is $1 - 0.08 = 0.92$ and the model is $5{,}000(0.92)^t$. $5{,}000(0.08)^t$ uses the rate as the factor, which would leave only 8% each year. $5{,}000(1.08)^t$ is 8% growth, and $5{,}000 - 0.08t$ subtracts a fixed amount instead of multiplying.', partNumber: 1, partTitle: 'Exponential Growth and Decay Models' },
  { id: 'exl-ent-1b', question: 'A culture starts with 50 cells, and the number of cells doubles every 3 hours. How many cells are in the culture after 9 hours?', options: ['150', '300', '400', '25,600'], correctIndex: 2, explanation: 'In 9 hours there are $9 \\div 3 = 3$ doublings: $50 \\to 100 \\to 200 \\to 400$. 300 multiplies 50 by 2 and by 3 instead of by $2^3 = 8$, and 150 only multiplies by the number of doublings. 25,600 doubles 9 times, once per hour.', partNumber: 1, partTitle: 'Exponential Growth and Decay Models' },
  { id: 'exl-ent-2a', question: 'If $5^{x - 1} = 125$, what is the value of $x$?', options: ['$3$', '$4$', '$26$', '$126$'], correctIndex: 1, explanation: 'Since $125 = 5^3$, the exponents match: $x - 1 = 3$, so $x = 4$. $3$ is the exponent itself, before solving for $x$. $126$ sets $x - 1$ equal to 125, and $26$ sets it equal to $125 \\div 5 = 25$.', partNumber: 2, partTitle: 'Exponential Equations and What a Logarithm Is' },
  { id: 'exl-ent-2b', question: 'What is the value of $\\log_2 16$?', options: ['$2$', '$3$', '$4$', '$8$'], correctIndex: 2, explanation: 'The log asks "2 to what power gives 16?" Since $2^4 = 16$, the value is 4. $8$ divides 16 by 2, which is not what a log does. $2$ comes from $4^2 = 16$, which uses the wrong base, and $3$ is a miscount ($2^3$ is 8).', partNumber: 2, partTitle: 'Exponential Equations and What a Logarithm Is' },
  { id: 'exl-ent-3a', question: 'Which expression is equivalent to $\\log 5 + \\log 8$?', options: ['$\\log 13$', '$\\log 1.6$', '$(\\log 5)(\\log 8)$', '$\\log 40$'], correctIndex: 3, explanation: 'Adding logs with the same base multiplies the numbers inside: $\\log(5 \\cdot 8) = \\log 40$. $\\log 13$ adds the numbers inside, and $(\\log 5)(\\log 8)$ multiplies the logs themselves; neither is a log rule. $\\log 1.6$ would come from $\\log 8 - \\log 5$.', partNumber: 3, partTitle: 'Log Rules and Log Equations' },
  { id: 'exl-ent-3b', question: 'If $\\log_2(x + 1) = 3$, what is the value of $x$?', options: ['$5$', '$7$', '$8$', '$9$'], correctIndex: 1, explanation: 'Rewrite in exponential form: $x + 1 = 2^3 = 8$, so $x = 7$. $8$ is the value of $x + 1$, and $9$ adds 1 instead of subtracting it. $5$ uses $2 \\cdot 3 = 6$ in place of $2^3$.', partNumber: 3, partTitle: 'Log Rules and Log Equations' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Exponential Growth and Decay Models' },
    { partNumber: 2, partTitle: 'Exponential Equations and What a Logarithm Is' },
    { partNumber: 3, partTitle: 'Log Rules and Log Equations' },
  ]
}
