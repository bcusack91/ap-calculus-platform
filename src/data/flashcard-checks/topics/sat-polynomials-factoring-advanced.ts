import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomials-factoring-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A polynomial's graph crosses the $x$-axis at $-2$ and $5$ and touches it without crossing at $1$. Which factored form fits?`]: {
    question: r`In the $xy$-plane, the graph of a polynomial $f$ crosses the $x$-axis at $-4$, touches it without crossing at $3$, and has no other $x$-intercepts. Which equation could define $f$?`,
    options: [r`$f(x) = (x + 4)(x - 3)^{2}$`, r`$f(x) = (x - 4)(x + 3)^{2}$`, r`$f(x) = (x + 4)^{2}(x - 3)$`, r`$f(x) = (x + 4)(x - 3)^{3}$`],
    correctAnswer: 0,
    explanation: r`An intercept at $-4$ gives the factor $(x + 4)$ and an intercept at $3$ gives $(x - 3)$, and a touch needs an even power, so $(x - 3)^{2}$. The form with $(x - 4)(x + 3)^{2}$ flips both signs. Squaring $(x + 4)$ puts the touch at the wrong intercept, and a third power on $(x - 3)$ is odd, so that graph would cross at $3$.`,
  },
  [r`For a positive constant $n$, $x - n$ is a factor of a cubic in which $n$ appears in several coefficients. What is the first move, and which value is never the answer?`]: {
    question: r`Suppose $x - n$ divides $f(x) = x^{3} - nx^{2} + 3x - 12$ evenly, with $n > 0$. Evaluate $f(1)$.`,
    options: [r`$4$`, r`$0$`, r`$-4$`, r`$-12$`],
    correctAnswer: 3,
    explanation: r`Substituting $x = n$ gives $n^{3} - n^{3} + 3n - 12 = 0$, so $n = 4$ and $f(x) = x^{3} - 4x^{2} + 3x - 12$. Then $f(1) = 1 - 4 + 3 - 12 = -12$. The value $4$ is $n$ itself, $0$ is $f(n)$, and $-4$ comes from using $n = -4$.`,
  },
  [r`"When $4x^{3} - 5x^{2} + kx - 6$ is divided by $x - 1$, the remainder is $3$. Find $k$."`]: {
    question: r`The cubic $2x^{3} + kx^{2} - 3x + 4$ leaves $7$ after division by $x + 1$. Solve for the constant $k$.`,
    options: [r`$-5$`, r`$2$`, r`$4$`, r`$7$`],
    correctAnswer: 1,
    explanation: r`The remainder is the value at $x = -1$: $-2 + k + 3 + 4 = k + 5$, and $k + 5 = 7$ gives $k = 2$. Setting the value equal to $0$ out of habit gives $-5$. Evaluating at $x = 1$ gives $k + 3 = 7$, so $4$, and $7$ is the remainder repeated.`,
  },
  [r`A table shows $p(-1) = 0$, $p(2) = 5$, and $p(4) = 0$ for a polynomial $p$. What must be true?`]: {
    question: r`For a polynomial $p$, a table shows $p(-3) = 0$, $p(1) = -4$ and $p(6) = 0$. Which statement must be true?`,
    options: [r`$x + 3$ is a factor of $p(x)$`, r`$x - 3$ is a factor of $p(x)$`, r`$x - 1$ is a factor of $p(x)$`, r`$x + 6$ is a factor of $p(x)$`],
    correctAnswer: 0,
    explanation: r`A zero at $x = -3$ means $x - (-3) = x + 3$ is a factor. The factors $x - 3$ and $x + 6$ read the signs of the zeros as written, and the table gives no reason for either. Since $p(1) = -4$ is not zero, $x - 1$ is not a factor; $-4$ is the remainder on division by $x - 1$.`,
  },
  [r`A student lists the zeros of $f(x) = x(2x + 5)(x - 4)$ as $0$, $\frac{5}{2}$, and $-4$`]: {
    question: r`The function $f$ is defined by $f(x) = (3x - 4)(x + 5)(x - 1)$. What is the product of the zeros of $f$?`,
    options: [r`$\frac{20}{3}$`, r`$-20$`, r`$20$`, r`$-\frac{20}{3}$`],
    correctAnswer: 3,
    explanation: r`Setting each factor equal to zero gives $\frac{4}{3}$, $-5$ and $1$, and their product is $-\frac{20}{3}$. Reading every sign as written gives $-\frac{4}{3}$, $5$ and $-1$, whose product is $\frac{20}{3}$. The values $-20$ and $20$ leave out the division by the coefficient $3$.`,
  },
  [r`A model's nonzero zeros are $x = 3$ and $x = 7$, where $x$ is in hundreds of chairs. The question asks for the positive difference between those levels in chairs. What is the answer, and which values are planted?`]: {
    question: r`A model gives a theater's revenue as $R(x) = x(x - 4)(x - 10)$ dollars, where $x$ is in thousands of tickets. Besides $x = 0$, the model equals $0$ at two levels. What is the sum of those two levels, in tickets?`,
    options: [r`$14$`, r`$14{,}000$`, r`$6{,}000$`, r`$10{,}000$`],
    correctAnswer: 1,
    explanation: r`The nonzero zeros are $4$ and $10$, in thousands of tickets, so their sum is $14$ thousand, or $14{,}000$ tickets. The value $14$ is left in thousands. The value $6{,}000$ is the difference of the levels, and $10{,}000$ is one level alone.`,
  },
  [r`Which zeros of $81x^{4} - 1$ are real, and why are there only two?`]: {
    question: r`What is the product of the real zeros of $x^{4} - 16$?`,
    options: [r`$4$`, r`$-16$`, r`$0$`, r`$-4$`],
    correctAnswer: 3,
    explanation: r`Since $x^{4} - 16 = (x^{2} - 4)(x^{2} + 4) = (x - 2)(x + 2)(x^{2} + 4)$ and $x^{2} + 4$ is never $0$, the real zeros are $2$ and $-2$, with product $-4$. The value $4$ drops the sign, $-16$ is the constant term, and $0$ is the sum of the real zeros.`,
  },
  [r`For $x \ne 5$, $\frac{x^{3} - 125}{x - 5}$ equals a quadratic. Which pattern gives that quadratic without dividing, and what is it?`]: {
    question: r`A student factors the numerator to simplify $\frac{x^{3} + 27}{x + 3}$, valid whenever $x \ne -3$, into a quadratic $g(x)$. What does $g(1)$ equal?`,
    options: [r`$13$`, r`$7$`, r`$10$`, r`$16$`],
    correctAnswer: 1,
    explanation: r`A sum of cubes factors as $x^{3} + 27 = (x + 3)(x^{2} - 3x + 9)$, so $g(x) = x^{2} - 3x + 9$ and $g(1) = 7$. The value $13$ uses $x^{2} + 3x + 9$, the pattern for a difference of cubes. The value $10$ leaves out the middle term, and $16$ uses $(x + 3)^{2}$.`,
  },
  [r`After dividing a known zero out of a cubic, you are left with a quadratic and are asked for the sum of the reciprocals of its two zeros. What is the fast route?`]: {
    question: r`The cubic $x^{3} + 2x^{2} - 5x - 6$ is known to vanish at $x = 2$. If $r$ and $s$ are its remaining roots, what is $\frac{1}{r} + \frac{1}{s}$?`,
    options: [r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`, r`$-4$`, r`$-\frac{3}{4}$`],
    correctAnswer: 0,
    explanation: r`Dividing by $x - 2$ leaves $x^{2} + 4x + 3$, whose zeros have sum $-4$ and product $3$, so the reciprocals sum to $\frac{-4}{3} = -\frac{4}{3}$. The value $\frac{4}{3}$ drops the sign of the sum. The value $-4$ is the sum of the zeros themselves, and $-\frac{3}{4}$ divides the product by the sum.`,
  },
  [r`An item asks for an expression equivalent to $\frac{x^{2} + 5x + 9}{x + 2}$. How do you get it, and what are the traps?`]: {
    question: r`Which expression is equivalent to $\frac{x^{2} + 7x + 15}{x + 3}$ for $x \ne -3$?`,
    options: [r`$x + 4 - \frac{3}{x + 3}$`, r`$x + 4 + \frac{3}{x + 3}$`, r`$x + 4 + \frac{15}{x + 3}$`, r`$x + 7 + \frac{3}{x + 3}$`],
    correctAnswer: 1,
    explanation: r`Since $(x + 3)(x + 4) = x^{2} + 7x + 12$, the numerator is $(x + 3)(x + 4) + 3$, which gives $x + 4 + \frac{3}{x + 3}$. A check: the numerator at $x = -3$ is $9 - 21 + 15 = 3$. The other forms flip the sign of the remainder, carry the whole constant $15$ as the remainder, or keep $7$ as the constant of the quotient.`,
  },
  [r`A polynomial $P(x)$ is divided by $4x - 3$. Which value of $x$ gives the remainder, and which wrong values are planted?`]: {
    question: r`With no long division, use the remainder theorem: dividing $4x^{2} - 2x + 5$ by the linear binomial $2x - 3$ leaves what remainder?`,
    options: [r`$35$`, r`$17$`, r`$11$`, r`$5$`],
    correctAnswer: 2,
    explanation: r`Evaluate at the divisor's zero, $x = \frac{3}{2}$: $4 \cdot \frac{9}{4} - 3 + 5 = 11$. The value $35$ is the polynomial at $x = 3$, which reads the divisor as $x - 3$. The value $17$ is the polynomial at $x = -\frac{3}{2}$, and $5$ is only the constant term.`,
  },
  [r`A cubic has two unknown coefficients, and the item gives one factor and one remainder. How do you find the coefficients?`]: {
    question: r`A cubic $P(x) = x^{3} + ax^{2} + bx + 2$ has $x - 1$ among its factors and leaves $12$ upon division by $x - 2$. Compute $a - b$.`,
    options: [r`$4$`, r`$-7$`, r`$-3$`, r`$11$`],
    correctAnswer: 3,
    explanation: r`$P(1) = 0$ gives $a + b = -3$, and $P(2) = 12$ gives $4a + 2b = 2$, so $2a + b = 1$. Subtracting gives $a = 4$ and then $b = -7$, so $a - b = 11$. The values $4$ and $-7$ are the two coefficients, and $-3$ is $a + b$.`,
  },
  [r`A cubic is divided by $x^{2} + 5$ and the item asks about the remainder. Why does the remainder theorem not apply, and what do you do?`]: {
    question: r`Long division of $x^{3} + x^{2} + 6x + 9$ by $x^{2} + 4$ stops once the leftover has degree $1$. Which leftover results?`,
    options: [r`$2x + 5$`, r`$2x + 13$`, r`$6x + 9$`, r`$10x + 5$`],
    correctAnswer: 0,
    explanation: r`The quotient must be $x + 1$, and $(x^{2} + 4)(x + 1) = x^{3} + x^{2} + 4x + 4$. Subtracting from the original leaves $(6x + 9) - (4x + 4) = 2x + 5$. Adding the constant gives $2x + 13$, adding the $x$ term gives $10x + 5$, and $6x + 9$ is the original's last two terms with nothing subtracted.`,
  },
  [r`For $ax^{3} + bx^{2} + cx + d$, what are the sum and the product of the three zeros, and why can an unknown middle coefficient be a decoy?`]: {
    question: r`For some constant $k$, $x - 1$ divides $3x^{3} + kx^{2} - 5x + 12$ evenly. Multiply together all three roots of this cubic. What is the result?`,
    options: [r`$-4$`, r`$4$`, r`$-10$`, r`$\frac{10}{3}$`],
    correctAnswer: 0,
    explanation: r`The product of the zeros is $-\frac{d}{a} = -\frac{12}{3} = -4$, and $k$ is not needed. The value $4$ is the sign error. The value $-10$ is $k$, found from $3 + k - 5 + 12 = 0$, and $\frac{10}{3}$ is the sum of the zeros.`,
  },
  [r`The cubic $x^{3} + ax^{2} + bx + c$ has a known constant term and two known zeros. How do you get $b$?`]: {
    question: r`A monic cubic $x^{3} + ax^{2} + bx - 6$ has roots $1$ and $3$. Determine the coefficient $b$.`,
    options: [r`$2$`, r`$-6$`, r`$11$`, r`$-11$`],
    correctAnswer: 2,
    explanation: r`The product of the zeros is $-(-6) = 6$, so $(1)(3)(t) = 6$ and the third zero is $2$. Then $b = (1)(3) + (1)(2) + (3)(2) = 11$. The value $2$ is the third zero, $-6$ is $a$, and $-11$ is the sign error.`,
  },
  [r`What does $P(1)$ tell you about a polynomial's coefficients, and how does that speed up a sum-of-coefficients item?`]: {
    question: r`For all values of $x$, $(x + 2)(x - 3)(x + 4) = x^{3} + ax^{2} + bx + c$, where $a$, $b$ and $c$ are constants. What is the value of $a + b + c$?`,
    options: [r`$-30$`, r`$-24$`, r`$-31$`, r`$-29$`],
    correctAnswer: 2,
    explanation: r`At $x = 1$ the left side is $(3)(-2)(5) = -30$ and the right side is $1 + a + b + c$, so $a + b + c = -31$. The value $-30$ is the value at $x = 1$ with the leading $1$ not subtracted. The value $-24$ is $c$ alone, and $-29$ adds the leading $1$ in place of subtracting it.`,
  },
  [r`How can you tell that a four-term cubic such as $x^{3} + 2x^{2} - 9x - 18$ factors by grouping, and what does grouping give?`]: {
    question: r`In the $xy$-plane, the graph of $y = x^{3} - 4x^{2} - 25x + 100$ meets the $x$-axis at several points. Add the positive $x$-intercepts. What is the total?`,
    options: [r`$4$`, r`$5$`, r`$9$`, r`$20$`],
    correctAnswer: 2,
    explanation: r`The ratios match ($1 : -4$ and $-25 : 100$), so $x^{2}(x - 4) - 25(x - 4) = (x - 4)(x - 5)(x + 5)$. The zeros are $4$, $5$ and $-5$, and the positive ones sum to $9$. The value $4$ is the sum of all three zeros, $5$ is one positive zero alone, and $20$ is the product of the positive zeros.`,
  },
  [r`Which structure factors $x^{2} + 10x + 25 - 4y^{2}$, and which wrong forms are planted?`]: {
    question: r`Which expression is equivalent to $x^{2} - 14x + 49 - 9y^{2}$?`,
    options: [r`$(x - 7 - 3y)^{2}$`, r`$(x + 7 - 3y)(x + 7 + 3y)$`, r`$(x - 7 - 9y)(x - 7 + 9y)$`, r`$(x - 7 - 3y)(x - 7 + 3y)$`],
    correctAnswer: 3,
    explanation: r`The first three terms are $(x - 7)^{2}$, so the expression is $(x - 7)^{2} - (3y)^{2} = (x - 7 - 3y)(x - 7 + 3y)$. The squared form would produce $xy$ terms and $+9y^{2}$. The pair built on $x + 7$ gives $+14x$, and the pair with $9y$ gives $-81y^{2}$.`,
  },
  [r`$P(x) = (x - 4)(x^{2} + 8x + k)$, where $k$ is a positive constant, and the graph touches the $x$-axis without crossing it at exactly one point. What condition fixes $k$?`]: {
    question: r`For a positive constant $k$, the cubic $y = (x + 1)(x^{2} - 12x + k)$ has a double root, where its graph bounces off the horizontal axis instead of passing through. What is $k$?`,
    options: [r`$6$`, r`$36$`, r`$12$`, r`$144$`],
    correctAnswer: 1,
    explanation: r`Sharing the zero $-1$ would need $1 + 12 + k = 0$, which no positive $k$ allows, so the quadratic must be a perfect square: $144 - 4k = 0$ and $k = 36$. The value $6$ is the double root, not $k$. The value $12$ is the sum of the two equal roots, and $144$ drops the $4$ from the discriminant.`,
  },
  [r`A profit model is $P(x) = -(x - 1)(x - 9)$, and the item asks for the least integer $x$ with $P(x) \ge 10$. What is the fast route?`]: {
    question: r`A lemonade cart earns $P(x) = -(x - 3)(x - 11)$ dollars a day when it charges $x$ dollars a cup. The owner wants earnings of $12$ dollars or more. What is the highest whole-dollar charge that works?`,
    options: [r`$8$`, r`$7$`, r`$9$`, r`$11$`],
    correctAnswer: 2,
    explanation: r`The vertex is midway between the zeros, at $x = 7$, where $P = 16$, so $P(x) = 16 - (x - 7)^{2}$. The condition $(x - 7)^{2} \le 4$ gives $5 \le x \le 9$, and $P(9) = 12$ counts as "or more", so the answer is $9$. The value $8$ leaves out the boundary, $7$ is the price with the greatest profit, and $11$ is a zero of the model.`,
  },
}
