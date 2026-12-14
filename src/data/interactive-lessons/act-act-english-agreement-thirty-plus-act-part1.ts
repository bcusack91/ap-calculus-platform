export const lessonData = {
  topicSlug: 'act-english-agreement-thirty-plus-act',
  sections: [
    {
      id: 'eagt1-long',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement: 30+

**Part 1 of 3 — Long Subjects and Far Verbs**

Reminder: cross out phrases in the way, *and* makes a subject plural, and the singular verb is the one ending in -s. Hard items stack two or three twists in one sentence.

### Strip the subject to its core

Cut, in this order: prepositional phrases (*of the..., in the...*), clauses that begin with *who, which* or *that*, and add-on phrases (*along with, as well as, together with, in addition to*). Read only what is left. If two cores remain joined by **and**, the subject is plural, even when each core is singular and every nearby noun is singular.

### Worked hard example

> The weight of the new sculptures and the age of the gallery's floor [worries] the engineer who inspected the building.

Choices: NO CHANGE / worry / has worried / is worrying

1. Cut *of the new sculptures* and *of the gallery's floor*.
2. Left: *The weight ... and the age*. Two cores joined by *and* make a plural subject.
3. The answer is **worry**. The three singular choices catch a student who strips the phrases correctly and then checks only *age*, the core next to the verb, or the singular *floor*.

### The second verb

When one subject has two or three verbs (*the crew sands the deck, paints the rails, and checks the ropes*), every verb matches that one subject, even when a plural noun now sits right before the last verb. Read the verbs outside the brackets: if the first verb is *sands*, the bracketed one ends in -s too.

### The trap

*Along with* and *as well as* feel like *and*, and the phrase they start often holds the only plural noun in the sentence. They never change the subject. *The pilot, together with two navigators, **was** honored.*`,
    },
    {
      id: 'eagt1-q1',
      type: 'quiz' as const,
      question: `The cost of repairing the old pier and the risk of another winter storm [convinces] the town council to close the beach until June.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `convince`, `has convinced`, `is convincing`],
      correctAnswer: 1,
      explanation: `Cut "of repairing the old pier" and "of another winter storm," and the subject is "The cost ... and the risk," two things joined by "and," so the verb is the plural "convince." "Convinces," "has convinced" and "is convincing" are singular; they agree with "storm," the noun next to the verb, or with "risk," only one half of the compound subject.`,
    },
    {
      id: 'eagt1-q2',
      type: 'quiz' as const,
      question: `The head baker, along with two apprentices, arrives before dawn, mixes the dough by hand, and [shape] every loaf before the shop opens.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `are shaping`, `shapes`, `have shaped`],
      correctAnswer: 2,
      explanation: `The subject is "baker"; "along with two apprentices" is an add-on phrase and does not make it plural. The baker has three verbs, and "arrives" and "mixes" outside the brackets show that each is singular, so the third is "shapes." "Shape," "are shaping" and "have shaped" are plural forms that count the apprentices as part of the subject.`,
    },
    {
      id: 'eagt1-order',
      type: 'text' as const,
      content: `### Subjects that arrive late

When a sentence opens with a place or direction phrase (*Among the..., Beside the..., Tucked inside...*), the subject usually comes after the verb. Flip the sentence so the subject comes first, then match. Two twists show up on hard items: the opening phrase is long and full of nouns of the wrong number, and the late subject is itself two things joined by *and*.

### Worked hard example

> Tucked inside the cover of the oldest ledger in the bank's vault [was] a faded receipt and a lock of hair.

Choices: NO CHANGE / were / has been / is

1. The sentence opens with a place phrase, so the subject has not appeared yet.
2. Flip it: *A faded receipt and a lock of hair were tucked inside the cover.*
3. Two things joined by *and* make a plural subject. The answer is **were**.

The trap: *cover, ledger* and *vault* are all singular, and so is *receipt*, the first noun after the verb. Singular sounds right twice.

### Or and nor past a clause

With *either...or* and *neither...nor*, the verb matches the **nearer** subject. Hard items attach a clause to that nearer subject, so more nouns sit between it and the verb.

> Neither the mayor nor the residents who signed the petition about the park [wants] a parking garage.

Skip *who signed the petition about the park*. The nearer subject is *residents*, plural, so the answer is **want**. *Petition* and *park* are bait.

### The trap

Do not mix the two rules. With *or* and *nor*, the nearer subject decides. In a flipped sentence, the nouns before the verb are not the subject at all.`,
    },
    {
      id: 'eagt1-q3',
      type: 'quiz' as const,
      question: `Along the base of the cliff, where a single tide pool forms each morning, [live] dozens of kinds of crab.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `lives`, `has lived`, `is living`],
      correctAnswer: 0,
      explanation: `The sentence opens with a place phrase, so flip it: "Dozens of kinds of crab live along the base of the cliff." The subject is "dozens," which is plural, so "live" is already correct. "Lives," "has lived" and "is living" are singular forms that agree with "cliff," "pool" or "morning," nouns in the opening phrase.`,
    },
    {
      id: 'eagt1-q4',
      type: 'quiz' as const,
      question: `Either the twins or their older cousin, who lives across the street from the twins' grandparents, [walk] the family's dog on school nights.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `have walked`, `are walking`, `walks`],
      correctAnswer: 3,
      explanation: `With "either ... or," the verb matches the nearer subject, "cousin," which is singular; the clause "who lives across the street from the twins' grandparents" sits in the way. The verb is "walks." "Walk," "have walked" and "are walking" are plural forms that agree with "twins," the farther subject, or with "grandparents," the noun next to the verb.`,
    },
  ],
}
