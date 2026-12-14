/**
 * Entrance Quiz: Science Math & Units (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'smu-ent-1a', question: 'The table gives the average mass of one seed from each of four plants.\n\n| Plant | Mass of one seed (mg) |\n|---|---|\n| Bean | 420 |\n| Pea | 250 |\n| Corn | 300 |\n| Squash | 150 |\n\nAccording to the table, what is the average mass of one bean seed, in grams?', options: ['0.42 g', '4.2 g', '42 g', '420,000 g'], correctIndex: 0, explanation: 'There are 1,000 mg in 1 g, and a gram is the bigger unit, so divide: 420 ÷ 1,000 = 0.42 g. Multiplying by 1,000 instead gives 420,000 g, which would be a seed heavier than a car. The values 4.2 g and 42 g divide by 100 or by 10, the factors for centi and not for milli.', partNumber: 1, partTitle: 'Units, Prefixes and Scientific Notation' },
  { id: 'smu-ent-1b', question: 'The table lists the wavelength of four kinds of electromagnetic waves.\n\n| Wave | Wavelength (m) |\n|---|---|\n| Red light | $7 \\times 10^{-7}$ |\n| Infrared | $1 \\times 10^{-5}$ |\n| Microwave | $1 \\times 10^{-2}$ |\n| X-ray | $1 \\times 10^{-10}$ |\n\nBased on the table, which wave has the shortest wavelength?', options: ['Red light', 'Infrared', 'Microwave', 'X-ray'], correctIndex: 3, explanation: 'Compare the exponents first: the lowest exponent, -10, belongs to the smallest value, so the X-ray is shortest. Microwave comes from thinking that -2 is the smallest because 2 is the smallest digit, but $10^{-2}$ is the largest value here. Red light has the largest front number, which matters only when the exponents are equal.', partNumber: 1, partTitle: 'Units, Prefixes and Scientific Notation' },
  { id: 'smu-ent-2a', question: 'In a plant-growth study, each tray was watered with a solution made by dissolving 10 g of fertilizer in 4 L of water. How much fertilizer should be dissolved in 10 L of water to make a solution of the same concentration?', options: ['16 g', '25 g', '40 g', '100 g'], correctIndex: 1, explanation: 'The solution has 10 g ÷ 4 L = 2.5 g per liter, so 10 L needs 2.5 × 10 = 25 g. The value 16 g adds 6 g because the water went up by 6 L, but a proportion scales by multiplying and not by adding. The value 40 g multiplies 10 g by 4 L, and 100 g multiplies 10 g by 10 L without finding the amount per liter.', partNumber: 2, partTitle: 'Ratios, Percents and Averages' },
  { id: 'smu-ent-2b', question: 'A tank held 80 tadpoles at the start of a study. At the end of the study, 60 of them had survived to become frogs. What percent of the tadpoles survived?', options: ['25%', '60%', '75%', '133%'], correctIndex: 2, explanation: 'Percent is part ÷ whole × 100: 60 ÷ 80 = 3 ÷ 4 = 75%. The value 60% reads the count of 60 as if it were out of 100. The value 25% is the share that did not survive (20 of 80), and 133% divides the whole by the part.', partNumber: 2, partTitle: 'Ratios, Percents and Averages' },
  { id: 'smu-ent-3a', question: 'A snail crawled along a meter stick. It was at the 10 cm mark 2 min after it started and at the 45 cm mark 7 min after it started. What was the average speed of the snail between those two readings?', options: ['5 cm/min', '6.4 cm/min', '7 cm/min', '35 cm/min'], correctIndex: 2, explanation: 'Speed is change in position ÷ change in time: (45 - 10) ÷ (7 - 2) = 35 ÷ 5 = 7 cm/min. The value 35 is the distance with no division by time. The values 5 and 6.4 each divide one reading by its own time (10 ÷ 2 and 45 ÷ 7) instead of using the change between the readings.', partNumber: 3, partTitle: 'Rates, Slope and Formulas' },
  { id: 'smu-ent-3b', question: 'A passage states that the net force on an object is $F = ma$, where $m$ is the mass in kilograms, $a$ is the acceleration in m/s², and $F$ is in newtons (N). What is the net force on a 5 kg cart that accelerates at 3 m/s²?', options: ['0.6 N', '1.7 N', '8 N', '15 N'], correctIndex: 3, explanation: 'Substitute into the formula: F = 5 × 3 = 15 N. The value 8 N adds the two numbers when the formula multiplies them. The values 1.7 N and 0.6 N divide one number by the other (5 ÷ 3 and 3 ÷ 5).', partNumber: 3, partTitle: 'Rates, Slope and Formulas' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Units, Prefixes and Scientific Notation' },
    { partNumber: 2, partTitle: 'Ratios, Percents and Averages' },
    { partNumber: 3, partTitle: 'Rates, Slope and Formulas' },
  ]
}
