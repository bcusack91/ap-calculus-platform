import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-inequalities`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`How do you solve an absolute value equation $|ax + b| = c$?`]: {
    question: r`The equation $|4x + 2| = 18$ has two solutions. What is the lesser of the two solutions?`,
    options: [r`$x = -4$`, r`$x = -5$`, r`$x = 4$`, r`$x = 5$`],
    correctAnswer: 1,
    explanation: r`Split into two cases: $4x + 2 = 18$ gives $x = 4$, and $4x + 2 = -18$ gives $4x = -20$, so $x = -5$, which is the lesser one. $x = -4$ comes from just negating the first solution instead of solving the second case. $x = 4$ is the greater solution, and $x = 5$ comes from adding $2$ to $18$ instead of subtracting it.`,
  },
  [r`When graphing an inequality, when do you use a solid line vs. a dashed line?`]: {
    question: r`The system $2x + y \le 8$ and $x - y > 1$ is graphed in the $xy$-plane. How are the two boundary lines $2x + y = 8$ and $x - y = 1$ drawn?`,
    options: [
      r`$2x + y = 8$ is solid and $x - y = 1$ is dashed`,
      r`$2x + y = 8$ is dashed and $x - y = 1$ is solid`,
      r`$2x + y = 8$ is solid and $x - y = 1$ is solid`,
      r`$2x + y = 8$ is dashed and $x - y = 1$ is dashed`,
    ],
    correctAnswer: 0,
    explanation: r`The sign $\le$ includes its boundary, so $2x + y = 8$ is solid. The sign $>$ is strict and leaves its boundary out, so $x - y = 1$ is dashed. The reversed choice swaps the two rules, and the choices that draw both lines the same way ignore that the two signs are of different types.`,
  },
  [r`How do you determine which side of the line to shade?`]: {
    question: r`To graph $5x - 4y < 3$, a student draws the dashed boundary line and then uses the test point $(2, 1)$, where $x = 2$ and $y = 1$. Which conclusion is correct?`,
    options: [
      r`$6 < 3$ is false, so shade the side with $(2, 1)$`,
      r`$-3 < 3$ is true, so shade the side with $(2, 1)$`,
      r`$6 < 3$ is false, so shade the side without $(2, 1)$`,
      r`$-3 < 3$ is true, so shade the side without $(2, 1)$`,
    ],
    correctAnswer: 2,
    explanation: r`Substituting gives $5(2) - 4(1) = 6$, and $6 < 3$ is false, so the test point is not a solution and the other side of the line is shaded. Shading the side with $(2, 1)$ after a false result reverses the rule. The value $-3$ comes from swapping the coordinates, $5(1) - 4(2)$, and a true result would never mean shading the side away from the test point.`,
  },
  [r`Where does the solution to a system of inequalities exist on a graph?`]: {
    question: r`The system $y \ge 2x + 1$ and $y < -x + 4$ is graphed. Region A is shaded for the first inequality only, region B for the second only, region C for both, and region D for neither. Where is the point $(1, 5)$, and is it a solution of the system?`,
    options: [
      r`Region C, so it is a solution of the system`,
      r`Region A, so it is a solution of the system`,
      r`Region B, so it is not a solution of the system`,
      r`Region A, so it is not a solution of the system`,
    ],
    correctAnswer: 3,
    explanation: r`At $(1, 5)$ the first inequality reads $5 \ge 3$, which is true, and the second reads $5 < 3$, which is false. The point is shaded for the first inequality only, so it is in region A, and a point must satisfy every inequality to be a solution. Calling a region A point a solution accepts one shading as enough. Region C would need $5 < 3$ to be true, and region B has the two results the wrong way round.`,
  },
  [r`In an SAT word problem with two constraints, where do you look for the greatest or least possible value?`]: {
    question: r`A baker makes $x$ trays of muffins and $y$ trays of scones, where $x$ and $y$ are whole numbers. The trays must satisfy $x + y \le 12$ and $y \le 2x$. What is the greatest possible value of $y$?`,
    options: [r`$12$`, r`$8$`, r`$6$`, r`$4$`],
    correctAnswer: 1,
    explanation: r`The greatest $y$ is at the corner where the boundary lines cross: substituting $y = 2x$ into $x + y = 12$ gives $3x = 12$, so $x = 4$ and $y = 8$. A value of $9$ or more would need $x \ge 5$, which breaks $x + y \le 12$. $12$ uses only the first constraint with $x = 0$, which breaks $y \le 2x$. $4$ is the value of $x$ at the corner, and $6$ comes from splitting the $12$ trays evenly.`,
  },
  [r`What translates to "no fewer than 10" in math?`]: {
    question: r`A workshop will run only if it has no fewer than $15$ participants. So far $9$ people have signed up, and $n$ more people sign up later. Which inequality must be true for the workshop to run?`,
    options: [r`$9 + n > 15$`, r`$9 + n \le 15$`, r`$9 + n \ge 15$`, r`$9 + n < 15$`],
    correctAnswer: 2,
    explanation: r`"No fewer than $15$" means at least $15$, so the total $9 + n$ must be greater than or equal to $15$. The strict sign $>$ wrongly rules out exactly $15$ participants. The signs $\le$ and $<$ read "fewer" as a direction and describe groups that are too small or only just big enough.`,
  },
  [r`How do you graph $-3 < x \leq 5$ on a number line?`]: {
    question: r`A number line shows an open circle at $-4$, a closed circle at $2$, and shading on the part of the line between the two circles. Which inequality does the graph show?`,
    options: [r`$-4 < x \le 2$`, r`$-4 \le x < 2$`, r`$-4 \le x \le 2$`, r`$-4 < x < 2$`],
    correctAnswer: 0,
    explanation: r`An open circle means the endpoint is left out, so $-4$ takes the strict sign $<$. A closed circle means the endpoint is included, so $2$ takes $\le$. The choice with $-4 \le x < 2$ swaps the meanings of the circles, and the other two treat both circles as the same type.`,
  },
  [r`What does "at most" mean in an inequality?`]: {
    question: r`A playlist can be at most $60$ minutes long. It starts with an $8$-minute introduction, followed by $s$ songs that are each $4$ minutes long. Which inequality describes the possible values of $s$?`,
    options: [r`$8 + 4s < 60$`, r`$8 + 4s \ge 60$`, r`$8s + 4 \le 60$`, r`$8 + 4s \le 60$`],
    correctAnswer: 3,
    explanation: r`The total length is $8 + 4s$ minutes, and "at most $60$" means less than or equal to $60$, so $8 + 4s \le 60$. The strict sign $<$ wrongly rules out a playlist of exactly $60$ minutes. The sign $\ge$ describes "at least", and $8s + 4$ attaches the number of songs to the introduction instead of to the $4$ minutes per song.`,
  },
  [r`What happens to an inequality when you multiply or divide both sides by a negative number?`]: {
    question: r`A student working on $9 - 4x \le 29$ subtracts $9$ from both sides and reaches the step $-4x \le 20$. What does the final step give?`,
    options: [r`$x \le -5$`, r`$x \le 5$`, r`$x \ge -5$`, r`$x \ge 5$`],
    correctAnswer: 2,
    explanation: r`Subtracting $9$ gives $-4x \le 20$, and dividing by $-4$ flips the sign, so $x \ge -5$. Checking $x = 0$ gives $9 \le 29$, which is true, as it should be. $x \le -5$ forgets to flip the sign, and the choices with $5$ lose the negative when $20$ is divided by $-4$.`,
  },
  [r`How do you solve a compound inequality such as $-7 < 3x + 2 \leq 14$?`]: {
    question: r`Which of the following describes all values of $x$ that satisfy $-11 \le 4x - 3 < 9$?`,
    options: [
      r`$-2 < x \le 3$`,
      r`$-2 \le x < 3$`,
      r`$-3.5 \le x < 1.5$`,
      r`$-8 \le x < 12$`,
    ],
    correctAnswer: 1,
    explanation: r`Add $3$ to all three parts to get $-8 \le 4x < 12$, then divide all three parts by $4$ to get $-2 \le x < 3$, with each sign staying where it was. $-2 < x \le 3$ swaps the strict and inclusive signs. $-3.5 \le x < 1.5$ subtracts $3$ instead of adding it, and $-8 \le x < 12$ stops before dividing the outer parts by $4$.`,
  },
  [r`An inequality word problem asks for the greatest (or least) whole number. How do you round?`]: {
    question: r`Buses that each hold $48$ students must carry at least $200$ students, using $n$ buses. Separately, a student with at most $50$ dollars buys $t$ tickets that cost $9$ dollars each. What are the least possible $n$ and the greatest possible $t$?`,
    options: [
      r`$n = 5$ and $t = 5$`,
      r`$n = 4$ and $t = 6$`,
      r`$n = 4$ and $t = 5$`,
      r`$n = 5$ and $t = 6$`,
    ],
    correctAnswer: 0,
    explanation: r`$200 \div 48 \approx 4.17$, and an "at least" problem rounds up: $4$ buses hold only $192$ students, so $n = 5$. $50 \div 9 \approx 5.56$, and an "at most" problem rounds down: $6$ tickets cost $54$ dollars, so $t = 5$. $n = 4$ and $t = 6$ rounds each value to the nearest whole number. The other two choices round both values the same way, both down or both up.`,
  },
  [r`How do you solve $|x - a| < d$ and $|x - a| > d$ (with $d$ positive)?`]: {
    question: r`A sensor accepts a reading $x$ only when $2|x + 1| - 3 > 7$. Which readings does the sensor accept?`,
    options: [
      r`$-6 < x < 4$`,
      r`$x < -4$ or $x > 6$`,
      r`$x < -3$ or $x > 1$`,
      r`$x < -6$ or $x > 4$`,
    ],
    correctAnswer: 3,
    explanation: r`Isolate the absolute value first: $2|x + 1| > 10$, so $|x + 1| > 5$. Greater than means outside, centered at $-1$: $x < -6$ or $x > 4$. $-6 < x < 4$ is the between set that belongs to a less-than inequality. $x < -4$ or $x > 6$ centers the set at $1$ instead of $-1$, and $x < -3$ or $x > 1$ subtracts $3$ from $7$ instead of adding it.`,
  },
  [r`What is the solution of an absolute value inequality whose other side is negative, such as $|x + 3| < -2$ or $|2x - 1| \geq -5$?`]: {
    question: r`For which values of $x$ is the statement $3|x - 4| + 10 \le 4$ true?`,
    options: [
      r`All real numbers $x$`,
      r`No real numbers $x$`,
      r`Only $2 \le x \le 6$`,
      r`Only $x = 2$ or $x = 6$`,
    ],
    correctAnswer: 1,
    explanation: r`Subtracting $10$ and dividing by $3$ gives $|x - 4| \le -2$. An absolute value is never negative, so it can never be less than or equal to $-2$, and no real number works. "All real numbers" is the answer when the absolute value must be greater than a negative number. The choices with $2$ and $6$ drop the negative sign and treat the right side as $2$.`,
  },
  [r`A point with one known coordinate, such as $(4, b)$, lies in the region of a system of inequalities. How do you find the possible values of $b$?`]: {
    question: r`On a coordinate grid, a marker at $(2, b)$ must satisfy both $y \le 3x + 1$ and $y > -x + 4$. Which range gives every value that $b$ can take?`,
    options: [
      r`$2 \le b < 7$`,
      r`$6 < b \le 7$`,
      r`$2 < b \le 7$`,
      r`$2 < b \le 5$`,
    ],
    correctAnswer: 2,
    explanation: r`Substitute $x = 2$ into both inequalities: $b \le 3(2) + 1 = 7$ and $b > -2 + 4 = 2$, so $2 < b \le 7$. $2 \le b < 7$ swaps which endpoint is included. $6 < b \le 7$ loses the negative sign and uses $2 + 4$ for the lower bound, and $2 < b \le 5$ adds $3 + 2$ instead of multiplying $3$ by $2$ for the upper bound.`,
  },
}
