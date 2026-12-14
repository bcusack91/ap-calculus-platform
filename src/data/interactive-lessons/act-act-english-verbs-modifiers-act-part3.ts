export const actEngVerbsModPart3Data = {
  topicSlug: 'act-english-verbs-modifiers-act',
  sections: [
    {
      id: 'evm3-parallel',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism

**Part 3 of 3 — Parallelism and Logical Comparisons**

**Parallel structure** means that items doing the same job in a sentence have the same grammatical form.

### Lists

Every item in a list must match: all nouns, all *-ing* words, all *to* verbs, or all plain verbs.

- Wrong: *The camp offers hiking, swimming, and to canoe.*
- Right: *The camp offers hiking, swimming, and **canoeing**.*

**How to spot it:** the bracketed part is one item in a list, and the choices give the same idea in different forms (*to paint, painting, paints*). The items that are **not** bracketed set the pattern.

### Worked example

> On Saturdays the volunteers sort donated cans, stock the shelves, and [they are delivering] boxes to families nearby.
>
> NO CHANGE / delivering / deliver / to deliver

**Step 1.** The fixed items: *sort* donated cans, *stock* the shelves. Both are plain present verbs that share the subject *volunteers*.
**Step 2.** The third item must be a plain present verb too. Answer: *deliver*.

*They are delivering* adds a new subject and a new verb form.

### Pairs

Two-part connectors need the same form after each part:

| Connector | Example |
|---|---|
| both … and | both **to read** and **to write** |
| either … or | either **by bus** or **by train** |

The same holds for *than* and *as*: *Reading a map is easier than **following** spoken directions* (not *than to follow*).

- Wrong: *She is not only a talented singer but also dances well.*
- Right: *She is not only a talented singer but also **a skilled dancer**.*

### The trap

An opening word can carry through a list, but it must do so the same way each time: *to plan, to shop, and to cook* or *to plan, shop, and cook*, never *to plan, shop, and to cook*.`
    },
    {
      id: 'evm3-q1',
      type: 'quiz' as const,
      question: `To prepare for the science fair, Amara built a small wind turbine, recorded its output for a week, and [was graphing the results] on a poster.

Which choice is correct?`,
      options: [`NO CHANGE`, `graphing the results`, `graphed the results`, `had the results graphed`],
      correctAnswer: 2,
      explanation: `The first two items are simple past verbs, "built" and "recorded," so the third must be "graphed." "Was graphing" and "graphing" switch to an "-ing" form that the other items do not use. "Had the results graphed" changes both the form and the meaning, since it says someone else made the graph.`
    },
    {
      id: 'evm3-q2',
      type: 'quiz' as const,
      question: `The new schedule gives students more time both [for eating lunch and to meet] with their teachers.

Which choice is correct?`,
      options: [`NO CHANGE`, `to eat lunch and to meet`, `to eat lunch and for meeting`, `eating lunch and to meet`],
      correctAnswer: 1,
      explanation: `"Both … and" needs the same form after each half, and only "to eat … to meet" gives two matching "to" verbs. The original pairs "for eating" with "to meet," and the choice that swaps them has the same mismatch in reverse. "Eating lunch and to meet" pairs an "-ing" word with a "to" verb.`
    },
    {
      id: 'evm3-compare',
      type: 'text' as const,
      content: `### Compare like with like

A comparison must set two things of the **same kind** side by side: a price with a price, a person with a person.

- Wrong: *The streets of Lisbon are steeper than Madrid.* (streets compared with a city)
- Right: *The streets of Lisbon are steeper than **those of** Madrid.*

*That of* stands for a singular noun, *those of* for a plural noun.

**How to spot it:** the sentence has *than, as, like,* or *unlike*, and the choices add or drop *that of, those of,* or an apostrophe.

### Worked example

> The wingspan of the wandering albatross is wider than [any other seabird].
>
> NO CHANGE / that of any other seabird / those of any other seabird / any other seabird's wings

**Step 1.** What is being compared? *The wingspan* of one bird.
**Step 2.** With what? As written, with a seabird. A wingspan cannot be wider than a bird.
**Step 3.** Put a wingspan on the other side: *that of* (singular, for *wingspan*). Answer: *that of any other seabird*.

*Any other seabird's wings* compares a wingspan with wings, still not the same kind.

### Other and else

When you compare one member with the rest of its own group, keep it out of the group with **other** or **else**: *Mia runs faster than **any other** player on her team* (not *than any player*, which includes Mia).

### Like and unlike

An opening *Like* or *Unlike* phrase follows the same rule: the noun after the comma must match.

- Wrong: *Unlike most desert plants, the roots of the mesquite reach deep water.*
- Right: *Unlike most desert plants, **the mesquite** has roots that reach deep water.*

### The trap

Illogical comparisons sound normal in speech, and the wrong version is usually the shortest choice.`
    },
    {
      id: 'evm3-q3',
      type: 'quiz' as const,
      question: `Critics agreed that the acting in the sequel was stronger than [the original film].

Which choice is correct?`,
      options: [`NO CHANGE`, `the original film was`, `in the original film`, `those in the original film`],
      correctAnswer: 2,
      explanation: `The sentence should compare acting with acting: the acting in the sequel with the acting in the original film. "Than in the original film" does that, because "the acting" is understood. The original and "the original film was" compare acting with a whole film, and "those" is plural, so it cannot stand for the singular "acting."`
    },
    {
      id: 'evm3-q4',
      type: 'quiz' as const,
      question: `Unlike most violins, [a cello rests] on the floor while it is played.

Which choice is correct?`,
      options: [`NO CHANGE`, `a cello's weight rests`, `cellists rest their instrument`, `playing a cello means resting it`],
      correctAnswer: 0,
      explanation: `"Unlike most violins" must be followed by something of the same kind as a violin, and "a cello" is another instrument, so the sentence is correct. "A cello's weight" compares violins with a weight, "cellists" compares them with people, and "playing a cello" compares them with an activity.`
    },
  ]
}
