export const lessonData = {
  topicSlug: 'act-lines-coordinate-plane-foundations-act',
  sections: [
    {
      id: 'lcpf1-intro',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane: Foundations

**Part 1 of 2 — Points, Distance, Midpoint and Slope**

The **coordinate plane** is a grid made from two number lines. The **x-axis** runs left and right. The **y-axis** runs up and down. They cross at the **origin**, the point $(0, 0)$.

### Points

A **point** is written $(x, y)$. The first number tells you how far to move right (positive) or left (negative). The second number tells you how far to move up (positive) or down (negative). To plot $(3, -2)$, start at the origin, go right 3, then go down 2.

### Quadrants

The two axes cut the plane into four **quadrants**. They are numbered I, II, III, IV, going counterclockwise from the upper right.

| Quadrant | Signs of $(x, y)$ |
|---|---|
| I | $(+, +)$ |
| II | $(-, +)$ |
| III | $(-, -)$ |
| IV | $(+, -)$ |

To name a quadrant, look only at the two signs. The point $(-4, 7)$ has signs $(-, +)$, so it is in Quadrant II. If a letter stands for a positive number, a minus sign in front of it makes it negative.

### Distance between two points

The straight path between two points is the long side of a right triangle. The **horizontal leg** is the change in $x$. The **vertical leg** is the change in $y$. Square each leg, add, then take the square root.

**Worked example 1.** What is the distance between $(1, -2)$ and $(6, 10)$?

- **Step 1.** Horizontal leg: $6 - 1 = 5$.
- **Step 2.** Vertical leg: $10 - (-2) = 10 + 2 = 12$.
- **Step 3.** Square and add: $25 + 144 = 169$.
- **Step 4.** Square root: $\\sqrt{169} = 13$.

Shortcut: if the two x-coordinates match, the points sit straight up and down, and the distance is just the change in $y$. From $(2, -3)$ to $(2, 5)$ is $5 - (-3) = 8$.

### Midpoint

The **midpoint** is the point exactly halfway. Add the two x-coordinates and divide by 2. Do the same for the y-coordinates.

**Worked example 2.** What is the midpoint of $(-4, 7)$ and $(10, 1)$?

- **Step 1.** x: $\\frac{-4 + 10}{2} = \\frac{6}{2} = 3$.
- **Step 2.** y: $\\frac{7 + 1}{2} = \\frac{8}{2} = 4$.

The midpoint is $(3, 4)$.

### Slope

**Slope** tells how steep a line is: the **rise** (change in $y$) over the **run** (change in $x$).

$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$

**Worked example 3.** What is the slope of the line through $(2, 1)$ and $(5, 10)$? Rise: $10 - 1 = 9$. Run: $5 - 2 = 3$. Slope: $\\frac{9}{3} = 3$. A positive slope climbs from left to right, and a negative slope falls.

### The beginner trap

Subtracting a negative number. $10 - (-2)$ is $10 + 2 = 12$, not 8. Write the parentheses every time, and keep the change in $y$ on top for slope.`,
    },
    {
      id: 'lcpf1-q1',
      type: 'quiz' as const,
      question: `If $m > 0$ and $n > 0$, in which quadrant of the standard $(x, y)$ coordinate plane does the point $(m, -n)$ lie?`,
      options: [`Quadrant I`, `Quadrant II`, `Quadrant III`, `Quadrant IV`],
      correctAnswer: 3,
      explanation: `The x-coordinate $m$ is positive, and $-n$ is negative because $n$ is positive. The signs are $(+, -)$, which is Quadrant IV. Quadrant I ignores the minus sign in front of $n$, and Quadrant II puts the negative sign on the wrong coordinate.`,
    },
    {
      id: 'lcpf1-q2',
      type: 'quiz' as const,
      question: `What is the distance between the points $(-1, -3)$ and $(2, 1)$ in the standard $(x, y)$ coordinate plane?`,
      options: [`$\\sqrt{17}$`, `$5$`, `$7$`, `$25$`],
      correctAnswer: 1,
      explanation: `The horizontal leg is $2 - (-1) = 3$ and the vertical leg is $1 - (-3) = 4$, so the distance is $\\sqrt{9 + 16} = \\sqrt{25} = 5$. Stopping before the square root gives $25$, and adding the legs gives $7$. Computing the horizontal leg as $2 - 1 = 1$ gives $\\sqrt{1 + 16} = \\sqrt{17}$.`,
    },
    {
      id: 'lcpf1-q3',
      type: 'quiz' as const,
      question: `On a grid map of a park, a fountain is at $(-3, 8)$ and the main gate is at $(9, 2)$. A picnic table will be placed exactly halfway between them. What are the coordinates of the picnic table?`,
      options: [`$(3, 5)$`, `$(6, 10)$`, `$(6, -3)$`, `$(-6, 5)$`],
      correctAnswer: 0,
      explanation: `Average each coordinate: $\\frac{-3 + 9}{2} = 3$ and $\\frac{8 + 2}{2} = 5$, so the table is at $(3, 5)$. Adding without dividing by 2 gives $(6, 10)$. Halving the differences instead of the sums gives $(6, -3)$, and $(-6, 5)$ comes from computing $-3 - 9$ for the x-coordinate.`,
    },
    {
      id: 'lcpf1-q4',
      type: 'quiz' as const,
      question: `What is the slope of the line through the points $(-1, 5)$ and $(3, -3)$ in the standard $(x, y)$ coordinate plane?`,
      options: [`$2$`, `$-\\frac{1}{2}$`, `$-2$`, `$-4$`],
      correctAnswer: 2,
      explanation: `The rise is $-3 - 5 = -8$ and the run is $3 - (-1) = 4$, so the slope is $\\frac{-8}{4} = -2$. Writing the run as $3 - 1 = 2$ gives $-4$. Putting the run over the rise gives $-\\frac{1}{2}$, and $2$ drops the negative sign of the rise.`,
    },
  ],
}
