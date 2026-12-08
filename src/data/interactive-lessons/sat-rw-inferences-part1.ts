export const satRwInferencesPart1Data = {
  topicSlug: 'sat-inferences',
  sections: [
    {
      id: 'in1-intro',
      type: 'text' as const,
      content: `# Inferences

**Part 1 of 3 — The Smallest Step the Text Forces**

An inference question gives you a short text and asks what follows from it. Most end in a blank, with the stem "Which choice most logically completes the text?" Others ask what the text "most strongly suggests." Either way, the answer is not a guess or an opinion. It is the one statement that has to be true if the sentences in the text are true.`
    },
    {
      id: 'in1-method',
      type: 'text' as const,
      content: `### An inference is a small step

The right answer adds no new idea. It says what the facts in the text add up to, usually by joining two sentences. If an option needs something the text never said, it is wrong, however sensible it sounds.

### The method: restate, predict, reject

1. **Restate the evidence.** Say the facts of the text in your own words, in order.
2. **Predict.** Finish the thought yourself before you read the options.
3. **Reject extra assumptions.** Cross out every option that needs a fact the text does not supply.

### Worked example

> Obsidian, a volcanic glass, can be traced by its chemistry to the volcano that produced it. Archaeologist Dalia Reyes analyzed obsidian blades from a 6,000-year-old farming village and found that every blade matched a volcano some 300 kilometers away, although usable flint lay within a day's walk of the village. Reyes concludes that the villagers ______

**Which choice most logically completes the text?**

- preferred obsidian because it cut more cleanly than flint.
- obtained stone from distant places, by travel or by trade.
- had no knowledge of the flint deposits near their village.
- were the first people in the region to make stone blades.

### Why the answer is the small step

**Restate:** the blades came from far away, though other stone was close. **Predict:** the villagers got stone from far off. "Obtained stone from distant places" says only that. It is correct.

- "Cut more cleanly" gives a reason. The text gives none.
- "Had no knowledge" needs an assumption: people can know about flint and still want obsidian.
- "The first people" is about a subject the text never raises.`
    },
    {
      id: 'in1-q1',
      type: 'quiz' as const,
      question: "The seeds of a desert wildflower studied by botanist Farah Nouri sprout only after a single rainfall of at least 25 millimeters; lighter showers, however frequent, leave them dormant. Nouri found that the seedlings need about three weeks of moist soil to grow roots deep enough to survive, and that only heavy rains keep the soil moist for that long. The rainfall requirement, Nouri concludes, ______\n\nWhich choice most logically completes the text?",
      options: [
        "lets the seeds sprout sooner than those of rival desert plants.",
        "causes most of the wildflower's seeds to die before sprouting.",
        "keeps seeds from sprouting when seedlings would probably die.",
        "shows that the wildflower grows best where rainfall is light."
      ],
      correctAnswer: 2,
      explanation: "The text joins two facts: seeds wait for heavy rain, and only heavy rain keeps soil moist long enough for seedlings to live. Together they mean the requirement stops seeds from sprouting at a bad time. The option about rival plants brings in a comparison the text never makes, and the option about light rainfall reverses the finding that light showers leave the seeds dormant."
    },
    {
      id: 'in1-q2',
      type: 'quiz' as const,
      question: "Paintings from the workshop of the seventeenth-century painter Hendrik Vos all carry his signature, and collectors long assumed that he painted each one himself. Using infrared imaging, conservator Amina Diallo examined the preparatory drawings beneath twelve of the paintings and identified at least four distinct drawing styles, only one of which matches Vos's surviving sketches. Diallo's findings suggest that Vos's signature ______\n\nWhich choice most logically completes the text?",
      options: [
        "marked a painting as his workshop's product, not his work alone.",
        "was forged on most of the twelve paintings long after his death.",
        "appears only on the paintings that he drew and painted himself.",
        "was less prized by collectors than those of his assistants were."
      ],
      correctAnswer: 0,
      explanation: "Four drawing styles under signed paintings, with only one matching Vos, mean other hands worked on paintings that bear his name. So the signature cannot mean he made each painting by himself. Forgery is an extra assumption the text gives no evidence for, and the claim that the signature appears only on paintings he made himself is the collectors' old belief, which the drawings contradict."
    },
    {
      id: 'in1-suggest',
      type: 'text' as const,
      content: `### The second stem: "most strongly suggests"

Some items have no blank. They ask: "Based on the text, what does the text most strongly suggest about …?" The method is the same. The words after "about" tell you which facts to restate.

An inference can be only as strong as its evidence. Check each option's strongest word against the text.

| The text says | Too strong an option says |
|---|---|
| many pages, some villagers | all, every, none |
| may, tends to, often | always, never, proves |

### Worked example

> A copy of a cookbook printed in 1796 is held in a county archive. Many of its pages are stained with grease, and in the margins someone has written notes in ink: "less salt," "bake longer," "doubled for harvest supper." The pages for elaborate dishes that call for costly imported spices are clean and unmarked.

**Based on the text, what does the text most strongly suggest about the copy of the cookbook?**

- It was owned by a professional cook in a wealthy household.
- It was kept mostly for display and was seldom opened.
- It contained recipes that its author had tested poorly.
- It was used for everyday cooking, mainly of simpler dishes.

### Reading the evidence

**Restate:** stains and cooking notes on many pages; the costly recipes untouched. **Predict:** someone cooked from this book, but not the fancy dishes. "Everyday cooking, mainly of simpler dishes" joins both facts. It is correct.

- "Seldom opened" is **reversed**: the stains and notes show heavy use.
- "A professional cook in a wealthy household" needs an assumption the text never supplies.
- "Tested poorly" is too strong. The notes show a cook adapting recipes, not fixing errors.`
    },
    {
      id: 'in1-q3',
      type: 'quiz' as const,
      question: "In her English translation of a Quechua-language memoir, translator Mira Sandoval leaves about thirty words in the original language and explains each in a brief note. In her preface she writes that every one of these words names a farming practice or a family relationship, and that the nearest English terms \"would bring the wrong picture with them.\" Everywhere else in the book, she translates freely.\n\nBased on the text, what does the text most strongly suggest about Sandoval?",
      options: [
        "She thinks that readers ought to study Quechua before reading the memoir.",
        "She finds farming terms harder to translate than any other words.",
        "She tried to put as little of the memoir into English as she could.",
        "She believes some of the memoir's words lack an accurate English match."
      ],
      correctAnswer: 3,
      explanation: "Sandoval says the nearest English terms \"would bring the wrong picture,\" so she judges that those thirty words have no accurate English equivalent. The idea that readers should study Quechua is too strong: she supplies notes so that they need not. The option about translating as little as possible is reversed, because everywhere else she \"translates freely.\""
    },
    {
      id: 'in1-q4',
      type: 'quiz' as const,
      question: "Sociologist Kwame Mensah asked 600 adults how many hours they had volunteered in the past month. He then asked half of them to keep a daily diary of their activities during the following month. The diary keepers recorded, on average, about half as many volunteer hours as they had reported in the survey, although their jobs and other commitments were the same in both months.\n\nBased on the text, what does the text most strongly suggest about people's survey answers about volunteering?",
      options: [
        "They are more accurate than records that are kept daily.",
        "They may overstate how much time people actually give.",
        "They are falsified by people who have never volunteered.",
        "They vary with how busy people are at their jobs."
      ],
      correctAnswer: 1,
      explanation: "With commitments unchanged, the day-by-day record showed half the hours that the same people had reported from memory, so survey answers may run high. Calling the answers falsified by people who never volunteer is too strong: the diary keepers did volunteer, only less than they had said. The option about being busy at work is ruled out because jobs were the same in both months."
    },
  ]
}
