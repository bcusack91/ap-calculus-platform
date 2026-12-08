import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-functions-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A machine's rate (items per minute) and a cost function of the number of items are given, and the question asks for MINUTES`]: {
    kind: 'calc',
    more: [
      {
        question: r`A mill grinds $12$ kilograms of flour per minute. The function $f(k) = 0.5k + 40$ gives the cost, in dollars, of grinding a batch of $k$ kilograms. One batch cost $340$ dollars. For how many minutes did the mill run?`,
        options: [r`$25$`, r`$50$`, r`$56.7$`, r`$600$`],
        correctAnswer: 1,
        explanation: r`Solving $0.5k + 40 = 340$ gives $k = 600$ kilograms, and $600 \div 12 = 50$ minutes. The value $600$ is the kilograms, one link early. Keeping the $40$ dollars in gives $340 \div 0.5 \div 12 \approx 56.7$, and $25$ divides the $300$ dollars by the grinding rate.`,
      },
      {
        question: r`A copier makes $25$ copies per minute. The function $f(n) = 0.04n + 6$ gives the cost, in dollars, of a job of $n$ copies. The copier ran for $18$ minutes on one job. What did the job cost, in dollars?`,
        options: [r`$6.72$`, r`$18$`, r`$24$`, r`$450$`],
        correctAnswer: 2,
        explanation: r`The chain is minutes to copies to dollars: $25 \times 18 = 450$ copies, and $0.04(450) + 6 = 24$ dollars. The value $450$ is the number of copies, one link short. The value $18$ leaves off the $6$-dollar charge, and $6.72$ puts the $18$ minutes into $f$ as if they were copies.`,
      },
      {
        question: r`A press fills $90$ bottles of juice per hour. The function $f(b) = 0.3b + 45$ gives the cost, in dollars, of a run of $b$ bottles. One run cost $207$ dollars. For how many hours did the press run?`,
        options: [r`$6$`, r`$1.8$`, r`$7.7$`, r`$540$`],
        correctAnswer: 0,
        explanation: r`Solving $0.3b + 45 = 207$ gives $0.3b = 162$ and $b = 540$ bottles, and $540 \div 90 = 6$ hours. The value $540$ is the bottles, where the algebra ends. The value $7.7$ keeps the $45$ dollars in, and $1.8$ divides the $162$ dollars by the bottle rate.`,
      },
      {
        question: r`A 3-D printer lays down $5$ grams of plastic per minute. The function $f(g) = 0.08g + 3$ gives the cost, in dollars, of a part that uses $g$ grams. One part cost $51$ dollars. For how many HOURS did the printer run?`,
        options: [r`$600$`, r`$120$`, r`$2.125$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`Solving $0.08g + 3 = 51$ gives $g = 600$ grams, then $600 \div 5 = 120$ minutes, which is $2$ hours. The value $600$ is the grams and $120$ is the minutes, each one link short of what is asked. The value $2.125$ keeps the $3$-dollar charge in before dividing.`,
      },
      {
        question: r`A stamping line makes $15$ badges per minute. The cost, in dollars, of a run of $n$ badges is $f(n) = 0.2n + c$, where $c$ is a fixed set-up charge. A run that lasted $40$ minutes cost $145$ dollars. What is the value of $c$?`,
        options: [r`$25$`, r`$120$`, r`$137$`, r`$600$`],
        correctAnswer: 0,
        explanation: r`The run made $15 \times 40 = 600$ badges, which cost $0.2 \times 600 = 120$ dollars before the charge, so $c = 145 - 120 = 25$. The value $600$ is the badges and $120$ is the cost without the charge, both steps on the way. The value $137$ puts the $40$ minutes into $f$ as if they were badges.`,
      },
      {
        question: r`A bottling line caps $50$ jars per minute. The function $f(n) = 0.06n + 15$ gives the cost, in dollars, of capping $n$ jars. One shift's capping cost $135$ dollars. For how many minutes did the line run?`,
        options: [r`$2.4$`, r`$45$`, r`$2{,}000$`, r`$40$`],
        correctAnswer: 3,
        explanation: r`Solving $0.06n + 15 = 135$ gives $0.06n = 120$ and $n = 2{,}000$ jars, and $2{,}000 \div 50 = 40$ minutes. The value $2{,}000$ is the jars, in the wrong units. The value $45$ keeps the $15$ dollars in, and $2.4$ divides the $120$ dollars by the jar rate.`,
      },
    ],
  },
  [r`A linear cost model $f(x) = mx + b$ in context, and you need x from a given total`]: {
    kind: 'calc',
    more: [
      {
        question: r`A tutor charges $f(x) = 35x + 15$ dollars for $x$ sessions, where the $15$ dollars covers materials. A family paid $295$ dollars. How many sessions did they buy?`,
        options: [r`$8.4$`, r`$8$`, r`$8.9$`, r`$280$`],
        correctAnswer: 1,
        explanation: r`Remove the fixed amount first: $295 - 15 = 280$, and $280 \div 35 = 8$ sessions. Dividing the whole $295$ by $35$ gives about $8.4$. The value $280$ is the dollars left after the materials charge, and $8.9$ adds the $15$ where it had to be subtracted.`,
      },
      {
        question: r`A phone plan bills $f(x) = 0.05x + 22$ dollars in a month with $x$ megabytes of data, where $22$ dollars is the base charge. One month's bill was $37$ dollars. How many megabytes were used?`,
        options: [r`$15$`, r`$300$`, r`$740$`, r`$1{,}180$`],
        correctAnswer: 1,
        explanation: r`Remove the base charge: $37 - 22 = 15$ dollars, and $15 \div 0.05 = 300$ megabytes. The value $740$ divides the whole bill by $0.05$. The value $15$ is the dollars of data, not megabytes, and $1{,}180$ adds the base charge before dividing.`,
      },
      {
        question: r`A truck rental charges $0.60$ dollars per mile plus a fixed fee. A rental of $150$ miles cost $125$ dollars in total. What is the fixed fee, in dollars?`,
        options: [r`$208$`, r`$215$`, r`$35$`, r`$90$`],
        correctAnswer: 2,
        explanation: r`The mileage part is $0.60 \times 150 = 90$ dollars, so the fee is $125 - 90 = 35$ dollars. The value $90$ is the mileage charge, the part that is not the fee. The value $215$ adds the two amounts, and $208$ divides the total by the rate per mile.`,
      },
      {
        question: r`A climbing gym charges $f(x) = mx + 40$ dollars for a month with $x$ visits, where $40$ dollars is the membership fee. A month with $12$ visits cost $124$ dollars. What is the value of $m$?`,
        options: [r`$7$`, r`$10.33$`, r`$13.67$`, r`$84$`],
        correctAnswer: 0,
        explanation: r`Take the fee out first: $124 - 40 = 84$ dollars for $12$ visits, so $m = 84 \div 12 = 7$. Dividing the whole $124$ by $12$ gives about $10.33$. The value $84$ is the total for the visits, not the rate, and $13.67$ adds the fee before dividing.`,
      },
      {
        question: r`A caterer charges $f(x) = 18x + 150$ dollars for an event with $x$ guests, where $150$ dollars is a delivery fee. An event cost $870$ dollars. How many guests were served?`,
        options: [r`$56.7$`, r`$48.3$`, r`$720$`, r`$40$`],
        correctAnswer: 3,
        explanation: r`Remove the delivery fee: $870 - 150 = 720$, and $720 \div 18 = 40$ guests. Dividing the whole $870$ by $18$ gives about $48.3$. The value $720$ is the dollars for food, and $56.7$ adds the fee where it had to be subtracted.`,
      },
      {
        question: r`A print shop charges $f(x) = 0.25x + 60$ dollars for an order of $x$ flyers, where $60$ dollars is a design fee. An order cost $1{,}310$ dollars. How many flyers were ordered?`,
        options: [r`$312.5$`, r`$1{,}250$`, r`$5{,}000$`, r`$5{,}240$`],
        correctAnswer: 2,
        explanation: r`Remove the design fee: $1{,}310 - 60 = 1{,}250$, and $1{,}250 \div 0.25 = 5{,}000$ flyers. Dividing the whole $1{,}310$ by $0.25$ gives $5{,}240$. The value $1{,}250$ is the dollars for printing, and $312.5$ multiplies by $0.25$ where a division was needed.`,
      },
    ],
  },
  [r`$f$ is given by a table, $g$ by a formula, and the equation is $f(g(x)) = k$. Where do you start?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cipher key $f$ has the entries $f(2) = 10$, $f(4) = 6$, $f(6) = 14$ and $f(8) = 2$. Before the key is used, each number is passed through $g(x) = \frac{x}{2} + 1$. Which number $x$ gives $f(g(x)) = 14$?`,
        options: [r`$4$`, r`$6$`, r`$10$`, r`$26$`],
        correctAnswer: 2,
        explanation: r`Outer rule first: $f(6) = 14$, so $g(x) = 6$. Then $\frac{x}{2} + 1 = 6$ gives $x = 10$. The value $6$ is $g(x)$, one step early, and $4$ is $g(6)$, the formula run forward. Skipping the key and solving $\frac{x}{2} + 1 = 14$ gives $26$.`,
      },
      {
        question: r`A pricing grid $f$ lists $f(1) = 12$, $f(3) = 20$, $f(5) = 8$ and $f(7) = 15$. An adjustment rule is $g(x) = 4x - 9$. Which number $x$ gives $f(g(x)) = 15$?`,
        options: [r`$4$`, r`$6$`, r`$7$`, r`$19$`],
        correctAnswer: 0,
        explanation: r`Outer rule first: $f(7) = 15$, so $g(x) = 7$. Then $4x - 9 = 7$ gives $x = 4$. The value $7$ is $g(x)$, reported as if it were $x$, and $19$ is $g(7)$. Skipping the grid and solving $4x - 9 = 15$ gives $6$.`,
      },
      {
        question: r`A seating chart $f$ has the entries $f(-2) = 5$, $f(0) = 1$, $f(2) = -3$ and $f(4) = 9$. A relabeling rule is $g(x) = x + 6$. Which number $x$ gives $f(g(x)) = 5$?`,
        options: [r`$-1$`, r`$-8$`, r`$4$`, r`$-2$`],
        correctAnswer: 1,
        explanation: r`Outer rule first: $f(-2) = 5$, so $g(x) = -2$. Then $x + 6 = -2$ gives $x = -8$. The value $-2$ is $g(x)$, one step early, and $4$ is $g(-2)$, the rule run forward. Skipping the chart and solving $x + 6 = 5$ gives $-1$.`,
      },
      {
        question: r`A scoring chart $f$ lists $f(1) = 4$, $f(4) = 7$, $f(9) = 2$ and $f(16) = 11$. A second rule squares its input: $g(x) = x^{2}$. For which positive number $x$ is $f(g(x)) = 2$?`,
        options: [r`$4.5$`, r`$9$`, r`$81$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Outer rule first: $f(9) = 2$, so $g(x) = 9$. Then $x^{2} = 9$ with $x$ positive gives $x = 3$. The value $9$ is $g(x)$, one step early, and $81$ squares it again. Halving $9$ where a square root was needed gives $4.5$.`,
      },
      {
        question: r`A lookup chart $f$ lists $f(3) = 8$, $f(5) = 1$, $f(7) = 13$ and $f(9) = 6$. A second rule is $g(x) = 2x + 1$. The number $x = 3$ satisfies $f(g(x)) = k$. What is $k$?`,
        options: [r`$13$`, r`$7$`, r`$8$`, r`$17$`],
        correctAnswer: 0,
        explanation: r`Going forward, the inside comes first: $g(3) = 7$, and then $f(7) = 13$. The value $7$ is $g(3)$, with the chart never used. The value $8$ is $f(3)$, which skips $g$, and $17$ is $g(f(3)) = g(8)$, the two rules in the wrong order.`,
      },
      {
        question: r`A game chart $f$ lists $f(1) = 8$, $f(2) = 3$, $f(3) = 8$ and $f(4) = 0$. A second rule is $g(x) = x - 5$. What is the sum of all numbers $x$ for which $f(g(x)) = 8$?`,
        options: [r`$4$`, r`$6$`, r`$14$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`The chart gives $8$ at two inputs, $1$ and $3$, so $g(x) = 1$ or $g(x) = 3$. Undoing $g$ gives $x = 6$ or $x = 8$, and the sum is $14$. The value $4$ adds the two values of $g(x)$. The values $6$ and $8$ are each only one of the two solutions.`,
      },
    ],
  },
  [r`$g(x) = f(4x) + 1$, $f$ is given by a table, and you need $x$ for a given $g$-value`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dosage chart $f$ lists $f(2) = 14$, $f(6) = 9$, $f(12) = 20$ and $f(18) = 5$. An adjusted rule is $g(x) = f(3x) + 4$. Which number $x$ gives $g(x) = 24$?`,
        options: [r`$4$`, r`$6.67$`, r`$12$`, r`$36$`],
        correctAnswer: 0,
        explanation: r`Peel the outside: $f(3x) = 20$. The chart has $f(12) = 20$, so $3x = 12$ and $x = 4$. The value $12$ is the chart input, which is $3x$, and $36$ multiplies by $3$ where a division was needed. Solving $3x + 4 = 24$ without the chart gives about $6.67$.`,
      },
      {
        question: r`A tide chart $f$ lists $f(1) = 10$, $f(4) = 3$, $f(8) = -5$ and $f(24) = 7$. A second gauge follows $g(x) = f(4x) + 1$. Which number $x$ gives $g(x) = 8$?`,
        options: [r`$1.75$`, r`$24$`, r`$6$`, r`$96$`],
        correctAnswer: 2,
        explanation: r`Peel the outside: $f(4x) = 7$. The chart has $f(24) = 7$, so $4x = 24$ and $x = 6$. The value $24$ is the chart input, which is $4x$ and not $x$, and $96$ multiplies by $4$. Solving $4x + 1 = 8$ without the chart gives $1.75$.`,
      },
      {
        question: r`A wage chart $f$ lists $f(3) = 11$, $f(5) = 6$, $f(7) = 2$ and $f(10) = 15$. A part-time rule is $g(x) = f\left(\frac{x}{2}\right) - 3$. Which number $x$ gives $g(x) = 3$?`,
        options: [r`$2.5$`, r`$5$`, r`$12$`, r`$10$`],
        correctAnswer: 3,
        explanation: r`Peel the outside: $f\left(\frac{x}{2}\right) = 6$. The chart has $f(5) = 6$, so $\frac{x}{2} = 5$ and $x = 10$. The value $5$ is the chart input, which is $\frac{x}{2}$, and $2.5$ halves it where it had to be doubled. Solving $\frac{x}{2} - 3 = 3$ without the chart gives $12$.`,
      },
      {
        question: r`A battery chart $f$ lists $f(3) = 7$, $f(6) = -2$, $f(12) = 4$ and $f(24) = 9$. A fast-drain model is $g(x) = f(2x) + 5$. What is $g(3)$?`,
        options: [r`$-2$`, r`$12$`, r`$6$`, r`$3$`],
        correctAnswer: 3,
        explanation: r`Inside first: $2 \times 3 = 6$, then $f(6) = -2$, then add $5$ to get $3$. The value $6$ is the inner value $2x$, and $-2$ is $f(6)$ with the outside step left off. The value $12$ is $f(3) + 5$, which ignores the $2$ inside.`,
      },
      {
        question: r`A drift chart $f$ lists $f(-4) = 10$, $f(-2) = 1$, $f(2) = 8$ and $f(4) = 13$. A corrected rule is $g(x) = f(2x) - 6$. Which number $x$ gives $g(x) = 4$?`,
        options: [r`$-8$`, r`$-2$`, r`$-4$`, r`$5$`],
        correctAnswer: 1,
        explanation: r`Peel the outside: $f(2x) = 10$. The chart has $f(-4) = 10$, so $2x = -4$ and $x = -2$. The value $-4$ is the chart input, which is $2x$, and $-8$ doubles it where it had to be halved. Solving $2x - 6 = 4$ without the chart gives $5$.`,
      },
      {
        question: r`A freight chart $f$ lists $f(10) = 6$, $f(20) = 9$, $f(50) = 12$ and $f(80) = 18$. A bulk rule is $g(x) = 2f(10x)$. Which number $x$ gives $g(x) = 24$?`,
        options: [r`$1.2$`, r`$5$`, r`$50$`, r`$500$`],
        correctAnswer: 1,
        explanation: r`Peel the outside by dividing by $2$: $f(10x) = 12$. The chart has $f(50) = 12$, so $10x = 50$ and $x = 5$. The value $50$ is the chart input, which is $10x$, and $500$ multiplies by $10$. Solving $2(10x) = 24$ without the chart gives $1.2$.`,
      },
    ],
  },
  [r`Graph is translated, then reflected across the $x$-axis`]: {
    kind: 'calc',
    more: [
      {
        question: r`A curve $y = f(x)$ contains $(-1, 6)$. The curve is shifted $5$ to the right and $2$ up, and the shifted curve is then flipped over the $x$-axis to make $y = g(x)$. What is $g(4)$?`,
        options: [r`$-8$`, r`$-4$`, r`$4$`, r`$8$`],
        correctAnswer: 0,
        explanation: r`The shift gives $y = f(x - 5) + 2$ and the flip negates all of it: $g(x) = -f(x - 5) - 2$. So $g(4) = -f(-1) - 2 = -6 - 2 = -8$. The value $8$ forgets the flip, and $-4$ negates only the $f$ term and keeps $+2$. The value $4$ is $6 - 2$, with the shift's sign changed and no flip.`,
      },
      {
        question: r`A curve $y = f(x)$ is shifted $2$ to the left and $6$ up, and the shifted curve is then flipped over the $x$-axis. Which equation describes the final curve?`,
        options: [r`$y = -f(x + 2) + 6$`, r`$y = -f(x - 2) - 6$`, r`$y = -f(x + 2) - 6$`, r`$y = f(-x + 2) - 6$`],
        correctAnswer: 2,
        explanation: r`The shift gives $y = f(x + 2) + 6$, and flipping over the $x$-axis negates the whole right side: $y = -f(x + 2) - 6$. Keeping $+6$ negates only the $f$ term. Using $x - 2$ moves the curve right, not left, and negating $x$ is a flip over the $y$-axis.`,
      },
      {
        question: r`A curve $y = f(x)$ is shifted $1$ to the right and $4$ down, and the shifted curve is then flipped over the $x$-axis to make $y = g(x)$. If $g(3) = 9$, what is $f(2)$?`,
        options: [r`$-13$`, r`$5$`, r`$13$`, r`$-5$`],
        correctAnswer: 3,
        explanation: r`Here $g(x) = -[f(x - 1) - 4] = -f(x - 1) + 4$, so $9 = -f(2) + 4$ and $f(2) = -5$. Negating only the $f$ term gives $-f(2) - 4 = 9$ and $f(2) = -13$. Forgetting the flip gives $f(2) - 4 = 9$ and $13$, and $5$ has the sign of the correct value reversed.`,
      },
      {
        question: r`A parabola has its vertex at $(3, -2)$. It is shifted $2$ to the left and $5$ up, and the shifted parabola is then flipped over the $x$-axis. Where is the vertex of the final parabola?`,
        options: [r`$(1, 3)$`, r`$(1, -3)$`, r`$(1, 7)$`, r`$(5, -3)$`],
        correctAnswer: 1,
        explanation: r`The shift moves the vertex to $(3 - 2, -2 + 5) = (1, 3)$, and the flip negates the $y$-coordinate: $(1, -3)$. The point $(1, 3)$ forgets the flip. The point $(1, 7)$ negates the original $-2$ and then adds $5$, which is the flip done first, and $(5, -3)$ shifts right.`,
      },
      {
        question: r`A curve $y = f(x)$ contains $(4, 2)$. This time the curve is flipped over the $x$-axis FIRST, and the flipped curve is then shifted $2$ to the right and $7$ down to make $y = g(x)$. What is $g(6)$?`,
        options: [r`$5$`, r`$-5$`, r`$-9$`, r`$9$`],
        correctAnswer: 2,
        explanation: r`The flip gives $y = -f(x)$, and the shift is applied afterward, so it is not negated: $g(x) = -f(x - 2) - 7$ and $g(6) = -2 - 7 = -9$. The value $5$ is $-(2 - 7)$, right only if the flip had come last. The value $-5$ forgets the flip, and $9$ has the sign of the correct value reversed.`,
      },
      {
        question: r`The curve $y = x^{2}$ is shifted $3$ to the right and $2$ up, and the shifted curve is then flipped over the $x$-axis to make $y = g(x)$. What is $g(5)$?`,
        options: [r`$6$`, r`$-2$`, r`$-66$`, r`$-6$`],
        correctAnswer: 3,
        explanation: r`The shift gives $y = (x - 3)^{2} + 2$ and the flip gives $g(x) = -(x - 3)^{2} - 2$, so $g(5) = -4 - 2 = -6$. The value $6$ forgets the flip, and $-2$ negates only the squared term and keeps $+2$. Shifting left, with $(x + 3)^{2}$, gives $-64 - 2 = -66$.`,
      },
    ],
  },
  [r`A second machine starts LATER than the first and, at every corresponding age, its output is a fixed percent higher. How do you write it from the first one's function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $v(t)$ gives the liters of water in pool A when its pump has run for $t$ minutes. The water in pool B, $t$ minutes after pool A's pump started, is $0.8v(t - 6)$. Which description of pool B matches this expression?`,
        options: [r`Its pump started $6$ minutes earlier, and it holds $20\%$ less after equal pumping times`, r`Its pump started $6$ minutes later, and it holds $20\%$ less after equal pumping times`, r`Its pump started $6$ minutes later, and it holds $80\%$ less after equal pumping times`, r`Its pump started $6$ minutes earlier, and it holds $80\%$ less after equal pumping times`],
        correctAnswer: 1,
        explanation: r`The input $t - 6$ is smaller than $t$, so pool B's pump has run for $6$ fewer minutes: it started later. The multiplier $0.8$ outside keeps $80\%$ of the output, which is $20\%$ less. An earlier start would be $t + 6$, and $80\%$ less would be a multiplier of $0.2$.`,
      },
      {
        question: r`The function $s(t)$ gives the number of loaves a bakery oven has baked when it has been on for $t$ hours, and $s(5) = 140$. A second oven is switched on $2$ hours later and bakes $50\%$ more loaves than the first oven in any equal running time. How many loaves has the second oven baked $7$ hours after the first oven was switched on?`,
        options: [r`$140$`, r`$142$`, r`$210$`, r`$212$`],
        correctAnswer: 2,
        explanation: r`The second oven is modeled by $1.5s(t - 2)$. At $t = 7$ it has been on for $5$ hours, so it has baked $1.5 \times s(5) = 1.5 \times 140 = 210$ loaves. The value $140$ leaves out the percent. The values $142$ and $212$ add the $2$-hour delay to a number of loaves, but a delay changes the input.`,
      },
    ],
  },
  [r`Two functions chain a quantity to hours and hours to dollars, and you are given a BUDGET in dollars.`]: {
    kind: 'calc',
    more: [
      {
        question: r`Upholstering $n$ chairs takes $h(n) = 1.5n + 3$ hours, and $t$ hours of labor cost $c(t) = 30t$ dollars. The labor budget is $1{,}000$ dollars. What is the greatest number of chairs that can be upholstered without going over the budget?`,
        options: [r`$20$`, r`$21$`, r`$22$`, r`$33$`],
        correctAnswer: 0,
        explanation: r`The budget buys $1{,}000 \div 30 \approx 33.3$ hours, and $1.5n + 3 = 33.3$ gives $n \approx 20.2$, so the greatest whole number is $20$. Rounding up to $21$ needs $34.5$ hours, which costs $1{,}035$ dollars. The value $33$ is the whole hours, and $22$ leaves out the $3$ set-up hours.`,
      },
      {
        question: r`Printing $q$ banners takes $h(q) = 0.25q + 1$ hours, and $t$ hours of press time cost $c(t) = 60t$ dollars. A club has exactly $450$ dollars to spend. How many banners does that pay for?`,
        options: [r`$7.5$`, r`$27$`, r`$26$`, r`$30$`],
        correctAnswer: 2,
        explanation: r`Backward: $60t = 450$ gives $t = 7.5$ hours, and $0.25q + 1 = 7.5$ gives $q = 26$ banners. The value $7.5$ is the hours, one link early. The value $30$ divides the hours by $0.25$ without removing the set-up hour, and $27$ is one banner more than the money covers.`,
      },
      {
        question: r`Assembling $n$ desks takes $h(n) = 0.2n + 4$ hours, and $t$ hours of labor cost $c(t) = 55t$ dollars. What labor budget, in dollars, is needed to assemble $40$ desks?`,
        options: [r`$12$`, r`$440$`, r`$444$`, r`$660$`],
        correctAnswer: 3,
        explanation: r`Forward through the chain: $h(40) = 0.2(40) + 4 = 12$ hours, and $c(12) = 55 \times 12 = 660$ dollars. The value $12$ is the hours, one link short. The value $440$ leaves out the $4$ set-up hours, and $444$ applies the two rules in the wrong order, $h(c(40))$.`,
      },
      {
        question: r`Wiring $n$ solar panels takes $h(n) = 2n + 10$ hours, and $t$ hours of labor cost $c(t) = 45t$ dollars. The labor budget is $4{,}000$ dollars. What is the greatest number of panels that can be wired without going over the budget?`,
        options: [r`$40$`, r`$39$`, r`$88$`, r`$44$`],
        correctAnswer: 1,
        explanation: r`The budget buys $4{,}000 \div 45 \approx 88.9$ hours, and $2n + 10 = 88.9$ gives $n \approx 39.4$, so the greatest whole number is $39$. Rounding up to $40$ needs $90$ hours, which costs $4{,}050$ dollars. The value $88$ is the whole hours, and $44$ leaves out the $10$ set-up hours.`,
      },
      {
        question: r`Sanding $n$ doors takes $h(n) = 0.75n + 3$ hours, and labor costs a fixed number of dollars per hour. A budget of $840$ dollars pays for exactly $28$ doors. What is the labor cost, in dollars per hour?`,
        options: [r`$24$`, r`$30$`, r`$35$`, r`$40$`],
        correctAnswer: 2,
        explanation: r`The $28$ doors take $0.75(28) + 3 = 24$ hours, so the rate is $840 \div 24 = 35$ dollars per hour. The value $24$ is the hours, not a rate. The value $40$ leaves out the $3$ set-up hours, $840 \div 21$, and $30$ divides the budget by the number of doors.`,
      },
      {
        question: r`Framing $n$ prints takes $h(n) = 0.4n + 2$ hours, and $t$ hours of labor cost $c(t) = 35t$ dollars. The labor budget is $500$ dollars. What is the greatest number of prints that can be framed without going over the budget?`,
        options: [r`$14$`, r`$35$`, r`$31$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`The budget buys $500 \div 35 \approx 14.3$ hours, and $0.4n + 2 = 14.3$ gives $n \approx 30.7$, so the greatest whole number is $30$. Rounding up to $31$ needs $14.4$ hours, which costs $504$ dollars. The value $14$ is the whole hours, and $35$ leaves out the $2$ set-up hours.`,
      },
    ],
  },
  [r`A table gives values of $f$, and $g(x) = f(x - 3)$. You must find $g(8)$.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A parking tariff chart $c$ has the entries $c(1) = 4$, $c(2) = 7$, $c(3) = 10$, $c(5) = 14$ and $c(7) = 18$. Late arrivals are billed by $d(x) = c(x - 2)$. What is $d(5)$?`,
        options: [r`$3$`, r`$10$`, r`$12$`, r`$14$`],
        correctAnswer: 1,
        explanation: r`Inside first: $d(5) = c(5 - 2) = c(3) = 10$. The value $3$ is the inner value, not an entry of the chart. The value $14$ is $c(5)$ with the shift ignored, and $12$ is $c(5) - 2$, which moves the shift outside.`,
      },
      {
        question: r`A rainfall chart $f$ has the entries $f(0) = 2$, $f(3) = 8$, $f(6) = 1$, $f(9) = 5$ and $f(12) = 10$. A forecast rule is $g(x) = f(x + 3)$. What is $g(6)$?`,
        options: [r`$1$`, r`$4$`, r`$8$`, r`$5$`],
        correctAnswer: 3,
        explanation: r`Inside first: $g(6) = f(6 + 3) = f(9) = 5$. The value $1$ is $f(6)$ with the shift ignored, and $4$ is $f(6) + 3$, which moves the shift outside. The value $8$ is $f(3)$, the shift taken in the wrong direction.`,
      },
      {
        question: r`A shipping chart $f$ has the entries $f(1) = 6$, $f(4) = 11$, $f(6) = 3$ and $f(9) = 15$. An express rule is $g(x) = f(x - 5) + 2$. What is $g(9)$?`,
        options: [r`$10$`, r`$11$`, r`$13$`, r`$17$`],
        correctAnswer: 2,
        explanation: r`Inside first: $9 - 5 = 4$, then $f(4) = 11$, then add $2$ to get $13$. The value $11$ stops before the outside step. The value $17$ is $f(9) + 2$, which ignores the shift, and $10$ is $f(9) - 5$, which moves the shift outside.`,
      },
      {
        question: r`A payroll chart $f$ has the entries $f(1) = 20$, $f(3) = 16$, $f(5) = 25$ and $f(7) = 30$. A deferred rule is $g(x) = f(x - 4)$. For which number $x$ is $g(x) = 25$?`,
        options: [r`$9$`, r`$5$`, r`$1$`, r`$21$`],
        correctAnswer: 0,
        explanation: r`The chart has $f(5) = 25$, so the inside must be $5$: $x - 4 = 5$ and $x = 9$. The value $5$ is the chart input, which is $x - 4$ and not $x$. The value $1$ undoes the shift in the wrong direction, and $21$ subtracts $4$ from the output.`,
      },
      {
        question: r`A scoring formula is $f(x) = x^{2} - 1$, and a handicap version of it is $g(x) = f(x - 3)$. What is $g(7)$?`,
        options: [r`$4$`, r`$45$`, r`$48$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`Inside first: $g(7) = f(4) = 4^{2} - 1 = 15$. The value $4$ is the inner value, before $f$ is applied. The value $48$ is $f(7)$ with the shift ignored, and $45$ is $f(7) - 3$, which moves the shift outside.`,
      },
      {
        question: r`A ferry chart $f$ has the entries $f(2) = 6$, $f(4) = 1$, $f(6) = 5$ and $f(8) = 9$. A winter rule is $g(x) = f(x - 2)$. What is $g(4) + g(8)$?`,
        options: [r`$6$`, r`$8$`, r`$11$`, r`$10$`],
        correctAnswer: 2,
        explanation: r`Inside first for each term: $g(4) = f(2) = 6$ and $g(8) = f(6) = 5$, so the sum is $11$. The value $10$ is $f(4) + f(8)$, with the shift ignored. The value $8$ adds the two inner values $2$ and $6$, and $6$ subtracts $2$ from each of $f(4)$ and $f(8)$.`,
      },
    ],
  },
  [r`A supply is sold only in whole packs, and the amount needed comes out to a fractional number of packs`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bathroom floor needs $86$ tiles. The tiles are sold only in full boxes of $12$ that cost $30$ dollars each. What is the cost of the tiles, in dollars?`,
        options: [r`$210$`, r`$215$`, r`$240$`, r`$86$`],
        correctAnswer: 2,
        explanation: r`The floor needs $86 \div 12 \approx 7.17$ boxes, so $8$ boxes must be bought: $8 \times 30 = 240$ dollars. Seven boxes cost $210$ dollars but hold only $84$ tiles. The value $215$ pays for $7.17$ boxes, which cannot be bought, and $86$ is the number of tiles.`,
      },
      {
        question: r`A camp cook plans $3$ buns for each of $47$ campers. Buns are sold only in bags of $8$. How many bags must the cook buy?`,
        options: [r`$141$`, r`$18$`, r`$17$`, r`$17.625$`],
        correctAnswer: 1,
        explanation: r`The camp needs $3 \times 47 = 141$ buns, which is $141 \div 8 = 17.625$ bags, so the cook buys $18$. Seventeen bags hold only $136$ buns. A fractional bag cannot be bought, and $141$ is the number of buns.`,
      },
      {
        question: r`Printing $n$ booklets uses $p(n) = 4n + 30$ sheets of paper, where $30$ sheets are test pages. Paper is sold only in reams of $500$ sheets at $8$ dollars each. What does the paper cost, in dollars, for $180$ booklets?`,
        options: [r`$16$`, r`$8$`, r`$12$`, r`$750$`],
        correctAnswer: 0,
        explanation: r`The job uses $4(180) + 30 = 750$ sheets, which is $1.5$ reams, so $2$ reams must be bought: $16$ dollars. One ream costs $8$ dollars and is $250$ sheets short. The value $12$ pays for $1.5$ reams, which cannot be bought, and $750$ is the sheets.`,
      },
      {
        question: r`A trail crew needs $130$ meters of rope. Rope is sold only in $40$-meter coils. After the crew buys enough coils, how many meters of rope are left over?`,
        options: [r`$4$`, r`$10$`, r`$100$`, r`$30$`],
        correctAnswer: 3,
        explanation: r`The crew needs $130 \div 40 = 3.25$ coils, so it buys $4$, which is $160$ meters, and $160 - 130 = 30$ meters are left over. The value $4$ is the number of coils. The value $10$ is how far short $3$ coils fall, and $100$ subtracts the leftover from the need.`,
      },
      {
        question: r`A hallway needs $2.6$ liters of paint. The paint is sold only in $750$-milliliter cans that cost $11$ dollars each. What is the cost of the paint, in dollars?`,
        options: [r`$44$`, r`$38.13$`, r`$33$`, r`$2{,}600$`],
        correctAnswer: 0,
        explanation: r`The hallway needs $2{,}600$ milliliters, which is $2{,}600 \div 750 \approx 3.47$ cans, so $4$ cans must be bought: $44$ dollars. Three cans cost $33$ dollars and hold only $2{,}250$ milliliters. The value $38.13$ pays for $3.47$ cans, and $2{,}600$ is the milliliters.`,
      },
      {
        question: r`A cafe uses $45$ coffee filters per day. Filters are sold only in boxes of $200$ that cost $14$ dollars each. What do filters cost, in dollars, for a $30$-day month?`,
        options: [r`$84$`, r`$98$`, r`$94.50$`, r`$1{,}350$`],
        correctAnswer: 1,
        explanation: r`The month needs $45 \times 30 = 1{,}350$ filters, which is $6.75$ boxes, so $7$ boxes must be bought: $7 \times 14 = 98$ dollars. Six boxes cost $84$ dollars and hold only $1{,}200$ filters. The value $94.50$ pays for $6.75$ boxes, and $1{,}350$ is the filters.`,
      },
    ],
  },
  [r`What does $g(f(a)) - g(f(b))$ represent when $f$ turns area into gallons, $g$ turns gallons into dollars, and neither is said to be proportional?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $k(m)$ gives the liters of fuel a ferry burns on a crossing of $m$ kilometers, and $p(v)$ gives the price, in dollars, of $v$ liters of fuel. Neither function is assumed to be proportional. Which expression gives how many more dollars of fuel a $90$-kilometer crossing costs than a $60$-kilometer crossing?`,
        options: [r`$p(k(30))$`, r`$k(90) - k(60)$`, r`$p(k(90) - k(60))$`, r`$p(k(90)) - p(k(60))$`],
        correctAnswer: 3,
        explanation: r`Each crossing's fuel price is $p(k(\text{distance}))$, so the extra cost is $p(k(90)) - p(k(60))$. The expression $k(90) - k(60)$ is extra liters, one link short. Both $p(k(30))$ and $p(k(90) - k(60))$ price a difference as if it were a whole purchase, which matches only when the functions are proportional.`,
      },
      {
        question: r`Paint coverage follows $f(x) = 0.1x$ gallons for $x$ square feet, and an order of $y$ gallons costs $g(y) = 20y + 15$ dollars, where $15$ dollars is a delivery fee. By how many dollars does $g(f(200))$ differ from $g(f(500)) - g(f(300))$?`,
        options: [r`$0$`, r`$15$`, r`$20$`, r`$30$`],
        correctAnswer: 1,
        explanation: r`$g(f(500)) = 1{,}015$ and $g(f(300)) = 615$, so the difference is $400$ dollars, while $g(f(200)) = 415$. They differ by $15$ dollars: the delivery fee cancels in a difference of two orders but is charged in a single order. A result of $0$ would need $g$ to be proportional, with no fee.`,
      },
    ],
  },
}
