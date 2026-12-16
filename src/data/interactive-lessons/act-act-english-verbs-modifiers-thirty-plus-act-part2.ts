export const lessonData = {
  topicSlug: 'act-english-verbs-modifiers-thirty-plus-act',
  sections: [
    {
      id: 'evmt2-dangle',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism: 30+

**Part 2 of 3 — Modifiers That Fool Strong Readers**

Reminder: an opening phrase describes the first noun after its comma.

### The possessive trap

In *Trained as a pilot, Ruiz's memoir...*, the first noun is *memoir*, not *Ruiz*. A possessive only describes the noun after it, so a name with *'s* never counts as the noun after the comma.

### The incomplete fix

Once the right noun is in place, check that the sentence still has a main verb. *Trained as a pilot, Ruiz, whose memoir describes...* puts Ruiz first but turns the rest into a clause with no main verb. The ACT pairs the correct noun with a fragment to catch students who stop after the first check.

### When the possessive is right

Do not reject every possessive. Ask what the phrase really describes. In *Painted bright yellow, the school's front door...*, the door was painted, so *the school's front door* is correct. Pronouns in the opening phrase are clues: *its, their, his* tell you which noun is meant.

### Worked example

> Translated into twelve languages, [the scientist's first book] brought its author international fame.
>
> NO CHANGE / the scientist, whose first book / the scientist was famous for a book that / the scientist's first book, it

**Step 1.** What was translated? A book, not a person, so the first noun must be *book*.
**Step 2.** *The scientist's first book* makes *book* the noun, and the sentence keeps its main verb, *brought*.
**Step 3.** Answer: **NO CHANGE**.

The *whose* version leaves no main verb and makes the scientist the thing translated. The version ending in *it* repeats the subject.`,
    },
    {
      id: 'evmt2-q1',
      type: 'quiz' as const,
      question: `Raised on a sheep farm in the hills, [the novelist's books often describe] sudden changes in mountain weather.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `the novelist often describes`,
        `the novelist, whose books often describe`,
        `the books by the novelist often describe`,
      ],
      correctAnswer: 1,
      explanation: `The one raised on a farm is the novelist, so "the novelist" must be the noun after the comma. In the original the noun is "books," because a possessive only describes the noun after it, and "the books by the novelist" keeps that error. "The novelist, whose books often describe" starts correctly but leaves the sentence with no main verb.`,
    },
    {
      id: 'evmt2-q2',
      type: 'quiz' as const,
      question: `Repainted with three hundred small gold stars, [the theater's ceiling] once again resembles a night sky.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `the theater, whose ceiling`,
        `the theater's ceiling, it`,
        `the theater now has a ceiling that`,
      ],
      correctAnswer: 0,
      explanation: `The thing painted with stars to look like a night sky is the ceiling, and "the theater's ceiling" puts "ceiling" right after the comma, so the sentence is correct. "The theater now has a ceiling that" makes the whole building the thing repainted, and "the theater, whose ceiling" does the same and leaves no main verb. Adding "it" repeats the subject.`,
    },
    {
      id: 'evmt2-place',
      type: 'text' as const,
      content: `### Phrases in the middle: verb or noun?

A prepositional phrase (*with a net, through a scope, in a jar*) attaches to the nearest noun. If it tells how the action was done, it must sit by the verb, not after a noun that already has its own describing phrase.

- Wrong: *The fisher caught a trout jumping upstream with a net.* (the trout has the net)
- Right: *Using a net, the fisher caught a trout jumping upstream.*

Test each choice by asking what the phrase now touches. Often two choices move the phrase but leave it beside the wrong noun.

### Stacked describing words

When two describing words sit together, decide each one separately.

- The **last** word describes the verb (adverb), or a noun after a linking verb such as *was, seems, looks* (adjective): *was unusually **thorough***.
- The **first** word describes the second word, so it is an adverb: ***unusually** thorough*.

With a comparison, add the count: two things take *more* or *-er*, three or more take *most* or *-est*. Adverbs made by adding *-ly* to an adjective take *more* and *most*, not *-er*: *more quickly*. (*Early* is different: *earlier*.)

### Worked example

> Of the two chefs, Imani plated the dishes [more neat and quick].
>
> NO CHANGE / more neatly and quickly / most neatly and quickly / neater and quicker

**Step 1.** The words describe *plated*, a verb, so both are adverbs: *neatly* and *quickly*.
**Step 2.** Two chefs: *more*, not *most*.
**Step 3.** Answer: **more neatly and quickly**.

*Neater and quicker* uses adjectives for an action, and *most* treats two as a larger group. The trap in pairs is fixing one word and leaving the other.`,
    },
    {
      id: 'evmt2-q3',
      type: 'quiz' as const,
      question: `From the fire tower, the ranger [spotted a bear eating berries through their binoculars].

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `spotted a bear through their binoculars eating berries`,
        `spotted through their binoculars a bear eating berries`,
        `spotted a bear that was eating berries through their binoculars`,
      ],
      correctAnswer: 2,
      explanation: `The binoculars belong to the ranger's act of spotting, so "through their binoculars" must sit next to "spotted," away from the bear. The original and the "that was eating" version say the bear ate berries through binoculars. Placing the phrase right after "a bear" makes the binoculars the thing "eating berries."`,
    },
    {
      id: 'evmt2-q4',
      type: 'quiz' as const,
      question: `Of the three apprentices in the workshop, Jun sanded the tabletops [most careful and even].

Which choice is correct?`,
      options: [`NO CHANGE`, `more carefully and evenly`, `most careful and evenly`, `most carefully and evenly`],
      correctAnswer: 3,
      explanation: `Both words tell how Jun "sanded," a verb, so both must be adverbs: "carefully" and "evenly." Three apprentices are compared, so the superlative "most" is right, not "more." The original uses two adjectives, and "most careful and evenly" fixes only the second word.`,
    },
  ],
}
