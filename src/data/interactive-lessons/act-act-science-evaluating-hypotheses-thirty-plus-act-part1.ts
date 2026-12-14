export const lessonData = {
  topicSlug: 'act-science-evaluating-hypotheses-thirty-plus-act',
  sections: [
    {
      id: 'seht1-only',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions: 30+

**Part 1 of 3 — Hidden Conditions in the Hypothesis**

Reminder: turn the claim into a prediction, then check every row. Hard items hide the real test inside one word of the hypothesis.

### "Only", "affects" and "no effect"

- **"Y depends only on X."** Find two trials with the **same X** and different Y. That one pair breaks "only". Pairs where X differs prove nothing, because they already fit the hypothesis.
- **"X affects Y."** The supporting pair changes X and holds **everything else** fixed. A pair where two variables changed at once supports nothing.
- **"X has no effect on Y."** Compare the scatter of repeated trials. If the groups' ranges overlap and the averages are close, the data are consistent with no effect. If every trial of one group beats every trial of the other, the effect is real.

### Worked example

Hypothesis: "The time for a sugar cube to dissolve depends only on the water temperature."

| Trial | Water (°C) | Stirred? | Time (s) |
|---|---|---|---|
| 1 | 20 | No | 180 |
| 2 | 40 | No | 110 |
| 3 | 40 | Yes | 45 |
| 4 | 60 | Yes | 30 |

Which two trials contradict it? **Trials 2 and 3**: both at 40°C, yet 110 s against 45 s, so stirring matters too. Trials 1 and 2 differ only in temperature, as do Trials 3 and 4, so both pairs fit the hypothesis.

### The trap

Strong students grab the pair with the **largest gap** in Y (Trials 1 and 4, 180 s against 30 s). But temperature and stirring both changed there, so the gap cannot be pinned on either one. Look for the pair that holds the named variable fixed.`,
    },
    {
      id: 'seht1-q1',
      type: 'quiz' as const,
      question: `A student hypothesized that the pitch of a plucked string depends only on the string's length. The student recorded the results below.

| Trial | Length (cm) | Tension (N) | Pitch (Hz) |
|---|---|---|---|
| 1 | 60 | 40 | 220 |
| 2 | 30 | 40 | 440 |
| 3 | 30 | 90 | 660 |
| 4 | 45 | 40 | 293 |

Which two trials, taken together, contradict the hypothesis?`,
      options: [`Trials 1 and 3`, `Trials 1 and 4`, `Trials 2 and 3`, `Trials 3 and 4`],
      correctAnswer: 2,
      explanation: `Trials 2 and 3 used the same 30 cm length but gave pitches of 440 Hz and 660 Hz, so tension also matters, which breaks "only". Trials 1 and 3 show the largest gap, but length and tension both changed, so the gap cannot be pinned on either. Trials 1 and 4 changed only the length, and in Trials 3 and 4 the shorter string has the higher pitch, so both pairs fit the hypothesis.`,
    },
    {
      id: 'seht1-q2',
      type: 'quiz' as const,
      question: `A student hypothesized that the brand of tennis ball has no effect on how high the ball bounces when dropped from 2.0 m onto concrete. The student ran three trials with each brand.

| Brand | Trial 1 (cm) | Trial 2 (cm) | Trial 3 (cm) |
|---|---|---|---|
| P | 108 | 112 | 110 |
| Q | 118 | 121 | 117 |

Are the results consistent with the hypothesis?`,
      options: [
        `Yes; the brands differ by only about 9 cm on average.`,
        `No; every Brand Q trial beat every Brand P trial.`,
        `Yes; each brand's trials varied by a few centimeters.`,
        `No; the six trials did not all match exactly.`,
      ],
      correctAnswer: 1,
      explanation: `Brand P ran from 108 to 112 cm and Brand Q from 117 to 121 cm, so the ranges do not overlap: the gap between brands is larger than the scatter within either brand, and the results contradict "no effect". Calling a 9 cm gap small ignores that each brand's own scatter is only about 4 cm. Repeated trials never match exactly, so that alone is no reason for No, and scatter within each brand does not erase the gap between them.`,
    },
    {
      id: 'seht1-range',
      type: 'text' as const,
      content: `### Shape words: "up to a point" and "at every value"

- **"Increases up to a point, then levels off."** The data must change and then **stop** changing. Values that keep changing past the stated point contradict the second half; values that never change contradict the first.
- **Inverse measures.** With a time column, "faster" means falling numbers, and a plateau in speed is a flat run of times. Smaller decreases are still decreases, not a plateau.
- **"At every value from A to B."** Three verdicts are possible: **supported** across the tested values, **contradicted** when one tested value inside A to B breaks the claim, or **partly tested** when the data stop short of A or B. A missing value leaves a claim untested; it never contradicts it.

### Worked example

Hypothesis: "More fertilizer increases tomato yield at every amount from 0 g to 50 g."

| Fertilizer (g) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Yield (kg) | 3.1 | 4.0 | 4.6 | 3.9 |

What is the best evaluation? Yield **fell** from 4.6 kg to 3.9 kg between 30 g and 40 g, a tested amount inside the claimed range, so the hypothesis is **contradicted**. "Only partly tested, since 0 g and 50 g were not tried" is true, but it is not the best evaluation once a tested value breaks the claim. "Supported, since yield rose overall" ignores the last step.

### The trap

Overcorrecting: calling a claim **contradicted** only because its end values were not tested, or because the rises were unequal. Unequal rises are still rises, and a gap in the data is not evidence against anything.`,
    },
    {
      id: 'seht1-q3',
      type: 'quiz' as const,
      question: `In a test tube, an enzyme breaks down a cloudy protein mixture, and the mixture turns clear when the breakdown is complete, so a shorter clearing time means faster breakdown. A student hypothesized that adding drops of the enzyme speeds the breakdown only up to 3 drops, and that more than 3 drops makes no further difference.

| Enzyme (drops) | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Time to clear (min) | 40 | 22 | 12 | 8 | 5 |

Do the results support the hypothesis?`,
      options: [
        `Yes; the time to clear fell steadily from 1 drop to 3 drops.`,
        `Yes; the time to clear changed by less after 3 drops than before.`,
        `No; the time to clear rose after 3 drops, slowing the breakdown.`,
        `No; the time to clear kept falling after 3 drops were added.`,
      ],
      correctAnswer: 3,
      explanation: `The hypothesis predicts that the time stops changing after 3 drops, but it fell from 12 to 8 to 5 minutes, so more enzyme kept speeding the breakdown and the second half of the claim fails. The fall up to 3 drops matches only the first half, and smaller decreases after 3 drops are still decreases, not a plateau. The time did not rise after 3 drops, so that choice misreads the table.`,
    },
    {
      id: 'seht1-q4',
      type: 'quiz' as const,
      question: `A botanist hypothesized that seeds of species K germinate at every temperature from 5°C to 35°C. The botanist kept 100 seeds at each of four temperatures for 3 weeks.

| Temperature (°C) | 5 | 15 | 25 | 35 |
|---|---|---|---|---|
| Seeds germinated | 40 | 85 | 90 | 0 |

Which statement best evaluates the hypothesis?`,
      options: [
        `It is contradicted, since no seeds germinated at 35°C, inside the range.`,
        `It is supported, since seeds germinated at most of the tested temperatures.`,
        `It is only partly tested, since temperatures such as 10°C were never tried.`,
        `It is contradicted, since germination differed from one temperature to another.`,
      ],
      correctAnswer: 0,
      explanation: `The claim covers every temperature from 5°C to 35°C, and at 35°C, inside that range, no seeds germinated, so one tested value breaks the claim. Untested values such as 10°C would leave the claim open only if no tested value contradicted it. Germinating at most temperatures is not germinating at every one, and unequal counts are not a failure to germinate.`,
    },
  ],
}
