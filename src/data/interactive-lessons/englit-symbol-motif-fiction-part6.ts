export const englitSymbolMotifFictionPart6Data = {
  topicSlug: 'englit-symbol-motif-fiction',
  sections: [
    {
      id: 'englitsy6-intro',
      type: 'text' as const,
      content: `
# 🧩 Symbol and Motif in Fiction

**Part 6 of 7 — Symbol and Motif on the Exam**

---

| Section |
|---------|
| 📖 Where Symbols Appear on the Exam |
| Section I: Symbol and Motif Stems |
| Practice Passage: A Word That Spreads |
| Q2: Building a Thesis Around a Motif |
| An Annotated Body Paragraph |
| Q3: Symbols in a Work You Choose |

> 🔑 **Key Concept:** Symbol and motif questions test whether you can connect a recurring detail to a *defensible* meaning without over-reading or under-reading. Earlier units covered the Q2 and Q3 essays in general. This part shows how to use a symbol or motif as the backbone of an answer, using Herman Melville's "Bartleby, the Scrivener" (1853).
`
    },
    {
      id: 'englitsy6-where',
      type: 'text' as const,
      content: `
## 📖 Where Symbols Appear on the Exam

| Part of the exam | Format | How symbol and motif show up |
|---|---|---|
| **Section I** | 55 multiple-choice questions in 60 minutes (45% of the score), in five sets on passages of prose and poetry | Questions on what a recurring detail "suggests," "represents" or "emphasizes," and how a final appearance differs from earlier ones |
| **Q2: Prose Fiction Analysis** | One passage, one essay | A detail that returns in the passage is often the best route to a line of reasoning |
| **Q3: Literary Argument** | A prompt you answer with a work you choose | Prompts sometimes name an object, a setting or a recurring element directly; others (about isolation, guilt, or a character's change) can be answered through a symbol |

## Section I: Symbol and Motif Stems

| Stem pattern | What it tests | Common trap |
|---|---|---|
| "The recurring references to ___ primarily serve to" | Function of a motif | An answer that is true of one appearance only |
| "In context, the ___ most likely represents" | Supported meaning of a symbol | An elaborate meaning nothing in the passage signals |
| "The final appearance of ___ differs from the earlier ones in that" | Variation and development | An answer saying it is unchanged or merely repeated |
| "The narrator's description of ___ suggests that" | Perspective on a symbol | Confusing the narrator's reading with the text's |
| "Which of the following best describes the function of ___" | Effect on character, conflict or theme | A literal paraphrase that names no function |

> 💡 **Tip:** Eliminate the over-reader (a grand meaning with no textual signal) and the under-reader (a literal restatement). Then choose between the two that remain by checking which one fits *this* appearance in *this* context.
`
    },
    {
      id: 'englitsy6-where-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A lamp burns brightly at a family's first dinner and stands unlit after the father leaves. Which answer to "The final appearance of the lamp differs from the earlier ones in that" is most defensible?`,
            options: [
              `it represents humanity's endless search for a light it cannot find`,
              `it shows that the family simply forgot to light the lamp that night`,
              `it marks the loss of warmth the household had before the departure`,
              `it appears in the same place and form as it did in the first scene`
            ],
            correctAnswer: 2,
            explanation: `The lesson says to eliminate the over-reader and the under-reader, then pick the meaning this context signals; the change follows the father's leaving, so loss of warmth fits. "Humanity's endless search" is the over-reader, a grand meaning nothing in the passage signals.`
          }
        ]
      }
    },
    {
      id: 'englitsy6-passage',
      type: 'text' as const,
      content: `
## Practice Passage: A Word That Spreads

Bartleby has refused, mildly and repeatedly, to do anything but copy, and now even to be "a little reasonable." The narrator's clerks are Nippers and Turkey.

> "_Prefer not_, eh?" gritted Nippers—"I'd _prefer_ him, if I were you, sir," addressing me—"I'd _prefer_ him; I'd give him preferences, the stubborn mule! What is it, sir, pray, that he _prefers_ not to do now?"
>
> Bartleby moved not a limb.
>
> "Mr. Nippers," said I, "I'd prefer that you would withdraw for the present."
>
> Somehow, of late I had got into the way of involuntarily using this word "prefer" upon all sorts of not exactly suitable occasions. And I trembled to think that my contact with the scrivener had already and seriously affected me in a mental way. And what further and deeper aberration might it not yet produce? This apprehension had not been without efficacy in determining me to summary means.
>
> As Nippers, looking very sour and sulky, was departing, Turkey blandly and deferentially approached.
>
> "With submission, sir," said he, "yesterday I was thinking about Bartleby here, and I think that if he would but prefer to take a quart of good ale every day, it would do much towards mending him, and enabling him to assist in examining his papers."
>
> "So you have got the word too," said I, slightly excited.
>
> — Herman Melville, "Bartleby, the Scrivener," 1853
`
    },
    {
      id: 'englitsy6-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Section I Practice** 🎯

Answer these questions on the passage above.
      `,
      exercise: {
        questions: [
          {
            question: `The recurring use of the word "prefer" in the passage primarily serves to`,
            options: [
              `show Bartleby's quiet refusal infecting the speech of the office`,
              `show that the clerks admire Bartleby and imitate him on purpose`,
              `establish the narrator's mastery of polite legal vocabulary`,
              `suggest that Bartleby has begun to accept his employer's requests`
            ],
            correctAnswer: 0,
            explanation: `Nippers, the narrator and Turkey all use the word, the narrator "involuntarily," so Bartleby's refusal has infected everyone's speech. Nippers is angry rather than admiring, the narrator is alarmed rather than in control, and Bartleby has not given in.`
          },
          {
            question: `The sentence "Bartleby moved not a limb" functions chiefly to`,
            options: [
              `set his stillness against the noisy agitation of the others`,
              `suggest that Bartleby is too ill to respond to the clerks`,
              `show that Bartleby has failed to hear the angry clerk's words`,
              `signal that Bartleby fears being dismissed from his job`
            ],
            correctAnswer: 0,
            explanation: `The short sentence follows Nippers's sputtering outburst, so Bartleby's motionlessness becomes a silent answer and a contrast. Nothing in the passage suggests illness, deafness or fear.`
          },
          {
            question: `The narrator's statement that he "trembled to think that my contact with the scrivener had already and seriously affected me" suggests that he`,
            options: [
              `fears that Bartleby's influence is changing him against his will`,
              `has decided to adopt Bartleby's attitude toward work and rules`,
              `wants Nippers and Turkey to stop using such formal language`,
              `believes Bartleby is deliberately plotting to take over the office`
            ],
            correctAnswer: 0,
            explanation: `He uses the word "involuntarily" and worries about "further and deeper aberration," so the influence is unwanted. He has not chosen Bartleby's attitude, his worry is about himself rather than his clerks' style, and he never suggests a plot.`
          }
        ]
      }
    },
    {
      id: 'englitsy6-thesis',
      type: 'text' as const,
      content: `
## Q2: Building a Thesis Around a Motif

**Practice prompt in the style of Q2:** *The following passage is from Herman Melville's "Bartleby, the Scrivener" (1853). In the passage, the narrator, a lawyer, reflects on his clerk Bartleby's effect on his office. Read the passage carefully. Then, in a well-written essay, analyze how Melville uses literary elements and techniques to convey the narrator's complex response to Bartleby.*

### A Thesis Ladder

| Level | Thesis | Verdict |
|---|---|---|
| Restates the prompt | *Melville uses literary elements to convey the narrator's complex response to Bartleby.* | No defensible claim; 0 for Row A |
| Lists devices | *Melville uses repetition, dialogue and diction to show the narrator's response.* | Names tools, makes no interpretation; weak |
| Defensible, with a line of reasoning | *Through the word "prefer," which passes from Bartleby to everyone in the office, Melville shows the narrator's amusement turning into alarm, as a single mild refusal proves more powerful than the authority he holds over his clerks.* | Earns Row A and sets up body paragraphs: the clerks' use, the narrator's own use, what the spread reveals |

**Why the motif works as a backbone.** It gives the essay an order (who uses the word, in sequence), it is concrete (you can quote it every time), and its *change* is the complexity the prompt asks for: a joke becomes a fear.
`
    },
    {
      id: 'englitsy6-thesis-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In a story where the phrase "not yet" recurs, a student drafts: "The author repeats 'not yet' to show the character's response." To move up the thesis ladder, the student should`,
            options: [
              `add two more devices so the thesis names a fuller set of techniques`,
              `restate the wording of the prompt more closely and more precisely`,
              `quote every instance of the phrase inside the thesis sentence`,
              `say how the phrase's meaning changes and what that change reveals`
            ],
            correctAnswer: 3,
            explanation: `The top rung makes an interpretation and sets up a line of reasoning, and the lesson says a motif's change is the complexity the prompt asks for. Adding devices only moves the thesis to the "lists devices" rung, which names tools without interpreting.`
          }
        ]
      }
    },
    {
      id: 'englitsy6-model',
      type: 'text' as const,
      content: `
## An Annotated Body Paragraph

> **(1)** The narrator's response grows complex when he catches himself using Bartleby's word. **(2)** After Nippers mocks the scrivener ("I'd _prefer_ him"), the narrator dismisses the clerk by saying he would "prefer" that Nippers withdraw, and then admits he has "got into the way of involuntarily using this word." **(3)** "Involuntarily" is the turn of the passage: the employer who gives orders now speaks in the employee's idiom without choosing to. **(4)** Melville makes the word a motif of contagion, so that a refusal Bartleby never explains spreads by itself, from one speaker to the next. **(5)** When Turkey too suggests that Bartleby "prefer to take a quart of good ale," the narrator's "So you have got the word too" sounds less like a rebuke than a diagnosis. **(6)** The narrator laughs at his clerks, but he "trembled" for himself, and that mixture of comedy and dread is the complexity of his response: he cannot command a man whose only weapon is a polite verb.

### How It Maps to the Rubric

| Sentence | Rubric work |
|---|---|
| (1) | Claim tied to the thesis (Row B: line of reasoning) |
| (2) | Specific, embedded evidence (Row B) |
| (3) | Commentary on a single word ("Involuntarily") and its effect (Row B) |
| (4) | Names the technique (motif) and its function (Row B) |
| (5) | Second piece of evidence, read for tone (Row B) |
| (6) | Explains the complexity the prompt asks for; a vivid closing line contributes to Row C if the whole essay sustains it |

**Row B** at the top band needs specific evidence for all claims and consistent explanation of how that evidence supports the line of reasoning. **Row C** (sophistication) could come from the tension in sentence 6, or from acknowledging an alternative reading (see below).
`
    },
    {
      id: 'englitsy6-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Move to the Rubric** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `A thesis naming the word "prefer" as a motif that shows amusement turning to alarm earns ___`,
            options: ['Row A: thesis', 'Row C: sophistication', 'Row B: evidence only', 'no credit'],
          },
          {
            label: `Explaining what "involuntarily" reveals about the narrator's loss of control is ___`,
            options: ['commentary (Row B)', 'evidence (Row B)', 'a thesis (Row A)', 'summary'],
          },
          {
            label: `Weighing the Dead Letter Office rumor against a reading of the story as a mystery that cannot be solved can support ___`,
            options: ['Row C: sophistication', 'Row A: thesis', 'evidence (Row B)', 'summary'],
          }
        ],
        correctAnswers: ['Row A: thesis', 'commentary (Row B)', 'Row C: sophistication'],
        hint1: 'A defensible interpretation that responds to the prompt.',
        hint2: 'Explaining how evidence supports the claim.',
        hint3: 'Accounting for an alternative interpretation.',
        explanation: 'A defensible interpretation earns Row A; explaining what a quoted word reveals is commentary in Row B; and weighing competing explanations of Bartleby can earn the sophistication point in Row C.'
      }
    },
    {
      id: 'englitsy6-q3',
      type: 'text' as const,
      content: `
## Q3: Symbols in a Work You Choose

Q3 prompts describe a situation and ask you to choose a work in which it matters. Some name an object or symbol outright. Many more can be answered *through* a symbol:

| Kind of prompt | A symbol-based approach |
|---|---|
| A character isolated from a community | The scarlet letter's "sphere by herself"; Bartleby's walls |
| A character's attempt to perfect or control something | Aylmer's war on the birthmark in "The Birth-Mark" |
| A character transformed by experience | The A's journey from shame to "Able" to "reverence" |
| A secret and its effects | Dimmesdale's hand over his heart, from habit to revelation |

### A Three-Stage Plan

1. **First appearance:** what the symbol means when it enters, and to whom.
2. **Development:** one or two scenes where it changes, and why.
3. **Final appearance:** what it means at the end, and what that change says about the prompt's idea.

### Reaching for Row C With an Alternative Reading

Bartleby's ending offers an alternative built into the story. The narrator reports a rumor that Bartleby once worked in the Dead Letter Office, sorting undeliverable mail "for the flames," and admits "how true it is I cannot now tell." He then exclaims:

> Dead letters! does it not sound like dead men?
>
> — Melville, "Bartleby, the Scrivener"

A sophisticated essay can weigh this explanation, Bartleby broken by his old work, against the story's refusal to explain him at all. The narrator's need for a cause may say more about the narrator than about Bartleby. Acknowledging that tension, rather than settling it, is one route to Row C.

> 🔑 **AP Connection:** Prepare two or three works in which you can trace a symbol through three stages from memory. Short, exact phrases ("Able," "dead-wall reveries," "the scarlet letter endowed with life") are worth more than long, approximate quotations.
`
    },
    {
      id: 'englitsy6-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Essay Judgment** 📝
      `,
      exercise: {
        questions: [
          {
            question: `Which thesis for the Bartleby prompt would most likely earn the Row A point?`,
            options: [
              `Melville uses diction, dialogue and repetition throughout to develop the meaning of the passage.`,
              `The passage is about a lawyer and his two clerks, who mock Bartleby's word "prefer" and his habits.`,
              `Melville's repeated "prefer" turns the narrator's amusement into fear of losing control.`,
              `Bartleby is a strange character whom the narrator, like the reader, can never fully understand.`
            ],
            correctAnswer: 2,
            explanation: `This thesis makes a defensible interpretation of the narrator's response and implies a line of reasoning through the motif. Listing devices, summarizing the situation or describing Bartleby in general does not answer the prompt with a claim.`
          },
          {
            question: `A student's Q3 essay on *The Scarlet Letter* lists every place the letter appears but never explains what changes. The most useful revision would be to`,
            options: [
              `add more appearances of the letter so that the list is complete`,
              `show what each new reading of the A reveals`,
              `replace the quotations with a summary of the plot of the novel`,
              `open with a definition of the word "symbol" from a dictionary`
            ],
            correctAnswer: 1,
            explanation: `Row B rewards commentary that explains how evidence supports the line of reasoning; the change in the letter's meaning is the argument. A longer list, a summary or a dictionary definition adds no explanation.`
          }
        ]
      }
    }
  ]
}
