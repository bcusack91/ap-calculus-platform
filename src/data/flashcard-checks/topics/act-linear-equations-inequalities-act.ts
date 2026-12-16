import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-linear-equations-inequalities-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What are the four moves that solve any linear equation, such as $4(2x - 3) - 5 = 3x + 18$, and in what order?`]: {
    question: r`A student uses the four moves (distribute, combine, collect, divide) on $3(x - 4) + 2 = x + 6$. What value of $x$ results?`,
    options: [r`$4$`, r`$-2$`, r`$8$`, r`$10$`],
    correctAnswer: 2,
    explanation: r`Distribute: $3x - 12 + 2 = x + 6$. Combine: $3x - 10 = x + 6$. Collect, $2x = 16$, and divide: $x = 8$. The value 4 multiplies only the $x$ by 3, $-2$ moves the $-10$ across without changing its sign, and 10 combines $-12 + 2$ as $-14$.`,
  },
  [r`Distribute the $-2$ in $7 - 2(x - 4)$. What does the expression become?`]: {
    question: r`A worksheet asks for the simplified form of $10 - 3(x - 2)$. Which expression is equivalent?`,
    options: [r`$16 - 3x$`, r`$4 - 3x$`, r`$7x - 14$`, r`$8 - 3x$`],
    correctAnswer: 0,
    explanation: r`The $-3$ multiplies both terms in the parentheses, and $-3 \cdot (-2) = +6$, so the expression is $10 - 3x + 6 = 16 - 3x$. $4 - 3x$ writes $-6$, so the negative never reached the 2. $8 - 3x$ multiplies only the $x$ by $-3$, and $7x - 14$ subtracts $10 - 3$ first, which breaks the order of operations.`,
  },
  [r`You solve an equation and get $x = 6$, but the last line asks for the value of $5x$. What is the answer, and what is the trap?`]: {
    question: r`If $3x - 5 = 16$, what is the value of $6x - 10$?`,
    options: [r`$7$`, r`$21$`, r`$42$`, r`$32$`],
    correctAnswer: 3,
    explanation: r`Solve first: $3x = 21$, so $x = 7$, and $6x - 10 = 42 - 10 = 32$. (Faster: $6x - 10$ is exactly $2(3x - 5) = 2 \cdot 16$.) The choice 7 is $x$ itself, 21 is $3x$, and 42 is $6x$ without the $-10$.`,
  },
  [r`How do you clear the fractions in $\frac{x}{4} + \frac{x}{6} = 10$, and in $\frac{x + 3}{5} = \frac{x - 1}{3}$?`]: {
    question: r`The fractions $\frac{x - 2}{4}$ and $\frac{x + 4}{6}$ are equal for one value of $x$. What is that value?`,
    options: [r`$3$`, r`$14$`, r`$-16$`, r`$2$`],
    correctAnswer: 1,
    explanation: r`Cross-multiply and keep each numerator in parentheses: $6(x - 2) = 4(x + 4)$, so $6x - 12 = 4x + 16$, $2x = 28$ and $x = 14$ (check: $\frac{12}{4} = 3 = \frac{18}{6}$). Dropping the parentheses gives $6x - 2 = 4x + 4$ and 3. Subtracting 12 from 16 gives $2x = 4$ and 2, and multiplying each numerator by its own denominator gives $4(x - 2) = 6(x + 4)$ and $-16$.`,
  },
  [r`After distributing, an equation reads $ax + b = cx + d$. When does it have no solution, exactly one, or infinitely many?`]: {
    question: r`The constant $a$ is chosen so that $6x - 2(x - 5) = ax + 3$ is never true, whatever $x$ is. What is $a$?`,
    options: [r`$4$`, r`$8$`, r`$6$`, r`$-4$`],
    correctAnswer: 0,
    explanation: r`Simplify the left side: $6x - 2x + 10 = 4x + 10$. The equation $4x + 10 = ax + 3$ is never true when the $x$-coefficients match and the constants differ, so $a = 4$, which leaves the false statement $10 = 3$. The value 8 adds $6x$ and $2x$, 6 ignores the $x$-term inside the parentheses, and $-4$ collects the $x$-terms as $2x - 6x$.`,
  },
  [r`Solve the perimeter formula $P = 2L + 2W$ for $W$. What is the trap?`]: {
    question: r`A gym charges a one-time joining fee $F$ plus a monthly rate $R$, so the total paid for $n$ months is $T = F + nR$. Which expression gives $R$?`,
    options: [r`$\frac{T}{n} - F$`, r`$\frac{T + F}{n}$`, r`$\frac{T - F}{n}$`, r`$T - \frac{F}{n}$`],
    correctAnswer: 2,
    explanation: r`Subtract $F$ to get $T - F = nR$, then divide the whole side by $n$: $R = \frac{T - F}{n}$ (check: $F = 20$, $R = 10$ and $n = 3$ give $T = 50$, and $\frac{50 - 20}{3} = 10$). $\frac{T}{n} - F$ divides only one term and $T - \frac{F}{n}$ divides the wrong term. $\frac{T + F}{n}$ moves $F$ across without changing its sign.`,
  },
  [r`If $ax + 3 = bx + 11$, how do you solve for $x$ when it appears in two terms?`]: {
    question: r`For a constant $c \neq 5$, which expression is the solution of $5x - c = cx + 2$?`,
    options: [r`$\frac{2 - c}{5 - c}$`, r`$\frac{c + 2}{5 + c}$`, r`$\frac{c + 2}{c - 5}$`, r`$\frac{c + 2}{5 - c}$`],
    correctAnswer: 3,
    explanation: r`Collect the $x$-terms on the left and the rest on the right: $5x - cx = c + 2$. Factor out $x$: $x(5 - c) = c + 2$, so $x = \frac{c + 2}{5 - c}$ (with $c = 3$: $5x - 3 = 3x + 2$ gives $x = \frac{5}{2}$). $\frac{2 - c}{5 - c}$ moves the $-c$ across without changing its sign, $5 + c$ underneath adds $cx$ where it should be subtracted, and $\frac{c + 2}{c - 5}$ changes the sign of one side only.`,
  },
  [r`Solve $5 - 3x \le 17$. When does the inequality sign reverse?`]: {
    question: r`Which inequality gives every solution of $12 - 4x > 2x - 6$?`,
    options: [r`$x > 3$`, r`$x < 3$`, r`$x < -3$`, r`$x > -3$`],
    correctAnswer: 1,
    explanation: r`Collect the $x$-terms on the left: $-6x > -18$. Dividing by $-6$ reverses the sign, so $x < 3$; the test value $x = 0$ gives $12 > -6$, which is true and fits. $x > 3$ forgets the reversal, $x < -3$ loses the negative in $-18 \div (-6)$, and $x > -3$ makes both mistakes.`,
  },
  [r`How do you graph $x \ge -4$ on a number line, and which words signal $\le$ and $\ge$?`]: {
    question: r`A volunteer club requires no fewer than 15 service hours $h$ each term. How is the set of allowed values of $h$ graphed on a number line?`,
    options: [r`Open circle at 15, shaded to the right`, r`Closed circle at 15, shaded to the left`, r`Open circle at 15, shaded to the left`, r`Closed circle at 15, shaded to the right`],
    correctAnswer: 3,
    explanation: r`'No fewer than 15' allows 15 itself and anything above it, so $h \ge 15$: a closed circle at 15 with shading to the right. An open circle would leave out exactly 15 hours, which the club accepts. Shading to the left shows 'at most 15', the opposite condition.`,
  },
  [r`A garage charges 6 dollars to enter plus 2.50 dollars per hour, and Kai has 30 dollars. Solving gives $h \le 9.6$. What is the greatest whole number of hours?`]: {
    question: r`Priya's budget for pottery lessons is 50 dollars. The studio bills 7 dollars once for clay, then 4 dollars per lesson. How many lessons, at most, fit in the budget?`,
    options: [r`$10$`, r`$11$`, r`$12$`, r`$14$`],
    correctAnswer: 0,
    explanation: r`Write $7 + 4n \le 50$, so $4n \le 43$ and $n \le 10.75$. Round down to 10: an 11th lesson would bring the bill to 51 dollars. Dividing 50 by 4 without the clay fee gives 12, and adding the fee to the budget gives $\frac{57}{4}$, about 14.`,
  },
  [r`What are the solutions of $2|x - 3| - 4 = 10$, and what must you do before splitting into two cases?`]: {
    question: r`Which pair lists every solution of the equation $3|x + 1| + 2 = 14$?`,
    options: [r`$x = 11$ or $x = -13$`, r`$x = 3$ or $x = -\frac{19}{3}$`, r`$x = 3$ or $x = -5$`, r`$x = 3$ or $x = -3$`],
    correctAnswer: 2,
    explanation: r`Subtract 2 and divide by 3: $|x + 1| = 4$. Then $x + 1 = 4$ gives $x = 3$, and $x + 1 = -4$ gives $x = -5$. Forgetting to divide by 3 gives $|x + 1| = 12$ and the pair 11 and $-13$. Splitting before isolating, as $3(x + 1) + 2 = -14$, gives $-\frac{19}{3}$, and $-3$ just puts a negative sign on the first answer.`,
  },
  [r`After isolating, an absolute value equals a positive number, 0, or a negative number. How many solutions does each case have?`]: {
    question: r`A student says that $8 - |2x - 6| = 11$ has two solutions because the right side, 11, is positive. How many solutions does the equation really have?`,
    options: [r`Exactly two solutions`, r`No real solution`, r`Exactly one solution`, r`Infinitely many solutions`],
    correctAnswer: 1,
    explanation: r`Isolate the absolute value before judging: subtracting 8 gives $-|2x - 6| = 3$, so $|2x - 6| = -3$. An absolute value is never negative, so there is no solution. 'Exactly two' reads the 11 before isolating, 'exactly one' would need the isolated value to be 0, and this equation is not true for every $x$.`,
  },
  [r`Why must you check both case answers of $|x + 3| = 2x$ in the original equation?`]: {
    question: r`Which set contains every solution of $|x + 8| = 3x$, and nothing else?`,
    options: [r`$\{4\}$`, r`$\{-2, 4\}$`, r`$\{-2\}$`, r`$\{-4, 4\}$`],
    correctAnswer: 0,
    explanation: r`Case 1, $x + 8 = 3x$, gives $x = 4$, and $|12| = 12 = 3(4)$ checks. Case 2, $x + 8 = -3x$, gives $x = -2$, but $|6| = 6$ while $3(-2) = -6$, so $-2$ is extraneous. $\{-2, 4\}$ skips the check, $\{-2\}$ keeps the wrong case, and $\{-4, 4\}$ assumes the solutions are opposites.`,
  },
  [r`Solve the compound inequality $-5 < 2x + 1 \le 9$. What happens to the signs if you divide by a negative?`]: {
    question: r`On a number line, which graph shows every $x$ with $-3 < 7 - 2x \le 9$?`,
    options: [r`Open at $-1$, closed at $5$, shaded between`, r`Open at $-5$, closed at $1$, shaded between`, r`Closed at $-8$, open at $-2$, shaded between`, r`Closed at $-1$, open at $5$, shaded between`],
    correctAnswer: 3,
    explanation: r`Subtract 7 from all three parts: $-10 < -2x \le 2$. Dividing by $-2$ reverses both signs: $5 > x \ge -1$, so $-1 \le x < 5$, a closed circle at $-1$ and an open one at 5. Leaving each symbol on its old end swaps which circle is filled, dividing by $+2$ gives the interval from $-5$ to 1, and adding 7 gives the interval from $-8$ to $-2$.`,
  },
  [r`Rewrite $|x - 4| \le 3$ and $|2x + 1| > 5$ without absolute value bars.`]: {
    question: r`Which number satisfies the inequality $|x - 3| > 5$?`,
    options: [r`$7$`, r`$9$`, r`$-1$`, r`$2$`],
    correctAnswer: 1,
    explanation: r`'Greater than' means outside: $x - 3 > 5$ gives $x > 8$, or $x - 3 < -5$ gives $x < -2$. Only 9 lies outside, and $|9 - 3| = 6 > 5$. The numbers 7, 2 and $-1$ all lie between $-2$ and 8, the 'between' set that belongs to $|x - 3| < 5$.`,
  },
  [r`A scale accepts packages from 12 to 20 ounces, inclusive. How do you write the accepted weights $w$ as an absolute value inequality?`]: {
    question: r`Riders on a roller coaster must have heights $h$, in inches, that satisfy $|h - 52| \le 6$. What are the shortest and tallest allowed heights?`,
    options: [r`49 and 55 inches`, r`52 and 58 inches`, r`46 and 58 inches`, r`46 and 52 inches`],
    correctAnswer: 2,
    explanation: r`The center is 52 and the allowed distance is 6 on each side, so $-6 \le h - 52 \le 6$ and $46 \le h \le 58$. The pair 49 and 55 treats 6 as the whole width rather than half of it. The pair 52 and 58 starts at the center and 46 and 52 stops there, so each uses only one side.`,
  },
}
