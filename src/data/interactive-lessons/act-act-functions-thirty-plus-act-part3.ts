export const lessonData = {
  topicSlug: 'act-functions-thirty-plus-act',
  sections: [
    {
      id: 'funt3-transform-sets',
      type: 'text' as const,
      content: `# Functions: 30+

**Part 3 of 3 — Transformations and Reading Graphs**

Reminder: changes **outside** $f$ act on outputs ($y$-values). Changes **inside** act on inputs ($x$-values), in the opposite direction from how they look.

### Moving a whole range

For a range question, push both ends of the old range through the outside operations in order: multiply first, then add. A negative multiplier swaps which end is on top. Inside changes such as $f(x + 7)$ slide the graph sideways and never change the range.

**Worked example.** A function $f$ has range $-1 \\leq y \\leq 5$. What is the range of $g(x) = 4 - 2f(x)$?

- Multiply each end by $-2$: $-1$ becomes 2 and 5 becomes $-10$.
- Add 4: 6 and $-6$.
- Range: $-6 \\leq y \\leq 6$.

**Trap.** Computing $4 - 2$ first, as if the rule were $2f(x)$, gives $-2 \\leq y \\leq 10$. Order of operations still applies to transformations.

### Moving zeros and points

Zeros are $x$-values, so only inside changes move them. Set the inside equal to each old zero and solve.

**Worked example.** A function $f$ has zeros at $-1$ and 6. What are the zeros of $g(x) = -3f(2x)$?

- $g(x) = 0$ exactly when $f(2x) = 0$, that is, when $2x = -1$ or $2x = 6$.
- So $x = -\\frac{1}{2}$ or $x = 3$.

**Traps.** Multiplying the old zeros by 2 gives $-2$ and 12; an inside factor divides. The $-3$ outside does nothing to the zeros, because $-3 \\cdot 0 = 0$. For a single point, do both jobs: inside changes move $x$, outside changes move $y$.`,
    },
    {
      id: 'funt3-q1',
      type: 'quiz' as const,
      question: `A function $f$ has range $-3 \\leq y \\leq 4$. What is the range of $h(x) = -2f(x - 5) + 3$?`,
      options: [`$-3 \\leq y \\leq 11$`, `$-14 \\leq y \\leq 0$`, `$-8 \\leq y \\leq 6$`, `$-5 \\leq y \\leq 9$`],
      correctAnswer: 3,
      explanation: `The inside shift does not affect the range; multiplying the ends by $-2$ gives 6 and $-8$, and adding 3 gives 9 and $-5$, so the range is $-5 \\leq y \\leq 9$. Leaving off the $+3$ gives $-8 \\leq y \\leq 6$. Dropping the negative sign gives $-3 \\leq y \\leq 11$, and adding 3 before multiplying gives $-14 \\leq y \\leq 0$.`,
    },
    {
      id: 'funt3-q2',
      type: 'quiz' as const,
      question: `The zeros of a function $f$ are $-3$ and $5$. What are the zeros of $g(x) = -4f(x - 2)$?`,
      options: [`$-1$ and $7$`, `$-3$ and $5$`, `$-5$ and $3$`, `$-20$ and $12$`],
      correctAnswer: 0,
      explanation: `Set the inside equal to each old zero: $x - 2 = -3$ gives $-1$ and $x - 2 = 5$ gives 7; the $-4$ outside leaves zeros alone. Shifting left instead of right gives $-5$ and 3. Multiplying the zeros by $-4$ gives $12$ and $-20$, and assuming neither change moves the zeros gives $-3$ and 5.`,
    },
    {
      id: 'funt3-graphs',
      type: 'text' as const,
      content: `### Order of transformations in an equation

Apply the steps to the equation in the order stated.

- A reflection over the $x$-axis negates the **whole** current rule, including anything already added.
- A horizontal shift replaces **every** $x$ with $x - h$ (right $h$) or $x + h$ (left $h$), in every term.

**Worked example.** The graph of $y = x^2 + 2x$ is shifted 1 unit down and then reflected over the $x$-axis. Which equation describes the result?

- Shift down: $y = x^2 + 2x - 1$.
- Reflect: $y = -(x^2 + 2x - 1) = -x^2 - 2x + 1$.

**Traps.** Reflecting first gives $-x^2 - 2x - 1$. Negating only the first term gives $-x^2 + 2x - 1$. Replacing $x$ with $-x$ reflects over the $y$-axis instead.

### Counting solutions of f(x) = k

The solutions of $f(x) = k$ are where the horizontal line $y = k$ meets the graph. For a graph made of segments, list each segment's span of $y$-values and count the spans that contain $k$. A vertex shared by two segments is one point, so count it once.

**Worked example.** The graph of $f$ joins $(-4, -2)$, $(-1, 5)$, $(2, 1)$ and $(5, 7)$ with straight segments, in that order. How many solutions does $f(x) = 3$ have, and how many does $f(x) = 5$ have?

- Spans: $-2$ to 5, then 5 to 1, then 1 to 7.
- 3 lies strictly inside all three spans: three solutions.
- 5 is the shared vertex $(-1, 5)$, one point, and the third segment reaches 5 once more: two solutions.

**Trap.** Counting the shared vertex once for each segment gives three for $k = 5$. To get exactly $n$ solutions, pick a $k$ strictly inside $n$ spans that avoids every vertex height.`,
    },
    {
      id: 'funt3-q3',
      type: 'quiz' as const,
      question: `The graph of $y = x^2 - 6x$ is reflected over the $x$-axis, and the result is then shifted 2 units to the left. Which equation describes the final graph?`,
      options: [`$y = -x^2 + 6x + 2$`, `$y = -x^2 + 10x - 16$`, `$y = -x^2 - 10x - 16$`, `$y = -x^2 + 2x + 8$`],
      correctAnswer: 3,
      explanation: `Reflecting gives $y = -x^2 + 6x$, and shifting left 2 replaces $x$ with $x + 2$: $-(x + 2)^2 + 6(x + 2) = -x^2 + 2x + 8$. Replacing $x$ with $x - 2$ shifts right and gives $-x^2 + 10x - 16$. Adding 2 outside, a vertical shift, gives $-x^2 + 6x + 2$, and negating only the first term before shifting gives $-x^2 - 10x - 16$.`,
    },
    {
      id: 'funt3-q4',
      type: 'quiz' as const,
      question: `The graph of $y = g(x)$ consists of straight segments joining the points $(-6, 1)$, $(-3, 6)$, $(0, -2)$, $(3, 4)$, and $(6, 0)$ in that order. For which value of $k$ does the equation $g(x) = k$ have exactly four solutions?`,
      options: [`$-2$`, `$-1$`, `$0$`, `$2$`],
      correctAnswer: 3,
      explanation: `The spans are 1 to 6, 6 to $-2$, $-2$ to 4, and 4 to 0, and 2 lies strictly inside all four, so $g(x) = 2$ has four solutions. The line $y = 0$ misses the first segment and meets the endpoint $(6, 0)$, for three solutions. The line $y = -1$ meets only the two middle segments, and $y = -2$ touches only the vertex $(0, -2)$, once.`,
    },
  ],
}
