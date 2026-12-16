export const lessonData = {
  topicSlug: 'act-english-commas-thirty-plus-act',
  sections: [
    {
      id: 'ecmt3-subjects',
      type: 'text' as const,
      content: `# Commas: 30+

**Part 3 of 3 — Hidden Subjects and Legal Comma Pairs**

Reminder: no single comma between a subject and its verb, or between a verb and its object. The hard items hide the subject or the object so the stray comma feels natural.

### Clause subjects that look like openers

A whole clause can be the subject: *What the team needed was rest. Whoever finishes first wins. How the fire started is unclear.* These clauses begin like openers (*what, whoever, how, why, whether*), but no new subject follows them. They **are** the subject.

**Test:** read the word right after the clause. If it starts a new subject (*the roads*, *we*), the clause was an opener and takes a comma. If it is a verb, the clause is the subject and takes none.

- Opener: *When the storm ended, the roads reopened.*
- Subject: *Why the roads closed was never explained.*

### Pairs inside long subjects

A long subject can hold its own pair: *both X and Y*, *neither X nor Y*, *between X and Y*. A pair takes no comma before its "and" or "nor," and the subject takes no comma at its end.

### Worked hard example

> How the ancient builders moved such heavy [stones, remains] a mystery to engineers.

- NO CHANGE
- stones remains,
- stones remains
- stones, remains,

**Step 1.** The verb is "remains." What remains a mystery? "How the ancient builders moved such heavy stones." That clause is the subject.

**Step 2.** The word after "stones" is a verb, not a new subject, so the clause is not an opener and no comma follows it.

**Step 3.** A comma after "remains" would split the verb from "a mystery." The answer is **stones remains**.

### The trap

A sentence that starts with *How* or *What* feels like it needs a comma once the first idea ends. Check what comes next before you pause.`,
    },
    {
      id: 'ecmt3-q1',
      type: 'quiz' as const,
      question: `Whatever the volunteers collect at the spring [festival goes] directly to the county animal shelter.

Which choice is correct?`,
      options: [`NO CHANGE`, `festival, goes`, `festival goes,`, `festival, goes,`],
      correctAnswer: 0,
      explanation: `The verb is "goes," and what goes to the shelter is "Whatever the volunteers collect at the spring festival," so that whole clause is the subject and no comma may separate it from its verb; the sentence is correct as written. The choices with a comma after "festival" treat the clause as an opener, but a verb, not a new subject, follows it. A comma after "goes" splits the verb from the words that complete it.`,
    },
    {
      id: 'ecmt3-q2',
      type: 'quiz' as const,
      question: `Neither the cost of the [repairs, nor the delay they caused,] worried the building's owners.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `repairs nor the delay they caused,`,
        `repairs, nor the delay they caused`,
        `repairs nor the delay they caused`,
      ],
      correctAnswer: 3,
      explanation: `The subject is the pair "Neither the cost of the repairs nor the delay they caused," and the verb is "worried." A "neither...nor" pair takes no comma before "nor," and no comma may follow "caused," because that splits the subject from its verb. The original makes both mistakes, and each one-comma choice keeps one of them.`,
    },
    {
      id: 'ecmt3-objects',
      type: 'text' as const,
      content: `### A comma pair may sit between a verb and its object

One comma between a verb and its object is wrong. **Two** commas around an interrupter in that spot are fine, because the lift-out test passes: *The coach decided, after watching the film, that the team needed new plays.* Lift out "after watching the film" and "The coach decided that the team needed new plays" is complete.

So in this setting the count is **zero or two, never one**, and the two must enclose exactly the words that can be lifted out.

### Two "that" clauses joined by "and"

*She noticed that the lights were off and that the door was open.* Both "that" clauses are objects of "noticed," so together they are a pair, and no comma goes before "and." The repeated "that" is the signal: it shows the second clause still depends on the verb. Compare *She noticed that the lights were off, and she called a neighbor*, where "and" starts a new clause with its own subject.

### Worked hard example

> The researchers reported that the river had warmed by two degrees [since 1990, and that] trout had moved upstream.

- NO CHANGE
- since 1990 and, that
- since 1990 and that
- since 1990; and that

**Step 1.** Reported what? "That the river had warmed" and "that trout had moved upstream." Both are objects of "reported."

**Step 2.** Two objects make a pair, so no comma goes before "and."

**Step 3.** A comma after "and" follows a conjunction, and a semicolon would need a complete sentence after it. The answer is **since 1990 and that**.

### The trap

Each "that" clause has its own subject and verb, so the comma feels like the comma before "and" in a compound sentence. It is not: the second "that" keeps the clause tied to "reported." Ask what the verb's object is, and if the answer is two "that" clauses, treat them as one pair.`,
    },
    {
      id: 'ecmt3-q3',
      type: 'quiz' as const,
      question: `The rider survey [showed, perhaps surprisingly that] most commuters prefer the earlier train.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `showed perhaps surprisingly, that`,
        `showed, perhaps surprisingly, that`,
        `showed perhaps, surprisingly, that`,
      ],
      correctAnswer: 2,
      explanation: `"Perhaps surprisingly" interrupts between the verb "showed" and its object, the "that" clause. Lift it out and "The rider survey showed that most commuters prefer the earlier train" is complete, so the interrupter takes a comma on each side. The original and "showed perhaps surprisingly, that" each supply only one comma, which splits the verb from its object, and "showed perhaps, surprisingly, that" cuts "perhaps" off from the word it describes.`,
    },
    {
      id: 'ecmt3-q4',
      type: 'quiz' as const,
      question: `The coach reminded the players that practice would start an hour [early, and that] anyone who arrived late would run extra laps.

Which choice is correct?`,
      options: [`NO CHANGE`, `early and that`, `early and, that`, `early; and that`],
      correctAnswer: 1,
      explanation: `The coach reminded the players of two things, "that practice would start an hour early" and "that anyone who arrived late would run extra laps," so the two "that" clauses are a pair of objects and take no comma before "and." The original treats them as two independent clauses, but the second "that" ties the clause to "reminded." A comma after "and" follows a conjunction, and a semicolon would need a complete sentence after it.`,
    },
  ],
}
