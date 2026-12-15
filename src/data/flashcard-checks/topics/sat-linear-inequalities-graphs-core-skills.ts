import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-inequalities-graphs-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the test-point method?`]: {
    question: r`Jay graphs $y < x + 3$. He plugs in the point $(0, 0)$ and gets $0 < 3$. What should he shade?`,
    options: [r`The side without $(0, 0)$ in it`, r`The side that has $(0, 0)$ in it`, r`Both sides of the line`, r`Only the line, not a side`],
    correctAnswer: 1,
    explanation: r`The statement $0 < 3$ is true, so $(0, 0)$ is a solution and its side gets shaded. You shade the other side only when the test comes out false. An inequality like this one is never both sides or just the line.`,
  },
  [r`How do you check whether a point is in the solution region?`]: {
    question: r`Gus graphs $y > 3x + 1$ and wonders if $(2, 9)$ belongs in the shaded part. What should he decide?`,
    options: [r`Yes, because $9 > 7$ is true`, r`No, because $9 > 7$ is false`, r`Yes, because $2 > 28$ is true`, r`No, because $2 > 28$ is false`],
    correctAnswer: 0,
    explanation: r`Plug in $x = 2$ and $y = 9$: the right side is $3 \times 2 + 1 = 7$, and $9 > 7$ is true, so the point is in the region. Calling $9 > 7$ false is a slip. Getting $2 > 28$ comes from switching $x$ and $y$.`,
  },
  [r`How is $x \ge 2$ graphed on the coordinate plane?`]: {
    question: r`A graph shows a solid vertical line at $x = 4$ with shading to the right. Which inequality is it?`,
    options: [r`$x \le 4$`, r`$y \ge 4$`, r`$x > 4$`, r`$x \ge 4$`],
    correctAnswer: 3,
    explanation: r`Points to the right have larger $x$ values, and a solid line means 4 counts, so it is $x \ge 4$. The graph of $x \le 4$ is shaded to the left. For $y \ge 4$ the line is horizontal, and for $x > 4$ it is dashed.`,
  },
  [r`What is a boundary line?`]: {
    question: r`Rosa is graphing $y < 2x + 7$. Which line should she draw first as the boundary?`,
    options: [r`$y = 2x - 7$`, r`$y = 7x + 2$`, r`$y = 2x + 7$`, r`$y = -2x + 7$`],
    correctAnswer: 2,
    explanation: r`To get the boundary line, change the inequality sign to an equals sign and keep everything else the same: $y = 2x + 7$. The other lines change the sign of the 7, swap the 2 and the 7, or change the sign of the 2.`,
  },
  [r`When do you draw a solid boundary line?`]: {
    question: r`Which of these inequalities is graphed with a solid boundary line?`,
    options: [r`$y < x + 1$`, r`$y > x + 1$`, r`$y \le x + 1$`, r`$y < x - 1$`],
    correctAnswer: 2,
    explanation: r`A solid line goes with $\ge$ or $\le$, where the line under the sign means the boundary points count. Only $y \le x + 1$ has that. The other three use plain $<$ or $>$, so their lines are dashed.`,
  },
  [r`When do you draw a dashed boundary line?`]: {
    question: r`To go on a ride you must be taller than 48 inches, so $y > 48$. How should the line at 48 be drawn on a graph?`,
    options: [r`Solid, since exactly 48 does count`, r`Dashed, since exactly 48 does count`, r`Solid, since exactly 48 does not count`, r`Dashed, since exactly 48 does not count`],
    correctAnswer: 3,
    explanation: r`Taller than 48 means 48 itself is not allowed, and a dashed line shows that the boundary does not count. A solid line would mean that exactly 48 inches is tall enough, which needs $\ge$.`,
  },
  [r`For $y >$ something, do you shade above or below the line?`]: {
    question: r`The line $y = x + 2$ goes through $(3, 5)$. Which point is in the shaded region of $y > x + 2$?`,
    options: [r`$(3, 8)$`, r`$(3, 5)$`, r`$(3, 2)$`, r`$(3, 0)$`],
    correctAnswer: 0,
    explanation: r`For $y >$ you shade above the line. At $x = 3$ the line is at height 5, and 8 is higher than 5, so $(3, 8)$ is shaded. The point $(3, 5)$ is on the line, and $(3, 2)$ and $(3, 0)$ are below it.`,
  },
  [r`For $y <$ something, do you shade above or below the line?`]: {
    question: r`Mia wants to spend less than 10 dollars. She draws the line $y = 10$ and graphs $y < 10$. Where should she shade?`,
    options: [r`Above the line, where $y$ is larger`, r`Below the line, where $y$ is smaller`, r`Below the line, where $y$ is larger`, r`Above the line, where $y$ is smaller`],
    correctAnswer: 1,
    explanation: r`Amounts less than 10 are lower on the graph, so she shades below the line. Above the line the $y$ values are larger than 10, which would mean spending too much. The $y$ values get smaller as you go down, not up.`,
  },
}
