export const lessonData = {
  topicSlug: 'act-english-punctuation-marks-thirty-plus-act',
  sections: [
    {
      id: 'epmt2-nouns',
      type: 'text' as const,
      content: `# Semicolons, Colons, Dashes & Apostrophes: 30+

**Part 2 of 3 — Apostrophes With Hidden Clues**

Reminder: one owner takes 's, a plural ending in s takes only the apostrophe, and a noun that owns nothing takes no apostrophe. The hard items hide how many owners there are.

### Twist 1: the number clue comes late

The noun in brackets often gives no clue by itself. The clue arrives later: a pronoun (*she, his, the two of them*), a verb (*was, were*), or a word such as *shared* or *each*. Read to the end of the sentence before you choose.

**Worked hard example**

> The [scientists'] lab coat, which she had worn since graduate school, still hung by the door.

Choices: NO CHANGE / scientists / scientist's / scientists's

- Is something owned? Yes: the lab coat of the scientist.
- How many owners? Nothing before the brackets says. Later, *she had worn* points to one person.
- One owner takes 's: **scientist's**.

**The trap:** stopping at the brackets. The plural owner form looks right until the pronoun arrives.

### Twist 2: irregular plurals and two nouns in a row

- A plural that does not end in s takes **'s**: *children's, women's, people's, geese's*. Forms such as *childrens'* and *peoples'* are never right for these words.
- With two nouns in a row, test each **on its own**. In *the children's librarian's desk*, the librarian belongs to the children and the desk belongs to the librarian, so both nouns own something.

Run the "of" flip on each noun: *the desk of the librarian of the children*. If the flip works for a noun, it gets an apostrophe. If a noun owns nothing (the next word is a verb or a preposition), it is a plain plural or a plain singular.

**The trap:** fixing the first noun and then copying its form onto the second. Each noun needs its own two questions: does it own, and how many owners?`,
    },
    {
      id: 'epmt2-q1',
      type: 'quiz' as const,
      question: `The [brother's] workshop, which the two of them had built together behind the barn, burned down in 1961.

Which choice is correct?`,
      options: [`NO CHANGE`, `brothers'`, `brothers`, `brothers's`],
      correctAnswer: 1,
      explanation: `The workshop is owned, and the later words "the two of them had built together" show there are two owners, so the plural owner form "brothers'" is correct. The original stops at the brackets and treats the owner as one brother. "Brothers" drops the apostrophe and shows no ownership, and "brothers's" adds an s that a plural ending in s never takes.`,
    },
    {
      id: 'epmt2-q2',
      type: 'quiz' as const,
      question: `The [childrens' librarians] desk sits just inside the east entrance, beside the rug where she reads aloud every Saturday morning.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `childrens librarian's`,
        `children's librarians'`,
        `children's librarian's`,
      ],
      correctAnswer: 3,
      explanation: `"Children" is a plural that does not end in s, so it takes 's, and the librarian belongs to the children. The desk belongs to the librarian, and "she" shows there is one, so the second noun is "librarian's." The original puts the apostrophe after an added s and leaves the librarian's ownership unmarked; "librarians'" ignores the later clue that there is only one librarian.`,
    },
    {
      id: 'epmt2-pronouns',
      type: 'text' as const,
      content: `### Twist 3: the 's that means "has"

Strong students memorize *it's = it is* and *who's = who is*. The hard items use the other meaning: **it's** and **who's** can also stand for **it has** and **who has**, usually before a past form such as *been, lost, kept, trained*. Expand both ways before rejecting the contraction.

**Worked hard example**

> Nobody has tuned the piano in a decade, and [its] lost the clear tone its makers intended.

Choices: NO CHANGE / it's / its' / they're

- The bracketed word is followed by *lost*, a verb, so it cannot be the ownership form *its*, which must be followed by the thing owned.
- Expand: "it is lost the clear tone" fails, but "it has lost the clear tone" works. The answer is **it's**.
- *Its'* is never a word, and *they're* does not match the single piano.

Notice that the same sentence ends with a correct *its makers*: there the next word is a noun the piano owns.

### Twist 4: there in reversed sentences

When a sentence opens with a place or with *there* and the verb comes before its subject, the word needed is the place word **there**: *Beyond the ridge there lies a small lake.* Its partner **there's** means *there is* or *there has*: *There's been a market here for a century.*

Run three checks on any *their / there / they're* choice:

- **their** must be followed by a noun that is owned;
- **they're** must read as *they are*;
- **there** fills the slot before a verb whose subject comes later.

**The trap:** *theirs* and *their's* look like *there's*. *Theirs* means "the thing that belongs to them," and *their's* is not a word.`,
    },
    {
      id: 'epmt2-q3',
      type: 'quiz' as const,
      question: `The swim coach, [whose] trained three Olympic medalists, rarely raises her voice at practice.

Which choice is correct?`,
      options: [`NO CHANGE`, `whom`, `who's`, `who is`],
      correctAnswer: 2,
      explanation: `The next word is the verb "trained," so the ownership form "whose" has nothing to own. Expanding "who's" as "who has trained three Olympic medalists" makes sense, so the contraction is correct. "Who is trained" comes from reading the contraction only one way and changes the meaning to something done to the coach, and "whom" cannot be the subject of "trained."`,
    },
    {
      id: 'epmt2-q4',
      type: 'quiz' as const,
      question: `[Theirs] been a bakery on this corner since 1952, though the owners have changed many times.

Which choice is correct?`,
      options: [`NO CHANGE`, `They're`, `Their's`, `There's`],
      correctAnswer: 3,
      explanation: `The subject "a bakery" comes after the verb, so the place word is needed, and "There's" expands to "There has been a bakery," which makes sense. "Theirs" means the thing that belongs to them, and "They're" reads as "They are been," which comes from expanding without checking the verb. "Their's" is not a word.`,
    },
  ],
}
