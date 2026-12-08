export const lessonData = {
  topicSlug: 'sat-polynomials-factoring-advanced',
  sections: [
    {
      id: 'pa1-patterns',
      type: 'text' as const,
      content: `# Polynomials & Factoring: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Hard polynomial items give you a cubic with an unknown coefficient and one fact about it. The fact fixes the coefficient, and the question then asks about something else. Four archetypes cover nearly all of them.

### Archetype 1: The Factor Theorem With a Parameter

"$x - c$ is a factor of $p(x)$" means exactly $p(c) = 0$. For a factor $ax - b$, the value to substitute is $x = \\frac{b}{a}$. The routine:

1. Substitute the factor's zero and solve for the unknown coefficient.
2. Divide out the known factor (synthetic division, or match coefficients).
3. Answer from the quadratic that is left. Its zeros have sum $-\\frac{b}{a}$ and product $\\frac{c}{a}$.

The coefficient found in step 1 is always among the choices. It is never the answer.

### Factor Example 1: Find the Coefficient, Then the Other Zeros

**The binomial $x - 2$ is a factor of $p(x) = 3x^{3} + ax^{2} - 11x + 6$. What is the product of the two zeros of $p$ other than $x = 2$?**

| Step | Work |
|------|------|
| $p(2) = 0$ | $24 + 4a - 22 + 6 = 4a + 8 = 0$, so $a = -2$ |
| Divide $3x^{3} - 2x^{2} - 11x + 6$ by $x - 2$ | Quotient $3x^{2} + 4x - 3$ |
| Product of its zeros | $\\frac{-3}{3} = -1$ |

**Planted choices:** $-2$ is $a$, and is also the product of all three zeros. $-\\frac{4}{3}$ is the sum of the other two zeros: the right quadratic, read for the wrong quantity.

### Factor Example 2: A Factor With a Leading Coefficient

**The binomial $3x - 2$ is a factor of $6x^{3} - x^{2} + cx + 6$. With that value of $c$, the polynomial equals $(3x - 2)Q(x)$. What is $Q(x)$?**

Match coefficients instead of substituting $\\frac{2}{3}$. Write $Q(x) = 2x^{2} + bx - 3$: the $2x^{2}$ because $3x \\cdot 2x^{2} = 6x^{3}$, the $-3$ because $(-2)(-3) = 6$. The $x^{2}$ terms give $3b - 4 = -1$, so $b = 1$ and $Q(x) = 2x^{2} + x - 3$. (The $x$ terms then give $c = -9 - 2 = -11$.)

**Planted choices:** $6x^{2} + 3x - 9$ divides by $x$ instead of $3x$, which triples every coefficient. $2x^{2} - x - 3$ is a sign slip in the middle term.

### Factor Example 3: The Parameter That Cancels

**For a positive constant $n$, the binomial $x - n$ is a factor of $x^{3} + nx^{2} - 2n^{2}x + 3n - 12$. What is the least zero of the polynomial?**

| Step | Work |
|------|------|
| Substitute $x = n$ | $n^{3} + n^{3} - 2n^{3} + 3n - 12 = 3n - 12$ |
| Set equal to $0$ | $n = 4$ |
| The polynomial | $x^{3} + 4x^{2} - 32x = x(x + 8)(x - 4)$ |
| Least zero | $-8$ |

The cubic terms cancel, so an unknown that appears four times still gives a one-line equation. **Planted choices:** $4$ is $n$, and it is a zero, but not the least. $0$ is the middle zero.`
    },
    {
      id: 'pa1-q1',
      type: 'quiz' as const,
      question: 'The binomial $x - 2$ is a factor of $p(x) = x^{3} + kx^{2} - 7x + 2$. What is the sum of the two zeros of $p$ other than $x = 2$?',
      options: [
        '$-3$',
        '$-1$',
        '$1$',
        '$3$'
      ],
      correctAnswer: 0,
      explanation: 'Factor theorem: $p(2) = 8 + 4k - 14 + 2 = 4k - 4 = 0$, so $k = 1$. Then $x^{3} + x^{2} - 7x + 2 = (x - 2)(x^{2} + 3x - 1)$, and the zeros of the quadratic sum to $-3$. There is no need to find them (they are irrational). $-1$ is the sum of all three zeros, $1$ is the value of $k$, and $3$ is the sign slip on $-3$.'
    },
    {
      id: 'pa1-q1b',
      type: 'quiz' as const,
      question: 'For a constant $k$, the binomial $3x + 1$ is a factor of $3x^{3} + kx^{2} - 11x - 4$. With that value of $k$, the polynomial equals $(3x + 1)(x^{2} + bx + c)$. What is the value of $b + c$?',
      options: [
        '$-4$',
        '$-3$',
        '$1$',
        '$4$'
      ],
      correctAnswer: 1,
      explanation: 'Match coefficients. The constants give $c = -4$, and the $x$ terms give $3c + b = -11$, so $b = 1$ and $b + c = -3$. (The $x^{2}$ terms then give $k = 3b + 1 = 4$.) $4$ is $k$, the value found on the way; $-4$ is $c$ alone; $1$ is $b$ alone.'
    },
    {
      id: 'pa1-remainder',
      type: 'text' as const,
      content: `### Archetype 2: The Remainder Theorem

The remainder when $P(x)$ is divided by $x - c$ is $P(c)$. A factor is the special case where that remainder is $0$. So "the remainder is $9$" is an equation, $P(c) = 9$, and no division is needed. Two facts give two equations. A comparison of two remainders gives one equation in the unknown.

### Remainder Example 1: Remainder Given, Another Value Asked

**When $q(x) = 2x^{3} - 3x^{2} + kx - 5$ is divided by $x - 2$, the remainder is $9$. What is $q(-1)$?**

| Step | Work |
|------|------|
| $q(2) = 9$ | $16 - 12 + 2k - 5 = 2k - 1 = 9$, so $k = 5$ |
| $q(-1)$ | $-2 - 3 - 5 - 5 = -15$ |

**Planted choices:** $5$ is $k$. $-11$ takes $(-1)^{3}$ as $+1$. $9$ is the remainder you were handed.

### Remainder Example 2: Two Facts, Two Unknowns

**For $P(x) = x^{3} + ax^{2} + bx - 4$, the binomial $x - 1$ is a factor, and the remainder when $P(x)$ is divided by $x + 2$ is $6$. What is $P(2)$?**

| Step | Work |
|------|------|
| $P(1) = 0$ | $1 + a + b - 4 = 0$, so $a + b = 3$ |
| $P(-2) = 6$ | $-8 + 4a - 2b - 4 = 6$, so $2a - b = 9$ |
| Add the equations | $3a = 12$, so $a = 4$ and $b = -1$ |
| $P(2)$ | $8 + 16 - 2 - 4 = 18$ |

**Planted choices:** $4$ and $-1$ are the two unknowns. $6$ is the given remainder, which is $P(-2)$.

### Remainder Example 3: One Remainder Compared With Another

**When $x^{3} + mx^{2} - 4x + 3$ is divided by $x + 1$, the remainder is $4$ times the remainder when the same polynomial is divided by $x - 1$. What is the remainder on division by $x + 1$?**

$P(-1) = -1 + m + 4 + 3 = m + 6$ and $P(1) = 1 + m - 4 + 3 = m$. The condition is $m + 6 = 4m$, so $m = 2$, and the remainder asked for is $P(-1) = 8$.

**Planted choices:** $2$ is $m$ and is also the other remainder. Writing the condition backward, $m = 4(m + 6)$, gives $m = -8$.

### Remainder Example 4: A Divisor With a Leading Coefficient

**When $4x^{3} - 2x^{2} + kx + 1$ is divided by $2x - 1$, the remainder is $5$. What is $k$?**

Evaluate at the divisor's zero, $x = \\frac{1}{2}$: $\\frac{1}{2} - \\frac{1}{2} + \\frac{k}{2} + 1 = 5$, so $k = 8$.

**Planted choices:** $2$ evaluates at $x = 1$, reading the divisor as $x - 1$. $-10$ evaluates at $x = -\\frac{1}{2}$, the sign of the zero flipped.

### Remainder Example 5: A Quadratic Divisor

**When $x^{3} + 3x^{2} - 2x + 4$ is divided by $x^{2} + 2$, the remainder is a linear expression $r(x)$. What is $r(1)$?**

The theorem covers linear divisors only. Here, build the quotient from the leading terms: it must be $x + 3$, and $(x^{2} + 2)(x + 3) = x^{3} + 3x^{2} + 2x + 6$. Subtract from the original: $r(x) = (-2x + 4) - (2x + 6) = -4x - 2$, so $r(1) = -6$.

**Planted choices:** $6$ is the original polynomial at $x = 1$, the linear-divisor rule misapplied. $-2$ is $r(0)$.`
    },
    {
      id: 'pa1-r1',
      type: 'quiz' as const,
      question: 'When $f(x) = x^{3} + kx^{2} - 4x + 1$ is divided by $x + 2$, the remainder is $13$. What is the value of $f(-1)$?',
      options: [
        '$1$',
        '$3$',
        '$7$',
        '$9$'
      ],
      correctAnswer: 2,
      explanation: 'The remainder is $f(-2) = -8 + 4k + 8 + 1 = 4k + 1 = 13$, so $k = 3$. Then $f(-1) = -1 + 3 + 4 + 1 = 7$. $3$ is $k$, the value found on the way; $1$ is $f(1)$, with the sign of the input dropped; $9$ takes $(-1)^{3}$ as $+1$.'
    },
    {
      id: 'pa1-r2',
      type: 'quiz' as const,
      question: 'When $2x^{3} - x^{2} + 7x + 3$ is divided by $x^{2} + 3$, the remainder is a linear expression $r(x)$. What is the value of $r(2)$?',
      options: [
        '$2$',
        '$6$',
        '$8$',
        '$29$'
      ],
      correctAnswer: 2,
      explanation: 'The quotient must be $2x - 1$, and $(x^{2} + 3)(2x - 1) = 2x^{3} - x^{2} + 6x - 3$. Subtracting, $r(x) = (7x + 3) - (6x - 3) = x + 6$, so $r(2) = 8$. $29$ is the original polynomial at $x = 2$, which is the remainder only for the divisor $x - 2$; $6$ is $r(0)$; $2$ comes from $3 - 3$ instead of $3 - (-3)$ in the constant.'
    },
    {
      id: 'pa1-vieta',
      type: 'text' as const,
      content: `### Archetype 3: Sums and Products of Zeros

If $x^{3} + ax^{2} + bx + c$ has zeros $r$, $s$ and $t$, it equals $(x - r)(x - s)(x - t)$, and expanding gives:

- $r + s + t = -a$
- $rs + rt + st = b$
- $rst = -c$

With a leading coefficient $k$, divide by it first: the sum is $-\\frac{a}{k}$ and the product is $-\\frac{c}{k}$. Any question about a sum or product of zeros starts here, before any division.

### Zeros Example 1: The Unknown Coefficient Is a Decoy

**The binomial $x + 2$ is a factor of $2x^{3} + 7x^{2} + kx - 10$. What is the product of the three zeros?**

The product is $-\\frac{-10}{2} = 5$, whatever $k$ is. Finding $k$ (from $-16 + 28 - 2k - 10 = 0$, so $k = 1$) costs a minute and changes nothing.

**Planted choices:** $1$ is $k$. $-5$ is the sign error. $-\\frac{7}{2}$ is the sum of the zeros, the right idea aimed at the wrong quantity.

### Zeros Example 2: A Coefficient From Two Zeros

**The polynomial $p(x) = x^{3} + ax^{2} + bx + 30$ has zeros $2$ and $-5$. What is the value of $b$?**

| Step | Work |
|------|------|
| The product of the zeros is $-30$ | $(2)(-5)(t) = -30$, so the third zero is $t = 3$ |
| $b$ is the sum of the pairwise products | $(2)(-5) + (2)(3) + (-5)(3) = -19$ |

**Planted choices:** $3$ is the third zero. $0$ is $a$, since the zeros sum to $0$. $19$ is the sign error.

### Zeros Example 3: A Quadratic Factor

**The quadratic $x^{2} + x - 12$ is a factor of $x^{3} + ax^{2} + bx + 24$. What is $a + b$?**

The other factor is $x + d$, and the constants give $-12d = 24$, so it is $x - 2$. For a sum of coefficients, evaluate at $x = 1$: $1 + a + b + 24 = (1 + 1 - 12)(1 - 2) = 10$, so $a + b = -15$. Expanding confirms $x^{3} - x^{2} - 14x + 24$.

**Planted choices:** $-1$ is $a$ alone, $-14$ is $b$ alone, and $2$ is the third zero.

### Zeros Example 4: From Zeros to Coefficients

**The polynomial $h(x) = x^{3} + ax^{2} + bx + c$ has zeros $3$, $3$ and $-2$. What is the value of $b$?**

Write $h(x) = (x - 3)^{2}(x + 2) = (x^{2} - 6x + 9)(x + 2)$. The $x$ terms are $-12x + 9x$, so $b = -3$. The pairwise products agree when the repeated zero is counted twice: $(3)(3) + (3)(-2) + (3)(-2) = -3$.

**Planted choices:** $-12$ collects only one of the two $x$ terms. $-4$ is $a$ and $18$ is $c$: the right expansion, the wrong coefficient.

### Zeros Example 5: A Sum of Coefficients

**For the same $h$, with zeros $3$, $3$ and $-2$, what is $a + b + c$?**

A sum of coefficients is a value at $x = 1$: $h(1) = 1 + a + b + c$. From the factors, $h(1) = (1 - 3)^{2}(1 + 2) = 12$, so $a + b + c = 11$. No expansion is needed, though $x^{3} - 4x^{2} - 3x + 18$ agrees.

**Planted choices:** $12$ is $h(1)$ with the leading $1$ not subtracted. $18$ is $c$ alone.`
    },
    {
      id: 'pa1-q2',
      type: 'quiz' as const,
      question: 'The binomial $x - 3$ is a factor of $P(x) = 2x^{3} - 10x^{2} + kx + 12$ for some constant $k$. What is the sum of all three zeros of $P$?',
      options: [
        '$-6$',
        '$-5$',
        '$3$',
        '$5$'
      ],
      correctAnswer: 3,
      explanation: 'The sum of the zeros of $ax^{3} + bx^{2} + cx + d$ is $-\\frac{b}{a} = -\\frac{-10}{2} = 5$, whatever $k$ is. Working out $k = 8$ first (from $P(3) = 0$) changes nothing. $-5$ is the $\\frac{b}{a}$ sign error, $-6$ is the product of the zeros, and $3$ is the given zero alone.'
    },
    {
      id: 'pa1-v2',
      type: 'quiz' as const,
      question: 'The polynomial $p(x) = x^{3} + ax^{2} + bx + 20$ has zeros $-1$ and $4$. What is the value of $a + b$?',
      options: [
        '$3$',
        '$4$',
        '$5$',
        '$24$'
      ],
      correctAnswer: 0,
      explanation: 'The product of the zeros is $-20$, so $(-1)(4)(t) = -20$ and the third zero is $5$. Then $p(1) = (1 + 1)(1 - 4)(1 - 5) = 24$, and $p(1) = 1 + a + b + 20$, so $a + b = 3$ (in fact $a = -8$ and $b = 11$). $5$ is the third zero; $24$ is $p(1)$ itself; $4$ subtracts the constant $20$ but not the leading $1$.'
    },
    {
      id: 'pa1-special',
      type: 'text' as const,
      content: `### Archetype 4: Structure Before Algebra

Some polynomials factor on sight, and the item is built so that nothing else is quick. Look for grouping, a difference of squares, a sum or difference of cubes, or a hidden perfect square before reaching for a theorem. Grouping works when four terms pair off in the same ratio.

**For $f(x) = x^{3} + 3x^{2} - 16x - 48$, what is the sum of the negative zeros of $f$?**

The ratios match ($1 : 3$ and $-16 : -48$), so $x^{2}(x + 3) - 16(x + 3) = (x + 3)(x - 4)(x + 4)$. The zeros are $-3$, $4$ and $-4$, and the negative ones sum to $-7$.

**Planted choices:** $-3$ is the sum of all three zeros. $12$ is the product of the two negative zeros.

### Structure: Squares, Twice

**What is the positive difference between the real zeros of $625x^{4} - 16$?**

Use $a^{4} - b^{4} = (a^{2} - b^{2})(a^{2} + b^{2})$, where only the first factor has real zeros. $625x^{4} - 16 = (25x^{2} - 4)(25x^{2} + 4) = (5x - 2)(5x + 2)(25x^{2} + 4)$. The last factor is never $0$, so the real zeros are $\\frac{2}{5}$ and $-\\frac{2}{5}$, a difference of $\\frac{4}{5}$.

**Planted choices:** $\\frac{2}{5}$ is one zero. $0$ is the sum of the zeros. $\\frac{4}{25}$ is the value of $x^{2}$, with the last square root not taken.

### Structure: Cubes, Then a Minimum

**For $x \\ne -4$, the expression $\\frac{x^{3} + 64}{x + 4}$ equals a quadratic function $g(x)$. What is the minimum value of $g$?**

Use $a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})$; for a difference, $a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})$. Here $x^{3} + 64 = (x + 4)(x^{2} - 4x + 16)$, so $g(x) = x^{2} - 4x + 16 = (x - 2)^{2} + 12$. The minimum value is $12$, at $x = 2$.

**Planted choices:** $2$ is where the minimum occurs, not its value. $16$ is $g(0)$. $48$ is the value the quadratic takes at the excluded point $x = -4$.

### Structure: A Square Inside Four Terms

**Which expression is equivalent to $9x^{2} + 6x + 1 - 16y^{2}$?**

The first three terms are $(3x + 1)^{2}$, so the expression is $(3x + 1)^{2} - (4y)^{2} = (3x + 1 - 4y)(3x + 1 + 4y)$.

**Planted choices:** $(3x + 1 - 4y)^{2}$ would produce terms in $xy$ and a positive $16y^{2}$. $(3x - 1 - 4y)(3x - 1 + 4y)$ starts from $(3x - 1)^{2}$, which gives $-6x$.`
    },
    {
      id: 'pa1-s1',
      type: 'quiz' as const,
      question: 'For the polynomial $f(x) = 2x^{3} - x^{2} - 18x + 9$, what is the sum of the positive zeros of $f$?',
      options: [
        '$\\frac{1}{2}$',
        '$\\frac{5}{2}$',
        '$3$',
        '$\\frac{7}{2}$'
      ],
      correctAnswer: 3,
      explanation: 'Group: $x^{2}(2x - 1) - 9(2x - 1) = (2x - 1)(x - 3)(x + 3)$, so the zeros are $\\frac{1}{2}$, $3$ and $-3$, and the positive ones sum to $\\frac{7}{2}$. $\\frac{1}{2}$ is the sum of all three zeros; $3$ is the greatest zero alone; $\\frac{5}{2}$ reads the zero of $2x - 1$ as $-\\frac{1}{2}$.'
    },
    {
      id: 'pa1-s2',
      type: 'quiz' as const,
      question: 'What is the positive difference between the real zeros of $x^{4} - 5x^{2} - 36$?',
      options: [
        '$1$',
        '$3$',
        '$5$',
        '$6$'
      ],
      correctAnswer: 3,
      explanation: 'Treat it as a quadratic in $x^{2}$: $(x^{2} - 9)(x^{2} + 4)$. The factor $x^{2} + 4$ has no real zeros, so the real zeros are $3$ and $-3$, a difference of $6$. $3$ is one zero alone; $1$ gives $x^{2} + 4$ the zeros $\\pm 2$ and takes $3 - 2$; $5$ is $9 - 4$, a difference of values of $x^{2}$.'
    }
  ]
};
