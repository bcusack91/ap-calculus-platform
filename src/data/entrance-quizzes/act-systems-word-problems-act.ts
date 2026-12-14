/**
 * Entrance Quiz — Systems & Linear Word Problems (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'swp-ent-1a', question: 'A taxi ride costs 3 dollars plus 2 dollars per mile. What is the cost, in dollars, of a 7-mile ride?', options: ['12', '17', '23', '35'], correctIndex: 1, explanation: 'The 3 dollars is paid once and the 2 dollars is paid for each mile: $3 + 2(7) = 17$. 35 adds the two amounts first and charges 5 dollars per mile. 23 swaps the roles, charging 3 dollars per mile plus a 2-dollar fee, and 12 adds the three numbers in the problem.', partNumber: 1, partTitle: 'Translating Words and One-Variable Problems' },
  { id: 'swp-ent-1b', question: 'The sum of three consecutive integers is 72. What is the largest of the three integers?', options: ['23', '24', '25', '26'], correctIndex: 2, explanation: 'Write the integers as $n$, $n + 1$ and $n + 2$: $3n + 3 = 72$, so $n = 23$ and the largest is 25. 23 and 24 are the smallest and middle integers. 26 comes from spacing the integers 2 apart, which is for consecutive even or odd integers.', partNumber: 1, partTitle: 'Translating Words and One-Variable Problems' },
  { id: 'swp-ent-2a', question: 'If $y = 2x$ and $x + y = 12$, what is the value of $x$?', options: ['$4$', '$6$', '$8$', '$12$'], correctIndex: 0, explanation: 'Substitute $2x$ for $y$: $x + 2x = 12$, so $3x = 12$ and $x = 4$. 8 is the value of $y$. 6 splits 12 evenly between $x$ and $y$, ignoring that $y$ is twice $x$, and 12 is the sum itself.', partNumber: 2, partTitle: 'Solving Systems of Two Equations' },
  { id: 'swp-ent-2b', question: 'If $x + y = 9$ and $x - y = 3$, what is the value of $y$?', options: ['$12$', '$6$', '$4.5$', '$3$'], correctIndex: 3, explanation: 'Add the equations: $2x = 12$, so $x = 6$, and then $6 + y = 9$ gives $y = 3$. 6 is the value of $x$ and 12 is the value of $2x$. 4.5 splits the sum of 9 evenly, which ignores the second equation.', partNumber: 2, partTitle: 'Solving Systems of Two Equations' },
  { id: 'swp-ent-3a', question: 'Pencils cost 1 dollar each and notebooks cost 4 dollars each. Kai buys 10 items in all and spends 22 dollars. How many notebooks does Kai buy?', options: ['3', '4', '5.5', '6'], correctIndex: 1, explanation: 'With $p + n = 10$ and $p + 4n = 22$, subtract the first equation from the second: $3n = 12$, so $n = 4$. Check: 6 pencils and 4 notebooks cost $6 + 16 = 22$ dollars. 6 is the number of pencils, and 5.5 divides 22 by 4 as if every item were a notebook.', partNumber: 3, partTitle: 'Word Problems with Two Unknowns' },
  { id: 'swp-ent-3b', question: 'Movie club A charges 10 dollars a month plus 2 dollars per movie. Movie club B charges 4 dollars a month plus 4 dollars per movie. For how many movies in a month do the two clubs cost the same?', options: ['7', '6', '3', '1'], correctIndex: 2, explanation: 'Set the costs equal: $10 + 2m = 4 + 4m$, so $6 = 2m$ and $m = 3$. At 3 movies both clubs cost 16 dollars. 1 divides the 6-dollar gap by 6, adding the two rates instead of subtracting them. 6 is the gap in monthly fees, and 7 adds the monthly fees and divides by 2.', partNumber: 3, partTitle: 'Word Problems with Two Unknowns' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Translating Words and One-Variable Problems' },
    { partNumber: 2, partTitle: 'Solving Systems of Two Equations' },
    { partNumber: 3, partTitle: 'Word Problems with Two Unknowns' },
  ]
}
