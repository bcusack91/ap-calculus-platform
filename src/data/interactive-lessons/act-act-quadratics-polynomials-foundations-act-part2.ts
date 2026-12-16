export const lessonData = {
  topicSlug: 'act-quadratics-polynomials-foundations-act',
  sections: [
    {
      id: 'qdpf2-solving',
      type: 'text' as const,
      content: `# Quadratics & Polynomials: Foundations

**Part 2 of 2 — Solving Quadratics and Reading Parabolas**

A **quadratic equation** has $x^2$ as its highest power, such as $x^2 - 5x + 6 = 0$. A **solution** (also called a **root** or a **zero**) is a value of $x$ that makes the equation true. Most quadratics have two solutions.

### The zero product rule

If two numbers multiply to 0, one of them must be 0. So if $(x - 4)(x + 1) = 0$, then $x - 4 = 0$ or $x + 1 = 0$. That gives $x = 4$ or $x = -1$.

**Trap:** each solution has the **opposite sign** of the number in its factor. $(x + 1)$ gives $-1$, not $1$.

### Solving by factoring

**Worked example.** Solve $x^2 + 2x - 15 = 0$.

**Step 1.** One side is already 0.

**Step 2.** Find two numbers that multiply to $-15$ and add to $2$: they are $5$ and $-3$.

**Step 3.** Factor: $(x + 5)(x - 3) = 0$.

**Step 4.** Set each factor to 0: $x = -5$ or $x = 3$.

Check $x = 3$: $9 + 6 - 15 = 0$. It works.

### Solving with a square root

When there is no plain $x$ term, get $x^2$ alone, then take the square root. Keep **both** signs.

**Worked example.** Solve $3x^2 - 48 = 0$.

**Step 1.** Add 48: $3x^2 = 48$.

**Step 2.** Divide by 3: $x^2 = 16$.

**Step 3.** Take the square root: $x = 4$ or $x = -4$, because $(-4)^2 = 16$ too.

### How many solutions?

In $ax^2 + bx + c = 0$, the **discriminant** is $b^2 - 4ac$. Positive means 2 real solutions, zero means 1, negative means 0. First write down $a$, $b$ and $c$ with their signs. For $x^2 + 3x + 1 = 0$, $a = 1$, $b = 3$ and $c = 1$, so it is $9 - 4 = 5$ and there are 2 solutions.

### Reading a parabola

The graph of a quadratic is a U-shaped curve called a **parabola**. Its turning point is the **vertex**.

- **$x$-intercepts** are where $y = 0$. For $y = (x - 2)(x + 6)$ they are $2$ and $-6$.
- The **axis of symmetry** is the vertical line through the vertex, $x = -\\frac{b}{2a}$. For $y = 2x^2 - 8x + 1$, $x = -\\frac{-8}{2(2)} = 2$.
- **Vertex form** $y = a(x - h)^2 + k$ has vertex $(h, k)$. If $a$ is negative, the graph opens down and $k$ is the **maximum** value. For $y = -2(x - 1)^2 + 7$, the vertex is $(1, 7)$ and the maximum value is 7.
- In a height model like $h = -16t^2 + 32t + 5$, the start is $t = 0$, so the starting height is 5.

**Trap:** the maximum value is $k$, the $y$-number, not $h$.`
    },
    {
      id: 'qdpf2-q1',
      type: 'quiz' as const,
      question: `Solve $x^2 - x - 20 = 0$.`,
      options: [`$x = -5$ and $x = 4$`, `$x = 5$ and $x = -4$`, `$x = -10$ and $x = 2$`, `$x = 10$ and $x = -2$`],
      correctAnswer: 1,
      explanation: `Two numbers that multiply to $-20$ and add to $-1$ are $-5$ and $4$, so $(x - 5)(x + 4) = 0$ and $x = 5$ or $x = -4$. Copying the numbers from the factors without flipping their signs gives $-5$ and $4$. The pairs with 10 and 2 multiply to $-20$ but add to $8$ or $-8$, not $-1$.`
    },
    {
      id: 'qdpf2-q2',
      type: 'quiz' as const,
      question: `Which values of $x$ make $x^2 + 11 = 36$ true?`,
      options: [`$\\sqrt{47}$ and $-\\sqrt{47}$`, `$25$ and $-25$`, `$5$ only`, `$5$ and $-5$`],
      correctAnswer: 3,
      explanation: `Subtract 11: $x^2 = 25$, so $x = 5$ or $x = -5$, since both square to 25. Giving only 5 forgets the negative root, and 25 and $-25$ stop before taking the square root. Adding 11 instead of subtracting it gives $x^2 = 47$.`
    },
    {
      id: 'qdpf2-q3',
      type: 'quiz' as const,
      question: `For the equation $x^2 - 4x + 7 = 0$, what is the discriminant $b^2 - 4ac$, and what does it show?`,
      options: [`It is $-12$, so there are no real solutions`, `It is $-12$, so there are two real solutions`, `It is $44$, so there are two real solutions`, `It is $-12$, so there is one real solution`],
      correctAnswer: 0,
      explanation: `Here $a = 1$, $b = -4$ and $c = 7$, so $b^2 - 4ac = 16 - 28 = -12$. A negative discriminant means no real solutions. Getting 44 comes from adding 28 instead of subtracting it, and one real solution needs a discriminant of exactly 0, not a negative number.`
    },
    {
      id: 'qdpf2-q4',
      type: 'quiz' as const,
      question: `The graph of $y = 2x^2 + 12x - 5$ is a parabola. What is the equation of its axis of symmetry?`,
      options: [`$x = -12$`, `$x = -6$`, `$x = -3$`, `$x = 3$`],
      correctAnswer: 2,
      explanation: `Use $x = -\\frac{b}{2a}$ with $a = 2$ and $b = 12$: $x = -\\frac{12}{2(2)} = -\\frac{12}{4} = -3$. Leaving out the negative sign gives $x = 3$. Dividing by 2 instead of $2a = 4$ gives $-6$, and not dividing at all gives $-12$.`
    },
    {
      id: 'qdpf2-q5',
      type: 'quiz' as const,
      question: `The path of a jumping fish follows $y = -4(x - 6)^2 + 11$, where $y$ is its height in inches. What is the greatest height it reaches, in inches?`,
      options: [`$-4$`, `$6$`, `$-6$`, `$11$`],
      correctAnswer: 3,
      explanation: `In vertex form the vertex is $(6, 11)$. The number in front, $-4$, is negative, so the graph opens down and the vertex is its highest point. The maximum value is the $y$-number, 11. The value 6 is the $x$ where the maximum happens, $-6$ copies the sign inside the parentheses, and $-4$ only tells which way the graph opens.`,
    },
    {
      id: 'qdpf2-q6',
      type: 'quiz' as const,
      question: `At which values of $x$ does the parabola $y = (x - 5)(x + 1)$ cross the $x$-axis?`,
      options: [`$5$ and $-1$`, `$-5$ and $1$`, `$5$ and $1$`, `$-5$ only`],
      correctAnswer: 0,
      explanation: `An $x$-intercept is where $y = 0$, so one factor must be 0. $x - 5 = 0$ gives 5, and $x + 1 = 0$ gives $-1$. Copying the signs in the factors gives $-5$ and 1. The value $-5$ alone is the $y$-intercept, found by putting in $x = 0$.`,
    },
    {
      id: 'qdpf2-q7',
      type: 'quiz' as const,
      question: `A toy rocket is launched from a platform. Its height, in feet, $t$ seconds after launch is $h = -16t^2 + 64t + 20$. How high above the ground, in feet, is the platform?`,
      options: [`$0$`, `$16$`, `$20$`, `$64$`],
      correctAnswer: 2,
      explanation: `At launch $t = 0$, and $h = -16(0)^2 + 64(0) + 20 = 20$ feet. The number with no $t$ is the starting height. The number 64 goes with the launch speed, and 16 comes from gravity. A height of 0 would mean that the rocket started on the ground.`,
    },
  ]
}
