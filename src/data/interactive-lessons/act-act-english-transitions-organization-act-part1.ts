export const actEngTransOrgPart1Data = {
  topicSlug: 'act-english-transitions-organization-act',
  sections: [
    {
      id: 'eto1-relationship',
      type: 'text' as const,
      content: `# Transitions & Organization

**Part 1 of 3 — Transition Words**

You can spot a transition question from the choices: four transition words with the same punctuation, such as *However, / Therefore, / Moreover, / For example,*. Grammar cannot decide it. Meaning does.

### The method

1. **Cover the transition.** Read the sentence before it and the sentence it begins.
2. **Name the relationship** in one plain word before you look at the choices.
3. Pick the choice that matches that word.

| Relationship | Plain test | Transitions |
|---|---|---|
| **Contrast** | "but" fits | however, nevertheless, still, instead |
| **Addition** | "and" fits | also, moreover, in addition, similarly |
| **Cause** | "so" fits | therefore, thus, consequently, as a result |

### Worked example

> The ferry to Marlow Island runs only twice a day. [Moreover,] most visitors plan their whole trip around its timetable.

- NO CHANGE
- However,
- As a result,
- For example,

Cover "Moreover" and try the plain tests. Few ferries, **so** visitors plan around them. That works: the relationship is cause, and **As a result,** is correct.

"Moreover" only stacks a second fact on the first, and "However" says the two ideas clash.

### Cross out the twins

If two choices mean the same thing (*Therefore* and *Consequently*, or *However* and *Nevertheless*), neither can be the single right answer. Cross out both.

### The trap

The printed word sounds fine because you read it first, and a wrong transition is still good grammar. Name the relationship before you look.`
    },
    {
      id: 'eto1-q1',
      type: 'quiz' as const,
      question: `Wind turbines on the ridge now supply half of the town's electricity. [Therefore,] many residents still object to the noise the blades make.

Which choice is correct?`,
      options: [`NO CHANGE`, `Similarly,`, `Nevertheless,`, `For example,`],
      correctAnswer: 2,
      explanation: `The turbines help the town, but residents still object: "but" fits, so the relationship is contrast and "Nevertheless" is correct. "Therefore" would mean the electricity supply causes the objections. "Similarly" treats a benefit and a complaint as alike, and objecting to noise is not an example of supplying electricity.`
    },
    {
      id: 'eto1-q2',
      type: 'quiz' as const,
      question: `The new library branch stays open until midnight during exam weeks. [In addition,] it lends laptops to students who do not own one.

Which choice is correct?`,
      options: [`NO CHANGE`, `In contrast,`, `As a result,`, `For instance,`],
      correctAnswer: 0,
      explanation: `Both sentences list services the branch offers, so "and" fits and the addition word "In addition" is already correct. "In contrast" would mean the two services oppose each other. Late hours do not cause laptop lending, so "As a result" fails, and lending laptops is not an example of staying open late, so "For instance" fails.`
    },
    {
      id: 'eto1-finer',
      type: 'text' as const,
      content: `### Three more relationships

| Relationship | What the second sentence does | Transitions |
|---|---|---|
| **Example** | gives one case of a general claim | for example, for instance |
| **Sequence** | comes next in time | first, then, next, later, finally |
| **Restatement** | says the same idea again, more plainly or more strongly | in other words, in fact |

"For example" needs a **general claim** right before it. Sequence words must match the real order of events.

### When no transition is needed

Sometimes the second sentence simply carries on. Then the right answer is the choice with no transition (or "DELETE the bracketed portion").

> Ines unlocked the workshop at dawn. [Therefore, she] swept the sawdust from the bench and laid out her chisels.

- NO CHANGE
- Nevertheless, she
- For instance, she
- She

Unlocking a door does not cause sweeping, clash with it, or give an example of it. Ines just does the next thing, so **She** is correct. When one choice is the plain sentence, test it first.

### Although and however

Both signal contrast, but they are built differently.

- **Although** (like *though* and *while*) begins a clause that cannot stand alone: *Although the soup was cold, we finished it.*
- **However** begins a complete sentence, after a period or semicolon: *The soup was cold. However, we finished it.*

One contrast needs one signal. *Although the soup was cold, however, we finished it* uses two, so it is wrong.

### The trap

"For example" tempts whenever the second sentence is more specific. Check that it is truly **one case of the claim**. If it restates the claim, use "in other words." If it is the exception, use "however."`
    },
    {
      id: 'eto1-q3',
      type: 'quiz' as const,
      question: `Many desert animals avoid the midday heat. [Transition] the kit fox spends the daylight hours in a burrow and hunts only after sunset.

Which transition best fits here?`,
      options: [`Nevertheless,`, `For example,`, `In addition,`, `Consequently,`],
      correctAnswer: 1,
      explanation: `The first sentence makes a general claim about desert animals, and the kit fox is one case of it, so "For example" is correct. "Nevertheless" would mean the fox goes against the claim. "In addition" presents the fox as a separate second point, and "Consequently" would mean other animals' habits cause the fox's behavior.`
    },
    {
      id: 'eto1-q4',
      type: 'quiz' as const,
      question: `Marisol tuned her violin backstage. [However, she] walked to the center of the stage and nodded to the pianist.

Which choice is correct?`,
      options: [`NO CHANGE`, `For instance, she`, `In other words, she`, `She`],
      correctAnswer: 3,
      explanation: `Walking onstage is simply the next thing Marisol does, so no signal word is needed and the plain "She" is correct. "However" claims that walking onstage clashes with tuning the violin. "For instance" treats the walk as an example of tuning, and "In other words" treats it as a restatement of tuning.`
    }
  ]
}
