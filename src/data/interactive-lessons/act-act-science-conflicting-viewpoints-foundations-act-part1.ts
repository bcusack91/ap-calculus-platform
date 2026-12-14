export const lessonData = {
  topicSlug: 'act-science-conflicting-viewpoints-foundations-act',
  sections: [
    {
      id: 'scvf1-teach',
      type: 'text' as const,
      content: `# Conflicting Viewpoints: Foundations

**Part 1 of 2 — What Each View Says**

One passage on the ACT Science section (an optional section) has almost no numbers. Instead, it shows people who disagree. You never decide who is right. You only report what each person says.

### The parts of the passage

- The **introduction** comes first. It describes something that happened, such as leaves turning yellow. Everyone in the passage accepts it.
- Then come two to four **viewpoints**. A viewpoint is one person's explanation. It may be labeled Scientist 1, Student 2 or Hypothesis 3.
- Each viewpoint gives a **cause**: what made the thing happen. Many also say what that person **expects** to find.

### Make a map

Read the whole passage first. After each viewpoint, write about five words: its cause and one thing it expects. This short note is your **map**.

### Worked example 1

> A garden's tomato leaves have turned yellow.
>
> **Student 1:** The soil lacks nitrogen. Plants need nitrogen to make green leaves.
>
> **Student 2:** The plants get too much water. Soaked roots cannot work well, so the leaves turn yellow.

According to Student 2, why did the leaves turn yellow?

- The soil lacks nitrogen.
- The roots get too much water.
- The plants get too little sun.
- The leaves have a disease.

**Step 1.** The question names Student 2, so read only Student 2's paragraph.
**Step 2.** Student 2's map: *too much water, roots fail.*
**Step 3.** Match it: the second choice. The first choice is true of Student 1, not Student 2.

### Where views agree

"Students 1 and 2 would most likely agree that..." The right answer is something **both** views say or need. Often it is the fact from the introduction. The views almost never agree on the cause.

### Worked example 2

Same passage. Both students would most likely agree that:

- the soil lacks nitrogen.
- the leaves have turned yellow.
- the roots are soaked.
- watering less would help.

**Step 1.** Check each choice against both views.
**Step 2.** Lack of nitrogen: Student 1 says it; Student 2 does not. No.
**Step 3.** Yellow leaves: this is the introduction, so both accept it. Yes.
**Step 4.** Soaked roots and watering less come from Student 2 only. No.

The answer is the second choice.

### The trap

The most common wrong answer is **a true statement from the wrong view**. Before you choose, ask: is this in the paragraph the question names? For "agree" questions, ask: do both paragraphs say it?`
    },
    {
      id: 'scvf1-q1',
      type: 'quiz' as const,
      question: `A potted plant's leaves droop on hot afternoons and stand up again by the next morning.

Student 1: On a hot afternoon, the leaves lose water through tiny pores faster than the roots can take it up. With less water inside, the leaves and stems go limp. At night the roots catch up.

Student 2: Water has nothing to do with it. Heat softens the stems directly, the way warm wax softens. When the air cools at night, the stems stiffen again.

According to Student 1, the leaves droop because:`,
      options: [
        `heat from the air softens the stems directly`,
        `the roots take up more water than the plant needs`,
        `they lose water faster than the roots replace it`,
        `the cool night air makes the stems stiffen again`
      ],
      correctAnswer: 2,
      explanation: `Student 1's paragraph says the leaves lose water through their pores faster than the roots can take it up. Heat softening the stems is Student 2's cause, a true statement of the wrong view. Stiffening in cool night air also comes from Student 2, and it explains the recovery, not the droop, while roots taking up too much water reverses Student 1's idea.`
    },
    {
      id: 'scvf1-q2',
      type: 'quiz' as const,
      question: `Many of the trees along Main Street have died in the last five years.

Hypothesis 1: Salt spread on the street each winter soaks into the soil and damages the trees' roots.

Hypothesis 2: A small beetle that tunnels under the bark has spread from tree to tree along the street.

Hypothesis 3: Tall new buildings now shade the street, so the trees get too little sunlight.

According to Hypothesis 2, the trees died because:`,
      options: [
        `salt from the street damaged their roots`,
        `a beetle tunneled under their bark`,
        `new buildings blocked their sunlight`,
        `they passed a disease from tree to tree`
      ],
      correctAnswer: 1,
      explanation: `Hypothesis 2 says a beetle that tunnels under the bark spread along the street. Salt and shade are the causes in Hypotheses 1 and 3, each taken from the wrong paragraph. Hypothesis 2 does say something spread from tree to tree, but it is the beetle, not a disease.`
    },
    {
      id: 'scvf1-q3',
      type: 'quiz' as const,
      question: `Seeds of a desert flower sprout after a heavy rain but not after a light rain.

Student 1: The seed's outer coat holds a chemical that stops the seed from sprouting. Only a heavy rain washes enough of the chemical away.

Student 2: The seed must soak up a large amount of water before it can sprout. A light rain does not give it enough water.

Students 1 and 2 would most likely agree that the seeds:`,
      options: [
        `hold a chemical that stops them from sprouting`,
        `must soak up a large amount of water to sprout`,
        `sprout only when the air is warm enough to grow`,
        `sprout after heavy rain, not after light rain`
      ],
      correctAnswer: 3,
      explanation: `The introduction says the seeds sprout after heavy rain but not light rain, and both students are explaining that same fact, so both accept it. The chemical in the seed coat is Student 1's idea only, and soaking up a lot of water is Student 2's idea only: each is only partial agreement. Neither student mentions warm weather.`
    },
    {
      id: 'scvf1-q4',
      type: 'quiz' as const,
      question: `In one August, hundreds of fish in Marsh Lake died within a single week.

Scientist 1: A heat wave warmed the lake. Warm water holds less dissolved oxygen than cool water, so the fish could not get enough oxygen.

Scientist 2: Fertilizer washed in from nearby farms and fed a huge growth of algae. When the algae died, the bacteria breaking them down used up the oxygen in the water, so the fish could not get enough oxygen.

Scientist 1 and Scientist 2 would most likely agree that the fish died because:`,
      options: [
        `the water had too little oxygen`,
        `a heat wave warmed the lake water`,
        `fertilizer fed a large algae growth`,
        `a disease spread among the fish`
      ],
      correctAnswer: 0,
      explanation: `Both scientists end with the same step: the fish could not get enough oxygen. They differ on the cause, so the heat wave (Scientist 1 only) and the fertilizer (Scientist 2 only) are each partial agreement. Neither scientist mentions a disease.`
    }
  ]
}
