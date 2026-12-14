export const englangSynthesisEssayPart3Data = {
  topicSlug: 'englang-synthesis-essay',
  sections: [
    {
      id: 'englangs3-intro',
      type: 'text' as const,
      content: `
# 📝 The Synthesis Essay

**Part 3 of 7 — Planning and Drafting a Complete Essay: A Model Response, Annotated**

---

| Section |
|---------|
| The Ten-Minute Plan: Claims First, Sources Second |
| 📖 The Model Essay |
| How the Essay Earns Its Score |
| Openings and Endings That Belong to This Essay |

> 🔑 **Key Concept:** Part 2 ended with a thesis for the Riverside prompt (Sources A–F, on how far high schools should prioritize preparing students for specific careers). This part turns that thesis into a plan and the plan into a complete essay. Watch for one habit above all: every paragraph begins from a **claim** in the line of reasoning, and the sources arrive only when a claim needs them (skills 6.A, 6.B, 4.A, 2.A).
`
    },
    {
      id: 'englangs3-plan',
      type: 'text' as const,
      content: `
## The Ten-Minute Plan: Claims First, Sources Second

A plan that lists "Source A, Source B, Source C" has already decided to write a tour. A plan that lists **claims** has decided to write an argument. Build a grid with four columns.

| Claim (one per body paragraph) | Sources that support it | Commentary idea: why the evidence proves the claim | Pressure on the claim |
|---|---|---|---|
| 1. Specific job skills are learned quickly at work; general powers are not | F (equipment taught "in a few months"; applicants fail on writing and reasoning), A ("fill any post") | Skills that expire quickly are a poor use of limited school hours; the ones that transfer are the ones no employer has time to teach | Newman writes about universities, so explain why his point applies to high schools |
| 2. People in the working world value broad skills most | E (61% writing and speaking vs 38% career and technical), B ("complete living"; even "gaining a livelihood" rests on general knowledge) | Earning a living is one part of living; even for that part, Spencer's answer was general knowledge, not a trade | E's 30% response rate limits what the numbers can prove |
| 3. Concession: school must still connect to work, as a means | D ("isolation of the school"), E (72% of the 216 placement students) | Real work gives broad skills a purpose, so it belongs in school as a method, not a replacement | Answers the strongest objection to the thesis |
`
    },
    {
      id: 'englangs3-plan-2',
      type: 'text' as const,
      content: `
### Choosing the Order

| Order | Use it when | This essay? |
|---|---|---|
| **Weakest to strongest** | Your claims differ in force and you want to end on the best one | No |
| **Cause to consequence** | One claim explains why the next is true | Partly: claim 1 explains the pattern claim 2 observes |
| **Argument, then concession absorbed** | The strongest objection can be folded into your position | Yes: claim 3 grants the opposing value and makes it serve the thesis |

Notice what the plan leaves out. Source C (Huxley) is not assigned to any claim. Leaving a source unused is a decision, not a failure: the directions require **at least three**, and a source earns its place only by doing work for a claim.
`
    },
    {
      id: 'englangs3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which planning note shows that the writer is organizing by claim rather than by source?',
            options: [
              'Paragraph 2: Spencer, then the survey, then Dewey',
              'Paragraph 2: everything about the Riverside survey',
              'Paragraph 2: the two sources written after 1850',
              'Paragraph 2: graduates value broad skills most'
            ],
            correctAnswer: 3,
            explanation: 'This note states what the paragraph will argue and then lists the sources that support it. The other notes organize the paragraph around particular sources or a feature of the sources, so the claim is left undecided.'
          },
          {
            question: 'Why does the plan include a column for pressure on each claim?',
            options: [
              'So the writer can anticipate the weakness the commentary will have to address',
              'So the writer can find the sources that disagree and leave them out of the essay',
              'So the writer can prove that the thesis is correct beyond any reasonable doubt',
              'So the writer can count how many times each source appears in the final essay'
            ],
            correctAnswer: 0,
            explanation: 'Knowing in advance where a claim is vulnerable lets the commentary handle the problem, such as Newman\'s university context or the survey\'s response rate. Planning is not for hiding opposing sources, proving certainty, or tallying citations.'
          }
        ]
      }
    },
    {
      id: 'englangs3-model',
      type: 'text' as const,
      content: `
## 📖 The Model Essay

*Model response written for this lesson. Paragraph numbers and sentence numbers are added for discussion.*

**[1]** When a heating and cooling company cannot fill eleven technician jobs (Source F), the obvious remedy seems to be training more technicians in high school. Yet the same employer explains that applicants rarely fail on the equipment; they fail on writing, explaining, and reasoning. That detail captures what is wrong with making job training the priority of high school. High schools should prepare students for work, but mainly by teaching the abilities every career demands, such as writing, explaining, and reasoning about how the world works, rather than by training them for one job; specific skills are learned quickly on the job, while the general powers that employers and graduates value most are not.

**[2]** (1) The case for training students for a specific job assumes that its skills are hard to acquire anywhere else, but the employer who most wants such training says the opposite. (2) The owner in Source F teaches the equipment "on the job in a few months"; what he cannot teach is the ability to "write a clear note to a customer" or to "work out why a system failed instead of guessing." (3) Those are not trade skills but habits of mind, and they are what John Henry Newman claimed broad study produces. (4) Newman argued that a trained mind is prepared "to fill any post with credit, and to master any subject with facility" (Source A). (5) A high school is not the university Newman was describing, but his point applies with even more force to teenagers, whose first job is unlikely to be their last: the narrower the training, the sooner it expires, while the capacity to master a new subject travels from job to job. (6) A school that spends a student's limited hours on one trade's equipment teaches what an employer could teach in months and neglects what no employer has time to teach.
`
    },
    {
      id: 'englangs3-model-2',
      type: 'text' as const,
      content: `
**[3]** (1) Graduates looking back confirm the employer's judgment. (2) In the Riverside survey, 61 percent of respondents named writing and speaking courses among the most useful parts of high school, compared with 38 percent for career and technical courses (Source E). (3) Because only 30 percent of the graduates contacted responded, the figures cannot speak for every graduate, but they suggest that people already at work value broad skills most. (4) Herbert Spencer offers a standard that explains why. (5) He insisted that an education be judged by how well it prepares us "for complete living" (Source B), and earning a living is only one part of a life. (6) Even for "gaining a livelihood," his answer was not training in a trade but "Science," a general understanding of how things work. (7) By Spencer's test, a curriculum built around one job fails twice: it prepares for only part of life, and it prepares for that part in the least lasting way.
`
    },
    {
      id: 'englangs3-model-3',
      type: 'text' as const,
      content: `
**[4]** (1) None of this means that high schools should keep work at a distance. (2) John Dewey warned that the great "waste" of school lies in the student's inability "to apply in daily life what he is learning at school" (Source D), and the Riverside data suggest he was right: of the 216 graduates who had a work placement, 72 percent counted it among the most useful parts of high school (Source E). (3) Real work gives broad skills a purpose; a technician's note to a customer is a writing assignment with a reader who matters. (4) But Dewey's remedy was "an embryonic community life" filled with occupations and "permeated throughout with the spirit of art, history, and science," not a training program for a single employer. (5) Career experiences belong in high school, then, as a way of teaching general powers, not as a replacement for them.

**[5]** The debate is often framed as a choice between preparing students for jobs and educating them broadly, but the sources suggest the choice dissolves once schools get the order right. Broad education is career preparation of the most durable kind, and specific training is most useful when it serves that education. A district that fills its schedule with one trade's equipment may answer this year's job openings while leaving its graduates unready for the jobs that replace them.
`
    },
    {
      id: 'englangs3-model-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In paragraph [1], the writer opens with the employer who cannot fill eleven technician jobs chiefly in order to`,
            options: [
              `establish that job shortages are the main problem that high schools must solve`,
              `concede that training for specific jobs is the best remedy for the shortage`,
              `turn the opposing side's strongest example into support for the writer's claim`,
              `show the writer's personal experience working in the heating and cooling trade`
            ],
            correctAnswer: 2,
            explanation: `The shortage makes job training seem "the obvious remedy," but the same employer says applicants fail on writing, explaining and reasoning, which supports the thesis about broad abilities. The paragraph raises the remedy only to undercut it, so it does not concede that job training is best.`
          }
        ]
      }
    },
    {
      id: 'englangs3-map',
      type: 'text' as const,
      content: `
## How the Essay Earns Its Score

| Paragraph | Main moves | Rubric link |
|---|---|---|
| **[1] Introduction** | Opens with a concrete detail from Source F that contains the essay's central tension; ends with the thesis and its two reasons | **Row A:** defensible position on the extent question |
| **[2] Claim 1** | Turns Source F against the obvious reading of it (2), connects it to Newman (3–4), and explains why a university source applies to high schools (5) | **Row B:** specific evidence, commentary that handles the source's limits |
| **[3] Claim 2** | Uses exact figures from E (2), limits them (3), and uses Spencer's standard to explain the pattern (4–7) | **Row B:** evidence from a data source used without overclaiming |
| **[4] Concession** | Grants Dewey's point and E's placement data (1–3), then shows Dewey's remedy fits the thesis (4–5) | **Row B** and **Row C:** an opposing value absorbed rather than dismissed |
| **[5] Conclusion** | Reframes the debate and states a consequence for districts | **Row C:** implications in a broader context |

### Why This Response Would Earn a High Score

- **Row A (1 point):** The thesis takes a position on the extent question that a reasonable reader could dispute.
- **Row B (4 points):** Five sources supply **specific** evidence for **every** claim, and the commentary **consistently** explains how the evidence supports the line of reasoning. No source is summarized for its own sake.
- **Row C (1 point):** The essay explores a tension across the sources (the employer who wants trade training but describes a shortage of general skills) and reframes the debate in its conclusion. Sophistication comes from the thinking that runs through the whole essay, not from one clever sentence.

### Three Habits Worth Copying

1. **Quotations are short.** No quotation runs longer than thirteen words. The words around each quotation explain it.
2. **The essay argues with its sources.** It reads Source F against its first impression and names the limits of Sources A and E.
3. **Every paragraph ends on the thesis's terms.** Sentences [2.6], [3.7], and [4.5] each return to the claim that broad powers outlast job-specific skills.
`
    },
    {
      id: 'englangs3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In paragraph [2], sentence 5 ("A high school is not the university Newman was describing...") chiefly serves to',
            options: [
              'admit that Newman\'s ideas about universities cannot apply to high schools',
              'introduce a new source that contradicts the views of the employer',
              'explain why a source about universities still supports a claim about high schools',
              'summarize Newman\'s argument before the paragraph moves on to Spencer'
            ],
            correctAnswer: 2,
            explanation: 'The sentence names the difference in context and then argues that Newman\'s point applies with more force to teenagers, which is commentary that makes the step from source to claim explicit. It does not concede that Newman is irrelevant, introduce a new source, or summarize.'
          },
          {
            question: 'Why does paragraph [3] mention that only 30 percent of graduates responded to the survey?',
            options: [
              'To show that the survey is too flawed to use as evidence',
              'To prove that most graduates disliked their technical courses',
              'To explain why the essay leaves out Spencer\'s argument',
              'To keep the claim within what the survey can support'
            ],
            correctAnswer: 3,
            explanation: 'The writer still uses the figures but limits the conclusion to what respondents suggest, which keeps the inference honest. The essay does not discard the survey, it draws no conclusion about dislike, and it goes on to use Spencer.'
          },
          {
            question: 'Which description best fits the role of paragraph [4] in the essay\'s line of reasoning?',
            options: [
              'It abandons the thesis in favor of Dewey\'s view that work belongs in school.',
              'It grants that school must connect to work and makes that point serve the thesis.',
              'It refutes Dewey by showing that work placements do not help graduates.',
              'It adds a fourth reason for the thesis that is unrelated to the other two.'
            ],
            correctAnswer: 1,
            explanation: 'The paragraph concedes the value of real work and then argues that Dewey\'s own remedy treats occupations as a means to broad education, which supports the thesis. The writer neither abandons nor refutes Dewey, and the paragraph answers the strongest objection rather than adding an unrelated reason.'
          }
        ]
      }
    },
    {
      id: 'englangs3-frame',
      type: 'text' as const,
      content: `
## Openings and Endings That Belong to This Essay

An introduction has one job beyond the thesis: to make the reader see the issue the way your essay will. A conclusion has one job beyond restating: to show what follows from your argument.

### Three Openings for the Same Essay

| Opening | Verdict |
|---|---|
| "Since the beginning of time, people have educated their young." | Generic. It could open any essay on education and tells the reader nothing about this one |
| "In today's society, careers are very important, and schools must prepare students for them." | States a truism and leans toward the opposite of the essay's thesis |
| "When a heating and cooling company cannot fill eleven technician jobs, the obvious remedy seems to be training more technicians in high school." | Starts from a concrete detail that already contains the tension the essay will resolve |

### Three Endings for the Same Essay

| Ending | Verdict |
|---|---|
| "In conclusion, high schools should focus on broad skills because of Sources A, B, D, E, and F." | Restates the thesis as a list of sources; adds nothing |
| "Also, schools should start later in the morning so students are awake to learn." | Introduces a new, unrelated claim at the last moment |
| "A district that fills its schedule with one trade's equipment may answer this year's job openings while leaving its graduates unready for the jobs that replace them." | States a consequence of the argument for the people who must act on it |

> 🔑 **AP Connection:** An introduction and conclusion are not scored separately, but they shape how the whole essay reads. A conclusion that articulates implications in a broader context is one of the ways an essay shows the sophistication Row C rewards, provided the body has earned it.
`
    },
    {
      id: 'englangs3-recall',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) Body paragraphs in a synthesis essay should be organized around claims rather than around _______.

2) Paragraph [4] grants that school must connect to real work before folding that point into the thesis. A move that grants part of an opposing view is a _______.

3) How many of the six Riverside sources does the model essay use? (number)
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['sources', 'concession', '5'],
        hint1: 'The essay is an argument, not a tour of the provided readings.',
        hint2: 'It comes before a response that limits or answers the opposing view.',
        hint3: 'Check the plan: one source was not assigned to any claim.',
        explanation: 'Claims organize the paragraphs and sources serve them. Paragraph [4] is a concession absorbed into the thesis. The essay uses Sources A, B, D, E, and F, leaving Source C unused, which is well above the three-source minimum.'
      }
    }
  ]
};
