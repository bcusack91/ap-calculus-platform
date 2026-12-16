export const lessonData = {
  topicSlug: 'act-quadratics-polynomials-foundations-act',
  sections: [
    {
      id: 'qdpf1-basics',
      type: 'text' as const,
      content: `# Quadratics & Polynomials: Foundations

**Part 1 of 2 — Combining, Multiplying and Factoring**

A **term** is a number, a letter, or a number times letters, such as $5$, $x$ or $3x^2$. A **polynomial** is a set of terms joined by $+$ and $-$, such as $2x^2 + 3x - 4$. The small raised number is the **exponent**: $x^2$ means $x \\cdot x$.

### Like terms

**Like terms** have the same letter with the same exponent. $4x^2$ and $-x^2$ are like terms. $4x^2$ and $4x$ are not. To combine like terms, add the numbers in front and keep the letter part the same.

### Subtracting a polynomial

**Worked example.** Simplify $(6x^2 + 2x - 1) - (2x^2 + 5x - 3)$.

**Step 1.** The minus sign changes the sign of every term in the second parentheses: $6x^2 + 2x - 1 - 2x^2 - 5x + 3$.

**Step 2.** Combine the $x^2$ terms: $6x^2 - 2x^2 = 4x^2$.

**Step 3.** Combine the $x$ terms: $2x - 5x = -3x$.

**Step 4.** Combine the plain numbers: $-1 + 3 = 2$.

The answer is $4x^2 - 3x + 2$.

**Trap:** changing only the first sign. The minus reaches all three terms.

### Multiplying two binomials

A **binomial** has two terms, like $x + 3$. To multiply two binomials, multiply every term in the first by every term in the second. **FOIL** names the four products: First, Outer, Inner, Last.

**Worked example.** Multiply $(x + 3)(x - 5)$.

- First: $x \\cdot x = x^2$
- Outer: $x \\cdot (-5) = -5x$
- Inner: $3 \\cdot x = 3x$
- Last: $3 \\cdot (-5) = -15$

Add them: $x^2 - 5x + 3x - 15 = x^2 - 2x - 15$.

### Factoring undoes multiplying

To **factor** means to write an expression as a product. Try these in order.

**1. Greatest common factor (GCF).** Find the biggest number and the highest power of $x$ that divide every term. In $10x^2 + 15x$, 5 divides 10 and 15, and $x$ divides both terms. So $10x^2 + 15x = 5x(2x + 3)$. Multiply back to check.

**2. Trinomials $x^2 + bx + c$.** Find two numbers that **multiply to $c$** and **add to $b$**. For $x^2 + 7x + 10$, the pairs that multiply to 10 are 1 and 10, and 2 and 5. Only 2 and 5 add to 7. So $x^2 + 7x + 10 = (x + 2)(x + 5)$.

**3. Difference of squares.** A **perfect square** is a number like 4, 9, 16 or 25. When one square is subtracted from another, $a^2 - b^2 = (a + b)(a - b)$. So $x^2 - 36 = (x + 6)(x - 6)$.

**Trap:** $x^2 - 36$ is not $(x - 6)^2$. Multiplying $(x - 6)(x - 6)$ gives a middle term, $-12x$.`
    },
    {
      id: 'qdpf1-q1',
      type: 'quiz' as const,
      question: `Which expression is equivalent to $(3x^2 + 4x - 2) - (x^2 - 3x + 5)$?`,
      options: [`$2x^2 + x + 3$`, `$2x^2 + 7x + 3$`, `$2x^2 + 7x - 7$`, `$4x^2 + x + 3$`],
      correctAnswer: 2,
      explanation: `Change the sign of every term in the second parentheses: $3x^2 + 4x - 2 - x^2 + 3x - 5 = 2x^2 + 7x - 7$. Changing only the first sign gives $2x^2 + x + 3$, and missing the sign of the 5 gives $2x^2 + 7x + 3$. Adding the polynomials instead of subtracting gives $4x^2 + x + 3$.`
    },
    {
      id: 'qdpf1-q2',
      type: 'quiz' as const,
      question: `Which expression is equal to the product $(x + 6)(x - 2)$?`,
      options: [`$x^2 + 4x - 12$`, `$x^2 - 4x - 12$`, `$x^2 + 8x - 12$`, `$x^2 - 12$`],
      correctAnswer: 0,
      explanation: `FOIL gives $x^2 - 2x + 6x - 12 = x^2 + 4x - 12$. Multiplying only the first terms and the last terms gives $x^2 - 12$, with no middle term. Adding $6x + 2x$ instead of $6x - 2x$ gives $8x$, and mixing up which product is negative gives $-4x$.`
    },
    {
      id: 'qdpf1-q3',
      type: 'quiz' as const,
      question: `Which expression shows $8x^2 + 20x$ with its greatest common factor taken out?`,
      options: [`$4(2x^2 + 5)$`, `$4x(2x + 5)$`, `$4x(2x + 5x)$`, `$4x^2(2 + 5x)$`],
      correctAnswer: 1,
      explanation: `The GCF of 8 and 20 is 4, and both terms contain $x$, so the GCF is $4x$: $8x^2 + 20x = 4x(2x + 5)$. Taking out only the 4 and dropping the $x$ from $20x$ gives $4(2x^2 + 5)$, which multiplies back to $8x^2 + 20$. Taking out $x^2$ is too much, since $20x$ has only one $x$; $4x^2(2 + 5x)$ multiplies back to $8x^2 + 20x^3$.`
    },
    {
      id: 'qdpf1-q4',
      type: 'quiz' as const,
      question: `Which expression is the factored form of $x^2 - 81$?`,
      options: [`$(x - 9)^2$`, `$(x + 9)^2$`, `$(x + 3)(x - 27)$`, `$(x + 9)(x - 9)$`],
      correctAnswer: 3,
      explanation: `$x^2 - 81$ is a difference of squares, $x^2 - 9^2$, so it equals $(x + 9)(x - 9)$. $(x - 9)^2$ and $(x + 9)^2$ each have a middle term, $-18x$ or $+18x$, and a plus 81. The numbers 3 and $-27$ multiply to $-81$ but leave a middle term of $-24x$.`
    },
    {
      id: 'qdpf1-q5',
      type: 'quiz' as const,
      question: `The area of a rectangle is $x^2 + 9x + 14$ square feet. Which product could be its length times its width?`,
      options: [`$(x + 1)(x + 14)$`, `$(x - 2)(x - 7)$`, `$(x + 2)(x + 7)$`, `$(x + 4)(x + 5)$`],
      correctAnswer: 2,
      explanation: `Find two numbers that multiply to 14 and add to 9: they are 2 and 7, so the factors are $(x + 2)(x + 7)$. The numbers 1 and 14 multiply to 14 but add to 15. The numbers 4 and 5 add to 9 but multiply to 20, and $(x - 2)(x - 7)$ gives $-9x$ in the middle.`,
    },
  ]
}
