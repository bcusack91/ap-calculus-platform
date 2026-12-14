/**
 * Entrance Quiz: Science Strategy & Pacing (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'sps-ent-1a',
    question: `Table 1 describes three rock samples of equal volume.

| Rock | Mass (g) | Volume (cm³) | Density (g/cm³) |
|---|---|---|---|
| Basalt | 90 | 30 | 3.0 |
| Granite | 81 | 30 | 2.7 |
| Pumice | 24 | 30 | 0.8 |

According to Table 1, what was the mass of the granite sample?`,
    options: [`2.7 g`, `30 g`, `81 g`, `90 g`],
    correctIndex: 2,
    explanation: `The stem names the row (granite) and the column (mass), and the cell where they cross is 81 g. 2.7 and 30 are in the granite row but in the density and volume columns. 90 g is in the mass column but belongs to basalt.`,
    partNumber: 1,
    partTitle: 'Questions First on Data Passages',
  },
  {
    id: 'sps-ent-1b',
    question: `A weather station recorded monthly averages for one town.

Table 1

| Month | Rainfall (cm) |
|---|---|
| April | 9 |
| July | 4 |
| October | 12 |

Table 2

| Month | Temperature (°C) |
|---|---|
| April | 12 |
| July | 24 |
| October | 9 |

What was the average temperature in October?`,
    options: [`4°C`, `9°C`, `12°C`, `24°C`],
    correctIndex: 1,
    explanation: `A temperature is asked for, and only Table 2 is in °C. Its October row reads 9°C. 12 is the October value in Table 1, which is rainfall in centimeters, and it is also the April temperature. 24°C is the July temperature, and 4 is the July rainfall.`,
    partNumber: 1,
    partTitle: 'Questions First on Data Passages',
  },
  {
    id: 'sps-ent-2a',
    question: `The dinoflagellate Noctiluca shows bioluminescence when the water around it is disturbed. Researchers stirred cultures of Noctiluca at different speeds and measured the light emitted.

| Stirring speed (rpm) | Light emitted (relative units) |
|---|---|
| 0 | 0 |
| 50 | 12 |
| 100 | 30 |
| 200 | 65 |

Which statement is supported by the table?`,
    options: [
      `Noctiluca emits light in order to startle predators.`,
      `Noctiluca emitted less light as stirring speed rose.`,
      `Noctiluca emitted the most light when stirred at 100 rpm.`,
      `Noctiluca emitted no light when the water was not stirred.`,
    ],
    correctIndex: 3,
    explanation: `Treat the long words as labels: something gave off light when stirred. The 0 rpm row shows 0 units of light, so no light was emitted in unstirred water. Why the organism emits light is never measured, so the predator choice needs an outside fact. The light column rises all the way down, and its largest value is at 200 rpm, not 100 rpm.`,
    partNumber: 2,
    partTitle: 'Strange Words and Opposing Views',
  },
  {
    id: 'sps-ent-2b',
    question: `A puddle in a parking lot dried up in 2 hours on Monday. A puddle of the same size in the same spot took 5 hours to dry on Tuesday.

Student 1: Monday was the warmer day. Warm water evaporates faster than cool water, so the puddle dried sooner.

Student 2: The temperature was nearly the same on both days. Monday was windy, and moving air carries water vapor away from the surface, so the puddle dried sooner.

According to Student 2, the puddle dried faster on Monday because Monday was:`,
    options: [`warmer.`, `windier.`, `sunnier.`, `less humid.`],
    correctIndex: 1,
    explanation: `Student 2's cause is wind: moving air carried the water vapor away. "Warmer" is Student 1's cause, and Student 2 says the temperature was nearly the same on both days. Sunshine and humidity are not mentioned by either student.`,
    partNumber: 2,
    partTitle: 'Strange Words and Opposing Views',
  },
  {
    id: 'sps-ent-3a',
    question: `Twenty seeds were planted at each depth in each of two soils.

| Planting depth (cm) | Seeds sprouted in sand | Seeds sprouted in clay |
|---|---|---|
| 1 | 18 | 14 |
| 2 | 15 | 10 |
| 4 | 9 | 4 |

Which statement is supported by the table?`,
    options: [
      `As depth increased, fewer seeds sprouted, and more sprouted in sand than in clay.`,
      `As depth increased, fewer seeds sprouted, and more sprouted in clay than in sand.`,
      `As depth increased, more seeds sprouted, and more sprouted in sand than in clay.`,
      `As depth increased, more seeds sprouted, and more sprouted in clay than in sand.`,
    ],
    correctIndex: 0,
    explanation: `Test the first half: both columns fall going down (18, 15, 9 and 14, 10, 4), so the two "more seeds sprouted" choices are out. Test the second half on one row: 18 in sand against 14 in clay, and sand leads in every row. The choice that favors clay has a true first half and a false second half.`,
    partNumber: 3,
    partTitle: 'Pace, Eliminate, Guess',
  },
  {
    id: 'sps-ent-3b',
    question: `Blocks of ice were left on a tray in a warm room.

| Mass of ice (g) | Time to melt completely (min) |
|---|---|
| 10 | 6 |
| 20 | 11 |
| 40 | 21 |

A 30 g block of ice in the same room would most likely have melted completely in about:`,
    options: [`9 min`, `16 min`, `21 min`, `26 min`],
    correctIndex: 1,
    explanation: `30 g lies between 20 g and 40 g, so the time lies between 11 min and 21 min, and only 16 min does. 9 min is less than the time for the smaller 20 g block. 21 min repeats the 40 g result, and 26 min is longer than the time for a block heavier than this one.`,
    partNumber: 3,
    partTitle: 'Pace, Eliminate, Guess',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Questions First on Data Passages' },
    { partNumber: 2, partTitle: 'Strange Words and Opposing Views' },
    { partNumber: 3, partTitle: 'Pace, Eliminate, Guess' },
  ]
}
