/**
 * Entrance Quiz — Statistics & Data (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'std-ent-1a', question: 'What is the mean of 4, 9, 11, and 16?', options: ['9', '10', '12', '40'], correctIndex: 1, explanation: 'The sum is $4 + 9 + 11 + 16 = 40$, and $40 \\div 4 = 10$. The value 40 is the sum before dividing, and 12 is the range ($16 - 4$). The value 9 is one of the two middle values, not the mean.', partNumber: 1, partTitle: 'Mean, Median, Mode and Range' },
  { id: 'std-ent-1b', question: 'The mean of three numbers is 20. Two of the numbers are 14 and 25. What is the third number?', options: ['19.5', '20', '21', '39'], correctIndex: 2, explanation: 'The three numbers total $3 \\times 20 = 60$, and $60 - 14 - 25 = 21$. The value 39 is the sum of the two known numbers, and 19.5 is their mean. The value 20 repeats the mean of all three.', partNumber: 1, partTitle: 'Mean, Median, Mode and Range' },
  { id: 'std-ent-2a', question: 'A circle graph shows the grade levels of the 80 members of a club. The sector for seniors is 25% of the circle. How many members are seniors?', options: ['20', '25', '55', '90'], correctIndex: 0, explanation: 'A sector\'s count is its percent of the total: $0.25 \\times 80 = 20$. The value 25 is the percent, not a number of members, and 90 is the sector\'s central angle in degrees. The value 55 subtracts 25 from 80.', partNumber: 2, partTitle: 'Reading Graphs and Tables' },
  { id: 'std-ent-2b', question: 'The table shows the number of goals a team scored in each of its 10 games.\n\n| Goals in a game | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| Number of games | 2 | 5 | 2 | 1 |\n\nHow many goals did the team score in all 10 games?', options: ['6', '10', '12', '22'], correctIndex: 2, explanation: 'Multiply each number of goals by how many games had it: $0(2) + 1(5) + 2(2) + 3(1) = 12$. The value 6 adds the column labels $0 + 1 + 2 + 3$ as if each occurred once, and 10 is the number of games. The value 22 adds the 10 games to the 12 goals.', partNumber: 2, partTitle: 'Reading Graphs and Tables' },
  { id: 'std-ent-3a', question: 'A box plot has minimum 22, first quartile 30, median 37, third quartile 46, and maximum 60. What is the interquartile range?', options: ['7', '16', '23', '38'], correctIndex: 1, explanation: 'The interquartile range is $Q_3 - Q_1 = 46 - 30 = 16$. The value 38 is the range ($60 - 22$). The value 7 runs only from the first quartile to the median, and 23 runs from the median to the maximum.', partNumber: 3, partTitle: 'Spread, Box Plots and Scatterplots' },
  { id: 'std-ent-3b', question: 'The line of best fit for a scatterplot is $y = 4x + 15$. What value of $y$ does the line predict when $x = 5$?', options: ['20', '24', '35', '80'], correctIndex: 2, explanation: 'Substitute: $4(5) + 15 = 35$. The value 20 multiplies and then leaves out the 15, and 24 adds the three numbers 4, 15, and 5. The value 80 adds 5 and 15 before multiplying by 4.', partNumber: 3, partTitle: 'Spread, Box Plots and Scatterplots' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Mean, Median, Mode and Range' },
    { partNumber: 2, partTitle: 'Reading Graphs and Tables' },
    { partNumber: 3, partTitle: 'Spread, Box Plots and Scatterplots' },
  ]
}
