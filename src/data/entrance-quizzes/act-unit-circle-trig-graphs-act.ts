/**
 * Entrance Quiz — Unit Circle, Trig Graphs & Identities (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'uct-ent-1a', question: 'What is 225° expressed in radians?', options: ['$\\frac{5\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$\\frac{4\\pi}{5}$', '$\\frac{5\\pi}{2}$'], correctIndex: 0, explanation: 'Multiply by $\\frac{\\pi}{180}$: $\\frac{225\\pi}{180} = \\frac{5\\pi}{4}$. $\\frac{4\\pi}{5}$ turns the fraction upside down. $\\frac{3\\pi}{4}$ is 135°, the Quadrant II angle with the same reference angle, and $\\frac{5\\pi}{2}$ divides 225 by 90 instead of 180.', partNumber: 1, partTitle: 'Radians, the Unit Circle & Reference Angles' },
  { id: 'uct-ent-1b', question: 'What is the value of $\\sin 150^\\circ$?', options: ['$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$'], correctIndex: 1, explanation: '150° is in Quadrant II with reference angle $180^\\circ - 150^\\circ = 30^\\circ$, and sine is positive there, so $\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$. $-\\frac{1}{2}$ gives sine the wrong sign for Quadrant II. $-\\frac{\\sqrt{3}}{2}$ is $\\cos 150^\\circ$, and $\\frac{\\sqrt{3}}{2}$ uses a 60° reference angle, measured to the y-axis.', partNumber: 1, partTitle: 'Radians, the Unit Circle & Reference Angles' },
  { id: 'uct-ent-2a', question: 'Angle θ is in Quadrant II and $\\sin\\theta = \\frac{5}{13}$. What is $\\cos\\theta$?', options: ['$\\frac{12}{13}$', '$-\\frac{5}{12}$', '$-\\frac{12}{13}$', '$-\\frac{13}{12}$'], correctIndex: 2, explanation: 'The reference triangle is 5-12-13, so the cosine has size $\\frac{12}{13}$, and cosine is negative in Quadrant II: $-\\frac{12}{13}$. $\\frac{12}{13}$ ignores the quadrant. $-\\frac{5}{12}$ is $\\tan\\theta$, and $-\\frac{13}{12}$ is $\\sec\\theta$, the reciprocal of the cosine.', partNumber: 2, partTitle: 'One Trig Value from Another & Identities' },
  { id: 'uct-ent-2b', question: 'For all θ where the expression is defined, $\\sin\\theta \\cdot \\sec\\theta$ is equivalent to which expression?', options: ['$1$', '$\\cot\\theta$', '$\\sin\\theta\\cos\\theta$', '$\\tan\\theta$'], correctIndex: 3, explanation: 'Secant is $\\frac{1}{\\cos\\theta}$, so the product is $\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$. Getting 1 treats secant as $\\frac{1}{\\sin\\theta}$, which is cosecant. $\\sin\\theta\\cos\\theta$ treats secant as cosine itself, and $\\cot\\theta$ turns the final fraction upside down.', partNumber: 2, partTitle: 'One Trig Value from Another & Identities' },
  { id: 'uct-ent-3a', question: 'What is the amplitude of $y = -6\\sin(2x) + 1$?', options: ['$6$', '$2$', '$1$', '$-6$'], correctIndex: 0, explanation: 'The amplitude is $\\lvert A\\rvert = \\lvert -6\\rvert = 6$, the distance from the midline to a peak. $-6$ keeps the negative sign, but an amplitude is a distance and is never negative. 2 is the number that sets the period, and 1 is the midline.', partNumber: 3, partTitle: 'Sine & Cosine Graphs and Models' },
  { id: 'uct-ent-3b', question: 'The depth of the water in a harbor, in feet, is modeled by $d(t) = 3\\cos\\left(\\frac{\\pi}{6}t\\right) + 10$, where t is the number of hours after midnight. What is the greatest depth the water reaches?', options: ['3 feet', '10 feet', '13 feet', '30 feet'], correctIndex: 2, explanation: 'A cosine is never more than 1, so the greatest depth is $3(1) + 10 = 13$ feet, the midline plus the amplitude. 10 feet is the average depth, and 3 feet is only the amplitude, the distance the depth rises above that average. 30 feet multiplies the two numbers instead of adding them.', partNumber: 3, partTitle: 'Sine & Cosine Graphs and Models' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Radians, the Unit Circle & Reference Angles' },
    { partNumber: 2, partTitle: 'One Trig Value from Another & Identities' },
    { partNumber: 3, partTitle: 'Sine & Cosine Graphs and Models' },
  ]
}
