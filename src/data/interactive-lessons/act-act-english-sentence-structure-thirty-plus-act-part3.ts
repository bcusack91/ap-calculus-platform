export const lessonData = {
  topicSlug: 'act-english-sentence-structure-thirty-plus-act',
  sections: [
    {
      id: 'esst3-logic',
      type: 'text' as const,
      content: `# Sentence Structure: 30+

**Part 3 of 3 — Choosing the Connector by Logic**

Reminder: when the options swap connecting words and keep the punctuation, the question is about meaning, not grammar.

### Name the relationship before reading the options

Say in your own words how the two halves connect, then match:

| Relationship | Connectors |
|---|---|
| cause | because, since, for |
| result | so, therefore |
| contrast | although, but, yet, whereas |
| condition | if, unless (means "if not") |
| purpose | so that |
| time limit | until, before, once |

Easy items stop at cause versus contrast. Hard items use the rest of the table, where two connectors can both sound right.

### Worked hard example

> The ferry to the outer island will not sail [because] at least twelve passengers have booked seats by noon.

- NO CHANGE
- unless
- although
- so that

The ferry sails only if enough people book: that is a **condition**, and *will not ... unless* means "only if." *Because* says the bookings cause the cancellation, the reverse of the meaning. *Although* signals a contrast with nothing to contrast. *So that* makes twelve bookings the goal of not sailing. The answer is **unless**.

### The trap

Strong students test grammar, see that every option is a legal connector, and pick the one that sounds smoothest. All four options above are grammatical; only the meaning decides. Plug your choice back in and paraphrase the whole sentence in plain words. If the paraphrase says something the writer would not mean, the connector is wrong.`,
    },
    {
      id: 'esst3-q1',
      type: 'quiz' as const,
      question: `The museum keeps its tapestry gallery dimly lit [because] strong light does not fade the fragile plant dyes.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `even though`, `so that`, `until`],
      correctAnswer: 2,
      explanation: `Keeping the light dim is done to protect the dyes, a purpose, and "so that" introduces a purpose. "Because" would make the dyes' safety the cause of the dim lighting, which reverses the relationship. "Even though" signals a contrast the sentence does not contain, and "until" sets a time limit that makes no sense here.`,
    },
    {
      id: 'esst3-q2',
      type: 'quiz' as const,
      question: `A potter never puts a newly shaped piece into the kiln [because] it has dried for several days. Water trapped in damp clay turns to steam in the heat and can crack the piece.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `although`, `once`, `until`],
      correctAnswer: 3,
      explanation: `The piece stays out of the kiln up to the point it has dried, a time limit, and "until" marks the moment a state ends. "Because" would make the drying the reason the piece is kept out, the opposite of what the second sentence says. "Once" would keep the piece out after it dries, and "although" signals a contrast between facts that do not conflict.`,
    },
    {
      id: 'esst3-context',
      type: 'text' as const,
      content: `### Let the surrounding sentences decide

Some connector items cannot be answered from the bracketed sentence alone. The sentence before or after states the writer's point, and that point fixes the relationship. Read it first.

### Cause or contrast?

The same pair of facts can look like either until context settles it. *The new model cost twice as much as the old one, ___ its battery lasted three days.* A higher price does not cause a longer battery life, so *so* fails. A drawback set against a benefit is a contrast: *but*.

### One connector per join

*Although* and *but* do the same job. *Although the tickets sold out, but the show was canceled* uses two connectors and leaves no clause that can stand alone. Keep one: *Although the tickets sold out, the show was canceled.*

### Worked hard example

> Early lighthouse keepers trimmed their lamp wicks every few hours through the night. An untrimmed wick burned with a smoky, dim flame, [but] a ship offshore could miss the light entirely.

- NO CHANGE
- so
- yet
- although

The first sentence says keepers worked all night to trim wicks, which only makes sense if a bad wick caused real danger. So the dim flame is the cause and the missed light is the result: **so**. *But* and *yet* signal a surprise, as if a dim flame should have made the light easier to see. *Although* signals the same false contrast.

### The trap

Strong students read the bracketed sentence alone and accept a connector that is grammatical and sounds natural. Before choosing, ask what the paragraph is trying to show, then check that your connector supports that point rather than fighting it.`,
    },
    {
      id: 'esst3-q3',
      type: 'quiz' as const,
      question: `Builders in the valley chose stone for nearly every bridge they put up in the 1800s. A stone arch cost three times as much as a timber span, [so] it could carry loaded wagons for a century without repair.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `or`, `and so`, `but`],
      correctAnswer: 3,
      explanation: `The higher cost is a drawback and the century of service is a benefit that outweighs it, which explains the builders' choice, so the clauses need a contrast word: "but." "So" and "and so" would make the stone's durability a result of its price. "Or" presents the two facts as alternatives, though both are true of every stone arch.`,
    },
    {
      id: 'esst3-q4',
      type: 'quiz' as const,
      question: `Most cactus species open their pores only at night. The desert air after dark is cool and comparatively humid, [but] a plant loses far less water through open pores than it would in the midday heat.

Which choice most logically connects the two parts of the sentence?`,
      options: [`NO CHANGE`, `so`, `yet`, `although`],
      correctAnswer: 1,
      explanation: `Cool, humid air is the reason less water escapes, and the first sentence shows that this saving is why cacti open their pores at night, so the second half is a result: "so." "But" and "yet" signal contrast, as if cool, humid air should have made the plant lose more water. "Although" sets up the same false contrast.`,
    },
  ],
}
