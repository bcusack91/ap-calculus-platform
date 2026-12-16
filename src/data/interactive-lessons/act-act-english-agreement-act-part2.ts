export const actEngAgreePart2Data = {
  topicSlug: 'act-english-agreement-act',
  sections: [
    {
      id: 'eag2-special',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement

**Part 2 of 3 — Group Words, Indefinite Pronouns and Pronoun Agreement**

### Collective nouns

A **collective noun** names one group of many members: *team, family, committee, audience, band, company, jury, staff*. On the ACT a collective noun is **singular**: *The team **practices** daily.*

### Indefinite pronouns

| Always singular | Always plural |
|---|---|
| each, either, neither, one | both, few, many, several |
| everyone, everybody, everything | |
| anyone, someone, no one, nobody | |

Words ending in **-one, -body, -thing** are singular, and so is **each**. These words often come with an *of* phrase. Cross it out, as with any phrase between subject and verb: *Each (of the players) **has** a locker. One (of the windows) **was** open.*

### Worked example

> Neither of the two bridges that cross the river [are] open to trucks.

Choices: NO CHANGE / were / have been / is

1. Cross out *of the two bridges* and the clause *that cross the river*. The subject is **Neither**.
2. *Neither* means "not one and not the other," so it is singular. The answer is **is**.

Compare: *Neither **of** the bridges* is always singular. In *Neither the bridge **nor** the roads*, the nearer noun decides.

### Checking by substitution

- For *each, either, neither*: add the word *one*. *Each one **has**. Neither one **is**.*
- For a collective noun: swap in *it*. *The jury (it) **has** reached a verdict.*

### The trap

*Everyone* and *each* feel like "all of them," and the ACT puts a plural noun right before the verb: *Each of the dancers have*. Go back to the first word of the subject.`,
    },
    {
      id: 'eag2-q1',
      type: 'quiz' as const,
      question: `Each of the paintings in the two upstairs galleries [have] a small brass label.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `have had`, `has`, `are having`],
      correctAnswer: 2,
      explanation: `Cross out "of the paintings in the two upstairs galleries" and the subject is "Each," which is always singular: "Each one has." "Have," "have had" and "are having" are plural forms that agree with "paintings" or "galleries," nouns inside the phrases in the way.`,
    },
    {
      id: 'eag2-q2',
      type: 'quiz' as const,
      question: `The jury [have been] meeting behind closed doors since Tuesday morning.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `were`, `are`, `has been`],
      correctAnswer: 3,
      explanation: `"Jury" is a collective noun: one group, so it is singular on the ACT. Swap in "it": "it has been meeting." "Have been," "were" and "are" are plural forms that count the jurors one by one instead of treating the jury as a single unit.`,
    },
    {
      id: 'eag2-pronoun',
      type: 'text' as const,
      content: `### A pronoun must match its antecedent

The **antecedent** is the noun a pronoun stands for. A singular noun needs a singular pronoun, and a plural noun needs a plural one.

| Antecedent | Pronouns |
|---|---|
| one thing, animal or group (*the city, the company, the team*) | it, its, itself |
| more than one (*the cities, the players*) | they, them, their, themselves |

### How to spot the question

The choices swap pronouns: *its / their / our*, or *it / they / them*. Put your finger on the exact noun the pronoun stands for, then match its number. Expect a plural noun between a singular antecedent and its pronoun.

### Worked example

> The museum, which holds more than nine thousand paintings, will close [their] east wing for repairs.

Choices: NO CHANGE / its / those / our

1. Whose east wing? The **museum's**. *Paintings* is closer, but paintings have no east wing.
2. *Museum* is one thing, so the pronoun is **its**.

### A pronoun and a verb together

When the bracket holds a pronoun **and** its verb, both must match the antecedent.

> The new buses are quieter than the old ones, and [it uses] far less fuel.

Choices: NO CHANGE / it use / they uses / they use

*Buses* is plural: **they use**. The choices *it use* and *they uses* each fix one word and break the other. Check the pronoun first, then the verb.

### The traps

- **Collective nouns take it and its.** *The band released **its** first album*, not *their*.
- **Each and every stay singular.** *Each of the houses has **its** own well.*
- **Far-away antecedents.** The noun may be in the sentence before. Pronouns outside the brackets are clues: if the sentence later says *its roots*, the bracket needs *it*.`,
    },
    {
      id: 'eag2-q3',
      type: 'quiz' as const,
      question: `The company announced that [they] will move the main office to Denver next year.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `it`, `we`, `these`],
      correctAnswer: 1,
      explanation: `The antecedent is "company," a collective noun and one thing, so the pronoun is the singular "it." "They" and "these" are plural, the usual slip with a group word. "We" shifts to first person, though the sentence is about the company, not the writer.`,
    },
    {
      id: 'eag2-q4',
      type: 'quiz' as const,
      question: `Sea otters wrap themselves in kelp before sleeping so that [it does] not drift away on the tide.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `it do`, `they does`, `they do`],
      correctAnswer: 3,
      explanation: `The ones that might drift away are the "otters," plural (the word "themselves" confirms it), so both words must be plural: "they do." "It does" matches "kelp," the nearer noun, but the kelp is what holds the otters in place. "It do" and "they does" each pair a pronoun with a verb of the wrong number.`,
    },
  ],
}
