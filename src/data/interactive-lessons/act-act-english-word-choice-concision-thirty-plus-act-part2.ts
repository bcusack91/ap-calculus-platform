export const lessonData = {
  topicSlug: 'act-english-word-choice-concision-thirty-plus-act',
  sections: [
    {
      id: 'ewct2-pairs',
      type: 'text' as const,
      content: `# Word Choice & Concision: 30+

**Part 2 of 3 — Double Errors, Idioms and Near-Synonyms**

Reminder: *affect* is the verb, *effect* the noun; *fewer* and *number* for counted things, *less* and *amount* for the rest; *than* compares, *then* tells time.

### Two decisions in one bracket

Hard items put two confusable words in one bracket, so the four choices form a 2-by-2 grid. Settle each decision separately, then find the one choice with both right.

- **affect or effect:** after *will, can, to* or a subject, a verb is needed, so *affect*. After *a, an, the, any, what* or an adjective, a noun is needed, so *effect*.
- **less with measurements:** time, money and distance are treated as amounts: *less than ten miles*, but *fewer than ten trips*.

### Worked hard example

> Engineers predict that the new seawall will [effect the harbor less then] the old one did.

- NO CHANGE
- affect the harbor less than
- effect the harbor less than
- affect the harbor less then

**Decision 1.** "Will" needs a verb: *affect*. That removes two choices.

**Decision 2.** The sentence compares two seawalls: *than*.

**Answer: affect the harbor less than.** The trap is fixing the first error you see and picking the first choice that contains the fix.

### Idioms inside comparisons

When the bracket holds a preposition and the thing compared, check two things: the idiom (*similar **to***, *differ **from***, *consistent **with***, *prefer X **to** Y*) and that like is compared with like. *Her methods differ from her rival* compares methods with a person; *differ from **those of** her rival* compares methods with methods. Use *that of* for a singular noun, *those of* for a plural one.

### The trap

A choice with the right preposition can still compare a thing with a person. Read past the preposition to the noun.`,
    },
    {
      id: 'ewct2-q1',
      type: 'quiz' as const,
      question: `Farmers in the valley worry that the [affect of the drought could effect] grain prices across the region next year.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `effect of the drought could effect`,
        `affect of the drought could affect`,
        `effect of the drought could affect`,
      ],
      correctAnswer: 3,
      explanation: `After "the," a noun is needed, so the first word is "effect"; after "could," a verb is needed, so the second is "affect." The original reverses both words. "Effect ... could effect" fixes only the noun, and "affect ... could affect" fixes only the verb.`,
    },
    {
      id: 'ewct2-q2',
      type: 'quiz' as const,
      question: `Critics noted that the young architect's sketches were strikingly similar [with those by] her mentor, who also favored curved roofs and open courtyards.

Which choice is correct?`,
      options: [`NO CHANGE`, `to her mentor`, `to those of`, `with that of`],
      correctAnswer: 2,
      explanation: `The idiom is "similar to," and the sketches must be compared with the mentor's sketches, so "to those of" is right. The original and "with that of" use the wrong preposition, and "that" is singular while "sketches" is plural. "To her mentor" fixes the idiom but compares drawings with a person.`,
    },
    {
      id: 'ewct2-precise',
      type: 'text' as const,
      content: `### Near-synonyms: same dictionary meaning, different job

In the hardest word-choice items all four words share a core meaning, and each belongs with a different kind of thing. *Restore* fits a painting, *renovate* a building, *refurbish* furniture or equipment.

**Method**

1. Name what is doing the action and what receives it.
2. Give each choice its usual partner: who normally *shuns*, *evades*, *dodges*?
3. Keep the word whose usual partner matches this sentence.

### Worked hard example

> The new trail [skirts] the marsh, so hikers keep their boots dry while still hearing the frogs.

- NO CHANGE
- evades
- dodges
- shuns

**Clue.** The trail runs around the edge of the marsh and stays close enough to hear it.

**Partners.** A suspect *evades* the police; a player *dodges* a ball; a person *shuns* someone they dislike. Each suggests escaping or rejecting, and a trail cannot do either.

**Answer: NO CHANGE.** *Skirts* means "goes around the edge of," which is exactly the trail's path.

### Why the original survives

Top scorers often assume the underlined word must be wrong, since the choices look more sophisticated. On near-synonym items the original is right about as often as any other choice. Judge it by the same test.

### Shades of strength

Some near-synonyms differ in force rather than partner: *dislike, resent, despise*; *asked, urged, demanded*. Match the force the sentence supports. If the next clause says the speaker "politely" asked, *demanded* is too strong.

### The trap

The longest or rarest word is chosen because it sounds like what a strong writer would use. Precision means the word fits the partner and the force, not the vocabulary level.`,
    },
    {
      id: 'ewct2-q3',
      type: 'quiz' as const,
      question: `Over eight months, the museum's conservators [restored] the faded portrait, removing a century of grime without altering a single brushstroke.

Which choice is correct?`,
      options: [`NO CHANGE`, `renovated`, `remodeled`, `refurbished`],
      correctAnswer: 0,
      explanation: `"Restored" means brought back to an original condition, the word used for artworks, so the original is precise. "Renovated" and "remodeled" are used for buildings and rooms, and remodeling means changing the design, which the conservators avoided. "Refurbished" is used for furniture and equipment.`,
    },
    {
      id: 'ewct2-q4',
      type: 'quiz' as const,
      question: `The judge [abstained from] the reporter's request to film the trial, ruling that cameras would distract the jury.

Which choice is correct?`,
      options: [`NO CHANGE`, `denied`, `refuted`, `deprived`],
      correctAnswer: 1,
      explanation: `A judge who rules against a request denies it, so "denied" fits both the partner and the ruling. "Abstained from" means chose not to take part, as in a vote, which does not describe a ruling. "Refuted" means proved an argument false, and "deprived" needs a person who loses something.`,
    },
  ],
}
