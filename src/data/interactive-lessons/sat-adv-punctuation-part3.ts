export const lessonData = {
  topicSlug: 'sat-punctuation-advanced',
  sections: [
    {
      id: 'punc-adv-p3-drill-intro',
      type: 'text' as const,
      content: `# Punctuation: Timed Drill

**Part 3 of 3 — Full Difficulty, Test Pace**

Four questions at full difficulty. Allow **45 to 60 seconds each**, and settle the structure before you think about meaning.

1. **Left of the blank:** complete clause or not? Ignore length and find the subject and verb.
2. **Right of the blank:** complete clause, noun phrase, list, or a verb with no subject?
3. **Pairs:** scan both ways for a comma, dash or semicolon that the blank has to match.`
    },
    {
      id: 'punc-adv-p3-q1',
      type: 'quiz' as const,
      question: `The genealogist needed three trips to the parish archive to learn who had written the unsigned letter ______ ship's cook who had enlisted under his brother's name.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `, a`,
        `; a`,
        `: a`,
        `. A`
      ],
      correctAnswer: 2,
      explanation: `A complete clause precedes the blank and leaves a question open (who wrote the letter), and the noun phrase that follows supplies the answer, which is the job of a colon. The semicolon and the period both need an independent clause on the right, but 'a ship's cook who had enlisted...' has no main verb. A comma would make the phrase rename the noun in front of it, turning the letter into a ship's cook.`
    },
    {
      id: 'punc-adv-p3-q2',
      type: 'quiz' as const,
      question: `The prototype passed every stress test in the ______ failed, however, within weeks of deployment in coastal air.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `laboratory, it`,
        `laboratory; it`,
        `laboratory it`,
        `laboratory: it`
      ],
      correctAnswer: 1,
      explanation: `Both sides of the blank are independent clauses, so the semicolon is the only offered mark that can join them. The postponed 'however' sits inside the second clause and joins nothing, so the comma creates a splice and no punctuation fuses the clauses. The colon fails on meaning: the second clause contradicts the first instead of explaining it.`
    },
    {
      id: 'punc-adv-p3-q3',
      type: 'quiz' as const,
      question: `Tucked into the ledger's final pages ______ receipt for the passage to Valparaiso and a pressed fern that no botanist has yet identified.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        `lay: a`,
        `lay, a`,
        `lay -- a`,
        `lay a`
      ],
      correctAnswer: 3,
      explanation: `The sentence is inverted: 'lay' is the verb and the two objects named after it form its subject, so nothing may come between them. A colon or a dash may introduce a list only after a complete clause, and 'Tucked into the ledger's final pages lay' stops in the middle of the thought. The comma cuts the verb off from its own subject.`
    },
    {
      id: 'punc-adv-p3-q4',
      type: 'quiz' as const,
      question: `The spices the recipe treats as essential ______ appear in the earliest surviving version of the dish.

Which choice completes the text so that it conforms to the conventions of Standard English?`,
      options: [
        ` -- saffron, sumac, and smoked paprika --`,
        `, saffron, sumac, and smoked paprika,`,
        `: saffron, sumac, and smoked paprika,`,
        ` (saffron, sumac, and smoked paprika,`
      ],
      correctAnswer: 0,
      explanation: `The interruption is a three-item list with commas of its own, and the sentence resumes with 'appear,' so it must be opened and closed with marks the inner commas cannot be confused with. Matched dashes do that. Commas on both sides would merge with the list's commas, a colon cannot be closed by a comma, and the parenthesis is never closed.`
    }
  ]
}
