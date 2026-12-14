export const lessonData = {
  topicSlug: 'act-english-agreement-thirty-plus-act',
  sections: [
    {
      id: 'eagt3-case',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement: 30+

**Part 3 of 3 — Hard Who/Whom, Unclear Pronouns and Consistent Person**

Reminder: *who* works like *he* or *they*, and *whom* works like *him* or *them*. A verb right after the pronoun usually means *who*; a subject and verb right after it usually mean *whom*. Hard items break that quick rule in three ways.

### Three hard patterns

- **A long subject inside the clause.** *The architect [whom] the city's board of directors chose to design the library.* A whole phrase comes before the clause's verb. Rebuild the clause: *the board chose them*, so **whom**.
- **An inserted clause.** *X says, X believes, X thinks* can sit right after the pronoun. Lift it out and test what is left.
- **After a preposition.** *Many of whom, two of whom, to whom*: always **whom**. The tempting choice *them* fails for a different reason: *many of them had...* is a complete sentence, and a comma alone cannot join it to the one before.

### Worked hard example

> The firefighter [whom] neighbors say carried two children out of the burning house will receive a medal.

Choices: NO CHANGE / who / whose / which

1. *Neighbors say* is inserted. Lift it out: *the firefighter [...] carried two children out*.
2. The pronoun is the subject of *carried*: *they carried* works, *them carried* fails.
3. The answer is **who**.

### The trap

*Neighbors say* puts a subject and a verb right after the pronoun, which is exactly the signal for *whom*. Before trusting that signal, check whether the clause still makes sense without the inserted words. If it does, the pronoun belongs to the verb that follows them.`,
    },
    {
      id: 'eagt3-q1',
      type: 'quiz' as const,
      question: `The research ship carried eleven scientists, two of [them] were studying the songs of humpback whales.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `who`, `which`, `whom`],
      correctAnswer: 3,
      explanation: `The pronoun follows the preposition "of," so it takes the object form "whom." "Them" is also an object form, but "two of them were studying the songs of humpback whales" is a complete sentence, and a comma alone cannot join it to the first. "Who" is the subject form, and "which" refers to things, not scientists.`,
    },
    {
      id: 'eagt3-q2',
      type: 'quiz' as const,
      question: `The pianist [whom] the festival's panel of judges selected to close the program has performed on four continents.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `who`, `whose`, `which`],
      correctAnswer: 0,
      explanation: `Inside the clause, the subject is "panel" and its verb is "selected"; the pianist is the one selected ("the panel selected them"), so the object form "whom" is already correct. "Who" tempts a student who links the pronoun to "close the program," but "to close" has no subject of its own. "Whose" shows possession, and "which" refers to things.`,
    },
    {
      id: 'eagt3-reference',
      type: 'text' as const,
      content: `### Two people, one pronoun

When two people are named and a *she*, *he* or *they* could point to either, the pronoun is ambiguous, and the fix is a name. Hard items offer **both** names. Only one fits the logic of the action, so ask who could sensibly do it: who borrowed, who paid, who was thanked.

### Worked hard example

> Omar hired his neighbor Felix to repaint the fence. When the job was done, [he] handed over ninety dollars and a jar of honey as thanks.

Choices: NO CHANGE / Felix / they / Omar

1. Two men are named, so *he* is ambiguous.
2. Who pays for a finished job? The person who hired the painter.
3. The answer is **Omar**. *Felix* is clear but names the wrong person, the one who did the work. *They* is no clearer than *he*.

### One stays one

A passage that uses **one** keeps *one* and *one's*; it never switches to *they* or *you*. A passage about *students* or *drivers* keeps *they*. A passage that speaks to *you* keeps *you*. Hard items put the deciding pronoun outside the brackets, sometimes a sentence away, and offer a third-person choice of the wrong number, such as *they* in a passage about *one*.

> One should check the tide table before crossing to the island, since [you] can be stranded there for hours.

The passage uses *one*, so the answer is **one**. *They* is third person but plural, and it has no noun to stand for.

### The trap

Do not settle for the first clear choice. A name can be clear and still be the wrong person, and *they* can be third person and still be the wrong number.`,
    },
    {
      id: 'eagt3-q3',
      type: 'quiz' as const,
      question: `Dr. Okafor asked her former student Dana Ruiz to review the draft of a new chemistry textbook. A week later, [she] mailed back every chapter, covered in careful notes.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `Dana Ruiz`, `they`, `Dr. Okafor`],
      correctAnswer: 1,
      explanation: `Two women are named, so "she" could mean either, and a name is needed. The reviewer mails back the chapters with notes, and the reviewer is Dana Ruiz. "Dr. Okafor" is clear but names the person who asked for the review, and "they" is no clearer than "she."`,
    },
    {
      id: 'eagt3-q4',
      type: 'quiz' as const,
      question: `When one first learns to sail, the wind seems to shift without warning. With practice, however, [you learn] to read the ripples on the water, and one's turns become smoother.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `they learn`, `one learns`, `we learn`],
      correctAnswer: 2,
      explanation: `The passage uses "one" in the first sentence and "one's" later in this one, so the bracket must be "one learns." "You learn" and "we learn" shift to second and first person. "They learn" is third person but plural, and it has no plural noun to stand for.`,
    },
  ],
}
