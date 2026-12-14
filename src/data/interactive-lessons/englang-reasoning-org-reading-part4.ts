export const englangReasoningOrgReadingPart4Data = {
  topicSlug: 'englang-reasoning-org-reading',
  sections: [
    {
      id: 'englangr4-intro',
      type: 'text' as const,
      content: `
# 🧠 Reasoning and Organization in Reading

**Part 4 of 7 — Unity, Coherence and Transitions: Federalist No. 51 and Mill**

---

| Section |
|---------|
| 📖 Unity, Coherence and Transitional Elements |
| Federalist 51: Holding a Paragraph Together |
| Mill's Four Grounds: Holding an Argument Together |
| Coherence at Three Levels |

> 🔑 **Key Concept:** Skill 5.B asks how a text's organization creates **unity** (every part serves one controlling idea) and **coherence** (the reader can follow how each part connects to the next), and how that organization reflects the line of reasoning. Writers build coherence with **transitional elements**: words, phrases, clauses, sentences and even whole paragraphs that show how ideas relate.
`
    },
    {
      id: 'englangr4-terms',
      type: 'text' as const,
      content: `
## 📖 Unity, Coherence and Transitional Elements

| Term | Meaning | Test |
|---|---|---|
| **Unity** | Every sentence and paragraph serves the same controlling idea | Could you remove a part without the argument losing anything? If so, unity is weak there |
| **Coherence** | The connections between ideas are visible to the reader | Can you say how each sentence relates to the one before it? |
| **Transitional element** | Any word, phrase, clause, sentence or paragraph that signals a relationship between ideas | What relationship does it signal: addition, contrast, cause, sequence, concession, example or conclusion? |

Transitions are only one tool. Coherence also comes from:

| Device | How it connects ideas |
|---|---|
| **Repeated key terms** | The same word carries the reader from sentence to sentence and keeps the subject in view |
| **Pronouns and reference words** | "it," "this," "such devices" point back to what has just been said |
| **Parallel structure** | Sentences built on the same pattern signal that their ideas belong together and should be compared |
| **Enumeration** | "First... secondly..." marks separate steps of one larger argument |
| **Echoes of the thesis** | Returning to the opening claim near the end shows that the argument has arrived where it promised |

Note that a transition word names a relationship; it does not create one. "Therefore" placed before a sentence that does not follow is a broken link, not a coherent one.
`
    },
    {
      id: 'englangr4-terms-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student writes: "Public libraries now lend far more than books. Therefore, many branches lend tools, seeds and telescopes." Based on the lesson, the main problem is that`,
            options: [
              `the second sentence strays from the paragraph's controlling idea`,
              `the second sentence needs a pronoun pointing back to the first`,
              `the two sentences should be built on the same parallel pattern`,
              `the transition signals a result where the link is an example`
            ],
            correctAnswer: 3,
            explanation: `The second sentence illustrates the first rather than following from it, so "Therefore" names a relationship that is not there; the lesson calls this a broken link. Unity is not the problem, since tools and seeds are exactly what "more than books" refers to.`
          }
        ]
      }
    },
    {
      id: 'englangr4-fed51',
      type: 'text' as const,
      content: `
## Federalist 51: Holding a Paragraph Together

*The Federalist* No. 51 (February 1788), generally attributed to Madison, explains why the Constitution divides power among branches that can check one another. Just before this passage he states the principle: "Ambition must be made to counteract ambition."

> It may be a reflection on human nature, that such devices should be necessary to control the abuses of government. But what is government itself, but the greatest of all reflections on human nature? If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself. A dependence on the people is, no doubt, the primary control on the government; but experience has taught mankind the necessity of auxiliary precautions.
>
> — James Madison, *The Federalist* No. 51, 1788
`
    },
    {
      id: 'englangr4-fed51-2',
      type: 'text' as const,
      content: `
### Tracing the Connections

| Sentence | Coherence device | Relationship to what came before |
|---|---|---|
| 1. "It may be a reflection on human nature..." | Reference: "such devices" | Points back to the checks just described and raises a possible objection |
| 2. "But what is government itself..." | Transition "But"; repeated phrase "reflection on human nature" | Turns the objection around: government itself is the larger reflection |
| 3–4. "If men were angels... If angels were to govern men..." | Parallel conditionals | Imagine two impossible cases, so that the real case stands out |
| 5. "In framing a government... men over men" | Repeated "men"; colon announcing the difficulty | Returns from angels to the real case and states the problem |
| 5 (cont.) "you must first... and in the next place..." | Sequence markers | Orders the two tasks, the second of which needs explaining |
| 6. "A dependence on the people is, no doubt, the primary control... but..." | Concession ("no doubt") and contrast ("but") | Grants elections their role, then argues that more is needed |

The word **control** appears in nearly every sentence: "control the abuses," "controls on government," "control the governed," "control itself," "the primary control." The repetition keeps one problem, how to limit power held by fallible people, at the center. That is **unity**. The sentence-to-sentence links (but, if, first, in the next place, no doubt, but) are **coherence**. Together they reflect the line of reasoning: objection, reversal, impossible cases, real case, two tasks, why elections alone are not enough.
`
    },
    {
      id: 'englangr4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The sentences beginning "If men were angels" and "If angels were to govern men" are related to each other primarily through',
            options: [
              'parallel conditionals that set aside two impossible cases',
              'a cause followed by the effect it later produced in history',
              'a general claim followed by a specific example that supports it',
              'a concession followed by a rebuttal of what was just conceded'
            ],
            correctAnswer: 0,
            explanation: 'Both sentences use the same "If... would be necessary" frame to imagine cases that cannot occur, which clears the way for the real case of "men over men." Neither sentence causes, illustrates or rebuts the other.'
          },
          {
            question: 'In the passage, the repeated forms of the word "control" contribute chiefly to',
            options: [
              'a shift from Madison\'s argument to an opponent\'s argument',
              'a list of the separate powers held by each branch of government',
              'the unity of a paragraph that keeps to one problem of power',
              'the suggestion that Madison distrusts voters more than rulers'
            ],
            correctAnswer: 2,
            explanation: 'Keeping the same word in nearly every sentence holds the reader on a single problem, limiting power held by fallible people. The passage names no branches, presents no opponent\'s case and treats voters as "the primary control."'
          }
        ]
      }
    },
    {
      id: 'englangr4-mill',
      type: 'text' as const,
      content: `
## Mill's Four Grounds: Holding an Argument Together

John Stuart Mill's *On Liberty* (1859) argues in its second chapter, "Of the Liberty of Thought and Discussion," that silencing any opinion is wrong. After many pages, Mill gathers the argument into four grounds, which he says he will "briefly recapitulate." The first three begin:

> First, if any opinion is compelled to silence, that opinion may, for aught we can certainly know, be true. To deny this is to assume our own infallibility.
>
> Secondly, though the silenced opinion be an error, it may, and very commonly does, contain a portion of truth...
>
> Thirdly, even if the received opinion be not only true, but the whole truth; unless it is suffered to be, and actually is, vigorously and earnestly contested, it will, by most of those who receive it, be held in the manner of a prejudice, with little comprehension or feeling of its rational grounds.
>
> — John Stuart Mill, *On Liberty*, 1859, Chapter II

The fourth ground, introduced with "And not only this, but, fourthly," adds that a belief never challenged loses its meaning and its effect on conduct, becoming a formula people repeat without conviction.
`
    },
    {
      id: 'englangr4-mill-2',
      type: 'text' as const,
      content: `
### Two Layers of Coherence

**Layer 1: Enumeration.** "First... Secondly... Thirdly... fourthly" tells the reader that each ground is a separate step and that all four belong to one case.

**Layer 2: Escalating concession.** Read what each ground grants to someone who wants to silence an opinion:

| Ground | What Mill grants the censor | Mill's reason to allow discussion anyway |
|---|---|---|
| First | Nothing: the silenced opinion may be true | We cannot be certain it is false |
| Secondly | The silenced opinion is an error | Even an error may contain part of the truth |
| Thirdly | The received opinion is the whole truth | Unchallenged truth is held as prejudice |
| Fourthly | (same as third) | Unchallenged truth loses its meaning |

The transitions "though" and "even if" mark each step where Mill gives his opponent **more** and still wins. By the end the censor has been granted the best possible case, and the argument for free discussion stands anyway. The order of the grounds is not arbitrary: it **is** the line of reasoning.
`
    },
    {
      id: 'englangr4-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

**1)** When every part of a text serves one controlling idea, the text has _______.

