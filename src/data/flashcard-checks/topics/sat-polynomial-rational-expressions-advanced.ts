import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-polynomial-rational-expressions-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A rational function is undefined at two values but the graph shows only one vertical asymptote`]: {
    question: r`A graphing tool draws just one dashed vertical line for $f(x) = \frac{x^{2} + x - 12}{x^{2} - x - 6}$, even though the denominator equals zero at two different inputs. Where is that vertical asymptote?`,
    options: [r`$x = 3$`, r`$x = -2$`, r`$x = -4$`, r`$x = 2$`],
    correctAnswer: 1,
    explanation: r`Factor: $\frac{(x + 4)(x - 3)}{(x - 3)(x + 2)}$. The factor $(x - 3)$ cancels, so $x = 3$ is a hole, and the factor $(x + 2)$ that stays in the denominator gives the asymptote $x = -2$. The value $x = -4$ is a zero of the numerator (an x-intercept), and $x = 2$ comes from reading the sign of the surviving factor backwards.`,
  },
  [r`Question asks for the SUM of the coordinates of a hole`]: {
    question: r`Plotting $g(x) = \frac{x^{2} + 2x - 8}{x^{2} + 5x + 4}$ shows a curve with a single open circle where one point is missing. A student adds the two coordinates of that missing point. What total should the student get?`,
    options: [r`$-4$`, r`$2$`, r`$-6$`, r`$-2$`],
    correctAnswer: 3,
    explanation: r`Factor: $\frac{(x + 4)(x - 2)}{(x + 4)(x + 1)}$, which simplifies to $\frac{x - 2}{x + 1}$. The hole is at $x = -4$, where the simplified expression equals $\frac{-6}{-3} = 2$, so the sum is $-4 + 2 = -2$. Stopping at the x-coordinate gives $-4$, stopping at the y-coordinate gives $2$, and subtracting ($-4 - 2$) gives $-6$.`,
  },
  [r`A rational function simplifies to a line, and the question asks for the line's y-intercept (or slope)`]: {
    question: r`Once its common factor cancels, $h(x) = \frac{2x^{2} + x - 15}{x + 3}$ plots as a line with one open circle. At what $y$-value does that line meet the vertical axis?`,
    options: [r`$-5$`, r`$-11$`, r`$-3$`, r`$-15$`],
    correctAnswer: 0,
    explanation: r`The numerator factors as $(2x - 5)(x + 3)$, so the graph is the line $y = 2x - 5$ with a hole at $x = -3$, and its y-intercept is $-5$. The value $-11$ is the height of the hole ($2(-3) - 5$), $-3$ is the hole's x-value, and $-15$ is the constant term of the original numerator.`,
  },
  [r`One rational function, and the choices list its hole, vertical asymptote, horizontal asymptote and intercepts`]: {
    question: r`Consider $f(x) = \frac{2x^{2} - 4x - 6}{x^{2} - 1}$. Its graph has a hole, a vertical asymptote, a horizontal asymptote and two intercepts. What is the equation of the horizontal asymptote?`,
    options: [r`$y = 4$`, r`$y = 6$`, r`$y = 2$`, r`$y = 3$`],
    correctAnswer: 2,
    explanation: r`The degrees match, so the horizontal asymptote is the ratio of leading coefficients, $y = \frac{2}{1} = 2$. Factoring gives $\frac{2(x - 3)(x + 1)}{(x - 1)(x + 1)}$: the hole at $x = -1$ has height $4$, the y-intercept is $\frac{-6}{-1} = 6$, and $3$ is the x-intercept. Each of those is a real feature of the graph, but none is the horizontal asymptote.`,
  },
  [r`Asked for the sum of the x-intercept and the y-intercept of a rational function`]: {
    question: r`The graph of $y = \frac{3x - 12}{x + 2}$ crosses each axis once. If it crosses the $x$-axis at $(p, 0)$ and the $y$-axis at $(0, q)$, what is the value of $p + q$?`,
    options: [r`$4$`, r`$-6$`, r`$-2$`, r`$10$`],
    correctAnswer: 2,
    explanation: r`The numerator is zero when $x = 4$, so $p = 4$. Substituting $x = 0$ gives $q = \frac{-12}{2} = -6$. The sum is $4 + (-6) = -2$. The values $4$ and $-6$ are the two intercepts on their own, and $10$ comes from subtracting, $4 - (-6)$, instead of adding.`,
  },
  [r`You clear denominators and the only candidate root equals an excluded value`]: {
    question: r`A student solves $\frac{x}{x - 5} - 2 = \frac{5}{x - 5}$ by multiplying every term by $x - 5$. Which statement about the solutions of the equation is correct?`,
    options: [r`The equation has no solution`, r`The only solution is $x = 5$`, r`The only solution is $x = 7$`, r`The only solution is $x = -5$`],
    correctAnswer: 0,
    explanation: r`Clearing denominators gives $x - 2(x - 5) = 5$, so $-x + 10 = 5$ and $x = 5$. But $x = 5$ makes both denominators zero, so it is extraneous and the equation has no solution. Reporting $x = 5$ skips the excluded-value check, $x = 7$ comes from not multiplying the $2$ by $x - 5$, and $x = -5$ is a sign error.`,
  },
  [r`Clearing denominators gives a quadratic with two roots, and one of them is an excluded value`]: {
    question: r`What are all the solutions of $\frac{x^{2} - 2x}{x - 4} = \frac{x + 4}{x - 4}$?`,
    options: [r`Both $x = -1$ and $x = 4$`, r`Only $x = 4$`, r`No solution at all`, r`Only $x = -1$`],
    correctAnswer: 3,
    explanation: r`With $x \neq 4$, the numerators must match: $x^{2} - 2x = x + 4$, so $x^{2} - 3x - 4 = 0$ and $(x - 4)(x + 1) = 0$. The root $x = 4$ is excluded because it makes the denominators zero, and $x = -1$ checks (both sides equal $-\frac{3}{5}$). Listing both roots keeps the extraneous one, choosing $x = 4$ keeps the wrong one, and "no solution" throws out the good root too.`,
  },
  [r`A rational equation has a lone constant term (such as + 1 or = 3) beside the fractions`]: {
    question: r`What value of $x$ satisfies $\frac{x}{x - 2} + 3 = \frac{10}{x - 2}$?`,
    options: [r`$x = 7$`, r`$x = 4$`, r`$x = 3$`, r`$x = 2$`],
    correctAnswer: 1,
    explanation: r`Multiply EVERY term by $x - 2$, including the $3$: $x + 3(x - 2) = 10$, so $4x = 16$ and $x = 4$, which is allowed. Leaving the $3$ alone gives $x + 3 = 10$ and $x = 7$. Multiplying the $3$ only by $x$ gives $4x - 2 = 10$ and $x = 3$. The value $x = 2$ is the excluded value, not a solution.`,
  },
  [r`After clearing denominators the x terms cancel and only $x^{2}$ = a number is left; asked for the product of the solutions`]: {
    question: r`The equation $\frac{x + 3}{4} = \frac{5}{x - 3}$ has two real solutions. What is the product of those two solutions?`,
    options: [r`$-29$`, r`$29$`, r`$0$`, r`$-11$`],
    correctAnswer: 0,
    explanation: r`Cross-multiplying gives $x^{2} - 9 = 20$, so $x^{2} = 29$ and $x = \pm\sqrt{29}$ (neither equals the excluded value $3$). Their product is $(\sqrt{29})(-\sqrt{29}) = -29$. The value $29$ is $x^{2}$, not the product; $0$ is the sum of the solutions; and $-11$ comes from subtracting $9$ instead of adding it.`,
  },
  [r`An equation of the form $\frac{1}{x} - \frac{1}{x + 1} = \frac{1}{N}$ with $x$ a positive integer`]: {
    question: r`Two unit fractions have consecutive whole-number denominators, and the gap between them is $\frac{1}{n} - \frac{1}{n + 1} = \frac{1}{132}$. What is the smaller denominator, $n$?`,
    options: [r`$12$`, r`$66$`, r`$11$`, r`$132$`],
    correctAnswer: 2,
    explanation: r`The left side collapses to $\frac{1}{n(n + 1)}$, so $n(n + 1) = 132 = 11 \times 12$ and $n = 11$. The value $12$ is $n + 1$, the other consecutive integer; $132$ is the product $n(n + 1)$ itself; and $66$ comes from halving $132$ rather than splitting it into consecutive factors.`,
  },
  [r`Asked where a difference of two rational expressions equals zero`]: {
    question: r`Let $d(x) = \frac{2x + 3}{x - 1} - \frac{x - 5}{x - 1}$. For what value of $x$ is $d(x) = 0$?`,
    options: [r`$x = 2$`, r`$x = 1$`, r`$x = 8$`, r`$x = -8$`],
    correctAnswer: 3,
    explanation: r`Combine over the common denominator and distribute the minus sign over the whole second numerator: $\frac{2x + 3 - x + 5}{x - 1} = \frac{x + 8}{x - 1}$. The fraction is zero when the numerator is zero, at $x = -8$, which is not excluded. Writing $2x + 3 - x - 5$ gives $x = 2$, $x = 1$ is the excluded value, and $x = 8$ has the sign of the root reversed.`,
  },
  [r`Average cost $A(x) = \frac{F + vx}{x}$ set equal to a target, and the ask says ADDITIONAL units`]: {
    question: r`A pottery studio pays 1,800 dollars a month in rent and 6 dollars in clay per mug, so its average cost per mug for $x$ mugs is $A(x) = \frac{1800 + 6x}{x}$ dollars. This month the average cost is exactly 15 dollars. How many ADDITIONAL mugs must it make this month to bring the average down to 10 dollars?`,
    options: [r`$450$`, r`$250$`, r`$200$`, r`$650$`],
    correctAnswer: 1,
    explanation: r`At 15 dollars: $1800 + 6x = 15x$, so $x = 200$. At 10 dollars: $1800 + 6x = 10x$, so $x = 450$. The additional mugs are $450 - 200 = 250$. The value $450$ is the new production level, $200$ is the current level, and $650$ is their sum instead of their difference.`,
  },
  [r`An average (cost per unit, time per page) must be AT MOST a target; asked for the least number of units`]: {
    question: r`A climbing gym charges a one-time joining fee of 100 dollars plus 8 dollars per visit, so the average cost per visit after $n$ visits is $\frac{100 + 8n}{n}$ dollars. What is the least number of visits for which the average cost per visit is at most 11 dollars?`,
    options: [r`$34$`, r`$33$`, r`$10$`, r`$13$`],
    correctAnswer: 0,
    explanation: r`Since $n$ is positive, multiply by $n$ without flipping: $100 + 8n \le 11n$, so $3n \ge 100$ and $n \ge 33\frac{1}{3}$. The least whole number is $34$. Rounding down to $33$ leaves the average just above 11 dollars, $10$ comes from dividing the fee by 11 and ignoring the per-visit cost, and $13$ comes from dividing the fee by 8.`,
  },
  [r`A rational model falls over time; asked how long AFTER it reaches one level it reaches another`]: {
    question: r`A metal part cools so that its temperature, in degrees Celsius, $m$ minutes after leaving a furnace is $T(m) = \frac{200 + 20m}{m + 1}$. The temperature falls the whole time. How many minutes after the part reaches 80 degrees does it reach 50 degrees?`,
    options: [r`$5$`, r`$2$`, r`$3$`, r`$20$`],
    correctAnswer: 2,
    explanation: r`At 80 degrees: $200 + 20m = 80m + 80$, so $m = 2$. At 50 degrees: $200 + 20m = 50m + 50$, so $m = 5$. The gap is $5 - 2 = 3$ minutes. The values $5$ and $2$ are the two times on their own, and $20$ is the temperature the model levels off at (its horizontal asymptote), not a time.`,
  },
  [r`Two pumps/crews: one takes $x$ hours, the other $x + 4$, together they take $T$ hours`]: {
    question: r`Working alone, one crew can paint a warehouse in $x$ hours and a second crew needs $x + 5$ hours. Working together at those constant rates, they paint it in $6$ hours. How many hours does the SLOWER crew need working alone?`,
    options: [r`$10$`, r`$15$`, r`$6$`, r`$3$`],
    correctAnswer: 1,
    explanation: r`Rates add: $\frac{1}{x} + \frac{1}{x + 5} = \frac{1}{6}$, so $6(2x + 5) = x^{2} + 5x$ and $x^{2} - 7x - 30 = (x - 10)(x + 3) = 0$. Only $x = 10$ is positive, and the slower crew needs $x + 5 = 15$ hours. The value $10$ is the faster crew's time, $6$ is the given combined time, and $3$ comes from the rejected root $x = -3$.`,
  },
  [r`Equal distances traveled at two different speeds; asked for average speed`]: {
    question: r`A delivery drone flies from a depot to a farm at a constant 30 meters per second and returns along the same path at a constant 60 meters per second. Ignoring the turnaround, what is its average speed, in meters per second, for the whole round trip?`,
    options: [r`$45$`, r`$50$`, r`$36$`, r`$40$`],
    correctAnswer: 3,
    explanation: r`Let the one-way distance be $d$. Total time is $\frac{d}{30} + \frac{d}{60} = \frac{d}{20}$, so average speed is $\frac{2d}{d/20} = 40$ meters per second. The value $45$ is the plain mean of the two speeds, which ignores that more time is spent at the slower speed; the true average must fall below it, which also rules out $50$. The value $36$ is below the mean but does not come from total distance over total time.`,
  },
  [r`A fixed fee is split evenly; when more people join, the cost per person drops by a given amount`]: {
    question: r`A group rents a lake cabin for a flat 480 dollars, split evenly. When 4 more people join the group, the cost per person drops by 10 dollars. How many people are sharing the cost AFTER the 4 join?`,
    options: [r`$16$`, r`$12$`, r`$30$`, r`$40$`],
    correctAnswer: 0,
    explanation: r`$\frac{480}{n} - \frac{480}{n + 4} = 10$ gives $1920 = 10n(n + 4)$, so $n^{2} + 4n - 192 = (n - 12)(n + 16) = 0$ and $n = 12$. After 4 join there are $16$ people, paying 30 dollars each instead of 40. The value $12$ is the original headcount, and $30$ and $40$ are the new and original costs per person, not headcounts.`,
  },
  [r`Pure substance is added to a mixture: $C(x) = \frac{a + x}{b + x}$ set equal to a target concentration`]: {
    question: r`A 30-liter jug of punch contains 6 liters of pure juice. When $x$ liters of pure juice are added, the fraction of the punch that is juice is $C(x) = \frac{6 + x}{30 + x}$. Enough juice is added to make the punch exactly half juice. How many liters of juice are in the jug at that point?`,
    options: [r`$18$`, r`$24$`, r`$48$`, r`$30$`],
    correctAnswer: 1,
    explanation: r`Set $\frac{6 + x}{30 + x} = \frac{1}{2}$: $12 + 2x = 30 + x$, so $x = 18$ liters added. The jug then holds $6 + 18 = 24$ liters of juice. The value $18$ is only the amount added, $48$ is the final total volume of punch, and $30$ is the original volume.`,
  },
  [r`A rational model rises to a single maximum then falls, and the max value is requested`]: {
    question: r`The strength of a signal, in units, $t$ seconds after a transmitter is switched on is $S(t) = \frac{48t}{t^{2} + 16}$ for $t \ge 0$. The strength rises to a single maximum and then falls. What is the maximum strength, in units?`,
    options: [r`$4$`, r`$12$`, r`$6$`, r`$3$`],
    correctAnswer: 2,
    explanation: r`Set $\frac{48t}{t^{2} + 16} = k$: $kt^{2} - 48t + 16k = 0$. A real $t$ exists only when $48^{2} - 64k^{2} \ge 0$, so $k^{2} \le 36$ and the largest value is $k = 6$ (reached at $t = 4$). The value $4$ is the time of the maximum, not its height. Dropping $t^{2}$ from the denominator turns the model into $3t$, which gives $3$ or, at $t = 4$, $12$.`,
  },
  [r`The top of a ratio grows by one percent and the bottom by a larger percent; how does the ratio change?`]: {
    question: r`A school district's spending per student is its budget divided by its enrollment. Next year the budget will grow by 20 percent and enrollment will grow by 50 percent. How will spending per student change?`,
    options: [r`It will decrease by 30 percent`, r`It will increase by 25 percent`, r`It will decrease by 25 percent`, r`It will decrease by 20 percent`],
    correctAnswer: 3,
    explanation: r`The ratio scales by the ratio of the scale factors: $\frac{1.20}{1.50} = 0.80$, a 20 percent decrease. Subtracting the percents ($50 - 20$) gives the 30 percent answer, which is not how ratios behave. The 25 percent increase comes from the reciprocal $\frac{1.50}{1.20} = 1.25$, which points the wrong way, and a 25 percent decrease misreads that same reciprocal.`,
  },
  [r`A complex fraction with $(a - x)$ on top and $(x - a)$ on the bottom`]: {
    question: r`A tutor reduces the complex fraction $\dfrac{\frac{2}{x} - \frac{1}{3}}{x - 6}$ to one simple fraction, assuming $x$ is neither $0$ nor $6$. Which result is correct?`,
    options: [r`$-\frac{1}{3x}$`, r`$\frac{1}{3x}$`, r`$-\frac{1}{3x^{2}}$`, r`$-\frac{3}{x}$`],
    correctAnswer: 0,
    explanation: r`The top combines to $\frac{6 - x}{3x}$. Writing $6 - x = -(x - 6)$ and dividing by $x - 6$ leaves $-\frac{1}{3x}$. Cancelling $6 - x$ with $x - 6$ as if they were equal loses the negative sign and gives $\frac{1}{3x}$. The $x^{2}$ version over-cancels an extra $x$ into the denominator, and $-\frac{3}{x}$ puts the $3$ on the wrong side of the fraction.`,
  },
  [r`Combining $\frac{a}{x + 1} + \frac{b}{x - 1}$ into a single fraction over $x^{2} - 1$, then asked for a sum of constants`]: {
    question: r`A student rewrites $\frac{5}{x + 1} - \frac{2}{x - 1}$ as one fraction with denominator $x^{2} - 1$ and a numerator of the form $px + q$, where $p$ and $q$ are constants and $x$ is neither $1$ nor $-1$. Adding the two constants, what is $p + q$?`,
    options: [r`$0$`, r`$10$`, r`$-4$`, r`$3$`],
    correctAnswer: 2,
    explanation: r`Each numerator multiplies the OTHER factor: $5(x - 1) - 2(x + 1) = 5x - 5 - 2x - 2 = 3x - 7$, so $p + q = 3 - 7 = -4$. Not distributing the minus sign gives $3x - 3$ and a sum of $0$. Pairing each numerator with its own factor gives $3x + 7$ and a sum of $10$. The value $3$ is $p$ alone.`,
  },
  [r`An expression full of negative exponents must be simplified or evaluated`]: {
    question: r`A student rewrites $\frac{1 - 9x^{-2}}{1 + 3x^{-1}}$ without negative exponents and reduces it fully, assuming $x$ is neither $0$ nor $-3$. Which result is correct?`,
    options: [r`$\frac{x + 3}{x}$`, r`$\frac{x - 3}{x}$`, r`$\frac{x}{x - 3}$`, r`$\frac{x - 3}{x^{2}}$`],
    correctAnswer: 1,
    explanation: r`Rewrite as fractions: the top is $\frac{x^{2} - 9}{x^{2}}$ and the bottom is $\frac{x + 3}{x}$. Multiply by the reciprocal: $\frac{(x - 3)(x + 3)}{x^{2}} \cdot \frac{x}{x + 3} = \frac{x - 3}{x}$. Cancelling the wrong factor of the difference of squares leaves $x + 3$ on top, inverting the top fraction instead of the bottom gives $\frac{x}{x - 3}$, and forgetting to cancel one $x$ leaves $x^{2}$ below.`,
  },
  [r`A rational expression "has no remainder," with an unknown constant in the numerator`]: {
    question: r`For a constant $k$, dividing $2x^{2} + kx - 12$ by $x + 4$ leaves no remainder, and the quotient is the polynomial $Q(x)$. What is the value of $Q(5)$?`,
    options: [r`$5$`, r`$13$`, r`$-3$`, r`$7$`],
    correctAnswer: 3,
    explanation: r`The zero of the denominator, $x = -4$, must make the numerator zero: $32 - 4k - 12 = 0$, so $k = 5$. Then $2x^{2} + 5x - 12 = (2x - 3)(x + 4)$, so $Q(x) = 2x - 3$ and $Q(5) = 7$. The value $5$ is the constant $k$ itself, $-3$ is only the constant term of the quotient, and $13$ comes from substituting $x = 4$ instead of $x = -4$, which gives $k = -5$ and the quotient $2x + 3$.`,
  },
  [r`Counting integer inputs that satisfy a condition on a rational expression that simplifies`]: {
    question: r`Let $g(x) = \frac{x^{2} - 25}{x - 5}$. For how many integers $x$ is $g(x)$ defined with $8 \le g(x) \le 24$?`,
    options: [r`$17$`, r`$16$`, r`$15$`, r`$18$`],
    correctAnswer: 1,
    explanation: r`For $x \neq 5$, $g(x) = x + 5$, so the condition is $3 \le x \le 19$. That is $19 - 3 + 1 = 17$ integers, but $x = 5$ lies in the range and $g$ is undefined there, leaving $16$. Stopping at $17$ forgets the excluded value. Counting $19 - 3 = 16$ and then removing $x = 5$ gives $15$, and $18$ counts one endpoint too many.`,
  },
}
