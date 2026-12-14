/**
 * Entrance Quiz: Trends, Interpolation & Extrapolation (ACT Science)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'str-ent-1a', question: 'The power output of a small wind turbine was measured at four wind speeds.\n\n| Wind speed (km/h) | 10 | 20 | 30 | 40 |\n|---|---|---|---|---|\n| Power output (kW) | 2 | 16 | 54 | 128 |\n\nAccording to the table, as wind speed increases, the power output:', options: ['increases only', 'decreases only', 'increases, then decreases', 'remains constant'], correctIndex: 0, explanation: 'Every value is larger than the one before it (2, 16, 54, 128), so the power output increases only. "Decreases only" reads the trend backward. No value falls, so there is no rise and fall, and a change from 2 kW to 128 kW is not constant.', partNumber: 1, partTitle: 'Describing Trends' },
  { id: 'str-ent-1b', question: 'Brine shrimp eggs were placed in water of five salinities, 50 eggs in each.\n\n| Salinity (parts per thousand) | 0 | 10 | 20 | 30 | 40 |\n|---|---|---|---|---|---|\n| Eggs hatched (of 50) | 3 | 12 | 38 | 44 | 19 |\n\nBased on the table, which statement best describes the data?', options: ['Hatching increases as salinity increases across the whole range', 'Hatching is greatest at 20 parts per thousand, then decreases', 'Hatching is greatest at 30 parts per thousand, then decreases', 'Hatching is greatest at 40 parts per thousand, the highest salinity'], correctIndex: 2, explanation: 'The largest count, 44, is at 30 parts per thousand, and the count then falls to 19. Choosing 20 parts per thousand picks the biggest jump (12 to 38) instead of the biggest value. "Increases across the whole range" ignores the last step, and the highest salinity gave only 19 eggs.', partNumber: 1, partTitle: 'Describing Trends' },
  { id: 'str-ent-2a', question: 'The pressure in a lake was measured at four depths.\n\n| Depth (m) | 0 | 10 | 20 | 30 |\n|---|---|---|---|---|\n| Pressure (kPa) | 100 | 200 | 300 | 400 |\n\nBased on the table, the pressure at a depth of 25 m would be closest to which of the following?', options: ['250 kPa', '300 kPa', '350 kPa', '400 kPa'], correctIndex: 2, explanation: '25 m is halfway between 20 m and 30 m, so the pressure is halfway between 300 and 400 kPa, which is 350 kPa. 300 kPa and 400 kPa copy a neighboring column instead of estimating between them. 250 kPa is the pressure at 15 m, halfway between the wrong pair of columns.', partNumber: 2, partTitle: 'Interpolation and Extrapolation' },
  { id: 'str-ent-2b', question: 'The height of a young tree was measured once a year.\n\n| Years since planting | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| Height (m) | 1.5 | 2.3 | 3.1 | 3.9 |\n\nIf the trend in the table continues, the height of the tree 6 years after planting will be closest to which of the following?', options: ['4.7 m', '5.5 m', '6.3 m', '7.8 m'], correctIndex: 1, explanation: 'The tree grows 0.8 m each year. From year 4 to year 6 is two more steps: 3.9 + 0.8 + 0.8 = 5.5 m. 4.7 m stops one year short and 6.3 m goes one year too far. 7.8 m doubles the year 4 height, but the pattern is a constant difference, not a doubling.', partNumber: 2, partTitle: 'Interpolation and Extrapolation' },
  { id: 'str-ent-3a', question: 'Yeast was mixed with different masses of sugar, and the time needed to produce 50 mL of gas was recorded.\n\n| Trial | Sugar (g) | Time to produce 50 mL of gas (min) |\n|---|---|---|\n| 1 | 2 | 40 |\n| 2 | 4 | 26 |\n| 3 | 6 | 18 |\n| 4 | 8 | 14 |\n\nIf a fifth trial had been run with 5 g of sugar, the time would most likely have been:', options: ['less than 14 min', 'between 14 min and 18 min', 'between 18 min and 26 min', 'between 26 min and 40 min'], correctIndex: 2, explanation: '5 g lies between 4 g (26 min) and 6 g (18 min), so the time lies between 18 min and 26 min. "Between 26 min and 40 min" places 5 g between 2 g and 4 g, and "between 14 min and 18 min" places it between 6 g and 8 g. "Less than 14 min" would need more sugar than any trial used.', partNumber: 3, partTitle: 'New Trials and Matching Graphs' },
  { id: 'str-ent-3b', question: 'Duckweed plants in a tank were counted every 5 days.\n\n| Day | 0 | 5 | 10 | 15 | 20 |\n|---|---|---|---|---|---|\n| Number of plants | 10 | 40 | 60 | 68 | 70 |\n\nWhich graph, with day on the x-axis and number of plants on the y-axis, best represents the data?', options: ['A straight line that rises from 10 plants to 70 plants', 'A curve that rises steeply at first, then flattens out', 'A curve that rises slowly at first, then more steeply', 'A curve that rises to a peak at Day 10, then falls'], correctIndex: 1, explanation: 'The gains are 30, 20, 8 and 2 plants. They shrink toward zero, so the curve is steep at first and then flattens. A straight line would need equal gains, and a curve that gets steeper would need growing gains. No count falls, so there is no peak.', partNumber: 3, partTitle: 'New Trials and Matching Graphs' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Describing Trends' },
    { partNumber: 2, partTitle: 'Interpolation and Extrapolation' },
    { partNumber: 3, partTitle: 'New Trials and Matching Graphs' },
  ]
}
