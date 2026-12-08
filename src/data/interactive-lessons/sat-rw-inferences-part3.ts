export const satRwInferencesPart3Data = {
  topicSlug: 'sat-inferences',
  sections: [
    {
      id: 'in3-families',
      type: 'text' as const,
      content: `# Inferences

**Part 3 of 3 — The Wrong-Answer Families**

### Four ways an option goes wrong

Every wrong option belongs to one of four families. Naming the family is the fastest way to reject it.

| Family | What it does |
|---|---|
| **Too strong** | Turns "some" or "may" into "all" or "proves" |
| **Reversed** | Says the opposite of the text, or restates the view the text rejects |
| **True but unsupported** | A sensible fact or reason that the text never gives |
| **Outside the text** | Is about a subject the text does not discuss |

### Worked example

> Chroniclers writing in the 1310s describe a famine that emptied granaries "in every town" of a northern kingdom. Historian Petra Lindqvist examined the market ledgers of Varnholm, a river port in that kingdom, and found that grain prices there barely moved during the famine years. The ledgers also record many more grain barges arriving from the south. Lindqvist argues that the chroniclers' account, while not invented, ______

**Which choice most logically completes the text?**

- exaggerates a famine that caused little hardship in any town.
- reflects harvests ruined by several unusually cold, wet summers.
- understates how badly the famine struck ports such as Varnholm.
- overstates how evenly the famine struck, since trade shielded a port.

### Naming each family

**Restate:** the chroniclers say every town suffered; one port with incoming barges kept steady prices. "While not invented" means Lindqvist accepts the famine. **Predict:** it was real but did not hit every town alike.

- "Overstates how evenly the famine struck" is correct. It corrects "every town" and nothing more.
- "Little hardship in any town" is **too strong**. One port's ledgers say nothing about the others.
- "Understates how badly the famine struck ports" is **reversed**. Varnholm fared better, not worse.
- "Cold, wet summers" is **true but unsupported**. Weather can ruin harvests, but the text names no cause.`
    },
    {
      id: 'in3-q1',
      type: 'quiz' as const,
      question: "Astronomers studying the atmosphere of a distant rocky planet have detected methane, a gas that on Earth is produced largely by living organisms. Volcanic activity can also release methane, but it releases carbon monoxide along with it. Planetary scientist Imani Brooks notes that the telescope used could not have detected carbon monoxide at the levels volcanoes would produce. For now, Brooks says, the methane ______\n\nWhich choice most logically completes the text?",
      options: [
        "shows that the planet's volcanoes emit no carbon monoxide.",
        "fits with life but cannot yet rule out a volcanic source.",
        "proves that organisms live somewhere on the planet's surface.",
        "is more plentiful there than it is in Earth's atmosphere."
      ],
      correctAnswer: 1,
      explanation: "Methane could come from life or from volcanoes, and the one gas that would point to volcanoes could not have been seen by this telescope. So the question stays open, which is what \"for now\" signals. Saying volcanoes emit no carbon monoxide misreads the text: the telescope could not have seen that gas, so its absence from the data shows nothing. \"Proves that organisms live\" is too strong for evidence with two possible sources."
    },
    {
      id: 'in3-q2',
      type: 'quiz' as const,
      question: "In 1908 a song collector wrote down ballads in two mountain valleys separated by a range that few travelers crossed. Two of the ballads, one from each valley, share nearly the same melody but have entirely different words. Musicologist Sorin Albu has since matched the melody to a hymn tune printed in 1820 in a songbook that churches throughout the region used. Albu argues that the shared melody ______\n\nWhich choice most logically completes the text?",
      options: [
        "shows that the two valleys were in closer contact than once believed.",
        "proves that both of the ballads were composed by the hymn's author.",
        "must be older than the hymn tune that the regional songbook printed.",
        "need not mean that singers in one valley learned it from the other."
      ],
      correctAnswer: 3,
      explanation: "A songbook used across the region gives each valley its own route to the melody, so the match does not require contact between them. The option about closer contact is the conclusion the songbook makes unnecessary. Saying the hymn's author composed both ballads is too strong, since the ballads have different words and only the tune is shared; nothing in the text dates the melody earlier than 1820."
    },
    {
      id: 'in3-literary',
      type: 'text' as const,
      content: `### Inferences in stories

In a literary text the evidence is what a character does and leaves unsaid. The narrator rarely names the feeling. You name it, and nothing more.

- **Restate the actions** in order, and look for a change.
- **Predict** the plainest feeling or situation those actions point to.
- **Reject** options that add a motive, a past event or a future plan the text never shows.

### Worked example

> The following text is from an original short story. Ansel has returned to his late aunt's house to sort her belongings.
>
> Ansel had allowed himself one afternoon for the job. He began with the bookshelves, stacking volumes into boxes without looking at their spines. Then a ferry ticket slipped from an atlas, dated the summer he turned nine, and he sat down on the floor. When the light failed he was still there, the atlas open across his knees, the boxes exactly as he had left them.

**Based on the text, what does the text most strongly suggest about Ansel?**

- He becomes absorbed in memories he had meant to work past.
- He decides to keep the house and all of his aunt's books.
- He regrets a quarrel that he had with his aunt years ago.
- He finishes the sorting sooner than he had planned to.

### From actions to inference

**Restate:** he plans a quick job and packs without looking; a childhood ticket falls out; hours later he has packed nothing more. **Predict:** the ticket stopped him, and he got lost in the past.

- "Absorbed in memories he had meant to work past" is correct. "Without looking at their spines" shows he meant not to linger.
- "Finishes sooner" is reversed: the boxes are "exactly as he had left them."
- "Decides to keep the house" is outside the text. No decision is shown.
- "Regrets a quarrel" adds a past event the text never shows.`
    },
    {
      id: 'in3-q3',
      type: 'quiz' as const,
      question: "The following text is from an original short story.\n\nTomas counted the coins in the till twice, though the shop had been empty all morning. His grandmother watched from her stool by the stove. \"Your grandfather counted three times,\" she said, \"and was wrong more often than you.\" Tomas wrote the total in the ledger and, for the first time that week, did not check it against yesterday's page.\n\nBased on the text, what does the text most strongly suggest about Tomas?",
      options: [
        "His grandmother's remark eases his worry about making an error.",
        "His count reveals a mistake in the total from the day before.",
        "His grandmother's watching makes him resent working in the shop.",
        "His plan is to leave the shop once the week has ended."
      ],
      correctAnswer: 0,
      explanation: "Tomas counts twice in an empty shop, which shows worry. After his grandmother's remark he skips a check he has made all week, which shows the worry easing. Nothing shows resentment; her remark is kind and he responds by relaxing. The mistake from the day before and the plan to leave are events the text never shows."
    },
    {
      id: 'in3-q4',
      type: 'quiz' as const,
      question: "The following text is from an original short story.\n\nThe letter offering her a place at the conservatory had come on Tuesday. Ines read it once, standing, then slid it beneath the sugar bowl and went back to the dough. At supper her brothers argued about the price of feed, and her mother asked twice whether she was unwell. \"Only tired,\" Ines said. Later, when the house was dark, she took the letter out and read it again by the stove, slowly, like a person memorizing a route.\n\nBased on the text, what does the text most strongly suggest about Ines?",
      options: [
        "She has made up her mind to refuse the place and stay on the farm.",
        "She believes that her family would forbid her to go if they found out.",
        "She is keeping the news to herself while she takes in its meaning.",
        "She has lost interest in the music that she once hoped to study."
      ],
      correctAnswer: 2,
      explanation: "Ines hides the letter, deflects her mother's question, and rereads the offer alone and slowly. Those actions show her holding the news privately and thinking it over. Refusing the place is a decision the text never shows, and \"like a person memorizing a route\" points toward going, not staying. Her family forbidding her is a motive the text does not supply, and rereading the letter so carefully is the opposite of lost interest."
    },
  ]
}
