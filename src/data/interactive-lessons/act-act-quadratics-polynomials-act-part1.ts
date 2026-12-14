export const actQuadPolyPart1Data = {
  topicSlug: 'act-quadratics-polynomials-act',
  sections: [
    {
      id: 'qdp1-operations',
      type: 'text' as const,
      content: `# Quadratics & Polynomials

**Part 1 of 3 — Polynomial Operations & Factoring**

A **polynomial** is a sum of terms such as $3x^2$, $-5x$ and 7. The ACT asks "Which expression is equivalent to...?" and expects you to add, subtract or multiply correctly.

### Adding and subtracting

Combine **like terms**: same variable, same exponent. The exponents do not change.

Which expression is equivalent to $(5x^2 - 2x + 3) - (2x^2 - 6x + 4)$?

The minus sign reaches **every** term in the second parentheses:

$5x^2 - 2x + 3 - 2x^2 + 6x - 4 = 3x^2 + 4x - 1$

**Trap:** changing only the first sign. That gives $3x^2 - 8x + 7$, which will be one of the choices.

### Multiplying

Every term in the first parentheses multiplies every term in the second. For two binomials that is **FOIL** (first, outer, inner, last):

$(3x - 2)(x + 5) = 3x^2 + 15x - 2x - 10 = 3x^2 + 13x - 10$

A longer product works the same way. Multiply by each term in turn, then combine:

$(x + 2)(x^2 - 3x + 4) = x^3 - 3x^2 + 4x + 2x^2 - 6x + 8 = x^3 - x^2 - 2x + 8$

### Three patterns worth knowing

| Product | Result |
|---|---|
| $(a + b)^2$ | $a^2 + 2ab + b^2$ |
| $(a - b)^2$ | $a^2 - 2ab + b^2$ |
| $(a + b)(a - b)$ | $a^2 - b^2$ |

So $(2x - 3)^2 = 4x^2 - 12x + 9$.

**Trap:** squaring each piece and writing $4x^2 + 9$. A squared binomial always has a **middle term**. If you forget the pattern, write $(2x - 3)(2x - 3)$ and FOIL.

### The fast check: plug in a number

Pick an easy value such as $x = 2$. Put it into the original expression and into each choice. Only the equivalent choice gives the same number. For $(2x - 3)^2$ with $x = 2$: the original is $1^2 = 1$, and $4(4) - 12(2) + 9 = 1$. It matches.`
    },
    {
      id: 'qdp1-q1',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $(2x^2 + 7x - 4) - (5x^2 - 3x + 6)$?`,
      options: [`$-3x^2 + 4x + 2$`, `$-3x^2 + 10x - 10$`, `$-3x^2 + 10x + 2$`, `$7x^2 + 4x + 2$`],
      correctAnswer: 1,
      explanation: `Subtract every term: $2x^2 + 7x - 4 - 5x^2 + 3x - 6 = -3x^2 + 10x - 10$. Changing only the first sign gives $-3x^2 + 4x + 2$, and changing the first two signs but not the 6 gives $-3x^2 + 10x + 2$. Adding the polynomials instead of subtracting gives $7x^2 + 4x + 2$.`
    },
    {
      id: 'qdp1-q2',
      type: 'quiz' as const,
      question: `A rectangular banner has a length of $3x + 4$ inches and a width of $2x - 5$ inches. Which expression gives the area of the banner, in square inches?`,
      options: [`$10x - 2$`, `$6x^2 - 20$`, `$6x^2 + 7x - 20$`, `$6x^2 - 7x - 20$`],
      correctAnswer: 3,
      explanation: `Area is length times width: $(3x + 4)(2x - 5) = 6x^2 - 15x + 8x - 20 = 6x^2 - 7x - 20$. Multiplying only the first terms and the last terms gives $6x^2 - 20$, and a sign slip on the outer product gives $+7x$. The expression $10x - 2$ is the perimeter, not the area.`
    },
    {
      id: 'qdp1-factoring',
      type: 'text' as const,
      content: `### Factoring is multiplying in reverse

Work in this order every time:

1. **Common factor first.** Pull out the greatest common factor (GCF).
2. **Two terms?** Look for a difference of squares.
3. **Three terms?** Factor the trinomial.

### The common factor

$6x^3 - 15x^2 = 3x^2(2x - 5)$. Take the largest number and the highest power of $x$ that divide every term.

### Trinomials $x^2 + bx + c$

Find two numbers that **multiply to $c$** and **add to $b$**.

Factor $x^2 - 3x - 28$. Multiply to $-28$, add to $-3$: the numbers are $-7$ and $4$. So $x^2 - 3x - 28 = (x - 7)(x + 4)$.

| If $c$ is | then the two numbers |
|---|---|
| positive | have the same sign, the sign of $b$ |
| negative | have different signs; the larger takes the sign of $b$ |

### Difference of squares

$a^2 - b^2 = (a + b)(a - b)$, so $9x^2 - 25 = (3x + 5)(3x - 5)$. A **sum** of squares such as $x^2 + 25$ does not factor.

### Worked example

Which of the following is a factor of $2x^3 - 18x$?

- Common factor: $2x(x^2 - 9)$
- Difference of squares: $2x(x + 3)(x - 3)$

The factors are $2x$, $x + 3$ and $x - 3$. Any one of them can be the right choice.

### When the first coefficient is not 1

Factor $2x^2 + 7x + 3$. Multiply the first and last numbers: $2 \\cdot 3 = 6$. Find two numbers that multiply to 6 and add to 7: they are 6 and 1. Split the middle term and group:

$2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)$

On the test it is often faster to **multiply out the choices** and keep the one that matches.

**Trap:** stopping early. $2x(x^2 - 9)$ is not completely factored. And always check signs by multiplying back: $(x - 7)(x + 4)$ must return $-3x$ in the middle, not $+3x$.`
    },
    {
      id: 'qdp1-q3',
      type: 'quiz' as const,
      question: `Which of the following is a factor of $x^2 - 5x - 24$?`,
      options: [`$x - 8$`, `$x - 6$`, `$x - 3$`, `$x + 8$`],
      correctAnswer: 0,
      explanation: `Two numbers that multiply to $-24$ and add to $-5$ are $-8$ and $3$, so $x^2 - 5x - 24 = (x - 8)(x + 3)$. The choices $x + 8$ and $x - 3$ come from reversing both signs, which would give $+5x$ in the middle. The pair $-6$ and $4$ multiplies to $-24$ but adds to $-2$, so $x - 6$ is not a factor.`
    },
    {
      id: 'qdp1-q4',
      type: 'quiz' as const,
      question: `Which expression is the complete factorization of $3x^3 - 48x$?`,
      options: [`$3x(x - 4)^2$`, `$3x(x^2 - 16)$`, `$3x(x + 4)(x - 4)$`, `$3(x + 4)(x - 4)$`],
      correctAnswer: 2,
      explanation: `Take out the common factor $3x$ to get $3x(x^2 - 16)$, then factor the difference of squares: $3x(x + 4)(x - 4)$. Stopping at $3x(x^2 - 16)$ is correct so far but not complete. $3x(x - 4)^2$ treats $x^2 - 16$ as a perfect square, and $3(x + 4)(x - 4)$ loses the factor of $x$.`
    },
  ]
}
