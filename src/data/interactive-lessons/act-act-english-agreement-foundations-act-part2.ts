export const lessonData = {
  topicSlug: 'act-english-agreement-foundations-act',
  sections: [
    {
      id: 'eagf2-teach',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement: Foundations

**Part 2 of 2 — Matching Pronouns**

A **pronoun** is a short word that stands in for a noun: *it, they, he, she, me, who, you*. The noun it stands for is called the **antecedent**. In *Sam lost his hat*, the pronoun *his* stands for *Sam*.

### Rule 1: match one or more than one

- One thing, animal or group: **it, its**. *The tree lost **its** leaves.*
- More than one: **they, them, their**. *The trees lost **their** leaves.*

*His* and *her* are for people only. A store, a tree or a team is **it**.

**Worked example.** *The museum opens [their] doors at nine.*

**Step 1.** Whose doors? The museum's.

**Step 2.** *Museum* names one building, so it is singular.

**Step 3.** The answer is **its**. *Doors* is plural, but the doors are not the antecedent.

### Rule 2: subject form or object form

Some pronouns change form with their job in the sentence.

| Subject form (does the action) | Object form (receives it, or comes after *to, for, with*) |
|---|---|
| I, he, she, we, they | me, him, her, us, them |

### The drop test

When a pronoun is paired with another person, cover the other person and the word *and*. Then read what is left.

**Worked example.** *Mom drove Kai and [I] to practice.*

**Step 1.** Cover *Kai and*: *Mom drove [I] to practice.*

**Step 2.** *Mom drove I* sounds wrong. *Mom drove me* sounds right.

**Step 3.** The answer is **me**. The same test fixes subjects: *Him and Kai won* becomes *Him won*, which fails, so write *He and Kai won*.

### Rule 3: who is for people

Use **who** for a person and **which** or **that** for a thing. *The boy **who** sings. The song **that** he sings.* In *The man [which] fixed our sink*, a man is a person and a verb (*fixed*) comes next, so the answer is **who**.

### Rule 4: keep the same person

Pick one way of speaking and stay with it. If a sentence begins with **you**, it keeps using **you**. Do not switch to *one* or *they* halfway through. Look at the pronouns outside the brackets and match them.

### The beginner's trap

*Myself* and *I* sound polite, so beginners choose them to be safe. *Myself* only works when *I* did something to *me*: *I hurt myself*. It never replaces *I* or *me*. Use the drop test every time.`,
    },
    {
      id: 'eagf2-q1',
      type: 'quiz' as const,
      question: `The small bakery on Pine Street changes [their] menu every season.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `his`, `our`, `its`],
      correctAnswer: 3,
      explanation: `The menu belongs to the "bakery," one business, so the pronoun is the singular "its." "Their" is plural, as if the bakery were many things. "His" is for a person, and "our" shifts to the writer, who is not in the sentence.`,
    },
    {
      id: 'eagf2-q2',
      type: 'quiz' as const,
      question: `The puppies were hungry, so Ana fed [them] before she left for school.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `it`, `him`, `this`],
      correctAnswer: 0,
      explanation: `The ones Ana fed are the "puppies," more than one, so the plural "them" is already correct. "It" and "this" are singular and treat the puppies as one thing. "Him" is singular too and treats them as one person.`,
    },
    {
      id: 'eagf2-q3',
      type: 'quiz' as const,
      question: `[Him and his dad] built a birdhouse for the backyard last weekend.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `His dad and him`, `He and his dad`, `Himself and his dad`],
      correctAnswer: 2,
      explanation: `The pronoun is part of the subject of "built," so it needs the subject form. Cover "and his dad": "He built" works, but "Him built" does not. "His dad and him" only moves the pronoun and keeps the object form, and "himself" can never be a subject.`,
    },
    {
      id: 'eagf2-q4',
      type: 'quiz' as const,
      question: `When you visit the aquarium on a weekday morning, [one] can usually watch the divers feed the sharks.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `you`, `they`, `we`],
      correctAnswer: 1,
      explanation: `The sentence begins with "you," so it must keep using "you": "you can usually watch." "One" and "they" switch to third person halfway through, and "they" has no noun to stand for. "We" switches to first person.`,
    },
  ],
}
