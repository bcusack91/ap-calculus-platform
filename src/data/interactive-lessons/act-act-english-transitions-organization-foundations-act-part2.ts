export const lessonData = {
  topicSlug: 'act-english-transitions-organization-foundations-act',
  sections: [
    {
      id: 'etof2-teach',
      type: 'text' as const,
      content: `# Transitions & Organization: Foundations

**Part 2 of 2 — Opening, Closing and Order**

Some questions ask about whole sentences instead of single words. They test **organization**: whether each sentence says the right thing in the right place.

### The opening sentence

The first sentence of a paragraph is the **topic sentence**. It tells what the whole paragraph is about. The stem says "Which choice most effectively introduces the paragraph?"

1. Skip the bracketed sentence and read the rest.
2. Ask: what do all these sentences share? Say it in a few words.
3. Pick the choice that says that. Not bigger, not smaller.

### Worked example 1

> [Opening sentence] He feeds the goats at dawn. He fixes the fence after lunch. At night, he counts the chickens.

- Farms grow much of the food that people eat.
- Grandpa Joe does many jobs on his farm each day.
- Goats will eat hay, grass and even weeds.
- Chickens lay eggs almost every day.

**Step 1.** The rest of the paragraph: he feeds, fixes and counts.

**Step 2.** In a few words: one man's daily farm jobs.

**Step 3.** The second choice says that. It also names "Grandpa Joe," so "He" has someone to point to. The first choice is too big (all farms). The goats and the chickens each grab one small detail.

### The closing sentence

The last sentence **wraps up** the paragraph. It stays on the main idea. It does not bring in a new fact or a new topic.

### Putting sentences in order

Some paragraphs number their sentences [1], [2], [3]. Two kinds of clues set the order.

- **Order words:** first, then, next, after that, finally.
- **Pointing words:** it, he, she, they, this, that. A pointing word needs its noun **earlier** in the paragraph.

The opening sentence names the subject. It never begins with "Then" or "She."

### Worked example 2

> [1] Then she poured in the batter. [2] Kim wanted to make pancakes. [3] Finally, she flipped each one. [4] First, she heated the pan.

**Step 1.** Find the opener. Sentence 2 names Kim and has no order word.

**Step 2.** Follow the order words: First (4), Then (1), Finally (3).

**Step 3.** The order is **2, 4, 1, 3**.

### Moving one sentence

The stem may say "Sentence 4 should be placed:" Find the sentence's pointing word, find the sentence that holds its noun, and put it right after that one. "Where it is now" can be correct.

### The beginner's trap

A choice can be true and interesting and still be wrong. Pick what fits **this** paragraph, not what sounds smart.`,
    },
    {
      id: 'etof2-q1',
      type: 'quiz' as const,
      question: `[Opening sentence] Its walls are painted bright green and yellow. A small stage in one corner is used for puppet shows, and soft chairs fill the reading nook. Every shelf is low enough for a five-year-old to reach.

Which choice most effectively introduces the paragraph?`,
      options: [
        `Libraries lend books, movies and music to all of us.`,
        `Puppets can be made from old socks or paper bags.`,
        `Soft chairs are comfortable and easy to move around.`,
        `The new children's room was built for small readers.`,
      ],
      correctAnswer: 3,
      explanation: `Every sentence describes a room made for young children, and the choice about the new children's room says that and gives "Its" something to point to. The sentence about libraries is too big, since the paragraph is about one room. The puppets and the soft chairs each grab one small detail.`,
    },
    {
      id: 'etof2-q2',
      type: 'quiz' as const,
      question: `Mr. Ruiz's class wanted a garden behind the school. The students pulled weeds, dug up rocks and planted beans and squash. They watered the beds every day in June. [Closing sentence]

Which choice best concludes the paragraph?`,
      options: [
        `Squash plants can spread out over many feet of ground.`,
        `By August, the empty lot had become a real garden.`,
        `The school also has a gym and a large music room.`,
        `Mr. Ruiz first started teaching in the year 2015.`,
      ],
      correctAnswer: 1,
      explanation: `The paragraph is about the class making a garden, and the sentence about the empty lot becoming a real garden wraps up that work. The fact about squash plants is a new detail. The gym and music room are a new topic, and so is the year Mr. Ruiz started teaching.`,
    },
    {
      id: 'etof2-q3',
      type: 'quiz' as const,
      question: `[1] First, he drew a large diamond on a sheet of paper. [2] Last, he tied a long string to the middle. [3] Omar made a paper kite for his little sister. [4] Next, he cut out the shape with scissors.

Which sequence of sentences makes the paragraph most logical?`,
      options: [`3, 1, 4, 2`, `1, 4, 2, 3`, `3, 4, 1, 2`, `3, 1, 2, 4`],
      correctAnswer: 0,
      explanation: `Sentence 3 names Omar and has no order word, so it opens; then the order words give First (1), Next (4) and Last (2). The order 1, 4, 2, 3 starts with "he" before Omar is named. The order 3, 4, 1, 2 cuts out the shape before it is drawn, and 3, 1, 2, 4 ties the string before the kite is cut out.`,
    },
    {
      id: 'etof2-q4',
      type: 'quiz' as const,
      question: `[1] Dara bought an old bicycle at a yard sale. [2] It had a flat tire and a rusty chain. [3] Now Dara rides it to school every day. [4] She fixed both problems in one weekend.

For the sake of logic and cohesion, Sentence 4 should be placed:`,
      options: [`where it is now.`, `before Sentence 1.`, `after Sentence 1.`, `after Sentence 2.`],
      correctAnswer: 3,
      explanation: `"Both problems" points to the flat tire and the rusty chain in Sentence 2, and the fixing must happen before Dara rides to school, so Sentence 4 goes after Sentence 2. Where it is now, she fixes the bike after she is already riding it. After Sentence 1 there are no problems yet, and before Sentence 1 "She" has no one to point to.`,
    },
  ],
}
