export const satRwWordsInContextMeaningPart1Data = {
  topicSlug: 'sat-words-in-context-meaning',
  sections: [
    {
      id: 'wm1-method',
      type: 'text' as const,
      content: `# Words in Context: Meaning, Tone & Secondary Senses

**Part 1 of 3 — "Most Nearly Means": Substitute and Test**

### The question

A short text has one underlined word (shown in bold in this lesson), and the question asks:

> As used in the text, what does the word "…" most nearly mean?

The word is almost always one you already know. The test is whether you can tell which of its meanings this text is using.

### The method: substitute and test

1. Read the whole text, not only the sentence that holds the word.
2. Cover the word and say your own word for the gap.
3. Put each option into the sentence in place of the word. Keep the one that leaves the meaning of the text unchanged.
4. Be suspicious of the meaning you thought of first. The everyday meaning is the most common wrong answer.

### Worked example

> A coating of zinc does not make steel immune to rust, but it can **arrest** the process for decades. The zinc corrodes first, and as long as any of it remains, the steel beneath stays intact.

As used in the text, what does the word "arrest" most nearly mean?

- seize
- halt
- notice
- hasten

**Own word first.** The steel "stays intact", so the zinc *stops* the rusting.

### Testing the four options

| Option | Substituted | Verdict |
|---|---|---|
| seize | "it can seize the process" | Everyday meaning, from police work. A process cannot be taken into custody. |
| halt | "it can halt the process for decades" | Agrees with "stays intact". **Correct.** |
| notice | "it can notice the process" | Borrowed from "arresting", meaning eye-catching. Zinc notices nothing. |
| hasten | "it can hasten the process" | Reversed: the text says the steel is protected. |

Notice that "seize" is a perfectly good meaning of "arrest". It is wrong only because this sentence is not using it.`
    },
    {
      id: 'wm1-q1',
      type: 'quiz' as const,
      question: `When the reservoirs above the coastal town of Marrow Bay ran low, the town's engineers proposed a novel solution: rather than piping water in from the mountains, they would harvest it from the fog that rolls over the headland each morning. Nothing of the kind had been tried in the region before.

As used in the text, what does the word "novel" most nearly mean?`,
      options: ['fictional', 'new', 'lengthy', 'written'],
      correctAnswer: 1,
      explanation: `The last sentence says nothing of the kind had been tried before, so the solution is "new". "Fictional" and "written" come from the everyday meaning of "novel" as a book of fiction, but the engineers' plan is real and is not a piece of writing. "Lengthy" is a quality of some novels, not a meaning of the word.`
    },
    {
      id: 'wm1-q2',
      type: 'quiz' as const,
      question: `In her letters, the botanist Ines Varga rarely softened her opinions. When a colleague sent her a manuscript claiming that a certain orchid could be raised from seed in bare sand, she replied that the error in his method was plain and that he ought to have seen it before posting a single page.

As used in the text, what does the word "plain" most nearly mean?`,
      options: ['honest', 'ordinary', 'undecorated', 'obvious'],
      correctAnswer: 3,
      explanation: `Varga says her colleague "ought to have seen" the error, so she means it was easy to see: "obvious". "Ordinary" and "undecorated" are everyday meanings of "plain" that describe objects or people, not an error someone should have caught. "Honest" echoes "plain speaking" and fits Varga's own manner, but an error cannot be honest in the sense she intends.`
    },
    {
      id: 'wm1-traps',
      type: 'text' as const,
      content: `### Four kinds of wrong answer

| Wrong answer | What it is |
|---|---|
| Everyday meaning | The first meaning you think of, which this text is not using |
| Another real meaning | A second dictionary meaning that also fails in this sentence |
| Context word | Not a meaning of the word at all, but a word tied to the topic of the text |
| Reversed | The opposite of what the text says |

The context word is the hardest to reject, because it sounds at home in the passage. Ask of every option: can the word mean this, and is this what the text says?

### Worked example

> Odile's **reserve**, which strangers took for coldness, was closer to shyness. She said little at the mill's dinners because she could never think of a remark until the talk had moved on, and she listened to everyone with close attention.

As used in the text, what does the word "reserve" most nearly mean?

- supply
- booking
- restraint
- hostility

**Own word first.** Odile says little and listens. Her "reserve" is her quietness, her habit of holding back. It is a noun here, so its verb meaning, to set aside, cannot replace it.

### Testing the four options

- **supply** is the everyday meaning (a reserve of fuel). "Odile's supply was closer to shyness" means nothing.
- **booking** is another real meaning (to reserve a seat). It fails the same way.
- **hostility** is the context word. Strangers *took* her manner for coldness, but the text says they were mistaken. An option that repeats a view the text corrects is a trap.
- **restraint** means holding back in speech or feeling. It fits "said little" and "closer to shyness". **Correct.**`
    },
    {
      id: 'wm1-q3',
      type: 'quiz' as const,
      question: `The committee that reviewed the bridge design was known for its caution. Its members would not even entertain the idea of a suspension span, which they considered untested on a river so prone to ice, and they returned the engineer's drawings unopened.

As used in the text, what does the word "entertain" most nearly mean?`,
      options: ['consider', 'amuse', 'host', 'enjoy'],
      correctAnswer: 0,
      explanation: `The members returned the drawings unopened, so they refused even to think about the idea: "consider". "Amuse" is the everyday meaning and "host" is another real meaning (to entertain guests), but an idea can be neither amused nor hosted. "Enjoy" is tied to entertainment in general and is not a meaning of the word.`
    },
    {
      id: 'wm1-q4',
      type: 'quiz' as const,
      question: `The difference between the two groups of seedlings was slight in the first week but grew more pronounced as the trial went on. By the sixth week, the plants raised under filtered light stood nearly twice as tall as the others, and a visitor could tell the two trays apart from the doorway.

As used in the text, what does the word "pronounced" most nearly mean?`,
      options: ['spoken', 'sudden', 'noticeable', 'declared'],
      correctAnswer: 2,
      explanation: `A difference that begins "slight" and ends up visible from the doorway has become easier to see: "noticeable". "Spoken" is the everyday meaning and "declared" is another real meaning (to pronounce a verdict), but a difference in height is neither said aloud nor announced. "Sudden" is a context word that the text contradicts, since the change built up over six weeks.`
    }
  ]
}
