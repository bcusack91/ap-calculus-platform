export const actQuadPolyPart2Data = {
  topicSlug: 'act-quadratics-polynomials-act',
  sections: [
    {
      id: 'qdp2-factoring',
      type: 'text' as const,
      content: `# Quadratics & Polynomials

**Part 2 of 3 — Solving Quadratic Equations**

A **quadratic equation** has $x^2$ as its highest power. It usually has two solutions, also called **roots** or **zeros**.

### Solve by factoring

1. Get **zero on one side**.
2. Factor.
3. Set each factor equal to zero.

This works because a product is zero only when one of its factors is zero.

What are the solutions of $x^2 + 2x = 35$?

- Zero on one side: $x^2 + 2x - 35 = 0$
- Factor: $(x + 7)(x - 5) = 0$
- Solve each: $x = -7$ or $x = 5$

**Trap:** the solutions have the **opposite signs** from the numbers in the factors. $(x + 7)$ gives $-7$.

**Trap:** factoring before one side is zero. $x(x + 2) = 35$ tells you nothing about $x$.

### Solve with a square root

When there is no $x$ term, isolate the square and take **both** roots.

- $3x^2 - 75 = 0$ gives $x^2 = 25$, so $x = 5$ or $x = -5$.
- $(x - 2)^2 = 49$ gives $x - 2 = 7$ or $x - 2 = -7$, so $x = 9$ or $x = -5$.

### A word problem

A rectangular garden is 4 feet longer than it is wide, and its area is 96 square feet. What is the width, in feet?

Let the width be $w$. Then $w(w + 4) = 96$, so $w^2 + 4w - 96 = 0$ and $(w + 12)(w - 8) = 0$. A width cannot be negative, so $w = 8$. Check: $8 \\cdot 12 = 96$.

Reread the question before you answer. The width is 8, the length is 12 and the perimeter is 40. All three will be among the choices.

### Backsolve

With four choices you can test each one. For "What are the solutions?", put the values into the original equation on your calculator and keep the choice in which both values work.`
    },
    {
      id: 'qdp2-q1',
      type: 'quiz' as const,
      question: `What are the solutions of $x^2 - 4x = 21$?`,
      options: [`$x = 0$ and $x = 4$`, `$x = 21$ and $x = 25$`, `$x = -7$ and $x = 3$`, `$x = -3$ and $x = 7$`],
      correctAnswer: 3,
      explanation: `Get zero on one side: $x^2 - 4x - 21 = 0$, so $(x - 7)(x + 3) = 0$ and $x = 7$ or $x = -3$. Reading the numbers in the factors as the solutions gives $-7$ and $3$. Factoring $x(x - 4) = 21$ without moving the 21 leads to $0$ and $4$, or to $21$ and $25$ if each factor is set equal to 21.`
    },
    {
      id: 'qdp2-q2',
      type: 'quiz' as const,
      question: `The length of a rectangular poster is 3 inches more than twice its width. The area of the poster is 65 square inches. What is the length of the poster, in inches?`,
      options: [`5`, `6.5`, `13`, `36`],
      correctAnswer: 2,
      explanation: `With width $w$, $w(2w + 3) = 65$, so $2w^2 + 3w - 65 = 0$ and $(2w + 13)(w - 5) = 0$. The width is 5, so the length is $2(5) + 3 = 13$. The choice 5 is the width, 6.5 is the rejected negative solution with its sign dropped, and 36 is the perimeter.`
    },
    {
      id: 'qdp2-formula',
      type: 'text' as const,
      content: `### The quadratic formula

When a quadratic will not factor, use the formula. For $ax^2 + bx + c = 0$:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

What are the solutions of $x^2 - 6x + 2 = 0$?

Here $a = 1$, $b = -6$ and $c = 2$.

- Under the root: $(-6)^2 - 4(1)(2) = 36 - 8 = 28$
- Formula: $x = \\dfrac{6 \\pm \\sqrt{28}}{2} = \\dfrac{6 \\pm 2\\sqrt{7}}{2} = 3 \\pm \\sqrt{7}$

**Traps:** $-b$ is positive when $b$ is negative. The whole top is divided by $2a$, so both the 6 and the $2\\sqrt{7}$ are halved.

**Calculator route:** $3 + \\sqrt{7} \\approx 5.65$. Turn each choice into a decimal and match.

### The discriminant

The number under the root, $b^2 - 4ac$, is the **discriminant**. It tells you how many real solutions there are without solving.

| $b^2 - 4ac$ | Real solutions | Graph |
|---|---|---|
| positive | 2 | crosses the $x$-axis twice |
| zero | 1 | touches the $x$-axis once |
| negative | 0 (two complex solutions) | never meets the $x$-axis |

How many real solutions does $2x^2 + 3x + 5 = 0$ have? $3^2 - 4(2)(5) = 9 - 40 = -31$. Negative, so none.

For what value of $k$ does $x^2 - 10x + k = 0$ have exactly one real solution? Set the discriminant to zero: $100 - 4k = 0$, so $k = 25$.

**Trap:** leaving out $a$ or the 4. Write $a$, $b$ and $c$ down with their signs before you substitute.

### Sum and product of the solutions

For $ax^2 + bx + c = 0$, the two solutions **add to $-\\dfrac{b}{a}$** and **multiply to $\\dfrac{c}{a}$**.

For $2x^2 - 9x + 4 = 0$ the sum is $\\dfrac{9}{2}$ and the product is $\\dfrac{4}{2} = 2$, with no solving. This also finds a missing solution: if one solution is 4, the other is $2 \\div 4 = \\dfrac{1}{2}$.`
    },
    {
      id: 'qdp2-q3',
      type: 'quiz' as const,
      question: `What are the solutions of $x^2 + 4x - 3 = 0$?`,
      options: [`$-2 \\pm \\sqrt{7}$`, `$-2 \\pm \\sqrt{14}$`, `$-2 \\pm 2\\sqrt{7}$`, `$2 \\pm \\sqrt{7}$`],
      correctAnswer: 0,
      explanation: `With $a = 1$, $b = 4$ and $c = -3$: $x = \\frac{-4 \\pm \\sqrt{16 + 12}}{2} = \\frac{-4 \\pm 2\\sqrt{7}}{2} = -2 \\pm \\sqrt{7}$. Halving only the $-4$ leaves $-2 \\pm 2\\sqrt{7}$, and halving the 28 inside the root gives $\\sqrt{14}$. Using $b$ instead of $-b$ gives $2 \\pm \\sqrt{7}$.`
    },
    {
      id: 'qdp2-q4',
      type: 'quiz' as const,
      question: `For what value of $c$ does the equation $4x^2 + 12x + c = 0$ have exactly one real solution?`,
      options: [`3`, `9`, `36`, `144`],
      correctAnswer: 1,
      explanation: `One real solution means the discriminant is zero: $12^2 - 4(4)(c) = 0$, so $144 = 16c$ and $c = 9$. Leaving out $a$ gives $144 = 4c$ and 36, and stopping at $b^2$ gives 144. The choice 3 is $12 \\div 4$, which is not how the discriminant combines $b$ and $a$.`
    },
  ]
}
