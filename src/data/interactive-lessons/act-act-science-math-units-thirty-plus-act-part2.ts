export const lessonData = {
  topicSlug: 'act-science-math-units-thirty-plus-act',
  sections: [
    {
      id: 'smut2-wholes',
      type: 'text' as const,
      content: `# Science Math & Units: 30+

**Part 2 of 3 — Percents and Rates with a Twist**

Reminder: percent = part ÷ whole × 100, and percent change divides by the starting value.

### Pick the right whole

Hard items hide the whole.
- **A mixture's whole is every component added together.** Thirty grams of sugar in 120 g of water is 30 ÷ 150 = 20% sugar. Dividing by the water alone gives 25%, which is the sugar-to-water ratio, not a percent of the solution.
- **The starting value is the start of the interval asked about,** not the first row of the table.
- **Change in number and percent change can rank differently.** A small population that doubles has risen 100%, while a large one that adds more animals may have risen far less in percent.

### Worked example

| Species | Count in 2015 | Count in 2025 |
|---|---|---|
| Heron | 250 | 200 |
| Rail | 40 | 24 |
| Grebe | 90 | 63 |

*Which species had the greatest percent decrease from 2015 to 2025?*

1. Heron: a drop of 50, and 50 ÷ 250 = 20%.
2. Rail: a drop of 16, and 16 ÷ 40 = 40%.
3. Grebe: a drop of 27, and 27 ÷ 90 = 30%.

The answer is the **rail**, the species with the smallest drop in number.

### The trap

The heron lost the most birds, so it looks like the answer. A second trap is the change in a percent: if sugar rises from 20% to 25% of a solution, that is a rise of 5 percentage points but a 25% increase in the sugar's share. Read whether the question asks for the change in a percent or for the percent change.`,
    },
    {
      id: 'smut2-q1',
      type: 'quiz' as const,
      question: `A gardener mixed four fertilizer blends.

| Blend | Nitrogen compound (g) | Other ingredients (g) |
|---|---|---|
| 1 | 25 | 100 |
| 2 | 30 | 90 |
| 3 | 20 | 80 |
| 4 | 40 | 80 |

In which blend does the nitrogen compound make up 25% of the blend's total mass?`,
      options: [`Blend 1`, `Blend 2`, `Blend 3`, `Blend 4`],
      correctAnswer: 1,
      explanation: `The whole is nitrogen compound plus other ingredients. Blend 2 has 30 g in 30 + 90 = 120 g, and 30 ÷ 120 = 25%. Blend 3 is the trap for dividing by the other ingredients only (20 ÷ 80), since its true share is 20 ÷ 100 = 20%. Blend 1 is picked because 25 and 100 look like 25%, but its total is 125 g, which makes it 20%.`,
    },
    {
      id: 'smut2-q2',
      type: 'quiz' as const,
      question: `Volunteers counted four butterfly species in a meadow in two years.

| Species | Count in 2016 | Count in 2024 |
|---|---|---|
| 1 | 800 | 600 |
| 2 | 300 | 180 |
| 3 | 120 | 60 |
| 4 | 50 | 40 |

Based on the table, which species had the greatest percent decrease from 2016 to 2024?`,
      options: [`Species 1`, `Species 2`, `Species 3`, `Species 4`],
      correctAnswer: 2,
      explanation: `Divide each drop by its 2016 count: Species 1 fell 200 ÷ 800 = 25%, Species 2 fell 120 ÷ 300 = 40%, Species 3 fell 60 ÷ 120 = 50%, and Species 4 fell 10 ÷ 50 = 20%. Species 1 lost the most butterflies, but a drop in number is not a percent. Species 2 has the second-largest drop in number and the second-largest percent, so it is the near miss for anyone who stops after two rows.`,
    },
    {
      id: 'smut2-averages',
      type: 'text' as const,
      content: `### Rates from counts

When groups differ in size, compare rates, never counts. Rate = count ÷ group size (or ÷ time). Skip long division by comparing each rate with a benchmark fraction such as three fourths, or by scaling every group to the same base.

**Yes/No claim items.** Work out the rate for every group first. Then choose the option whose reason is both true and the reason that settles the claim. "Yes, because Group B had the most" can be a true statement and still the wrong answer, because a count does not decide a claim about a rate.

### Averages run backward

**Sum = average × number of values.** A missing value is the required sum minus the known sum.

To combine groups, divide the total by the total. The mean of two group means is right only when the groups are the same size: 20 plants averaging 30 cm and 30 plants averaging 40 cm average (600 + 1,200) ÷ 50 = 36 cm, not 35 cm.

### Worked example

Three trials of a reaction took 14 s, 17 s and 11 s. *What time in a fourth trial would make the average of all four trials 15 s?*

1. Required sum: 15 × 4 = 60 s.
2. Known sum: 14 + 17 + 11 = 42 s.
3. Missing trial: 60 - 42 = **18 s**.

Check with a shortcut: the first three average 14 s, 1 s below the target, so the fourth must cover three trials' shortfall: 15 + 3 = 18 s.

### The trap

Answering 15 s assumes the new trial equals the target average. Answering 16 s makes up only one second of shortfall. Using 3 in place of 4 when finding the required sum gives 45 - 42 = 3 s. The sum is what must balance, so write it down every time.`,
    },
    {
      id: 'smut2-q3',
      type: 'quiz' as const,
      question: `An ecologist set four types of moth trap for different numbers of nights.

| Trap | Nights set | Moths caught |
|---|---|---|
| A | 4 | 48 |
| B | 6 | 66 |
| C | 3 | 39 |
| D | 5 | 55 |

A student claims that Trap B caught moths at the highest rate per night. Do the data support this claim?`,
      options: [
        `Yes, because Trap B caught the most moths in all`,
        `Yes, because Trap B caught 11 moths per night`,
        `No, because Trap D caught 12 moths per night`,
        `No, because Trap C caught 13 moths per night`,
      ],
      correctAnswer: 3,
      explanation: `The rates are 48 ÷ 4 = 12, 66 ÷ 6 = 11, 39 ÷ 3 = 13 and 55 ÷ 5 = 11 moths per night, so Trap C is highest and the claim fails. Trap B's 66 moths is the largest count only because it was set for the most nights. Trap D caught 55 ÷ 5 = 11 per night, not 12, so that reason misreads the table.`,
    },
    {
      id: 'smut2-q4',
      type: 'quiz' as const,
      question: `A student dropped a ball onto a surface and recorded its rebound height in three trials. A fourth trial was then run on a softer surface.

| Trial | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Rebound height (cm) | 30 | 34 | 32 | ? |

The average rebound height for all four trials was 29 cm. What was the rebound height in Trial 4?`,
      options: [`20 cm`, `29 cm`, `32 cm`, `116 cm`],
      correctAnswer: 0,
      explanation: `The four trials must total 29 × 4 = 116 cm, and the first three total 96 cm, so Trial 4 was 116 - 96 = 20 cm. The value 29 cm assumes the missing trial equals the new average, and 32 cm is the average of the first three trials. The value 116 cm is the total for all four trials, not one trial.`,
    },
  ],
}
