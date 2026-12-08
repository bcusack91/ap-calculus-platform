export const lessonData = {
  topicSlug: 'sat-ratios-proportions-percents-advanced',
  sections: [
    {
      id: 'advrpp1-patterns',
      type: 'text' as const,
      content: `# The 700-800 Patterns: Ratios, Proportions & Percents

**Part 1 of 3 — Multipliers, Chains, and Working Backward**

Hard items in this topic are chains of three or four easy steps, and the wrong answers are the values you pass on the way. Two habits carry the topic: write every percent as a **multiplier**, and carry the **units** on every number.

### Archetype 1: Successive Percent Changes

Up $12$ percent is $\\times\\, 1.12$. Down $30$ percent is $\\times\\, 0.70$. A second change acts on the result of the first, so the multipliers multiply. The percents never add.

**A rent of $\\$1{,}400$ rises $10$ percent one year and falls $5$ percent the next. What is the rent after both changes?**

| Step | Work |
|------|------|
| After the rise | $1400 \\times 1.10 = 1540$ |
| After the fall | $1540 \\times 0.95 = 1463$ dollars |

**Planted choices:** $1540$ (one step short), $1470$ (adding the percents to get $+5$ percent), $1330$ (the fall alone).

Two facts follow from multiplication. **Order does not matter:** $1.10 \\times 0.95 = 0.95 \\times 1.10$, so two stores that apply the same changes in opposite orders finish at the same price. **Some pairs cancel:** $1.60 \\times 0.625 = 1$, so up $60$ percent then down $37.5$ percent returns the starting value. Multiply before you assume a change happened.

### Archetype 2: Working Backward

Given the final value, divide by the whole chain of multipliers.

**After a $20$ percent markdown and then a further $10$ percent off the marked-down price, a desk costs $\\$324$. What was the original price?**

| Step | Work |
|------|------|
| Chain | $P \\times 0.80 \\times 0.90 = 0.72P$ |
| Divide | $P = 324 \\div 0.72 = 450$ dollars |
| Check | $450 \\rightarrow 360 \\rightarrow 324$ |

**Planted choices:** $360$ (undoing only the second cut), $405$ (undoing only the first), $462.86$ (adding the cuts to $30$ percent and dividing by $0.70$).

### Tax After a Discount

A tax is one more multiplier in the chain, above $1$.

**A shopper pays $\\$97.20$ for a rug. That amount reflects a $25$ percent discount and then an $8$ percent sales tax on the reduced price. What was the rug's price before the discount?**

Paid $= P \\times 0.75 \\times 1.08 = 0.81P$, so $P = 97.20 \\div 0.81 = 120$ dollars. **Planted choices:** $90$ (the tax removed, the discount not) and $129.60$ (the discount removed, the tax not).

### A Price That Is Already Discounted

**A tent is priced at $\\$180$ after a $20$ percent discount. A coupon takes a further $10$ percent off that price. What is the coupon price?**

The $180$ already includes the first discount, so work forward from it: $180 \\times 0.90 = 162$ dollars. The original price, $180 \\div 0.80 = 225$, is not needed, and it is planted for the student who reverses every discount by reflex. Read the last sentence before choosing a direction.`
    },
    {
      id: 'advrpp1-q4',
      type: 'quiz' as const,
      question: `A museum had $8{,}400$ visitors in April. Attendance in May was $15$ percent greater than in April, and attendance in June was $20$ percent less than in May. How many visitors did the museum have in June?`,
      options: ['$6{,}720$', '$7{,}728$', '$7{,}980$', '$9{,}660$'],
      correctAnswer: 1,
      explanation: `May: $8400 \\times 1.15 = 9660$. June: $9660 \\times 0.80 = 7728$. $9{,}660$ is the May figure, one step short. $7{,}980$ adds the percents to a net $5$ percent decrease, but the $20$ percent comes off the larger May figure. $6{,}720$ applies the decrease alone.`
    },
    {
      id: 'advrpp1-q1',
      type: 'quiz' as const,
      question: `A customer paid $\\$134.82$ for a pair of headphones. The register applied a $30$ percent discount to the list price, then added a $7$ percent sales tax on the discounted amount. What was the list price?`,
      options: ['$\\$126.00$', '$\\$175.09$', '$\\$180.00$', '$\\$192.60$'],
      correctAnswer: 2,
      explanation: `Paid $= P \\times 0.70 \\times 1.07 = 0.749P$, so $P = 134.82 \\div 0.749 = 180$ dollars. (Check: $180 \\times 0.70 = 126$ and $126 \\times 1.07 = 134.82$.) $\\$126.00$ is the discounted price before tax, from removing only the tax. $\\$192.60$ removes only the discount, $134.82 \\div 0.70$. $\\$175.09$ nets the percents to $23$ percent off and divides by $0.77$.`
    },
    {
      id: 'advrpp1-groups',
      type: 'text' as const,
      content: `### Archetype 3: A Percent of a Percent

"Of those" means multiply. Find what fraction of the WHOLE the final group is, then divide once. Dividing by one percent at a time also works, but each single division produces a planted answer: the size of the middle group, or a number that belongs to no group at all.

### Percent-of-a-Percent Example: Back to the Whole

**In a town, $40$ percent of registered voters voted, and $65$ percent of those who voted chose Measure A. Measure A received $3{,}380$ votes. How many registered voters are there?**

| Step | Work |
|------|------|
| Share of all registered voters | $0.40 \\times 0.65 = 0.26$ |
| Divide | $3380 \\div 0.26 = 13{,}000$ |
| Check | $13{,}000 \\rightarrow 5{,}200 \\rightarrow 3{,}380$ |

**Planted choices:** $5{,}200$ (dividing by $0.65$ only: the people who voted) and $8{,}450$ (dividing by $0.40$ only).

### Two Groups, Two Percents

When each group has its own percent, find each group's size first. Percents of different groups cannot be added or subtracted.

**A club has $800$ members, and $35$ percent are seniors. Of the seniors, $20$ percent volunteer. Of the other members, $15$ percent volunteer. How many more non-senior volunteers than senior volunteers are there?**

| Step | Work |
|------|------|
| Group sizes | $0.35 \\times 800 = 280$ seniors, $520$ others |
| Volunteers | $0.20 \\times 280 = 56$ and $0.15 \\times 520 = 78$ |
| Difference | $78 - 56 = 22$ |

**Planted choices:** $56$ and $78$ (the two counts), $134$ (their sum), and $40$ (subtracting the percents and taking $5$ percent of $800$). The smaller percent produced the larger count because its group is bigger.

### Archetype 4: Percent of What?

A markup is a percent of the cost. A discount is a percent of the list price. A profit can be reported as a percent of either, so read which one.

**A shop buys a chair for $\\$250$, sets the list price by marking the cost up $80$ percent, and sells the chair for $35$ percent less than the list price. The profit is what percent of the cost?**

| Step | Work |
|------|------|
| List price | $250 \\times 1.80 = 450$ |
| Selling price | $450 \\times 0.65 = 292.50$ |
| Profit | $292.50 - 250 = 42.50$ dollars |
| As a percent of cost | $\\frac{42.50}{250} = 17$ percent |

**Planted choices:** $42.5$ (the profit in dollars), $45$ (subtracting $35$ from $80$), $117$ (the selling price as a percent of cost).

### The Multiplier Shortcut

The cost cancels. In the chair item, $1.80 \\times 0.65 = 1.17$, so the selling price is $117$ percent of the cost and the profit is $17$ percent of it, whatever the cost is. A product below $1$ is a loss: a $25$ percent markup followed by $28$ percent off gives $1.25 \\times 0.72 = 0.90$, a loss of $10$ percent of the cost. Use the shortcut to check the long route, and use the long route when the question asks for the profit in dollars.`
    },
    {
      id: 'advrpp1-q5',
      type: 'quiz' as const,
      question: `A bookstore buys a textbook for $\\$80$ and sets its list price by marking up the cost by $45$ percent. The bookstore later sells the textbook at $20$ percent off the list price. The bookstore's profit is what percent of its cost?`,
      options: ['$12.8$', '$25$', '$116$', '$16$'],
      correctAnswer: 3,
      explanation: `List price: $80 \\times 1.45 = 116$ dollars. Selling price: $116 \\times 0.80 = 92.80$ dollars. Profit: $12.80$ dollars, and $\\frac{12.80}{80} = 0.16$, or $16$ percent. $12.8$ is the profit in dollars, not a percent. $25$ subtracts the percents, but the discount is taken on the larger list price. $116$ is the selling price as a percent of cost.`
    },
    {
      id: 'advrpp1-q3',
      type: 'quiz' as const,
      question: `At a conference, $45$ percent of attendees bought food, and $40$ percent of those food buyers also bought a dessert. Exactly $126$ attendees bought a dessert. How many attendees bought food but NOT a dessert?`,
      options: ['$189$', '$315$', '$574$', '$700$'],
      correctAnswer: 0,
      explanation: `Dessert buyers are $0.45 \\times 0.40 = 0.18$ of all attendees, so there were $126 \\div 0.18 = 700$ attendees. Food buyers: $0.45 \\times 700 = 315$. Food but no dessert: $315 - 126 = 189$. $315$ is all the food buyers and $700$ is all the attendees, both steps on the way. $574$ is $700 - 126$, which subtracts from the wrong group.`
    },
    {
      id: 'advrpp1-chains',
      type: 'text' as const,
      content: `### Archetype 5: Unit-Rate Chains

Write the chain on one line with units and cancel as you go. The unit on the last sentence of the question tells you when to stop: a chain that ends in milligrams has not answered a question about milliliters, and a chain that ends in liters has not answered a question about dollars.

### Three Phrases That Hide a Step

- **"per kilogram per day, every $8$ hours"**: the rate gives a DAILY amount, and every $8$ hours means $24 \\div 8 = 3$ doses.
- **"per $1{,}000$ gallons"**: divide the quantity by $1{,}000$ before pricing it.
- **"each way"**, **"per day for $4$ weeks"**: count the round trip and every day.

A rate applies only to its own unit. A per-kilogram rate needs kilograms, so convert pounds or grams first.

### Chain Example 1: Dose in Milliliters

**A dog that weighs $55$ pounds is prescribed $8$ milligrams of a medicine per kilogram of body mass per day, given every $12$ hours in equal doses. The medicine is a liquid containing $25$ milligrams per milliliter. Given that $1$ kilogram $= 2.2$ pounds, how many milliliters are in each dose?**

| Step | Work |
|------|------|
| Mass | $55 \\div 2.2 = 25$ kilograms |
| Daily amount | $25 \\times 8 = 200$ milligrams |
| Per dose ($2$ a day) | $200 \\div 2 = 100$ milligrams |
| Volume | $100 \\div 25 = 4$ milliliters |

**Planted choices:** $200$ and $100$ (right numbers, still in milligrams), $8$ (the whole day's volume), $8.8$ (using $55$ as if it were kilograms).

### Chain Example 2: Priced per Thousand

**A pump moves $45$ liters of water per minute and runs $4$ hours each day. Electricity for the pump costs $\\$0.90$ per $1{,}000$ liters pumped. What is the electricity cost for $30$ days?**

| Step | Work |
|------|------|
| Per day | $45 \\times 60 \\times 4 = 10{,}800$ liters |
| $30$ days | $10{,}800 \\times 30 = 324{,}000$ liters |
| Cost | $\\frac{324{,}000}{1{,}000} \\times 0.90 = 291.60$ dollars |

**Planted choices:** $9.72$ (one day), $4.86$ (minutes never converted to hours), $291{,}600$ (reading the price as per liter).

### Chain Example 3: Density, Then a Price

**A granite block has a density of $2.7$ grams per cubic centimeter and a volume of $8{,}000$ cubic centimeters. Freight costs $\\$1.25$ per kilogram. What is the freight cost for the block?**

| Step | Work |
|------|------|
| Mass | $2.7 \\times 8{,}000 = 21{,}600$ grams |
| Convert | $21{,}600 \\div 1{,}000 = 21.6$ kilograms |
| Cost | $21.6 \\times 1.25 = 27$ dollars |

**Planted choices:** $21.60$ (the mass, not a cost), $27{,}000$ (the per-kilogram price applied to grams), $10{,}000$ (pricing the volume).

### Chain Example 4: Round Trips and Weeks

**A van averages $24$ miles per gallon, and fuel costs $\\$3.60$ per gallon. A driver's route is $45$ miles each way, $6$ days a week. What is the fuel cost for $2$ weeks?**

| Step | Work |
|------|------|
| Miles | $2 \\times 45 \\times 6 \\times 2 = 1{,}080$ |
| Gallons | $1{,}080 \\div 24 = 45$ |
| Cost | $45 \\times 3.60 = 162$ dollars |

Miles per gallon is divided into the miles; a price per gallon multiplies the gallons. **Planted choices:** $81$ (one direction only, or one week only), $324$ (the round trip doubled twice), $45$ (gallons).`
    },
    {
      id: 'advrpp1-q6',
      type: 'quiz' as const,
      question: `A candle maker uses wax with a density of $0.9$ grams per cubic centimeter. Each candle has a volume of $400$ cubic centimeters, and the wax costs $\\$7.50$ per kilogram. What is the cost of the wax for $30$ candles?`,
      options: ['$\\$81$', '$\\$90$', '$\\$810$', '$\\$81{,}000$'],
      correctAnswer: 0,
      explanation: `One candle: $0.9 \\times 400 = 360$ grams. Thirty candles: $10{,}800$ grams $= 10.8$ kilograms. Cost: $10.8 \\times 7.50 = 81$ dollars. $\\$90$ prices the volume as if each cubic centimeter were a gram, skipping the density. $\\$81{,}000$ applies the per-kilogram price to grams, and $\\$810$ is a factor-of-ten slip in the gram-to-kilogram conversion.`
    },
    {
      id: 'advrpp1-q7',
      type: 'quiz' as const,
      question: `A treatment plant adds chlorine to water at a rate of $3$ milligrams per liter. Water flows through the plant at $250$ liters per minute. How many kilograms of chlorine does the plant add in $24$ hours?`,
      options: ['$0.018$', '$0.045$', '$1.08$', '$1{,}080$'],
      correctAnswer: 2,
      explanation: `Water: $250 \\times 60 \\times 24 = 360{,}000$ liters. Chlorine: $360{,}000 \\times 3 = 1{,}080{,}000$ milligrams $= 1{,}080$ grams $= 1.08$ kilograms. $1{,}080$ is the amount in grams, one conversion short. $0.045$ is the amount for one hour. $0.018$ multiplies $250$ by $24$ without converting minutes to hours.`
    },
    {
      id: 'advrpp1-ratio-scale',
      type: 'text' as const,
      content: `### Archetype 6: Ratios That End in a Cost

Decide which kind of ratio information you have.

**Given the total:** add the parts, and each ingredient is its share of the sum.

**Blue, white and yellow paint are mixed in the ratio $3 : 4 : 1$ by volume to make $12$ liters. White paint costs $\\$9.50$ per liter. What is the cost of the white paint used?**

| Step | Work |
|------|------|
| Parts | $3 + 4 + 1 = 8$ |
| White | $\\frac{4}{8} \\times 12 = 6$ liters |
| Cost | $6 \\times 9.50 = 57$ dollars |

**Planted choices:** $6$ (liters, not dollars), $114$ (pricing all $12$ liters), $38$ (reading "$4$ parts" as $4$ liters).

**Given one ingredient:** scale by the part-to-part ratio. Juice and soda water in the ratio $5 : 3$ with $12$ liters of soda water means $\\frac{5}{3} \\times 12 = 20$ liters of juice. Do not take $\\frac{5}{8}$ of $12$: the $12$ is one part, not the total. When the question asks for the total cost, price each ingredient at its own rate and add. Each single cost will be among the choices.

### Archetype 7: Scale Drawings

Convert every length to real units BEFORE finding an area. If lengths scale by $k$, areas scale by $k^{2}$.

**A site plan is drawn to a scale of $1$ centimeter $= 8$ meters. On the plan, a rectangular parking lot measures $4.5$ centimeters by $7$ centimeters. Resurfacing costs $\\$12$ per square meter. What is the cost of resurfacing the lot?**

| Step | Work |
|------|------|
| Real dimensions | $4.5 \\times 8 = 36$ meters and $7 \\times 8 = 56$ meters |
| Area | $36 \\times 56 = 2{,}016$ square meters |
| Cost | $2{,}016 \\times 12 = 24{,}192$ dollars |

**Planted choices:** $2{,}016$ (the area, not a cost), $378$ (pricing the plan's $31.5$ square centimeters with no scaling), $3{,}024$ (scaling the area by $8$ instead of by $8^{2} = 64$).

When a scale is not "$1$ to something", find the unit rate first: if $2.5$ centimeters represents $30$ kilometers, each centimeter is $12$ kilometers.`
    },
    {
      id: 'advrpp1-q8',
      type: 'quiz' as const,
      question: `A bronze alloy is made of copper and tin in the ratio $22 : 3$ by mass. A sculptor casts a statue from $40$ kilograms of the alloy. Copper costs $\\$9$ per kilogram and tin costs $\\$30$ per kilogram. What is the total cost of the metal in the statue?`,
      options: ['$\\$316.80$', '$\\$460.80$', '$\\$780.00$', '$\\$1{,}560.00$'],
      correctAnswer: 1,
      explanation: `The ratio has $25$ parts, so the statue holds $\\frac{22}{25} \\times 40 = 35.2$ kilograms of copper and $4.8$ kilograms of tin. Cost: $35.2 \\times 9 + 4.8 \\times 30 = 316.80 + 144 = 460.80$ dollars. $\\$316.80$ is the copper alone. $\\$780.00$ splits the alloy into equal halves, and $\\$1{,}560.00$ prices all $40$ kilograms at both rates.`
    },
    {
      id: 'advrpp1-q9',
      type: 'quiz' as const,
      question: `On a plan drawn to a scale of $1$ centimeter $= 5$ meters, a rectangular field measures $6$ centimeters by $9$ centimeters. Grass seed is applied at a rate of $2$ kilograms per $100$ square meters. How many kilograms of seed does the field need?`,
      options: ['$1.08$', '$5.4$', '$13.5$', '$27$'],
      correctAnswer: 3,
      explanation: `The field is $6 \\times 5 = 30$ meters by $9 \\times 5 = 45$ meters, an area of $1{,}350$ square meters, or $13.5$ hundreds. Seed: $13.5 \\times 2 = 27$ kilograms. $13.5$ is the number of hundred-square-meter units, one step short. $5.4$ scales the plan's $54$ square centimeters by $5$ instead of by $25$, and $1.08$ uses $54$ with no scaling.`
    }
  ]
};
