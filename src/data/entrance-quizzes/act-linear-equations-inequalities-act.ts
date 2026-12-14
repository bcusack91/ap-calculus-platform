/**
 * Entrance Quiz — Linear Equations & Inequalities (ACT)
 * 6 questions · 3 parts (2 per part)
 */

import type { EntranceQuizQuestion } from './moles-molar-mass'
import { shuffleArray } from '@/lib/shuffle-options'

const questions: EntranceQuizQuestion[] = [
  { id: 'lei-ent-1a', question: `If $5x - 8 = 2x + 13$, what is the value of $x$?`, options: [`$\\frac{5}{3}$`, `$3$`, `$7$`, `$21$`], correctIndex: 2, explanation: `Subtract $2x$ and add 8 on both sides: $3x = 21$, so $x = 7$. Adding $2x$ where it should be subtracted gives $7x = 21$ and 3. Subtracting 8 from 13 gives $3x = 5$ and $\\frac{5}{3}$, and 21 is $3x$, before the division.`, partNumber: 1, partTitle: 'Solving Linear Equations' },
  { id: 'lei-ent-1b', question: `If $\\frac{x}{2} + 3 = \\frac{x}{5} + 9$, what is the value of $x$?`, options: [`$2$`, `$20$`, `$40$`, `$60$`], correctIndex: 1, explanation: `Multiply every term by 10: $5x + 30 = 2x + 90$, so $3x = 60$ and $x = 20$. Multiplying only the fractions gives $5x + 3 = 2x + 9$ and 2. Adding 30 to 90 gives $3x = 120$ and 40, and 60 is $3x$, before the division.`, partNumber: 1, partTitle: 'Solving Linear Equations' },
  { id: 'lei-ent-2a', question: `If $3a + 2b = c$, which expression is equal to $b$?`, options: [`$\\frac{c - 3a}{2}$`, `$\\frac{c + 3a}{2}$`, `$\\frac{c}{2} - 3a$`, `$c - 3a - 2$`], correctIndex: 0, explanation: `Subtract $3a$: $2b = c - 3a$. Divide the whole right side by 2: $b = \\frac{c - 3a}{2}$. Dividing only the $c$ gives $\\frac{c}{2} - 3a$, and adding $3a$ moves it across without changing its sign. Subtracting 2 treats the multiplication $2b$ as an addition.`, partNumber: 2, partTitle: 'Formulas & Linear Inequalities' },
  { id: 'lei-ent-2b', question: `Which describes all solutions of $-4x + 3 \\ge 19$?`, options: [`$x \\le -5.5$`, `$x \\ge -4$`, `$x \\le 4$`, `$x \\le -4$`], correctIndex: 3, explanation: `Subtract 3: $-4x \\ge 16$. Dividing by $-4$ reverses the sign: $x \\le -4$. Check $x = -5$: $20 + 3 = 23 \\ge 19$ is true. Keeping $\\ge$ forgets the reversal, $x \\le 4$ loses the negative sign, and $-5.5$ comes from adding 3 to 19.`, partNumber: 2, partTitle: 'Formulas & Linear Inequalities' },
  { id: 'lei-ent-3a', question: `What are all solutions of $|x - 5| = 8$?`, options: [`$x = -3$ or $x = 13$`, `$x = -13$ or $x = 3$`, `$x = -13$ or $x = 13$`, `$x = 13$ only`], correctIndex: 0, explanation: `Split into two cases: $x - 5 = 8$ gives $x = 13$, and $x - 5 = -8$ gives $x = -3$. Stopping after the first case gives 13 only. The pair $-13$ and 3 solves $|x + 5| = 8$, and $-13$ and 13 just puts both signs on the first answer.`, partNumber: 3, partTitle: 'Absolute Value & Compound Inequalities' },
  { id: 'lei-ent-3b', question: `Which describes all solutions of $|x + 1| < 4$?`, options: [`$-3 < x < 5$`, `$x < -5$ or $x > 3$`, `$-5 < x < 3$`, `$x < 3$`], correctIndex: 2, explanation: `A "less than" absolute value means between: $-4 < x + 1 < 4$. Subtract 1 from all three parts: $-5 < x < 3$. Adding 1 gives $-3 < x < 5$, and the two outside pieces belong to $|x + 1| > 4$. $x < 3$ solves only one case and would allow $x = -10$, where $|-9| = 9$.`, partNumber: 3, partTitle: 'Absolute Value & Compound Inequalities' },
]

export function generateEntranceQuiz(): EntranceQuizQuestion[] {
  return shuffleArray(questions)
}

export function getEntranceQuizParts(): { partNumber: number; partTitle: string }[] {
  return [
    { partNumber: 1, partTitle: 'Solving Linear Equations' },
    { partNumber: 2, partTitle: 'Formulas & Linear Inequalities' },
    { partNumber: 3, partTitle: 'Absolute Value & Compound Inequalities' },
  ]
}
