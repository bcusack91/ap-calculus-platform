export const actFunctionsPart1Data = {
  topicSlug: 'act-functions-act',
  sections: [
    {
      id: 'fun1-notation',
      type: 'text' as const,
      content: `# Functions

**Part 1 of 3 — Function Notation, Domain & Range**

A **function** is a rule that gives exactly one output for each input. In $f(x)$, read "f of x", $x$ is the **input** and $f(x)$ is the **output**. It never means $f$ times $x$.

### Evaluating with a number

Replace every $x$ with the input, inside parentheses.

**Worked example.** If $f(x) = x^2 - 4x + 1$, what is $f(-3)$?

$f(-3) = (-3)^2 - 4(-3) + 1 = 9 + 12 + 1 = 22$

**Trap.** Without the parentheses, $-3^2$ turns into $-9$ and $-4(-3)$ turns into $-12$. On a calculator, type $(-3)^2$.

### Evaluating with an expression

The input can be an expression. Replace every $x$ with the whole expression.

**Worked example.** If $f(x) = x^2 + 2x$, which expression equals $f(x - 3)$?

1. Substitute: $(x - 3)^2 + 2(x - 3)$.
2. Expand: $x^2 - 6x + 9 + 2x - 6$.
3. Combine: $x^2 - 4x + 3$.

**Trap.** $f(x - 3)$ is not $f(x) - 3$, and $(x - 3)^2$ is not $x^2 + 9$. Quick check: let $x = 5$. Then $f(2) = 8$, and the right choice must give 8 when $x = 5$.

### Working backward

"$g(a) = 16$" says the **output** is 16 and asks for the input.

**Worked example.** If $g(x) = 3x - 5$ and $g(a) = 16$, then $3a - 5 = 16$, so $a = 7$. The trap is computing $g(16) = 43$.

**Worked example.** If $f(x) = x^2 + kx$ and $f(2) = 14$, what is $f(-1)$? First find $k$: $4 + 2k = 14$, so $k = 5$. Then $f(-1) = 1 - 5 = -4$.

### Tables and lists of values

A table is read the same way: find the input, read off the output.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 5 | 3 | 0 | 2 |

Here $f(3) = 2$. Asked "for what $x$ is $f(x) = 3$?", search the output row for 3 and read back: $x = 1$.
`,
    },
    {
      id: 'fun1-q1',
      type: 'quiz' as const,
      question: `If $h(t) = 2t^2 - 3t - 5$, what is $h(-4)$?`,
      options: [`$-25$`, `$15$`, `$39$`, `$71$`],
      correctAnswer: 2,
      explanation: `$h(-4) = 2(-4)^2 - 3(-4) - 5 = 32 + 12 - 5 = 39$. Treating $(-4)^2$ as $-16$ gives $-32 + 12 - 5 = -25$, and treating $-3(-4)$ as $-12$ gives $32 - 12 - 5 = 15$. Squaring $2 \\cdot (-4)$ instead of only $-4$ gives 71.`,
    },
    {
      id: 'fun1-q2',
      type: 'quiz' as const,
      question: `For the function $f(x) = x^2 - 5x$, which expression is equal to $f(x + 2)$?`,
      options: [`$x^2 - 5x + 2$`, `$x^2 - x - 6$`, `$x^2 - 5x - 6$`, `$x^2 - x + 2$`],
      correctAnswer: 1,
      explanation: `$f(x + 2) = (x + 2)^2 - 5(x + 2) = x^2 + 4x + 4 - 5x - 10 = x^2 - x - 6$. Adding 2 to the output instead of the input gives $x^2 - 5x + 2$. Squaring term by term, so that $(x + 2)^2$ becomes $x^2 + 4$, gives $x^2 - 5x - 6$, and failing to distribute the $-5$ to the 2 gives $x^2 - x + 2$.`,
    },
    {
      id: 'fun1-domain',
      type: 'text' as const,
      content: `### Domain: which inputs are allowed

The **domain** is the set of all inputs that give a real output. On the ACT, two things break a function:

- **Dividing by zero.** Set the denominator equal to 0 and exclude those values.
- **A square root of a negative.** Set the inside $\\geq 0$ and solve.

**Worked example.** Which values of $x$ are not in the domain of $f(x) = \\frac{x + 1}{x^2 - 25}$?

$x^2 - 25 = 0$ gives $x = 5$ and $x = -5$. Both are excluded. The numerator does not matter: an output of 0 is allowed.

**Worked example.** What is the domain of $g(x) = \\sqrt{2x + 10}$?

$2x + 10 \\geq 0$, so $x \\geq -5$. Zero inside a root is fine, so the sign is $\\geq$.

Two details the harder questions use:

- A root in a denominator cannot be zero either: $\\frac{1}{\\sqrt{x - 4}}$ needs $x > 4$.
- With two restrictions, both must hold: $\\sqrt{x - 1} + \\sqrt{6 - x}$ needs $x \\geq 1$ and $x \\leq 6$, so $1 \\leq x \\leq 6$.

### Range: which outputs come out

The **range** is the set of all outputs. Key fact: $x^2$, $|x|$ and $\\sqrt{x}$ are never negative.

**Worked example.** What is the range of $f(x) = x^2 + 3$? Since $x^2 \\geq 0$, the smallest output is 3. Range: $y \\geq 3$.

**Worked example.** What is the range of $h(x) = 4 - |x|$? Since $|x| \\geq 0$, subtracting it can only lower the output from 4. Range: $y \\leq 4$.

### Domain and range from a graph

Domain is how far the graph reaches left to right ($x$-values). Range is how far it reaches bottom to top ($y$-values).

**Worked example.** A graph is the line segment from $(-2, 5)$ to $(4, -1)$, endpoints included. Domain: $-2 \\leq x \\leq 4$. Range: $-1 \\leq y \\leq 5$.

A rule with a limited domain works the same way. If $f(x) = 2x + 1$ for $0 \\leq x \\leq 4$, the outputs run from $f(0) = 1$ to $f(4) = 9$: range $1 \\leq y \\leq 9$.

**Trap.** Giving the domain when the question asks for the range.
`,
    },
    {
      id: 'fun1-q3',
      type: 'quiz' as const,
      question: `What is the domain of the function $f(x) = \\frac{5}{\\sqrt{x - 6}}$ over the real numbers?`,
      options: [`$x > 6$`, `$x \\geq 6$`, `$x \\neq 6$`, `$x > -6$`],
      correctAnswer: 0,
      explanation: `The inside of the root must not be negative, and because the root is in the denominator it cannot be zero either, so $x - 6 > 0$ and $x > 6$. Writing $x \\geq 6$ allows $x = 6$, which divides by zero. Writing $x \\neq 6$ handles the denominator but lets in values such as $x = 2$ that put a negative under the root.`,
    },
    {
      id: 'fun1-q4',
      type: 'quiz' as const,
      question: `The function $f(x) = 3x - 2$ is defined only for $-1 \\leq x \\leq 4$. What is the range of $f$?`,
      options: [`$-1 \\leq y \\leq 4$`, `$-3 \\leq y \\leq 12$`, `$-2 \\leq y \\leq 10$`, `$-5 \\leq y \\leq 10$`],
      correctAnswer: 3,
      explanation: `The graph is a rising line segment, so the outputs run from $f(-1) = -5$ to $f(4) = 10$, and the range is $-5 \\leq y \\leq 10$. The interval $-1 \\leq y \\leq 4$ is the domain, not the range. Multiplying by 3 but forgetting to subtract 2 gives $-3 \\leq y \\leq 12$.`,
    },
  ],
}
