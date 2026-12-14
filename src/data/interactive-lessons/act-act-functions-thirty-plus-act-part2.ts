export const lessonData = {
  topicSlug: 'act-functions-thirty-plus-act',
  sections: [
    {
      id: 'funt2-composition',
      type: 'text' as const,
      content: `# Functions: 30+

**Part 2 of 3 — Composition, Inverses and Piecewise Equations**

Reminder: $f(g(x))$, also written $(f \\circ g)(x)$, means $g$ first, then $f$.

### Self-composition with a constant

$f(f(3))$ feeds an output back in as the next input. When the rule has an unknown constant, carry the constant through both steps and solve only once, at the end.

**Worked example.** For $f(x) = 2x - k$, where $k$ is a constant, $f(f(3)) = 0$. What is $k$?

- Inside: $f(3) = 6 - k$.
- Outside: $f(6 - k) = 2(6 - k) - k = 12 - 3k$.
- Solve: $12 - 3k = 0$, so $k = 4$.
- Check: $f(3) = 2$ and $f(2) = 0$.

**Traps.** Setting the inside value $f(3)$ equal to 0 gives $k = 6$. Forgetting the second $-k$ gives $12 - 2k = 0$, also $k = 6$. If the constant appears squared after expanding, expect two roots and use any condition in the stem, such as "positive", to pick one.

### Equations between the two orders

When a question sets $f(g(x)) = g(f(x))$, build both compositions, set them equal, and solve. Expand every square in full.

**Worked example.** Let $f(x) = x + 3$ and $g(x) = x^2$. For what value of $x$ is $f(g(x)) = g(f(x))$?

- $f(g(x)) = x^2 + 3$.
- $g(f(x)) = (x + 3)^2 = x^2 + 6x + 9$.
- Set equal: $x^2 + 3 = x^2 + 6x + 9$, so $6x = -6$ and $x = -1$.
- Check: $f(g(-1)) = 1 + 3 = 4$ and $g(f(-1)) = 2^2 = 4$.

**Trap.** Squaring term by term, $(x + 3)^2 = x^2 + 9$, turns the equation into $3 = 9$ and suggests that no value works. When "no solution" appears as a choice, recheck every square before choosing it.`,
    },
    {
      id: 'funt2-q1',
      type: 'quiz' as const,
      question: `For the function $g(x) = kx + 3$, where $k$ is a positive constant, $g(g(1)) = 21$. What is the value of $k$?`,
      options: [`$18$`, `$6$`, `$3$`, `$-6$`],
      correctAnswer: 2,
      explanation: `$g(1) = k + 3$, so $g(g(1)) = k(k + 3) + 3 = 21$, which gives $k^2 + 3k - 18 = 0$ and $(k + 6)(k - 3) = 0$; the positive root is 3. The root $-6$ breaks the condition that $k$ is positive, and factoring with the signs reversed gives 6. Setting the inside value $g(1)$ equal to 21 gives 18.`,
    },
    {
      id: 'funt2-q2',
      type: 'quiz' as const,
      question: `Let $f(x) = x^2 - 4$ and $g(x) = x + 2$. For what value of $x$ is $f(g(x)) = g(f(x))$?`,
      options: [`$\\frac{1}{2}$`, `$-\\frac{1}{2}$`, `$-\\frac{3}{2}$`, `No value of $x$`],
      correctAnswer: 1,
      explanation: `$f(g(x)) = (x + 2)^2 - 4 = x^2 + 4x$ and $g(f(x)) = x^2 - 4 + 2 = x^2 - 2$, so $4x = -2$ and $x = -\\frac{1}{2}$. Squaring $x + 2$ term by term gives $x^2 = x^2 - 2$ and the false conclusion that no value works. Forgetting the $-4$ in $f(g(x))$ gives $-\\frac{3}{2}$, and a sign slip in the last step gives $\\frac{1}{2}$.`,
    },
    {
      id: 'funt2-inverse-piecewise',
      type: 'text' as const,
      content: `### Inverse statements are output statements

$f^{-1}(p) = q$ means exactly $f(q) = p$. Translate first; you rarely need the inverse rule itself. On a graph, $(a, b)$ on $f$ means $(b, a)$ on $f^{-1}$.

**Worked example.** For $f(x) = \\frac{x + c}{2}$, where $c$ is a constant, $f^{-1}(5) = 4$. What is $c$?

- Translate: $f(4) = 5$.
- Solve: $\\frac{4 + c}{2} = 5$, so $4 + c = 10$ and $c = 6$.

**Trap.** Reading the statement as $f(5) = 4$ gives $\\frac{5 + c}{2} = 4$ and $c = 3$. Many of these items then ask for a further output, so finding the constant is only the middle step.

### Piecewise equations: solve, then check the conditions

To solve $f(x) = k$ for a piecewise $f$, solve with **every** rule, then keep only the answers that satisfy that rule's own condition.

**Worked example.** $f(x) = x^2 + 1$ for $x \\leq 2$ and $f(x) = 4x - 3$ for $x > 2$. Solve $f(x) = 10$.

- First rule: $x^2 = 9$, so $x = 3$ or $x = -3$. Only $-3$ satisfies $x \\leq 2$.
- Second rule: $4x = 13$, so $x = 3.25$, which satisfies $x > 2$.
- Solutions: $-3$ and $3.25$.

**Traps.** Keeping $x = 3$ ignores the condition; in fact $f(3) = 9$. Dropping $-3$ forgets the negative square root. A boundary value counts only for the rule whose condition includes it ($\\leq$ or $\\geq$), and a rule can give no valid answer at all.`,
    },
    {
      id: 'funt2-q3',
      type: 'quiz' as const,
      question: `For the function $g(x) = 5x - b$, where $b$ is a constant, $g^{-1}(7) = 2$. What is the value of $g(4)$?`,
      options: [`$23$`, `$17$`, `$3$`, `$-13$`],
      correctAnswer: 1,
      explanation: `$g^{-1}(7) = 2$ means $g(2) = 7$, so $10 - b = 7$, $b = 3$, and $g(4) = 20 - 3 = 17$. Reading it as $g(7) = 2$ gives $b = 33$ and $g(4) = -13$. Stopping at the constant gives 3, and solving $10 - b = 7$ as $b = -3$ gives 23.`,
    },
    {
      id: 'funt2-q4',
      type: 'quiz' as const,
      question: `A function is defined by $h(x) = x^2 - 5$ for $x < 2$ and $h(x) = 3x - 2$ for $x \\geq 2$. What are all values of $x$ for which $h(x) = 4$?`,
      options: [`$-3$ and $2$`, `$-3$ only`, `$2$ and $3$`, `$-3$, $2$, and $3$`],
      correctAnswer: 0,
      explanation: `The first rule gives $x^2 = 9$, so $x = \\pm 3$, but only $-3$ satisfies $x < 2$; the second rule gives $3x = 6$, so $x = 2$, which satisfies $x \\geq 2$. Listing 3 as well ignores the first rule's condition, since $h(3) = 7$. Answering $-3$ only drops the boundary solution, and $2$ and $3$ forgets the negative root.`,
    },
  ],
}
