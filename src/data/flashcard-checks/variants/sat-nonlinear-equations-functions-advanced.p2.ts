import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-nonlinear-equations-functions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Desmos check for tangency problems with a parameter`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student graphs $y = x^{2}$ and $y = 4x + k$ with a slider for $k$. At $k = -1$ the graphs cross at two points, at $k = -4$ the two points merge into one, and at $k = -6$ the graphs do not meet. For which values of $k$ do the line and the parabola have no points in common?`,
        options: [r`$k < -4$`, r`$k > -4$`, r`$k \le -4$`, r`$k \ge -4$`],
        correctAnswer: 0,
        explanation: r`The merge at $k = -4$ is tangency, the boundary between two points and none, and the slider shows no contact below it, so the answer is $k < -4$. Including $k = -4$ is wrong because the tangent line does share one point. The values above $-4$ give two crossings, as the reading at $k = -1$ shows.`,
      },
      {
        question: r`A student graphs $y = x^{2} + x$ and $y = 6x + k$ with a slider for $k$. The two intersection points seem to merge somewhere between $k = -6.3$ and $k = -6.2$, and the answer must be exact. What is the best next step?`,
        options: [r`Set the discriminant of $x^{2} + x = 0$ equal to zero and solve for $k$.`, r`Report $k = -6.2$, since a slider reading is always the exact value.`, r`Zoom out until the two graphs appear to share only a single point.`, r`Set the discriminant of $x^{2} - 5x - k = 0$ equal to zero and solve.`],
        correctAnswer: 3,
        explanation: r`The slider confirms roughly where tangency happens, and the discriminant gives it exactly: $25 + 4k = 0$, so $k = -6.25$. The discriminant must come from the combined equation $x^{2} - 5x - k = 0$, not from the parabola alone, which does not contain $k$. A slider reading or a zoomed-out picture is only an estimate.`,
      },
    ],
  },
  [r`$|A| = r|B|$ with the variable inside both absolute values, such as $|x - 3| = 2|x + 3|$`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $|x + 9| = 2|x|$, what is the sum of the possible values of $x$?`,
        options: [r`$9$`, r`$-3$`, r`$6$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Same signs: $x + 9 = 2x$ gives $x = 9$, and $|18| = 2|9|$ checks. Opposite signs: $x + 9 = -2x$ gives $x = -3$, and $|6| = 2|-3|$ checks. The sum is $9 + (-3) = 6$. The values $9$ and $-3$ each come from one case alone, and $12$ is the distance between the two solutions.`,
      },
      {
        question: r`What is the least value of $x$ that satisfies the equation $|2x - 1| = |x + 4|$?`,
        options: [r`$5$`, r`$-1$`, r`$4$`, r`$-5$`],
        correctAnswer: 1,
        explanation: r`Same signs: $2x - 1 = x + 4$ gives $x = 5$. Opposite signs: $2x - 1 = -(x + 4)$ gives $3x = -3$, so $x = -1$, and $|-3| = |3|$ checks. The least solution is $-1$. The value $5$ is the only solution found if the second case is skipped, $4$ is the sum of the two, and $-5$ just negates the first solution.`,
      },
      {
        question: r`What is the sum of all solutions of the equation $|x - 15| = 4|x|$?`,
        options: [r`$-2$`, r`$-5$`, r`$3$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`Same signs: $x - 15 = 4x$ gives $x = -5$, and $|-20| = 4|-5|$ checks. Opposite signs: $x - 15 = -4x$ gives $x = 3$, and $|-12| = 4|3|$ checks. The sum is $-2$. The values $-5$ and $3$ each stop after one case, and $8$ is the distance between the two solutions.`,
      },
      {
        question: r`On a number line, a point at $x$ is exactly twice as far from $12$ as it is from $0$, so $|x - 12| = 2|x|$. There are two such points. How many units apart are they?`,
        options: [r`$-8$`, r`$4$`, r`$16$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Same signs: $x - 12 = 2x$ gives $x = -12$. Opposite signs: $x - 12 = -2x$ gives $x = 4$. Both check ($24 = 2 \cdot 12$ and $8 = 2 \cdot 4$), and the points are $4 - (-12) = 16$ units apart. The value $-8$ is the sum of the solutions, not a distance, $4$ is one solution alone, and $12$ is the other without its sign.`,
      },
      {
        question: r`What number is the sum of the two possible values of $x$ if $|x + 6| = 5|x - 6|$?`,
        options: [r`$9$`, r`$4$`, r`$5$`, r`$13$`],
        correctAnswer: 3,
        explanation: r`Same signs: $x + 6 = 5(x - 6)$ gives $4x = 36$, so $x = 9$, and $|15| = 5|3|$ checks. Opposite signs: $x + 6 = -5(x - 6)$ gives $6x = 24$, so $x = 4$, and $|10| = 5|-2|$ checks. The sum is $13$. The values $9$ and $4$ each stop after one case, and $5$ is the distance between them.`,
      },
      {
        question: r`Which number satisfies $|x - 4| = |x + 10|$?`,
        options: [r`$3$`, r`$-3$`, r`$7$`, r`$-7$`],
        correctAnswer: 1,
        explanation: r`Same signs: $x - 4 = x + 10$ has no solution. Opposite signs: $x - 4 = -(x + 10)$ gives $2x = -6$, so $x = -3$, and $|-7| = |7|$ checks. The value $3$ loses the sign, and $7$ and $-7$ are the values inside the absolute values at the solution, not the solution itself.`,
      },
    ],
  },
  [r`$|ax + b| = k + c$ has exactly ONE solution, where $k$ is an unknown constant`]: {
    kind: 'calc',
    more: [
      {
        question: r`There is exactly one number $x$ for which $|2x + 10| = 7 - c$, where $c$ is a constant. What is the value of $cx$?`,
        options: [r`$7$`, r`$-5$`, r`$-35$`, r`$35$`],
        correctAnswer: 2,
        explanation: r`One solution forces $7 - c = 0$, so $c = 7$. Then $2x + 10 = 0$ gives $x = -5$, and $cx = 7(-5) = -35$. The values $7$ and $-5$ are the two steps on the way, and $35$ comes from solving $2x + 10 = 0$ as $x = 5$.`,
      },
      {
        question: r`No real number $x$ makes $|4x - 8|$ equal to $k - 3$. Which inequality describes every such constant $k$?`,
        options: [r`$k > 3$`, r`$k = 3$`, r`$k < -3$`, r`$k < 3$`],
        correctAnswer: 3,
        explanation: r`An absolute value is never negative, so there is no solution exactly when $k - 3 < 0$, which is $k < 3$. At $k = 3$ the right side is $0$ and there is one solution, $x = 2$. For $k > 3$ there are two solutions, and $k < -3$ puts the wrong sign on the $3$ and misses values such as $k = 0$.`,
      },
      {
        question: r`Only one number $x$ satisfies $|x + 6| = 2k - 8$, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$4$`, r`$8$`, r`$-6$`, r`$-4$`],
        correctAnswer: 0,
        explanation: r`One solution forces the right side to be $0$, so $2k - 8 = 0$ and $k = 4$. The value $8$ forgets to divide by $2$. The value $-6$ is the solution $x$, not the constant, and $-4$ comes from a sign slip in $2k = 8$.`,
      },
      {
        question: r`The equation $|5x - 20| = k^{2} - 9$ is true for only one number $x$, and $k$ is positive. What is the value of $kx$?`,
        options: [r`$3$`, r`$12$`, r`$4$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`One solution forces $k^{2} - 9 = 0$, and the positive value is $k = 3$. Then $5x - 20 = 0$ gives $x = 4$, and $kx = 12$. The values $3$ and $4$ are the two steps on the way, and $7$ adds them where the question asks for their product.`,
      },
      {
        question: r`The equation $|2x - 14| = 3 - k$, where $k$ is an integer constant, has exactly two solutions. What is the greatest possible value of $k$?`,
        options: [r`$3$`, r`$4$`, r`$7$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Two solutions need a positive right side, so $3 - k > 0$ and $k < 3$; the greatest integer is $2$. At $k = 3$ the right side is $0$ and there is exactly one solution. At $k = 4$ the right side is negative and there is none, and $7$ is the value of $x$ that makes the inside zero.`,
      },
      {
        question: r`If $|6x + 3| = c + 10$ has a single solution, where $c$ is a constant, what is the product of $c$ and that solution?`,
        options: [r`$5$`, r`$-10$`, r`$-0.5$`, r`$-5$`],
        correctAnswer: 0,
        explanation: r`One solution forces $c + 10 = 0$, so $c = -10$. Then $6x + 3 = 0$ gives $x = -0.5$, and $cx = (-10)(-0.5) = 5$. The values $-10$ and $-0.5$ are the two steps on the way, and $-5$ loses the sign of the product of two negatives.`,
      },
    ],
  },
  [r`A variable is confined by $|x - c| \le r$, and the question asks for the range of a linear function of $x$`]: {
    kind: 'calc',
    more: [
      {
        question: r`A runner's average speed $s$, in meters per minute, satisfies $|s - 50| \le 10$. A coach rates the run with $T = 100 - 1.5s$. Which inequality gives every possible value of $T$?`,
        options: [r`$40 \le T \le 60$`, r`$10 \le T \le 40$`, r`$60 \le T \le 90$`, r`$15 \le T \le 35$`],
        correctAnswer: 1,
        explanation: r`The speed satisfies $40 \le s \le 60$. $T$ decreases as $s$ increases, so the least value is $100 - 1.5(60) = 10$ and the greatest is $100 - 1.5(40) = 40$. $40 \le T \le 60$ is the range of $s$, $60 \le T \le 90$ computes $1.5s$ without subtracting from $100$, and $15 \le T \le 35$ keeps the $10$ around the center value $25$.`,
      },
      {
        question: r`The width $w$ of a frame, in inches, satisfies $|w - 12| \le 3$. The frame's price in dollars is $P = 4w - 6$. What is the greatest possible price, in dollars?`,
        options: [r`$15$`, r`$60$`, r`$54$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`The width satisfies $9 \le w \le 15$, and $P$ increases with $w$, so the greatest price is $4(15) - 6 = 54$. The value $15$ is the greatest width, never converted. The value $60$ drops the $-6$, and $30$ is the least price, from $w = 9$.`,
      },
      {
        question: r`The depth $d$ of a dive, in meters, satisfies $|d - 30| \le 5$. The air left in the tank, in units, is $R = 200 - 4d$. What is the least possible value of $R$?`,
        options: [r`$60$`, r`$100$`, r`$80$`, r`$140$`],
        correctAnswer: 0,
        explanation: r`The depth satisfies $25 \le d \le 35$. $R$ decreases as $d$ increases, so the least value comes from the greatest depth: $200 - 4(35) = 60$. The value $100$ comes from $d = 25$ and is the greatest value. The value $80$ uses the center $30$, and $140$ is $4(35)$ without subtracting from $200$.`,
      },
      {
        question: r`A number $x$ satisfies $|x - 7| \le 2$, and $y = 5x + 1$. What is the width of the interval of possible values of $y$?`,
        options: [r`$4$`, r`$10$`, r`$20$`, r`$21$`],
        correctAnswer: 2,
        explanation: r`Here $5 \le x \le 9$, so $y$ runs from $5(5) + 1 = 26$ to $5(9) + 1 = 46$, a width of $20$. The value $4$ is the width of the interval for $x$, never converted. The value $10$ converts only the half-width $2$, and $21$ adds the $+1$ to the width, although it shifts both endpoints equally.`,
      },
      {
        question: r`A delivery fee in dollars is $F = 2d + 6$, where $d$ is the distance in miles. Every fee a shop charges satisfies $40 \le F \le 60$. Which inequality describes every distance $d$ the shop delivers?`,
        options: [r`$|d - 50| \le 10$`, r`$|d - 22| \le 10$`, r`$|d - 25| \le 5$`, r`$|d - 22| \le 5$`],
        correctAnswer: 3,
        explanation: r`Convert both endpoints back: $2d + 6 = 40$ gives $d = 17$ and $2d + 6 = 60$ gives $d = 27$, so $17 \le d \le 27$, which is $|d - 22| \le 5$. $|d - 50| \le 10$ describes the fees, not the distances. $|d - 22| \le 10$ keeps the fee half-width, and $|d - 25| \le 5$ forgets to subtract the $6$.`,
      },
      {
        question: r`The mass $m$ of a parcel, in kilograms, satisfies $|m - 8| \le 2$. The shipping cost in dollars is $C = 12 + 0.5m$. Which inequality gives every possible cost?`,
        options: [r`$6 \le C \le 10$`, r`$15 \le C \le 17$`, r`$3 \le C \le 5$`, r`$14 \le C \le 18$`],
        correctAnswer: 1,
        explanation: r`The mass satisfies $6 \le m \le 10$, so the costs run from $12 + 0.5(6) = 15$ to $12 + 0.5(10) = 17$. $6 \le C \le 10$ is the range of $m$, never converted. $3 \le C \le 5$ leaves off the $12$, and $14 \le C \le 18$ keeps the half-width $2$ around the center cost $16$ instead of scaling it.`,
      },
    ],
  },
  [r`Absolute-value inequality where you divide by a negative coefficient`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the greatest integer $x$ that satisfies $-3|x + 2| > -18$?`,
        options: [r`$3$`, r`$4$`, r`$6$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Dividing by $-3$ flips the sign: $|x + 2| < 6$, so $-8 < x < 4$, and the greatest integer is $3$. The value $4$ is the endpoint, which the strict inequality excludes. The value $6$ is the half-width, and $7$ comes from centering the interval at $2$ instead of $-2$.`,
      },
      {
        question: r`A lamp's brightness rating is $B = 70 - 2|x - 20|$, where $x$ is the dial setting. A room is bright enough when $B \ge 52$. What is the length of the interval of settings that are bright enough?`,
        options: [r`$9$`, r`$29$`, r`$18$`, r`$19$`],
        correctAnswer: 2,
        explanation: r`From $70 - 2|x - 20| \ge 52$, $-2|x - 20| \ge -18$, and dividing by $-2$ flips the sign: $|x - 20| \le 9$, so $11 \le x \le 29$, a length of $18$. The value $9$ is the half-width, $29$ is the right endpoint, and $19$ is the number of integer settings, not the length.`,
      },
      {
        question: r`What is the least value of $x$ that satisfies $50 - 10|x - 7| \ge 20$?`,
        options: [r`$3$`, r`$10$`, r`$7$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Subtracting $50$ gives $-10|x - 7| \ge -30$, and dividing by $-10$ flips the sign: $|x - 7| \le 3$, so $4 \le x \le 10$ and the least value is $4$. The value $3$ is the half-width, $10$ is the greatest value, and $7$ is the center of the interval.`,
      },
      {
        question: r`A student rewrites $-2|x - 5| \ge -14$ as $|x - 5| \ge 7$. What is the correct solution set of $-2|x - 5| \ge -14$?`,
        options: [r`$x \le -2$ or $x \ge 12$`, r`$-2 \le x \le 12$`, r`$-7 \le x \le 7$`, r`$2 \le x \le 12$`],
        correctAnswer: 1,
        explanation: r`Dividing by $-2$ must flip the sign, so the correct step is $|x - 5| \le 7$, which gives $-2 \le x \le 12$. The student's unflipped version leads to the outside, $x \le -2$ or $x \ge 12$. $-7 \le x \le 7$ never adds the $5$ back, and $2 \le x \le 12$ has a sign error at the left endpoint.`,
      },
      {
        question: r`Which inequality is equivalent to $40 - 8|p - 3| > 16$?`,
        options: [r`$|p - 3| > 3$`, r`$|p - 3| < 7$`, r`$|p - 3| > 7$`, r`$|p - 3| < 3$`],
        correctAnswer: 3,
        explanation: r`Subtracting $40$ gives $-8|p - 3| > -24$, and dividing by $-8$ flips the sign: $|p - 3| < 3$. Keeping the direction gives $|p - 3| > 3$. The versions with $7$ come from adding $40$ and $16$ to get $56$ before dividing by $8$.`,
      },
      {
        question: r`A stand's daily profit, in dollars, is $P = 300 - 15|n - 40|$, where $n$ is the number of trays prepared. What is the greatest value of $n$ for which the profit is at least $210$ dollars?`,
        options: [r`$34$`, r`$46$`, r`$6$`, r`$54$`],
        correctAnswer: 1,
        explanation: r`From $300 - 15|n - 40| \ge 210$, $-15|n - 40| \ge -90$, and dividing by $-15$ flips the sign: $|n - 40| \le 6$, so $34 \le n \le 46$ and the greatest value is $46$. The value $34$ is the least value, $6$ is the half-width, and $54$ divides $210$ by $15$ to get a half-width of $14$.`,
      },
    ],
  },
  [r`$|x - c| \leq r$: which number is the answer — 4 candidates in the choices`]: {
    kind: 'calc',
    more: [
      {
        question: r`What is the length of the interval of values of $x$ that satisfy $|x - 25| \le 7$?`,
        options: [r`$14$`, r`$7$`, r`$15$`, r`$32$`],
        correctAnswer: 0,
        explanation: r`The inequality gives $18 \le x \le 32$, so the length is $32 - 18 = 14$. The value $7$ is the half-width, $15$ is the number of integers in the interval, and $32$ is the right endpoint.`,
      },
      {
        question: r`What is the least value of $x$ that satisfies $|x + 3| \le 5$?`,
        options: [r`$-5$`, r`$2$`, r`$-8$`, r`$-2$`],
        correctAnswer: 2,
        explanation: r`The inequality gives $-5 \le x + 3 \le 5$, so $-8 \le x \le 2$ and the least value is $-8$. The value $-5$ is the lower bound for $x + 3$, before the $3$ is subtracted. The value $2$ is the greatest value, and $-2$ comes from centering the interval at $3$ instead of $-3$.`,
      },
      {
        question: r`A machined pin is accepted when its diameter $d$, in millimeters, satisfies $|d - 50| \le 6$. What is the greatest accepted diameter, in millimeters?`,
        options: [r`$44$`, r`$56$`, r`$12$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`The inequality gives $44 \le d \le 56$, so the greatest accepted diameter is $56$. The value $44$ is the least accepted diameter, $12$ is the width of the accepted interval, and $13$ is the number of whole-millimeter diameters inside it.`,
      },
      {
        question: r`How many integers $x$ satisfy $|2x - 10| \le 6$?`,
        options: [r`$6$`, r`$13$`, r`$3$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`Unwrap and divide: $4 \le 2x \le 16$, so $2 \le x \le 8$, and the integers $2$ through $8$ number $7$. The value $6$ is the length of the interval, $13$ counts the integer values of $2x$ from $4$ to $16$ without dividing by $2$, and $3$ is the half-width for $x$.`,
      },
      {
        question: r`The interval $12 \le x \le 34$ is written in the form $|x - c| \le r$. What is the value of $r$?`,
        options: [r`$11$`, r`$22$`, r`$23$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The center is $c = \frac{12 + 34}{2} = 23$ and the half-width is $r = \frac{34 - 12}{2} = 11$. The value $22$ is the full length of the interval, $23$ is the center $c$ (and also the number of integers in the interval), and $12$ is the left endpoint.`,
      },
      {
        question: r`How many integers $x$ satisfy $|x - 4| < 3$?`,
        options: [r`$7$`, r`$6$`, r`$5$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The strict inequality gives $1 < x < 7$, so the integers are $2$ through $6$, which is $5$ of them. Counting $7$ includes the endpoints $1$ and $7$, which the strict sign excludes. The value $6$ is the length of the interval and $3$ is the half-width.`,
      },
    ],
  },
  [r`Counting integers in a closed interval $[a, b]$`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many integers $n$ satisfy $5 < n < 20$?`,
        options: [r`$15$`, r`$14$`, r`$16$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`The strict signs leave the integers $6$ through $19$, and $19 - 6 + 1 = 14$. The value $15$ is $20 - 5$, the subtraction with no adjustment. The value $16$ counts $5$ and $20$ as well, and $13$ is $19 - 6$ without the $+1$.`,
      },
      {
        question: r`How many integers $n$ satisfy $-6 \le n \le 9$?`,
        options: [r`$16$`, r`$15$`, r`$14$`, r`$3$`],
        correctAnswer: 0,
        explanation: r`The count is $9 - (-6) + 1 = 16$. The value $15$ is $9 - (-6)$ without the $+1$, which is the length of the interval. The value $14$ leaves out both endpoints, and $3$ comes from computing $9 - 6$.`,
      },
      {
        question: r`A student starts reading at the top of page $48$ and stops at the bottom of page $103$. How many pages does the student read?`,
        options: [r`$55$`, r`$54$`, r`$56$`, r`$151$`],
        correctAnswer: 2,
        explanation: r`Pages $48$ through $103$ are all read, so the count is $103 - 48 + 1 = 56$. The value $55$ is $103 - 48$, which leaves out one of the end pages. The value $54$ leaves out both end pages, and $151$ adds the page numbers.`,
      },
      {
        question: r`How many integers $n$ satisfy $12 < n \le 30$?`,
        options: [r`$19$`, r`$17$`, r`$42$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`The integers are $13$ through $30$, and $30 - 13 + 1 = 18$. The value $19$ counts $12$, which the strict sign excludes. The value $17$ is $30 - 13$ without the $+1$, and $42$ adds the two bounds.`,
      },
      {
        question: r`A list of consecutive integers starts at $25$ and contains exactly $40$ integers. What is the last integer in the list?`,
        options: [r`$65$`, r`$64$`, r`$63$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`If the last integer is $b$, then $b - 25 + 1 = 40$, so $b = 64$. The value $65$ is $25 + 40$, which would make a list of $41$ integers. The value $63$ subtracts the $1$ twice, and $15$ is $40 - 25$.`,
      },
      {
        question: r`How many integers $x$ satisfy $2.5 \le x \le 11.2$?`,
        options: [r`$9$`, r`$8$`, r`$10$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`First shrink to the integers inside: $3$ through $11$. Then $11 - 3 + 1 = 9$. The value $8$ is $11 - 3$ without the $+1$. The value $10$ starts the count at $2$, which is below $2.5$, and $11$ is just the last integer in the interval.`,
      },
    ],
  },
  [r`Items come off a line in sequence, the $n$th measuring a linear expression in $n$, and one is rejected when $|\text{value} - \text{target}| > \text{tolerance}$: how many of the first $N$ are rejected?`]: {
    kind: 'calc',
    more: [
      {
        question: r`As a blade wears, the $n$th board it cuts is $w = 90 - 0.5n$ millimeters wide. A board is rejected if $|w - 80| > 4$. Of the first $50$ boards, how many are rejected?`,
        options: [r`$17$`, r`$22$`, r`$33$`, r`$34$`],
        correctAnswer: 2,
        explanation: r`A board is kept when $76 \le w \le 84$. $90 - 0.5n \le 84$ gives $n \ge 12$, and $90 - 0.5n \ge 76$ gives $n \le 28$, so boards $12$ through $28$ are kept: $17$ boards, and $50 - 17 = 33$ are rejected. The value $17$ is the kept count, $22$ counts only boards $29$ through $50$, and $34$ counts the kept boards as $16$.`,
      },
      {
        question: r`The $n$th wire drawn from a spool is $L = 30 + 0.1n$ centimeters long. A wire is acceptable if $|L - 34| \le 1.5$. Of the first $80$ wires, how many are acceptable?`,
        options: [r`$30$`, r`$49$`, r`$55$`, r`$31$`],
        correctAnswer: 3,
        explanation: r`Acceptable means $32.5 \le L \le 35.5$, so $0.1n \ge 2.5$ and $0.1n \le 5.5$, which is $25 \le n \le 55$. That is $55 - 25 + 1 = 31$ wires. The value $30$ forgets the $+1$, $49$ is the number that are not acceptable, and $55$ is the number of the last acceptable wire.`,
      },
      {
        question: r`An oven is heating up: the $n$th tray baked in it reaches $T = 20 + 2n$ degrees. A tray is discarded if $|T - 60| > 15$. Of the first $40$ trays, how many are discarded?`,
        options: [r`$15$`, r`$13$`, r`$25$`, r`$26$`],
        correctAnswer: 2,
        explanation: r`A tray is kept when $45 \le T \le 75$, so $12.5 \le n \le 27.5$, which means trays $13$ through $27$: $27 - 13 + 1 = 15$ kept, and $40 - 15 = 25$ discarded. The value $15$ is the kept count, $13$ counts only trays $28$ through $40$, and $26$ counts the kept trays as $14$.`,
      },
      {
        question: r`A tank is losing pressure: at the $n$th reading the pressure is $p = 100 - 2n$ units. A reading is flagged if $|p - 70| > 10$. Of the first $30$ readings, how many are flagged?`,
        options: [r`$19$`, r`$11$`, r`$10$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`A reading is not flagged when $60 \le p \le 80$. $100 - 2n \le 80$ gives $n \ge 10$, and $100 - 2n \ge 60$ gives $n \le 20$, so readings $10$ through $20$ pass: $11$ of them, and $30 - 11 = 19$ are flagged. The value $11$ is the count that pass, $10$ counts only readings $21$ through $30$, and $20$ counts the passing readings as $10$.`,
      },
      {
        question: r`The $n$th rod from a press is $v = 12 + 0.25n$ centimeters long. A rod is rejected if $|v - 20| > 2$. Of the first $30$ rods, how many are rejected?`,
        options: [r`$7$`, r`$23$`, r`$13$`, r`$24$`],
        correctAnswer: 1,
        explanation: r`A rod is kept when $18 \le v \le 22$, so $0.25n \ge 6$ and $0.25n \le 10$, which is $24 \le n \le 40$. Only rods $24$ through $30$ are among the first $30$, so $7$ are kept and $30 - 7 = 23$ are rejected. The value $7$ is the kept count, $13$ subtracts all $17$ rods from $24$ through $40$, and $24$ counts the kept rods as $6$.`,
      },
      {
        question: r`A candle burns down between checks: at the $n$th check its height is $h = 18 - 0.2n$ centimeters. A check is logged as out of range if $|h - 9| > 2.4$. Of the first $70$ checks, how many are out of range?`,
        options: [r`$25$`, r`$13$`, r`$46$`, r`$45$`],
        correctAnswer: 3,
        explanation: r`In range means $6.6 \le h \le 11.4$. $18 - 0.2n \le 11.4$ gives $n \ge 33$, and $18 - 0.2n \ge 6.6$ gives $n \le 57$, so checks $33$ through $57$ are in range: $25$ of them, and $70 - 25 = 45$ are not. The value $25$ is the in-range count, $13$ counts only checks $58$ through $70$, and $46$ counts the in-range checks as $24$.`,
      },
    ],
  },
  [r`"Each hour or part of an hour" versus "each full hour", with a maximum or minimum charge`]: {
    kind: 'calc',
    more: [
      {
        question: r`A library charges a late fee of $4$ dollars for each FULL day a laptop is overdue, up to a maximum fee of $30$ dollars. One laptop is returned $6.8$ days late and another $9.5$ days late. What is the total of the two fees, in dollars?`,
        options: [r`$58$`, r`$60$`, r`$54$`, r`$64$`],
        correctAnswer: 2,
        explanation: r`Full days round down: $6.8$ days is $6$ full days, a fee of $24$, and $9.5$ days is $9$ full days, a fee of $36$ that is capped at $30$. The total is $54$. The value $58$ rounds $6.8$ up to $7$ days, $60$ ignores the cap, and $64$ does both.`,
      },
      {
        question: r`A tool rental costs $12$ dollars for the first day or part of a day and $7$ dollars for each additional day or part of a day. A customer keeps a tool for $4.1$ days. What is the charge, in dollars?`,
        options: [r`$40$`, r`$33$`, r`$33.70$`, r`$47$`],
        correctAnswer: 0,
        explanation: r`After the first day there are $3.1$ additional days, and "or part of a day" rounds that up to $4$: $12 + 4(7) = 40$. The value $33$ rounds the $3.1$ down to $3$, and $33.70$ charges for exactly $3.1$ days with no rounding. The value $47$ charges $5$ additional days, which bills the first day twice.`,
      },
      {
        question: r`A rental shop refunds a deposit of $60$ dollars reduced by $8$ dollars for each FULL hour that the equipment is late, and the refund is never less than $0$ dollars. One customer is $2.9$ hours late and another is $8.1$ hours late. What is the total refunded, in dollars?`,
        options: [r`$40$`, r`$44$`, r`$36$`, r`$32$`],
        correctAnswer: 1,
        explanation: r`Full hours round down: $2.9$ hours is $2$ full hours, so $60 - 16 = 44$. For $8.1$ hours, $8$ full hours gives $60 - 64$, which is negative, so that refund is $0$. The total is $44$. The value $40$ keeps the $-4$, $36$ rounds $2.9$ up to $3$ hours, and $32$ makes both mistakes.`,
      },
      {
        question: r`A tow yard charges $5$ dollars for the first $10$ minutes or part of $10$ minutes and $2$ dollars for each additional $10$ minutes or part of $10$ minutes. A driver was charged $13$ dollars. Which of these could be the number of minutes the car was held?`,
        options: [r`$38$`, r`$52$`, r`$40$`, r`$47$`],
        correctAnswer: 3,
        explanation: r`The $8$ dollars beyond the first $5$ means $4$ additional periods, so the additional time is more than $30$ and at most $40$ minutes, and the total is more than $40$ and at most $50$ minutes. Only $47$ fits. A stay of $38$ or exactly $40$ minutes has $3$ additional periods and costs $11$ dollars, and $52$ minutes has $5$ and costs $15$.`,
      },
      {
        question: r`A storage unit costs $25$ dollars for each month or part of a month, with a minimum charge of $60$ dollars per rental. One customer rents a unit for $1.3$ months and another for $3.5$ months. What is the total charge, in dollars?`,
        options: [r`$150$`, r`$160$`, r`$135$`, r`$120$`],
        correctAnswer: 1,
        explanation: r`For $1.3$ months, $2$ months are billed: $50$, raised to the minimum of $60$. For $3.5$ months, $4$ months are billed: $100$. The total is $160$. The value $150$ ignores the minimum, $135$ rounds both stays down to $1$ and $3$ months, and $120$ bills exactly $4.8$ months with no rounding.`,
      },
      {
        question: r`A store gives $3$ reward points for each FULL $10$ dollars in a purchase. A shopper makes two separate purchases, one of $47$ dollars and one of $85$ dollars. How many points does the shopper earn in total?`,
        options: [r`$39$`, r`$42$`, r`$36$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Each purchase is rounded down on its own: $47$ dollars has $4$ full tens and $85$ dollars has $8$, so the points are $3(4 + 8) = 36$. The value $39$ combines the purchases into $132$ dollars first, which has $13$ full tens. The value $42$ rounds both up, and $12$ is the number of full tens, not the points.`,
      },
    ],
  },
  [r`Two-rate (tiered) bill: you know the total and need the quantity`]: {
    kind: 'calc',
    more: [
      {
        question: r`A van rental costs $0.40$ dollars per mile for the first $100$ miles and $0.25$ dollars per mile beyond $100$ miles, with no other fees. A trip cost $70$ dollars. How many miles was the trip?`,
        options: [r`$220$`, r`$120$`, r`$175$`, r`$280$`],
        correctAnswer: 0,
        explanation: r`The first $100$ miles cost $40$ dollars. The other $30$ dollars at $0.25$ per mile is $120$ miles beyond, so the trip was $220$ miles. The value $120$ leaves out the first $100$ miles. The value $175$ bills all $70$ dollars at $0.40$, and $280$ bills all of it at $0.25$.`,
      },
      {
        question: r`A theater sells group tickets at $8$ dollars each for the first $15$ tickets and $5$ dollars each beyond $15$. A group paid $80$ dollars. How many tickets did the group buy?`,
        options: [r`$16$`, r`$7$`, r`$15$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Exactly $15$ tickets would cost $120$ dollars, which is more than the group paid, so the group never reached the second rate: $80 \div 8 = 10$ tickets. The value $16$ bills everything at $5$ dollars. The value $7$ subtracts $120$ anyway and takes $8$ tickets off the $15$, and $15$ is only the point where the rate changes.`,
      },
      {
        question: r`A plumber bills $45$ dollars per hour for the first $6$ hours of a job and $30$ dollars per hour after that. One job cost $510$ dollars. If every hour had been billed at $45$ dollars, how many dollars more would the job have cost?`,
        options: [r`$630$`, r`$120$`, r`$240$`, r`$270$`],
        correctAnswer: 1,
        explanation: r`The first $6$ hours cost $270$ dollars, and the other $240$ dollars at $30$ per hour is $8$ more hours. Each of those $8$ hours would cost $15$ dollars more at the flat rate, so the job would cost $120$ dollars more. The value $630$ is the whole flat-rate bill, $240$ is the cost of the later hours, and $270$ is the cost of the first $6$.`,
      },
      {
        question: r`A water company charges $4$ dollars per unit for the first $8$ units used in a month and $6$ dollars per unit beyond $8$. One month, Home A used exactly $5$ units, and Home B's bill was $36$ dollars higher than Home A's. How many units did Home B use?`,
        options: [r`$12$`, r`$4$`, r`$14$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`Home A paid $5(4) = 20$ dollars, so Home B paid $56$. Exactly $8$ units cost $32$, and the other $24$ dollars at $6$ per unit is $4$ units beyond, so $12$ units in all. The value $4$ leaves out the first $8$ units. The value $14$ bills all $56$ dollars at $4$, and $9$ divides only the $36$ dollar difference by $4$.`,
      },
      {
        question: r`A worker earns $18$ dollars per hour for the first $40$ hours in a week and $27$ dollars per hour for each hour beyond $40$. One week the worker earned $882$ dollars. How many hours did the worker work that week?`,
        options: [r`$6$`, r`$49$`, r`$46$`, r`$34$`],
        correctAnswer: 2,
        explanation: r`The first $40$ hours pay $720$ dollars. The other $162$ dollars at $27$ per hour is $6$ hours beyond, so $46$ hours in all. The value $6$ leaves out the first $40$ hours. The value $49$ divides all $882$ dollars by $18$, and $34$ subtracts the $6$ extra hours from $40$ instead of adding them.`,
      },
      {
        question: r`A print shop charges a $50$ dollar setup fee plus $2$ dollars per shirt for the first $30$ shirts and a lower price per shirt beyond $30$. An order of $70$ shirts cost $170$ dollars. What is the lower price per shirt, in dollars?`,
        options: [r`$1.71$`, r`$2.43$`, r`$2.00$`, r`$1.50$`],
        correctAnswer: 3,
        explanation: r`Exactly $30$ shirts cost $50 + 60 = 110$ dollars. The other $60$ dollars covers the $40$ shirts beyond $30$, so the lower price is $60 \div 40 = 1.50$. About $1.71$ spreads the $120$ dollars above the fee over all $70$ shirts, about $2.43$ divides the whole bill by $70$, and $2.00$ divides the $60$ dollars by $30$ shirts.`,
      },
    ],
  },
}
