/**
 * Entrance Quiz — Circles, Area & Volume (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'cav-ent-1a', question: 'A triangle has a base of 12 inches, and the perpendicular height to that base is 7 inches. What is the area of the triangle, in square inches?', options: ['19', '38', '42', '84'], correctIndex: 2, explanation: 'The area of a triangle is $\\frac{1}{2}bh = \\frac{1}{2}(12)(7) = 42$. 84 leaves out the $\\frac{1}{2}$, which gives the area of a rectangle. 19 adds the base and height, and 38 doubles that sum as if finding a perimeter.', partNumber: 1, partTitle: 'Perimeter, Area & Composite Figures' },
  { id: 'cav-ent-1b', question: 'A rectangular lawn is 12 meters by 9 meters. A rectangular flower bed that is 4 meters by 3 meters is dug out of the lawn. What is the area of the grass that remains, in square meters?', options: ['12', '28', '96', '120'], correctIndex: 2, explanation: 'Subtract the hole from the whole: $12 \\times 9 - 4 \\times 3 = 108 - 12 = 96$. 120 adds the flower bed instead of subtracting it, and 12 is the flower bed alone. 28 subtracts the two perimeters, $42 - 14$, which are lengths and not areas.', partNumber: 1, partTitle: 'Perimeter, Area & Composite Figures' },
  { id: 'cav-ent-2a', question: 'What is the circumference of a circle with a radius of 5 centimeters, in centimeters?', options: ['$5\\pi$', '$10\\pi$', '$25\\pi$', '$100\\pi$'], correctIndex: 1, explanation: 'Circumference is $2\\pi r = 2\\pi(5) = 10\\pi$. $25\\pi$ is the area, $\\pi r^2$. $5\\pi$ leaves out the 2, and $100\\pi$ squares the diameter.', partNumber: 2, partTitle: 'Circles: Arcs, Sectors, Chords & Tangents' },
  { id: 'cav-ent-2b', question: 'A sector of a circle has a radius of 8 and a central angle of 90°. What is the area of the sector?', options: ['$4\\pi$', '$16\\pi$', '$32\\pi$', '$64\\pi$'], correctIndex: 1, explanation: 'A 90° angle is $\\frac{90}{360} = \\frac{1}{4}$ of the circle, and the whole circle has area $64\\pi$, so the sector is $16\\pi$. $4\\pi$ is the arc length, $\\frac{1}{4}(16\\pi)$. $64\\pi$ is the whole circle and $32\\pi$ is half of it.', partNumber: 2, partTitle: 'Circles: Arcs, Sectors, Chords & Tangents' },
  { id: 'cav-ent-3a', question: 'In the standard $(x, y)$ coordinate plane, what is the center of the circle $(x - 1)^2 + (y + 6)^2 = 9$?', options: ['$(-1, 6)$', '$(1, 6)$', '$(-1, -6)$', '$(1, -6)$'], correctIndex: 3, explanation: 'In $(x - h)^2 + (y - k)^2 = r^2$ the center is $(h, k)$, so $(x - 1)$ gives $h = 1$ and $(y + 6)$ gives $k = -6$. $(-1, 6)$ copies the signs as written, so both are wrong. $(1, 6)$ and $(-1, -6)$ each get one sign wrong.', partNumber: 3, partTitle: 'Circle Equations, Solids & Scaling' },
  { id: 'cav-ent-3b', question: 'A cylinder has a radius of 4 inches and a height of 5 inches. What is its volume, in cubic inches?', options: ['$20\\pi$', '$40\\pi$', '$80\\pi$', '$100\\pi$'], correctIndex: 2, explanation: 'The volume of a cylinder is $\\pi r^2 h = \\pi(16)(5) = 80\\pi$. $20\\pi$ forgets to square the radius. $40\\pi$ is $2\\pi rh$, the area of the curved side, and $100\\pi$ swaps the radius and the height.', partNumber: 3, partTitle: 'Circle Equations, Solids & Scaling' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Perimeter, Area & Composite Figures' },
    { partNumber: 2, partTitle: 'Circles: Arcs, Sectors, Chords & Tangents' },
    { partNumber: 3, partTitle: 'Circle Equations, Solids & Scaling' },
  ]
}
