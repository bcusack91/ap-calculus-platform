export const lessonData = {
  topicSlug: 'act-science-experimental-design-foundations-act',
  sections: [
    {
      id: 'sedf1-teach',
      type: 'text' as const,
      content: `# Experimental Design: Foundations

**Part 1 of 2 — Variables, Controls and Purpose**

ACT Science is an optional section. Many of its questions ask how an experiment was set up. You need no outside science for them, only a few words.

### Three kinds of variable

A **variable** is anything in an experiment that could change. A **trial** is one run of the experiment.
- The **independent variable** is the one the scientist **chooses** on purpose. It has different values in different trials.
- The **dependent variable** is the one the scientist **measures** as the result.
- A **controlled variable** (a **constant**) is kept **the same** in every trial.

### Worked example 1

> A student watered bean plants with 10, 20 or 30 mL of water each day. Every plant had the same soil and the same light. After two weeks, the student measured the height of each plant.

*What is the dependent variable?*

- Step 1. What did the student choose? The amount of water. That is the independent variable.
- Step 2. What did the student measure at the end? Plant height. That is the dependent variable.
- Step 3. What stayed the same? The soil and the light. Those are constants.

The answer is **plant height**.

### The control group

A **control group** gets **none** of the thing being tested. It shows what happens anyway, so the scientist can see how much the treatment changed. A plant given 0 g of fertilizer is a control. A plant given a small dose is not.

In tests of medicine, the control group often takes a **placebo**: a pill that looks real but has no medicine in it. People can feel better just because they think they were treated. The placebo group shows how big that effect is, so the real pill is compared with it.

### The purpose of an experiment

The **purpose** is the question the experiment was built to answer. It has the same shape every time: **does the independent variable change the dependent variable?**

### Worked example 2

> A class put 20 of the same seeds in each of four trays. The trays were kept at 10, 15, 20 and 25°C. Each tray got the same water and the same light. The class counted the seeds that sprouted.

*Which question was the experiment designed to answer?*

- Step 1. Chosen: the temperature.
- Step 2. Measured: the number of seeds that sprouted.
- Step 3. Put them together: does temperature change how many seeds sprout?

A choice about water or light is wrong. Those were kept the same, so the experiment cannot test them.

### The beginner's trap

> A thing named in the procedure is not automatically the independent variable. If it has the **same value** in every trial, it is a constant.`,
    },
    {
      id: 'sedf1-q1',
      type: 'quiz' as const,
      question: `A student tested how the size of a paper parachute affects how long it takes to fall. Parachutes with areas of 100, 200 and 400 square centimeters were each dropped from the same balcony carrying the same metal washer. The student timed each fall with a stopwatch.

What is the dependent variable in this experiment?`,
      options: [`The area of the parachute`, `The height of the balcony`, `The time each fall took`, `The mass of the washer`],
      correctAnswer: 2,
      explanation: `The student measured the fall time as the result, so the fall time is the dependent variable. The area of the parachute was chosen on purpose, which makes it the independent variable; picking it mixes up chosen with measured. The balcony height and the washer were the same in every trial, so they are constants.`,
    },
    {
      id: 'sedf1-q2',
      type: 'quiz' as const,
      question: `A student tested whether the color of a cup changes how warm the water inside it gets in sunlight. A black, a white, a red and a silver cup each held 150 mL of water and sat side by side in the same sunny spot for 30 minutes. The student then measured the temperature of the water in each cup.

Which of the following was held constant in this experiment?`,
      options: [`The volume of water in each cup`, `The color of each cup`, `The final temperature of the water`, `The mass of each empty cup`],
      correctAnswer: 0,
      explanation: `Every cup held 150 mL of water, so the volume of water was held constant. The color was changed on purpose, so it is the independent variable, and the final temperature was the measured result. The masses of the cups are never given, so nothing says they were kept the same.`,
    },
    {
      id: 'sedf1-q3',
      type: 'quiz' as const,
      question: `A student placed 3 identical green bananas in each of four identical boxes. The boxes were kept in the dark at 5, 12, 20 and 28°C. After 5 days, the student counted how many bananas in each box had turned brown.

Which hypothesis was the experiment designed to test?`,
      options: [`Bananas turn brown faster in the light`, `Bananas turn brown faster when crowded`, `Bananas turn brown faster in large boxes`, `Bananas turn brown faster when warmer`],
      correctAnswer: 3,
      explanation: `Temperature was the only thing chosen to differ, and browning was what was counted, so the study tests whether warmth speeds browning. Every box was dark, so light was never varied. Each box held 3 bananas and the boxes were identical, so crowding and box size were constants too.`,
    },
    {
      id: 'sedf1-q4',
      type: 'quiz' as const,
      question: `A scientist tested whether a new spray protects tomato leaves from a fungus. Plants in Group 1 were sprayed with the new spray. Plants in Group 2 were sprayed with plain water. Both groups were then exposed to the same fungus, and the spots on their leaves were counted a week later.

What was the main purpose of Group 2?`,
      options: [
        `To give Group 2 a weaker dose of the spray`,
        `To show how the fungus grows with no spray`,
        `To make the two groups the same in number`,
        `To make the water the dependent variable`,
      ],
      correctAnswer: 1,
      explanation: `Group 2 is the control group: plain water has none of the spray, so it shows how many spots form without the treatment. Plain water contains no spray at all, so it is not a weaker dose. Group sizes depend on how many plants are put in each group, and the water was given, not measured, so it cannot be the dependent variable.`,
    },
  ],
}
