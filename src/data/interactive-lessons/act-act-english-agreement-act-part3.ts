export const actEngAgreePart3Data = {
  topicSlug: 'act-english-agreement-act',
  sections: [
    {
      id: 'eag3-clear',
      type: 'text' as const,
      content: `# Subject-Verb & Pronoun Agreement

**Part 3 of 3 — Clear Pronouns, Consistent Person and Pronoun Case**

### Every pronoun needs one clear noun

A pronoun is wrong, even when it sounds fine, if a reader cannot tell what it stands for:

- **Ambiguous:** two nouns could fit. *When Priya called her aunt, **she** was at work.* Who was at work?
- **Missing:** no noun fits. *At the bakery, **they** sell out by noon.* No people are named.

**The fix is a noun.** If the choices are pronouns plus one or two specific nouns, test the pronoun. If it is unclear, pick the noun that fits the meaning.

### Worked example

> Mr. Abara told his nephew that the old truck was ready. The next morning, [he] drove it to the coast.

Choices: NO CHANGE / this one / the nephew / that man

Two men have been named, so *he* could be either. *This one* and *that man* are no clearer. The answer is **the nephew**.

Check first, though. In *Lena fixed the bike, and then she rode it home*, *she* and *it* each have one possible noun, so NO CHANGE is right.

### Keep the same person

A passage picks a point of view and stays with it: first person (*I, we*), second person (*you*) or third person (*he, she, it, they, one*).

> When hikers reach the summit, [you can see] three states.

Choices: NO CHANGE / one can see / we can see / they can see

The sentence is about *hikers*, third person plural, so the answer is **they can see**. Read the nearby pronouns that are **not** in brackets and match them. If the passage says *you* throughout, keep *you*. *One* pairs with *one*.

### The trap

Speech uses *they* and *you* loosely (*they say it will rain*). On the ACT, a pronoun with no noun behind it, or a sudden *you*, is an error.`,
    },
    {
      id: 'eag3-q1',
      type: 'quiz' as const,
      question: `Carla showed her sister the two sketches, and [she] chose the smaller one for the poster.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `this one`, `they`, `her sister`],
      correctAnswer: 3,
      explanation: `Two women have been named, so "she" could mean Carla or her sister. Only "her sister" names who chose. "This one" is just as unclear as "she," and "they" would be read as the two sketches, which cannot choose anything.`,
    },
    {
      id: 'eag3-q2',
      type: 'quiz' as const,
      question: `If you plan to camp in the canyon, you should pack extra water, because [a person] cannot count on finding a stream.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `you`, `one`, `they`],
      correctAnswer: 1,
      explanation: `The sentence speaks to "you" twice outside the brackets, so it must stay in second person: "you cannot count on finding a stream." "A person," "one" and "they" all shift to third person in the middle of the sentence, and "they" has no noun to stand for.`,
    },
    {
      id: 'eag3-case',
      type: 'text' as const,
      content: `### Subject or object

| Subject forms (do the action) | Object forms (receive it, or follow a preposition) |
|---|---|
| I, he, she, we, they, who | me, him, her, us, them, whom |

### The drop test

When a pronoun is paired with another person, cover that person and the word *and*, then read what is left.

> The coach asked Dario and [I] to carry the nets.

Choices: NO CHANGE / myself / me / we

Drop *Dario and*. *The coach asked I* is wrong; *The coach asked me* is right. The answer is **me**. For subjects too: *Him and Tessa built the set* fails (*Him built*), so it must be *He and Tessa*.

Two more rules:

- **After a preposition** (*to, for, with, between*), use the object form: *between you and **me***.
- ***Myself*** only points back to the subject *I*: *I taught **myself***. It never replaces *I* or *me*: *Send it to Jo or **me***.

### Who or whom

*Who* works like *he*; *whom* works like *him*. Look at the words right after the pronoun:

- A **verb** comes next: **who**. *The pilot **who** flew* (he flew).
- A **subject and its verb** come next: **whom**. *The pilot **whom** the airline hired* (hired him).
- After a preposition: **whom**. *To **whom**, with **whom**, many of **whom**.*
- Skip an inserted clause such as *the judges believe*: *the student **who** the judges believe wrote the best essay* (he wrote).

### Worked example

> The award went to a nurse [whom] has worked at the clinic for thirty years.

Choices: NO CHANGE / which / who / whose

A verb (*has worked*) follows: *she has worked*. The answer is **who**. *Which* is for things.

### The trap

*Whom*, *I* and *myself* sound formal, so students pick them to be safe (*between you and I*). Formal is not the same as correct.`,
    },
    {
      id: 'eag3-q3',
      type: 'quiz' as const,
      question: `[Me and Jun] spent the weekend repainting the fence behind the school.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `Jun and me`, `Jun and I`, `Myself and Jun`],
      correctAnswer: 2,
      explanation: `The pronoun is part of the subject of "spent," so it needs the subject form. Drop "Jun and": "I spent the weekend" works, and "Me spent the weekend" does not. "Jun and me" only changes the order and keeps the object form, and "myself" cannot be a subject.`,
    },
    {
      id: 'eag3-q4',
      type: 'quiz' as const,
      question: `The guide, [who] the visitors had asked about the cave paintings, answered in three languages.\n\nWhich choice is correct?`,
      options: [`NO CHANGE`, `whom`, `which`, `whose`],
      correctAnswer: 1,
      explanation: `A subject and verb ("the visitors had asked") follow the pronoun, so the pronoun is the object: the visitors had asked him. That calls for "whom." "Who" is the subject form, used when a verb comes next. "Which" refers to things, and "whose" shows possession.`,
    },
  ],
}
