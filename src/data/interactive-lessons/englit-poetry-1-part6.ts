export const englitPoetry1Part6Data = {
  topicSlug: 'englit-poetry-1',
  sections: [
    {
      id: 'englitpo6-intro',
      type: 'text' as const,
      content: `
# 🌿 Poetry Analysis I

**Part 6 of 7 — The Poetry Analysis Essay (Question 1)**

---

| Section |
|---------|
| 📖 What Question 1 Asks |
| A 40-Minute Plan |
| The Thesis Ladder |
| Organizing by Line of Reasoning |
| An Annotated Model Paragraph |
| Exam Practice: A Multiple-Choice Set |

> 🔑 **Key Concept:** Question 1 gives you a poem you have probably never seen and asks how the poet uses literary elements and techniques to convey something about it. Everything in this unit (structure, contrast, word choice, comparison) is a tool for that essay.
`
    },
    {
      id: 'englitpo6-prompt',
      type: 'text' as const,
      content: `
## 📖 What Question 1 Asks

Question 1 prompts follow a consistent pattern:

1. **A sentence of context** naming the poet and describing the poem's situation (for example, a speaker reflecting on aging).
2. **The task:** read the poem carefully, then, in a well-written essay, analyze how the poet uses literary elements and techniques to convey a particular idea, often a **complex** attitude or relationship.
3. **Four standing instructions:** respond to the prompt with a thesis that presents a defensible interpretation; select and use evidence to support your line of reasoning; explain how the evidence supports your line of reasoning; use appropriate grammar and punctuation in communicating your argument.

Notice what the prompt does **not** ask. It does not ask you to find every device, paraphrase the poem, or judge whether it is good. It asks **how** choices create a meaning.

> 💡 When a prompt says "complex," it is signaling that the attitude has more than one side. A thesis that names only one side will usually miss the poem.

## A 40-Minute Plan

| Minutes | Step |
|---|---|
| 0–3 | Read the prompt; underline what you must explain. Read the title. |
| 3–10 | Read the poem twice. Mark the speaker, the situation, the shifts and any repeated or surprising words. |
| 10–13 | Find the poem's movement: what is true at the start, what changes, where. Write the thesis. |
| 13–37 | Write 2–3 body paragraphs, each a step in your line of reasoning. |
| 37–40 | Reread; sharpen one sentence of commentary; check the thesis still fits. |
`
    },
    {
      id: 'englitpo6-prompt-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which plan for a body paragraph best fits what the Question 1 prompt actually asks?`,
            options: [
              `List every device in the poem, stanza by stanza, with a quotation for each`,
              `Paraphrase each stanza so the reader understands what happens in the poem`,
              `Judge whether the poem's ending is convincing and explain your verdict`,
              `Explain how the shift in stanza 3 turns the speaker's grief into gratitude`
            ],
            correctAnswer: 3,
            explanation: `The prompt asks how choices create a meaning, and explaining what a shift does to the speaker's attitude does that. Listing every device is one of the three things the lesson says the prompt does not ask for, along with paraphrase and judging quality.`
          }
        ]
      }
    },
    {
      id: 'englitpo6-thesis',
      type: 'text' as const,
      content: `
## The Thesis Ladder

*Practice prompt in the style of Question 1:* In Sonnet 73 (1609), William Shakespeare's speaker addresses a listener about his own aging. Read the poem carefully. Then, in a well-written essay, analyze how Shakespeare uses literary elements and techniques to convey the speaker's complex view of aging and love.

| Rung | Thesis | Row A |
|---|---|---|
| 1 | "Shakespeare uses imagery, metaphor and structure in Sonnet 73." | 0: lists techniques, no interpretation |
| 2 | "In Sonnet 73 the speaker talks about getting old." | 0: describes the poem's subject |
| 3 | "Shakespeare shows that aging is sad but love is strong." | Borderline: a claim, but too vague to guide an essay |
| 4 | "Through three metaphors that shrink time from a season to a dying ember, Shakespeare's speaker confronts his decline, then turns it into a reason for his listener to love him more." | 1: defensible, specific, and sets up a line of reasoning |
| 5 | Rung 4 + "yet the consolation is uneasy, since the love the couplet praises is strong only because it must 'leave ere long.'" | 1, and the tension it names can support Row C |

The thesis can be one or two sentences, and it can appear anywhere, though the introduction is the safest place. It must make a claim about **meaning**, not just name devices.
`
    },
    {
      id: 'englitpo6-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which revision would most improve the thesis "Shakespeare uses imagery, metaphor and structure in Sonnet 73"?`,
            options: [
              `Add two more techniques to make the list complete`,
              `State what those choices convey about aging and love`,
              `Move the sentence to the end of the introduction`,
              `Replace the techniques with a summary of each quatrain`
            ],
            correctAnswer: 1,
            explanation: `The thesis needs a defensible interpretation: what the techniques convey. A longer list, a new position or a summary still makes no claim about meaning.`
          },
          {
            question: `A prompt asks about a speaker's "complex attitude" toward a loss. The phrase most likely signals that the strongest essays will`,
            options: [
              `identify as many literary devices as they can`,
              `explain the poet's biography and historical era`,
              `account for more than one side of the attitude`,
              `agree or disagree with the speaker's attitude`
            ],
            correctAnswer: 2,
            explanation: `"Complex" means the attitude has more than one dimension, such as grief mixed with acceptance, and the essay should trace both. Device-hunting, biography and personal agreement do not answer the prompt.`
          }
        ]
      }
    },
    {
      id: 'englitpo6-organize',
      type: 'text' as const,
      content: `
## Organizing by Line of Reasoning

A **line of reasoning** is the sequence of claims that leads a reader to your thesis. In a poetry essay, the poem's own movement is usually the best guide.

| Organized by device (weaker) | Organized by line of reasoning (stronger) |
|---|---|
| ¶1 Imagery | ¶1 The quatrains' shrinking images make the speaker's decline feel close and certain |
| ¶2 Metaphor | ¶2 The final image's paradox, a fire "Consum'd with that which it was nourish'd by," makes decline come from life itself |
| ¶3 Rhyme scheme | ¶3 The couplet's turn converts decline into an argument for love, but leaves the loss in place |

The device plan treats the poem as a list. The line-of-reasoning plan follows its argument, and each paragraph can still use several techniques.
`
    },
    {
      id: 'englitpo6-model',
      type: 'text' as const,
      content: `
## An Annotated Model Paragraph

This body paragraph supports the Rung 4–5 thesis above.

> **[Claim]** Shakespeare's three quatrains do not merely repeat the idea that the speaker is old; they shrink the time he has left. **[Evidence]** The first compares him to a season "When yellow leaves, or none, or few, do hang," the second to "the twilight of such day / As after sunset fadeth," and the third to "the glowing of such fire" lying on "the ashes of his youth." **[Commentary]** Each image covers less time than the last, from a year to an evening to the last minutes of a fire, so the structure itself enacts a life narrowing toward its end. Even the hesitating list "or none, or few" mimics a speaker counting what remains and correcting himself downward. **[Evidence + commentary]** The final image is the darkest because it locates death inside life: the fire is "Consum'd with that which it was nourish'd by," so the youth that once fed the speaker now smothers him. **[Link]** By the time the couplet turns to the listener, the reader has felt decline as an accelerating process, which is why the couplet's call to "love that well" sounds urgent rather than sentimental.

| Feature | Rubric connection |
|---|---|
| The claim is about **meaning** (time shrinking), not a device | Supports a line of reasoning (Row B) |
| Three short, embedded quotations, one per quatrain | Specific evidence for the claim (Row B) |
| Commentary on structure ("Each image covers less time") **and** on word choice ("or none, or few") | Multiple literary elements contributing to meaning (Row B 4) |
| The paradox of the final image | Explains a tension, which can contribute to Row C |
| The link to the couplet | Moves the line of reasoning forward |
`
    },
    {
      id: 'englitpo6-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Rubric Row** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `A defensible interpretation of the poem, stated in one or two sentences, earns the point in Row ___`,
            options: ['A', 'B', 'C', 'none of the rows']
          },
          {
            label: `Consistently explaining how several techniques work together to create meaning is rewarded in Row ___`,
            options: ['B', 'A', 'C', 'none of the rows']
          },
          {
            label: `Exploring a tension, such as a consolation that is also a reminder of loss, can earn Row ___`,
            options: ['C', 'A', 'B', 'none of the rows']
          }
        ],
        correctAnswers: ['A', 'B', 'C'],
        hint1: 'The thesis row is worth 0–1.',
        hint2: 'Evidence and commentary is worth 0–4.',
        hint3: 'Sophistication is worth 0–1.',
        explanation: 'Row A rewards the thesis, Row B rewards evidence and commentary that develop a line of reasoning, and Row C rewards sophistication, such as exploring complexities or tensions.'
      }
    },
    {
      id: 'englitpo6-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Exam Practice: A Multiple-Choice Set** 🎯

Read the poem, then answer the questions.

> Remember me when I am gone away,
> Gone far away into the silent land;
> When you can no more hold me by the hand,
> Nor I half turn to go yet turning stay.
> Remember me when no more day by day
> You tell me of our future that you planned:
> Only remember me; you understand
> It will be late to counsel then or pray.
> Yet if you should forget me for a while
> And afterwards remember, do not grieve:
> For if the darkness and corruption leave
> A vestige of the thoughts that once I had,
> Better by far you should forget and smile
> Than that you should remember and be sad.
>
> — Christina Rossetti, "Remember," 1862
      `,
      exercise: {
        questions: [
          {
            question: `The word "Yet" at the start of line 9 marks a shift from`,
            options: [
              `insisting on being remembered to releasing the listener`,
              `describing the afterlife to describing the speaker's illness`,
              `addressing the listener to addressing God directly`,
              `hope for the future to anger at the listener's neglect`
            ],
            correctAnswer: 0,
            explanation: `The octave repeats "Remember me"; after "Yet," the speaker says it is better to "forget and smile" than "remember and be sad." The poem names no illness, keeps addressing the same listener, and shows no anger.`
          },
          {
            question: `In context, the line "Nor I half turn to go yet turning stay" primarily conveys`,
            options: [
              `the speaker's wish to leave the relationship`,
              `a tender habit of lingering at parting`,
              `the listener's refusal to let the speaker go`,
              `a sudden fear of travel to a distant land`
            ],
            correctAnswer: 1,
            explanation: `The speaker half turns to leave yet stays, a small, loving reluctance to part that death will end. It shows no wish to leave, does not describe the listener's refusal, and the "silent land" is death, not a journey.`
          },
          {
            question: `The speaker's attitude toward being forgotten, as expressed in the final lines, is best described as`,
            options: [
              `bitter`,
              `selflessly accepting`,
              `indifferent to the listener`,
              `fearful of the darkness to come`
            ],
            correctAnswer: 1,
            explanation: `She prefers the listener's happiness to her own memory: "Better by far you should forget and smile." That generosity is neither bitter nor indifferent, and the final lines turn away from fear toward the listener's well-being.`
          }
        ]
      }
    }
  ]
}
