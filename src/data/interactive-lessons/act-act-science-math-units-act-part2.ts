export const actSciMathPart2Data = {
  topicSlug: 'act-science-math-units-act',
  sections: [
    {
      id: 'smu2-ratios',
      type: 'text' as const,
      content: `# Science Math & Units

**Part 2 of 3 — Ratios, Percents and Averages**

### Ratios and "per"

The word **per** means divide. Grams per milliliter is grams ÷ milliliters. A **ratio** of A to B is A ÷ B, and the order matters: 12 to 6 is 2 to 1, not 1 to 2.

Two quantities are **proportional** when their ratio is the same in every row of a table. Then doubling one doubles the other, and you can scale any row up or down.

### Worked example

| Solution | Salt (g) | Water (mL) |
|---|---|---|
| 1 | 6 | 200 |
| 2 | 9 | 300 |
| 3 | 10 | 250 |
| 4 | 12 | 600 |

Which solution has the greatest concentration of salt, in grams per mL of water?

Long division is slow. Scale every row to the **same amount of water**, 100 mL, instead.

| Solution | Salt per 100 mL of water |
|---|---|
| 1 | 6 ÷ 2 = 3 g |
| 2 | 9 ÷ 3 = 3 g |
| 3 | 10 ÷ 2.5 = 4 g |
| 4 | 12 ÷ 6 = 2 g |

The answer is **Solution 3**.

### Scaling a row

How much salt is needed to make Solution 1 with 500 mL of water? Solution 1 has 3 g of salt per 100 mL. Since 500 mL is 5 × 100 mL, it needs 5 × 3 = **15 g**.

The same method covers every "per 100 g" or "per liter" value in a table: find how many times the basis amount fits into the new amount, then multiply by that number.

### The trap

Picking the biggest raw number. Solution 4 has the most salt (12 g) but the lowest concentration, because it also has the most water. Whenever a question says "per," "ratio," "concentration" or "rate," one column alone cannot answer it. A second trap is scaling by adding: going from 200 mL to 500 mL adds 300 mL, but the salt is multiplied by 2.5, not increased by 300.`,
    },
    {
      id: 'smu2-q1',
      type: 'quiz' as const,
      question: `Four alloys were made by melting copper and tin together.

| Alloy | Copper (g) | Tin (g) |
|---|---|---|
| 1 | 90 | 10 |
| 2 | 80 | 20 |
| 3 | 75 | 15 |
| 4 | 60 | 30 |

In which alloy is the ratio of copper to tin, by mass, equal to 5 to 1?`,
      options: [`Alloy 1`, `Alloy 2`, `Alloy 3`, `Alloy 4`],
      correctAnswer: 2,
      explanation: `Divide copper by tin in each row: 9, 4, 5 and 2, so Alloy 3 (75 ÷ 15 = 5) is the match. Alloy 2 is the usual wrong pick, because its tin is one fifth of the total 100 g, but that compares tin with the whole alloy and not with the copper. Alloy 1 has the most copper, which is a raw amount and not a ratio.`,
    },
    {
      id: 'smu2-q2',
      type: 'quiz' as const,
      question: `A pump moved water into a tank at a constant rate.

| Time (min) | 2 | 4 | 6 |
|---|---|---|---|
| Water in tank (L) | 30 | 60 | 90 |

Based on the table, how long would the pump take to move 225 L of water into the tank?`,
      options: [`7.5 min`, `15 min`, `30 min`, `45 min`],
      correctAnswer: 1,
      explanation: `Each row gives the same ratio: 30 L ÷ 2 min = 15 L per min. Then 225 L ÷ 15 L per min = 15 min. Answering 7.5 min treats 30 L as the amount pumped each minute. The values 30 min and 45 min pair 30 L with the wrong time (4 min or 6 min) when finding the rate.`,
    },
    {
      id: 'smu2-percent',
      type: 'text' as const,
      content: `### Percent

**Percent = part ÷ whole × 100.** Know the easy fractions: one half is 50%, one fourth is 25%, one fifth is 20%, one tenth is 10%.

The **whole** is everything. If 20 g of salt is stirred into 80 g of water, the mixture is 100 g, so it is 20% salt, not 25%.

### Percent change

**Percent change = (new - old) ÷ old × 100.** Always divide by the **starting** value.

### Average

**Average (mean) = sum ÷ number of values.** Working backward, sum = average × number of values, which lets you find a missing trial.

### Worked example

| Trial | Seeds planted | Seeds sprouted |
|---|---|---|
| 1 | 50 | 30 |
| 2 | 50 | 36 |
| 3 | 50 | 42 |

**What percent of the seeds sprouted in Trial 1?** 30 ÷ 50 = 60 ÷ 100 = **60%**.

**What was the average number of seeds that sprouted per trial?** (30 + 36 + 42) ÷ 3 = 108 ÷ 3 = **36**.

**By what percent did the number sprouted increase from Trial 1 to Trial 3?** The change is 42 - 30 = 12. The starting value is 30. 12 ÷ 30 = 4 ÷ 10 = **40%**.

**A fourth trial brought the average to 38. How many seeds sprouted in it?** The four trials must total 38 × 4 = 152. The first three total 108, so Trial 4 had 152 - 108 = **44**.

### The trap

Dividing by the wrong number. In the percent change above, dividing by the ending value gives 12 ÷ 42, about 29%, and dividing by the seeds planted gives 12 ÷ 50 = 24%. Both will be among the choices. Say to yourself: "percent change **from** 30," and divide by 30.

A related trap is comparing counts when the groups are different sizes. Thirty of 40 (75%) is a higher rate than 42 of 60 (70%), even though 42 is the bigger number.`,
    },
    {
      id: 'smu2-q3',
      type: 'quiz' as const,
      question: `Biologists estimated the number of trout in a lake in three different years.

| Year | Number of trout |
|---|---|
| 2010 | 400 |
| 2015 | 500 |
| 2020 | 300 |

Based on the table, the percent change in the number of trout from 2015 to 2020 was:`,
      options: [`a 40% decrease`, `a 50% decrease`, `a 67% decrease`, `a 200% decrease`],
      correctAnswer: 0,
      explanation: `The change is 300 - 500 = -200, and the starting value is 500, so 200 ÷ 500 = 40% down. Dividing by the ending value, 300, gives 67%. Dividing by the 2010 value, 400, gives 50%. The value 200% reads the change in the number of fish as if it were a percent.`,
    },
    {
      id: 'smu2-q4',
      type: 'quiz' as const,
      question: `A student timed one full swing of a pendulum in four trials.

| Trial | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Time for one swing (s) | 2.1 | 1.9 | 2.0 | 2.4 |

What was the average time for one swing over the four trials?`,
      options: [`2.0 s`, `2.1 s`, `2.8 s`, `8.4 s`],
      correctAnswer: 1,
      explanation: `The sum is 2.1 + 1.9 + 2.0 + 2.4 = 8.4 s, and 8.4 ÷ 4 = 2.1 s. The value 8.4 s is the sum with no division, and 2.8 s divides by 3 instead of by the 4 trials. The value 2.0 s picks a typical-looking reading instead of calculating.`,
    },
  ],
}
