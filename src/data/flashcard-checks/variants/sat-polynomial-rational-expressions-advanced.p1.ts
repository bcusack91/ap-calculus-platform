import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-polynomial-rational-expressions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A rational function is undefined at two values but the graph shows only one vertical asymptote`]: {
    kind: 'calc',
    more: [
      {
        question: r`The function $f(x) = \frac{x^{2} + 3x - 10}{x^{2} - 25}$ is undefined at $x = 5$ and at $x = -5$, yet its graph has only one vertical asymptote. Where is that asymptote?`,
        options: [r`$x = -5$`, r`$x = 2$`, r`$x = -2$`, r`$x = 5$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(x + 5)(x - 2)}{(x + 5)(x - 5)}$. The factor $x + 5$ cancels, so $x = -5$ is a hole, and the surviving factor $x - 5$ gives the asymptote $x = 5$. $x = 2$ is the zero of the numerator, and $x = -2$ is that zero with its sign flipped.`,
      },
      {
        question: r`The graph of $g(x) = \frac{x^{2} - 2x - 3}{x^{2} - 5x + 6}$ has one vertical asymptote and one open circle. What is the $y$-coordinate of the open circle?`,
        options: [r`$3$`, r`$2$`, r`$-1$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(x - 3)(x + 1)}{(x - 3)(x - 2)}$, which simplifies to $\frac{x + 1}{x - 2}$. The hole is at $x = 3$, and its height is $\frac{3 + 1}{3 - 2} = 4$. $3$ is the hole's $x$-value, $2$ is where the asymptote sits, and $-1$ is the $x$-intercept.`,
      },
      {
        question: r`A student notices that $p(x) = \frac{2x^{2} - 18}{x^{2} - x - 12}$ is undefined at two inputs, but a plot shows a break in the curve at only one of them and a single missing point at the other. At which input is the single missing point (the hole)?`,
        options: [r`$x = 4$`, r`$x = 3$`, r`$x = -3$`, r`$x = -4$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{2(x - 3)(x + 3)}{(x - 4)(x + 3)}$. The factor $x + 3$ cancels, so the hole is at $x = -3$. The factor $x - 4$ survives, so $x = 4$ is the vertical asymptote, not the hole; $x = 3$ is an $x$-intercept and $x = -4$ is a sign slip.`,
      },
      {
        question: r`Which description fits the graph of $r(x) = \frac{x^{2} - 6x + 8}{x^{2} - x - 2}$?`,
        options: [r`A hole at $x = -1$ and a vertical asymptote at $x = 2$`, r`A hole at $x = 2$ and a vertical asymptote at $x = -1$`, r`Vertical asymptotes at both $x = 2$ and $x = -1$`, r`A hole at $x = 4$ and a vertical asymptote at $x = 2$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{(x - 2)(x - 4)}{(x - 2)(x + 1)}$. The factor $x - 2$ cancels, which makes a hole at $x = 2$, and $x + 1$ stays in the denominator, which makes the asymptote at $x = -1$. Swapping the two, or calling both asymptotes, ignores the cancellation; $x = 4$ is an $x$-intercept.`,
      },
      {
        question: r`Substituting $x = 3$ into $q(x) = \frac{x^{2} - 9}{x^{2} - 5x + 6}$ gives $\frac{0}{0}$, and the graph has an open circle there. At what height does that open circle sit?`,
        options: [r`$3$`, r`$2$`, r`$0$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(x - 3)(x + 3)}{(x - 3)(x - 2)}$, which simplifies to $\frac{x + 3}{x - 2}$. At $x = 3$ this is $\frac{6}{1} = 6$. $3$ is the hole's $x$-value, $2$ is the location of the vertical asymptote, and $0$ treats $\frac{0}{0}$ as zero.`,
      },
      {
        question: r`For a constant $k$, the graph of $f(x) = \frac{x^{2} + kx - 12}{x^{2} - 9}$ has a hole at $x = 3$ and its only vertical asymptote at $x = -3$. What is the value of $k$?`,
        options: [r`$-1$`, r`$4$`, r`$1$`, r`$-4$`],
        correctAnswer: 2,
        explanation: r`A hole at $x = 3$ means the factor $x - 3$ cancels, so the numerator is zero at $x = 3$: $9 + 3k - 12 = 0$, giving $k = 1$ and the numerator $(x - 3)(x + 4)$. $-1$ makes the numerator zero at $x = -3$, which would put the hole at the asymptote's location; $4$ and $-4$ come from the other factor, $x + 4$.`,
      },
    ],
  },
  [r`Question asks for the SUM of the coordinates of a hole`]: {
    kind: 'calc',
    more: [
      {
        question: r`A plot of $f(x) = \frac{x^{2} - 2x - 8}{x^{2} - 5x + 4}$ shows a curve with a single missing point. Adding the two coordinates of that missing point gives what total?`,
        options: [r`$4$`, r`$2$`, r`$1$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{(x - 4)(x + 2)}{(x - 4)(x - 1)}$, so the hole is at $x = 4$ with height $\frac{4 + 2}{4 - 1} = 2$. The sum is $4 + 2 = 6$. $4$ and $2$ are the single coordinates, and $1$ is the location of the vertical asymptote.`,
      },
      {
        question: r`The function $g(x) = \frac{x^{2} + 2x - 3}{x^{2} + 5x + 6}$ has a removable discontinuity at the point $(a, b)$. What is the value of $a + b$?`,
        options: [r`$1$`, r`$-3$`, r`$4$`, r`$-7$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{(x + 3)(x - 1)}{(x + 3)(x + 2)}$, so $a = -3$ and $b = \frac{-3 - 1}{-3 + 2} = \frac{-4}{-1} = 4$. Then $a + b = -3 + 4 = 1$. $-3$ and $4$ are the single coordinates, and $-7$ comes from subtracting, $-3 - 4$.`,
      },
      {
        question: r`A plot of $h(x) = \frac{x^{2} + x - 6}{x^{2} - 5x + 6}$ shows one open circle. Adding the $x$-coordinate and the $y$-coordinate of that open circle gives what number?`,
        options: [r`$2$`, r`$-3$`, r`$-5$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{(x - 2)(x + 3)}{(x - 2)(x - 3)}$, so the hole is at $x = 2$ with height $\frac{2 + 3}{2 - 3} = -5$. The sum is $2 + (-5) = -3$. $2$ and $-5$ are the single coordinates, and $7$ comes from subtracting, $2 - (-5)$.`,
      },
      {
        question: r`The graph of $p(x) = \frac{2x^{2} - 2x - 12}{x^{2} - 4x + 3}$ is missing a single point. What is the sum of that point's two coordinates?`,
        options: [r`$3$`, r`$8$`, r`$5$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{2(x - 3)(x + 2)}{(x - 3)(x - 1)}$, so the hole is at $x = 3$ with height $\frac{2(5)}{2} = 5$. The sum is $3 + 5 = 8$. $3$ and $5$ are the single coordinates, and $-2$ comes from subtracting, $3 - 5$.`,
      },
      {
        question: r`Let $(c, d)$ be the hole in the graph of $q(x) = \frac{x^{2} - 4x - 5}{x^{2} + 4x + 3}$. What is $c + d$?`,
        options: [r`$-1$`, r`$-3$`, r`$-4$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{(x + 1)(x - 5)}{(x + 1)(x + 3)}$, so $c = -1$ and $d = \frac{-1 - 5}{-1 + 3} = \frac{-6}{2} = -3$. Then $c + d = -1 + (-3) = -4$. $-1$ and $-3$ are the single coordinates, and $2$ comes from subtracting, $-1 - (-3)$.`,
      },
      {
        question: r`The function $r(x) = \frac{x^{2} - 1}{x^{2} - 3x + 2}$ has one vertical asymptote and one hole. What do the coordinates of the hole add up to?`,
        options: [r`$1$`, r`$-1$`, r`$-2$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{(x - 1)(x + 1)}{(x - 1)(x - 2)}$, so the hole is at $x = 1$ with height $\frac{1 + 1}{1 - 2} = -2$. The sum is $1 + (-2) = -1$. $1$ and $-2$ are the single coordinates, and $3$ comes from subtracting, $1 - (-2)$.`,
      },
    ],
  },
  [r`A rational function simplifies to a line, and the question asks for the line's y-intercept (or slope)`]: {
    kind: 'calc',
    more: [
      {
        question: r`For every input except one, $f(x) = \frac{3x^{2} + 10x - 8}{x + 4}$ takes the same values as a linear function. At what value does that linear function meet the vertical axis?`,
        options: [r`$-2$`, r`$-14$`, r`$-4$`, r`$-8$`],
        correctAnswer: 0,
        explanation: r`The numerator factors as $(3x - 2)(x + 4)$, so the graph is the line $y = 3x - 2$ with a hole at $x = -4$. Its $y$-intercept is $-2$. $-14$ is the height of the hole, $-4$ is the hole's $x$-value, and $-8$ is the constant term of the original numerator.`,
      },
      {
        question: r`For $x \neq \frac{3}{2}$, the function $g(x) = \frac{4x^{2} - 9}{2x - 3}$ has the same graph as a line. What is the slope of that line?`,
        options: [r`$4$`, r`$3$`, r`$2$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The numerator is a difference of squares, $(2x - 3)(2x + 3)$, so the line is $y = 2x + 3$ and its slope is $2$. $4$ is the leading coefficient of the original numerator, $3$ is the line's $y$-intercept, and $6$ is the height of the hole at $x = \frac{3}{2}$.`,
      },
      {
        question: r`After its common factor cancels, $h(x) = \frac{x^{2} - 9x + 14}{x - 2}$ graphs as a line with an open circle. Where does that line cross the $y$-axis?`,
        options: [r`$-5$`, r`$2$`, r`$14$`, r`$-7$`],
        correctAnswer: 3,
        explanation: r`The numerator factors as $(x - 2)(x - 7)$, so the line is $y = x - 7$ and it crosses the $y$-axis at $-7$. $-5$ is the height of the hole at $x = 2$, $2$ is the hole's $x$-value, and $14$ is the constant term of the original numerator.`,
      },
      {
        question: r`Away from its one excluded input, $p(x) = \frac{6x^{2} + 11x - 2}{x + 2}$ agrees with a line $y = mx + b$. What is the value of $m + b$?`,
        options: [r`$6$`, r`$5$`, r`$-1$`, r`$-13$`],
        correctAnswer: 1,
        explanation: r`The numerator factors as $(6x - 1)(x + 2)$, so the line is $y = 6x - 1$, with $m = 6$ and $b = -1$, and $m + b = 5$. $6$ is the slope alone, $-1$ is the intercept alone, and $-13$ is the height of the hole at $x = -2$.`,
      },
      {
        question: r`The function $q(x) = \frac{6x^{2} - 6x - 36}{3x - 9}$ simplifies to a linear expression for every $x$ except one. What is the $y$-intercept of the resulting line?`,
        options: [r`$4$`, r`$10$`, r`$3$`, r`$-36$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{6(x - 3)(x + 2)}{3(x - 3)} = 2(x + 2) = 2x + 4$, so the $y$-intercept is $4$. $10$ is the height of the hole at $x = 3$, $3$ is the hole's $x$-value, and $-36$ is the constant term of the original numerator.`,
      },
      {
        question: r`For a constant $k$, the expression $\frac{2x^{2} + kx - 12}{x - 4}$ simplifies to a linear expression with no remainder, so its graph is a line with a hole. What is the $y$-intercept of that line?`,
        options: [r`$3$`, r`$11$`, r`$-5$`, r`$-12$`],
        correctAnswer: 0,
        explanation: r`The numerator must be zero at $x = 4$: $32 + 4k - 12 = 0$, so $k = -5$ and $2x^{2} - 5x - 12 = (2x + 3)(x - 4)$. The line is $y = 2x + 3$, with $y$-intercept $3$. $11$ is the height of the hole, $-5$ is the value of $k$, and $-12$ is the numerator's constant term.`,
      },
    ],
  },
  [r`One rational function, and the choices list its hole, vertical asymptote, horizontal asymptote and intercepts`]: {
    kind: 'calc',
    more: [
      {
        question: r`The graph of $f(x) = \frac{3x^{2} - 3x - 18}{x^{2} - 4}$ has a hole, a vertical asymptote, a horizontal asymptote and intercepts. What is the equation of the vertical asymptote?`,
        options: [r`$x = -2$`, r`$x = 2$`, r`$x = 3$`, r`$x = -3$`],
        correctAnswer: 1,
        explanation: r`Factor: $\frac{3(x - 3)(x + 2)}{(x - 2)(x + 2)}$. The factor $x + 2$ cancels, so $x = -2$ is the hole, and the factor $x - 2$ stays, so the vertical asymptote is $x = 2$. $x = 3$ is the $x$-intercept (and $3$ is also the height of the horizontal asymptote); $x = -3$ is a sign slip.`,
      },
      {
        question: r`Consider $g(x) = \frac{2x^{2} + 2x - 12}{x^{2} - x - 2}$. At which value of $x$ does the graph of $g$ cross the $x$-axis?`,
        options: [r`$x = 2$`, r`$x = -1$`, r`$x = 6$`, r`$x = -3$`],
        correctAnswer: 3,
        explanation: r`Factor: $\frac{2(x + 3)(x - 2)}{(x - 2)(x + 1)}$. The numerator zero that survives is $x = -3$, so that is the $x$-intercept. $x = 2$ is a zero of the numerator that cancels, so it is a hole; $x = -1$ is the vertical asymptote; and $6$ is the $y$-intercept value, $\frac{-12}{-2}$.`,
      },
      {
        question: r`The graph of $h(x) = \frac{4x^{2} - 16}{x^{2} + x - 2}$ has a hole, two asymptotes and two intercepts. At what point on the $y$-axis does the graph cross?`,
        options: [r`$y = 4$`, r`$y = 8$`, r`$y = 2$`, r`$y = -16$`],
        correctAnswer: 1,
        explanation: r`The $y$-intercept comes from $x = 0$: $h(0) = \frac{-16}{-2} = 8$. $y = 4$ is the horizontal asymptote (ratio of leading coefficients), $2$ is the $x$-intercept, since $h(x) = \frac{4(x - 2)(x + 2)}{(x + 2)(x - 1)}$, and $-16$ is the numerator alone at $x = 0$.`,
      },
      {
        question: r`Which statement about the graph of $f(x) = \frac{x^{2} - x - 12}{x^{2} - 16}$ is true?`,
        options: [r`The horizontal asymptote is $y = 1$`, r`The vertical asymptote is $x = 4$`, r`The graph has a hole at $x = -4$`, r`The $x$-intercept is at $x = 4$`],
        correctAnswer: 0,
        explanation: r`Factor: $\frac{(x - 4)(x + 3)}{(x - 4)(x + 4)}$. The degrees match and both leading coefficients are $1$, so the horizontal asymptote is $y = 1$. The canceled factor makes the hole at $x = 4$, the surviving factor puts the vertical asymptote at $x = -4$, and the $x$-intercept is at $x = -3$, so the other three statements mislabel the features.`,
      },
      {
        question: r`As $x$ becomes very large, the values of $p(x) = \frac{6x^{2} - 6}{2x^{2} + 2x - 4}$ level off toward a horizontal line. What is the equation of that line?`,
        options: [r`$y = 3$`, r`$y = 6$`, r`$y = 2$`, r`$y = -2$`],
        correctAnswer: 0,
        explanation: r`The degrees match, so the horizontal asymptote is the ratio of leading coefficients, $y = \frac{6}{2} = 3$. $y = 6$ uses the numerator's coefficient alone. Since $p(x) = \frac{6(x - 1)(x + 1)}{2(x + 2)(x - 1)}$, $2$ is the height of the hole at $x = 1$ and $-2$ is the location of the vertical asymptote.`,
      },
      {
        question: r`For $f(x) = \frac{x^{2} - 25}{x^{2} - 4x - 5}$, which feature of the graph is located at $x = 5$?`,
        options: [r`A vertical asymptote`, r`An $x$-intercept`, r`A hole in the graph`, r`A horizontal asymptote`],
        correctAnswer: 2,
        explanation: r`Factor: $\frac{(x - 5)(x + 5)}{(x - 5)(x + 1)}$. The factor $x - 5$ cancels, so $x = 5$ is a hole. The vertical asymptote is at $x = -1$ (the factor that stays), the $x$-intercept is at $x = -5$, and the horizontal asymptote is the line $y = 1$, not a location on the $x$-axis.`,
      },
    ],
  },
  [r`Asked for the sum of the x-intercept and the y-intercept of a rational function`]: {
    kind: 'calc',
    more: [
      {
        question: r`A curve with equation $y = \frac{2x - 10}{x + 5}$ crosses the horizontal axis once and the vertical axis once. Adding the $x$-value of the first crossing to the $y$-value of the second gives what total?`,
        options: [r`$5$`, r`$-2$`, r`$7$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`The numerator is zero at $x = 5$, and at $x = 0$ the value is $\frac{-10}{5} = -2$. The sum is $5 + (-2) = 3$. $5$ and $-2$ are the separate intercepts, and $7$ comes from subtracting, $5 - (-2)$.`,
      },
      {
        question: r`The curve $y = \frac{4x + 8}{x - 2}$ meets the $x$-axis at $(a, 0)$ and the $y$-axis at $(0, b)$. What is $a + b$?`,
        options: [r`$-2$`, r`$-4$`, r`$-6$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`The numerator is zero at $a = -2$, and at $x = 0$ the value is $b = \frac{8}{-2} = -4$. So $a + b = -2 + (-4) = -6$. $-2$ and $-4$ are the separate intercepts, and $2$ comes from subtracting, $-2 - (-4)$.`,
      },
      {
        question: r`Let $f(x) = \frac{x - 6}{x + 3}$. If $m$ is the zero of $f$ and $n = f(0)$, what is the value of $m + n$?`,
        options: [r`$6$`, r`$4$`, r`$-2$`, r`$8$`],
        correctAnswer: 1,
        explanation: r`The zero is where the numerator is zero, $m = 6$, and $n = f(0) = \frac{-6}{3} = -2$. So $m + n = 6 + (-2) = 4$. $6$ and $-2$ are the two separate values, and $8$ comes from subtracting, $6 - (-2)$.`,
      },
      {
        question: r`The graph of $g(x) = \frac{3x + 9}{x + 1}$ crosses each axis exactly once. Adding the $x$-intercept and the $y$-intercept gives what number?`,
        options: [r`$-3$`, r`$9$`, r`$6$`, r`$-12$`],
        correctAnswer: 2,
        explanation: r`The numerator is zero at $x = -3$, and $g(0) = \frac{9}{1} = 9$. The sum is $-3 + 9 = 6$. $-3$ and $9$ are the separate intercepts, and $-12$ comes from subtracting, $-3 - 9$.`,
      },
      {
        question: r`A model has the form $y = \frac{6x - 24}{x + 8}$. Its graph crosses the horizontal axis at $x = p$ and the vertical axis at $y = q$. What is $p + q$?`,
        options: [r`$4$`, r`$-3$`, r`$1$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The numerator is zero at $p = 4$, and at $x = 0$ the value is $q = \frac{-24}{8} = -3$. So $p + q = 4 + (-3) = 1$. $4$ and $-3$ are the separate intercepts, and $7$ comes from subtracting, $4 - (-3)$.`,
      },
      {
        question: r`For $h(x) = \frac{x + 12}{x - 4}$, what is the sum of the $x$-intercept and the $y$-intercept of the graph of $h$?`,
        options: [r`$-12$`, r`$-15$`, r`$-3$`, r`$-9$`],
        correctAnswer: 1,
        explanation: r`The numerator is zero at $x = -12$, and $h(0) = \frac{12}{-4} = -3$. The sum is $-12 + (-3) = -15$. $-12$ and $-3$ are the separate intercepts, and $-9$ comes from subtracting, $-12 - (-3)$.`,
      },
    ],
  },
  [r`You clear denominators and the only candidate root equals an excluded value`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many real solutions does the equation $\frac{3x}{x - 4} = 2 + \frac{12}{x - 4}$ have?`,
        options: [r`Exactly one solution`, r`Exactly two solutions`, r`Infinitely many solutions`, r`Exactly zero solutions`],
        correctAnswer: 3,
        explanation: r`Note $x \neq 4$ first. Multiplying every term by $x - 4$ gives $3x = 2(x - 4) + 12 = 2x + 4$, so $x = 4$, which is excluded. The only candidate is extraneous, so there are zero solutions; counting one solution accepts $x = 4$ even though it makes the denominators zero.`,
      },
      {
        question: r`A student solves $\frac{x + 6}{x - 3} = -2$, gets one candidate value, and then wonders whether it must be thrown out. Which statement about the solutions is correct?`,
        options: [r`The only solution is $x = 3$`, r`The equation has no solution`, r`The only solution is $x = 0$`, r`The only solution is $x = -6$`],
        correctAnswer: 2,
        explanation: r`The only excluded value is $x = 3$. Clearing the denominator gives $x + 6 = -2x + 6$, so $x = 0$, and $\frac{6}{-3} = -2$ checks. Zero is a legal root here because no bare $x$ sits in a denominator, so discarding it is an over-correction; $x = 3$ is the excluded value and $x = -6$ only makes the left side zero.`,
      },
      {
        question: r`To solve $\frac{4x}{x + 2} = 1 - \frac{8}{x + 2}$, a student multiplies every term by $x + 2$ and solves the resulting linear equation. Which value does the algebra produce, and is it a solution?`,
        options: [r`$x = -2$, which is a solution`, r`$x = 2$, which is a solution`, r`$x = 2$, which is not a solution`, r`$x = -2$, which is not a solution`],
        correctAnswer: 3,
        explanation: r`Clearing gives $4x = (x + 2) - 8 = x - 6$, so $3x = -6$ and $x = -2$. That value makes $x + 2 = 0$, so it is extraneous and the equation has no solution. Getting $x = 2$ comes from a sign slip, and accepting $x = -2$ skips the check against the excluded value.`,
      },
      {
        question: r`Exactly one of these equations has no solution. Which one?`,
        options: [r`$\frac{x}{x - 6} = \frac{6}{x - 6}$`, r`$\frac{x}{x + 6} = \frac{6}{x + 6}$`, r`$\frac{x}{x - 6} = \frac{-6}{x - 6}$`, r`$\frac{x}{x + 6} = \frac{12}{x + 6}$`],
        correctAnswer: 0,
        explanation: r`In $\frac{x}{x - 6} = \frac{6}{x - 6}$, clearing the denominator gives $x = 6$, which is the excluded value, so nothing works. In the other three, the candidate root ($6$, $-6$ or $12$) is not the value that makes that equation's denominator zero, so each has one legal solution.`,
      },
      {
        question: r`For a constant $k$, the equation $\frac{2x}{x - 5} = 3 + \frac{k}{x - 5}$ has no solution. What is the value of $k$?`,
        options: [r`$15$`, r`$10$`, r`$5$`, r`$-10$`],
        correctAnswer: 1,
        explanation: r`Clearing gives $2x = 3(x - 5) + k$, so $x = 15 - k$. There is no solution only when this single candidate is the excluded value: $15 - k = 5$, so $k = 10$. With $k = 15$ the root is $x = 0$, which is legal; $k = 5$ gives $x = 10$ and $k = -10$ gives $x = 25$, both legal.`,
      },
      {
        question: r`Which values of $x$ satisfy $\frac{1}{x - 2} + \frac{1}{x + 2} = \frac{4}{x^{2} - 4}$?`,
        options: [r`No value of $x$ works`, r`Only $x = 2$ works`, r`Only $x = -2$ works`, r`Only $x = 4$ works`],
        correctAnswer: 0,
        explanation: r`The excluded values are $x = 2$ and $x = -2$. Multiplying by $(x - 2)(x + 2)$ gives $(x + 2) + (x - 2) = 4$, so $2x = 4$ and $x = 2$, which is excluded. No value works. $x = -2$ is the other excluded value, and $x = 4$ comes from stopping at $2x = 4$ without dividing.`,
      },
    ],
  },
  [r`Clearing denominators gives a quadratic with two roots, and one of them is an excluded value`]: {
    kind: 'calc',
    more: [
      {
        question: r`What are all the solutions of $\frac{x^{2}}{x - 3} = \frac{5x - 6}{x - 3}$?`,
        options: [r`Only $x = 2$`, r`Only $x = 3$`, r`Both $x = 2$ and $x = 3$`, r`No solution at all`],
        correctAnswer: 0,
        explanation: r`Note $x \neq 3$. Clearing gives $x^{2} - 5x + 6 = 0$, so $(x - 2)(x - 3) = 0$ and the candidates are $2$ and $3$. Discard only the excluded $3$ and keep $2$. Listing both ignores the excluded value, and \"no solution\" throws out the good root too.`,
      },
      {
        question: r`What is the sum of all solutions of the equation $\frac{x}{x - 2} = \frac{8}{x^{2} - 4}$?`,
        options: [r`$-2$`, r`$2$`, r`$8$`, r`$-4$`],
        correctAnswer: 3,
        explanation: r`Note $x \neq 2$ and $x \neq -2$. Multiplying by $(x - 2)(x + 2)$ gives $x(x + 2) = 8$, so $x^{2} + 2x - 8 = (x + 4)(x - 2) = 0$. The root $2$ is excluded, so the only solution is $-4$ and the sum is $-4$. $-2$ adds both roots, $2$ is the extraneous root, and $8$ is the constant on the right.`,
      },
      {
        question: r`How many solutions does $\frac{x^{2} + 3x}{x + 5} = \frac{10}{x + 5}$ have, and what are they?`,
        options: [r`Exactly one: $x = -5$`, r`Exactly one: $x = 2$`, r`Exactly two: $x = 2$ and $x = -5$`, r`None: both candidates fail`],
        correctAnswer: 1,
        explanation: r`Note $x \neq -5$. Clearing gives $x^{2} + 3x - 10 = (x + 5)(x - 2) = 0$, with candidates $-5$ and $2$. Only $-5$ is excluded, so the single solution is $x = 2$ (check: $\frac{10}{7} = \frac{10}{7}$). Keeping $-5$, keeping both, or discarding both each mishandle the excluded value.`,
      },
      {
        question: r`The equation $\frac{x^{2} - 12}{x + 4} = \frac{-x}{x + 4}$ is true for exactly one value of $x$. Which value?`,
        options: [r`$x = -4$`, r`$x = 4$`, r`$x = -3$`, r`$x = 3$`],
        correctAnswer: 3,
        explanation: r`Note $x \neq -4$. Clearing gives $x^{2} + x - 12 = (x + 4)(x - 3) = 0$, with candidates $-4$ and $3$. The root $-4$ makes the denominators zero, so the solution is $x = 3$. $x = 4$ and $x = -3$ come from factoring with the signs reversed.`,
      },
      {
        question: r`What are all the solutions of $1 + \frac{2}{x - 1} = \frac{4}{x^{2} - 1}$?`,
        options: [r`Only $x = 1$`, r`Only $x = -3$`, r`Both $x = -3$ and $x = 1$`, r`No solution at all`],
        correctAnswer: 1,
        explanation: r`Note $x \neq 1$ and $x \neq -1$. Multiplying every term by $x^{2} - 1$ gives $x^{2} - 1 + 2(x + 1) = 4$, so $x^{2} + 2x - 3 = (x + 3)(x - 1) = 0$. The root $1$ is excluded and $-3$ is allowed (both sides equal $\frac{1}{2}$). Listing both keeps the extraneous root, and \"no solution\" discards the good one.`,
      },
      {
        question: r`Clearing denominators in $\frac{x^{2} - 5x}{x - 7} = \frac{14}{x - 7}$ leads to the candidates $x = 7$ and $x = -2$. Which statement about them is correct?`,
        options: [r`$x = 7$ is a solution; $x = -2$ is extraneous`, r`Both $x = -2$ and $x = 7$ are solutions`, r`$x = -2$ is a solution; $x = 7$ is extraneous`, r`Both $x = -2$ and $x = 7$ are extraneous`],
        correctAnswer: 2,
        explanation: r`The excluded value is $x = 7$, since it makes $x - 7 = 0$. So $7$ is extraneous, while $-2$ is allowed: both sides equal $\frac{14}{-9}$ there. Keep the allowed root and discard only the excluded one; calling both solutions or both extraneous skips that check.`,
      },
    ],
  },
  [r`A rational equation has a lone constant term (such as + 1 or = 3) beside the fractions`]: {
    kind: 'calc',
    more: [
      {
        question: r`What value of $x$ satisfies $\frac{x}{x - 3} + 4 = \frac{13}{x - 3}$?`,
        options: [r`$x = 9$`, r`$x = 5$`, r`$x = 3$`, r`$x = 13$`],
        correctAnswer: 1,
        explanation: r`Multiply every term by $x - 3$, including the $4$: $x + 4(x - 3) = 13$, so $5x = 25$ and $x = 5$ (check: $\frac{5}{2} + 4 = \frac{13}{2}$). Leaving the $4$ alone gives $x + 4 = 13$ and $x = 9$. $x = 3$ is the excluded value, and $x = 13$ drops the $4$ entirely.`,
      },
      {
        question: r`A rate formula leads to the equation $\frac{2x + 10}{x - 1} = 4$. Which value of $x$ makes this equation true?`,
        options: [r`$x = 7$`, r`$x = -3$`, r`$x = 1$`, r`$x = 3$`],
        correctAnswer: 0,
        explanation: r`Multiply both sides by $x - 1$, including the lone $4$: $2x + 10 = 4(x - 1) = 4x - 4$, so $2x = 14$ and $x = 7$ (check: $\frac{24}{6} = 4$). Leaving the $4$ alone gives $2x + 10 = 4$ and $x = -3$. $x = 1$ is the excluded value, and $x = 3$ comes from writing $4x + 4$.`,
      },
      {
        question: r`A student multiplies every term of $\frac{5}{x - 4} - 2 = \frac{x}{x - 4}$ by $x - 4$. Which equation is the correct result?`,
        options: [r`$5 - 2(x - 4) = x$`, r`$5 - 2 = x(x - 4)$`, r`$5 - 2x - 4 = x$`, r`$5 - 2 = x$`],
        correctAnswer: 0,
        explanation: r`Each term is multiplied by $x - 4$: the fractions become $5$ and $x$, and the lone $-2$ becomes $-2(x - 4)$. Writing $5 - 2 = x$ leaves the constant alone, which is the classic clearing error. $5 - 2x - 4 = x$ fails to distribute the $-2$ over $-4$, and $5 - 2 = x(x - 4)$ multiplies the wrong term.`,
      },
      {
        question: r`What is the solution of $\frac{x}{x + 3} + 2 = \frac{12}{x + 3}$?`,
        options: [r`$x = 10$`, r`$x = -3$`, r`$x = 6$`, r`$x = 2$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by $x + 3$: $x + 2(x + 3) = 12$, so $3x + 6 = 12$ and $x = 2$ (check: $\frac{2}{5} + 2 = \frac{12}{5}$). Leaving the $2$ alone gives $x + 2 = 12$ and $x = 10$. $x = -3$ is the excluded value, and $x = 6$ comes from writing $2(x - 3)$.`,
      },
      {
        question: r`For what value of $x$ is $\frac{2x}{x - 1} + 4 = \frac{14}{x - 1}$ true?`,
        options: [r`$x = 5$`, r`$x = 1$`, r`$x = 7$`, r`$x = 3$`],
        correctAnswer: 3,
        explanation: r`Multiply every term by $x - 1$: $2x + 4(x - 1) = 14$, so $6x = 18$ and $x = 3$ (check: $3 + 4 = 7$). Leaving the $4$ alone gives $2x + 4 = 14$ and $x = 5$. $x = 1$ is the excluded value, and $x = 7$ drops the $4$ and solves $2x = 14$.`,
      },
      {
        question: r`While solving $\frac{x}{x - 6} + 2 = \frac{15}{x - 6}$, a student multiplies both fractions by $x - 6$ but leaves the $2$ as it is, and gets $x = 13$. What is the actual solution?`,
        options: [r`$x = 13$`, r`$x = 9$`, r`$x = 6$`, r`$x = 1$`],
        correctAnswer: 1,
        explanation: r`The $2$ must be multiplied by $x - 6$ as well: $x + 2(x - 6) = 15$, so $3x = 27$ and $x = 9$ (check: $3 + 2 = 5$). $x = 13$ fails, since $\frac{13}{7} + 2 \neq \frac{15}{7}$. $x = 6$ is the excluded value, and $x = 1$ comes from writing $2(x + 6)$.`,
      },
    ],
  },
  [r`After clearing denominators the x terms cancel and only $x^{2}$ = a number is left; asked for the product of the solutions`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $\frac{x + 2}{3} = \frac{7}{x - 2}$ has two real solutions. What is the product of those solutions?`,
        options: [r`$25$`, r`$0$`, r`$-25$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`Cross-multiplying gives $x^{2} - 4 = 21$, so $x^{2} = 25$ and $x = \pm 5$ (neither is the excluded value $2$). The product is $(5)(-5) = -25$. $25$ is $x^{2}$, $0$ is the sum of the solutions, and $5$ is just the positive solution.`,
      },
      {
        question: r`What is the sum of the solutions of $\frac{x - 4}{2} = \frac{10}{x + 4}$?`,
        options: [r`$6$`, r`$0$`, r`$12$`, r`$-36$`],
        correctAnswer: 1,
        explanation: r`Cross-multiplying gives $x^{2} - 16 = 20$, so $x^{2} = 36$ and $x = \pm 6$ (neither is the excluded value $-4$). Opposites add to $0$. $6$ is the positive solution alone, $12$ adds $6 + 6$ as if both were positive, and $-36$ is the product of the solutions.`,
      },
      {
        question: r`If $a$ and $b$ are the two solutions of $\frac{x + 1}{5} = \frac{2}{x - 1}$, what is the value of $ab$?`,
        options: [r`$11$`, r`$0$`, r`$-9$`, r`$-11$`],
        correctAnswer: 3,
        explanation: r`Cross-multiplying gives $x^{2} - 1 = 10$, so $x^{2} = 11$ and $x = \pm\sqrt{11}$ (neither equals the excluded value $1$). The product is $-11$. $11$ is $x^{2}$, $0$ is the sum, and $-9$ comes from subtracting $1$ instead of adding it to get $x^{2} = 9$.`,
      },
      {
        question: r`Two numbers satisfy $\frac{x}{8} = \frac{2}{x}$. Multiplying those two numbers together gives what value?`,
        options: [r`$-16$`, r`$16$`, r`$0$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`Cross-multiplying gives $x^{2} = 16$, so $x = \pm 4$ (neither is the excluded value $0$). The product is $(4)(-4) = -16$. $16$ is $x^{2}$, $0$ is the sum of the solutions, and $4$ is just the positive solution.`,
      },
      {
        question: r`Both values of $x$ that satisfy $\frac{2x + 1}{7} = \frac{5}{2x - 1}$ are multiplied together. What is the result?`,
        options: [r`$9$`, r`$-9$`, r`$-36$`, r`$0$`],
        correctAnswer: 1,
        explanation: r`Cross-multiplying gives $4x^{2} - 1 = 35$, so $4x^{2} = 36$, $x^{2} = 9$ and $x = \pm 3$ (neither is the excluded value $\frac{1}{2}$). The product is $-9$. $9$ is $x^{2}$, $-36$ forgets to divide by $4$, and $0$ is the sum of the solutions.`,
      },
      {
        question: r`For a positive constant $k$, the two solutions of $\frac{x + k}{2} = \frac{12}{x - k}$ have a product of $-40$. What is the value of $k$?`,
        options: [r`$16$`, r`$8$`, r`$4$`, r`$2$`],
        correctAnswer: 2,
        explanation: r`Cross-multiplying gives $x^{2} - k^{2} = 24$, so $x^{2} = 24 + k^{2}$ and the product of the solutions is $-(24 + k^{2})$. Setting $24 + k^{2} = 40$ gives $k^{2} = 16$ and $k = 4$. $16$ is $k^{2}$, $8$ comes from writing $2k$ in place of $k^{2}$, and $2$ takes the square root twice.`,
      },
    ],
  },
  [r`An equation of the form $\frac{1}{x} - \frac{1}{x + 1} = \frac{1}{N}$ with $x$ a positive integer`]: {
    kind: 'calc',
    more: [
      {
        question: r`The gap between the reciprocals of two back-to-back whole numbers, $\frac{1}{x} - \frac{1}{x + 1}$, equals $\frac{1}{72}$. Which whole number is $x$?`,
        options: [r`$9$`, r`$36$`, r`$8$`, r`$72$`],
        correctAnswer: 2,
        explanation: r`The left side collapses to $\frac{1}{x(x + 1)}$, so $x(x + 1) = 72 = 8 \times 9$ and $x = 8$. $9$ is $x + 1$, $72$ is the product itself, and $36$ comes from halving $72$ as if the left side were $\frac{2}{x}$.`,
      },
      {
        question: r`A whole number $m$ greater than zero makes $\frac{1}{m} - \frac{1}{m + 1} = \frac{1}{90}$ a true statement. Find $m + 1$, the larger denominator.`,
        options: [r`$9$`, r`$45$`, r`$10$`, r`$90$`],
        correctAnswer: 2,
        explanation: r`The left side equals $\frac{1}{m(m + 1)}$, so $m(m + 1) = 90 = 9 \times 10$. Then $m = 9$ and $m + 1 = 10$. $9$ answers for $m$ instead of $m + 1$, $90$ is the product, and $45$ is half the product.`,
      },
      {
        question: r`The positive integer $x$ satisfies $\frac{1}{x} - \frac{1}{x + 1} = \frac{1}{42}$. What is the sum of the two denominators on the left side, $x + (x + 1)$?`,
        options: [r`$13$`, r`$6$`, r`$7$`, r`$42$`],
        correctAnswer: 0,
        explanation: r`The left side equals $\frac{1}{x(x + 1)}$, so $x(x + 1) = 42 = 6 \times 7$. The denominators are $6$ and $7$, and their sum is $13$. $6$ and $7$ are the single denominators, and $42$ is their product, not their sum.`,
      },
      {
        question: r`If $\frac{1}{12} - \frac{1}{13} = \frac{1}{N}$, what is the value of $N$?`,
        options: [r`$25$`, r`$144$`, r`$169$`, r`$156$`],
        correctAnswer: 3,
        explanation: r`The difference of unit fractions with consecutive denominators is $\frac{1}{x(x + 1)}$, so $N = 12 \times 13 = 156$. $25$ adds the denominators instead of multiplying, $144$ is $12^{2}$, and $169$ is $13^{2}$.`,
      },
      {
        question: r`Two consecutive positive integers $n$ and $n + 1$ have reciprocals that differ by $\frac{1}{30}$, so $\frac{1}{n} - \frac{1}{n + 1} = \frac{1}{30}$. What is the smaller integer?`,
        options: [r`$6$`, r`$15$`, r`$30$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The left side equals $\frac{1}{n(n + 1)}$, so $n(n + 1) = 30 = 5 \times 6$ and the smaller integer is $5$. $6$ is the larger integer, $30$ is their product, and $15$ is half the product.`,
      },
      {
        question: r`For a positive integer $t$, $\frac{1}{t} - \frac{1}{t + 1} = \frac{1}{240}$. What is the larger of the two denominators on the left side?`,
        options: [r`$15$`, r`$120$`, r`$16$`, r`$240$`],
        correctAnswer: 2,
        explanation: r`The left side equals $\frac{1}{t(t + 1)}$, so $t(t + 1) = 240 = 15 \times 16$. The larger denominator is $t + 1 = 16$. $15$ is $t$, the smaller denominator; $240$ is the product; and $120$ is half the product.`,
      },
    ],
  },
  [r`Asked where a difference of two rational expressions equals zero`]: {
    kind: 'calc',
    more: [
      {
        question: r`Let $d(x) = \frac{3x + 1}{x + 2} - \frac{x - 7}{x + 2}$. For what value of $x$ does $d(x) = 0$?`,
        options: [r`$x = 3$`, r`$x = -2$`, r`$x = -4$`, r`$x = 4$`],
        correctAnswer: 2,
        explanation: r`Combine: the numerator is $3x + 1 - (x - 7) = 2x + 8$, which is zero at $x = -4$, and $-4$ is not excluded. Failing to distribute the minus sign gives $2x - 6$ and $x = 3$. $x = -2$ is the excluded value, and $x = 4$ is a sign slip at the last step.`,
      },
      {
        question: r`For what value of $x$ is $\frac{2}{x - 1} - \frac{1}{x + 3}$ equal to zero?`,
        options: [r`$x = -7$`, r`$x = -5$`, r`$x = 1$`, r`$x = -3$`],
        correctAnswer: 0,
        explanation: r`Over the common denominator the numerator is $2(x + 3) - (x - 1) = x + 7$, which is zero at $x = -7$ (not an excluded value). Writing $2x + 6 - x - 1$ without distributing the minus sign gives $x + 5$ and $x = -5$. $x = 1$ and $x = -3$ are the excluded values, where the expression is undefined.`,
      },
      {
        question: r`The function $g(x) = \frac{5x - 3}{x - 4} - \frac{2x - 9}{x - 4}$ has exactly one zero. What is it?`,
        options: [r`$x = 4$`, r`$x = -2$`, r`$x = 2$`, r`$x = -6$`],
        correctAnswer: 1,
        explanation: r`The combined numerator is $5x - 3 - (2x - 9) = 3x + 6$, which is zero at $x = -2$. Not distributing the minus sign gives $3x - 12$ and $x = 4$, which is also the excluded value, so it cannot be a zero. $x = 2$ is a sign slip, and $x = -6$ forgets to divide $3x = -6$ by $3$.`,
      },
      {
        question: r`For which values of $x$ does $\frac{2x}{x - 3} - \frac{x + 3}{x - 3}$ equal zero?`,
        options: [r`Only $x = 3$`, r`Only $x = -3$`, r`No value of $x$`, r`Only $x = 1$`],
        correctAnswer: 2,
        explanation: r`The combined numerator is $2x - (x + 3) = x - 3$, which is zero only at $x = 3$. But $x = 3$ is the excluded value (in fact the expression equals $1$ everywhere else), so it is never zero. $x = -3$ comes from not distributing the minus sign, and at $x = 1$ the expression equals $1$, not $0$.`,
      },
      {
        question: r`The fractions $\frac{3}{x + 2}$ and $\frac{2}{x - 1}$ are equal at exactly one input, so their difference $\frac{3}{x + 2} - \frac{2}{x - 1}$ is zero there. Which input is it?`,
        options: [r`$x = -1$`, r`$x = 7$`, r`$x = -2$`, r`$x = 1$`],
        correctAnswer: 1,
        explanation: r`Over the common denominator the numerator is $3(x - 1) - 2(x + 2) = x - 7$, which is zero at $x = 7$ (check: $\frac{3}{9} = \frac{2}{6}$). Writing $-2x + 4$ instead of $-2x - 4$ gives $x + 1$ and $x = -1$. $x = -2$ and $x = 1$ are the excluded values.`,
      },
      {
        question: r`When $\frac{4x + 5}{x - 2} - \frac{x - 4}{x - 2}$ is written as a single fraction over $x - 2$, which numerator must equal zero for the expression to equal zero?`,
        options: [r`$3x + 1$`, r`$5x + 1$`, r`$5x + 9$`, r`$3x + 9$`],
        correctAnswer: 3,
        explanation: r`Subtract the whole second numerator: $4x + 5 - (x - 4) = 4x + 5 - x + 4 = 3x + 9$, which is zero at $x = -3$. $3x + 1$ fails to distribute the minus sign over the $-4$. $5x + 1$ adds the numerators, and $5x + 9$ adds the $x$ terms while flipping the sign of the constant.`,
      },
    ],
  },
  [r`Average cost $A(x) = \frac{F + vx}{x}$ set equal to a target, and the ask says ADDITIONAL units`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bakery pays 600 dollars a week in fixed costs and 4 dollars in ingredients per cake, so its average cost per cake for $x$ cakes is $A(x) = \frac{600 + 4x}{x}$ dollars. This week the average cost is exactly 10 dollars. How many ADDITIONAL cakes must it bake this week to bring the average cost down to 6 dollars?`,
        options: [r`$300$`, r`$200$`, r`$100$`, r`$400$`],
        correctAnswer: 1,
        explanation: r`At 10 dollars: $600 + 4x = 10x$, so $x = 100$. At 6 dollars: $600 + 4x = 6x$, so $x = 300$. The additional amount is $300 - 100 = 200$. $300$ is the new production level, $100$ is the current level, and $400$ is their sum.`,
      },
      {
        question: r`A print shop has a setup cost of 900 dollars and pays 5 dollars per poster, so the average cost per poster for $x$ posters is $A(x) = \frac{900 + 5x}{x}$ dollars. The shop has printed enough posters for the average cost to be exactly 14 dollars. How many MORE posters must it print for the average cost to fall to 11 dollars?`,
        options: [r`$150$`, r`$100$`, r`$250$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`At 14 dollars: $900 + 5x = 14x$, so $x = 100$. At 11 dollars: $900 + 5x = 11x$, so $x = 150$. The shop needs $150 - 100 = 50$ more. $150$ is the new total, $100$ is the current total, and $250$ is their sum.`,
      },
      {
        question: r`A furniture maker has fixed costs of 2,400 dollars a month and spends 8 dollars on wood per stool, so the average cost per stool for $x$ stools is $A(x) = \frac{2400 + 8x}{x}$ dollars. The average cost so far this month is exactly 20 dollars. How many ADDITIONAL stools are needed this month for the average cost to reach 12 dollars?`,
        options: [r`$400$`, r`$600$`, r`$200$`, r`$800$`],
        correctAnswer: 0,
        explanation: r`At 20 dollars: $2400 + 8x = 20x$, so $x = 200$. At 12 dollars: $2400 + 8x = 12x$, so $x = 600$. The additional amount is $600 - 200 = 400$. $600$ is the new level, $200$ is the current level, and $800$ is their sum.`,
      },
      {
        question: r`A candle maker pays 360 dollars for a market stall and 3 dollars in wax per candle, so the average cost per candle for $x$ candles is $A(x) = \frac{360 + 3x}{x}$ dollars. With the candles made so far, the average cost is exactly 12 dollars. How many ADDITIONAL candles must be made for the average cost to drop to 9 dollars?`,
        options: [r`$60$`, r`$40$`, r`$20$`, r`$100$`],
        correctAnswer: 2,
        explanation: r`At 12 dollars: $360 + 3x = 12x$, so $x = 40$. At 9 dollars: $360 + 3x = 9x$, so $x = 60$. The additional amount is $60 - 40 = 20$. $60$ is the new level, $40$ is the current level, and $100$ is their sum.`,
      },
      {
        question: r`A machine needs 120 minutes of setup and then 2 minutes per part, so the average time per part for a run of $x$ parts is $T(x) = \frac{120 + 2x}{x}$ minutes. A run is currently long enough that the average is exactly 6 minutes per part. By how many parts must the run be EXTENDED for the average to fall to 5 minutes per part?`,
        options: [r`$10$`, r`$40$`, r`$30$`, r`$70$`],
        correctAnswer: 0,
        explanation: r`At 6 minutes: $120 + 2x = 6x$, so $x = 30$. At 5 minutes: $120 + 2x = 5x$, so $x = 40$. The run must be extended by $40 - 30 = 10$ parts. $40$ is the new run length, $30$ is the current length, and $70$ is their sum.`,
      },
      {
        question: r`A T-shirt company pays 1,500 dollars for a design and 10 dollars per shirt, so the average cost per shirt for $x$ shirts is $A(x) = \frac{1500 + 10x}{x}$ dollars. At its current order size the average cost is exactly 25 dollars. How many ADDITIONAL shirts must be ordered to lower the average cost to 16 dollars?`,
        options: [r`$150$`, r`$250$`, r`$100$`, r`$350$`],
        correctAnswer: 0,
        explanation: r`At 25 dollars: $1500 + 10x = 25x$, so $x = 100$. At 16 dollars: $1500 + 10x = 16x$, so $x = 250$. The additional amount is $250 - 100 = 150$. $250$ is the new order size, $100$ is the current size, and $350$ is their sum.`,
      },
    ],
  },
  [r`An average (cost per unit, time per page) must be AT MOST a target; asked for the least number of units`]: {
    kind: 'calc',
    more: [
      {
        question: r`A streaming service charges a one-time setup fee of 250 dollars plus 6 dollars per month, so the average cost per month after $n$ months is $\frac{250 + 6n}{n}$ dollars. What is the least number of months for which the average cost per month is at most 8 dollars?`,
        options: [r`$125$`, r`$32$`, r`$126$`, r`$42$`],
        correctAnswer: 0,
        explanation: r`Since $n > 0$, multiply through without flipping: $250 + 6n \le 8n$, so $2n \ge 250$ and $n \ge 125$. At $n = 125$ the average is exactly 8 dollars, which counts as at most 8. $32$ divides $250$ by the target $8$ and ignores the 6 dollars per month, $126$ wrongly skips the boundary, and $42$ divides $250$ by $6$.`,
      },
      {
        question: r`A pass to a pool costs 70 dollars plus 5 dollars per swim, so the average cost per swim after $n$ swims is $\frac{70 + 5n}{n}$ dollars. What is the least number of swims for which the average cost per swim is at most 8 dollars?`,
        options: [r`$23$`, r`$9$`, r`$24$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`Since $n > 0$, $70 + 5n \le 8n$ gives $3n \ge 70$, so $n \ge 23.3\ldots$ and the least whole number is $24$. $23$ rounds down and leaves the average just above 8 dollars. $9$ divides $70$ by the target $8$ and ignores the per-swim cost, and $14$ divides $70$ by $5$.`,
      },
      {
        question: r`A kiln takes 90 minutes to heat and then fires tiles at a steady 3 minutes per tile, so the average time per tile for a batch of $t$ tiles is $\frac{90 + 3t}{t}$ minutes. What is the smallest batch for which the average time per tile is at most 5 minutes?`,
        options: [r`$18$`, r`$45$`, r`$46$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`Since $t > 0$, $90 + 3t \le 5t$ gives $2t \ge 90$, so $t \ge 45$, and $t = 45$ gives exactly 5 minutes, which is allowed. $18$ divides $90$ by the target $5$ and ignores the 3 minutes per tile, $46$ wrongly skips the boundary, and $30$ divides $90$ by $3$.`,
      },
      {
        question: r`A caterer charges a flat 200 dollars plus 12 dollars per guest, so the average cost per guest for $g$ guests is $\frac{200 + 12g}{g}$ dollars. What is the least number of guests for which the average cost per guest is at most 15 dollars?`,
        options: [r`$67$`, r`$66$`, r`$14$`, r`$17$`],
        correctAnswer: 0,
        explanation: r`Since $g > 0$, $200 + 12g \le 15g$ gives $3g \ge 200$, so $g \ge 66.6\ldots$ and the least whole number is $67$. $66$ rounds down and leaves the average just above 15 dollars. $14$ divides $200$ by the target $15$ and ignores the per-guest cost, and $17$ divides $200$ by $12$.`,
      },
      {
        question: r`A photographer pays 480 dollars for a studio day and 9 dollars per portrait in printing, so the average cost per portrait for $p$ portraits is $\frac{480 + 9p}{p}$ dollars. What is the least number of portraits for which the average cost per portrait is at most 12 dollars?`,
        options: [r`$160$`, r`$40$`, r`$161$`, r`$54$`],
        correctAnswer: 0,
        explanation: r`Since $p > 0$, $480 + 9p \le 12p$ gives $3p \ge 480$, so $p \ge 160$, and $p = 160$ gives exactly 12 dollars, which is allowed. $40$ divides $480$ by the target $12$ and ignores the 9 dollars per portrait, $161$ wrongly skips the boundary, and $54$ divides $480$ by $9$.`,
      },
      {
        question: r`A copy center charges 150 dollars to set up a job plus 2 dollars per booklet, so the average cost per booklet for $b$ booklets is $\frac{150 + 2b}{b}$ dollars. What is the least number of booklets for which the average cost per booklet is at most 2.40 dollars?`,
        options: [r`$63$`, r`$376$`, r`$75$`, r`$375$`],
        correctAnswer: 3,
        explanation: r`Since $b > 0$, $150 + 2b \le 2.4b$ gives $0.4b \ge 150$, so $b \ge 375$, and $b = 375$ gives exactly 2.40 dollars, which is allowed. $63$ divides $150$ by the target $2.40$ and ignores the 2 dollars per booklet, $376$ wrongly skips the boundary, and $75$ divides $150$ by $2$.`,
      },
    ],
  },
}
