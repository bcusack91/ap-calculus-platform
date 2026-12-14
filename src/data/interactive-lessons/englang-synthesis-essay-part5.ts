export const englangSynthesisEssayPart5Data = {
  topicSlug: 'englang-synthesis-essay',
  sections: [
    {
      id: 'englangs5-intro',
      type: 'text' as const,
      content: `
# 📝 The Synthesis Essay

**Part 5 of 7 — Earning Row C in the Synthesis Essay, and the Myths That Cost Points**

---

| Section |
|---------|
| What Row C Rewards in a Synthesis Essay |
| 📖 Worked Example: A Tension Across the Sources |
| Myths About the Synthesis Essay |

> 🔑 **Key Concept:** Row C is worth one point, and it is the point most students never earn. It rewards **sophistication of thought or a complex understanding of the rhetorical situation**, shown through the argument itself. In a synthesis essay, the richest route runs through the sources: noticing where they pull against one another and building your argument out of that tension (skills 4.C, 6.A, 8.A).
`
    },
    {
      id: 'englangs5-routes',
      type: 'text' as const,
      content: `
## What Row C Rewards in a Synthesis Essay

The scoring guidelines list several ways a response may demonstrate sophistication. Here they are applied to synthesis.

| Route | What it looks like with sources | Riverside example (Sources A–F) |
|---|---|---|
| **Nuance through tension** | Consistently identifying and exploring complexities or tensions **across the sources** | The employer who asks for trade training (F) describes a shortage of general skills |
| **Implications or limits in a broader context** | Explaining what follows from an argument (yours or a source's), or where it stops applying | If schools train for today's openings, what happens when those jobs change? |
| **Effective rhetorical choices** | Choices that consistently strengthen the force of the argument, such as a well-chosen opening detail or a concession placed where it does the most work | Opening with the employer's eleven unfilled jobs, then turning the detail around |
| **Vivid, persuasive style** | A style that is consistently vivid and persuasive throughout | Precise, controlled sentences that sharpen the reasoning |

### What the Guidelines Say Does Not Earn It

The scoring guidelines also describe attempts that fall short. Paraphrased, they are:

| Attempt | Why it falls short |
|---|---|
| Sweeping context ("In a world where...", "Since the dawn of time...") | Gestures at a broader context without saying anything specific about it |
| Hinting at other views ("While some may argue...", "Some people say...") | Names an opposing view without exploring it |
| Complicated sentences or vocabulary that do not strengthen the argument | Complexity of language is not complexity of thought |

Two more principles follow from the guidelines. First, sophistication must be **part of the argument**, not a phrase or a reference dropped in. Second, it is judged across the **whole response**: a single nuanced sentence in an otherwise simple essay rarely earns the point.

> 🔑 **AP Connection:** Row C is scored as its own row, but sophistication grows out of a developed line of reasoning. An essay whose evidence and commentary are thin has little for sophisticated thinking to work on, so build the line of reasoning first.
`
    },
    {
      id: 'englangs5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which sentence from a Riverside essay is most likely to contribute to the sophistication point?',
            options: [
              'In a world where education is everything, this question matters to every family.',
              'While some may argue that broad education matters, career training is far better.',
              'Spencer and the manufacturers both call education practical but mean different things.',
              'Education is a multifaceted, complex, and deeply nuanced phenomenon in our society.'
            ],
            correctAnswer: 2,
            explanation: 'This sentence identifies a tension across sources that an essay could explore, which is the first route to sophistication. The other sentences are a sweeping generalization, a hint at an opposing view without exploration, and complex vocabulary that adds no thought.'
          },
          {
            question: 'A student ends an otherwise summary-heavy essay with one sentence about the broader stakes of the issue. How is a reader most likely to treat that sentence?',
            options: [
              'As enough for the point, since a single sentence about stakes always counts',
              'As unlikely to earn the point, since the thinking is not sustained',
              'As grounds for lowering the Row B score, since conclusions are not to add ideas',
              'As enough for the point only if the sentence also quotes one of the sources'
            ],
            correctAnswer: 1,
            explanation: 'Sophistication is judged across the whole response and must be part of the argument, so an isolated sentence rarely earns it. A final sentence does not lower Row B, and quoting a source would not change the judgment.'
          }
        ]
      }
    },
    {
      id: 'englangs5-worked',
      type: 'text' as const,
      content: `
## 📖 Worked Example: A Tension Across the Sources

The Part 3 model essay left Source C unused. Here a different student uses it to build a paragraph whose thinking could anchor a Row C essay. The thesis behind it: *High schools should be practical, but the word "practical" must mean preparation for a whole working life, not for a first job.*

*Paragraph written for this lesson. Sentence numbers are added for discussion.*

> (1) The deepest disagreement in these sources is not between practical and impractical education; it is over what "practical" means. (2) For the manufacturers Huxley describes, who declared "that ignorance makes bad workmen" (Source C), practical meant productive: a school was useful if it turned out cheaper cotton goods and steam engines. (3) For Spencer, the test was preparation "for complete living" (Source B), and earning a living was only one part of that life. (4) For Dewey, practical meant connected, a school in which a student could "apply in daily life" what he learned (Source D). (5) Seen this way, the Riverside debate is a contest over a word. (6) A district that adopts the manufacturers' meaning will judge its schools by first-job placement alone, while a district that adopts Spencer's or Dewey's will ask whether its graduates can work, live, and keep learning as the jobs around them change. (7) The question for Riverside, then, is not whether to be practical but whose definition of practical it is willing to be judged by.

| Sentence | What it does | Route |
|---|---|---|
| 1 | Redefines the debate: the sources disagree about a term, not a side | Nuance through tension |
| 2–4 | Gives each source's meaning in its own words, accurately attributed | Specific evidence supporting the redefinition |
| 5 | States what the comparison reveals | Commentary that turns sources into an insight |
| 6 | Follows each meaning to its consequence for a real district | Implications in a broader context |
| 7 | Restates the thesis in sharper terms, earned by the paragraph | Effective rhetorical choice: the paragraph ends on its strongest formulation |
`
    },
    {
      id: 'englangs5-worked-2',
      type: 'text' as const,
      content: `
### Why This Is More Than "Some People Say"

The paragraph does not merely note that people disagree. It **explains the source of the disagreement** (three meanings of one word), **represents each source accurately**, and **follows the disagreement to its consequences**. That is the difference between hinting at complexity and exploring it. Sentence 2 also avoids a trap from Part 4: it attributes the economic claim to the manufacturers Huxley describes, not to Huxley.
`
    },
    {
      id: 'englangs5-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The central move of the worked paragraph is to',
            options: [
              'show that the sources disagree over the meaning of a key term',
              'prove that Spencer\'s view of education is better than Dewey\'s',
              'summarize each source in the order in which the set presents it',
              'concede that career training is the best goal for high schools'
            ],
            correctAnswer: 0,
            explanation: 'Sentence 1 announces, and sentences 2–5 demonstrate, that the sources mean different things by "practical." The paragraph does not rank Spencer over Dewey, it groups the sources by meaning rather than summarizing in order, and it does not concede the career-first position.'
          },
          {
            question: 'Why does sentence 2 attribute the claim "that ignorance makes bad workmen" to the manufacturers rather than to Huxley?',
            options: [
              'Huxley wrote the phrase but later took it back.',
              'Huxley reports that view without adopting it.',
              'The phrase comes from Source F, not Source C.',
              'The manufacturers wrote Source C themselves.'
            ],
            correctAnswer: 1,
            explanation: 'Huxley presents the manufacturers\' argument and then sides with those who would educate people for their own capacities, so assigning the claim to him would misrepresent him. He never retracts it, the phrase is from Source C, and Huxley himself wrote the address.'
          },
          {
            question: 'Sentence 6 contributes to sophistication chiefly because it',
            options: [
              'repeats the meanings from sentences 2–4 in fewer words',
              'introduces evidence from a source the essay has not used',
              'traces each definition to its consequences for a district',
              'replaces the essay\'s thesis with a more cautious position'
            ],
            correctAnswer: 2,
            explanation: 'Following each meaning of "practical" to what a district would actually measure is an articulation of implications in a broader context. The sentence adds no new source, does more than repeat, and keeps the thesis intact.'
          }
        ]
      }
    },
    {
      id: 'englangs5-myths',
      type: 'text' as const,
      content: `
## Myths About the Synthesis Essay

| Myth | Reality |
|---|---|
| "Use every source to show you read them." | The directions require **at least three**. A source belongs in the essay only if it does work for a claim. |
| "Side with whatever most of the sources say." | The sources are evidence, not voters. A well-reasoned minority position can score as high as any other. |
| "Always qualify; it is the safe choice." | A qualified position is only as good as its reasoning. A vague "both sides have a point" thesis can fail Row A by not taking a clear position. |
| "One paragraph per source keeps things organized." | It usually produces summary. Organize by **claims** and bring in sources as each claim needs them. |
| "You must include a counterargument." | The rubric does not require one. Engaging a counter-source well often strengthens Rows B and C, but a token "some may say" adds nothing. |
| "Never use I." | First person is allowed. What matters is that claims are supported, not the pronoun. |
| "Longer quotations show more evidence." | Specific evidence is short and exact. Long quotations crowd out commentary, which is where Row B points are earned. |
| "You must use the visual or data source." | No source is required. Use a data source when its numbers support a claim, and state only what they show. |
| "The conclusion must restate the thesis word for word." | The conclusion is not scored separately. Use it to show what follows from your argument. |

### The Pattern Behind the Myths

Almost every myth replaces a **reason** with a **rule**. Students reach for rules ("use them all," "always qualify") because rules feel safe under time pressure. The rubric rewards the opposite: decisions you can justify, such as which sources to use, where to concede, and how far your evidence lets you go.
`
    },
    {
      id: 'englangs5-mythcheck',
      type: 'dropdown-select' as const,
      content: `
**Myth or Sound Advice?** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: '"Leave a source out if it does not support any claim in your line of reasoning."',
            options: ['Myth: every source must appear', 'Sound advice: sources serve claims', 'Myth: the visual source is required', 'Sound advice: quote at length']
          },
          {
            label: '"A thesis saying both sides have a point is always the safest choice."',
            options: ['Sound advice: sources serve claims', 'Sound advice: quote at length', 'Myth: a qualified thesis still needs a clear position', 'Myth: every source must appear']
          },
          {
            label: '"Using first person automatically lowers the score."',
            options: ['Myth: first person is allowed', 'Sound advice: avoid all pronouns', 'Sound advice: write in third person only', 'Myth: the visual source is required']
          }
        ],
        correctAnswers: ['Sound advice: sources serve claims', 'Myth: a qualified thesis still needs a clear position', 'Myth: first person is allowed'],
        hint1: 'The directions set a minimum of three sources, not a requirement to use all of them.',
        hint2: 'Row A requires a defensible position.',
        hint3: 'The rubric judges reasoning and evidence, not pronouns.',
        explanation: 'Sources earn their place by supporting claims; a thesis that only says both sides have a point may take no position at all; and first person is permitted on the exam.'
      }
    }
  ]
};
