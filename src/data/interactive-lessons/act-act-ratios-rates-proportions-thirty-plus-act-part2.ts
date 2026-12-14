export const lessonData = {
  topicSlug: 'act-ratios-rates-proportions-thirty-plus-act',
  sections: [
    {
      id: 'rrpt2-units',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions: 30+

**Part 2 of 3 — Rate Chains**

Reminder: multiply by conversion fractions placed so the unwanted units cancel.

### Squared and cubed units

1 foot = 12 inches, so 1 square foot = 144 square inches and 1 cubic foot = 1,728 cubic inches. 1 yard = 3 feet, so 1 square yard = 9 square feet and 1 cubic yard = 27 cubic feet.

The safest method: **convert each length before you multiply**. Then the area or volume comes out in the right units with no squared factor to remember.

**Worked example.** A storage bin is 4 feet by 3 feet by 2 feet. How many packing cubes 6 inches on a side fit inside, filling it exactly?

1. Convert each edge to cube lengths: 6 inches is $\\frac{1}{2}$ foot, so the edges hold $8$, $6$ and $4$ cubes.
2. Multiply: $8 \\times 6 \\times 4 = 192$ cubes.

> **Trap:** the bin is 24 cubic feet, and dividing by $\\frac{1}{2}$ gives 48. A cube $\\frac{1}{2}$ foot on a side has volume $\\frac{1}{8}$ cubic foot, not $\\frac{1}{2}$.

### Rates with letters

Write the rate as a fraction with units, chain the conversions, and **test with numbers** before choosing.

**Worked example.** A printer prints $p$ pages in $m$ minutes. Which expression gives the number of hours it takes to print 3,000 pages?

1. Rate: $\\frac{p}{m}$ pages per minute.
2. Time in minutes: $3{,}000 \\div \\frac{p}{m} = \\frac{3{,}000m}{p}$.
3. Hours: divide by 60 to get $\\frac{50m}{p}$.

Test: 100 pages in 2 minutes is 50 pages per minute, so 3,000 pages take 60 minutes, or 1 hour, and $\\frac{50 \\times 2}{100} = 1$.

> **Traps:** using the rate upside down ($\\frac{50p}{m}$) and multiplying by 60 when you should divide.`
    },
    {
      id: 'rrpt2-q1',
      type: 'quiz' as const,
      question: `A wall 12 feet long and 9 feet high will be covered with square tiles that are 4 inches on each side, with no gaps or overlaps. How many tiles are needed?`,
      options: [`972`, `324`, `81`, `27`],
      correctAnswer: 0,
      explanation: `Convert each length: the wall is 144 inches by 108 inches, which is 36 tiles by 27 tiles, or $36 \\times 27 = 972$ tiles. 324 treats a tile as $\\frac{1}{3}$ square foot, but its area is $\\frac{1}{3} \\times \\frac{1}{3} = \\frac{1}{9}$ square foot. 81 converts the 108 square feet with 12 instead of 144, and 27 divides 108 by 4 without converting at all.`
    },
    {
      id: 'rrpt2-q2',
      type: 'quiz' as const,
      question: `A car uses $g$ gallons of fuel for every $m$ miles it travels, and fuel costs $d$ dollars per gallon. Which expression gives the cost, in dollars, of the fuel for a 500-mile trip?`,
      options: [`$\\frac{500md}{g}$`, `$\\frac{500g}{md}$`, `$\\frac{gd}{500m}$`, `$\\frac{500gd}{m}$`],
      correctAnswer: 3,
      explanation: `The car uses $\\frac{g}{m}$ gallon per mile, so 500 miles use $\\frac{500g}{m}$ gallons, which cost $\\frac{500gd}{m}$ dollars (test: 2 gallons per 50 miles at 3 dollars gives 60 dollars either way). $\\frac{500md}{g}$ uses the rate upside down, as miles per gallon. $\\frac{500g}{md}$ divides by the price instead of multiplying, and $\\frac{gd}{500m}$ divides by the 500 miles.`
    },
    {
      id: 'rrpt2-speed',
      type: 'text' as const,
      content: `### Average speed with a target

Average speed is total distance over total time, never the average of the speeds. When a question asks what speed is **needed**:

1. Total time allowed = total distance $\\div$ target average.
2. Subtract the time already used.
3. Remaining distance $\\div$ remaining time.

**Worked example.** A courier must average 50 miles per hour over a 200-mile route and covers the first 120 miles at 40 miles per hour. What speed is needed for the rest?

1. Allowed: $200 \\div 50 = 4$ hours. Used: $120 \\div 40 = 3$ hours.
2. The last 80 miles must take 1 hour: 80 miles per hour.

> **Trap:** solving $\\frac{40 + x}{2} = 50$ gives 60, which assumes equal **times** at each speed. If the time is already used up, no speed works.

**Shortcut for equal distances:** the average of speeds $a$ and $b$ is $\\frac{2ab}{a + b}$. At 30 and 60 it is 40, not 45.

### Two movers with a late start

Find the **head start** first: the distance the early mover covers before the other starts. Then the gap closes at the **difference** of the speeds (same direction) or the **sum** (toward each other).

**Worked example.** Two cities are 330 miles apart. A train leaves the first city at 1:00 p.m. at 60 miles per hour, heading toward the second. A train leaves the second city at 2:00 p.m. at 75 miles per hour, heading toward the first. When do they meet?

1. By 2:00 the first train has gone 60 miles, so the gap is 270 miles.
2. The gap closes at $60 + 75 = 135$ miles per hour: $270 \\div 135 = 2$ hours.
3. They meet at 4:00 p.m.

> **Traps:** counting the hours from the wrong start time, and reading 1 hour 20 minutes as 1.2 hours. It is $1\\frac{1}{3}$ hours.`
    },
    {
      id: 'rrpt2-q3',
      type: 'quiz' as const,
      question: `A cyclist plans a 60-mile ride and wants an average speed of 15 miles per hour for the whole ride. The cyclist rides the first 36 miles at 12 miles per hour. At what constant speed, in miles per hour, must the cyclist ride the remaining 24 miles?`,
      options: [`27`, `24`, `19.5`, `18`],
      correctAnswer: 1,
      explanation: `The whole ride must take $60 \\div 15 = 4$ hours, and the first 36 miles take $36 \\div 12 = 3$ hours, so the last 24 miles must take 1 hour: 24 miles per hour. 18 solves $\\frac{12 + x}{2} = 15$, averaging the speeds as if equal times were spent at each. 19.5 weights the speeds by distance, and 27 adds 12 and 15.`
    },
    {
      id: 'rrpt2-q4',
      type: 'quiz' as const,
      question: `A delivery van leaves a warehouse at 8:00 a.m. and travels at a constant 45 miles per hour. At 9:20 a.m., a car leaves the same warehouse and follows the same route at a constant 65 miles per hour. At what time does the car catch up to the van?`,
      options: [`11:20 a.m.`, `12:02 p.m.`, `12:20 p.m.`, `1:20 p.m.`],
      correctAnswer: 2,
      explanation: `The van's head start is $1\\frac{1}{3} \\times 45 = 60$ miles, and the gap closes at $65 - 45 = 20$ miles per hour, so the car needs 3 hours after 9:20, which is 12:20 p.m. 11:20 a.m. counts the 3 hours from 8:00 instead of from 9:20. 12:02 p.m. reads 1 hour 20 minutes as 1.2 hours, and 1:20 p.m. treats the 80-minute head start as 80 miles.`
    }
  ]
}
