/**
 * Entrance Quiz — Quadratics & Polynomials (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'qdp-ent-1a', question: 'Which expression is equivalent to $(x + 6)(x - 2)$?', options: ['$x^2 - 12$', '$x^2 + 4x - 12$', '$x^2 - 4x - 12$', '$x^2 + 8x - 12$'], correctIndex: 1, explanation: 'FOIL: $x^2 - 2x + 6x - 12 = x^2 + 4x - 12$. $x^2 - 12$ multiplies only the first terms and the last terms and drops the middle. $x^2 - 4x - 12$ has the sign of the middle term reversed, and $x^2 + 8x - 12$ adds $6x + 2x$ instead of $6x - 2x$.', partNumber: 1, partTitle: 'Polynomial Operations & Factoring' },
  { id: 'qdp-ent-1b', question: 'Which expression is equivalent to $x^2 + 9x + 18$?', options: ['$(x + 2)(x + 9)$', '$(x - 3)(x - 6)$', '$(x + 3)(x + 6)$', '$(x + 1)(x + 18)$'], correctIndex: 2, explanation: 'Two numbers that multiply to 18 and add to 9 are 3 and 6, so the expression is $(x + 3)(x + 6)$. The pairs 2, 9 and 1, 18 multiply to 18 but add to 11 and 19. $(x - 3)(x - 6)$ gives $-9x$ in the middle, the wrong sign.', partNumber: 1, partTitle: 'Polynomial Operations & Factoring' },
  { id: 'qdp-ent-2a', question: 'What are the solutions of $x^2 - 8x + 15 = 0$?', options: ['$x = 1$ and $x = 15$', '$x = -3$ and $x = -5$', '$x = -3$ and $x = 5$', '$x = 3$ and $x = 5$'], correctIndex: 3, explanation: 'Factor: $(x - 3)(x - 5) = 0$, so $x = 3$ or $x = 5$. Reading the numbers in the factors as the solutions gives $-3$ and $-5$. The pair 1 and 15 multiplies to 15 but adds to 16, and $-3$ with $5$ would need a constant of $-15$.', partNumber: 2, partTitle: 'Solving Quadratic Equations' },
  { id: 'qdp-ent-2b', question: 'How many real solutions does the equation $x^2 + 2x + 6 = 0$ have?', options: ['0', '1', '2', '3'], correctIndex: 0, explanation: 'The discriminant is $b^2 - 4ac = 4 - 24 = -20$. It is negative, so there is no real solution. Answering 2 assumes every quadratic has two real solutions, or comes from computing $4 + 24$. Answering 1 would need a discriminant of exactly zero, and a quadratic can never have 3 solutions.', partNumber: 2, partTitle: 'Solving Quadratic Equations' },
  { id: 'qdp-ent-3a', question: 'What is the vertex of the parabola $y = (x - 5)^2 + 2$?', options: ['$(-5, 2)$', '$(5, -2)$', '$(5, 2)$', '$(2, 5)$'], correctIndex: 2, explanation: 'In vertex form $y = a(x - h)^2 + k$ the vertex is $(h, k)$, so here it is $(5, 2)$. $(-5, 2)$ copies the sign inside the parentheses without flipping it. $(5, -2)$ flips the sign of $k$ as well, which is not needed, and $(2, 5)$ reverses the coordinates.', partNumber: 3, partTitle: 'Parabolas, Zeros & Quadratic Models' },
  { id: 'qdp-ent-3b', question: 'If $(x - 9)$ is a factor of the polynomial $P(x)$, which of the following must be true?', options: ['$P(0) = 9$', '$P(9) = 0$', '$P(-9) = 0$', '$P(0) = -9$'], correctIndex: 1, explanation: 'A factor of $(x - 9)$ means that 9 is a zero, so $P(9) = 0$. $P(-9) = 0$ would go with the factor $(x + 9)$. The statements about $P(0)$ confuse the input with the output; $P(0)$ is the constant term, which the factor alone does not fix.', partNumber: 3, partTitle: 'Parabolas, Zeros & Quadratic Models' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Polynomial Operations & Factoring' },
    { partNumber: 2, partTitle: 'Solving Quadratic Equations' },
    { partNumber: 3, partTitle: 'Parabolas, Zeros & Quadratic Models' },
  ]
}
