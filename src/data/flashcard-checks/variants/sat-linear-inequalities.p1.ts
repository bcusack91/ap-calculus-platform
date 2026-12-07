import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-inequalities`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`How do you solve an absolute value equation $|ax + b| = c$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`What are all the solutions of the equation $|3x - 6| = 15$?`,
        options: [r`$x = 7$ only`, r`$x = -3$ and $x = 7$`, r`$x = -7$ and $x = 7$`, r`$x = 3$ and $x = 7$`],
        correctAnswer: 1,
        explanation: r`Split into two cases. $3x - 6 = 15$ gives $x = 7$, and $3x - 6 = -15$ gives $3x = -9$, so $x = -3$. "$x = 7$ only" forgets the negative case, $\pm 7$ just flips the sign of the first answer, and $x = 3$ comes from a sign slip in $3x = -9$.`,
      },
      {
        question: r`The equation $|2x + 5| = 11$ has two solutions. What is the product of the two solutions?`,
        options: [r`$-9$`, r`$24$`, r`$-5$`, r`$-24$`],
        correctAnswer: 3,
        explanation: r`Case 1: $2x + 5 = 11$ gives $x = 3$. Case 2: $2x + 5 = -11$ gives $2x = -16$, so $x = -8$. The product is $3 \times (-8) = -24$. $-9$ uses $x = 3$ and $x = -3$, $24$ drops the negative sign, and $-5$ is the sum of the solutions.`,
      },
      {
        question: r`A filling machine is set so that a bag of weight $w$ grams sits exactly on the rejection limit when $|2w - 500| = 12$. What is the lighter of the two weights, in grams, that satisfy this equation?`,
        options: [r`$244$`, r`$256$`, r`$488$`, r`$238$`],
        correctAnswer: 0,
        explanation: r`The two cases are $2w - 500 = 12$, so $w = 256$, and $2w - 500 = -12$, so $2w = 488$ and $w = 244$. The lighter weight is $244$. $256$ is the heavier weight, $488$ forgets to divide by $2$, and $238$ comes from $250 - 12$, which divides only the $500$ by $2$.`,
      },
      {
        question: r`What is the solution of the equation $2|x + 1| + 10 = 4$?`,
        options: [r`$x = -4$ and $x = 2$`, r`Only the value $x = 2$`, r`Only the value $x = -4$`, r`There is no solution`],
        correctAnswer: 3,
        explanation: r`Isolate the absolute value first: $2|x + 1| = -6$, so $|x + 1| = -3$. An absolute value can never equal a negative number, so there is no solution. The values $x = 2$ and $x = -4$ come from solving $|x + 1| = 3$, which drops the negative sign.`,
      },
      {
        question: r`The equation $|5 - 2x| = 9$ has one positive solution and one negative solution. What is the positive solution?`,
        options: [r`$x = 2$`, r`$x = 14$`, r`$x = 7$`, r`$x = 4.5$`],
        correctAnswer: 2,
        explanation: r`Case 1: $5 - 2x = 9$ gives $-2x = 4$, so $x = -2$. Case 2: $5 - 2x = -9$ gives $-2x = -14$, so $x = 7$. The positive solution is $7$. $x = 2$ drops the sign in case 1, $x = 14$ forgets to divide by $-2$, and $x = 4.5$ ignores the $5$.`,
      },
      {
        question: r`The two solutions of $|4x - 2| = 10$ are marked on a number line. How far apart are the two marks?`,
        options: [r`$5$`, r`$1$`, r`$6$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Case 1: $4x - 2 = 10$ gives $x = 3$. Case 2: $4x - 2 = -10$ gives $4x = -8$, so $x = -2$. The marks are $3 - (-2) = 5$ apart. $1$ is the sum of the solutions, $6$ uses $x = 3$ and $x = -3$, and $20$ doubles the $10$ without dividing by $4$.`,
      },
    ],
  },
  [r`When graphing an inequality, when do you use a solid line vs. a dashed line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The point $(2, 7)$ lies on the line $y = 3x + 1$. Which statement about the graph of the inequality $y < 3x + 1$ is true?`,
        options: [
          r`The line is dashed, and $(2, 7)$ is not a solution`,
          r`The line is dashed, and $(2, 7)$ is a solution`,
          r`The line is solid, and $(2, 7)$ is not a solution`,
          r`The line is solid, and $(2, 7)$ is a solution`,
        ],
        correctAnswer: 0,
        explanation: r`The sign $<$ is strict, so points on the boundary are not included and the line is drawn dashed. Since $7 < 7$ is false, $(2, 7)$ is not a solution. A solid line would be used only for $\le$ or $\ge$, where boundary points such as $(2, 7)$ are solutions.`,
      },
      {
        question: r`The three inequalities $y < 4$, $x \ge -1$ and $x + y \le 6$ are graphed on the same coordinate plane. How many of the three boundary lines are drawn solid?`,
        options: [r`None of them`, r`Exactly one`, r`Exactly two`, r`All three`],
        correctAnswer: 2,
        explanation: r`A boundary is solid when the sign includes "equal to". $x \ge -1$ and $x + y \le 6$ both include their boundaries, so those two lines are solid. $y < 4$ is strict, so the line $y = 4$ is dashed. That makes exactly two solid lines.`,
      },
    ],
  },
  [r`How do you determine which side of the line to shade?`]: {
    kind: 'calc',
    more: [
      {
        question: r`To graph $3x - 2y > 6$, a student draws the dashed boundary line and substitutes the test point $(0, 0)$. Which conclusion is correct?`,
        options: [
          r`$0 > -6$ is true, so shade the side with $(0, 0)$`,
          r`$0 > 6$ is false, so shade the side with $(0, 0)$`,
          r`$0 > 6$ is false, so shade the side without $(0, 0)$`,
          r`$0 > -6$ is true, so shade the side without $(0, 0)$`,
        ],
        correctAnswer: 2,
        explanation: r`Substituting gives $3(0) - 2(0) = 0$, and $0 > 6$ is false. A false result means the test point is not a solution, so the other side of the line is shaded. The options with $0 > -6$ change the sign of the $6$, and shading the side with $(0, 0)$ after a false result reverses the rule.`,
      },
      {
        question: r`The boundary line of $y > 3x$ passes through the origin, so a student uses the test point $(1, 0)$, where $x = 1$ and $y = 0$. What does the test show?`,
        options: [
          r`$0 > 3$ is false, so shade the side with $(1, 0)$`,
          r`$0 > 3$ is false, so shade the side without $(1, 0)$`,
          r`$1 > 0$ is true, so shade the side with $(1, 0)$`,
          r`$1 > 0$ is true, so shade the side without $(1, 0)$`,
        ],
        correctAnswer: 1,
        explanation: r`With $x = 1$ and $y = 0$ the inequality reads $0 > 3(1)$, or $0 > 3$, which is false. So $(1, 0)$ is not a solution and the side that does not contain it is shaded. The options with $1 > 0$ swap the coordinates, putting $1$ in for $y$ and $0$ in for $x$.`,
      },
      {
        question: r`The dashed line $x + 2y = 10$ is drawn for the inequality $x + 2y > 10$. Testing $(0, 0)$ gives a false statement, so the side without the origin is shaded. Which of these points lies in the shaded region?`,
        options: [r`$(2, 3)$`, r`$(6, 1)$`, r`$(0, 5)$`, r`$(4, 4)$`],
        correctAnswer: 3,
        explanation: r`Test each point: $(4, 4)$ gives $4 + 8 = 12 > 10$, which is true, so it is in the shaded region. $(2, 3)$ and $(6, 1)$ both give $8$, which is not greater than $10$. $(0, 5)$ gives exactly $10$, so it sits on the dashed line and is not included.`,
      },
      {
        question: r`The boundary line of $2x - 5y \le 10$ crosses the $y$-axis at $(0, -2)$, so the origin lies above the line. A student tests $(0, 0)$ in the inequality. Which region is shaded?`,
        options: [
          r`True, so shade above the line, where $(0, 0)$ is`,
          r`True, so shade below the line, away from $(0, 0)$`,
          r`False, so shade above the line, where $(0, 0)$ is`,
          r`False, so shade below the line, away from $(0, 0)$`,
        ],
        correctAnswer: 0,
        explanation: r`Substituting gives $2(0) - 5(0) = 0$, and $0 \le 10$ is true, so the side that holds the origin is shaded: the region above the line. Shading below assumes that $\le$ always means "below", which fails here because the coefficient of $y$ is negative.`,
      },
      {
        question: r`To graph $x + 4y \ge 12$, a student draws the solid boundary line and uses the test point $(4, 3)$, where $x = 4$ and $y = 3$. Which conclusion is correct?`,
        options: [
          r`$7 \ge 12$ is false, so shade the side without $(4, 3)$`,
          r`$16 \ge 12$ is true, so shade the side with $(4, 3)$`,
          r`$7 \ge 12$ is false, so shade the side with $(4, 3)$`,
          r`$16 \ge 12$ is true, so shade the side without $(4, 3)$`,
        ],
        correctAnswer: 1,
        explanation: r`Substituting gives $4 + 4(3) = 16$, and $16 \ge 12$ is true, so the side containing $(4, 3)$ is shaded. The value $7$ comes from adding $4 + 3$ without multiplying $y$ by $4$. Shading the side without the point after a true result reverses the rule.`,
      },
      {
        question: r`An inequality has the solid boundary line $y = 2x - 6$. A student tests $(0, 0)$, gets a false statement, and correctly shades the side that does not contain the origin. Which inequality is being graphed?`,
        options: [r`$y \ge 2x - 6$`, r`$y > 2x - 6$`, r`$y < 2x - 6$`, r`$y \le 2x - 6$`],
        correctAnswer: 3,
        explanation: r`At the origin, $y = 0$ and $2x - 6 = -6$. The test was false, so the inequality cannot be $0 \ge -6$ or $0 > -6$, which are true. It must read $0 \le -6$, and the solid line means the sign includes "equal to", giving $y \le 2x - 6$. The strict sign $<$ would need a dashed line.`,
      },
    ],
  },
  [r`Where does the solution to a system of inequalities exist on a graph?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Consider the system $y > x - 2$ and $y \le -2x + 7$. How many of the four points $(0, 0)$, $(3, 1)$, $(1, 5)$ and $(2, 4)$ lie in the solution region of the system?`,
        options: [r`Exactly 1 of the points`, r`Exactly 2 of the points`, r`Exactly 3 of the points`, r`All 4 of the points`],
        correctAnswer: 1,
        explanation: r`A point must satisfy both inequalities. $(0, 0)$ works: $0 > -2$ and $0 \le 7$. $(1, 5)$ works: $5 > -1$ and $5 \le 5$. $(3, 1)$ fails because $1 > 1$ is false, and $(2, 4)$ fails because $4 \le 3$ is false. So exactly 2 points are in the overlap.`,
      },
      {
        question: r`The system $x + y \le 6$ and $y \ge x - 1$ is graphed, and the point $(4, 1)$ is plotted. Which statement about $(4, 1)$ is correct?`,
        options: [
          r`It satisfies only $x + y \le 6$, so it is not a solution`,
          r`It satisfies only $y \ge x - 1$, so it is not a solution`,
          r`It satisfies only $x + y \le 6$, but it is still a solution`,
          r`It satisfies both of the inequalities, so it is a solution`,
        ],
        correctAnswer: 0,
        explanation: r`For $(4, 1)$: $4 + 1 = 5 \le 6$ is true, but $1 \ge 4 - 1 = 3$ is false. The point lies in only one shading, and a solution must lie where both shadings overlap, so it is not a solution of the system.`,
      },
      {
        question: r`A florist's order of $r$ roses and $t$ tulips must satisfy both $r + t \ge 10$ and $3r + t \le 24$. Which order meets both conditions?`,
        options: [r`8 roses and 2 tulips`, r`4 roses and 5 tulips`, r`6 roses and 5 tulips`, r`7 roses and 4 tulips`],
        correctAnswer: 2,
        explanation: r`With 6 roses and 5 tulips, $6 + 5 = 11 \ge 10$ and $18 + 5 = 23 \le 24$, so both conditions hold. 8 roses and 2 tulips gives $3r + t = 26$, 7 roses and 4 tulips gives $25$, and 4 roses and 5 tulips gives only $9$ flowers. Each of those satisfies just one inequality.`,
      },
      {
        question: r`The inequalities $y > 2x + 3$ and $y < 2x - 1$ are graphed on the same coordinate plane. Which description of the solution of the system is correct?`,
        options: [
          r`All points in the strip between the two lines`,
          r`All points above the line $y = 2x + 3$ only`,
          r`All points below the line $y = 2x - 1$ only`,
          r`No points: the two shaded regions never overlap`,
        ],
        correctAnswer: 3,
        explanation: r`The lines are parallel, with $y = 2x + 3$ above $y = 2x - 1$. One shading is above the upper line and the other is below the lower line, so they never overlap and the system has no solution. The strip between the lines would be the answer only if both signs were reversed.`,
      },
      {
        question: r`The boundary lines of the system $y \le x + 2$ and $y < -x + 6$ cross at the point $(2, 4)$. Is $(2, 4)$ a solution of the system?`,
        options: [
          r`No, because it fails $y < -x + 6$ only`,
          r`No, because it fails $y \le x + 2$ only`,
          r`No, because it fails both inequalities`,
          r`Yes, because it lies on both boundaries`,
        ],
        correctAnswer: 0,
        explanation: r`At $(2, 4)$: $4 \le 2 + 2$ is true, but $4 < -2 + 6 = 4$ is false because the sign is strict. A solution has to satisfy every inequality, so the crossing point is left out. It would be a solution only if both boundaries were included.`,
      },
      {
        question: r`In a game, a dart scores a bonus only when it lands at a point $(x, y)$ that satisfies both $y < \frac{1}{2}x + 1$ and $y > -x + 4$. Which landing point scores the bonus?`,
        options: [r`$(1, 1)$`, r`$(2, 3)$`, r`$(5, 2)$`, r`$(4, 3)$`],
        correctAnswer: 2,
        explanation: r`For $(5, 2)$: $2 < 3.5$ and $2 > -1$ are both true, so it is in the overlap. $(1, 1)$ fails $1 > 3$. $(2, 3)$ fails $3 < 2$. $(4, 3)$ gives $3 < 3$, which is false because that boundary is not included.`,
      },
    ],
  },
  [r`In an SAT word problem with two constraints, where do you look for the greatest or least possible value?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A gardener plants $x$ rose bushes and $y$ tulips, where $x$ and $y$ are whole numbers. The plan must satisfy $y \ge 2x$ and $x + y \ge 9$. What is the least possible value of $y$?`,
        options: [r`$0$`, r`$3$`, r`$9$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`The boundary lines $y = 2x$ and $x + y = 9$ cross where $3x = 9$, at the corner $(3, 6)$, so the least $y$ is $6$. For $y = 5$, $y \ge 2x$ needs $x \le 2$ while $x + y \ge 9$ needs $x \ge 4$, which is impossible. $9$ is the corner on the $y$-axis, $3$ is the $x$-value of the corner, and $0$ ignores both constraints.`,
      },
      {
        question: r`A shop packs $x$ large candles and $y$ small candles into a gift crate, where $x$ and $y$ are whole numbers. The crate must satisfy $x + y \le 15$ and $y \ge 3x$. What is the greatest possible value of $x$?`,
        options: [r`$4$`, r`$3$`, r`$5$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`The boundaries cross where $x + 3x = 15$, so $x = 3.75$. Candles are whole, so test $x = 4$: it needs $y \ge 12$ and $y \le 11$, which is impossible. $x = 3$ works with $y = 9$, so the greatest value is $3$. $4$ rounds to the nearest whole number, $5$ is $15 \div 3$, and $15$ ignores $y \ge 3x$.`,
      },
      {
        question: r`A stall sells $x$ large baskets and $y$ small baskets, with $x \ge 0$, $y \ge 0$, $x \le 5$ and $x + y \le 8$. It earns $3$ dollars for each large basket and $2$ dollars for each small basket. What is the greatest possible amount earned, in dollars?`,
        options: [r`$21$`, r`$16$`, r`$15$`, r`$24$`],
        correctAnswer: 0,
        explanation: r`Test $3x + 2y$ at the corners of the region: $(0, 0)$ gives $0$, $(5, 0)$ gives $15$, $(0, 8)$ gives $16$, and $(5, 3)$, where $x = 5$ meets $x + y = 8$, gives $15 + 6 = 21$. The greatest is $21$. $24$ would need $8$ large baskets, which breaks $x \le 5$.`,
      },
      {
        question: r`A crew builds $x$ chairs and $y$ tables in a shift. The hours available require $x + 2y \le 14$, and the crew must build at least $2$ tables, so $y \ge 2$. What is the greatest possible value of $x$?`,
        options: [r`$14$`, r`$12$`, r`$10$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The greatest $x$ is at the corner where $x + 2y = 14$ meets $y = 2$: $x + 4 = 14$, so $x = 10$. $14$ is the corner on the $x$-axis and ignores $y \ge 2$, $12$ subtracts $2$ without doubling it, and $7$ is $14 \div 2$, the greatest number of tables.`,
      },
      {
        question: r`The values of $x$ and $y$ must satisfy both $y \le x + 1$ and $y \le -2x + 13$. What is the greatest possible value of $y$?`,
        options: [r`$13$`, r`$5$`, r`$4$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`The greatest $y$ is at the corner where the boundary lines cross: $x + 1 = -2x + 13$ gives $x = 4$, and then $y = 5$. On either side of $x = 4$ one of the two lines is lower, so $y$ cannot be larger. $13$ and $1$ are the $y$-intercepts of the two lines, and $4$ is the $x$-value of the corner.`,
      },
      {
        question: r`A field trip takes $x$ adults and $y$ students, where $x$ and $y$ are whole numbers. At least $25$ people must go, so $x + y \ge 25$, and there can be at most $3$ students per adult, so $y \le 3x$. What is the least possible number of adults?`,
        options: [r`$6$`, r`$8$`, r`$25$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`The boundaries cross where $x + 3x = 25$, so $x = 6.25$. With $x = 6$, at most $18$ students can go, a total of only $24$, so $6$ fails. With $x = 7$, $18$ students make $25$ people, so the least is $7$. $6$ rounds to the nearest whole number, $8$ comes from $25 \div 3$, and $25$ ignores the students.`,
      },
    ],
  },
  [r`What translates to "no fewer than 10" in math?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A coach writes the inequality $t \ge 40$ for the number of members $t$ on a team. Which sentence says the same thing?`,
        options: [
          r`The team has fewer than 40 members`,
          r`The team has no fewer than 40 members`,
          r`The team has more than 40 members`,
          r`The team has no more than 40 members`,
        ],
        correctAnswer: 1,
        explanation: r`$t \ge 40$ allows $40$ and anything larger, which is "no fewer than 40", the same as "at least 40". "More than 40" leaves out $40$ itself, "no more than 40" means $t \le 40$, and "fewer than 40" means $t < 40$.`,
      },
      {
        question: r`A boat tour runs only when it has no fewer than $24$ riders. Which statement about the rider counts $23$, $24$ and $30$ is correct?`,
        options: [
          r`The tour runs with 30 riders, but not with 23 or 24`,
          r`The tour runs with 23 or 24 riders, but not with 30`,
          r`The tour runs with 23 riders, but not with 24 or 30`,
          r`The tour runs with 24 or 30 riders, but not with 23`,
        ],
        correctAnswer: 3,
        explanation: r`"No fewer than 24" means the number of riders is $\ge 24$, so $24$ itself counts and so does $30$, while $23$ is too few. Leaving out $24$ treats the phrase as "more than 24", and allowing $23$ but not $30$ reads it as "no more than 24".`,
      },
    ],
  },
  [r`How do you graph $-3 < x \leq 5$ on a number line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Which description matches the number-line graph of the inequality $-6 \le x < 1$?`,
        options: [
          r`Open circle at $-6$, closed circle at $1$, shaded between them`,
          r`Open circle at $-6$, open circle at $1$, shaded between them`,
          r`Closed circle at $-6$, open circle at $1$, shaded between them`,
          r`Closed circle at $-6$, open circle at $1$, shaded outside them`,
        ],
        correctAnswer: 2,
        explanation: r`The sign $\le$ at $-6$ includes that endpoint, so it gets a closed circle. The sign $<$ at $1$ leaves that endpoint out, so it gets an open circle. The values of $x$ lie between the two endpoints, so the shading is between the circles, not outside them.`,
      },
      {
        question: r`The inequality $-2 < x \le 7$ is graphed on a number line. Which list contains only numbers that are part of the graph, counting the two circles correctly?`,
        options: [r`$-1$, $3$ and $7$`, r`$-2$, $3$ and $7$`, r`$-2$, $3$ and $6$`, r`$-1$, $7$ and $8$`],
        correctAnswer: 0,
        explanation: r`The graph has an open circle at $-2$, so $-2$ is not included, and a closed circle at $7$, so $7$ is included. The numbers $-1$, $3$ and $7$ all satisfy $-2 < x \le 7$. Any list with $-2$ fails at the open circle, and $8$ lies beyond the shading.`,
      },
    ],
  },
  [r`What does "at most" mean in an inequality?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An airline writes the rule $w \le 30$ for the weight $w$, in pounds, of a carry-on bag. Which sentence states the same rule?`,
        options: [
          r`The bag must weigh at least 30 pounds`,
          r`The bag must weigh less than 30 pounds`,
          r`The bag must weigh more than 30 pounds`,
          r`The bag must weigh at most 30 pounds`,
        ],
        correctAnswer: 3,
        explanation: r`$w \le 30$ allows $30$ and anything smaller, which is what "at most 30" means. "Less than 30" would leave out a bag of exactly $30$ pounds, "at least 30" means $w \ge 30$, and "more than 30" means $w > 30$.`,
      },
      {
        question: r`A student can spend at most $20$ dollars at a book fair. She has already spent $14$ dollars and will spend $d$ more dollars. Which inequality gives the possible values of $d$?`,
        options: [r`$d < 6$`, r`$d \le 6$`, r`$d \ge 6$`, r`$d \le 34$`],
        correctAnswer: 1,
        explanation: r`"At most 20" means $14 + d \le 20$, so $d \le 6$; spending exactly $6$ more dollars is allowed. $d < 6$ wrongly leaves out $6$, $d \ge 6$ reads the phrase as "at least", and $d \le 34$ adds $14$ instead of subtracting it.`,
      },
    ],
  },
  [r`What happens to an inequality when you multiply or divide both sides by a negative number?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following describes all values of $x$ that satisfy $7 - 3x > 19$?`,
        options: [r`$x < -4$`, r`$x > -4$`, r`$x < 4$`, r`$x > 4$`],
        correctAnswer: 0,
        explanation: r`Subtract $7$: $-3x > 12$. Dividing by $-3$ flips the sign, so $x < -4$. $x > -4$ forgets the flip, and the answers with $4$ lose the negative sign when $12$ is divided by $-3$.`,
      },
      {
        question: r`A student solves $\dfrac{x}{-2} \le 6$ by multiplying both sides by $-2$. What is the correct result?`,
        options: [r`$x \le -12$`, r`$x \le -3$`, r`$x \ge -12$`, r`$x \ge -3$`],
        correctAnswer: 2,
        explanation: r`Multiplying both sides by $-2$ gives $-12$ on the right and flips the sign, so $x \ge -12$. $x \le -12$ keeps the sign the same, and the answers with $-3$ divide $6$ by $-2$ instead of multiplying.`,
      },
      {
        question: r`Which of the following describes all values of $x$ that satisfy $5x + 20 \le -15$?`,
        options: [r`$x \ge -7$`, r`$x \le -7$`, r`$x \le 1$`, r`$x \ge 1$`],
        correctAnswer: 1,
        explanation: r`Subtract $20$: $5x \le -35$. Dividing by positive $5$ does not flip the sign, so $x \le -7$. $x \ge -7$ flips the sign just because the right side is negative; only multiplying or dividing BY a negative flips it. The answers with $1$ add $20$ instead of subtracting.`,
      },
      {
        question: r`Which of the following describes all values of $x$ that satisfy $2x - 9 \ge 5x + 6$?`,
        options: [r`$x \ge -5$`, r`$x \le 5$`, r`$x \ge 5$`, r`$x \le -5$`],
        correctAnswer: 3,
        explanation: r`Subtract $5x$ and add $9$: $-3x \ge 15$. Dividing by $-3$ flips the sign, so $x \le -5$. Check with $x = -6$: $-21 \ge -24$ is true. $x \ge -5$ forgets the flip, and the answers with $5$ lose the negative sign.`,
      },
      {
        question: r`A tank holds $90$ liters and drains at $6$ liters per minute, so after $t$ minutes it holds $90 - 6t$ liters. For which times $t$ does the tank hold more than $30$ liters?`,
        options: [r`$t > 10$`, r`$t < 20$`, r`$t < 10$`, r`$t > 20$`],
        correctAnswer: 2,
        explanation: r`Solve $90 - 6t > 30$. Subtract $90$: $-6t > -60$. Dividing by $-6$ flips the sign, so $t < 10$, which makes sense because the tank holds more water early on. $t > 10$ forgets the flip, and the answers with $20$ add $90$ and $30$ instead of subtracting.`,
      },
      {
        question: r`A student solves $-3x - 6 < 12$ in two steps. Step 1: $-3x < 18$. Step 2: $x < -6$. Which statement about the work is correct?`,
        options: [
          r`Step 2 is wrong: the answer is $x > -6$`,
          r`Step 1 is wrong: the answer is $x > -2$`,
          r`Step 1 is wrong: the answer is $x < -2$`,
          r`No step is wrong: the answer is $x < -6$`,
        ],
        correctAnswer: 0,
        explanation: r`Step 1 adds $6$ to both sides correctly, and adding never flips the sign. Step 2 divides by $-3$, which must flip the sign, so the answer is $x > -6$. The answers with $-2$ come from subtracting $6$ in step 1 to get $-3x < 6$.`,
      },
    ],
  },
  [r`How do you solve a compound inequality such as $-7 < 3x + 2 \leq 14$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following describes all values of $x$ that satisfy $-3 < 2x + 5 \le 13$?`,
        options: [r`$-4 \le x < 4$`, r`$1 < x \le 9$`, r`$-4 < x \le 4$`, r`$-8 < x \le 8$`],
        correctAnswer: 2,
        explanation: r`Subtract $5$ from all three parts: $-8 < 2x \le 8$. Divide by $2$: $-4 < x \le 4$. $-4 \le x < 4$ swaps the strict and inclusive signs, $1 < x \le 9$ adds $5$ instead of subtracting, and $-8 < x \le 8$ forgets to divide by $2$.`,
      },
      {
        question: r`Which of the following describes all values of $x$ that satisfy $-1 \le 5 - 2x < 9$?`,
        options: [r`$-2 < x \le 3$`, r`$-2 \le x < 3$`, r`$-3 < x \le 2$`, r`$-3 \le x < 2$`],
        correctAnswer: 0,
        explanation: r`Subtract $5$ from all three parts: $-6 \le -2x < 4$. Dividing by $-2$ flips both signs: $3 \ge x > -2$, which is $-2 < x \le 3$. Check $x = 3$: $5 - 6 = -1$, which is allowed. $-2 \le x < 3$ keeps each sign with the wrong endpoint, and the answers with $-3$ and $2$ have the endpoint signs wrong.`,
      },
      {
        question: r`Which of the following describes all values of $x$ that satisfy $2 \le \dfrac{x}{3} - 1 < 5$?`,
        options: [r`$3 \le x < 12$`, r`$1 \le x < 2$`, r`$9 < x \le 18$`, r`$9 \le x < 18$`],
        correctAnswer: 3,
        explanation: r`Add $1$ to all three parts: $3 \le \frac{x}{3} < 6$. Multiply by $3$: $9 \le x < 18$. $3 \le x < 12$ subtracts $1$ instead of adding, $1 \le x < 2$ divides by $3$ instead of multiplying, and $9 < x \le 18$ swaps the strict and inclusive signs.`,
      },
      {
        question: r`How many integers $x$ satisfy the compound inequality $-5 < 3x + 1 \le 16$?`,
        options: [r`$6$`, r`$7$`, r`$8$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Subtract $1$: $-6 < 3x \le 15$. Divide by $3$: $-2 < x \le 5$. The integers are $-1, 0, 1, 2, 3, 4, 5$, which is $7$ values. $8$ counts $-2$, which the strict sign excludes, $6$ leaves out $5$ as well, and $5$ leaves out both $0$ and an endpoint.`,
      },
      {
        question: r`A quick conversion estimates a Fahrenheit temperature as $2C + 30$, where $C$ is the Celsius temperature. A greenhouse needs the estimate to satisfy $50 < 2C + 30 \le 86$. Which Celsius temperatures does this allow?`,
        options: [r`$10 < C \le 28$`, r`$10 \le C < 28$`, r`$40 < C \le 58$`, r`$20 < C \le 56$`],
        correctAnswer: 0,
        explanation: r`Subtract $30$ from all three parts: $20 < 2C \le 56$. Divide by $2$: $10 < C \le 28$. $10 \le C < 28$ swaps the strict and inclusive signs, $40 < C \le 58$ adds $30$ instead of subtracting, and $20 < C \le 56$ stops before dividing by $2$.`,
      },
      {
        question: r`The values of $x$ satisfy $-10 \le 4x + 2 < 30$. What is the least value of $x$ that satisfies the inequality, and is $x = 7$ a solution?`,
        options: [
          r`Least value $-3$; and $7$ is a solution`,
          r`Least value $-3$; and $7$ is not a solution`,
          r`Least value $-2$; and $7$ is a solution`,
          r`Least value $-2$; and $7$ is not a solution`,
        ],
        correctAnswer: 1,
        explanation: r`Subtract $2$: $-12 \le 4x < 28$. Divide by $4$: $-3 \le x < 7$. The inclusive sign keeps $-3$ as the least value, and the strict sign leaves $7$ out. The value $-2$ comes from adding $2$ to $-10$ instead of subtracting.`,
      },
    ],
  },
  [r`An inequality word problem asks for the greatest (or least) whole number. How do you round?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A crafter has at most $23$ meters of ribbon, and each bow uses $3$ meters. What is the greatest number of complete bows the crafter can make?`,
        options: [r`$8$`, r`$7$`, r`$6$`, r`$20$`],
        correctAnswer: 1,
        explanation: r`$3b \le 23$ gives $b \le 7.67$. An "at most" limit rounds DOWN, so the answer is $7$ bows, using $21$ meters. $8$ rounds to the nearest whole number but needs $24$ meters, $6$ rounds down too far, and $20$ subtracts $3$ from $23$ instead of dividing.`,
      },
      {
        question: r`Vans that each seat $14$ people must carry at least $115$ people to a concert. What is the least number of vans needed?`,
        options: [r`$8$`, r`$10$`, r`$7$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`$14v \ge 115$ gives $v \ge 8.21$. An "at least" requirement rounds UP, so $9$ vans are needed. $8$ rounds to the nearest whole number, but $8$ vans seat only $112$ people. $10$ is one more than necessary, and $7$ seats only $98$.`,
      },
      {
        question: r`A student needs a total of at least $421$ points on $5$ tests and plans to earn the same whole-number score on each test. What is the least score per test that reaches the goal?`,
        options: [r`$84$`, r`$80$`, r`$85$`, r`$86$`],
        correctAnswer: 2,
        explanation: r`$5s \ge 421$ gives $s \ge 84.2$. An "at least" requirement rounds UP, so the least score is $85$, for a total of $425$. $84$ is the nearest whole number, but $5 \times 84 = 420$ falls one point short. $86$ is more than needed, and $80$ gives only $400$.`,
      },
      {
        question: r`A student has $40$ dollars and saves $15$ dollars each week. She needs at least $255$ dollars for a bicycle. What is the least number of whole weeks she must save?`,
        options: [r`$15$`, r`$14$`, r`$17$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`$40 + 15w \ge 255$ gives $15w \ge 215$, so $w \ge 14.33$. An "at least" requirement rounds UP, so she needs $15$ weeks. After $14$ weeks she has only $250$ dollars. $17$ is $255 \div 15$, which ignores the $40$ dollars she already has.`,
      },
      {
        question: r`In a budget problem, a student correctly reaches $c \le 18.75$, where $c$ is the number of shirts a club can buy. She then answers that the greatest number of shirts is $19$. Which statement is correct?`,
        options: [
          r`Right: 18.75 rounds to 19, the nearest whole number`,
          r`Right: the greatest whole number always rounds up`,
          r`Wrong: 19 shirts go over the limit; the answer is 18`,
          r`Wrong: the limit is strict here, so the answer is 17`,
        ],
        correctAnswer: 2,
        explanation: r`$19$ is greater than $18.75$, so $19$ shirts would break the budget. A "greatest whole number" under an upper limit rounds DOWN, whatever the decimal is, giving $18$. Rounding to the nearest whole number is the planted mistake, and nothing in $c \le 18.75$ pushes the answer down to $17$.`,
      },
      {
        question: r`An ink cartridge prints at most $1{,}000$ pages. Each copy of a booklet has $85$ pages. What is the greatest number of complete booklets one cartridge can print?`,
        options: [r`$12$`, r`$10$`, r`$13$`, r`$11$`],
        correctAnswer: 3,
        explanation: r`$85n \le 1{,}000$ gives $n \le 11.76$. An "at most" limit rounds DOWN, so the answer is $11$ booklets, which use $935$ pages. $12$ rounds to the nearest whole number but needs $1{,}020$ pages, $13$ is even further over, and $10$ rounds down too far.`,
      },
    ],
  },
  [r`How do you solve $|x - a| < d$ and $|x - a| > d$ (with $d$ positive)?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Which of the following describes all values of $x$ that satisfy $|x - 6| < 4$?`,
        options: [r`$x < 2$ or $x > 10$`, r`$-10 < x < -2$`, r`$-4 < x < 4$`, r`$2 < x < 10$`],
        correctAnswer: 3,
        explanation: r`"Less than" means BETWEEN: $6 - 4 < x < 6 + 4$, so $2 < x < 10$. "$x < 2$ or $x > 10$" is the answer for $|x - 6| > 4$, $-10 < x < -2$ centers the interval at $-6$ instead of $6$, and $-4 < x < 4$ ignores the $6$.`,
      },
      {
        question: r`Which of the following describes all values of $x$ that satisfy $|x + 5| \ge 2$?`,
        options: [r`$x \le -7$ or $x \ge -3$`, r`$-7 \le x \le -3$`, r`$x \le 3$ or $x \ge 7$`, r`$3 \le x \le 7$`],
        correctAnswer: 0,
        explanation: r`$|x + 5|$ is the distance from $x$ to $-5$. "Greater than" means OUTSIDE: $x \le -5 - 2$ or $x \ge -5 + 2$, so $x \le -7$ or $x \ge -3$. $-7 \le x \le -3$ is the "between" answer for $\le$, and the answers with $3$ and $7$ center the distances at $5$ instead of $-5$.`,
      },
      {
        question: r`Which of the following describes all values of $x$ that satisfy $4|x - 1| - 2 \le 10$?`,
        options: [r`$x \le -2$ or $x \ge 4$`, r`$-2 \le x \le 4$`, r`$-1 \le x \le 3$`, r`$-4 \le x \le 2$`],
        correctAnswer: 1,
        explanation: r`Isolate the absolute value: $4|x - 1| \le 12$, so $|x - 1| \le 3$. "Less than" means between: $1 - 3 \le x \le 1 + 3$, so $-2 \le x \le 4$. The "or" answer is for $\ge$, $-1 \le x \le 3$ subtracts $2$ instead of adding it, and $-4 \le x \le 2$ centers the interval at $-1$.`,
      },
      {
        question: r`A bolt of length $L$ millimeters passes inspection when $|L - 50| \le 0.4$. Which of these bolts is rejected?`,
        options: [r`A bolt $49.6$ mm long`, r`A bolt $50.4$ mm long`, r`A bolt $49.5$ mm long`, r`A bolt $50.1$ mm long`],
        correctAnswer: 2,
        explanation: r`"Less than or equal" means between: $50 - 0.4 \le L \le 50 + 0.4$, so $49.6 \le L \le 50.4$. A $49.5$ mm bolt is $0.5$ from $50$, which is outside the interval, so it is rejected. The $49.6$ and $50.4$ bolts sit on the endpoints, which the sign $\le$ includes.`,
      },
      {
        question: r`A dial setting $x$ is safe for every value strictly between $3$ and $11$, and for no other values. Which inequality describes the safe settings?`,
        options: [r`$|x - 4| < 7$`, r`$|x - 7| > 4$`, r`$|x + 7| < 4$`, r`$|x - 7| < 4$`],
        correctAnswer: 3,
        explanation: r`The interval from $3$ to $11$ has its center at $7$ and reaches $4$ on each side, so it is $|x - 7| < 4$, which gives $7 - 4 < x < 7 + 4$. $|x - 4| < 7$ swaps the center and the distance, $|x - 7| > 4$ describes the values outside, and $|x + 7| < 4$ is centered at $-7$.`,
      },
      {
        question: r`A scale flags a reading $x$, in grams, when $|x - 100| > 8$. Which of these readings is flagged?`,
        options: [r`A reading of $92$ grams`, r`A reading of $109$ grams`, r`A reading of $108$ grams`, r`A reading of $95$ grams`],
        correctAnswer: 1,
        explanation: r`"Greater than" means OUTSIDE: $x < 100 - 8$ or $x > 100 + 8$, so $x < 92$ or $x > 108$. Only $109$ is outside. The readings $92$ and $108$ are exactly $8$ from $100$, and the strict sign does not include them. $95$ is only $5$ away.`,
      },
    ],
  },
  [r`What is the solution of an absolute value inequality whose other side is negative, such as $|x + 3| < -2$ or $|2x - 1| \geq -5$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For which values of $x$ is the statement $2|x + 1| + 9 \ge 3$ true?`,
        options: [r`All real numbers $x$`, r`No real numbers $x$`, r`Only $x \le -4$ or $x \ge 2$`, r`Only $-4 \le x \le 2$`],
        correctAnswer: 0,
        explanation: r`Isolate the absolute value: $2|x + 1| \ge -6$, so $|x + 1| \ge -3$. An absolute value is never negative, so it is always at least $-3$ and every real number works. The answers with $-4$ and $2$ come from solving with $3$ in place of $-3$.`,
      },
      {
        question: r`Exactly one of these four inequalities has no solution at all. Which one is it?`,
        options: [r`$|x - 2| > -1$`, r`$|x - 2| \le 1$`, r`$|x - 2| < -1$`, r`$|x - 2| \ge 1$`],
        correctAnswer: 2,
        explanation: r`An absolute value is never negative, so it can never be less than $-1$: $|x - 2| < -1$ has no solution. $|x - 2| > -1$ is true for every real number, $|x - 2| \le 1$ gives $1 \le x \le 3$, and $|x - 2| \ge 1$ gives $x \le 1$ or $x \ge 3$.`,
      },
    ],
  },
  [r`A point with one known coordinate, such as $(4, b)$, lies in the region of a system of inequalities. How do you find the possible values of $b$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The point $(3, b)$ lies in the solution region of the system $y \ge 2x - 1$ and $y < x + 6$. Which range gives every value that $b$ can take?`,
        options: [r`$5 < b \le 9$`, r`$5 \le b \le 9$`, r`$5 \le b < 9$`, r`$-1 \le b < 6$`],
        correctAnswer: 2,
        explanation: r`Substitute $x = 3$ into both inequalities: $b \ge 2(3) - 1 = 5$ and $b < 3 + 6 = 9$, so $5 \le b < 9$. $5 < b \le 9$ swaps the strict and inclusive signs, $5 \le b \le 9$ wrongly includes $9$, and $-1 \le b < 6$ uses the $y$-intercepts without substituting.`,
      },
      {
        question: r`On a treasure map drawn on a coordinate grid, a chest is buried at $(2, b)$. The clues say the chest obeys $y < 3x + 2$ and also $y \ge -x$. What is the largest integer that $b$ can be?`,
        options: [r`$8$`, r`$7$`, r`$2$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Substitute $x = 2$: $b < 3(2) + 2 = 8$ and $b \ge -2$, so $-2 \le b < 8$. The strict sign leaves $8$ out, so the greatest integer is $7$. $8$ ignores the strict sign, $-2$ is the least value, not the greatest, and $2$ is the $y$-intercept of the first line.`,
      },
      {
        question: r`A lamp is mounted at $(-1, b)$ on a wall grid, and its position must obey $y > 2x + 5$ as well as $y \le 10$. What is the lowest integer height $b$ at which the lamp can be mounted?`,
        options: [r`$4$`, r`$3$`, r`$8$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`Substitute $x = -1$: $b > 2(-1) + 5 = 3$, and also $b \le 10$, so $3 < b \le 10$. The strict sign leaves $3$ out, so the least integer is $4$. $3$ ignores the strict sign, $8$ uses $x = 1$ to get $b > 7$, and $5$ is the $y$-intercept.`,
      },
      {
        question: r`The point $(a, 6)$ lies in the solution region of the system $y \le 2x$ and $y \ge x - 1$. Which range gives every value that $a$ can take?`,
        options: [r`$5 \le a \le 12$`, r`$a \le 3$ or $a \ge 7$`, r`$3 \le a \le 5$`, r`$3 \le a \le 7$`],
        correctAnswer: 3,
        explanation: r`Here the known coordinate is $y = 6$. Substitute it into both inequalities: $6 \le 2a$ gives $a \ge 3$, and $6 \ge a - 1$ gives $a \le 7$, so $3 \le a \le 7$. $5 \le a \le 12$ puts $6$ in for $x$ instead of $y$, and the "or" answer reverses both bounds.`,
      },
      {
        question: r`A drone hovers at the point $(4, b)$ on a coordinate grid and must stay where both $y > x - 3$ and $y < -x + 11$ hold. How many integer values of $b$ are possible?`,
        options: [r`$6$`, r`$5$`, r`$7$`, r`$4$`],
        correctAnswer: 1,
        explanation: r`Substitute $x = 4$: $b > 1$ and $b < 7$, so $1 < b < 7$. Both signs are strict, so the integers are $2, 3, 4, 5, 6$, which is $5$ values. $6$ counts one endpoint, $7$ counts both endpoints, and $4$ drops a value that is allowed.`,
      },
      {
        question: r`A robot arm rests at $(6, b)$ on a grid, and the resting position has to obey $y \ge x + 1$ together with $y \le 2x - 3$. Which of these numbers is an allowed $b$?`,
        options: [r`$6$`, r`$10$`, r`$8$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Substitute $x = 6$: $b \ge 6 + 1 = 7$ and $b \le 2(6) - 3 = 9$, so $7 \le b \le 9$. Only $8$ is in that range. $6$ is below the lower bound, $10$ is just above the upper bound, and $12$ is $2(6)$ without subtracting $3$.`,
      },
    ],
  },
}
