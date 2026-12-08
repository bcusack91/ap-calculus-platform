const STEM = 'Which choice completes the text so that it conforms to the conventions of Standard English?'

export const satRwVerbsModifiersParallelismPart2Data = {
  topicSlug: 'sat-verbs-modifiers-parallelism',
  sections: [
    {
      id: 'vmp2-modifiers',
      type: 'text' as const,
      content: `# Verb Forms, Modifiers, Parallel Structure & Possessives

**Part 2 of 3 — Modifiers and Parallel Structure**

### Opening modifiers

A **modifier** is a describing phrase. When a sentence opens with one and a comma, the very next noun must be the person or thing it describes. If it is not, the modifier **dangles**.

- Dangling: *Wading through the marsh, the herons were counted by the students.*
- Fixed: *Wading through the marsh, the students counted the herons.*

Opening modifiers usually begin with an *-ing* word (*Hoping to…*), an *-ed* word (*Built in 1820…*), or a label (*A gifted violinist…*).

### Worked example

> Carved from a single cedar log in the 1840s, ______
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

- the museum has displayed the canoe in its main hall for decades.
- visitors to the museum's main hall can see the canoe all year.
- the canoe has been displayed in the museum's main hall for decades.
- the museum's main hall has held the canoe for decades.

**The line that decides it:** ask of the opening phrase, *what was carved from a cedar log?* The canoe. Only the third option puts *the canoe* right after the comma.

**The wrong options:** each one mentions the canoe, but too late. They say that the museum, the visitors, or the hall was carved from a log.

### The possessive trap

*Trained in Paris, the artist's paintings…* still dangles. The noun after the comma is *paintings*, and paintings were not trained in Paris.

### Modifiers later in the sentence

The same rule holds anywhere: a describing phrase sits next to what it describes. *The team studied a fossil in the lab that was 90 million years old* makes the lab ancient. *In the lab, the team studied a fossil that was 90 million years old* does not.

> **Method:** 1. Read the modifier and ask "who or what?" 2. Answer before reading the options. 3. Choose the option that starts with exactly that noun, not a possessive form of it.`
    },
    {
      id: 'vmp2-q1',
      type: 'quiz' as const,
      question: `Honeybees can return to the hive from several kilometers away, even over ground they have never crossed. Hoping to learn how the insects find their way home, ______\n\n${STEM}`,
      options: [
        'tiny radio tags were glued to 200 bees by entomologist Priya Nair.',
        'entomologist Priya Nair glued tiny radio tags to 200 bees.',
        '200 bees were fitted with tiny radio tags by entomologist Priya Nair.',
        "entomologist Priya Nair's radio tags were glued to 200 bees."
      ],
      correctAnswer: 1,
      explanation: 'The person "hoping to learn" is the entomologist, so "entomologist Priya Nair" must come right after the comma as the subject. The options beginning with "tiny radio tags" and "200 bees" say that the tags or the bees were hoping to learn something. The possessive option fails as well: its subject is "radio tags", not Nair.'
    },
    {
      id: 'vmp2-q2',
      type: 'quiz' as const,
      question: `The poet Edmund Laye published little during his lifetime, and few readers knew his name. Trained as a land surveyor long before he wrote a line of verse, ______\n\n${STEM}`,
      options: [
        "Laye's poems are filled with exact descriptions of rivers and hills.",
        "exact descriptions of rivers and hills fill the pages of Laye's poems.",
        'the poems of Laye are filled with exact descriptions of rivers and hills.',
        'Laye filled his poems with exact descriptions of rivers and hills.'
      ],
      correctAnswer: 3,
      explanation: 'Only a person can be trained as a land surveyor, so the noun after the comma must be "Laye" himself. "Laye\'s poems" is the possessive trap: the subject there is "poems", and poems were not trained as surveyors. The options beginning with "exact descriptions" and "the poems of Laye" make the same mistake with different nouns.'
    },
    {
      id: 'vmp2-parallel',
      type: 'text' as const,
      content: `### Lists: every item in the same form

Items joined by *and* or *or* must share one grammatical form: all *-ing* words, all *to* verbs, all past-tense verbs, or all nouns.

- Not parallel: *The volunteers spent the day clearing trails, planting trees, and **they repaired** fences.*
- Parallel: *The volunteers spent the day clearing trails, planting trees, and **repairing** fences.*

### Pairs

Some words work in two halves: *not only … but also*, *either … or*, *neither … nor*, *both … and*, *not … but*. Whatever form follows the first half must follow the second half.

- *valued not only **for** its speed but also **for** its low cost*
- *failed not **because** the design was poor but **because** the budget was cut*

### Worked example

> The city's new transit plan promises not only to shorten the average commute but also ______ the number of cars entering the downtown area each morning.
>
> Which choice completes the text so that it conforms to the conventions of Standard English?

- reducing
- it reduces
- to reduce
- a reduction in

**The line that decides it:** *not only* is followed by *to shorten*, a *to* verb. *But also* needs the same form: *to reduce*.

**The wrong options:** each one is a different form from *to shorten*. *Reducing* is an *-ing* word, *it reduces* is a whole statement, and *a reduction in* is a noun phrase.

> **Method:** 1. Spot the list or the two-part pair. 2. Name the form of the items already written. 3. Choose the match, then check it by reading each item straight after the lead-in words: *promises to shorten*, *promises to reduce*.`
    },
    {
      id: 'vmp2-q3',
      type: 'quiz' as const,
      question: `As an apprentice at the Marlow shipyard in the 1870s, sixteen-year-old Ada Finch swept the workshop floors, sharpened the carpenters' tools, and ______ hot tar to the hulls of fishing boats.\n\n${STEM}`,
      options: ['applied', 'applying', 'to apply', 'applies'],
      correctAnswer: 0,
      explanation: 'The list gives three things Finch did, and the first two are past-tense verbs: "swept" and "sharpened". The third must match, so "applied" is correct. "Applying" and "to apply" are not finite verbs and break the pattern. "Applies" is a finite verb but shifts to the present in a list about the 1870s.'
    },
    {
      id: 'vmp2-q4',
      type: 'quiz' as const,
      question: `The historian Renata Sol argues that the canal mattered to the region both as a route for moving grain to the coast and ______ for towns that had never before had a reason to cooperate.\n\n${STEM}`,
      options: [
        'it was a shared project',
        'being a shared project',
        'as a shared project',
        'to be a shared project'
      ],
      correctAnswer: 2,
      explanation: '"Both" is followed by "as a route", so "and" must be followed by the same form: "as" plus a noun, which is "as a shared project". "It was a shared project" is a whole statement set against a short phrase. "Being a shared project" and "to be a shared project" are verb forms and do not match "as a route".'
    }
  ]
}
