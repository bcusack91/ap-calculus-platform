import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-inequalities-graphs-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Minimum purchase requirement plus overall budget`]: {
    question: r`A coach buys cones at 3 dollars each and jerseys at 22 dollars each. The coach must buy at least $20$ cones and can spend no more than 400 dollars. What is the greatest number of jerseys the coach can buy?`,
    options: [r`$16$`, r`$15$`, r`$17$`, r`$18$`],
    correctAnswer: 1,
    explanation: r`The $20$ cones cost 60 dollars, which leaves 340 dollars, and $340 \div 22 \approx 15.5$, so $15$ jerseys. $16$ rounds up and brings the total to 412 dollars. $18$ divides the whole 400 dollars by $22$, and $17$ subtracts the number of cones, $20$, in place of their cost.`,
  },
  [r`Budget division gives 22.67 — how many can you buy?`]: {
    question: r`A garage charges 7 dollars per day, and a driver has 100 dollars for parking. Since $100 \div 7 \approx 14.29$, what is the greatest number of whole days the driver can pay for, and what is left?`,
    options: [r`14 days, with 2 dollars left over`, r`15 days, with 5 dollars left over`, r`14 days, with 9 dollars left over`, r`15 days, with 2 dollars left over`],
    correctAnswer: 0,
    explanation: r`A budget rounds down: $14$ days cost $14(7) = 98$ dollars, leaving 2 dollars, which cannot pay for another day. $15$ days would cost 105 dollars, which is 5 dollars more than the driver has, so neither answer with $15$ days works. The answer with 9 dollars left subtracts 91 dollars, the cost of only $13$ days.`,
  },
  [r`A stated cap ('at most 30 deliveries') in a time problem`]: {
    question: r`A dental office is open for $6$ hours, which includes a $45$-minute lunch when no patients are seen. Each cleaning takes $40$ minutes, and the office schedules no more than $10$ cleanings a day. What is the greatest number of cleanings in one day?`,
    options: [r`$8$`, r`$9$`, r`$7$`, r`$10$`],
    correctAnswer: 2,
    explanation: r`Working time is $360 - 45 = 315$ minutes, and $315 \div 40 \approx 7.9$, so $7$ cleanings fit, which is under the limit of $10$. $8$ rounds up and would need $320$ minutes. $9$ divides all $360$ minutes by $40$, and $10$ is the stated limit, which the clock does not allow.`,
  },
  [r`Two resources both limit production (boards AND bolts)`]: {
    question: r`Each gift basket needs $5$ apples and $2$ jars of jam. A shop has $143$ apples and $50$ jars of jam. What is the greatest number of baskets it can make?`,
    options: [r`$28$`, r`$25$`, r`$29$`, r`$27$`],
    correctAnswer: 1,
    explanation: r`Apples allow $143 \div 5 = 28.6$, so $28$ baskets, and jam allows $50 \div 2 = 25$. Both must hold, so the smaller limit, $25$, is the answer. $28$ uses the apples alone, $29$ also rounds $28.6$ up, and $27$ pools the $193$ items and divides by the $7$ items in a basket.`,
  },
  [r`A problem gives both a minimum and a maximum. Which one decides the GREATEST amount still allowed?`]: {
    question: r`A scholarship requires at least $12$ credits in each of three terms and allows no more than $40$ credits for the year. A student took $14$ and $13$ credits in the first two terms. What is the greatest number of credits the student can take in the third term?`,
    options: [r`$13$`, r`$12$`, r`$16$`, r`$26$`],
    correctAnswer: 0,
    explanation: r`Only the yearly maximum limits the greatest value: $40 - 14 - 13 = 13$ credits, which also meets the minimum of $12$. $12$ is the least the student may take, the other end of the range. $16$ subtracts the two minimums, $24$, in place of the credits actually taken, and $26$ subtracts only the first term.`,
  },
  [r`One quantity is fixed and a goal must be reached: least number of the other item`]: {
    question: r`A band sells posters for 6 dollars and albums for 14 dollars. It has $80$ items in all and must raise at least 760 dollars. If it sells exactly $30$ posters, what is the least number of albums it must sell?`,
    options: [r`$41$`, r`$50$`, r`$55$`, r`$42$`],
    correctAnswer: 3,
    explanation: r`The posters supply $30(6) = 180$ dollars, so the albums must supply 580 dollars, and $580 \div 14 \approx 41.4$, which rounds up to $42$. That makes $72$ items, within the $80$ available. $41$ rounds down and raises only 754 dollars. $50$ is $80 - 30$, the most albums available, and $55$ divides the whole goal by $14$.`,
  },
  [r`Requirement division gives 6.08 hours needed — how many must you work?`]: {
    question: r`A worker is paid 17 dollars per hour, works whole hours only, and needs at least 400 dollars. Since $400 \div 17 \approx 23.53$, what is the least number of hours, and how much does it earn?`,
    options: [r`24 hours, which earns 408 dollars`, r`23 hours, which earns 391 dollars`, r`24 hours, which earns 400 dollars`, r`23 hours, which earns 400 dollars`],
    correctAnswer: 0,
    explanation: r`A requirement rounds up: $24(17) = 408$ dollars, which reaches the goal. $23$ hours earns $23(17) = 391$ dollars, which is 9 dollars short, so it is not enough. The two answers that mention exactly 400 dollars cannot be right, because no whole number of hours at 17 dollars gives 400.`,
  },
  [r`Exactly 40 rentals in a day, two prices, an earnings goal: least number at the higher price`]: {
    question: r`A shop rents exactly $30$ kayaks in a day. A single kayak rents for 18 dollars and a tandem kayak for 32 dollars. The shop needs at least 700 dollars for the day. What is the least number of tandem kayaks it must rent?`,
    options: [r`$11$`, r`$18$`, r`$12$`, r`$22$`],
    correctAnswer: 2,
    explanation: r`With $t$ tandems the shop collects $32t + 18(30 - t) = 14t + 540$, and $14t + 540 \ge 700$ gives $t \ge 11.4$, so $t = 12$. $11$ rounds down and collects only 694 dollars. $18$ is the number of single kayaks, and $22$ divides 700 by $32$ as if the single kayaks brought in nothing.`,
  },
  [r`Fixed total: the swap shortcut`]: {
    question: r`A café seats guests at exactly $20$ tables. A small table brings in 30 dollars and a large table brings in 50 dollars. If all $20$ were small tables, the café would be 170 dollars short of its goal. What is the least number of large tables that reaches the goal?`,
    options: [r`$8$`, r`$4$`, r`$6$`, r`$9$`],
    correctAnswer: 3,
    explanation: r`Each small table swapped for a large one adds $50 - 30 = 20$ dollars, and $170 \div 20 = 8.5$, so $9$ swaps are needed. $8$ rounds down and leaves the café 10 dollars short. $4$ divides the shortfall by $50$ and $6$ divides it by $30$, but a swap adds only the difference of the two rates.`,
  },
  [r`Least score needed when one item counts several times in the average`]: {
    question: r`A student's three test scores are $78$, $85$ and $92$. The final exam counts twice, so the course average is the total divided by $5$. What is the least whole-number final exam score that gives an average of at least $86$?`,
    options: [r`$87$`, r`$89$`, r`$86$`, r`$88$`],
    correctAnswer: 3,
    explanation: r`The condition is $\frac{255 + 2f}{5} \ge 86$, so $255 + 2f \ge 430$ and $f \ge 87.5$, which rounds up to $88$. $87$ rounds down and gives an average of $85.8$. $89$ counts the final once, from $\frac{255 + f}{4} \ge 86$, and $86$ is the target average itself.`,
  },
  [r`$13.2 < n \le 30.8$: how many whole numbers $n$ are possible?`]: {
    question: r`A rope is cut into $n$ pieces that are each $6$ feet long. The total length used must be at least $50$ feet and less than $120$ feet. How many values of $n$ are possible?`,
    options: [r`$10$`, r`$12$`, r`$11$`, r`$19$`],
    correctAnswer: 2,
    explanation: r`The condition $50 \le 6n < 120$ gives $8.33 \le n < 20$, so $n$ runs from $9$ through $19$, which is $19 - 9 + 1 = 11$ values. $10$ is $19 - 9$ without the $+1$. $12$ also counts $20$, which the strict limit excludes, and $19$ is the greatest value, not the count.`,
  },
  [r`A quantity that DECREASES must stay between two limits: which limit gives the least time?`]: {
    question: r`A tank holds $500$ liters and drains at $35$ liters per minute. A sample can be taken while the tank holds at least $100$ liters and no more than $250$ liters. What is the least whole number of minutes of draining after which a sample can be taken?`,
    options: [r`$7$`, r`$11$`, r`$3$`, r`$8$`],
    correctAnswer: 3,
    explanation: r`The upper limit gives the least time: $500 - 35t \le 250$ means $35t \ge 250$, so $t \ge 7.14$ and the least whole number is $8$ (the tank then holds $220$ liters). $7$ rounds down, when the tank still holds $255$ liters. $11$ is the greatest whole number of minutes, and $3$ divides $100$ by $35$ without subtracting from $500$.`,
  },
  [r`Point $(5, b)$ in a system of two inequalities: greatest or least integer $b$`]: {
    question: r`In the $xy$-plane, the point $(2, b)$ lies inside the region described by both $y \le 3x + 1$ and $y < -x + 8$. If $b$ is an integer, what is the greatest value $b$ can have?`,
    options: [r`$6$`, r`$5$`, r`$7$`, r`$9$`],
    correctAnswer: 1,
    explanation: r`Substituting $x = 2$ gives $b \le 7$ and $b < 6$. The stricter bound is $b < 6$, and it is strict, so the greatest integer is $5$. $6$ is that excluded boundary value. $7$ uses the first inequality alone, and $9$ comes from $b < 2 + 8$, a sign slip on $-x$.`,
  },
  [r`Strict vs non-strict boundary on 'which pair is a solution'`]: {
    question: r`A test question lists four ordered pairs and the two conditions $y < 2x + 1$ and $y \ge -x + 4$. Which of the pairs satisfies both conditions?`,
    options: [r`$(1, 3)$`, r`$(3, 1)$`, r`$(2, 5)$`, r`$(1, 2)$`],
    correctAnswer: 1,
    explanation: r`For $(3, 1)$: $1 < 7$ is true and $1 \ge 1$ is true, because $\ge$ accepts equality. $(1, 3)$ is where the two boundary lines cross, and it fails because $3 < 3$ is false. $(2, 5)$ also lands on the strict boundary, since $5 < 5$ is false, and $(1, 2)$ fails the second inequality because $2 \ge 3$ is false.`,
  },
  [r`Graph described in words: solid or dashed line, shaded above or below`]: {
    question: r`In the $xy$-plane, a solid line passes through $(0, -2)$ and $(3, 4)$, and the region below the line is shaded. Which inequality does the graph show?`,
    options: [r`$y \le 2x - 2$`, r`$y < 2x - 2$`, r`$y \ge 2x - 2$`, r`$y \le \frac{1}{2}x - 2$`],
    correctAnswer: 0,
    explanation: r`The slope is $\frac{4 - (-2)}{3 - 0} = 2$ and the $y$-intercept is $-2$, so the boundary is $y = 2x - 2$. A solid line includes the boundary and shading below means less, which gives $y \le 2x - 2$. The strict version describes a dashed line, $\ge$ describes shading above, and the slope $\frac{1}{2}$ divides run by rise.`,
  },
  [r`Translate words to a system — where the wrong options differ`]: {
    question: r`A trail mix uses $p$ pounds of peanuts at 4 dollars per pound and $r$ pounds of raisins at 6 dollars per pound. The mix must weigh at least $20$ pounds and cost no more than 100 dollars. Which system represents these conditions?`,
    options: [r`$p + r \ge 20$ and $4p + 6r \le 100$`, r`$p + r \le 20$ and $4p + 6r \ge 100$`, r`$p + r \ge 20$ and $6p + 4r \le 100$`, r`$p + r \ge 20$ and $4p + 6r \ge 100$`],
    correctAnswer: 0,
    explanation: r`Weight is $p + r$, and at least $20$ gives $\ge 20$. Cost is $4p + 6r$, and no more than 100 gives $\le 100$. The system with both symbols reversed flips each condition, the one with $6p + 4r$ gives each ingredient the other's price, and the one with two $\ge$ signs turns the spending limit into a minimum.`,
  },
  [r`'At least three times as many small boxes, $s$, as large boxes, $l$': which inequality?`]: {
    question: r`A recipe must use at least twice as many cups of flour, $f$, as cups of sugar, $g$. Which inequality represents this rule?`,
    options: [r`$2f \ge g$`, r`$f \le 2g$`, r`$f \ge 2g$`, r`$2f \le g$`],
    correctAnswer: 2,
    explanation: r`Flour is the quantity being described, so it stands alone, and the multiplier goes on the smaller amount, sugar: $f \ge 2g$. With $5$ cups of sugar this demands at least $10$ cups of flour, as the rule says. $2f \ge g$ would allow $3$ cups of flour for $5$ of sugar, and the versions with $\le$ reverse at least.`,
  },
  [r`Last check before answering a constraint problem: what does the final sentence ask for?`]: {
    question: r`A bakery sells exactly $20$ pies, each either fruit or cream. Correct work shows that it must sell at least $6.4$ fruit pies to meet its goal. The question asks for the greatest number of cream pies it can sell. What is the answer?`,
    options: [r`$7$`, r`$13$`, r`$14$`, r`$6$`],
    correctAnswer: 1,
    explanation: r`At least $6.4$ fruit pies rounds up to $7$, and the question asks for the other quantity: $20 - 7 = 13$ cream pies. $7$ is the least number of fruit pies, the value found on the way. $14$ pairs with $6$ fruit pies, which misses the goal, and $6$ rounds the fruit pies down.`,
  },
  [r`Desmos exploit for inequality systems`]: {
    question: r`A student graphs both inequalities of a system in a graphing calculator. Both inequalities are strict, and the student then plots the four answer-choice points. Which point is the solution?`,
    options: [r`the point inside only one of the two shaded regions`, r`the point where the two boundary lines cross each other`, r`the point inside the region where both shadings overlap`, r`the point that lies on a dashed edge of the overlap`],
    correctAnswer: 2,
    explanation: r`A solution must satisfy both inequalities, so it lies where the two shadings overlap. A point in only one shaded region fails the other inequality. With strict inequalities the boundaries are dashed and excluded, so a point on an edge, including the point where the lines cross, is not a solution.`,
  },
}
