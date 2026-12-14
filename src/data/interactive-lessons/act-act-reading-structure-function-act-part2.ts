export const actReadStructurePart2Data = {
  topicSlug: 'act-reading-structure-function-act',
  sections: [
    {
      id: 'rsf2-paragraph',
      type: 'text' as const,
      content: `
# Text Structure & Function

**Part 2 of 3 — The Function of a Paragraph or Sentence**

### Answer with the job, not the content

Stems such as "The main function of the second paragraph is to…" ask what a paragraph **does** for the passage. The right answer is a job verb plus a short description ("explains how…").

### Two quick tests

- **The deletion test.** Imagine the paragraph is gone. What would the reader lose: the setup, the example, the outcome? That loss is the function.
- **The neighbor test.** Reread the end of the paragraph before and the start of the one after. A function is a relationship to what surrounds it.

### Worked example

*Paragraph 1: City planners once assumed that wider roads would end traffic jams.*

*Paragraph 2: When the city of Marlow added two lanes to its main highway, travel times improved for about a year. Then drivers who had been using side streets or buses switched to the highway, and the jams returned.*

*Paragraph 3: Planners now call this effect "induced demand," and many argue that the money is better spent on trains.*

**The main function of the second paragraph is to:**

- define the term planners use for the effect
- argue that cities should spend more on trains
- offer a case that undercuts the assumption in the first paragraph
- show that wider roads shorten trips for good

**Reasoning:** Delete paragraph 2 and the reader has no reason to doubt the assumption. Its job is to supply the case that breaks it: the third option.

### The trap

The first two options are true of the passage, but they describe **paragraph 3**. The most common wrong answer here is a correct statement about a different paragraph.
`,
    },
    {
      id: 'rsf2-q1',
      type: 'quiz' as const,
      question: `Paragraph 1: Honeybees returning to the hive perform a looping dance, and for about a century scientists have known that it tells other bees where food can be found.\n\nParagraph 2: The straight middle run of the dance is the key. Its angle from vertical matches the angle between the sun and the food, and its length signals the distance.\n\nParagraph 3: Not every bee obeys. Recent tracking studies show that experienced foragers often ignore the dance and return to flower patches they already know.\n\nThe main function of the second paragraph is to:`,
      options: [
        `explain how the dance named in the first paragraph carries its message`,
        `show that a large share of bees pay no attention to the dance`,
        `argue that the dance is less useful than scientists once believed`,
        `introduce the scientists who first worked out what the dance means`,
      ],
      correctAnswer: 0,
      explanation: `Paragraph 1 says the dance tells bees where food is; paragraph 2 explains how, through the angle and length of the straight run. The answer about bees ignoring the dance is true of the passage but describes paragraph 3, the most common kind of wrong answer here. The passage never argues that the dance is less useful, and no individual scientists are introduced.`,
    },
    {
      id: 'rsf2-q2',
      type: 'quiz' as const,
      question: `Paragraph 1: My aunt Lucille ran the only bakery in Varnell, and she ran it like a ship. Flour was weighed twice. Trays went into the oven at five sharp.\n\nParagraph 2: I worked for her the summer I turned fifteen and hated every rule. When I once shaped the rolls my own way, she pulled the tray, said nothing, and had me start over.\n\nParagraph 3: I have my own kitchen now, with eleven cooks. Last week I caught myself weighing the flour a second time, and I laughed out loud.\n\nThe third paragraph mainly serves to:`,
      options: [
        `explain why the aunt insisted that flour be weighed twice`,
        `show that the narrator still resents the aunt's many rules`,
        `describe how the bakery in Varnell came to be closed`,
        `reveal that the narrator now keeps a habit once resented`,
      ],
      correctAnswer: 3,
      explanation: `Paragraph 2 shows the teenage narrator hating the rules; paragraph 3 jumps to the present, where the narrator weighs flour twice just as the aunt did. The laugh signals recognition, which contradicts the answer about lasting resentment. The passage never gives the aunt's reason for the rule and never says the bakery closed, so those answers are unsupported.`,
    },
    {
      id: 'rsf2-sentence',
      type: 'text' as const,
      content: `
### The function of one sentence

The ACT also asks what a single sentence does: "The first sentence mainly serves to…". Use the same idea at a smaller scale. **Read one sentence before and one after**, then name the job.

| Sentence job | How to recognize it |
|---|---|
| sets up a view the passage will correct | "Most people think…", then "yet" or "in fact" |
| pivots | a short sentence with but, yet, still, however |
| poses a question | the rest of the passage answers it |
| concedes | "It is true that…", "That is not wrong…" |

### Worked example

*Most visitors to the Hallam Museum hurry past the small gray pots near the entrance. They are plain, unsigned, and easy to miss. Yet these pots changed the craft. Their maker, a potter named Ines Okoro, was the first in the region to fire clay at temperatures high enough to make it waterproof, and every glazed jar in the later galleries descends from her method.*

**The third sentence ("Yet these pots changed the craft") mainly serves to:**

- explain how fired clay becomes waterproof
- turn from the pots' plain look to their importance
- describe what visitors most enjoy at the museum
- suggest that the pots deserve little attention

**Reasoning:** Before the sentence: the pots are plain and ignored. After it: their maker's method shaped everything that followed. The sentence is the hinge, and "Yet" announces the turn: the second option.

### The trap

The first option describes the **next** sentence, not this one. An answer can be true of the passage and still wrong about this sentence.
`,
    },
    {
      id: 'rsf2-q3',
      type: 'quiz' as const,
      question: `Ask most people why cities grew up along rivers, and they will mention drinking water. That answer is not wrong, only incomplete. Before railroads, moving a ton of grain thirty miles by wagon could cost as much as shipping it across an ocean. A town on a navigable river could sell its harvest to the world; a town ten miles inland could barely sell it to the next county. Water to drink mattered, but water to travel on decided which settlements became cities.\n\nThe second sentence ("That answer is not wrong, only incomplete") mainly serves to:`,
      options: [
        `dismiss a common explanation as a plain error in reasoning`,
        `grant a common explanation while signaling that more is coming`,
        `provide an example of a city that grew up beside a river`,
        `summarize what it once cost to move grain by wagon`,
      ],
      correctAnswer: 1,
      explanation: `"Not wrong" accepts the drinking-water explanation, and "only incomplete" tells the reader the author is about to add to it, which the transport argument then does. The dismissal answer is too strong and is contradicted by "not wrong." The wagon costs come in the next sentence, so that answer describes a different sentence, and no particular city is ever named.`,
    },
    {
      id: 'rsf2-q4',
      type: 'quiz' as const,
      question: `Why would a tree drop its leaves just when it needs every bit of energy to survive the cold? The answer lies in water. A broad leaf loses moisture constantly through tiny pores, and in winter, frozen ground cannot replace what is lost. A maple that kept its leaves would dry out long before spring. By shedding them, the tree seals itself off and waits. What looks like a loss is in fact a way of saving.\n\nThe first sentence of the passage mainly serves to:`,
      options: [
        `state the conclusion that the passage goes on to defend`,
        `challenge a claim that other scientists have made`,
        `pose a puzzle that the rest of the passage resolves`,
        `describe an experiment carried out on maple trees`,
      ],
      correctAnswer: 2,
      explanation: `The opening question presents leaf drop as a puzzle, and the next sentence ("The answer lies in water") begins solving it. The conclusion comes in the last sentence, not the first, so that answer names the job of a different sentence. No other scientists' claim and no experiment appear in the passage, so those answers are unsupported.`,
    },
  ],
}
