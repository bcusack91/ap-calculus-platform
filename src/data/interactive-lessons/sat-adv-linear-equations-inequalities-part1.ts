export const lessonData = {
  topicSlug: 'sat-linear-equations-inequalities-advanced',
  sections: [
    {
      id: 'advlei1-patterns',
      type: 'text' as const,
      content: `# The 700-800 Patterns: Linear Equations & Inequalities

**Part 1 of 3 — The Five Archetypes the Hardest Items Reuse**

Hard linear items do not test whether you can solve. They test whether you see the structure and report the exact quantity asked.

### Archetype 1: Find the Constant (No Solution, Infinitely Many)

Simplify each side to the form $mx + b$, then compare:

- **No solution:** same $x$-coefficient, different constants.
- **Infinitely many solutions** ("true for all $x$"): same coefficient AND same constant.

**Example 1.** $\\frac{2}{3}(12x - 9) = kx + 1$ has no solution. What is $2k + 3$?

Left side: $8x - 6$. Coefficients match when $k = 8$, and $-6 \\ne 1$, so there is no solution. Answer: $2(8) + 3 = 19$. **Trap:** $8$, the constant itself. Also planted: $27$, from $k = 12$ (the $\\frac{2}{3}$ never distributed).

### True for All $x$: Two Conditions

**Example 2.** $5 - 4(2x - 3) = ax + b$ is true for all $x$. What is $a + b$?

Left side: $5 - 8x + 12 = 17 - 8x$. So $a = -8$, $b = 17$, and $a + b = 9$. **Trap:** taking $-4(-3)$ as $-12$ gives $b = -7$ and a sum of $-15$. Also planted: $25$, which is $b - a$.

**Example 3.** $c(x + 2) - 3x = 4x + 14$ has infinitely many solutions. What is $c$?

Left side: $(c - 3)x + 2c$. Coefficients: $c - 3 = 4$, so $c = 7$. Constants: $2c = 14$, which holds. **Trap:** $4$, from ignoring the $-3x$.

### Fractions: Clear the Denominators First

**Example 4.** $\\frac{3x + k}{2} = \\frac{9x - 12}{6}$ has infinitely many solutions. What is $k$?

Multiply both sides by $6$: $9x + 3k = 9x - 12$, so $k = -4$. **Trap:** $-12$, from matching $k$ to the other numerator without clearing the denominators.

**Example 5.** How many solutions does $\\frac{x}{2} + \\frac{x - 4}{3} = \\frac{5x - 2}{6}$ have?

Multiply both sides by $6$: $3x + 2x - 8 = 5x - 2$, so $-8 = -2$. That is false, so there is no solution. **Trap:** "infinitely many," chosen because $x$ vanished. When $x$ cancels, a false statement means no solution and a true one means every $x$ works.`
    },
    {
      id: 'advlei1-q1',
      type: 'quiz' as const,
      question: `In the equation $3(4x - 5) = ax + 7$, $a$ is a constant. If the equation has no solution, what is the value of $a$?`,
      options: ['$-12$', '$3$', '$7$', '$12$'],
      correctAnswer: 3,
      explanation: `Expand the left side: $12x - 15 = ax + 7$. No solution requires equal $x$-coefficients and different constants: $a = 12$, and $-15 \\ne 7$. $-12$ is a sign error from moving $ax$ across the equals sign, $3$ is the multiplier in front of the parentheses, and $7$ is the constant on the right, a value you check against but not the answer.`
    },
    {
      id: 'advlei1-q1b',
      type: 'quiz' as const,
      question: `In the equation $a(3x - 4) + 2x = 14x + b$, $a$ and $b$ are constants and the equation has infinitely many solutions. What is the value of $a + b$?`,
      options: ['$-20$', '$-16$', '$-12$', '$20$'],
      correctAnswer: 2,
      explanation: `The left side is $(3a + 2)x - 4a$. Coefficients must match, so $3a + 2 = 14$ and $a = 4$; constants must match, so $b = -4a = -16$. Then $a + b = 4 - 16 = -12$. $-16$ is $b$ alone, $-20$ is $b - a$, and $20$ is $a - b$.`
    },
    {
      id: 'advlei1-asked',
      type: 'text' as const,
      content: `### Archetype 2: Solve, Then Report Something Else

The last sentence rarely asks for the variable you solved for. It asks for an expression, a total or a difference, and every value you pass on the way is an option.

**Example 1.** If $\\frac{3}{4}(8x - 20) = 2(x + 4) + 1$, what is $\\frac{x + 4}{5}$?

$6x - 15 = 2x + 9$, so $4x = 24$ and $x = 6$. Answer: $\\frac{10}{5} = 2$. **Trap:** $6$. If the same equation asked for $x^{2} - 3x$, the answer would be $36 - 18 = 18$, with $6$ and $36$ planted.

### Two Quantities, One Equation

Name the quantity the other one is described from, write the other in terms of it, and build one equation from the total.

**Example 2.** A stall sells large candles for $12$ dollars and small candles for $7$ dollars. The number of small candles sold was $4$ less than $3$ times the number of large candles, and revenue was $467$ dollars. How much more revenue came from small candles than from large candles?

Large: $L$. Small: $3L - 4$. Then $12L + 7(3L - 4) = 467$, so $33L = 495$ and $L = 15$. Small: $41$. Revenues: $7(41) = 287$ and $12(15) = 180$. Answer: $107$ dollars. **Traps:** $15$ and $41$ (the counts), $287$ (one revenue) and $26$ (the difference in counts).

### Two Prices From Two Statements

**Example 3.** Three pens and two notebooks cost $13.50$ dollars. A notebook costs $1.50$ dollars more than a pen. What do four pens and four notebooks cost?

$3p + 2(p + 1.50) = 13.50$, so $5p = 10.50$ and $p = 2.10$. A notebook costs $3.60$. One of each costs $5.70$, so four of each cost $22.80$ dollars. **Traps:** $2.10$, $3.60$ and $5.70$ are all steps on the way.`
    },
    {
      id: 'advlei1-q2',
      type: 'quiz' as const,
      question: `A food truck sells tacos for $\\$3.50$ each and burritos for $\\$6.00$ each. On Friday it sold $12$ more tacos than burritos and collected $\\$137.00$ in total. What was the total number of items sold?`,
      options: ['$10$', '$22$', '$32$', '$44$'],
      correctAnswer: 2,
      explanation: `Let $b$ be the number of burritos, so tacos number $b + 12$. Revenue: $3.50(b + 12) + 6b = 137$, so $9.5b = 95$ and $b = 10$. Tacos: $22$. Total: $32$. $10$ and $22$ are the two counts on their own, and $44$ doubles the taco count as if the two counts were equal.`
    },
    {
      id: 'advlei1-q2b',
      type: 'quiz' as const,
      question: `A nursery sells shrubs for $\\$16$ each and trees for $\\$45$ each. One day the number of shrubs sold was $3$ more than $4$ times the number of trees sold, and total revenue was $\\$1{,}247$. How much more revenue came from shrubs than from trees?`,
      options: ['$\\$36$', '$\\$257$', '$\\$495$', '$\\$752$'],
      correctAnswer: 1,
      explanation: `Let $t$ be the number of trees, so shrubs number $4t + 3$. Then $16(4t + 3) + 45t = 1247$, so $109t = 1199$ and $t = 11$, with $47$ shrubs. Shrub revenue is $16(47) = 752$ and tree revenue is $45(11) = 495$, a difference of $257$ dollars. $752$ and $495$ are the two revenues on their own, and $36$ is the difference in the number sold, not in dollars.`
    },
    {
      id: 'advlei1-relations',
      type: 'text' as const,
      content: `### Archetype 3: A Relationship in Words

Translate each phrase literally, solve for the one unknown, then compute what is asked.

**Example 1.** A $150$-centimeter board is cut into three pieces. The second is $3$ times as long as the first, and the third is $10$ centimeters longer than the first. How much longer is the second piece than the third?

$x + 3x + (x + 10) = 150$, so $x = 28$. Second: $84$. Third: $38$. Answer: $46$ centimeters. **Traps:** $28$, $38$ and $84$.

### Perimeter First, Then Area

**Example 2.** A rectangle has a perimeter of $88$ feet, and its length is $4$ feet less than $3$ times its width. What is its area?

$2(w + 3w - 4) = 88$, so $4w - 4 = 44$ and $w = 12$. Length: $32$. Area: $384$ square feet. **Traps:** $12$, $32$ and $44$ (half the perimeter).

### "Exactly Three Times as Many"

**Example 3.** A warehouse holds $900$ crates and ships out $30$ a day. A store holds $150$ crates and receives $20$ a day. How many crates are in the store when the warehouse holds exactly three times as many as the store?

The multiplier goes on the SMALLER quantity: $900 - 30t = 3(150 + 20t)$, so $450 = 90t$ and $t = 5$. Store: $150 + 100 = 250$ crates. **Traps:** $5$ (the days) and $750$ (the warehouse).

### A Fraction of a Whole

**Example 4.** A painter has finished $\\frac{1}{4}$ of a wall. After painting $210$ more square feet, $\\frac{3}{5}$ of the wall is finished. How much is still unpainted?

The $210$ square feet is $\\frac{3}{5} - \\frac{1}{4} = \\frac{7}{20}$ of the wall, so the wall is $600$ square feet. Unpainted: $\\frac{2}{5}(600) = 240$ square feet. **Traps:** $600$ (the wall) and $360$ (the painted part).

### A Flat Fee Plus a Rate

**Example 5.** A plumber charges a call fee plus an hourly rate. A $3$-hour job costs $215$ dollars and a $5$-hour job costs $325$ dollars. What does an $8$-hour job cost?

Rate: $\\frac{325 - 215}{5 - 3} = 55$ dollars an hour. Fee: $215 - 165 = 50$. Answer: $50 + 8(55) = 490$ dollars. **Traps:** $440$ (no fee) and $573.33$ (scaling $215$ by $\\frac{8}{3}$; a cost with a fee is not proportional).

When the rate is given along with one bill, skip the fee: add the rate times the CHANGE in usage to that bill.`
    },
    {
      id: 'advlei1-q3a',
      type: 'quiz' as const,
      question: `A rectangular banner has a perimeter of $110$ inches. Its length is $5$ inches less than $4$ times its width. What is the area of the banner, in square inches?`,
      options: ['$516$', '$576$', '$600$', '$2{,}001$'],
      correctAnswer: 0,
      explanation: `$2(w + 4w - 5) = 110$ gives $5w - 5 = 55$, so $w = 12$ and the length is $4(12) - 5 = 43$. The area is $12 \\times 43 = 516$. $576$ uses a length of $48$, forgetting the $5$ less. $600$ reads the length as $4(w - 5)$, which gives $15$ by $40$. $2{,}001$ sets width plus length equal to the whole perimeter instead of half of it.`
    },
    {
      id: 'advlei1-q3b',
      type: 'quiz' as const,
      question: `Rina has $360$ trading cards and gives away $12$ each week. Omar has $40$ trading cards and gains $4$ each week. How many cards does Rina have at the moment she has exactly twice as many cards as Omar?`,
      options: ['$14$', '$96$', '$120$', '$192$'],
      correctAnswer: 3,
      explanation: `After $t$ weeks, $360 - 12t = 2(40 + 4t)$, so $280 = 20t$ and $t = 14$. Rina then has $360 - 168 = 192$ cards, and Omar has $96$, exactly half. $14$ is the number of weeks, $96$ is Omar's count, and $120$ is what Rina has when the two counts are EQUAL (at $t = 20$), which ignores "twice."`
    },
    {
      id: 'advlei1-max',
      type: 'text' as const,
      content: `### Archetype 4: The Greatest Number Within a Limit

Subtract every fixed amount, divide by the unit cost, round DOWN, then check the next integer up.

**Example 1.** A club has $400$ dollars. It must buy at least $6$ banners at $15$ dollars each, and trophies cost $32$ dollars each. What is the greatest number of trophies it can buy?

Buy exactly $6$ banners: $400 - 90 = 310$, and $310 \\div 32 \\approx 9.7$, so $9$ trophies. **Traps:** $10$ (rounded up; $10$ trophies cost $320$) and $12$ (the banners forgotten).

### Load Limits

**Example 2.** A raft carries at most $2{,}000$ pounds, including its guide, who weighs $165$ pounds. It already holds $8$ coolers weighing $130$ pounds each. Each gear bag weighs $48$ pounds. What is the greatest number of gear bags it can also carry?

$2000 - 165 - 1040 = 795$, and $795 \\div 48 \\approx 16.6$, so $16$ bags. **Traps:** $17$ (rounded up) and $20$ (the guide forgotten).

### A Balance With a Floor

**Example 3.** A tank holds $1{,}300$ liters and loses $85$ liters a day. It must stay at or above $400$ liters. For how many full days can this continue?

Only $900$ liters can go: $900 \\div 85 \\approx 10.6$, so $10$ days. **Trap:** $15$, from dividing all $1{,}300$ liters.

### When the First Unit Costs More

**Example 4.** A kayak rents for $8$ dollars for the first hour and $4.50$ dollars for each additional hour. With $50$ dollars, what is the greatest whole number of hours?

$8 + 4.50(h - 1) \\le 50$, so $h - 1 \\le 9.3$: $9$ additional hours, $10$ in all. **Traps:** $9$ (the first hour not added back) and $11$ (from $50 \\div 4.50$).

### A Fee That Applies Only Past a Threshold

**Example 5.** A rental costs $80$ dollars flat plus $14$ dollars per hour, and any rental over $10$ hours adds a $35$ dollar surcharge. The budget is $300$ dollars. What is the greatest whole number of hours?

Past $10$ hours: $115 + 14h \\le 300$, so $h \\le 13.2$ and $h = 13$ (cost: $297$). **Traps:** $10$ (the threshold) and $15$ (the surcharge ignored). If the surcharge left you unable to afford even one unit past the threshold, the answer would be the threshold itself.

### "Less Than" Is Strict

**Example 6.** Plan A costs $90$ dollars to join plus $12$ dollars per class. Plan B has no joining fee and costs $17$ dollars per class. What is the greatest number of classes for which plan B costs less than plan A?

$17n < 90 + 12n$, so $n < 18$. Answer: $17$. **Trap:** $18$, where the two plans cost exactly the same.`
    },
    {
      id: 'advlei1-q3',
      type: 'quiz' as const,
      question: `A party hall charges a $\\$200$ flat fee plus $\\$15$ per guest. Any event with more than $50$ guests requires extra staff for a one-time $\\$75$ charge. A host's budget is $\\$1{,}100$. What is the greatest number of guests the host can invite?`,
      options: ['$50$', '$55$', '$56$', '$60$'],
      correctAnswer: 1,
      explanation: `With more than $50$ guests the cost is $200 + 75 + 15g \\le 1100$, so $15g \\le 825$ and $g \\le 55$. At $55$ guests the cost is exactly $1{,}100$, which the budget allows, and $56$ guests would cost $1{,}115$. $50$ is the staffing threshold, not the limit the budget sets, and $60$ ignores the $75$ dollar charge ($900 \\div 15$).`
    },
    {
      id: 'advlei1-q4b',
      type: 'quiz' as const,
      question: `A climbing gym charges $\\$14$ for the first hour and $\\$5.50$ for each additional hour. Dana has $\\$60$ and must also pay a one-time $\\$8$ shoe rental. What is the greatest whole number of hours Dana can climb?`,
      options: ['$6$', '$7$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation: `After the shoe rental and the first hour, $60 - 8 - 14 = 38$ dollars remain, and $38 \\div 5.50 \\approx 6.9$, so $6$ additional hours and $7$ hours in all (cost: $55$; an eighth hour would bring it to $60.50$). $6$ leaves out the first hour, $9$ forgets the shoe rental, and $10$ divides the whole $60$ by $5.50$.`
    },
    {
      id: 'advlei1-tiers',
      type: 'text' as const,
      content: `### Archetype 5: Two Rates With a Switch Point

1. Price the whole first tier.
2. Subtract it, and any flat fee, from the total.
3. Divide what is left by the second rate.
4. Add the first-tier amount back.

**Example 1.** A courier charges a $12$ dollar pickup fee plus $0.90$ dollars per mile for the first $50$ miles and $0.60$ dollars per mile after that. One delivery cost $81$ dollars. How many miles was it?

First tier: $50(0.90) = 45$. Left: $81 - 12 - 45 = 24$, and $24 \\div 0.60 = 40$ miles at the second rate. Answer: $90$ miles. **Traps:** $40$ (the first tier not added back) and $115$ (every mile at the second rate).

Check first that the total is more than the fee plus the full first tier ($57$ dollars here). If it is not, the second rate never applies.

### Included Amounts and Three Tiers

An included allowance is a first tier that costs nothing extra. A printer lease costs $45$ dollars for up to $2{,}000$ pages and $0.03$ dollars per page beyond that. A bill of $63$ dollars means $18 \\div 0.03 = 600$ extra pages, so $2{,}600$ pages. $600$ is planted.

**Example 2.** A pottery studio charges $30$ dollars a month, which includes $5$ sessions. Each further session up to a total of $15$ costs $4$ dollars, and every session beyond $15$ costs $2.50$ dollars. One bill was $85$ dollars. How many sessions was that?

At $15$ sessions: $30 + 10(4) = 70$. Left: $15$, and $15 \\div 2.50 = 6$. Answer: $21$ sessions. **Trap:** pricing $15$ sessions, not $10$, at $4$ dollars.

### The Greatest Number With Two Rates

**Example 3.** An embroiderer charges a $25$ dollar design fee plus $6$ dollars per shirt for the first $40$ shirts and $4.50$ dollars per shirt after that. A team has $410$ dollars. What is the greatest number of shirts it can order?

$410 - 25 - 240 = 145$, and $145 \\div 4.50 \\approx 32.2$, so $32$ more shirts. Answer: $72$. **Traps:** $32$, $73$ (rounded up) and $64$ (every shirt at $6$ dollars).`
    },
    {
      id: 'advlei1-q5a',
      type: 'quiz' as const,
      question: `A ski resort charges $\\$40$ per day for the first $6$ days a skier visits in a season and $\\$30$ per day after that. One skier paid $\\$480$ in all for the season. How many days did the skier visit?`,
      options: ['$8$', '$12$', '$14$', '$16$'],
      correctAnswer: 2,
      explanation: `The first $6$ days cost $240$ dollars. The remaining $240$ dollars buys $240 \\div 30 = 8$ more days, so the skier visited $14$ days. $8$ leaves out the first $6$ days, $12$ prices every day at $40$ dollars, and $16$ prices every day at $30$ dollars.`
    },
    {
      id: 'advlei1-q5b',
      type: 'quiz' as const,
      question: `An engraver charges a $\\$35$ mold fee plus $\\$2.40$ per medal for the first $60$ medals and $\\$1.75$ for each medal after that. A league has $\\$300$ to spend. What is the greatest number of medals the league can order?`,
      options: ['$69$', '$129$', '$130$', '$151$'],
      correctAnswer: 1,
      explanation: `The fee and the first $60$ medals cost $35 + 144 = 179$ dollars, leaving $121$, and $121 \\div 1.75 \\approx 69.1$, so $69$ more medals and $129$ in all (cost: $299.75$). $69$ leaves out the first $60$ medals, $130$ rounds up and would cost $301.50$, and $151$ prices every medal at $1.75$ dollars.`
    }
  ]
};
