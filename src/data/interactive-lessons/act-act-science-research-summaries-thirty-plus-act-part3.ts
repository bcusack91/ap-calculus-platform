export const lessonData = {
  topicSlug: 'act-science-research-summaries-thirty-plus-act',
  sections: [
    {
      id: 'srst3-bound',
      type: 'text' as const,
      content: `# Research Summaries: 30+

**Part 3 of 3 — Predictions Without a Matching Trial**

### Two walls when no factor is given

If no trial matches and the stem gives no "same factor" assumption, the answer is a range. Build it from two tested trials that each differ from the new trial in one condition:
- **Wall 1.** Tested trial P differs from the new trial only in condition A. The experiment that varied A shows which way A pushes the result, so the new value is above or below P.
- **Wall 2.** Tested trial Q differs only in condition B. Use the experiment that varied B the same way.

### Worked example

Students weighed the water lost in a day by potted plants.
- Experiment 1 (soil uncovered, 25°C): with a fan off, on low and on high, the pots lost 20, 30 and 50 g.
- Experiment 2 (fan on low, 25°C): soil uncovered, covered with film, and covered with wax lost 30, 12 and 6 g.

*A pot covered with film, with the fan on high, would most likely lose:*

- Wall 1: film with the fan on low lost 12 g. Experiment 1 shows that more wind means more loss, so **more than 12 g**.
- Wall 2: uncovered soil with the fan on high lost 50 g. Experiment 2 shows that film cuts the loss, so **less than 50 g**.

Answer: between 12 g and 50 g.

### Direction with a reason

"Suppose Experiment 2 had been repeated with the fan on high. The water lost would have been greater, because..." Use two filters: the direction must be right, and the cited experiment must be the one that varied the changed condition. Experiment 2 never changed the fan, so a reason that quotes it is wrong even when its direction is right.

### The traps

- **One wall only.** "More than 50 g" ignores the film; "less than 12 g" ignores the wind.
- **A true reason from the wrong experiment.**
- **Intuition over data.** If the table says warming made something slower, trust the table.`
    },
    {
      id: 'srst3-q1',
      type: 'quiz' as const,
      question: `Students measured the volume of water that evaporated in one day from pans holding 1 L of water outdoors.

Experiment 1 (pans not covered): at air temperatures of 15°C, 20°C, 25°C and 30°C, the pans lost 40 mL, 60 mL, 85 mL and 110 mL.

Experiment 2 (air at 25°C): pans that were not covered, covered with a mesh screen, and covered with foil with small holes lost 85 mL, 50 mL and 20 mL.

Based on Experiments 1 and 2, a pan covered with a mesh screen at an air temperature of 30°C would most likely lose:`,
      options: [
        `between 20 mL and 50 mL.`,
        `about 110 mL.`,
        `between 50 mL and 110 mL.`,
        `between 110 mL and 160 mL.`
      ],
      correctAnswer: 2,
      explanation: `The mesh pan lost 50 mL at 25°C, and Experiment 1 shows that warmer air means more loss, so expect more than 50 mL. An uncovered pan lost 110 mL at 30°C, and Experiment 2 shows that mesh reduces the loss, so expect less than 110 mL. The range from 20 mL to 50 mL ignores the warmer air, while "about 110 mL" and the range above 110 mL ignore the mesh.`
    },
    {
      id: 'srst3-q2',
      type: 'quiz' as const,
      question: `Students timed how long gelatin mixtures took to set in a refrigerator.

Experiment 1 (refrigerator at 4°C): mixtures with 1%, 2% and 3% gelatin set in 120 min, 60 min and 40 min.

Experiment 2 (2% gelatin): in refrigerators at 2°C, 4°C and 8°C, the mixtures set in 45 min, 60 min and 100 min.

Suppose Experiment 1 had been repeated in a refrigerator at 8°C instead of 4°C. Compared with the original results, the setting time for each mixture would most likely have been:`,
      options: [
        `shorter, because Experiment 1 shows that more gelatin shortens the setting time.`,
        `longer, because Experiment 2 shows that a warmer refrigerator lengthens the time.`,
        `shorter, because Experiment 2 shows that a warmer refrigerator shortens the time.`,
        `longer, because Experiment 1 shows that more gelatin lengthens the setting time.`
      ],
      correctAnswer: 1,
      explanation: `The changed condition is the refrigerator temperature, which only Experiment 2 varied, and there the time rose from 60 min to 100 min as the temperature went from 4°C to 8°C, so every mixture should take longer. "Shorter, because Experiment 2..." reads that table backward, perhaps from the idea that warmer always means faster. Both choices citing Experiment 1 rest on gelatin amount, which the stem did not change, and the last one also misreads it.`
    },
    {
      id: 'srst3-peak',
      type: 'text' as const,
      content: `### When the trend turns around

Hard items like data with a peak: the result rises, then falls. Two consequences:
- **More is not always better.** Pushing a condition past the peak lowers the result, so doubling an input never doubles the output by default.
- **Extend only steady trends.** If the last rows already turn, a value beyond the table should continue the fall, not the early rise.

When asked which single change would improve a result, start from the current trial, list its neighbors in every table, and pick the best tested value.

### Worked example

Students weighed the tomatoes picked from each plant.
- Experiment 1 (1 L of water per day): 0, 10, 20 and 40 g of fertilizer per week gave 300, 500, 600 and 350 g.
- Experiment 2 (20 g of fertilizer per week): 0.5, 1 and 2 L of water per day gave 400, 600 and 650 g.

*(a) Suppose Experiment 2 had been repeated with 40 g of fertilizer per week. Plants given 1 L of water per day would most likely yield about how much?*

Full conditions: 40 g of fertilizer, 1 L of water. That is the last trial of Experiment 1: **350 g**. Not 600 g (the unchanged value) and not 1,200 g (doubling).

*(b) Plants now get 20 g of fertilizer and 1 L of water (600 g). Which single change most likely raises the yield?*

Neighbors: 40 g of fertilizer gives 350 g, 10 g gives 500 g, 0.5 L gives 400 g, and 2 L gives **650 g**. Only more water helps.

### The traps

- **Doubling the input, doubling the output.** The table decides, not the arithmetic.
- **Reading the top half of a column** and missing the turn at the bottom.
- **Choosing more of the factor that peaked** because it helped at first.`
    },
    {
      id: 'srst3-q3',
      type: 'quiz' as const,
      question: `Students kept fruit flies in vials with yeast paste as food and counted the eggs laid in each vial in 5 days.

Experiment 1 (vials at 25°C): with 0 g, 0.5 g, 1 g and 2 g of yeast paste, the vials held 20, 60, 90 and 50 eggs.

Experiment 2 (1 g of yeast paste): vials at 18°C, 25°C and 29°C held 50, 90 and 70 eggs.

Suppose Experiment 2 had been repeated with 2 g of yeast paste in each vial. The vials at 25°C would most likely have held about how many eggs?`,
      options: [`180`, `90`, `70`, `50`],
      correctAnswer: 3,
      explanation: `A vial with 2 g of yeast paste at 25°C is exactly the last trial of Experiment 1, which held 50 eggs. Keeping 90 ignores the change in food, and 180 assumes that twice the paste gives twice the eggs, but Experiment 1 shows the count fell above 1 g. A count of 70 belongs to the 29°C vials of Experiment 2.`
    },
    {
      id: 'srst3-q4',
      type: 'quiz' as const,
      question: `Students fed food waste to a small digester and measured the volume of biogas it produced in a week.

Experiment 1 (digester at 35°C): with 50 g, 100 g, 200 g and 400 g of waste per day, it produced 300 mL, 550 mL, 800 mL and 450 mL of gas.

Experiment 2 (200 g of waste per day): at 25°C, 35°C, 45°C and 55°C, it produced 500 mL, 800 mL, 950 mL and 400 mL of gas.

The digester is now run with 200 g of waste per day at 35°C. Based on both experiments, which single change would most likely increase the volume of gas?`,
      options: [
        `Raising the temperature to 45°C`,
        `Raising the waste to 400 g per day`,
        `Raising the temperature to 55°C`,
        `Lowering the waste to 100 g per day`
      ],
      correctAnswer: 0,
      explanation: `The current setting is the trial shared by both experiments (800 mL), and of its tested neighbors only 45°C gave more gas, 950 mL. Raising the waste to 400 g dropped the output to 450 mL, and 55°C dropped it to 400 mL: both conditions peak, so more is not better. Lowering the waste to 100 g gave only 550 mL.`
    }
  ]
}
