export const englangClaimsEvidencePart4Data = {
  topicSlug: 'englang-claims-evidence',
  sections: [
    {
      id: 'englangc4-intro',
      type: 'text' as const,
      content: `
# 📋 Claims and Evidence

**Part 4 of 7 — Qualification and Counterargument**

---

| Section |
|---------|
| 📖 Three Ways to Qualify a Claim |
| Lincoln to Greeley: A Qualified Position |
| ✍️ Qualifying Your Own Claims |

> 🔑 **Key Concept:** A **qualified** claim states exactly how far the writer's position extends. The CED names three tools: **modifiers** that limit degree, scope or certainty; **counterarguments** that the writer concedes, rebuts or refutes; and **alternative perspectives** that the writer acknowledges. Qualifying a claim makes it narrower and harder to knock down, without making it any less of a position.
`
    },
    {
      id: 'englangc4-tools',
      type: 'text' as const,
      content: `
## 📖 Three Ways to Qualify a Claim

### 1. Modifiers

| Modifier limits... | Words | Unqualified vs. qualified |
|---|---|---|
| **Degree** | often, largely, rarely, in part | "Opinions come from our social group." / "Opinions come **largely** from our social group." |
| **Scope** | for most adults, in public schools, on political questions | "People do not think independently." / "People rarely think independently **on political questions**." |
| **Condition** | if, unless, only when, as long as | "Breaking the law is justified." / "Breaking the law is justified **only when** legal remedies have failed." |
| **Certainty** | likely, may, probably | "This policy will reduce crime." / "This policy will **likely** reduce some crimes." |

### 2. Counterarguments: Concede, Rebut, Refute

| Move | What the writer does | Signal phrases |
|---|---|---|
| **Concession** | Accepts all or part of an opposing claim | "Admittedly," "It is true that," "Granted," |
| **Rebuttal** | Offers a contrasting perspective on the opposing argument and its evidence | "Yet," "Even so," "That view overlooks" |
| **Refutation** | Shows, with evidence, that all or part of the opposing argument is false | "In fact," "The record shows," "That figure counts only" |

A concession followed by a rebuttal is a familiar pattern, but they are separate moves. A writer can concede without rebutting, which is a real limit on the claim, or rebut without conceding anything.
`
    },
    {
      id: 'englangc4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which revision qualifies the claim "Social media harms teenagers" by limiting its scope?',
            options: [
              'Social media may possibly be harming teenagers, as some experts warn.',
              'Social media badly harms nearly all teenagers who ever use it.',
              'Social media harms teenagers who use it heavily at night.',
              'Social media certainly harms every single teenager in every case.'
            ],
            correctAnswer: 2,
            explanation: 'Limiting the claim to teenagers who use social media heavily at night narrows the group the claim covers, which is a scope modifier. "May possibly" limits certainty rather than scope, and the other two revisions intensify the claim instead of qualifying it.'
          }
        ]
      }
    },
    {
      id: 'englangc4-tools-2',
      type: 'text' as const,
      content: `
### 3. Alternative Perspectives

Sometimes a writer acknowledges another way of seeing the issue without treating it as an opponent to defeat. That acknowledgment marks the edge of the writer's own claim.

### Qualification in Classic Arguments

| Writer | Unqualified version | What the writer actually says |
|---|---|---|
| Thoreau, "Civil Disobedience" (1849) | Government is best when it governs not at all | "But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but at once a better government." |
| Woolf, *A Room of One's Own* (1929) | Money and privacy explain women's place in literature | "All I could do was to offer you an opinion upon one minor point—a woman must have money and a room of her own if she is to write fiction" |
| Twain, "Corn-pone Opinions" (written 1901) | Jerry's saying explains where opinions come from | "I think Jerry was right, in the main, but I think he did not go far enough." |

Thoreau separates himself from the "no-government men," so his radical motto becomes a practical demand. Woolf calls her thesis "one minor point," which narrows its **scope** to the conditions for writing and leaves larger questions open. Twain **concedes** that the maxim is right "in the main" and then **extends** it, a qualification that makes his own claim broader rather than narrower.
`
    },
    {
      id: 'englangc4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In the sentence beginning "But, to speak practically and as a citizen," Thoreau mainly',
            options: [
              'withdraws his support for the motto about government he adopted at the start',
              'separates his call for a better government from the no-government view',
              'concedes that his opponents have refuted his central argument',
              'introduces evidence from his own refusal to pay the poll tax'
            ],
            correctAnswer: 1,
            explanation: 'Thoreau distinguishes himself from the "no-government men" and asks for "a better government" now, which turns an ideal into a practical demand. He still holds the motto as an ideal, he concedes nothing to opponents here, and the sentence contains no personal anecdote.'
          },
          {
            question: 'Woolf describes her thesis as "an opinion upon one minor point." The effect of this phrase on her claim is to',
            options: [
              'narrow it to a question her evidence can support',
              'suggest that she has little interest in the subject',
              'concede that her audience has already rejected it',
              'show that the claim rests on statistical evidence'
            ],
            correctAnswer: 0,
            explanation: 'Calling the thesis one point among larger questions limits its scope to the material conditions of writing, a claim she can defend. The book argues the point at length, so it is not disinterest, and nothing suggests the audience has rejected it or that her evidence is statistical.'
          }
        ]
      }
    },
    {
      id: 'englangc4-lincoln',
      type: 'text' as const,
      content: `
## Lincoln to Greeley: A Qualified Position

### The Situation

On August 20, 1862, Horace Greeley, editor of the *New York Tribune*, published an open letter criticizing President Lincoln for moving too slowly against slavery. Lincoln replied on **August 22, 1862**, in a public letter printed in newspapers. He had already drafted a preliminary emancipation proclamation, which he would issue a month later, but he had not announced it.

### The Text

> "My paramount object in this struggle is to save the Union, and is not either to save or to destroy slavery. If I could save the Union without freeing any slave I would do it, and if I could save it by freeing all the slaves I would do it; and if I could save it by freeing some and leaving others alone I would also do that."

The letter closes:

> "I have here stated my purpose according to my view of official duty; and I intend no modification of my oft-expressed personal wish that all men every where could be free."
`
    },
    {
      id: 'englangc4-lincoln-2',
      type: 'text' as const,
      content: `
### Worked Analysis

| Element | Text | What it does |
|---|---|---|
| **Thesis** | "My paramount object ... is to save the Union" | States the governing claim; "paramount" ranks his goals |
| **Rejected framing** | "and is not either to save or to destroy slavery" | Denies that slavery is his object, answering Greeley's framing of the debate |
| **Three conditionals** | "If I could save the Union..." (three ways) | Shows that every policy toward slavery is measured by one test, so any of the three remains possible |
| **Qualification** | "according to my view of official duty" | Limits the scope of the stated purpose to his role as president |
| **Alternative perspective** | "my oft-expressed personal wish that all men every where could be free" | Keeps his personal position on the record alongside the official one |

### Why the Qualification Matters

Without the last sentence, the letter could be read as indifference to slavery. With it, Lincoln holds two positions at once and assigns each to a role: the **official** purpose governs his actions; the **personal** wish remains unchanged. The qualification lets him speak to several audiences: Unionists who would not fight for abolition, antislavery readers like Greeley, and the slaveholding border states that had stayed in the Union.

> 🔑 **AP Connection:** A question such as "The final sentence of the letter primarily serves to..." is a skill 3.C question. Strong answers name the qualification precisely: the sentence **distinguishes** official duty from personal wish; it does not **retract** the thesis or **concede** that Greeley is right.
`
    },
    {
      id: 'englangc4-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

**1)** A word such as "largely," "usually" or "rarely" that limits how far a claim extends is called a _______.

