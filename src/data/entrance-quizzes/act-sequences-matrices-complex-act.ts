/**
 * Entrance Quiz — Sequences, Matrices, Complex Numbers & Vectors (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'smc-ent-1a', question: 'What is the 10th term of the arithmetic sequence $4, 11, 18, 25, \\ldots$?', options: ['$60$', '$63$', '$67$', '$74$'], correctIndex: 2, explanation: 'The common difference is 7, and the 10th term is 9 steps from the 1st: $4 + 9(7) = 67$. Taking 10 steps gives 74 and taking 8 steps gives 60. The value 63 is $9(7)$ with the first term left off.', partNumber: 1, partTitle: 'Arithmetic & Geometric Sequences' },
  { id: 'smc-ent-1b', question: 'What is the 5th term of the geometric sequence $2, 10, 50, \\ldots$?', options: ['$6{,}250$', '$1{,}250$', '$250$', '$50$'], correctIndex: 1, explanation: 'The common ratio is 5, and the 5th term is 4 steps from the 1st: $2 \\cdot 5^4 = 2 \\cdot 625 = 1{,}250$. Using $5^5$ gives 6,250 and using $5^3$ gives 250, the 4th term. The value 50 is $2 \\cdot 5 \\cdot 5$, which multiplies by the term number instead of using a power.', partNumber: 1, partTitle: 'Arithmetic & Geometric Sequences' },
  { id: 'smc-ent-2a', question: 'What is $\\begin{bmatrix} 2 & -5 \\\\ 7 & 0 \\end{bmatrix} + \\begin{bmatrix} -3 & 1 \\\\ 4 & 6 \\end{bmatrix}$?', options: ['$\\begin{bmatrix} -1 & -4 \\\\ 11 & 6 \\end{bmatrix}$', '$\\begin{bmatrix} 5 & -6 \\\\ 3 & -6 \\end{bmatrix}$', '$\\begin{bmatrix} -6 & -5 \\\\ 28 & 0 \\end{bmatrix}$', '$\\begin{bmatrix} -1 & -4 \\\\ 11 & 0 \\end{bmatrix}$'], correctIndex: 0, explanation: 'Add the entries in matching positions: $2 + (-3) = -1$, $-5 + 1 = -4$, $7 + 4 = 11$, and $0 + 6 = 6$. Subtracting instead gives rows $5, -6$ and $3, -6$, and multiplying matching entries gives rows $-6, -5$ and $28, 0$. The last matrix treats $0 + 6$ as 0.', partNumber: 2, partTitle: 'Matrices' },
  { id: 'smc-ent-2b', question: 'What is the determinant of the matrix $\\begin{bmatrix} 6 & 2 \\\\ 5 & 3 \\end{bmatrix}$?', options: ['$-8$', '$8$', '$24$', '$28$'], correctIndex: 1, explanation: 'The determinant is $ad - bc = 6(3) - 2(5) = 18 - 10 = 8$. Adding the two products gives 28, and subtracting in the reverse order gives $-8$. The value 24 pairs the numbers by column, $6(5) - 2(3)$, instead of by diagonal.', partNumber: 2, partTitle: 'Matrices' },
  { id: 'smc-ent-3a', question: 'For $i^2 = -1$, what is the value of $i^{14}$?', options: ['$1$', '$i$', '$-i$', '$-1$'], correctIndex: 3, explanation: 'The powers of $i$ repeat every 4, and $14 \\div 4$ leaves a remainder of 2, so $i^{14} = i^2 = -1$. The value 1 belongs to a remainder of 0, such as $i^{12}$ or $i^{16}$. The values $i$ and $-i$ belong to odd powers, so they cannot equal an even power of $i$.', partNumber: 3, partTitle: 'Complex Numbers & Vectors' },
  { id: 'smc-ent-3b', question: 'What is the magnitude of the vector $\\langle -15, 8 \\rangle$?', options: ['$-7$', '$17$', '$23$', '$289$'], correctIndex: 1, explanation: 'The magnitude is $\\sqrt{(-15)^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = 17$. Adding the components gives $-7$, and adding their sizes gives 23. The value 289 stops before taking the square root.', partNumber: 3, partTitle: 'Complex Numbers & Vectors' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Arithmetic & Geometric Sequences' },
    { partNumber: 2, partTitle: 'Matrices' },
    { partNumber: 3, partTitle: 'Complex Numbers & Vectors' },
  ]
}
