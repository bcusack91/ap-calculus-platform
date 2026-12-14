export const lessonData = {
  topicSlug: 'act-sequences-matrices-complex-thirty-plus-act',
  sections: [
    {
      id: 'smct3-complex',
      type: 'text' as const,
      content: `# Sequences, Matrices, Complex Numbers & Vectors: 30+

**Part 3 of 3 — Complex Roots, Quotients and Vector Chains**

Reminder: $i^2 = -1$; the conjugate of $a + bi$ is $a - bi$, and $(a + bi)(a - bi) = a^2 + b^2$.

### Complex solutions of a quadratic

When $b^2 - 4ac < 0$, write $\\sqrt{-k} = i\\sqrt{k}$ inside the quadratic formula, then divide EVERY term of the numerator by $2a$.

**Worked example.** What are the solutions of $2x^2 - 4x + 10 = 0$?

- Discriminant: $(-4)^2 - 4(2)(10) = 16 - 80 = -64$, and $\\sqrt{-64} = 8i$.
- $x = \\dfrac{4 \\pm 8i}{4} = 1 \\pm 2i$.

**Traps.** Dividing only the real part gives $1 \\pm 8i$. Dividing by 2 instead of $2a = 4$ gives $2 \\pm 4i$. Starting from $b$ instead of $-b$ gives $-1 \\pm 2i$.

**Fast check.** For $ax^2 + bx + c$, the two roots add to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$. Here $(1 + 2i) + (1 - 2i) = 2$ and $(1 + 2i)(1 - 2i) = 5$, matching $\\frac{4}{2}$ and $\\frac{10}{2}$. Dividing out a common factor first, here 2, also shrinks the arithmetic.

### Dividing by a complex number

Multiply the top and the bottom by the conjugate of the bottom. The bottom becomes the real number $a^2 + b^2$; then split the top over it.

**Worked example.** Simplify $\\dfrac{5 + 5i}{2 + i}$.

- Top: $(5 + 5i)(2 - i) = 10 - 5i + 10i - 5i^2 = 15 + 5i$.
- Bottom: $(2 + i)(2 - i) = 4 + 1 = 5$.
- Quotient: $3 + i$.

**Traps.** Writing the bottom as $4 - 1 = 3$ treats $i^2$ as $+1$. Dividing real by real and imaginary by imaginary, $\\frac{5}{2} + 5i$, is not division of complex numbers. Forgetting the final division leaves $15 + 5i$.

**Fast check.** Multiply the answer by the bottom: $(3 + i)(2 + i) = 6 + 5i + i^2 = 5 + 5i$. With choices, this check is often faster than dividing.`,
    },
    {
      id: 'smct3-q1',
      type: 'quiz' as const,
      question: `What are the solutions of the equation $3x^2 - 6x + 15 = 0$?`,
      options: [`$-1 \\pm 2i$`, `$1 \\pm 2i$`, `$1 \\pm 12i$`, `$3 \\pm 6i$`],
      correctAnswer: 1,
      explanation: `The discriminant is $36 - 180 = -144$, so $x = \\frac{6 \\pm 12i}{6} = 1 \\pm 2i$. Dividing only the real part by 6 gives $1 \\pm 12i$, and dividing by 2 instead of $2a = 6$ gives $3 \\pm 6i$. Starting from $b = -6$ instead of $-b = 6$ gives $-1 \\pm 2i$.`,
    },
    {
      id: 'smct3-q2',
      type: 'quiz' as const,
      question: `For $i^2 = -1$, which of the following is equal to $\\dfrac{10 - 5i}{2 + i}$?`,
      options: [`$3 - 4i$`, `$5 - 4i$`, `$5 - 5i$`, `$15 - 20i$`],
      correctAnswer: 0,
      explanation: `Multiply top and bottom by $2 - i$: the top is $20 - 20i + 5i^2 = 15 - 20i$ and the bottom is $4 + 1 = 5$, so the quotient is $3 - 4i$. Treating $5i^2$ as $+5$ gives $25 - 20i$ on top and $5 - 4i$. Forgetting to divide by 5 leaves $15 - 20i$, and dividing the parts separately gives $5 - 5i$.`,
    },
    {
      id: 'smct3-cycles-vectors',
      type: 'text' as const,
      content: `### Runs of powers of i

The powers cycle $i, -1, -i, 1$ and repeat every 4, so any 4 consecutive powers add to 0. For a run of consecutive powers: count the terms (last exponent minus first exponent, plus 1), cancel full blocks of 4 from the front, and add only the leftovers.

**Worked example.** What is $i^3 + i^4 + i^5 + \\cdots + i^{12}$?

- Count: $12 - 3 + 1 = 10$ terms.
- The first 8 terms, $i^3$ through $i^{10}$, cancel in two blocks.
- Leftovers: $i^{11} + i^{12} = -i + 1 = 1 - i$.

**Traps.** Counting $12 - 3 = 9$ terms stops the run at $i^{11}$ and leaves only $-i$. Assuming every run adds to 0 gives 0. Reading an even exponent as $+1$, as if $i$ behaved like $-1$, is wrong half the time: $i^{10} = -1$ but $i^{12} = 1$, so always use the remainder after dividing by 4.

### Vector chains with an unknown

Build the combination first: scale, then add or subtract component by component. Only then take the magnitude $\\sqrt{a^2 + b^2}$. The magnitude of a sum is not the sum of the magnitudes.

**Worked example.** $\\mathbf{u} = \\langle 1, k \\rangle$ and $\\mathbf{v} = \\langle 1, 1 \\rangle$. The magnitude of $\\mathbf{u} + 2\\mathbf{v}$ is 5, and $k < 0$. What is $k$?

- $\\mathbf{u} + 2\\mathbf{v} = \\langle 3, k + 2 \\rangle$.
- $9 + (k + 2)^2 = 25$, so $(k + 2)^2 = 16$ and $k + 2 = \\pm 4$.
- $k = 2$ or $k = -6$; the condition keeps $k = -6$.

**Traps.** Taking only $k + 2 = 4$ loses the root the condition wants. Scaling only one component of $\\mathbf{v}$, or setting the sum of the components equal to the magnitude, gives values that look plausible and pass the sign condition. Squaring both sides is the only safe move.`,
    },
    {
      id: 'smct3-q3',
      type: 'quiz' as const,
      question: `For $i^2 = -1$, what is the value of $i^2 + i^3 + i^4 + \\cdots + i^{11}$?`,
      options: [`$0$`, `$-1$`, `$-1 - i$`, `$1 - i$`],
      correctAnswer: 2,
      explanation: `There are $11 - 2 + 1 = 10$ terms. The first 8, $i^2$ through $i^9$, cancel in two blocks of 4, leaving $i^{10} + i^{11} = -1 - i$. Counting only 9 terms leaves just $i^{10}$ and gives $-1$, and assuming the whole run cancels gives 0. Treating $i^{10}$ as $+1$ because 10 is even gives $1 - i$.`,
    },
    {
      id: 'smct3-q4',
      type: 'quiz' as const,
      question: `Vectors $\\mathbf{u} = \\langle k, 2 \\rangle$ and $\\mathbf{v} = \\langle 1, 2 \\rangle$ are given. The magnitude of $\\mathbf{u} + 3\\mathbf{v}$ is 10, and $k < 0$. What is the value of $k$?`,
      options: [`$3$`, `$-1$`, `$-7$`, `$-9$`],
      correctAnswer: 3,
      explanation: `First $\\mathbf{u} + 3\\mathbf{v} = \\langle k + 3, 8 \\rangle$, so $(k + 3)^2 + 64 = 100$, $(k + 3)^2 = 36$, and $k = 3$ or $k = -9$; the condition keeps $-9$. Choosing 3 ignores $k < 0$. Scaling only the second component of $\\mathbf{v}$ gives $\\langle k + 1, 8 \\rangle$ and $k = -7$, and setting $(k + 3) + 8 = 10$ gives $-1$.`,
    },
  ],
}
