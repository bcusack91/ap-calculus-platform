export const lessonData = {
  topicSlug: 'act-functions-thirty-plus-act',
  sections: [
    {
      id: 'funt1-expressions',
      type: 'text' as const,
      content: `# Functions: 30+

**Part 1 of 3 — Expression Inputs and Domain Counting**

Reminder: $f(\\text{anything})$ means replace every $x$ with that anything, in parentheses.

### Differences of outputs

Hard items ask for $f(a + h) - f(a)$. Build each piece in full, then subtract, spreading the minus sign over every term of $f(a)$.

**Worked example.** For $f(x) = 2x^2 + x$, which expression equals $f(a + 2) - f(a)$?

- $f(a + 2) = 2(a^2 + 4a + 4) + (a + 2) = 2a^2 + 9a + 10$.
- $f(a) = 2a^2 + a$.
- Difference: $8a + 10$.

**Traps.** $f(a + 2) - f(a)$ is not $f(2)$, which is 10 here. Writing $(a + 2)^2$ as $a^2 + 4$ also collapses the answer to 10. Both slips land on the same wrong choice.

**Fast check.** Pick $a = 1$: $f(3) - f(1) = 21 - 3 = 18$, and $8(1) + 10 = 18$. Test each choice with the same number and only one survives.

### Find the hidden constant first

When the rule contains a letter such as $k$ and one output is given, the question is two problems: solve for $k$, then evaluate at the new input.

**Worked example.** For $g(x) = kx^2 - 3x + 1$, $g(-2) = 23$. What is $g(3)$?

- $k(4) + 6 + 1 = 23$, so $4k = 16$ and $k = 4$.
- $g(3) = 4(9) - 9 + 1 = 28$.

**Traps.** Stopping at $k = 4$, which is always among the choices. Writing $-3(-2)$ as $-6$ gives $4k = 28$, $k = 7$, and a final answer of 55.`,
    },
    {
      id: 'funt1-q1',
      type: 'quiz' as const,
      question: `For the function $f(x) = x^2 + 5x$, which expression is equal to $f(t + 3) - f(t)$?`,
      options: [`$6t + 24$`, `$6t + 12$`, `$16t + 24$`, `$24$`],
      correctAnswer: 0,
      explanation: `$f(t + 3) = t^2 + 6t + 9 + 5t + 15 = t^2 + 11t + 24$, and subtracting $f(t) = t^2 + 5t$ leaves $6t + 24$. Treating the difference as $f(3)$, or squaring $t + 3$ term by term, gives 24. Multiplying only the $t$ by 5 gives $6t + 12$, and subtracting only the $t^2$ of $f(t)$ gives $16t + 24$.`,
    },
    {
      id: 'funt1-q2',
      type: 'quiz' as const,
      question: `For the function $h(x) = ax^2 + 2x - 5$, where $a$ is a constant, $h(-3) = 25$. What is the value of $h(2)$?`,
      options: [`$-17$`, `$4$`, `$15$`, `$20$`],
      correctAnswer: 2,
      explanation: `First $9a - 6 - 5 = 25$, so $9a = 36$ and $a = 4$; then $h(2) = 16 + 4 - 5 = 15$. Stopping at the constant gives 4. Treating $(-3)^2$ as $-9$ gives $a = -4$ and $h(2) = -17$, and dropping the $-5$ in the last step gives 20.`,
    },
    {
      id: 'funt1-domain',
      type: 'text' as const,
      content: `### Domain with several restrictions

Every restriction must hold at once. List them, solve each, then take the overlap.

- Even root: inside $\\geq 0$.
- Denominator: not 0.
- Root in a denominator: inside $> 0$, strictly.

**Worked example.** How many integers are in the domain of $f(x) = \\sqrt{x + 3} + \\frac{1}{\\sqrt{8 - x}}$?

- $x + 3 \\geq 0$ gives $x \\geq -3$.
- $8 - x > 0$ gives $x < 8$, strict because this root is in a denominator.
- Together: $-3 \\leq x < 8$, the integers $-3$ through $7$.
- Count: $7 - (-3) + 1 = 11$.

**Traps.** Subtracting the ends without adding 1 gives 10. Allowing $x = 8$ divides by zero and gives 12.

### The counting rule

The integers from $m$ to $n$, both included, number $n - m + 1$. Then remove each integer that a denominator kills **inside** the interval. A zero of the denominator outside the interval was never counted, so it costs nothing.

**Worked example.** How many integers are in the domain of $g(x) = \\frac{\\sqrt{x + 2} \\cdot \\sqrt{6 - x}}{x^2 - 9}$?

- The roots need $x \\geq -2$ and $x \\leq 6$: the integers $-2$ through $6$, which number 9.
- The denominator is zero at $x = 3$ and $x = -3$. Only 3 is inside the interval.
- Count: $9 - 1 = 8$.

**Traps.** Removing both 3 and $-3$ gives 7. Cancelling a factor such as $x$ from a denominator like $x^2 - 4x$ hides an excluded value, so always find the zeros of the original denominator before simplifying.`,
    },
    {
      id: 'funt1-q3',
      type: 'quiz' as const,
      question: `How many integers are in the domain of the real-valued function $f(x) = \\frac{\\sqrt{2x + 6}}{\\sqrt{9 - x}}$?`,
      options: [`$11$`, `$12$`, `$13$`, `$15$`],
      correctAnswer: 1,
      explanation: `The top needs $2x + 6 \\geq 0$, so $x \\geq -3$, and the root in the bottom needs $9 - x > 0$, so $x < 9$; the integers $-3$ through $8$ number 12. Allowing $x = 9$, which divides by zero, gives 13. Subtracting the ends without adding 1 gives 11, and reading $2x + 6 \\geq 0$ as $x \\geq -6$ gives 15.`,
    },
    {
      id: 'funt1-q4',
      type: 'quiz' as const,
      question: `How many integers are in the domain of the real-valued function $g(x) = \\frac{\\sqrt{x + 1} + \\sqrt{7 - x}}{x^2 - 4x}$?`,
      options: [`$9$`, `$8$`, `$7$`, `$5$`],
      correctAnswer: 2,
      explanation: `The roots allow $-1 \\leq x \\leq 7$, which holds 9 integers, and the denominator $x(x - 4)$ removes 0 and 4, leaving 7. Ignoring the denominator gives 9. Dividing $x^2 - 4x$ by $x$ loses the excluded 0 and gives 8, and treating the root conditions as strict drops both endpoints and gives 5.`,
    },
  ],
}
