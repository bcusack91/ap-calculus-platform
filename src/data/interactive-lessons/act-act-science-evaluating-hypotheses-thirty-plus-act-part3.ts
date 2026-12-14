export const lessonData = {
  topicSlug: 'act-science-evaluating-hypotheses-thirty-plus-act',
  sections: [
    {
      id: 'seht3-newinfo',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions: 30+

**Part 3 of 3 — New Findings, Rules and Multi-Part Claims**

### Which finding most weakens it?

List what the hypothesis predicts, then hunt for one of these:

- a **rival factor** that changes along with the claimed cause, so it explains the same pattern without the hypothesis;
- the cause present with **no** effect, or the effect present with **no** cause.

Findings that match the prediction, or that show the effect fading where the cause fades, **support** it.

### Which pair of results would support it?

Write the prediction for each condition before reading the choices. "Uses hearing, not sight" predicts: block hearing, big drop; block sight, little change. Both halves must match, so a pair with a big drop in both conditions fails the "not sight" half.

### Worked example

Lichens on tree bark are sparse near a factory and common far from it. Hypothesis: sulfur dioxide from the factory kills lichens. Which finding most weakens it?

- Sulfur dioxide levels are highest within 1 km of the factory.
- Lichens placed in a chamber with sulfur dioxide died within weeks.
- Trees near the factory were all planted 5 years ago, too recently for lichens to have grown on them.
- Lichens 10 km away were as common as lichens 5 km away.

The third: young trees are a rival factor that also changes with distance from the factory. The first two support the hypothesis, and the fourth fits a cause that fades with distance.

### The trap

Choosing a finding that **sounds** negative, such as "no more lichens at 10 km than at 5 km". Leveling off where the cause has faded is exactly what the hypothesis predicts.`,
    },
    {
      id: 'seht3-q1',
      type: 'quiz' as const,
      question: `Ecologists counted bird nests at four distances from a wind turbine.

| Distance from turbine (m) | 50 | 200 | 500 | 1,000 |
|---|---|---|---|---|
| Nests per hectare | 2 | 6 | 11 | 12 |

They hypothesize that noise from the turbine keeps birds from nesting near it. Which of the following new findings would most weaken this hypothesis?`,
      options: [
        `Most trees within 300 m of the turbine were cut down when it was built.`,
        `The turbine's noise is loudest within 100 m and fades with distance.`,
        `Birds in an aviary avoided nesting near speakers playing turbine noise.`,
        `Nest counts 2,000 m away matched the counts 1,000 m away.`,
      ],
      correctAnswer: 0,
      explanation: `Clearing trees near the turbine removes nest sites in the same zone where the noise is loudest, so missing trees could explain the low nest counts without any effect of noise. Noise fading with distance and birds avoiding recorded turbine noise both fit the hypothesis. Counts leveling off far away, where the noise has faded, are what the hypothesis predicts.`,
    },
    {
      id: 'seht3-q2',
      type: 'quiz' as const,
      question: `A researcher hypothesizes that a species of moth finds its flowers by scent and does not need to see the flowers' color. The researcher will count moth visits to flowers whose scent has been removed and to flowers painted a different color, and compare each count with visits to untreated flowers. Which pair of results would support the hypothesis?`,
      options: [
        `Scent removed: about as many visits. Color changed: far fewer visits.`,
        `Scent removed: far fewer visits. Color changed: far fewer visits.`,
        `Scent removed: far fewer visits. Color changed: about as many visits.`,
        `Scent removed: about as many visits. Color changed: about as many visits.`,
      ],
      correctAnswer: 2,
      explanation: `If scent guides the moths, removing it should cut visits sharply, and if color is not needed, changing it should make little difference. The reversed pair points to color instead of scent. A sharp drop in both conditions contradicts "does not need to see the color", and no drop in either would mean scent is not shown to matter.`,
    },
    {
      id: 'seht3-claims',
      type: 'text' as const,
      content: `### Rules with ratios

If a definition compares two quantities ("more than 20 times its mass", "over 15% of its mass"), compute the ratio for **that row**. The row with the largest raw value is the planted trap. Example: a rock is porous if it holds water equal to more than 20% of its dry mass. A 50 g rock holding 9 g holds 18%, so it is not porous, even if 9 g is the most water in the table.

### Multi-part claims with numbers

- Split at every **and**, **both**, **each** and **in every**. One failing part sinks the whole claim.
- The right "No" names a part that **actually** fails. A "No" whose reason is false is still wrong, so check the reason, not just the verdict.
- **At least double:** compare with 2 times the start. **Up by more than half:** the new value must exceed 1.5 times the start.

### Worked example

| Bulb | Brightness at 3 V | Brightness at 6 V |
|---|---|---|
| X | 40 | 90 |
| Y | 30 | 70 |

Claim: "For both bulbs, doubling the voltage more than doubled the brightness, and Bulb X was brighter than Bulb Y at each voltage."

- X: 2 times 40 is 80, and 90 is more. Pass.
- Y: 2 times 30 is 60, and 70 is more. Pass.
- X brighter: 40 beats 30, and 90 beats 70. Pass.

Every part passes, so the claim is **supported**. A choice such as "No; Bulb Y gained less brightness than Bulb X" states a true fact that the claim never mentions.

### The trap

Stopping after the first part that passes, or assuming a long claim must fail. Check every part, then choose the verdict whose reason is true.`,
    },
    {
      id: 'seht3-q3',
      type: 'quiz' as const,
      question: `A fruit is classified as high-sugar if its sugar makes up more than 15% of its total mass.

| Fruit | Total mass (g) | Sugar (g) |
|---|---|---|
| W | 120 | 20 |
| X | 200 | 28 |
| Y | 80 | 14 |
| Z | 150 | 21 |

A student claims that Fruit X is high-sugar. Is the claim correct?`,
      options: [
        `Yes; Fruit X has 28 g of sugar, the most of the four fruits.`,
        `Yes; Fruit X has 28 g of sugar, which is more than 15 g.`,
        `No; Fruit X has the greatest total mass of the four fruits.`,
        `No; Fruit X's sugar is 14% of its mass, which is under 15%.`,
      ],
      correctAnswer: 3,
      explanation: `The rule compares sugar with total mass: 28 out of 200 is 14%, which is not more than 15%, so Fruit X is not high-sugar. Having the most sugar, or more than 15 g, uses the raw amount in place of the percent the rule asks for. Fruit X does have the greatest total mass, but that fact alone is not the test.`,
    },
    {
      id: 'seht3-q4',
      type: 'quiz' as const,
      question: `A farmer compared corn yields, in bushels per plot, with no fertilizer, with Fertilizer A, and with Fertilizer B over two years.

| Year | No fertilizer | Fertilizer A | Fertilizer B |
|---|---|---|---|
| 1 | 40 | 64 | 55 |
| 2 | 30 | 48 | 50 |

The farmer claims: "In both years, Fertilizer A raised the yield by more than half compared with no fertilizer, and Fertilizer A gave a higher yield than Fertilizer B." Do the data support this claim?`,
      options: [
        `No; in Year 2, Fertilizer B gave a higher yield than Fertilizer A.`,
        `No; in Year 2, Fertilizer A raised the yield by less than half.`,
        `Yes; Fertilizer A raised the yield by more than half in both years.`,
        `Yes; Fertilizer A gave the highest yield of all plots in Year 1.`,
      ],
      correctAnswer: 0,
      explanation: `Raising 40 by more than half means beating 60, and raising 30 by more than half means beating 45; A's 64 and 48 pass both checks, so the first part holds. But in Year 2, B's 50 beat A's 48, so the second part fails and the claim is not supported. The Yes choices check only part of the claim, and the No choice about Year 2 miscalculates, since 48 is more than 45.`,
    },
  ],
}
