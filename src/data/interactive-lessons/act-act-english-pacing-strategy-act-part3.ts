export const actEngPacingPart3Data = {
  topicSlug: 'act-english-pacing-strategy-act',
  sections: [
    {
      id: 'eps3-pacing',
      type: 'text' as const,
      content: `# English Strategy & Pacing

**Part 3 of 3 — Pacing and Common Traps**

### The clock

Fifty questions in 35 minutes is **42 seconds each**. Checkpoint: be near question 25 when 17 minutes have gone.

### Two passes

- **Pass 1.** Answer every question as you read. Rule questions should take 15 to 30 seconds: scan, apply the rule, mark. If a question still has you stuck after a minute, cross out what you can, **mark your best guess**, circle the number and move on. There is no penalty for a wrong answer, so never leave a blank.
- **Pass 2.** Use the time that is left on the circled questions.

### Questions with a stem: do the job it names

Most questions show only the four choices. When a question has a stem, the stem names a goal, and usually three of the choices are good sentences that do some other job.

1. Find the goal words in the stem.
2. Test each choice against those words and nothing else.

### Worked example

> Ines spent the summer repairing her grandfather's rowboat. [She worked on it nearly every day.]

Which choice best shows that the repair was difficult work?

- NO CHANGE
- She had loved the boat since she was small.
- She sanded the hull until her hands blistered.
- She finished it a week before school began.

**Reasoning.** The goal words are "difficult work." Only blistered hands show difficulty, so that choice is the answer. The others fit the story, but they are about how often she worked, how she felt, and when she finished.

### The trap

Picking the most interesting or most detailed sentence. The goal words decide. For a question about a whole paragraph or the whole essay, finish reading that part before you answer.`
    },
    {
      id: 'eps3-q1',
      type: 'quiz' as const,
      question: `The corner bakery opens at five each morning. [It is located on Harbor Street.]

Which choice best emphasizes how popular the bakery is?`,
      options: [
        `NO CHANGE`,
        `Its ovens were installed in the 1950s.`,
        `By six, the line reaches the corner.`,
        `The owner trained as a pastry chef.`,
      ],
      correctAnswer: 2,
      explanation: `The goal words are "how popular." A line that reaches the corner an hour after opening shows many customers, so it does the job. The street address, the age of the ovens and the owner's training are all sensible details about a bakery, but none of them says anything about how many people want to buy there.`
    },
    {
      id: 'eps3-q2',
      type: 'quiz' as const,
      question: `The free concert in Lindqvist Park [drew a great many people].

Which choice gives the most specific information about the size of the crowd?`,
      options: [
        `NO CHANGE`,
        `was attended by a huge audience`,
        `drew more people than expected`,
        `drew nearly four thousand listeners`,
      ],
      correctAnswer: 3,
      explanation: `The goal words are "most specific" and "size of the crowd," and only a number is specific about size: nearly four thousand listeners. "A great many people" and "a huge audience" say the crowd was large without saying how large. "More people than expected" compares the crowd with a guess that the reader is never told.`
    },
    {
      id: 'eps3-traps',
      type: 'text' as const,
      content: `### Trap 1: it sounds right

Everyday speech is full of forms the ACT marks wrong: "me and my sister went," "could of," "the reason is because." They sound right because you hear them all the time. Check with a rule, not with your ear: drop the other person ("me went" fails), and remember that "of" is never a verb.

### Trap 2: the fix that breaks something else

A wrong choice often repairs the error you spotted and leaves, or adds, another one. Before you move on, **put your answer into the sentence and reread it to the period**.

### Worked example

> The orchard, planted by the town's first [settlers still produce] apples every fall.

Which choice is correct?

- NO CHANGE
- settlers, still produce
- settlers, still produces
- settlers still produces

**Reasoning.** The scan shows two differences: a comma after "settlers," and "produce" or "produces."

- **Comma.** "Planted by the town's first settlers" interrupts the sentence and opens with a comma, so it must close with one. Cross out the two choices with no comma.
- **Verb.** The subject is "orchard," which is singular: "produces."

"Settlers, still produce" fixes the comma and keeps the wrong verb. "Settlers still produces" fixes the verb and not the comma. Only **settlers, still produces** fixes both.

### Trap 3: right verdict, wrong reason

On "Should the writer add (or delete) this sentence?" questions, decide yes or no first. Two choices will share your verdict. Then read each reason as a claim about the passage: it must be **true**, and it must be the reason that matters. A "No, because it repeats an earlier point" is wrong if nothing was repeated, even when "No" is right.`
    },
    {
      id: 'eps3-q3',
      type: 'quiz' as const,
      question: `After practice, the coach asked Dario and [I] to carry the equipment back to the bus.

Which choice is correct?`,
      options: [`NO CHANGE`, `myself`, `me`, `we`],
      correctAnswer: 2,
      explanation: `"Dario and I" sounds polished, which is the trap. Drop the other person and listen again: "the coach asked I to carry" fails, and "the coach asked me to carry" works, because the pronoun is the object of "asked." "We" is a subject form like "I," and "myself" needs an earlier "I" in the sentence to refer back to.`
    },
    {
      id: 'eps3-q4',
      type: 'quiz' as const,
      question: `My [neighbors dog, barks] whenever the mail carrier comes up the walk.

Which choice is correct?`,
      options: [`NO CHANGE`, `neighbor's dog barks`, `neighbor's dog, barks`, `neighbors dog barks`],
      correctAnswer: 1,
      explanation: `Two things change across the choices: the apostrophe and the comma. The dog belongs to the neighbor, so the apostrophe is needed, and no comma may separate the subject "dog" from its verb "barks." "Neighbor's dog, barks" fixes the apostrophe and keeps the bad comma; "neighbors dog barks" removes the comma and leaves out the apostrophe. Only one choice fixes both.`
    },
    {
      id: 'eps3-recap',
      type: 'text' as const,
      content: `### The whole routine

- Read from the top and finish each sentence before you look at the choices.
- Scan the choices to see what is tested, then apply that one rule.
- Test NO CHANGE like any other choice.
- Shortest wins only among choices that are correct and say the same thing.
- A stem names the job. Do that job.
- Put your answer in and reread to the period.`
    },
  ],
}
