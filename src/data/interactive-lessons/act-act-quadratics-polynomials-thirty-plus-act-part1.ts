export const lessonData = {
  topicSlug: 'act-quadratics-polynomials-thirty-plus-act',
  sections: [
    {
      id: 'qdpt1-identities',
      type: 'text' as const,
      content: `# Quadratics & Polynomials: 30+

**Part 1 of 3 — Identities and Matching Coefficients**

Reminder: $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ and $(a + b)(a - b) = a^2 - b^2$.

### Use an identity, not the variables

When a question gives two facts about $x$ and $y$ (a sum, a difference, a product, a sum of squares) and asks for another combination, do not solve for $x$ and $y$. Expand the target and find the given pieces inside it.

| You need | Write it as |
|---|---|
| $x^2 - y^2$ | $(x + y)(x - y)$ |
| $x^2 + y^2$ | $(x + y)^2 - 2xy$ or $(x - y)^2 + 2xy$ |
| $(x + y)^2$ | $(x - y)^2 + 4xy$ |

The two ways to write $x^2 + y^2$ differ only in the sign of $2xy$: subtract it from the sum squared, add it to the difference squared.

**Worked example.** If $a - b = 5$ and $ab = 6$, what is the value of $a^2 + b^2$?

$(a - b)^2 = a^2 - 2ab + b^2$, so $a^2 + b^2 = (a - b)^2 + 2ab = 25 + 12 = 37$.

The wrong choices come from slips: 13 subtracts $2ab$ when it must be added back, 31 adds $ab$ only once, and 25 assumes $(a - b)^2$ already equals $a^2 + b^2$.

### Chains of two steps

Some items use the identity to find a missing piece, then ask for something else. If $x + y = 12$ and $x^2 - y^2 = 48$, then $x - y = 48 \\div 12 = 4$. Adding $x + y = 12$ and $x - y = 4$ gives $2x = 16$, so $x = 8$ and $y = 4$.

**Trap:** stopping at the first result. Here 4 is $x - y$ and also $y$, and 8 is $x$; all of them will be choices. Reread which quantity the question asks for.`
    },
    {
      id: 'qdpt1-q1',
      type: 'quiz' as const,
      question: `If $m + n = 11$ and $m^2 - n^2 = 33$, what is the value of $n$?`,
      options: [`3`, `4`, `7`, `22`],
      correctAnswer: 1,
      explanation: `Since $m^2 - n^2 = (m + n)(m - n)$, $m - n = 33 \\div 11 = 3$. Subtracting $m - n = 3$ from $m + n = 11$ gives $2n = 8$, so $n = 4$. The choice 3 stops at $m - n$, and 7 is $m$, found by adding the equations instead. The value 22 comes from $33 - 11$, which does not use the identity.`
    },
    {
      id: 'qdpt1-q2',
      type: 'quiz' as const,
      question: `If $(p - q)^2 = 49$ and $pq = 12$, what is the value of $(p + q)^2$?`,
      options: [`25`, `61`, `73`, `97`],
      correctAnswer: 3,
      explanation: `$(p + q)^2$ and $(p - q)^2$ differ by $4pq$, so $(p + q)^2 = 49 + 4(12) = 97$. Adding only $2pq$ gives 73, and adding $pq$ once gives 61. Subtracting $2pq$ gives 25, which mixes up which square is larger when $pq$ is positive.`
    },
    {
      id: 'qdpt1-matching',
      type: 'text' as const,
      content: `### Matching coefficients

"For all values of $x$" means the two sides are the same polynomial. After you expand, the $x^2$ coefficients are equal, the $x$ coefficients are equal and the constants are equal. Each match is one equation.

**Worked example.** For all $x$, $(2x + a)(x - 3) = 2x^2 + bx - 15$, where $a$ and $b$ are constants. What is $b$?

- Expand the left side: $2x^2 - 6x + ax - 3a = 2x^2 + (a - 6)x - 3a$.
- Constants: $-3a = -15$, so $a = 5$.
- $x$ terms: $b = a - 6 = -1$.

**Trap:** matching the middle term first. It holds two unknowns. Start with the match that has one unknown, usually the leading term or the constant.

### Perfect-square conditions

$(mx + n)^2 = m^2x^2 + 2mnx + n^2$, so the middle coefficient is **twice** the product of $m$ and $n$.

For what positive $k$ is $9x^2 - kx + 16$ a perfect square? Here $m = 3$ and $n = 4$, so $k = 2(3)(4) = 24$, and the square is $(3x - 4)^2$.

**Traps:** forgetting the 2 gives 12. Using the shortcut $\\left(\\frac{k}{2}\\right)^2 = 16$, which only works when the leading coefficient is 1, gives 8.

### Fast check

Put in $x = 0$ to match constants at once, and $x = 1$ to compare the sums of coefficients. In the worked example, $x = 1$ gives $(2 + 5)(-2) = -14$ on the left and $2 + b - 15$ on the right, so $b = -1$ again. Both checks take seconds and catch the sign slips that the wrong choices are built from.`
    },
    {
      id: 'qdpt1-q3',
      type: 'quiz' as const,
      question: `For all values of $x$, $(3x - k)^2 = 9x^2 - 24x + c$, where $k$ and $c$ are constants. What is the value of $c$?`,
      options: [`144`, `64`, `16`, `4`],
      correctAnswer: 2,
      explanation: `$(3x - k)^2 = 9x^2 - 6kx + k^2$, so $6k = 24$, $k = 4$ and $c = k^2 = 16$. Counting the middle product once gives $3k = 24$, $k = 8$ and 64. Stopping at $k = 4$ without squaring gives 4, and $\\left(\\frac{24}{2}\\right)^2 = 144$ ignores the leading 9.`
    },
    {
      id: 'qdpt1-q4',
      type: 'quiz' as const,
      question: `For all values of $x$, $(x + 4)(ax^2 + bx + 3) = 2x^3 + 5x^2 + cx + 12$, where $a$, $b$ and $c$ are constants. What is the value of $c$?`,
      options: [`$-9$`, `$-3$`, `$3$`, `$15$`],
      correctAnswer: 0,
      explanation: `The $x^3$ terms give $a = 2$. The $x^2$ terms give $b + 4a = 5$, so $b = -3$. The $x$ terms give $c = 3 + 4b = 3 - 12 = -9$. The choice $-3$ is $b$, not $c$, and 15 uses $b = 3$ after a sign slip. The choice 3 counts only $x \\cdot 3$ and misses $4 \\cdot bx$.`
    },
  ]
}
