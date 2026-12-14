export const englangIntroRhetoricPart6Data = {
  topicSlug: 'englang-intro-rhetoric',
  sections: [
    {
      id: 'englangi6-intro',
      type: 'text' as const,
      content: `
# 🗣️ Introduction to Rhetoric

**Part 6 of 7 — AP Practice: The Three Essays and the 6-Point Rubric**

---

| Section |
|---------|
| 📖 Section II at a Glance |
| How the 6-Point Rubric Works |
| Worked Example: Kennedy's Inaugural Address |
| Annotated Model Rhetorical Analysis Paragraph |

> 🔑 **Key Concept:** All three free-response essays use the same three-row rubric: **thesis (0–1)**, **evidence and commentary (0–4)** and **sophistication (0–1)**. Two-thirds of the points are in the middle row, which rewards explaining evidence, not just presenting it.
`
    },
    {
      id: 'englangi6-essays',
      type: 'text' as const,
      content: `
## 📖 Section II at a Glance

Section II lasts 2 hours and 15 minutes, including a 15-minute reading period, and counts for 55% of the exam score. It has three essays, each scored out of 6.

| Question | Essay | What you are given | What you do |
|---|---|---|---|
| 1 | **Synthesis** | A prompt and six or seven sources, including at least one visual or quantitative source | Write an argument that uses at least three of the sources as evidence |
| 2 | **Rhetorical analysis** | A nonfiction passage with a headnote describing the situation | Analyze the rhetorical choices the writer makes to achieve a purpose |
| 3 | **Argument** | A prompt about an issue or a quotation | Write an argument using evidence from your own reading, observation and experience |

## How the 6-Point Rubric Works

| Row | Points | What earns them |
|---|---|---|
| **A: Thesis** | 0–1 | A defensible thesis that responds to the prompt. For rhetorical analysis, it analyzes the writer's choices; for argument and synthesis, it takes a position. |
| **B: Evidence and Commentary** | 0–4 | Specific, relevant evidence and commentary that explains how the evidence supports a line of reasoning. 4 = consistent, specific explanation throughout. |
| **C: Sophistication** | 0–1 | Sophistication of thought or a complex understanding of the rhetorical situation, shown consistently across the response. |

### What Row C Can Look Like

| Essay | Ways to earn sophistication |
|---|---|
| Rhetorical analysis | Explaining the significance of the writer's choices within the broader situation; explaining a complex purpose or tension in the passage; a consistently vivid and persuasive style |
| Argument and synthesis | Crafting a nuanced argument that considers complexities or tensions; articulating the implications of the argument in a broader context; making effective rhetorical choices consistently |

> ⚠️ Sophistication is not a vocabulary contest. A single flashy sentence or a long list of devices does not earn it; the complexity must run through the response.
`
    },
    {
      id: 'englangi6-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A rhetorical analysis essay has a clear thesis and many accurate quotations, but each quotation is followed only by a sentence that restates it. Which row is most likely to keep this essay from a high score?',
            options: [
              'Row A, because a thesis must preview three devices',
              'Row B, because the commentary does not explain the evidence',
              'Row C, because the essay quotes the passage too often',
              'Row A, because quotations cannot appear in a thesis'
            ],
            correctAnswer: 1,
            explanation: 'Restating a quotation is not commentary, and commentary is what Row B rewards. Row A asks only for a defensible thesis; it does not require a preview of devices.'
          },
          {
            question: 'Which thesis would best earn the Row A point for a rhetorical analysis prompt?',
            options: [
              'Kennedy uses ethos, pathos and logos throughout his inaugural address to persuade the audience to support his goals.',
              'Kennedy recasts the presidency\'s transfer as a call to his generation, using balanced phrasing to make sacrifice sound like a privilege.',
              'Kennedy\'s inaugural address is one of the most famous speeches in American history and is still quoted by politicians and students today.',
              'In this essay, I will analyze the rhetorical choices Kennedy makes in his 1961 inaugural address to a nation in the Cold War.'
            ],
            correctAnswer: 1,
            explanation: 'A defensible rhetorical analysis thesis states what the writer does and why. Listing appeals, stating a fact about the speech\'s fame or announcing a plan does not analyze the writer\'s choices.'
          }
        ]
      }
    },
    {
      id: 'englangi6-kennedy',
      type: 'text' as const,
      content: `
## Worked Example: Kennedy's Inaugural Address

*Headnote: John F. Kennedy, at 43 the youngest person elected president, delivered his inaugural address on January 20, 1961, during the Cold War.*

> Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage—and unwilling to witness or permit the slow undoing of those human rights to which this Nation has always been committed, and to which we are committed today at home and around the world.
>
> ...
>
> And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.
>
> My fellow citizens of the world: ask not what America will do for you, but what together we can do for the freedom of man.

### Annotations

| Text | Choice | Effect |
|---|---|---|
| "to friend and foe alike" | Paired opposites naming two audiences | Signals that the speech addresses Cold War rivals as well as allies |
| "the torch has been passed" | Metaphor of a relay | Frames the new administration as a continuation, not a break, while stressing youth |
| "born in this century, tempered by war, disciplined by a hard and bitter peace" | A series of parallel participial phrases | Builds a collective portrait of a generation shaped by sacrifice, which qualifies it to lead |
| "ask not what your country can do for you—ask what you can do for your country" | Reversal of the same words in mirrored order (antimetabole, a form of chiasmus) | Makes the shift from receiving to giving memorable and seemingly inevitable |
| "My fellow Americans" / "My fellow citizens of the world" | Two parallel addresses | Extends the call to sacrifice beyond the nation |
`
    },
    {
      id: 'englangi6-kennedy-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The metaphor "the torch has been passed to a new generation" helps Kennedy chiefly by`,
            options: [
              `presenting his youth as a continuation of the past, not a break`,
              `warning foreign rivals that American military power is growing`,
              `suggesting that the older generation failed and must step aside`,
              `casting the election as a contest he has already finished winning`
            ],
            correctAnswer: 0,
            explanation: `A torch in a relay is handed on, not seized, so the image stresses that a young leader carries forward an existing commitment, which fits "proud of our ancient heritage." Nothing in the image blames the older generation; passing the torch implies they ran their stage well.`
          }
        ]
      }
    },
    {
      id: 'englangi6-kennedy-2',
      type: 'text' as const,
      content: `
### Annotated Model Paragraph

> **[Topic sentence: claim about a choice + purpose]** Kennedy defines his audience as a generation already proven by hardship so that the sacrifice he asks for later will feel like a continuation of who they are. **[Evidence]** He describes Americans "born in this century, tempered by war, disciplined by a hard and bitter peace." **[Commentary: how]** The three parallel phrases move from birth to war to the strained peace that followed, so the sentence reads like a short biography of his listeners; the verbs "tempered" and "disciplined," borrowed from metalwork and military training, present hardship as something that made them stronger. **[Commentary: why]** Having been told they are a tested generation, listeners are prepared for the reversal that closes the speech, "ask what you can do for your country," which no longer sounds like a demand but like the natural next step for people who have already endured. **[Sophistication move: situation]** In a Cold War moment when Kennedy's youth could seem a weakness, this portrait turns his age into a credential shared with everyone the war had "tempered."

| What the model does | Rubric row it serves |
|---|---|
| Names a choice and its purpose in the first sentence | Line of reasoning for Row B |
| Embeds short quotations instead of long block quotes | Specific evidence, Row B |
| Two sentences of explanation per quotation (how, then why) | Commentary, Row B at the 4 level |
| Connects the choice to Kennedy's age and the Cold War | Complexity of the situation, Row C |
`
    },
    {
      id: 'englangi6-input',
      type: 'input-boxes' as const,
      content: `
**Rubric Recall** ✍️

**1)** How many points can Row B (evidence and commentary) award?

**2)** What is the maximum score for one free-response essay?

**3)** Kennedy's "ask not what your country can do for you—ask what you can do for your country" repeats words in reversed order. Name the specific device (one word, beginning with "anti").
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['4', '6', 'antimetabole'],
        hint1: 'It is the largest of the three rows.',
        hint2: 'Add the thesis, evidence and commentary, and sophistication points.',
        hint3: 'It is a kind of chiasmus in which the same words return in reverse order.',
        explanation: '1) Row B is worth 0–4. 2) 1 + 4 + 1 = 6. 3) Repeating the same words in reverse order is antimetabole, a form of chiasmus.'
      }
    },
    {
      id: 'englangi6-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Questions on Kennedy** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The phrase "to friend and foe alike" serves primarily to',
            options: [
              'warn allies that American aid will now come with conditions',
              'show that the address is meant for a worldwide audience',
              'concede that the nation\'s enemies share its basic values',
              'contrast the new administration with the previous one'
            ],
            correctAnswer: 1,
            explanation: 'Naming both friends and foes widens the audience beyond Americans to the whole Cold War world. The phrase sets no conditions on allies, concedes nothing to rivals and says nothing about the previous administration.'
          },
          {
            question: 'The series "born in this century, tempered by war, disciplined by a hard and bitter peace" primarily serves to',
            options: [
              'characterize a generation as shaped and qualified by hardship',
              'blame earlier leaders for the costs of the Second World War',
              'list the dates of the major events Kennedy has lived through',
              'suggest that the new generation is too young for leadership'
            ],
            correctAnswer: 0,
            explanation: 'The parallel phrases portray the generation as tested and strengthened, which supports its claim to the "torch." The series assigns no blame, gives no dates and presents youth as a strength rather than a weakness.'
          },
          {
            question: 'Which choice best describes the relationship between the two closing sentences that begin "My fellow"?',
            options: [
              'The second contradicts the first by limiting it to allies',
              'The second extends the first\'s appeal to a wider audience',
              'The second summarizes the first in more concrete language',
              'The second concedes an objection the first one raised'
            ],
            correctAnswer: 1,
            explanation: 'The sentence to "citizens of the world" repeats the "ask not" pattern and widens it from service to country to shared work "for the freedom of man." It extends rather than contradicts, summarizes or concedes.'
          }
        ]
      }
    }
  ]
}
