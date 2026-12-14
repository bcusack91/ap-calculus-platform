/**
 * Entrance Quiz — Lines & the Coordinate Plane (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'lcp-ent-1a', question: 'What is the distance between the points $(2, 3)$ and $(5, 7)$ in the standard $(x, y)$ coordinate plane?', options: ['$\\sqrt{7}$', '$5$', '$7$', '$25$'], correctIndex: 1, explanation: 'The legs are $5 - 2 = 3$ and $7 - 3 = 4$, so the distance is $\\sqrt{9 + 16} = \\sqrt{25} = 5$. Adding the legs gives 7, and taking the square root of that sum gives $\\sqrt{7}$. Stopping before the square root gives 25.', partNumber: 1, partTitle: 'Points, Distance & Midpoint' },
  { id: 'lcp-ent-1b', question: 'What is the midpoint of the segment with endpoints $(-3, 8)$ and $(7, -2)$?', options: ['$(2, 3)$', '$(4, 6)$', '$(5, -5)$', '$(-2, 3)$'], correctIndex: 0, explanation: 'Average each coordinate: $\\frac{-3 + 7}{2} = 2$ and $\\frac{8 + (-2)}{2} = 3$, so the midpoint is $(2, 3)$. Adding without dividing by 2 gives $(4, 6)$. Halving the differences instead of the sums gives $(5, -5)$, and $(-2, 3)$ has the wrong sign on $x$.', partNumber: 1, partTitle: 'Points, Distance & Midpoint' },
  { id: 'lcp-ent-2a', question: 'What is the slope of the line through $(2, -1)$ and $(6, 7)$?', options: ['$\\frac{1}{2}$', '$\\frac{3}{2}$', '$2$', '$4$'], correctIndex: 2, explanation: '$m = \\frac{7 - (-1)}{6 - 2} = \\frac{8}{4} = 2$. Putting run over rise gives $\\frac{1}{2}$. Computing the rise as $7 - 1 = 6$ gives $\\frac{3}{2}$, and 4 is the run alone.', partNumber: 2, partTitle: 'Slope & Equations of Lines' },
  { id: 'lcp-ent-2b', question: 'Line $p$ is perpendicular to the line $y = \\frac{3}{5}x - 2$. What is the slope of line $p$?', options: ['$\\frac{3}{5}$', '$-\\frac{3}{5}$', '$\\frac{5}{3}$', '$-\\frac{5}{3}$'], correctIndex: 3, explanation: 'Perpendicular slopes are negative reciprocals: flip $\\frac{3}{5}$ and change its sign to get $-\\frac{5}{3}$. The slope $\\frac{3}{5}$ belongs to a parallel line. Changing only the sign gives $-\\frac{3}{5}$, and only flipping gives $\\frac{5}{3}$.', partNumber: 2, partTitle: 'Slope & Equations of Lines' },
  { id: 'lcp-ent-3a', question: 'At what point does the line $2x + 3y = 18$ cross the y-axis?', options: ['$(9, 0)$', '$(0, 6)$', '$(0, 9)$', '$(6, 0)$'], correctIndex: 1, explanation: 'On the y-axis $x = 0$, so $3y = 18$ and $y = 6$: the point is $(0, 6)$. Setting $y = 0$ instead gives the x-intercept $(9, 0)$. The points $(0, 9)$ and $(6, 0)$ each put an intercept value on the wrong axis.', partNumber: 3, partTitle: 'Intercepts, Inequalities & Lines in Context' },
  { id: 'lcp-ent-3b', question: 'The fare $F$, in dollars, for a taxi ride of $d$ miles is modeled by $F = 2.5d + 4$. What does the number 2.5 represent?', options: ['The fare for a ride of 0 miles', 'The total fare for a 4-mile ride', 'The increase in fare for each mile', 'The number of miles in one ride'], correctIndex: 2, explanation: '2.5 multiplies $d$, so it is the slope: the fare rises 2.5 dollars for each mile. The fare for a ride of 0 miles is the constant, 4 dollars. A 4-mile ride costs $2.5(4) + 4 = 14$ dollars, and the number of miles is $d$ itself.', partNumber: 3, partTitle: 'Intercepts, Inequalities & Lines in Context' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Points, Distance & Midpoint' },
    { partNumber: 2, partTitle: 'Slope & Equations of Lines' },
    { partNumber: 3, partTitle: 'Intercepts, Inequalities & Lines in Context' },
  ]
}
