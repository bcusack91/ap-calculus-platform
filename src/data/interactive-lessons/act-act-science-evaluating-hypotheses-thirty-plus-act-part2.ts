export const lessonData = {
  topicSlug: 'act-science-evaluating-hypotheses-thirty-plus-act',
  sections: [
    {
      id: 'seht2-precision',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions: 30+

**Part 2 of 3 — Conclusions That Claim Too Much**

### What a peak in the table really says

A table knows only the values it tested.

- An **interior peak** (lower values on both sides) puts the true maximum **between the two neighbors**, not exactly at the tested value.
- A peak at the **last tested value** says only "above the previous value, possibly beyond the range".
- Words like **exactly**, **never** and **proves** need a test at that exact point.

### Roman numeral items

Judge each statement alone: **supported** (shown in the data), **unsupported** (a constant, an unmeasured variable or an untested range), or **contradicted**. Then match the set. In a controlled experiment where only one variable changed, "that variable affected the result" **is** supported.

### Worked example

Researchers grew one yeast strain at five sugar levels.

| Sugar (%) | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| Gas made (mL) | 8 | 19 | 27 | 24 | 11 |

Which is best supported?

- The yeast makes the most gas at exactly 6% sugar.
- The yeast makes the most gas somewhere between 4% and 8%.
- Gas production rises with sugar from 2% to 10%.
- The yeast makes no gas at all above 10% sugar.

The second: 6% is the best **tested** value, but 5% or 7% were never tried, so the true peak could sit at either. The third ignores the fall after 6%, and nothing above 10% was measured.

### The trap

Picking "exactly 6%" because it matches the biggest number in the table. On these items the right answer is often **less precise** than the data look.`,
    },
    {
      id: 'seht2-q1',
      type: 'quiz' as const,
      question: `Researchers grew a strain of bacteria collected from a hot spring at four temperatures and measured its growth.

| Temperature (°C) | 40 | 45 | 50 | 55 |
|---|---|---|---|---|
| Growth in 24 h (units) | 12 | 20 | 29 | 36 |

Which statement about the temperature at which this strain grows fastest is best supported by the results?`,
      options: [
        `The strain grows fastest at exactly 55°C, the top tested value.`,
        `The strain grows fastest above 50°C, possibly above 55°C.`,
        `The strain grows fastest between 45°C and 50°C, where growth rose most.`,
        `The strain does not grow at all at temperatures above 55°C.`,
      ],
      correctAnswer: 1,
      explanation: `Growth rose at every step up to 55°C, so the fastest growth lies above 50°C, and because nothing hotter was tested, the peak may lie beyond 55°C. "Exactly 55°C" treats the best tested value as the true peak. The biggest rise, from 45°C to 50°C, shows where growth climbed fastest, not where it was greatest, and nothing above 55°C was measured.`,
    },
    {
      id: 'seht2-q2',
      type: 'quiz' as const,
      question: `A student heated 50 mL of water, starting at 20°C, in beakers made of three materials, using the same hot plate setting for 5 minutes each time.

| Beaker material | Final water temperature (°C) |
|---|---|
| Glass | 41 |
| Steel | 52 |
| Ceramic | 36 |

I. The water in the steel beaker warmed the most in 5 minutes.
II. Doubling the volume of water would halve its temperature rise in any beaker.
III. The beaker material affected how much the water warmed.

Which of the statements is supported by the results?`,
      options: [`I only`, `I and II only`, `I and III only`, `II and III only`],
      correctAnswer: 2,
      explanation: `Statement I matches the table: 52°C is the highest final temperature from the same 20°C start. Statement III is supported because the material was the only thing changed, so the different rises can be tied to it. Statement II cannot be judged, since every trial used 50 mL, and rejecting III as "only a correlation" forgets that this was a controlled experiment.`,
    },
    {
      id: 'seht2-cause',
      type: 'text' as const,
      content: `### Cause needs a controlled change

- An **observational** study (a survey, a field count, records) shows an **association**. Two rival stories always fit: a **third factor** drives both, or the cause runs **backward**.
- A **controlled** experiment changes one factor in otherwise identical groups. A difference then points to that factor as a cause.
- "Which new result gives the **strongest** support for cause?" Pick the controlled manipulation: add, remove or block the factor while everything else stays the same. More observations of the same pattern only repeat the association, however many sites they cover.

### Worked example

Field records show that streams with more beavers have more trout. A biologist hypothesizes that beaver dams help trout. Which new result gives the strongest support?

- In 40 more streams, more beavers again went with more trout.
- Streams with more beavers also had more willow trees shading the banks.
- After dams were removed from some stretches, trout fell there but not in similar stretches left dammed.
- Trout were seen feeding in several beaver ponds.

The third: the dams were removed while matched stretches kept theirs, so the drop is tied to the dams. The first repeats the association. The willows are a third factor (shade cools water), which **weakens** the causal claim. Trout in ponds shows presence, not benefit.

### The trap: the arrow can point backward

If a new study shows that the second variable can **change** the first, the original pattern may come from that reverse cause. That weakens a conclusion drawn from the pattern, even though it never shows the original idea is false.`,
    },
    {
      id: 'seht2-q3',
      type: 'quiz' as const,
      question: `Researchers measured carbon dioxide in the air of 30 offices and found that offices with more potted plants had less carbon dioxide. They hypothesize that the plants remove carbon dioxide from the air. Which of the following new results would give the strongest support for this hypothesis?`,
      options: [
        `In 30 more offices, more plants again went with less carbon dioxide.`,
        `Offices with more plants also had more windows that were kept open.`,
        `Offices with more plants also had fewer workers breathing in them.`,
        `Sealed chambers lost carbon dioxide only when plants were inside.`,
      ],
      correctAnswer: 3,
      explanation: `Identical sealed chambers that differ only in whether plants are present isolate the plants, so a drop only with plants ties the effect to them. Thirty more offices with the same pattern only repeat the association. Open windows and fewer workers are third factors that could lower carbon dioxide by themselves, so they weaken the hypothesis rather than support it.`,
    },
    {
      id: 'seht2-q4',
      type: 'quiz' as const,
      question: `Study 1: In 25 ponds, the ponds whose surfaces were more covered by water lilies had cooler surface water in summer.

Study 2: Researchers set up 8 identical outdoor tanks of pond water and floated water lily leaves over half the surface of 4 of them. By afternoon, the surface water in the covered tanks was 3°C cooler than in the uncovered tanks.

A student had concluded from Study 1 that cool water helps water lilies spread. How do the results of Study 2 bear on this conclusion?`,
      options: [
        `They confirm it, since the tanks with lilies had cooler water.`,
        `They weaken it, since the lilies themselves can cool the water.`,
        `They disprove it, since cool water is shown not to affect lilies.`,
        `They do not bear on it, since tanks are not the same as ponds.`,
      ],
      correctAnswer: 1,
      explanation: `Study 2 shows that lily leaves make the water cooler, so the Study 1 pattern can arise with the cause running from lilies to cool water, and Study 1 no longer points to cool water helping lilies. Treating the cooler tanks as confirmation reads the arrow the wrong way. Study 2 never tested whether cool water helps lilies, so it cannot disprove that, and a controlled tank test still bears on what causes the pond pattern.`,
    },
  ],
}
