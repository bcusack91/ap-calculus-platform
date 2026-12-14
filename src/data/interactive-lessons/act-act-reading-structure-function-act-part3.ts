export const actReadStructurePart3Data = {
  topicSlug: 'act-reading-structure-function-act',
  sections: [
    {
      id: 'rsf3-focus',
      type: 'text' as const,
      content: `
# Text Structure & Function

**Part 3 of 3 — Shifts in Focus & Time**

### What a shift is

A **shift** is the point where a passage changes what it is doing. Stems: "The passage shifts from…" or "The focus of the passage shifts with the sentence that begins…".

Common shifts:

- from a **general statement** to a **specific case**
- from **description** to **evidence** or to **what a thing means**
- from **one view** to an **opposing view**

### How to find it

Look for the pivot word (**but, yet, however, still, in fact**) or the sentence where the subject changes. Name what came **before** and what comes **after** in a few words each. The answer is "from [before] to [after]."

### Worked example

*A farmers' market looks like a simple place to buy vegetables. Stalls line the square, shoppers fill their bags, and by noon the tables are bare. But economists who study these markets see something else. In a survey of twelve towns, shops near a weekly market reported sales about a fifth higher on market days, and new businesses opened on those streets at twice the usual rate.*

**The passage shifts from:**

- a survey of twelve towns to a picture of one market
- an argument against markets to an argument for them
- a shopper's memories to an economist's life story
- a picture of a market's surface to evidence of its wider effect

**Reasoning:** The pivot is "But economists… see something else." Before: what a market looks like. After: survey numbers about nearby shops. That is the last option.

### The trap

A shift answer has two halves, and **both must be right, in the right order**. The first option uses real pieces of the passage but reverses them.
`,
    },
    {
      id: 'rsf3-q1',
      type: 'quiz' as const,
      question: `The Corliss Bridge is, by any engineering measure, ordinary: a steel span of four hundred feet, built in 1931 and repainted every decade. Thousands of similar bridges cross similar rivers. What sets this one apart is what people have done with it. Since the 1950s, graduating seniors from the town's high school have walked across it together at dawn, and couples have carved initials into its railings until the town gave up sanding them away. The bridge carries traffic, but it also carries the town's memory of itself.\n\nThe passage shifts from:`,
      options: [
        `the bridge's place in local memory to flaws in its engineering`,
        `the bridge's physical features to its meaning for the town`,
        `the history of the high school to the history of the bridge`,
        `praise for the bridge's design to criticism of its upkeep`,
      ],
      correctAnswer: 1,
      explanation: `The pivot is "What sets this one apart is what people have done with it." Before it, the passage gives the span, the date and the paint; after it, the dawn walks and carved initials. The answer that begins with local memory reverses the order and adds engineering flaws the passage never mentions. The design is called ordinary, not praised, and the upkeep is not criticized.`,
    },
    {
      id: 'rsf3-q2',
      type: 'quiz' as const,
      question: `Sea otters spend much of the day grooming. They roll, rub and blow air into their fur, which is the densest of any mammal's and their only protection against cold water. An otter also eats roughly a quarter of its body weight daily, much of it sea urchins. That appetite matters far beyond the otter. Urchins graze on kelp, and where otters disappear, urchins multiply and strip the seafloor bare. Where otters return, the kelp forests, and the fish that shelter in them, come back.\n\nThe focus of the passage shifts from the otter's own habits to its effect on its surroundings with the sentence that begins:`,
      options: [
        `"They roll, rub and blow air"`,
        `"An otter also eats roughly"`,
        `"That appetite matters far"`,
        `"Where otters return, the kelp"`,
      ],
      correctAnswer: 2,
      explanation: `"That appetite matters far beyond the otter" is the hinge: it picks up the eating habit just described and points outward to urchins, kelp and fish. The sentence about eating a quarter of its body weight is still about the otter's own habits, so choosing it places the shift one sentence too early. The last sentence comes after the passage has already turned to the seafloor, which is too late.`,
    },
    {
      id: 'rsf3-time',
      type: 'text' as const,
      content: `
### Shifts in time

A literary narrative often opens in the present, drops into a memory, and comes back. An informational passage may open with today, then go back to explain it.

### Signals to watch

| Signal | What it tells you |
|---|---|
| "had" + verb ("had stood," "had said") | the passage has stepped back to an earlier time |
| "now," "today" | a return to the main time |
| "would later," "years afterward" | a look ahead |

Add **NOW** or **THEN** to each map note.

### Worked example

*Dara set the last box on the porch and wiped her hands. The house smelled the way it always had, of cedar and old paper. She had been nine the summer her grandfather taught her to plane a board in this same doorway, his hands over hers, the curls of wood falling on their shoes. He had said little, only "slower" now and then. Now the workbench stood empty under the window. Dara picked up the plane, tested its edge with her thumb, and carried it to the car.*

**Which of the following best describes the structure of the passage?**

- A present scene is interrupted by a memory and then resumes
- The events of one summer are told in the order they occurred
- A childhood memory is followed by a forecast of the future
- Two characters' views of one event are set side by side

**Reasoning:** Sentences 1 and 2 are NOW. "She had been nine" steps back: THEN. "Now the workbench stood empty" returns to NOW. Present, memory, present: the first option.

### The trap

Do not assume the order told is the order lived. The second option treats the passage as one summer in sequence, but the memory is far older than the boxes on the porch. Find the "had" verbs and the "now" first.
`,
    },
    {
      id: 'rsf3-q3',
      type: 'quiz' as const,
      question: `The bus let Tomas off where the pavement ended. Ahead, the orchard road ran between rows of bare trees, shorter than he remembered. He had last walked it at seventeen, a duffel over his shoulder, his mother calling from the gate that he had forgotten his coat. He had not gone back for it. For twenty years he had told himself there would be time to visit. Now he shifted his suitcase to his other hand and started toward the house, where a single light burned in the kitchen.\n\nWhich of the following best describes the structure of the passage?`,
      options: [
        `A departure and a return are narrated in the order they happened`,
        `A character imagines a future visit that never takes place`,
        `A mother and her son each describe the same farewell`,
        `A present arrival is interrupted by a recollection and then continues`,
      ],
      correctAnswer: 3,
      explanation: `The passage opens with Tomas arriving, steps back with "He had last walked it at seventeen," and returns with "Now he shifted his suitcase." The in-order answer ignores that the return is told first and the departure second. The visit is happening, not imagined, and only the narrator's account of Tomas is given; the mother never describes anything.`,
    },
    {
      id: 'rsf3-q4',
      type: 'quiz' as const,
      question: `Paragraph 1: Today the town of Sable Creek advertises itself as the "Clock Capital" of the valley. Its main street has four clock shops, and each September a festival draws collectors from three states.\n\nParagraph 2: None of this would have seemed likely in 1887, when a traveling repairman named Josef Brandt missed his train there. Stranded for a week, he fixed the church clock to pay for his room, and orders from neighboring farms kept him busy until winter. He never left.\n\nIn relation to the first paragraph, the second paragraph:`,
      options: [
        `moves back in time to explain how the present situation began`,
        `moves ahead in time to predict how the town is likely to change`,
        `stays in the present but turns to a different town in the valley`,
        `retells the first paragraph's events from Brandt's point of view`,
      ],
      correctAnswer: 0,
      explanation: `Paragraph 1 is marked "Today"; paragraph 2 steps back to 1887 and tells how a stranded repairman started the town's clock trade. Nothing is predicted, so the look-ahead answer reverses the direction of the shift. The town stays the same, and the festival and shops of paragraph 1 are not retold; Brandt's story comes before them.`,
    },
  ],
}
