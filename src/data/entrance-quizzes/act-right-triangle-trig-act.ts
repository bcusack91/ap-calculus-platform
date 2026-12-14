/**
 * Entrance Quiz — Right-Triangle Trigonometry (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'rtt-ent-1a', question: 'A right triangle has legs of length 3 and 4 and a hypotenuse of length 5. Angle $\\theta$ is the angle opposite the side of length 3. What is $\\cos\\theta$?', options: ['$\\frac{3}{5}$', '$\\frac{3}{4}$', '$\\frac{4}{5}$', '$\\frac{5}{4}$'], correctIndex: 2, explanation: 'The side of length 3 is opposite $\\theta$, so the leg that touches $\\theta$ is 4, and $\\cos\\theta$ is adjacent over hypotenuse: $\\frac{4}{5}$. $\\frac{3}{5}$ is $\\sin\\theta$ and $\\frac{3}{4}$ is $\\tan\\theta$. $\\frac{5}{4}$ turns the cosine upside down.', partNumber: 1, partTitle: 'SOH-CAH-TOA: Ratios and Sides' },
  { id: 'rtt-ent-1b', question: 'In a right triangle, the hypotenuse is 25 meters long and one acute angle measures 40°. Which expression gives the length, in meters, of the leg opposite the 40° angle?', options: ['25 cos 40°', '25 sin 40°', '25 tan 40°', '25 ÷ sin 40°'], correctIndex: 1, explanation: 'Opposite and hypotenuse call for sine: sin 40° = x/25, so x = 25 sin 40°. 25 cos 40° is the other leg, the one that touches the angle. 25 ÷ sin 40° gives a leg longer than the hypotenuse, and 25 tan 40° treats the 25 as a leg.', partNumber: 1, partTitle: 'SOH-CAH-TOA: Ratios and Sides' },
  { id: 'rtt-ent-2a', question: 'The legs of a right triangle are 5 and 8 units long. Which expression gives the measure of the angle opposite the leg of length 5?', options: ['$\\tan^{-1}\\left(\\frac{8}{5}\\right)$', '$\\sin^{-1}\\left(\\frac{5}{8}\\right)$', '$\\cos^{-1}\\left(\\frac{5}{8}\\right)$', '$\\tan^{-1}\\left(\\frac{5}{8}\\right)$'], correctIndex: 3, explanation: 'From that angle, 5 is the opposite leg and 8 is the adjacent leg, so $\\tan\\theta = \\frac{5}{8}$ and $\\theta = \\tan^{-1}\\left(\\frac{5}{8}\\right)$. $\\tan^{-1}\\left(\\frac{8}{5}\\right)$ is the other acute angle. The sine and cosine expressions treat the leg of length 8 as the hypotenuse.', partNumber: 2, partTitle: 'Finding Angles and Real-World Setups' },
  { id: 'rtt-ent-2b', question: 'From a point on level ground 30 meters from the base of a tower, the angle of elevation to the top of the tower is 55°. Which expression gives the height of the tower, in meters?', options: ['30 tan 55°', '30 sin 55°', '30 cos 55°', '30 ÷ tan 55°'], correctIndex: 0, explanation: 'The height is opposite the 55° angle and the 30 meters is adjacent, so tan 55° = h/30 and h = 30 tan 55°. 30 ÷ tan 55° divides when the unknown is on top. 30 sin 55° and 30 cos 55° treat the 30-meter ground distance as the hypotenuse.', partNumber: 2, partTitle: 'Finding Angles and Real-World Setups' },
  { id: 'rtt-ent-3a', question: 'The law of sines states that $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. In triangle ABC, $\\sin A = 0.4$, $\\sin B = 0.8$, and $a = 5$. What is $b$?', options: ['1.6', '2.5', '10', '12.5'], correctIndex: 2, explanation: '$\\frac{5}{0.4} = \\frac{b}{0.8}$, so $b = 12.5 \\times 0.8 = 10$. 12.5 stops at $\\frac{5}{0.4}$ without multiplying by 0.8. 2.5 turns the proportion upside down, and 1.6 multiplies 5 by both sines.', partNumber: 3, partTitle: 'Triangles Without a Right Angle' },
  { id: 'rtt-ent-3b', question: 'Two sides of a triangle measure 6 and 10, and the angle between them measures 30°. Using Area = $\\frac{1}{2}ab\\sin C$, what is the area of the triangle?', options: ['$15$', '$15\\sqrt{3}$', '$30$', '$60$'], correctIndex: 0, explanation: '$\\sin 30^\\circ = \\frac{1}{2}$, so the area is $\\frac{1}{2}(6)(10)\\left(\\frac{1}{2}\\right) = 15$. 30 leaves out either the $\\frac{1}{2}$ in front or the sine, and 60 leaves out both. $15\\sqrt{3}$ uses $\\cos 30^\\circ$ in place of $\\sin 30^\\circ$.', partNumber: 3, partTitle: 'Triangles Without a Right Angle' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'SOH-CAH-TOA: Ratios and Sides' },
    { partNumber: 2, partTitle: 'Finding Angles and Real-World Setups' },
    { partNumber: 3, partTitle: 'Triangles Without a Right Angle' },
  ]
}
