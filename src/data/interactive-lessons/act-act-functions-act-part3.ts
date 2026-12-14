export const actFunctionsPart3Data = {
  topicSlug: 'act-functions-act',
  sections: [
    {
      id: 'fun3-graphs',
      type: 'text' as const,
      content: `# Functions

**Part 3 of 3 — Function Graphs & Transformations**

### What a point on a graph tells you

A point $(a, b)$ on the graph of $y = f(x)$ means $f(a) = b$.

- **Zeros** (the $x$-intercepts): where the graph meets the $x$-axis, so $f(x) = 0$.
- **$y$-intercept**: the value $f(0)$.
- **Maximum and minimum values**: the $y$-values of the highest and lowest points.
- **Increasing**: the graph rises as you move left to right. **Decreasing**: it falls. These intervals are always given in $x$-values.

### Worked example: reading a graph

The graph of $y = f(x)$ is made of straight segments joining $(-4, 2)$, $(-1, -4)$, $(1, 4)$ and $(5, 2)$ in order. Sketch it.

- **Maximum value:** the highest point is $(1, 4)$, so the maximum is 4. The trap is answering 1, the $x$-value where it happens.
- **Minimum value:** $-4$, at $x = -1$.
- **Increasing:** only on the middle segment, $-1 < x < 1$.
- **Zeros:** the graph crosses the $x$-axis twice, once going down and once coming back up, so there are 2 zeros.

### How many solutions does f(x) = k have?

Draw the horizontal line $y = k$ and count the points where it meets the graph.

For the graph above and $f(x) = 3$: the first segment runs from height 2 down to $-4$, so it never reaches 3. The second rises from $-4$ to 4 and passes 3 once. The third falls from 4 to 2 and passes 3 once. Two solutions.

### Positive and negative

$f(x) > 0$ where the graph is above the $x$-axis and $f(x) < 0$ where it is below. A parabola that opens downward with zeros at 1 and 5 is positive only for $1 < x < 5$.
`,
    },
    {
      id: 'fun3-q1',
      type: 'quiz' as const,
      question: `The graph of $y = g(x)$ consists of straight segments joining the points $(-5, -1)$, $(-2, 5)$, $(2, -3)$ and $(6, 3)$ in that order. On which interval is $g$ decreasing?`,
      options: [`$-5 < x < -2$`, `$-3 < x < 5$`, `$-2 < x < 2$`, `$2 < x < 6$`],
      correctAnswer: 2,
      explanation: `The graph falls only on the middle segment, from $(-2, 5)$ down to $(2, -3)$, so $g$ is decreasing for $-2 < x < 2$. The interval $-3 < x < 5$ uses the $y$-values of that segment instead of its $x$-values. On $-5 < x < -2$ and on $2 < x < 6$ the graph rises, so $g$ is increasing there.`,
    },
    {
      id: 'fun3-q2',
      type: 'quiz' as const,
      question: `The graph of $y = f(x)$ is a parabola that opens downward. Its vertex is $(3, 8)$ and it crosses the $x$-axis at $x = 1$ and $x = 5$. Which statement must be true?`,
      options: [`The maximum value of $f$ is 3.`, `$f(x) > 0$ for $1 < x < 5$.`, `$f$ is increasing for $x > 3$.`, `$f(0)$ is a positive number.`],
      correctAnswer: 1,
      explanation: `A parabola that opens downward is above the $x$-axis only between its zeros, so $f(x) > 0$ for $1 < x < 5$. The maximum value is the $y$-value of the vertex, 8, not the $x$-value 3. To the right of the vertex the graph falls, and $x = 0$ lies outside the zeros, where the graph is below the axis.`,
    },
    {
      id: 'fun3-transform',
      type: 'text' as const,
      content: `### Shifts

| New equation | What happens to the graph of $y = f(x)$ |
|---|---|
| $y = f(x) + k$ | up $k$ |
| $y = f(x) - k$ | down $k$ |
| $y = f(x - h)$ | right $h$ |
| $y = f(x + h)$ | left $h$ |

A change **outside** $f$ moves the graph vertically, the way it looks. A change **inside** the parentheses moves it horizontally, the **opposite** of how it looks.

**Worked example.** The graph of $y = x^2$ is shifted 3 units right and 2 units down. Its equation is $y = (x - 3)^2 - 2$, and the vertex moves from $(0, 0)$ to $(3, -2)$.

**Worked example.** The point $(2, 5)$ is on $y = f(x)$. Which point is on $y = f(x + 4) - 1$? Left 4 and down 1: $(-2, 4)$.

### Reflections and stretches

| New equation | Effect | A point $(x, y)$ goes to |
|---|---|---|
| $y = -f(x)$ | flip over the $x$-axis | $(x, -y)$ |
| $y = f(-x)$ | flip over the $y$-axis | $(-x, y)$ |
| $y = a \\cdot f(x)$ | vertical stretch by $a$ (a shrink if $0 < a < 1$) | $(x, ay)$ |

**Worked example.** A function $f$ has zeros at $-1$ and 4 and a maximum value of 6. For $y = -2f(x)$, every $y$-value is multiplied by $-2$. The zeros stay at $-1$ and 4, because $-2 \\cdot 0 = 0$. The maximum of 6 becomes a minimum of $-12$.

A horizontal shift does move the zeros: $y = f(x - 3)$ has zeros at 2 and 7.

### More than one change

Follow the order of operations on the output: multiply first, then add.

**Worked example.** The point $(1, 3)$ is on $y = f(x)$. On $y = -2f(x) + 5$, the $x$-value stays 1 and the $y$-value becomes $-2(3) + 5 = -1$, so the point is $(1, -1)$.

**Worked example.** The graph of $y = x^2 + 2x$ is reflected over the $x$-axis and then shifted up 4. Negate the whole rule, then add: $y = -(x^2 + 2x) + 4 = -x^2 - 2x + 4$.

**Trap.** Negating only the first term, or shifting before reflecting.
`,
    },
    {
      id: 'fun3-q3',
      type: 'quiz' as const,
      question: `The graph of $y = \\sqrt{x}$ is shifted 5 units to the left and 2 units up. Which equation describes the new graph?`,
      options: [`$y = \\sqrt{x - 5} + 2$`, `$y = \\sqrt{x + 2} - 5$`, `$y = \\sqrt{x - 2} + 5$`, `$y = \\sqrt{x + 5} + 2$`],
      correctAnswer: 3,
      explanation: `A shift left 5 replaces $x$ with $x + 5$, and a shift up 2 adds 2 outside the root: $y = \\sqrt{x + 5} + 2$. Writing $x - 5$ inside moves the graph right, because horizontal changes act opposite to how they look. The two choices with a 2 inside the root swap the horizontal and vertical amounts.`,
    },
    {
      id: 'fun3-q4',
      type: 'quiz' as const,
      question: `The point $(-3, 4)$ is on the graph of $y = f(x)$. Which point must be on the graph of $y = -2f(x) + 1$?`,
      options: [`$(-3, -10)$`, `$(-3, -7)$`, `$(3, -7)$`, `$(-3, 9)$`],
      correctAnswer: 1,
      explanation: `Nothing changes inside the parentheses, so $x$ stays $-3$, and the new $y$-value is $-2(4) + 1 = -7$. Adding 1 before multiplying gives $-2(5) = -10$, and dropping the negative gives $8 + 1 = 9$. The point $(3, -7)$ also flips the sign of $x$, which only $f(-x)$ would do.`,
    },
  ],
}
