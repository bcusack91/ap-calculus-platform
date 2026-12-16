export const actSciResearchPart2Data = {
  topicSlug: 'act-science-research-summaries-act',
  sections: [
    {
      id: 'srs2-compare',
      type: 'text' as const,
      content: `# Research Summaries

**Part 2 of 3 — Combining Results Across Experiments**

Many questions need numbers from two experiments. The method is always the same: find each number in its own table, check that the units match, then compare.

### Worked example

Students timed how long an antacid tablet took to dissolve in 200 mL of water. Experiment 1 used whole tablets. Experiment 2 repeated the procedure, except that each tablet was first crushed to a powder.

| Water temperature (°C) | Experiment 1, whole (s) | Experiment 2, crushed (s) |
|---|---|---|
| 10 | 120 | 60 |
| 20 | 90 | 45 |
| 30 | 60 | 30 |
| 40 | 45 | 20 |

A crushed tablet at 10°C dissolved in the same time as a whole tablet at what temperature?

1. Crushed at 10°C: Experiment 2 gives 60 s.
2. Find 60 s in the Experiment 1 column. It sits in the 30°C row.
3. Answer: 30°C.

The same data answer "Which trial was fastest in either experiment?" Scan **both** columns: 20 s, crushed at 40°C.

### The shared trial

When the experiments vary different things, one set of conditions usually appears in both. In the bread-dough study, the dough with 2 g of yeast at 30°C was in both experiments and rose 4.5 cm each time. That **shared trial** shows that the experiments agree, and it is the bridge for combining them.

### The traps

- Stopping at the first table. "Of all the trials" means every table.
- Reading the right row in the wrong column: 10°C in Experiment 1 is 120 s, not 60 s.
- Calling two equal results a coincidence. Check the conditions first: they may be the same trial run twice.`
    },
    {
      id: 'srs2-q1',
      type: 'quiz' as const,
      question: `Students timed how long a wet cotton cloth took to dry indoors. Experiment 1 used still air. Experiment 2 repeated the procedure, except that a fan blew across each cloth.

| Air temperature (°C) | Experiment 1, still air (min) | Experiment 2, fan (min) |
|---|---|---|
| 15 | 80 | 50 |
| 20 | 64 | 40 |
| 25 | 50 | 30 |
| 30 | 40 | 24 |

One cloth in Experiment 1 dried in the same time as the cloth in Experiment 2 at 20°C. What was the air temperature for that Experiment 1 cloth?`,
      options: [`15°C`, `20°C`, `25°C`, `30°C`],
      correctAnswer: 3,
      explanation: `The Experiment 2 cloth at 20°C took 40 min, and 40 min appears in the Experiment 1 column in the 30°C row. Choosing 20°C stays in the same row without comparing the times (the still-air cloth there took 64 min). Choosing 25°C or 15°C matches the wrong time: those Experiment 1 cloths took 50 min and 80 min.`
    },
    {
      id: 'srs2-q2',
      type: 'quiz' as const,
      question: `Students dropped a ball and measured the height of its first bounce.

Experiment 1 (rubber ball dropped onto tile): from drop heights of 50 cm, 100 cm and 150 cm, the ball bounced 30 cm, 60 cm and 90 cm.

Experiment 2 (rubber ball dropped from 100 cm): onto tile, wood and carpet, the ball bounced 60 cm, 50 cm and 20 cm.

Experiment 3 (balls dropped from 100 cm onto tile): a rubber ball, a tennis ball and a foam ball bounced 60 cm, 45 cm and 15 cm.

Which set of conditions was tested in all three experiments?`,
      options: [
        `A rubber ball dropped from 100 cm onto wood`,
        `A rubber ball dropped from 100 cm onto tile`,
        `A tennis ball dropped from 100 cm onto tile`,
        `A rubber ball dropped from 150 cm onto tile`
      ],
      correctAnswer: 1,
      explanation: `Each experiment includes a rubber ball dropped from 100 cm onto tile, and each time it bounced 60 cm, which confirms it is the shared trial. The wood surface appears only in Experiment 2, the tennis ball only in Experiment 3, and the 150 cm drop only in Experiment 1.`
    },
    {
      id: 'srs2-chain',
      type: 'text' as const,
      content: `### Two experiments, one prediction

The hardest combining question asks about a trial nobody ran: conditions that mix a setting from Experiment 1 with a setting from Experiment 2. Use a chain with two links.

1. **Start** from a tested trial that matches the new trial in one condition.
2. **Find the effect** of the other condition in the other experiment: does it double the result, halve it, add a fixed amount?
3. **Apply** that effect to your starting value.

### Worked example

Students measured the current from a solar panel under a lamp.

| Experiment 1 (lamp 20 cm away) | Current (mA) | Experiment 2 (panel area 20 cm²) | Current (mA) |
|---|---|---|---|
| Area 10 cm² | 30 | Lamp at 10 cm | 240 |
| Area 20 cm² | 60 | Lamp at 20 cm | 60 |
| Area 40 cm² | 120 | Lamp at 40 cm | 15 |

Based on Experiments 1 and 2, a 40 cm² panel with the lamp 10 cm away would most likely produce a current closest to which value: 120 mA, 240 mA, 360 mA or 480 mA?

1. **Start:** a 20 cm² panel at 10 cm gives 240 mA (Experiment 2).
2. **Effect of area:** in Experiment 1, going from 20 cm² to 40 cm² doubles the current (60 to 120).
3. **Apply:** 240 × 2 = 480 mA.

The other route agrees: 120 mA (40 cm² at 20 cm) × 4 for the closer lamp is also 480 mA.

### The traps

- **Skipping a link.** 120 mA has the right area but the wrong distance, and 240 mA has the right distance but the wrong area.
- **Adding the two table values** (240 + 120 = 360). Apply an effect to a reading. Never add two readings.
- **Using the effect backward.** A closer lamp raised the current here. Look at which way the table runs before you multiply or divide.`
    },
    {
      id: 'srs2-q3',
      type: 'quiz' as const,
      question: `Students used an electric heater to warm water and timed how long the water took to warm by 10°C.

| Experiment 1 (100 W heater) | Time (s) |
|---|---|
| 100 g of water | 40 |
| 200 g of water | 80 |
| 400 g of water | 160 |

| Experiment 2 (200 g of water) | Time (s) |
|---|---|
| 50 W heater | 160 |
| 100 W heater | 80 |
| 200 W heater | 40 |

Based on Experiments 1 and 2, 400 g of water warmed by a 200 W heater would most likely take about how long to warm by 10°C?`,
      options: [`320 s`, `160 s`, `80 s`, `40 s`],
      correctAnswer: 2,
      explanation: `Start from 400 g with the 100 W heater: 160 s. Experiment 2 shows that doubling the power from 100 W to 200 W halves the time, so 160 ÷ 2 = 80 s. Stopping at 160 s ignores the stronger heater, and 40 s is the 200 W result for only 200 g of water. Doubling to 320 s applies the power effect in the wrong direction.`
    },
    {
      id: 'srs2-q4',
      type: 'quiz' as const,
      question: `Students measured the temperature at which water boiled.

Experiment 1 (air pressure 1.0 atm): with 0 g, 30 g and 60 g of salt dissolved in 1 L of water, the water boiled at 100.0°C, 100.5°C and 101.0°C.

Experiment 2 (no salt): in a chamber at air pressures of 1.0 atm, 0.8 atm and 0.6 atm, the water boiled at 100.0°C, 94.0°C and 86.0°C.

Assume that salt raises the boiling temperature by the same amount at every pressure. Based on Experiments 1 and 2, 1 L of water containing 60 g of salt at 0.8 atm would most likely boil at:`,
      options: [`93.0°C`, `94.0°C`, `95.0°C`, `101.0°C`],
      correctAnswer: 2,
      explanation: `Start from water with no salt at 0.8 atm: 94.0°C. Experiment 1 shows that 60 g of salt adds 1.0°C (100.0 to 101.0), so the prediction is 95.0°C. A value of 94.0°C leaves out the salt and 101.0°C leaves out the lower pressure. A value of 93.0°C subtracts the 1.0°C, but salt raised the boiling temperature.`
    }
  ]
}
