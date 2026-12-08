import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-systems-linear-equations-advanced`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`System with constant $k$ has NO solution — fastest method?`]: {
    question: r`For what value of the constant $k$ are the lines $3x + 5y = 8$ and $12x + ky = 9$ parallel, so that no point lies on both?`,
    options: [r`$20$`, r`$4$`, r`$15$`, r`$-20$`],
    correctAnswer: 0,
    explanation: r`The $x$-coefficients give the factor $12 \div 3 = 4$, so $k = 5 \cdot 4 = 20$, and the constants break the pattern because $8 \cdot 4 = 32 \ne 9$. The value $4$ is the factor itself, $15$ is the product $3 \cdot 5$ of the first equation's coefficients, and $-20$ adds a negative sign that nothing in the system supports.`,
  },
  [r`System has infinitely many solutions — what's the structure?`]: {
    question: r`The equations $6x - 15y = 9$ and $ax + by = -3$ describe the same line in the $xy$-plane, where $a$ and $b$ are constants. What is the value of $ab$?`,
    options: [r`$10$`, r`$-10$`, r`$3$`, r`$-90$`],
    correctAnswer: 1,
    explanation: r`The constants give the factor: $-3 = 9 \cdot \left(-\frac{1}{3}\right)$. So $a = 6 \cdot \left(-\frac{1}{3}\right) = -2$ and $b = -15 \cdot \left(-\frac{1}{3}\right) = 5$, and $ab = -10$. The value $10$ loses a sign, $3$ is the sum $a + b$, and $-90$ multiplies the unscaled coefficients $6$ and $-15$.`,
  },
  [r`Scale factor sign trap (coefficients with opposite signs)`]: {
    question: r`In the $xy$-plane, the graphs of $10x - 6y = 7$ and $-15x + ky = 4$ are parallel lines, where $k$ is a constant. What is the value of $k$?`,
    options: [r`$-9$`, r`$-\frac{3}{2}$`, r`$9$`, r`$90$`],
    correctAnswer: 2,
    explanation: r`The factor is $-15 \div 10 = -\frac{3}{2}$, and it flips the sign of $-6$: $k = -6 \cdot \left(-\frac{3}{2}\right) = 9$. The value $-9$ applies the size of the factor without its sign. The value $-\frac{3}{2}$ is the factor itself and $90$ is the product $6 \cdot 15$.`,
  },
  [r`Mirrored coefficients: $6x + 5y = 49$ and $5x + 6y = 50$`]: {
    question: r`The numbers $x$ and $y$ satisfy both $7x + 4y = 51$ and $4x + 7y = 48$. What is the value of $x - y$?`,
    options: [r`$9$`, r`$3$`, r`$-1$`, r`$1$`],
    correctAnswer: 3,
    explanation: r`First minus second gives $3x - 3y = 3$, so $x - y = 1$. The value $9$ is $x + y$, from adding to get $11x + 11y = 99$. The value $3$ is the difference before dividing by $3$, and $-1$ is $y - x$, from subtracting in the other order.`,
  },
  [r`Asked for $x + y$, the cost of one of each, or an expression like $4x + 2y$: what do you check before solving for $x$ and $y$?`]: {
    question: r`At a bakery, $5$ muffins and $2$ teas cost $19$ dollars, and $3$ muffins and $6$ teas cost $21$ dollars. How many dollars do $1$ muffin and $1$ tea cost together?`,
    options: [r`$3$`, r`$5$`, r`$40$`, r`$2$`],
    correctAnswer: 1,
    explanation: r`Adding the purchases gives $8m + 8t = 40$, so one muffin and one tea cost $5$ dollars. The value $40$ is the total for eight of each, before dividing. The values $3$ and $2$ are the price of a muffin and of a tea, which the question never needed.`,
  },
  [r`Break-even problem asks about the COMPETITOR`]: {
    question: r`A bakery's daily cost to make $n$ cakes is $600 + 8n$ dollars, and it earns $20n$ dollars from selling them. A second bakery's daily cost to make $n$ cakes is $450 + 10n$ dollars. On a day when the first bakery exactly breaks even, how many dollars does the second bakery spend to make the same number of cakes?`,
    options: [r`$950$`, r`$1{,}000$`, r`$50$`, r`$450$`],
    correctAnswer: 0,
    explanation: r`Break-even for the first bakery: $600 + 8n = 20n$, so $n = 50$. The second bakery then spends $450 + 10(50) = 950$ dollars. The value $1{,}000$ is the first bakery's own cost and revenue, $50$ is the number of cakes, and $450$ is the second bakery's fixed cost alone.`,
  },
  [r`Mixture problem (two concentrations, target blend)`]: {
    question: r`A technician combines a $10$ percent salt solution with a $30$ percent salt solution, producing $200$ milliliters of an $18$ percent salt solution. How many milliliters of the weaker solution go into it?`,
    options: [r`$80$`, r`$40$`, r`$120$`, r`$36$`],
    correctAnswer: 2,
    explanation: r`With $x + y = 200$ and $0.10x + 0.30y = 0.18(200) = 36$, substituting $y = 200 - x$ gives $60 - 0.20x = 36$, so $x = 120$ milliliters of the $10$ percent solution. The value $80$ is the amount of the stronger solution, the other ingredient. The value $40$ is the difference between the two amounts and $36$ is the milliliters of salt.`,
  },
  [r`Revenue-from-one-category ask (tickets, baskets, posters)`]: {
    question: r`A school play sold student tickets for $5$ dollars each and adult tickets for $12$ dollars each. It sold $70$ tickets for $560$ dollars in all. How many dollars came from adult tickets?`,
    options: [r`$30$`, r`$200$`, r`$480$`, r`$360$`],
    correctAnswer: 3,
    explanation: r`All $70$ at the student price is $350$ dollars, so the shortfall of $210$ divided by $7$ gives $30$ adult tickets and $40$ student tickets. Adult tickets brought in $30 \cdot 12 = 360$ dollars. The value $30$ is a count, not dollars, $200$ is the student money, and $480$ is the adult price times the student count.`,
  },
  [r`'A exceeds B by 15' — which subtraction?`]: {
    question: r`Two positive integers total $36$, and the bigger one exceeds double the other by $6$. What is the smaller integer?`,
    options: [r`$10$`, r`$14$`, r`$26$`, r`$20$`],
    correctAnswer: 0,
    explanation: r`The sentence gives $b = 2s + 6$, so $s + 2s + 6 = 36$ and $s = 10$, with $b = 26$; check: $26$ exceeds $20$ by $6$. The value $14$ comes from the reversed equation $2s = b + 6$. The value $26$ is the bigger integer and $20$ is double the smaller.`,
  },
  [r`Graphing-calculator route for a word-problem system: what does the intersection give you, and what is left to do?`]: {
    question: r`Tickets cost $6$ or $9$ dollars. A student graphs $x + y = 50$ and $6x + 9y = 390$, with $x$ the number of $6$ dollar tickets, and reads the intersection $(20, 30)$. The question asks how many dollars came from $9$ dollar tickets. What is the answer?`,
    options: [r`$30$`, r`$120$`, r`$20$`, r`$270$`],
    correctAnswer: 3,
    explanation: r`The intersection gives the counts: $20$ tickets at $6$ dollars and $30$ at $9$ dollars. The ask is money from one category, so the answer is $30 \cdot 9 = 270$ dollars. The value $30$ is the count read straight off the screen, $120$ is the money from the other category, and $20$ is the other count.`,
  },
  [r`No solution with fraction coefficients: $\frac{3}{5}x + \frac{1}{10}y = 4$ and $6x + ky = 7$`]: {
    question: r`For what value of the constant $k$ are the graphs of $\frac{1}{3}x + \frac{2}{5}y = 4$ and $5x + ky = 9$ parallel lines in the $xy$-plane?`,
    options: [r`$15$`, r`$\frac{2}{5}$`, r`$6$`, r`$2$`],
    correctAnswer: 2,
    explanation: r`The factor from the $x$-coefficients is $5 \div \frac{1}{3} = 15$, so $k = 15 \cdot \frac{2}{5} = 6$, and $4 \cdot 15 = 60 \ne 9$ keeps the lines distinct. The value $15$ is the factor itself, $\frac{2}{5}$ copies the coefficient without scaling it, and $2$ multiplies $\frac{2}{5}$ by $5$ instead of by the factor.`,
  },
  [r`No solution when a line is given in slope-intercept form ($y = mx + b$)`]: {
    question: r`In the $xy$-plane, the lines $10x + 4y = 7$ and $y = mx + 3$ never meet, where $m$ is a constant. What is the value of $m$?`,
    options: [r`$\frac{5}{2}$`, r`$-\frac{5}{2}$`, r`$-\frac{2}{5}$`, r`$\frac{2}{5}$`],
    correctAnswer: 1,
    explanation: r`The first line has slope $-\frac{A}{B} = -\frac{10}{4} = -\frac{5}{2}$, and its $y$-intercept is $\frac{7}{4}$, not $3$, so equal slopes give parallel, distinct lines. The value $\frac{5}{2}$ forgets the negative in $-\frac{A}{B}$, $-\frac{2}{5}$ turns the ratio upside down, and $\frac{2}{5}$ makes both mistakes.`,
  },
  [r`The factor runs one way: infinitely many solutions for $ax + 10y = 25$ and $2x + 4y = c$`]: {
    question: r`The equations $ax + 15y = 36$ and $2x + 5y = c$ have the same graph in the $xy$-plane, where $a$ and $c$ are constants. What is the value of $c$?`,
    options: [r`$108$`, r`$3$`, r`$12$`, r`$36$`],
    correctAnswer: 2,
    explanation: r`The second equation times $3$ gives the first, because $5 \cdot 3 = 15$. So $a = 2 \cdot 3 = 6$, and $3c = 36$ gives $c = 12$. The value $108$ multiplies $36$ by $3$ when the factor runs the other way, $3$ is the factor itself, and $36$ copies the constant without scaling it.`,
  },
  [r`No solution, infinitely many solutions, or exactly one: what decides which?`]: {
    question: r`How many ordered pairs $(x, y)$ satisfy both $4x + 6y = 9$ and $10x + 15y = 20$, and why?`,
    options: [r`Infinitely many: the left sides are proportional`, r`Exactly one: the constants are not proportional`, r`Exactly one: $20$ is not a multiple of $9$`, r`None: the lines are parallel and distinct`],
    correctAnswer: 3,
    explanation: r`The left sides are proportional with factor $\frac{5}{2}$, so the lines are parallel, but $9 \cdot \frac{5}{2} = 22.5 \ne 20$, so they never meet. Proportional left sides alone do not give infinitely many solutions; the constant must follow the same factor. Constants that break the pattern never produce exactly one solution when the coefficients are proportional.`,
  },
  [r`No shortcut: a system asks for an expression such as $x^{2} + y^{2}$`]: {
    question: r`If $x + 2y = 11$ and $3x - y = 5$, what is the value of $x^{2} + y^{2}$?`,
    options: [r`$25$`, r`$49$`, r`$7$`, r`$12$`],
    correctAnswer: 0,
    explanation: r`Neither the sum nor the difference of the equations is useful, so solve: $y = 3x - 5$ gives $x + 6x - 10 = 11$, so $x = 3$ and $y = 4$, and $x^{2} + y^{2} = 9 + 16 = 25$. The value $49$ is $(x + y)^{2}$, $7$ is $x + y$ or $y^{2} - x^{2}$, and $12$ is $xy$.`,
  },
  [r`Two categories, a count and a weighted total: the fast route`]: {
    question: r`A parking lot holds $40$ vehicles, all cars with $4$ wheels or motorcycles with $2$ wheels, and they have $128$ wheels in all. How many cars are in the lot?`,
    options: [r`$16$`, r`$24$`, r`$48$`, r`$64$`],
    correctAnswer: 1,
    explanation: r`Pretend all $40$ are motorcycles: $80$ wheels. The shortfall of $48$ divided by the gap of $2$ wheels gives $24$ cars, leaving $16$ motorcycles. The value $16$ is the motorcycle count, $48$ is the shortfall before dividing, and $64$ divides all $128$ wheels by $2$.`,
  },
  [r`'$3$ times as many child tickets as adult tickets': which equation?`]: {
    question: r`A zoo sold $3$ times as many child tickets as adult tickets. Child tickets cost $4$ dollars and adult tickets $8$ dollars, and ticket sales totaled $560$ dollars. How many child tickets were sold?`,
    options: [r`$28$`, r`$84$`, r`$20$`, r`$112$`],
    correctAnswer: 1,
    explanation: r`With $c = 3a$, the sales are $4(3a) + 8a = 20a = 560$, so $a = 28$ and $c = 84$. The value $28$ is the adult count, $20$ comes from the reversed equation $a = 3c$, which gives $28c = 560$, and $112$ is the total number of tickets.`,
  },
  [r`Mixture speed check: a $26$ percent blend made from a $20$ percent and a $35$ percent ingredient`]: {
    question: r`A $10$ percent solution and a $40$ percent solution are mixed to make $60$ liters of a $30$ percent solution. How many liters of the $40$ percent solution are used?`,
    options: [r`$20$`, r`$30$`, r`$18$`, r`$40$`],
    correctAnswer: 3,
    explanation: r`The target is $20$ away from $10$ and $10$ away from $40$, so the amounts are in the opposite ratio, $10 : 20 = 1 : 2$. The $40$ percent solution, nearer the target, gets $\frac{2}{3}$ of $60$, which is $40$ liters. The value $20$ uses the ratio the wrong way round, $30$ is an even split, and $18$ is the liters of pure solute.`,
  },
  [r`Two travelers start apart and move toward each other until they meet`]: {
    question: r`Two walkers start $18$ kilometers apart and walk toward each other, one at $4$ kilometers per hour and the other at $5$ kilometers per hour. After how many hours do they meet?`,
    options: [r`$2$`, r`$4.5$`, r`$3.6$`, r`$9$`],
    correctAnswer: 0,
    explanation: r`The gap closes at $4 + 5 = 9$ kilometers per hour, so they meet after $18 \div 9 = 2$ hours. The values $4.5$ and $3.6$ divide the gap by one walker's speed alone, as if the other stood still, and $9$ is the closing speed, not a time.`,
  },
  [r`Two quantities change at steady rates: at the moment A is exactly $20$ more than B, what do you set up, and what is planted?`]: {
    question: r`Plant A is $20$ centimeters tall and grows $3$ centimeters per week. Plant B is $4$ centimeters tall and grows $5$ centimeters per week. At the moment Plant B is exactly $6$ centimeters taller than Plant A, how tall is Plant A?`,
    options: [r`$59$`, r`$11$`, r`$53$`, r`$35$`],
    correctAnswer: 2,
    explanation: r`Set $B = A + 6$: $4 + 5w = 20 + 3w + 6$, so $2w = 22$ and $w = 11$ weeks. Plant A is then $20 + 33 = 53$ centimeters and Plant B is $59$. The value $59$ is Plant B, $11$ is the number of weeks, and $35$ puts the $6$ on the wrong side, the moment Plant A leads by $6$.`,
  },
}
