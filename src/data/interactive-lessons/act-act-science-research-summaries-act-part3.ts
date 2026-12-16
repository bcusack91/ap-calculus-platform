export const actSciResearchPart3Data = {
  topicSlug: 'act-science-research-summaries-act',
  sections: [
    {
      id: 'srs3-newtrial',
      type: 'text' as const,
      content: `# Research Summaries

**Part 3 of 3 — Predicting New Trials**

"If another trial had been run" questions ask you to place a new result among the old ones.

### The method

1. Decide **which experiment** the new trial belongs to: the one that varied the condition the stem changes.
2. Find the two tested values on either side of the new one. The result falls **between** their results.
3. If the new value lies **beyond** the table, continue the trend: past the last result, in the same direction.

### Worked example

Students timed how long a battery-powered toy car ran before it stopped.

| Experiment 1 (3 V battery) | Run time (min) | Experiment 2 (200 g load) | Run time (min) |
|---|---|---|---|
| Load 100 g | 50 | 1.5 V | 60 |
| Load 200 g | 42 | 3 V | 42 |
| Load 300 g | 34 | 4.5 V | 30 |
| Load 400 g | 26 | 6 V | 24 |

If a trial had been run in Experiment 2 with a 5 V battery, the run time would most likely have been:

- less than 24 min.
- between 24 min and 30 min.
- between 30 min and 42 min.
- between 34 min and 42 min.

1. Voltage was varied in Experiment 2, so use the right-hand table.
2. 5 V lies between 4.5 V (30 min) and 6 V (24 min).
3. The run time lies between 24 min and 30 min.

A 500 g load in Experiment 1 would be beyond the table. The time falls 8 min for each extra 100 g, so expect less than 26 min, near 18 min.

### The traps

- **The wrong table.** "Between 34 min and 42 min" comes from Experiment 1, where the load changed and the voltage did not.
- **The wrong neighbors.** "Between 30 min and 42 min" brackets 3 V to 4.5 V. Find the two tested values that actually surround 5 V.`
    },
    {
      id: 'srs3-q1',
      type: 'quiz' as const,
      question: `Students launched a ball from a small catapult and measured how far it landed from the catapult.

| Experiment 1 (arm pulled back 30°) | Distance (m) |
|---|---|
| 1 rubber band | 1.0 |
| 2 rubber bands | 1.8 |
| 3 rubber bands | 2.6 |
| 4 rubber bands | 3.4 |

| Experiment 2 (2 rubber bands) | Distance (m) |
|---|---|
| Arm pulled back 15° | 0.9 |
| Arm pulled back 30° | 1.8 |
| Arm pulled back 45° | 2.7 |
| Arm pulled back 60° | 3.2 |

If a trial had been run in Experiment 2 with the arm pulled back 50°, the distance would most likely have been:`,
      options: [
        `between 0.9 m and 1.8 m.`,
        `between 1.8 m and 2.7 m.`,
        `between 3.2 m and 3.4 m.`,
        `between 2.7 m and 3.2 m.`
      ],
      correctAnswer: 3,
      explanation: `The pull-back angle was varied in Experiment 2, and 50° lies between 45° (2.7 m) and 60° (3.2 m), so the distance falls between those two results. The ranges ending at 1.8 m and 2.7 m bracket smaller angles (15° to 30° and 30° to 45°). The range that reaches 3.4 m borrows a value from Experiment 1, where the number of rubber bands changed.`
    },
    {
      id: 'srs3-q2',
      type: 'quiz' as const,
      question: `Students sprinkled water on slices of bread, sealed each slice in a bag, and measured the area covered by mold after 5 days.

| Experiment 1 (bags kept at 25°C) | Mold area (cm²) |
|---|---|
| 1 mL of water | 3 |
| 2 mL of water | 6 |
| 3 mL of water | 9 |
| 4 mL of water | 12 |

| Experiment 2 (2 mL of water) | Mold area (cm²) |
|---|---|
| Bag kept at 5°C | 0 |
| Bag kept at 15°C | 2 |
| Bag kept at 25°C | 6 |
| Bag kept at 35°C | 11 |

If Experiment 1 had included a slice sprinkled with 5 mL of water, the mold area would most likely have been:`,
      options: [
        `greater than 12 cm².`,
        `between 9 cm² and 12 cm².`,
        `between 6 cm² and 9 cm².`,
        `less than 3 cm².`
      ],
      correctAnswer: 0,
      explanation: `In Experiment 1 the mold area rose by 3 cm² for each extra 1 mL of water, reaching 12 cm² at 4 mL, so 5 mL should give more than 12 cm² (about 15 cm²). The two "between" ranges fit amounts of water inside the table (2 to 3 mL and 3 to 4 mL). Less than 3 cm² runs the trend in the wrong direction.`
    },
    {
      id: 'srs3-modified',
      type: 'text' as const,
      content: `### When the procedure itself changes

Some stems change a condition that an experiment held **fixed**: "Suppose Experiment 1 had been repeated with a 6 V battery." No table shows those trials, but the other experiment shows what voltage does.

1. Name the condition being changed and find the experiment that **varied** it.
2. Read the direction of its effect: does the result go up or down?
3. Shift the results of the named experiment in that direction.

### Worked example

Use the toy car data. Experiment 1 varied the load at 3 V (50, 42, 34 and 26 min for 100 g to 400 g). Experiment 2 varied the voltage at a 200 g load (60, 42, 30 and 24 min for 1.5 V, 3 V, 4.5 V and 6 V).

Suppose Experiment 1 had been repeated with a 6 V battery instead of a 3 V battery. Compared with the original results, the run time at each load would most likely have been longer, shorter or the same?

1. The changed condition is voltage, which Experiment 2 varied.
2. There, a higher voltage gave a **shorter** run time: 42 min at 3 V, 24 min at 6 V.
3. So every run time in the repeat would be shorter. For the 200 g load you can give the value: that trial is the 6 V trial of Experiment 2, so 24 min.

### Planning the next experiment

A related stem asks which new experiment would test a **new** factor, such as tire type. The right design changes only the new factor, keeps the other conditions at values already used (3 V and 200 g, the shared trial), and measures the same result, run time.

### The traps

- Judging from the **named** experiment alone. Experiment 1 never changed the voltage, so it cannot tell you what 6 V does.
- A new design that changes two things at once, or that measures something different.`
    },
    {
      id: 'srs3-q3',
      type: 'quiz' as const,
      question: `Students timed how long a sugar cube took to dissolve in 100 mL of water.

Experiment 1 (water not stirred): at water temperatures of 20°C, 40°C and 60°C, the cube dissolved in 180 s, 110 s and 60 s.

Experiment 2 (water at 40°C): with the water stirred 0, 1 and 2 times per second, the cube dissolved in 110 s, 70 s and 45 s.

Suppose Experiment 1 had been repeated with the water stirred 2 times per second. Compared with the original results, the dissolving time at each temperature would most likely have been:`,
      options: [
        `longer, because Experiment 2 shows that stirring increases the time.`,
        `shorter, because Experiment 2 shows that stirring decreases the time.`,
        `shorter, because Experiment 1 shows that stirring decreases the time.`,
        `the same, because Experiment 2 shows that stirring has no effect.`
      ],
      correctAnswer: 1,
      explanation: `Stirring was varied in Experiment 2, where the time fell from 110 s to 45 s as the stirring rate rose, so stirring in Experiment 1 would shorten every time. "Longer" and "the same" misread the Experiment 2 results. Experiment 1 never stirred the water, so it cannot be the evidence for what stirring does.`
    },
    {
      id: 'srs3-q4',
      type: 'quiz' as const,
      question: `Experiment 1: One candle 5 cm tall was lit and covered with a glass jar of volume 0.5 L, 1 L or 2 L, and the time until the flame went out was recorded.

Experiment 2: The procedure of Experiment 1 was repeated, except that the jar was 1 L in every trial and 1, 2 or 3 candles were lit under it.

The students now want to find out whether the height of a candle affects the time, using results they can compare with the earlier ones. Which trials should they run?`,
      options: [
        `One 5 cm candle under a jar of 0.5 L, 1 L or 2 L, recording the time until the flame goes out`,
        `One candle of 3 cm, 5 cm or 8 cm under a 1 L jar, recording the mass of wax that melts`,
        `One candle of 3 cm, 5 cm or 8 cm under a 1 L jar, recording the time until the flame goes out`,
        `A 3 cm candle under a 0.5 L jar and an 8 cm candle under a 2 L jar, recording the time for each`
      ],
      correctAnswer: 2,
      explanation: `The new trials should change only candle height, keep one candle under a 1 L jar (the trial shared by Experiments 1 and 2), and record the same result, the time until the flame goes out. Recording the mass of melted wax measures something that cannot be compared with the earlier times. Changing the jar along with the candle varies two things at once, and keeping a 5 cm candle while the jar size changes simply repeats Experiment 1.`
    }
  ]
}
