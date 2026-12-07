import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-systems-of-equations`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`When should you use substitution vs. elimination to solve a system?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A system is $4x + 3y = 11$ and $6x - 3y = 9$. Which first step solves this system most directly?`,
        options: [r`Subtract the equations, since $3y$ and $-3y$ cancel`, r`Add the equations, since $3y$ and $-3y$ cancel`, r`Add the equations, since $4x$ and $6x$ cancel`, r`Substitute $x = 11 - 3y$ into the second equation`],
        correctAnswer: 1,
        explanation: r`The $y$-coefficients $3$ and $-3$ are already opposites, so adding gives $10x = 20$ in one step: elimination fits. Subtracting would give $-2x + 6y = 2$ and cancel nothing, $4x$ and $6x$ do not cancel when added, and the first equation does not say $x = 11 - 3y$.`,
      },
      {
        question: r`Which of these systems has a variable already isolated, so that substitution can begin with no rearranging at all?`,
        options: [r`$3x + 5y = 7$ and $2x - 5y = 8$`, r`$4x + 3y = 7$ and $4x - 2y = 8$`, r`$2x + 6y = 7$ and $5x - 3y = 8$`, r`$y = 2x - 9$ and $4x + 3y = 13$`],
        correctAnswer: 3,
        explanation: r`Only the system containing $y = 2x - 9$ has a variable alone on one side, so $2x - 9$ can replace $y$ in the other equation at once. The other three systems are in standard form with matching or easily matched coefficients ($5y$ and $-5y$, $4x$ and $4x$, $6y$ and $-3y$), which suits elimination.`,
      },
    ],
  },
  [r`How can you tell if a system of equations has no solution by looking at the equations?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Each pair of equations below is graphed in the $xy$-plane. Which pair gives two parallel lines that never meet?`,
        options: [r`$2x + 5y = 10$ and $4x + 10y = 12$`, r`$2x + 5y = 10$ and $4x + 10y = 20$`, r`$2x + 5y = 10$ and $4x - 10y = 12$`, r`$2x + 5y = 10$ and $5x + 2y = 12$`],
        correctAnswer: 0,
        explanation: r`In $4x + 10y = 12$ the left side is exactly twice $2x + 5y$, but $12$ is not twice $10$, so the lines are parallel and never meet. With $20$ on the right the two equations are the same line (infinitely many solutions), and the systems with $4x - 10y$ or $5x + 2y$ have different slopes, so each has exactly one solution.`,
      },
      {
        question: r`A student rewrites $5x - 2y = 6$ in slope-intercept form to compare it with $y = \frac{5}{2}x + 1$. What does the comparison show about the system of these two equations?`,
        options: [r`Same slope, different intercepts: no solution`, r`Same slope, same intercept: infinitely many`, r`Different slopes, same intercept: one solution`, r`Different slopes, different intercepts: one solution`],
        correctAnswer: 0,
        explanation: r`Solving $5x - 2y = 6$ for $y$ gives $y = \frac{5}{2}x - 3$. Both lines have slope $\frac{5}{2}$, but the intercepts are $-3$ and $1$, so the lines are parallel and the system has no solution. The intercepts are not equal, and the slopes are not different, which rules out the other three descriptions.`,
      },
      {
        question: r`In the $xy$-plane, the lines $6x - 9y = 12$ and $4x - 6y = c$ are parallel and never meet for every value of the constant $c$ except one. What is that exceptional value of $c$?`,
        options: [r`$18$`, r`$12$`, r`$-8$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The left side $4x - 6y$ is $\frac{2}{3}$ of $6x - 9y$, so the lines are parallel unless the right side is also $\frac{2}{3}$ of $12$, which is $8$; then they are the same line. $18$ multiplies by $\frac{3}{2}$ instead, $12$ copies the constant without scaling it, and $-8$ has a sign error.`,
      },
      {
        question: r`To solve a system, a student multiplies $3x - 2y = 4$ by $2$ and subtracts the result from $6x - 4y = 15$. What equation results, and what does it show?`,
        options: [r`$0 = 7$, so the system has no solution`, r`$0 = 7$, so the solution is $(0, 7)$`, r`$0 = 0$, so the system has no solution`, r`$0 = 0$, so every point is a solution`],
        correctAnswer: 0,
        explanation: r`Doubling gives $6x - 4y = 8$, and subtracting from $6x - 4y = 15$ leaves $0 = 7$. Both variables vanish and a false statement remains, so no pair $(x, y)$ works: the lines are parallel. The right sides $15$ and $8$ do not cancel to $0$, and $0 = 7$ is not a point.`,
      },
      {
        question: r`The heights, in centimeters, of two candles $t$ hours after they are lit are $h = 20 - 1.5t$ and $h = 26 - 1.5t$. At how many times $t$ are the two candles the same height?`,
        options: [r`At exactly one time, which is $t = 4$ hours`, r`At exactly one time, which is $t = 2$ hours`, r`At every time, because the lines coincide`, r`At no time, because the lines are parallel`],
        correctAnswer: 3,
        explanation: r`Both lines have slope $-1.5$ but different starting heights, $20$ and $26$, so they are parallel and the system has no solution: the gap stays $6$ cm. Dividing the gap $6$ by $1.5$ or by $3$ gives the false answers $4$ and $2$, and the lines would coincide only if the starting heights were equal.`,
      },
      {
        question: r`Which equation, paired with $4x + 6y = 9$, forms a system that has no solution?`,
        options: [r`$2x + 3y = 4.5$`, r`$2x + 3y = 5$`, r`$2x - 3y = 5$`, r`$3x + 2y = 5$`],
        correctAnswer: 1,
        explanation: r`Halving $4x + 6y = 9$ gives $2x + 3y = 4.5$. An equation with left side $2x + 3y$ and any other right side, such as $5$, is a parallel line, so that system has no solution. $2x + 3y = 4.5$ is the same line (infinitely many solutions), while $2x - 3y = 5$ and $3x + 2y = 5$ have different slopes and cross the line once.`,
      },
    ],
  },
  [r`What is the fastest way to find $x + y$ when given two equations?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $4x + 7y = 41$ and $7x + 4y = 36$, what is the value of $x + y$?`,
        options: [r`$77$`, r`$7$`, r`$11$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Adding the equations gives $11x + 11y = 77$, so $x + y = 7$. $77$ stops before dividing by $11$, $11$ is the coefficient rather than the value, and $5$ is only the difference of the right sides, $41 - 36$.`,
      },
      {
        question: r`If $5x + 3y = 31$ and $3x + y = 15$, what is the value of $x + y$?`,
        options: [r`$16$`, r`$8$`, r`$23$`, r`$5.75$`],
        correctAnswer: 1,
        explanation: r`Subtracting the second equation from the first gives $2x + 2y = 16$, so $x + y = 8$. $16$ stops before dividing by $2$. Adding instead gives $8x + 4y = 46$, which does not have equal coefficients; dividing $46$ by $2$ or by $8$ gives the false values $23$ and $5.75$.`,
      },
      {
        question: r`If $6x + y = 20$ and $x + 6y = 15$, what is the value of $3x + 3y$?`,
        options: [r`$5$`, r`$35$`, r`$15$`, r`$105$`],
        correctAnswer: 2,
        explanation: r`Adding gives $7x + 7y = 35$, so $x + y = 5$ and $3x + 3y = 3(5) = 15$. $5$ is $x + y$ itself, $35$ is the sum before dividing by $7$, and $105$ triples $35$ without dividing first.`,
      },
      {
        question: r`Three pens and two notebooks cost 13 dollars in total. Two pens and three notebooks cost 17 dollars in total. What is the total cost of one pen and one notebook?`,
        options: [r`30 dollars`, r`4 dollars`, r`6 dollars`, r`15 dollars`],
        correctAnswer: 2,
        explanation: r`Adding $3p + 2n = 13$ and $2p + 3n = 17$ gives $5p + 5n = 30$, so $p + n = 6$ dollars. 30 dollars is the cost of five of each, 15 dollars divides $30$ by $2$ instead of $5$, and 4 dollars is the difference $17 - 13$, which is $n - p$.`,
      },
      {
        question: r`If $5x + 2y = 46$ and $3x + 4y = 26$, what is the value of $x - y$?`,
        options: [r`$20$`, r`$9$`, r`$10$`, r`$36$`],
        correctAnswer: 2,
        explanation: r`Subtracting the second equation from the first gives $2x - 2y = 20$, so $x - y = 10$. $20$ stops before dividing by $2$. Adding instead gives $8x + 6y = 72$, which is not a multiple of $x - y$; dividing $72$ by $8$ or by $2$ gives the false values $9$ and $36$.`,
      },
      {
        question: r`If $9x + 2y = 60$ and $x + 8y = 40$, what is the average (arithmetic mean) of $x$ and $y$?`,
        options: [r`$5$`, r`$10$`, r`$50$`, r`$100$`],
        correctAnswer: 0,
        explanation: r`Adding gives $10x + 10y = 100$, so $x + y = 10$ and the average is $\frac{10}{2} = 5$. $10$ is the sum $x + y$, not the average; $100$ is the total before dividing by $10$; and $50$ halves $100$ without first dividing by $10$.`,
      },
    ],
  },
  [r`How do you know if a system has infinitely many solutions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For which pair of equations does every point on the graph of one equation also lie on the graph of the other?`,
        options: [r`$3x - 6y = 9$ and $x - 2y = 9$`, r`$3x - 6y = 9$ and $x - 2y = 3$`, r`$3x - 6y = 9$ and $x + 2y = 3$`, r`$3x - 6y = 9$ and $2x - y = 3$`],
        correctAnswer: 1,
        explanation: r`Dividing $3x - 6y = 9$ by $3$ gives exactly $x - 2y = 3$, so the two equations are the same line and every point on it is a solution. With $9$ on the right the lines are parallel (no solution), and $x + 2y = 3$ and $2x - y = 3$ have different slopes, so each of those systems has one solution.`,
      },
      {
        question: r`For which equation is every solution of $y = -\frac{2}{5}x + 3$ also a solution?`,
        options: [r`$2x + 5y = 15$`, r`$2x + 5y = 3$`, r`$2x - 5y = 15$`, r`$5x + 2y = 15$`],
        correctAnswer: 0,
        explanation: r`Multiplying $y = -\frac{2}{5}x + 3$ by $5$ gives $5y = -2x + 15$, or $2x + 5y = 15$: the same line, so the two share every point. $2x + 5y = 3$ forgets to multiply the $3$ by $5$ and is a parallel line, $2x - 5y = 15$ has slope $+\frac{2}{5}$, and $5x + 2y = 15$ swaps the coefficients.`,
      },
      {
        question: r`A student multiplies $4x - y = 5$ by $3$ and subtracts the result from $12x - 3y = 15$. What equation results, and what does it show about the system?`,
        options: [r`$0 = 0$, so the only solution is $(0, 0)$`, r`$0 = 0$, so there are infinitely many solutions`, r`$0 = 0$, so the system has no solution`, r`$0 = 10$, so the system has no solution`],
        correctAnswer: 1,
        explanation: r`Tripling gives $12x - 3y = 15$, identical to the other equation, so subtracting leaves $0 = 0$. A statement that is always true means the equations are the same line, with infinitely many solutions. $(0, 0)$ does not even satisfy $4x - y = 5$, and $0 = 10$ comes from subtracting an untripled $5$ from $15$.`,
      },
      {
        question: r`The graphs of $y = mx + b$ and $8x - 2y = 6$ in the $xy$-plane are the same line, where $m$ and $b$ are constants. What is the value of $m + b$?`,
        options: [r`$7$`, r`$1$`, r`$-1$`, r`$14$`],
        correctAnswer: 1,
        explanation: r`The equations must be the same line. Solving $8x - 2y = 6$ for $y$ gives $y = 4x - 3$, so $m = 4$, $b = -3$ and $m + b = 1$. $7$ takes $b = 3$, $-1$ takes $m = -4$ and $b = 3$, and $14$ adds the coefficients $8$ and $6$ without solving for $y$.`,
      },
      {
        question: r`Consider the system $2x + 6y = 10$ and $x + 3y = 5$. Which statement about the points $(2, 1)$ and $(5, 0)$ is true?`,
        options: [r`Only the point $(2, 1)$ is a solution`, r`Both $(2, 1)$ and $(5, 0)$ are solutions`, r`Only the point $(5, 0)$ is a solution`, r`Neither $(2, 1)$ nor $(5, 0)$ is a solution`],
        correctAnswer: 1,
        explanation: r`The first equation is twice the second, so the system is one line and every point on $x + 3y = 5$ is a solution. $(2, 1)$ gives $2 + 3 = 5$ and $(5, 0)$ gives $5 + 0 = 5$, so both work. A system that is a single line is not limited to one solution, so the "only" and "neither" statements are false.`,
      },
      {
        question: r`The monthly cost $C$, in dollars, of two phone plans for $m$ minutes of calls is given by $C = 0.25m + 12$ and by $4C - m = 48$. For how many values of $m$ do the plans cost the same?`,
        options: [r`For no value of $m$, since the lines are parallel`, r`For every value of $m$, since the lines coincide`, r`For $m = 48$ only, since the lines cross once`, r`For $m = 12$ only, since the lines cross once`],
        correctAnswer: 1,
        explanation: r`Solving $4C - m = 48$ for $C$ gives $C = 0.25m + 12$, exactly the first equation. One equation is a multiple of the other, so the system has infinitely many solutions and the costs agree for every $m$. Parallel lines would need different intercepts, and $48$ and $12$ are constants from the equations, not crossing points.`,
      },
    ],
  },
  [r`On the SAT, how do you handle a system where one equation has fractions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A system includes the equation $\frac{2x}{3} - \frac{y}{4} = 5$. Multiplying both sides by the least common denominator gives which equation?`,
        options: [r`$8x - 3y = 5$`, r`$8x - 3y = 60$`, r`$2x - y = 60$`, r`$3x - 8y = 60$`],
        correctAnswer: 1,
        explanation: r`The LCD of $3$ and $4$ is $12$: $12 \cdot \frac{2x}{3} = 8x$, $12 \cdot \frac{y}{4} = 3y$ and $12 \cdot 5 = 60$, so $8x - 3y = 60$. Leaving $5$ on the right forgets to multiply that side, $2x - y = 60$ only erases the denominators, and $3x - 8y = 60$ attaches the factors to the wrong terms.`,
      },
      {
        question: r`If $\frac{x}{2} + \frac{y}{3} = 4$ and $x - y = 3$, what is the value of $x$?`,
        options: [r`$2$`, r`$3$`, r`$6$`, r`$6.6$`],
        correctAnswer: 2,
        explanation: r`Multiplying the first equation by $6$ gives $3x + 2y = 24$. With $y = x - 3$: $3x + 2x - 6 = 24$, so $x = 6$ (and $y = 3$; check $3 + 1 = 4$). $2$ comes from leaving the right side as $4$, $3$ is the value of $y$, and $6.6$ comes from writing $2x + 3y = 24$.`,
      },
      {
        question: r`If $\frac{x}{4} - \frac{y}{2} = 1$ and $x + y = 10$, what is the value of $y$?`,
        options: [r`$8$`, r`$3$`, r`$2$`, r`$-6$`],
        correctAnswer: 2,
        explanation: r`Multiplying the first equation by $4$ gives $x - 2y = 4$. Subtracting this from $x + y = 10$ gives $3y = 6$, so $y = 2$ (and $x = 8$; check $2 - 1 = 1$). $8$ is the value of $x$, $3$ comes from leaving the right side as $1$, and $-6$ comes from the sign error $x + 2y = 4$.`,
      },
      {
        question: r`A system includes the equation $\frac{x}{6} + \frac{y}{4} = \frac{5}{3}$. What is the least number that clears every fraction when both sides are multiplied by it?`,
        options: [r`$24$`, r`$72$`, r`$12$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The least common denominator of $6$, $4$ and $3$ is $12$, which gives $2x + 3y = 20$. $24$ and $72$ also clear the fractions but are not the least such number ($72$ is the product of all three denominators), and $6$ leaves $\frac{6y}{4} = \frac{3y}{2}$ as a fraction.`,
      },
      {
        question: r`Half of Ana's age plus one third of Ben's age is 11 years. The sum of their ages is 27 years. What is Ben's age, in years?`,
        options: [r`$15$`, r`$12$`, r`$18$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`Multiplying $\frac{a}{2} + \frac{b}{3} = 11$ by $6$ gives $3a + 2b = 66$. Subtracting twice $a + b = 27$ gives $a = 12$, so $b = 15$ (check: $6 + 5 = 11$). $12$ is Ana's age, and $18$ and $9$ fail the check: with $b = 18$ the first statement gives $4.5 + 6 = 10.5$, and with $b = 9$ it gives $9 + 3 = 12$.`,
      },
      {
        question: r`If $\frac{3x}{4} + \frac{y}{2} = 7$ and $\frac{x}{2} - \frac{y}{2} = 3$, what is the value of $x$?`,
        options: [r`$2$`, r`$8$`, r`$12.5$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Multiplying each equation by $4$ gives $3x + 2y = 28$ and $2x - 2y = 12$. Adding gives $5x = 40$, so $x = 8$ (and $y = 2$; check $6 + 1 = 7$). $2$ is the value of $y$, $10$ is the sum of the original right sides, and $12.5$ multiplies $10$ by $\frac{5}{4}$ instead of dividing by it.`,
      },
    ],
  },
  [r`What does the intersection point of two lines represent?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The lines $y = 2x + 1$ and $y = -x + 7$ are graphed in the $xy$-plane. Which statement about the point $(2, 5)$ is correct?`,
        options: [r`It lies on the first line only, so it is not a solution`, r`It lies on the second line only, so it is not a solution`, r`It lies on neither of the lines, so it is not a solution`, r`It lies on both of the lines, so it solves the system`],
        correctAnswer: 3,
        explanation: r`Substituting $x = 2$ gives $2(2) + 1 = 5$ in the first equation and $-2 + 7 = 5$ in the second, so $(2, 5)$ is on both lines. A point on both lines is their intersection, and it is the solution of the system because it satisfies both equations at once. The other statements each deny one of these two checks.`,
      },
      {
        question: r`A system of two linear equations has exactly one solution, $(3, -2)$. What must be true of the graphs of the two equations in the $xy$-plane?`,
        options: [r`The two lines cross at the point $(-2, 3)$`, r`The two lines cross at the point $(3, -2)$`, r`One line has slope $3$; the other has slope $-2$`, r`Each line has $x$-intercept $3$ and $y$-intercept $-2$`],
        correctAnswer: 1,
        explanation: r`The solution is the pair that satisfies both equations, so both lines pass through $(3, -2)$: $x = 3$ and $y = -2$. That is where they cross. $(-2, 3)$ swaps the coordinates, and the solution gives a shared point, not the slopes or the intercepts of the lines.`,
      },
    ],
  },
  [r`In a system word problem, how do you set up the equations?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A group of 14 people rents kayaks, which hold 2 people each, and canoes, which hold 3 people each. They rent 6 boats in all and every seat is filled. If $k$ is the number of kayaks and $c$ is the number of canoes, which system models this?`,
        options: [r`$k + c = 14$ and $2k + 3c = 6$`, r`$k + c = 6$ and $3k + 2c = 14$`, r`$k + c = 6$ and $2k + 3c = 14$`, r`$2k + 3c = 6$ and $5kc = 14$`],
        correctAnswer: 2,
        explanation: r`One equation counts boats, $k + c = 6$, and the other counts people, $2k + 3c = 14$. Swapping $6$ and $14$ mixes up the boat total and the people total, $3k + 2c$ gives the kayaks the canoe capacity, and the last system puts the capacities in the boat count and multiplies the unknowns.`,
      },
      {
        question: r`One number, $x$, is 5 less than twice another number, $y$. The sum of the two numbers is 40. Which system of equations models this?`,
        options: [r`$x = 2y - 5$ and $x + y = 40$`, r`$x = 5 - 2y$ and $x + y = 40$`, r`$x = 2(y - 5)$ and $x + y = 40$`, r`$x - 5 = 2y$ and $x + y = 40$`],
        correctAnswer: 0,
        explanation: r`"5 less than twice $y$" means start with $2y$ and take away $5$: $x = 2y - 5$. Writing $5 - 2y$ subtracts in the wrong order, $2(y - 5)$ is twice "5 less than $y$", and $x - 5 = 2y$ makes $x$ 5 more than twice $y$.`,
      },
      {
        question: r`One plumber charges a 50-dollar call fee plus 30 dollars per hour. A second plumber charges a 20-dollar call fee plus 40 dollars per hour. If $C$ is the total cost, in dollars, of a job lasting $h$ hours, which system can be solved to find when the two charge the same?`,
        options: [r`$C = 30 + 50h$ and $C = 40 + 20h$`, r`$C = 50 + 30h$ and $C = 20 + 40h$`, r`$C = 50 + 40h$ and $C = 20 + 30h$`, r`$C = 80 + 30h$ and $C = 60 + 40h$`],
        correctAnswer: 1,
        explanation: r`Each cost is the one-time fee plus the hourly rate times $h$: $C = 50 + 30h$ and $C = 20 + 40h$. The system with $30 + 50h$ and $40 + 20h$ multiplies the fees by $h$ instead of the rates, the system with $50 + 40h$ and $20 + 30h$ pairs each fee with the other plumber's rate, and the system with $80$ and $60$ adds each rate into the fee.`,
      },
      {
        question: r`The length $l$ of a rectangle is 4 cm more than three times its width $w$. The perimeter of the rectangle is 56 cm. Which system of equations models this?`,
        options: [r`$l = 3w + 4$ and $2l + 2w = 56$`, r`$l = 3w + 4$ and $l + w = 56$`, r`$w = 3l + 4$ and $2l + 2w = 56$`, r`$l = 3(w + 4)$ and $2l + 2w = 56$`],
        correctAnswer: 0,
        explanation: r`"4 more than three times the width" is $l = 3w + 4$, and a perimeter counts both lengths and both widths: $2l + 2w = 56$. Using $l + w = 56$ counts only two sides, $w = 3l + 4$ reverses which side is longer, and $3(w + 4)$ triples the 4 as well.`,
      },
      {
        question: r`A tutor worked 22 hours last week at two jobs, earning 15 dollars per hour at a library and 12 dollars per hour at a cafe, for 300 dollars in all. If $l$ and $c$ are the hours worked at the library and the cafe, which system models this?`,
        options: [r`$l + c = 22$ and $15l + 12c = 300$`, r`$l + c = 300$ and $15l + 12c = 22$`, r`$l + c = 22$ and $12l + 15c = 300$`, r`$l + c = 22$ and $27(l + c) = 300$`],
        correctAnswer: 0,
        explanation: r`The hours add to $22$, and pay is each rate times its own hours: $15l + 12c = 300$. Swapping $22$ and $300$ confuses hours with dollars, $12l + 15c$ pays each job at the other job's rate, and $27(l + c)$ would pay 27 dollars for every hour worked.`,
      },
      {
        question: r`A theater sold $a$ adult tickets at 9 dollars each and $c$ child tickets at 6 dollars each. The system $a + c = 120$ and $9a + 6c = 930$ models one night's sales. What does the term $9a$ represent?`,
        options: [r`The total number of adult tickets sold`, r`The price of a single adult ticket`, r`The money collected from adult tickets`, r`The money collected from all tickets`],
        correctAnswer: 2,
        explanation: r`$9a$ is the price of an adult ticket, 9 dollars, times the number of adult tickets, so it is the money, in dollars, from adult tickets. The number of adult tickets is $a$ alone, the price of one is $9$, and the money from all tickets is the full sum $9a + 6c = 930$.`,
      },
    ],
  },
  [r`How do you solve a system by substitution?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $x = 2y + 1$ and $3x - 4y = 11$, what is the value of $y$?`,
        options: [r`$9$`, r`$5$`, r`$4$`, r`$0.8$`],
        correctAnswer: 2,
        explanation: r`Substituting gives $3(2y + 1) - 4y = 11$, so $6y + 3 - 4y = 11$, $2y = 8$ and $y = 4$ (then $x = 9$). $9$ is the value of $x$, $5$ comes from not distributing the $3$ ($6y + 1 - 4y = 11$), and $0.8$ comes from adding $4y$ instead of subtracting it.`,
      },
      {
        question: r`If $y = 2x + 3$ and $4x - y = 7$, what is the value of $x$?`,
        options: [r`$2$`, r`$13$`, r`$5$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Substituting gives $4x - (2x + 3) = 7$, so $2x - 3 = 7$ and $x = 5$ (then $y = 13$). $2$ comes from not distributing the minus sign ($2x + 3 = 7$), $13$ is the value of $y$, and $10$ is $2x$ before dividing by $2$.`,
      },
      {
        question: r`If $y = -3x$ and $2x - y = 20$, what is the value of $y$?`,
        options: [r`$4$`, r`$12$`, r`$60$`, r`$-12$`],
        correctAnswer: 3,
        explanation: r`Substituting gives $2x - (-3x) = 20$, so $5x = 20$, $x = 4$ and $y = -3(4) = -12$. $4$ is the value of $x$, $12$ drops the negative sign when finding $y$, and $60$ comes from writing $2x - 3x = 20$, which gives $x = -20$.`,
      },
      {
        question: r`If $x + 2y = 16$ and $3x - y = 13$, what is the value of $x$?`,
        options: [r`$6$`, r`$5$`, r`$42$`, r`$-\frac{10}{7}$`],
        correctAnswer: 0,
        explanation: r`Solving the second equation for $y$ gives $y = 3x - 13$. Substituting: $x + 2(3x - 13) = 16$, so $7x - 26 = 16$, $7x = 42$ and $x = 6$ (then $y = 5$). $5$ is the value of $y$, $42$ stops before dividing by $7$, and $-\frac{10}{7}$ comes from writing $7x + 26 = 16$.`,
      },
      {
        question: r`A 31-meter cable is cut into two pieces. The longer piece is 4 meters more than twice the length of the shorter piece. What is the length of the longer piece, in meters?`,
        options: [r`$9$`, r`$22$`, r`$18$`, r`$27$`],
        correctAnswer: 1,
        explanation: r`With $l = 2s + 4$ and $l + s = 31$, substituting gives $3s + 4 = 31$, so $s = 9$ and $l = 2(9) + 4 = 22$. $9$ is the shorter piece, $18$ is $2s$ without the extra 4 meters, and $27$ is $3s$, the value found just before dividing by $3$.`,
      },
      {
        question: r`If $y = 2x - 1$ and $y = 5x - 22$, what is the value of $y$?`,
        options: [r`$7$`, r`$13$`, r`$15$`, r`$-15$`],
        correctAnswer: 1,
        explanation: r`Substituting one expression for $y$ into the other gives $2x - 1 = 5x - 22$, so $21 = 3x$ and $x = 7$; then $y = 2(7) - 1 = 13$ (check: $35 - 22 = 13$). $7$ is the value of $x$, $15$ adds $1$ instead of subtracting it, and $-15$ uses $x = -7$ from a sign error.`,
      },
    ],
  },
  [r`How do you solve a system by elimination when no coefficients match?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2x + 3y = 12$ and $5x - 2y = 11$, what is the value of $x$?`,
        options: [r`$3$`, r`$2$`, r`$\frac{23}{19}$`, r`$\frac{57}{11}$`],
        correctAnswer: 0,
        explanation: r`Multiply the first equation by $2$ and the second by $3$: $4x + 6y = 24$ and $15x - 6y = 33$. Adding gives $19x = 57$, so $x = 3$ (then $y = 2$). $2$ is the value of $y$, $\frac{23}{19}$ forgets to multiply the right sides, and $\frac{57}{11}$ subtracts the $x$-terms while adding everything else.`,
      },
      {
        question: r`Each equation of the system $4x + 3y = 7$ and $3x + 5y = 8$ is to be multiplied by a number so that adding the results eliminates $y$. Which multipliers do this?`,
        options: [r`The first by $5$ and the second by $3$`, r`The first by $3$ and the second by $-4$`, r`The first by $3$ and the second by $-5$`, r`The first by $5$ and the second by $-3$`],
        correctAnswer: 3,
        explanation: r`Multiplying by $5$ and $-3$ gives $15y$ and $-15y$, which add to zero. Multiplying by $5$ and $3$ gives $15y + 15y = 30y$ when added, multiplying by $3$ and $-4$ eliminates $x$ (not $y$), and multiplying by $3$ and $-5$ gives $9y - 25y$, which cancels nothing.`,
      },
      {
        question: r`If $3x + 2y = 16$ and $2x + 5y = 18$, what is the value of $y$?`,
        options: [r`$4$`, r`$22$`, r`$2$`, r`$\frac{86}{19}$`],
        correctAnswer: 2,
        explanation: r`Multiply the first equation by $2$ and the second by $3$: $6x + 4y = 32$ and $6x + 15y = 54$. Subtracting gives $11y = 22$, so $y = 2$ (then $x = 4$). $4$ is the value of $x$, $22$ stops before dividing by $11$, and $\frac{86}{19}$ adds the equations, which does not remove $x$.`,
      },
      {
        question: r`A student multiplies $7x - 2y = 8$ by $4$ and $4x + 3y = 17$ by $7$, then subtracts the second result from the first. Which equation should the student get?`,
        options: [r`$13y = -87$`, r`$-29y = 151$`, r`$-29y = -9$`, r`$-29y = -87$`],
        correctAnswer: 3,
        explanation: r`The products are $28x - 8y = 32$ and $28x + 21y = 119$. Subtracting gives $-8y - 21y = 32 - 119$, so $-29y = -87$ (and $y = 3$). $13y$ adds $21y$ instead of subtracting it, $151$ adds the right sides, and $-9$ subtracts the right sides $8 - 17$ without multiplying them.`,
      },
      {
        question: r`Three adult tickets and four child tickets cost 50 dollars in total. Two adult tickets and five child tickets cost 45 dollars in total. What is the price of one adult ticket?`,
        options: [r`10 dollars`, r`5 dollars`, r`19 dollars`, r`15 dollars`],
        correctAnswer: 0,
        explanation: r`Doubling $3a + 4c = 50$ and tripling $2a + 5c = 45$ gives $6a + 8c = 100$ and $6a + 15c = 135$. Subtracting gives $7c = 35$, so $c = 5$ and $3a = 50 - 20$, $a = 10$ dollars. 5 dollars is the child price, 15 dollars is one of each, and 19 dollars divides the sum of the totals, $95$, by $5$.`,
      },
      {
        question: r`If $4x + 3y = 1$ and $6x + 5y = 3$, what is the value of $x$?`,
        options: [r`$3$`, r`$2$`, r`$-2$`, r`$2.5$`],
        correctAnswer: 2,
        explanation: r`Multiply the first equation by $3$ and the second by $2$: $12x + 9y = 3$ and $12x + 10y = 6$. Subtracting gives $y = 3$, then $4x + 9 = 1$ gives $x = -2$. $3$ is the value of $y$, $2$ loses the negative sign, and $2.5$ comes from $4x = 1 + 9$, adding $9$ instead of subtracting it.`,
      },
    ],
  },
  [r`A system has NO solution and one coefficient is an unknown constant. How do you find it?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, the graphs of $8x - 6y = 5$ and $ax + 9y = 2$ are parallel lines, where $a$ is a constant. What is the value of $a$?`,
        options: [r`$-12$`, r`$12$`, r`$-\frac{16}{3}$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`The left sides must be multiples: $-6y$ becomes $9y$ with multiplier $-\frac{3}{2}$, so $a = 8 \cdot \left(-\frac{3}{2}\right) = -12$. The right side would become $-7.5 \neq 2$, so there is no solution. $12$ drops the sign, $-\frac{16}{3}$ uses the inverted multiplier $-\frac{2}{3}$, and $11$ adds $3$ instead of multiplying.`,
      },
      {
        question: r`For what value of the constant $k$ do the lines $kx + 4y = 10$ and $3x + 2y = 7$ have no point in common?`,
        options: [r`$1.5$`, r`$-6$`, r`$6$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`$4y$ is twice $2y$, so the left sides are multiples when $k = 2 \cdot 3 = 6$. Twice the right side is $14 \neq 10$, so the lines are parallel and never meet. $1.5$ halves $3$ instead of doubling it, $-6$ has a sign error, and $5$ adds $2$ to $3$ instead of multiplying.`,
      },
      {
        question: r`A student graphs $y = \frac{5}{4}x + 2$ and $kx - 8y = 5$ and finds that the two lines never intersect. If $k$ is a constant, what is the value of $k$?`,
        options: [r`$-10$`, r`$6.4$`, r`$5$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Solving $kx - 8y = 5$ for $y$ gives $y = \frac{k}{8}x - \frac{5}{8}$. No solution needs equal slopes: $\frac{k}{8} = \frac{5}{4}$, so $k = 10$, and the intercepts $-\frac{5}{8}$ and $2$ differ. $-10$ misses the sign change when dividing by $-8$, $6.4$ divides $8$ by $\frac{5}{4}$, and $5$ copies the numerator.`,
      },
      {
        question: r`The equations $3x + ky = 4$ and $12x - 8y = c$, where $k$ and $c$ are constants, are not satisfied together by any ordered pair $(x, y)$. Which statement must be true?`,
        options: [r`$k = -2$ and $c = 16$`, r`$k = -2$ and $c \neq 16$`, r`$k = -32$ and $c \neq 16$`, r`$k = 2$ and $c \neq 16$`],
        correctAnswer: 1,
        explanation: r`$12x$ is $4$ times $3x$, so $4k = -8$ and $k = -2$. The right side must NOT follow the same multiplier, so $c \neq 4 \cdot 4 = 16$. With $c = 16$ the equations are the same line (infinitely many solutions), $k = -32$ multiplies $-8$ by $4$ instead of dividing, and $k = 2$ loses the sign.`,
      },
      {
        question: r`No ordered pair $(x, y)$ satisfies both $2(x + 3y) = 7$ and $5x + by = 9$, where $b$ is a constant. What is the value of $b$?`,
        options: [r`$15$`, r`$7.5$`, r`$2.4$`, r`$-15$`],
        correctAnswer: 0,
        explanation: r`Distributing gives $2x + 6y = 7$. $2x$ becomes $5x$ with multiplier $2.5$, so $b = 6(2.5) = 15$; the right side would be $17.5 \neq 9$, so there is no solution. $7.5$ forgets to distribute the $2$ to $3y$, $2.4$ divides $6$ by $2.5$, and $-15$ has a sign error.`,
      },
      {
        question: r`In the $xy$-plane, the lines $7x - 2y = 3$ and $kx - 6y = 3$ are parallel and distinct, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$21$`, r`$\frac{7}{3}$`, r`$-21$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`$-2y$ becomes $-6y$ with multiplier $3$, so $k = 7 \cdot 3 = 21$. The right side would become $9 \neq 3$, so the lines are parallel and the system has no solution. $\frac{7}{3}$ divides by $3$ instead of multiplying, $-21$ has a sign error, and $k = 7$ gives lines with different slopes that cross once.`,
      },
    ],
  },
  [r`A system has infinitely many solutions and TWO constants are unknown. How do you find them?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equations $3x + 5y = 4$ and $ax + by = 12$ describe the same line in the $xy$-plane, where $a$ and $b$ are constants. What is the value of $a + b$?`,
        options: [r`$8$`, r`$\frac{8}{3}$`, r`$72$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`The constants show the multiplier: $12 = 3 \cdot 4$. So $a = 9$, $b = 15$ and $a + b = 24$. $8$ copies $3$ and $5$ without scaling, $\frac{8}{3}$ divides by $3$ instead of multiplying, and $72$ applies the multiplier a second time to the sum.`,
      },
      {
        question: r`Every ordered pair that satisfies $4x - 6y = 10$ also satisfies $cx + 9y = d$, where $c$ and $d$ are constants. What is the value of $cd$?`,
        options: [r`$90$`, r`$-90$`, r`$-21$`, r`$-9$`],
        correctAnswer: 0,
        explanation: r`$-6y$ becomes $9y$ with multiplier $-1.5$, so $c = 4(-1.5) = -6$ and $d = 10(-1.5) = -15$. The product is $(-6)(-15) = 90$. $-90$ makes only one of the two constants negative, $-21$ is the sum $c + d$, and $-9$ is the difference $d - c$.`,
      },
      {
        question: r`Every solution of $y = 3x - 5$ is also a solution of $6x + py = q$, where $p$ and $q$ are constants. What is the value of $p + q$?`,
        options: [r`$12$`, r`$-12$`, r`$8$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`Rewrite $y = 3x - 5$ as $3x - y = 5$ and double it: $6x - 2y = 10$. So $p = -2$, $q = 10$ and $p + q = 8$. $12$ takes $p = 2$, $-12$ takes $q = -10$, and $4$ uses $p = -1$ and $q = 5$ without doubling.`,
      },
      {
        question: r`A student solves the system $10x + 15y = 35$ and $2x + my = n$ by elimination, and both variables cancel, leaving the true statement $0 = 0$. If $m$ and $n$ are constants, what is the value of $n - m$?`,
        options: [r`$4$`, r`$10$`, r`$100$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`$10x$ becomes $2x$ with multiplier $\frac{1}{5}$, so $m = \frac{15}{5} = 3$ and $n = \frac{35}{5} = 7$, giving $n - m = 4$. $10$ is the sum $m + n$, $100$ multiplies by $5$ instead of dividing ($175 - 75$), and $-4$ subtracts in the wrong order.`,
      },
      {
        question: r`The lines $2x + by = 9$ and $ax + 20y = 45$ coincide when graphed in the $xy$-plane, where $a$ and $b$ are constants. What is the value of $a + b$?`,
        options: [r`$110$`, r`$14$`, r`$6$`, r`$40$`],
        correctAnswer: 1,
        explanation: r`The constants give the multiplier: $45 = 5 \cdot 9$. So $a = 5 \cdot 2 = 10$ and $5b = 20$, $b = 4$, giving $a + b = 14$. $110$ multiplies $20$ by $5$ to get $b = 100$ instead of dividing, $6$ is $a - b$, and $40$ is the product $ab$.`,
      },
      {
        question: r`The equation $x + ry = s$ is equivalent to $\frac{1}{2}x + 3y = 4$, so the two have exactly the same solutions, where $r$ and $s$ are constants. What is the value of $rs$?`,
        options: [r`$14$`, r`$3$`, r`$24$`, r`$48$`],
        correctAnswer: 3,
        explanation: r`$\frac{1}{2}x$ becomes $x$ with multiplier $2$, so $r = 6$ and $s = 8$, and $rs = 48$. $14$ is the sum $r + s$, $3$ halves both constants ($1.5 \cdot 2$) instead of doubling, and $24$ doubles $3$ but leaves $s = 4$.`,
      },
    ],
  },
  [r`A word problem gives a total count and a total value for two kinds of item. What two equations do you write?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A quiz has 25 questions, each worth either 2 points or 5 points. The quiz is worth 80 points in all. How many of the questions are worth 5 points?`,
        options: [r`$15$`, r`$50$`, r`$16$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`With $t + f = 25$ and $2t + 5f = 80$, subtracting twice the count equation gives $3f = 30$, so $f = 10$ (and $t = 15$; check $30 + 50 = 80$). $15$ is the number of 2-point questions, $50$ is the points those ten questions are worth, and $16$ is just $80 \div 5$.`,
      },
      {
        question: r`A florist sells roses for 3 dollars each and lilies for 4 dollars each. One customer buys 50 flowers for 172 dollars. How much of that money was spent on lilies?`,
        options: [r`22 dollars`, r`84 dollars`, r`28 dollars`, r`88 dollars`],
        correctAnswer: 3,
        explanation: r`With $r + l = 50$ and $3r + 4l = 172$, subtracting three times the count equation gives $l = 22$, so $r = 28$. The lilies cost $22 \cdot 4 = 88$ dollars. $22$ and $28$ are the numbers of lilies and roses, not dollar amounts, and 84 dollars is the money spent on roses.`,
      },
      {
        question: r`A banquet hall sets up 18 tables, each seating either 4 or 6 people, for a total of 88 seats. How many of the tables seat 6 people?`,
        options: [r`$8$`, r`$10$`, r`$48$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`With $a + b = 18$ and $4a + 6b = 88$, subtracting four times the count equation gives $2b = 16$, so $b = 8$ (and $a = 10$; check $40 + 48 = 88$). $10$ is the number of 4-seat tables, $48$ is the number of seats at the 6-seat tables, and $2$ is the difference between the two table counts.`,
      },
      {
        question: r`A farm has only chickens, with 2 legs each, and goats, with 4 legs each. There are 35 animals and 94 legs in all. How many chickens are on the farm?`,
        options: [r`$12$`, r`$47$`, r`$11$`, r`$23$`],
        correctAnswer: 3,
        explanation: r`With $c + g = 35$ and $2c + 4g = 94$, subtracting twice the count equation gives $2g = 24$, so $g = 12$ and $c = 23$ (check $46 + 48 = 94$). $12$ is the number of goats, $47$ is just $94 \div 2$, and $11$ is how many more chickens than goats there are.`,
      },
      {
        question: r`A warehouse packs items into small boxes that hold 6 items and large boxes that hold 10 items. In all, 28 full boxes hold 212 items. How many of the items are in small boxes?`,
        options: [r`$17$`, r`$110$`, r`$66$`, r`$102$`],
        correctAnswer: 3,
        explanation: r`With $s + l = 28$ and $6s + 10l = 212$, subtracting six times the count equation gives $4l = 44$, so $l = 11$ and $s = 17$. The small boxes hold $17 \cdot 6 = 102$ items. $17$ is the number of small boxes, $110$ is the items in large boxes, and $66$ multiplies the large-box count by $6$.`,
      },
      {
        question: r`A gym sold 90 passes in one week: day passes at 8 dollars each and week passes at 30 dollars each. The passes brought in 1,380 dollars in all. How many day passes were sold?`,
        options: [r`$30$`, r`$46$`, r`$60$`, r`$480$`],
        correctAnswer: 2,
        explanation: r`With $d + w = 90$ and $8d + 30w = 1380$, subtracting eight times the count equation gives $22w = 660$, so $w = 30$ and $d = 60$ (check $480 + 900 = 1380$). $30$ is the number of week passes, $46$ is just $1380 \div 30$, and $480$ is the money, in dollars, from day passes.`,
      },
    ],
  },
  [r`How do you find $x^2 - y^2$ from a system without solving for $x$ and $y$ separately?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $4x + y = 22$ and $x + 4y = 13$, what is the value of $x^2 - y^2$?`,
        options: [r`$10$`, r`$315$`, r`$29$`, r`$21$`],
        correctAnswer: 3,
        explanation: r`Adding gives $5(x + y) = 35$, so $x + y = 7$; subtracting gives $3(x - y) = 9$, so $x - y = 3$. Then $x^2 - y^2 = 7 \cdot 3 = 21$. $10$ adds $7$ and $3$, $315$ multiplies $35$ by $9$ without dividing, and $29$ is $x^2 + y^2$ for $x = 5$, $y = 2$.`,
      },
      {
        question: r`If $x + y = 9$ and $x - y = -4$, what is the value of $x^2 - y^2$?`,
        options: [r`$36$`, r`$5$`, r`$13$`, r`$-36$`],
        correctAnswer: 3,
        explanation: r`$x^2 - y^2 = (x + y)(x - y) = 9 \cdot (-4) = -36$, with no need to find $x$ or $y$. $36$ drops the negative sign, $5$ adds the two values, and $13$ subtracts them ($9 - (-4)$) instead of multiplying.`,
      },
      {
        question: r`If $x^2 - y^2 = 45$ and $x + y = 9$, what is the value of $x - y$?`,
        options: [r`$36$`, r`$5$`, r`$405$`, r`$54$`],
        correctAnswer: 1,
        explanation: r`Since $x^2 - y^2 = (x + y)(x - y)$, we have $45 = 9(x - y)$, so $x - y = 5$. $36$ subtracts $9$ from $45$, $54$ adds them, and $405$ multiplies them instead of dividing.`,
      },
      {
        question: r`If $5x + 3y = 34$ and $3x + 5y = 30$, what is the value of $x^2 - y^2$?`,
        options: [r`$256$`, r`$10$`, r`$34$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`Adding gives $8(x + y) = 64$, so $x + y = 8$; subtracting gives $2(x - y) = 4$, so $x - y = 2$. Then $x^2 - y^2 = 8 \cdot 2 = 16$. $256$ multiplies $64$ by $4$ without dividing out the $8$ and the $2$, $10$ adds $8$ and $2$, and $34$ is $x^2 + y^2$ for $x = 5$, $y = 3$.`,
      },
      {
        question: r`Two square gardens have side lengths $x$ meters and $y$ meters, with $x > y$. The side lengths add to 20 meters and differ by 6 meters. By how many square meters do the areas of the gardens differ?`,
        options: [r`$36$`, r`$26$`, r`$120$`, r`$364$`],
        correctAnswer: 2,
        explanation: r`The areas differ by $x^2 - y^2 = (x + y)(x - y) = 20 \cdot 6 = 120$ (the sides are $13$ and $7$: $169 - 49 = 120$). $36$ squares the difference of the sides, $26$ adds $20$ and $6$, and $364$ is $20^2 - 6^2$.`,
      },
      {
        question: r`If $2x + 2y = 18$ and $3x - 3y = 6$, what is the value of $x^2 - y^2$?`,
        options: [r`$108$`, r`$11$`, r`$18$`, r`$24$`],
        correctAnswer: 2,
        explanation: r`Dividing gives $x + y = 9$ and $x - y = 2$, so $x^2 - y^2 = 9 \cdot 2 = 18$. $108$ multiplies $18$ by $6$ without dividing out the $2$ and the $3$ first, $11$ adds $9$ and $2$, and $24$ adds the right sides $18$ and $6$.`,
      },
    ],
  },
}
