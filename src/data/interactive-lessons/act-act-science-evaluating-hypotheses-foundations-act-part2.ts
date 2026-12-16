export const lessonData = {
  topicSlug: 'act-science-evaluating-hypotheses-foundations-act',
  sections: [
    {
      id: 'sehf2-teach',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions: Foundations

**Part 2 of 2 — What the Results Can and Cannot Say**

### What a conclusion is

A **conclusion** is a statement the results let you make. On the ACT, the right conclusion says only what the table shows. It adds nothing.

### Three ways a conclusion goes too far

1. **It flips the trend.** The values go up, but the choice says down.
2. **It leaves the tested range.** If the tests ran from 10°C to 30°C, the data say nothing about 50°C.
3. **It changes the subject.** If only one kind of seed was tested, the data say nothing about all seeds.

### Worked example 1

Students counted how many seeds of one lettuce variety sprouted, out of 20, at three temperatures.

| Temperature (°C) | 10 | 20 | 30 |
|---|---|---|---|
| Seeds sprouted | 6 | 13 | 18 |

Which conclusion is supported?

- Fewer seeds sprouted at the higher temperatures. **Flips the trend.**
- All vegetable seeds sprout best at 30°C. **Changes the subject.**
- At 50°C, all 20 seeds would sprout. **Leaves the range.**
- More of these seeds sprouted at the warmer temperatures tested. **Correct.**

The right answer sounds plain. That is normal.

### Only what was changed and measured

A study can only show the effect of something it **changed**. If every pot sat in the same window, the study says nothing about sunlight. It also says nothing about anything it did not **measure**. If only height was recorded, it says nothing about leaf color.

### Rules: compare with the cutoff

Some questions give a rule and ask about one row. Compare that row with the **cutoff number**, not with the other rows.

**Worked example 2.** A battery counts as "long-life" if it lasts more than 30 hours. Battery T lasted 28 hours. Is it long-life?

**Step 1.** The cutoff is "more than 30".
**Step 2.** 28 is not more than 30.
**Step 3.** So the answer is **No**. Being close to 30 does not count.

### Claims with "and" or "both"

A claim with two parts is supported only if **both** parts are true. Check each part by itself.

**Worked example 3.** Dog A weighs 12 kg and eats 300 g of food a day. Dog B weighs 20 kg and eats 250 g a day. Claim: "Dog B weighs more and eats more than Dog A."

**First half.** 20 is more than 12. True.
**Second half.** 250 is less than 300. False.

One false part means the whole claim is **not supported**.

### The beginner trap

Choosing a bold answer with "all" or "always" because it sounds strong. Choose the answer that stays inside what was tested.`,
    },
    {
      id: 'sehf2-q1',
      type: 'quiz' as const,
      question: `Researchers counted the heartbeats per minute of one species of water flea at four water temperatures.

| Water temperature (°C) | 10 | 15 | 20 | 25 |
|---|---|---|---|---|
| Heartbeats per minute | 120 | 165 | 205 | 250 |

Which conclusion is supported by the results?`,
      options: [
        `The water fleas' heart rate fell as the water got warmer.`,
        `Every kind of animal has a faster heart rate in warm water.`,
        `At 40°C, these water fleas would have 400 beats per minute.`,
        `The water fleas' heart rate rose as the water got warmer.`,
      ],
      correctAnswer: 3,
      explanation: `The heart rate climbed from 120 to 250 beats per minute as the water warmed from 10°C to 25°C, so that statement says only what the table shows. Saying the rate fell flips the trend. Only one species was tested, so "every kind of animal" changes the subject, and 40°C lies outside the tested range.`,
    },
    {
      id: 'sehf2-q2',
      type: 'quiz' as const,
      question: `A student grew radishes in 12 pots, giving 4 pots 50 mL, 4 pots 100 mL, and 4 pots 150 mL of water per day. All the pots used the same soil and sat in the same window. The only thing recorded was the mass of each radish after 4 weeks. Which question can the results answer?`,
      options: [
        `Does the amount of water given change the mass of a radish?`,
        `Does the type of soil used change the mass of a radish?`,
        `Does the amount of water given change how many leaves grow?`,
        `Would radishes grow heavier in a greenhouse than in a window?`,
      ],
      correctAnswer: 0,
      explanation: `Water was the only thing that changed and radish mass was measured, so the results can show whether water affects mass. Every pot used the same soil, so soil type never changed and its effect cannot be judged. Leaves were never counted, and no radishes grew in a greenhouse, so those questions lie outside the study.`,
    },
    {
      id: 'sehf2-q3',
      type: 'quiz' as const,
      question: `A lake is classified as hard water if it contains more than 120 mg of calcium per liter.

| Lake | Calcium (mg per liter) |
|---|---|
| A | 85 |
| B | 118 |
| C | 125 |
| D | 160 |

A student claims that Lake B is hard water. Is the claim correct?`,
      options: [
        `Yes; 118 mg is very close to the 120 mg cutoff.`,
        `No; 118 mg is less than the 120 mg cutoff.`,
        `Yes; 118 mg is more than Lake A's 85 mg.`,
        `No; 118 mg is less than Lake D's 160 mg.`,
      ],
      correctAnswer: 1,
      explanation: `The rule says hard water needs more than 120 mg per liter, and 118 is less than 120, so Lake B is not hard water. Being close to the cutoff does not meet it. Comparing Lake B with Lake A or Lake D uses the wrong yardstick, because the rule compares each lake with 120 mg, not with other lakes.`,
    },
    {
      id: 'sehf2-q4',
      type: 'quiz' as const,
      question: `A student tested two kinds of bean seeds.

| Seed | Days to sprout | Seeds that sprouted (%) |
|---|---|---|
| R | 4 | 70 |
| S | 7 | 90 |

The student claims that Seed R both sprouted faster and had a greater percent of its seeds sprout than Seed S. Do the data support this claim?`,
      options: [
        `Yes; Seed R sprouted faster and had the greater percent.`,
        `Yes; Seed R sprouted in 4 days, sooner than Seed S's 7.`,
        `No; Seed R sprouted faster but had the smaller percent.`,
        `No; Seed R sprouted slower and had the smaller percent.`,
      ],
      correctAnswer: 2,
      explanation: `Seed R sprouted in fewer days (4 against 7), so it was faster, but only 70% of R seeds sprouted against 90% of S seeds. One part of the claim is false, so the claim is not supported. Citing only the 4 days checks half of the claim, and calling Seed R slower treats fewer days as slower sprouting.`,
    },
  ],
}
