export const lessonData = {
  topicSlug: 'act-lines-coordinate-plane-thirty-plus-act',
  sections: [
    {
      id: 'lcpt1-signs',
      type: 'text' as const,
      content: `# Lines & the Coordinate Plane: 30+

**Part 1 of 3 — Sign Logic, Missing Coordinates and Midpoint Chains**

Reminder: Quadrant I is $(+, +)$, II is $(-, +)$, III is $(-, -)$, IV is $(+, -)$. Distance is $\\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$; the midpoint averages each coordinate.

### Quadrants of expressions

The hard version names the quadrant of $(a, b)$ and asks about a new point built from $a$ and $b$. Turn the quadrant into signs, then find the sign of each new coordinate.

- A product or quotient is positive when the signs match and negative when they differ.
- $a^2$ is positive for every nonzero $a$.
- Positive minus negative is positive; negative minus positive is negative.
- A sum of opposite signs has no fixed sign, so the ACT will not build on one.

**Worked example.** The point $(a, b)$ lies in Quadrant II. In which quadrant is $(b - a, ab)$?

In Quadrant II, $a < 0$ and $b > 0$. So $b - a$ is a positive minus a negative, which is positive, and $ab$ is negative. The signs are $(+, -)$: Quadrant IV. Confirm with $(-2, 3)$: the new point is $(5, -6)$.

**Trap.** Reading the minus sign in $b - a$ as making that coordinate negative. Finish every one of these with a sample point.

### Distance with a missing coordinate

Use the known leg and the distance to get the other leg, then move that far in the direction the condition allows. Triples save time: 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples.

**Worked example.** The point $(k, 4)$ is 17 units from $(3, -4)$, and $k < 3$. What is $k$?

The vertical leg is $4 - (-4) = 8$. With a distance of 17, the horizontal leg is 15 (8-15-17). Since $k < 3$, move left: $k = 3 - 15 = -12$.

**Trap.** Both $k = 18$ and $k = -12$ are 17 units away; the condition picks one, and the other is always a choice. Subtracting the whole distance, $3 - 17$, is the second trap.`,
    },
    {
      id: 'lcpt1-q1',
      type: 'quiz' as const,
      question: `The point $(a, b)$ lies in Quadrant III of the standard $(x, y)$ coordinate plane. In which quadrant does the point $\\left(a^2 b, \\frac{a}{b}\\right)$ lie?`,
      options: [`Quadrant I`, `Quadrant II`, `Quadrant III`, `Quadrant IV`],
      correctAnswer: 1,
      explanation: `In Quadrant III both $a$ and $b$ are negative. Then $a^2$ is positive, so $a^2 b$ is negative, and $\\frac{a}{b}$ is a negative over a negative, which is positive: the signs are $(-, +)$, Quadrant II. Try $(-2, -3)$: the new point is $\\left(-12, \\frac{2}{3}\\right)$. Quadrant I treats $a^2 b$ as two negatives multiplied, and Quadrant III treats the quotient as negative.`,
    },
    {
      id: 'lcpt1-q2',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, the points $(-2,\\ \\text{m})$ and $(6, 3)$ are 17 units apart, and $m > 3$. What is the value of $m$?`,
      options: [`$20$`, `$18$`, `$12$`, `$-12$`],
      correctAnswer: 1,
      explanation: `The horizontal leg is $6 - (-2) = 8$ and the distance is 17, so the vertical leg is 15 (an 8-15-17 triangle). Since $m > 3$, move up: $m = 3 + 15 = 18$. Moving down gives $-12$, which breaks the condition, and adding the whole distance gives $20$. The value $12$ comes from computing $15 - 3$.`,
    },
    {
      id: 'lcpt1-chains',
      type: 'text' as const,
      content: `### Midpoint run backward

If $M$ is the midpoint of $\\overline{AB}$, then $B$ is one more equal step past $M$: $B = 2M - A$, coordinate by coordinate. The fastest way is to find the step from $A$ to $M$ and add it to $M$.

**Worked example.** $M(2, -3)$ is the midpoint of $\\overline{AB}$, and $A$ is at $(-3, 9)$. Find $B$ and the length $AB$.

The step from $A$ to $M$ is right 5 and down 12. Repeat it from $M$: $B = (7, -15)$. The step has length $\\sqrt{25 + 144} = 13$, so $AM = 13$ and $AB = 26$.

**Trap.** Averaging $A$ and $M$ lands between them, not beyond $M$. And $AM$ is only half of $AB$: a choice that stops at 13 is waiting.

### Medians: a midpoint inside a distance

A **median** of a triangle joins a vertex to the midpoint of the opposite side. Find that midpoint first, then the distance from the vertex.

**Worked example.** Triangle $PQR$ has vertices $P(-1, -2)$, $Q(4, 9)$ and $R(8, 1)$. How long is the median from $P$?

1. Midpoint of $\\overline{QR}$: $\\left(\\frac{4 + 8}{2}, \\frac{9 + 1}{2}\\right) = (6, 5)$.
2. From $P$ the legs are 7 and 7, so the median is $\\sqrt{98} = 7\\sqrt{2}$.

**Trap.** The length of $\\overline{QR}$ itself, $\\sqrt{16 + 64} = 4\\sqrt{5}$, is a planted choice. So is the distance to a fake midpoint built from halved differences, $(2, -4)$.

### Chains end with a different question

These items often finish by asking for something new: a distance from the origin, or a length of the whole segment. A point and its mirror image through $M$ are NOT equally far from the origin unless $M$ is the origin, so compute the last step fresh.`,
    },
    {
      id: 'lcpt1-q3',
      type: 'quiz' as const,
      question: `Triangle $JKL$ has vertices $J(-4, 1)$, $K(6, 3)$, and $L(2, 11)$ in the standard $(x, y)$ coordinate plane. What is the length of the median from $J$ to the midpoint of $\\overline{KL}$?`,
      options: [`$\\sqrt{13}$`, `$4\\sqrt{5}$`, `$10$`, `$14$`],
      correctAnswer: 2,
      explanation: `The midpoint of $\\overline{KL}$ is $\\left(\\frac{6 + 2}{2}, \\frac{3 + 11}{2}\\right) = (4, 7)$, and from $J(-4, 1)$ the legs are 8 and 6, so the median is $\\sqrt{64 + 36} = 10$. Adding the legs gives $14$, and $4\\sqrt{5}$ is the length of $\\overline{KL}$ itself. Halving the differences of $K$ and $L$ gives a fake midpoint $(-2, 4)$, whose distance from $J$ is $\\sqrt{13}$.`,
    },
    {
      id: 'lcpt1-q4',
      type: 'quiz' as const,
      question: `In the standard $(x, y)$ coordinate plane, $M(-1, 4)$ is the midpoint of $\\overline{AB}$, and point $A$ is at $(3, -4)$. How many units is point $B$ from the origin?`,
      options: [`$\\sqrt{17}$`, `$5$`, `$4\\sqrt{5}$`, `$13$`],
      correctAnswer: 3,
      explanation: `The step from $A$ to $M$ is left 4 and up 8, so $B = (-5, 12)$ and its distance from the origin is $\\sqrt{25 + 144} = 13$. The value $5$ is the distance of $A$ from the origin, which assumes mirror points are equally far from it. Computing $B$ as $M - A = (-4, 8)$ gives $4\\sqrt{5}$, and $\\sqrt{17}$ is the distance of $M$ itself.`,
    },
  ],
}
