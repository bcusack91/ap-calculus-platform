export const lessonData = {
  topicSlug: 'act-english-punctuation-marks-thirty-plus-act',
  sections: [
    {
      id: 'epmt1-semicolons',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes: 30+

**Part 1 of 3 — Semicolons and Colons Under Pressure**

Reminder: a semicolon needs a complete sentence on each side; a colon needs a complete sentence before it. The hard items hide which situation you are in.

### Twist 1: the adverb that joins nothing

*However, therefore, instead, meanwhile* and *nevertheless* take a semicolon only when they sit **between** two complete sentences. Hard items place them **inside** the second sentence, often after a semicolon that has already done the joining. Cover the adverb and count the sentences around it.

**Worked hard example**

> The museum closed its east wing for repairs; the sculptures there were [moved, instead, to] the main hall.

Choices: NO CHANGE / moved; instead, to / moved instead; to / moved. Instead, to

- Cover *instead*: *the sculptures there were moved to the main hall.* One sentence.
- An interrupter inside one sentence takes a comma on each side, so the answer is **NO CHANGE**.
- A semicolon or period after *moved* leaves *to the main hall* stranded. The first semicolon already joined the two sentences.

**The trap:** seeing *instead* and reaching for a semicolon by reflex. The word only tells you to test; it never decides.

### Twist 2: lists whose items contain commas

When list items already contain commas (a town and its state, a name and a role), semicolons separate the items. Two rules:

- The semicolon goes **between items only**, never inside one. *Rosa Diaz, a chemist; Ken Ito, a pilot; and Ava Lund, a judge.*
- The final *and* stays, with a semicolon before it.

To check, read each chunk between semicolons: each must be one whole item.

**The trap:** putting a semicolon after every comma. That splits a town from its state.`,
    },
    {
      id: 'epmt1-q1',
      type: 'quiz' as const,
      question: `The bakery sold out of rye bread by nine; its owner [decided; therefore, to] bake a second batch before noon.

Which choice is correct?`,
      options: [`NO CHANGE`, `decided, therefore, to`, `decided therefore; to`, `decided. Therefore, to`],
      correctAnswer: 1,
      explanation: `Cover "therefore" and one sentence remains: "its owner decided to bake a second batch before noon." The word interrupts that sentence, so it takes a comma on each side. The original semicolon and the period both leave "to bake a second batch" standing alone, and the semicolon after "therefore" makes the same error one word later.`,
    },
    {
      id: 'epmt1-q2',
      type: 'quiz' as const,
      question: `The first three legs of the relay were run by Ana Silva, a [sophomore, Ben Ortiz, a junior, and] Cal Reyes, a senior.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `sophomore; Ben Ortiz; a junior; and`,
        `sophomore; Ben Ortiz, a junior; and`,
        `sophomore: Ben Ortiz, a junior, and`,
      ],
      correctAnswer: 2,
      explanation: `Each runner comes with a role that is set off by a comma, so semicolons must separate the runners: Ana Silva, a sophomore; Ben Ortiz, a junior; and Cal Reyes, a senior. Commas alone make the list look like six runners, and a semicolon after "Ben Ortiz" splits a name from its role. A colon cannot break into the middle of a list.`,
    },
    {
      id: 'epmt1-colons',
      type: 'text' as const,
      content: `### Twist 3: a full sentence after a colon

A colon may introduce a complete sentence when that sentence explains or spells out the one before it. Hard items hide this by making the explanation long, so it looks like a new idea. The test is the same: is the left side complete, and does the right side say what the left side promised (*one reason, a single rule, the problem*)?

**Worked hard example**

> The ranger gave the hikers one [warning, the] bridge over the gorge had been closed since May.

Choices: NO CHANGE / warning the / warning; because the / warning: the

- Left side: *The ranger gave the hikers one warning.* Complete, and it promises a warning.
- Right side: a complete sentence that states the warning. A colon fits: **warning: the**.
- The comma creates a comma splice, no mark runs the sentences together, and *because the bridge had been closed since May* cannot stand alone after a semicolon.

### Twist 4: phrases that cannot be split

Some pairs of words form one unit, and no semicolon, colon or comma goes inside them:

- *not X but Y*: *The prize was not a trophy but a scholarship.*
- *so ... that* and *such ... that*: *The fog was so thick that the ferry stayed in port.*
- *both X and Y*, *either X or Y*, *more X than Y*

**The trap:** the second half starts with a word (*but, that*) that often begins a new clause, so strong students add a mark before it. Read the whole unit. If removing the mark gives one smooth sentence, the mark was never needed.

A quick check: when three choices offer different marks and one offers none, test the no-mark choice first. If the sentence reads as one smooth unit, every mark is wrong.`,
    },
    {
      id: 'epmt1-q3',
      type: 'quiz' as const,
      question: `The council's vote came down to a single [fact, the] old pool would cost more to repair than a new one would cost to build.

Which choice is correct?`,
      options: [`NO CHANGE`, `fact the`, `fact; because the`, `fact: the`],
      correctAnswer: 3,
      explanation: `"The council's vote came down to a single fact" is complete and promises a fact, and the sentence after the mark states it, so a colon is correct. The comma joins two complete sentences, which is a comma splice, and no mark runs them together. After a semicolon, the "because" clause cannot stand alone.`,
    },
    {
      id: 'epmt1-q4',
      type: 'quiz' as const,
      question: `The fog over the harbor that morning was so [thick that] the ferry captain refused to leave the dock until noon.

Which choice is correct?`,
      options: [`NO CHANGE`, `thick, that`, `thick; that`, `thick: that`],
      correctAnswer: 0,
      explanation: `"So thick that" is one unit: the "that" clause completes "so," so no mark goes inside it and the sentence is correct as written. The comma splits the unit because "that" looks like the start of a new clause. The semicolon and the colon each need a complete sentence before them, and "The fog over the harbor that morning was so thick" is cut off before its own result.`,
    },
  ],
}
