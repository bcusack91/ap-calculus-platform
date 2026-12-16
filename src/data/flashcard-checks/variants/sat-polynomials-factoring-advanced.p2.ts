import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomials-factoring-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A polynomial $P(x)$ is divided by $4x - 3$. Which value of $x$ gives the remainder, and which wrong values are planted?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Use the zero of the divisor $3x + 2$ to find what $6x^{2} + x - 4$ leaves over after that division.`,
        options: [r`$-2$`, r`$-\frac{2}{3}$`, r`$18$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`Evaluate at the zero of $3x + 2$, which is $x = -\frac{2}{3}$: $6 \cdot \frac{4}{9} - \frac{2}{3} - 4 = \frac{8}{3} - \frac{2}{3} - 4 = -2$. The value $-\frac{2}{3}$ evaluates at $+\frac{2}{3}$, $18$ evaluates at $x = -2$ as if the divisor were $x + 2$, and $-4$ is only the constant term.`,
      },
      {
        question: r`The binomial $2x - 1$ is a factor of $8x^{3} + kx - 3$. Which constant $k$ makes that true?`,
        options: [r`$-5$`, r`$-8$`, r`$4$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`Substitute the zero of $2x - 1$, which is $\frac{1}{2}$: $8 \cdot \frac{1}{8} + \frac{k}{2} - 3 = \frac{k}{2} - 2 = 0$, so $k = 4$. The value $-5$ substitutes $x = 1$, reading the divisor as $x - 1$. The value $-8$ substitutes $x = -\frac{1}{2}$, and $3$ only cancels the constant term.`,
      },
      {
        question: r`Without long division, find what $9x^{2} + 6x - 2$ leaves over after division by $3x - 1$.`,
        options: [r`$13$`, r`$-3$`, r`$-2$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`The zero of $3x - 1$ is $\frac{1}{3}$, and $9 \cdot \frac{1}{9} + 6 \cdot \frac{1}{3} - 2 = 1 + 2 - 2 = 1$. The value $13$ evaluates at $x = 1$, reading the divisor as $x - 1$. The value $-3$ evaluates at $-\frac{1}{3}$, and $-2$ is only the constant term.`,
      },
      {
        question: r`On division by $4x - 1$, the quadratic $4x^{2} + kx + 3$ leaves a remainder of $5$. Solve for $k$.`,
        options: [r`$-2$`, r`$-7$`, r`$5$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`At the divisor's zero, $x = \frac{1}{4}$: $\frac{1}{4} + \frac{k}{4} + 3 = 5$, so $\frac{k}{4} = \frac{7}{4}$ and $k = 7$. The value $-2$ evaluates at $x = 1$, reading the divisor as $x - 1$. The value $-7$ evaluates at $-\frac{1}{4}$, and $5$ is the remainder itself.`,
      },
      {
        question: r`A student checks whether $5x - 2$ is a factor of $5x^{2} + 3x - 2$ by finding the remainder. What remainder should the student get?`,
        options: [r`$0$`, r`$24$`, r`$-\frac{12}{5}$`, r`$-2$`],
        correctAnswer: 0,
        explanation: r`The zero of $5x - 2$ is $\frac{2}{5}$, and $5 \cdot \frac{4}{25} + \frac{6}{5} - 2 = \frac{4}{5} + \frac{6}{5} - 2 = 0$, so $5x - 2$ is a factor. The value $24$ evaluates at $x = 2$, $-\frac{12}{5}$ evaluates at $-\frac{2}{5}$, and $-2$ is only the constant term.`,
      },
      {
        question: r`A quadratic $10x^{2} - 3x + 1$ is divided by $10x - 5$. Using the remainder theorem, what is left over?`,
        options: [r`$2$`, r`$236$`, r`$5$`, r`$1$`],
        correctAnswer: 0,
        explanation: r`The zero of $10x - 5$ is $\frac{1}{2}$, and $10 \cdot \frac{1}{4} - \frac{3}{2} + 1 = \frac{5}{2} - \frac{3}{2} + 1 = 2$. The value $236$ evaluates at $x = 5$, reading the divisor as $x - 5$. The value $5$ evaluates at $-\frac{1}{2}$, and $1$ is only the constant term.`,
      },
    ],
  },
  [r`A cubic has two unknown coefficients, and the item gives one factor and one remainder. How do you find the coefficients?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cubic $P(x) = x^{3} + ax^{2} + bx - 6$ has $x - 2$ as a factor and leaves $-12$ after division by $x + 1$. What is $P(-2)$?`,
        options: [r`$-2$`, r`$-28$`, r`$3$`, r`$-12$`],
        correctAnswer: 1,
        explanation: r`$P(2) = 0$ gives $8 + 4a + 2b - 6 = 0$, so $2a + b = -1$, and $P(-1) = -12$ gives $-1 + a - b - 6 = -12$, so $a - b = -5$. Adding, $3a = -6$, so $a = -2$ and $b = 3$, and $P(-2) = -8 - 8 - 6 - 6 = -28$. The values $-2$ and $3$ are the coefficients, and $-12$ is the given remainder, which is $P(-1)$.`,
      },
      {
        question: r`The polynomial $x^{3} + ax^{2} + bx + 1$ leaves $5$ on division by $x - 1$ and leaves $-7$ on division by $x + 1$. Compute the product $ab$.`,
        options: [r`$-10$`, r`$-2$`, r`$5$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The first remainder gives $2 + a + b = 5$, so $a + b = 3$. The second gives $-1 + a - b + 1 = -7$, so $a - b = -7$. Then $a = -2$ and $b = 5$, so $ab = -10$. The values $-2$ and $5$ are the coefficients, and $3$ is $a + b$.`,
      },
      {
        question: r`Both $x - 1$ and $x + 2$ divide $x^{3} + ax^{2} + bx - 4$ with no remainder. What is the value of $a$?`,
        options: [r`$0$`, r`$-3$`, r`$6$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The two zeros give $1 + a + b - 4 = 0$, so $a + b = 3$, and $-8 + 4a - 2b - 4 = 0$, so $2a - b = 6$. Adding, $3a = 9$, so $a = 3$ and $b = 0$. The value $0$ is $b$, $-3$ is the sign slip, and $6$ is the right side of the second equation, not $a$.`,
      },
      {
        question: r`The remainder from dividing $x^{3} + mx^{2} + 2x - 1$ by $x - 1$ is double the remainder from dividing it by $x + 1$. What is the first of these remainders?`,
        options: [r`$10$`, r`$12$`, r`$6$`, r`$-6$`],
        correctAnswer: 1,
        explanation: r`The two remainders are $P(1) = m + 2$ and $P(-1) = m - 4$, and $m + 2 = 2(m - 4)$ gives $m = 10$, so $P(1) = 12$. The value $10$ is $m$ and $6$ is the other remainder, $P(-1)$. Writing the condition backward, $2(m + 2) = m - 4$, gives $m = -8$ and a first remainder of $-6$.`,
      },
      {
        question: r`For $2x^{3} + ax^{2} + bx + 3$, the binomial $x + 1$ is a factor and the remainder on division by $x - 2$ is $27$. Evaluate the polynomial at $x = 1$.`,
        options: [r`$1$`, r`$8$`, r`$2$`, r`$27$`],
        correctAnswer: 1,
        explanation: r`$P(-1) = 0$ gives $-2 + a - b + 3 = 0$, so $a - b = -1$. $P(2) = 27$ gives $16 + 4a + 2b + 3 = 27$, so $2a + b = 4$. Adding, $3a = 3$, so $a = 1$, $b = 2$, and $P(1) = 2 + 1 + 2 + 3 = 8$. The values $1$ and $2$ are the coefficients, and $27$ is the given remainder.`,
      },
      {
        question: r`For $x^{3} + ax^{2} + bx + 8$, the factor theorem puts $x - 2$ among the factors, and division by $x - 1$ leaves $10$. What is $a + b$?`,
        options: [r`$10$`, r`$-9$`, r`$1$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`The remainder on division by $x - 1$ is the value at $1$: $1 + a + b + 8 = 10$, so $a + b = 1$ at once. The factor fact then fixes $a = -9$ and $b = 10$, but it is not needed. The value $10$ is the remainder and also $b$, $-9$ is $a$, and $9$ subtracts only the leading $1$ and forgets the constant $8$.`,
      },
    ],
  },
  [r`A cubic is divided by $x^{2} + 5$ and the item asks about the remainder. Why does the remainder theorem not apply, and what do you do?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Long division of $x^{3} - 3x^{2} + 2x + 7$ by $x^{2} + 1$ ends with a linear leftover $r(x)$. Evaluate $r(2)$.`,
        options: [r`$7$`, r`$10$`, r`$6$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`The quotient is $x - 3$, and $(x^{2} + 1)(x - 3) = x^{3} - 3x^{2} + x - 3$. Subtracting leaves $(2x + 7) - (x - 3) = x + 10$, so $r(2) = 12$. The value $7$ is the original polynomial at $2$, the linear-divisor rule misapplied. The value $10$ is $r(0)$, and $6$ comes from $7 - 3$ instead of $7 + 3$ in the constant.`,
      },
      {
        question: r`Carry out the long division of $2x^{3} + x^{2} + 5x - 1$ by $x^{2} + 2$ until the leftover has degree $1$. Which leftover do you get?`,
        options: [r`$x + 1$`, r`$9x + 1$`, r`$x - 3$`, r`$5x - 1$`],
        correctAnswer: 2,
        explanation: r`The quotient is $2x + 1$, and $(x^{2} + 2)(2x + 1) = 2x^{3} + x^{2} + 4x + 2$. Subtracting from the original leaves $(5x - 1) - (4x + 2) = x - 3$. The form $x + 1$ adds $2$ to the constant, $9x + 1$ adds where it should subtract, and $5x - 1$ subtracts nothing.`,
      },
      {
        question: r`Subtract the right multiple of $x^{2} - 3$ from $x^{3} + 4x^{2} - x + 6$ to leave a degree-$1$ leftover $r(x)$. Evaluate $r(1)$.`,
        options: [r`$20$`, r`$10$`, r`$18$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`The quotient is $x + 4$, and $(x^{2} - 3)(x + 4) = x^{3} + 4x^{2} - 3x - 12$. Subtracting leaves $(-x + 6) - (-3x - 12) = 2x + 18$, so $r(1) = 20$. The value $10$ is the original at $x = 1$, $18$ is $r(0)$, and $-10$ comes from treating the divisor as $x^{2} + 3$.`,
      },
      {
        question: r`The cubic $3x^{3} - 2x^{2} + 4x + 5$ is divided by $x^{2} + 1$, leaving a remainder $r(x)$ of degree $1$. Find $r(-1)$.`,
        options: [r`$-4$`, r`$7$`, r`$6$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The quotient is $3x - 2$, and $(x^{2} + 1)(3x - 2) = 3x^{3} - 2x^{2} + 3x - 2$. Subtracting leaves $(4x + 5) - (3x - 2) = x + 7$, so $r(-1) = 6$. The value $-4$ is the original polynomial at $-1$, $7$ is $r(0)$, and $2$ comes from $5 - 2$ instead of $5 + 2$ in the constant.`,
      },
      {
        question: r`For some constant $k$, dividing $x^{3} + 2x^{2} + kx + 1$ by $x^{2} + 4$ leaves a remainder with no $x$ term. What is $k$?`,
        options: [r`$-7$`, r`$4$`, r`$-4$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`The quotient is $x + 2$, and $(x^{2} + 4)(x + 2) = x^{3} + 2x^{2} + 4x + 8$. The remainder is $(k - 4)x + (1 - 8)$, so its $x$ term vanishes when $k = 4$. The value $-7$ is the constant remainder that is left, $-4$ is the sign slip, and $8$ is the constant of the product.`,
      },
      {
        question: r`Find the leftover after the quadratic $x^{2} + 3$ is divided into the cubic $x^{3} - x^{2} + 3x + 4$.`,
        options: [r`$7$`, r`$1$`, r`$6x + 7$`, r`$3x + 4$`],
        correctAnswer: 0,
        explanation: r`The quotient is $x - 1$, and $(x^{2} + 3)(x - 1) = x^{3} - x^{2} + 3x - 3$. Subtracting leaves $(3x + 4) - (3x - 3) = 7$, a remainder with no $x$ term. The value $1$ comes from $4 - 3$, $6x + 7$ adds the $x$ terms instead of subtracting them, and $3x + 4$ subtracts nothing.`,
      },
    ],
  },
  [r`For $ax^{3} + bx^{2} + cx + d$, what are the sum and the product of the three zeros, and why can an unknown middle coefficient be a decoy?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The cubic $4x^{3} - 8x^{2} + kx + 5$ has $x + 1$ as a factor for some constant $k$. Add up its three zeros. What is the sum?`,
        options: [r`$-2$`, r`$-7$`, r`$-\frac{5}{4}$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`The sum of the zeros is $-\frac{b}{a} = -\frac{-8}{4} = 2$, whatever $k$ is. The value $-2$ is the sign error. The value $-7$ is $k$, from $-4 - 8 - k + 5 = 0$, and $-\frac{5}{4}$ is the product of the zeros.`,
      },
      {
        question: r`For a constant $k$, the polynomial $2x^{3} + kx^{2} - 7x + 6$ is divisible by $x - 2$. Multiply its three zeros together. What is the product?`,
        options: [r`$3$`, r`$-2$`, r`$-6$`, r`$-3$`],
        correctAnswer: 3,
        explanation: r`The product of the zeros is $-\frac{d}{a} = -\frac{6}{2} = -3$, and $k$ is never needed. The value $3$ is the sign error, $-2$ is $k$ (from $16 + 4k - 14 + 6 = 0$), and $-6$ forgets to divide by the leading coefficient.`,
      },
      {
        question: r`The binomial $x - 3$ divides $x^{3} - 9x^{2} + kx - 15$ evenly. Without finding $k$, what is the sum of all three roots?`,
        options: [r`$9$`, r`$-9$`, r`$23$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`For a leading coefficient of $1$, the roots add to the opposite of the $x^{2}$ coefficient, so the sum is $9$. The value $-9$ is the sign error. The value $23$ is $k$, from $27 - 81 + 3k - 15 = 0$, and $15$ is the product of the roots.`,
      },
      {
        question: r`One zero of $5x^{3} - 15x^{2} + kx + 10$ is $x = -1$. What do the other two zeros add up to?`,
        options: [r`$4$`, r`$3$`, r`$-4$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`All three zeros add to $-\frac{-15}{5} = 3$, so the other two add to $3 - (-1) = 4$. The value $3$ is the sum of all three, $-4$ subtracts in the wrong direction, and $-10$ is $k$ (from $-5 - 15 - k + 10 = 0$), which is not needed.`,
      },
      {
        question: r`Given a root at $x = 4$ of the cubic $2x^{3} + 3x^{2} + kx - 12$, multiply the remaining two roots together. What is the result?`,
        options: [r`$6$`, r`$\frac{3}{2}$`, r`$-\frac{3}{2}$`, r`$24$`],
        correctAnswer: 1,
        explanation: r`The product of all three zeros is $-\frac{-12}{2} = 6$, so the other two roots multiply to $\frac{6}{4} = \frac{3}{2}$. The value $6$ is the product of all three, $-\frac{3}{2}$ is the sign error, and $24$ multiplies by the known zero instead of dividing by it.`,
      },
      {
        question: r`A cubic with a negative leading coefficient is $-x^{3} + 6x^{2} + kx + 8$. Whatever $k$ is, what is the product of its three zeros?`,
        options: [r`$-8$`, r`$6$`, r`$8$`, r`$-6$`],
        correctAnswer: 2,
        explanation: r`The product is $-\frac{d}{a} = -\frac{8}{-1} = 8$. The value $-8$ ignores the negative leading coefficient. The value $6$ is the sum of the zeros, $-\frac{6}{-1}$, and $-6$ is that sum with its sign wrong.`,
      },
    ],
  },
  [r`The cubic $x^{3} + ax^{2} + bx + c$ has a known constant term and two known zeros. How do you get $b$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A monic cubic $x^{3} + ax^{2} + bx - 6$ has roots $2$ and $-1$. Determine the coefficient $b$.`,
        options: [r`$-3$`, r`$-5$`, r`$2$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`The product of the roots is $-(-6) = 6$, so $(2)(-1)t = 6$ and the third root is $-3$. Then $b = (2)(-1) + (2)(-3) + (-1)(-3) = -5$. The value $-3$ is the third root, $2$ is $a$, and $5$ is the sign error.`,
      },
      {
        question: r`The cubic $x^{3} + ax^{2} + bx + 8$ is zero at $x = 1$ and at $x = -4$. What is the coefficient $a$?`,
        options: [r`$-1$`, r`$2$`, r`$-10$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`The product of the zeros is $-8$, so $(1)(-4)t = -8$ and the third zero is $2$. The zeros add to $1 - 4 + 2 = -1$, and $a$ is the opposite of that sum, so $a = 1$. The value $-1$ is the sum itself, $2$ is the third zero, and $-10$ is $b$.`,
      },
      {
        question: r`Two zeros of $x^{3} + ax^{2} + bx - 45$ are $3$ and $5$. What is the remaining zero?`,
        options: [r`$-3$`, r`$3$`, r`$45$`, r`$11$`],
        correctAnswer: 1,
        explanation: r`The product of the zeros is $-(-45) = 45$, so $(3)(5)t = 45$ and $t = 3$, a repeated zero. The value $-3$ uses $-45$ as the product, $45$ is the constant term, and $11$ is the sum of the zeros.`,
      },
      {
        question: r`The polynomial $x^{3} + ax^{2} + bx - 12$ has $2$ as a double zero. Using the pairwise products of the zeros, find $b$.`,
        options: [r`$16$`, r`$6$`, r`$3$`, r`$-16$`],
        correctAnswer: 0,
        explanation: r`The product of the zeros is $12$, so $(2)(2)t = 12$ and $t = 3$. Counting $2$ twice, $b = (2)(2) + (2)(3) + (2)(3) = 16$. The value $6$ counts $2$ only once and uses only $(2)(3)$, $3$ is the third zero, and $-16$ is the sign error.`,
      },
      {
        question: r`In $x^{3} + ax^{2} + bx + 12$, the numbers $-2$ and $1$ are zeros. Determine $b$.`,
        options: [r`$6$`, r`$-5$`, r`$-8$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`The product of the zeros is $-12$, so $(-2)(1)t = -12$ and $t = 6$. Then $b = (-2)(1) + (-2)(6) + (1)(6) = -8$. The value $6$ is the third zero, $-5$ is $a$, and $8$ is the sign error.`,
      },
      {
        question: r`For $x^{3} + ax^{2} + bx + 12$, two roots are $4$ and $-1$. Using the third root, compute $b$.`,
        options: [r`$-5$`, r`$3$`, r`$5$`, r`$-6$`],
        correctAnswer: 2,
        explanation: r`The product of the roots is $-12$, so $(4)(-1)t = -12$ and $t = 3$. Then $b = (4)(-1) + (4)(3) + (-1)(3) = 5$. The value $-5$ is the sign error, $3$ is the third root, and $-6$ is $a$.`,
      },
    ],
  },
  [r`What does $P(1)$ tell you about a polynomial's coefficients, and how does that speed up a sum-of-coefficients item?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Expanding $(2x - 1)(x + 3)^{2}$ gives $ax^{3} + bx^{2} + cx + d$. What is $a + b + c + d$?`,
        options: [r`$14$`, r`$15$`, r`$-9$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`The sum of all the coefficients is the value at $x = 1$: $(1)(4)^{2} = 16$. The value $14$ subtracts the leading $2$ though every coefficient was asked for, $15$ subtracts $1$, and $-9$ is $d$ alone.`,
      },
      {
        question: r`Dividing $2x^{3} + 7x^{2} + 7x + 2$ by $x + 2$ leaves no remainder and a quotient $ax^{2} + bx + c$. Without dividing, find $a + b + c$.`,
        options: [r`$18$`, r`$-18$`, r`$54$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The quotient at $x = 1$ is $\frac{P(1)}{D(1)} = \frac{18}{3} = 6$; the division gives $2x^{2} + 3x + 1$, which agrees. The value $18$ is $P(1)$ not divided, $-18$ divides by $1 - 2$ as if the divisor were $x - 2$, and $54$ multiplies by $3$ instead of dividing.`,
      },
      {
        question: r`For every $x$, $x^{3} + ax^{2} + bx + c = (x - 2)(x + 1)(x + 5)$. Evaluate $a + b + c$.`,
        options: [r`$-13$`, r`$-12$`, r`$-11$`, r`$-10$`],
        correctAnswer: 0,
        explanation: r`At $x = 1$ the right side is $(-1)(2)(6) = -12$, and the left side is $1 + a + b + c$, so $a + b + c = -13$. The value $-12$ forgets the leading $1$, $-11$ adds it instead of subtracting it, and $-10$ is $c$ alone.`,
      },
      {
        question: r`The product $(x + 2)(x^{2} - x + 3)$ is expanded as $x^{3} + ax^{2} + bx + c$. What is $a + b + c$?`,
        options: [r`$9$`, r`$6$`, r`$8$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`At $x = 1$ the product is $(3)(3) = 9$, which equals $1 + a + b + c$, so $a + b + c = 8$. The value $9$ is the full sum with the leading $1$ still in it, $6$ is $c$ alone, and $10$ adds the leading $1$ instead of subtracting it.`,
      },
      {
        question: r`The cubic $2x^{3} + x^{2} + 4x + 2$ divided by $2x + 1$ gives a quotient $Q(x)$ and remainder $0$. What is the sum of the coefficients of $Q$?`,
        options: [r`$9$`, r`$\frac{9}{2}$`, r`$3$`, r`$27$`],
        correctAnswer: 2,
        explanation: r`The sum of the coefficients of $Q$ is $Q(1) = \frac{P(1)}{D(1)} = \frac{9}{3} = 3$, and indeed $Q(x) = x^{2} + 2$. The value $9$ is $P(1)$ not divided, $\frac{9}{2}$ divides by the $2$ of $2x$ and forgets the $+1$, and $27$ multiplies instead of dividing.`,
      },
      {
        question: r`After $(x - 4)^{2}(x + 1)$ is multiplied out, what is the sum of all of its coefficients, the leading $1$ included?`,
        options: [r`$17$`, r`$16$`, r`$9$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`The sum of all the coefficients is the value at $x = 1$: $(-3)^{2}(2) = 18$. The value $17$ subtracts the leading $1$, which the question includes. The value $16$ is the constant term alone, and $9$ leaves out the factor $(x + 1)$.`,
      },
    ],
  },
  [r`How can you tell that a four-term cubic such as $x^{3} + 2x^{2} - 9x - 18$ factors by grouping, and what does grouping give?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Group the terms of $x^{3} + 4x^{2} - 9x - 36$ in pairs and factor. What do the negative zeros add up to?`,
        options: [r`$-4$`, r`$12$`, r`$-3$`, r`$-7$`],
        correctAnswer: 3,
        explanation: r`Grouping gives $x^{2}(x + 4) - 9(x + 4) = (x + 4)(x - 3)(x + 3)$, so the zeros are $-4$, $3$ and $-3$, and the negative ones add to $-7$. The value $-4$ is the sum of all three zeros, $12$ is the product of the negative zeros, and $-3$ is one negative zero alone.`,
      },
      {
        question: r`In the $xy$-plane, what is the greatest $x$-intercept of $y = 2x^{3} - 3x^{2} - 8x + 12$?`,
        options: [r`$\frac{3}{2}$`, r`$3$`, r`$2$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The pairs share a factor: $x^{2}(2x - 3) - 4(2x - 3) = (2x - 3)(x - 2)(x + 2)$, so the intercepts are $\frac{3}{2}$, $2$ and $-2$, and the greatest is $2$. The value $\frac{3}{2}$ is a smaller intercept, $3$ reads the zero of $2x - 3$ without dividing by $2$, and $4$ takes the square of $2$ instead of its square root.`,
      },
      {
        question: r`In the $xy$-plane, the curve $y = x^{3} - 6x^{2} - x + 6$ meets the horizontal axis three times. How far apart are the largest and the smallest $x$-intercepts?`,
        options: [r`$5$`, r`$2$`, r`$7$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`Grouping gives $x^{2}(x - 6) - (x - 6) = (x - 6)(x - 1)(x + 1)$, so the intercepts are $6$, $1$ and $-1$, and $6 - (-1) = 7$. The value $5$ is the gap from $1$ to $6$, $2$ is the gap from $-1$ to $1$, and $6$ is the largest intercept alone.`,
      },
      {
        question: r`After factoring $3x^{3} + x^{2} - 27x - 9$ by grouping, add all of its zeros. What is the total?`,
        options: [r`$\frac{1}{3}$`, r`$-\frac{1}{3}$`, r`$-1$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`Grouping gives $x^{2}(3x + 1) - 9(3x + 1) = (3x + 1)(x - 3)(x + 3)$, so the zeros are $-\frac{1}{3}$, $3$ and $-3$, which total $-\frac{1}{3}$. The value $\frac{1}{3}$ reads the zero of $3x + 1$ with the wrong sign, $-1$ ignores the coefficient $3$, and $0$ adds only $3$ and $-3$.`,
      },
      {
        question: r`The equation $x^{3} + 2x^{2} - x - 2 = 0$ has three real solutions. How far is the greatest solution from the least?`,
        options: [r`$2$`, r`$1$`, r`$4$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Grouping gives $x^{2}(x + 2) - (x + 2) = (x + 2)(x - 1)(x + 1)$, so the solutions are $-2$, $1$ and $-1$, and $1 - (-2) = 3$. The value $2$ is the gap between $1$ and $-1$, $1$ is the gap between $-1$ and $-2$, and $4$ reads the zero of $x + 2$ as $2$ and takes $2 - (-2)$.`,
      },
      {
        question: r`The cubic $g(x) = 4x^{3} - 4x^{2} - 9x + 9$ has two positive zeros. Multiply them. What product do you get?`,
        options: [r`$\frac{5}{2}$`, r`$-\frac{9}{4}$`, r`$\frac{3}{2}$`, r`$\frac{9}{4}$`],
        correctAnswer: 2,
        explanation: r`The pairs share $x - 1$: $4x^{2}(x - 1) - 9(x - 1) = (x - 1)(2x - 3)(2x + 3)$, so the zeros are $1$, $\frac{3}{2}$ and $-\frac{3}{2}$, and the positive ones multiply to $\frac{3}{2}$. The value $\frac{5}{2}$ is their sum, $-\frac{9}{4}$ is the product of all three zeros, and $\frac{9}{4}$ reads $-\frac{3}{2}$ as a second positive zero in place of $1$.`,
      },
    ],
  },
  [r`Which structure factors $x^{2} + 10x + 25 - 4y^{2}$, and which wrong forms are planted?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Factor $x^{2} + 6x + 9 - 25y^{2}$ completely. Which product is it?`,
        options: [r`$(x + 3 - 5y)(x + 3 + 5y)$`, r`$(x + 3 - 5y)(x + 3 - 5y)$`, r`$(x - 3 - 5y)(x - 3 + 5y)$`, r`$(x + 3 - 25y)(x + 3 + 25y)$`],
        correctAnswer: 0,
        explanation: r`The first three terms are $(x + 3)^{2}$, so the expression is $(x + 3)^{2} - (5y)^{2} = (x + 3 - 5y)(x + 3 + 5y)$. The square of one factor would produce $xy$ terms and $+25y^{2}$. The pair built on $x - 3$ gives $-6x$, and the pair with $25y$ gives $-625y^{2}$.`,
      },
      {
        question: r`An expression $4x^{2} + 4x + 1 - 9y^{2}$ appears in an answer choice set. Which product equals it for all $x$ and $y$?`,
        options: [r`$(2x + 1 - 3y)(2x + 1 + 3y)$`, r`$(2x + 1 - 3y)(2x + 1 - 3y)$`, r`$(2x - 1 - 3y)(2x - 1 + 3y)$`, r`$(2x + 1 - 9y)(2x + 1 + 9y)$`],
        correctAnswer: 0,
        explanation: r`The first three terms are $(2x + 1)^{2}$, and $9y^{2} = (3y)^{2}$, so the expression is $(2x + 1 - 3y)(2x + 1 + 3y)$. Squaring one factor gives $xy$ terms and $+9y^{2}$. The pair built on $2x - 1$ gives $-4x$, and the pair with $9y$ gives $-81y^{2}$.`,
      },
      {
        question: r`Rewrite $y^{2} - x^{2} + 10x - 25$ as a product of two factors. Which product is correct?`,
        options: [r`$(y - x - 5)(y + x + 5)$`, r`$(y - x + 5)(y + x - 5)$`, r`$(y - x + 5)(y - x + 5)$`, r`$(y - x + 5)(y + x + 5)$`],
        correctAnswer: 1,
        explanation: r`The last three terms are $-(x^{2} - 10x + 25) = -(x - 5)^{2}$, so the expression is $y^{2} - (x - 5)^{2} = (y - (x - 5))(y + (x - 5))$, which is $(y - x + 5)(y + x - 5)$. The pair with $y - x - 5$ comes from $(x + 5)^{2}$ and gives $-10x$. Squaring one factor gives $xy$ terms and $+x^{2}$, and $(y - x + 5)(y + x + 5)$ mixes the two signs.`,
      },
      {
        question: r`If $x - 2y = 9$ and $x + 2y = 7$, what is the value of $x^{2} - 10x + 25 - 4y^{2}$?`,
        options: [r`$8$`, r`$63$`, r`$16$`, r`$168$`],
        correctAnswer: 0,
        explanation: r`The expression is $(x - 5)^{2} - (2y)^{2} = (x - 2y - 5)(x + 2y - 5) = (9 - 5)(7 - 5) = 8$. The value $63$ multiplies $9$ and $7$ and forgets the $5$, $16$ squares the first factor only, and $168$ adds $5$ to each, using $(x + 5)^{2}$.`,
      },
      {
        question: r`Factor $x^{2} - y^{2} + 6y - 9$ by spotting a perfect square among its terms. Which product results?`,
        options: [r`$(x - y - 3)(x + y + 3)$`, r`$(x - y + 3)(x + y + 3)$`, r`$(x - y + 3)(x + y - 3)$`, r`$(x + y - 3)(x + y - 3)$`],
        correctAnswer: 2,
        explanation: r`The last three terms are $-(y^{2} - 6y + 9) = -(y - 3)^{2}$, so the expression is $x^{2} - (y - 3)^{2} = (x - y + 3)(x + y - 3)$. The pair with $x - y - 3$ comes from $(y + 3)^{2}$ and gives $-6y$. The pair with $x + y + 3$ mixes the signs, and the square of $x + y - 3$ produces $xy$ terms and $+y^{2}$.`,
      },
      {
        question: r`Which binomial is a factor of $x^{2} + 12x + 36 - 49y^{2}$?`,
        options: [r`$x + 6 + 7y$`, r`$x - 6 + 7y$`, r`$x + 6 + 49y$`, r`$x + 36 + 7y$`],
        correctAnswer: 0,
        explanation: r`The first three terms are $(x + 6)^{2}$, so the expression is $(x + 6 - 7y)(x + 6 + 7y)$, and $x + 6 + 7y$ is one of its factors. The binomial $x - 6 + 7y$ starts from $(x - 6)^{2}$, which gives $-12x$. Using $49y$ skips the square root of $49y^{2}$, and using $36$ skips the square root of $36$.`,
      },
    ],
  },
  [r`$P(x) = (x - 4)(x^{2} + 8x + k)$, where $k$ is a positive constant, and the graph touches the $x$-axis without crossing it at exactly one point. What condition fixes $k$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`$Q(x) = (x - 3)(x^{2} + 10x + k)$, where $k > 0$. The curve $y = Q(x)$ bounces off the horizontal axis at one of its zeros. What is $k$?`,
        options: [r`$-5$`, r`$100$`, r`$25$`, r`$-39$`],
        correctAnswer: 2,
        explanation: r`A bounce needs a repeated zero. Sharing the zero $3$ would need $9 + 30 + k = 0$, so $k = -39$, which is not positive. So the quadratic is a perfect square: $100 - 4k = 0$ and $k = 25$, with a double zero at $-5$. The value $-5$ is that double zero, and $100$ drops the $4$ from the discriminant.`,
      },
      {
        question: r`For some $k > 0$, the cubic $y = (x + 6)(x^{2} - 14x + k)$ has a double root, where the curve turns back instead of passing through. At what $x$ is that double root?`,
        options: [r`$49$`, r`$7$`, r`$-7$`, r`$-6$`],
        correctAnswer: 1,
        explanation: r`Sharing the zero $-6$ would need $36 + 84 + k = 0$, impossible for positive $k$, so $x^{2} - 14x + k$ must be a perfect square: $k = 49$, giving $(x - 7)^{2}$. The double root is at $x = 7$. The value $49$ is $k$, $-7$ is the sign slip, and $-6$ is where the graph crosses.`,
      },
      {
        question: r`$h(x) = (x - 1)(4x^{2} + 12x + k)$, with $k > 0$, has a repeated real root, so its curve bounces off the horizontal axis there. Find $k$.`,
        options: [r`$9$`, r`$36$`, r`$-\frac{3}{2}$`, r`$-16$`],
        correctAnswer: 0,
        explanation: r`The quadratic must be a perfect square: $144 - 4(4)k = 0$, so $k = 9$ and $4x^{2} + 12x + 9 = (2x + 3)^{2}$. The value $36$ uses $4k$ in place of $4ac = 16k$, and $-\frac{3}{2}$ is the double zero, not $k$. The value $-16$ makes the quadratic share the zero $1$, which a positive $k$ rules out.`,
      },
      {
        question: r`With $k < 0$, the cubic $P(x) = (x - 2)(x^{2} + x + k)$ has a repeated root. Which $k$ produces it?`,
        options: [r`$\frac{1}{4}$`, r`$6$`, r`$-2$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`A perfect square would need $1 - 4k = 0$, so $k = \frac{1}{4}$, which is not negative. So the quadratic must share the zero $2$: $4 + 2 + k = 0$ gives $k = -6$, and $P(x) = (x - 2)^{2}(x + 3)$. The value $\frac{1}{4}$ is the perfect-square case that the sign rules out, $6$ is the sign slip, and $-2$ is the zero with its sign flipped.`,
      },
      {
        question: r`For $k > 0$, the cubic $f(x) = (x + 2)(x^{2} - 6x + k)$ has a repeated root. Add its distinct roots. What is the total?`,
        options: [r`$4$`, r`$9$`, r`$-1$`, r`$1$`],
        correctAnswer: 3,
        explanation: r`Sharing the zero $-2$ would need $4 + 12 + k = 0$, so $k$ must make $x^{2} - 6x + k$ a perfect square: $k = 9$, giving $(x - 3)^{2}$. The distinct zeros are $-2$ and $3$, which add to $1$. The value $4$ counts $3$ twice, $9$ is $k$, and $-1$ flips the signs of both zeros.`,
      },
      {
        question: r`The cubic $y = (x - 5)(x^{2} + bx + 16)$, with $b > 0$, is tangent to the horizontal axis at one of its roots. Find $b$.`,
        options: [r`$64$`, r`$8$`, r`$-4$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Sharing the zero $5$ would need $25 + 5b + 16 = 0$, a negative $b$, so the quadratic must be a perfect square: $b^{2} - 64 = 0$ and $b = 8$, giving $(x + 4)^{2}$. The value $64$ is $b^{2}$, $-4$ is the double zero, and $4$ is the square root of $16$ without the factor $2$.`,
      },
    ],
  },
  [r`A profit model is $P(x) = -(x - 1)(x - 9)$, and the item asks for the least integer $x$ with $P(x) \ge 10$. What is the fast route?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A food truck earns $P(x) = -(x - 2)(x - 10)$ dollars per hour when it charges $x$ dollars a plate. It needs at least $7$ dollars per hour. What is the lowest whole-dollar charge that works?`,
        options: [r`$2$`, r`$3$`, r`$6$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`The vertex is midway between the zeros, at $x = 6$, where $P = 16$, so $P(x) = 16 - (x - 6)^{2}$. The condition $(x - 6)^{2} \le 9$ gives $3 \le x \le 9$, and $P(3) = 7$ meets the need, so the answer is $3$. The value $2$ is a zero of the model, $6$ gives the greatest earnings, and $4$ leaves out the boundary.`,
      },
      {
        question: r`A model $P(x) = -(x - 1)(x - 13)$ gives a club's earnings in dollars at a ticket price of $x$ dollars. How many whole-dollar prices give earnings of at least $27$ dollars?`,
        options: [r`$6$`, r`$7$`, r`$13$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $x = 7$, where $P = 36$, so $P(x) = 36 - (x - 7)^{2}$, and the condition $(x - 7)^{2} \le 9$ gives $4 \le x \le 10$: the prices $4$ through $10$, which is $7$ prices. The value $6$ is $10 - 4$ without counting both ends, $13$ counts every price between the zeros, and $10$ is the greatest qualifying price, not a count.`,
      },
      {
        question: r`A tutor's weekly income is $I(x) = -2(x - 4)(x - 12)$ dollars when $x$ students enroll. What is the largest whole number of students that keeps income at $24$ dollars or more?`,
        options: [r`$12$`, r`$10$`, r`$8$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The vertex is at $x = 8$, where $I = -2(4)(-4) = 32$, so $I(x) = 32 - 2(x - 8)^{2}$. The condition $2(x - 8)^{2} \le 8$ gives $6 \le x \le 10$, and $I(10) = 24$ counts, so the answer is $10$. The value $12$ is a zero of the model, $8$ gives the greatest income, and $9$ leaves out the boundary.`,
      },
      {
        question: r`A kiosk's profit is $P(x) = -(x - 5)(x - 15)$ dollars at a price of $x$ dollars. What is the least whole-dollar price that gives a profit of $18$ dollars or more?`,
        options: [r`$7$`, r`$10$`, r`$8$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`The vertex is at $x = 10$, where $P = 25$, so the condition is $(x - 10)^{2} \le 7$, about $7.35 \le x \le 12.65$. The least whole price is $8$: $P(8) = 21$, but $P(7) = 16$. The value $7$ rounds the boundary the wrong way, $10$ gives the greatest profit, and $5$ is a zero of the model.`,
      },
      {
        question: r`A stall's profit is $P(x) = -(x - 6)(x - 14)$ hundred dollars, where $x$ is the price in dollars. The owner needs at least $1{,}200$ dollars. What is the highest whole-dollar price that works?`,
        options: [r`$14$`, r`$12$`, r`$10$`, r`$11$`],
        correctAnswer: 1,
        explanation: r`In the model's unit the need is $12$ hundred dollars. The vertex is at $x = 10$, where $P = 16$, so $16 - (x - 10)^{2} \ge 12$ gives $(x - 10)^{2} \le 4$ and $8 \le x \le 12$; the highest price is $12$. The value $14$ is a zero, $10$ gives the greatest profit, and $11$ leaves out the boundary.`,
      },
      {
        question: r`For $P(x) = -(x - 2)(x - 8)$, count the integers $x$ for which $P(x) \ge 5$.`,
        options: [r`$4$`, r`$7$`, r`$9$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The vertex is at $x = 5$, where $P = 9$, so $P(x) = 9 - (x - 5)^{2}$ and the condition $(x - 5)^{2} \le 4$ gives $3 \le x \le 7$: five integers. The value $4$ is $7 - 3$ without counting both ends, $7$ counts every integer from $2$ to $8$, and $9$ is the greatest value of $P$.`,
      },
    ],
  },
}
