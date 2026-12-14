export const actReadWordsPart2Data = {
  topicSlug: 'act-reading-words-in-context-act',
  sections: [
    {
      id: 'rwc2-phrase',
      type: 'text' as const,
      content: `# Words & Phrases in Context

**Part 2 of 3 — Phrases and Figurative Language**

Some questions ask about several words at once: "the phrase *X* most nearly means…" or "the phrase *X* most nearly refers to…" The answer is a **paraphrase**: a plain restatement of what the phrase stands for in this spot.

### The method

1. Reread the phrase with the sentences **before** it. A phrase such as *that lesson* points backward to something already described.
2. Say what it stands for in your own plain words.
3. Pick the choice that says the same thing.

### Worked example

> When the textile mill in Barrow closed, most people expected the town to empty. It did not. A few former weavers rented a corner of the building and began making blankets to order. Within ten years the mill held forty small businesses. Visiting officials liked to call this a miracle. The weavers had a different name for it. They called it the long way round, and they meant every slow year of it.

As it is used in the passage, the phrase *the long way round* most nearly refers to:

- the route workers once took to the mill.
- the gradual recovery of the town.
- the praise of the visiting officials.
- the sudden closing of the mill.

### Working it

Trace "it" backward: the weavers are naming what the officials call a miracle, the mill filling up over ten years. In plain words: a slow rebuilding.

| Choice | Verdict |
|---|---|
| the route to the mill | **Literal.** Reads "way" as a road. |
| the gradual recovery | **Correct.** Ten slow years. |
| the officials' praise | **Wrong referent.** Their word is "miracle". |
| the sudden closing | **Wrong part.** The closing was not slow. |

**The trap:** grabbing the nearest noun, or the dictionary sense of one word in the phrase.`
    },
    {
      id: 'rwc2-q1',
      type: 'quiz' as const,
      question: `When the city of Portmere first proposed charging drivers a fee to enter the downtown core, shop owners protested that customers would stay away. The council delayed the plan for a year and ran a trial on a single street instead. During the trial, foot traffic on that street rose, and so did sales. The shop owners who had led the protest then did something no one on the council expected. They asked for the fee to be extended to their own streets. A council member later described this as the easiest argument she never had to make.

As it is used in the passage, the phrase "the easiest argument she never had to make" most nearly means that the council member:`,
      options: [
        `was spared a debate once the trial won the owners over.`,
        `lost a debate that she had fully expected to win easily.`,
        `refused to discuss the fee with any of the shop owners.`,
        `found the shop owners simple to defeat in open argument.`,
      ],
      correctAnswer: 0,
      explanation: `The sentences before the phrase show the owners asking for the fee themselves after sales rose, so she "never had to" argue: the trial did the persuading. The choice about defeating the owners reads "easiest argument" alone and ignores "never had to make". Losing a debate is contradicted, since she got what she wanted, and nothing says she refused to talk.`
    },
    {
      id: 'rwc2-q2',
      type: 'quiz' as const,
      question: `For most of her career the sculptor Odile Brandt worked in bronze, and her early figures were praised for their polish. Then, at sixty, she began carving wood with a hand axe and leaving the marks of the blade in the finished piece. Collectors were puzzled. One wrote to ask when she would return to her proper work. Brandt kept the letter pinned above her bench. She told a visitor that it reminded her each morning of what she had escaped: thirty years of making surfaces so smooth that nobody could tell a person had touched them.

As it is used in the passage, the phrase "her proper work" most nearly refers to:`,
      options: [
        `the rough carvings Brandt made with an axe.`,
        `the letters Brandt received from collectors.`,
        `the advice Brandt gave to studio visitors.`,
        `the polished bronze figures Brandt once made.`,
      ],
      correctAnswer: 3,
      explanation: `The phrase is the collector's, and the collector wants her to "return" to something, so it points back to what she made before: the polished bronzes. The axe carvings are the work the collector wants her to leave, which reverses the meaning. The letter and the visitor are nearby nouns, but neither is work she could return to.`
    },
    {
      id: 'rwc2-figure',
      type: 'text' as const,
      content: `### Figurative expressions

Writers often describe one thing in terms of another: a **metaphor** ("the meeting was a storm") or a **simile** ("quiet as a locked room"). The ACT asks what such an expression means **in plain terms**.

1. Ask what is **really** being described. (The meeting.)
2. Ask what **quality** the image lends it. (A storm is loud and violent.)
3. Put the two together in plain words. (The meeting was loud and angry.)

### Worked example

> For twenty years the Dunmore ferry had crossed the bay, and for twenty years the town had talked of replacing it with a bridge. Each new mayor ordered a study, and each study ended up in a drawer. When the latest report arrived, the ferry's captain did not bother to read past the first page. He had seen this weather before, he said, and it had never yet turned to rain.

When the captain says that he "had seen this weather before", he most nearly means that he:

- had sailed the ferry through many storms.
- had watched earlier bridge plans come to nothing.
- believed the bridge would soon be built.
- had studied the new report with great care.

### Working it

**Really described:** the bridge report. **Quality:** weather that never turns to rain is a threat that does not arrive. **Plain words:** he has seen bridge plans before, and none was ever built.

- **Many storms** is the literal reading. It reuses the image and misses what it stands for.
- **Plans come to nothing** matches. Correct.
- **Soon be built** is reversed.
- **Great care** is contradicted: he stopped at page one.

**The trap:** the literal choice is built from the image's own words, so it looks familiar. The right answer names the real subject instead.`
    },
    {
      id: 'rwc2-q3',
      type: 'quiz' as const,
      question: `Marcus had practiced the speech in the barn for a week, with only the two cows for an audience. He knew every word. But when he stood up in the grange hall and saw his neighbors' faces turned toward him, row after row, the first sentence left him and took the others with it. He looked down at his boots. From the back of the room his aunt coughed twice, the way she did at home when she wanted him to sit up straight. He lifted his head, found her, and began.

The statement that the first sentence "left him and took the others with it" most nearly means that Marcus:`,
      options: [
        `chose to leave out the opening of his speech.`,
        `suddenly could not remember any of his speech.`,
        `saw several of his neighbors walk out of the hall.`,
        `hurried through his speech faster than planned.`,
      ],
      correctAnswer: 1,
      explanation: `What is really described is the speech in his memory, and a sentence that "leaves" and takes the rest along is a speech that vanishes all at once: he went blank. The neighbors walking out is the literal reading, which treats "left" and "others" as people. He did not choose to skip anything, and he had not yet begun, so he could not have hurried.`
    },
    {
      id: 'rwc2-q4',
      type: 'quiz' as const,
      question: `A honeybee colony in winter does not sleep. The bees gather into a tight ball around the queen and shiver, burning honey to make heat. Those at the center stay warm, while those at the edge grow cold. Yet no bee stays at the edge for long. Researcher Lena Okafor, who filmed a cluster with a heat-sensing camera, compares it to a slowly turning wheel: bees from the cold rim work their way inward, and warm bees from the hub drift out to take their place. By spring, she notes, nearly every bee has had its turn at both.

Okafor's comparison of the cluster to "a slowly turning wheel" most nearly means that the bees:`,
      options: [
        `fly in wide circles around the outside of the hive.`,
        `move more and more slowly as the winter goes on.`,
        `keep to fixed places at set distances from the queen.`,
        `trade places between the cold edge and warm center.`,
      ],
      correctAnswer: 3,
      explanation: `The colon explains the image: rim bees work inward and hub bees drift out, so the wheel stands for a steady rotation of positions. Flying in circles is the literal reading of "wheel", and the bees are packed in a ball, not flying. Fixed places is contradicted by "no bee stays at the edge for long", and "slowly" describes the turning, not a slowdown over the season.`
    },
  ],
}
