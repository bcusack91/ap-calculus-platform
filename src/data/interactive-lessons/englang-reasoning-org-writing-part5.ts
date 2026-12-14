export const englangReasoningOrgWritingPart5Data = {
  topicSlug: 'englang-reasoning-org-writing',
  sections: [
    {
      id: 'englangr5-intro',
      type: 'text' as const,
      content: `
# 🧱 Reasoning and Organization in Writing

**Part 5 of 7 — Commentary Across Paragraphs, Misconceptions, and Row C**

---

| Section |
|---------|
| 📖 Commentary That Carries the Line From Paragraph to Paragraph |
| Six Misconceptions About Organization |
| Row C Through Structure: an Argument That Develops |

> 🔑 **Key Concept:** Commentary has **two jobs**. Inside a paragraph, it explains how the evidence supports the claim. Across paragraphs, it explains how each claim moves the **line of reasoning** forward. Most essays do the first job some of the time and the second job almost never, which is why their paragraphs feel like separate mini-essays. Skill 6.A says the commentary must explain the line of reasoning *throughout* the argument, and the Row B top score asks for commentary that does so **consistently**.
`
    },
    {
      id: 'englangr5-carry',
      type: 'text' as const,
      content: `
## 📖 Commentary That Carries the Line From Paragraph to Paragraph

**Prompt (AP style, not released):** In "Self-Reliance" (1841), Emerson names Pythagoras, Socrates, Copernicus, Galileo, Newton and others as thinkers who were misunderstood, and concludes, "To be great is to be misunderstood." Argue your position on the relationship between greatness and being misunderstood.

**Student thesis (Row A):** *Emerson's list proves less than it seems, because misunderstanding follows greatness without causing it or certifying it; still, a thinker who is never misunderstood has probably said nothing new.*

### The essay's skeleton: claims and exit sentences only

An **exit sentence** is the last sentence of commentary in a paragraph. In a strong essay it does not just repeat the paragraph's claim; it states what the paragraph has **established** and points toward the question the next paragraph must answer.

| Paragraph | Claim (opening) | Exit sentence (closing commentary) |
|---|---|---|
| Body 1 | *Emerson's examples share a pattern: each thinker was misunderstood because his ideas arrived before the evidence or the audience was ready for them.* | *Misunderstanding, in these cases, was a delay, not a verdict; the question is whether the delay tells us anything on its own.* |
| Body 2 | *It does not: for every misunderstood genius there are many misunderstood cranks, and in the moment, confusion looks the same in both cases.* | *If being misunderstood cannot identify greatness, then Emerson's sentence reverses the logic of his own list.* |
| Body 3 | *Yet the reverse claim holds up better: a thinker whom everyone understands at once has rarely said anything new.* | *Misunderstanding is not a sign of greatness, but the willingness to risk it may be a condition of it.* |

Read only the right-hand column and you can follow the whole argument. That is the test of commentary that carries a line: the exit sentences, read in order, form a **chain**.

> 🔑 **AP Connection:** The rubric does not award points for a conclusion paragraph as such. A conclusion helps when it states **implications or limits** of your argument, which is one of the routes to Row C.
`
    },
    {
      id: 'englangr5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The exit sentence of Body 1 ends with "the question is whether the delay tells us anything on its own." This clause functions mainly to',
            options: [
              'restate the claim that opens the first body paragraph',
              'raise the issue that Body 2 goes on to settle',
              'concede that Emerson\'s examples are poorly chosen',
              'introduce a new example of a misunderstood thinker'
            ],
            correctAnswer: 1,
            explanation: 'The clause hands off to Body 2, which opens by answering it ("It does not"). It does more than restate Body 1, it does not attack Emerson\'s examples, and it introduces no new thinker.'
          },
          {
            question: 'Why does the thesis earn the Row A point even though it partly disagrees with Emerson?',
            options: [
              'It takes a defensible position on the relationship the prompt names',
              'It quotes Emerson directly, which the rubric requires of every thesis',
              'It is longer than one sentence, which allows it room for some nuance',
              'It agrees with Emerson in its last clause, so it is not truly opposed'
            ],
            correctAnswer: 0,
            explanation: 'Row A rewards a defensible position that responds to the prompt, whether it agrees, disagrees or qualifies. The rubric does not require a quotation, the thesis is a single sentence, and partial agreement is not what makes it eligible.'
          },
          {
            question: 'Which description best fits the exit sentences of the three body paragraphs, read in order?',
            options: [
              'Three restatements of the thesis in different words',
              'A chain where each step answers the step before it',
              'A list of three equally weighted reasons for the thesis',
              'A summary of the evidence each paragraph has presented'
            ],
            correctAnswer: 1,
            explanation: 'Body 1 raises a question, Body 2 answers it and draws a consequence, and Body 3 qualifies that consequence, so the sentences depend on one another. They are not restatements, parallel reasons, or summaries of evidence.'
          }
        ]
      }
    },
    {
      id: 'englangr5-myths',
      type: 'text' as const,
      content: `
## Six Misconceptions About Organization

| Misconception | What is actually true | What to do instead |
|---|---|---|
| "Five paragraphs means organized." | The rubric scores a **line of reasoning**, not a paragraph count. A four-paragraph essay with linked claims beats a five-paragraph list. | Write as many body paragraphs as your claims need; the rubric sets no minimum number of paragraphs. |
| "Transition words create coherence." | A transition only names a relationship. If the claims are unrelated, "furthermore" cannot relate them. | Fix the claims first, then choose the transition that tells the truth. |
| "The counterargument goes in the last body paragraph." | Placement depends on the logic. A skeptical reader may need it first; an evolving argument may weave it through every paragraph. | Put the objection where it most affects the reasoning. |
| "The conclusion should summarize the essay." | A summary adds no reasoning, and an AP reader has just read the essay. | End on an implication, a limit, or what follows if the reader accepts the claim. |
| "More evidence raises the Row B score." | The difference between Row B levels is mostly **commentary**: whether it explains how the evidence supports the reasoning, and how consistently. | Cut the third example and explain the first two. |
| "Sophistication means advanced vocabulary." | Row C rewards complexity of thought. The style route requires prose that is **consistently** vivid and persuasive, not scattered big words. | Build a tension into the plan, as in the "misunderstood" skeleton. |
`
    },
    {
      id: 'englangr5-myths-2',
      type: 'text' as const,
      content: `
### Before and after: a body paragraph that drifts

> **Before:** *Being misunderstood is hard. Galileo was put on trial. Many artists today are criticized online. Furthermore, Socrates was executed. This shows that great people are misunderstood.*

> **After:** *Emerson's examples share a pattern: each thinker was misunderstood because his ideas arrived before the evidence or the audience was ready for them. Galileo's claim that the earth moves outran the observations that would later settle the question for most astronomers, so his critics were judging an idea they could not yet test. The delay, not the idea, produced the misunderstanding. Misunderstanding, in these cases, was a delay, not a verdict; the question is whether the delay tells us anything on its own.*

The "after" version uses **one** of Emerson's examples instead of four, explains the mechanism (ideas ahead of evidence), and ends on a sentence that hands the reasoning to the next paragraph.
`
    },
    {
      id: 'englangr5-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) The last sentence of commentary in a paragraph, which states what the paragraph established and points ahead, is called the _______ sentence.

2) The rubric row worth 0–4 points that scores evidence and commentary is Row _______.

