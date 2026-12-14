export const lessonData = {
  topicSlug: 'act-english-verbs-modifiers-thirty-plus-act',
  sections: [
    {
      id: 'evmt3-compare',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism: 30+

**Part 3 of 3 — Logical Comparisons and Parallel Clauses**

Reminder: compare like with like, so a price with a price and a person with a person.

### That of and those of

The stand-in must match the number of the noun it replaces. *That of* replaces a singular noun; *those of* replaces a plural noun.

- *The **population** of Ames is larger than **that of** Boone.*
- *The **roots** of oaks grow deeper than **those of** maples.*

To choose, find the first noun of the comparison (often several words back), not the nearest noun.

### When the original is already right

Hard items often test a correct *that of* against a shorter choice. *DELETE the bracketed portion* is tempting because the ACT rewards concision, but deleting the stand-in usually leaves a thing compared with a place or a person. Concision never beats logic.

### Like and unlike openers

*Like X* and *Unlike X* follow the dangling-modifier rule: the first noun after the comma must be the same kind of thing as X. If X is a person's work, the noun after the comma must be work too, not the person.

### Worked example

> Unlike the bridges of the old town, [the engineers designed the new crossing to] carry trains.
>
> NO CHANGE / the engineers' new crossing was designed to / the new crossing, which the engineers designed to / the engineers built a new crossing designed to

**Step 1.** *Unlike the bridges*: the noun after the comma must be a bridge or crossing.
**Step 2.** NO CHANGE and the last choice start with *the engineers*. The *which* choice starts with the crossing but has no main verb.
**Step 3.** In *the engineers' new crossing*, the possessive does not count, so *crossing* is the noun. Answer: **the engineers' new crossing was designed to**.`,
    },
    {
      id: 'evmt3-q1',
      type: 'quiz' as const,
      question: `The roots of the desert willow reach much deeper underground than [those of] the cottonwoods growing along the same dry creek bed.

Which choice is correct?`,
      options: [`NO CHANGE`, `that of`, `do`, `DELETE the bracketed portion`],
      correctAnswer: 0,
      explanation: `Roots must be compared with roots, and "those of" is a plural stand-in for "roots," so the sentence is correct. Deleting the phrase, or writing "than do the cottonwoods," compares roots with whole trees. "That of" is singular and cannot stand for the plural "roots."`,
    },
    {
      id: 'evmt3-q2',
      type: 'quiz' as const,
      question: `Like the paintings of her teacher, [Amaya uses] bold, flat colors and thick black outlines.

Which choice is correct?`,
      options: [`NO CHANGE`, `Amaya often uses`, `Amaya, in her paintings, uses`, `Amaya's paintings use`],
      correctAnswer: 3,
      explanation: `"Like the paintings of her teacher" must be followed by more paintings, and only "Amaya's paintings use" compares paintings with paintings. The original and "Amaya often uses" compare paintings with a person. "Amaya, in her paintings, uses" mentions paintings but still makes the person the noun after the comma.`,
    },
    {
      id: 'evmt3-parallel',
      type: 'text' as const,
      content: `### Other and else, and when to leave them out

When you compare one member of a group with the rest of that group, add **other** or **else**, or the item is compared with itself: *Kai scored more goals than **any other** player on the team.*

The twist: if the item is **not** in the group, *other* is wrong. *The Nile is longer than **any river** in Europe* is right, because the Nile is in Africa. Ask whether the item belongs to the group named.

### Parallel clauses after than and as

When the first side of a comparison is a clause or a phrase that starts with *when, in, by,* or *for*, the second side repeats that starting word and keeps the same tense.

- Wrong: *Plants grew taller when they were watered daily than watering weekly.*
- Right: *Plants grew taller when they were watered daily than **when they were watered** weekly.*

### Worked example

> The team scored more points when it pressed full court than [defending] in a zone.
>
> NO CHANGE / to defend / when it defended / it had defended

**Step 1.** The first side is *when it pressed*: a clause with *when*, a subject, and a past verb.
**Step 2.** The second side must match all three. Only *when it defended* does. Answer: **when it defended**.

*Defending* and *to defend* have no subject. *It had defended* drops *when* and moves the tense earlier.

### The trap

The wrong choices in comparison items sound natural in speech. Decide what is being compared before reading the choices, then make the two sides match in kind, number, and form.`,
    },
    {
      id: 'evmt3-q3',
      type: 'quiz' as const,
      question: `Volunteers collected twice as many cans when they went door to door as [setting up] a table outside the grocery store.

Which choice is correct?`,
      options: [`NO CHANGE`, `to set up`, `when they set up`, `they had been setting up`],
      correctAnswer: 2,
      explanation: `The first side of the comparison is the clause "when they went door to door," so the second side needs the same starting word, a subject, and the same past tense: "when they set up." "Setting up" and "to set up" have no subject. "They had been setting up" drops "when" and moves the action to an earlier past.`,
    },
    {
      id: 'evmt3-q4',
      type: 'quiz' as const,
      question: `Although it sits just across the river in Marsh County, Pell Lake is deeper than [any other lake] in Ridge County.

Which choice is correct?`,
      options: [`NO CHANGE`, `any lake`, `every other lake's depth`, `all of the other lakes`],
      correctAnswer: 1,
      explanation: `Pell Lake is in Marsh County, not Ridge County, so it is not part of the group it is compared with, and "other" would wrongly place it there; "any lake" is correct. "All of the other lakes" keeps the same false "other," and "every other lake's depth" also compares a lake with a depth.`,
    },
  ],
}
