/**
 * Entrance Quiz — Exponents, Roots & Scientific Notation (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'exr-ent-1a', question: 'For all $x$, which of the following is equivalent to $x^6 \\cdot x^3$?', options: ['$x^3$', '$x^9$', '$x^{18}$', '$2x^9$'], correctIndex: 1, explanation: 'Multiplying powers of the same base adds the exponents: $x^{6+3} = x^9$. $x^{18}$ multiplies the exponents, which is the rule for a power of a power such as $(x^6)^3$. $x^3$ subtracts them, which is the rule for division, and $2x^9$ adds a coefficient that would only come from $x^9 + x^9$.', partNumber: 1, partTitle: 'Exponent Rules' },
  { id: 'exr-ent-1b', question: 'What is the value of $5^{-2}$?', options: ['$-25$', '$-10$', '$\\frac{1}{10}$', '$\\frac{1}{25}$'], correctIndex: 3, explanation: 'A negative exponent means reciprocal: $5^{-2} = \\frac{1}{5^2} = \\frac{1}{25}$. $-25$ treats the negative exponent as a negative sign on the answer. $-10$ multiplies 5 by $-2$, and $\\frac{1}{10}$ takes the reciprocal but multiplies $5 \\cdot 2$ instead of squaring.', partNumber: 1, partTitle: 'Exponent Rules' },
  { id: 'exr-ent-2a', question: 'Which of the following is equal to $\\sqrt{45}$?', options: ['$3\\sqrt{5}$', '$5\\sqrt{3}$', '$9\\sqrt{5}$', '$22.5$'], correctIndex: 0, explanation: 'The largest perfect-square factor of 45 is 9: $\\sqrt{45} = \\sqrt{9} \\cdot \\sqrt{5} = 3\\sqrt{5}$. $9\\sqrt{5}$ pulls out the 9 itself instead of its square root. $5\\sqrt{3}$ swaps the two numbers (it equals $\\sqrt{75}$), and $22.5$ halves 45 instead of taking a root.', partNumber: 2, partTitle: 'Roots and Fractional Exponents' },
  { id: 'exr-ent-2b', question: 'What is the value of $25^{3/2}$?', options: ['$8.55$', '$37.5$', '$75$', '$125$'], correctIndex: 3, explanation: 'The denominator 2 is a square root and the numerator 3 is a power: $\\sqrt{25} = 5$ and $5^3 = 125$. $37.5$ multiplies 25 by $\\frac{3}{2}$, and $75$ multiplies 25 by 3. $8.55$ swaps the jobs, taking the cube root of $25^2$.', partNumber: 2, partTitle: 'Roots and Fractional Exponents' },
  { id: 'exr-ent-3a', question: 'Which of the following is equal to $5.03 \\times 10^4$?', options: ['$0.000503$', '$5{,}030$', '$50{,}300$', '$503{,}000$'], correctIndex: 2, explanation: 'A positive exponent of 4 moves the decimal point 4 places to the right: $5.03 \\to 50{,}300$. $503{,}000$ moves the decimal point five places, and $5{,}030$ moves it only three places. $0.000503$ moves it left, which is what $10^{-4}$ would do.', partNumber: 3, partTitle: 'Scientific Notation' },
  { id: 'exr-ent-3b', question: 'Which of the following is equal to $(4 \\times 10^3)(6 \\times 10^5)$?', options: ['$1.0 \\times 10^{9}$', '$2.4 \\times 10^{8}$', '$2.4 \\times 10^{9}$', '$2.4 \\times 10^{15}$'], correctIndex: 2, explanation: 'Multiply the front numbers and add the exponents: $24 \\times 10^8$, which is $2.4 \\times 10^9$ in scientific notation. $2.4 \\times 10^{8}$ moves the decimal point in 24 without raising the exponent. $2.4 \\times 10^{15}$ multiplies the exponents, and $1.0 \\times 10^{9}$ adds the front numbers ($4 + 6$) instead of multiplying.', partNumber: 3, partTitle: 'Scientific Notation' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Exponent Rules' },
    { partNumber: 2, partTitle: 'Roots and Fractional Exponents' },
    { partNumber: 3, partTitle: 'Scientific Notation' },
  ]
}
