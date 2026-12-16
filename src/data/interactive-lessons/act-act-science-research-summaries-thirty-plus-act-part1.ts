export const lessonData = {
  topicSlug: 'act-science-research-summaries-thirty-plus-act',
  sections: [
    {
      id: 'srst1-scope',
      type: 'text' as const,
      content: `# Research Summaries: 30+

**Part 1 of 3 — What the Experiments Can Prove**

Reminder: an experiment speaks only about the condition it varied, and only at the values it held fixed. The hard items test the second half of that sentence.

### Coverage and range

Check every conclusion twice:
1. **Coverage.** Each condition named in the claim must be varied somewhere. A two-part claim ("depends on A but not on B") needs the experiment for A and the experiment for B, and every part must hold.
2. **Range.** A result found at one fixed value says nothing about other values. A coating tested only in fresh water is untested in salt water.

### Worked example

Students weighed the rust on steel nails after 7 days in water.
- Experiment 1 (uncoated, 20°C): 0%, 2% and 4% salt gave 10, 18 and 26 mg.
- Experiment 2 (uncoated, 2% salt): 10°C, 20°C and 30°C gave 12, 18 and 30 mg.
- Experiment 3 (0% salt, 20°C): no coating, oil and paint gave 10, 4 and 1 mg.

*A student concludes that paint protects steel nails in salt water. Which feature of the study most limits this conclusion?*

- Temperature was not varied in any experiment.
- Painted nails rusted less than oiled nails did.
- Paint was tested only in water with no salt.
- Uncoated nails were not tested in Experiment 3.

Experiment 3 is the only one with paint, and its heading fixes the salt at 0%. Salt could attack paint, and nothing in the study rules that out. The answer is the third choice.

### The traps

- **False about the design.** Temperature was varied (Experiment 2), and Experiment 3 included uncoated nails. Check every choice against the headings.
- **True but harmless.** Paint beating oil is real data and does not touch the salt question.
- **Half coverage.** For "rust depends on salt and on temperature", the answer is Experiments 1 and 2 together; either alone proves half.`
    },
    {
      id: 'srst1-q1',
      type: 'quiz' as const,
      question: `Students grew algae in tanks of water for 10 days and measured the mass of algae produced.

Experiment 1 (species P, 12 hours of light per day, 22°C): with 0, 5 and 10 mg/L of nitrate added, the tanks produced 20, 45 and 70 mg of algae.

Experiment 2 (species P, 5 mg/L nitrate, 22°C): with 6, 12 and 18 hours of light per day, the tanks produced 25, 45 and 60 mg.

Experiment 3 (5 mg/L nitrate, 12 hours of light per day, 22°C): species P, Q and R produced 45, 30 and 55 mg.

A student concludes that adding nitrate increases the growth of species Q as well as species P. Which feature of the experiments most limits this conclusion?`,
      options: [
        `Species Q produced less algae than species P did in Experiment 3.`,
        `Nitrate was not varied in any of the three experiments.`,
        `Species P was not one of the species grown in Experiment 3.`,
        `Species Q was grown at only one nitrate level, 5 mg/L.`
      ],
      correctAnswer: 3,
      explanation: `Species Q appears only in Experiment 3, which fixed the nitrate at 5 mg/L, so the study shows nothing about how nitrate affects Q. Two choices are false about the design: nitrate was varied in Experiment 1, and species P was grown in Experiment 3 (45 mg). Q producing less than P is true but says nothing about the effect of nitrate on Q.`
    },
    {
      id: 'srst1-q2',
      type: 'quiz' as const,
      question: `Students placed willow cuttings in jars of water and counted the roots each cutting formed in 2 weeks.

Experiment 1 (no rooting powder, water at 20°C): cuttings 5 cm, 10 cm and 15 cm long formed 4, 8 and 12 roots.

Experiment 2 (10 cm cuttings, water at 20°C): with 0 mg, 50 mg and 100 mg of rooting powder, the cuttings formed 8, 14 and 20 roots.

Experiment 3 (10 cm cuttings, no rooting powder): in water at 10°C, 20°C and 30°C, the cuttings formed 5, 8 and 8 roots.

A student claims that the number of roots depends on the length of the cutting and on the rooting powder, but not on the water temperature. Do the results support this claim?`,
      options: [
        `No; in Experiment 3 the roots rose from 5 to 8 between 10°C and 20°C.`,
        `Yes; Experiments 1 and 2 show that length and powder both raised the count.`,
        `Yes; in Experiment 3 the cuttings formed 8 roots at both 20°C and 30°C.`,
        `No; in Experiment 2 the cuttings formed the same number of roots at every dose.`
      ],
      correctAnswer: 0,
      explanation: `The claim has three parts, and the third fails: Experiment 3 shows the root count rising from 5 to 8 as the water warmed from 10°C to 20°C, so temperature does matter in that range. The "Yes" choice that cites Experiments 1 and 2 checks only the first two parts, and the one that cites 20°C and 30°C uses only part of the Experiment 3 trend. "The same number of roots at every dose" misreads Experiment 2, where the count rose from 8 to 20.`
    },
    {
      id: 'srst1-design',
      type: 'text' as const,
      content: `### A follow-up that can be compared

When a stem asks for a new experiment "that can be compared with the earlier results", the right design passes four tests:
1. It changes **only** the new factor.
2. It holds every other condition at values **already used**, best of all the shared trial (the conditions that appear in more than one experiment).
3. It measures the **same result** in the same units.
4. It includes the **old version** of the new factor, so there is something to compare against.

### Worked example

Use the rust study. Experiments 1 and 2 share uncoated steel nails in 2% salt at 20°C (18 mg). The students now want to know whether iron nails rust faster than steel nails. Which plan is best?

- Steel and iron nails in 6% salt at 40°C, weighing the rust after 7 days.
- Steel nails at 20°C and iron nails at 30°C in 2% salt, weighing the rust.
- Steel and iron nails in 2% salt at 20°C, weighing the rust after 7 days.
- Steel and iron nails in 2% salt at 20°C, measuring each nail's length.

The third plan changes only the metal, keeps the shared trial's 2% salt and 20°C, and weighs the rust as before. Its steel nails should again give about 18 mg, which also checks that the new run agrees with the old ones.

### The traps

- **Two changes at once.** Different metals at different temperatures: any gap in rust could come from either.
- **A fresh baseline.** The study never used 6% salt or 40°C, so the new numbers cannot be lined up with any earlier table, even though the plan is fair within itself.
- **A new measurement.** Nail length cannot be compared with rust mass.
- **No comparison group.** Iron nails alone at a brand-new condition leave nothing to compare them with. If the plan tests only the new version, it must at least sit at a condition the old tables already cover.`
    },
    {
      id: 'srst1-q3',
      type: 'quiz' as const,
      question: `Students added a juice-releasing enzyme to 100 g of apple cut into 2 cm cubes and measured the volume of juice collected after 30 min.

Experiment 1 (1 mL of enzyme): at 20°C, 30°C, 40°C and 50°C, the apple gave 30 mL, 40 mL, 52 mL and 35 mL of juice.

Experiment 2 (40°C): with 0 mL, 0.5 mL, 1 mL and 2 mL of enzyme, the apple gave 20 mL, 38 mL, 52 mL and 60 mL of juice.

The students now want to test whether cutting the apple into smaller pieces changes the volume of juice, in a way that can be compared with their earlier results. Which new experiment would best do this?`,
      options: [
        `1 cm and 2 cm cubes, each with 1 mL of enzyme at 40°C for 30 min, measuring the sugar in the juice`,
        `1 cm cubes with 1 mL of enzyme at 40°C and 2 cm cubes with 2 mL of enzyme at 40°C, measuring juice volume`,
        `1 cm and 2 cm cubes, each with 1 mL of enzyme at 40°C for 30 min, measuring juice volume`,
        `1 cm and 2 cm cubes, each with 1 mL of enzyme at 70°C for 30 min, measuring juice volume`
      ],
      correctAnswer: 2,
      explanation: `The best plan changes only the cube size, keeps 1 mL of enzyme at 40°C (the trial shared by both experiments, 52 mL), and measures juice volume as before. Measuring sugar switches to a result that cannot be compared with the earlier volumes, and giving the two sizes different amounts of enzyme changes two things at once. A 70°C run was never part of the study, so its numbers cannot be lined up with either table.`
    },
    {
      id: 'srst1-q4',
      type: 'quiz' as const,
      question: `Students planted 50 radish seeds in each tray and counted how many sprouted in 5 days.

Experiment 1 (watered with tap water, 25°C): seeds soaked for 0 h, 6 h and 12 h before planting gave 20, 32 and 40 sprouts.

Experiment 2 (seeds not soaked, 25°C): seeds watered with tap water, 0.5% salt water and 1% salt water gave 20, 12 and 4 sprouts.

The students want to know whether soaking still helps seeds that are watered with 1% salt water. Which set of trials would best answer this question?`,
      options: [
        `Unsoaked and 12 h soaked seeds, both watered with tap water at 25°C`,
        `Unsoaked and 12 h soaked seeds, both watered with 1% salt water at 25°C`,
        `Unsoaked seeds at 25°C and 12 h soaked seeds at 15°C, both in 1% salt water`,
        `Unsoaked and 12 h soaked seeds in 1% salt water at 25°C, measuring root length`
      ],
      correctAnswer: 1,
      explanation: `The question pairs soaking with 1% salt water, so the trials must compare soaked and unsoaked seeds while both get 1% salt water, keeping 25°C and counting sprouts as before. Using tap water simply repeats Experiment 1 and never tests the salt condition. Changing the temperature for one group adds a second difference, and measuring root length gives a result that cannot be compared with the earlier sprout counts.`
    }
  ]
}
