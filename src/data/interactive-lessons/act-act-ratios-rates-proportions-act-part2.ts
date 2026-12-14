export const actRatioRatePart2Data = {
  topicSlug: 'act-ratios-rates-proportions-act',
  sections: [
    {
      id: 'rrp2-rates',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions

**Part 2 of 3 — Rates and Unit Conversion**

A **rate** compares quantities with different units: miles per hour, dollars per pound. "Per" means divide. A **unit rate** is the amount for one unit.

### Unit rates

**Worked example.** A pump moves 45 gallons in 6 minutes. At this rate, how many gallons does it move in 20 minutes?

1. Unit rate: $45 \\div 6 = 7.5$ gallons per minute.
2. Multiply: $7.5 \\times 20 = 150$ gallons.

To compare prices, find each cost per ounce or per item. With letters, do the same: a machine that makes $w$ parts in $m$ minutes makes $\\frac{w}{m}$ parts per minute, so in $h$ hours ($60h$ minutes) it makes $\\frac{60hw}{m}$ parts.

> **Trap:** dividing the wrong way gives minutes per gallon. "Gallons per minute" is gallons $\\div$ minutes.

### Distance, rate and time

$$d = rt \\qquad r = \\frac{d}{t} \\qquad t = \\frac{d}{r}$$

The units must match: with miles per hour, time is in hours. 80 minutes is $\\frac{80}{60} = \\frac{4}{3}$ hours.

**Average speed is total distance over total time.** Never average the speeds.

**Worked example.** Lee drives 120 miles at 60 miles per hour, then returns the same 120 miles at 40 miles per hour. What is Lee's average speed for the whole trip?

1. Times: $120 \\div 60 = 2$ hours and $120 \\div 40 = 3$ hours.
2. Average speed: $\\frac{240}{5} = 48$ miles per hour, not 50.

If no distance is given, choose an easy one and work the same way.

### Two movers

Toward each other or apart, **add** the speeds. In the same direction, **subtract** them to get the speed at which the gap closes.

**Worked example.** A jogger starts at 5 miles per hour. One hour later a cyclist follows at 15 miles per hour. The head start is 5 miles and the gap closes at $15 - 5 = 10$ miles per hour, so the cyclist catches up in $\\frac{1}{2}$ hour, 7.5 miles from the start.`
    },
    {
      id: 'rrp2-q1',
      type: 'quiz' as const,
      question: `A 24-ounce jar of pasta sauce costs \\$3.60, and a 40-ounce jar of the same sauce costs \\$5.20. How much less does the larger jar cost per ounce?`,
      options: [`\\$0.02`, `\\$0.10`, `\\$0.13`, `\\$1.60`],
      correctAnswer: 0,
      explanation: `The small jar costs $3.60 \\div 24 = 0.15$ dollars per ounce and the large jar costs $5.20 \\div 40 = 0.13$ dollars per ounce, a difference of 0.02 dollars. \\$0.13 is the large jar's unit price, not the difference. \\$1.60 subtracts the two prices without finding unit rates, and \\$0.10 divides that 1.60 by the 16 extra ounces.`
    },
    {
      id: 'rrp2-q2',
      type: 'quiz' as const,
      question: `Priya drives 150 miles at 50 miles per hour and then 150 more miles at 75 miles per hour. What is her average speed for the whole trip, in miles per hour?`,
      options: [`30`, `60`, `62.5`, `125`],
      correctAnswer: 1,
      explanation: `The two legs take $150 \\div 50 = 3$ hours and $150 \\div 75 = 2$ hours, so the average speed is $300 \\div 5 = 60$ miles per hour. 62.5 averages the two speeds, which ignores that more time is spent at the slower speed. 125 adds the speeds, and 30 divides only one leg's 150 miles by the total time.`
    },
    {
      id: 'rrp2-convert',
      type: 'text' as const,
      content: `### Converting units

Multiply by a fraction that equals 1, such as $\\frac{1 \\text{ ft}}{12 \\text{ in}}$, placed so the unit you do not want cancels. The ACT gives any unusual fact, such as 1 mile = 5,280 feet.

**Worked example.** A snail crawls 18 inches per minute. What is its speed in feet per hour?

$$\\frac{18 \\text{ in}}{1 \\text{ min}} \\times \\frac{60 \\text{ min}}{1 \\text{ hr}} \\times \\frac{1 \\text{ ft}}{12 \\text{ in}} = 90 \\text{ feet per hour}$$

Inches cancel inches and minutes cancel minutes. The same chain turns miles per hour into feet per second: $30 \\times \\frac{5280}{3600} = 44$ feet per second.

**Chains with a price.** A car travels 32 miles per gallon and gas costs 3.60 dollars per gallon. A 240-mile trip uses $240 \\div 32 = 7.5$ gallons and costs $7.5 \\times 3.60 = 27$ dollars.

> **Check:** a smaller unit means a bigger number. 90 inches is 7.5 feet, never 1,080 feet.

### Square and cubic units

| Length | Area | Volume |
|---|---|---|
| 1 yd = 3 ft | 1 sq yd = 9 sq ft | 1 cu yd = 27 cu ft |
| 1 ft = 12 in | 1 sq ft = 144 sq in | 1 cu ft = 1,728 cu in |

**Worked example.** A garden bed 6 feet by 9 feet is covered with mulch 3 inches deep. How many cubic yards of mulch is that?

1. Match the units first: 3 inches is $\\frac{1}{4}$ foot.
2. Volume: $6 \\times 9 \\times \\frac{1}{4} = 13.5$ cubic feet.
3. Convert: $13.5 \\div 27 = 0.5$ cubic yard.

> **Trap:** dividing by 3 instead of 27 (or by 3 instead of 9 for area) is the most common wrong answer.`
    },
    {
      id: 'rrp2-q3',
      type: 'quiz' as const,
      question: `A conveyor belt moves boxes at 8 inches per second. What is the speed of the belt in feet per minute?`,
      options: [`5,760`, `480`, `40`, `1.6`],
      correctAnswer: 2,
      explanation: `Multiply by 60 seconds per minute and divide by 12 inches per foot: $8 \\times 60 \\div 12 = 40$ feet per minute. 480 is inches per minute, with the change to feet left out. 5,760 multiplies by 12 instead of dividing, and 1.6 multiplies by 12 and divides by 60, so both conversion fractions are upside down.`
    },
    {
      id: 'rrp2-q4',
      type: 'quiz' as const,
      question: `A rectangular lawn is 36 feet by 45 feet. Sod costs 4 dollars per square yard. How many dollars does it cost to cover the lawn with sod? (1 yard = 3 feet)`,
      options: [`180`, `720`, `2,160`, `6,480`],
      correctAnswer: 1,
      explanation: `The lawn is $36 \\times 45 = 1{,}620$ square feet, and 1 square yard is 9 square feet, so the lawn is 180 square yards and costs $180 \\times 4 = 720$ dollars. 180 is the area in square yards, not the cost. 2,160 divides by 3 instead of 9, and 6,480 uses the price per square yard on square feet.`
    }
  ]
}
