import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-systems-linear-equations-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`System with constant $k$ has NO solution — fastest method?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the $xy$-plane, the lines $5x - 2y = 7$ and $kx + 8y = 3$ never intersect, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$-20$`, r`$20$`, r`$-4$`, r`$40$`],
        correctAnswer: 0,
        explanation: r`The $y$-coefficients give the factor $8 \div (-2) = -4$, so $k = 5(-4) = -20$. The constants do not follow it, since $7(-4) = -28 \ne 3$, so the lines are parallel and distinct. The value $20$ drops the sign of the factor, $-4$ is the factor itself, and $40$ is the product $5 \cdot 8$.`,
      },
      {
        question: r`The equations $9x + 6y = 4$ and $3x + ky = 10$ have no ordered pair $(x, y)$ in common, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$18$`, r`$\frac{1}{3}$`, r`$6$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`From $9$ to $3$ the factor is $\frac{1}{3}$, so $k = 6 \cdot \frac{1}{3} = 2$, and $4 \cdot \frac{1}{3} \ne 10$ keeps the lines distinct. The value $18$ multiplies by $3$, running the factor backward. The value $\frac{1}{3}$ is the factor itself and $6$ copies the coefficient without scaling it.`,
      },
      {
        question: r`The lines $2x + ky = 5$ and $7x + 21y = 1$ are drawn in the $xy$-plane, and they turn out to be parallel and distinct. What is the value of the constant $k$?`,
        options: [r`$\frac{147}{2}$`, r`$\frac{7}{2}$`, r`$6$`, r`$42$`],
        correctAnswer: 2,
        explanation: r`The first equation times $\frac{7}{2}$ must match the left side of the second, so $k \cdot \frac{7}{2} = 21$ and $k = 6$. The value $\frac{147}{2}$ multiplies $21$ by $\frac{7}{2}$ when the factor runs the other way. The value $\frac{7}{2}$ is the factor itself and $42$ is the product $2 \cdot 21$.`,
      },
      {
        question: r`No ordered pair $(x, y)$ satisfies both $4x + 10y = 6$ and $6x + ky = c$, where $k$ and $c$ are constants. Which choice gives possible values of $k$ and $c$?`,
        options: [r`$k = 15$ and $c = 9$`, r`$k = 15$ and $c = 4$`, r`$k = 10$ and $c = 9$`, r`$k = 12$ and $c = 4$`],
        correctAnswer: 1,
        explanation: r`The factor from $4$ to $6$ is $\frac{3}{2}$, so $k$ must be $10 \cdot \frac{3}{2} = 15$, and $c$ must NOT be $6 \cdot \frac{3}{2} = 9$. With $k = 15$ and $c = 9$ the equations are the same line, which gives infinitely many solutions. With $k = 10$ or $k = 12$ the left sides are not proportional, so there is exactly one solution.`,
      },
      {
        question: r`The graphs of $ax + 12y = 30$ and $5x + 4y = 1$ are parallel lines that never cross. What must the constant $a$ equal?`,
        options: [r`$\frac{5}{3}$`, r`$15$`, r`$3$`, r`$60$`],
        correctAnswer: 1,
        explanation: r`The second equation times $3$ matches the $y$-coefficient of the first, because $4 \cdot 3 = 12$, so $a = 5 \cdot 3 = 15$; the constants differ since $1 \cdot 3 \ne 30$. The value $\frac{5}{3}$ divides by the factor when it should multiply. The value $3$ is the factor and $60$ is the product $5 \cdot 12$.`,
      },
      {
        question: r`The lines $-8x + 3y = 2$ and $kx - 12y = 2$ are parallel and distinct, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$-32$`, r`$-4$`, r`$32$`, r`$96$`],
        correctAnswer: 2,
        explanation: r`The $y$-coefficients give the factor $-12 \div 3 = -4$, so $k = -8(-4) = 32$. The constants do not match, since $2(-4) = -8 \ne 2$. The value $-32$ forgets that a negative factor flips the sign of $-8$, the value $-4$ is the factor, and $96$ is the product $8 \cdot 12$.`,
      },
    ],
  },
  [r`System has infinitely many solutions — what's the structure?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The equations $5x + 2y = 4$ and $15x + py = q$ are satisfied by infinitely many pairs $(x, y)$, where $p$ and $q$ are constants. What is the value of $p + q$?`,
        options: [r`$18$`, r`$6$`, r`$12$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`The factor from $5$ to $15$ is $3$, and it applies to every piece: $p = 2 \cdot 3 = 6$ and $q = 4 \cdot 3 = 12$, so $p + q = 18$. The values $6$ and $12$ are $p$ alone and $q$ alone. The value $14$ scales the constant but leaves $p = 2$.`,
      },
      {
        question: r`In the $xy$-plane, the graphs of $14x + 21y = 35$ and $2x + my = n$ are the same line, where $m$ and $n$ are constants. What is the value of $mn$?`,
        options: [r`$8$`, r`$735$`, r`$3$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`From $14$ to $2$ the factor is $\frac{1}{7}$, so $m = 21 \cdot \frac{1}{7} = 3$ and $n = 35 \cdot \frac{1}{7} = 5$, and $mn = 15$. The value $8$ is the sum $m + n$, the value $735$ multiplies the unscaled $21$ and $35$, and $3$ is $m$ alone.`,
      },
      {
        question: r`Which equation has a graph identical to the graph of $4x - 6y = 10$ in the $xy$-plane?`,
        options: [r`$6x - 9y = 15$`, r`$6x - 9y = 10$`, r`$6x + 9y = 15$`, r`$8x - 12y = 15$`],
        correctAnswer: 0,
        explanation: r`Multiplying every piece of $4x - 6y = 10$ by $\frac{3}{2}$ gives $6x - 9y = 15$, the same line. The equation $6x - 9y = 10$ scales the coefficients but not the constant, so it is a parallel line with no common point. The equation $6x + 9y = 15$ changes a sign, and $8x - 12y = 15$ uses a factor of $2$ on the left and $\frac{3}{2}$ on the right.`,
      },
      {
        question: r`The lines $\frac{1}{2}x + 3y = 4$ and $ax + by = 12$ coincide, where $a$ and $b$ are constants. What is the value of $a + b$?`,
        options: [r`$\frac{7}{2}$`, r`$9$`, r`$\frac{21}{2}$`, r`$\frac{27}{2}$`],
        correctAnswer: 2,
        explanation: r`The constants give the factor $12 \div 4 = 3$, so $a = \frac{1}{2} \cdot 3 = \frac{3}{2}$ and $b = 3 \cdot 3 = 9$, and $a + b = \frac{21}{2}$. The value $\frac{7}{2}$ adds the coefficients without scaling them, $9$ is $b$ alone, and $\frac{27}{2}$ is the product $ab$.`,
      },
      {
        question: r`Every solution of $7x + 2y = 3$ is also a solution of $ax + by = 12$, and the reverse is true as well, where $a$ and $b$ are constants. What is the value of $a - b$?`,
        options: [r`$36$`, r`$5$`, r`$28$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`The two equations describe one line, so the second is $4$ times the first, because $12 = 3 \cdot 4$. Then $a = 28$ and $b = 8$, and $a - b = 20$. The value $36$ is $a + b$, the value $5$ subtracts the unscaled coefficients, and $28$ is $a$ alone.`,
      },
      {
        question: r`Each point on the line $8x + 12y = 44$ also lies on the line $2x + 3y = c$, where $c$ is a constant. What is the value of $c$?`,
        options: [r`$176$`, r`$11$`, r`$4$`, r`$22$`],
        correctAnswer: 1,
        explanation: r`The second equation is $4$ times the first, since $2 \cdot 4 = 8$ and $3 \cdot 4 = 12$, so $4c = 44$ and $c = 11$. The value $176$ multiplies $44$ by $4$ when the factor runs the other way. The value $4$ is the factor itself and $22$ divides by $2$ only.`,
      },
    ],
  },
  [r`Scale factor sign trap (coefficients with opposite signs)`]: {
    kind: 'calc',
    more: [
      {
        question: r`In the system $4x + 3y = 2$ and $-12x + ky = 5$, $k$ is a constant. For what value of $k$ are the two lines parallel and distinct?`,
        options: [r`$-9$`, r`$9$`, r`$-3$`, r`$-36$`],
        correctAnswer: 0,
        explanation: r`The factor is $-12 \div 4 = -3$, so $k = 3(-3) = -9$, and the constants differ because $2(-3) = -6 \ne 5$. The value $9$ drops the negative sign of the factor, $-3$ is the factor itself, and $-36$ multiplies $-12$ by $3$.`,
      },
      {
        question: r`The equations $-2x + 5y = 6$ and $8x + by = c$ have the same graph in the $xy$-plane, where $b$ and $c$ are constants. What is the value of $b + c$?`,
        options: [r`$44$`, r`$4$`, r`$-44$`, r`$-4$`],
        correctAnswer: 2,
        explanation: r`The factor is $8 \div (-2) = -4$, so $b = 5(-4) = -20$ and $c = 6(-4) = -24$, and $b + c = -44$. The value $44$ uses a factor of $4$ and loses both signs. The values $4$ and $-4$ come from flipping the sign of only one of the two constants.`,
      },
      {
        question: r`The lines $3x - 7y = 1$ and $kx + 14y = 9$ have no point in common, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$6$`, r`$-2$`, r`$42$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`The $y$-coefficients give the factor $14 \div (-7) = -2$, so $k = 3(-2) = -6$, and $1(-2) \ne 9$ keeps the lines distinct. The value $6$ ignores the opposite signs of $-7$ and $14$. The value $-2$ is the factor and $42$ is the product $3 \cdot 14$.`,
      },
      {
        question: r`For what value of the constant $k$ is there no ordered pair $(x, y)$ that satisfies both $-5x - 2y = 3$ and $kx + 6y = 1$?`,
        options: [r`$-15$`, r`$15$`, r`$-3$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`The factor is $6 \div (-2) = -3$, and it turns $-5$ into $k = -5(-3) = 15$. The constants differ, since $3(-3) = -9 \ne 1$. The value $-15$ scales by $3$ and keeps the old sign, $-3$ is the factor, and $30$ is the product $5 \cdot 6$.`,
      },
      {
        question: r`Every point that satisfies $8x - 12y = 20$ also satisfies $ax + 9y = c$, and every point that satisfies the second also satisfies the first, where $a$ and $c$ are constants. What is the value of $c$?`,
        options: [r`$15$`, r`$-6$`, r`$-15$`, r`$-\frac{3}{4}$`],
        correctAnswer: 2,
        explanation: r`The factor is $9 \div (-12) = -\frac{3}{4}$, and the constant follows it: $c = 20 \cdot \left(-\frac{3}{4}\right) = -15$. The value $15$ drops the sign of the factor. The value $-6$ is $a$, the other constant, and $-\frac{3}{4}$ is the factor itself.`,
      },
      {
        question: r`The lines $x - 4y = 3$ and $kx + 2y = 5$ have the same slope but different $y$-intercepts, where $k$ is a constant. What is the value of $k$?`,
        options: [r`$\frac{1}{2}$`, r`$-2$`, r`$2$`, r`$-\frac{1}{2}$`],
        correctAnswer: 3,
        explanation: r`The factor is $2 \div (-4) = -\frac{1}{2}$, so $k = 1 \cdot \left(-\frac{1}{2}\right) = -\frac{1}{2}$, and $3 \cdot \left(-\frac{1}{2}\right) \ne 5$. The value $\frac{1}{2}$ drops the sign. The values $-2$ and $2$ turn the ratio upside down, dividing $-4$ by $2$.`,
      },
    ],
  },
  [r`Mirrored coefficients: $6x + 5y = 49$ and $5x + 6y = 50$`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $2x + 9y = 42$ and $9x + 2y = 35$, what is the value of $x + y$?`,
        options: [r`$77$`, r`$7$`, r`$1$`, r`$-1$`],
        correctAnswer: 1,
        explanation: r`Adding gives $11x + 11y = 77$, so $x + y = 7$. The value $77$ is the total before dividing by $11$. Subtracting gives $7y - 7x = 7$, so $1$ is $y - x$ and $-1$ is $x - y$, the combination that was not asked for.`,
      },
      {
        question: r`If $2x + 7y = 15$ and $7x + 2y = 30$, what is the value of $y - x$?`,
        options: [r`$-3$`, r`$3$`, r`$5$`, r`$-15$`],
        correctAnswer: 0,
        explanation: r`First minus second gives $-5x + 5y = -15$, so $y - x = -3$. The value $3$ is $x - y$, the same size with the opposite sign. The value $5$ is $x + y$, from adding to get $9x + 9y = 45$, and $-15$ is the difference before dividing by $5$.`,
      },
      {
        question: r`At a fair, $5$ ride tickets and $3$ game tickets cost $34$ dollars, and $3$ ride tickets and $5$ game tickets cost $30$ dollars. How many dollars more does a ride ticket cost than a game ticket?`,
        options: [r`$8$`, r`$4$`, r`$2$`, r`$5$`],
        correctAnswer: 2,
        explanation: r`Subtracting the second purchase from the first gives $2r - 2g = 4$, so a ride ticket costs $2$ dollars more. The value $8$ is the cost of one of each, from adding to get $8r + 8g = 64$. The value $4$ is the difference before dividing by $2$, and $5$ is the price of a ride ticket alone.`,
      },
      {
        question: r`If $6a + 11b = 74$ and $11a + 6b = 79$, what is the value of $2(a + b)$?`,
        options: [r`$9$`, r`$153$`, r`$2$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`Adding gives $17a + 17b = 153$, so $a + b = 9$ and $2(a + b) = 18$. The value $9$ stops one step short of the ask and $153$ is the total before dividing. The value $2$ is $2(a - b)$, from subtracting the equations instead.`,
      },
      {
        question: r`If $9x + 5y = 17$ and $5x + 9y = 39$, what is the value of $x + y$?`,
        options: [r`$4$`, r`$56$`, r`$-\frac{11}{2}$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`Adding gives $14x + 14y = 56$, so $x + y = 4$. The value $56$ is the total before dividing and $14$ is the common coefficient, not the answer. The value $-\frac{11}{2}$ is $x - y$, from subtracting to get $4x - 4y = -22$.`,
      },
      {
        question: r`If $x + 4y = 26$ and $4x + y = 14$, what is the value of $x - y$?`,
        options: [r`$4$`, r`$-4$`, r`$8$`, r`$-12$`],
        correctAnswer: 1,
        explanation: r`Second minus first gives $3x - 3y = -12$, so $x - y = -4$. The value $4$ is $y - x$, from subtracting in the other order. The value $8$ is $x + y$, from adding to get $5x + 5y = 40$, and $-12$ is the difference before dividing by $3$.`,
      },
    ],
  },
  [r`Asked for $x + y$, the cost of one of each, or an expression like $4x + 2y$: what do you check before solving for $x$ and $y$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $7x - 2y = 25$ and $3x + 6y = 15$, what is the value of $5x + 2y$?`,
        options: [r`$40$`, r`$10$`, r`$80$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`Adding gives $10x + 4y = 40$, which is twice the ask, so $5x + 2y = 20$. The value $40$ is the sum, not halved. The value $10$ halves twice and $80$ doubles when it should halve.`,
      },
      {
        question: r`If $9a + 4b = 50$ and $6a + b = 29$, what is the value of $a + b$?`,
        options: [r`$21$`, r`$7$`, r`$3$`, r`$79$`],
        correctAnswer: 1,
        explanation: r`Subtracting the second equation from the first gives $3a + 3b = 21$, so $a + b = 7$. The value $21$ is the difference before dividing by $3$, and $3$ is the common coefficient. The value $79$ adds the constants, although the sum $15a + 5b$ does not have equal coefficients.`,
      },
      {
        question: r`If $4x + 7y = 31$ and $2x - y = 5$, what is the value of $x + y$?`,
        options: [r`$6$`, r`$36$`, r`$26$`, r`$13$`],
        correctAnswer: 0,
        explanation: r`Adding gives $6x + 6y = 36$, so $x + y = 6$. The value $36$ is the sum before dividing by $6$. The value $26$ is the difference of the constants, which belongs to $2x + 8y$, and $13$ is that value halved, the value of $x + 4y$.`,
      },
      {
        question: r`At a supply shop, $3$ pens and $8$ pads cost $30$ dollars, and $7$ pens and $2$ pads cost $20$ dollars. How many dollars do $2$ pens and $2$ pads cost?`,
        options: [r`$5$`, r`$50$`, r`$10$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`Adding the purchases gives $10p + 10d = 50$, so one of each costs $5$ dollars and two of each cost $10$. The value $5$ is one of each, a step short. The value $50$ is ten of each, and $25$ is five of each.`,
      },
      {
        question: r`If $5x + 3y = 44$ and $x - y = 4$, what is the value of $3x + y$?`,
        options: [r`$48$`, r`$12$`, r`$40$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`Adding gives $6x + 2y = 48$, which is twice the ask, so $3x + y = 24$. The value $48$ is the sum, not halved, and $12$ halves it twice. The value $40$ comes from subtracting, which gives $4x + 4y = 40$, a multiple of $x + y$ and not of the ask.`,
      },
      {
        question: r`If $11x + 5y = 9$ and $3x - 3y = 1$, what is the value of $x + y$?`,
        options: [r`$8$`, r`$1$`, r`$10$`, r`$\frac{1}{8}$`],
        correctAnswer: 1,
        explanation: r`Subtracting the second equation from the first gives $8x + 8y = 8$, so $x + y = 1$. The value $8$ is the difference before dividing. The value $10$ adds the constants, although $14x + 2y$ is not a multiple of $x + y$, and $\frac{1}{8}$ divides $1$ by $8$.`,
      },
    ],
  },
  [r`Break-even problem asks about the COMPETITOR`]: {
    kind: 'calc',
    more: [
      {
        question: r`A drone maker spends $2{,}400 + 30n$ dollars to build $n$ drones and receives $70n$ dollars for them. A rival spends $3{,}000 + 25n$ dollars to build $n$ drones. For the value of $n$ at which the drone maker's revenue equals its cost, what is the rival's cost, in dollars?`,
        options: [r`$4{,}500$`, r`$4{,}200$`, r`$60$`, r`$3{,}000$`],
        correctAnswer: 0,
        explanation: r`The drone maker breaks even when $2{,}400 + 30n = 70n$, so $n = 60$. The rival's cost is $3{,}000 + 25(60) = 4{,}500$ dollars. The value $4{,}200$ is the drone maker's own figure at break-even, $60$ is a number of drones, and $3{,}000$ is the rival's fixed cost.`,
      },
      {
        question: r`Studio A pays $900 + 15n$ dollars to run $n$ classes and takes in $45n$ dollars. Studio B takes in $40n$ dollars for $n$ classes. At the number of classes for which Studio A's income equals its cost, how many dollars does Studio B take in?`,
        options: [r`$1{,}350$`, r`$30$`, r`$1{,}200$`, r`$900$`],
        correctAnswer: 2,
        explanation: r`Studio A breaks even when $900 + 15n = 45n$, so $n = 30$. Studio B then takes in $40(30) = 1{,}200$ dollars. The value $1{,}350$ is Studio A's own income at that point, the wrong studio. The value $30$ is the number of classes and $900$ is Studio A's fixed cost.`,
      },
      {
        question: r`A bottler's monthly cost to fill $n$ cases is $1{,}500 + 4n$ dollars and its monthly revenue is $9n$ dollars. A competitor's monthly cost to fill $n$ cases is $2{,}000 + 3n$ dollars. When the bottler's cost and revenue are equal, what is the competitor's cost for that many cases, in dollars?`,
        options: [r`$2{,}700$`, r`$2{,}900$`, r`$300$`, r`$2{,}000$`],
        correctAnswer: 1,
        explanation: r`Setting $1{,}500 + 4n = 9n$ gives $n = 300$ cases. The competitor's cost is $2{,}000 + 3(300) = 2{,}900$ dollars. The value $2{,}700$ is the bottler's own cost and revenue at break-even, $300$ is the number of cases, and $2{,}000$ leaves out the competitor's cost per case.`,
      },
      {
        question: r`A print shop spends $350 + 2n$ dollars to print $n$ banners and charges $9n$ dollars for them. A second shop spends $200 + 6n$ dollars to print $n$ banners. At the number of banners for which the first shop's charges just cover its spending, how many dollars does the second shop spend?`,
        options: [r`$450$`, r`$50$`, r`$500$`, r`$200$`],
        correctAnswer: 2,
        explanation: r`The first shop breaks even when $350 + 2n = 9n$, so $7n = 350$ and $n = 50$. The second shop spends $200 + 6(50) = 500$ dollars. The value $450$ is the first shop's own total at break-even, $50$ is the number of banners, and $200$ is the second shop's fixed cost.`,
      },
      {
        question: r`A firm spends $1{,}200 + 10n$ dollars to produce $n$ gadgets and earns $25n$ dollars selling them. A rival earns a profit of $18n - 1{,}000$ dollars on $n$ gadgets. When the firm breaks even, what is the rival's profit, in dollars?`,
        options: [r`$440$`, r`$2{,}000$`, r`$80$`, r`$1{,}440$`],
        correctAnswer: 0,
        explanation: r`The company breaks even when $1{,}200 + 10n = 25n$, so $n = 80$. The competitor's profit is $18(80) - 1{,}000 = 440$ dollars. The value $2{,}000$ is the company's own revenue at break-even and $80$ is the number of units. The value $1{,}440$ is $18(80)$ with the $1{,}000$ never subtracted.`,
      },
      {
        question: r`A farm's weekly cost to grow $n$ crates of lettuce is $800 + 6n$ dollars, and it is paid $14n$ dollars for them. A neighboring farm's weekly cost for $n$ crates is $1{,}000 + 5n$ dollars. In a week when the first farm's payment equals its cost, what is the neighboring farm's cost, in dollars, for the same number of crates?`,
        options: [r`$1{,}400$`, r`$2{,}000$`, r`$100$`, r`$1{,}500$`],
        correctAnswer: 3,
        explanation: r`The first farm breaks even when $800 + 6n = 14n$, so $n = 100$ crates, and the neighbor's cost is $1{,}000 + 5(100) = 1{,}500$ dollars. The value $1{,}400$ is the first farm's own cost at that point. The value $2{,}000$ comes from setting the two costs equal, which gives $n = 200$, and $100$ is the number of crates.`,
      },
    ],
  },
  [r`Mixture problem (two concentrations, target blend)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A metal shop melts an alloy that is $25$ percent copper together with an alloy that is $65$ percent copper to make $80$ kilograms of an alloy that is $40$ percent copper. How many more kilograms of the $25$ percent alloy than of the $65$ percent alloy are used?`,
        options: [r`$20$`, r`$30$`, r`$50$`, r`$32$`],
        correctAnswer: 0,
        explanation: r`With $x + y = 80$ and $0.25x + 0.65y = 32$, substituting $x = 80 - y$ gives $20 + 0.40y = 32$, so $y = 30$ and $x = 50$. The difference is $50 - 30 = 20$ kilograms. The values $30$ and $50$ are the two amounts themselves, and $32$ is the kilograms of copper.`,
      },
      {
        question: r`A shop blends tea costing $6$ dollars per pound with tea costing $14$ dollars per pound into a $32$ pound blend worth $9$ dollars per pound. How many pounds of the $14$ dollar tea are used?`,
        options: [r`$20$`, r`$168$`, r`$12$`, r`$288$`],
        correctAnswer: 2,
        explanation: r`With $x + y = 32$ and $6x + 14y = 9(32) = 288$, substituting $x = 32 - y$ gives $192 + 8y = 288$, so $y = 12$ pounds. The value $20$ is the pounds of the cheaper tea. The value $168$ is the cost of the $14$ dollar tea in dollars, and $288$ is the cost of the whole blend.`,
      },
      {
        question: r`A florist mixes potting soil costing $2$ dollars per kilogram with compost costing $7$ dollars per kilogram to make $50$ kilograms of a mix worth $4$ dollars per kilogram. What is the total cost, in dollars, of the compost used?`,
        options: [r`$20$`, r`$140$`, r`$60$`, r`$200$`],
        correctAnswer: 1,
        explanation: r`With $s + c = 50$ and $2s + 7c = 4(50) = 200$, substituting $s = 50 - c$ gives $100 + 5c = 200$, so $c = 20$ kilograms, which cost $7 \cdot 20 = 140$ dollars. The value $20$ is kilograms, not dollars. The value $60$ is the cost of the $30$ kilograms of soil and $200$ is the cost of the whole mix.`,
      },
      {
        question: r`A dairy combines milk that is $5$ percent fat with cream that is $20$ percent fat to make $300$ liters of a product that is $10$ percent fat. How many liters of the $5$ percent milk are used?`,
        options: [r`$100$`, r`$150$`, r`$30$`, r`$200$`],
        correctAnswer: 3,
        explanation: r`With $x + y = 300$ and $0.05x + 0.20y = 30$, substituting $y = 300 - x$ gives $60 - 0.15x = 30$, so $x = 200$ liters. The value $100$ is the amount of cream, the other ingredient. The value $150$ assumes equal parts, and $30$ is the liters of fat in the product.`,
      },
      {
        question: r`A jeweler melts a metal that is $60$ percent silver with a metal that is $90$ percent silver to make $120$ grams of a metal that is $70$ percent silver. How many grams of the $90$ percent metal are used?`,
        options: [r`$84$`, r`$60$`, r`$40$`, r`$72$`],
        correctAnswer: 2,
        explanation: r`With $x + y = 120$ and $0.60x + 0.90y = 0.70(120) = 84$, substituting $x = 120 - y$ gives $72 + 0.30y = 84$, so $y = 40$ grams. The value $84$ is the grams of silver in the final metal. The value $60$ assumes equal parts, and $72$ is the silver there would be if all $120$ grams were the $60$ percent metal.`,
      },
      {
        question: r`A chemist mixes $x$ milliliters of an $8$ percent acid solution with $y$ milliliters of a $20$ percent acid solution to make $400$ milliliters of an $11$ percent acid solution. Along with $x + y = 400$, which equation models the mixture?`,
        options: [r`$0.08x + 0.20y = 11$`, r`$0.08x + 0.20y = 0.11$`, r`$8x + 20y = 44$`, r`$0.08x + 0.20y = 44$`],
        correctAnswer: 3,
        explanation: r`The acid from each ingredient must add up to the acid in the mixture, which is $0.11(400) = 44$ milliliters, so $0.08x + 0.20y = 44$. A right side of $11$ or $0.11$ uses the target rate without multiplying by the total amount. The equation $8x + 20y = 44$ writes whole-number percents on the left and a decimal-based amount on the right.`,
      },
    ],
  },
  [r`Revenue-from-one-category ask (tickets, baskets, posters)`]: {
    kind: 'calc',
    more: [
      {
        question: r`A garden center sells small plants for $4$ dollars and large plants for $10$ dollars. One day it sold $60$ plants for $384$ dollars. How many dollars came from small plants?`,
        options: [r`$144$`, r`$36$`, r`$240$`, r`$96$`],
        correctAnswer: 0,
        explanation: r`With $s + l = 60$ and $4s + 10l = 384$, all small would be $240$ dollars, and the shortfall $144 \div 6 = 24$ gives the large plants, so there are $36$ small plants. They brought in $36 \cdot 4 = 144$ dollars. The value $36$ is the count, $240$ is the money from large plants, and $96$ is the small price times the large count.`,
      },
      {
        question: r`A rental stand charges $15$ dollars a day for a bike and $25$ dollars a day for a scooter. One day it made $40$ rentals and took in $780$ dollars. How many dollars came from scooters?`,
        options: [r`$18$`, r`$450$`, r`$330$`, r`$550$`],
        correctAnswer: 1,
        explanation: r`All $40$ as bikes would be $600$ dollars, so the shortfall of $180$ divided by $10$ gives $18$ scooters and $22$ bikes. Scooters brought in $18 \cdot 25 = 450$ dollars. The value $18$ is the number of scooters, $330$ is the bike money, and $550$ is the scooter price times the bike count.`,
      },
      {
        question: r`A café sold small coffees for $2.50$ dollars and large coffees for $4$ dollars. It sold $120$ coffees for $375$ dollars. How many dollars came from large coffees?`,
        options: [r`$200$`, r`$50$`, r`$175$`, r`$280$`],
        correctAnswer: 0,
        explanation: r`All small would be $120 \cdot 2.50 = 300$ dollars, so the shortfall of $75$ divided by $1.50$ gives $50$ large and $70$ small. Large coffees brought in $50 \cdot 4 = 200$ dollars. The value $50$ is a count, $175$ is the money from small coffees, and $280$ is the large price times the small count.`,
      },
      {
        question: r`A museum sold $150$ tickets, children's tickets at $6$ dollars and adult tickets at $15$ dollars, for $1{,}530$ dollars in all. How many more dollars came from adult tickets than from children's tickets?`,
        options: [r`$1{,}050$`, r`$10$`, r`$480$`, r`$570$`],
        correctAnswer: 3,
        explanation: r`All children's tickets would be $900$ dollars, so the shortfall of $630$ divided by $9$ gives $70$ adults and $80$ children. Adults paid $1{,}050$ and children $480$, a difference of $570$ dollars. The value $1{,}050$ and $480$ are each category alone, and $10$ is the gap between the two counts.`,
      },
      {
        question: r`A farm stand sold $60$ baskets of fruit, small ones at $11$ dollars and large ones at $18$ dollars, for $828$ dollars. How many dollars came from the small baskets?`,
        options: [r`$432$`, r`$396$`, r`$264$`, r`$36$`],
        correctAnswer: 1,
        explanation: r`All small would be $660$ dollars, so the shortfall of $168$ divided by $7$ gives $24$ large baskets and $36$ small ones. The small baskets brought in $36 \cdot 11 = 396$ dollars. The value $432$ is the money from large baskets, $264$ is the small price times the large count, and $36$ is a count, not dollars.`,
      },
      {
        question: r`A craft stall sold mugs for $7$ dollars and plates for $12$ dollars. It sold $50$ items for $435$ dollars. How many dollars came from mugs?`,
        options: [r`$33$`, r`$204$`, r`$231$`, r`$119$`],
        correctAnswer: 2,
        explanation: r`All mugs would be $350$ dollars, so the shortfall of $85$ divided by $5$ gives $17$ plates and $33$ mugs. Mugs brought in $33 \cdot 7 = 231$ dollars. The value $33$ is the number of mugs, $204$ is the plate money, and $119$ is the mug price times the plate count.`,
      },
    ],
  },
  [r`'A exceeds B by 15' — which subtraction?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Team A's score exceeds Team B's score by $18$, and the two scores total $124$. What is Team B's score?`,
        options: [r`$71$`, r`$62$`, r`$53$`, r`$106$`],
        correctAnswer: 2,
        explanation: r`Exceeds by $18$ means $A = B + 18$, so $2B + 18 = 124$ and $B = 53$, with $A = 71$. The value $71$ is Team A's score, or Team B's if the subtraction is reversed. The value $62$ splits the total evenly and ignores the gap, and $106$ subtracts the gap without halving.`,
      },
      {
        question: r`In an election between two candidates, the winner's vote count exceeded the runner-up's by $27$, and $301$ votes were cast for the two of them. How many votes did the winner receive?`,
        options: [r`$164$`, r`$137$`, r`$274$`, r`$328$`],
        correctAnswer: 0,
        explanation: r`With $W - R = 27$ and $W + R = 301$, adding gives $2W = 328$, so $W = 164$ and $R = 137$. The value $137$ is the runner-up's count. The value $274$ subtracts the gap from the total without halving, and $328$ is $2W$ before dividing by $2$.`,
      },
      {
        question: r`The length and width of a rectangle add up to $24$ centimeters, and $3$ times the width exceeds the length by $4$ centimeters. What is the length, in centimeters?`,
        options: [r`$19$`, r`$7$`, r`$21$`, r`$17$`],
        correctAnswer: 3,
        explanation: r`The sentence gives $3w = l + 4$, so $3w = 28 - w$, $w = 7$ and $l = 17$; check: $21$ exceeds $17$ by $4$. The value $19$ comes from the reversed equation $l = 3w + 4$. The value $7$ is the width and $21$ is $3$ times the width.`,
      },
      {
        question: r`Jordan's savings exceed twice Sam's savings by $12$ dollars, and together they have $87$ dollars. How many dollars does Sam have?`,
        options: [r`$33$`, r`$25$`, r`$62$`, r`$29$`],
        correctAnswer: 1,
        explanation: r`Exceeds by $12$ gives $J = 2S + 12$, so $3S + 12 = 87$ and $S = 25$, with $J = 62$. The value $33$ comes from reversing it to $2S = J + 12$. The value $62$ is Jordan's amount, and $29$ divides the total by $3$ and ignores the $12$.`,
      },
      {
        question: r`The number $x$ exceeds the number $y$ by $9$, and $2x + y = 51$. What is the value of $y$?`,
        options: [r`$11$`, r`$23$`, r`$20$`, r`$14$`],
        correctAnswer: 0,
        explanation: r`Exceeds by $9$ means $x = y + 9$, so $2(y + 9) + y = 51$, $3y = 33$ and $y = 11$, with $x = 20$. The value $23$ comes from the reversed equation $y = x + 9$, which also gives $x = 14$. The value $20$ is $x$, not $y$.`,
      },
      {
        question: r`A club's number of adult members exceeds $3$ times its number of junior members by $8$. The club has $120$ members in all. How many adult members does it have?`,
        options: [r`$88$`, r`$92$`, r`$28$`, r`$84$`],
        correctAnswer: 1,
        explanation: r`The sentence gives $A = 3J + 8$, so $4J + 8 = 120$, $J = 28$ and $A = 92$; check: $92$ exceeds $84$ by $8$. The value $88$ comes from the reversed equation $3J = A + 8$. The value $28$ is the junior count and $84$ is $3$ times it.`,
      },
    ],
  },
  [r`Graphing-calculator route for a word-problem system: what does the intersection give you, and what is left to do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student graphs a company's cost $y = 500 + 20x$ and revenue $y = 45x$, where $x$ is units sold, and reads the intersection $(20, 900)$. The question asks for the profit, revenue minus cost, when $50$ units are sold. What is it, in dollars?`,
        options: [r`$900$`, r`$20$`, r`$750$`, r`$1{,}250$`],
        correctAnswer: 2,
        explanation: r`The intersection is only the break-even point; the ask is at $50$ units. Revenue is $45(50) = 2{,}250$ and cost is $500 + 20(50) = 1{,}500$, so the profit is $750$ dollars. The value $900$ and $20$ are the coordinates of the intersection, and $1{,}250$ is $25 \cdot 50$ with the fixed cost left out.`,
      },
      {
        question: r`Pencils cost $3$ dollars and pens cost $5$ dollars. A student graphs $x + y = 19$ and $3x + 5y = 71$, with $x$ the number of pencils, and reads the intersection $(12, 7)$. The question asks how many more pencils than pens were bought. What is the answer?`,
        options: [r`$12$`, r`$7$`, r`$19$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`The intersection gives $12$ pencils and $7$ pens, but the form of the ask is a difference, so the answer is $12 - 7 = 5$. The values $12$ and $7$ are the two coordinates read straight off the screen, and $19$ is their sum, the total number of items.`,
      },
    ],
  },
}