**2)** A writer who shows, with evidence, that all or part of an opposing argument is false has written a _______.

**3)** In his letter to Greeley, Lincoln describes saving the Union as his "_______ object," a word that ranks it above every other goal.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['modifier', 'refutation', 'paramount'],
        acceptableAnswers: [['qualifier'], [], []],
        hint1: 'It modifies the claim; it is the first of the three qualification tools.',
        hint2: 'It is stronger than a rebuttal, which only offers a contrasting view.',
        hint3: 'It is the first adjective in the letter\'s thesis sentence.',
        explanation: 'Modifiers limit degree, scope, condition or certainty. A refutation demonstrates with evidence that an argument is false, while a rebuttal offers a contrasting perspective. Lincoln calls saving the Union his "paramount object."'
      }
    },
    {
      id: 'englangc4-writing',
      type: 'text' as const,
      content: `
## ✍️ Qualifying Your Own Claims (Skill 4.C)

### One Claim, Three Qualifications

Overstated claim: *"Standardized tests measure nothing useful."*

| Tool | Qualified claim |
|---|---|
| Modifier | "Standardized tests measure a **narrow** set of skills, **mostly** the ability to work quickly under time pressure." |
| Counterargument | "**Admittedly,** standardized tests let colleges compare students from very different schools. **Yet** a single morning's score cannot show the persistence that a four-year transcript reveals." |
| Alternative perspective | "**For a student whose school offers few advanced courses,** a strong test score may be the clearest signal of ability, which is why the tests should be optional rather than abolished." |

Each version is still a position someone could dispute. Each is also harder to refute than the original, because it no longer claims more than the evidence can show.
`
    },
    {
      id: 'englangc4-writing-2',
      type: 'text' as const,
      content: `
### Student Model: Concession and Rebuttal in a Body Paragraph

> **(1)** Admittedly, conforming to a group is not always a failure of thought. **(2)** A new employee who follows the safety habits of experienced coworkers is borrowing their judgment, and that borrowing is often wise. **(3)** Yet the habits Twain describes in "Corn-pone Opinions" are different, because they concern questions of politics and belief, where the group's approval, not its expertise, is what the conformer seeks. **(4)** The employee copies coworkers because they know the job; the partisan copies a party because disagreement would cost friends. **(5)** Conformity, then, is defensible when it borrows knowledge and indefensible when it buys acceptance.

| Sentence | Move |
|---|---|
| 1–2 | **Concession** with an example: some conformity is reasonable |
| 3 | **Rebuttal**: Twain's subject is a different kind of conformity |
| 4 | Commentary that sharpens the distinction with a parallel |
| 5 | The **qualified claim** the paragraph has earned |

### Qualifying Without Weakening

| Over-qualified | Well qualified |
|---|---|
| "It could perhaps be argued that, in some cases, tests might possibly be somewhat limited." | "Tests reward speed more than depth, so they should never be the only measure of a student." |
| Hedges every word, so no position survives | Limits the claim once, then commits to it |

> 🔑 **AP Connection:** The essay rubric has no row for counterarguments. Concessions and rebuttals help in two places: they can strengthen the line of reasoning that Row B (0–4) scores, and a response that consistently explores complexities or tensions in the issue is one route to the Row C sophistication point (0–1). A token "some may disagree" sentence earns neither.
`
    },
    {
      id: 'englangc4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The final sentence of Lincoln\'s letter to Greeley ("I have here stated my purpose according to my view of official duty...") primarily serves to',
            options: [
              'retract the thesis that saving the Union is his paramount object in the war',
              'concede that Greeley\'s criticism of his slavery policy has been correct all along',
              'distinguish the duties of the presidency from his personal wish for freedom',
              'announce that he will issue an emancipation proclamation in the coming month'
            ],
            correctAnswer: 2,
            explanation: 'The sentence assigns the stated purpose to "official duty" and keeps his "personal wish that all men every where could be free" on the record, so both positions stand. It does not withdraw the thesis or grant Greeley\'s point, and the letter does not mention the proclamation he was planning.'
          },
          {
            question: 'A student writes: "(1) Cities should ban cars from downtown streets. (2) Pedestrian zones in several European cities have raised shop sales." The student wants to add a sentence after sentence 2 that acknowledges a counterargument and then rebuts it. Which sentence best accomplishes this goal?',
            options: [
              'Some business owners will object at first, but those same European shopkeepers reported higher sales once foot traffic grew.',
              'Some business owners will object at first, and their objections deserve a fair hearing at public meetings before the vote.',
              'Some business owners in European cities have generally welcomed pedestrian zones, as the rise in shop sales shows.',
              'Banning cars would also reduce air pollution downtown, which is another strong reason for the city to adopt the ban.'
            ],
            correctAnswer: 0,
            explanation: 'The sentence that names the owners\' objection and answers it with the shopkeepers\' experience both concedes and rebuts. The sentence promising a fair hearing concedes without rebutting, and the other two simply add support with no opposing view.'
          }
        ]
      }
    }
  ]
};
