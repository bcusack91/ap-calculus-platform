/**
 * Entrance Quiz: Reading Tables & Graphs (ACT Science)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'stg-ent-1a', question: `A student left 1 mL of each of four liquids in open dishes.

| Liquid | Boiling point (°C) | Density (g/mL) | Time to evaporate (min) |
|---|---|---|---|
| Acetone | 56 | 0.79 | 4 |
| Hexane | 69 | 0.66 | 6 |
| Ethanol | 78 | 0.79 | 11 |
| Water | 100 | 1.00 | 38 |

According to the table, what is the boiling point of the liquid that took 6 min to evaporate?`, options: ['56°C', '69°C', '78°C', '100°C'], correctIndex: 1, explanation: 'Find 6 in the "Time to evaporate" column: it is in the hexane row. Reading left to the boiling point column gives 69°C. The values 56°C and 78°C are the rows above and below hexane, and 100°C belongs to water, the slowest liquid.', partNumber: 1, partTitle: 'Reading Tables' },
  { id: 'stg-ent-1b', question: `A sensor recorded how far a toy car had traveled from its starting line.

| Time (s) | Total distance traveled (m) |
|---|---|
| 0 | 0 |
| 2 | 3 |
| 4 | 8 |
| 6 | 15 |
| 8 | 24 |

How far did the car travel between 4 s and 8 s?`, options: ['32 m', '24 m', '16 m', '8 m'], correctIndex: 2, explanation: 'The column is a running total, so subtract: 24 − 8 = 16 m. Answering 24 m gives the whole distance since the start, and 8 m is the total at 4 s. Answering 32 m adds the two totals when they should be subtracted.', partNumber: 1, partTitle: 'Reading Tables' },
  { id: 'stg-ent-2a', question: `A line graph has time (s) on the x-axis and the speed of a cart (m/s) on the y-axis. The y-axis has gridlines every 2 m/s. At 3 s, the line is halfway between the gridlines labeled 4 and 6.

According to the graph, the speed of the cart at 3 s was:`, options: ['3 m/s', '4.5 m/s', '5 m/s', '6 m/s'], correctIndex: 2, explanation: 'Halfway between the 4 and 6 gridlines is 5 m/s. Answering 4.5 m/s treats the gridlines as 1 m/s apart, and 6 m/s rounds up to the nearest labeled line. The value 3 is the time on the x-axis, not a speed.', partNumber: 2, partTitle: 'Reading Graphs' },
  { id: 'stg-ent-2b', question: `A graph of one day in a desert has a solid line for air temperature, read on the left axis (°C), and a dashed line for wind speed, read on the right axis (km/h). At noon the solid line is at 38 and the dashed line is at 12. At 6 p.m. the solid line is at 30 and the dashed line is at 25.

According to the graph, the wind speed at noon was:`, options: ['12 km/h', '25 km/h', '30 km/h', '38 km/h'], correctIndex: 0, explanation: 'Wind speed is the dashed line on the right axis, and at noon it reads 12 km/h. Answering 38 km/h reads the solid temperature line at noon, the wrong line for this question. Answering 25 km/h reads the dashed line at 6 p.m., and 30 is the temperature at 6 p.m.', partNumber: 2, partTitle: 'Reading Graphs' },
  { id: 'stg-ent-3a', question: `Figure 1 is a bar graph of plant height 10 days after planting, and Figure 2 is a bar graph of plant height 30 days after planting. Each has one bar for Fertilizer A and one for Fertilizer B. In Figure 1, the bar for A ends at 6 cm and the bar for B ends at 9 cm. In Figure 2, the bar for A ends at 22 cm and the bar for B ends at 18 cm.

Based on the figures, which fertilizer gave the taller plants 30 days after planting, and how tall were they?`, options: ['Fertilizer A, 22 cm', 'Fertilizer B, 18 cm', 'Fertilizer B, 9 cm', 'Fertilizer A, 6 cm'], correctIndex: 0, explanation: 'Thirty days after planting is Figure 2, where the bar for A (22 cm) is taller than the bar for B (18 cm). Fertilizer B at 9 cm is the taller bar in Figure 1, which shows Day 10, not Day 30. Fertilizer B at 18 cm picks the shorter bar in the right figure.', partNumber: 3, partTitle: 'The Right Figure and Unfamiliar Figures' },
  { id: 'stg-ent-3b', question: `A stacked bar shows the minerals in a rock sample. The single bar runs from 0% to 100% and is split into three segments: quartz from 0% to 45%, feldspar from 45% to 80%, and mica from 80% to 100%.

What percent of the rock sample is feldspar?`, options: ['20%', '35%', '45%', '80%'], correctIndex: 1, explanation: 'A segment of a stacked bar is its top minus its bottom: 80 − 45 = 35%. Answering 80% reads the top of the feldspar segment, and 45% reads its bottom, which is the quartz value. The value 20% is the mica segment above it.', partNumber: 3, partTitle: 'The Right Figure and Unfamiliar Figures' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Reading Tables' },
    { partNumber: 2, partTitle: 'Reading Graphs' },
    { partNumber: 3, partTitle: 'The Right Figure and Unfamiliar Figures' },
  ]
}
