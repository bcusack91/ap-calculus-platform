import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-linear-equations-inequalities-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Find the constant when both sides are fractions: what is the first move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`For which constant $a$ do the two sides of $\frac{ax + 1}{2} = \frac{6x + 5}{4}$ never agree, whatever number $x$ is?`,
        options: [r`$1.5$`, r`$6$`, r`$3$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`Multiplying both sides by $4$ gives $2ax + 2 = 6x + 5$, so the coefficients match when $2a = 6$, which gives $a = 3$, and $2 \ne 5$ leaves no solution. $6$ matches $a$ to the other numerator without clearing the denominators. $12$ multiplies $6$ by $2$, and $1.5$ divides $6$ by $4$.`,
      },
      {
        question: r`Solve $\frac{x}{2} + \frac{x}{3} = 10$ for $x$.`,
        options: [r`$12$`, r`$20$`, r`$25$`, r`$60$`],
        correctAnswer: 0,
        explanation: r`Multiplying both sides by $6$ gives $3x + 2x = 60$, so $5x = 60$ and $x = 12$. $60$ stops at $5x$. $25$ adds the fractions as $\frac{2x}{5}$, and $20$ keeps only the $\frac{x}{2}$ term.`,
      },
      {
        question: r`What number $x$ makes $\frac{x - 2}{3}$ equal to $\frac{x + 1}{5}$?`,
        options: [r`$1.5$`, r`$3.5$`, r`$5.5$`, r`$6.5$`],
        correctAnswer: 3,
        explanation: r`Multiplying both sides by $15$ gives $5(x - 2) = 3(x + 1)$, so $5x - 10 = 3x + 3$, $2x = 13$ and $x = 6.5$. $1.5$ multiplies only the $x$ in each numerator ($5x - 2 = 3x + 1$). $5.5$ distributes on the left only, and $3.5$ takes the right side as $3x - 3$.`,
      },
      {
        question: r`The expressions $\frac{2x + 8}{4}$ and $\frac{x + k}{2}$ are equal for every number $x$. What is the constant $k$?`,
        options: [r`$2$`, r`$4$`, r`$8$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`Multiplying both by $4$ gives $2x + 8 = 2x + 2k$, so $2k = 8$ and $k = 4$. $8$ matches $k$ to the other numerator's constant without clearing the denominators, $16$ doubles $8$ in place of halving it, and $2$ divides by $4$.`,
      },
      {
        question: r`The lines $y = \frac{5x + k}{10}$ and $y = \frac{x - 4}{2}$ are the same line in the $xy$-plane. What is the constant $k$?`,
        options: [r`$-4$`, r`$-2$`, r`$20$`, r`$-20$`],
        correctAnswer: 3,
        explanation: r`Multiplying both right sides by $10$ gives $5x + k$ and $5x - 20$, so $k = -20$. $-4$ matches $k$ to the other numerator directly. $-2$ is the $y$-intercept of the line, and $20$ has the wrong sign.`,
      },
      {
        question: r`What number $x$ satisfies $\frac{x}{4} - \frac{x - 6}{8} = 2$?`,
        options: [r`$10$`, r`$-4$`, r`$16$`, r`$22$`],
        correctAnswer: 0,
        explanation: r`Multiplying both sides by $8$ gives $2x - (x - 6) = 16$, so $x + 6 = 16$ and $x = 10$. $22$ takes $-(x - 6)$ as $-x - 6$. $-4$ forgets to multiply the right side by $8$, and $16$ stops before subtracting the $6$.`,
      },
    ],
  },
  [r`While solving, $x$ cancels from both sides. How many solutions are there?`]: {
    kind: 'concept',
    more: [
      {
        question: r`How many numbers $x$ make $4(x - 1) + 3 = 4x + 5$ a true statement?`,
        options: [r`No solutions`, r`One solution`, r`Two solutions`, r`Infinitely many`],
        correctAnswer: 0,
        explanation: r`The left side is $4x - 4 + 3 = 4x - 1$, so subtracting $4x$ from both sides leaves $-1 = 5$. That statement is false, so no number works. Choosing infinitely many because $x$ vanished is the trap: that needs a true statement such as $5 = 5$.`,
      },
      {
        question: r`A student simplifies $3(x + 2) = 3x + c$ and finds that $x$ cancels from both sides. For which constant $c$ does every number $x$ satisfy the equation?`,
        options: [r`$0$`, r`$2$`, r`$6$`, r`$3$`],
        correctAnswer: 2,
        explanation: r`The left side is $3x + 6$, so after $x$ cancels the statement left is $6 = c$. It is true, and every $x$ works, only when $c = 6$. With $c = 0$, $2$ or $3$ the statement left is false, so the equation has no solution at all.`,
      },
    ],
  },
  [r`'Exactly three times as many': which quantity gets the multiplier?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parent is $46$ years old and a child is $10$ years old. How old will the parent be when the parent is exactly three times as old as the child?`,
        options: [r`$8$`, r`$54$`, r`$18$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`The multiplier goes on the child's age: $46 + t = 3(10 + t)$, so $16 = 2t$ and $t = 8$. The parent will be $54$ and the child $18$. $8$ is the number of years, $18$ is the child's age then, and $30$ triples the child's present age.`,
      },
      {
        question: r`Jar X holds $110$ marbles and loses $5$ each day. Jar Y holds $10$ marbles and gains $5$ each day. After how many days does jar X hold exactly twice as many marbles as jar Y?`,
        options: [r`$10$`, r`$14$`, r`$40$`, r`$6$`],
        correctAnswer: 3,
        explanation: r`$110 - 5t = 2(10 + 5t)$ gives $90 = 15t$, so $t = 6$, when the jars hold $80$ and $40$ marbles. $10$ is the day the jars are equal. $14$ puts the $2$ on jar X, the larger amount, and $40$ is jar Y's count, not the number of days.`,
      },
      {
        question: r`At a fair there are exactly three times as many children as adults, and $252$ people in all. How many children are at the fair?`,
        options: [r`$189$`, r`$63$`, r`$84$`, r`$168$`],
        correctAnswer: 0,
        explanation: r`With $a$ adults there are $3a$ children, so $4a = 252$ and $a = 63$. The children number $3(63) = 189$. $63$ is the number of adults, $84$ divides $252$ by $3$, and $168$ takes two thirds of the total.`,
      },
      {
        question: r`Kai has $20$ dollars and saves $15$ dollars each week. Noor has $200$ dollars and spends $10$ dollars each week. How much money does Noor have at the moment she has exactly twice as much as Kai?`,
        options: [r`$4$ dollars`, r`$80$ dollars`, r`$160$ dollars`, r`$128$ dollars`],
        correctAnswer: 2,
        explanation: r`$200 - 10t = 2(20 + 15t)$ gives $160 = 40t$, so $t = 4$. Noor then has $200 - 40 = 160$ dollars and Kai has $80$ dollars. $4$ is the number of weeks, $80$ dollars is Kai's amount, and $128$ dollars is what each has when the amounts are equal.`,
      },
      {
        question: r`Truck P carries $600$ kilograms and unloads $25$ kilograms at each stop. Truck Q carries $50$ kilograms and loads $15$ kilograms at each stop. Which equation gives the number of stops $s$ after which truck P carries exactly five times as much as truck Q?`,
        options: [r`$5(600 - 25s) = 50 + 15s$`, r`$600 - 25s = 5(50 + 15s)$`, r`$600 - 25s = 5(50) + 15s$`, r`$600 - 25s = 50 + 15s + 5$`],
        correctAnswer: 1,
        explanation: r`Truck P carries more, so the multiplier goes on truck Q's whole load: $600 - 25s = 5(50 + 15s)$. Putting the $5$ on truck P's side says Q carries five times as much. Writing $5(50) + 15s$ multiplies only the starting load, and adding $5$ confuses five times as much with five more.`,
      },
      {
        question: r`Reservoir P holds $840$ megaliters and drops by $30$ megaliters each week. Reservoir Q holds $100$ megaliters and rises by $10$ megaliters each week. How many megaliters does reservoir P hold when it holds exactly three times as much as reservoir Q?`,
        options: [r`$9$`, r`$190$`, r`$285$`, r`$570$`],
        correctAnswer: 3,
        explanation: r`$840 - 30t = 3(100 + 10t)$ gives $540 = 60t$, so $t = 9$. Reservoir P then holds $840 - 270 = 570$ megaliters and Q holds $190$. $9$ is the number of weeks, $190$ is reservoir Q, and $285$ is the level when the two are equal.`,
      },
    ],
  },
  [r`A job goes from $\frac{1}{5}$ done to $\frac{1}{2}$ done after $90$ more units: how do you find the whole?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tank is $\frac{1}{4}$ full. After $45$ liters are added, it is $\frac{5}{8}$ full. How many liters does the tank hold when full?`,
        options: [r`$120$`, r`$72$`, r`$75$`, r`$180$`],
        correctAnswer: 0,
        explanation: r`The $45$ liters are $\frac{5}{8} - \frac{1}{4} = \frac{3}{8}$ of the tank, so the tank holds $45 \div \frac{3}{8} = 120$ liters. $72$ treats the $45$ liters as $\frac{5}{8}$ of the tank, $180$ treats them as $\frac{1}{4}$ of it, and $75$ is the amount in the tank now.`,
      },
      {
        question: r`A runner has covered $\frac{2}{5}$ of a route. After $14$ more kilometers, the runner has covered $\frac{3}{4}$ of it. How many kilometers are left?`,
        options: [r`$26$`, r`$30$`, r`$10$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`The $14$ kilometers are $\frac{3}{4} - \frac{2}{5} = \frac{7}{20}$ of the route, so the route is $40$ kilometers and $\frac{1}{4}$ of it, $10$ kilometers, is left. $40$ is the whole route, $30$ is the part already covered, and $26$ subtracts only the $14$ kilometers.`,
      },
      {
        question: r`A download was $\frac{1}{6}$ complete. After $200$ more megabytes arrived, it was $\frac{1}{2}$ complete. How many megabytes had been downloaded at that point?`,
        options: [r`$100$`, r`$300$`, r`$400$`, r`$600$`],
        correctAnswer: 1,
        explanation: r`The $200$ megabytes are $\frac{1}{2} - \frac{1}{6} = \frac{1}{3}$ of the file, so the file is $600$ megabytes and half of it, $300$, has been downloaded. $600$ is the whole file, $100$ is what had arrived at the start, and $400$ treats the $200$ megabytes as half the file.`,
      },
      {
        question: r`A fund had reached $\frac{3}{8}$ of its goal. After $500$ more dollars came in, it had reached $\frac{5}{8}$ of its goal. What is the goal?`,
        options: [r`$800$ dollars`, r`$1{,}250$ dollars`, r`$4{,}000$ dollars`, r`$2{,}000$ dollars`],
        correctAnswer: 3,
        explanation: r`The $500$ dollars are $\frac{5}{8} - \frac{3}{8} = \frac{1}{4}$ of the goal, so the goal is $2{,}000$ dollars. $800$ dollars treats the $500$ as $\frac{5}{8}$ of the goal, $1{,}250$ dollars is the amount raised so far, and $4{,}000$ dollars takes the difference of the fractions as $\frac{1}{8}$.`,
      },
      {
        question: r`A candle was $\frac{1}{5}$ burned. After $12$ more centimeters burned, it was $\frac{4}{5}$ burned. How many centimeters of the candle are left?`,
        options: [r`$15$`, r`$16$`, r`$4$`, r`$20$`],
        correctAnswer: 2,
        explanation: r`The $12$ centimeters are $\frac{4}{5} - \frac{1}{5} = \frac{3}{5}$ of the candle, so it was $20$ centimeters long and $\frac{1}{5}$ of it, $4$ centimeters, is left. $20$ is the whole candle, $16$ is the burned part, and $15$ treats the $12$ centimeters as $\frac{4}{5}$ of the candle.`,
      },
      {
        question: r`A crew had paved $\frac{1}{2}$ of a road. After paving $3$ more miles, it had paved $\frac{7}{8}$ of the road. How long is the road?`,
        options: [r`$1$ mile`, r`$8$ miles`, r`$7$ miles`, r`$24$ miles`],
        correctAnswer: 1,
        explanation: r`The $3$ miles are $\frac{7}{8} - \frac{1}{2} = \frac{3}{8}$ of the road, so the road is $3 \div \frac{3}{8} = 8$ miles long. $7$ miles is the paved part and $1$ mile is the part still unpaved. $24$ miles takes the difference of the fractions as $\frac{1}{8}$.`,
      },
    ],
  },
  [r`A flat fee plus a rate, and you know two bills: how do you price a third?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A truck rental costs a flat fee plus a fixed amount per mile. A $40$-mile rental costs $62$ dollars and a $100$-mile rental costs $98$ dollars. What is the flat fee?`,
        options: [r`$0.6$ dollars`, r`$24$ dollars`, r`$36$ dollars`, r`$38$ dollars`],
        correctAnswer: 3,
        explanation: r`The per-mile amount is $\frac{98 - 62}{100 - 40} = 0.60$ dollars, so $40$ miles cost $24$ dollars and the fee is $62 - 24 = 38$ dollars. $0.60$ dollars is the rate, $24$ dollars is the mileage part of the first bill, and $36$ dollars is the difference between the two bills.`,
      },
      {
        question: r`A cab company charges a fixed pickup amount plus $3$ dollars per mile. A $6$-mile ride costs $23.50$ dollars. What does a $10$-mile ride cost?`,
        options: [r`$30$ dollars`, r`$35.50$ dollars`, r`$39.17$ dollars`, r`$53.5$ dollars`],
        correctAnswer: 1,
        explanation: r`The ride is $4$ miles longer, so it costs $23.50 + 4(3) = 35.50$ dollars, with no need to find the pickup amount. $53.50$ dollars adds $3$ dollars for all $10$ miles on top of the first fare. $39.17$ dollars scales the fare in proportion, and $30$ dollars leaves out the pickup amount.`,
      },
      {
        question: r`A copy shop charges a flat fee plus a fixed amount per copy. An order of $200$ copies costs $31$ dollars and an order of $500$ copies costs $55$ dollars. What is the charge per copy?`,
        options: [r`$0.11$ dollars`, r`$0.155$ dollars`, r`$0.08$ dollars`, r`$0.8$ dollars`],
        correctAnswer: 2,
        explanation: r`Rate = change in cost divided by change in copies: $\frac{55 - 31}{500 - 200} = \frac{24}{300} = 0.08$ dollars. $0.11$ and $0.155$ dollars divide one whole bill by its number of copies, which mixes the flat fee into the rate. $0.80$ dollars misplaces the decimal point.`,
      },
      {
        question: r`An electrician charges a flat fee plus a fixed amount per hour. A $2$-hour job costs $130$ dollars and a $4$-hour job costs $210$ dollars. How many hours was a job that cost $370$ dollars?`,
        options: [r`$8$`, r`$7$`, r`$9.25$`, r`$10.5$`],
        correctAnswer: 0,
        explanation: r`The hourly amount is $\frac{210 - 130}{4 - 2} = 40$ dollars. The $370$ dollar job cost $160$ dollars more than the $4$-hour job, which is $4$ more hours, so $8$ hours. $9.25$ divides $370$ by $40$ and ignores the $50$ dollar fee, $10.5$ adds the fee, and $7$ scales the $4$-hour job in proportion.`,
      },
      {
        question: r`A water company bills a fixed service charge plus a fixed amount per unit of water. A month with $3$ units costs $26$ dollars and a month with $8$ units costs $51$ dollars. What does a month with $12$ units cost?`,
        options: [r`$60$ dollars`, r`$71$ dollars`, r`$76.5$ dollars`, r`$104$ dollars`],
        correctAnswer: 1,
        explanation: r`The amount per unit is $\frac{51 - 26}{8 - 3} = 5$ dollars, so $4$ more units than the $8$-unit month cost $51 + 20 = 71$ dollars. $60$ dollars leaves out the $11$ dollar service charge. $76.50$ and $104$ dollars scale the $8$-unit and $3$-unit bills in proportion.`,
      },
      {
        question: r`A gym charges a joining fee and then a fixed amount each month. A member has paid $135$ dollars in all after $3$ months and $255$ dollars in all after $7$ months. How much will the member have paid in all after $12$ months?`,
        options: [r`$360$ dollars`, r`$437$ dollars`, r`$405$ dollars`, r`$540$ dollars`],
        correctAnswer: 2,
        explanation: r`The monthly amount is $\frac{255 - 135}{7 - 3} = 30$ dollars, so after $5$ more months the total is $255 + 150 = 405$ dollars. $360$ dollars leaves out the $45$ dollar joining fee. $540$ dollars scales the $3$-month total by $4$, and $437$ dollars scales the $7$-month total in proportion.`,
      },
    ],
  },
  [r`The first hour costs more than each additional hour: greatest number of hours on a budget?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parking lot charges $5$ dollars for the first hour and $2$ dollars for each additional hour. What does it cost to park for $9$ hours?`,
        options: [r`$18$ dollars`, r`$23$ dollars`, r`$21$ dollars`, r`$45$ dollars`],
        correctAnswer: 2,
        explanation: r`The first hour costs $5$ dollars and the other $8$ hours cost $2$ dollars each: $5 + 16 = 21$ dollars. $23$ dollars charges $9$ additional hours on top of the first. $18$ dollars prices every hour at $2$ dollars, and $45$ dollars prices every hour at $5$ dollars.`,
      },
      {
        question: r`A shop prints the first copy of a poster for $12$ dollars and each additional copy for $3.50$ dollars. Uma has $40$ dollars. What is the greatest number of copies she can order?`,
        options: [r`$9$`, r`$8$`, r`$10$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`After the first copy, $28$ dollars remain, and $28 \div 3.50 = 8$ additional copies, so $9$ copies in all (cost: exactly $40$ dollars). $8$ leaves out the first copy. $11$ divides the whole $40$ dollars by $3.50$, and $10$ copies would cost $43.50$ dollars.`,
      },
      {
        question: r`Skates rent for $9$ dollars for the first hour and $4$ dollars for each additional hour. Petra paid $37$ dollars. For how many hours did she rent the skates?`,
        options: [r`$4$`, r`$7$`, r`$9$`, r`$8$`],
        correctAnswer: 3,
        explanation: r`After the first hour's $9$ dollars, $28$ dollars paid for $28 \div 4 = 7$ additional hours, so $8$ hours in all. $7$ leaves out the first hour. $9$ divides the whole $37$ dollars by $4$, and $4$ divides it by $9$.`,
      },
      {
        question: r`A phone card charges $2$ dollars for the first minute of a call and $0.25$ dollars for each additional minute. What is the longest call, in whole minutes, that $6$ dollars will pay for?`,
        options: [r`$16$`, r`$17$`, r`$18$`, r`$24$`],
        correctAnswer: 1,
        explanation: r`After the first minute, $4$ dollars remain, and $4 \div 0.25 = 16$ additional minutes, so $17$ minutes in all (cost: exactly $6$ dollars). $16$ leaves out the first minute. $24$ divides the whole $6$ dollars by $0.25$, and $18$ minutes would cost $6.25$ dollars.`,
      },
      {
        question: r`A tutor charges $60$ dollars for the first session and $45$ dollars for each additional session. A family has $500$ dollars. What is the greatest number of sessions it can pay for?`,
        options: [r`$10$`, r`$8$`, r`$9$`, r`$11$`],
        correctAnswer: 0,
        explanation: r`After the first session, $440$ dollars remain, and $440 \div 45 \approx 9.8$, so $9$ additional sessions and $10$ in all (cost: $465$ dollars). $9$ leaves out the first session. $11$ divides the whole $500$ dollars by $45$ and would cost $510$ dollars, and $8$ divides it by $60$.`,
      },
      {
        question: r`At a bowling alley the first game costs more than the others. Each additional game costs $3.50$ dollars, and $4$ games cost $15.50$ dollars in all. What does the first game cost?`,
        options: [r`$1.5$ dollars`, r`$3.88$ dollars`, r`$12$ dollars`, r`$5$ dollars`],
        correctAnswer: 3,
        explanation: r`Four games are the first game plus $3$ additional games, so the first game costs $15.50 - 3(3.50) = 5$ dollars. $1.50$ dollars subtracts four additional games, counting the first game twice. $12$ dollars subtracts only one, and $3.88$ dollars is the average, which treats all four games alike.`,
      },
    ],
  },
  [r`Two rates with a switch point: what are the steps from the total bill to the amount used?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A campground charges a $10$ dollar reservation fee plus $30$ dollars per night for the first $4$ nights and $20$ dollars per night after that. One stay cost $230$ dollars. How many nights was the stay?`,
        options: [r`$5$`, r`$9$`, r`$7$`, r`$11$`],
        correctAnswer: 1,
        explanation: r`The fee and the first $4$ nights cost $10 + 120 = 130$ dollars. The other $100$ dollars pays for $100 \div 20 = 5$ more nights, so $9$ nights. $5$ leaves out the first $4$ nights, $11$ prices every night at $20$ dollars, and $7$ prices every night at $30$ dollars.`,
      },
      {
        question: r`A yoga studio charges $45$ dollars a month, which includes $6$ classes, and $5$ dollars for each class beyond those. One month's bill was $95$ dollars. How many classes was that?`,
        options: [r`$10$`, r`$19$`, r`$25$`, r`$16$`],
        correctAnswer: 3,
        explanation: r`The included classes are a first tier that costs nothing extra. The $50$ dollars above the monthly charge pays for $50 \div 5 = 10$ extra classes, so $16$ classes in all. $10$ is the extra classes alone, $19$ divides the whole bill by $5$, and $25$ adds the $6$ classes to that.`,
      },
      {
        question: r`A power company charges $0.10$ dollars per kilowatt-hour for the first $300$ kilowatt-hours in a month and $0.15$ dollars per kilowatt-hour beyond that. What is the bill for a month with $500$ kilowatt-hours?`,
        options: [r`$60$ dollars`, r`$50$ dollars`, r`$65$ dollars`, r`$75$ dollars`],
        correctAnswer: 0,
        explanation: r`The first $300$ kilowatt-hours cost $30$ dollars and the other $200$ cost $200(0.15) = 30$ dollars, so the bill is $60$ dollars. $50$ dollars prices everything at the first rate and $75$ dollars prices everything at the second rate. $65$ dollars swaps the two rates.`,
      },
      {
        question: r`A caterer charges a $20$ dollar delivery fee plus $8$ dollars per meal for the first $25$ meals and $5$ dollars per meal after that. An office has $300$ dollars. What is the greatest number of meals it can order?`,
        options: [r`$16$`, r`$35$`, r`$41$`, r`$56$`],
        correctAnswer: 2,
        explanation: r`The fee and the first $25$ meals cost $20 + 200 = 220$ dollars, leaving $80$ dollars, and $80 \div 5 = 16$ more meals, so $41$ in all (cost: exactly $300$ dollars). $16$ leaves out the first $25$ meals. $35$ prices every meal at $8$ dollars, and $56$ prices every meal at $5$ dollars.`,
      },
      {
        question: r`A parking garage charges $40$ dollars a month, which includes $10$ entries. Each further entry up to a total of $20$ costs $3$ dollars, and every entry beyond $20$ costs $2$ dollars. One month's bill was $82$ dollars. How many entries was that?`,
        options: [r`$6$`, r`$16$`, r`$31$`, r`$26$`],
        correctAnswer: 3,
        explanation: r`At $20$ entries the bill is $40 + 10(3) = 70$ dollars. The other $12$ dollars pays for $12 \div 2 = 6$ entries beyond $20$, so $26$ entries. $6$ is the last tier alone, $16$ adds back only the middle tier, and $31$ prices every entry past the tenth at $2$ dollars.`,
      },
      {
        question: r`A courier charges an $8$ dollar pickup fee plus $1.20$ dollars per mile for the first $30$ miles and $0.80$ dollars per mile after that. One delivery cost $32$ dollars. How many miles was the delivery?`,
        options: [r`$20$`, r`$15$`, r`$30$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`The fee plus the whole first tier is $8 + 36 = 44$ dollars, more than the bill, so the second rate never applies: $(32 - 8) \div 1.20 = 20$ miles. $15$ runs the two-tier steps anyway and gets a negative second-tier distance. $30$ is the switch point, and $40$ divides the whole bill by $0.80$.`,
      },
    ],
  },
  [r`The inequality is solved, but the question asks for the SUM or the NUMBER of possible integer values`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many integers $x$ lie in the range $-3 \le x \le 6$?`,
        options: [r`$3$`, r`$6$`, r`$9$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`The integers from $a$ to $b$ number $b - a + 1$: $6 - (-3) + 1 = 10$. $9$ leaves off the $+1$, $6$ is the upper end and not a count, and $3$ subtracts $3$ in place of $-3$.`,
      },
      {
        question: r`An integer $k$ is at most $30$ and has $2k + 5 > 21$. How many different integers can $k$ be?`,
        options: [r`$21$`, r`$23$`, r`$22$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`$2k > 16$ gives $k > 8$, so $k$ runs from $9$ to $30$, which is $30 - 9 + 1 = 22$ integers. $21$ leaves off the $+1$. $23$ counts $8$, which the strict inequality leaves out, and $30$ is the greatest value, not the count.`,
      },
      {
        question: r`Add up every positive whole number $x$ for which $5x - 4 < 2x + 20$. What is the total?`,
        options: [r`$7$`, r`$28$`, r`$21$`, r`$36$`],
        correctAnswer: 1,
        explanation: r`$3x < 24$ gives $x < 8$, so $x$ can be $1$ through $7$, and those add up to $28$. $36$ lets in $8$, which gives $36 < 36$. $7$ is the greatest value and not the total, and $21$ stops at $6$.`,
      },
      {
        question: r`How many integers $x$ have $7 < 2x + 1 \le 19$?`,
        options: [r`$6$`, r`$5$`, r`$7$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`Subtracting $1$ and halving gives $3 < x \le 9$, so $x$ runs from $4$ to $9$: $9 - 4 + 1 = 6$ integers. $5$ leaves off the $+1$, $7$ counts $3$, which the strict side leaves out, and $9$ is the greatest value.`,
      },
      {
        question: r`A password of length $L$ characters is allowed when $3L - 2 \ge 22$ and $L$ is at most $16$. How many different lengths are allowed?`,
        options: [r`$7$`, r`$8$`, r`$9$`, r`$16$`],
        correctAnswer: 2,
        explanation: r`$3L \ge 24$ gives $L \ge 8$, so the lengths run from $8$ to $16$: $16 - 8 + 1 = 9$ lengths. $8$ leaves off the $+1$, or is just the shortest length. $7$ treats both ends as left out, and $16$ is the longest length, not the count.`,
      },
      {
        question: r`The integer $x$ has $7 \le 3x - 2 \le 19$. What is the total of all the integers that $x$ could be?`,
        options: [r`$5$`, r`$25$`, r`$7$`, r`$22$`],
        correctAnswer: 1,
        explanation: r`Adding $2$ and dividing by $3$ gives $3 \le x \le 7$, and $3 + 4 + 5 + 6 + 7 = 25$. $5$ is how many integers there are, $7$ is the greatest of them, and $22$ leaves out $3$ as if the left side were strict.`,
      },
    ],
  },
  [r`Only some integers count: the value must be a multiple of $5$, or odd, or even`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many odd integers $x$ lie in the range $4 < x < 16$?`,
        options: [r`$6$`, r`$5$`, r`$11$`, r`$12$`],
        correctAnswer: 0,
        explanation: r`The odd integers between $4$ and $16$ are $5$, $7$, $9$, $11$, $13$ and $15$, so there are $6$. $11$ counts every integer from $5$ to $15$, $5$ counts the even ones, and $12$ takes $16 - 4$.`,
      },
      {
        question: r`Three consecutive integers add up to less than $50$. What is the greatest possible value of the LARGEST of the three?`,
        options: [r`$15$`, r`$17$`, r`$16$`, r`$18$`],
        correctAnswer: 1,
        explanation: r`With smallest integer $n$, $3n + 3 < 50$ gives $n < 15.7$, so $n = 15$ and the integers are $15$, $16$ and $17$, which add up to $48$. $15$ is the smallest and $16$ the middle integer. $18$ would need $16$, $17$ and $18$, which add up to $51$.`,
      },
      {
        question: r`Two consecutive even integers add up to at most $44$. What is the greatest possible value of the SMALLER one?`,
        options: [r`$18$`, r`$21$`, r`$20$`, r`$22$`],
        correctAnswer: 2,
        explanation: r`With smaller integer $n$, $2n + 2 \le 44$ gives $n \le 21$, and the greatest even integer in that range is $20$ (with $22$, a total of $42$). $21$ is not even. $22$ is the larger of the pair, and $18$ steps down further than needed.`,
      },
      {
        question: r`A setting $x$ must be a multiple of $3$ and must satisfy $2x + 1 \le 40$. What is the greatest possible setting?`,
        options: [r`$19$`, r`$21$`, r`$39$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`$2x \le 39$ gives $x \le 19.5$, and the greatest multiple of $3$ in that range is $18$. $19$ is the greatest integer but not a multiple of $3$. $21$ is the next multiple and gives $43$, and $39$ is $2x$, not $x$.`,
      },
      {
        question: r`What do the even integers $n$ with $|n - 15| < 4$ add up to?`,
        options: [r`$4$`, r`$60$`, r`$45$`, r`$105$`],
        correctAnswer: 1,
        explanation: r`$|n - 15| < 4$ means $11 < n < 19$, and the even integers there are $12$, $14$, $16$ and $18$, which add up to $60$. $4$ is how many there are. $105$ adds every integer from $12$ to $18$, and $45$ adds the odd ones.`,
      },
      {
        question: r`Bottles are packed in full cases of $12$. The total number of bottles $b$ in a shipment must satisfy $100 \le b \le 130$. How many different totals are possible?`,
        options: [r`$3$`, r`$30$`, r`$2$`, r`$31$`],
        correctAnswer: 2,
        explanation: r`Only multiples of $12$ count, and the ones from $100$ to $130$ are $108$ and $120$, so there are $2$ possible totals. $31$ counts every integer in the range and $30$ does the same without the $+1$. $3$ lets in $96$ or $132$, which lie outside the range.`,
      },
    ],
  },
  [r`A fee is waived once the order reaches a threshold (free delivery at a set amount)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pizzeria delivers free on orders of $35$ dollars or more and charges $7$ dollars for delivery otherwise. Pizzas cost $13$ dollars each. What is the total cost of an order of $3$ pizzas?`,
        options: [r`$33$ dollars`, r`$42$ dollars`, r`$39$ dollars`, r`$46$ dollars`],
        correctAnswer: 2,
        explanation: r`Three pizzas cost $39$ dollars, which reaches the $35$ dollar threshold, so delivery is free and the total is $39$ dollars. $46$ dollars adds the delivery charge anyway. $33$ dollars is the total for $2$ pizzas with delivery, and $42$ dollars adds delivery to the threshold amount.`,
      },
      {
        question: r`A ticket site adds a $6$ dollar service fee to any order under $200$ dollars. Tickets cost $22$ dollars each, and a buyer will pay at most $170$ dollars in all. What is the greatest number of tickets the buyer can get?`,
        options: [r`$6$`, r`$8$`, r`$9$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`With the fee, $22n + 6 \le 170$ gives $n \le 7.5$, so $7$ tickets (cost: $160$ dollars). Testing $8$: the tickets alone cost $176$ dollars, already over the limit, so the waived fee can never help here. $9$ is further over still, and $6$ is fewer than the buyer can afford.`,
      },
      {
        question: r`A bookshop delivers free on orders of $30$ dollars or more and charges $4.50$ dollars otherwise. Paperbacks cost $5$ dollars each. Olu will pay at most $32$ dollars in all. What is the greatest number of paperbacks Olu can buy?`,
        options: [r`$4$`, r`$6$`, r`$5$`, r`$7$`],
        correctAnswer: 1,
        explanation: r`With delivery, $5n + 4.50 \le 32$ gives $n \le 5.5$, so $5$ paperbacks. But $6$ paperbacks cost $30$ dollars, which earns free delivery and fits the limit, while $7$ cost $35$ dollars. So the answer is $6$, and $5$ comes from the with-delivery case alone.`,
      },
      {
        question: r`A roaster ships free on orders of $45$ dollars or more and charges $6$ dollars otherwise. Bags of coffee cost $11.50$ dollars each. A customer will pay at most $50$ dollars in all. What is the greatest number of bags the customer can buy?`,
        options: [r`$4$`, r`$2$`, r`$3$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`With shipping, $11.50n + 6 \le 50$ gives $n \le 3.8$, so $3$ bags. But $4$ bags cost $46$ dollars, which earns free shipping and fits the limit, while $5$ bags cost $57.50$ dollars. So the answer is $4$. $3$ comes from the with-shipping case alone, and $2$ is fewer than even that case allows.`,
      },
      {
        question: r`A museum charges $6$ dollars per person, plus a $10$ dollar booking fee that is waived for groups of $12$ or more. A group has $75$ dollars. What is the greatest number of people who can go?`,
        options: [r`$10$`, r`$11$`, r`$13$`, r`$12$`],
        correctAnswer: 3,
        explanation: r`With the fee, $6n + 10 \le 75$ gives $n \le 10.8$, so $10$ people. But $12$ people cost $72$ dollars with the fee waived, which fits, and $13$ would cost $78$ dollars. So the answer is $12$. $11$ people would cost $76$ dollars, because the fee still applies to them.`,
      },
      {
        question: r`A farm ships free on orders of $75$ dollars or more and charges $9$ dollars otherwise. Jars of honey cost $12.50$ dollars each. A customer will pay at most $100$ dollars in all. What is the greatest number of jars the customer can buy?`,
        options: [r`$8$`, r`$6$`, r`$7$`, r`$9$`],
        correctAnswer: 0,
        explanation: r`With shipping, $12.50n + 9 \le 100$ gives $n \le 7.3$, which suggests $7$ jars. But any order of $6$ or more jars reaches $75$ dollars and ships free, so $8$ jars cost exactly $100$ dollars and fit, while $9$ jars cost $112.50$ dollars. $7$ comes from the with-shipping case alone, and $6$ is only the number that first earns free shipping.`,
      },
    ],
  },
}
