export const lessonData = {
  topicSlug: 'act-english-transitions-organization-foundations-act',
  sections: [
    {
      id: 'etof1-teach',
      type: 'text' as const,
      content: `# Transitions & Organization: Foundations

**Part 1 of 2 — Transition Words**

A **transition** is a word or phrase that shows how two ideas connect. *However*, *therefore* and *for example* are transitions. You can spot a transition question from the choices: four transition words, each with the same comma. Every choice is good grammar, so grammar cannot help. Only the meaning of the two sentences can.

### Five relationships

Two sentences can connect in five main ways. Each way has a plain test.

| Relationship | Plain test | Transitions |
|---|---|---|
| **Contrast** | "but" fits | however, nevertheless, still |
| **Addition** | "and" fits | also, in addition, similarly |
| **Cause** | "so" fits | therefore, as a result, consequently |
| **Example** | the second sentence is one case of the first | for example, for instance |
| **Sequence** | the second step comes next in time | first, then, next, finally |

"For example" needs a **general statement** first, such as *Our town has many parks.* The next sentence then names one of them.

### The method

1. **Cover the transition** with your finger.
2. Read the sentence before it and the sentence after it.
3. Try the plain tests. Which one makes sense?
4. Pick the choice from that row of the table.

### Worked example 1

> The bus broke down on the highway. [Transition] the team arrived an hour late for the game.

- However,
- For example,
- As a result,
- Similarly,

**Step 1.** Cover the blank.

**Step 2.** The bus broke down. The team was late.

**Step 3.** Try "so": *The bus broke down, so the team was late.* That makes sense.

**Step 4.** "So" means cause. The answer is **As a result,**.

### Worked example 2

> The forecast promised a sunny afternoon. [Therefore,] heavy rain fell from noon until dark.

- NO CHANGE
- Nevertheless,
- Also,
- For instance,

**Step 1.** Cover "Therefore."

**Step 2.** Sun was promised. Rain fell.

**Step 3.** Try "but": *Sun was promised, but rain fell.* That makes sense.

**Step 4.** "But" means contrast. The answer is **Nevertheless,**.

### NO CHANGE and new paragraphs

**NO CHANGE** keeps the word that is already there. Test it like any other choice; sometimes the printed word is right. When the transition starts a new paragraph, compare the **last sentence of the paragraph before** with the first sentence of the new one.

### The beginner's trap

The printed word sounds right because you read it first, and a wrong transition still sounds like a normal sentence. Always say the test word ("but," "and," "so") **before** you look at the choices.`,
    },
    {
      id: 'etof1-q1',
      type: 'quiz' as const,
      question: `The school's heating system broke on Monday morning. [Therefore,] classes were moved to the warm gym for the rest of the day.

Which choice is correct?`,
      options: [`NO CHANGE`, `In contrast,`, `Also,`, `For instance,`],
      correctAnswer: 0,
      explanation: `The broken heat caused the move to the gym: "so" fits, and the cause word "Therefore" is already correct. "In contrast" would mean the two facts clash, when one simply leads to the other. "Also" just adds a second fact, and moving classes is not an example of a broken heater, so "For instance" fails.`,
    },
    {
      id: 'etof1-q2',
      type: 'quiz' as const,
      question: `...For six years, the old swimming pool on Birch Avenue sat empty, and weeds grew through cracks in its floor.

[Transition] a group of parents raised enough money to fix the pool, and it opened again last June.

Which choice provides the most logical opening for the new paragraph?`,
      options: [`Similarly,`, `For example,`, `However,`, `In addition,`],
      correctAnswer: 2,
      explanation: `The paragraph before ends with an empty, broken pool, and the new paragraph says the pool was fixed and reopened: "but" fits, so the contrast word "However" is correct. "Similarly" and "In addition" treat the repair as one more fact of the same kind as the neglect. Fixing the pool is not an example of the pool sitting empty, so "For example" fails.`,
    },
    {
      id: 'etof1-q3',
      type: 'quiz' as const,
      question: `Our town holds several free events for families each summer. [Transition] a band plays in Lake Park every Friday night in July.

Which transition best fits here?`,
      options: [`However,`, `As a result,`, `Instead,`, `For example,`],
      correctAnswer: 3,
      explanation: `The first sentence makes a general statement about free summer events, and the Friday band is one of those events, so "For example" is correct. "However" and "Instead" are contrast words, but the band agrees with the first sentence. "As a result" would mean the events cause the band to play, when the band is one of the events.`,
    },
    {
      id: 'etof1-q4',
      type: 'quiz' as const,
      question: `To plant a bean seed, first poke a hole about an inch deep in the soil. [However,] drop the seed into the hole and cover it gently.

Which choice is correct?`,
      options: [`NO CHANGE`, `Next,`, `For example,`, `As a result,`],
      correctAnswer: 1,
      explanation: `The sentences give two steps in order, so the sequence word "Next" is correct. "However" would mean the second step goes against the first, but the steps work together. Dropping in the seed is not an example of poking a hole, and poking a hole does not cause the next step, so "For example" and "As a result" both fail.`,
    },
  ],
}
