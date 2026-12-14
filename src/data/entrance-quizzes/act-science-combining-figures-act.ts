/**
 * Entrance Quiz: Combining Data from Several Figures (ACT Science)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  {
    id: 'scf-ent-1a',
    question: `Table 1 gives the overnight low temperature at four mountain camps. Table 2 gives the time a camp stove took to boil 1 L of water at different air temperatures.

Table 1

| Camp | Overnight low (°C) |
|---|---|
| 1 | 12 |
| 2 | 6 |
| 3 | 0 |
| 4 | −6 |

Table 2

| Air temperature (°C) | Time to boil 1 L (min) |
|---|---|
| −6 | 6.1 |
| 0 | 5.3 |
| 6 | 4.6 |
| 12 | 4.0 |

Based on Tables 1 and 2, at Camp 2's overnight low the stove would boil 1 L of water in:`,
    options: ['4.0 min', '4.6 min', '5.3 min', '6.1 min'],
    correctIndex: 1,
    explanation: 'The bridge is air temperature. Table 1 gives Camp 2 a low of 6°C, and Table 2 gives 4.6 min at 6°C. The value 5.3 min comes from matching by position: Camp 2 is the second row of Table 1, but the second row of Table 2 is 0°C. The values 4.0 and 6.1 min belong to Camps 1 and 4.',
    partNumber: 1,
    partTitle: 'Bridging Two Figures',
  },
  {
    id: 'scf-ent-1b',
    question: `Table 1 gives the mean grain size of four sandstone samples. Table 2 gives the percent of each sample's volume that is open pore space.

Table 1

| Sample | Mean grain size (mm) |
|---|---|
| E | 0.3 |
| F | 1.2 |
| G | 0.6 |
| H | 0.1 |

Table 2

| Sample | Pore space (%) |
|---|---|
| H | 9 |
| G | 18 |
| E | 13 |
| F | 26 |

Based on Tables 1 and 2, the sample with the largest grains had a pore space of:`,
    options: ['9%', '13%', '18%', '26%'],
    correctIndex: 3,
    explanation: 'In Table 1 the largest grain size is 1.2 mm, Sample F. Matching by label, Table 2 gives Sample F a pore space of 26%. The value 18% comes from matching by position: F is the second row of Table 1, but the second row of Table 2 is Sample G. The value 9% belongs to Sample H, which has the smallest grains.',
    partNumber: 1,
    partTitle: 'Bridging Two Figures',
  },
  {
    id: 'scf-ent-2a',
    question: `Two springs were each stretched by hanging weights from them. The table shows how far each spring stretched.

| Weight (N) | Spring A stretch (cm) | Spring B stretch (cm) |
|---|---|---|
| 1 | 2 | 3 |
| 2 | 4 | 6 |
| 3 | 6 | 9 |
| 4 | 8 | 14 |

With a weight of 3 N, Spring B stretched how much farther than Spring A?`,
    options: ['1 cm', '2 cm', '3 cm', '6 cm'],
    correctIndex: 2,
    explanation: 'Subtract in the same row: at 3 N, Spring B stretched 9 cm and Spring A stretched 6 cm, a difference of 3 cm. The value 2 cm is the difference at 2 N, and 6 cm is the difference at 4 N. Answering 1 cm uses the 1 N row.',
    partNumber: 2,
    partTitle: 'Comparing and Ranking',
  },
  {
    id: 'scf-ent-2b',
    question: `The table gives the time four moons take to orbit their planet once.

| Moon | Orbital period (days) |
|---|---|
| W | 16 |
| X | 4 |
| Y | 42 |
| Z | 9 |

Which of the following lists the moons from shortest orbital period to longest?`,
    options: ['W, X, Y, Z', 'Y, W, Z, X', 'X, W, Z, Y', 'X, Z, W, Y'],
    correctIndex: 3,
    explanation: 'The periods in increasing order are 4, 9, 16 and 42 days, which is X, Z, W, Y. The list Y, W, Z, X is the same order reversed, longest first. The list W, X, Y, Z is only the order of the rows in the table, and X, W, Z, Y gets the two ends right but swaps the middle two.',
    partNumber: 2,
    partTitle: 'Comparing and Ranking',
  },
  {
    id: 'scf-ent-3a',
    question: `A health department tested the water at five beaches. The department considers water safe for swimming when its bacterial count is under 100 colonies per 100 mL.

| Beach | Bacterial count (colonies per 100 mL) |
|---|---|
| 1 | 40 |
| 2 | 130 |
| 3 | 95 |
| 4 | 100 |
| 5 | 210 |

Based on the passage and the table, at how many of the five beaches was the water safe for swimming?`,
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation: 'The cutoff is "under 100," so only counts of 40 and 95 qualify: 2 beaches. Answering 3 counts Beach 4, but a count of exactly 100 is not under 100. Answering 1 counts only Beach 1 and misses that 95 is also under the cutoff.',
    partNumber: 3,
    partTitle: 'Using the Passage Text with a Figure',
  },
  {
    id: 'scf-ent-3b',
    question: `A student placed 30 seeds in each of four dishes. Dishes 1 and 2 were kept in light, and Dishes 3 and 4 were kept in darkness. The table shows the number of seeds that had germinated after one week.

| Dish | Seeds germinated |
|---|---|
| 1 | 27 |
| 2 | 24 |
| 3 | 12 |
| 4 | 9 |

Based on the passage and the table, how many seeds in total germinated in the dishes kept in darkness?`,
    options: ['9', '21', '39', '51'],
    correctIndex: 1,
    explanation: 'The text says the dark dishes are Dishes 3 and 4, and the table gives 12 and 9 germinated seeds, a total of 21. The value 51 is the total for the two dishes kept in light. The value 39 is the number of seeds in the dark dishes that did not germinate (18 + 21), and 9 counts Dish 4 alone.',
    partNumber: 3,
    partTitle: 'Using the Passage Text with a Figure',
  },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Bridging Two Figures' },
    { partNumber: 2, partTitle: 'Comparing and Ranking' },
    { partNumber: 3, partTitle: 'Using the Passage Text with a Figure' },
  ]
}
