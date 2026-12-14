export const actReadStructurePart1Data = {
  topicSlug: 'act-reading-structure-function-act',
  sections: [
    {
      id: 'rsf1-map',
      type: 'text' as const,
      content: `
# Text Structure & Function

**Part 1 of 3 — Passage Maps & Organization Patterns**

### How to map a passage

Some ACT Reading questions ask not what a passage says but **how it is built**. You answer them from a **passage map**: as you finish each paragraph, note its **job** in three to six words, starting with a job verb.

| Job verb | What the paragraph does |
|---|---|
| introduces | sets up the topic, a person, or an old view |
| gives an example | backs a claim with a case or a study |
| complicates | brings in a problem or opposing evidence |
| concludes | gives the result or the author's judgment |

Note the job ("problem appears"), not the facts ("spring, three summers").

### Worked example

*Paragraph 1: For most of the last century, the village of Orrin drew its water from one hillside spring.*

*Paragraph 2: After three dry summers the spring slowed to a trickle, and families began hauling water from the river.*

*Paragraph 3: The village council answered by building stone tanks to store winter rain.*

*Paragraph 4: The tanks now supply the village through the driest months.*

**The passage as a whole can best be described as moving from:**

- a long-standing practice, to a threat to it, to a response, to the result
- a problem, to two rival solutions, to a choice between them
- a present situation, to its early history, to a forecast
- a long-standing practice, to a response, to a threat, to a debate

**Map:** ¶1 old supply. ¶2 problem appears. ¶3 response. ¶4 result. Read top to bottom, that is the first option.

### The trap

The last option starts correctly and then goes wrong. **Check every link in the chain**, in order. One piece that is missing or out of order sinks the answer.
`,
    },
    {
      id: 'rsf1-q1',
      type: 'quiz' as const,
      question: `Paragraph 1: In the 1970s, the fishing town of Pell Harbor landed more cod than any other port on its coast, and its docks were crowded from dawn until dark.\n\nParagraph 2: By 1990 the cod had nearly vanished, and half the town's boats sat idle at their moorings.\n\nParagraph 3: Some residents blamed foreign fleets working offshore, while others pointed to the town's own oversized nets.\n\nParagraph 4: Whatever the cause, the town has since turned to farming mussels, which now employ more people than cod fishing did at its peak.\n\nThe passage as a whole can best be described as moving from:`,
      options: [
        `a time of success, to a dispute over blame, to a collapse, to a return of the cod`,
        `a present industry, to its origins, to a warning about its future, to a new law`,
        `a time of success, to a collapse, to a dispute over its cause, to a new direction`,
        `a town's founding, to a contest between two fleets, to a collapse, to a new direction`,
      ],
      correctAnswer: 2,
      explanation: `Map each paragraph: success in the 1970s, collapse by 1990, disagreement about the cause, then mussel farming as a new direction. The option that puts the dispute before the collapse has the links out of order and ends with a recovery of the cod that the passage never reports. The option that begins with the town's founding ends correctly but opens with something the passage does not contain.`,
    },
    {
      id: 'rsf1-q2',
      type: 'quiz' as const,
      question: `For decades, biologists assumed that the deep seafloor was nearly lifeless, a cold desert with too little food to support much of anything. In 1977, a research submarine exploring a volcanic ridge found the opposite: thickets of tube worms and clams crowded around cracks in the rock. The animals, it turned out, depend on bacteria that draw energy from chemicals in the hot water rising through those cracks, not from sunlight. The discovery has since pushed scientists to ask whether similar life could exist in the dark oceans of distant moons.\n\nWhich of the following best describes the organization of the passage?`,
      options: [
        `An accepted belief is stated, overturned by a discovery, explained, and then extended to a new question`,
        `A discovery is described, doubted by biologists, defended with new evidence, and then finally abandoned`,
        `A research method is introduced, tested on a volcanic ridge, compared with others, and then improved`,
        `A new question is raised, linked to an older belief, tested by a submarine, and then firmly answered`,
      ],
      correctAnswer: 0,
      explanation: `The four sentences do four jobs in order: the old belief in a lifeless seafloor, the 1977 find that overturned it, the explanation (bacteria using chemical energy), and the new question about distant moons. The option that starts with a new question reverses the order, since the question comes last and is not answered. Nothing in the passage is doubted and abandoned, and no research method is compared with others.`,
    },
    {
      id: 'rsf1-patterns',
      type: 'text' as const,
      content: `
### Four organization patterns

Most ACT passages follow one of four patterns.

| Pattern | What it does | Signal words |
|---|---|---|
| **Chronological** | tells events or steps in time order | first, then, finally |
| **Problem-solution** | describes a difficulty, then a response | shortage, answered, as a result |
| **Claim-evidence** | states a point, then supports it | for example, consider, in one study |
| **Compare-contrast** | sets two things side by side | while, whereas, both, unlike |

A typical stem: "The passage is organized primarily by…"

### Worked example

*Frogs and toads are often confused, but a close look separates them. A frog's skin is smooth and moist, while a toad's is dry and bumpy. Frogs have long hind legs built for leaping; toads, with shorter legs, walk or make small hops. Frogs lay their eggs in clusters, whereas toads lay theirs in long strings. Both, however, begin life as tadpoles in water.*

**The passage is organized primarily by:**

- tracing an animal's life from egg to adult
- comparing two animals feature by feature
- describing a problem and then its solution
- stating a claim and then answering objections

**Reasoning:** Ask what most of the sentences do. Three in a row set a frog trait against a toad trait (skin, legs, eggs), joined by "while" and "whereas." That is compare-contrast, the second option.

### The trap

**One sentence does not set the pattern.** Eggs and tadpoles are mentioned, but no sentence follows an animal through its life. Likewise, a passage with a few dates is not chronological unless time order holds it together. Choose the pattern that fits **most** of the passage.
`,
    },
    {
      id: 'rsf1-q3',
      type: 'quiz' as const,
      question: `The reading room of the Tull County library used to empty out by three o'clock each afternoon. Students from the high school across the road had nowhere to sit together, since talking was forbidden, and most simply went home. The librarians tried a small experiment. They moved the reference shelves, set six large tables in the cleared corner, and posted a sign allowing quiet conversation there. Within a semester, afternoon visits had doubled, and teachers reported that more homework was coming in finished.\n\nThe passage is best described as:`,
      options: [
        `a comparison of the rules about talking at two libraries`,
        `a claim about studying followed by objections to the claim`,
        `a history of one library from its opening to the present`,
        `an account of a problem, a step taken to fix it, and the outcome`,
      ],
      correctAnswer: 3,
      explanation: `The first two sentences give the problem (an empty room, nowhere for students to work together), the middle gives the librarians' response, and the last sentence gives the result. Only one library appears, so the comparison answer is unsupported. The passage covers one change, not the library's whole history, which makes that answer too broad, and no one objects to anything.`,
    },
    {
      id: 'rsf1-q4',
      type: 'quiz' as const,
      question: `Handwritten letters do something that typed messages cannot: they preserve the writer's state of mind. Consider the letters that the surveyor Amos Reed sent home in 1848. In the early pages his script is small and even. As his expedition runs short of food, the lines begin to slant and whole words are crossed out. A letter from 1851, written after his safe return, is again as neat as print. No transcript of his words alone could show a reader that change.\n\nThe passage is organized primarily as:`,
      options: [
        `a chronological account of one surveyor's entire career`,
        `a general claim followed by an example that supports it`,
        `a comparison of two surveyors' styles of handwriting`,
        `a problem on an expedition followed by its solution`,
      ],
      correctAnswer: 1,
      explanation: `The first sentence makes a claim about handwritten letters, "Consider" introduces Reed's letters as the example, and the last sentence returns to the claim. The dates 1848 and 1851 tempt readers toward the chronological answer, but the passage is held together by the claim, and it covers a few letters, not a career. Only one surveyor appears, and the food shortage is a detail inside the example, not a problem the passage sets out to solve.`,
    },
  ],
}
