export const actLinesCoordPart2Data = {
  topicSlug: 'act-lines-coordinate-plane-act',
  sections: [
    {
      id: 'lcp2-slope',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane

**Part 2 of 3 — Slope & Equations of Lines**

### Slope from two points

**Slope** measures steepness: the change in $y$ for each 1 unit of $x$.

$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\text{rise}}{\\text{run}}$$

**Worked example.** What is the slope of the line through $(-2, 7)$ and $(4, -5)$?

$m = \\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2$.

Put $y$ on top, and keep the points in the same order on top and bottom. Run over rise gives $-\\frac{1}{2}$, the most common wrong choice.

A **horizontal** line, $y = c$, has slope 0. A **vertical** line, $x = c$, has an undefined slope.

### Reading slope from an equation

In **slope-intercept form**, $y = mx + b$, the slope is $m$ and the line crosses the y-axis at $(0, b)$. The ACT often writes lines in **standard form**, $Ax + By = C$. Solve for $y$ first.

**Worked example.** What is the slope of the line $3x - 4y = 20$?

1. Move the $x$-term: $-4y = -3x + 20$.
2. Divide every term by $-4$: $y = \\frac{3}{4}x - 5$.

The slope is $\\frac{3}{4}$ and the y-intercept is $-5$. Shortcut: the slope of $Ax + By = C$ is $-\\frac{A}{B}$.

**Trap.** The coefficient of $x$ is the slope only after $y$ stands alone. Reading 3 straight from $3x - 4y = 20$ is wrong.

### A missing coordinate

**Worked example.** The line through $(1, k)$ and $(5, 3)$ has slope $-2$. What is $k$?

$\\frac{3 - k}{5 - 1} = -2$, so $3 - k = -8$ and $k = 11$. Check: from $(1, 11)$, right 4 and down 8 lands on $(5, 3)$.

For three points on one line, find the slope from the two complete points, then use it to reach the third.
`,
    },
    {
      id: 'lcp2-q1',
      type: 'quiz' as const,
      question: `What is the slope of the line $5x + 2y = 14$ in the standard $(x, y)$ coordinate plane?`,
      options: [`$-\\frac{5}{2}$`, `$-\\frac{2}{5}$`, `$\\frac{5}{2}$`, `$5$`],
      correctAnswer: 0,
      explanation: `Solve for $y$: $2y = -5x + 14$, so $y = -\\frac{5}{2}x + 7$ and the slope is $-\\frac{5}{2}$. The value 5 reads the coefficient of $x$ before $y$ is alone. The value $\\frac{5}{2}$ loses the negative sign when the $x$-term moves across, and $-\\frac{2}{5}$ divides the wrong way.`,
    },
    {
      id: 'lcp2-q2',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the line through $(-3, 2)$ and $(t, 8)$ has slope $\\frac{3}{4}$. What is the value of $t$?`,
      options: [`$11$`, `$8$`, `$5$`, `$1.5$`],
      correctAnswer: 2,
      explanation: `$\\frac{8 - 2}{t - (-3)} = \\frac{3}{4}$ gives $\\frac{6}{t + 3} = \\frac{3}{4}$, so $t + 3 = 8$ and $t = 5$. Writing the run as $t - 3$ gives 11, and 8 is the run itself rather than the coordinate. Using the slope upside down, $\\frac{4}{3}$, gives $t = 1.5$.`,
    },
    {
      id: 'lcp2-equations',
      type: 'text' as const,
      content: `### Writing the equation of a line

You need a slope and one point. Start from **point-slope form**, $y - y_1 = m(x - x_1)$, then solve for $y$ to match the choices.

**Worked example.** Which equation describes the line through $(-1, 6)$ and $(3, -2)$?

1. Slope: $\\frac{-2 - 6}{3 - (-1)} = \\frac{-8}{4} = -2$.
2. Point-slope with $(-1, 6)$: $y - 6 = -2(x + 1)$.
3. Solve: $y = -2x - 2 + 6 = -2x + 4$.

Check with the other point: $-2(3) + 4 = -2$. Or backsolve: plug both points into each choice.

### Parallel and perpendicular lines

- **Parallel** lines have the **same slope**.
- **Perpendicular** lines have **negative reciprocal** slopes: flip the fraction and change the sign.

**Worked example.** Which equation describes the line through $(6, 1)$ that is perpendicular to $2x + 3y = 9$?

1. Slope of the given line: $3y = -2x + 9$, so $m = -\\frac{2}{3}$.
2. Perpendicular slope: $\\frac{3}{2}$.
3. $y - 1 = \\frac{3}{2}(x - 6)$, so $y = \\frac{3}{2}x - 8$.

**Trap.** Wrong choices use the same slope (that is parallel), only the sign change ($\\frac{2}{3}$), or only the flip ($-\\frac{3}{2}$). Do both.

### Two uses the ACT likes

**Right angles.** Two sides of a figure meet at a right angle exactly when their slopes multiply to $-1$. Sides with slopes $\\frac{1}{3}$ and $-3$ are perpendicular.

**Perpendicular bisector.** This line crosses a segment at its **midpoint**, at a right angle.

**Worked example.** Find the perpendicular bisector of the segment from $(0, 2)$ to $(4, 10)$.

1. Midpoint: $(2, 6)$.
2. Segment slope: $\\frac{8}{4} = 2$, so the bisector's slope is $-\\frac{1}{2}$.
3. $y - 6 = -\\frac{1}{2}(x - 2)$, so $y = -\\frac{1}{2}x + 7$.
`,
    },
    {
      id: 'lcp2-q3',
      type: 'quiz' as const,
      question: `Which equation describes the line that passes through $(8, 1)$ and is perpendicular to the line $4x - y = 7$?`,
      options: [`$y = 4x - 31$`, `$y = -4x + 33$`, `$y = \\frac{1}{4}x - 1$`, `$y = -\\frac{1}{4}x + 3$`],
      correctAnswer: 3,
      explanation: `The given line is $y = 4x - 7$, slope 4, so the perpendicular slope is $-\\frac{1}{4}$. Then $y - 1 = -\\frac{1}{4}(x - 8)$ gives $y = -\\frac{1}{4}x + 3$. The line with slope 4 is parallel to the given line. The slope $-4$ changes only the sign and the slope $\\frac{1}{4}$ only flips the fraction.`,
    },
    {
      id: 'lcp2-q4',
      type: 'quiz' as const,
      question: `Which equation describes the perpendicular bisector of the segment with endpoints $(1, -1)$ and $(7, 3)$?`,
      options: [
        `$y = -\\frac{3}{2}x + 7$`,
        `$y = \\frac{3}{2}x - 5$`,
        `$y = \\frac{2}{3}x - \\frac{5}{3}$`,
        `$y = -\\frac{3}{2}x + \\frac{1}{2}$`,
      ],
      correctAnswer: 0,
      explanation: `The midpoint is $(4, 1)$ and the segment's slope is $\\frac{4}{6} = \\frac{2}{3}$, so the bisector has slope $-\\frac{3}{2}$: $y - 1 = -\\frac{3}{2}(x - 4)$, or $y = -\\frac{3}{2}x + 7$. Running that slope through the endpoint $(1, -1)$ instead of the midpoint gives the intercept $\\frac{1}{2}$. Keeping the segment's own slope $\\frac{2}{3}$ gives a line along the segment, and $\\frac{3}{2}$ flips the slope without changing its sign.`,
    },
  ],
}
