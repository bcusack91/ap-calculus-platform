import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for `sat-linear-inequalities-graphs-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is the test-point method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Noah used $(0, 0)$ as his test point. Then he correctly shaded the side of the line without $(0, 0)$. What must he have gotten when he plugged it in?`,
        options: [r`A true statement, like $0 < 3$`, r`A value of $x$, like $x = 3$`, r`A false statement, like $0 > 3$`, r`A true equation, like $3 = 3$`],
        correctAnswer: 2,
        explanation: r`You shade the other side when the test point makes the inequality false, so he got something like $0 > 3$. A true statement would mean shading the side with $(0, 0)$. Plugging in both numbers leaves no $x$ to solve for, and it keeps the inequality sign.`,
      },
      {
        question: r`Ivy tests $(0, 0)$ in $y \ge x + 2$. Which line of her work is correct?`,
        options: [r`$0 \ge 2$ is false, so shade the other side`, r`$0 \ge 2$ is true, so shade the side of $(0, 0)$`, r`$0 \ge 2$ is false, so shade the side of $(0, 0)$`, r`$0 \ge 2$ is true, so shade the other side`],
        correctAnswer: 0,
        explanation: r`Plugging in 0 for both letters gives $0 \ge 2$, which is false because 0 is smaller than 2. A false result means $(0, 0)$ is not a solution, so shade the other side. Calling it true, or shading the side of a point that failed, is the mistake.`,
      },
    ],
  },
  [r`How do you check whether a point is in the solution region?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Lena can carry at most 10 items, so $x + y \le 10$ for $x$ books and $y$ pens. Which pair $(x, y)$ is in the solution region?`,
        options: [r`$(6, 7)$`, r`$(4, 5)$`, r`$(3, 8)$`, r`$(9, 2)$`],
        correctAnswer: 1,
        explanation: r`Plug each pair into $x + y \le 10$. For $(4, 5)$ you get $9 \le 10$, which is true. The pairs $(3, 8)$ and $(9, 2)$ both give 11 and $(6, 7)$ gives 13, and all of those are more than 10.`,
      },
      {
        question: r`Raj plugs the point $(1, 4)$ into $y > 2x + 5$ and gets $4 > 7$. What does this tell him about the point?`,
        options: [r`It is inside the solution region`, r`It is on the boundary line`, r`It is the only point that works`, r`It is outside the solution region`],
        correctAnswer: 3,
        explanation: r`The statement $4 > 7$ is false, so the point is not a solution and is outside the region. It would be inside only if the statement were true. It would be on the line only if the two sides were equal.`,
      },
    ],
  },
  [r`How is $x \ge 2$ graphed on the coordinate plane?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Think about the graph of $x \ge 3$. Which point is in the shaded part?`,
        options: [r`$(5, 0)$`, r`$(0, 5)$`, r`$(2, 9)$`, r`$(-3, 3)$`],
        correctAnswer: 0,
        explanation: r`Only the $x$ value matters here, and it must be 3 or more. The point $(5, 0)$ has $x = 5$, so it is to the right of the line. The others have $x$ values of 0, 2 and $-3$, which are too small, even though their $y$ values are 3 or more.`,
      },
      {
        question: r`Ella needs to graph $x \le 7$ on the coordinate plane. Which plan is right?`,
        options: [r`Solid vertical line, shade to the right`, r`Solid horizontal line, shade below`, r`Solid vertical line, shade to the left`, r`Dashed vertical line, shade to the left`],
        correctAnswer: 2,
        explanation: r`The line $x = 7$ is vertical, $\le$ makes it solid, and smaller $x$ values are to the left. Shading to the right shows $x \ge 7$. A horizontal line is for $y$, and a dashed line is for plain $<$.`,
      },
    ],
  },
  [r`What is a boundary line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The boundary line on a graph is $y = 3x - 2$. Which inequality could the graph show?`,
        options: [r`$y > 2x - 3$`, r`$y > 3x + 2$`, r`$y > -3x - 2$`, r`$y > 3x - 2$`],
        correctAnswer: 3,
        explanation: r`The boundary line comes from changing the inequality sign to an equals sign. Only $y > 3x - 2$ turns into $y = 3x - 2$. The others swap the 3 and the 2 or change the sign of one of the numbers.`,
      },
      {
        question: r`Which point is right on the boundary line for $y > x + 4$?`,
        options: [r`$(1, 6)$`, r`$(1, 5)$`, r`$(1, 4)$`, r`$(5, 1)$`],
        correctAnswer: 1,
        explanation: r`The boundary line is $y = x + 4$. When $x = 1$, $y = 1 + 4 = 5$, so $(1, 5)$ is on it. The point $(1, 6)$ is above the line, $(1, 4)$ is below it, and $(5, 1)$ has the numbers switched.`,
      },
    ],
  },
  [r`When do you draw a solid boundary line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The graph of $y \le 2x + 1$ has a solid line, and $(1, 3)$ is on that line. Is $(1, 3)$ a solution?`,
        options: [r`No, points on a solid line do not count`, r`Yes, points on a solid line count`, r`No, only points above the line count`, r`Yes, every point in the plane counts`],
        correctAnswer: 1,
        explanation: r`A solid line means the boundary points are solutions. Check: $3 \le 2 \times 1 + 1$ is $3 \le 3$, which is true. Points on the line fail only when it is dashed. The shading is below this line, so points above it do not count.`,
      },
      {
        question: r`A bag can hold at most 20 pounds, so $y \le 20$. Why is the line at 20 drawn solid?`,
        options: [r`Exactly 20 pounds is allowed`, r`Exactly 20 pounds is not allowed`, r`More than 20 pounds is allowed`, r`Less than 20 pounds is not allowed`],
        correctAnswer: 0,
        explanation: r`At most 20 means 20 or less, so 20 itself is allowed and the line is solid. If exactly 20 were not allowed, the line would be dashed. More than 20 breaks the rule, and less than 20 is fine.`,
      },
    ],
  },
  [r`When do you draw a dashed boundary line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A graph has a dashed line along $y = x + 3$ and is shaded above it. Which inequality does it show?`,
        options: [r`$y \ge x + 3$`, r`$y \le x + 3$`, r`$y > x + 3$`, r`$y < x + 3$`],
        correctAnswer: 2,
        explanation: r`A dashed line goes with plain $>$ or $<$, and shading above means $y$ is greater, so it is $y > x + 3$. The signs $\ge$ and $\le$ need a solid line. The sign $<$ would be shaded below.`,
      },
      {
        question: r`The point $(2, 5)$ is right on the dashed boundary line of an inequality. What is true about $(2, 5)$?`,
        options: [r`It is a solution of the inequality`, r`It is the only solution of the inequality`, r`It is a solution if shading is above`, r`It is not a solution of the inequality`],
        correctAnswer: 3,
        explanation: r`A dashed line means points on the line do not count, so $(2, 5)$ is not a solution. It would be a solution if the line were solid. Which side is shaded does not change what happens on the line.`,
      },
    ],
  },
  [r`For $y >$ something, do you shade above or below the line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ty graphs $y > x + 1$ and shades below the line. How should he fix his graph?`,
        options: [r`Shade only the line, since $y$ is greater`, r`Shade both sides, since $y$ can be anything`, r`Shade nothing, since $y$ is never greater`, r`Shade above the line, since $y$ is greater`],
        correctAnswer: 3,
        explanation: r`The sign $>$ says $y$ is greater than the line, and greater $y$ values are higher up, so he should shade above. Shading only the line would show $y = x + 1$. Shading both sides or nothing ignores the sign.`,
      },
      {
        question: r`A graph has a dashed line along $y = 2x$ and is shaded above it. Which sign belongs between $y$ and $2x$?`,
        options: [r`Less than, $<$`, r`Greater than, $>$`, r`Equal to, $=$`, r`At most, $\le$`],
        correctAnswer: 1,
        explanation: r`Shading above the line means the $y$ values are greater than $2x$, so the sign is $>$. The signs $<$ and $\le$ go with shading below. An equals sign gives only the line with no shading.`,
      },
    ],
  },
  [r`For $y <$ something, do you shade above or below the line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At $x = 4$, the boundary line of $y < 2x$ is at height 8. Which $y$ value at $x = 4$ is in the shaded region?`,
        options: [r`$8$`, r`$9$`, r`$6$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`For $y <$ you shade below the line, so $y$ must be less than 8, and 6 is. The value 8 is on the line, which does not count for plain $<$. The values 9 and 12 are above the line.`,
      },
      {
        question: r`Two graphs use the same line. One is $y < x + 3$ and the other is $y > x + 3$. How are they shaded?`,
        options: [r`The first is below, the second is above`, r`The first is above, the second is below`, r`Both are shaded below the line`, r`Both are shaded above the line`],
        correctAnswer: 0,
        explanation: r`The sign $<$ means smaller $y$ values, which are lower, so the first graph is shaded below. The sign $>$ means greater $y$ values, so the second is shaded above. Switching them mixes up the two signs, and opposite signs never share a side.`,
      },
    ],
  },
}
