export const lessonData = {
  topicSlug: 'sat-linear-inequalities-graphs-advanced',
  sections: [
    {
      id: 'advlig1-patterns',
      type: 'text' as const,
      content: `# The 700-800 Patterns: Linear Inequalities & Graphs

**Part 1 of 3 — Constraint Systems Under Pressure**

Hard inequality items give you several conditions at once. Every condition must be used, and the answer sits where the tightest one stops you.

### Archetype 1: Pay for the Requirement, Divide What Is Left

A minimum purchase plus a spending cap: pay for the minimum first, divide the remainder, and round **down**, because a cap cannot pay for part of a unit.

**A school buys calculators at $\\$14$ each and tablets at $\\$85$ each. It must buy at least $30$ calculators and can spend no more than $\\$2{,}000$. What is the greatest number of tablets it can buy?**

| Step | Work |
|------|------|
| Required calculators | $30(14) = 420$ dollars |
| Left for tablets | $2{,}000 - 420 = 1{,}580$ dollars |
| Divide | $1{,}580 \\div 85 \\approx 18.6$ |
| Round down | $18$ tablets (total $1{,}950$ dollars) |

**Planted choices:** $19$ rounds up and costs $2{,}035$ dollars. $23$ is $2{,}000 \\div 85$ rounded down, which forgets the calculators. With a time budget, do the same thing in minutes: convert the hours and subtract any break before dividing.

### Archetype 2: Two Caps, and the Smaller Limit Wins

**A cart can hold no more than $600$ pounds and no more than $28$ boxes. Heavy boxes weigh $35$ pounds and light boxes weigh $12$ pounds. The cart holds $10$ heavy boxes. What is the greatest number of light boxes it can also hold?**

| Step | Work |
|------|------|
| Weight limit | $600 - 350 = 250$ pounds, and $250 \\div 12 \\approx 20.8$, so $20$ |
| Count limit | $28 - 10 = 18$ |
| Both must hold | $18$ light boxes |

**Planted choices:** $20$ is the limit from weight alone, and $28$ is the count cap with the heavy boxes forgotten. Work out the limit from every cap and keep the smallest.

### A Minimum Never Lowers a Maximum

A reader must finish at least $2$ chapters each week and no more than $15$ in a month, and has finished $8$ after two weeks. The most they can still read is $15 - 8 = 7$. The weekly minimum asks for at least $4$ more, which only confirms that $7$ is allowed. The value $4$ is the other end of the range, and it is planted.`
    },
    {
      id: 'advlig1-q1',
      type: 'quiz' as const,
      question: `A workshop builds kites. Each kite requires $4$ rods and $3$ sheets of fabric. The workshop has $130$ rods and $84$ sheets. What is the greatest number of kites it can build?`,
      options: [`$28$`, `$32$`, `$33$`, `$42$`],
      correctAnswer: 0,
      explanation: `Rods allow $130 \\div 4 = 32.5$, so $32$ kites, and fabric allows $84 \\div 3 = 28$ kites. Both limits must hold, so the smaller one, $28$, is the answer. $32$ uses the rods alone, $33$ also rounds $32.5$ up, and $42$ divides the $84$ sheets by $2$ instead of $3$.`
    },
    {
      id: 'advlig1-q1b',
      type: 'quiz' as const,
      question: `A bakery's oven is available for $8$ hours on Saturday and bakes one batch at a time. A batch of bread takes $40$ minutes and a batch of rolls takes $25$ minutes. The bakery will bake exactly $6$ batches of bread and no more than $16$ batches in all. What is the greatest total number of batches it can bake that day?`,
      options: [`$9$`, `$15$`, `$16$`, `$19$`],
      correctAnswer: 1,
      explanation: `The oven has $480$ minutes, and the bread uses $6(40) = 240$, leaving $240$ minutes. Since $240 \\div 25 = 9.6$, time allows $9$ batches of rolls, fewer than the $10$ the batch cap would allow, so the total is $6 + 9 = 15$. $9$ is the number of batches of rolls, not the total. $16$ is the stated cap, which the clock does not let the bakery reach, and $19$ is $480 \\div 25$ rounded down, which ignores the bread.`
    },
    {
      id: 'advlig1-require',
      type: 'text' as const,
      content: `### Archetype 3: Meet a Goal, Round Up, Then Check the Cap

When one quantity is fixed and a goal must be reached, subtract what the fixed part supplies, divide, and round **up**: a goal is not met by part of a unit. Then confirm that the cap still holds.

**A club sells shirts for $\\$16$ and caps for $\\$9$. It has $90$ items in all and must raise at least $\\$1{,}100$. If it sells exactly $40$ caps, what is the least number of shirts it must sell?**

| Step | Work |
|------|------|
| Caps supply | $40(9) = 360$ dollars |
| Shirts must supply | $1{,}100 - 360 = 740$ dollars |
| Divide | $740 \\div 16 = 46.25$, so $47$ shirts |
| Check the cap | $47 + 40 = 87 \\le 90$ |

**Planted choices:** $46$ rounds down and raises only $1{,}096$ dollars. $50$ is $90 - 40$, the most shirts available, not the least needed. $69$ is $1{,}100 \\div 16$ rounded up, which ignores the caps.

### Archetype 4: A Fixed Total Leaves One Variable

"Exactly $24$ trips" means the second quantity is $24$ minus the first. Substitute, and the two-variable problem becomes one inequality.

**A shuttle runs exactly $24$ trips a day. An express trip earns $\\$140$ and a local trip earns $\\$95$. The day must earn at least $\\$2{,}700$. What is the least number of express trips?**

| Step | Work |
|------|------|
| Earnings with $e$ express trips | $140e + 95(24 - e) = 45e + 2{,}280$ |
| Goal | $45e + 2{,}280 \\ge 2{,}700$ |
| Solve | $45e \\ge 420$, so $e \\ge 9.33$ |
| Round up | $10$ express trips |

**Planted choices:** $9$ rounds down, $14$ is the number of local trips, and $20$ is $2{,}700 \\div 140$ rounded up, as if local trips earned nothing.

### Fixed Total: The Swap Shortcut

Start from the cheapest case and count swaps. All $24$ trips as local trips earn $24(95) = 2{,}280$ dollars, which is $420$ dollars short. Each local trip swapped for an express trip adds $140 - 95 = 45$ dollars, and $420 \\div 45 = 9.33$, so $10$ swaps are needed. This is the same inequality, $45e \\ge 420$, reached without expanding anything.

### Weighted Averages Work the Same Way

**Four quiz scores are $82$, $90$, $76$ and $88$. A project counts three times, so the average is the total divided by $7$. What is the least whole-number project score that gives an average of at least $85$?**

| Step | Work |
|------|------|
| Condition | $\\frac{336 + 3p}{7} \\ge 85$ |
| Multiply by $7$ | $336 + 3p \\ge 595$ |
| Solve | $3p \\ge 259$, so $p \\ge 86.33$ |
| Round up | $87$ |

**Planted choices:** $86$ rounds down. $89$ counts the project once: $\\frac{336 + p}{5} \\ge 85$.

### Round Up or Round Down?

- A cap (budget, time, capacity) with a "greatest" question: round **down**.
- A goal (earnings, score, total) with a "least" question: round **up**.
- If the division comes out exact, that value is the answer and nothing is rounded.
- The neighbor on the wrong side is always a choice. Substitute it once to see it fail.`
    },
    {
      id: 'advlig1-q3',
      type: 'quiz' as const,
      question: `A tutor earns $\\$18$ per hour on weekdays and $\\$25$ per hour on weekends. One week she works exactly $6$ weekday hours, needs to earn at least $\\$260$ in total, and can work at most $14$ hours overall. What is the least whole number of weekend hours she must work?`,
      options: [`$6$`, `$7$`, `$8$`, `$11$`],
      correctAnswer: 1,
      explanation: `Weekday pay is $6(18) = 108$ dollars, so weekends must supply at least $152$ dollars. Then $25w \\ge 152$ gives $w \\ge 6.08$, which rounds up to $7$, and $6 + 7 = 13$ hours is within the cap. $6$ rounds down and leaves her at $258$ dollars. $8$ is $14 - 6$, the most she could work, and $11$ is $260 \\div 25$ rounded up, which forgets the weekday pay.`
    },
    {
      id: 'advlig1-q3b',
      type: 'quiz' as const,
      question: `A farm stand has exactly $120$ pounds of tomatoes, and all of them will be sold. Some are sold at the full price of $\\$3.50$ per pound and the rest at a reduced price of $\\$2.00$ per pound. The stand needs to collect at least $\\$335$. What is the least whole number of pounds that must be sold at full price?`,
      options: [`$56$`, `$63$`, `$64$`, `$96$`],
      correctAnswer: 2,
      explanation: `With $f$ pounds at full price, the stand collects $3.5f + 2(120 - f) = 1.5f + 240$, and $1.5f + 240 \\ge 335$ gives $f \\ge 63.33$, so $f = 64$ (which collects $336$ dollars). $63$ rounds down and collects only $334.50$ dollars. $56$ is the number of reduced-price pounds, and $96$ is $335 \\div 3.5$ rounded up, as if the reduced-price pounds brought in nothing.`
    },
    {
      id: 'advlig1-compound',
      type: 'text' as const,
      content: `### Archetype 5: Two-Sided Conditions and Counting Integers

A quantity held between two limits is a compound inequality. Solve both sides at once, then read the question: least, greatest, or how many.

- The whole numbers from $m$ through $n$ number $n - m + 1$, not $n - m$.
- A strict limit that lands on a whole number excludes it. An inclusive limit keeps it.
- A limit that is not a whole number moves **inward**: the lower end rounds up and the upper end rounds down.

### Counting Example: An Order of Posters

**A printer charges $\\$7$ per poster. An order must cost more than $\\$150$ and at most $\\$300$. How many values of $n$, the number of posters, are possible?**

| Step | Work |
|------|------|
| Condition | $150 < 7n \\le 300$ |
| Divide by $7$ | $21.4 < n \\le 42.9$ |
| Integers | $22$ through $42$ |
| Count | $42 - 22 + 1 = 21$ |

**Planted choices:** $20$ is $42 - 22$ without the $+1$. $22$ starts the list at $21$, which costs only $147$ dollars. $42$ is the greatest value, not the count.

### Check Both Ends

Ten seconds of substitution protects the count. Here $22$ posters cost $154$ dollars, which is more than $150$, and $21$ posters cost $147$, which is not. At the top, $42$ posters cost $294$ dollars and $43$ cost $301$. Each end of the list works and its outside neighbor fails, so the list is right.

### When the Quantity Decreases, the Limits Trade Places

**A drone hovering at $300$ meters descends $18$ meters per second. It can take photographs while its height is at least $60$ meters and no more than $150$ meters. What is the least whole number of seconds of descent after which it can take photographs?**

| Step | Work |
|------|------|
| Condition | $60 \\le 300 - 18t \\le 150$ |
| Subtract $300$ | $-240 \\le -18t \\le -150$ |
| Divide by $-18$ and reverse | $8.33 \\le t \\le 13.33$ |
| Least whole number | $9$ seconds |

The **upper** height limit produced the **least** time.

### Decreasing Quantities: The Planted Choices

**Planted choices:** $8$ rounds down, where the drone is still at $156$ meters. $13$ is the greatest whole number, and $4$ comes from dividing $60$ by $18$ and rounding up, as if the drone climbed from the ground. A quick check settles it: after $9$ seconds the height is $300 - 162 = 138$ meters, which is inside the range.

### One Fixed Quantity, a Cap and a Goal

**A studio has at most $50$ hours. A portrait takes $3$ hours and earns $\\$120$. A mural takes $7$ hours and earns $\\$350$. It will paint exactly $5$ portraits and must earn at least $\\$1{,}200$. How many different numbers of murals are possible?**

| Step | Work |
|------|------|
| Hours (cap) | $15 + 7m \\le 50$, so $m \\le 5$ |
| Earnings (goal) | $600 + 350m \\ge 1{,}200$, so $m \\ge 1.71$, that is $m \\ge 2$ |
| Possible values | $2, 3, 4, 5$: four numbers |

**Planted choices:** $5$ is the greatest number of murals, and $3$ is $5 - 2$ without the $+1$.`
    },
    {
      id: 'advlig1-q5',
      type: 'quiz' as const,
      question: `A freight elevator carries $n$ identical crates that weigh $45$ pounds each. The total weight of the crates must be greater than $400$ pounds and no more than $900$ pounds. How many integer values of $n$ are possible?`,
      options: [`$9$`, `$11$`, `$12$`, `$20$`],
      correctAnswer: 2,
      explanation: `The condition $400 < 45n \\le 900$ gives $8.89 < n \\le 20$, so $n$ runs from $9$ through $20$, which is $20 - 9 + 1 = 12$ values. $11$ is $20 - 9$ without counting both ends. $9$ is the least allowed value and $20$ is the greatest, and neither is the count.`
    },
    {
      id: 'advlig1-q5b',
      type: 'quiz' as const,
      question: `A print shop has at most $62$ hours of press time this week. Each banner job takes $4$ hours and earns $\\$150$, and each catalog job takes $6$ hours and earns $\\$260$. The shop will run exactly $5$ banner jobs and must earn at least $\\$1{,}400$ in total. How many different numbers of catalog jobs are possible this week?`,
      options: [`$4$`, `$5$`, `$6$`, `$7$`],
      correctAnswer: 1,
      explanation: `Press time gives $20 + 6c \\le 62$, so $c \\le 7$. Earnings give $750 + 260c \\ge 1{,}400$, so $c \\ge 2.5$, which means $c \\ge 3$ for whole jobs. The possible values are $3$ through $7$, five numbers. $7$ is the greatest number of jobs, $4$ is $7 - 3$ without the $+1$, and $6$ counts $c = 2$, which earns only $1{,}270$ dollars.`
    },
    {
      id: 'advlig1-points',
      type: 'text' as const,
      content: `### Archetype 6: A Point With One Coordinate Known

When a point such as $(4, b)$ lies in the solution region of a system, substitute the known coordinate into **every** inequality. Each one gives a bound on the unknown, and all the bounds hold together. On a graph this is the piece of the vertical line $x = 4$ that lies inside the overlap of the shaded regions.

**The point $(4, b)$ is a solution to the system $y > \\frac{3}{2}x - 5$ and $y \\le -\\frac{1}{2}x + 7$.**

| Step | Work |
|------|------|
| First inequality | $b > \\frac{3}{2}(4) - 5 = 1$ |
| Second inequality | $b \\le -\\frac{1}{2}(4) + 7 = 5$ |
| Together | $1 < b \\le 5$ |
| Integer values | $2, 3, 4, 5$ |

From this one line the test can ask four questions: the greatest integer ($5$, allowed because $\\le$ includes its boundary), the least integer ($2$, because $>$ excludes $1$), the number of integers ($4$), or their sum ($14$). **Planted choices:** $1$ as the least value, and the sum $15$ that includes it.

### Three Inequalities: The Stricter Bound Governs

**The point $(a, 5)$ lies in the solution region of $y \\le 3x - 1$, $y \\ge 2x - 9$ and $y \\le -x + 14$. What is the sum of the least and greatest possible values of $a$?**

| Step | Work |
|------|------|
| $5 \\le 3a - 1$ | $a \\ge 2$ |
| $5 \\ge 2a - 9$ | $a \\le 7$ |
| $5 \\le -a + 14$ | $a \\le 9$ |
| Together | $2 \\le a \\le 7$ |
| Sum | $2 + 7 = 9$ |

Two of the bounds point the same way ($a \\le 7$ and $a \\le 9$). Only the stricter one, $a \\le 7$, limits the region. **Planted choices:** $11$ pairs $2$ with the looser bound $9$, and $7$ is the greatest value alone.

**Sign check.** When the unknown has a negative coefficient, dividing by it reverses the inequality: $5 \\le -a + 14$ becomes $a \\le 9$, not $a \\ge 9$. Test one value if you are unsure: $a = 0$ gives $5 \\le 14$, which is true, so small values of $a$ must be allowed.`
    },
    {
      id: 'advlig1-q2',
      type: 'quiz' as const,
      question: `The point $(3, b)$ is a solution to the system $y \\ge 2x - 9$ and $y > -3x + 1$. What is the least possible integer value of $b$?`,
      options: [`$-8$`, `$-7$`, `$-3$`, `$-2$`],
      correctAnswer: 2,
      explanation: `Substituting $x = 3$ gives $b \\ge 2(3) - 9 = -3$ and $b > -3(3) + 1 = -8$. Both must hold, and $b \\ge -3$ is the stricter bound, so the least integer is $-3$, which $\\ge$ allows. $-7$ is the least integer that satisfies the second inequality alone, $-8$ is that inequality's excluded boundary, and $-2$ treats $\\ge$ as if it were strict.`
    },
    {
      id: 'advlig1-q2b',
      type: 'quiz' as const,
      question: `The point $(a, -2)$ is a solution to the system $y > -3x + 4$ and $y \\ge x - 9$. What is the sum of the least and greatest possible integer values of $a$?`,
      options: [`$3$`, `$7$`, `$9$`, `$10$`],
      correctAnswer: 3,
      explanation: `Substituting $y = -2$ gives $-2 > -3a + 4$, so $3a > 6$ and $a > 2$, and $-2 \\ge a - 9$, so $a \\le 7$. The least integer is $3$ and the greatest is $7$, and their sum is $10$. $9$ uses $2$ as the least value, which the strict inequality excludes. $3$ and $7$ are the two ends on their own, not their sum.`
    }
  ]
};
