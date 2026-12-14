export const lessonData = {
  topicSlug: 'act-english-agreement-foundations-act',
  sections: [
    {
      id: 'eagf1-teach',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement: Foundations

**Part 1 of 2 — Matching the Verb to Its Subject**

The **subject** is who or what the sentence is about. The **verb** is what the subject does or is. In *The dog barks*, the subject is *dog* and the verb is *barks*.

### One or more than one

**Singular** means one. **Plural** means more than one. The subject and the verb must match.

- One dog **barks**. One dog **is** loud. One dog **has** a bone.
- Two dogs **bark**. Two dogs **are** loud. Two dogs **have** a bone.

Notice the odd part: the **singular verb** is the one that ends in **-s** (*barks, is, has, was*). A plural noun ends in -s, but a plural verb does not.

### How to spot the question

If the choices are one verb in different forms (*is / are / were*), the question is about agreement. Find the subject, decide if it is one or more than one, and pick the verb that matches. If the verb in the brackets already matches, the answer is NO CHANGE.

### Cross out the phrase in the way

A **prepositional phrase** starts with a small word such as *of, in, on, at, with* or *for*. The subject is never inside one, so cross it out.

**Worked example.** *The bag of oranges [are] on the table.*

**Step 1.** Cross out *of oranges*. What is left: *The bag [are] on the table.*

**Step 2.** *Bag* names one thing, so it is singular.

**Step 3.** A singular subject takes *is*. The answer is **is**.

### Two subjects joined by "and"

*And* adds things together, so two subjects joined by *and* are plural.

**Worked example.** *Maya and her friend [rides] the bus.*

**Step 1.** The subject is *Maya and her friend*: two people.

**Step 2.** Two people are plural, so the verb has no -s. The answer is **ride**.

### "There is" and "there are"

*There* is never the subject. In *There are two cats*, the subject comes after the verb: *cats*. Look past the verb to find it. *There **is** one cat. There **are** two cats.*

### Group words and "-one" words

- A **group word** names one group: *team, class, band, family, club*. It is singular. *The team **wins**.* Test it by swapping in *it*: *it wins*.
- Words ending in **-one** or **-body** (*everyone, someone, no one, nobody*) and the word **each** are singular too. *Everyone **is** here. Nobody **knows**.*

### The beginner's trap

The noun right next to the verb is often not the subject. In *The box of crayons [is] new*, the word *crayons* is plural, so *are* sounds right. But the box is new, and the box is one thing. Always go back to the subject before you choose.`,
    },
    {
      id: 'eagf1-q1',
      type: 'quiz' as const,
      question: `The jar of cookies on the kitchen counter [are] almost empty.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `is`, `were`, `have been`],
      correctAnswer: 1,
      explanation: `Cross out "of cookies" and "on the kitchen counter," and the subject is "jar," one thing, so the verb is "is." "Are" and "have been" are plural forms that match "cookies," the noun inside the phrase in the way. "Were" is plural too and makes the same mistake.`,
    },
    {
      id: 'eagf1-q2',
      type: 'quiz' as const,
      question: `Jamal and his younger brother [walks] the dog every morning before school.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `is walking`, `has walked`, `walk`],
      correctAnswer: 3,
      explanation: `Two people joined by "and" make a plural subject, so the verb is "walk," with no -s. "Walks," "is walking" and "has walked" are singular forms: they treat Jamal and his brother as one person, or match only "brother," the noun next to the verb.`,
    },
    {
      id: 'eagf1-q3',
      type: 'quiz' as const,
      question: `There [is] five people waiting in line at the snack stand.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `has been`, `are`, `was`],
      correctAnswer: 2,
      explanation: `"There" is never the subject. The subject comes after the verb and is "people," which is plural, so the verb is "are." "Is," "has been" and "was" are singular forms that come from treating "There" as the subject.`,
    },
    {
      id: 'eagf1-q4',
      type: 'quiz' as const,
      question: `Nobody on the two buses [has] a map of the city.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `have`, `are having`, `were having`],
      correctAnswer: 0,
      explanation: `Words ending in -body are singular, so "Nobody has" is already correct; "on the two buses" is a phrase in the way. "Have" is plural and matches "buses," the noun right before the verb. "Are having" and "were having" are plural forms that make the same mistake.`,
    },
  ],
}
