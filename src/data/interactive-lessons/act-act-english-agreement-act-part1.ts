export const actEngAgreePart1Data = {
  topicSlug: 'act-english-agreement-act',
  sections: [
    {
      id: 'eag1-between',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement

**Part 1 of 3 — Finding the Subject**

A **singular subject** takes a singular verb (*the dog runs*). A **plural subject** takes a plural verb (*the dogs run*). The singular verb is the one ending in **-s**: *runs, is, has, was*. The ACT makes the subject hard to find.

### How to spot the question

If the answer choices are one verb in singular and plural forms (*is / are*, or *shows / show / have shown*), the question tests agreement. Stop judging by sound and find the subject.

### Words in the way

The ACT puts a phrase between the subject and the verb, so a noun of the wrong number sits next to the verb. **Cross out** these phrases:

- **Prepositional phrases:** *of the roses, in the boxes, at the fair*. The subject is never inside one.
- **Phrases between two commas or two dashes:** *, which opened in May,*
- **Add-on phrases:** *along with, as well as, together with*. These never make a subject plural. Only **and** does.

### Worked example

> The list of repairs needed in the school's three oldest buildings [have grown] every year.

Choices: NO CHANGE / are growing / has grown / were growing

1. Ask what has grown. Cross out *of repairs* and *needed in the school's three oldest buildings*.
2. What is left: *The list ... has grown.* **List** is singular, so the answer is **has grown**.

### The trap

*Buildings* sits next to the verb, so *have grown* sounds fine. **Your ear checks the nearest noun; the ACT checks the subject.** *The teacher, as well as her students, was surprised* sounds odd and is correct.`,
    },
    {
      id: 'eag1-q1',
      type: 'quiz' as const,
      question: `The sound of the trains passing behind the apartments [keep] Marta awake most nights.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `keeps`, `have kept`, `are keeping`],
      correctAnswer: 1,
      explanation: `Cross out "of the trains passing behind the apartments" and the subject is "sound," which is singular, so the verb is "keeps." "Keep," "have kept" and "are keeping" are all plural forms; they agree with "trains" or "apartments," nouns that sit inside the phrase in the way.`,
    },
    {
      id: 'eag1-q2',
      type: 'quiz' as const,
      question: `The mayor, along with four members of the city council, [were] at the opening of the new bridge.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `are`, `have been`, `was`],
      correctAnswer: 3,
      explanation: `"Along with four members of the city council" is an add-on phrase between commas, so it does not join the subject. The subject is "mayor," singular, and the verb is "was." "Were," "are" and "have been" are plural and treat "along with" as if it were "and."`,
    },
    {
      id: 'eag1-order',
      type: 'text' as const,
      content: `### When the subject comes after the verb

In two patterns the subject comes **after** the verb, and you have to look ahead:

- **There is / there are, here is / here are.** *There* is never the subject. *There **are** three reasons. There **is** one reason.*
- **A sentence that opens with a place phrase.** *On the shelf above the desks **sit** two globes.* Turn it around to check: *Two globes sit on the shelf.*

### Worked example

> Beside the old ferry landing [stands] two stone warehouses built in the 1880s.

Choices: NO CHANGE / stand / has stood / is standing

1. The sentence opens with a place phrase, so the subject is still to come.
2. Turn it around: *Two stone warehouses stand beside the old ferry landing.*
3. **Warehouses** is plural, so the answer is **stand**. *Landing* is inside the opening phrase; it is not the subject.

### Compound subjects

| Joined by | Verb | Example |
|---|---|---|
| **and** | plural | *The coach **and** the captain **agree**.* |
| **or, nor** (either...or, neither...nor) | matches the **nearer** subject | *Neither the players nor the coach **is** ready.* |

### Worked example

> Either the two lab assistants or the professor [unlock] the supply room each morning.

Choices: NO CHANGE / have unlocked / are unlocking / unlocks

The subjects are joined by *or*, so use the nearer one: **the professor**, singular. The answer is **unlocks**.

### The traps

- **"And" inside a long subject.** *The size of the crowd and the noise it made **were** a surprise.* Two things (size, noise) are joined by *and*, so the verb is plural.
- **"There's" with a plural.** People say *there's two ways*. Write *there are two ways*.`,
    },
    {
      id: 'eag1-q3',
      type: 'quiz' as const,
      question: `There [is] several reasons the garden club meets on Saturdays instead of Sundays.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `was`, `are`, `has been`],
      correctAnswer: 2,
      explanation: `"There" is never the subject; the subject comes after the verb and is "reasons," which is plural, so the verb is "are." "Is," "was" and "has been" are singular; they come from treating "There" as a singular subject.`,
    },
    {
      id: 'eag1-q4',
      type: 'quiz' as const,
      question: `Neither the violinists nor the conductor [expects] the rehearsal to end before nine.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `expect`, `are expecting`, `have expected`],
      correctAnswer: 0,
      explanation: `With "neither ... nor," the verb matches the nearer subject. The nearer subject is "conductor," singular, so "expects" is already correct. "Expect," "are expecting" and "have expected" are plural: they match "violinists," the farther subject, or treat "nor" as if it were "and."`,
    },
  ],
}
