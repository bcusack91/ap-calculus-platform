import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomial-division-zeros-graphs`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is the Factor Theorem?`]: {
    question: r`A table of values for a polynomial $p$ shows $p(-4) = 0$, $p(0) = 4$ and $p(4) = -8$. Which expression must be a factor of $p(x)$?`,
    options: [r`$x - 4$`, r`$x - 8$`, r`$x + 4$`, r`$x + 8$`],
    correctAnswer: 2,
    explanation: r`Since $p(-4) = 0$, the Factor Theorem says $x - (-4) = x + 4$ is a factor. $x - 4$ flips the sign, or reads $p(0) = 4$ as a zero at $4$, but $p(4) = -8$, not $0$. The choices with $8$ use an output value of the table, not an input that makes $p$ equal $0$.`,
  },
  [r`If a polynomial has degree $n$, how many zeros can it have at most?`]: {
    question: r`A student claims that the graph of $y = x(x - 4)^{2}(x + 1)^{3}$ must meet the $x$-axis at $6$ different points, because the expression has degree $6$. At how many different points does the graph actually meet the $x$-axis?`,
    options: [r`$3$`, r`$5$`, r`$6$`, r`$2$`],
    correctAnswer: 0,
    explanation: r`The distinct zeros are $0$, $4$ and $-1$, so the graph meets the axis at $3$ points. A repeated factor adds to the degree but not to the count of distinct zeros, so $6$ (the degree) is only the most there could be. $5$ adds the exponents $2$ and $3$, and $2$ leaves out the zero at $x = 0$.`,
  },
  [r`What is the Remainder Theorem?`]: {
    question: r`A student checks a long division by substitution. The dividend is $2x^{3} - x^{2} + 3x - 5$ and the divisor is $x + 2$. Which number should be left over at the end of the division?`,
    options: [r`$13$`, r`$-5$`, r`$-23$`, r`$-31$`],
    correctAnswer: 3,
    explanation: r`Dividing by $x + 2 = x - (-2)$ leaves the remainder $P(-2) = 2(-8) - 4 - 6 - 5 = -31$. Substituting $2$ instead of $-2$ gives $13$. $-23$ comes from adding $4$ instead of subtracting it for the $-x^{2}$ term, and $-5$ is only the constant term, which is $P(0)$.`,
  },
  [r`When you set up polynomial long division or synthetic division, what do you do with a missing term, such as the $x^{2}$ term in $x^{3} + 4x - 1$?`]: {
    question: r`Synthetic division is used to divide $2x^{4} - 5x^{2} + x + 7$ by $x - 3$. Which row of coefficients should be written for the dividend?`,
    options: [r`$2,\ -5,\ 1,\ 7$`, r`$2,\ 0,\ -5,\ 1,\ 7$`, r`$2,\ -5,\ 0,\ 1,\ 7$`, r`$2,\ -5,\ 1,\ 7,\ 0$`],
    correctAnswer: 1,
    explanation: r`The dividend has no $x^{3}$ term, so a $0$ holds that place: $2x^{4} + 0x^{3} - 5x^{2} + x + 7$ gives the row $2, 0, -5, 1, 7$. The four-number row skips the placeholder and shifts every later coefficient. The other two rows put the $0$ in the $x^{2}$ place or after the constant, where no term is missing.`,
  },
  [r`How do you write the result of dividing $p(x)$ by $d(x)$ when there is a remainder?`]: {
    question: r`A student's long division of $2x^{2} + 5x + 1$ by $x + 3$ ends with $2x - 1$ on top and $4$ left over at the bottom. Which expression is equal to $\frac{2x^{2} + 5x + 1}{x + 3}$?`,
    options: [r`$2x - 1 + \frac{4}{x + 3}$`, r`$2x - 1 - \frac{4}{x + 3}$`, r`$2x - 1 + \frac{x + 3}{4}$`, r`$2x + 3 + \frac{4}{x - 1}$`],
    correctAnswer: 0,
    explanation: r`The result is the quotient plus the remainder over the divisor: $2x - 1 + \frac{4}{x + 3}$. You can check it: $(x + 3)(2x - 1) + 4 = 2x^{2} + 5x + 1$. Subtracting the fraction has the wrong sign, $\frac{x + 3}{4}$ puts the divisor over the remainder, and $2x + 3 + \frac{4}{x - 1}$ mixes up the pieces of the quotient and the divisor.`,
  },
  [r`How are the zeros, the $x$-intercepts and the factors of a polynomial related?`]: {
    question: r`One factor of a polynomial $p(x)$ is $(x + 6)$. Which point must lie on the graph of $y = p(x)$ in the $xy$-plane?`,
    options: [r`$(6, 0)$`, r`$(0, 6)$`, r`$(0, -6)$`, r`$(-6, 0)$`],
    correctAnswer: 3,
    explanation: r`The factor $(x + 6)$ means $p(-6) = 0$, so $-6$ is a zero and $(-6, 0)$ is an $x$-intercept. $(6, 0)$ forgets that the sign flips between the factor and the zero. The points $(0, 6)$ and $(0, -6)$ are on the $y$-axis, and one factor alone does not tell you the $y$-intercept.`,
  },
  [r`What does the multiplicity of a zero tell you about the graph there?`]: {
    question: r`Which statement describes the graph of $y = (x + 4)(x - 6)^{2}$ in the $xy$-plane at its $x$-intercepts?`,
    options: [
      r`It touches the $x$-axis at $x = -4$ and crosses it at $x = 6$`,
      r`It crosses the $x$-axis at $x = -4$ and touches it at $x = 6$`,
      r`It crosses the $x$-axis at $x = 4$ and touches it at $x = -6$`,
      r`It touches the $x$-axis at $x = 4$ and crosses it at $x = -6$`,
    ],
    correctAnswer: 1,
    explanation: r`The factor $(x + 4)$ appears once (odd multiplicity), so the graph crosses at $x = -4$. The factor $(x - 6)^{2}$ has even multiplicity, so the graph touches the axis at $x = 6$ and turns back. Swapping "touches" and "crosses" reverses the rule, and the choices with $4$ and $-6$ have the signs of the zeros wrong.`,
  },
  [r`How do the degree and the leading coefficient set a polynomial's end behavior?`]: {
    question: r`The function $f$ is defined by $f(x) = 7 + 4x^{2} - 3x^{5}$. Which describes the ends of the graph of $y = f(x)$ in the $xy$-plane?`,
    options: [
      r`Down on the left and up on the right`,
      r`Up on the left and up on the right`,
      r`Up on the left and down on the right`,
      r`Down on the left and down on the right`,
    ],
    correctAnswer: 2,
    explanation: r`The term with the highest power is $-3x^{5}$: odd degree, negative leading coefficient, so the graph goes up on the left and down on the right. Down then up is the odd-degree pattern for a positive leading coefficient. Both ends up comes from reading $4x^{2}$ or $7$ as the leading term, and both ends down needs an even degree with a negative leading coefficient.`,
  },
  [r`Must a polynomial of odd degree have a real zero?`]: {
    question: r`In each function below, $a$, $b$ and $c$ are real constants and $a \neq 0$. Which function's graph must have at least one $x$-intercept, whatever the values of the constants?`,
    options: [r`$y = ax^{2} + bx + c$`, r`$y = ax^{4} + bx + c$`, r`$y = ax^{5} + bx + c$`, r`$y = ax^{6} + bx + c$`],
    correctAnswer: 2,
    explanation: r`The function with $x^{5}$ has odd degree, so its ends go opposite ways and the graph has to cross the $x$-axis at least once. The functions of degree $2$, $4$ and $6$ have even degree, so both ends go the same way and the graph can stay entirely on one side of the axis, as $y = x^{2} + 1$, $y = x^{4} + 1$ and $y = x^{6} + 1$ do.`,
  },
  [r`How do you write a polynomial from its zeros and one other point?`]: {
    question: r`A cubic polynomial has zeros $-2$, $1$ and $3$ only, and its graph in the $xy$-plane passes through the point $(2, -8)$. Which equation defines the polynomial?`,
    options: [
      r`$y = (x + 2)(x - 1)(x - 3)$`,
      r`$y = 2(x - 2)(x + 1)(x + 3)$`,
      r`$y = -2(x + 2)(x - 1)(x - 3)$`,
      r`$y = 2(x + 2)(x - 1)(x - 3)$`,
    ],
    correctAnswer: 3,
    explanation: r`Write $y = a(x + 2)(x - 1)(x - 3)$ and substitute $(2, -8)$: $-8 = a(4)(1)(-1) = -4a$, so $a = 2$. Assuming $a = 1$ gives $y = -4$ at $x = 2$, and $a = -2$ gives $y = 8$. The equation with $(x - 2)(x + 1)(x + 3)$ has the signs of the factors flipped, so its zeros are $2$, $-1$ and $-3$.`,
  },
  [r`How do you find a polynomial's $y$-intercept, and why is it the fastest check when matching an equation to a graph?`]: {
    question: r`Four graphs are offered as the graph of $y = -3(x - 2)^{2}(x + 5)$, and they differ in where they cross the $y$-axis. At what $y$-value does the correct graph cross the $y$-axis?`,
    options: [r`$-60$`, r`$60$`, r`$30$`, r`$20$`],
    correctAnswer: 0,
    explanation: r`Substitute $x = 0$: $y = -3(-2)^{2}(5) = -3(4)(5) = -60$. $60$ comes from treating $(-2)^{2}$ as $-4$. $30$ forgets the square and multiplies $-3(-2)(5)$, and $20$ leaves out the leading coefficient $-3$.`,
  },
  [r`A polynomial's graph has $3$ turning points and crosses the $x$-axis $4$ times. What is the least possible degree?`]: {
    question: r`The graph of a polynomial function has exactly $4$ turning points and crosses the $x$-axis at exactly $3$ points. What is the least possible degree of the polynomial?`,
    options: [r`$3$`, r`$5$`, r`$4$`, r`$7$`],
    correctAnswer: 1,
    explanation: r`A polynomial of degree $n$ has at most $n - 1$ turning points, so $4$ turning points need a degree of at least $5$; the $3$ real zeros need only degree $3$, so the least degree is $5$. $4$ is the number of turning points without the plus one, $3$ uses only the zeros, and $7$ adds the two counts together.`,
  },
}
