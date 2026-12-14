/**
 * Entrance Quiz — Rational & Radical Expressions (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'rre-ent-1a', question: 'For all $x$ where it is defined, which expression is equivalent to $\\frac{x^2 + 5x}{x^2 - 25}$?', options: ['$\\frac{x}{x - 5}$', '$\\frac{x}{x + 5}$', '$-\\frac{x}{5}$', '$\\frac{1}{x - 5}$'], correctIndex: 0, explanation: 'Factor: $\\frac{x(x + 5)}{(x - 5)(x + 5)} = \\frac{x}{x - 5}$. Cancelling $x - 5$ instead of the shared factor $x + 5$ leaves $\\frac{x}{x + 5}$, and losing the $x$ factored out of the top leaves $\\frac{1}{x - 5}$. Crossing out the $x^2$ terms gives $\\frac{5x}{-25} = -\\frac{x}{5}$, but terms cannot be cancelled.', partNumber: 1, partTitle: 'Simplifying, Multiplying & Dividing' },
  { id: 'rre-ent-1b', question: 'For what value of $x$ is the expression $\\frac{x + 3}{2x - 8}$ undefined?', options: ['$-4$', '$-3$', '$4$', '$8$'], correctIndex: 2, explanation: 'The expression is undefined when the denominator is 0: $2x - 8 = 0$ gives $x = 4$. The value $-3$ makes the numerator 0, so the expression equals 0 there, which is allowed. 8 stops at $2x = 8$ without dividing by 2, and $-4$ has the sign wrong.', partNumber: 1, partTitle: 'Simplifying, Multiplying & Dividing' },
  { id: 'rre-ent-2a', question: 'Which expression is equivalent to $\\frac{4}{x} - \\frac{1}{x + 2}$?', options: ['$\\frac{3}{x(x + 2)}$', '$-\\frac{3}{2}$', '$\\frac{5x + 8}{x(x + 2)}$', '$\\frac{3x + 8}{x(x + 2)}$'], correctIndex: 3, explanation: 'Over the common denominator $x(x + 2)$ the numerator is $4(x + 2) - x = 3x + 8$. Adding the second fraction instead of subtracting gives $5x + 8$. Putting $4 - 1$ over the common denominator skips rewriting the numerators, and subtracting tops and bottoms separately gives $\\frac{3}{-2}$.', partNumber: 2, partTitle: 'Adding, Subtracting & Rational Equations' },
  { id: 'rre-ent-2b', question: 'If $\\frac{5}{x + 3} = \\frac{2}{x}$, what is the value of $x$?', options: ['$-5$', '$1$', '$2$', '$6$'], correctIndex: 2, explanation: 'Cross-multiply: $5x = 2(x + 3) = 2x + 6$, so $3x = 6$ and $x = 2$. Check: $\\frac{5}{5} = 1$ and $\\frac{2}{2} = 1$. Stopping at $3x = 6$ gives 6, and failing to distribute the 2 ($5x = 2x + 3$) gives 1. Multiplying each numerator by its own denominator, $5(x + 3) = 2x$, gives $-5$.', partNumber: 2, partTitle: 'Adding, Subtracting & Rational Equations' },
  { id: 'rre-ent-3a', question: 'If $\\sqrt{x + 5} = 3$, what is the value of $x$?', options: ['$-2$', '$4$', '$9$', '$14$'], correctIndex: 1, explanation: 'Square both sides: $x + 5 = 9$, so $x = 4$. Check: $\\sqrt{9} = 3$. Forgetting to square the 3 gives $x + 5 = 3$ and $-2$. 9 squares the 3 but ignores the 5, and 14 adds the 5 instead of subtracting it.', partNumber: 3, partTitle: 'Radical Equations, Rationalizing & Asymptotes' },
  { id: 'rre-ent-3b', question: 'In the standard $(x, y)$ coordinate plane, the graph of $y = \\frac{x + 2}{x - 7}$ has a vertical asymptote at which line?', options: ['$x = -7$', '$x = -2$', '$x = 2$', '$x = 7$'], correctIndex: 3, explanation: 'A vertical asymptote is where the denominator is 0: $x - 7 = 0$ gives $x = 7$. $x = -2$ is the zero of the numerator, where the graph crosses the $x$-axis. $x = -7$ and $x = 2$ are the same two values with the signs wrong.', partNumber: 3, partTitle: 'Radical Equations, Rationalizing & Asymptotes' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Simplifying, Multiplying & Dividing' },
    { partNumber: 2, partTitle: 'Adding, Subtracting & Rational Equations' },
    { partNumber: 3, partTitle: 'Radical Equations, Rationalizing & Asymptotes' },
  ]
}
