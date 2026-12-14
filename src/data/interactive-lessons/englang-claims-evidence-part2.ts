export const englangClaimsEvidencePart2Data = {
  topicSlug: 'englang-claims-evidence',
  sections: [
    {
      id: 'englangc2-intro',
      type: 'text' as const,
      content: `
# 📋 Claims and Evidence

**Part 2 of 7 — Anatomy of an Argument: Thesis, Claims, Evidence, Commentary**

---

| Section |
|---------|
| 📖 The Thesis: A Position That Needs Defending |
| Claims, Evidence and Commentary in a Paragraph |
| ✍️ Writing a Defensible Thesis |

> 🔑 **Key Concept:** Every argument has a layered structure. The **thesis** is the overarching claim. **Supporting claims** divide the thesis into parts that can each be defended. **Evidence** gives readers something concrete to examine. **Commentary** explains how that evidence proves the claim. Find these four layers when you read, and build all four when you write.
`
    },
    {
      id: 'englangc2-thesis',
      type: 'text' as const,
      content: `
## 📖 The Thesis: A Position That Needs Defending

The College Board defines a claim as a statement that **requires defense with evidence**. A thesis is the writer's **overarching** claim: the one position that every other claim in the piece serves.

### The Defensibility Test

A thesis is **defensible** when a reasonable, informed reader could disagree with it, so the writer has to prove it. Run any candidate thesis through three questions:

1. **Does it take a position?** A topic ("conscience and the law") is not a position.
2. **Could someone reasonably disagree?** A fact everyone accepts needs no defense.
3. **Does it answer the question the prompt asks?** A true and arguable sentence about something else earns nothing.

Sample argument prompt: *Write an essay that argues your position on the extent to which individuals should follow their conscience when it conflicts with the law.*

| Candidate | Problem | Defensible? |
|---|---|---|
| "Throughout history, laws and conscience have often clashed." | A safe generalization; no one disagrees | No |
| "This essay will discuss whether people should obey unjust laws." | An announcement of the topic, not a position | No |
| "Thoreau went to jail rather than pay a tax to a government that upheld slavery." | A fact (evidence), not a claim that needs proof | No |
| "People should follow their conscience over the law." | Takes a position, but leaves "the extent" unanswered | Weak |
| "Individuals should defy a law their conscience rejects only when legal remedies have failed and they are willing to accept the penalty openly." | Takes a position, answers "to what extent," and invites disagreement | Yes |
`
    },
    {
      id: 'englangc2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which sentence presents a defensible thesis in response to the prompt about following conscience when it conflicts with the law?',
            options: [
              'Conscience and law have come into conflict many times throughout American history.',
              'Civil disobedience is justified when it is public, nonviolent and a last resort.',
              'This essay will consider when people should choose their conscience over the law.',
              'Thoreau refused to pay his poll tax and was jailed for a single night in July 1846.'
            ],
            correctAnswer: 1,
            explanation: 'The sentence about civil disobedience takes a limited position that a reasonable reader could dispute, so it needs defense. The sentence about history is an uncontroversial generalization, the announcement names a topic without a position, and the sentence about Thoreau is a fact that could serve as evidence.'
          },
          {
            question: 'Which statement would most likely function as a claim, rather than as evidence, in an essay about political dissent?',
            options: [
              'In February 1960, four students sat at a whites-only lunch counter in Greensboro.',
              'Thoreau wrote that he had paid no poll-tax for six years before he was jailed.',
              'Peaceful protest changes more minds among bystanders than among opponents.',
              'Lincoln\'s letter to Horace Greeley was printed in newspapers in August 1862.'
            ],
            correctAnswer: 2,
            explanation: 'The statement about bystanders and opponents is a generalization a reader could challenge, so it requires defense. The other three report events or documents that a writer would offer as evidence for a claim.'
          }
        ]
      }
    },
    {
      id: 'englangc2-thesis-2',
      type: 'text' as const,
      content: `
### Reading for the Thesis (Skill 3.B)

When you read, look for the sentence the rest of the passage depends on. Writers sometimes announce it directly. Mary Wollstonecraft does so in the dedication of *A Vindication of the Rights of Woman* (1792):

> "Contending for the rights of woman, my main argument is built on this simple principle, that if she be not prepared by education to become the companion of man, she will stop the progress of knowledge and virtue; for truth must be common to all, or it will be inefficacious with respect to its influence on general practice."

| Phrase | What it does |
|---|---|
| "my main argument is built on this simple principle" | Signals the thesis explicitly, so readers know which claim the work will defend |
| "if she be not prepared by education ... she will stop the progress of knowledge and virtue" | The claim itself: a cause-and-effect prediction that readers could dispute |
| "for truth must be common to all" | The reason behind the claim: knowledge that only half of society shares cannot shape how society lives |

Notice that the claim is framed as a consequence for *everyone*, not only for women. That choice of framing is itself part of the argument: it makes women's education a concern for her male readers too.

> 🔑 **AP Connection:** A thesis may also **preview the structure** of the argument, for example by naming the reasons the body paragraphs will develop. Skill 3.B asks you to identify both the thesis and any such preview. A preview is helpful but not required; a thesis without one can still be defensible.
`
    },
    {
      id: 'englangc2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In the dedication of her Vindication, Wollstonecraft writes that "my main argument is built on this simple principle." This phrase primarily serves to',
            options: [
              'concede that her opponents rely on a principle that is too simple',
              'identify for readers the central claim the work will go on to defend',
              'introduce the historical evidence she will present in later chapters',
              'limit her argument so that it applies only to the education of girls'
            ],
            correctAnswer: 1,
            explanation: 'Calling the principle her "main argument" points readers to the thesis the rest of the work supports. She is not conceding anything to opponents, the phrase introduces a principle rather than historical evidence, and the claim reaches beyond girls to "the progress of knowledge and virtue" for everyone.'
          }
        ]
      }
    },
    {
      id: 'englangc2-paragraph',
      type: 'text' as const,
      content: `
## Claims, Evidence and Commentary in a Paragraph

A body paragraph is a small argument. It needs a **claim** (what this paragraph proves), **evidence** (the specifics), and **commentary** (the explanation of how the specifics prove the claim). Skill 4.A asks you to build all three; skill 3.A asks you to find them in someone else's writing.

### Student Model: One Paragraph, Labeled

This paragraph supports the civil-disobedience thesis from the previous section.

> **(1)** Breaking an unjust law persuades the public most when the lawbreakers accept the penalty openly instead of evading it. **(2)** On February 1, 1960, four Black college students sat down at the whites-only lunch counter of the Woolworth's store in Greensboro, North Carolina, and stayed after they were refused service. **(3)** Within weeks, students in other Southern cities had staged sit-ins of their own, and many were arrested without resisting. **(4)** By refusing either to hide or to fight back, the students made the law's injustice, not their own behavior, the thing onlookers noticed. **(5)** A rule that jails polite students for ordering coffee exposes itself, so the protesters' calm turned every arrest into evidence against segregation.

| Sentence | Role | How you can tell |
|---|---|---|
| 1 | Claim | A debatable generalization that the rest of the paragraph must prove |
| 2 | Evidence | Who, when, where, what happened: details a reader can check |
| 3 | Evidence | More specifics that extend the first example into a pattern |
| 4 | Commentary | Explains what the evidence shows ("made the law's injustice ... the thing onlookers noticed") |
| 5 | Commentary | Connects the evidence back to the claim's key idea, that accepting the penalty openly persuades |
`
    },
    {
      id: 'englangc2-paragraph-2',
      type: 'text' as const,
      content: `
### Telling Evidence from Commentary

| Evidence answers... | Commentary answers... |
|---|---|
| What happened? What was said? What do the numbers show? | What does this mean? Why does it matter? How does it prove the claim? |
| Can be checked against a source | Is the writer's reasoning, which readers must find convincing |
| Often has names, dates, quotations, figures | Often uses verbs of reasoning: *shows, reveals, exposes, means, suggests* |

The ratio matters. In the model, two sentences of evidence are followed by two sentences of commentary. A paragraph that strings together four facts and ends with "This shows that protest works" has plenty of evidence and almost no argument.

> ⚠️ Commentary is **not** a restatement of the evidence in other words. "The students sat at the counter and refused to leave, which shows they sat in protest" repeats sentence 2. Real commentary adds the **reasoning link** the evidence alone does not state.
`
    },
    {
      id: 'englangc2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Label the Layers** 🔍

A student wrote this paragraph for an essay about learning from failure:

**(1)** Failure teaches persistence only when someone helps the learner interpret it. **(2)** When my sister's robotics team lost its first three matches, the coach replayed each round with the team and asked what single change would have helped most. **(3)** The team's fourth match was its first win. **(4)** The losses alone did not produce that win; the coach's questions turned three defeats into a plan, which suggests that the lesson of failure has to be drawn out rather than simply endured.

Choose the role each sentence plays.
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Sentence 1 is ___',
            options: ['a claim', 'evidence', 'commentary', 'a concession']
          },
          {
            label: 'Sentence 2 is ___',
            options: ['a claim', 'evidence', 'commentary', 'a concession']
          },
          {
            label: 'Sentence 3 is ___',
            options: ['a claim', 'evidence', 'commentary', 'a concession']
          },
          {
            label: 'Sentence 4 is ___',
            options: ['a claim', 'evidence', 'commentary', 'a concession']
          }
        ],
        correctAnswers: ['a claim', 'evidence', 'evidence', 'commentary'],
        hint1: 'Which sentence could a reader argue with, and needs the others to prove it?',
        hint2: 'Sentences that report what happened are the specifics.',
        hint3: 'Which sentence explains what the events mean for the claim?',
        explanation: 'Sentence 1 is the debatable claim. Sentences 2 and 3 report what happened to the team, so they are evidence (an anecdote). Sentence 4 explains why the win followed the losses and links that reasoning back to the claim, which is commentary. No sentence grants a point to an opposing view, so none is a concession.'
      }
    },
    {
      id: 'englangc2-writing',
      type: 'text' as const,
      content: `
## ✍️ Writing a Defensible Thesis (Skill 4.B)

### Four Revisions of One Thesis

Prompt: *argue your position on the extent to which conformity shapes people's opinions.*

| Draft | What changed | Assessment |
|---|---|---|
| "Conformity is an interesting topic." | Nothing yet: a topic plus an empty adjective | No position |
| "Conformity shapes people's opinions." | Takes a side | Defensible but thin: few would disagree, and "extent" is ignored |
| "People take their political opinions largely from the groups they depend on." | Narrows the claim and answers "to what extent" | Defensible |
| "People take their political opinions largely from the groups they depend on, because agreement brings acceptance and the cost of dissent falls on the dissenter." | Adds the reasons the essay will develop | Defensible, and it previews the line of reasoning |

### Three Moves That Make a Thesis Arguable

| Move | Example |
|---|---|
| **Answer the prompt's actual question** ("to what extent," "evaluate," "the value of") | "...largely from the groups they depend on" answers *how much* |
| **Make a claim a reader could dispute** | Someone could argue that people reason their way to political views |
| **Give the reason, or the scope, that the body will prove** | "because agreement brings acceptance" sets up a paragraph |

### Where the Thesis Goes

On all three AP essays, Row A of the rubric awards **1 point** for a thesis that responds to the prompt with a **defensible position**. The thesis may be one or more sentences and may appear anywhere in the response, but placing it at the end of the introduction lets the reader follow your argument from the start. A thesis that only restates the prompt, summarizes the issue, or does not take a position earns 0.

> 🔑 **AP Connection:** A defensible thesis is the first step, not the whole argument. The same thesis earns 1 point in Row A whether the body is strong or weak; the remaining points come from evidence and commentary (Row B, 0–4) and sophistication (Row C, 0–1). Part 6 of this lesson scores full paragraphs against those rows.
`
    },
    {
      id: 'englangc2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A student\'s first sentence reads: "People have many different opinions about whether school should start later." The student wants to revise it so that it presents a defensible position and previews the essay\'s reasoning. Which revision best accomplishes this goal?',
            options: [
              'Later start times are debated in many districts, and both sides make strong points about sleep and schedules.',
              'High schools should start later, since teenagers sleep later and rested minds learn more in their morning classes.',
              'Many researchers have studied adolescent sleep because teenagers often fall asleep late and wake up tired.',
              'This essay will explain the arguments for and against later school start times and then take a side.'
            ],
            correctAnswer: 1,
            explanation: 'The revision recommending later start times takes a position and names two reasons the body can develop. The sentence about debate summarizes the issue without a side, the research sentence offers evidence rather than a claim, and the announcement promises a position without stating one.'
          },
          {
            question: 'In the Greensboro student model, what is the relationship between sentence 2 and sentence 4?',
            options: [
              'Sentence 4 explains why the event in sentence 2 supports the claim',
              'Sentence 4 offers a second example that confirms the event in sentence 2',
              'Sentence 4 concedes a limitation of the event in sentence 2',
              'Sentence 4 restates the event in sentence 2 in broader terms'
            ],
            correctAnswer: 0,
            explanation: 'Sentence 2 reports what the students did, and sentence 4 is commentary that explains what their refusal to hide or fight back accomplished. Sentence 4 adds no new example, grants no limitation, and does more than restate: it supplies the reasoning that connects the event to the claim.'
          }
        ]
      }
    }
  ]
};
