export const actReadGenresPart2Data = {
  topicSlug: 'act-reading-passage-genres-act',
  sections: [
    {
      id: 'rpg2-social',
      type: 'text' as const,
      content: `# The Four Passage Types

**Part 2 of 3 — Social Science & Natural Science**

### Social science: claim, evidence, limits

**Social science** covers history, economics, psychology. The usual shape: an **older view**, a researcher's **claim**, **evidence**, then a **concession** or a critic's reply. Give each sentence its job, and note **whose view** it states.

Questions ask for the main claim, a stated figure, why a sentence is there, and what a researcher "would most likely agree" with: choose the statement no stronger than the researcher's own words.

### Worked example

> Historians long held that the town of Varden declined because the railroad bypassed it in 1880. Economist Lila Brandt disagrees. Tax records she examined show that Varden's shops had begun closing by 1871, after the river mill burned down. Brandt grants that the missing railroad made recovery harder. But the decline, she argues, was already under way.

The sentence beginning "Brandt grants" serves mainly to:

- present the evidence for Brandt's claim.
- acknowledge that the older view is partly right.
- show that Brandt has given up her own argument.
- explain why the river mill burned down.

### Reasoning

Name the jobs. Sentence 1: the older view. Sentence 2: Brandt disagrees. Sentence 3: her evidence. "Grants" is a concession word, so sentence 4 gives the railroad **some** role. The last sentence returns to her claim. So it **acknowledges that the older view is partly right**.

The evidence is the tax records, a different sentence. "Given up" is too strong: "But" brings her claim straight back. The fire's cause is never discussed.

### The trap

A concession is not a change of mind. *Grants, admits, concedes* give a little ground; *but, still, yet* take it back.`,
    },
    {
      id: 'rpg2-q1',
      type: 'quiz' as const,
      question: `City officials in Port Hale assumed that a new bus line would draw its riders mainly from people who had been driving to work. Transportation researcher Dev Anand tracked 1,100 riders in the line's first year and found otherwise. Only 18 percent had switched from cars. Nearly half had previously walked or bicycled, and the rest were making trips they would not have made at all. Anand does not call the line a failure. He argues that it should be judged by the access it gives, not by the cars it removes.

The main point of the passage is that Anand's research shows the bus line:`,
      options: [
        `failed because too few people chose to ride it.`,
        `removed nearly half the cars from the city's roads.`,
        `mostly served riders who had not been driving.`,
        `cost more than city officials had expected.`,
      ],
      correctAnswer: 2,
      explanation: `The officials' assumption is the older view, and Anand's figures overturn it: only 18 percent of riders came from cars, while the rest had walked, bicycled, or not traveled at all. Calling the line a failure is contradicted, since Anand "does not call the line a failure." "Nearly half" describes former walkers and cyclists, not cars removed, so that choice misuses a figure. Cost is never mentioned.`,
    },
    {
      id: 'rpg2-q2',
      type: 'quiz' as const,
      question: `Psychologist Marta Reyes asked 240 college students to study a chapter either in one three-hour session or in three one-hour sessions spread over a week. On a test given a month later, the spaced group scored 22 percent higher. Some instructors object that students given a choice will always cram, so the finding changes little. Reyes accepts that habits are hard to shift. She points out, however, that when a course in her study scheduled weekly quizzes, most students spaced their studying without being told to.

Reyes would most likely agree with which statement?`,
      options: [
        `Course design can encourage spaced study.`,
        `Students cannot be led to stop cramming.`,
        `Cramming works as well as spacing does.`,
        `Weekly quizzes should replace final exams.`,
      ],
      correctAnswer: 0,
      explanation: `Reyes concedes that habits are hard to shift, then answers with the weekly-quiz course, where most students spaced their study on their own. That supports a modest claim: how a course is set up can encourage spacing. "Cannot be led" is the instructors' objection, not Reyes's view. Cramming working as well is contradicted by the 22 percent gap, and replacing final exams is far stronger than anything she says.`,
    },
    {
      id: 'rpg2-science',
      type: 'text' as const,
      content: `### Natural science: question, method, result

A **natural science** passage explains a process or reports research. Follow the **stages**:

| Stage | Signal words |
|---|---|
| Question | *why, how* |
| Hypothesis | *suspected, proposed* |
| Method | *to test, compared* |
| Result | numbers, *found, showed* |
| Limitation | *cautions, only, may not* |

A new term is defined where it first appears. Questions ask what the hypothesis was, why the test was set up as it was, which result supports an idea, and what is still unsure.

### Worked example

> Why do tree frogs call from higher branches near roads? Biologist Ines Okafor proposed that the frogs climb to escape traffic noise, which is loudest near the ground. She played recorded traffic sounds beside a quiet pond. The frogs there moved an average of 1.4 meters higher than frogs at a second quiet pond with no recording. Okafor notes that she tested a single species.

Which finding most directly supports Okafor's hypothesis?

- Frogs near roads call from higher branches.
- Traffic noise is loudest near the ground.
- Okafor tested a single species of tree frog.
- Frogs climbed higher at the pond with the recording.

### Reasoning

The hypothesis: noise makes frogs climb. Support must come from the **result** of the test, where the two ponds differed only in noise: frogs **climbed higher at the pond with the recording**. The second pond is there so nothing else can explain the gap.

Frogs calling higher near roads is the puzzle she began with. The loudness near the ground is background. The single species is a limitation.

### The trap

Every wrong choice here is **true but from a different stage**. Name the stage the question wants, then go to that sentence.`,
    },
    {
      id: 'rpg2-q3',
      type: 'quiz' as const,
      question: `Monarch butterflies that hatch in late summer fly south, while those hatched in early summer do not. Entomologist Paul Sato suspected that shortening days trigger the urge to migrate. He raised two groups of caterpillars from the same batch of eggs at the same temperature and on the same milkweed. One group lived under lamps timed to shorten each day; the other had a constant day length. Placed in a flight cage as adults, 78 percent of the shortening-day group headed south, against 31 percent of the other group.

Sato most likely raised both groups at the same temperature and on the same milkweed so that:`,
      options: [
        `the caterpillars would grow as quickly as possible.`,
        `both groups would head south in equal numbers.`,
        `the lamps would not overheat the flight cage.`,
        `any gap in flight could be traced to day length.`,
      ],
      correctAnswer: 3,
      explanation: `This is a method question. Keeping eggs, temperature and food the same leaves day length as the only difference between the groups, so the 78 versus 31 percent gap can be credited to it. Equal numbers heading south is contradicted by the result and would defeat the test. Growth speed and overheating lamps are plausible lab concerns, but the passage gives no words for either.`,
    },
    {
      id: 'rpg2-q4',
      type: 'quiz' as const,
      question: `Some bacteria in deep-sea mud survive on almost no food. Microbiologist Hana Lindqvist wanted to know how. She found that the cells enter torpor, a state in which they stop dividing and use only enough energy to repair damage. In her lab samples, cells in torpor used about one ten-thousandth of the energy of active cells. Lindqvist cautions that her samples came from one site and were studied for only eight months, so she cannot yet say how long the cells can remain in torpor.

According to the passage, a cell in torpor:`,
      options: [
        `divides more slowly than usual to save food.`,
        `spends energy only on repairing damage.`,
        `uses about one-tenth the energy of an active cell.`,
        `can survive for no more than eight months.`,
      ],
      correctAnswer: 1,
      explanation: `The term is defined right after the comma: cells in torpor "stop dividing and use only enough energy to repair damage." Dividing slowly is contradicted, because the cells stop dividing altogether. One-tenth misreads the figure, which is one ten-thousandth. Eight months is how long the samples were studied, a limitation of the study and not a limit on the cells.`,
    },
  ],
}
