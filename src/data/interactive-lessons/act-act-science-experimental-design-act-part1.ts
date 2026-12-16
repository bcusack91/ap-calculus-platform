export const actSciDesignPart1Data = {
  topicSlug: 'act-science-experimental-design-act',
  sections: [
    {
      id: 'sed1-variables',
      type: 'text' as const,
      content: `# Experimental Design

**Part 1 of 3 — Variables, Controls and Purpose**

Science is an optional section on the Enhanced ACT. Many of its questions ask how an experiment was built, and they need no outside science, only three labels.

### Pick, record, keep

| Variable | Test | Where to look |
|---|---|---|
| **Independent** | The researcher **picked** its values | Usually the left column or x-axis |
| **Dependent** | The researcher **recorded** it as the result | Usually the right column or y-axis |
| **Controlled** (constant) | The researcher **kept** it the same in every trial | Procedure words: "each", "identical" |

In stems, "intentionally varied" means independent and "held constant" means controlled.

### Worked example

> A student put 5 g of salt into each of four beakers holding 200 mL of water at 10, 30, 50 and 70°C. Each beaker was stirred at the same rate. The student timed how long the salt took to dissolve: 95 s, 60 s, 38 s and 21 s.

Which of the following was the dependent variable?

- Water temperature
- Mass of salt
- Time to dissolve
- Stirring rate

**Picked:** the temperatures (10, 30, 50, 70), so temperature is independent. **Recorded:** the time to dissolve, so it is dependent, and it is the answer. **Kept:** 5 g of salt, 200 mL of water and the stirring rate, so all three are controlled.

### The trap

A quantity that never changes is not the independent variable. Salt mass is named in the procedure, but it was 5 g every time. Check that the variable you choose has **different values** in different trials.`,
    },
    {
      id: 'sed1-q1',
      type: 'quiz' as const,
      question: `A student hung masses of 50, 100, 150 and 200 g from the same spring and measured the spring's length with a ruler each time: 12.0, 14.1, 15.9 and 18.0 cm. The room stayed at 21°C throughout.

Which of the following was the independent variable?`,
      options: ['The length of the spring', 'The mass hung from the spring', 'The temperature of the room', 'The ruler used to measure'],
      correctAnswer: 1,
      explanation: `The student picked the masses (50, 100, 150, 200 g), so the hanging mass is the independent variable. The spring's length was recorded in response, which makes it the dependent variable, the reverse of what is asked. The room temperature and the ruler never changed, so they are controlled, not varied.`,
    },
    {
      id: 'sed1-q2',
      type: 'quiz' as const,
      question: `A researcher grew duckweed in jars for 7 days and counted the fronds (leaves) in each jar.

| Trial | Jar volume (mL) | Light (h/day) | Nitrogen (mg/L) | Fronds on day 7 |
|---|---|---|---|---|
| 1 | 500 | 14 | 2 | 31 |
| 2 | 500 | 14 | 4 | 54 |
| 3 | 500 | 14 | 8 | 88 |

Based on the table, which of the following were held constant across the trials?`,
      options: ['Nitrogen concentration and jar volume', 'Frond count and nitrogen concentration', 'Light per day and frond count', 'Jar volume and light per day'],
      correctAnswer: 3,
      explanation: `Jar volume is 500 mL and light is 14 h/day in every row, so both were held constant. Nitrogen changes from row to row (2, 4, 8) because the researcher picked it: it is the independent variable. Frond count changes too, because it is the recorded result. Any pair that includes nitrogen or frond count includes something that varied.`,
    },
    {
      id: 'sed1-controls',
      type: 'text' as const,
      content: `### The control group

A **control group** (or control trial) is the baseline: the trial that gets none of the treatment, or the standard condition. It shows what happens anyway, so the effect of a treatment is its **difference from the control**.

- The lowest dose is not a control if it is still a dose.
- A **placebo** (a look-alike pill with no drug) is the control when people may improve just because they expect to.
- Match the control to the question. To find what a drug adds beyond the liquid it is dissolved in, compare with the liquid alone, not with nothing.

### The purpose of an experiment

For "Which question (or hypothesis) was the experiment designed to test?", build the answer from your labels: **how does the independent variable affect the dependent variable?** A choice about a variable that was held constant is wrong.

### Worked example

> Researchers placed 20 radish seeds in each of four dishes of moist paper. The dishes were sprayed daily with 5 mL of water containing 0, 1, 2 or 4 g/L of road salt and kept at 22°C in the dark. After 6 days the researchers counted the sprouted seeds: 19, 15, 9 and 2.

Which question was the experiment designed to answer?

- Does temperature change how fast radish seeds sprout?
- Does road salt concentration affect radish sprouting?
- Do radish seeds need light in order to sprout?
- Does the volume of water sprayed affect sprouting?

Only the salt concentration was picked, and only sprouted seeds were counted, so the second choice is correct. Temperature, light and water volume were the same in every dish.

The control is the 0 g/L dish. Without it, nobody would know that 19 of 20 seeds sprout with no salt at all.

### The trap

Constants are variables kept the same. The control is a trial: the one untreated dish.`,
    },
    {
      id: 'sed1-q3',
      type: 'quiz' as const,
      question: `Researchers soaked identical pieces of eggshell for 24 hours in cola, orange juice, vinegar or distilled water. They then dried each piece and measured how much mass it had lost.

Which piece of eggshell most likely served as the control?`,
      options: ['The piece soaked in cola', 'The piece soaked in vinegar', 'The piece soaked in distilled water', 'The piece that lost the most mass'],
      correctAnswer: 2,
      explanation: `The control is the baseline with no treatment: distilled water contains none of the acids being compared, so it shows how much mass a shell loses from soaking alone. Cola and vinegar are treatments being tested, not baselines. Choosing the piece that lost the most mass picks a result, and a control is set up before any results exist.`,
    },
    {
      id: 'sed1-q4',
      type: 'quiz' as const,
      question: `A technician shone a lamp on a solar cell through a red, a yellow, a green and a blue glass filter in turn. The lamp stayed 30 cm from the cell, and the cell was kept at 25°C. The technician recorded the voltage the cell produced with each filter.

The experiment was designed to answer which of the following questions?`,
      options: [
        `Does the color of light reaching a solar cell change its voltage?`,
        `Does the distance from a lamp change a solar cell's voltage?`,
        `Does the temperature of a solar cell change its voltage?`,
        `Does the voltage of a solar cell change the color it reflects?`,
      ],
      correctAnswer: 0,
      explanation: `The filter color was the only thing the technician changed, and voltage was what was recorded, so the question links color to voltage. Distance (30 cm) and temperature (25°C) were held constant, so the experiment cannot answer questions about either. Asking whether the voltage changes the color reverses the two variables: voltage was the result, not the thing that was set.`,
    },
  ],
}
