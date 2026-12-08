const STEM = 'Which choice completes the text so that it conforms to the conventions of Standard English?'

export const satRwVerbsModifiersParallelismPart3Data = {
  topicSlug: 'sat-verbs-modifiers-parallelism',
  sections: [
    {
      id: 'vmp3-compare',
      type: 'text' as const,
      content: `# Verb Forms, Modifiers, Parallel Structure & Possessives

**Part 3 of 3 — Comparisons, Possessives and Look-Alike Words**

### Compare like with like

A comparison must set two things of the same kind side by side: a price with a price, a population with a population.

- Illogical: *The population of Lagos is larger than Nairobi.* (a population against a city)
- Logical: *The population of Lagos is larger than **that of** Nairobi.*

**That of** stands in for a singular noun and **those of** for a plural one. A possessive also works: *Lagos's population is larger than Nairobi's.*

### Worked example

> In a study of desert rodents, biologist Karim Haddad found that the kidneys of the kangaroo rat are far better at saving water than ______
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

- the pocket mouse.
- that of the pocket mouse.
- those of the pocket mouse.
- the pocket mouse does.

**The line that decides it:** the thing on the left of *than* is *the kidneys*, a plural noun. The right side must also name kidneys: *those of the pocket mouse*.

**The wrong options:** *the pocket mouse* compares kidneys with a whole animal. *That of* is singular, but *kidneys* is plural. *The pocket mouse does* compares kidneys with something an animal does.

### "Other" and fixed word pairs

- When one thing is compared with the rest of its own group, add *other* or *else*: *The Nile is longer than any **other** river in Africa.* If the two sides are already the same kind, do not add *that of*.
- Comparison words come in set pairs: *as … as*, and *more*, *less* or *-er* with *than*. *As quickly than* mixes them.
- Some words take one fixed partner: *regarded as*, *attributed to*, *capable of*, *differ from*. When the options change only that small word, choose the standard partner.

> **Method:** 1. Find *than* or *as*. 2. Name the thing on the left. 3. Make the right side the same kind of thing, using *that of*, *those of* or a possessive only if it is needed.`
    },
    {
      id: 'vmp3-q1',
      type: 'quiz' as const,
      question: `Economists who examined the payroll records of two port cities in 1920 reported that the average wage of a dockworker in Veldhaven was nearly double ______\n\n${STEM}`,
      options: [
        'a dockworker in Brisk Harbor.',
        'those of a dockworker in Brisk Harbor.',
        'that of a dockworker in Brisk Harbor.',
        'dockworkers in Brisk Harbor.'
      ],
      correctAnswer: 2,
      explanation: 'The left side of the comparison is "the average wage", a singular noun, so the right side must also be a wage: "that of a dockworker in Brisk Harbor". The options without "that of" compare a wage with a person or with a group of people. "Those of" is plural and cannot stand in for the singular "wage".'
    },
    {
      id: 'vmp3-q2',
      type: 'quiz' as const,
      question: `Engineers in Vermont still study the design of the Marrow Street viaduct. Completed in 1889, the bridge carried more freight in its first decade than ______\n\n${STEM}`,
      options: [
        'any other bridge in the state.',
        'that of any other bridge in the state.',
        'any bridge in the state.',
        "any other bridge's in the state."
      ],
      correctAnswer: 0,
      explanation: 'The sentence compares one bridge with the rest of the bridges, so the two sides are already the same kind of thing: "the bridge carried more freight than any other bridge". Adding "that of" or a possessive is an over-correction, because there is no noun for those words to stand in for. "Any bridge in the state" leaves out "other" and so compares the viaduct with a group that includes the viaduct.'
    },
    {
      id: 'vmp3-possessive',
      type: 'text' as const,
      content: `### Plural or possessive?

An apostrophe shows ownership. It never makes a noun plural.

| Meaning | Form | Example |
|---|---|---|
| More than one, owning nothing | no apostrophe | *the farmers met* |
| One owner | *'s* | *the farmer's field* |
| Several owners | *s'* | *the farmers' fields* |
| Plural not ending in *s* | *'s* | *the children's books* |

**Test:** a possessive is followed by the thing owned, and it can be turned around with *of*: *the fields of the farmers* becomes *the farmers' fields*.

### Worked example

> For more than a century, the two ______ have guided ships past the reef at the mouth of Carrow Bay.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

- lighthouses beams
- lighthouse's beams
- lighthouses' beams
- lighthouses' beam's

**The line that decides it:** check each noun in turn. *Two* means several lighthouses, and they own the beams: *lighthouses'*. The beams own nothing and are simply plural: *beams*.

**The wrong options:** the first shows no ownership. The second has one lighthouse after *two*. The last gives *beams* an apostrophe with nothing to own.

### Look-alike words

| Possessive: no apostrophe | Contraction: apostrophe |
|---|---|
| *its* | *it's* = it is, it has |
| *their* | *they're* = they are |
| *whose* | *who's* = who is, who has |

*There* names a place or begins *there is*. *Its'* is never a word.

**Test:** read the contraction in full. *The river overflowed it is banks* fails, so write *its banks*.

> **Method:** for each noun in the blank ask two questions. How many? Does it own the next noun? For a pronoun, say the contraction in full.`
    },
    {
      id: 'vmp3-q3',
      type: 'quiz' as const,
      question: `The sculptor Noor Abbasi, ______ early work was carved from driftwood collected on the beaches near her childhood home, now casts most of her pieces in bronze.\n\n${STEM}`,
      options: ["who's", 'who', "whos'", 'whose'],
      correctAnswer: 3,
      explanation: 'The early work belongs to Abbasi, so the possessive "whose" is needed. "Who\'s" means "who is" or "who has", and "who is early work was carved" makes no sense. "Who" shows no ownership, and "whos\'" is not a word.'
    },
    {
      id: 'vmp3-q4',
      type: 'quiz' as const,
      question: `The Sabra Weaving Cooperative began in 1974 with nine weavers sharing one loom in a village workshop. Today the cooperative sells ______ rugs in more than twenty countries.\n\n${STEM}`,
      options: ["it's members'", "its members'", "its member's", "it's members"],
      correctAnswer: 1,
      explanation: 'The members belong to the cooperative, so the possessive "its" is correct; "it\'s" would read "sells it is members". The rugs belong to many members, so the plural possessive "members\'" follows. "Member\'s" would mean a single member, and "members" with no apostrophe shows no ownership of the rugs.'
    },
    {
      id: 'vmp3-recap',
      type: 'text' as const,
      content: `### What the options tell you

- Forms of one verb: find the time clue, then count the finite verbs.
- Four full clauses after an opening phrase: ask "who or what?" and start with that noun.
- A blank inside a list or after *but also*, *or*, *and*: match the form already written.
- A blank after *than* or *as*: compare like with like.
- Apostrophes moving around: how many owners, and what do they own?`
    }
  ]
}
