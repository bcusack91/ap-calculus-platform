export const englangClaimsEvidencePart3Data = {
  topicSlug: 'englang-claims-evidence',
  sections: [
    {
      id: 'englangc3-intro',
      type: 'text' as const,
      content: `
# 📋 Claims and Evidence

**Part 3 of 7 — Claims and Evidence in Real Texts**

---

| Section |
|---------|
| 📖 Thoreau: Principle and Personal Experience |
| Woolf: A Chain of Claims and a Hypothetical Example |
| Wollstonecraft: Observation Made Vivid |

> 🔑 **Key Concept:** Published arguments rarely label their parts. To identify and explain claims and evidence (skill 3.A), ask of each sentence: *Is this something the writer must prove, or something the writer offers as proof?* Then ask what **kind** of proof it is and **how** it connects to the claim. Classic essays often rely on principles, personal experience, hypothetical cases and vivid observation more than on statistics.
`
    },
    {
      id: 'englangc3-thoreau',
      type: 'text' as const,
      content: `
## 📖 Thoreau: Principle and Personal Experience

Henry David Thoreau's essay, first published in 1849 as "Resistance to Civil Government" and later known as "Civil Disobedience," grew out of his refusal to pay a poll tax to a state government that, in his view, supported slavery and the war with Mexico.

### The Claims

| Quotation | What kind of claim |
|---|---|
| "I heartily accept the motto,—'That government is best which governs least;' and I should like to see it acted up to more rapidly and systematically." | A claim about the proper size of government, adopted from a popular saying |
| "I think that we should be men first, and subjects afterward." | A value claim ranking conscience above obedience |
| "Under a government which imprisons any unjustly, the true place for a just man is also a prison." | A claim about where moral people belong when the state acts unjustly |
`
    },
    {
      id: 'englangc3-thoreau-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Thoreau's claim "I think that we should be men first, and subjects afterward" differs from his opening claim about the motto chiefly in that it`,
            options: [
              `is offered as proof of the motto rather than as something Thoreau must prove`,
              `ranks a moral duty above political obedience instead of judging government's size`,
              `reports Thoreau's own experience of refusing to pay the poll tax for six years`,
              `borrows its wording from a popular saying rather than stating his own view`
            ],
            correctAnswer: 1,
            explanation: `The lesson classifies the "men first" sentence as a value claim ranking conscience above obedience, while the motto claim concerns the proper size of government. Borrowing from a popular saying describes the motto claim, not this one.`
          }
        ]
      }
    },
    {
      id: 'englangc3-thoreau-2',
      type: 'text' as const,
      content: `
### What Supports Them

**1. Reasoning from principle.** The prison sentence works almost like a proof. *If* a government imprisons people unjustly, *then* a just person who keeps cooperating shares the guilt; the only place left for a just person is beside the people wrongly jailed. The evidence is the logic itself, and a reader who accepts the premise is pressed toward the conclusion.

**2. A question that implies a claim.** "Must the citizen ever for a moment, or in the least degree, resign his conscience to the legislator? Why has every man a conscience, then?" The second question carries the argument: if conscience can be handed over to lawmakers, it has no purpose. The reader is invited to supply the answer Thoreau wants.

**3. Personal experience.** "I have paid no poll-tax for six years. I was put into a jail once on this account, for one night." Later he writes that he "could not help being struck with the foolishness of that institution which treated me as if I were mere flesh and blood and bones, to be locked up."

| Evidence | Function |
|---|---|
| Six years of unpaid tax | Shows that he practices the resistance he recommends, which gives him standing to recommend it |
| The night in jail | Illustrates the claim that the state can confine a body but not a conscience |
| "mere flesh and blood and bones" | Turns the experience into commentary: the jail mistakes what a person is |

> 🔑 **AP Connection:** The College Board's essential knowledge notes that writers use evidence to **illustrate, clarify, exemplify, associate, amplify, or qualify** a point. When a question asks about the function of an anecdote, choose the answer that names what the anecdote does **for the claim**, not just what it describes.
`
    },
    {
      id: 'englangc3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Thoreau\'s claim that "the true place for a just man is also a prison" is supported chiefly by',
            options: [
              'an appeal to a principle about where just people stand under an unjust state',
              'a comparison of prison conditions in Massachusetts with those elsewhere',
              'testimony from other men who had been jailed for refusing the same tax',
              'a historical example of an earlier protest that ended in imprisonment'
            ],
            correctAnswer: 0,
            explanation: 'The sentence reasons from a premise: if the state imprisons the innocent, a just person who cooperates shares the guilt, so a just person belongs with the prisoners. The sentence offers no comparison of prisons, no testimony from others, and no earlier protest.'
          },
          {
            question: 'Which of the following best describes the relationship between Thoreau\'s statement "I have paid no poll-tax for six years" and his larger argument?',
            options: [
              'It introduces a counterargument he later refutes',
              'It shows he acts on the principle he recommends',
              'It qualifies the claim that unjust laws be resisted',
              'It provides data on how many people refused the tax'
            ],
            correctAnswer: 1,
            explanation: 'His own refusal is evidence that he practices the resistance he urges, which lends him credibility. It is not an opposing view, it does not narrow his claim, and it concerns only his own case rather than numbers of people.'
          },
          {
            question: 'The question "Why has every man a conscience, then?" chiefly serves to',
            options: [
              'admit that the writer cannot explain why people possess consciences at all',
              'ask readers to supply evidence about how lawmakers use their own consciences',
              'imply that a conscience surrendered to lawmakers would have no purpose',
              'shift the essay from its claims about government to a discussion of religion'
            ],
            correctAnswer: 2,
            explanation: 'The question is rhetorical: it implies that if citizens hand their consciences to legislators, conscience has no reason to exist. It is not a real admission of ignorance, it asks about every citizen rather than lawmakers, and it stays on the subject of government.'
          }
        ]
      }
    },
    {
      id: 'englangc3-woolf',
      type: 'text' as const,
      content: `
## Woolf: A Chain of Claims and a Hypothetical Example

Virginia Woolf's *A Room of One's Own* (1929) grew from lectures she gave at two women's colleges at Cambridge. Early on she states the opinion the book will defend: "a woman must have money and a room of her own if she is to write fiction."

### A Chain of Claims

Near the end she compresses the reasoning into a chain:

> "Intellectual freedom depends upon material things. Poetry depends upon intellectual freedom. And women have always been poor, not for two hundred years merely, but from the beginning of time. ... Women, then, have not had a dog's chance of writing poetry."

| Link | Role |
|---|---|
| "Intellectual freedom depends upon material things." | Premise 1: a general claim about writing and money |
| "Poetry depends upon intellectual freedom." | Premise 2: connects freedom to creative work |
| "women have always been poor" | Premise 3: a historical claim, the one that needs factual support |
| "Women, then, have not had a dog's chance" | Conclusion: follows if all three premises hold |

Spotting the chain shows you where an argument can be tested. A reader who disagrees must attack one of the links.
`
    },
    {
      id: 'englangc3-woolf-2',
      type: 'text' as const,
      content: `
### The Hypothetical as Evidence

Woolf faces a gap: the historical record says little about women who might have written in Shakespeare's time. So she invents a case, and she says so:

> "Let me imagine, since facts are so hard to come by, what would have happened had Shakespeare had a wonderfully gifted sister, called Judith, let us say."

In Woolf's account (summarized here), Judith is as gifted as her brother but is not sent to school, is pressed to marry, runs away to London to act, is laughed at and turned away, and dies by suicide.

| Question | Answer |
|---|---|
| Is Judith real evidence? | Not in the factual sense; she is a **hypothetical example** |
| What does she exemplify? | What the lack of money, education and privacy would do to genius, holding talent constant |
| Why hold talent constant? | Making Judith exactly as gifted as William isolates circumstance as the cause of the difference |
| How does "since facts are so hard to come by" help? | It admits the limit of the evidence openly, which keeps the reader's trust |

> ⚠️ A hypothetical cannot prove what *did* happen. It can show what *would* follow from conditions the writer has supported in other ways. Woolf pairs it with claims about women's poverty and lack of legal and economic independence.
`
    },
    {
      id: 'englangc3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Evidence** 🔍

Choose the type of support each passage provides.
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Thoreau: "I was put into a jail once on this account, for one night." This is ___',
            options: ['personal experience', 'a hypothetical case', 'an analogy', 'expert testimony']
          },
          {
            label: 'Woolf: the story of Shakespeare\'s gifted sister Judith. This is ___',
            options: ['personal experience', 'a hypothetical case', 'an analogy', 'expert testimony']
          },
          {
            label: 'Wollstonecraft: the mind, "roaming round its gilt cage, only seeks to adorn its prison." This is ___',
            options: ['personal experience', 'a hypothetical case', 'an analogy', 'expert testimony']
          }
        ],
        correctAnswers: ['personal experience', 'a hypothetical case', 'an analogy'],
        hint1: 'Who was put into the jail?',
        hint2: 'Woolf introduces Judith with "Let me imagine."',
        hint3: 'The mind is pictured as a creature confined in a cage.',
        explanation: 'Thoreau reports something that happened to him, which is personal experience. Woolf openly invents Judith to show what would follow from the conditions she describes, which is a hypothetical case. Wollstonecraft compares a woman\'s mind to a creature in a gilded cage, which is an analogy, a comparison that clarifies a claim.'
      }
    },
    {
      id: 'englangc3-wollstonecraft',
      type: 'text' as const,
      content: `
## Wollstonecraft: Observation Made Vivid

In *A Vindication of the Rights of Woman* (1792), Mary Wollstonecraft argues that the education given to girls, not any natural weakness, produces the faults her opponents blame on women.

> "Taught from their infancy that beauty is woman's sceptre, the mind shapes itself to the body, and, roaming round its gilt cage, only seeks to adorn its prison."

### Taking the Sentence Apart

| Part | Role |
|---|---|
| "Taught from their infancy that beauty is woman's sceptre" | Evidence from observation: what girls are told, from the start, their power consists of |
| "the mind shapes itself to the body" | The causal claim: the lesson forms the mind |
| "roaming round its gilt cage, only seeks to adorn its prison" | Analogy that works as commentary: the mind, confined, spends its energy decorating its confinement |

The metaphor does argumentative work. A "gilt cage" is attractive and still a cage, which answers readers who think a life of admired beauty is a privilege. The cage is not natural; someone built it. That supports her causal claim that women's limits are made, not born.

Elsewhere she turns the causal claim into a proposal: "Strengthen the female mind by enlarging it, and there will be an end to blind obedience." Here the claim is a **policy** (strengthen the mind) joined to a predicted **effect** (the end of blind obedience).
`
    },
    {
      id: 'englangc3-wollstonecraft-2',
      type: 'text' as const,
      content: `
### How the Exam Asks About This

| Stem | What it wants |
|---|---|
| "The relationship between the claim in sentence 1 and the evidence in sentence 3..." | Name how the evidence supports, illustrates or limits the claim |
| "The writer refers to ___ primarily in order to..." | The purpose of the evidence, not its content |
| "The example in the second paragraph serves to..." | Whether it illustrates, extends, complicates or qualifies the claim |
| "Which of the following best describes the writer's claim in...?" | A paraphrase at the right level of generality |

> 🔑 **AP Connection:** In a rhetorical analysis essay you may write about a passage like this one. The commentary that earns credit explains **why** the writer chose this kind of evidence for this audience; for Wollstonecraft, a vivid image lets readers see a habit of upbringing that they had long accepted as natural.
`
    },
    {
      id: 'englangc3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Woolf makes Judith exactly as gifted as her brother William. This choice strengthens her argument chiefly by',
            options: [
              'proving that Shakespeare\'s sister wrote plays that are now lost',
              'isolating circumstance as the reason only one sibling could write',
              'suggesting that talent is less common in women than in men',
              'showing that Shakespeare himself opposed women\'s education'
            ],
            correctAnswer: 1,
            explanation: 'Holding talent equal lets the different outcomes point to money, schooling and freedom as the cause, which is Woolf\'s claim. Judith is invented, so she proves nothing about lost plays, and the example points away from both a talent gap and any view held by Shakespeare himself.'
          },
          {
            question: 'In Wollstonecraft\'s sentence, the image of a mind that "only seeks to adorn its prison" primarily functions to',
            options: [
              'praise the creativity women show when decorating their homes',
              'concede that some women freely choose a life of ornament',
              'explain how an education in beauty narrows women\'s minds',
              'provide statistics on girls\' schooling in eighteenth-century England'
            ],
            correctAnswer: 2,
            explanation: 'The image works as commentary on the observation that girls are taught beauty is their power: the confined mind spends itself on decoration. It is criticism rather than praise, it does not grant that the choice is free, and it offers no figures.'
          }
        ]
      }
    }
  ]
};
