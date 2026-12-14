export const lessonData = {
  topicSlug: 'act-english-transitions-organization-thirty-plus-act',
  sections: [
    {
      id: 'etot1-expectation',
      type: 'text' as const,
      content: `# Transitions & Organization: 30+

**Part 1 of 3 — Transitions That Fool Strong Readers**

Reminder: cover the transition, name the relationship in one plain word ("but," "and," "so"), then choose. On hard items, the sentence before the blank points one way and the paragraph points another.

### Twist 1: contrast with an expectation

A contrast word can push against what the reader **expects**, not against anything the last sentence literally says. When earlier sentences build a pattern (failures, warnings, clean reports), ask what a sensible person would do next. If the sentence after the blank does the opposite, the relationship is contrast.

### Twist 2: one case or the exception

When one item is singled out from a group, "for instance" and "however" both tempt. Ask whether the item **behaves like** the group (example) or **unlike** it (contrast).

### Worked hard example

> Three engineers inspected the dam after the flood and found no damage. A fourth inspection, by a state team, reached the same conclusion. [Transition] the town council voted to close the road across the dam for a full structural review.

- Therefore,
- In fact,
- For instance,
- Even so,

Four clean reports lead a reader to expect the road to stay open. The council closes it anyway, so the relationship is contrast and **Even so,** is correct.

"Therefore" is the trap: inspections followed by a review feel like a chain of cause, but clean reports would not cause a closing. "In fact" would make the closing a stronger version of the reports, and a vote is not an example of an inspection.

### The trap

Strong readers match the transition to the one sentence before the blank. Read from the start of the paragraph.`,
    },
    {
      id: 'etot1-q1',
      type: 'quiz' as const,
      question: `The orchard's apple trees had produced almost no fruit for three straight seasons. An expert from the state university advised the owners to clear the land and plant grapes. [Accordingly,] the Lindqvist family pruned every tree, set out a dozen beehives and waited one more year.

Which choice is correct?`,
      options: [`NO CHANGE`, `For instance,`, `Nonetheless,`, `Similarly,`],
      correctAnswer: 2,
      explanation: `After three bad seasons and advice to clear the land, a reader expects the trees to come down, but the family keeps them, so the contrast word "Nonetheless" is correct. "Accordingly" is the trap: it would mean the family followed the expert's advice, when they did the opposite. Pruning is not an example of the advice, and "Similarly" would make keeping the trees resemble clearing them.`,
    },
    {
      id: 'etot1-q2',
      type: 'quiz' as const,
      question: `Most of the city's early bridges were built of timber, and nearly all of them burned or rotted within fifty years. The Calder Street bridge, [for example,] was built of cut stone in 1841 and still carries traffic today.

Which choice is correct?`,
      options: [`NO CHANGE`, `moreover,`, `as a result,`, `by contrast,`],
      correctAnswer: 3,
      explanation: `The stone bridge that still stands is the exception to the timber bridges that failed, so the contrast phrase "by contrast" is correct. "For example" is tempting because one bridge is singled out, but it behaves unlike the group, not like it. "Moreover" adds it as one more failed bridge, and "as a result" would make the rotting timber the cause of a stone bridge lasting.`,
    },
    {
      id: 'etot1-restate',
      type: 'text' as const,
      content: `### Twist 3: restatement is not an example

"For example" needs **one case** of a broader claim. If the second sentence explains the same idea in plainer words, the answer is **in other words**; if it states the idea more strongly or exactly, **in fact**. Test: could the second sentence stand in for the first? If yes, it is a restatement.

### Worked hard example

> The marsh's raccoons are what ecologists call generalists. [Transition] they will eat almost anything they find, from crayfish to berries to the eggs of nesting ducks.

- For example,
- In other words,
- However,
- As a result,

The second sentence tells what "generalists" means, and it covers all the raccoons, not one case, so **In other words,** is correct. "For example" is the trap, because the list of foods looks like examples. The label does not cause the diet, so "As a result" fails, and nothing contrasts.

### Twist 4: one contrast, one signal

*Although, though, even though* and *while* open a clause that cannot stand alone. *However* and *nevertheless* need a complete sentence before them, after a period or semicolon. A single contrast takes a single signal, so *Though the path was steep, however, we climbed it* is redundant and wrong. When the choices change both words and punctuation, check the meaning first, then the structure.

### Twist 5: no transition at all

If the second sentence just continues the action, the plain choice with no transition is correct. Strong students over-connect, so test the bare version first.

### The trap

A phrase like "for example" or "however" can look right in isolation. Ask what the second sentence **does** to the first: illustrate, restate, oppose or continue.`,
    },
    {
      id: 'etot1-q3',
      type: 'quiz' as const,
      question: `Economists describe the town of Brennick as having an "undiversified" economy. [Transition] the town earns its living from a single business: nearly every job there depends, directly or indirectly, on the paper mill.

Which transition best fits here?`,
      options: [`On the other hand,`, `Similarly,`, `For instance,`, `In other words,`],
      correctAnswer: 3,
      explanation: `The second sentence explains what "undiversified" means for the whole town, so it restates the first idea in plainer words and "In other words" is correct. "For instance" is the trap: the mill looks like one case, but the sentence describes the entire economy, not one example of it. "On the other hand" would set the explanation against the term, and "Similarly" would make it a separate, parallel fact.`,
    },
    {
      id: 'etot1-q4',
      type: 'quiz' as const,
      question: `[Even though the forecast called for sun, nevertheless the crew] packed rain gear for every climber.

Which choice is correct?`,
      options: [
        `NO CHANGE`,
        `Even though the forecast called for sun, the crew`,
        `The forecast called for sun, nevertheless the crew`,
        `Even though the forecast called for sun; the crew`,
      ],
      correctAnswer: 1,
      explanation: `"Even though" and "nevertheless" both signal the same contrast, so using both is redundant; keeping only "Even though" with a comma is correct. Dropping "Even though" and keeping "nevertheless" after a comma joins two complete sentences with a comma splice. The semicolon choice fixes the redundancy but leaves a clause that cannot stand alone on its left side.`,
    },
  ],
}
