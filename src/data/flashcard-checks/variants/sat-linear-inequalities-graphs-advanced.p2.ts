import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-inequalities-graphs-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`$13.2 < n \le 30.8$: how many whole numbers $n$ are possible?`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many integers $x$ satisfy $-3.5 < x \le 6$?`,
        options: [r`$9$`, r`$10$`, r`$11$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`The lower end moves inward to $-3$ and the upper end, $6$, is included, so the integers run from $-3$ through $6$: $6 - (-3) + 1 = 10$. $9$ leaves out the $+1$. $11$ also counts $-4$, which is below $-3.5$, and $6$ is the greatest value, not the count.`,
      },
      {
        question: r`How many integers $n$ satisfy $5 < 2n + 1 < 21$?`,
        options: [r`$8$`, r`$7$`, r`$9$`, r`$6$`],
        correctAnswer: 1,
        explanation: r`Subtracting $1$ and dividing by $2$ gives $2 < n < 10$. Both ends are strict and land on whole numbers, so both are excluded, and $n$ runs from $3$ through $9$: $9 - 3 + 1 = 7$. $8$ is $10 - 2$, $9$ counts both excluded ends, and $6$ is $9 - 3$ without the $+1$.`,
      },
      {
        question: r`A whole number $n$ satisfies $17.1 \le n < 25$. What is the sum of the least and greatest possible values of $n$?`,
        options: [r`$41$`, r`$43$`, r`$7$`, r`$42$`],
        correctAnswer: 3,
        explanation: r`The lower end moves inward to $18$, and the strict upper end excludes $25$, so the greatest value is $24$. The sum is $18 + 24 = 42$. $41$ uses $17$, which is below $17.1$. $43$ uses $25$, which the strict limit excludes, and $7$ is the number of values, not the sum.`,
      },
      {
        question: r`A lot charges a 6-dollar entry fee plus 4 dollars per hour, for a whole number of hours $h$. A driver's total must be more than 30 dollars and no more than 66 dollars. How many values of $h$ are possible?`,
        options: [r`$9$`, r`$8$`, r`$10$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`The condition $30 < 4h + 6 \le 66$ gives $6 < h \le 15$. The strict end excludes $6$ and the inclusive end keeps $15$, so $h$ runs from $7$ through $15$: $15 - 7 + 1 = 9$. $8$ leaves out the $+1$, $10$ also counts $6$, which gives exactly 30 dollars, and $15$ is the greatest value.`,
      },
      {
        question: r`The lockers numbered $37$ through $85$, including both of those lockers, are repainted. How many lockers are repainted?`,
        options: [r`$49$`, r`$48$`, r`$50$`, r`$85$`],
        correctAnswer: 0,
        explanation: r`The whole numbers from $37$ through $85$ number $85 - 37 + 1 = 49$. $48$ is the difference alone, which leaves out one end. $50$ adds $1$ twice, and $85$ counts every locker from $1$ as if the list did not start at $37$.`,
      },
      {
        question: r`A stack of $n$ tiles, each $3$ centimeters thick, must be taller than $40$ centimeters and shorter than $100$ centimeters. How many values of $n$ are possible?`,
        options: [r`$19$`, r`$21$`, r`$33$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`The condition $40 < 3n < 100$ gives $13.33 < n < 33.33$, so $n$ runs from $14$ through $33$, which is $33 - 14 + 1 = 20$ values. $19$ leaves out the $+1$. $21$ also counts $13$, a stack only $39$ centimeters tall, and $33$ is the greatest value, not the count.`,
      },
    ],
  },
  [r`A quantity that DECREASES must stay between two limits: which limit gives the least time?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A battery starts at $90$ percent and loses $4$ percent each hour. A test runs while the charge is at least $20$ percent and at most $50$ percent. What is the greatest whole number of hours after the start at which the test can still be running?`,
        options: [r`$18$`, r`$10$`, r`$17$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`The lower limit gives the greatest time: $90 - 4t \ge 20$ means $4t \le 70$, so $t \le 17.5$ and the greatest whole number is $17$. $18$ rounds up, when the charge is only $18$ percent. $10$ is the least time, which comes from the upper limit, and $12$ divides $50$ by $4$ without subtracting from $90$.`,
      },
      {
        question: r`A balloon at $1{,}000$ meters descends $60$ meters each minute. It records data while its height is at least $400$ meters and at most $700$ meters. For how many whole-number values of $t$, the minutes of descent, is it recording?`,
        options: [r`$5$`, r`$10$`, r`$6$`, r`$4$`],
        correctAnswer: 2,
        explanation: r`The condition $400 \le 1{,}000 - 60t \le 700$ gives $300 \le 60t \le 600$, so $5 \le t \le 10$, and the whole numbers from $5$ through $10$ number $6$. $5$ is $10 - 5$ without the $+1$. $10$ is the greatest time, not the count, and $4$ leaves out both ends, which the inclusive limits keep.`,
      },
      {
        question: r`A pond is $80$ centimeters deep and its depth drops $3$ centimeters each day. A pump may run while the depth is at least $35$ centimeters and no more than $60$ centimeters. What is the least whole number of days after which the pump may run?`,
        options: [r`$6$`, r`$15$`, r`$12$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`The upper limit gives the least time: $80 - 3t \le 60$ means $3t \ge 20$, so $t \ge 6.67$ and the least whole number is $7$ (depth $59$ centimeters). $6$ rounds down, when the depth is still $62$ centimeters. $15$ is the greatest number of days, and $12$ divides $35$ by $3$ without subtracting from $80$.`,
      },
      {
        question: r`What is the least integer $t$ that satisfies $20 \le 110 - 6t \le 50$?`,
        options: [r`$10$`, r`$15$`, r`$4$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`Subtracting $110$ gives $-90 \le -6t \le -60$, and dividing by $-6$ reverses both signs: $10 \le t \le 15$, so the least integer is $10$. $15$ is the greatest, which comes from the lower limit $20$. $4$ and $9$ divide $20$ and $50$ by $6$ without subtracting from $110$.`,
      },
      {
        question: r`A gift card holds 200 dollars, and 9 dollars are spent from it each day. A bonus applies on any day when the balance is at least 50 dollars and at most 120 dollars. What is the least whole number of days of spending after which the bonus applies?`,
        options: [r`$9$`, r`$8$`, r`$16$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`The upper limit gives the least time: $200 - 9t \le 120$ means $9t \ge 80$, so $t \ge 8.89$ and the least whole number is $9$ (balance 119 dollars). $8$ rounds down, when the balance is still 128 dollars. $16$ is the greatest number of days, and $6$ divides 50 by $9$ without subtracting from 200.`,
      },
      {
        question: r`An oven at $450$ degrees cools by $20$ degrees each minute after it is switched off. A dish may stay inside while the oven is at least $180$ degrees and no more than $300$ degrees. What is the greatest whole number of minutes after switch-off at which the dish may still be inside?`,
        options: [r`$14$`, r`$8$`, r`$13$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`The lower limit gives the greatest time: $450 - 20t \ge 180$ means $20t \le 270$, so $t \le 13.5$ and the greatest whole number is $13$. $14$ rounds up, when the oven is only $170$ degrees. $8$ is the least time, which comes from the upper limit, and $15$ divides $300$ by $20$ without subtracting from $450$.`,
      },
    ],
  },
  [r`Point $(5, b)$ in a system of two inequalities: greatest or least integer $b$`]: {
    kind: 'calc',
    more: [
      {
        question: r`A graphing calculator shades the overlap of $y > \frac{1}{2}x - 3$ and $y \ge -2x + 9$. The point $(4, b)$ satisfies both inequalities, and $b$ is an integer. What is the least value $b$ can have?`,
        options: [r`$1$`, r`$0$`, r`$-1$`, r`$2$`],
        correctAnswer: 0,
        explanation: r`Substituting $x = 4$ gives $b > -1$ and $b \ge 1$. The stricter bound is $b \ge 1$, which includes its boundary, so the least integer is $1$. $0$ is the least integer for the first inequality alone, $-1$ is that inequality's excluded boundary, and $2$ treats $\ge$ as strict.`,
      },
      {
        question: r`Both $y > 2x + 3$ and $y \le -4x + 2$ are true at the point $(-1, b)$, where $b$ is an integer. What is the sum of every number that $b$ can be?`,
        options: [r`$21$`, r`$14$`, r`$5$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`Substituting $x = -1$ gives $b > 1$ and $b \le 6$, so $b$ can be $2$, $3$, $4$, $5$ or $6$, and the sum is $20$. $21$ also adds $1$, which the strict inequality excludes. $14$ leaves out $6$, which $\le$ allows, and $5$ is the number of values, not their sum.`,
      },
      {
        question: r`On the vertical line $x = 6$, the point $(6, b)$ satisfies both $y \ge \frac{1}{3}x - 4$ and $y < -\frac{1}{2}x + 5$. How many different integers can $b$ be?`,
        options: [r`$5$`, r`$4$`, r`$3$`, r`$1$`],
        correctAnswer: 1,
        explanation: r`Substituting $x = 6$ gives $b \ge -2$ and $b < 2$, so $b$ can be $-2$, $-1$, $0$ or $1$: four values. $5$ also counts $2$, which the strict inequality excludes. $3$ leaves out $-2$, which $\ge$ allows, and $1$ is the greatest value, not the count.`,
      },
      {
        question: r`A point at height $y = 3$, written $(a, 3)$, satisfies both $y < 2x - 5$ and $y \le x - 4$. If $a$ is an integer, what is the least value $a$ can have?`,
        options: [r`$5$`, r`$4$`, r`$7$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`Substituting $y = 3$ gives $3 < 2a - 5$, so $a > 4$, and $3 \le a - 4$, so $a \ge 7$. The stricter bound is $a \ge 7$, which includes $7$. $5$ is the least integer for the first inequality alone, $4$ is that inequality's excluded boundary, and $8$ treats $\le$ as strict.`,
      },
      {
        question: r`Both $y \le -2x + 9$ and $y < -x + 3$ hold at the point $(a, -1)$, and $a$ is an integer. What is the greatest number that $a$ can be?`,
        options: [r`$4$`, r`$3$`, r`$5$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`Substituting $y = -1$ gives $-1 \le -2a + 9$, so $2a \le 10$ and $a \le 5$, and $-1 < -a + 3$, so $a < 4$. The stricter bound is $a < 4$, so the greatest integer is $3$. $4$ is the excluded boundary, $5$ uses the first inequality alone, and $10$ is the unfinished step $2a \le 10$.`,
      },
      {
        question: r`The point $(2, b)$ is a solution to the system $y > 3x - 4$ and $y \le -x + 9$. Which inequality gives all possible values of $b$?`,
        options: [r`$2 \le b < 7$`, r`$2 < b \le 7$`, r`$2 < b \le 11$`, r`$-2 < b \le 7$`],
        correctAnswer: 1,
        explanation: r`Substituting $x = 2$ gives $b > 3(2) - 4 = 2$ and $b \le -2 + 9 = 7$, so $2 < b \le 7$. The version $2 \le b < 7$ moves the strict sign to the wrong end. The upper bound $11$ comes from $2 + 9$, a sign slip, and the lower bound $-2$ comes from $2 - 4$, which drops the coefficient $3$.`,
      },
    ],
  },
  [r`Strict vs non-strict boundary on 'which pair is a solution'`]: {
    kind: 'concept',
    more: [
      {
        question: r`The lines $y = x + 2$ and $y = -x + 6$ cross at the point $(2, 4)$. For which system is $(2, 4)$ a solution?`,
        options: [r`$y < x + 2$ and $y \ge -x + 6$`, r`$y \le x + 2$ and $y > -x + 6$`, r`$y \le x + 2$ and $y \ge -x + 6$`, r`$y < x + 2$ and $y > -x + 6$`],
        correctAnswer: 2,
        explanation: r`At $(2, 4)$ both sides are equal in each inequality, so the point is a solution only when neither inequality is strict: $4 \le 4$ and $4 \ge 4$ are both true. Each of the other systems has at least one strict symbol, and $4 < 4$ or $4 > 4$ is false.`,
      },
      {
        question: r`In the system $y \ge 2x - 3$ and $y < x + 3$, the point $(4, 5)$ lies exactly on the first boundary line. Is $(4, 5)$ a solution to the system?`,
        options: [r`Yes: $\ge$ accepts equality, and $5 < 7$ is true`, r`No: a point on a boundary line is never a solution`, r`No: $\ge$ accepts equality, but $5 < 7$ is false`, r`Yes: a point on a boundary line is always a solution`],
        correctAnswer: 0,
        explanation: r`The first inequality gives $5 \ge 5$, which is true because $\ge$ includes its boundary, and the second gives $5 < 4 + 3 = 7$, which is true. A boundary point is a solution when the symbol is $\ge$ or $\le$ and is not when the symbol is strict, so neither the claim that it never works nor the claim that it always works is right.`,
      },
    ],
  },
  [r`Graph described in words: solid or dashed line, shaded above or below`]: {
    kind: 'concept',
    more: [
      {
        question: r`The inequality $3x - 2y > 6$ is graphed in the $xy$-plane. Which describes the graph?`,
        options: [r`a dashed line, shaded on the side that holds the origin`, r`a solid line, shaded on the side away from the origin`, r`a dashed line, shaded on the side away from the origin`, r`a solid line, shaded on the side that holds the origin`],
        correctAnswer: 2,
        explanation: r`The symbol $>$ is strict, so the boundary is dashed. Testing $(0, 0)$ gives $0 > 6$, which is false, so the origin is not in the shaded region and the shading is on the other side. The solid-line answers would need $\ge$, and shading the origin's side would need the test point to make the inequality true.`,
      },
      {
        question: r`A graph shows the dashed line $x + y = 3$ with shading on one side, and the point $(0, 0)$ is inside the shaded region. Which inequality does the graph show?`,
        options: [r`$x + y > 3$`, r`$x + y < 3$`, r`$x + y \le 3$`, r`$x + y \ge 3$`],
        correctAnswer: 1,
        explanation: r`A dashed line means the symbol is strict. The origin is shaded, and $0 + 0 = 0$ is less than $3$, so the inequality is $x + y < 3$. The version with $>$ would shade the side away from the origin, and the versions with $\le$ and $\ge$ would be drawn with a solid line.`,
      },
    ],
  },
  [r`Translate words to a system — where the wrong options differ`]: {
    kind: 'concept',
    more: [
      {
        question: r`A trip uses $v$ vans that seat $8$ people each and $b$ buses that seat $40$ people each. It must seat at least $200$ people with at most $9$ vehicles. A student writes $8v + 40b \ge 200$ and $v + b \ge 9$. What is the mistake?`,
        options: [r`The vehicle line should be $v + b \le 9$`, r`The seating line should be $8v + 40b \le 200$`, r`The seating line should be $40v + 8b \ge 200$`, r`The vehicle line should be $8v + 40b \le 9$`],
        correctAnswer: 0,
        explanation: r`At most $9$ vehicles is a limit from above, so the line is $v + b \le 9$, and the student turned it into a minimum. The seating line is already right: at least $200$ people gives $\ge$, with $8$ on the vans and $40$ on the buses. Putting the seat counts into the vehicle line mixes two different conditions.`,
      },
      {
        question: r`In a system written for a bake sale, $c$ is the number of cakes, and one line of the system is $c \le 10$. Which phrase does that line translate?`,
        options: [r`no fewer than 10 cakes`, r`no more than 10 cakes`, r`more than 10 cakes`, r`fewer than 10 cakes`],
        correctAnswer: 1,
        explanation: r`The symbol $\le$ allows $10$ and everything below it, which is no more than $10$. No fewer than $10$ is $c \ge 10$, a minimum in place of a limit. More than $10$ is $c > 10$, and fewer than $10$ is $c < 10$, which would not allow exactly $10$ cakes.`,
      },
    ],
  },
  [r`'At least three times as many small boxes, $s$, as large boxes, $l$': which inequality?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A theater requires that the number of adult tickets in an order, $a$, be at most $5$ times the number of child tickets, $c$. An order has $4$ child tickets. Which number of adult tickets is NOT allowed?`,
        options: [r`$20$`, r`$5$`, r`$1$`, r`$21$`],
        correctAnswer: 3,
        explanation: r`The rule is $a \le 5c$, and with $c = 4$ it reads $a \le 20$, so $21$ adult tickets break it. $20$ is allowed because at most includes equality. $5$ and $1$ are well under the limit; they would look too small only under the misplaced version $5a \ge c$ or a reversed sign.`,
      },
      {
        question: r`A manager wants at least $3$ times as many small boxes, $s$, as large boxes, $l$, but writes $3s \ge l$. For $12$ large boxes, what is the fewest small boxes the written inequality allows, and what does the rule actually need?`,
        options: [r`It allows 4, but the rule needs 36`, r`It allows 36, but the rule needs 4`, r`It allows 9, but the rule needs 15`, r`It allows 15, but the rule needs 36`],
        correctAnswer: 0,
        explanation: r`With $l = 12$, the written $3s \ge 12$ gives $s \ge 4$, while the rule is $s \ge 3l = 36$. The multiplier was put on the wrong group. The answer that swaps $4$ and $36$ reverses the two inequalities, and $9$ and $15$ come from subtracting or adding $3$ in place of multiplying.`,
      },
    ],
  },
  [r`Last check before answering a constraint problem: what does the final sentence ask for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Correct work on a problem shows that a whole number $n$ must satisfy $4 \le n \le 11$. The last sentence asks how many values of $n$ are possible. What is the answer?`,
        options: [r`$7$`, r`$11$`, r`$15$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The question asks for a count, and the whole numbers from $4$ through $11$ number $11 - 4 + 1 = 8$. $7$ leaves out the $+1$. $11$ is the greatest value and $15$ is the sum of the least and greatest values, which answer different questions.`,
      },
      {
        question: r`A shop will build exactly $5$ chairs, and correct work shows that it can then build at most $9$ tables. The last sentence asks for the greatest total number of pieces of furniture. What is the answer?`,
        options: [r`$9$`, r`$5$`, r`$4$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`The question asks for the total, so the fixed $5$ chairs are added to the $9$ tables: $14$ pieces. $9$ is the number of tables alone, the value the working produces. $5$ is the number of chairs, and $4$ subtracts the two counts in place of adding them.`,
      },
    ],
  },
  [r`Desmos exploit for inequality systems`]: {
    kind: 'concept',
    more: [
      {
        question: r`A system of two inequalities is graphed, and a question asks for the integer values of $b$ for which $(4, b)$ is a solution. Which line should be added to the graph to read off the answer?`,
        options: [r`the horizontal line $y = 4$`, r`the vertical line $x = 4$`, r`the slanted line $y = 4x$`, r`the vertical line $x = b$`],
        correctAnswer: 1,
        explanation: r`Every point $(4, b)$ has $x$-coordinate $4$, so these points make up the vertical line $x = 4$, and the part of it inside the overlap shows the allowed values of $b$. The line $y = 4$ fixes the wrong coordinate, $y = 4x$ is not the set of points with $x = 4$, and $x = b$ cannot be graphed without knowing $b$.`,
      },
      {
        question: r`On a graph of a system, the line $x = 2$ passes through the overlap of the shadings from $y = -1.5$ up to $y = 3$. The lower end is on a dashed boundary and the upper end is on a solid boundary. For the point $(2, b)$, what are the least and greatest integer values of $b$?`,
        options: [r`least $-2$, greatest $3$`, r`least $-1$, greatest $2$`, r`least $-1$, greatest $3$`, r`least $-2$, greatest $2$`],
        correctAnswer: 2,
        explanation: r`The integers on the segment above $-1.5$ start at $-1$, and the top end, $3$, lies on a solid boundary, which is included. So $b$ runs from $-1$ through $3$. $-2$ is below the segment, and stopping at $2$ treats the solid boundary as if it were excluded.`,
      },
    ],
  },
}
