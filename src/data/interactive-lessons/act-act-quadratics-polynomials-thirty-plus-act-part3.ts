export const lessonData = {
  topicSlug: 'act-quadratics-polynomials-thirty-plus-act',
  sections: [
    {
      id: 'qdpt3-parabolas',
      type: 'text' as const,
      content: `# Quadratics & Polynomials: 30+

**Part 3 of 3 — Parabola Structure and Polynomial Zeros**

Reminder: the vertex of $y = ax^2 + bx + c$ is at $x = -\\frac{b}{2a}$, and $y = a(x - h)^2 + k$ has vertex $(h, k)$.

### Symmetry does the work

Points at the same height are mirror images across the axis of symmetry, so the axis is the **midpoint** of their $x$-values. This holds for the two zeros and for any other pair at equal height.

- $(-1, 4)$ and $(9, 4)$ lie on a parabola, so its axis is $x = \\frac{-1 + 9}{2} = 4$.
- With axis $x = 4$, the point $(0, 11)$ is 4 units left of the axis, so its mirror point is $(8, 11)$.

### Maximum of a factored model

A model such as $R = (50 - x)(20 + 2x)$ is already factored. Its zeros are $x = 50$ and $x = -10$, so the maximum is at $x = \\frac{50 + (-10)}{2} = 20$, with no expanding. If the question asks for a price or a count, put $x = 20$ back into that factor.

**Trap:** reading the zero of $(20 + 2x)$ as $+10$ or as $-20$. Solve $20 + 2x = 0$ properly: $x = -10$.

### From vertex to standard form

Given the vertex and one more point, start in vertex form, find $a$, then expand.

**Worked example.** A parabola has vertex $(-2, 5)$ and passes through $(0, 1)$. It can be written $y = ax^2 + bx + c$. What is $b$?

- $y = a(x + 2)^2 + 5$. Put in $(0, 1)$: $1 = 4a + 5$, so $a = -1$.
- Expand: $y = -(x^2 + 4x + 4) + 5 = -x^2 - 4x + 1$.
- So $b = -4$.

**Traps:** expanding $(x + 2)^2$ without multiplying every term by $a$, which gives $b = 4$ and $c = 9$, and confusing $k$ with $c$. The vertex height 5 is not the constant term.`
    },
    {
      id: 'qdpt3-q1',
      type: 'quiz' as const,
      question: `A gym charges 40 dollars a month and has 30 members. For each 2-dollar cut in the monthly price, it gains 5 members, so after $x$ price cuts its monthly revenue, in dollars, is $R = (40 - 2x)(30 + 5x)$. What monthly price gives the maximum revenue?`,
      options: [`33 dollars`, `26 dollars`, `20 dollars`, `14 dollars`],
      correctAnswer: 1,
      explanation: `The zeros of $R$ are $x = 20$ and $x = -6$, so the maximum is at $x = \\frac{20 + (-6)}{2} = 7$ cuts, and the price is $40 - 2(7) = 26$ dollars. Reading the second zero as $+6$ gives $x = 13$ and a price of 14 dollars, and halving only the 20 gives $x = 10$ and 20 dollars. Taking 7 dollars off instead of $2 \\cdot 7$ gives 33 dollars.`
    },
    {
      id: 'qdpt3-q2',
      type: 'quiz' as const,
      question: `The graph of $y = ax^2 + bx + c$, where $a$, $b$ and $c$ are constants, has its vertex at $(3, -2)$ and passes through the point $(5, 6)$. What is the value of $c$?`,
      options: [`$-2$`, `$7$`, `$11$`, `$16$`],
      correctAnswer: 3,
      explanation: `Start with $y = a(x - 3)^2 - 2$; the point gives $6 = 4a - 2$, so $a = 2$. Expanding, $y = 2x^2 - 12x + 18 - 2$, so $c = 16$. Forgetting to multiply the 9 by $a$ gives $9 - 2 = 7$, and taking the vertex height as $+2$ gives $a = 1$ and $c = 11$. The choice $-2$ is the vertex height, which is not the constant term.`
    },
    {
      id: 'qdpt3-zeros',
      type: 'text' as const,
      content: `### Factor and remainder in one rule

When $P(x)$ is divided by $(x - c)$, the remainder is $P(c)$. A remainder of 0 means $(x - c)$ is a factor. Either statement becomes one equation after you substitute.

**Worked example.** When $P(x) = x^3 - 2x^2 + kx + 5$ is divided by $(x + 1)$, the remainder is 3. What is $k$?

- The divisor $x + 1$ means $c = -1$.
- $P(-1) = -1 - 2 - k + 5 = 2 - k$.
- Set it equal to the remainder: $2 - k = 3$, so $k = -1$.

**Traps:** substituting $+1$; setting $P(-1)$ equal to 0 just because the word "divided" appears; and treating $(-1)^2$ as $-1$, which turns $-2x^2$ into $+2$.

### The third zero of a cubic

If two zeros are known, the leading and constant terms fix the third factor. Write $P(x) = (x - r)(x - s)(mx + n)$, where $m$ is the leading coefficient of $P$, and match the constants.

**Worked example.** $P(x) = 3x^3 - 4x^2 - 17x + 6$ has zeros $3$ and $-2$. What is the third zero?

- Known factors: $(x - 3)(x + 2)$, whose constants multiply to $-6$.
- The third factor is $3x + n$, and the constants must give 6: $-6n = 6$, so $n = -1$.
- The factor $3x - 1$ gives the zero $\\frac{1}{3}$.

Check with your calculator: $P\\left(\\frac{1}{3}\\right) = 0$. When the choices are numbers, testing each one in $P(x)$ is just as reliable.

**Trap:** reading the zero straight from the constant, as $-1$ or $1$. The factor is $3x - 1$, and its zero is $\\frac{1}{3}$.`
    },
    {
      id: 'qdpt3-q3',
      type: 'quiz' as const,
      question: `When $P(x) = x^3 + kx^2 - 5x + 4$ is divided by $(x + 2)$, the remainder is 18. What is the value of the constant $k$?`,
      options: [`$8$`, `$4$`, `$3$`, `$-1.5$`],
      correctAnswer: 2,
      explanation: `The remainder is $P(-2) = -8 + 4k + 10 + 4 = 4k + 6$, and $4k + 6 = 18$ gives $k = 3$. Substituting $x = 2$ gives $4k + 2 = 18$ and $k = 4$. Setting $P(-2)$ equal to 0 instead of 18 gives $-1.5$, and treating $-5(-2)$ as $-10$ gives $4k - 14 = 18$ and $k = 8$.`
    },
    {
      id: 'qdpt3-q4',
      type: 'quiz' as const,
      question: `The polynomial $P(x) = 2x^3 + x^2 - 13x + 6$ has zeros at $x = 2$ and $x = -3$. What is its third zero?`,
      options: [`$1$`, `$\\frac{1}{2}$`, `$-\\frac{1}{2}$`, `$-1$`],
      correctAnswer: 1,
      explanation: `Write $P(x) = (x - 2)(x + 3)(2x + n)$. The constants give $(-2)(3)n = 6$, so $n = -1$, the factor is $2x - 1$, and the third zero is $\\frac{1}{2}$. Reading the zero straight from the constant gives $-1$, and ignoring the leading 2 gives the factor $x - 1$ and the zero 1. The choice $-\\frac{1}{2}$ flips the sign of the zero.`
    },
  ]
}
