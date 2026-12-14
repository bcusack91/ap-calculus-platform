/**
 * Entrance Quiz: Experimental Design (ACT Science)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'sed-ent-1a', question: 'A student dropped a rubber ball onto a tile floor from heights of 50, 100, 150 and 200 cm and measured how high the ball bounced each time. What was the independent variable?', options: ['The bounce height', 'The drop height', 'The type of floor', 'The type of ball'], correctIndex: 1, explanation: 'The student picked the drop heights (50, 100, 150, 200 cm), so drop height is the independent variable. The bounce height was recorded in response, which makes it the dependent variable. The floor and the ball were the same in every trial, so they are controlled variables.', partNumber: 1, partTitle: 'Variables, Controls and Purpose' },
  { id: 'sed-ent-1b', question: 'In a test of a new fertilizer, 30 bean plants were given fertilizer dissolved in water and 30 similar bean plants were given the same volume of water alone. What is the purpose of the second group?', options: ['To serve as a baseline for comparison', 'To double the size of the sample', 'To act as the dependent variable', 'To test a second kind of fertilizer'], correctIndex: 0, explanation: 'The water-only plants are the control group: they show how much beans grow with no fertilizer, so the fertilizer\'s effect is the difference from them. They are not extra fertilized plants, so they do not enlarge the treated sample, and they received no fertilizer of any kind. The dependent variable is a measured result such as height, not a group of plants.', partNumber: 1, partTitle: 'Variables, Controls and Purpose' },
  { id: 'sed-ent-2a', question: 'A student compared two glues. Glue A was used to join two blocks of pine, and Glue B was used to join two blocks of oak. The student then measured the force needed to pull each pair of blocks apart. What is the main flaw in this design?', options: ['The force was measured with an instrument', 'The glue was changed between the two tests', 'The type of wood changed along with the glue', 'The blocks were pulled apart after the glue dried'], correctIndex: 2, explanation: 'Two things differed between the tests, the glue and the wood, so a difference in force could come from either one. The wood is a confounding variable. Changing the glue is the point of the test, not a flaw, and measuring force with an instrument after the glue dries is sound procedure.', partNumber: 2, partTitle: 'Procedures and Fair Tests' },
  { id: 'sed-ent-2b', question: 'Before weighing each powder sample, a student placed the empty weighing dish on an electronic balance and pressed the button that resets the reading to zero. What is the most likely reason for this step?', options: ['So that every sample would have the same mass', 'So that the dish would stay dry between samples', 'So that the balance would display mass in grams', 'So that the reading would show the sample alone'], correctIndex: 3, explanation: 'Zeroing the balance with the dish on it removes the dish\'s mass from the display, so the next reading is the mass of the powder alone. Skipping the step would add the dish\'s mass to every reading. Zeroing does not change how much powder is used, the units displayed, or whether the dish is dry.', partNumber: 2, partTitle: 'Procedures and Fair Tests' },
  { id: 'sed-ent-3a', question: 'A student timed one swing of a pendulum with a hand-held stopwatch, a single time, and recorded 1.9 s. Which change would most reduce the effect of the student\'s reaction time on the result?', options: ['Use a heavier pendulum bob', 'Repeat the timing and average the results', 'Use a longer pendulum string', 'Record the time to more decimal places'], correctIndex: 1, explanation: 'Reaction time is a random error: some timings run long and some short. Averaging several timings lets those errors partly cancel. A heavier bob or a longer string changes the pendulum being studied, not the quality of the timing, and writing more decimal places does not make a hand-timed value more accurate.', partNumber: 3, partTitle: 'Improving a Design, Error and Engineering' },
  { id: 'sed-ent-3b', question: 'A team is asked to design a reusable water bottle. The bottle must keep water below 10°C for at least 6 hours, and it may cost no more than 3 dollars to make. In engineering terms, "may cost no more than 3 dollars to make" is best described as:', options: ['a prototype.', 'a trade-off.', 'a constraint.', 'a control.'], correctIndex: 2, explanation: 'A constraint is a limit the design must stay within, such as a maximum cost, mass or size. A prototype is a test version of the bottle itself. A trade-off is a gain on one measure that costs another, and a control is the untreated baseline in an experiment, neither of which describes a cost limit.', partNumber: 3, partTitle: 'Improving a Design, Error and Engineering' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Variables, Controls and Purpose' },
    { partNumber: 2, partTitle: 'Procedures and Fair Tests' },
    { partNumber: 3, partTitle: 'Improving a Design, Error and Engineering' },
  ]
}
