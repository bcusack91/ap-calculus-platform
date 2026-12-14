export const lessonData = {
  topicSlug: 'act-english-punctuation-marks-thirty-plus-act',
  sections: [
    {
      id: 'epmt3-pairs',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes: 30+

**Part 3 of 3 — Dash Pairs, Parentheses and Hard End Marks**

Reminder: an aside in mid-sentence is fenced by two matching marks, and lifting it out must leave a complete sentence. The hard items fill the aside with commas or attach other punctuation to it.

### Twist 1: commas inside a dash pair

When the aside is a list or contains its own commas, commas cannot fence it, so a dash pair or a parenthesis pair does. The closing mark must still match the opening one, even though the last list item seems to invite a comma.

**Worked hard example**

> The expedition's supplies — rope, lanterns, and enough flour for a [winter, were] loaded onto a single sled.

Choices: NO CHANGE / winter were / winter; were / winter — were

- Find the opener: a dash after *supplies*.
- Lift out the list: *The expedition's supplies were loaded onto a single sled.* Complete, so the aside ends after *winter*.
- A dash opened it, so a dash closes it: **winter — were**.

**The trap:** the comma after *lanterns* makes a comma after *winter* look like the next list comma. It is not; it would leave the dash unclosed.

### Twist 2: punctuation after the closing parenthesis

A parenthesis pair is invisible to the rest of the sentence. After the closing parenthesis, put exactly the mark the sentence would need if the aside were gone.

- After an opening clause, that is a comma: *When the storm reached the coast (two days later than forecast), the ferries had already stopped.* Remove the aside and the comma after *coast* is still needed.
- Between a subject and its verb, that is nothing: *The new library (built on the old rail yard) opens in May.*

**The trap:** assuming the closing parenthesis does the comma's job. It only closes the aside.`,
    },
    {
      id: 'epmt3-q1',
      type: 'quiz' as const,
      question: `Every ingredient in the soup — the beans, the squash, and the dried [peppers, came] from the school's own garden.

Which choice is correct?`,
      options: [`NO CHANGE`, `peppers came`, `peppers; came`, `peppers — came`],
      correctAnswer: 3,
      explanation: `A dash after "soup" opens the list, so a dash must close it after "peppers." Lifting out the list leaves "Every ingredient in the soup came from the school's own garden." The comma continues the list's pattern but leaves the dash without a partner, no mark leaves it unclosed as well, and the semicolon leaves "came from the school's own garden" standing alone.`,
    },
    {
      id: 'epmt3-q2',
      type: 'quiz' as const,
      question: `The longest bridge in the state (it spans nearly four [miles), opened] to traffic in 1957.

Which choice is correct?`,
      options: [`NO CHANGE`, `miles) opened`, `miles, opened`, `miles) — opened`],
      correctAnswer: 1,
      explanation: `The parenthesis after "state" must close after "miles," and without the aside the sentence reads "The longest bridge in the state opened to traffic in 1957," with no mark between subject and verb. The comma after the closing parenthesis treats the parenthesis as if a comma were needed there anyway. A comma alone leaves the parenthesis unclosed, and a dash after it splits the subject from its verb.`,
    },
    {
      id: 'epmt3-questions',
      type: 'text' as const,
      content: `### Twist 3: a direct question behind an interrupter

A direct question asks the reader something, and its verb comes before its subject (*could the town, did anyone, has the river*). Hard items push that word order apart with an interrupter such as *the mayor asked* or *the captain wondered*, so the sentence feels like a report. Lift out the interrupter and read what is left.

**Worked hard example**

> How, the mayor asked the crowd, could the town afford a second [bridge.]

Choices: NO CHANGE / bridge?" / bridge". / bridge?

- Lift out *the mayor asked the crowd*: *How could the town afford a second bridge.*
- The verb *could* comes before the subject *the town*: question order, so the sentence ends with a question mark.
- No quotation mark opens anywhere, so a closing one has no partner. The answer is **bridge?**

**The trap:** *the mayor asked* sounds like a reported question, which ends with a period. A reported question uses statement order (*how the town could afford*). Word order decides, not the word *asked*.

### Twist 4: a question inside a question

When a sentence contains a reported question, the end mark belongs to the **main** clause:

- *The board never asked why the well was sealed.* The main clause tells, so a period.
- *Did the board ever ask why the well was sealed?* The main clause asks (*Did* before *the board*), so a question mark, even though the reported part has statement order.

With quotation marks, a question mark goes inside the closing mark only when the quoted words are themselves the question: *She asked, "Is the gate open?"*

**The trap:** judging by the last clause instead of the first. Find the main subject and verb at the start of the sentence and check their order.`,
    },
    {
      id: 'epmt3-q3',
      type: 'quiz' as const,
      question: `Could the old ferry, the captain wondered as the waves grew taller, survive one more winter on the open [sound.]

Which choice is correct?`,
      options: [`NO CHANGE`, `sound?"`, `sound?`, `sound".`],
      correctAnswer: 2,
      explanation: `Lift out the interrupter and the sentence reads "Could the old ferry survive one more winter on the open sound," with "Could" before the subject: a direct question, which ends with a question mark. The period comes from treating "the captain wondered" as a reported question. No quotation mark opens in the sentence, so both choices with a closing quotation mark have no partner.`,
    },
    {
      id: 'epmt3-q4',
      type: 'quiz' as const,
      question: `Has anyone on the committee asked the builders how long the new roof is expected to [last?]

Which choice is correct?`,
      options: [`NO CHANGE`, `last.`, `last?"`, `last".`],
      correctAnswer: 0,
      explanation: `The main clause asks directly, with "Has" before the subject "anyone," so the whole sentence ends with a question mark, as written. The period comes from judging by the reported question at the end ("how long the roof is expected to last"), which has statement order. Nothing is quoted, so the two choices with a closing quotation mark have no opening partner.`,
    },
  ],
}
