/**
 * Entrance Quiz — Functions (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'fun-ent-1a', question: 'If $f(x) = 5x - x^2$, what is the value of $f(-2)$?', options: ['$-14$', '$-6$', '$6$', '$14$'], correctIndex: 0, explanation: 'Substitute with parentheses: $f(-2) = 5(-2) - (-2)^2 = -10 - 4 = -14$. Treating $-(-2)^2$ as $+4$ gives $-10 + 4 = -6$. Using $x = 2$ instead of $-2$ gives $10 - 4 = 6$, and ignoring both negative signs gives $10 + 4 = 14$.', partNumber: 1, partTitle: 'Function Notation, Domain & Range' },
  { id: 'fun-ent-1b', question: 'Which of the following describes the domain of $f(x) = \\frac{x + 3}{x - 8}$?', options: ['All real numbers except $-3$', 'All real numbers except $-8$', 'All real numbers except $8$', 'All real numbers except $3$'], correctIndex: 2, explanation: 'A fraction is undefined only where its denominator is zero: $x - 8 = 0$ at $x = 8$. The value $-3$ makes the numerator zero, which gives an output of 0 and is allowed. The value $-8$ has the wrong sign; it makes the denominator $-16$, not zero.', partNumber: 1, partTitle: 'Function Notation, Domain & Range' },
  { id: 'fun-ent-2a', question: 'If $f(x) = 3x + 2$ and $g(x) = x - 4$, what is the value of $f(g(6))$?', options: ['$2$', '$8$', '$16$', '$40$'], correctIndex: 1, explanation: 'Work from the inside: $g(6) = 2$, then $f(2) = 3(2) + 2 = 8$. Stopping after the inner step gives 2. Going in the wrong order gives $g(f(6)) = g(20) = 16$, and multiplying $f(6) \\cdot g(6) = 20 \\cdot 2$ gives 40.', partNumber: 2, partTitle: 'Composition, Inverses & Piecewise Functions' },
  { id: 'fun-ent-2b', question: 'A function is defined by $f(x) = 2x + 3$ for $x < 1$ and $f(x) = x^2$ for $x \\geq 1$. What is the value of $f(4)$?', options: ['$8$', '$11$', '$16$', '$27$'], correctIndex: 2, explanation: 'Since $4 \\geq 1$, use the second rule: $f(4) = 4^2 = 16$. Using the first rule, which applies only when $x < 1$, gives $2(4) + 3 = 11$. Doubling instead of squaring gives 8, and adding the results of both rules gives 27.', partNumber: 2, partTitle: 'Composition, Inverses & Piecewise Functions' },
  { id: 'fun-ent-3a', question: 'The point $(4, -1)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = f(x) + 3$?', options: ['$(7, -1)$', '$(1, -1)$', '$(4, -4)$', '$(4, 2)$'], correctIndex: 3, explanation: 'Adding 3 outside the function raises every point 3 units, so $(4, -1)$ moves to $(4, 2)$. The points $(7, -1)$ and $(1, -1)$ move the graph sideways, which would need a change inside the parentheses. The point $(4, -4)$ moves the graph down 3 instead of up.', partNumber: 3, partTitle: 'Function Graphs & Transformations' },
  { id: 'fun-ent-3b', question: 'The graph of $y = f(x)$ is a parabola that opens upward. Its vertex is $(2, -9)$ and it crosses the $x$-axis at $(-1, 0)$ and $(5, 0)$. What are the zeros of $f$?', options: ['$-1$ and $5$', '$2$ and $-9$', '$-9$ only', '$2$ only'], correctIndex: 0, explanation: 'The zeros are the $x$-values where the graph meets the $x$-axis, so they are $-1$ and $5$. The numbers 2 and $-9$ are the coordinates of the vertex: 2 is where the minimum happens and $-9$ is the minimum value. Neither is a zero, because $f(2) = -9$, not 0.', partNumber: 3, partTitle: 'Function Graphs & Transformations' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Function Notation, Domain & Range' },
    { partNumber: 2, partTitle: 'Composition, Inverses & Piecewise Functions' },
    { partNumber: 3, partTitle: 'Function Graphs & Transformations' },
  ]
}
