export const lessonData = {
  topicSlug: 'act-science-research-summaries-foundations-act',
  sections: [
    {
      id: 'srsf2-teach',
      type: 'text' as const,
      content: `# Research Summaries: Foundations

**Part 2 of 2 — Comparing Trials and Predicting New Ones**

In Part 1 you learned to tell the experiments apart. Now you will read their tables together, and predict the result of a trial nobody ran.

### Best or worst of all the trials

Some questions ask which trial gave the **greatest** or **least** result "of all the trials". That means every table, not just the first one.

**Worked example 1.** Students timed how long a toy top spun.

| Experiment 1 (plastic top) | Time (s) |
|---|---|
| Spun on glass | 40 |
| Spun on wood | 30 |
| Spun on carpet | 10 |

| Experiment 2 (spun on glass) | Time (s) |
|---|---|
| Plastic top | 40 |
| Metal top | 55 |
| Wooden top | 35 |

*Of all the trials, which top spun the longest?*

- Step 1. The longest time in Experiment 1 is 40 s (glass).
- Step 2. The longest time in Experiment 2 is 55 s (metal top).
- Step 3. Compare the two winners: 55 s is more than 40 s. The metal top on glass spun the longest.

Notice that the plastic top on glass appears in both tables with the same time, 40 s. It is the same trial run twice, so the match is no surprise.

### A new trial between two old ones

"If a trial had been run at..." asks you to predict.

- Step 1. Find the experiment that varied that condition.
- Step 2. Find the two tested values on either side of the new value.
- Step 3. The new result lies **between** their two results.

**Worked example 2.** Students measured grass height after 3 weeks.

| Fertilizer (g) | Height (cm) |
|---|---|
| 0 | 4 |
| 10 | 8 |
| 20 | 12 |
| 30 | 16 |

*If a trial with 15 g of fertilizer had been run, the height would most likely have been:*

- Step 1. Only one experiment here, and it varied the fertilizer.
- Step 2. 15 g lies between 10 g (8 cm) and 20 g (12 cm).
- Step 3. So the height lies between 8 cm and 12 cm. The height rises a steady 4 cm for every 10 g, and 15 g is halfway, so about 10 cm.

### A new trial beyond the table

If the new value is past the last row, continue the pattern in the same direction. With 40 g of fertilizer the height keeps rising, so expect more than 16 cm (about 20 cm, since it climbs 4 cm per 10 g).

### The beginner's trap

> Use the two **neighbors** of the new value, not the first rows of the table. A 15 g trial sits between 10 g and 20 g, so "between 4 cm and 8 cm" is wrong: that range belongs to amounts from 0 g to 10 g.`
    },
    {
      id: 'srsf2-q1',
      type: 'quiz' as const,
      question: `Students used a stretched rubber band to launch a toy car across the floor and measured how far it traveled.

| Experiment 1 (band stretched 10 cm) | Distance (cm) |
|---|---|
| 50 g car | 240 |
| 100 g car | 180 |
| 150 g car | 120 |

| Experiment 2 (100 g car) | Distance (cm) |
|---|---|
| Band stretched 5 cm | 90 |
| Band stretched 10 cm | 180 |
| Band stretched 15 cm | 260 |

Of all the trials in both experiments, which car traveled the farthest?`,
      options: [
        `Experiment 1, the 50 g car`,
        `Experiment 2, band stretched 15 cm`,
        `Experiment 2, band stretched 10 cm`,
        `Experiment 1, the 150 g car`
      ],
      correctAnswer: 1,
      explanation: `The greatest distance in either table is 260 cm, for the band stretched 15 cm in Experiment 2. The 50 g car traveled 240 cm, the best in Experiment 1 but not overall. The 150 g car is the heaviest but went the shortest distance, 120 cm, and the 10 cm stretch gave only 180 cm.`
    },
    {
      id: 'srsf2-q2',
      type: 'quiz' as const,
      question: `Students poked a small hole in the bottom of a cup of water and measured how much water leaked out in 1 minute.

| Experiment 1 (hole 2 mm wide) | Water leaked (mL) |
|---|---|
| Water 5 cm deep | 30 |
| Water 10 cm deep | 45 |
| Water 15 cm deep | 55 |

| Experiment 2 (water 10 cm deep) | Water leaked (mL) |
|---|---|
| Hole 1 mm wide | 12 |
| Hole 2 mm wide | 45 |
| Hole 3 mm wide | 100 |

Of all the cups in both experiments, which one leaked the least water?`,
      options: [
        `1 mm hole, water 10 cm deep`,
        `2 mm hole, water 5 cm deep`,
        `3 mm hole, water 10 cm deep`,
        `2 mm hole, water 10 cm deep`
      ],
      correctAnswer: 0,
      explanation: `The smallest value in either table is 12 mL, for the 1 mm hole in Experiment 2. The 2 mm hole with 5 cm of water leaked 30 mL, the least in Experiment 1 but not overall. The 3 mm hole leaked the most, 100 mL, and the 2 mm hole with 10 cm of water leaked 45 mL.`
    },
    {
      id: 'srsf2-q3',
      type: 'quiz' as const,
      question: `Students timed how long ice pops took to melt completely.

| Experiment 1 (room at 22°C) | Time to melt (min) |
|---|---|
| 50 g ice pop | 12 |
| 100 g ice pop | 20 |
| 150 g ice pop | 28 |
| 200 g ice pop | 36 |

| Experiment 2 (100 g ice pops) | Time to melt (min) |
|---|---|
| Room at 16°C | 26 |
| Room at 22°C | 20 |
| Room at 28°C | 15 |

If Experiment 1 had included a 125 g ice pop, its time to melt would most likely have been:`,
      options: [
        `less than 12 min.`,
        `between 12 min and 20 min.`,
        `between 20 min and 28 min.`,
        `between 28 min and 36 min.`
      ],
      correctAnswer: 2,
      explanation: `In Experiment 1, 125 g lies between 100 g (20 min) and 150 g (28 min), so the time should fall between 20 min and 28 min. The range from 12 min to 20 min fits pops between 50 g and 100 g, and the range from 28 min to 36 min fits pops between 150 g and 200 g. Less than 12 min would need a pop smaller than 50 g.`
    },
    {
      id: 'srsf2-q4',
      type: 'quiz' as const,
      question: `Students hung masses from springs and measured how far each spring stretched.

| Experiment 1 (steel spring) | Stretch (cm) |
|---|---|
| 100 g mass | 2 |
| 200 g mass | 4 |
| 300 g mass | 6 |
| 400 g mass | 8 |

| Experiment 2 (200 g mass) | Stretch (cm) |
|---|---|
| Steel spring | 4 |
| Copper spring | 6 |
| Plastic spring | 10 |

If a 500 g mass had been hung from the steel spring in Experiment 1, the stretch would most likely have been:`,
      options: [
        `less than 2 cm.`,
        `between 4 cm and 6 cm.`,
        `between 6 cm and 8 cm.`,
        `greater than 8 cm.`
      ],
      correctAnswer: 3,
      explanation: `In Experiment 1 the stretch rose 2 cm for every extra 100 g, reaching 8 cm at 400 g, so 500 g should stretch the spring more than 8 cm (about 10 cm). The two "between" ranges fit masses inside the table (200 g to 300 g and 300 g to 400 g). Less than 2 cm runs the pattern in the wrong direction.`
    }
  ]
}
