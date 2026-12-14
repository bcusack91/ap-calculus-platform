export const actEngPacingPart2Data = {
  topicSlug: 'act-english-pacing-strategy-act',
  sections: [
    {
      id: 'eps2-nochange',
      type: 'text' as const,
      content: `# English Strategy & Pacing

**Part 2 of 3 — NO CHANGE and the Shortest Answer**

### NO CHANGE is an ordinary answer

Where NO CHANGE is offered, it is right about as often as any other choice: roughly one time in four or five. Students lose points in two opposite ways:

- **Never choosing it**, because "there must be something to fix."
- **Choosing it whenever the sentence sounds fine**, without testing it.

### The method

1. Scan the choices to see what is tested (Part 1).
2. Apply that one rule to the original.
3. If the original passes, and no other choice says the same thing in fewer words, choose NO CHANGE and move on. Do not hunt for a second problem that the choices never offer to fix.

### Worked example

> Neither the oars nor the anchor [was] in the boat when the storm ended.

Which choice is correct?

- NO CHANGE
- were
- are
- have been

**Reasoning.** The scan shows one singular verb and three plural ones, so this is agreement. With "neither ... nor," the verb agrees with the nearer subject. The nearer subject is "anchor," which is singular, so "was" is correct: **NO CHANGE**. Three choices are plural and "oars ... was" may feel odd, but the rule decides, not the count of choices and not the sound.

### When the original looks strange

Correct formal English can sound stiff: "Had the rain stopped earlier, the game would have gone on," or "the neighbor to whom the letter was addressed." Strange is not the same as wrong. Ask: **which rule does this break?** If you cannot name one, and each of the other choices breaks a rule you can name, keep the original.

### The trap

Changing a correct original because another choice is how you would say it out loud.`
    },
    {
      id: 'eps2-q1',
      type: 'quiz' as const,
      question: `The author to [whom] the prize was awarded had published only one short novel.

Which choice is correct?`,
      options: [`NO CHANGE`, `who`, `which`, `whose`],
      correctAnswer: 0,
      explanation: `"To whom" sounds formal, but ask which rule it breaks: none. The pronoun is the object of the preposition "to" (the prize was awarded to her or him), and "whom" is the object form for a person. "Who" is the subject form, "which" is for things, and "whose" shows ownership, so each of the others breaks a rule.`
    },
    {
      id: 'eps2-q2',
      type: 'quiz' as const,
      question: `Each of the violins in the display cases [were] made before 1800.

Which choice is correct?`,
      options: [`NO CHANGE`, `are`, `have been`, `was`],
      correctAnswer: 3,
      explanation: `The original sounds fine because "violins" and "cases" sit right before the verb, so test it instead of trusting it. The scan shows three plural verbs and one singular, and the subject is "Each," which is singular: "Each ... was made." "Were," "are" and "have been" all agree with "violins," which is only part of the phrase "of the violins."`
    },
    {
      id: 'eps2-shortest',
      type: 'text' as const,
      content: `### Shortest is often right

The ACT rewards saying a thing once. When the four choices **mean the same thing** and all are grammatical, choose the shortest. When "DELETE the bracketed portion" is offered, test it first: if the sentence still works and loses nothing, it is the answer.

### Worked example 1

> The two rivers [merge together and join] just north of the town.

Which choice is correct?

- NO CHANGE
- merge together
- join together as one
- merge

**Reasoning.** All four say the same thing. "Merge" already means "join together," so every extra word repeats it. The answer is **merge**.

### The limits: three checks

Run these before you take the shortest choice.

1. **Is it still a sentence?** Cutting words can leave a fragment or run two sentences together.
2. **Is the information the same?** A shorter choice that drops a fact, or turns it vague, is wrong.
3. **Does the stem set a goal?** If the question asks for the choice that does a particular job, length does not matter.

### Worked example 2

> The engineer [who designed] the bridge also planned the tunnel beneath the harbor.

Which choice is correct?

- NO CHANGE
- who was the one who designed
- which designed
- DELETE the bracketed portion

**Reasoning.** Test DELETE first: "The engineer the bridge also planned the tunnel" is no longer a sentence, so check 1 fails. "Who was the one who designed" means the same as the original in more words. "Which" is for things, not people. The original is the shortest choice that works: **NO CHANGE**.

### The trap

Treating "shortest" as a rule. It is a tiebreaker among choices that are all correct and all say the same thing. A short choice that breaks the sentence or loses a fact is just wrong.`
    },
    {
      id: 'eps2-q3',
      type: 'quiz' as const,
      question: `The street festival is held [annually each year] in the last week of August.

Which choice is correct?`,
      options: [`NO CHANGE`, `each year`, `every year annually`, `yearly on an annual basis`],
      correctAnswer: 1,
      explanation: `All four choices say that the festival happens once a year, so the shortest one that says it once is best: "each year." "Annually" means "each year," so the original states the idea twice. "Every year annually" and "yearly on an annual basis" repeat it in the same way with different words.`
    },
    {
      id: 'eps2-q4',
      type: 'quiz' as const,
      question: `The ferry was delayed for [hours, and as a result of this delay many] passengers missed their trains.

Which choice is correct?`,
      options: [`NO CHANGE`, `hours, many`, `hours, so many`, `hours many`],
      correctAnswer: 2,
      explanation: `The original is padded: "as a result of this delay" repeats "was delayed." The two shortest choices fail the sentence check, though. "Hours, many" joins two complete sentences with only a comma, and "hours many" joins them with nothing. "Hours, so many" keeps the cause-and-effect link in one word and is the shortest choice that is still a correct sentence.`
    },
  ],
}
