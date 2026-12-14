export const lessonData = {
  topicSlug: 'act-science-math-units-foundations-act',
  sections: [
    {
      id: 'smuf2-teach',
      type: 'text' as const,
      content: `# Science Math & Units: Foundations

**Part 2 of 2 — Percents, Rates and Formulas**

### What percent means

**Percent** means "out of 100". So 25% means 25 out of every 100.

**Percent = part ÷ whole × 100.**
- The **part** is the piece the question asks about.
- The **whole** is everything added together.

Learn the easy fractions: one half = 50%, one fourth = 25%, one fifth = 20%, one tenth = 10%.

**Worked example 1.** A 40 g soil sample has 10 g of sand. What percent of the sample is sand?
- Step 1. The part is 10 g. The whole is 40 g.
- Step 2. 10 ÷ 40 = one fourth.
- Step 3. One fourth = **25%**.

### Percent change

**Percent change** tells how much a value grew or shrank compared with where it started.

**Percent change = (new - old) ÷ old × 100.**

**Worked example 2.** A plant grew from 20 cm to 25 cm. By what percent did its height increase?
- Step 1. Find the change: 25 - 20 = 5 cm.
- Step 2. Divide by the **old** value: 5 ÷ 20 = one fourth.
- Step 3. One fourth is **25%**, so it is a 25% increase.

### "Per" values

**Per** means "for each". A label of "6 g per 100 mL" means every 100 mL holds 6 g. For 300 mL, count the groups of 100: there are 3. Then 3 × 6 = **18 g**.

### Rate

A **rate** tells how fast something changes.

**Rate = change ÷ time.**

**Worked example 3.** A tank holds 15 L at 0 min and 35 L at 4 min. At what rate does it fill?
- Step 1. Change in water: 35 - 15 = 20 L.
- Step 2. Change in time: 4 - 0 = 4 min.
- Step 3. Rate: 20 ÷ 4 = **5 L/min**.

On a graph, the rate is the **slope** of the line: the rise divided by the run. A straight line from (0, 0) to (5, 30) has a slope of 30 ÷ 5 = 6. Its unit is the y-axis unit per x-axis unit.

### Using a formula

Some passages give a formula. The passage tells you what every letter means, so you never need to know it ahead of time. Letters written side by side, like $Fd$, are **multiplied**.

**Worked example 4.** Density is $D = \\frac{m}{V}$. A rock has a mass of 60 g and a volume of 20 cm³.
- Step 1. Put in the numbers: $D = \\frac{60}{20}$.
- Step 2. Divide: **3 g/cm³**.

### The beginner's trap

Dividing by the wrong number. In percent change, always divide by the **starting** value. In a rate, always subtract first: the tank started with 15 L, so dividing 35 by 4 gives the wrong rate.`,
    },
    {
      id: 'smuf2-q1',
      type: 'quiz' as const,
      question: `A 300 g sample of pond sediment was sorted into three parts.

| Part | Mass (g) |
|---|---|
| Gravel | 60 |
| Sand | 150 |
| Mud | 90 |

According to the table, what percent of the sample's mass was gravel?`,
      options: [`5%`, `20%`, `25%`, `60%`],
      correctAnswer: 1,
      explanation: `Percent is part ÷ whole × 100. The part is 60 g and the whole is 300 g, so 60 ÷ 300 = one fifth = 20%. The value 60% reads the mass in grams as a percent, and 25% divides 60 by the other 240 g instead of by the whole sample. The value 5% divides the whole by the part.`,
    },
    {
      id: 'smuf2-q2',
      type: 'quiz' as const,
      question: `A student counted the bacterial colonies growing on a dish.

| Day | Number of colonies |
|---|---|
| 1 | 20 |
| 2 | 30 |

By what percent did the number of colonies increase from Day 1 to Day 2?`,
      options: [`10%`, `33%`, `50%`, `150%`],
      correctAnswer: 2,
      explanation: `The change is 30 - 20 = 10 colonies. Divide by the starting value, 20: 10 ÷ 20 = one half = 50%. The value 33% divides by the ending value, 30, and 10% reads the change in colonies as a percent. The value 150% is the Day 2 count as a percent of the Day 1 count, not the increase.`,
    },
    {
      id: 'smuf2-q3',
      type: 'quiz' as const,
      question: `A beaker of water was heated at a steady rate.

| Time (min) | 0 | 6 |
|---|---|---|
| Temperature (°C) | 18 | 42 |

Based on the table, at what rate did the temperature of the water rise?`,
      options: [`3 °C/min`, `4 °C/min`, `7 °C/min`, `24 °C/min`],
      correctAnswer: 1,
      explanation: `Rate is change ÷ time. The change is 42 - 18 = 24°C over 6 min, so 24 ÷ 6 = 4 °C/min. The value 7 divides the final temperature by 6 and skips the subtraction, and 3 divides the starting temperature by 6. The value 24 is the change with no division by time.`,
    },
    {
      id: 'smuf2-q4',
      type: 'quiz' as const,
      question: `A passage states that the weight of an object is $W = mg$, where $m$ is the mass in kilograms (kg), $g$ is about 10 N/kg on Earth, and $W$ is the weight in newtons (N).

About what is the weight of a 7 kg backpack on Earth?`,
      options: [`0.7 N`, `3 N`, `17 N`, `70 N`],
      correctAnswer: 3,
      explanation: `Letters written side by side are multiplied, so W = 7 × 10 = 70 N. The value 17 N adds the two numbers, and 3 N subtracts them. The value 0.7 N divides the mass by 10 instead of multiplying.`,
    },
  ],
}
