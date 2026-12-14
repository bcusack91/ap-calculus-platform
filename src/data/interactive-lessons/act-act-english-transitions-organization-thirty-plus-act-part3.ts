export const lessonData = {
  topicSlug: 'act-english-transitions-organization-thirty-plus-act',
  sections: [
    {
      id: 'etot3-twolinks',
      type: 'text' as const,
      content: `# Transitions & Organization: 30+

**Part 3 of 3 — Placement and Sequence with Two Links**

Reminder: find the pointing words in the sentence that moves and place it right after what they point to. Hard items add a second link.

### Twist 1: a sentence with two links

The moving sentence often links **backward** (a pronoun, *that problem*) and **forward** (it introduces something the next sentence explains or answers). It belongs where both links connect. Each wrong choice satisfies one link and breaks the other, so check both edges of every spot you try.

### Twist 2: added sentences with partner words

*Also, too, another, again, however, by contrast* each need a partner earlier in the paragraph: "another judge" needs a first judge; "however" needs something to turn against; "again" needs a first time. Find the partner sentence, then confirm that the next sentence still follows.

### Worked hard example

> [1] The Orland Canal opened in 1830. [2] For twenty years it carried grain barges from inland farms to the river port. [3] Then the railroad arrived. [4] Trains carried the same grain in a single day and charged half as much. [5] Within a decade, barge traffic had fallen by nine tenths.

The writer wants to add: *The barges, by contrast, needed five days for the trip.*

- after Sentence 2.
- after Sentence 3.
- after Sentence 4.
- after Sentence 5.

"By contrast" needs a speed to contrast with, and only Sentence 4 gives one (a single day). Placed after Sentence 4, it also leads straight into Sentence 5: slow barges, so traffic fell. After Sentence 2 or 3, nothing has been timed yet. After Sentence 5, the reason arrives after the result.

### The trap

A spot where the backward link works feels finished. Strong readers stop there. Always read the sentence that would come next.`,
    },
    {
      id: 'etot3-q1',
      type: 'quiz' as const,
      question: `[1] The Wexler Observatory sits on a ridge above the town of Pell. [2] That glare washed out all but the brightest stars. [3] For decades, its telescope gave astronomers some of the clearest views in the state. [4] Then, in 2008, the town lined every road with bright new streetlights. [5] Shields fitted in 2015 now aim the lights at the ground, and the stars are back.

For the sake of logic and cohesion, Sentence 2 should be placed:`,
      options: [`where it is now.`, `after Sentence 3.`, `after Sentence 4.`, `after Sentence 5.`],
      correctAnswer: 2,
      explanation: `"That glare" points back to the streetlights of Sentence 4, and the washed-out stars set up the shields in Sentence 5, so Sentence 2 belongs between them. After Sentence 5 the backward link still works, but the problem would come after its fix. Where it is now and after Sentence 3, no lights have been mentioned yet.`,
    },
    {
      id: 'etot3-q2',
      type: 'quiz' as const,
      question: `[1] Theo entered the county baking contest for the first time in 2019. [2] His rye loaf placed last out of thirty entries. [3] One judge wrote that the crust was burned and the center raw. [4] He spent the next year baking a loaf every Sunday. [5] In 2020, his rye took second place.

The writer wants to add the following sentence to the paragraph:

Another judge, however, praised the loaf's flavor and urged him not to give up.

The sentence would most logically be placed after Sentence:`,
      options: [`2`, `3`, `4`, `5`],
      correctAnswer: 1,
      explanation: `"Another judge" needs a first judge and "however" needs criticism to turn against, both found in Sentence 3; the encouragement then explains why he practiced in Sentence 4. After Sentence 2, there is no first judge yet. After Sentence 4 or 5, the urging not to give up arrives after the year of practice or after his success.`,
    },
    {
      id: 'etot3-chains',
      type: 'text' as const,
      content: `### Twist 3: sequence questions with a pointing chain

"Which sequence makes the paragraph most logical?" On hard items, a sentence that sounds like a topic sentence hides a pointing word, and the real order is a **chain**: each pointing word links to its source.

1. **Opener:** the sentence that names the subject in full and contains no pointing word.
2. **Chain:** for each *it, them, those, the largest,* draw an arrow to its source.
3. **Time check:** words like *now* and *today* end a chain; they cannot come before *within ten years*.

### Worked hard example

> [1] Most of them were tools from the shipyard: saws, clamps and a brass level. [2] Ellen Marsh's attic held a single locked trunk. [3] The oddest was a compass whose needle pointed west. [4] When her nephew pried it open, he found forty objects wrapped in newspaper.

- 2, 1, 4, 3
- 4, 2, 1, 3
- 2, 4, 3, 1
- 2, 4, 1, 3

Sentence 1 sounds like a summary, but "them" makes it a follower. Sentence 2 names Ellen Marsh and has no pointing word, so it opens. "It" in Sentence 4 is the trunk, "them" in Sentence 1 is the forty objects, and "the oddest" in Sentence 3 picks one of them: **2, 4, 1, 3**. The order 2, 1, 4, 3 uses "them" before any objects; 4, 2, 1, 3 uses "her" before she is named.

### Twist 4: paragraph order

The same chain works one size up. Read only the first and last sentences of each paragraph:

- The full name (*Jonah Pell*) comes before the surname alone (*Pell*).
- *That change* or *the award* must follow the paragraph that describes it.
- *Today* closes the essay.

### The trap

Two clues can agree on a wrong order. Use every clue, and reject any order that breaks even one.`,
    },
    {
      id: 'etot3-q3',
      type: 'quiz' as const,
      question: `[1] The largest of them, a horse-drawn harvester, now fills the old hayloft. [2] Its first exhibit was one room of farm tools given by local families. [3] The Ridgeway Museum opened in a converted grain barn in 1974. [4] Within ten years, the collection had grown to more than 3,000 objects.

Which sequence of sentences makes the paragraph most logical?`,
      options: [`3, 2, 4, 1`, `2, 3, 4, 1`, `3, 4, 2, 1`, `3, 2, 1, 4`],
      correctAnswer: 0,
      explanation: `Sentence 3 names the museum and has no pointing word, so it opens; "Its first exhibit" follows, the collection then grows, and "the largest of them" picks one of the 3,000 objects: 3, 2, 4, 1. The order 2, 3, 4, 1 uses "Its" before the museum is named. The order 3, 2, 1, 4 jumps to "now" and then back to the first ten years, and 3, 4, 2, 1 reports the growth before the first exhibit.`,
    },
    {
      id: 'etot3-q4',
      type: 'quiz' as const,
      question: `[1] Jonah Pell taught himself to repair clocks as a boy, working in his grandfather's shop in Ashford.

[2] The courthouse commission of 1998 changed that. Pell spent two years restoring the town's silent tower clock, and the work made him known across the state.

[3] Today, his workshop trains six apprentices, and museums send him clocks from as far away as Ohio.

[4] For his first fifteen years in business, Pell repaired mostly kitchen clocks and pocket watches, and few people outside Ashford knew his name.

For the sake of logic and cohesion, Paragraph 4 should be placed:`,
      options: [`where it is now.`, `before Paragraph 1.`, `after Paragraph 1.`, `after Paragraph 2.`],
      correctAnswer: 2,
      explanation: `"Changed that" in Paragraph 2 needs the obscurity described in Paragraph 4, and Paragraph 4 uses the surname alone, so it must follow Paragraph 1: it goes after Paragraph 1. Where it is now, the essay returns to his early years after reaching "Today." Before Paragraph 1, "Pell" appears before his full name, and after Paragraph 2 the change comes before what it changed.`,
    },
  ],
}
