import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-equations-inequalities-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Equation with constant a has NO solution — what two conditions?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equation $\frac{1}{2}(6x + 8) = kx - 2$ cannot be satisfied by any number $x$. What is the constant $k$?`,
        options: [r`$6$`, r`$3$`, r`$4$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Distributing gives $3x + 4 = kx - 2$, so the $x$-coefficients match when $k = 3$, and $4 \ne -2$ leaves no solution. $6$ comes from not distributing the $\frac{1}{2}$, $4$ is the constant on the left, and $-2$ is the constant on the right.`,
      },
      {
        question: r`A student is told that $7x - 3(x - 2) = cx + 1$ has no solution. Which number is the constant $c$?`,
        options: [r`$10$`, r`$7$`, r`$6$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The left side is $7x - 3x + 6 = 4x + 6$, so $c = 4$, and $6 \ne 1$ confirms that nothing works. $10$ adds the $3x$ in place of subtracting it, $7$ ignores the $-3x$, and $6$ is the constant on the left.`,
      },
      {
        question: r`For one number $a$, the two sides of $2(ax + 5) = 18x - 4$ are never equal, whatever $x$ is. What is that number?`,
        options: [r`$9$`, r`$18$`, r`$36$`, r`$-2$`],
        correctAnswer: 0,
        explanation: r`The left side is $2ax + 10$, so the coefficients match when $2a = 18$, which gives $a = 9$, and $10 \ne -4$. $18$ forgets the $2$ in front of the parentheses, $36$ multiplies by it in place of dividing, and $-2$ halves the constant $-4$.`,
      },
      {
        question: r`The lines $y = 4(3x - 2)$ and $y = 2ax + 5$ are parallel in the $xy$-plane, so $4(3x - 2) = 2ax + 5$ has no solution. What is $3a - 1$?`,
        options: [r`$6$`, r`$12$`, r`$17$`, r`$35$`],
        correctAnswer: 2,
        explanation: r`Parallel lines have equal slopes: $12 = 2a$, so $a = 6$ and $3a - 1 = 17$. $6$ is the constant itself, not the expression asked for. $12$ is the slope, and $35$ comes from $a = 12$, which forgets the $2$ in $2ax$.`,
      },
      {
        question: r`Which pair of constants leaves $3(ax - 2) = 12x + b$ with no solution at all?`,
        options: [r`$a = 4$ and $b = 6$`, r`$a = 4$ and $b = -6$`, r`$a = 12$ and $b = 6$`, r`$a = 12$ and $b = -6$`],
        correctAnswer: 0,
        explanation: r`The left side is $3ax - 6$. No solution needs equal coefficients, $3a = 12$ so $a = 4$, and different constants, so $b$ must not be $-6$. With $a = 4$ and $b = -6$ the two sides are identical and every $x$ works. With $a = 12$ the coefficients are $36$ and $12$, which gives exactly one solution.`,
      },
      {
        question: r`No number $x$ makes $9 - 2(5x - 1) = px + 4$ a true statement. What is the constant $p$?`,
        options: [r`$10$`, r`$-2$`, r`$11$`, r`$-10$`],
        correctAnswer: 3,
        explanation: r`The left side is $9 - 10x + 2 = 11 - 10x$, so $p = -10$, and $11 \ne 4$ leaves no solution. $10$ drops the negative sign, $-2$ is the multiplier before it is distributed, and $11$ is the constant on the left.`,
      },
    ],
  },
  [r`Equation 'true for all values of x' — what does it demand?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The two sides of $6x - 2(x - 5) = ax + b$ are equal for every number $x$. What is $b - a$?`,
        options: [r`$-14$`, r`$10$`, r`$6$`, r`$14$`],
        correctAnswer: 2,
        explanation: r`The left side is $6x - 2x + 10 = 4x + 10$, so $a = 4$, $b = 10$ and $b - a = 6$. $14$ is $a + b$ and $10$ is $b$ alone. $-14$ takes $-2(-5)$ as $-10$, which makes $b = -10$.`,
      },
      {
        question: r`In the $xy$-plane, the graphs of $y = a(2x + 3)$ and $y = 8x + b$ are the same line. What is $a + b$?`,
        options: [r`$16$`, r`$4$`, r`$8$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The same line means equal slopes and equal intercepts: $2a = 8$, so $a = 4$, and $b = 3a = 12$. The sum is $16$. $4$ and $12$ are the two constants on their own, and $8$ is $b - a$.`,
      },
      {
        question: r`For constants $a$ and $b$, $\frac{1}{2}(10x - 6) = ax + b$ holds whatever number replaces $x$. What is $a - b$?`,
        options: [r`$-8$`, r`$2$`, r`$5$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`The left side is $5x - 3$, so $a = 5$ and $b = -3$, and $a - b = 5 + 3 = 8$. $2$ is $a + b$, $5$ is $a$ alone, and $-8$ is $b - a$.`,
      },
      {
        question: r`The statement $c(x - 2) + 3x = 9x + d$ is an identity, where $c$ and $d$ are constants. What is $c + d$?`,
        options: [r`$-12$`, r`$-6$`, r`$6$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`The left side is $(c + 3)x - 2c$. Matching coefficients gives $c + 3 = 9$, so $c = 6$, and matching constants gives $d = -12$. Then $c + d = -6$. $6$ and $-12$ are the single constants, and $18$ is $c - d$.`,
      },
      {
        question: r`If $4(x + k) = mx + 20$ for every real number $x$, what is $k + m$?`,
        options: [r`$4$`, r`$5$`, r`$9$`, r`$24$`],
        correctAnswer: 2,
        explanation: r`The left side is $4x + 4k$, so $m = 4$ and $4k = 20$, which gives $k = 5$ and $k + m = 9$. $4$ and $5$ are the single constants. $24$ takes $k$ to be $20$, forgetting that the $4$ multiplies $k$.`,
      },
      {
        question: r`Constants $a$ and $b$ make $7 - 3(x + 2) = ax + b$ hold for all $x$. What is $a + b$?`,
        options: [r`$1$`, r`$-2$`, r`$4$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`The left side is $7 - 3x - 6 = 1 - 3x$, so $a = -3$, $b = 1$ and $a + b = -2$. $1$ is $b$ alone and $4$ is $b - a$. $10$ takes $-3(2)$ as $+6$, which makes $b = 13$.`,
      },
    ],
  },
  [r`Word problem: you solved for $x$ and $x$ is an answer choice`]: {
    kind: 'calc',
    more: [
      {
        question: r`Maya's age is $4$ years more than twice Leo's age, and their ages add up to $43$. How old is Maya?`,
        options: [r`$13$`, r`$17$`, r`$26$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`With Leo's age $x$, $x + 2x + 4 = 43$, so $x = 13$ and Maya is $2(13) + 4 = 30$. $13$ is Leo's age, the value solved for. $26$ leaves out the $4$ more, and $17$ is the difference between the two ages.`,
      },
      {
        question: r`Two numbers add up to $58$, and the larger is $10$ more than the smaller. What is the larger number?`,
        options: [r`$24$`, r`$34$`, r`$29$`, r`$48$`],
        correctAnswer: 1,
        explanation: r`With smaller number $s$, $s + s + 10 = 58$, so $s = 24$ and the larger number is $34$. $24$ is the smaller number, which the equation gives first. $29$ halves $58$ and ignores the gap, and $48$ only subtracts $10$ from the total.`,
      },
      {
        question: r`An adult ticket to a museum costs twice as much as a child ticket. Two adult tickets and three child tickets cost $84$ dollars in all. What does one adult ticket cost?`,
        options: [r`$24$ dollars`, r`$12$ dollars`, r`$36$ dollars`, r`$42$ dollars`],
        correctAnswer: 0,
        explanation: r`With a child ticket at $c$ dollars, $2(2c) + 3c = 84$, so $7c = 84$ and $c = 12$. An adult ticket costs $24$ dollars. $12$ dollars is the child ticket, $36$ dollars is what the three child tickets cost together, and $42$ dollars halves the total.`,
      },
      {
        question: r`A printer ran $15$ more pages on Tuesday than on Monday, and on Wednesday it ran twice as many pages as on Monday. It ran $215$ pages over the three days. How many pages did it run on Wednesday?`,
        options: [r`$50$`, r`$65$`, r`$100$`, r`$115$`],
        correctAnswer: 2,
        explanation: r`With $x$ pages on Monday, $x + (x + 15) + 2x = 215$, so $4x = 200$ and $x = 50$. Wednesday's count is $2(50) = 100$. $50$ is Monday's count, $65$ is Tuesday's, and $115$ is Monday and Tuesday together.`,
      },
      {
        question: r`A repair job takes $40$ hours in all. Sam is paid $15$ dollars per hour and has earned $390$ dollars on the job so far. How many hours of the job are left?`,
        options: [r`$10$`, r`$14$`, r`$26$`, r`$66$`],
        correctAnswer: 1,
        explanation: r`Sam has worked $390 \div 15 = 26$ hours, so $40 - 26 = 14$ hours are left. $26$ is the number of hours already worked, the value the equation gives. $66$ adds the two numbers of hours, and $10$ comes from misdividing $390 \div 15$ as $30$.`,
      },
      {
        question: r`Three consecutive integers add up to $96$. What is the largest of the three?`,
        options: [r`$33$`, r`$31$`, r`$32$`, r`$34$`],
        correctAnswer: 0,
        explanation: r`With smallest integer $n$, $n + (n + 1) + (n + 2) = 96$, so $3n = 93$ and $n = 31$. The largest is $33$. $31$ is the smallest, the value solved for, $32$ is the middle integer ($96 \div 3$), and $34$ is one past the largest.`,
      },
    ],
  },
  [r`'Costs LESS than' break-even trap`]: {
    kind: 'calc',
    more: [
      {
        question: r`Machine P costs $120$ dollars plus $3$ dollars per cartridge. Machine Q costs $60$ dollars plus $8$ dollars per cartridge. What is the least number of cartridges for which the total for machine P is less than the total for machine Q?`,
        options: [r`$13$`, r`$11$`, r`$12$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`$120 + 3n < 60 + 8n$ gives $60 < 5n$, so $n > 12$ and the least whole number is $13$. At $12$ cartridges both totals are $156$ dollars, so P is not yet less. $11$ steps the wrong way from the break-even point, and $15$ divides $120$ by $8$.`,
      },
      {
        question: r`If $x$ is an integer and $3x + 4 < 31$, what is the greatest possible $x$?`,
        options: [r`$9$`, r`$10$`, r`$8$`, r`$11$`],
        correctAnswer: 2,
        explanation: r`$3x < 27$ gives $x < 9$, so the greatest integer is $8$. $9$ is the boundary: it gives $31 < 31$, which is false. $10$ divides $31$ by $3$ without subtracting the $4$, and $11$ adds the $4$ in place of subtracting it.`,
      },
      {
        question: r`Ana has $150$ dollars and saves $10$ dollars a week. Ben has $30$ dollars and saves $25$ dollars a week. After how many whole weeks, at most, does Ben still have less money than Ana?`,
        options: [r`$8$`, r`$9$`, r`$12$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`$30 + 25w < 150 + 10w$ gives $15w < 120$, so $w < 8$ and the last such week is $7$. After $8$ weeks both have $230$ dollars, so Ben no longer has less. $9$ is past the point where Ben moves ahead, and $12$ divides $180$ by $15$, adding the starting amounts.`,
      },
      {
        question: r`A lift sign says the load must be less than $900$ kilograms. Each crate has a mass of $75$ kilograms. What is the greatest number of crates the lift may carry?`,
        options: [r`$10$`, r`$11$`, r`$12$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`$75n < 900$ gives $n < 12$, so the lift may carry $11$ crates. $12$ crates have a mass of exactly $900$ kilograms, which is not less than $900$. $13$ is over the limit, and $10$ steps down further than the sign requires.`,
      },
      {
        question: r`A monthly bus pass costs $52$ dollars, and a single ride costs $4$ dollars. What is the least number of rides in a month for which the pass costs less than paying for single rides?`,
        options: [r`$12$`, r`$13$`, r`$15$`, r`$14$`],
        correctAnswer: 3,
        explanation: r`The pass costs less when $52 < 4n$, so $n > 13$ and the least number is $14$. At $13$ rides the single rides cost exactly $52$ dollars, the same as the pass. $12$ rides cost only $48$ dollars, and $15$ is more rides than needed.`,
      },
      {
        question: r`One candle is $30$ centimeters tall and burns down $1.5$ centimeters per hour. Another is $20$ centimeters tall and burns down $0.5$ centimeters per hour. What is the greatest whole number of hours after which the first candle is still taller than the second?`,
        options: [r`$10$`, r`$11$`, r`$9$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`$30 - 1.5t > 20 - 0.5t$ gives $10 > t$, so the greatest whole number is $9$. After $10$ hours both candles are $15$ centimeters tall, so the first is no longer taller. $11$ is past that point, and $20$ is when the first candle has burned away ($30 \div 1.5$).`,
      },
    ],
  },
  [r`Budget problem division gives 21.94 — which way to round?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A school is taking $250$ students on a trip, and each bus seats $36$ students. What is the least number of buses the school needs?`,
        options: [r`$6$`, r`$7$`, r`$8$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`$250 \div 36 \approx 6.9$, and a minimum rounds up, so $7$ buses are needed. $6$ buses seat only $216$ students. $8$ and $9$ are enough buses but not the least number.`,
      },
      {
        question: r`Rosa needs at least $500$ dollars for a trip and has $120$ dollars. She earns $35$ dollars for each lawn she mows. What is the least number of lawns she must mow?`,
        options: [r`$11$`, r`$10$`, r`$14$`, r`$15$`],
        correctAnswer: 0,
        explanation: r`She needs $380$ more dollars, and $380 \div 35 \approx 10.9$, so she must mow $11$ lawns. $10$ lawns bring her total to only $470$ dollars. $14$ and $15$ come from $500 \div 35 \approx 14.3$, which forgets the $120$ dollars she has.`,
      },
      {
        question: r`A board $12$ feet long is cut into pieces that are each $8.5$ inches long. What is the greatest number of full pieces that can be cut?`,
        options: [r`$1$`, r`$14$`, r`$16$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`The board is $144$ inches long, and $144 \div 8.5 \approx 16.9$, so $16$ full pieces can be cut. $17$ pieces would need $144.5$ inches. $1$ divides $12$ by $8.5$ without converting feet to inches, and $14$ uses $10$ inches per foot.`,
      },
      {
        question: r`One can of paint covers $350$ square feet. The walls of a hall have a total area of $1{,}500$ square feet. What is the least number of cans needed to paint all the walls once?`,
        options: [r`$4$`, r`$4.3$`, r`$6$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`$1500 \div 350 \approx 4.3$, and a minimum rounds up even when the decimal is small, so $5$ cans are needed. $4$ cans cover only $1{,}400$ square feet. $4.3$ is not a whole number of cans, and $6$ is more than the least number.`,
      },
      {
        question: r`Lena brings $90$ dollars to a fair. She pays an $18$ dollar entry fee and sets aside $8$ dollars for drinks. Rides cost $7$ dollars each. What is the greatest number of rides she can take?`,
        options: [r`$9$`, r`$8$`, r`$10$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`She has $90 - 18 - 8 = 64$ dollars for rides, and $64 \div 7 \approx 9.1$, so $9$ rides. $10$ forgets the drinks ($72 \div 7 \approx 10.3$) or rounds up, and $10$ rides would cost $70$ dollars. $12$ divides the whole $90$ dollars by $7$, and $8$ steps down one more than needed.`,
      },
      {
        question: r`A hiker walks at a steady $4$ kilometers per hour and must cover at least $23$ kilometers. What is the least whole number of hours of walking that is enough?`,
        options: [r`$5$`, r`$5.75$`, r`$7$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`$23 \div 4 = 5.75$, and a minimum rounds up, so $6$ whole hours are needed. In $5$ hours the hiker covers only $20$ kilometers. $5.75$ is not a whole number of hours, and $7$ is enough but not the least.`,
      },
    ],
  },
  [r`Conditional surcharge (fee only past a threshold)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sign maker charges a $30$ dollar design fee plus $2$ dollars per poster. Any order of more than $100$ posters also pays a one-time $25$ dollar rush charge. A club has $252$ dollars. What is the greatest number of posters it can order?`,
        options: [r`$98$`, r`$101$`, r`$100$`, r`$111$`],
        correctAnswer: 2,
        explanation: r`Past $100$ posters the cost is $55 + 2p \le 252$, so $p \le 98.5$, which is not past $100$: no order above the threshold is affordable. Exactly $100$ posters cost $230$ dollars, so the answer is the threshold, $100$. $111$ ignores the rush charge, $101$ would cost $257$ dollars, and $98$ is fewer than the club can afford.`,
      },
      {
        question: r`A caterer charges $100$ dollars plus $12$ dollars per plate, and any order of more than $40$ plates adds a one-time $50$ dollar staffing charge. One order cost $750$ dollars. How many plates was it?`,
        options: [r`$40$`, r`$54$`, r`$62$`, r`$50$`],
        correctAnswer: 3,
        explanation: r`The order is past $40$ plates, so $150 + 12p = 750$, which gives $12p = 600$ and $p = 50$. $54$ leaves out the staffing charge ($650 \div 12 \approx 54.2$), $62$ divides the whole $750$ dollars by $12$, and $40$ is the threshold, which would cost only $580$ dollars.`,
      },
      {
        question: r`A storage company charges $20$ dollars flat plus $6$ dollars per box. Storing more than $15$ boxes adds a one-time $30$ dollar handling charge. What does it cost to store $22$ boxes?`,
        options: [r`$132$ dollars`, r`$182$ dollars`, r`$152$ dollars`, r`$162$ dollars`],
        correctAnswer: 1,
        explanation: r`$22$ boxes is past the threshold, so the cost is $20 + 30 + 6(22) = 182$ dollars. $152$ dollars leaves out the handling charge, $162$ dollars leaves out the flat fee, and $132$ dollars is the per-box cost alone.`,
      },
      {
        question: r`A ferry charges a $45$ dollar booking fee plus $7.50$ dollars per person. A group of more than $12$ people pays a one-time $20$ dollar charge for a second crew member. A group has $200$ dollars. What is the greatest number of people who can go?`,
        options: [r`$18$`, r`$12$`, r`$17$`, r`$20$`],
        correctAnswer: 0,
        explanation: r`Past $12$ people the cost is $65 + 7.50p \le 200$, so $7.50p \le 135$ and $p \le 18$. At $18$ people the cost is exactly $200$ dollars, which the group has. $12$ is the threshold, $20$ leaves out the crew charge ($155 \div 7.50 \approx 20.7$), and $17$ steps an exact answer down.`,
      },
      {
        question: r`A rink charges $60$ dollars flat plus $5$ dollars per skater, and a party of more than $20$ skaters pays a one-time $40$ dollar charge. A party of $s$ skaters, where $s$ is greater than $20$, has $230$ dollars. Which inequality shows the party sizes it can afford?`,
        options: [r`$60 + 5s \le 230$`, r`$100 + 5s \le 230$`, r`$60 + 45s \le 230$`, r`$100 + 5(s - 20) \le 230$`],
        correctAnswer: 1,
        explanation: r`Past the threshold the one-time charge joins the flat fee, $60 + 40 = 100$, and every skater still pays $5$ dollars: $100 + 5s \le 230$. The version starting at $60$ leaves the charge out. Writing $45s$ charges every skater the $40$ dollars, and $5(s - 20)$ lets the first $20$ skaters in free.`,
      },
      {
        question: r`A kennel charges $25$ dollars flat plus $18$ dollars per night. A stay of more than $7$ nights adds a one-time $30$ dollar cleaning charge. An owner has $300$ dollars. What is the greatest number of nights the dog can stay?`,
        options: [r`$7$`, r`$14$`, r`$13$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`Past $7$ nights the cost is $55 + 18n \le 300$, so $18n \le 245$ and $n \le 13.6$: $13$ nights, costing $289$ dollars. $14$ nights would cost $307$ dollars. $15$ leaves out the cleaning charge ($275 \div 18 \approx 15.3$), and $7$ is the threshold, not the limit the money sets.`,
      },
    ],
  },
  [r`Dividing an inequality by a negative`]: {
    kind: 'calc',
    more: [
      {
        question: r`The integer $x$ satisfies $-3x + 5 < 23$. What is the least possible $x$?`,
        options: [r`$-5$`, r`$-7$`, r`$-6$`, r`$6$`],
        correctAnswer: 0,
        explanation: r`$-3x < 18$, and dividing by $-3$ flips the sign: $x > -6$, so the least integer is $-5$. $-6$ is the boundary, which gives $23 < 23$. $-7$ comes from forgetting the flip and reading $x < -6$, and $6$ loses the negative sign.`,
      },
      {
        question: r`What is the greatest integer $x$ for which $10 - 4x > 2x - 14$?`,
        options: [r`$-3$`, r`$3$`, r`$4$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Adding $4x$ to both sides keeps the coefficient positive: $24 > 6x$, so $x < 4$ and the greatest integer is $3$. $4$ is the boundary, where both sides equal $-6$. $5$ comes from a flipped sign ($x > 4$), and $-3$ from a lost negative.`,
      },
      {
        question: r`Which inequality has the same solutions as $-\frac{x}{2} \le 6$?`,
        options: [r`$x \le -12$`, r`$x \ge -3$`, r`$x \le -3$`, r`$x \ge -12$`],
        correctAnswer: 3,
        explanation: r`Multiplying both sides by $-2$ flips the sign: $x \ge -12$. Testing $x = 0$ gives $0 \le 6$, which is true, so $0$ must be included. $x \le -12$ forgets the flip, and the versions with $-3$ divide $6$ by $2$ in place of multiplying.`,
      },
      {
        question: r`A liquid at $50$ degrees cools by $4$ degrees each minute, so its temperature after $t$ minutes is $50 - 4t$ degrees. For which times $t$ is the temperature below $18$ degrees?`,
        options: [r`$t < 8$`, r`$t > 17$`, r`$t > 8$`, r`$t < 17$`],
        correctAnswer: 2,
        explanation: r`$50 - 4t < 18$ gives $-4t < -32$, and dividing by $-4$ flips the sign: $t > 8$. It makes sense: the liquid is cold enough only after enough time has passed. $t < 8$ forgets the flip, and the versions with $17$ add $50$ to $18$ in place of subtracting.`,
      },
      {
        question: r`Which of these numbers satisfies $5 - 3(x + 1) > 11$?`,
        options: [r`$-3$`, r`$-2$`, r`$-4$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The left side is $2 - 3x$, so $-3x > 9$ and, with the flip, $x < -3$. Only $-4$ is below $-3$: it gives $5 - 3(-3) = 14 > 11$. $-3$ is the boundary and gives $11 > 11$, $-2$ gives $8$, and $3$ gives $-7$.`,
      },
      {
        question: r`How many positive whole numbers $x$ make $-2x \ge -18$ a true statement?`,
        options: [r`$9$`, r`$8$`, r`$10$`, r`$18$`],
        correctAnswer: 0,
        explanation: r`Dividing by $-2$ flips the sign: $x \le 9$, so $x$ can be $1$ through $9$, which is $9$ values. $8$ leaves out $9$ as if the inequality were strict, $10$ counts $0$, which is not positive, and $18$ never divides by $2$.`,
      },
    ],
  },
  [r`Exact division on a limit problem ($\frac{840}{56} = 15$ exactly)`]: {
    kind: 'calc',
    more: [
      {
        question: r`Noa has $100$ dollars and will spend no more than that. Parking costs $16$ dollars and each ticket costs $12$ dollars. What is the greatest number of tickets Noa can buy?`,
        options: [r`$6$`, r`$8$`, r`$9$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`After parking, $84$ dollars remain, and $84 \div 12 = 7$ exactly. Spending exactly $100$ dollars is allowed, so the answer is $7$. $6$ steps an exact answer down for no reason, $8$ forgets the parking ($100 \div 12 \approx 8.3$), and $9$ rounds that up.`,
      },
      {
        question: r`A loaded cart must weigh less than $600$ pounds. The empty cart weighs $120$ pounds and each crate weighs $40$ pounds. What is the greatest number of crates the cart can carry?`,
        options: [r`$10$`, r`$12$`, r`$11$`, r`$15$`],
        correctAnswer: 2,
        explanation: r`$120 + 40n < 600$ gives $n < 12$. The division is exact, but $12$ crates make exactly $600$ pounds, which is not less than $600$, so the answer is $11$. $15$ forgets the cart's own weight, and $10$ steps down one more than needed.`,
      },
      {
        question: r`A player needs at least $240$ points to advance and has $60$ points. Each level cleared is worth $15$ points. What is the least number of levels the player must clear?`,
        options: [r`$12$`, r`$11$`, r`$13$`, r`$16$`],
        correctAnswer: 0,
        explanation: r`The player needs $180$ more points, and $180 \div 15 = 12$ exactly. "At least $240$" is met by exactly $240$, so $12$ levels are enough. $13$ adds a level that is not needed, $11$ levels reach only $225$ points, and $16$ forgets the $60$ points already earned.`,
      },
      {
        question: r`A bridge has a maximum load of $9{,}000$ kilograms. A truck has a mass of $3{,}000$ kilograms when empty, and each pallet has a mass of $250$ kilograms. What is the greatest number of pallets the truck can carry across the bridge?`,
        options: [r`$23$`, r`$24$`, r`$25$`, r`$36$`],
        correctAnswer: 1,
        explanation: r`$9000 - 3000 = 6000$ kilograms are left for pallets, and $6000 \div 250 = 24$ exactly. A maximum load can be met exactly, so the answer is $24$. $23$ steps an exact answer down, $25$ would bring the total to $9{,}250$ kilograms, and $36$ forgets the truck.`,
      },
      {
        question: r`A phone plan allows up to $5$ gigabytes of data a month, and $1$ gigabyte has been used. Each video download uses $0.25$ gigabytes. What is the greatest number of videos that can still be downloaded this month?`,
        options: [r`$15$`, r`$17$`, r`$20$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`$4$ gigabytes remain, and $4 \div 0.25 = 16$ exactly. "Up to $5$ gigabytes" allows using all $5$, so $16$ videos fit. $15$ steps an exact answer down, $17$ would go over the allowance, and $20$ forgets the gigabyte already used.`,
      },
      {
        question: r`Dara wants to spend less than $60$ dollars in all. A bag costs $20$ dollars and each notebook costs $4$ dollars. If Dara buys the bag, what is the greatest number of notebooks Dara can also buy?`,
        options: [r`$8$`, r`$9$`, r`$10$`, r`$15$`],
        correctAnswer: 1,
        explanation: r`$20 + 4n < 60$ gives $n < 10$. The division is exact, but $10$ notebooks bring the total to exactly $60$ dollars, which is not less than $60$, so the answer is $9$. $15$ forgets the bag, and $8$ steps down one more than needed.`,
      },
    ],
  },
  [r`Asked for an expression like $2x - 5$, not $x$`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $\frac{x}{3} + 5 = 9$, what does $\frac{x}{4} + 1$ equal?`,
        options: [r`$3$`, r`$4$`, r`$12$`, r`$13$`],
        correctAnswer: 1,
        explanation: r`$\frac{x}{3} = 4$ gives $x = 12$, so $\frac{x}{4} + 1 = 3 + 1 = 4$. $12$ is $x$ itself, the solution of the equation but not the expression asked for. $3$ leaves off the $+1$, and $13$ is $x + 1$.`,
      },
      {
        question: r`If $5x - 7 = 2x + 11$, what does $x^{2} - x$ equal?`,
        options: [r`$30$`, r`$6$`, r`$36$`, r`$42$`],
        correctAnswer: 0,
        explanation: r`$3x = 18$ gives $x = 6$, so $x^{2} - x = 36 - 6 = 30$. $6$ is $x$ itself and $36$ is $x^{2}$, both steps on the way. $42$ adds $x$ in place of subtracting it.`,
      },
      {
        question: r`If $2(3x + 1) = 20$, what does $6x + 5$ equal?`,
        options: [r`$3$`, r`$8$`, r`$23$`, r`$18$`],
        correctAnswer: 2,
        explanation: r`Distributing gives $6x + 2 = 20$, so $6x = 18$ and $6x + 5 = 23$, with no need to find $x$. $3$ is $x$ itself and $18$ is $6x$, both steps on the way. $8$ is $x + 5$.`,
      },
      {
        question: r`If $7 - (x - 3) = 2x - 5$, what does $2x + 1$ equal?`,
        options: [r`$5$`, r`$7$`, r`$10$`, r`$11$`],
        correctAnswer: 3,
        explanation: r`The left side is $10 - x$, so $10 - x = 2x - 5$, $3x = 15$ and $x = 5$. Then $2x + 1 = 11$. $5$ is $x$ itself and $10$ is $2x$. $7$ comes from $x = 3$, after taking $-(x - 3)$ as $-x - 3$.`,
      },
      {
        question: r`If $\frac{3}{2}(4x - 6) = 3x + 6$, what does $\frac{x + 7}{4}$ equal?`,
        options: [r`$2.75$`, r`$5$`, r`$3$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Distributing gives $6x - 9 = 3x + 6$, so $3x = 15$ and $x = 5$. Then $\frac{5 + 7}{4} = 3$. $5$ is $x$ itself and $12$ is $x + 7$ before dividing. $2.75$ comes from $x = 4$, after multiplying only the $4x$ by $\frac{3}{2}$.`,
      },
      {
        question: r`If $0.5x + 4 = 0.2x + 10$, what does $3x + 5$ equal?`,
        options: [r`$65$`, r`$20$`, r`$25$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`$0.3x = 6$ gives $x = 20$, so $3x + 5 = 65$. $20$ is $x$ itself, the solution of the equation but not the expression asked for. $60$ is $3x$ without the $5$, and $25$ is $x + 5$.`,
      },
    ],
  },
  [r`Desmos speed move for one-variable equations`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student graphs $y = 2x - 5$ and $y = -x + 7$ in the graphing calculator, and the two lines cross at the point $(4, 3)$. What is the solution of $2x - 5 = -x + 7$?`,
        options: [r`$x = 3$`, r`$x = 7$`, r`$x = 12$`, r`$x = 4$`],
        correctAnswer: 3,
        explanation: r`The solution of the equation is the $x$-coordinate of the point where the two lines cross, which is $4$ (check: $2(4) - 5 = 3$ and $-4 + 7 = 3$). $3$ is the $y$-coordinate, the common value of the two sides. $7$ is a $y$-intercept, and $12$ is $3x$ before dividing by $3$.`,
      },
      {
        question: r`A student graphs $y = ax + 2$ and $y = 6x + 2$ with a slider for the constant $a$. With the slider at $a = 6$, what does the student see, and what does it mean for the equation $ax + 2 = 6x + 2$?`,
        options: [r`Two parallel lines: the equation has no solution`, r`One line lies on the other: infinitely many solutions`, r`Two lines crossing once: exactly one solution`, r`One line lies on the other: there is no solution`],
        correctAnswer: 1,
        explanation: r`At $a = 6$ both graphs are $y = 6x + 2$, so the lines coincide and every $x$ satisfies the equation: infinitely many solutions. Parallel lines would need equal slopes with different intercepts, but both intercepts are $2$. Lines that share every point do not mean no solution, and lines with equal slopes cannot cross just once.`,
      },
    ],
  },
}
