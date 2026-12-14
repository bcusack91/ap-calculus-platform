export const lessonData = {
  topicSlug: 'act-functions-foundations-act',
  sections: [
    {
      id: 'funf1-basics',
      type: 'text' as const,
      content: `# Functions: Foundations

**Part 1 of 2 — Inputs, Outputs and Graphs**

### What a function is

A **function** is a rule. You put a number **in** (the **input**), the rule works on it, and exactly one number comes **out** (the **output**). The same input always gives the same output.

### Reading the notation

$f(x)$ is read "f of x." The letter $f$ is the name of the rule, $x$ is the input, and $f(x)$ is the output. The parentheses hold the input. They do **not** mean multiply.

### Evaluating: put the input in

To find $f(-2)$, write $-2$ in place of every $x$. Always put the input inside parentheses.

**Worked example 1.** If $f(x) = x^2 + 3x - 1$, what is $f(-2)$?

- Step 1. Replace each $x$: $f(-2) = (-2)^2 + 3(-2) - 1$.
- Step 2. Square: $(-2)^2 = 4$. A negative times a negative is positive.
- Step 3. Multiply: $3(-2) = -6$.
- Step 4. Combine from left to right: $4 - 6 - 1 = -3$.

So $f(-2) = -3$.

**The beginner trap.** Typing $-2^2$ with no parentheses. A calculator reads that as $-(2^2) = -4$. Type $(-2)^2$ and you get $4$.

### Working backward: the output is given

"$f(a) = 17$" tells you the **output** is 17. You need the input $a$.

**Worked example 2.** If $f(x) = 2x + 5$ and $f(a) = 17$, what is $a$?

- Step 1. Set the rule equal to the output: $2a + 5 = 17$.
- Step 2. Subtract 5 from both sides: $2a = 12$.
- Step 3. Divide both sides by 2: $a = 6$.

Check: $f(6) = 2(6) + 5 = 17$. Do not compute $f(17)$. That uses 17 as an input, but 17 is the output.

### Reading a table

A table lists inputs in one row and outputs in the other.

| $x$ | $-1$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|
| $g(x)$ | $6$ | $2$ | $-1$ | $0$ |

To find $g(2)$, find 2 in the $x$ row and read below it: $g(2) = -1$. To solve $g(x) = 6$, find 6 in the **output** row and read up: $x = -1$.

### Reading a graph

Every point $(x, y)$ on the graph of $f$ means $f(x) = y$.

- $f(0)$ is where the graph crosses the $y$-axis, the **$y$-intercept**.
- A **zero** is an input that gives an output of 0, a place where the graph crosses the $x$-axis.
- The **maximum value** is the $y$-value of the highest point. The **minimum value** is the $y$-value of the lowest point.

If the highest point is $(2, 9)$, the maximum value is 9, not 2. The 2 only tells you where the maximum happens.`,
    },
    {
      id: 'funf1-q1',
      type: 'quiz' as const,
      question: `If $g(x) = x^2 - 4x + 2$, what is $g(-3)$?`,
      options: [`$-1$`, `$5$`, `$21$`, `$23$`],
      correctAnswer: 3,
      explanation: `Replace each $x$ with $(-3)$: $g(-3) = (-3)^2 - 4(-3) + 2 = 9 + 12 + 2 = 23$. Treating $(-3)^2$ as $-9$ gives $-9 + 12 + 2 = 5$. Treating $-4(-3)$ as $-12$ gives $9 - 12 + 2 = -1$, and leaving off the $+2$ gives 21.`,
    },
    {
      id: 'funf1-q2',
      type: 'quiz' as const,
      question: `A taxi ride of $m$ miles costs $C(m) = 3m + 4$ dollars. If $C(m) = 31$, how many miles long was the ride?`,
      options: [`$9$`, `$\\frac{35}{3}$`, `$27$`, `$97$`],
      correctAnswer: 0,
      explanation: `The cost, 31, is the output, so solve $3m + 4 = 31$: $3m = 27$ and $m = 9$. Using 31 as the input gives $C(31) = 97$. Stopping at $3m = 27$ gives 27, and adding 4 instead of subtracting it gives $\\frac{35}{3}$.`,
    },
    {
      id: 'funf1-q3',
      type: 'quiz' as const,
      question: `The table below gives some values of the function $h$.

| $x$ | $-1$ | $2$ | $4$ | $6$ |
|---|---|---|---|---|
| $h(x)$ | $4$ | $6$ | $2$ | $-1$ |

For what value of $x$ is $h(x) = 2$?`,
      options: [`$-1$`, `$2$`, `$4$`, `$6$`],
      correctAnswer: 2,
      explanation: `The 2 is an output, so find 2 in the $h(x)$ row and read up: $h(4) = 2$, so $x = 4$. The value 6 is $h(2)$, which treats 2 as the input. The value 2 repeats the output itself, and $-1$ is an output in the table, not an input.`,
    },
    {
      id: 'funf1-q4',
      type: 'quiz' as const,
      question: `The graph of $y = f(x)$ for $-4 \\leq x \\leq 6$ has its highest point at $(-1, 8)$ and its lowest point at $(6, -3)$. What is the minimum value of $f$?`,
      options: [`$-4$`, `$-3$`, `$6$`, `$8$`],
      correctAnswer: 1,
      explanation: `The minimum value is the $y$-value of the lowest point, $(6, -3)$, so it is $-3$. The value 6 is the $x$-value where the minimum happens, not the minimum itself. The value 8 is the maximum, and $-4$ is the smallest input in the domain.`,
    },
  ],
}
