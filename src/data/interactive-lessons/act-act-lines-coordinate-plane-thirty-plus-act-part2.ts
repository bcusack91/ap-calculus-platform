export const lessonData = {
  topicSlug: 'act-lines-coordinate-plane-thirty-plus-act',
  sections: [
    {
      id: 'lcpt2-unknowns',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane: 30+

**Part 2 of 3 — Slope Conditions with Unknowns**

Reminder: parallel slopes are equal; perpendicular slopes multiply to $-1$; the slope of $Ax + By = C$ is $-\\frac{A}{B}$.

### An unknown inside a point

Find the slope the condition demands, set the slope formula equal to it, and solve.

**Worked example.** The line through $(k, 3)$ and $(2, -5)$ is perpendicular to $x - 2y = 6$. What is $k$?

1. The given slope is $-\\frac{1}{-2} = \\frac{1}{2}$, so the needed slope is $-2$.
2. $\\frac{-5 - 3}{2 - k} = -2$, so $-8 = -2(2 - k)$, $2 - k = 4$, and $k = -2$.

Check: from $(-2, 3)$, right 4 and down 8 reaches $(2, -5)$, a slope of $-2$.

**Trap.** The choices come from the parallel slope $\\frac{1}{2}$, from flipping only ($2$), and from changing only the sign ($-\\frac{1}{2}$). Do both steps before you substitute.

### An unknown inside an equation: the coefficient test

For $Ax + By = C$ and $Dx + Ey = F$:

- **perpendicular** exactly when $AD + BE = 0$
- **parallel** exactly when $AE = BD$ (and they are not the same line)

No slopes and no fractions until the last step.

**Worked example.** For what value of $a$ are $ax + 2y = 7$ and $4x - 6y = 1$ perpendicular? For what value are they parallel?

- Perpendicular: $4a + 2(-6) = 0$, so $a = 3$. Check with slopes: $-\\frac{3}{2}$ and $\\frac{2}{3}$ multiply to $-1$.
- Parallel: $a(-6) = 2(4)$, so $a = -\\frac{4}{3}$.

**Trap.** When the question says perpendicular, the parallel value is always a choice, and the reverse is true too. Underline the word before you solve.`,
    },
    {
      id: 'lcpt2-q1',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the line through $(-2, 5)$ and $(4, t)$ is perpendicular to the line $3x + 2y = 10$. What is the value of $t$?`,
      options: [`$-4$`, `$1$`, `$9$`, `$14$`],
      correctAnswer: 2,
      explanation: `The given line has slope $-\\frac{3}{2}$, so the needed slope is $\\frac{2}{3}$, and $\\frac{t - 5}{4 - (-2)} = \\frac{2}{3}$ gives $t - 5 = 4$ and $t = 9$. Using the parallel slope $-\\frac{3}{2}$ gives $t = -4$. Flipping without changing the sign, $-\\frac{2}{3}$, gives $t = 1$, and changing only the sign, $\\frac{3}{2}$, gives $t = 14$.`,
    },
    {
      id: 'lcpt2-q2',
      type: 'quiz' as const,
      question: `For what value of $c$ are the lines $2x - cy = 4$ and $5x + 3y = 9$ perpendicular in the standard $(x, y)$ coordinate plane?`,
      options: [`$\\frac{10}{3}$`, `$\\frac{3}{10}$`, `$-\\frac{6}{5}$`, `$-\\frac{10}{3}$`],
      correctAnswer: 0,
      explanation: `Perpendicular lines satisfy $AD + BE = 0$: $2(5) + (-c)(3) = 0$, so $c = \\frac{10}{3}$. Check: the slopes are $\\frac{3}{5}$ and $-\\frac{5}{3}$, whose product is $-1$. The value $-\\frac{6}{5}$ makes the lines parallel, $-\\frac{10}{3}$ drops the minus sign in front of $cy$, and $\\frac{3}{10}$ solves $10c = 3$ instead of $3c = 10$.`,
    },
    {
      id: 'lcpt2-lines',
      type: 'text' as const,
      content: `### Three points on one line

Get the slope from the two complete points. Then step from a known point to the third, using the given coordinate to set the size of the step.

**Worked example.** The points $(-4, -3)$, $(2, 1)$ and $(k, 9)$ lie on one line. What is $k$?

The slope is $\\frac{1 - (-3)}{2 - (-4)} = \\frac{4}{6} = \\frac{2}{3}$. From $(2, 1)$ up to $y = 9$ is a rise of 8, which needs a run of $8 \\div \\frac{2}{3} = 12$. So $k = 2 + 12 = 14$.

**Trap.** Reporting the run, 12, instead of the coordinate, 14. Using the slope upside down gives a run of $\\frac{16}{3}$.

### Right angles from slopes

Two sides meet at a right angle exactly when their slopes multiply to $-1$. To find the right angle of a triangle, find all three side slopes, find the pair with product $-1$, and name the vertex those two sides share.

### Perpendicular bisector

Every point equally far from $A$ and $B$ lies on it. Build it from the **midpoint** and the **negative reciprocal** of the segment's slope.

**Worked example.** Find the perpendicular bisector of the segment from $(-4, 1)$ to $(2, 5)$.

1. Midpoint: $(-1, 3)$.
2. The segment's slope is $\\frac{4}{6} = \\frac{2}{3}$, so the bisector's slope is $-\\frac{3}{2}$.
3. $y - 3 = -\\frac{3}{2}(x + 1)$, so $y = -\\frac{3}{2}x + \\frac{3}{2}$.

**Trap.** Running the right slope through an endpoint, or the segment's own slope through the midpoint. Fast elimination: the correct line must contain the midpoint and have the right slope, so check both in each choice.`,
    },
    {
      id: 'lcpt2-q3',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the points $(3, -1)$, $(-1, 5)$, and $(7,\\ \\text{m})$ all lie on the same line. What is the value of $m$?`,
      options: [`$5$`, `$-1$`, `$-\\frac{11}{3}$`, `$-7$`],
      correctAnswer: 3,
      explanation: `The slope is $\\frac{5 - (-1)}{-1 - 3} = -\\frac{3}{2}$. From $(3, -1)$ a run of 4 to $x = 7$ means a drop of 6, so $m = -1 - 6 = -7$. A positive slope $\\frac{3}{2}$ gives $5$, and the upside-down slope $-\\frac{2}{3}$ gives $-\\frac{11}{3}$. Stepping from $(-1, 5)$ with a run of only 4 gives $-1$.`,
    },
    {
      id: 'lcpt2-q4',
      type: 'quiz' as const,
      question: `Which equation describes the perpendicular bisector of the segment with endpoints $(-1, -4)$ and $(5, 0)$ in the standard $(x, y)$ coordinate plane?`,
      options: [
        `$y = \\frac{2}{3}x - \\frac{10}{3}$`,
        `$y = -\\frac{3}{2}x + 1$`,
        `$y = -\\frac{3}{2}x - \\frac{11}{2}$`,
        `$y = \\frac{3}{2}x - 5$`,
      ],
      correctAnswer: 1,
      explanation: `The midpoint is $(2, -2)$ and the segment's slope is $\\frac{4}{6} = \\frac{2}{3}$, so the bisector has slope $-\\frac{3}{2}$ through $(2, -2)$: $y = -\\frac{3}{2}x + 1$. Running that slope through the endpoint $(-1, -4)$ gives $y = -\\frac{3}{2}x - \\frac{11}{2}$. Keeping the segment's own slope gives $y = \\frac{2}{3}x - \\frac{10}{3}$, and $y = \\frac{3}{2}x - 5$ flips the fraction but keeps the positive sign.`,
    },
  ],
}
