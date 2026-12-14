export const actLinesCoordPart1Data = {
  topicSlug: 'act-lines-coordinate-plane-act',
  sections: [
    {
      id: 'lcp1-distance',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane

**Part 1 of 3 — Points, Distance & Midpoint**

In a point $(x, y)$, $x$ counts right (or left if negative) and $y$ counts up (or down if negative).

### Quadrants

The axes cut the plane into four **quadrants**, numbered counterclockwise from the upper right.

| Quadrant | I | II | III | IV |
|---|---|---|---|---|
| Signs of $(x, y)$ | $(+, +)$ | $(-, +)$ | $(-, -)$ | $(+, -)$ |

**Example.** If $(a, b)$ is in Quadrant II, where is $(b, a)$? Here $a$ is negative and $b$ is positive, so $(b, a)$ has signs $(+, -)$: Quadrant IV. If letters confuse you, pick numbers that fit, such as $(-2, 5)$.

### Distance between two points

Picture a right triangle: the legs are the change in $x$ and the change in $y$, and the distance is the hypotenuse.

$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

**Worked example.** What is the distance between $(-3, 4)$ and $(5, -2)$?

1. Change in $x$: $5 - (-3) = 8$.
2. Change in $y$: $-2 - 4 = -6$. The sign disappears when you square.
3. $d = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$.

Watch for 3-4-5, 5-12-13 and 8-15-17 triangles (6-8-10 here) and you can skip the arithmetic. Otherwise the choices are in radical form, such as $\\sqrt{52} = 2\\sqrt{13}$.

**Traps.** Writing $5 - 3$ instead of $5 - (-3)$, adding the legs ($8 + 6 = 14$), and stopping at 100 without the square root.

### Working backward from a distance

**Worked example.** The points $(2, 1)$ and $(k, 13)$ are 13 units apart, and $k > 2$. What is $k$?

The vertical leg is $13 - 1 = 12$ and the hypotenuse is 13, so the horizontal leg is 5 (a 5-12-13 triangle). Since $k > 2$, move right: $k = 2 + 5 = 7$.
`,
    },
    {
      id: 'lcp1-q1',
      type: 'quiz' as const,
      question: `On a park map, each grid unit is 1 mile. A ranger station is at $(-1, -2)$ and a lookout tower is at $(4, 10)$. What is the straight-line distance, in miles, between them?`,
      options: [`$\\sqrt{73}$`, `$13$`, `$17$`, `$169$`],
      correctAnswer: 1,
      explanation: `The legs are $4 - (-1) = 5$ and $10 - (-2) = 12$, so the distance is $\\sqrt{25 + 144} = \\sqrt{169} = 13$. Adding the legs gives 17, and stopping before the square root gives 169. Computing the legs as $4 - 1 = 3$ and $10 - 2 = 8$ gives $\\sqrt{73}$.`,
    },
    {
      id: 'lcp1-q2',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the point $(-4, y)$ is 5 units from the point $(-1, 2)$, and $y > 2$. What is the value of $y$?`,
      options: [`$4$`, `$5$`, `$6$`, `$7$`],
      correctAnswer: 2,
      explanation: `The horizontal leg is $-1 - (-4) = 3$ and the hypotenuse is 5, so the vertical leg is 4 (a 3-4-5 triangle) and $y = 2 + 4 = 6$. The value 4 is the length of the leg, not the coordinate. The value 7 adds the whole distance of 5 to the y-coordinate as if the points were stacked vertically.`,
    },
    {
      id: 'lcp1-midpoint',
      type: 'text' as const,
      content: `### Midpoint: average the coordinates

The **midpoint** of a segment is the point halfway between its endpoints. Average the two x-values and average the two y-values:

$$M = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$$

**Worked example.** What is the midpoint of the segment with endpoints $(-4, 7)$ and $(10, -1)$?

- $x$: $\\frac{-4 + 10}{2} = 3$
- $y$: $\\frac{7 + (-1)}{2} = 3$

The midpoint is $(3, 3)$.

**Trap.** The midpoint formula **adds**. The distance and slope formulas **subtract**. Halving the differences here gives $(7, -4)$, a favorite wrong choice.

### Finding a missing endpoint

Given one endpoint and the midpoint, take the step from the known endpoint to the midpoint, then take it again.

**Worked example.** $M(2, -3)$ is the midpoint of $\\overline{AB}$, and $A$ is $(-5, 1)$. What are the coordinates of $B$?

1. From $A$ to $M$: $x$ goes from $-5$ to 2, a step of $+7$. $y$ goes from 1 to $-3$, a step of $-4$.
2. Repeat the step from $M$: $B = (2 + 7, -3 - 4) = (9, -7)$.

**Trap.** Averaging $A$ and $M$ gives $(-1.5, -1)$, a point between them. The missing endpoint lies beyond the midpoint, on the far side from $A$.

### Midpoint, then distance

**Worked example.** A triangle has vertices $P(0, 0)$, $Q(8, 2)$ and $R(4, 10)$. How long is the segment from $P$ to the midpoint of $\\overline{QR}$?

1. Midpoint of $\\overline{QR}$: $\\left(\\frac{8 + 4}{2}, \\frac{2 + 10}{2}\\right) = (6, 6)$.
2. Distance from $(0, 0)$ to $(6, 6)$: $\\sqrt{36 + 36} = \\sqrt{72} = 6\\sqrt{2}$.
`,
    },
    {
      id: 'lcp1-q3',
      type: 'quiz' as const,
      question: `A hiker marks a trailhead at $(-6, 9)$ and a campsite at $(2, -5)$ on a coordinate grid. A rest stop is placed exactly halfway between them. What are the coordinates of the rest stop?`,
      options: [`$(-4, 4)$`, `$(-2, 2)$`, `$(4, -7)$`, `$(2, -2)$`],
      correctAnswer: 1,
      explanation: `Average each coordinate: $\\frac{-6 + 2}{2} = -2$ and $\\frac{9 + (-5)}{2} = 2$, so the rest stop is at $(-2, 2)$. Adding without dividing by 2 gives $(-4, 4)$. Halving the differences instead of the sums gives $(4, -7)$, and $(2, -2)$ has both signs reversed.`,
    },
    {
      id: 'lcp1-q4',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the midpoint of $\\overline{CD}$ is $(-1, 4)$, and point $C$ is at $(3, 10)$. What are the coordinates of point $D$?`,
      options: [`$(7, 16)$`, `$(1, 7)$`, `$(-4, -6)$`, `$(-5, -2)$`],
      correctAnswer: 3,
      explanation: `From $C$ to the midpoint, $x$ changes by $-4$ and $y$ changes by $-6$. Taking the same step again from the midpoint gives $D = (-1 - 4, 4 - 6) = (-5, -2)$. Averaging $C$ and the midpoint gives $(1, 7)$, which lies between them, and $(-4, -6)$ is the step itself rather than the point it leads to. Stepping the wrong way from $C$ gives $(7, 16)$.`,
    },
  ],
}
