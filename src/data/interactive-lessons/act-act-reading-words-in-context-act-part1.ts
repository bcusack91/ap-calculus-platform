export const actReadWordsPart1Data = {
  topicSlug: 'act-reading-words-in-context-act',
  sections: [
    {
      id: 'rwc1-method',
      type: 'text' as const,
      content: `# Words & Phrases in Context

**Part 1 of 3 — Common Words, Uncommon Meanings**

The stem: "As it is used in the passage, the word *X* most nearly means…" The word is almost never rare. It is a **common word used in a less common sense**. The real question is what it means **here**.

### Substitute and reread

1. **Go back** and read the sentence and its neighbors.
2. **Cover** the word and **predict** a plain word of your own for the gap.
3. **Match** your prediction to a choice.
4. **Substitute** that choice into the sentence and reread. The sentence must still say what the passage means.

### Worked example

> The first reports from the survey team were encouraging. The ridge was dry and level, and the rock beneath it was sound enough to carry a road. Even so, the chief engineer, Ada Voss, refused to sign the plans. One dry week, she told the county board, proves very little about a hillside.

As it is used in the passage, the word *sound* most nearly means:

- noisy
- solid
- sensible
- thorough

### Working it

**Cover and predict:** "the rock beneath it was ___ enough to carry a road." Rock that can carry a road is *strong* or *firm*.

| Choice | Substituted | Verdict |
|---|---|---|
| noisy | rock "noisy enough" | The everyday meaning. Nonsense here. |
| solid | rock "solid enough" | **Correct.** Matches the prediction. |
| sensible | rock "sensible enough" | Fits "a sound plan". Rock cannot be sensible. |
| thorough | rock "thorough enough" | Fits "a sound sleep", not rock. |

**The trap:** every wrong choice is a real meaning of the word. From memory, all four look right. Only the sentence can decide.`
    },
    {
      id: 'rwc1-q1',
      type: 'quiz' as const,
      question: `Marine biologist Teo Albrecht spent two summers studying a single kelp forest off a cold northern coast. At first glance the kelp looked like nothing more than long brown ribbons swaying in the current. Albrecht's team counted what lived among them. A single stalk, they found, sheltered a host of animals: snails grazing on the blades, small crabs hiding at the base, and young fish that used the fronds as cover from seals. When a storm tore out one section of the forest, the count of fish in that section fell by half within a month.

As it is used in the passage, the word "host" most nearly means:`,
      options: [`party giver`, `disease carrier`, `large number`, `show presenter`],
      correctAnswer: 2,
      explanation: `Cover the word: a stalk "sheltered a ___ of animals", and the colon then lists snails, crabs and fish. The gap needs a word for many, so "large number" fits. A party giver and a show presenter are the familiar senses of "host", and a disease carrier is its biology sense; each is a real meaning, but none can be followed by "of animals" and a list.`
    },
    {
      id: 'rwc1-q2',
      type: 'quiz' as const,
      question: `The train reached Calder Junction an hour late, and by then the platform lamps had been lit. Nell stood with her one suitcase and watched the other passengers scatter toward waiting carts. Nobody had come for her. She was reading the timetable on the station wall for the third time when an old man in a railway cap drew alongside her and cleared his throat. He asked whether she was the new teacher. When she said that she was, he picked up the suitcase without another word and set off down the road, leaving her to follow.

As it is used in the passage, the word "drew" most nearly means:`,
      options: [`moved`, `sketched`, `pulled`, `attracted`],
      correctAnswer: 0,
      explanation: `Substitute each choice: the old man "moved alongside her" keeps the sense of the sentence, since he comes up beside Nell and then speaks. "Sketched" is the everyday meaning, but nobody is making a picture. "Pulled" and "attracted" are also real senses of "drew" (drew a cart, drew a crowd), yet each needs an object, and here the man simply comes near.`
    },
    {
      id: 'rwc1-clues',
      type: 'text' as const,
      content: `### Clues that pin the meaning down

The sentence around the word nearly always holds a clue.

| Clue | Signals | Example |
|---|---|---|
| **Restatement** | a colon, a semicolon, "that is" | "Her reply was **terse**: three words." (brief) |
| **Contrast** | although, but, yet, unlike | "Although the first act dragged, the second was **brisk**." (quick) |

Two more checks:

- **What kind of thing is described?** *Thin* means slender for a person but weak for evidence.
- **Direction.** If the passage is praising, a negative choice is wrong even when the dictionary lists it.

### Worked example

> Critics had expected little from Ines Marlow's study of village markets. Her earlier books were long, and few readers finished them. Although the subject was vast, her account of it was economical: 140 pages, with no chapter longer than ten. Reviewers read it in an evening and wanted more.

As it is used in the passage, the word *economical* most nearly means:

- inexpensive
- concise
- stingy
- profitable

### Working it

"Although" promises a contrast with *vast*, and the colon restates the word: 140 pages, short chapters. Predict *brief*.

- **concise** matches. Correct.
- **inexpensive** is the familiar meaning, but nothing mentions price.
- **stingy** does mean sparing, yet it is negative, and the reviewers "wanted more".
- **profitable** grows out of "economy". No sales are mentioned.

**The trap:** when the usual meaning seems to fit, test it against the clue. A short book may well be cheap, but the words after the colon are about length.`
    },
    {
      id: 'rwc1-q3',
      type: 'quiz' as const,
      question: `In the 1880s the river town of Harlow grew faster than its leaders could manage. Warehouses went up along the waterfront in a single season, and wooden houses crowded so close together that a fire in one could reach a dozen others. After two such fires, the town council acted. It required brick walls between neighboring buildings and a gap of twenty feet between each block of warehouses. The rules did not prevent fires from starting, but they did check their spread: over the next decade, no blaze in Harlow destroyed more than a single building.

As it is used in the passage, the word "check" most nearly means:`,
      options: [`inspect`, `confirm`, `record`, `limit`],
      correctAnswer: 3,
      explanation: `The colon restates the word: after the rules, no fire destroyed more than one building, so the rules held the spread back. "Limit" fits. "Inspect" and "confirm" are the familiar senses of "check" (check a tire, check a fact), but brick walls do not look a fire over or verify it. "Record" fits a check mark on a list, not a fire.`
    },
    {
      id: 'rwc1-q4',
      type: 'quiz' as const,
      question: `My grandmother taught piano for forty years in the front room of her house, and she was not known for flattery. When a student played badly, she said so. When a student played well, she nodded and turned the page. Yet no one I have met was a more generous teacher. Unlike the instructors I had later, who wrapped every correction in so much praise that I could not find it, she was plain with us: this bar is too fast, that note is wrong, play it again. We always knew exactly where we stood, and we improved.

As it is used in the passage, the word "plain" most nearly means:`,
      options: [`ordinary`, `unattractive`, `direct`, `obvious`],
      correctAnswer: 2,
      explanation: `"Unlike" sets the grandmother against teachers who hid corrections in praise, and the colon gives her blunt comments, so "plain" means direct. "Ordinary" and "unattractive" are familiar senses that describe how a person looks or ranks, and they run against a passage that admires her. "Obvious" fits "plain to see", but a person cannot be obvious "with us".`
    },
  ],
}
