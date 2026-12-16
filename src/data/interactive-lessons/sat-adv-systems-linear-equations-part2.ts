export const lessonData = {
  topicSlug: 'sat-systems-linear-equations-advanced',
  sections: [
    {
      id: 'advsys2-traps',
      type: 'text' as const,
      content: `# Traps & Speed: Systems of Linear Equations

**Part 2 of 3 — Mixtures, Models, and the Last Sentence**

The remaining hard items are word problems in which the set-up is the test. They come in two families: blends, and two quantities that change at steady rates.

### Archetype 5: Mixtures and Blends

Every blend gives two equations. One adds the amounts. The other adds the "stuff" (juice, acid, dollars): each amount times its own rate, summed, equals the total amount times the target rate.

### Mixture Example 1: Percents, With a Difference Ask

**A drink maker mixes a $20$ percent juice drink with a $50$ percent juice drink to make $400$ liters of a $32$ percent juice drink. How many more liters of the $20$ percent drink than of the $50$ percent drink are used?**

| Step | Work |
|------|------|
| Amounts | $x + y = 400$ |
| Juice | $0.20x + 0.50y = 0.32(400) = 128$ |
| Substitute $x = 400 - y$ | $80 + 0.30y = 128$, so $y = 160$ |
| Other amount | $x = 240$ |
| Answer the question | $240 - 160 = 80$ liters |

**Speed check.** The target, $32$, is $12$ away from $20$ and $18$ away from $50$. The amounts are in the opposite ratio, $18 : 12 = 3 : 2$, which splits $400$ into $240$ and $160$. The ingredient nearer the target is always the larger share.

**Planted choices:** $160$ and $240$ (the two amounts) and $128$ (the liters of pure juice).

### Mixture Example 2: Price Per Pound, With a Cost Ask

**A seller mixes peanuts costing $4$ dollars per pound with cashews costing $10$ dollars per pound to make $60$ pounds of a mix worth $6.50$ dollars per pound. What is the total cost of the cashews used?**

| Step | Work |
|------|------|
| Pounds | $p + c = 60$ |
| Dollars | $4p + 10c = 6.50(60) = 390$ |
| Substitute $p = 60 - c$ | $240 + 6c = 390$, so $c = 25$ |
| Answer the question | $25 \\cdot 10 = 250$ dollars |

**Planted choices:** $25$ (pounds, not dollars), $140$ (the cost of the $35$ pounds of peanuts), and $390$ (the cost of the whole mix).

### Number Sentences: "Exceeds By"

**The sum of two numbers is $70$. Twice the smaller number exceeds the larger number by $20$. What is the larger number?**

"$A$ exceeds $B$ by $20$" means $A = B + 20$: the extra goes with the quantity that is being exceeded.

| Step | Work |
|------|------|
| Equations | $s + l = 70$ and $2s = l + 20$ |
| Substitute $l = 70 - s$ | $2s = 90 - s$, so $s = 30$ |
| Answer the question | $l = 40$ |

**Planted choices:** $30$ (the smaller number, the first value the algebra gives) and $60$ (twice the smaller). Check in the original sentence: $60$ exceeds $40$ by $20$.`
    },
    {
      id: 'advsys2-q1',
      type: 'quiz' as const,
      question: 'A landscaper mixes a fertilizer that is $12$ percent nitrogen with a fertilizer that is $30$ percent nitrogen to make $90$ pounds of a fertilizer that is $20$ percent nitrogen. How many pounds of the $12$ percent fertilizer are used?',
      options: ['$10$', '$40$', '$45$', '$50$'],
      correctAnswer: 3,
      explanation: 'With $x + y = 90$ and $0.12x + 0.30y = 18$, substituting $y = 90 - x$ gives $27 - 0.18x = 18$, so $x = 50$ and $y = 40$. $40$ is the amount of the $30$ percent fertilizer, the other ingredient, and $10$ is the difference between the two amounts. $45$ assumes equal parts, which would give $21$ percent nitrogen.'
    },
    {
      id: 'advsys2-q1b',
      type: 'quiz' as const,
      question: 'A grocer blends granola costing $\\$5$ per pound with dried fruit costing $\\$12$ per pound to make $35$ pounds of a mix worth $\\$7$ per pound. What is the total cost of the dried fruit used in the mix?',
      options: ['$\\$10$', '$\\$120$', '$\\$125$', '$\\$245$'],
      correctAnswer: 1,
      explanation: 'With $g + f = 35$ and $5g + 12f = 7(35) = 245$, substituting $g = 35 - f$ gives $175 + 7f = 245$, so $f = 10$ pounds and the fruit costs $12 \\cdot 10 = 120$ dollars. $\\$10$ is the number of pounds of fruit, $\\$125$ is the cost of the $25$ pounds of granola, and $\\$245$ is the cost of the whole mix.'
    },
    {
      id: 'advsys2-models',
      type: 'text' as const,
      content: `### Archetype 6: Two Linear Models, and a Question About Something Else

Each quantity is a starting value plus a rate times the variable. Writing the two expressions is easy. The item is hard because the equation you solve gives a time or a number of units, and the question asks for a different thing at that moment.

### Model Example 1: Break-Even, Then the Other Company

**A shirt printer's cost to make $n$ shirts is $1{,}800 + 7n$ dollars, and its revenue is $16n$ dollars. A rival's cost for $n$ shirts is $2{,}400 + 5n$ dollars. At the number of shirts for which the printer's revenue equals its cost, what is the rival's cost?**

| Step | Work |
|------|------|
| Printer breaks even | $1{,}800 + 7n = 16n$, so $n = 200$ |
| Rival's cost at $n = 200$ | $2{,}400 + 5(200) = 3{,}400$ dollars |

**Planted choices:** $200$ (shirts, not dollars), $3{,}200$ (the printer's own cost and revenue at break-even), and $2{,}400$ (the rival's fixed cost).

### Model Example 2: "Exactly 120 More Than"

**Tank A holds $900$ liters and drains at $25$ liters per minute. Tank B holds $300$ liters and fills at $15$ liters per minute. At the moment Tank A holds exactly $120$ liters more than Tank B, how many liters are in Tank B?**

| Step | Work |
|------|------|
| Translate | A $=$ B $+ 120$ |
| Equation | $900 - 25t = 300 + 15t + 120$ |
| Solve | $480 = 40t$, so $t = 12$ minutes |
| Answer the question | B holds $300 + 15(12) = 480$ liters |

**Planted choices:** $12$ (minutes), $600$ (Tank A) and $525$ (both tanks when equal, at $t = 15$). The extra goes with the **smaller** quantity. On the wrong side it gives $t = 18$, when B leads by $120$.

### Model Example 3: Moving Toward Each Other

**Two trains start $260$ kilometers apart and travel toward each other. One travels $10$ kilometers per hour faster than the other, and they meet after $2$ hours. How many kilometers has the faster train traveled when they meet?**

| Step | Work |
|------|------|
| Distances add to the gap | $2r + 2(r + 10) = 260$ |
| Solve | $4r = 240$, so $r = 60$ |
| Faster train | $70$ kilometers per hour for $2$ hours: $140$ kilometers |

Shortcut: the gap closes at $260 \\div 2 = 130$ kilometers per hour, which is $r + (r + 10)$.

**Planted choices:** $70$ (a speed, not a distance), $120$ (the slower train's distance), and $130$ (the closing speed).

### Before You Click

Reread the last sentence and name three things: the unit (items or dollars, hours or miles), the subject (which category, which company, which tank), and the form (one value, a sum, or a difference). The graphing calculator will find an intersection point for you, but on these items the intersection is usually a step, not the final answer. Check what the question asks for before you stop.`
    },
    {
      id: 'advsys2-q2',
      type: 'quiz' as const,
      question: 'A food cart\'s weekly cost to serve $n$ meals is $840 + 3n$ dollars, and its weekly revenue is $10n$ dollars. A second cart\'s weekly cost to serve $n$ meals is $1{,}100 + 2n$ dollars. At the number of meals for which the first cart\'s revenue equals its cost, what is the second cart\'s cost?',
      options: ['$\\$120$', '$\\$1{,}100$', '$\\$1{,}200$', '$\\$1{,}340$'],
      correctAnswer: 3,
      explanation: 'The first cart breaks even when $840 + 3n = 10n$, so $n = 120$ meals. The second cart then costs $1{,}100 + 2(120) = 1{,}340$ dollars. $\\$1{,}200$ is the first cart\'s own cost and revenue at that point, $\\$120$ is the number of meals, and $\\$1{,}100$ is the second cart\'s fixed cost with no meals added.'
    },
    {
      id: 'advsys2-q2b',
      type: 'quiz' as const,
      question: 'One candle is $30$ centimeters tall and burns down $1.5$ centimeters each hour. A second candle is $21$ centimeters tall and burns down $0.75$ centimeters each hour. Both are lit at the same time. At the moment the first candle is exactly $3$ centimeters taller than the second, how tall, in centimeters, is the second candle?',
      options: ['$8$', '$12$', '$15$', '$18$'],
      correctAnswer: 2,
      explanation: 'Set first $=$ second $+ 3$: $30 - 1.5t = 21 - 0.75t + 3$, so $6 = 0.75t$ and $t = 8$ hours. The second candle is then $21 - 0.75(8) = 15$ centimeters tall, and the first is $18$, which is $3$ more. $8$ is the number of hours, $18$ is the height of the first candle, and $12$ is the height at which the two candles are equal, at $t = 12$.'
    }
  ]
};
