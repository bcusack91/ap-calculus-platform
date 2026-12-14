export const englitShortFiction3Part6Data = {
  topicSlug: 'englit-short-fiction-3',
  sections: [
    {
      id: 'englitsh6-intro',
      type: 'text' as const,
      content: `
# 🧭 Short Fiction III

**Part 6 of 7 — The Literary Argument Essay (Q3)**

---

| Section |
|---------|
| 📝 Anatomy of a Q3 Prompt |
| Choosing Your Work |
| Evidence From Memory |
| An Annotated Model: Glaspell's *Trifles* |
| The Rubric and a 40-Minute Plan |

> 🔑 **Key Concept:** Question 3 is the only essay with no passage. You choose a work of fiction you know well and build a literary argument about it from memory. It is scored like the other two essays on a 6-point rubric: thesis (Row A, 0-1), evidence and commentary (Row B, 0-4) and sophistication (Row C, 0-1).

| Exam fact | Detail |
|---|---|
| Section II | 3 essays (poetry analysis, prose fiction analysis, literary argument) in 2 hours, 55% of the exam score |
| Suggested time for Q3 | About 40 minutes |
| Section I | 55 multiple-choice questions, 60 minutes, 45% of the score |
`
    },
    {
      id: 'englitsh6-anatomy',
      type: 'text' as const,
      content: `
## 📝 Anatomy of a Q3 Prompt

Here is a practice prompt written in the AP format (it is not a released exam question):

> Writers often create characters who keep secrets from people with power over them. Such secrets may protect, deceive or resist.
>
> Either from your own reading or from the following list, choose a work of fiction in which a character keeps a significant secret from someone in authority. Then, in a well-written essay, analyze how the secret contributes to an interpretation of the work as a whole.
>
> In your response you should do the following:
> - Respond to the prompt with a thesis that presents a defensible interpretation.
> - Provide evidence to support your line of reasoning.
> - Explain how the evidence supports your line of reasoning.
> - Use appropriate grammar and punctuation in communicating your argument.

| Part of the prompt | What it tells you |
|---|---|
| Opening sentences | A general idea (here, secrets kept from power). They suggest angles but are not the task |
| "choose a work of fiction in which..." | The **filter**: your work must actually contain this situation, and it should matter to the work |
| "analyze how... contributes to an interpretation of the work as a whole" | The **task**: connect one element to a reading of the entire work, not just one scene |
| "Provide evidence" | Unlike Q1 and Q2, where you *select* evidence from a passage, you supply it from memory |
| The list | Suggestions only; any comparable work of fiction may be used |
`
    },
    {
      id: 'englitsh6-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In a Q3 prompt, the phrase "contributes to an interpretation of the work as a whole" requires the writer to',
            options: [
              'summarize the full plot before beginning any analysis',
              'connect the chosen element to a reading of the entire work',
              'discuss every major character in the work at least once',
              'compare the chosen work with a second work from the list'
            ],
            correctAnswer: 1,
            explanation: 'The task is to show how one element shapes the meaning of the whole work. Summary, a tour of every character and a second work are not asked for.'
          },
          {
            question: 'For the practice prompt about a secret kept from someone in authority, which choice of work is strongest?',
            options: [
              'A novel from the list that you know only from its film adaptation',
              'A famous novel in which a secret appears briefly in a single scene',
              'A poem you studied closely in which a speaker confesses a secret',
              'A play you know in close detail, in which the secret shapes its ending'
            ],
            correctAnswer: 3,
            explanation: 'A work you know in detail, where the secret is central, lets you supply specific evidence and connect it to the whole. A film-only memory invites errors, a passing secret is thin, and Q3 asks for a work of fiction, not a poem.'
          }
        ]
      }
    },
    {
      id: 'englitsh6-choosing',
      type: 'text' as const,
      content: `
## Choosing Your Work

Most students lose Q3 points before writing a word by picking the wrong work. Prepare **three or four works** before exam day: books or plays you know well enough to recall names, the order of events and several specific moments, with varied concerns (family, power, identity, justice, love, faith).

| Test | Ask yourself |
|---|---|
| Fit | Does the prompt's situation appear in this work, and does it matter to the outcome? |
| Depth | Can I name at least three specific moments that develop it? |
| Complexity | Is there a tension or a change I can argue about, not just point out? |
| Recall | Do I remember names, objects and a few phrases accurately? |

### Evidence from memory

On Q3 no one expects exact quotation of a whole work. Readers reward **specific** evidence: a named scene, an object, a gesture, a line of dialogue you remember closely, a structural fact such as where something happens.

| General (weak) | Specific (strong) |
|---|---|
| "The men don't take the women seriously." | The men laugh at the women for wondering whether Mrs. Wright was going to "quilt it or just knot it." |
| "There are clues in the kitchen." | The quilt block whose stitching suddenly goes "all over the place" after rows of neat work |
| "The bird is important." | The canary, its neck wrung, wrapped in silk inside a pretty box in the sewing basket |
| "Mrs. Peters changes." | Mrs. Peters, who says "the law is the law," later tries to hide the box in her own bag |

If you cannot recall the exact words, describe the moment precisely and paraphrase. Never invent a quotation.
`
    },
    {
      id: 'englitsh6-choosing-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student knows a novel well but can name only one moment in it that involves the prompt's situation. The student's choice of work fails mainly the test of`,
            options: [
              `recall, since the student cannot remember its names and phrases`,
              `fit, since the prompt's situation never appears in the work at all`,
              `complexity, since a single moment holds no change to argue about`,
              `depth, since too few moments develop the prompt's situation`
            ],
            correctAnswer: 3,
            explanation: `The depth test asks whether the writer can name at least three specific moments that develop the situation; one is not enough. Fit is met, since the situation does appear in the work, and the student knows the novel well, so recall is not the issue.`
          }
        ]
      }
    },
    {
      id: 'englitsh6-model',
      type: 'text' as const,
      content: `
## An Annotated Model: Glaspell's *Trifles*

Susan Glaspell's one-act play *Trifles* (first performed 1916) takes place in the kitchen of a farmhouse where John Wright has been found strangled in his bed. His wife is in jail. While the sheriff and county attorney search for a motive, two women, Mrs. Hale and Mrs. Peters, find the evidence among "kitchen things," and hide it.

**Thesis:** In *Trifles*, Mrs. Hale and Mrs. Peters's decision to hide the strangled canary exposes a law that cannot see the suffering it is meant to judge, so the women's secret becomes a rival form of justice, one the play endorses even as it leaves the women uneasy.
`
    },
    {
      id: 'englitsh6-model-2',
      type: 'text' as const,
      content: `
**Body paragraph:**

> (1) The secret the women keep is built from exactly the evidence the men dismiss, and that irony suggests the law misses Mrs. Wright's motive not by accident but by design. (2) When the county attorney finds the frozen preserves, Mr. Hale scoffs that "women are used to worrying over trifles," and the sheriff has already declared there is "nothing here but kitchen things." (3) Yet the kitchen holds the motive: a table wiped only halfway, a quilt block whose stitching goes "all over the place," a birdcage whose door hangs from a broken hinge, and the canary with its neck wrung, laid in a pretty box. (4) Glaspell lets the men walk past every one of these clues, so the county attorney's complaint that the case is clear "except a reason for doing it" becomes the play's sharpest irony: the motive was never hidden, only beneath their notice. (5) The women's silence therefore does more than protect a neighbor. (6) Mrs. Peters, who insists early that "the law is the law," ends by trying to slip the box into her own bag, and her change matters because she is, as the attorney jokes, "married to the law." (7) When even the sheriff's wife decides the law cannot judge what happened in that house, Glaspell suggests that a justice built without women's experience cannot recognize the slower crime Mrs. Hale names when she cries, "That was a crime! That was a crime! Who's going to punish that?"

| Sentence | What it does | Rubric link |
|---|---|---|
| (1) | Claim that advances the thesis, not a plot point | Row B: begins a line of reasoning |
| (2)-(3) | Specific evidence from memory: two remembered lines, four concrete objects | Row B: specific evidence |
| (4) | Commentary explaining *why* the details matter (the irony of the missing "reason") | Row B: explains how evidence supports the claim |
| (5)-(6) | Turns to a complication: the law's own representative changes sides | Row B and Row C: develops complexity |
| (7) | Connects the paragraph to the work as a whole and to a broader idea of justice | Row C: situates the argument in a broader context |

Notice the ratio: about one sentence of evidence to two of commentary. A paragraph that is mostly evidence is mostly summary.
`
    },
    {
      id: 'englitsh6-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Score the Sentence** 🔍

What does each sentence from a student's *Trifles* essay mainly contribute?
      `,
      exercise: {
        dropdowns: [
          {
            label: '"In Trifles, two women find a dead bird and hide it from the sheriff." This sentence is ___',
            options: ['plot summary', 'a defensible thesis', 'commentary on evidence', 'a complexity move']
          },
          {
            label: '"The men\'s laughter at whether she would \'quilt it or just knot it\' shows they treat the women\'s knowledge as trivial, which is exactly why the clue escapes them." This sentence is ___',
            options: ['plot summary', 'a defensible thesis', 'commentary on evidence', 'a complexity move']
          },
          {
            label: '"Although the play invites us to cheer the women, Mrs. Peters\'s \'false voice\' and her insistence that the law must punish crime keep the ending from becoming a simple triumph." This sentence is ___',
            options: ['plot summary', 'a defensible thesis', 'commentary on evidence', 'a complexity move']
          }
        ],
        correctAnswers: ['plot summary', 'commentary on evidence', 'a complexity move'],
        hint1: 'Does the first sentence make any claim a reader could dispute?',
        hint2: 'The second explains why a detail matters to the argument.',
        hint3: 'The third weighs the play\'s triumph against its unease.',
        explanation: 'The first only reports events. The second explains how a remembered detail supports a claim, the core of Row B. The third complicates the reading by holding triumph and unease together, a move toward Row C.'
      }
    },
    {
      id: 'englitsh6-rubric',
      type: 'text' as const,
      content: `
## The Rubric and a 40-Minute Plan

| Row | Points | What earns them |
|---|---|---|
| **A: Thesis** | 0-1 | A defensible interpretation of the chosen work that responds to the prompt; restating the prompt or summarizing does not count |
| **B: Evidence and commentary** | 0-4 | 1 = mostly general evidence with summary; 2 = some specific evidence and some explanation, but no clear line of reasoning; 3 = specific evidence for all claims, with explanation of some; 4 = specific evidence for all claims, with commentary that **consistently** explains how it supports the line of reasoning |
| **C: Sophistication** | 0-1 | Exploring complexities or tensions, situating the interpretation in a broader context, accounting for alternative interpretations, or a consistently vivid and persuasive style |

### A plan for 40 minutes

| Minutes | Step |
|---|---|
| 0-5 | Read the prompt; choose from your prepared works; jot 4-6 specific moments |
| 5-8 | Write the thesis and order two or three claims into a line of reasoning |
| 8-36 | Write: a short introduction ending in the thesis, two or three body paragraphs, a brief conclusion that widens the idea |
| 36-40 | Reread for any claim lacking specific evidence or commentary |

> 🔑 **AP Connection:** Q3 rewards the same habits as Q1 and Q2, but with no passage to lean on, preparation is the skill. Before May, write a one-page "evidence bank" for each prepared work: 8-10 specific moments, a few remembered phrases, and the tensions each one shows.
`
    },
    {
      id: 'englitsh6-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following is the most specific evidence for an essay on Trifles?',
            options: [
              'The women notice many small details in the farmhouse',
              'The cage door hangs from one broken hinge',
              'The kitchen shows that Mrs. Wright was very unhappy',
              'The men do not take the women\'s concerns seriously'
            ],
            correctAnswer: 1,
            explanation: 'The broken hinge is a concrete, checkable detail from the play. The other options are generalizations or conclusions that still need evidence behind them.'
          },
          {
            question: 'Which feature most distinguishes a 4 from a 3 in Row B?',
            options: [
              'Commentary that consistently explains how evidence supports the reasoning',
              'Evidence that includes several word-for-word quotations from the work',
              'An essay that discusses at least three separate works from the list',
              'A conclusion that restates the thesis in clearly different words'
            ],
            correctAnswer: 0,
            explanation: 'Both levels require specific evidence for every claim; a 4 explains its significance consistently, a 3 only some of the time. Exact quotations, extra works and a reworded conclusion are not the distinguishing feature.'
          },
          {
            question: 'On Q3, a writer who cannot recall a character\'s exact words should',
            options: [
              'leave that important moment out of the essay entirely',
              'describe the moment precisely and paraphrase it',
              'write a plausible quotation and hope it is close',
              'replace the moment with general claims about theme'
            ],
            correctAnswer: 1,
            explanation: 'A precise paraphrase of a specific moment is strong evidence on Q3. Dropping the moment wastes support, an invented quotation is inaccurate, and general claims weaken Row B.'
          }
        ]
      }
    }
  ]
}
