export const actSciDesignPart2Data = {
  topicSlug: 'act-science-experimental-design-act',
  sections: [
    {
      id: 'sed2-procedure',
      type: 'text' as const,
      content: `# Experimental Design

**Part 2 of 3 — Procedures and Fair Tests**

### "Why did the student do that?"

Procedure questions ask the reason for one step. Nearly every step has one of four jobs.

| Step in the passage | Its job |
|---|---|
| Used the same amount, size or time | Keep a variable constant, so only the independent variable explains the results |
| Rinsed, dried, zeroed, or waited for a steady reading | Keep leftovers or an unsettled instrument from changing the reading |
| Repeated each trial and averaged | Reduce the effect of random error |
| Kept people from knowing who got the treatment (**blinding**) | Keep expectations from shaping the results |

Ask: **what would go wrong if the step were skipped?**

### How was it measured?

A quantity read from an instrument (balance, ruler, timer, thermometer) was **measured**. A quantity found by subtracting or dividing was **calculated**.

### Worked example

> A student weighed a dry sponge on a balance, soaked it in water for 60 s, let it drip for 10 s, and weighed it again. The mass of water absorbed was found by subtracting. Every sponge was cut to the same size.

Why did the student most likely weigh each sponge before soaking it?

- To find the mass of the water alone by subtraction
- To make sure every sponge had the same volume
- To check that the balance gave steady readings
- To remove water left over from the last trial

Skip the first weighing and the second gives sponge plus water. The first choice is correct. The two masses were measured; the water absorbed was calculated.

### The trap

A wrong choice often gives a true reason for a **different** step. "The same volume" is why the sponges were cut, not why they were weighed.`,
    },
    {
      id: 'sed2-q1',
      type: 'quiz' as const,
      question: `A student measured the pH of five pond-water samples with a single pH probe. Between samples, the student rinsed the probe with distilled water and blotted it dry.

The student most likely rinsed the probe between samples in order to:`,
      options: [
        `keep every sample at the same temperature during testing.`,
        `make the distilled water the control group of the study.`,
        `keep traces of one sample from changing the next reading.`,
        `allow the pH of each sample to be found by subtraction.`,
      ],
      correctAnswer: 2,
      explanation: `If the rinse were skipped, drops of the last sample would cling to the probe and mix into the next one, shifting its reading. Rinsing removes that carryover. A rinse does nothing to temperature, and the distilled water was never measured as a sample, so it is not a control. pH is read straight from the probe, with no subtraction.`,
    },
    {
      id: 'sed2-q2',
      type: 'quiz' as const,
      question: `A student found the density of five rocks. Each rock was weighed on a balance, then lowered into a graduated cylinder that held 50 mL of water, and the new water level was read. The rock's volume was the rise in water level, and its density was its mass divided by its volume.

Which of the following did the student read directly from an instrument?`,
      options: ['The density of the rock', 'The water level in the cylinder', 'The volume of the rock', 'The mass of water displaced'],
      correctAnswer: 1,
      explanation: `The water level was read from the markings on the graduated cylinder, so it was measured directly. The rock's volume was calculated by subtracting 50 mL from that level, and the density was calculated by dividing mass by volume, so both are worked out, not read. The mass of displaced water was never found at all.`,
    },
    {
      id: 'sed2-fair',
      type: 'text' as const,
      content: `### One change at a time

A test is **fair** when two trials differ in the independent variable only. If a second thing changes too, it is a **confounding variable**: the difference in results could come from either change, so no conclusion about either is justified.

### Worked example

A block slid down a ramp.

| Trial | Surface | Block mass (g) | Ramp angle (°) | Slide time (s) |
|---|---|---|---|---|
| 1 | wood | 200 | 30 | 1.6 |
| 2 | wood | 400 | 30 | 1.6 |
| 3 | felt | 400 | 30 | 2.9 |
| 4 | felt | 200 | 40 | 2.1 |

Which two trials should be compared to find the effect of the surface alone?

For each pair, list what differs.

- Trials 1 and 2: mass only. This pair tests mass.
- **Trials 2 and 3: surface only.** This is the answer.
- Trials 3 and 4: mass and angle. Confounded.
- Trials 1 and 4: surface and angle. Confounded.

### Designing the missing trial

"Which trial should be added to show the effect of ramp angle on felt with a 400 g block?" **Copy an existing trial and change only that variable.** Copy Trial 3 (felt, 400 g, 30°) and change the angle: felt, 400 g, 40°.

### Hidden confounds

With no table, look for differences in time, place, equipment or people. "Brand A outdoors in the morning, Brand B indoors in the afternoon" changes three things at once.

### The trap

A big difference in results does not rescue an unfair comparison. For "Why can't the student conclude...?", the answer is the difference between the trials that is **not** the variable being tested.`,
    },
    {
      id: 'sed2-q3',
      type: 'quiz' as const,
      question: `A student dropped paper helicopters and timed their falls.

| Trial | Blade length (cm) | Paper clips | Drop height (m) | Fall time (s) |
|---|---|---|---|---|
| 1 | 6 | 1 | 2.0 | 1.9 |
| 2 | 9 | 1 | 2.0 | 2.6 |
| 3 | 9 | 2 | 2.0 | 2.1 |
| 4 | 6 | 2 | 3.0 | 2.2 |

Which two trials should be compared to find the effect of the number of paper clips alone on fall time?`,
      options: ['Trials 1 and 2', 'Trials 1 and 4', 'Trials 2 and 3', 'Trials 3 and 4'],
      correctAnswer: 2,
      explanation: `Trials 2 and 3 share a 9 cm blade and a 2.0 m drop and differ only in paper clips (1 and 2), so they isolate the clips. Trials 1 and 2 differ only in blade length, so they test blades. Trials 1 and 4 change both clips and drop height, and Trials 3 and 4 change both blade length and drop height, so both pairs are confounded.`,
    },
    {
      id: 'sed2-q4',
      type: 'quiz' as const,
      question: `A gardener compared two mulches. Bark mulch was spread on a flower bed on the shaded north side of a house, and straw mulch was spread on a bed on the sunny south side. After a month, the soil under the straw was drier.

Why can't the gardener conclude that straw holds less moisture in soil than bark does?`,
      options: [
        `The location of the bed changed along with the mulch.`,
        `The moisture of the soil was the independent variable.`,
        `The type of mulch was held constant in the two beds.`,
        `The two beds were both observed for the same month.`,
      ],
      correctAnswer: 0,
      explanation: `Two things differed between the beds: the mulch and the location (shade against sun). The sun alone could have dried the south bed, so location is a confounding variable. Soil moisture was the recorded result, which makes it dependent, and the mulch was the thing deliberately changed, not held constant. Observing both beds for the same month is good design, not a flaw.`,
    },
  ],
}
