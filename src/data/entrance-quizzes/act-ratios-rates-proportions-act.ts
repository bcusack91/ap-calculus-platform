/**
 * Entrance Quiz — Ratios, Rates & Proportions (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'rrp-ent-1a', question: 'The ratio of red tiles to blue tiles in a mosaic is $3 : 8$. The mosaic has 132 tiles in all, and every tile is red or blue. How many tiles are red?', options: ['12', '36', '49.5', '96'], correctIndex: 1, explanation: 'The whole is $3k + 8k = 11k = 132$, so $k = 12$ and there are $3k = 36$ red tiles. 12 is the size of one part and 96 is the number of blue tiles. 49.5 takes $\\frac{3}{8}$ of 132, treating the part-to-part ratio as a fraction of the whole.', partNumber: 1, partTitle: 'Ratios and Proportions' },
  { id: 'rrp-ent-1b', question: 'A photograph 4 inches wide and 6 inches tall is enlarged, keeping the same ratio of width to height, until it is 14 inches wide. How many inches tall is the enlargement?', options: ['$84$', '$21$', '$16$', '$9\\frac{1}{3}$'], correctIndex: 1, explanation: 'Set up $\\frac{4}{6} = \\frac{14}{h}$, so $4h = 84$ and $h = 21$. 16 adds 10 inches to the height because the width grew by 10, but proportions multiply. $9\\frac{1}{3}$ comes from a mismatched proportion, $\\frac{6}{4} = \\frac{14}{h}$, and 84 stops at the cross product.', partNumber: 1, partTitle: 'Ratios and Proportions' },
  { id: 'rrp-ent-2a', question: 'A runner covers 6 miles in 48 minutes at a steady pace. What is the runner\'s speed in miles per hour?', options: ['288', '8', '7.5', '0.125'], correctIndex: 2, explanation: '48 minutes is $\\frac{48}{60} = 0.8$ hour, so the speed is $6 \\div 0.8 = 7.5$ miles per hour. 0.125 is miles per minute, with no change to hours. 8 is $48 \\div 6$, the minutes per mile, and 288 multiplies the two numbers.', partNumber: 2, partTitle: 'Rates and Unit Conversion' },
  { id: 'rrp-ent-2b', question: 'How many seconds are in 2.5 hours?', options: ['150', '7,500', '9,000', '10,200'], correctIndex: 2, explanation: 'Each hour has $60 \\times 60 = 3{,}600$ seconds, so 2.5 hours is $2.5 \\times 3{,}600 = 9{,}000$ seconds. 150 is the number of minutes. 7,500 reads 2.5 hours as 2 hours 5 minutes, and 10,200 reads it as 2 hours 50 minutes.', partNumber: 2, partTitle: 'Rates and Unit Conversion' },
  { id: 'rrp-ent-3a', question: 'One painter can paint a room in 3 hours working alone, and a second painter can paint the same room in 6 hours working alone. Working together at these rates, how many hours do they take to paint the room?', options: ['2', '3', '4.5', '9'], correctIndex: 0, explanation: 'Add the rates: $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$ room per hour, so together they take 2 hours. 9 adds the times and 4.5 averages them, and both are slower than the faster painter alone. 3 subtracts the times.', partNumber: 3, partTitle: 'Work Rates and Variation' },
  { id: 'rrp-ent-3b', question: 'The value of $y$ varies directly with $x$, and $y = 20$ when $x = 8$. What is the value of $y$ when $x = 14$?', options: ['$5.6$', '$11\\frac{3}{7}$', '$26$', '$35$'], correctIndex: 3, explanation: 'Direct variation means $y = kx$: $20 = 8k$, so $k = 2.5$ and $y = 2.5 \\times 14 = 35$. 26 adds 6 because $x$ went up by 6. $11\\frac{3}{7}$ treats the variation as inverse ($160 \\div 14$), and 5.6 divides 14 by $k$ instead of multiplying.', partNumber: 3, partTitle: 'Work Rates and Variation' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Ratios and Proportions' },
    { partNumber: 2, partTitle: 'Rates and Unit Conversion' },
    { partNumber: 3, partTitle: 'Work Rates and Variation' },
  ]
}
