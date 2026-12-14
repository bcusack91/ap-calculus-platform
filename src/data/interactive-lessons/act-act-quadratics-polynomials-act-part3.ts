export const actQuadPolyPart3Data = {
  topicSlug: 'act-quadratics-polynomials-act',
  sections: [
    {
      id: 'qdp3-vertex',
      type: 'text' as const,
      content: `# Quadratics & Polynomials

**Part 3 of 3 — Parabolas, Zeros & Quadratic Models**

The graph of $y = ax^2 + bx + c$ is a **parabola**. If $a$ is positive it opens up and its **vertex** is the lowest point. If $a$ is negative it opens down and the vertex is the highest point.

### Finding the vertex

The $x$-coordinate of the vertex is $x = -\\dfrac{b}{2a}$. Put that value back in to get $y$. The vertical line through the vertex is the **axis of symmetry**.

What is the vertex of $y = 2x^2 - 12x + 7$?

- $x = -\\dfrac{-12}{2(2)} = 3$
- $y = 2(9) - 12(3) + 7 = -11$

The vertex is $(3, -11)$ and the axis of symmetry is $x = 3$.

**Trap:** the **minimum value** is the $y$-coordinate, $-11$. The 3 is where it happens.

### Vertex form

$y = a(x - h)^2 + k$ has vertex $(h, k)$. The sign of $h$ flips: $y = (x + 4)^2 - 9$ has vertex $(-4, -9)$. Expanding gives standard form: $x^2 + 8x + 7$.

### The symmetry shortcut

The axis of symmetry is **halfway between the two zeros**. For $y = (x - 1)(x - 7)$ the zeros are 1 and 7, so the axis is $x = 4$.

Any two points at the same height are mirror images. If the axis is $x = 4$ and $(1, 6)$ is on the parabola, then so is $(7, 6)$: each is 3 units from the axis.

### Quadratic models

The height of a ball, in feet, $t$ seconds after it is thrown is $h = -16t^2 + 64t + 5$. What is its maximum height?

- Time of the maximum: $t = -\\dfrac{64}{2(-16)} = 2$
- Height then: $-16(4) + 64(2) + 5 = 69$ feet

Three questions come from one model:

| Asked for | Do this |
|---|---|
| starting height | put in $t = 0$ (here, 5 feet) |
| maximum height | find the vertex, report $h$ |
| when it lands | set $h = 0$, keep the positive $t$ |

**Trap:** answering 2, the time, when the question asks for the height.`
    },
    {
      id: 'qdp3-q1',
      type: 'quiz' as const,
      question: `What is the vertex of the parabola $y = x^2 + 8x + 10$?`,
      options: [`$(-8, 10)$`, `$(-4, 10)$`, `$(-4, -6)$`, `$(4, 58)$`],
      correctAnswer: 2,
      explanation: `$x = -\\frac{8}{2(1)} = -4$, and $y = 16 - 32 + 10 = -6$, so the vertex is $(-4, -6)$. Dropping the negative sign gives $x = 4$ and $y = 58$. Using $-b$ without dividing by $2a$ gives $x = -8$, and $(-4, 10)$ uses the constant 10 as the $y$-coordinate instead of substituting.`
    },
    {
      id: 'qdp3-q2',
      type: 'quiz' as const,
      question: `The profit, in dollars, that a bakery makes from selling $n$ cakes in a day is modeled by $P = -n^2 + 40n - 150$. What is the maximum daily profit, in dollars?`,
      options: [`20`, `250`, `400`, `1,050`],
      correctAnswer: 1,
      explanation: `The maximum is at the vertex: $n = -\\frac{40}{2(-1)} = 20$, and $P = -400 + 800 - 150 = 250$. The choice 20 is the number of cakes, not the profit. Treating $-n^2$ as $+400$ gives 1,050, and leaving off the $-150$ gives 400.`
    },
    {
      id: 'qdp3-zeros',
      type: 'text' as const,
      content: `### Zeros, factors and $x$-intercepts

These three statements say the same thing about a polynomial $P(x)$:

- $c$ is a **zero**: $P(c) = 0$
- $(x - c)$ is a **factor** of $P(x)$
- the graph meets the $x$-axis at $(c, 0)$

### Reading zeros from factored form

Set each factor equal to zero. For $y = x(x - 4)(2x + 3)$ the zeros are $0$, $4$ and $-\\dfrac{3}{2}$. Do not skip the lone $x$: it gives the zero $x = 0$.

To find the zeros of $x^3 - x^2 - 12x$, factor first: $x(x^2 - x - 12) = x(x - 4)(x + 3)$. The zeros are $0$, $4$ and $-3$. A polynomial of degree $n$ has at most $n$ zeros.

### Building a polynomial from its zeros

Zeros of $-2$ and $5$ mean factors of $(x + 2)$ and $(x - 5)$:

$(x + 2)(x - 5) = x^2 - 3x - 10$

### Worked example: an unknown coefficient

If $(x - 3)$ is a factor of $x^2 + kx - 12$, what is the value of $k$?

A factor of $(x - 3)$ means 3 is a zero. Put in $x = 3$ and set the result to zero:

$9 + 3k - 12 = 0$, so $3k = 3$ and $k = 1$.

Check: $x^2 + x - 12 = (x - 3)(x + 4)$.

**Trap:** putting in $-3$. The factor $(x - 3)$ goes with the zero $+3$, and $(x + 3)$ goes with $-3$.

### Testing a zero with the choices

If a question gives a cubic and asks for a zero, do not try to factor it. Put each choice into $P(x)$ on your calculator. The one that gives 0 is the zero.

### The remainder shortcut

When $P(x)$ is divided by $(x - c)$, the remainder is $P(c)$. No long division is needed.

What is the remainder when $P(x) = x^3 - 2x + 5$ is divided by $(x - 2)$?

$P(2) = 8 - 4 + 5 = 9$. The remainder is 9. A remainder of 0 would mean $(x - 2)$ is a factor.`
    },
    {
      id: 'qdp3-q3',
      type: 'quiz' as const,
      question: `The polynomial $P(x) = x^2 + kx + 20$ has $(x + 5)$ as a factor. What is the value of $k$?`,
      options: [`$-9$`, `$1$`, `$4$`, `$9$`],
      correctAnswer: 3,
      explanation: `A factor of $(x + 5)$ means $P(-5) = 0$: $25 - 5k + 20 = 0$, so $k = 9$, and $x^2 + 9x + 20 = (x + 5)(x + 4)$. Putting in $x = 5$ gives $45 + 5k = 0$ and $-9$. The choice 4 is the number in the other factor, and 1 comes from writing $25 - 5k - 20 = 0$.`
    },
    {
      id: 'qdp3-q4',
      type: 'quiz' as const,
      question: `The graph of a quadratic function crosses the $x$-axis at $x = -3$ and $x = 4$. Which of the following could be the function?`,
      options: [`$y = x^2 - x - 12$`, `$y = x^2 + x - 12$`, `$y = x^2 - 7x + 12$`, `$y = x^2 + 7x + 12$`],
      correctAnswer: 0,
      explanation: `Zeros of $-3$ and $4$ mean factors of $(x + 3)$ and $(x - 4)$, and $(x + 3)(x - 4) = x^2 - x - 12$. Reversing both signs gives $(x - 3)(x + 4) = x^2 + x - 12$, which has zeros $3$ and $-4$. The other two come from $(x - 3)(x - 4)$ and $(x + 3)(x + 4)$, where only one sign matches.`
    },
  ]
}