**2)** When a reader can see how each sentence connects to the one before, the text has _______.

**3)** "First... Secondly... Thirdly" is a transitional device called _______.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['unity', 'coherence', 'enumeration'],
        hint1: 'One idea governs the whole.',
        hint2: 'The connections are visible and easy to follow.',
        hint3: 'The writer is numbering the steps.',
        explanation: 'Unity means everything serves the controlling idea. Coherence means the links between ideas are clear. Numbering steps is enumeration.'
      }
    },
    {
      id: 'englangr4-levels',
      type: 'text' as const,
      content: `
## Coherence at Three Levels

| Level | What creates coherence | Example from this topic |
|---|---|---|
| **Sentence to sentence** | Transitions, pronouns, repeated words | Federalist 51: "But what is government itself," "control... control... control" |
| **Paragraph** | A controlling idea that each sentence serves | Federalist 51's paragraph keeps to one problem: power held by fallible people |
| **Whole text** | Ordered stages, enumeration, return to the thesis | Mill's four grounds; Federalist 10's closing "therefore" that restates the thesis |

> 🔑 **AP Connection:** A 5.B stem often reads "The word 'Secondly' serves to..." or "Which of the following best describes the relationship between the second and third paragraphs?" Answer with the **relationship** (the second ground grants more than the first) rather than with the content of either paragraph.
`
    },
    {
      id: 'englangr4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Mill\'s use of "First," "Secondly" and "Thirdly" contributes to the coherence of his recapitulation mainly by',
            options: [
              'marking each ground as a step in one case',
              'ranking the grounds from least to most familiar',
              'showing that the grounds were written at different times',
              'separating his own views from those of his opponents'
            ],
            correctAnswer: 0,
            explanation: 'Enumeration tells the reader that the grounds are distinct and that they add up to a single argument for free discussion. Mill does not rank them by familiarity, date them or assign any of them to opponents.'
          },
          {
            question: 'The movement from "may... be true" to "though the silenced opinion be an error" to "even if the received opinion be... the whole truth" serves primarily to',
            options: [
              'show that Mill is uncertain whether discussion has any value',
              'concede that silencing opinion is sometimes justified',
              'give the censor more at each step and still answer him',
              'list three historical cases in which opinions were silenced'
            ],
            correctAnswer: 2,
            explanation: 'Each ground grants the opponent a stronger position, from a possibly true opinion to a wholly true received opinion, and Mill still finds a reason to allow discussion. He never concedes that silencing is justified, and the grounds are principles, not historical cases.'
          },
          {
            question: 'In Federalist 51, the clause "A dependence on the people is, no doubt, the primary control on the government" functions as',
            options: [
              'the thesis of the essay, stated in its final form',
              'a concession that leads into the case for further checks',
              'evidence drawn from the history of earlier republics',
              'a definition of "the people" as Madison uses the term'
            ],
            correctAnswer: 1,
            explanation: '"No doubt" grants that elections are the main check, and "but experience has taught mankind the necessity of auxiliary precautions" turns to the further checks the essay defends. The clause is not the thesis, historical evidence or a definition.'
          }
        ]
      }
    }
  ]
}