3) The rubric row that rewards a complex argument, such as one that explores a tension throughout, is Row _______.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['exit', 'B', 'C'],
        hint1: 'It is the way out of the paragraph.',
        hint2: 'Between the thesis row and the sophistication row.',
        hint3: 'The sophistication point.',
        explanation: 'The exit sentence carries the line of reasoning between paragraphs, Row B scores evidence and commentary on a 0–4 scale, and Row C scores sophistication, which a consistently explored tension can earn.'
      }
    },
    {
      id: 'englangr5-rowc',
      type: 'text' as const,
      content: `
## Row C Through Structure: an Argument That Develops

The argument and synthesis rubrics describe several routes to the sophistication point, including **consistently identifying and exploring complexities or tensions** and **articulating the implications or limitations of an argument by situating it in a broader context**. Both routes are mostly structural: they depend on how the essay is built, not on any single sentence.

### Three structures that can support Row C

| Structure | How it works | In the "misunderstood" essay |
|---|---|---|
| **The tested thesis** | Each paragraph puts the thesis under more pressure and the thesis survives in a sharper form | Body 2 attacks Emerson's logic; Body 3 rescues a narrower version |
| **The widening frame** | Paragraphs move from a case to a pattern to a broader context | A closing paragraph could ask what the claim means for how schools treat students whose answers are unusual |
| **The named limit** | The essay says where its own claim stops working | "This argument applies to ideas that can eventually be tested; in matters of taste, there may be no later evidence to settle the question" |

### What does **not** earn Row C

- One sentence that begins "Some may argue..." followed by a quick dismissal
- A complex vocabulary word in every sentence
- A final paragraph that suddenly raises a new issue the essay never explored

> 🔑 **AP Connection:** The rubric says the sophistication point is earned by the response **as a whole**. A plan like the three-row skeleton above is how you make sure the complexity appears in every paragraph, not only in the last one.
`
    },
    {
      id: 'englangr5-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Which Row Does It Help?** 🔍

Choose the rubric row each move most directly helps, or mark it as a misconception.
      `,
      exercise: {
        dropdowns: [
          {
            label: 'A writer cuts a third example in order to add two sentences of commentary on the first two: ___',
            options: ['helps Row A', 'helps Row B', 'helps Row C', 'a misconception']
          },
          {
            label: 'A writer adds "Furthermore" to the start of every body paragraph to make the essay coherent: ___',
            options: ['helps Row A', 'helps Row B', 'helps Row C', 'a misconception']
          },
          {
            label: 'A writer ends the essay by stating where the argument stops applying: ___',
            options: ['helps Row A', 'helps Row B', 'helps Row C', 'a misconception']
          }
        ],
        correctAnswers: ['helps Row B', 'a misconception', 'helps Row C'],
        hint1: 'Row B levels turn mostly on commentary.',
        hint2: 'Can a transition word relate unrelated claims?',
        hint3: 'Naming limits is one route to Row C.',
        explanation: 'Trading an extra example for commentary strengthens Row B, a repeated transition word cannot create coherence between unrelated claims, and stating the limits of an argument is one of the routes the rubric describes for sophistication.'
      }
    },
    {
      id: 'englangr5-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Application** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A student\'s essay has five paragraphs, a transition at the start of each, and three examples per body paragraph, but its commentary mostly restates its claims. Which revision would most improve its Row B score?',
            options: [
              'Add a sixth paragraph that answers a counterargument',
              'Explain how each example supports the line of reasoning',
              'Replace the simple transitions with more formal ones',
              'Add a fourth example to each of the body paragraphs'
            ],
            correctAnswer: 1,
            explanation: 'The essay already has evidence and transitions; what it lacks is commentary that explains how its evidence supports the reasoning, which is what separates the Row B levels. Another paragraph, fancier transitions, or more examples leave that gap open.'
          },
          {
            question: 'In the revised "drift" paragraph, why does the writer use only Galileo instead of all four thinkers?',
            options: [
              'Galileo is the most famous of the thinkers on the list',
              'One example developed fully can show the mechanism at work',
              'The rubric limits how many examples a paragraph may use',
              'Socrates and the artists would contradict the essay\'s thesis'
            ],
            correctAnswer: 1,
            explanation: 'Developing one case lets the writer explain how an idea can outrun its evidence, which a list of names cannot do. Fame is not the reason, the rubric sets no limit on examples, and the other cases do not contradict the thesis.'
          },
          {
            question: 'Which addition would most likely help the "misunderstood" essay earn the Row C point?',
            options: [
              'A final sentence that replaces "misunderstood" with a more advanced synonym',
              'A brief paragraph listing more misunderstood thinkers from the twentieth century',
              'A conclusion on what the argument implies for how teachers judge unusual answers',
              'An opening quotation from a different essayist on the subject of genius'
            ],
            correctAnswer: 2,
            explanation: 'Situating the argument in a broader context by drawing out its implications is one of the rubric\'s routes to sophistication. A synonym is a word choice, more names add evidence without complexity, and an unrelated opening quotation does not develop the argument.'
          }
        ]
      }
    }
  ]
}
