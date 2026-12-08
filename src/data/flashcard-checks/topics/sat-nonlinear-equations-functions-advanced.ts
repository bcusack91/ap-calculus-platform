import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-nonlinear-equations-functions-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`'Line and parabola intersect at exactly one point' with an unknown constant`]: {
    question: r`A line with negative slope $m$ and equation $y = mx + 1$ touches the curve $y = x^{2} - 2x + 10$ at a single point. What is the $x$-coordinate of that point?`,
    options: [r`$-8$`, r`$3$`, r`$25$`, r`$-3$`],
    correctAnswer: 3,
    explanation: r`Collecting gives $x^{2} - (2 + m)x + 9 = 0$, and a zero discriminant means $(2 + m)^{2} = 36$, so $m = 4$ or $m = -8$. With $m = -8$ the equation is $x^{2} + 6x + 9 = 0$, so $x = -3$. The value $-8$ is the slope, $3$ is the point for the rejected $m = 4$, and $25$ is the $y$-coordinate.`,
  },
  [r`Line and parabola have NO points in common: least (or greatest) integer value of the constant`]: {
    question: r`The system of equations $y = x^{2} + 6x + c$ and $y = 2x - 3$ has no real solutions, where $c$ is a constant. What is the least integer value of $c$?`,
    options: [r`$1$`, r`$2$`, r`$0$`, r`$5$`],
    correctAnswer: 1,
    explanation: r`One side: $x^{2} + 4x + (c + 3) = 0$. No common point needs $16 - 4(c + 3) < 0$, so $c > 1$ and the least integer is $2$. The value $1$ is the boundary, where the line is tangent to the parabola and the system has one solution. The value $0$ takes the inequality the wrong way, and $5$ leaves the line's $-3$ out of the constant term.`,
  },
  [r`Parabola given as $y = a(x - h)^{2} + k$ with $a$ unknown, a point on it, and a tangent line with an unknown constant`]: {
    question: r`The quadratic function $f(x) = a(x - 2)^{2} + 1$ satisfies $f(0) = 13$. The line $y = 6x + b$ touches the graph of $y = f(x)$ at exactly one point. What is the value of $b$?`,
    options: [r`$-14$`, r`$3$`, r`$4$`, r`$14$`],
    correctAnswer: 0,
    explanation: r`From $f(0) = 13$, $13 = 4a + 1$, so $a = 3$ and $y = 3x^{2} - 12x + 13$. Tangency: $3x^{2} - 18x + (13 - b) = 0$ needs $324 - 12(13 - b) = 0$, so $13 - b = 27$ and $b = -14$. The value $3$ is $a$ (and the $x$-coordinate of the tangent point), $4$ is its $y$-coordinate, and $14$ drops the sign.`,
  },
  [r`Asked for the sum of $y$-coordinates of line-parabola intersections`]: {
    question: r`The system $y = x^{2} - 2x - 5$ and $y = 2x + 1$ has two solutions, $(x_1, y_1)$ and $(x_2, y_2)$. What is the value of $y_1 + y_2$?`,
    options: [r`$4$`, r`$9$`, r`$10$`, r`$8$`],
    correctAnswer: 2,
    explanation: r`Setting them equal gives $x^{2} - 4x - 6 = 0$, whose solutions sum to $4$. Each $y$ is $2x + 1$, so the $y$-values sum to $2(4) + 1 + 1 = 10$. The value $4$ is the sum of the $x$-coordinates, $9$ adds the line's constant once, and $8$ leaves it out.`,
  },
  [r`Horizontal line $y = k$ cuts a parabola at two points a given distance apart`]: {
    question: r`A horizontal line crosses the parabola $y = x^{2} - 6x + 5$ at two points whose $x$-coordinates differ by $8$. What is the $y$-coordinate of those points?`,
    options: [r`$12$`, r`$-4$`, r`$7$`, r`$60$`],
    correctAnswer: 0,
    explanation: r`The axis of symmetry is $x = 3$, so the points sit $4$ units to each side, at $x = -1$ and $x = 7$. Then $y = (-1)^{2} - 6(-1) + 5 = 12$. The value $-4$ is the vertex's $y$-value, where the line touches only once. The value $7$ is an $x$-coordinate, and $60$ steps the full $8$ units from the axis.`,
  },
  [r`Radical equation $\sqrt{\text{expression}} = x - c$ solved by squaring`]: {
    question: r`What is the value of $3x + 1$ for the solution of $\sqrt{x + 10} = x - 2$?`,
    options: [r`$-2$`, r`$19$`, r`$6$`, r`$16$`],
    correctAnswer: 1,
    explanation: r`Squaring gives $x + 10 = x^{2} - 4x + 4$, so $x^{2} - 5x - 6 = 0$ and $x = 6$ or $x = -1$. A solution needs $x \ge 2$, so $-1$ is rejected, and $6$ checks: $\sqrt{16} = 4$. Then $3(6) + 1 = 19$. The value $-2$ is built from the rejected $-1$, $6$ is the solution itself, and $16$ uses the sum of both candidates.`,
  },
  [r`Belief that squaring both sides can LOSE solutions`]: {
    question: r`A student solves $\sqrt{x + 6} = x$ by squaring both sides and finds $x = 3$ and $x = -2$. The check shows that $-2$ fails. The student worries that squaring may also have hidden a third solution. Which statement is correct?`,
    options: [r`There may be a third solution, since squaring can remove true ones.`, r`Both $3$ and $-2$ are solutions, since both solve the squared equation.`, r`The only solution is $3$, since squaring keeps every true solution.`, r`There is no solution, since one failed check makes the method invalid.`],
    correctAnswer: 2,
    explanation: r`Every solution of the original equation also solves the squared one, so squaring can add false candidates but can never lose a true one. The candidates are $3$ and $-2$, and only $3$ checks ($\sqrt{9} = 3$). Solving the squared equation does not make $-2$ valid, and one failed check rejects only that candidate.`,
  },
  [r`A coefficient sits in front of the radical, as in $3\sqrt{x + 1} = x + 3$: what does squaring do to it?`]: {
    question: r`If $2\sqrt{x + 24} = x$, what is the value of $x$?`,
    options: [r`$8$`, r`$-8$`, r`$6$`, r`$12$`],
    correctAnswer: 3,
    explanation: r`Squaring the whole left side gives $4(x + 24) = x^{2}$, so $x^{2} - 4x - 96 = 0$ and $x = 12$ or $x = -8$. The right side is $x$, so $-8$ is rejected, and $12$ checks: $2\sqrt{36} = 12$. The value $8$ comes from $2(x + 24) = x^{2}$, with the coefficient left unsquared, and $6$ is the value of the radical.`,
  },
  [r`Equation with two radicals, such as $\sqrt{x + 7} - \sqrt{x} = 1$: first move`]: {
    question: r`If $\sqrt{x + 32} - \sqrt{x} = 4$, what is the value of $\sqrt{x + 32}$?`,
    options: [r`$4$`, r`$6$`, r`$2$`, r`$36$`],
    correctAnswer: 1,
    explanation: r`Isolate and square: $\sqrt{x + 32} = 4 + \sqrt{x}$ gives $x + 32 = 16 + 8\sqrt{x} + x$, so $\sqrt{x} = 2$ and $x = 4$. Then $\sqrt{36} = 6$, and $6 - 2 = 4$ checks. The value $4$ is $x$, $2$ is $\sqrt{x}$, and $36$ is the expression under the radical.`,
  },
  [r`Desmos check for radical equations`]: {
    question: r`A student squares both sides of $\sqrt{x + 2} = x - 4$ and gets $x = 2$ and $x = 7$. The student then graphs $y = \sqrt{x + 2}$ and $y = x - 4$ in the graphing calculator. What does the graph show?`,
    options: [r`One intersection point, at $x = 7$`, r`One intersection point, at $x = 2$`, r`Two intersection points, at $x = 2$ and $x = 7$`, r`No intersection points anywhere`],
    correctAnswer: 0,
    explanation: r`The intersections of the two graphs are exactly the true solutions of the original equation. At $x = 7$ both sides equal $3$, so the graphs cross there. At $x = 2$ the curve is at $2$ and the line is at $-2$, so the extraneous candidate never appears, and the graph shows one point, not two or none.`,
  },
  [r`Desmos check for tangency problems with a parameter`]: {
    question: r`A student graphs $y = x^{2} + 3$ and $y = 2x + k$ with a slider for $k$. At $k = 2$ the two intersection points merge into the single point $(1, 4)$. The question asks for the $y$-coordinate of the point where the line is tangent to the parabola. What should the student answer?`,
    options: [r`$2$`, r`$1$`, r`$4$`, r`$3$`],
    correctAnswer: 2,
    explanation: r`The merged point $(1, 4)$ is the point of tangency, and its $y$-coordinate is $4$. The value $2$ is the slider value of $k$, which the question did not ask for, and $1$ is the point's $x$-coordinate. The value $3$ is only the parabola's $y$-intercept.`,
  },
  [r`$|A| = r|B|$ with the variable inside both absolute values, such as $|x - 3| = 2|x + 3|$`]: {
    question: r`What is the sum of all solutions of the equation $|x - 2| = 3|x + 2|$?`,
    options: [r`$-4$`, r`$-1$`, r`$3$`, r`$-5$`],
    correctAnswer: 3,
    explanation: r`Same signs: $x - 2 = 3(x + 2)$ gives $x = -4$, and $|-6| = 3|-2|$ checks. Opposite signs: $x - 2 = -3(x + 2)$ gives $x = -1$, and $|-3| = 3|1|$ checks. The sum is $-5$. The values $-4$ and $-1$ each stop after one case, and $3$ is the distance between the solutions.`,
  },
  [r`$|ax + b| = k + c$ has exactly ONE solution, where $k$ is an unknown constant`]: {
    question: r`For one value of the constant $k$, the graph of $y = |3x - 12|$ meets the horizontal line $y = k + 5$ at a single point. What is the value of $x - k$ at that point?`,
    options: [r`$-5$`, r`$9$`, r`$4$`, r`$-1$`],
    correctAnswer: 1,
    explanation: r`A single point means $|3x - 12| = k + 5$ has one solution, which forces $k + 5$ to be $0$, so $k = -5$. Then $3x - 12 = 0$ gives $x = 4$, and $x - k = 4 - (-5) = 9$. The values $-5$ and $4$ are the two steps on the way, and $-1$ is $x + k$, from losing the sign when subtracting a negative.`,
  },
  [r`A variable is confined by $|x - c| \le r$, and the question asks for the range of a linear function of $x$`]: {
    question: r`The time $t$, in minutes, that a machine runs each cycle satisfies $|t - 20| \le 4$. The cost of a cycle, in cents, is $C = 3t + 5$. Which inequality gives every possible cost?`,
    options: [r`$16 \le C \le 24$`, r`$48 \le C \le 72$`, r`$53 \le C \le 77$`, r`$61 \le C \le 69$`],
    correctAnswer: 2,
    explanation: r`The time satisfies $16 \le t \le 24$, and $C$ increases with $t$, so the costs run from $3(16) + 5 = 53$ to $3(24) + 5 = 77$. The interval $16 \le C \le 24$ is the range of $t$, never converted. $48 \le C \le 72$ drops the $+5$, and $61 \le C \le 69$ converts only the center and keeps the $4$.`,
  },
  [r`Absolute-value inequality where you divide by a negative coefficient`]: {
    question: r`A test strip's color score is $S = 100 - 5|t - 12|$, where $t$ is the time in seconds since it was dipped. The strip can be read when $S \ge 80$. Which inequality gives every time at which it can be read?`,
    options: [r`$8 \le t \le 16$`, r`$t \le 8$ or $t \ge 16$`, r`$-4 \le t \le 4$`, r`$12 \le t \le 16$`],
    correctAnswer: 0,
    explanation: r`From $100 - 5|t - 12| \ge 80$, $-5|t - 12| \ge -20$, and dividing by $-5$ flips the sign: $|t - 12| \le 4$, so $8 \le t \le 16$. Without the flip you get the outside of the interval, $t \le 8$ or $t \ge 16$. $-4 \le t \le 4$ never adds the $12$ back, and $12 \le t \le 16$ covers only one side of the peak.`,
  },
  [r`$|x - c| \leq r$: which number is the answer — 4 candidates in the choices`]: {
    question: r`How many integers $x$ satisfy $|x - 10| \le 4$?`,
    options: [r`$4$`, r`$8$`, r`$14$`, r`$9$`],
    correctAnswer: 3,
    explanation: r`The inequality gives $6 \le x \le 14$, and the integers $6$ through $14$ number $14 - 6 + 1 = 9$. The value $4$ is the half-width, $8$ is the length of the interval, and $14$ is the right endpoint. All four come from the same inequality, and only the count answers this question.`,
  },
  [r`Counting integers in a closed interval $[a, b]$`]: {
    question: r`Raffle tickets are numbered with consecutive integers from $14$ through $37$, inclusive. How many tickets are there?`,
    options: [r`$23$`, r`$24$`, r`$22$`, r`$51$`],
    correctAnswer: 1,
    explanation: r`The count of integers from $a$ through $b$ is $b - a + 1$, so there are $37 - 14 + 1 = 24$ tickets. The value $23$ is $37 - 14$, which misses one end. The value $22$ leaves out both ends, and $51$ adds the two numbers.`,
  },
  [r`Items come off a line in sequence, the $n$th measuring a linear expression in $n$, and one is rejected when $|\text{value} - \text{target}| > \text{tolerance}$: how many of the first $N$ are rejected?`]: {
    question: r`A filling machine is drifting: the $n$th jar it fills holds $v = 50 + 0.2n$ grams. A jar is rejected if $|v - 56| > 2$. Of the first $60$ jars, how many are rejected?`,
    options: [r`$21$`, r`$20$`, r`$39$`, r`$40$`],
    correctAnswer: 2,
    explanation: r`A jar is kept when $54 \le v \le 58$, which gives $0.2n \ge 4$ and $0.2n \le 8$, so $20 \le n \le 40$. That is $40 - 20 + 1 = 21$ kept jars, so $60 - 21 = 39$ are rejected. The value $21$ is the kept count, $20$ counts only the overfilled jars $41$ through $60$, and $40$ counts the kept jars as $20$.`,
  },
  [r`"Each hour or part of an hour" versus "each full hour", with a maximum or minimum charge`]: {
    question: r`A kayak rental costs $8$ dollars for the first hour or part of an hour and $5$ dollars for each additional hour or part of an hour, with a maximum charge of $30$ dollars per day. One group keeps a kayak for $3.4$ hours and another keeps one for $7.2$ hours. What is the total charge, in dollars?`,
    options: [r`$53$`, r`$66$`, r`$48$`, r`$60$`],
    correctAnswer: 0,
    explanation: r`For $3.4$ hours, the $2.4$ additional hours count as $3$: $8 + 15 = 23$. For $7.2$ hours, the $6.2$ additional hours count as $7$: $8 + 35 = 43$, capped at $30$. The total is $53$. The value $66$ ignores the cap, $48$ rounds the $2.4$ down to $2$, and $60$ charges both groups the maximum.`,
  },
  [r`Two-rate (tiered) bill: you know the total and need the quantity`]: {
    question: r`A caterer charges a $20$ dollar booking fee plus $3$ dollars per plate for the first $20$ plates and $2$ dollars per plate beyond $20$. An order cost $140$ dollars. How many plates were ordered?`,
    options: [r`$30$`, r`$40$`, r`$60$`, r`$50$`],
    correctAnswer: 3,
    explanation: r`Exactly $20$ plates cost $20 + 60 = 80$ dollars. The other $140 - 80 = 60$ dollars were billed at $2$ per plate, which is $30$ plates beyond, so $50$ plates in all. The value $30$ leaves out the first $20$ plates. The value $40$ bills all $120$ dollars above the fee at $3$, and $60$ bills all of it at $2$.`,
  },
}
