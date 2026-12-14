/**
 * Entrance Quiz — Angles, Triangles & Polygons (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'atp-ent-1a', question: 'Angles A and B lie side by side on a straight line, and angle A is 3 times as large as angle B. What is the measure of angle A?', options: ['45°', '60°', '67.5°', '135°'], correctIndex: 3, explanation: 'Angles on a straight line add to 180°, so $B + 3B = 180$, which gives $B = 45$ and $A = 135^\\circ$. 45° is angle B, the smaller angle. 67.5° sets the sum to 90°, as if the angles were complementary, and 60° divides 180 by 3 instead of by 4 parts.', partNumber: 1, partTitle: 'Lines, Angles & Triangle Basics' },
  { id: 'atp-ent-1b', question: 'Which of the following sets of three numbers could be the side lengths of a triangle?', options: ['2, 3, 6', '4, 5, 9', '5, 7, 11', '3, 8, 12'], correctIndex: 2, explanation: 'The two shorter sides must add to more than the longest side. $5 + 7 = 12$, which is more than 11, so 5, 7, 11 works. $2 + 3 = 5$ and $3 + 8 = 11$ both fall short of the longest side. $4 + 5 = 9$ only equals the longest side, which makes a flat line, not a triangle.', partNumber: 1, partTitle: 'Lines, Angles & Triangle Basics' },
  { id: 'atp-ent-2a', question: 'A rectangular field is 5 meters wide and 12 meters long. What is the length, in meters, of a straight path from one corner to the opposite corner?', options: ['$\\sqrt{119}$', '$13$', '$17$', '$169$'], correctIndex: 1, explanation: 'The path is the hypotenuse of a right triangle with legs 5 and 12: $25 + 144 = 169$, and $\\sqrt{169} = 13$. 169 forgets the square root, and 17 adds the sides without squaring. $\\sqrt{119}$ subtracts the squares, which would be right only if 12 were the hypotenuse.', partNumber: 2, partTitle: 'Right Triangles' },
  { id: 'atp-ent-2b', question: 'The shortest side of a 30°-60°-90° triangle is 4 units long. What is the length of the longest side?', options: ['$4\\sqrt{2}$', '$4\\sqrt{3}$', '$8$', '$8\\sqrt{3}$'], correctIndex: 2, explanation: 'The sides follow the pattern $x$, $x\\sqrt{3}$, $2x$, and the longest side is the hypotenuse, $2 \\times 4 = 8$. $4\\sqrt{3}$ is the longer leg, which is shorter than the hypotenuse. $4\\sqrt{2}$ uses the 45°-45°-90° pattern, and $8\\sqrt{3}$ applies both multipliers at once.', partNumber: 2, partTitle: 'Right Triangles' },
  { id: 'atp-ent-3a', question: 'A triangle has sides of length 3, 5 and 7. A similar triangle has a shortest side of length 12. What is the length of its longest side?', options: ['16', '20', '28', '84'], correctIndex: 2, explanation: 'The scale factor is $12 \\div 3 = 4$, so the longest side is $7 \\times 4 = 28$. 20 is the middle side, $5 \\times 4$. 16 adds 9 to the side instead of multiplying, and 84 multiplies 7 by 12 without dividing by 3.', partNumber: 3, partTitle: 'Similar Triangles & Polygons' },
  { id: 'atp-ent-3b', question: 'What is the measure of each interior angle of a regular hexagon?', options: ['60°', '108°', '120°', '720°'], correctIndex: 2, explanation: 'The interior angles of a hexagon add to $(6 - 2) \\times 180 = 720^\\circ$, and a regular hexagon has six equal angles: $720 \\div 6 = 120^\\circ$. 720° is the sum, not one angle. 60° is each exterior angle, $360 \\div 6$, and 108° is the interior angle of a regular pentagon.', partNumber: 3, partTitle: 'Similar Triangles & Polygons' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Lines, Angles & Triangle Basics' },
    { partNumber: 2, partTitle: 'Right Triangles' },
    { partNumber: 3, partTitle: 'Similar Triangles & Polygons' },
  ]
}
