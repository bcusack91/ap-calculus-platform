export const lessonData = {
  topicSlug: 'act-science-research-summaries-thirty-plus-act',
  sections: [
    {
      id: 'srst2-match',
      type: 'text' as const,
      content: `# Research Summaries: 30+

**Part 2 of 3 — Chaining Two Experiments**

### First, look for a trial that already exists

"Suppose Experiment 1 had been repeated at 10°C." Before you estimate anything, write the full set of conditions for the trial the stem asks about. Then search the other tables for that exact set. If it is there, the answer is that number: no trend, no estimate.

### A condition with no effect can be swapped

If one experiment shows a flat result (the same value at every setting), that condition does not matter in the tested range. Change it freely and keep the number from another table.

### Worked example

Students timed a steel ball sinking 20 cm through corn syrup.
- Experiment 1 (4 cm wide tube, 20°C): balls 4, 6 and 8 mm wide took 18, 8 and 4.5 s.
- Experiment 2 (6 mm ball, 20°C): tubes 3, 4 and 5 cm wide all gave 8 s.
- Experiment 3 (6 mm ball, 4 cm tube): syrup at 10°C, 20°C and 30°C gave 14, 8 and 5 s.

*(a) Suppose Experiment 1 had been repeated at 10°C. The 6 mm ball would take about how long?*

Full conditions: 6 mm ball, 4 cm tube, 10°C. That is the first trial of Experiment 3: **14 s**.

*(b) A 6 mm ball in a 5 cm tube at 30°C would take about how long?*

Experiment 2 shows that tube width has no effect, so this trial behaves like 6 mm, 4 cm, 30°C: **5 s**, from Experiment 3.

### The traps

- **The unchanged value.** 8 s is the original 20°C result, but the stem changed the temperature.
- **Scaling a flat variable.** A wider tube changes nothing here, so do not stretch 5 s by a factor of 5/4.
- **The wrong row.** 18 s belongs to the 4 mm ball. Match every condition, not just the one the stem names.
- **Trusting a trend over a trial.** When the exact trial exists, its number beats any estimate.`
    },
    {
      id: 'srst2-q1',
      type: 'quiz' as const,
      question: `Students dropped pieces of potato into hydrogen peroxide and measured the height of the foam after 1 minute.

Experiment 1 (3% peroxide, 25°C): 1 g, 2 g and 4 g of potato gave foam 10 mm, 20 mm and 40 mm high.

Experiment 2 (2 g of potato, 25°C): 1%, 3% and 6% peroxide gave foam 8 mm, 20 mm and 32 mm high.

Experiment 3 (2 g of potato, 3% peroxide): at 15°C, 25°C, 35°C and 55°C, the foam was 12 mm, 20 mm, 26 mm and 6 mm high.

Suppose Experiment 2 had been carried out at 35°C instead of 25°C. The trial with 3% peroxide would most likely have produced foam about how high?`,
      options: [`20 mm`, `26 mm`, `32 mm`, `40 mm`],
      correctAnswer: 1,
      explanation: `The trial in question uses 2 g of potato, 3% peroxide and 35°C, which is exactly a trial of Experiment 3: 26 mm. Keeping 20 mm ignores the change in temperature, and 32 mm is the 6% peroxide result from the original Experiment 2. A height of 40 mm belongs to 4 g of potato in Experiment 1.`
    },
    {
      id: 'srst2-q2',
      type: 'quiz' as const,
      question: `Students timed one full swing (the period) of a pendulum.

Experiment 1 (50 g bob, released at 10°): strings 25 cm, 50 cm and 100 cm long gave periods of 1.0 s, 1.4 s and 2.0 s.

Experiment 2 (50 cm string, released at 10°): bobs of 50 g, 100 g and 200 g all gave a period of 1.4 s.

Experiment 3 (50 g bob, 50 cm string): releases at 10°, 30° and 60° gave periods of 1.40 s, 1.42 s and 1.50 s.

Suppose Experiment 2 had been repeated with a string 100 cm long. The periods measured would most likely have been:`,
      options: [
        `about 1.4 s for every bob mass.`,
        `rising from 1.4 s to 2.0 s as the mass increased.`,
        `about 2.8 s for every bob mass.`,
        `about 2.0 s for every bob mass.`
      ],
      correctAnswer: 3,
      explanation: `Experiment 1 shows that a 50 g bob on a 100 cm string released at 10° has a period of 2.0 s, and Experiment 2 shows that the mass of the bob does not change the period, so every bob should give about 2.0 s. Keeping 1.4 s ignores the longer string, and 2.8 s assumes that doubling the length doubles the period, which Experiment 1 contradicts. Nothing suggests the period would start to depend on mass.`
    },
    {
      id: 'srst2-factor',
      type: 'text' as const,
      content: `### Chains with a stated factor

When the stem adds "Assume that X changes the result by the same factor at every Y", it is telling you to multiply, not to bracket.
1. **Start** from a tested trial that matches the target in every condition but one.
2. **Read the factor** for that last condition from the experiment that varied it: doubling, halving, dividing by 3.
3. **Apply** it once per step. In a reverse question, divide the target by the start and count the steps.

### Worked example

Students timed how long milk took to curdle.
- Experiment 1 (20°C): 1, 2 and 4 mL of starter culture took 24, 12 and 6 h.
- Experiment 2 (2 mL of culture): 10°C, 20°C and 30°C took 36, 12 and 4 h.

Assume that temperature changes the time by the same factor for every amount of culture.

*(a) How long would 4 mL take at 30°C?*
Start: 4 mL at 20°C took 6 h. Factor: from 20°C to 30°C the time is divided by 3 (12 to 4). Apply: 6 ÷ 3 = **2 h**.

*(b) At which temperature would 1 mL take 8 h?*
Start: 1 mL at 20°C took 24 h. Ratio: 24 ÷ 8 = 3, which is one step of ÷3. So **30°C**.

### The traps

- **Differences instead of factors.** From 20°C to 30°C the 2 mL time fell by 8 h. Subtracting 8 h from 6 h gives a negative time; the assumption says factor.
- **One link only.** 6 h ignores the temperature, and 4 h is the 2 mL result at 30°C.
- **Miscounting steps.** A quarter of the time is two halvings, not one; a ninth is two steps of ÷3.
- **Wrong direction.** Check whether warming made the time longer or shorter before you multiply.`
    },
    {
      id: 'srst2-q3',
      type: 'quiz' as const,
      question: `Students dropped magnesium ribbon into acid and measured the volume of hydrogen gas collected in 2 minutes.

Experiment 1 (1.0 mol/L acid, 20°C): ribbons 1 cm, 2 cm and 4 cm long gave 10 mL, 20 mL and 40 mL of gas.

Experiment 2 (2 cm ribbon, 1.0 mol/L acid): at 10°C, 20°C, 30°C and 40°C, the ribbon gave 10 mL, 20 mL, 40 mL and 80 mL of gas.

Assume that temperature changes the volume of gas by the same factor for every length of ribbon. Based on Experiments 1 and 2, a 4 cm ribbon at 40°C would most likely give about how much gas in 2 minutes?`,
      options: [`80 mL`, `120 mL`, `160 mL`, `320 mL`],
      correctAnswer: 2,
      explanation: `Start from the 4 cm ribbon at 20°C (40 mL). Experiment 2 shows that the volume doubles with each 10°C rise, so going from 20°C to 40°C multiplies it by 4: 40 × 4 = 160 mL. A volume of 80 mL is the 2 cm result at 40°C, and 120 mL adds the two table readings 40 and 80 instead of applying a factor. A volume of 320 mL counts three doublings when there are only two.`
    },
    {
      id: 'srst2-q4',
      type: 'quiz' as const,
      question: `Students timed how long coated fertilizer pellets took to dissolve completely in still water.

Experiment 1 (water at 20°C): pellets with coatings 0 mm, 1 mm and 2 mm thick took 5 min, 20 min and 80 min.

Experiment 2 (1 mm coating): in water at 10°C, 20°C, 30°C and 40°C, the pellets took 40 min, 20 min, 10 min and 5 min.

Assume that temperature changes the time by the same factor for every coating thickness. At about which water temperature would a pellet with a 2 mm coating dissolve in 20 min?`,
      options: [`40°C`, `30°C`, `20°C`, `10°C`],
      correctAnswer: 0,
      explanation: `A 2 mm pellet takes 80 min at 20°C (Experiment 1), and 20 min is a quarter of that. Experiment 2 shows that each 10°C rise halves the time, so a quarter needs two rises: 40°C. Choosing 30°C applies only one halving, and 20°C reads the 20 min result of the 1 mm pellet instead. Choosing 10°C runs the temperature effect the wrong way.`
    }
  ]
}
