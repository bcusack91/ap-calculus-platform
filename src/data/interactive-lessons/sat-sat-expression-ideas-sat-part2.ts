export const satExpressionPart2Data = {
  topicSlug: 'sat-expression-ideas-sat',
  sections: [
    {
      id: 'ei2-intro',
      type: 'text' as const,
      content: `# Transitions

**Part 1 of 3 — Contrast, Concession, and Replacement**

A transition question gives a short text with a blank and asks, "Which choice completes the text with the most logical transition?" The method never changes: read the sentences on both sides of the blank, say in your own words how the second relates to the first, and only then look at the choices.

### Three Kinds of "But"

| Relationship | What the second sentence does | Transitions |
|---|---|---|
| **Contrast** | Puts a *second thing* beside the first and shows how it differs | by contrast, in contrast, on the other hand, however |
| **Concession** | Reports something that is true *despite* the first sentence | nevertheless, nonetheless, even so, still, however |
| **Replacement** | Says what is true *in place of* something just denied | instead, rather |

### Worked Example: Contrast

> A violin's strings are set vibrating by a bow drawn across them, so a note can be held for as long as the bow keeps moving. A piano's strings, ______ are struck once by a felt hammer, and each note begins to fade the moment it sounds.
>
> Which choice completes the text with the most logical transition?
>
> by contrast, · nevertheless, · instead, · therefore,

**In your own words:** two instruments, one feature (how the strings are sounded), and they differ. That is a contrast.

- **by contrast,** is correct: it sets the piano beside the violin.
- **nevertheless,** (concession) needs an obstacle, and nothing about a violin makes a piano's hammers surprising.
- **instead,** (replacement) needs something denied first, and the text never says the piano is not bowed.
- **therefore,** (cause) fails: bowing a violin does not cause a piano's strings to be struck.

"However" fits both contrast and concession. When two "but" words appear among the choices, name the exact kind of "but."

### Worked Example: Which "But"?

> Critics dismissed the film when it was released in 1968. ______ it has since become one of the most closely studied works of its decade.
>
> Nevertheless, · By contrast, · Instead, · Therefore,

One film, and its later standing is true *despite* its poor reception: a concession, so **Nevertheless,** is correct. **By contrast,** needs a second subject set beside the first, and both sentences are about the same film. **Instead,** needs something denied first.`
    },
    {
      id: 'ei2-quiz',
      type: 'multiple-choice' as const,
      content: '**Contrast and Concession Practice**',
      exercise: {
        questions: [
          {
            question: `Engineers expected the lighter bridge design to sway more in strong winds than the heavier original. ______ in wind-tunnel tests, the lighter design proved the steadier of the two.

Which choice completes the text with the most logical transition?`,
            options: ['For instance,', 'Thus,', 'However,', 'Likewise,'],
            correctAnswer: 2,
            explanation: `The engineers predicted more sway, and the tests showed the opposite, so the second sentence pushes against the first: "However" fits. The test result is not an example of the prediction ("For instance"), it is not caused by the prediction ("Thus"), and it is not a parallel case ("Likewise").`
          },
          {
            question: `The first trial of the new malaria vaccine enrolled only 200 volunteers, a small number for a medical study. ______ the results were strong enough that regulators approved a much larger trial within months.

Which choice completes the text with the most logical transition?`,
            options: ['Conversely,', 'Nonetheless,', 'Therefore,', 'For example,'],
            correctAnswer: 1,
            explanation: `A small trial is a reason to doubt the results, yet regulators approved a larger trial anyway: a concession, so "Nonetheless" fits. "Conversely" needs a second thing set against the first, and there is only one trial. A small sample does not cause approval ("Therefore"), and the approval is not an example of a small sample ("For example").`
          }
        ]
      }
    },
    {
      id: 'ei2-text2',
      type: 'text' as const,
      content: `## Choosing the Right Kind of "But"

### Worked Example: Concession

> The earliest known recording of a human voice, made in 1860, lasts only ten seconds and is so faint that no one could play it back for almost 150 years. ______ historians of sound treat it as a landmark, since it shows that voices were being captured years before the phonograph was invented.
>
> Which choice completes the text with the most logical transition?
>
> By contrast, · Nevertheless, · Instead, · Consequently,

**In your own words:** one recording; first its weaknesses, then a judgment that holds anyway.

- **Nevertheless,** is correct: the recording matters *despite* its weaknesses.
- **By contrast,** needs a second subject, and there is only one recording.
- **Instead,** needs something denied and then replaced. Nothing is denied.
- **Consequently,** would make the faintness the *reason* it is a landmark.

### Worked Example: Replacement

> The museum did not put the fragile map on display. ______ it hung a full-size photograph in the gallery and kept the original in a dark, climate-controlled drawer.
>
> Which choice completes the text with the most logical transition?
>
> Similarly, · As a result, · Nevertheless, · Instead,

The first sentence says what did **not** happen; the second says what happened in its place. That is replacement, so **Instead,** is correct ("Rather," works the same way). "Nevertheless," fails: hanging a photograph is no surprise after a decision not to show the map. "As a result," fails: sentence two is the other half of one decision, not its effect. "Similarly," needs a parallel case.

### Three Quick Tests

| Ask | If yes |
|---|---|
| Two subjects compared on one feature? | by contrast / on the other hand |
| An obstacle, and a result that holds anyway? | nevertheless / even so / still |
| A "not," then what is true in its place? | instead / rather |`
    },
    {
      id: 'ei2-quiz2',
      type: 'multiple-choice' as const,
      content: '**Contrast, Concession, and Replacement Challenge**',
      exercise: {
        questions: [
          {
            question: `Most frogs lay their eggs in water, and their young hatch as swimming tadpoles. The coquí frog of Puerto Rico, ______ lays its eggs on land, and its young hatch as tiny frogs.

Which choice completes the text with the most logical transition?`,
            options: ['nevertheless,', 'as a result,', 'for example,', 'by contrast,'],
            correctAnswer: 3,
            explanation: `The text sets two subjects side by side, most frogs and the coquí, on the same feature: where eggs are laid and how the young hatch. That is a contrast. "Nevertheless" would need an obstacle the coquí overcomes, "as a result" would make the coquí's habits a consequence of other frogs' habits, and the coquí is an exception to the first sentence, not an example of it.`
          },
          {
            question: `Visitors to the chapel long assumed that the dull browns of its ceiling paintings were the work of time, the pigments having faded over four centuries. The pigments had not faded. ______ they lay under a film of candle soot, and when restorers cleaned it away, the colors proved nearly as bright as on the day they were applied.

Which choice completes the text with the most logical transition?`,
            options: ['Rather,', 'Even so,', 'For example,', 'As a result,'],
            correctAnswer: 0,
            explanation: `The sentence before the blank denies something (the pigments had not faded), and the sentence after it gives the true account in its place, so "Rather" fits. "Even so" would need the soot to be surprising in light of the unfaded pigments, when it is in fact the explanation. The soot is not an example of unfaded pigment, and it was not caused by the pigments' failure to fade.`
          }
        ]
      }
    }
  ]
};
