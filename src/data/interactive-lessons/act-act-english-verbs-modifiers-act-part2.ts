export const actEngVerbsModPart2Data = {
  topicSlug: 'act-english-verbs-modifiers-act',
  sections: [
    {
      id: 'evm2-place',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism

**Part 2 of 3 — Modifiers**

A **modifier** is a word or phrase that describes something. Readers attach it to whatever sits next to it.

### Opening phrases: who is doing it?

When a sentence opens with a describing phrase and a comma, **the very next noun must be the person or thing the phrase describes**. If it is not, the modifier **dangles**.

- Wrong: *Hoping to win the scholarship, the application was sent early.*
- Right: *Hoping to win the scholarship, **Maria** sent the application early.*

Watch for possessives: in *Maria's application*, the noun is the application, not Maria.

### Worked example

> Walking along the shore at low tide, [dozens of starfish were spotted by the students].
>
> - NO CHANGE
> - the students spotted dozens of starfish
> - the students' eyes spotted dozens of starfish
> - there were dozens of starfish spotted by the students

**Step 1.** Each choice puts a different noun after the comma, so ask: who was walking?
**Step 2.** The students were. The first noun after the comma must be *the students*.
**Step 3.** Only one choice starts that way. Answer: *the students spotted dozens of starfish*.

*The students' eyes* makes the eyes do the walking.

### Misplaced modifiers

Inside a sentence, a describing phrase goes **next to the word it describes**.

- Wrong: *The waiter served a steak to the customer that was undercooked.*
- Right: *The waiter served the customer a steak **that was undercooked**.*

Limiting words (*only, nearly, almost, just*) go right before what they limit: *She drove her kids to **almost every** game*, not *She almost drove her kids to every game*.

### The trap

Do not trust your ear. Ask "who or what?" of the opening phrase, then look only at the first noun after the comma.`
    },
    {
      id: 'evm2-q1',
      type: 'quiz' as const,
      question: `After studying the old map for an hour, [the way to the lake finally became clear to Darius].

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `the lake route was finally clear to Darius`,
        `it finally became clear to Darius how to reach the lake`,
        `Darius finally saw how to reach the lake`,
      ],
      correctAnswer: 3,
      explanation: `Darius studied the map, so "Darius" must be the first noun after the comma. The original and "the lake route" make a route the one studying, and "it" gives the opening phrase no one to describe. Only the choice that begins with "Darius" attaches the phrase to the person who did the studying.`
    },
    {
      id: 'evm2-q2',
      type: 'quiz' as const,
      question: `The museum [displays a violin in a glass case that was played at the 1889 opening concert].

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `displays a violin that was played at the 1889 opening concert in a glass case`,
        `displays, in a glass case, a violin that was played at the 1889 opening concert`,
        `displays a violin in a glass case, having been played at the 1889 opening concert`,
      ],
      correctAnswer: 2,
      explanation: `The violin was played at the concert, so "that was played at the 1889 opening concert" must touch "a violin." The original puts the clause next to "a glass case," so the case seems to have been played. Moving "in a glass case" to the end says the concert was played inside the case, and "having been played" is left with no clear noun to describe.`
    },
    {
      id: 'evm2-adj',
      type: 'text' as const,
      content: `### Adjective or adverb?

- An **adjective** describes a noun: *a quick answer*.
- An **adverb** (usually ending in *-ly*) describes a verb, an adjective, or another adverb: *answered quickly, really good*.

When the choices differ only by *-ly*, find the word being described. If it is a noun, use the adjective. If not, use the adverb.

After a **linking verb** (*is, seems, becomes, feels, looks, tastes, smells*), the describing word points back to the subject, a noun, so use the adjective: *The soup tastes **good***.

### Worked example

> The new bridge was built [surprising quick] by a crew of only twelve workers.
>
> NO CHANGE / surprisingly quick / surprising quickly / surprisingly quickly

**Step 1.** The choices differ only in *-ly*: adjective or adverb, twice.
**Step 2.** The second word tells how the bridge *was built*, a verb, so it must be *quickly*.
**Step 3.** The first word tells how quickly. It describes an adverb, so it must be *surprisingly*. Answer: *surprisingly quickly*.

### Comparing: -er and -est

| How many | Form | Example |
|---|---|---|
| two | **-er** or **more** | the *taller* of the two towers |
| three or more | **-est** or **most** | the *tallest* tower in the city |

Short words take the ending (*faster, fastest*). Long words take *more* and *most* (*more useful*), and so do adverbs in *-ly* (*more quickly*). Never use both at once: ***more faster*** and ***most tallest*** are always wrong.

### The trap

Count what is being compared. *Of the two routes, the coast road is the **shorter*** (two things, so not *shortest*). And do not add *-ly* after a linking verb: *I feel **bad** about the mistake*, not *badly*.`
    },
    {
      id: 'evm2-q3',
      type: 'quiz' as const,
      question: `The choir sang so [beautiful] that the audience stayed silent for a moment after the final note.

Which choice is correct?`,
      options: [`NO CHANGE`, `beautifully`, `more beautiful`, `beauty`],
      correctAnswer: 1,
      explanation: `The word tells how the choir "sang," a verb, so it must be the adverb "beautifully." "Beautiful" and "more beautiful" are adjectives, which describe nouns, and "more" also adds a comparison the sentence does not make. "Beauty" is a noun and cannot describe an action.`
    },
    {
      id: 'evm2-q4',
      type: 'quiz' as const,
      question: `Of the two designs the committee reviewed, the second was clearly the [most practical].

Which choice is correct?`,
      options: [`NO CHANGE`, `more practical`, `more practically`, `practicalest`],
      correctAnswer: 1,
      explanation: `Only two designs are compared, so the comparative "more practical" is needed. "Most practical" is the form for three or more. "More practically" is an adverb, but the word describes a design, a noun, after the linking verb "was," and a long word like "practical" does not take the ending "-est."`
    },
  ]
}
