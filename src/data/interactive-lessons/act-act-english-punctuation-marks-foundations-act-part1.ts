export const lessonData = {
  topicSlug: 'act-english-punctuation-marks-foundations-act',
  sections: [
    {
      id: 'epmf1-teach',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes: Foundations

**Part 1 of 2 — Apostrophes, End Marks and Quotation Marks**

On the ACT, a punctuation question keeps the same words in every choice. Only the marks change. This part covers the small marks: the apostrophe, the period, the question mark and quotation marks.

### What an apostrophe does

A **noun** is a person, place or thing: *dog, city, coach*. On a noun, an **apostrophe** (') does one job. It shows that the noun **owns** the next thing.

- *the dog's bowl* means the bowl of the dog.
- An apostrophe **never** makes a word plural. *Two dogs* has no apostrophe.

### One owner or many

- **One owner:** add **'s**: *the coach's whistle*.
- **Many owners**, and the word ends in s: add only **'** after the s: *the coaches' whistles*.

**Worked example 1.** *Three [player's] ran onto the field.*

**Step 1.** Look at the word right after the noun. It is *ran*, a verb. Nothing is owned.

**Step 2.** Nothing owned means no apostrophe. *Three* means more than one, so the word is plural.

**Step 3.** The answer is **players**.

**Worked example 2.** *The [nurses] badge was pinned to her collar.*

**Step 1.** Is something owned? Yes: the badge of the nurse.

**Step 2.** How many owners? The word *her* points to one nurse.

**Step 3.** One owner takes 's. The answer is **nurse's**.

### Pronouns work the other way

A **pronoun** stands in for a noun: *it, they, who*. Pronouns show ownership with **no** apostrophe: *its, their, whose*. On a pronoun, an apostrophe means two words were squeezed into one.

| Owns something | Two words squeezed |
|---|---|
| its | it's = it is |
| their | they're = they are |

**The test:** read the squeezed form as two words. *The cat licked [it's] paw* becomes "licked it is paw." That makes no sense, so the answer is **its**.

### Telling or asking

A sentence that **tells** ends with a period. A sentence that **asks** the reader ends with a question mark: *Where is the bus?*

A sentence that only **reports** a question is still telling, so it ends with a period: *Lena asked where the bus was.*

### Quotation marks

Quotation marks come in pairs around someone's exact words. A comma or period at the end of the quote goes **inside** the closing mark: *"I am ready," Sam said.*

### The beginner's trap

Seeing an s at the end of a word and adding an apostrophe. Before you pick an apostrophe, point to the thing that is owned. If you cannot point to it, leave the apostrophe out.`,
    },
    {
      id: 'epmf1-q1',
      type: 'quiz' as const,
      question: `Every morning the [baker's] arrive at four o'clock to start the dough.

Which choice is correct?`,
      options: [`NO CHANGE`, `bakers'`, `bakers`, `bakers's`],
      correctAnswer: 2,
      explanation: `The word after the noun is the verb "arrive," so nothing is owned and no apostrophe belongs: the plain plural "bakers" is correct. "Baker's" and "bakers'" both mark ownership of something that is not there, which is the mistake of using an apostrophe to make a plural. "Bakers's" is not a correct form of any word.`,
    },
    {
      id: 'epmf1-q2',
      type: 'quiz' as const,
      question: `The [mechanics] toolbox sat open on the floor beside his truck.

Which choice is correct?`,
      options: [`NO CHANGE`, `mechanic`, `mechanics'`, `mechanic's`],
      correctAnswer: 3,
      explanation: `The toolbox belongs to the mechanic, and "his" shows there is one mechanic, so the answer is the singular owner form "mechanic's." "Mechanics" and "mechanic" both leave out the apostrophe, so they show no ownership. "Mechanics'" would mean several mechanics own the toolbox.`,
    },
    {
      id: 'epmf1-q3',
      type: 'quiz' as const,
      question: `After the game, the twins left [there] muddy cleats by the back door.

Which choice is correct?`,
      options: [`NO CHANGE`, `their`, `they're`, `theirs`],
      correctAnswer: 1,
      explanation: `The cleats belong to the twins, so the ownership form "their" is needed. "There" names a place, not an owner. "They're" reads as "they are muddy cleats," which makes no sense, and "theirs" must stand alone, as in "the cleats are theirs," so it cannot come right before a noun.`,
    },
    {
      id: 'epmf1-q4',
      type: 'quiz' as const,
      question: `Our coach asked us why the bus had been so [late.]

Which choice is correct?`,
      options: [`NO CHANGE`, `late?`, `late".`, `late?"`],
      correctAnswer: 0,
      explanation: `The sentence only reports what the coach asked, so it tells rather than asks and ends with a period, as written. A question mark belongs only to a question asked directly, so "late?" is wrong. No quotation mark opens anywhere in the sentence, so the two choices with a closing quotation mark have no partner.`,
    },
  ],
}
