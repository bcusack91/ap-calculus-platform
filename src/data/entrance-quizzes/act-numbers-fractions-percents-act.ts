/**
 * Entrance Quiz — Numbers, Fractions & Percents (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'nfp-ent-1a', question: `What is the greatest common factor of 36 and 60?`, options: [`4`, `6`, `9`, `12`], correctIndex: 3, explanation: `$36 = 2^2 \\times 3^2$ and $60 = 2^2 \\times 3 \\times 5$, so the shared primes give $2^2 \\times 3 = 12$. 4 and 6 divide both numbers but are not the greatest number that does. 9 divides 36 but not 60.`, partNumber: 1, partTitle: 'Integers & Number Properties' },
  { id: 'nfp-ent-1b', question: `What is the value of $7 + 3 \\times |2 - 6|$?`, options: [`$-5$`, `$19$`, `$31$`, `$40$`], correctIndex: 1, explanation: `Inside the bars, $2 - 6 = -4$, and $|-4| = 4$. Multiply before adding: $3 \\times 4 = 12$, and $7 + 12 = 19$. $40$ adds first, $(7 + 3) \\times 4$. $-5$ leaves the bars as $-4$, and $31$ changes the sign inside the bars to get 8.`, partNumber: 1, partTitle: 'Integers & Number Properties' },
  { id: 'nfp-ent-2a', question: `What is $\\frac{1}{2} + \\frac{2}{5}$?`, options: [`$\\frac{5}{4}$`, `$\\frac{9}{10}$`, `$\\frac{3}{7}$`, `$\\frac{1}{5}$`], correctIndex: 1, explanation: `With the common denominator 10: $\\frac{5}{10} + \\frac{4}{10} = \\frac{9}{10}$. $\\frac{3}{7}$ adds the numerators and the denominators straight across. $\\frac{1}{5}$ multiplies the fractions, and $\\frac{5}{4}$ divides them.`, partNumber: 2, partTitle: 'Fractions & Decimals' },
  { id: 'nfp-ent-2b', question: `Which of the following numbers is greatest?`, options: [`$\\frac{5}{7}$`, `$0.7$`, `$\\frac{2}{3}$`, `$0.69$`], correctIndex: 0, explanation: `As decimals, $\\frac{5}{7} \\approx 0.714$ and $\\frac{2}{3} \\approx 0.667$, so $\\frac{5}{7}$ is the greatest of the four. $0.7$ is close but is $0.700$, below $0.714$. $0.69$ has more digits than $0.7$ but is smaller, since $0.69 < 0.70$.`, partNumber: 2, partTitle: 'Fractions & Decimals' },
  { id: 'nfp-ent-3a', question: `What is 15% of 80?`, options: [`12`, `65`, `95`, `120`], correctIndex: 0, explanation: `Part = percent × whole: $0.15 \\times 80 = 12$. 120 uses 1.5 instead of 0.15 for 15%. 65 subtracts 15 from 80, and 95 adds 15 to 80, treating the percent as a plain number.`, partNumber: 3, partTitle: 'Percents' },
  { id: 'nfp-ent-3b', question: `The price of a movie ticket rose from 8 dollars to 10 dollars. By what percent did the price increase?`, options: [`2%`, `20%`, `25%`, `125%`], correctIndex: 2, explanation: `The change is 2 dollars and the original price is 8 dollars: $\\frac{2}{8} = 0.25 = 25\\%$. 20% divides by the new price, 10. 125% is the new price as a percent of the old price, and 2% treats the dollar change as a percent.`, partNumber: 3, partTitle: 'Percents' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Integers & Number Properties' },
    { partNumber: 2, partTitle: 'Fractions & Decimals' },
    { partNumber: 3, partTitle: 'Percents' },
  ]
}
