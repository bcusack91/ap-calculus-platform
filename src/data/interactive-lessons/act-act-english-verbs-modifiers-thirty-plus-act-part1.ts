export const lessonData = {
  topicSlug: 'act-english-verbs-modifiers-thirty-plus-act',
  sections: [
    {
      id: 'evmt1-helpers',
      type: 'text' as const,
      content: `# Verbs, Modifiers & Parallelism: 30+

**Part 1 of 3 — Hidden Helpers and Time Clues**

Reminder: after *has, have, had*, use the past participle (*gone, begun, written*), never the simple past. Hard items hide the helping verb or plant two errors in one choice.

### Where the helper hides

- **Passive voice.** When the subject receives the action, the verb is *was, were, is, been* + participle: *was **sung**, were **hidden***. A *by* phrase is the usual signal.
- **Inverted conditionals.** *Had we known* means *If we had known*. The subject sits between *had* and the verb, so the ear misses the helper.
- **Since and for.** A span that reaches the present needs *has* or *have*, then the participle.

### Worked example

> Over the past decade, the town library [grew] from one room to three floors, and it is still expanding.
>
> NO CHANGE / has grew / has grown / had grown

**Tense.** *Over the past decade* plus *is still expanding* means a span that reaches now, so the helper is *has*. That removes *grew* (finished) and *had grown* (before another past event).
**Form.** After *has*, use the participle. Answer: **has grown**.

The trap: strong students fix the tense and stop. *Has grew* has the right helper and the wrong form.

### Two-error choices

When the four choices vary in two ways (helper and form, or voice and form), settle one at a time. Form first: cross out every simple past that follows a helper. Then decide the helper or the voice from the meaning. If the subject did not perform the action (*the mural, painted by students*), a choice with *has* + participle is grammatical but says the wrong thing.`,
    },
    {
      id: 'evmt1-q1',
      type: 'quiz' as const,
      question: `The letters, which [were hid] beneath the floorboards of the farmhouse for nearly a century, were finally discovered during a renovation in 2021.

Which choice is correct?`,
      options: [`NO CHANGE`, `have hidden`, `were hidden`, `had hid`],
      correctAnswer: 2,
      explanation: `The letters did not hide anything; someone hid them, so the verb is passive, and after "were" the verb "hide" takes its participle, "hidden." "Were hid" and "had hid" put the simple past after a helping verb. "Have hidden" uses the participle but makes the letters the ones doing the hiding and shifts to the present.`,
    },
    {
      id: 'evmt1-q2',
      type: 'quiz' as const,
      question: `Had the pilots [took] off one hour later, they would have met the storm head-on over the mountains.

Which choice is correct?`,
      options: [`NO CHANGE`, `taken`, `take`, `have taken`],
      correctAnswer: 1,
      explanation: `"Had the pilots" is the helping verb "had" moved in front of its subject, the same as "If the pilots had," so the main verb must be the participle "taken." "Took" is the simple past and "take" is the base form; neither can follow "had." "Have taken" adds a second helping verb that has no place after "had."`,
    },
    {
      id: 'evmt1-time',
      type: 'text' as const,
      content: `### Time clues beat neighbors

The base rule says match the nearby verbs. Hard items break it on purpose: one verb in a consistent passage needs a different tense because a clue moves its time.

- *Each spring the crew **repairs** the docks that ice **damaged** over the winter.* (routine in present; the damage came earlier)
- *The guide **said** the bridge **had collapsed** years before.* (earlier past: *had*)
- *Galileo **argued** that Earth **orbits** the Sun.* (a permanent fact stays present)

### Worked example

> Each Monday the librarian reshelves the books that patrons [return] over the weekend.
>
> NO CHANGE / returned / will return / are returning

**Step 1.** The neighbor is present (*reshelves*). An easy item would stop here.
**Step 2.** *Over the weekend* comes before Monday, so the returning happens before the reshelving.
**Step 3.** Earlier than a present routine is simple past. Answer: **returned**.

The trap is copying the neighbors' tense. Read every time phrase before matching.

### Unreal past: if + had

To describe a past that did not happen, the *if* clause takes **had** + participle and the result clause takes **would have** + participle:

*If the bus **had left** on time, we **would have caught** the ferry.*

Two errors appear here. *Would have* in the *if* clause is wrong (*If the bus would have left*), and the simple past after *had* is wrong (*had went*). The inverted form drops *if*: ***Had** the bus **left** on time, ...*

A tense that sounds close is still wrong: *If the bus has left on time* mixes the present perfect with an unreal past.`,
    },
    {
      id: 'evmt1-q3',
      type: 'quiz' as const,
      question: `If the ferry [would have run] on its regular schedule, the students would have reached the island before the museum closed.

Which choice is correct?`,
      options: [`NO CHANGE`, `had ran`, `has run`, `had run`],
      correctAnswer: 3,
      explanation: `The sentence describes a past that did not happen, so the "if" clause takes "had" plus the participle: "had run." "Would have run" belongs only in the result clause, which already has it. "Had ran" puts the simple past after a helping verb, and "has run" uses the present perfect, which cannot express an unreal past.`,
    },
    {
      id: 'evmt1-q4',
      type: 'quiz' as const,
      question: `The museum guide walks visitors through the old keeper's cottage room by room. In this kitchen, the guide explains, the keeper's family [bakes] bread every morning until the lighthouse closed in 1962.

Which choice is correct?`,
      options: [`NO CHANGE`, `baked`, `has baked`, `will bake`],
      correctAnswer: 1,
      explanation: `The guide's verbs, "walks" and "explains," are present, but "until the lighthouse closed in 1962" places the baking in a finished past, so it must be "baked." "Bakes" copies the guide's present tense and ignores that clue. "Has baked" means the baking continues to now, and "will bake" moves it to the future.`,
    },
  ],
}
