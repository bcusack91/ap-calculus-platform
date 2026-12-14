export const lessonData = {
  topicSlug: 'act-reading-passage-genres-foundations-act',
  sections: [
    {
      id: 'rpgf1-teach',
      type: 'text' as const,
      content: `# The Four Passage Types: Foundations

**Part 1 of 2 — The Four Types and Finding Facts**

ACT Reading always gives you **four passages**, and each one is a different **type**. If you know the type, you know what its questions will care about.

### The four types

| Type | What it is | Questions ask about |
|---|---|---|
| **Literary narrative** | part of a story | people: feelings, actions, reasons |
| **Social science** | how people and groups behave | claims, numbers, causes |
| **Humanities** | art, music, books, often told as "I" | the writer's opinion |
| **Natural science** | nature and experiments | what was tested and found |

### The easiest question: "According to the passage"

The words **"according to the passage"** mean the answer is **written in the passage**. You do not need to guess. Your job is to find the right sentence and match it.

1. Pick one **key word** from the question.
2. Find that word, or its idea, in the passage.
3. Read that sentence and the one after it.
4. Choose the option that says the same thing in other words.

### Worked example 1 (a story)

> Lena's bike sat in the garage all spring. The chain had snapped in March, and she had no money for a new one. In June she mowed six lawns, bought a chain, and rode to the lake.

According to the passage, Lena did not ride her bike in the spring because:
- she did not like the lake.
- her chain was broken.
- she was busy mowing lawns.
- the weather was too cold.

**Key word:** spring. The next sentence says the chain had **snapped**, so the answer is "her chain was broken." The mowing came later, in June. The lake and the cold are never given as reasons.

### Worked example 2 (science)

> Biologist Rui Tan counted bees at two gardens. Garden A had only grass. Garden B had wildflowers. Over one month, Tan counted 40 bees in Garden A and 310 in Garden B.

According to the passage, how many bees were counted in Garden B?
- 40
- 270
- 310
- 350

**Key word:** Garden B. The last sentence says **310**. 40 is Garden A's count, 270 is the difference and 350 is the total. The question asked for none of those.

### Words the passage defines

Science passages often explain a hard word right after using it, usually after a comma: "the seed went dormant, a state of deep rest." If a question asks what a word **refers to**, look for that explanation next to the word.

### The beginner's trap

The trap is choosing an option that **is in the passage** but answers a **different question**. Garden A's number is real, but it is not about Garden B. Always check: does this match **what was asked**?`,
    },
    {
      id: 'rpgf1-q1',
      type: 'quiz' as const,
      question: `Owen had wanted to play in the school band since fourth grade. Each fall he signed up, and each fall he quit by October. The trumpet hurt his lips, and he could never find time to practice before dinner. In seventh grade, his neighbor Mr. Lutz, who had played trombone for forty years, offered to practice with him on the porch every evening at six. Owen stayed in the band that year, and the next, and the one after that.

According to the passage, Owen quit the band in earlier years partly because he:`,
      options: [
        `did not get along with the band teacher.`,
        `could never find time to practice.`,
        `was bothered by his neighbor's playing.`,
        `wanted to switch to the trombone.`,
      ],
      correctAnswer: 1,
      explanation: `The third sentence says Owen "could never find time to practice before dinner," which is one of the reasons he quit. The band teacher is never mentioned, so that choice is unsupported. Mr. Lutz's playing helped Owen stay, so being bothered by it is contradicted, and the trombone is Mr. Lutz's instrument, not something Owen wanted.`,
    },
    {
      id: 'rpgf1-q2',
      type: 'quiz' as const,
      question: `In 2021, the town of Ferrow opened a free bus line between its two largest neighborhoods. Before the line opened, city planner Dana Reyes surveyed 500 residents and found that 120 of them drove to work alone every day. A year later, she surveyed the same residents again. This time, 85 drove to work alone, and 60 said they now rode the free bus on most days. Reyes says the bus line is the main reason for the change, though she notes that gas prices also rose that year.

According to the passage, a year after the bus line opened, how many of the surveyed residents drove to work alone?`,
      options: [`35`, `60`, `85`, `120`],
      correctAnswer: 2,
      explanation: `The sentence that begins "This time" gives the count a year later: 85 drove to work alone. 120 is the count from before the line opened, and 60 is the number who rode the bus. 35 comes from subtracting 85 from 120, a number the question did not ask for.`,
    },
    {
      id: 'rpgf1-q3',
      type: 'quiz' as const,
      question: `Snow leopards are hard to count because they live on steep, rocky slopes and move mostly at dawn and dusk. Ecologist Amira Sayed placed 30 motion-triggered cameras along mountain trails in one valley. Each leopard has its own pattern of spots, so Sayed could tell the animals apart in the photos. After eight months, the cameras had taken more than 2,000 leopard photos, but Sayed found that they showed only 11 different animals. Many of the photos showed the same few leopards passing the same cameras again and again.

According to the passage, Sayed was able to tell individual leopards apart by:`,
      options: [
        `the pattern of spots on each animal.`,
        `the trails each leopard used most.`,
        `the time of day each animal appeared.`,
        `the number of photos of each one.`,
      ],
      correctAnswer: 0,
      explanation: `The third sentence says each leopard "has its own pattern of spots, so Sayed could tell the animals apart." The trails and the photo counts appear in the passage but are not how Sayed told the animals apart, so those choices answer a different question. Dawn and dusk explain why leopards are hard to count, not how they were identified.`,
    },
    {
      id: 'rpgf1-q4',
      type: 'quiz' as const,
      question: `Some frogs in cold northern forests survive the winter frozen solid. As temperatures drop, the wood frog fills its cells with sugar made by its liver. The sugar works like antifreeze: ice forms in the spaces around the cells, but the cells themselves stay liquid. For weeks, the frog's heart stops and it does not breathe. Biologists call this condition freeze tolerance, the ability to survive with much of the body's water turned to ice. When spring arrives, the frog thaws, and within hours its heart begins beating again.

As it is used in the passage, "freeze tolerance" refers to:`,
      options: [
        `the frog's habit of hiding under leaves.`,
        `the sugar that the frog's liver makes.`,
        `the way the frog's heart restarts in spring.`,
        `surviving while much body water is frozen.`,
      ],
      correctAnswer: 3,
      explanation: `The passage defines the term right after the comma: "the ability to survive with much of the body's water turned to ice." The sugar and the heart restarting are real details, but they are parts of the process, not what the term names. Hiding under leaves is never mentioned, so that choice is unsupported.`,
    },
  ],
}
