export const actSciEvaluatePart2Data = {
  topicSlug: 'act-science-evaluating-hypotheses-act',
  sections: [
    {
      id: 'seh2-conclusion',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions

**Part 2 of 3 — Choosing the Conclusion the Results Justify**

The stem is "Which conclusion is supported by the results?" A conclusion is supported only if the data show it, for the things actually tested.

### The method: test each choice against the table

Reject a choice as soon as it does one of these:

- **Misstates the trend.** It says "increased" when the values rose and then fell or leveled off. Read every data point.
- **Leaves the tested range.** It says what happens above or below anything measured.
- **Changes the subject.** It speaks about other species, materials or conditions.
- **Uses an absolute word** such as all, every, always, exactly or proves.

### Worked example

Students grew one variety of lettuce under lamps at four light levels.

| Light level (lux) | Mean mass per plant (g) |
|---|---|
| 200 | 12 |
| 400 | 21 |
| 600 | 30 |
| 800 | 30 |

Which conclusion is supported by the results?

- Lettuce mass increased with every increase in light level.
- For this variety, mass was greater at 600 lux than at 200 lux.
- All leafy vegetables grow best at 600 lux or brighter.
- At 1,000 lux, this variety would reach a mean mass of 30 g.

The first choice misstates the trend: from 600 to 800 lux the mass stayed at 30 g. The third changes the subject, since only one variety was grown. The fourth leaves the tested range. The second simply compares two rows (30 g against 12 g), so it is the answer.

### The trap: the right answer sounds modest

**Supported** means "safely true from the data", so the choice that says only what the numbers show beats a bolder one. Note too that a peak in the table is the best **tested** value; the true peak may lie between two tested values.`,
    },
    {
      id: 'seh2-q1',
      type: 'quiz' as const,
      question: `A biologist placed 50 brine shrimp eggs of one species in each of five dishes of salt water and counted the eggs that had hatched after 48 hours.

| Salt concentration (g/L) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Eggs hatched | 8 | 22 | 37 | 35 | 14 |

Which of the following conclusions is supported by the results?`,
      options: [
        `More eggs hatched each time the salt concentration was raised.`,
        `More eggs hatched at 30 g/L than at any other tested concentration.`,
        `No eggs of this species would hatch at a concentration of 60 g/L.`,
        `Brine shrimp of every species hatch best at 30 g/L of salt.`,
      ],
      correctAnswer: 1,
      explanation: `The count of 37 at 30 g/L is the largest in the table, so that statement is safely true for the concentrations tested. The count fell after 30 g/L (to 35 and then 14), so "each time the concentration was raised" misstates the trend. Nothing was measured at 60 g/L, and only one species was studied, so the other two choices go beyond the data.`,
    },
    {
      id: 'seh2-q2',
      type: 'quiz' as const,
      question: `Engineers painted a reflective coating on 12 asphalt test strips in a desert city and left 12 identical strips unpainted. Over one summer, the surface of the coated strips averaged 8°C cooler at midday than the surface of the uncoated strips. No other surfaces, seasons or locations were tested. Which conclusion is justified by these results?`,
      options: [
        `The coating will lower the midday temperature of concrete as well.`,
        `The coating keeps asphalt cooler during every season of the year.`,
        `The coating lowers asphalt temperature by 8°C in all climates.`,
        `The coating lowered the summer midday temperature of the strips.`,
      ],
      correctAnswer: 3,
      explanation: `The study covered asphalt strips, in one desert city, in summer, at midday, and the justified conclusion stays inside those limits. Extending the result to concrete changes the material, "every season" changes the time of year, and "all climates" changes the location. Each of those could be true, but the results do not show it.`,
    },
    {
      id: 'seh2-notshown',
      type: 'text' as const,
      content: `### What the data do not show

A study cannot show what it never tested. Three limits:

**1. A factor held constant.** If every trial was run at 25°C, the results say nothing about the effect of temperature. A study can only show the effect of something it **changed**.

**2. Something never measured.** If only plant height was recorded, no conclusion about leaf color is supported.

**3. Cause, from records alone.** When researchers only observe (a survey, a field count) and find that two things go together, they have found an **association**. A **third factor** may drive both, or the cause may run **backward**. Only a controlled experiment, where one factor is changed and the rest kept the same, can show cause.

### Worked example

Researchers visited 60 lakes. Lakes with more motorboats had fewer frogs along the shore. Which conclusion is justified?

- Motorboat noise drives frogs away from a lake's shore.
- Lakes with more motorboats tended to have fewer frogs.
- Banning motorboats would raise a lake's frog numbers.
- Motorboats and frog numbers in lakes are not related.

The researchers only counted, so the answer is the association in the second choice. The first and third claim a cause; the fourth contradicts the finding.

If asked for **another explanation**, look for a third factor that affects both counts: "lakes with more motorboats also have more houses along the shore".

### The trap: a restatement is not an explanation

One wrong choice repeats the finding in new words, and another gives a reason the original conclusion is **right**. The answer must name a different cause for the same pattern.`,
    },
    {
      id: 'seh2-q3',
      type: 'quiz' as const,
      question: `A student dropped whole antacid tablets into 100 mL of water at three temperatures and timed how long each took to dissolve.

| Water temperature (°C) | Time to dissolve (s) |
|---|---|
| 10 | 70 |
| 25 | 45 |
| 40 | 28 |

Do the results show whether crushing a tablet changes the time it takes to dissolve?`,
      options: [
        `No, because every tablet was dropped in whole.`,
        `No, because the time fell as the water got warmer.`,
        `Yes, because the time fell as the water got warmer.`,
        `Yes, because every tablet was dropped in whole.`,
      ],
      correctAnswer: 0,
      explanation: `Whether a tablet was whole or crushed never changed, so the study cannot show its effect. The falling times are a real result, but they come from the change in temperature, so they are not a reason for either verdict about crushing. Keeping every tablet whole is the very reason the answer is No, so it cannot support a Yes.`,
    },
    {
      id: 'seh2-q4',
      type: 'quiz' as const,
      question: `Records from 80 city blocks show that blocks with more street trees had fewer reported cases of heat illness each summer. A resident concludes that street trees prevent heat illness. Which of the following, if true, would offer another explanation for the records?`,
      options: [
        `Blocks with more trees had fewer cases of heat illness on record.`,
        `Shade from a tree lowers the air temperature along a sidewalk.`,
        `Blocks with more trees also have more homes with air conditioning.`,
        `The records counted trees on each block, not trees on each street.`,
      ],
      correctAnswer: 2,
      explanation: `If the blocks with more trees are also the blocks with more air conditioning, then air conditioning is a third factor that could lower heat illness without the trees doing anything. Repeating that tree-filled blocks had fewer cases restates the finding. Cooler air under tree shade is a reason the resident could be right, not a different explanation, and how the trees were counted does not explain the pattern.`,
    },
  ],
}
