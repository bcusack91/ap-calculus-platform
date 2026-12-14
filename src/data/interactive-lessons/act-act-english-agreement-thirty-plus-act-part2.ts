export const lessonData = {
  topicSlug: 'act-english-agreement-thirty-plus-act',
  sections: [
    {
      id: 'eagt2-indefinite',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement: 30+

**Part 2 of 3 — Indefinite Pronouns and Distant Antecedents**

Reminder: *each, one, either, neither* and the *-one, -body, -thing* words are singular; *both, few, many, several* are plural. Hard items bury that first word under an *of* phrase and a clause with a verb of its own.

### Pair every verb with its own subject

A long subject can hold a clause (*that the scouts have collected*) or an interrupter between commas (*, each of which is signed,*). The verb inside that clause is correct for its own subject and tells you nothing about the main verb. Find each clause, pair its verb with its subject, and set the pair aside. Then match the main verb to the first word of the sentence.

### Worked hard example

> One of the recipes that the cooking club's members have tested this season [call] for saffron.

Choices: NO CHANGE / calls / have called / are calling

1. Inside the clause, *members have tested* is a correct plural pair. Set it aside.
2. Cross out *of the recipes*. The main subject is **One**: singular.
3. The answer is **calls**.

The trap: the correct plural *have* inside the clause makes a plural main verb sound natural, and *recipes* and *members* both sit before the verb.

### The reverse case

The plural words work the same way in reverse. *Several of the paintings, each of which is signed, **hang** in the lobby.* The interrupter holds a singular pair (*each ... is*), but the main subject is *Several*, so the main verb is plural.

### The trap

Strong students notice that the noun next to the verb belongs to a clause, and then match the clause's subject instead of the sentence's. In these items the main subject is the first word of the sentence: go back to it every time.`,
    },
    {
      id: 'eagt2-q1',
      type: 'quiz' as const,
      question: `Neither of the routes that the hiking club's leaders have mapped for the spring trip [cross] a river.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `have crossed`, `crosses`, `are crossing`],
      correctAnswer: 2,
      explanation: `The main subject is "Neither," which is singular; "of the routes" is a phrase in the way, and "leaders have mapped" is a correct plural pair inside the clause. The main verb must be "crosses." "Cross," "have crossed" and "are crossing" are plural forms that agree with "routes" or "leaders" instead of the subject.`,
    },
    {
      id: 'eagt2-q2',
      type: 'quiz' as const,
      question: `Few of the town's original buildings, one of which still serves as the post office, [survives] in their first form.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `survive`, `has survived`, `is surviving`],
      correctAnswer: 1,
      explanation: `The main subject is "Few," which is always plural, so the verb is "survive"; the word "their" outside the brackets confirms a plural subject. The interrupter "one of which still serves as the post office" has its own correct singular pair and does not change the main subject. "Survives," "has survived" and "is surviving" are singular forms that agree with "one" or "town."`,
    },
    {
      id: 'eagt2-reference',
      type: 'text' as const,
      content: `### Antecedents a sentence away

Reminder: a pronoun matches the number of the noun it stands for, and a group word takes *it* and *its*. Hard items put the antecedent in the sentence before and fill the gap with nouns of the other number. When the bracket holds a pronoun and its verb, three steps settle it:

1. **Ask** who or what does the action in the bracket.
2. **Find** that noun, however far back it is.
3. **Fix** the pronoun to match the noun, then the verb to match the pronoun.

### Worked hard example

> Monarch butterflies spend the winter in a few mountain forests in central Mexico. In spring, once the air warms, [it begins] the long flight north, and their grandchildren finish the trip.

Choices: NO CHANGE / it begin / they begins / they begin

1. Who begins the flight? The butterflies.
2. *Butterflies* is in the first sentence, and it is plural.
3. Plural pronoun, plural verb: **they begin**.

*Spring* and *air* are singular and sit right before the bracket, which is what makes *it begins* sound fine. *It begin* and *they begins* each fix one word and break the other.

### Clues outside the brackets

A pronoun outside the brackets (*their grandchildren* above) is a strong clue, but only after you check that it refers to the same noun. In *The band played in the stadium that the college built for its teams*, the *its* belongs to *the college*, not to the band.

### The trap

Strong students match the bracket to the nearest pronoun outside it without asking what that pronoun stands for. Run all three steps, even when a clue seems to settle the question.`,
    },
    {
      id: 'eagt2-q3',
      type: 'quiz' as const,
      question: `The Harbor Street Choir has rehearsed in the same church basement for forty years. Next fall, however, [they move] into a new hall that the city built for its arts groups.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `it move`, `it moves`, `they moves`],
      correctAnswer: 2,
      explanation: `The one moving is the "Choir," a group word from the sentence before, so it is singular: "it moves." "They move" counts the singers one by one, and the "its" later in the sentence is no help because it belongs to "the city." "It move" and "they moves" each pair a pronoun with a verb of the wrong number.`,
    },
    {
      id: 'eagt2-q4',
      type: 'quiz' as const,
      question: `The bakery and the flower shop on Mill Street opened on the same day in 2009. Since then, [it has] shared a delivery van, a parking lot, and a loyal group of customers.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `it have`, `they has`, `they have`],
      correctAnswer: 3,
      explanation: `What has shared the van is "the bakery and the flower shop," two businesses joined by "and," so the pronoun and verb are plural: "they have." "It has" agrees with "Street" or "day," or with only one of the two businesses. "It have" and "they has" each pair a pronoun with a verb of the wrong number.`,
    },
  ],
}
