export const actSciEvaluatePart1Data = {
  topicSlug: 'act-science-evaluating-hypotheses-act',
  sections: [
    {
      id: 'seh1-yesno',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions

**Part 1 of 3 — Do the Data Support the Claim?**

On the Science section (optional on the current ACT), many questions give a claim and some results and ask: **do the results support it?** Two choices begin "Yes" and two begin "No", each with a reason.

### The method: verdict first, then reason

1. **Turn the claim into a prediction.** What should the numbers do if it is true?
2. **Check every row** against that prediction.
3. **Decide Yes or No** and cross out the two choices with the wrong verdict.
4. Of the two left, pick the reason that is **true**.

### Worked example

A student predicted that a sugar cube dissolves faster in warmer water.

| Water temperature (°C) | Time to dissolve (s) |
|---|---|
| 10 | 95 |
| 30 | 60 |
| 50 | 34 |
| 70 | 18 |

Do the results support the prediction?

- Yes; the time to dissolve fell as the temperature rose.
- Yes; the time to dissolve rose as the temperature rose.
- No; the time to dissolve fell as the temperature rose.
- No; the cube took the longest to dissolve at 10°C.

**Prediction:** faster means **fewer** seconds, so the times should fall. **Data:** 95, 60, 34, 18. They fall at every step, so the verdict is **Yes**, and only the first choice gives a reason that matches the table.

The third choice has a true reason with the wrong verdict: it treats fewer seconds as "slower".

### The trap: a bigger number is not always "more"

When the table reports a **time** (seconds to dissolve, days to sprout), a larger number means **slower**. Say what a large value means before you judge the claim.`,
    },
    {
      id: 'seh1-q1',
      type: 'quiz' as const,
      question: `A student predicted that a thicker layer of foam around a can of hot water would slow the water's cooling. Each can started at 80°C.

| Foam thickness (cm) | Water temperature after 20 min (°C) |
|---|---|
| 0 | 52 |
| 1 | 61 |
| 2 | 67 |
| 3 | 71 |

Do the results support the student's prediction?`,
      options: [
        `Yes; the cans with thicker foam had lower final temperatures.`,
        `No; the cans with thicker foam had higher final temperatures.`,
        `Yes; the cans with thicker foam had higher final temperatures.`,
        `No; the cans with thicker foam had lower final temperatures.`,
      ],
      correctAnswer: 2,
      explanation: `Slower cooling means the water stays warmer, so the prediction expects higher final temperatures with thicker foam. The table shows 52, 61, 67 and 71°C, rising at every step, so the answer is Yes with that reason. The "No" choice with the same reason reads a higher final temperature as faster cooling, and the two choices that say final temperatures were lower misread the table.`,
    },
    {
      id: 'seh1-q2',
      type: 'quiz' as const,
      question: `A student hypothesized that seeds of plant species M germinate sooner when the soil is given more water.

| Water added per day (mL) | Days to germinate |
|---|---|
| 5 | 9 |
| 10 | 6 |
| 15 | 6 |
| 20 | 8 |
| 25 | 12 |

Do the results support the hypothesis?`,
      options: [
        `No; germination took longer as water rose from 15 mL to 25 mL.`,
        `No; germination took fewer days at 10 mL than it did at 5 mL.`,
        `Yes; germination took fewer days at 10 mL than it did at 5 mL.`,
        `Yes; germination took the greatest number of days at 25 mL.`,
      ],
      correctAnswer: 0,
      explanation: `"Sooner" means fewer days, so the days should keep falling as water increases. They fall from 9 to 6 but then climb to 8 and 12, so the hypothesis fails over the upper part of the range. The choice that says Yes because of the drop from 5 mL to 10 mL uses only the first two rows, and the same fact cannot be a reason for No because it agrees with the hypothesis. Calling 12 days at 25 mL support reads more days as sooner.`,
    },
    {
      id: 'seh1-results',
      type: 'text' as const,
      content: `### Which result would support or contradict it?

Some questions give a hypothesis and four possible results. Start with the prediction.

| Hypothesis wording | It predicts | It is contradicted by |
|---|---|---|
| "As X increases, Y increases." | Higher X goes with higher Y | Y falling or staying flat as X rises |
| "X has no effect on Y." | Y about the same at every X | Y clearly changing with X |
| "Y depends **only** on X." | The same X always gives the same Y | The same X giving different Y |

A result about a variable the hypothesis never mentions does **neither**.

### Worked example

A student hypothesizes: "The distance a toy car rolls across the floor after leaving a ramp depends only on the height of the ramp." Which result would contradict this hypothesis?

- From a 30 cm ramp, the car rolled farther than from a 20 cm ramp.
- From a 20 cm ramp, the car rolled the same distance on two tries.
- From a 20 cm ramp, the car rolled farther on tile than on carpet.
- From a 10 cm ramp, the car rolled the shortest distance of all.

If height is the **only** factor, runs from the same height must roll the same distance. The third choice keeps the height at 20 cm and still gets two distances, so the floor matters too. That breaks "only". The other three results all fit the hypothesis.

### The trap: tiny differences are not a change

Repeated measurements never match perfectly. Swing times of 2.00 s and 2.01 s are "about the same", so they **support** a "no effect" hypothesis. To contradict it, the values must change clearly, such as 21, 23, 26, 30. Two groups do not really differ when their trials overlap and their averages are nearly equal.`,
    },
    {
      id: 'seh1-q3',
      type: 'quiz' as const,
      question: `A student hypothesizes that dissolving salt in water raises the temperature at which the water boils. Which of the following results would support this hypothesis?`,
      options: [
        `Water with 20 g of salt boiled at a lower temperature than water with no salt.`,
        `Water with 20 g of salt took more minutes to boil than water with no salt.`,
        `Water with 20 g of salt boiled at the same temperature as water with no salt.`,
        `Water with 20 g of salt boiled at a higher temperature than water with no salt.`,
      ],
      correctAnswer: 3,
      explanation: `The hypothesis predicts a higher boiling temperature when salt is present, and only one result reports that. A lower or an equal boiling temperature is the opposite of the prediction or no effect at all. The result about minutes to boil measures a different variable (how long heating took, not the temperature at which boiling happened), so it neither supports nor contradicts the hypothesis.`,
    },
    {
      id: 'seh1-q4',
      type: 'quiz' as const,
      question: `A student hypothesizes that the color of a plastic cup has no effect on how much the water inside it warms in sunlight. Four cups that differ only in color are each filled with 200 mL of water at 15°C and left in the sun for 30 minutes. Which set of final water temperatures would contradict the hypothesis?`,
      options: [
        `White 24°C, yellow 24°C, red 24°C, black 24°C`,
        `White 21°C, yellow 23°C, red 26°C, black 30°C`,
        `White 24.1°C, yellow 24.0°C, red 24.1°C, black 24.0°C`,
        `White 28°C, yellow 28°C, red 28°C, black 28°C`,
      ],
      correctAnswer: 1,
      explanation: `"No effect" predicts about the same final temperature in every cup. Final temperatures of 21, 23, 26 and 30°C differ clearly from color to color, so that set contradicts the hypothesis. The sets that read 24°C or 28°C in every cup show warming, but equal warming, which is what the hypothesis predicts. Differences of 0.1°C are ordinary measurement scatter, not an effect of color.`,
    },
  ],
}
