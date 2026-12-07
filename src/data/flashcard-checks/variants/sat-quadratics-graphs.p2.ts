import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-quadratics-graphs`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How many times can a line intersect a parabola?`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many points lie on both the graph of $y = x^{2} + 2x + 5$ and the graph of $y = 6x + 1$?`,
        options: [r`$0$`, r`$1$`, r`$2$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Setting the two equal gives $x^{2} - 4x + 4 = 0$, whose discriminant is $16 - 16 = 0$, so the line is tangent and there is $1$ common point. The answer $0$ comes from the parabola's own discriminant, $4 - 20$, which is not the one that matters, $2$ assumes a line always cuts a parabola twice, and a line can never meet a parabola $4$ times.`,
      },
      {
        question: r`For what value of the constant $k$ does the graph of $y = 4x + k$ meet the graph of $y = x^{2} + 1$ at just one point?`,
        options: [r`$3$`, r`$-12$`, r`$-4$`, r`$-3$`],
        correctAnswer: 3,
        explanation: r`Set them equal: $x^{2} - 4x + (1 - k) = 0$. One point means the discriminant is $0$: $16 - 4(1 - k) = 12 + 4k = 0$, so $k = -3$. The value $3$ uses $c = 1 + k$, with the sign of $k$ wrong, $-12$ solves $12 + k = 0$ by dropping the factor of $4$, and $-4$ solves $16 + 4k = 0$ by leaving the $1$ out of $c$.`,
      },
      {
        question: r`To find where $y = x^{2} - 3x + 5$ meets $y = x + 2$, the two expressions are set equal and written in standard form. What is the discriminant $\Delta$ of that equation, and what does it show?`,
        options: [r`$\Delta = 4$, so $2$ points`, r`$\Delta = -11$, so $0$ points`, r`$\Delta = -24$, so $0$ points`, r`$\Delta = 4$, so $1$ point`],
        correctAnswer: 0,
        explanation: r`Subtracting gives $x^{2} - 4x + 3 = 0$, so $\Delta = 16 - 12 = 4$, which is positive and means $2$ intersection points. The value $-11$ is the discriminant of the parabola alone, $9 - 20$, and $-24$ comes from adding instead of subtracting to get $x^{2} - 2x + 7$. A positive discriminant never means just $1$ point; that needs $\Delta = 0$.`,
      },
      {
        question: r`Which of these lines has no point in common with the parabola $y = x^{2} + 1$?`,
        options: [r`$y = 2x$`, r`$y = 3x$`, r`$y = x$`, r`$y = -3x$`],
        correctAnswer: 2,
        explanation: r`For $y = x$, setting equal gives $x^{2} - x + 1 = 0$ with discriminant $1 - 4 = -3$, which is negative, so there is no intersection. For $y = 2x$ the discriminant is $4 - 4 = 0$, so that line touches once, and for $y = 3x$ and $y = -3x$ it is $9 - 4 = 5$, so each of those lines crosses twice.`,
      },
      {
        question: r`A fountain's water arc follows $y = -x^{2} + 4x$ and a straight support wire follows $y = x - 4$, drawn on the same axes. In how many places does the wire meet the arc's parabola?`,
        options: [r`$0$`, r`$1$`, r`$3$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Setting equal: $-x^{2} + 4x = x - 4$, so $x^{2} - 3x - 4 = 0$ and the discriminant is $9 + 16 = 25$, which is positive, so there are $2$ places. The answer $0$ comes from computing $9 - 16$ with the sign of $c$ wrong, $1$ would need a discriminant of exactly $0$, and a line cannot meet a parabola $3$ times.`,
      },
      {
        question: r`A line and a parabola are set equal, and the result simplifies to $x^{2} - 6x + 9 = 0$. What does this show about the two graphs?`,
        options: [
          r`The line touches the parabola at one point, where $x = 3$`,
          r`The line crosses the parabola at two points, $x = 3$ and $x = -3$`,
          r`The line misses the parabola, since the discriminant is $-72$`,
          r`The line crosses the parabola at two points, $x = 3$ and $x = 6$`,
        ],
        correctAnswer: 0,
        explanation: r`The discriminant is $36 - 36 = 0$ and the equation is $(x - 3)^{2} = 0$, so the graphs share exactly one point, at $x = 3$, and the line is tangent. The pair $3$ and $-3$ treats the equation as $x^{2} - 9 = 0$, the value $-72$ comes from $-36 - 36$, and the pair $3$ and $6$ reads roots off the coefficients instead of solving.`,
      },
    ],
  },
  [r`How do you solve a linear-quadratic system?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which pair of points gives every solution $(x, y)$ of the system $y = x^{2} - 2x - 3$ and $y = x + 1$?`,
        options: [r`$(-4, -3)$ and $(1, 2)$`, r`$(3, 0)$ and $(-1, 0)$`, r`$(4, 5)$ and $(-1, 0)$`, r`$(4, 0)$ and $(-1, 0)$`],
        correctAnswer: 2,
        explanation: r`Set equal: $x^{2} - 3x - 4 = 0$, so $(x - 4)(x + 1) = 0$ and $x = 4$ or $x = -1$. The line gives $y = 5$ and $y = 0$, so the points are $(4, 5)$ and $(-1, 0)$. The pair with $x = -4$ and $x = 1$ has the factor signs backwards, $(3, 0)$ and $(-1, 0)$ are the parabola's own zeros, and $(4, 0)$ never finds the $y$-value for $x = 4$.`,
      },
      {
        question: r`The graphs of $y = x^{2}$ and $y = 2x + 8$ meet at two points. What is the sum of the $y$-coordinates of those two points?`,
        options: [r`$2$`, r`$20$`, r`$16$`, r`$12$`],
        correctAnswer: 1,
        explanation: r`Set equal: $x^{2} - 2x - 8 = 0$, so $(x - 4)(x + 2) = 0$ and $x = 4$ or $x = -2$. Then $y = 16$ and $y = 4$, which add to $20$. The value $2$ adds the $x$-coordinates and stops before step 4, $16$ is only one of the two $y$-values, and $12$ subtracts the $y$-values instead of adding them.`,
      },
      {
        question: r`The system $y = 2x^{2} - 5x + 1$ and $y = x - 3$ has two solutions. Which point is the solution with the greater $x$-coordinate?`,
        options: [r`$(2, -1)$`, r`$(1, -2)$`, r`$(2, 1)$`, r`$(-2, -5)$`],
        correctAnswer: 0,
        explanation: r`Set equal: $2x^{2} - 6x + 4 = 0$, so $x^{2} - 3x + 2 = 0$ and $x = 1$ or $x = 2$. For $x = 2$ the line gives $y = 2 - 3 = -1$, so the point is $(2, -1)$. The point $(1, -2)$ is the other solution, $(2, 1)$ has the sign of $y$ wrong, and $(-2, -5)$ comes from factoring with the signs reversed.`,
      },
      {
        question: r`The line $y = -2x - 3$ is tangent to the parabola $y = x^{2} + 4x + 6$, so the system has exactly one solution $(x, y)$. What is the value of $y$?`,
        options: [r`$-3$`, r`$-9$`, r`$27$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Set equal: $x^{2} + 6x + 9 = 0$, so $(x + 3)^{2} = 0$ and $x = -3$. Then $y = -2(-3) - 3 = 3$. The answer $-3$ is the $x$-value, not $y$, while $-9$ and $27$ come from using $x = 3$ in the line and in the parabola.`,
      },
      {
        question: r`A ball launched from the origin follows $y = -x^{2} + 6x$, and a ramp follows the line $y = x$, with $x$ and $y$ in meters. At what point other than the origin does the ball's path meet the ramp?`,
        options: [r`$(6, 0)$`, r`$(5, 5)$`, r`$(3, 9)$`, r`$(5, 0)$`],
        correctAnswer: 1,
        explanation: r`Set equal: $-x^{2} + 6x = x$, so $x^{2} - 5x = 0$ and $x = 0$ or $x = 5$. On the line $y = x$, $x = 5$ gives $y = 5$, so the point is $(5, 5)$. The point $(6, 0)$ is where the parabola returns to the $x$-axis, $(3, 9)$ is its vertex, and $(5, 0)$ skips finding the $y$-value.`,
      },
      {
        question: r`Which of these points is a solution of the system $y = x^{2} - 4$ and $x + y = 2$?`,
        options: [r`$(3, -1)$`, r`$(-2, 0)$`, r`$(-3, 5)$`, r`$(2, 4)$`],
        correctAnswer: 2,
        explanation: r`Write the line as $y = 2 - x$ and set equal: $x^{2} + x - 6 = 0$, so $(x + 3)(x - 2) = 0$ and $x = -3$ or $x = 2$. For $x = -3$, $y = 2 - (-3) = 5$, giving $(-3, 5)$. The point $(3, -1)$ has the sign of the root wrong, $(-2, 0)$ is on the parabola but not on the line, and $(2, 4)$ pairs a correct $x$ with the wrong $y$, which should be $0$.`,
      },
    ],
  },
}
