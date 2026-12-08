import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-nonlinear-equations-functions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`'Line and parabola intersect at exactly one point' with an unknown constant`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graphs of $y = x^{2} + x + 11$ and $y = mx + 2$ have exactly one point in common, and $m$ is positive. What is the $y$-coordinate of that point?`,
        options: [r`$7$`, r`$23$`, r`$3$`, r`$17$`],
        correctAnswer: 1,
        explanation: r`One side: $x^{2} + (1 - m)x + 9 = 0$, so $(1 - m)^{2} = 36$ and $m = 7$ or $m = -5$. Taking $m = 7$ gives $x^{2} - 6x + 9 = 0$, so $x = 3$ and $y = 7(3) + 2 = 23$. The value $7$ is the slope, $3$ is the $x$-coordinate, and $17$ is the $y$-coordinate for the rejected $m = -5$.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = -x + c$ is tangent to the parabola $y = 2x^{2} + 3x + 5$, where $c$ is a constant. What is the $y$-coordinate of the point of tangency?`,
        options: [r`$3$`, r`$-1$`, r`$4$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`Setting them equal gives $2x^{2} + 4x + (5 - c) = 0$, and $16 - 8(5 - c) = 0$ gives $c = 3$. Then $2x^{2} + 4x + 2 = 0$, so $x = -1$ and $y = -(-1) + 3 = 4$. The value $3$ is the constant $c$, $-1$ is the $x$-coordinate, and $2$ comes from substituting $x = 1$ into the line.`,
      },
      {
        question: r`The line $y = 2x - 1$ touches the curve $y = x^{2} - 4x + k$ at a single point, where $k$ is a constant. What is the $y$-coordinate of that point?`,
        options: [r`$5$`, r`$8$`, r`$3$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`Collecting gives $x^{2} - 6x + (k + 1) = 0$. With one solution it is $x = \frac{6}{2} = 3$, so the line gives $y = 2(3) - 1 = 5$. The value $8$ is the constant $k$ (from $36 - 4(k + 1) = 0$), $3$ is the $x$-coordinate, and $9$ is $k + 1$, the constant term of the combined equation.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = mx + 13$, where $m$ is a negative constant, touches the parabola $y = -x^{2} + 4$ at exactly one point. What is the $y$-coordinate of that point?`,
        options: [r`$-6$`, r`$3$`, r`$13$`, r`$-5$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $x^{2} + mx + 9 = 0$, so $m^{2} = 36$ and the negative value is $m = -6$. Then $x^{2} - 6x + 9 = 0$ gives $x = 3$, and $y = -6(3) + 13 = -5$. The value $-6$ is the slope, $3$ is the $x$-coordinate, and $13$ is only the line's $y$-intercept.`,
      },
      {
        question: r`The graphs of $y = x^{2} + 8x + 20$ and $y = mx + 4$ meet at exactly one point, where $m$ is a positive constant. What is the $y$-coordinate of that point?`,
        options: [r`$16$`, r`$4$`, r`$68$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`One side: $x^{2} + (8 - m)x + 16 = 0$, so $(8 - m)^{2} = 64$ and $m = 16$ or $m = 0$; the positive value is $16$. Then $x^{2} - 8x + 16 = 0$ gives $x = 4$ and $y = 16(4) + 4 = 68$. The value $16$ is the slope, $4$ is the $x$-coordinate, and $64$ leaves off the line's constant.`,
      },
      {
        question: r`In the $xy$-plane, the parabola $y = ax^{2} + 3$, where $a$ is a constant, and the line $y = 4x + 1$ meet at exactly one point. What is the $x$-coordinate of that point?`,
        options: [r`$2$`, r`$5$`, r`$4$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`Collecting gives $ax^{2} - 4x + 2 = 0$, and $16 - 8a = 0$ gives $a = 2$. Then $2x^{2} - 4x + 2 = 0$, so $x = 1$. The value $2$ is the constant $a$, $5$ is the $y$-coordinate of the point, and $4$ comes from $16 - 4a = 0$, which leaves the $2$ out of $4ac$.`,
      },
    ],
  },
  [r`Line and parabola have NO points in common: least (or greatest) integer value of the constant`]: {
    kind: 'calc',
    more: [
      {
        question: r`The line $y = 4x + 7$ does not intersect the parabola $y = -x^{2} + 2x + c$ in the $xy$-plane, where $c$ is a constant. What is the greatest integer value of $c$?`,
        options: [r`$6$`, r`$5$`, r`$7$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Setting them equal and collecting gives $x^{2} + 2x + (7 - c) = 0$. No intersection needs $4 - 4(7 - c) < 0$, so $c < 6$ and the greatest integer is $5$. The value $6$ is the boundary, where the line is tangent. The value $7$ steps the wrong way past the boundary, and $-2$ leaves the line's $7$ out of the constant term.`,
      },
      {
        question: r`The system $y = 2x^{2} - 3x + c$ and $y = 5x - 1$ has two distinct real solutions, where $c$ is a constant. What is the greatest integer value of $c$?`,
        options: [r`$6$`, r`$7$`, r`$8$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`One side: $2x^{2} - 8x + (c + 1) = 0$. Two solutions need $64 - 8(c + 1) > 0$, so $c < 7$ and the greatest integer is $6$. At $c = 7$ the line is tangent and there is only one solution. The value $8$ steps the wrong way, and $14$ comes from $64 - 4(c + 1) > 0$, with the leading $2$ left out.`,
      },
      {
        question: r`The graphs of $y = 2x^{2} + k$ and $y = 4x + 1$ have no points in common, where $k$ is an integer with $0 \le k \le 10$. How many values of $k$ are possible?`,
        options: [r`$8$`, r`$7$`, r`$6$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`One side: $2x^{2} - 4x + (k - 1) = 0$, and $16 - 8(k - 1) < 0$ gives $k > 3$. The integers $4$ through $10$ number $10 - 4 + 1 = 7$. Counting $8$ includes $k = 3$, where the line is tangent. The count $6$ forgets the $+1$, and $4$ counts the values $0$ through $3$, the wrong side of the boundary.`,
      },
      {
        question: r`The line $y = mx$ never meets the curve $y = x^{2} + 9$, and $m$ is an integer. How many values of $m$ are possible?`,
        options: [r`$13$`, r`$5$`, r`$11$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`One side: $x^{2} - mx + 9 = 0$, and $m^{2} - 36 < 0$ gives $-6 < m < 6$. The integers $-5$ through $5$ number $11$. Counting $13$ includes $m = 6$ and $m = -6$, where the line is tangent. The count $5$ uses only the positive values and $6$ uses only $0$ through $5$.`,
      },
      {
        question: r`The outline of an arch is $y = -x^{2} + 8x$, with $x$ and $y$ in meters. A straight cable runs along the line $y = 2x + b$, where $b$ is an integer, and does not touch the arch anywhere. What is the least possible value of $b$?`,
        options: [r`$10$`, r`$9$`, r`$8$`, r`$17$`],
        correctAnswer: 0,
        explanation: r`Setting them equal gives $x^{2} - 6x + b = 0$, and no contact needs $36 - 4b < 0$, so $b > 9$ and the least integer is $10$. At $b = 9$ the cable is tangent, which is a touch. The value $8$ steps the wrong way, and $17$ comes from leaving the cable's $2x$ out, which gives $64 - 4b < 0$.`,
      },
      {
        question: r`The line $y = 4x + 1$ lies entirely below the parabola $y = x^{2} + x + c$, so the two never cross, where $c$ is a constant. What is the least integer value of $c$?`,
        options: [r`$3$`, r`$13$`, r`$11$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`One side: $x^{2} - 3x + (c - 1) = 0$. Never crossing needs $9 - 4(c - 1) < 0$, so $c > \frac{13}{4} = 3.25$ and the least integer is $4$. The value $3$ rounds $3.25$ down, to a value where the graphs still cross. The value $13$ is the numerator before dividing by $4$, and $11$ comes from $c - 1 > 9$, with the division by $4$ skipped.`,
      },
    ],
  },
  [r`Parabola given as $y = a(x - h)^{2} + k$ with $a$ unknown, a point on it, and a tangent line with an unknown constant`]: {
    kind: 'calc',
    more: [
      {
        question: r`The vertex of a parabola is $(-1, -2)$, and the parabola also contains the point $(1, 2)$. The line $y = -2x + b$ is tangent to the parabola. What is the value of $b$?`,
        options: [r`$-5$`, r`$1$`, r`$-2$`, r`$-1$`],
        correctAnswer: 0,
        explanation: r`The vertex gives $y = a(x + 1)^{2} - 2$, and the point gives $2 = 4a - 2$, so $a = 1$ and $y = x^{2} + 2x - 1$. Tangency: $x^{2} + 4x - (1 + b) = 0$ needs $16 + 4(1 + b) = 0$, so $b = -5$. The value $1$ is $a$. The tangent point is $(-2, -1)$, and both of its coordinates are among the wrong answers.`,
      },
      {
        question: r`A parabola has equation $y = a(x - 3)^{2} - 4$ and contains the point $(4, -2)$. For what value of $b$ does the line $y = -4x + b$ touch the parabola at exactly one point?`,
        options: [r`$2$`, r`$-2$`, r`$6$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`From the point, $-2 = a - 4$, so $a = 2$ and $y = 2x^{2} - 12x + 14$. Tangency: $2x^{2} - 8x + (14 - b) = 0$ needs $64 - 8(14 - b) = 0$, so $14 - b = 8$ and $b = 6$. The value $2$ is $a$ (and the tangent point's $x$-coordinate), $-2$ is its $y$-coordinate, and $14$ is the parabola's constant term.`,
      },
      {
        question: r`The graph of $y = a(x - 1)^{2} + 3$ contains the point $(2, 4)$. A line through the origin with positive slope $m$ is tangent to this graph. What is the value of $m$?`,
        options: [r`$-6$`, r`$1$`, r`$4$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`From the point, $4 = a + 3$, so $a = 1$ and $y = x^{2} - 2x + 4$. The line is $y = mx$, and tangency means $x^{2} - (2 + m)x + 4 = 0$ needs $(2 + m)^{2} = 16$, so $m = 2$ or $m = -6$, and the positive value is $2$. The value $-6$ is the rejected slope, $1$ is $a$, and $4$ is the $y$-coordinate of the tangent point $(2, 4)$.`,
      },
      {
        question: r`The function $g(x) = a(x + 2)^{2} + 1$ has $g(0) = 3$. If the line $y = 4x + b$ meets the graph of $y = g(x)$ at a single point, what is the value of $b$?`,
        options: [r`$0.5$`, r`$1$`, r`$2$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`From $g(0) = 3$, $3 = 4a + 1$, so $a = 0.5$ and $y = 0.5x^{2} + 2x + 3$. Tangency: $0.5x^{2} - 2x + (3 - b) = 0$ needs $4 - 2(3 - b) = 0$, so $b = 1$. The value $0.5$ is $a$. The tangent point is $(2, 9)$, and its two coordinates are the other wrong answers.`,
      },
      {
        question: r`The outline of a bridge arch is $y = a(x - 3)^{2} + 9$, with $x$ and $y$ in meters, and the arch passes through the origin. A straight brace along the line $y = 2x + b$ touches the arch at exactly one point. What is the value of $b$?`,
        options: [r`$-1$`, r`$2$`, r`$4$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`At the origin, $0 = 9a + 9$, so $a = -1$ and $y = -x^{2} + 6x$. Setting equal gives $x^{2} - 4x + b = 0$, and $16 - 4b = 0$ gives $b = 4$. The value $-1$ is $a$. The brace touches the arch at $(2, 8)$, and those two coordinates are the other wrong answers.`,
      },
      {
        question: r`The lowest point of a parabola is $(-1, -6)$, and its $y$-intercept is $-4$. The line $y = -4x + b$ is tangent to the parabola. What is the value of $b$?`,
        options: [r`$2$`, r`$-2$`, r`$-4$`, r`$-12$`],
        correctAnswer: 3,
        explanation: r`The vertex gives $y = a(x + 1)^{2} - 6$, and the $y$-intercept gives $-4 = a - 6$, so $a = 2$ and $y = 2x^{2} + 4x - 4$. Tangency: $2x^{2} + 8x - (4 + b) = 0$ needs $64 + 8(4 + b) = 0$, so $b = -12$. The value $2$ is $a$. The tangent point is $(-2, -4)$, and its two coordinates are the other wrong answers.`,
      },
    ],
  },
  [r`Asked for the sum of $y$-coordinates of line-parabola intersections`]: {
    kind: 'calc',
    more: [
      {
        question: r`The solutions of the system $y = x^{2} + 3x - 1$ and $y = -x + 6$ are $(x_1, y_1)$ and $(x_2, y_2)$. What is $y_1 + y_2$?`,
        options: [r`$16$`, r`$-4$`, r`$10$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`Setting them equal gives $x^{2} + 4x - 7 = 0$, whose solutions sum to $-4$. Each $y$ is $-x + 6$, so the sum is $-(-4) + 12 = 16$. The value $-4$ is the sum of the $x$-coordinates, $10$ adds the $6$ only once, and $8$ uses $-4 + 12$, losing the line's negative slope.`,
      },
      {
        question: r`A line with equation $y = x + 4$ cuts the parabola $y = 2x^{2} - 5x + 1$ at points $P$ and $Q$. What is the sum of the $y$-coordinates of $P$ and $Q$?`,
        options: [r`$3$`, r`$11$`, r`$7$`, r`$14$`],
        correctAnswer: 1,
        explanation: r`Setting them equal gives $2x^{2} - 6x - 3 = 0$, whose solutions sum to $\frac{6}{2} = 3$. Each $y$ is $x + 4$, so the sum is $3 + 8 = 11$. The value $3$ is the sum of the $x$-coordinates, $7$ adds the $4$ only once, and $14$ takes the $x$-sum as $6$ by not dividing by the leading coefficient.`,
      },
      {
        question: r`The line $y = 3x - 2$ crosses the parabola $y = x^{2} - x - 5$ at two points in the $xy$-plane. What is the sum of the $y$-coordinates of those points?`,
        options: [r`$4$`, r`$10$`, r`$8$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Setting them equal gives $x^{2} - 4x - 3 = 0$, whose solutions sum to $4$. Each $y$ is $3x - 2$, so the sum is $3(4) - 2 - 2 = 8$. The value $4$ is the sum of the $x$-coordinates, $10$ subtracts the $2$ only once, and $12$ does not subtract it at all.`,
      },
      {
        question: r`A stream of water follows the path $y = -x^{2} + 7x + 1$ and a ramp lies along the line $y = x + 3$, where $x$ and $y$ are in feet. The water path and the ramp meet at two points. What is the sum of the heights $y$, in feet, of those two points?`,
        options: [r`$6$`, r`$9$`, r`$2$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`Setting them equal gives $x^{2} - 6x + 2 = 0$, whose solutions sum to $6$. Each height is $x + 3$, so the heights sum to $6 + 3 + 3 = 12$. The value $6$ is the sum of the $x$-coordinates, $9$ adds the $3$ only once, and $2$ is the product of the $x$-coordinates.`,
      },
      {
        question: r`In the $xy$-plane, the line $y = 6x - 4$ intersects the parabola $y = x^{2} - 9$ at two points. What is the $y$-coordinate of the midpoint of the segment joining those points?`,
        options: [r`$3$`, r`$14$`, r`$28$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`Setting them equal gives $x^{2} - 6x - 5 = 0$, whose solutions sum to $6$, so the $y$-values sum to $6(6) - 4 - 4 = 28$ and their average is $14$. The value $28$ is the sum, not the midpoint's coordinate. The value $3$ is the midpoint's $x$-coordinate and $6$ is the sum of the $x$-coordinates.`,
      },
      {
        question: r`The line $y = -2x + 5$ and the curve $y = x^{2} + 4x - 2$ share two points. If the $y$-coordinates of those points are added, what is the result?`,
        options: [r`$22$`, r`$-6$`, r`$17$`, r`$-2$`],
        correctAnswer: 0,
        explanation: r`Setting them equal gives $x^{2} + 6x - 7 = 0$, whose solutions sum to $-6$. Each $y$ is $-2x + 5$, so the sum is $-2(-6) + 10 = 22$ (the points are $(-7, 19)$ and $(1, 3)$). The value $-6$ is the sum of the $x$-coordinates, $17$ adds the $5$ only once, and $-2$ uses $-12 + 10$.`,
      },
    ],
  },
  [r`Horizontal line $y = k$ cuts a parabola at two points a given distance apart`]: {
    kind: 'calc',
    more: [
      {
        question: r`The parabola $y = x^{2} + 2x - 5$ has two points with the same $y$-coordinate $k$, and the distance between them is $6$. What is the value of $k$?`,
        options: [r`$-6$`, r`$2$`, r`$30$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The axis of symmetry is $x = -1$, so the points are at $x = -4$ and $x = 2$, and $k = 2^{2} + 2(2) - 5 = 3$. The value $-6$ is the vertex's $y$-value, where there is only one point. The value $2$ is an $x$-coordinate, and $30$ steps the full $6$ units from the axis, to $x = 5$.`,
      },
      {
        question: r`The line $y = k$ cuts the parabola $y = -x^{2} + 4x + 7$ at points $A$ and $B$, and $AB = 10$. What is the value of $k$?`,
        options: [r`$11$`, r`$-14$`, r`$7$`, r`$-3$`],
        correctAnswer: 1,
        explanation: r`The axis of symmetry is $x = 2$, so the points are at $x = -3$ and $x = 7$, and $k = -49 + 28 + 7 = -14$. The value $11$ is the vertex's $y$-value, where the line touches at only one point. The values $7$ and $-3$ are the $x$-coordinates of the two points.`,
      },
      {
        question: r`The line $y = 12$ cuts the parabola $y = x^{2} - 4x$ at two points. What is the distance between those points?`,
        options: [r`$4$`, r`$6$`, r`$8$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`Solving $x^{2} - 4x - 12 = 0$ gives $x = 6$ and $x = -2$, which are $8$ units apart. The value $4$ is the distance from the axis of symmetry to each point, only half the gap. The value $6$ is one of the $x$-coordinates, and $2$ is the axis of symmetry itself.`,
      },
      {
        question: r`For the function $f(x) = 2x^{2} - 4x - 1$, there are two values of $x$ with $f(x) = k$, and those two values differ by $4$. What is the value of $k$?`,
        options: [r`$5$`, r`$-3$`, r`$3$`, r`$29$`],
        correctAnswer: 0,
        explanation: r`The axis of symmetry is $x = \frac{4}{4} = 1$, so the two values are $x = -1$ and $x = 3$, and $k = 2(9) - 12 - 1 = 5$. The value $-3$ is the vertex's $y$-value. The value $3$ is an $x$-coordinate, and $29$ steps the full $4$ units from the axis, to $x = 5$.`,
      },
      {
        question: r`The height of a hanging cable is $y = x^{2} - 12x + 40$, where $x$ is the horizontal distance from a tower and both are in meters. A level walkway meets the cable at two points that are $6$ meters apart. What is the height of the walkway, in meters?`,
        options: [r`$4$`, r`$9$`, r`$13$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`The axis of symmetry is $x = 6$, so the points are at $x = 3$ and $x = 9$, and the height is $9 - 36 + 40 = 13$. The value $4$ is the cable's lowest height, at the vertex. The value $9$ is an $x$-coordinate, and $40$ steps the full $6$ meters from the axis, to $x = 0$.`,
      },
      {
        question: r`The line $y = k$ cuts the parabola $y = x^{2} + 8x + 1$ at two points that are $12$ units apart. What is the greater of the two $x$-coordinates?`,
        options: [r`$2$`, r`$-4$`, r`$8$`, r`$21$`],
        correctAnswer: 0,
        explanation: r`The axis of symmetry is $x = -4$, and each point is $6$ units from it, so the right-hand point is at $x = -4 + 6 = 2$. The value $-4$ is the axis itself. The value $8$ steps the full $12$ units from the axis, and $21$ is $k$, the height of the line, since $2^{2} + 8(2) + 1 = 21$.`,
      },
    ],
  },
  [r`Radical equation $\sqrt{\text{expression}} = x - c$ solved by squaring`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $\sqrt{3x + 1} = x - 3$, what is the value of $\sqrt{3x + 1}$?`,
        options: [r`$8$`, r`$5$`, r`$2$`, r`$25$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $3x + 1 = x^{2} - 6x + 9$, so $x^{2} - 9x + 8 = 0$ and $x = 1$ or $x = 8$. At $x = 1$ the right side is $-2$, so it is rejected, and at $x = 8$, $\sqrt{25} = 5 = 8 - 3$. The value $8$ is the solution $x$, $2$ is the radical at the rejected candidate, and $25$ is the expression under the radical.`,
      },
      {
        question: r`What is the sum of all solutions of the equation $\sqrt{2x + 12} = x + 6$?`,
        options: [r`$-4$`, r`$-6$`, r`$10$`, r`$-10$`],
        correctAnswer: 3,
        explanation: r`Squaring gives $2x + 12 = x^{2} + 12x + 36$, so $x^{2} + 10x + 24 = 0$ and $x = -4$ or $x = -6$. Test the other side: $x + 6$ is $2$ and $0$, never negative, and $\sqrt{4} = 2$ and $\sqrt{0} = 0$ both check, so the sum is $-10$. The values $-4$ and $-6$ each reject one candidate just for being negative, and $10$ loses the sign.`,
      },
      {
        question: r`The side length of a growing crystal, in millimeters, after $d$ days is $s = \sqrt{5d + 6}$. On one day, the side length in millimeters is exactly $6$ less than the number of days. What is the side length, in millimeters, on that day?`,
        options: [r`$15$`, r`$4$`, r`$9$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`Solve $\sqrt{5d + 6} = d - 6$: squaring gives $d^{2} - 17d + 30 = 0$, so $d = 2$ or $d = 15$. At $d = 2$ the right side is $-4$, so it is rejected, and at $d = 15$, $\sqrt{81} = 9 = 15 - 6$. The value $15$ is the day, $4$ is the side length on the rejected day, and $17$ is the sum of the two candidates.`,
      },
      {
        question: r`Which number satisfies $\sqrt{x + 3} = x - 9$?`,
        options: [r`$6$`, r`$13$`, r`$19$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $x + 3 = x^{2} - 18x + 81$, so $x^{2} - 19x + 78 = 0$ and $x = 6$ or $x = 13$. A solution needs $x \ge 9$, so $6$ is rejected (the right side would be $-3$), and $13$ checks: $\sqrt{16} = 4$. The value $19$ is the sum of the candidates and $4$ is the value of the radical, not of $x$.`,
      },
      {
        question: r`If $x$ satisfies $\sqrt{4x + 9} = x - 3$, what is the value of $x + \sqrt{4x + 9}$?`,
        options: [r`$17$`, r`$3$`, r`$10$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Squaring gives $4x + 9 = x^{2} - 6x + 9$, so $x^{2} - 10x = 0$ and $x = 0$ or $x = 10$. At $x = 0$ the right side is $-3$, so it is rejected, and at $x = 10$, $\sqrt{49} = 7 = 10 - 3$, so the value is $10 + 7 = 17$. The value $3$ is built from the rejected $0$, $10$ is $x$ alone, and $7$ is the radical alone.`,
      },
      {
        question: r`What is the value of $4x$ for the solution of $\sqrt{x + 7} = x + 1$?`,
        options: [r`$-12$`, r`$2$`, r`$-4$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`Squaring gives $x + 7 = x^{2} + 2x + 1$, so $x^{2} + x - 6 = 0$ and $x = 2$ or $x = -3$. At $x = -3$ the right side is $-2$, so it is rejected, and at $x = 2$, $\sqrt{9} = 3 = 2 + 1$. Then $4(2) = 8$. The value $-12$ is built from the rejected $-3$, $2$ is the solution itself, and $-4$ uses the sum of both candidates.`,
      },
    ],
  },
  [r`Belief that squaring both sides can LOSE solutions`]: {
    kind: 'concept',
    more: [
      {
        question: r`After correctly squaring both sides of a radical equation, a student gets a quadratic whose solutions are $1$ and $7$. Before checking anything, what can be said about the solutions of the original equation?`,
        options: [r`Every solution is $1$ or $7$, though either of them might fail the check.`, r`Both $1$ and $7$ are solutions, and there may be others besides them.`, r`Both $1$ and $7$ are solutions, because squaring never changes anything.`, r`Exactly one of them is a solution, and it is always the larger value.`],
        correctAnswer: 0,
        explanation: r`Squaring cannot lose a true solution, so nothing outside $1$ and $7$ can solve the original equation. Squaring can add false candidates, so each of the two still has to be checked: both, one or neither may survive. It is not always the larger candidate that survives, and nothing forces exactly one to fail.`,
      },
      {
        question: r`A radical equation has exactly two solutions. A student squares both sides correctly and solves the quadratic equation that results. How many distinct solutions does that quadratic have?`,
        options: [r`One or two, since squaring can remove a true solution.`, r`Zero or one, since squaring removes negative solutions.`, r`Exactly two, since squaring never removes a true solution.`, r`Exactly one, since squaring merges the two solutions.`],
        correctAnswer: 2,
        explanation: r`Both solutions of the original equation must also solve the squared equation, and a quadratic has at most two solutions, so it has exactly those two. Squaring never removes or merges true solutions, whatever their signs. Its only risk runs the other way: it can introduce candidates that fail the original equation.`,
      },
    ],
  },
  [r`A coefficient sits in front of the radical, as in $3\sqrt{x + 1} = x + 3$: what does squaring do to it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the sum of all solutions of the equation $3\sqrt{x - 1} = x + 1$?`,
        options: [r`$2$`, r`$5$`, r`$3$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Squaring gives $9(x - 1) = x^{2} + 2x + 1$, so $x^{2} - 7x + 10 = 0$ and $x = 2$ or $x = 5$. Both check: $3\sqrt{1} = 3$ and $3\sqrt{4} = 6$, so the sum is $7$. The values $2$ and $5$ each keep only one of the two valid solutions, and $3$ is the value of each side at $x = 2$.`,
      },
      {
        question: r`If $2\sqrt{x + 5} = x + 2$, what is the value of $\sqrt{x + 5}$?`,
        options: [r`$1$`, r`$3$`, r`$4$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $4(x + 5) = x^{2} + 4x + 4$, so $x^{2} = 16$ and $x = 4$ or $x = -4$. At $x = -4$ the right side is $-2$, so it is rejected, and at $x = 4$, $2\sqrt{9} = 6 = 4 + 2$, so the radical is $3$. The value $1$ is the radical at the rejected candidate, $4$ is $x$, and $9$ is the expression under the radical.`,
      },
      {
        question: r`Which equation results from squaring both sides of $5\sqrt{x - 2} = x + 4$?`,
        options: [r`$25(x - 2) = x^{2} + 8x + 16$`, r`$5(x - 2) = x^{2} + 8x + 16$`, r`$25(x - 2) = x^{2} + 16$`, r`$5(x - 2) = x^{2} + 16$`],
        correctAnswer: 0,
        explanation: r`The left side is a product, so its square is $5^{2}$ times $(\sqrt{x - 2})^{2}$, which is $25(x - 2)$, and the right side is $(x + 4)^{2} = x^{2} + 8x + 16$. Keeping a $5$ on the left leaves the coefficient unsquared. Writing $x^{2} + 16$ on the right drops the middle term of the binomial square.`,
      },
      {
        question: r`A drone's distance from its base, in meters, $t$ seconds after it takes off is $3\sqrt{t + 4}$. At one time after takeoff, this distance is equal to $t + 4$ meters. What is the drone's distance from its base, in meters, at that time?`,
        options: [r`$5$`, r`$3$`, r`$12$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`Squaring $3\sqrt{t + 4} = t + 4$ gives $9(t + 4) = (t + 4)^{2}$. After takeoff $t + 4$ is not $0$, so $t + 4 = 9$ and $t = 5$; the distance is $3\sqrt{9} = 9$. The value $5$ is the time, $3$ is the radical alone, and $12$ multiplies the coefficient $3$ by the $4$ under the radical.`,
      },
      {
        question: r`What is the value of $x + 1$ for the solution of $2\sqrt{x} = x - 3$?`,
        options: [r`$2$`, r`$10$`, r`$9$`, r`$11$`],
        correctAnswer: 1,
        explanation: r`Squaring gives $4x = x^{2} - 6x + 9$, so $x^{2} - 10x + 9 = 0$ and $x = 1$ or $x = 9$. At $x = 1$ the right side is $-2$, so it is rejected, and $9$ checks: $2\sqrt{9} = 6$. Then $9 + 1 = 10$. The value $2$ is built from the rejected $1$, $9$ is the solution itself, and $11$ uses the sum of both candidates.`,
      },
      {
        question: r`Which number satisfies $3\sqrt{2x + 1} = x + 5$?`,
        options: [r`$3$`, r`$8$`, r`$4$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`Squaring gives $9(2x + 1) = x^{2} + 10x + 25$, so $x^{2} - 8x + 16 = 0$ and $x = 4$, which checks: $3\sqrt{9} = 9$. The value $3$ is the radical, not $x$. The value $8$ forgets to halve the middle coefficient, and $16$ is the constant term of the squared equation.`,
      },
    ],
  },
  [r`Equation with two radicals, such as $\sqrt{x + 7} - \sqrt{x} = 1$: first move`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which number satisfies $\sqrt{x + 15} - \sqrt{x} = 1$?`,
        options: [r`$49$`, r`$7$`, r`$8$`, r`$64$`],
        correctAnswer: 0,
        explanation: r`Isolate and square: $\sqrt{x + 15} = 1 + \sqrt{x}$ gives $x + 15 = 1 + 2\sqrt{x} + x$, so $\sqrt{x} = 7$ and $x = 49$. Check: $\sqrt{64} - \sqrt{49} = 1$. The value $7$ is $\sqrt{x}$, $8$ is the larger radical, and $64$ is $x + 15$.`,
      },
      {
        question: r`For the solution of $\sqrt{x + 21} - \sqrt{x} = 3$, what is the value of $\sqrt{x}$?`,
        options: [r`$4$`, r`$5$`, r`$2$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`Isolate and square: $\sqrt{x + 21} = 3 + \sqrt{x}$ gives $x + 21 = 9 + 6\sqrt{x} + x$, so $6\sqrt{x} = 12$ and $\sqrt{x} = 2$. Check with $x = 4$: $\sqrt{25} - \sqrt{4} = 3$. The value $4$ is $x$, $5$ is the larger radical, and $25$ is $x + 21$.`,
      },
      {
        question: r`If $\sqrt{x + 5} + \sqrt{x} = 5$, what is the value of $x$?`,
        options: [r`$2$`, r`$3$`, r`$9$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Isolate and square: $\sqrt{x + 5} = 5 - \sqrt{x}$ gives $x + 5 = 25 - 10\sqrt{x} + x$, so $\sqrt{x} = 2$ and $x = 4$. Check: $\sqrt{9} + \sqrt{4} = 5$. The value $2$ is $\sqrt{x}$, $3$ is the other radical, and $9$ is $x + 5$.`,
      },
      {
        question: r`For the solution of $\sqrt{x + 40} - \sqrt{x} = 4$, what is the value of $\sqrt{x + 40}$?`,
        options: [r`$9$`, r`$7$`, r`$3$`, r`$49$`],
        correctAnswer: 1,
        explanation: r`Isolate and square: $\sqrt{x + 40} = 4 + \sqrt{x}$ gives $x + 40 = 16 + 8\sqrt{x} + x$, so $\sqrt{x} = 3$ and $x = 9$. Then $\sqrt{49} = 7$, and $7 - 3 = 4$ checks. The value $9$ is $x$, $3$ is $\sqrt{x}$, and $49$ is the expression under the radical.`,
      },
      {
        question: r`Two square garden plots have areas of $x$ and $x + 45$ square meters. The side of the larger plot is exactly $3$ meters longer than the side of the smaller plot. What is the side length of the larger plot, in meters?`,
        options: [r`$9$`, r`$6$`, r`$36$`, r`$81$`],
        correctAnswer: 0,
        explanation: r`The sides are $\sqrt{x + 45}$ and $\sqrt{x}$, so $\sqrt{x + 45} = 3 + \sqrt{x}$. Squaring gives $x + 45 = 9 + 6\sqrt{x} + x$, so $\sqrt{x} = 6$, $x = 36$, and the larger side is $\sqrt{81} = 9$. The value $6$ is the smaller side, $36$ is the smaller area, and $81$ is the larger area.`,
      },
      {
        question: r`A number $x$ makes $\sqrt{x + 28}$ exactly $2$ greater than $\sqrt{x}$. What is the value of $\sqrt{x + 28}$?`,
        options: [r`$6$`, r`$8$`, r`$36$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`Write $\sqrt{x + 28} = 2 + \sqrt{x}$ and square: $x + 28 = 4 + 4\sqrt{x} + x$, so $\sqrt{x} = 6$ and $x = 36$. Then $\sqrt{64} = 8$, and $8 - 6 = 2$ checks. The value $6$ is $\sqrt{x}$, $36$ is $x$, and $64$ is the expression under the radical.`,
      },
    ],
  },
  [r`Desmos check for radical equations`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student squares both sides of $\sqrt{2x + 3} = x$ and gets $x = 3$ and $x = -1$. The graphs of $y = \sqrt{2x + 3}$ and $y = x$ intersect only at $(3, 3)$. What does the graph show about $x = -1$?`,
        options: [r`It is a solution: there the curve and the line are both at $1$.`, r`It is extraneous: there the curve is undefined, so nothing is drawn.`, r`It is extraneous: there the curve is at $1$ and the line is at $-1$.`, r`It is a solution that the graph cannot show for negative $x$.`],
        correctAnswer: 2,
        explanation: r`At $x = -1$ the curve gives $\sqrt{1} = 1$ and the line gives $-1$, so the graphs do not meet there and $-1$ is extraneous. The curve is defined at $x = -1$, since $2x + 3 = 1$ is not negative. A graph shows every true solution, negative or not, so a missing intersection means the candidate fails.`,
      },
      {
        question: r`Squaring both sides of $\sqrt{x + 5} = x - 1$ leads to $x^{2} - 3x - 4 = 0$. Which graphing-calculator check shows only the TRUE solutions of the original equation?`,
        options: [r`Graph $y = x + 5$ and $y = (x - 1)^{2}$, then find their intersections.`, r`Graph $y = x^{2} - 3x - 4$ alone, then find all of its $x$-intercepts.`, r`Graph $y = \sqrt{x + 5} + x - 1$ alone, then find its $x$-intercepts.`, r`Graph $y = \sqrt{x + 5}$ and $y = x - 1$, then find their intersections.`],
        correctAnswer: 3,
        explanation: r`Graphing the two sides of the ORIGINAL equation shows only its true solutions, here the single crossing at $x = 4$. The two squared sides, and the quadratic $x^{2} - 3x - 4$, both also show the extraneous candidate $x = -1$. The single curve $\sqrt{x + 5} + x - 1$ adds the sides instead of comparing them.`,
      },
    ],
  },
}
