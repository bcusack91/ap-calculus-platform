export const lessonData = {
  topicSlug: 'sat-nonlinear-equations-functions-advanced',
  sections: [
    {
      id: 'na1-patterns',
      type: 'text' as const,
      content: `# Nonlinear Equations & Functions: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Hard nonlinear items come in six families. Part 1 covers four: a parameter inside a discriminant, line-parabola intersections, radical equations, and absolute-value equations.

### Archetype 1: A Parameter Inside the Discriminant

Set the line equal to the parabola, move everything to one side, and write $b^{2} - 4ac$ in terms of the unknown constant. One common point: $= 0$. Two: $> 0$. None: $< 0$.

### Discriminant Example 1: Tangent, Then the Point

**The graphs of $y = x^{2} + 3x + 18$ and $y = mx + 2$ meet at exactly one point, and $m$ is positive. What is the $y$-coordinate of that point?**

| Step | Work |
|------|------|
| One side | $x^{2} + (3 - m)x + 16 = 0$ |
| Discriminant zero | $(3 - m)^{2} = 64$ → $m = 11$ or $m = -5$ |
| Positive | $m = 11$ |
| Point | $x^{2} - 8x + 16 = 0$ → $x = 4$, $y = 11(4) + 2 = 46$ |

**Planted choices:** $11$ (the slope), $4$ (the $x$-coordinate), $22$ (the point for $m = -5$).

### Discriminant Example 2: No Common Point, Least Integer

**The parabola $y = 3x^{2} - 5x + c$ and the line $y = x - 4$ have no points in common. What is the least integer value of $c$?**

| Step | Work |
|------|------|
| One side | $3x^{2} - 6x + (c + 4) = 0$ |
| Negative discriminant | $36 - 12(c + 4) < 0$ → $c > -1$ |
| Least integer | $c = 0$ |

**Planted choice:** $-1$, the boundary, where the line is tangent and there IS a common point.

### Discriminant Example 3: Count the Values

**The graphs of $y = -x^{2} + k$ and $y = 2x + 5$ meet at exactly two points, where $k$ is an integer with $1 \\le k \\le 12$. How many values of $k$ are possible?**

One side: $x^{2} + 2x + (5 - k) = 0$. Positive discriminant: $4 - 4(5 - k) > 0$, so $k > 4$. The integers $5$ through $12$ number $12 - 5 + 1 = 8$. **Planted choices:** $9$ counts $k = 4$ (tangent, one point), and $7$ forgets the $+1$.

### Discriminant Example 4: Vertex Form First

**A parabola $y = a(x - 1)^{2} - 5$ passes through $(3, 3)$. The line $y = 4x + b$ is tangent to it. What is $b$?**

Find $a$ from the point: $3 = 4a - 5$, so $a = 2$ and $y = 2x^{2} - 4x - 3$. Set equal: $2x^{2} - 8x - (3 + b) = 0$. Discriminant zero: $64 + 8(3 + b) = 0$, so $b = -11$. **Planted choices:** $2$ (that is $a$) and $-3$ (the $y$-coordinate of the tangent point).`
    },
    {
      id: 'na1-q1',
      type: 'quiz' as const,
      question: 'In the $xy$-plane, the graph of $y = x^{2} + 2x + 5$ and the line $y = 4x + c$ intersect at exactly one point. What is the value of $c$?',
      options: [
        '$1$',
        '$4$',
        '$6$',
        '$8$'
      ],
      correctAnswer: 1,
      explanation: 'Set equal: $x^{2} + 2x + 5 = 4x + c$ gives $x^{2} - 2x + (5 - c) = 0$. Discriminant zero: $4 - 4(5 - c) = 0$, so $5 - c = 1$ and $c = 4$. The tangent point is $x = 1$, $y = 8$, and both are planted: $1$ is the $x$-coordinate and $8$ is the $y$-coordinate. $6$ comes from the sign slip $c = 5 + 1$.'
    },
    {
      id: 'na1-q1b',
      type: 'quiz' as const,
      question: 'In the $xy$-plane, a parabola with equation $y = a(x - 1)^{2} + 4$ passes through the point $(3, 16)$. The line $y = 6x + b$ does not intersect the parabola. What is the greatest integer value of $b$?',
      options: [
        '$-6$',
        '$-5$',
        '$-4$',
        '$4$'
      ],
      correctAnswer: 0,
      explanation: 'From the point, $16 = 4a + 4$, so $a = 3$ and $y = 3x^{2} - 6x + 7$. Setting equal gives $3x^{2} - 12x + (7 - b) = 0$, and no intersection needs $144 - 12(7 - b) < 0$, so $7 - b > 12$ and $b < -5$; the greatest integer is $-6$. $-5$ is the boundary, where the line is tangent and does meet the parabola. $-4$ takes the inequality the wrong way round, and $4$ comes from losing the sign when distributing, which gives $b < 5$.'
    },
    {
      id: 'na1-intersections',
      type: 'text' as const,
      content: `### Archetype 2: Where a Line Crosses a Parabola

Set the two equal, solve the combined quadratic for $x$, then answer the question asked. It is rarely about $x$. Get each $y$ from the LINE, which is cheaper than the parabola.

### Intersection Example 1: Sum of the $y$-Coordinates

**The graphs of $y = x^{2} - 3x - 4$ and $y = 2x + 2$ intersect at two points. What is the sum of the $y$-coordinates of those points?**

| Step | Work |
|------|------|
| Set equal | $x^{2} - 5x - 6 = 0$ → $x = -1$ or $x = 6$ |
| Through the line | $y = 0$ and $y = 14$ |
| Sum | $14$ |

**Planted choice:** $5$, the sum of the $x$-coordinates, which comes straight from $-\\frac{b}{a}$.

### Intersection Example 2: The Sum Without the Points

**The graphs of $y = 2x^{2} - 3x - 7$ and $y = 5x - 4$ intersect at two points. What is the sum of the $y$-coordinates of those points?**

Set equal: $2x^{2} - 8x - 3 = 0$, which does not factor. It does not need to: the $x$-values sum to $-\\frac{b}{a} = 4$, and each $y$ is $5x - 4$, so the $y$-values sum to $5(4) - 4 - 4 = 12$. **Planted choices:** $4$ (the $x$-sum) and $16$ (the $-4$ subtracted once, not twice).

### Intersection Example 3: The Later Time

**A flare's height in meters $t$ seconds after firing is $h = -5t^{2} + 30t + 2$. A balloon released at the same moment has height $h = 5t + 22$. They are level at two times. How high are they at the later time?**

| Step | Work |
|------|------|
| Set equal | $-5t^{2} + 25t - 20 = 0$ → $t^{2} - 5t + 4 = 0$ |
| Times | $t = 1$ or $t = 4$ |
| Later height | $5(4) + 22 = 42$ meters |

**Planted choices:** $4$ (a time, not a height) and $27$ (the height at $t = 1$).

### Intersection Example 4: A Horizontal Line and Symmetry

**The line $y = k$ meets the graph of $y = x^{2} + 4x - 9$ at two points exactly $10$ units apart. What is $k$?**

Points with equal $y$-values sit the same distance on each side of the axis $x = -\\frac{b}{2a} = -2$. Half of $10$ is $5$, so the points are at $x = -7$ and $x = 3$, and $k = 3^{2} + 4(3) - 9 = 12$. **Planted choices:** $-13$ (the vertex, where the line touches only once) and $3$ (an $x$-coordinate).`
    },
    {
      id: 'na1-q2',
      type: 'quiz' as const,
      question: 'In the $xy$-plane, the graphs of $y = x^{2} + x - 7$ and $y = 3x + 1$ intersect at two points. What is the sum of the $y$-coordinates of those two points?',
      options: [
        '$-5$',
        '$2$',
        '$8$',
        '$13$'
      ],
      correctAnswer: 2,
      explanation: 'Set equal: $x^{2} - 2x - 8 = 0$, so $x = -2$ or $x = 4$. The line gives $y = 3(-2) + 1 = -5$ and $y = 3(4) + 1 = 13$, and $-5 + 13 = 8$. $2$ is the sum of the $x$-coordinates, which the question did not ask for. $-5$ and $13$ are the two $y$-coordinates taken one at a time.'
    },
    {
      id: 'na1-q3',
      type: 'quiz' as const,
      question: 'In the $xy$-plane, the horizontal line $y = k$ intersects the graph of $y = x^{2} - 8x + 3$ at two points that are exactly $6$ units apart. What is the value of $k$?',
      options: [
        '$-13$',
        '$-4$',
        '$1$',
        '$7$'
      ],
      correctAnswer: 1,
      explanation: 'The axis of symmetry is $x = \\frac{8}{2} = 4$, so points $6$ apart sit at $x = 1$ and $x = 7$. Evaluate once: $k = 1 - 8 + 3 = -4$ (check at $x = 7$: $49 - 56 + 3 = -4$). $-13$ is the vertex $y$-value ($16 - 32 + 3$), where the line would touch at only one point. $1$ and $7$ are the $x$-coordinates of the intersection points, not $k$.'
    },
    {
      id: 'na1-radicals',
      type: 'text' as const,
      content: `### Archetype 3: Radical Equations and Extraneous Roots

Squaring can create a value that fails the original equation. A square root is never negative, so a candidate that makes the other side negative is out.

### Radical Example 1: Reject, Then Evaluate

**What is the value of $2x - 5$ for the solution of $\\sqrt{x + 14} = x - 6$?**

| Step | Work |
|------|------|
| Square | $x + 14 = x^{2} - 12x + 36$ → $x^{2} - 13x + 22 = 0$ |
| Candidates | $x = 2$ or $x = 11$ |
| Check | $x = 2$ makes the right side $-4$: rejected. $x = 11$: $\\sqrt{25} = 5 = 11 - 6$ |
| Answer | $2(11) - 5 = 17$ |

**Planted choices:** $-1$ (built from the rejected $2$) and $11$ (the solution itself).

### Radical Example 2: A Model in Words

**A sapling's height in feet after $w$ weeks is $h = \\sqrt{2w + 1}$. In one week, the height in feet is exactly $7$ less than the number of weeks. What is the height in that week?**

| Step | Work |
|------|------|
| Translate | $\\sqrt{2w + 1} = w - 7$ |
| Square | $w^{2} - 16w + 48 = 0$ → $w = 4$ or $w = 12$ |
| Check | $w = 4$ makes the right side $-3$: rejected |
| Height | $\\sqrt{2(12) + 1} = 5$ feet |

**Planted choices:** $12$ (the week) and $3$ (the height in the rejected week).

### Radical Example 3: Test the Other Side, Not the Candidate

**How many solutions does $\\sqrt{3x + 10} = x + 4$ have?**

Squaring gives $x^{2} + 5x + 6 = 0$, so $x = -2$ or $x = -3$. Both are negative and both are valid: $\\sqrt{4} = 2$ and $\\sqrt{1} = 1$. Reject a candidate when the OTHER SIDE is negative, not when the candidate is. When the other side is $x - c$, a solution needs $x \\ge c$, which you can read before solving.

### Radical Example 4: A Coefficient on the Radical

**What is the solution of $2\\sqrt{x + 3} = x$?**

Square the whole left side, coefficient included: $4(x + 3) = x^{2}$, so $x^{2} - 4x - 12 = 0$ and $x = 6$ or $x = -2$. The right side is $x$, so $-2$ is rejected, and $6$ checks: $2\\sqrt{9} = 6$. **Planted choice:** the result of $2(x + 3) = x^{2}$, the coefficient left unsquared.

### Radical Example 5: Two Radicals

**For the solution of $\\sqrt{x + 20} - \\sqrt{x} = 2$, what is $\\sqrt{x + 20}$?**

Isolate one radical: $\\sqrt{x + 20} = 2 + \\sqrt{x}$. Square: $x + 20 = 4 + 4\\sqrt{x} + x$, so $\\sqrt{x} = 4$ and $x = 16$. Then $\\sqrt{36} = 6$. **Planted choices:** $16$ (that is $x$) and $4$ (that is $\\sqrt{x}$).`
    },
    {
      id: 'na1-q4',
      type: 'quiz' as const,
      question: 'When $\\sqrt{2x + 7} = x - 4$ is solved by squaring both sides, one of the two resulting values does not satisfy the original equation. If $x$ is the value that does satisfy it, what is the value of $2x - 3$?',
      options: [
        '$-1$',
        '$9$',
        '$15$',
        '$17$'
      ],
      correctAnswer: 2,
      explanation: 'Squaring: $2x + 7 = x^{2} - 8x + 16$, so $x^{2} - 10x + 9 = 0$ and $x = 1$ or $x = 9$. At $x = 1$ the right side is $-3$, which no square root equals, so $1$ is rejected; at $x = 9$, $\\sqrt{25} = 5 = 9 - 4$. Then $2(9) - 3 = 15$. $-1$ is built from the rejected value, $9$ is the solution itself, and $17$ puts the sum of both candidates, $10$, through $2x - 3$.'
    },
    {
      id: 'na1-q5',
      type: 'quiz' as const,
      question: 'The mass of a culture, in milligrams, $h$ hours after it is started is $m = \\sqrt{4h - 3}$. At one time, the mass in milligrams is exactly $6$ less than the number of hours since the start. What is the mass, in milligrams, at that time?',
      options: [
        '$3$',
        '$7$',
        '$13$',
        '$16$'
      ],
      correctAnswer: 1,
      explanation: 'Solve $\\sqrt{4h - 3} = h - 6$: squaring gives $h^{2} - 16h + 39 = 0$, so $h = 3$ or $h = 13$. At $h = 3$ the right side is $-3$, so that value is rejected; at $h = 13$, $\\sqrt{49} = 7 = 13 - 6$, so the mass is $7$ milligrams. $13$ is the time, not the mass. $3$ is the mass at the rejected time, and $16$ is the sum of the two candidate times.'
    },
    {
      id: 'na1-absolute',
      type: 'text' as const,
      content: `### Archetype 4: Absolute-Value Equations and Intervals

$|A| \\le r$ means $-r \\le A \\le r$. The equation $|A| = r$ has two solutions when $r > 0$, one when $r = 0$, and none when $r < 0$.

### Absolute-Value Example 1: Width of an Interval

**A bottling line rejects a bottle when its volume $v$, in milliliters, satisfies $|4v - 1320| > 20$. What is the width of the interval of volumes that are NOT rejected?**

1. Not rejected: $|4v - 1320| \\le 20$.
2. Unwrap: $1300 \\le 4v \\le 1340$.
3. Divide by $4$: $325 \\le v \\le 335$.
4. Width: $335 - 325 = 10$.

**Planted choices:** $40$ (the width in terms of $4v$), $5$ (the half-width) and $20$ (the number in the inequality).

### Absolute-Value Example 2: Push the Interval Through a Function

**A courier's trip length $d$, in miles, satisfies $|d - 40| \\le 6$. The fare in dollars is $F = 2.5d + 10$. Which inequality gives every possible fare?**

$34 \\le d \\le 46$. $F$ increases with $d$, so convert both endpoints: $2.5(34) + 10 = 95$ and $2.5(46) + 10 = 125$, so $95 \\le F \\le 125$. **Planted choices:** $34 \\le F \\le 46$ (never converted) and $85 \\le F \\le 115$ (the $+10$ dropped). If the function decreases, the endpoints trade places.

### Absolute-Value Example 3: Counting Solutions

**What is the sum of all solutions of $|x + 4| = 3|x - 4|$?**

Two cases. Same signs: $x + 4 = 3(x - 4)$ gives $x = 8$. Opposite signs: $x + 4 = -3(x - 4)$ gives $x = 2$. Both check, so the sum is $10$. **Planted choices:** $8$ and $2$, each from one case alone.

**The equation $|5x + 15| = k + 4$ has exactly one solution. What is $kx$ for that solution?**

One solution forces the right side to be $0$, so $k = -4$. Then $5x + 15 = 0$, $x = -3$ and $kx = 12$. **Planted choices:** $-4$ and $-3$, the steps on the way.`
    },
    {
      id: 'na1-q6',
      type: 'quiz' as const,
      question: 'What is the sum of all values of $x$ that satisfy the equation $|x - 6| = 2|x|$?',
      options: [
        '$-6$',
        '$-4$',
        '$2$',
        '$8$'
      ],
      correctAnswer: 1,
      explanation: 'Same signs: $x - 6 = 2x$ gives $x = -6$, and $|-12| = 2|-6|$ checks. Opposite signs: $x - 6 = -2x$ gives $x = 2$, and $|-4| = 2|2|$ checks. The sum is $-6 + 2 = -4$. $-6$ and $2$ each come from stopping after one case, and $8$ is the distance between the two solutions instead of their sum.'
    },
    {
      id: 'na1-q7',
      type: 'quiz' as const,
      question: 'At the end of a shift, the charge $c$ left in a tool battery, in percent, satisfies $|c - 45| \\le 15$. The number of hours needed to recharge the battery is $H = 8 - 0.08c$. Which inequality describes all possible values of $H$?',
      options: [
        '$30 \\le H \\le 60$',
        '$2.4 \\le H \\le 4.8$',
        '$4.4 \\le H \\le 6.8$',
        '$3.2 \\le H \\le 5.6$'
      ],
      correctAnswer: 3,
      explanation: 'The charge satisfies $30 \\le c \\le 60$. $H$ decreases as $c$ increases, so the least time comes from $c = 60$: $8 - 4.8 = 3.2$, and the greatest from $c = 30$: $8 - 2.4 = 5.6$. $30 \\le H \\le 60$ is the range of $c$, never converted. $2.4 \\le H \\le 4.8$ computes $0.08c$ and forgets to subtract from $8$, and $4.4 \\le H \\le 6.8$ substitutes the $45$ and the $15$ from the inequality instead of the endpoints.'
    }
  ]
};
