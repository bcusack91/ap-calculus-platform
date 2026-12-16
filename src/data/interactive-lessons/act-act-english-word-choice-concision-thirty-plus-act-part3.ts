export const lessonData = {
  topicSlug: 'act-english-word-choice-concision-thirty-plus-act',
  sections: [
    {
      id: 'ewct3-tone',
      type: 'text' as const,
      content: `# Word Choice & Concision: 30+

**Part 3 of 3 — Tone, Connotation and Hard Combinations**

Reminder: a tone item wants the choice that sounds like the rest of the passage, neither slangy nor inflated.

### Tone runs both ways

Easy tone items put slang in a formal passage. Hard ones reverse it: a first-person, joking story where the stiff, formal choice is the misfit. Read two sentences before the bracket and decide the register first: *I*, contractions and jokes mean relaxed; data and third person mean formal.

### Connotation with a distant clue

When three choices share a dictionary meaning, the attitude decides. The clue is often not beside the bracket: it sits in the next sentence or in the stem ("the critical view", "the reviewer's admiration").

1. Find the clue and mark it praise or criticism.
2. Drop every choice with the wrong charge.
3. Of the rest, keep the one whose meaning fits the facts.

### Worked hard example

> The new manager was [thorough], reviewing every receipt herself before approving any purchase. Within a month, staff complained that simple orders took weeks.

Which choice best fits the critical view of the manager that the paragraph reports?

- NO CHANGE
- careful
- controlling
- diligent

**Clue.** The second sentence reports complaints: the view is critical.

**Charge.** *Thorough*, *careful* and *diligent* all praise. Only *controlling* criticizes, and insisting on checking every receipt herself fits it.

**Answer: controlling.** The trap is choosing the word that best matches "reviewing every receipt" without reading the complaint that follows.

### The trap

Strong readers pick the most exact synonym of the original. On a connotation item, the original's meaning may be right and its feeling wrong.`,
    },
    {
      id: 'ewct3-q1',
      type: 'quiz' as const,
      question: `The judges praised the young violinist's [showy] performance of the sonata, noting that she never added a single note the composer had not written.

Which choice best conveys the judges' admiration?`,
      options: [`NO CHANGE`, `timid`, `disciplined`, `rigid`],
      correctAnswer: 2,
      explanation: `The judges praise her for playing exactly what was written, which is restraint, and "disciplined" names that quality as a strength. "Showy" suggests added flourishes, the opposite of the facts. "Timid" and "rigid" fit the restraint but criticize it, while the sentence calls for praise.`,
    },
    {
      id: 'ewct3-q2',
      type: 'quiz' as const,
      question: `My grandfather still drives his 1979 pickup everywhere, even though the heater quit around my tenth birthday. On winter mornings he hands me a blanket and [tells me to think warm thoughts].

Which choice best maintains the tone of the passage?`,
      options: [
        `NO CHANGE`,
        `advises that I envision elevated temperatures`,
        `recommends a mental strategy for thermal comfort`,
        `suggests that I contemplate warmth deliberately`,
      ],
      correctAnswer: 0,
      explanation: `The passage is a relaxed, gently funny first-person story, and "tells me to think warm thoughts" keeps that voice. "Envision elevated temperatures" and "a mental strategy for thermal comfort" are inflated, using clinical wording for a joke. "Contemplate warmth deliberately" is also too stiff for the narrator's voice.`,
    },
    {
      id: 'ewct3-combine',
      type: 'text' as const,
      content: `### Combining three sentences

Hard combining items give three sentences. Every fact must survive, the logic must stay true, and the result must be one correct sentence.

**Method**

1. Choose the main clause: usually the newest or most important action.
2. Fold the other facts in as an appositive (*Ana Ruiz, a nurse,*), a phrase (*after closing in 1958*) or a *who* / *which* clause.
3. Check the link word against the original logic: time (*after*), contrast (*although*), cause (*because*). Never add a cause the sentences did not state.
4. If the choice opens with a modifier, the noun right after the comma must be the one it describes.

### Worked hard example

> The old textile mill closed in 1958. It stood empty for decades. Last year, it reopened as a public library.

- The old textile mill closed in 1958, it stood empty for decades and reopened last year as a public library.
- Closed in 1958, decades passed before the old textile mill reopened last year as a public library.
- Because it closed in 1958 and stood empty for decades, the old textile mill reopened last year as a public library.
- After closing in 1958 and standing empty for decades, the old textile mill reopened last year as a public library.

**First choice:** two full sentences joined by only a comma: a comma splice.

**Second:** "Closed in 1958" sits beside "decades": a dangling modifier.

**Third:** grammatical and short, but closing did not cause the reopening: a wrong link.

**Answer: the fourth.** A time link keeps the true order, and the mill is the subject beside the opener.

### The trap

The wrong-link choice is often the cleanest sentence on the page. Strong students check grammar, see none, and stop. Always ask whether *because* or *although* says something the original sentences said.`,
    },
    {
      id: 'ewct3-q3',
      type: 'quiz' as const,
      question: `The village of Corran lost its only bakery in 2015. Residents then formed a cooperative. The cooperative reopened the bakery two years later.

Which choice most effectively combines the three sentences?`,
      options: [
        `The village of Corran lost its only bakery in 2015, residents formed a cooperative that reopened it two years later.`,
        `After the village of Corran lost its only bakery in 2015, residents formed a cooperative that reopened it two years later.`,
        `Having lost its only bakery in 2015, a cooperative formed by residents of Corran reopened it two years later.`,
        `Because residents formed a cooperative, the village of Corran lost its only bakery in 2015 and reopened it later.`,
      ],
      correctAnswer: 1,
      explanation: `"After" keeps the true order of events, and "a cooperative that reopened it" folds in the third sentence. The version that opens "The village of Corran lost" joins two full sentences with only a comma, a comma splice. The "Having lost" version makes the cooperative the thing that lost the bakery, and the "Because" version invents a cause and reverses the events.`,
    },
    {
      id: 'ewct3-q4',
      type: 'quiz' as const,
      question: `Hollis Reed is a marine biologist. Last summer she tagged forty sea turtles. She tracked them by satellite.

Which choice most effectively combines the three sentences?`,
      options: [
        `A marine biologist, forty sea turtles were tagged by Hollis Reed last summer and tracked by satellite.`,
        `Hollis Reed is a marine biologist, and last summer she tagged forty sea turtles, and she tracked them by satellite.`,
        `Hollis Reed tagged forty sea turtles last summer, a marine biologist, and tracked them by satellite.`,
        `Last summer, marine biologist Hollis Reed tagged forty sea turtles and tracked them by satellite.`,
      ],
      correctAnswer: 3,
      explanation: `Placing "marine biologist" before the name and sharing the subject between "tagged" and "tracked" keeps every fact in one sentence. "A marine biologist, forty sea turtles" makes the turtles the biologist, a dangling modifier. The "and ... and she" version is a wordy chain, and "last summer, a marine biologist," sets the label beside "summer" instead of the name.`,
    },
  ],
}
