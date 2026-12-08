import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-linear-equations-inequalities-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Equation with constant a has NO solution — what two conditions?`]: {
    question: r`No real number $x$ satisfies $5(2x - 3) + 4x = ax + 9$, where $a$ is a constant. What must $a$ equal?`,
    options: [r`$-14$`, r`$9$`, r`$14$`, r`$10$`],
    correctAnswer: 2,
    explanation: r`The left side simplifies to $14x - 15$, so the $x$-coefficients match when $a = 14$, and the constants $-15$ and $9$ differ, which leaves no solution. $10$ leaves out the $4x$, $-14$ is a sign slip, and $9$ is the constant on the right, which is only checked against.`,
  },
  [r`Equation 'true for all values of x' — what does it demand?`]: {
    question: r`Every real number $x$ satisfies $3(ax - 4) = 15x + b$, where $a$ and $b$ are constants. What is $a + b$?`,
    options: [r`$-7$`, r`$-12$`, r`$5$`, r`$17$`],
    correctAnswer: 0,
    explanation: r`The left side is $3ax - 12$. Matching coefficients gives $3a = 15$, so $a = 5$, and matching constants gives $b = -12$, so $a + b = -7$. $5$ and $-12$ are the two constants on their own, and $17$ is $a - b$.`,
  },
  [r`Word problem: you solved for $x$ and $x$ is an answer choice`]: {
    question: r`A theater has $480$ seats, all on the floor or in the balcony. There are $3$ times as many floor seats as balcony seats. How many floor seats does the theater have?`,
    options: [r`$120$`, r`$160$`, r`$240$`, r`$360$`],
    correctAnswer: 3,
    explanation: r`With $x$ balcony seats, $x + 3x = 480$, so $x = 120$, and the floor has $3(120) = 360$ seats. $120$ is the balcony count, the value solved for but not the one asked. $160$ divides $480$ by $3$, and $240$ splits the seats evenly.`,
  },
  [r`'Costs LESS than' break-even trap`]: {
    question: r`Company P rents a van for $50$ dollars plus $0.20$ dollars per mile. Company Q charges no fee and $0.45$ dollars per mile. What is the greatest whole number of miles for which company Q costs less than company P?`,
    options: [r`$111$`, r`$199$`, r`$200$`, r`$250$`],
    correctAnswer: 1,
    explanation: r`$0.45m < 50 + 0.20m$ gives $0.25m < 50$, so $m < 200$, and the greatest whole number is $199$. At $200$ miles both companies charge $90$ dollars, so Q does not cost less. $250$ divides the fee by $0.20$, and $111$ divides it by $0.45$.`,
  },
  [r`Budget problem division gives 21.94 — which way to round?`]: {
    question: r`A team has $200$ dollars for shirts. The printer charges a $15$ dollar set-up fee and $12$ dollars per shirt. What is the greatest number of shirts the team can order?`,
    options: [r`$14$`, r`$15$`, r`$16$`, r`$17$`],
    correctAnswer: 1,
    explanation: r`After the fee, $185$ dollars remain, and $185 \div 12 \approx 15.4$, so the team can order $15$ shirts (cost: $195$ dollars). $16$ rounds up, or forgets the fee, and would cost $207$ dollars. $17$ rounds $200 \div 12$ up, and $14$ steps down one more than needed.`,
  },
  [r`Conditional surcharge (fee only past a threshold)`]: {
    question: r`A bus charter costs $150$ dollars flat plus $9$ dollars per rider. A trip with more than $30$ riders needs a second driver, a one-time $60$ dollar charge. A club has $520$ dollars. What is the greatest number of riders it can take?`,
    options: [r`$30$`, r`$35$`, r`$34$`, r`$41$`],
    correctAnswer: 2,
    explanation: r`Past $30$ riders the cost is $210 + 9r \le 520$, so $9r \le 310$ and $r \le 34.4$: $34$ riders, costing $516$ dollars. $30$ is the threshold, not the limit the money sets. $41$ leaves out the second driver ($370 \div 9$), and $35$ rounds up and would cost $525$ dollars.`,
  },
  [r`Dividing an inequality by a negative`]: {
    question: r`Which inequality describes every number $x$ that satisfies $7 - 2x \ge 15$?`,
    options: [r`$x \le -4$`, r`$x \ge -4$`, r`$x \le 4$`, r`$x \ge -11$`],
    correctAnswer: 0,
    explanation: r`Subtracting $7$ gives $-2x \ge 8$, and dividing by $-2$ flips the sign: $x \le -4$. Testing $x = -5$ gives $17 \ge 15$, which is true. $x \ge -4$ forgets the flip, $x \le 4$ loses the negative sign, and $x \ge -11$ adds $7$ in place of subtracting it.`,
  },
  [r`Exact division on a limit problem ($\frac{840}{56} = 15$ exactly)`]: {
    question: r`A shelf can hold at most $180$ pounds. It already holds $3$ bins that weigh $20$ pounds each. Each box weighs $24$ pounds. What is the greatest number of boxes that can be added to the shelf?`,
    options: [r`$4$`, r`$6$`, r`$7$`, r`$5$`],
    correctAnswer: 3,
    explanation: r`The bins use $60$ pounds, leaving $120$, and $120 \div 24 = 5$ exactly. "At most" allows a load of exactly $180$ pounds, so $5$ boxes fit. $4$ steps an exact answer down for no reason, $7$ forgets the bins ($180 \div 24 = 7.5$), and $6$ would put $204$ pounds on the shelf.`,
  },
  [r`Asked for an expression like $2x - 5$, not $x$`]: {
    question: r`If $4(x - 2) = x + 13$, what does $3x - 4$ equal?`,
    options: [r`$3$`, r`$7$`, r`$17$`, r`$21$`],
    correctAnswer: 2,
    explanation: r`$4x - 8 = x + 13$ gives $3x = 21$, so $3x - 4 = 21 - 4 = 17$. $7$ is $x$ itself and $21$ is $3x$, both steps on the way. $3$ is $x - 4$, which leaves out the multiplier.`,
  },
  [r`Desmos speed move for one-variable equations`]: {
    question: r`To solve $3(x - 2) + 1 = 3x + 4$, a student graphs $y = 3(x - 2) + 1$ and $y = 3x + 4$ in the graphing calculator and sees two parallel lines. What does the graph show about the equation?`,
    options: [r`It has no solution, because the two lines never meet`, r`It has one solution, at the $y$-intercept of a line`, r`It has infinitely many, because the slopes are equal`, r`It has two solutions, one for each line on the graph`],
    correctAnswer: 0,
    explanation: r`A solution is an $x$-value where the two graphs meet, and parallel lines never meet, so there is no solution (the equation reduces to $-5 = 4$). Equal slopes give infinitely many solutions only when the lines also coincide. A $y$-intercept belongs to one line and is not a crossing point, and two lines never give two solutions.`,
  },
  [r`Find the constant when both sides are fractions: what is the first move?`]: {
    question: r`Every real number $x$ satisfies $\frac{6x + k}{4} = \frac{9x - 15}{6}$, where $k$ is a constant. What is $k$?`,
    options: [r`$-15$`, r`$-10$`, r`$10$`, r`$-30$`],
    correctAnswer: 1,
    explanation: r`Multiplying both sides by $12$ gives $18x + 3k = 18x - 30$, so $3k = -30$ and $k = -10$. $-15$ matches $k$ to the other numerator without clearing the denominators. $-30$ stops at $3k$, and $10$ has the wrong sign.`,
  },
  [r`While solving, $x$ cancels from both sides. How many solutions are there?`]: {
    question: r`How many real numbers $x$ satisfy $2(3x + 4) - 6x = 8$?`,
    options: [r`No solutions`, r`One solution`, r`Two solutions`, r`Infinitely many`],
    correctAnswer: 3,
    explanation: r`The left side is $6x + 8 - 6x = 8$, so the equation becomes $8 = 8$. That statement is true whatever $x$ is, so every real number works. "No solutions" would need a false statement such as $8 = 5$, and a linear equation with $x$ gone cannot have exactly one or two solutions.`,
  },
  [r`'Exactly three times as many': which quantity gets the multiplier?`]: {
    question: r`A city library has $520$ old atlases and gives away $20$ each month. A school library has $40$ atlases and receives $10$ each month. How many atlases does the school library have when the city library has exactly four times as many as the school library?`,
    options: [r`$6$`, r`$200$`, r`$100$`, r`$400$`],
    correctAnswer: 2,
    explanation: r`The multiplier goes on the smaller amount: $520 - 20t = 4(40 + 10t)$, so $360 = 60t$ and $t = 6$. The school library then has $40 + 60 = 100$ atlases, and the city library has $400$, four times as many. $6$ is the number of months, $400$ is the city library's count, and $200$ is the count when the two are equal.`,
  },
  [r`A job goes from $\frac{1}{5}$ done to $\frac{1}{2}$ done after $90$ more units: how do you find the whole?`]: {
    question: r`Tovah has read $\frac{1}{3}$ of a novel. After reading $70$ more pages, she has read $\frac{1}{2}$ of it. How many pages does she still have to read?`,
    options: [r`$140$`, r`$210$`, r`$350$`, r`$420$`],
    correctAnswer: 1,
    explanation: r`The $70$ pages are $\frac{1}{2} - \frac{1}{3} = \frac{1}{6}$ of the novel, so it has $420$ pages, and half of it, $210$ pages, is still unread. $420$ is the whole novel. $140$ treats the $70$ pages as $\frac{1}{2}$ of the novel, and $350$ subtracts only the $70$ pages.`,
  },
  [r`A flat fee plus a rate, and you know two bills: how do you price a third?`]: {
    question: r`A bike shop rents bikes for a flat fee plus a fixed amount per hour. A $2$-hour rental costs $19$ dollars and a $5$-hour rental costs $34$ dollars. What does a $7$-hour rental cost?`,
    options: [r`$44$ dollars`, r`$35$ dollars`, r`$47.60$ dollars`, r`$66.50$ dollars`],
    correctAnswer: 0,
    explanation: r`The hourly amount is $\frac{34 - 19}{5 - 2} = 5$ dollars, so $2$ more hours than the $5$-hour rental cost $34 + 10 = 44$ dollars. $35$ dollars leaves out the $9$ dollar fee. $47.60$ and $66.50$ dollars scale the $5$-hour and $2$-hour prices in proportion, which fails because the fee is paid once.`,
  },
  [r`The first hour costs more than each additional hour: greatest number of hours on a budget?`]: {
    question: r`A rowboat rents for $15$ dollars for the first hour and $6$ dollars for each additional hour. Imre has $50$ dollars. What is the greatest whole number of hours Imre can rent the rowboat?`,
    options: [r`$5$`, r`$7$`, r`$8$`, r`$6$`],
    correctAnswer: 3,
    explanation: r`After the first hour, $35$ dollars remain, and $35 \div 6 \approx 5.8$, so $5$ additional hours and $6$ hours in all (cost: $45$ dollars). $5$ leaves out the first hour, $7$ rounds up and would cost $51$ dollars, and $8$ divides the whole $50$ dollars by $6$.`,
  },
  [r`Two rates with a switch point: what are the steps from the total bill to the amount used?`]: {
    question: r`A plumber charges $70$ dollars per hour for the first $3$ hours of a job and $50$ dollars per hour after that. One job cost $410$ dollars. How many hours did the job take?`,
    options: [r`$4$`, r`$6$`, r`$7$`, r`$8$`],
    correctAnswer: 2,
    explanation: r`The first $3$ hours cost $210$ dollars. The remaining $200$ dollars pays for $200 \div 50 = 4$ more hours, so the job took $7$ hours. $4$ leaves out the first $3$ hours, $8$ prices every hour at $50$ dollars, and $6$ prices every hour at $70$ dollars.`,
  },
  [r`The inequality is solved, but the question asks for the SUM or the NUMBER of possible integer values`]: {
    question: r`The positive integer $n$ satisfies $3(n + 1) \le 2n + 8$. What do all the possible values of $n$ add up to?`,
    options: [r`$15$`, r`$5$`, r`$10$`, r`$21$`],
    correctAnswer: 0,
    explanation: r`$3n + 3 \le 2n + 8$ gives $n \le 5$, so $n$ can be $1$ through $5$, which add up to $15$. $5$ is the greatest value, not the total. $10$ leaves out $5$ as if the inequality were strict, and $21$ lets in $6$, which fails because $21 \le 20$ is false.`,
  },
  [r`Only some integers count: the value must be a multiple of $5$, or odd, or even`]: {
    question: r`An oven dial reading $s$ must satisfy $|s - 62| \le 9$, and the dial only stops at multiples of $5$. How many dial readings are allowed?`,
    options: [r`$3$`, r`$5$`, r`$19$`, r`$4$`],
    correctAnswer: 3,
    explanation: r`$|s - 62| \le 9$ means $53 \le s \le 71$. The multiples of $5$ in that range are $55$, $60$, $65$ and $70$, so $4$ readings are allowed. $19$ counts every integer from $53$ to $71$, $3$ misses one of the multiples, and $5$ lets in $50$ or $75$, which lie outside the range.`,
  },
  [r`A fee is waived once the order reaches a threshold (free delivery at a set amount)`]: {
    question: r`A shop delivers free on orders of $40$ dollars or more and charges $6$ dollars for delivery otherwise. Mugs cost $9.50$ dollars each. Halima will pay at most $48$ dollars in all. What is the greatest number of mugs she can buy?`,
    options: [r`$3$`, r`$5$`, r`$4$`, r`$6$`],
    correctAnswer: 1,
    explanation: r`With delivery, $9.50n + 6 \le 48$ gives $n \le 4.4$, so $4$ mugs. But $5$ mugs cost $47.50$ dollars, which earns free delivery and fits the limit, while $6$ mugs cost $57$ dollars. So the answer is $5$, and $4$ comes from the with-delivery case alone.`,
  },
}
