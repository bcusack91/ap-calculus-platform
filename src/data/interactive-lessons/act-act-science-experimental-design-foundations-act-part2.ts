export const lessonData = {
  topicSlug: 'act-science-experimental-design-foundations-act',
  sections: [
    {
      id: 'sedf2-teach',
      type: 'text' as const,
      content: `# Experimental Design: Foundations

**Part 2 of 2 — Procedures, Error and Engineering**

### Why did they do that step?

Many questions ask why one step was done. Ask: **what would go wrong if the step were skipped?** Most often, the step keeps something **the same** in every trial. Then only the independent variable can explain the different results. That is a **fair test**.

### Worked example 1

> A student tested three brands of paper towel. Each towel was dipped in the same bowl of water for 10 seconds, and the student measured how much water it held.

*Why was every towel dipped for exactly 10 seconds?*

- Step 1. Picture skipping the step. One towel dips for 5 seconds, another for 30.
- Step 2. The longer dip could soak up more water whatever the brand.
- Step 3. So the step keeps the dip time constant, and only the **brand** can explain the results.

### Measured or calculated?

A quantity is **measured directly** when it is read off a tool: a balance gives mass, a ruler gives length, a thermometer gives temperature, a stopwatch gives time. A quantity is **calculated** when it is worked out from other numbers, such as a speed found by dividing a distance by a time.

### Kinds of error

- **Measurement bias**: a tool gives readings that are off, like a scale that always reads 2 g high.
- **Sampling bias**: the things studied were picked unfairly, like testing only the biggest leaves on a tree.
- **Observer bias**: a person's opinion changes what they record.

To **replicate** a result means to repeat the **same** experiment, with the same materials and steps, and see if the result comes back. Changing a step makes it a new experiment.

### Engineering: criteria and constraints

Some passages are about **building** a device, such as a bridge or a boat, and then testing it.
- A **criterion** is a goal the design must reach: "must hold at least 2 kg".
- A **constraint** is a limit on how it is built: materials, size, cost or time, such as "no more than 20 straws".

### Worked example 2

> A team must build a paper stand that holds a full cup of water for 1 minute. They may use only one sheet of paper and 30 cm of tape. In the test, coins are added to the cup until the stand bends.

*Which requirement is a constraint?* Using only one sheet of paper. It limits what the team may build with. Holding a full cup for 1 minute is a criterion: it is the job the stand must do.

*What does the coin test find?* How much weight the stand can carry before it fails.

### The beginner's trap

> A criterion says what the design must **do**. A constraint says what the builders are **allowed to use**. Sort each requirement by asking which one it is.`,
    },
    {
      id: 'sedf2-q1',
      type: 'quiz' as const,
      question: `A student compared how high four kinds of ball bounce. Each ball was dropped from a height of 1.5 m onto the same tile floor, and the student measured the height of its first bounce.

Why did the student most likely drop every ball from 1.5 m?`,
      options: [
        `To make sure each ball bounced as high as it could`,
        `To keep drop height from changing the results`,
        `To let drop height be the variable studied`,
        `To measure how fast each ball was falling`,
      ],
      correctAnswer: 1,
      explanation: `A ball dropped from higher up would bounce higher whatever kind it was, so using one height keeps that from changing the results and lets only the kind of ball explain them. The drop height was the same every time, so it cannot be the variable studied. The step was about fairness, not about getting the biggest bounce, and no speed was measured.`,
    },
    {
      id: 'sedf2-q2',
      type: 'quiz' as const,
      question: `A student studied a toy car on a 2 m track. The student released the car at one end and used a stopwatch to time it to the other end. The student then divided 2 m by that time to find the car's average speed.

Which quantity did the student measure directly with an instrument?`,
      options: [`The average speed of the car`, `The mass of the toy car`, `The steepness of the track`, `The time to cross the track`],
      correctAnswer: 3,
      explanation: `The time was read straight off the stopwatch, so it was measured directly. The average speed was calculated by dividing the distance by the time, so choosing it mixes up calculated with measured. No balance or angle tool is mentioned, so the mass and the steepness were never measured.`,
    },
    {
      id: 'sedf2-q3',
      type: 'quiz' as const,
      question: `A student wanted to find the average length of the leaves on an oak tree. The student picked 40 leaves, all from the lowest branches because those were easiest to reach, and measured each one with the same ruler.

Which kind of problem does this create?`,
      options: [`Sampling bias`, `Measurement bias`, `Observer bias`, `A missing control`],
      correctAnswer: 0,
      explanation: `The leaves were picked only from the lowest branches, so the sample may not match the whole tree: that is sampling bias. Measurement bias would need a faulty tool, but one ordinary ruler was used for every leaf. Observer bias comes from a person's opinion, which plays no part in reading a ruler, and finding an average length does not call for an untreated control group.`,
    },
    {
      id: 'sedf2-q4',
      type: 'quiz' as const,
      question: `Students designed a model boat powered by a rubber band. The boat must travel at least 3 m across a pool. It may cost no more than 5 dollars, it may be made only of wood, string and rubber bands, and it may be no longer than 30 cm.

Which of the following is a criterion for success, not a constraint?`,
      options: [
        `Costing no more than 5 dollars`,
        `Using only wood, string and rubber bands`,
        `Traveling at least 3 m across the pool`,
        `Being no longer than 30 cm`,
      ],
      correctAnswer: 2,
      explanation: `Traveling at least 3 m is the job the boat must do, so it is the criterion the boat is judged on. The cost limit and the list of allowed materials are constraints: limits on how the boat is built. The 30 cm length is also a constraint, a size limit, even though it is stated as a number like the criterion.`,
    },
  ],
}
