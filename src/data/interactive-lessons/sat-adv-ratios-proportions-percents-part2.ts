export const lessonData = {
  topicSlug: 'sat-ratios-proportions-percents-advanced',
  sections: [
    {
      id: 'advrpp2-rates',
      type: 'text' as const,
      content: `# Traps & Speed: Ratios, Proportions & Percents

**Part 2 of 3 — Every Distractor Is a Unit or a Direction**

Three set-ups mix a rate with a second idea. In each one, the planted answers come from skipping the hourly rate or converting the wrong way.

### A Rate That Changes, a Time That Changes

Go through the unit rate. A percent increase applies to the rate, and the new time multiplies the new rate.

**A printer prints $1{,}080$ pages in $6$ hours. After servicing, its hourly rate is $15$ percent greater. How many pages does it print in a $10$-hour run?**

| Step | Work |
|------|------|
| Old rate | $1080 \\div 6 = 180$ pages per hour |
| New rate | $180 \\times 1.15 = 207$ pages per hour |
| $10$ hours | $207 \\times 10 = 2{,}070$ pages |

**Planted choices:** $1{,}800$ (the old rate for $10$ hours), $1{,}242$ (the increase applied, but still $6$ hours), $1{,}950$ (adding $15$ pages per hour instead of $15$ percent).

### Currency: Which Way to Convert

**A designer charges $45$ dollars per hour, raises the rate by $10$ percent, and bills in pounds at $1$ pound $= 1.25$ dollars. At the new rate, what is the charge in pounds for $20$ hours?**

| Step | Work |
|------|------|
| New rate | $45 \\times 1.10 = 49.50$ dollars per hour |
| In dollars | $49.50 \\times 20 = 990$ dollars |
| In pounds | $990 \\div 1.25 = 792$ pounds |

A pound is worth more than a dollar, so the same amount is FEWER pounds: divide. **Planted choices:** $990$ (still dollars), $720$ (the raise never applied), $1{,}237.50$ (multiplying by the exchange rate).

### Currency the Other Way, After a Mass Conversion

**A mill sells flour at $0.60$ euros per kilogram. A buyer orders $330$ pounds and pays in dollars at $1$ euro $= 1.15$ dollars. Given that $1$ kilogram $= 2.2$ pounds, what does the order cost in dollars?**

| Step | Work |
|------|------|
| Mass | $330 \\div 2.2 = 150$ kilograms |
| In euros | $150 \\times 0.60 = 90$ euros |
| In dollars | $90 \\times 1.15 = 103.50$ dollars |

Each euro is $1.15$ dollars, so going from euros to dollars multiplies. **Planted choices:** $90$ (still euros), $78.26$ (dividing by $1.15$), $227.70$ (the per-kilogram price applied to pounds).

### Map Distance to Travel Time

**On a map, $3$ centimeters represents $45$ kilometers. Two towns are $7$ centimeters apart on the map. A bus averages $75$ kilometers per hour on the road between the towns. How long is the bus ride, in minutes?**

| Step | Work |
|------|------|
| Real distance | $\\frac{7}{3} \\times 45 = 105$ kilometers |
| Time | $105 \\div 75 = 1.4$ hours |
| Minutes | $1.4 \\times 60 = 84$ minutes |

**Planted choices:** $105$ and $1.4$ (steps on the way), and $100$.

### Decimal Hours Are Not Minutes

The $100$ comes from reading $1.4$ hours as $1$ hour $40$ minutes. A decimal part of an hour is a fraction of $60$ minutes: $0.4$ hour is $0.4 \\times 60 = 24$ minutes, $0.25$ hour is $15$ minutes, and $0.1$ hour is $6$ minutes. Going the other way, $50$ minutes is $\\frac{50}{60} \\approx 0.83$ hour, not $0.5$. When a rate is per hour and the time is in minutes, or the reverse, convert before you multiply, and check the unit the question ends on.`
    },
    {
      id: 'advrpp2-q4',
      type: 'quiz' as const,
      question: `A bakery's oven line bakes $336$ loaves in a $7$-hour shift. New burners then raise the number of loaves baked per hour by $25$ percent. In a $9$-hour shift, how many more loaves does the line bake with the new burners than it would have baked without them?`,
      options: ['$84$', '$108$', '$225$', '$540$'],
      correctAnswer: 1,
      explanation: `Old rate: $336 \\div 7 = 48$ loaves per hour. New rate: $48 \\times 1.25 = 60$ loaves per hour. Over $9$ hours: $540 - 432 = 108$ more loaves. $540$ is the whole output with the new burners, not the difference. $84$ is $25$ percent of $336$, which keeps the $7$-hour shift, and $225$ adds $25$ loaves per hour instead of $25$ percent.`
    },
    {
      id: 'advrpp2-q5',
      type: 'quiz' as const,
      question: `A courier charges $2.40$ euros per kilometer. On a map on which $4$ centimeters represents $10$ kilometers, a delivery route is $13$ centimeters long. The customer pays in dollars at an exchange rate of $1$ euro $= 1.20$ dollars. What is the cost of the delivery in dollars?`,
      options: ['$\\$37.44$', '$\\$65.00$', '$\\$78.00$', '$\\$93.60$'],
      correctAnswer: 3,
      explanation: `Route: $\\frac{13}{4} \\times 10 = 32.5$ kilometers. Charge: $32.5 \\times 2.40 = 78$ euros. In dollars: $78 \\times 1.20 = 93.60$. $\\$78.00$ is the charge in euros, left unconverted. $\\$65.00$ divides by the exchange rate, but a euro is worth more than a dollar, so the dollar figure must be larger. $\\$37.44$ prices the $13$ centimeters as if they were kilometers.`
    },
    {
      id: 'advrpp2-traps',
      type: 'text' as const,
      content: `### The Four Planted Answers

1. **The value one step short.** Milligrams when milliliters were asked, euros when dollars were asked, kilograms when the ask was a cost. The number is right and the unit is wrong.
2. **The dropped factor.** One day on a $30$-day ask, one direction of a round trip, the hours per day left out.
3. **The wrong direction.** Multiplying where the chain divides: by the exchange rate, by $1.08$ when removing a tax, by $1{,}000$ when going from grams to kilograms.
4. **Percents combined by adding.** Any choice built from $15 + 8 = 23$ percent, or from $40 - 25 = 15$ percent, is wrong before you compute.

### Autopsy: One Item, Four Choices

**A workshop uses glue at a rate of $15$ grams per hour, and one job takes $6.4$ hours. The glue is sold in $2$-kilogram tubs that cost $\\$35$ each. What is the glue cost of one job?**

| Step | Work |
|------|------|
| Glue used | $15 \\times 6.4 = 96$ grams |
| Fraction of a tub | $\\frac{96}{2{,}000} = 0.048$ |
| Cost | $0.048 \\times 35 = 1.68$ dollars |

**Planted choices:** $0.26$ is one hour's glue (dropped factor). $3.36$ treats the tub as $1$ kilogram. $16.80$ is a factor-of-ten slip in grams to kilograms. $224$ charges a whole tub for every hour. Not one of them needs a hard calculation: each is the right method with one link changed.

### Speed Techniques

- **Chain first, calculator second.** Write "paid $= P \\times 0.75 \\times 1.08$" or "lb $\\rightarrow$ kg $\\rightarrow$ mg $\\rightarrow$ mL", then enter it as one expression so that no middle value sits on the screen.
- **Size check.** After a net discount the original is larger than the final price. Cross out choices on the wrong side first.
- **Unit check.** A value in liters cannot answer a cost question.
- **A mid-chain value among the choices** confirms the chain. Finish it.`
    },
    {
      id: 'advrpp2-q1',
      type: 'quiz' as const,
      question: `Fertilizer must be applied at $0.8$ kilograms per $100$ square meters. A field measures $0.5$ hectare ($1$ hectare $= 10{,}000$ square meters). The fertilizer is sold only in $4$-kilogram bags. How many bags are needed?`,
      options: ['$10$', '$20$', '$40$', '$80$'],
      correctAnswer: 0,
      explanation: `The field is $0.5 \\times 10{,}000 = 5{,}000$ square meters, or $50$ hundreds, so it needs $50 \\times 0.8 = 40$ kilograms, which is $40 \\div 4 = 10$ bags. $40$ is the number of kilograms, one step short. $20$ is the number of bags for a full hectare, and $80$ is the number of kilograms for a full hectare.`
    },
    {
      id: 'advrpp2-q6',
      type: 'quiz' as const,
      question: `A sprayer uses concentrate at a rate of $18$ milliliters per minute and runs for $2.5$ hours on each job. The concentrate is sold in $5$-liter drums that cost $\\$64$ each. What is the cost of the concentrate used on one job?`,
      options: ['$\\$0.58$', '$\\$13.82$', '$\\$34.56$', '$\\$172.80$'],
      correctAnswer: 2,
      explanation: `One job runs $2.5 \\times 60 = 150$ minutes and uses $18 \\times 150 = 2{,}700$ milliliters, or $2.7$ liters, which is $\\frac{2.7}{5} = 0.54$ of a drum. Cost: $0.54 \\times 64 = 34.56$ dollars. $\\$172.80$ treats $\\$64$ as a price per liter. $\\$13.82$ is the cost of one hour, and $\\$0.58$ multiplies $18$ by $2.5$ without converting hours to minutes.`
    }
  ]
};
