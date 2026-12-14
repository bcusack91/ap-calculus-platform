export const englangRhetoricalSituationWritingPart2Data = {
  topicSlug: 'englang-rhetorical-situation-writing',
  sections: [
    {
      id: 'englangr2-intro',
      type: 'text' as const,
      content: `
# 🧭 Rhetorical Situation in Writing

**Part 2 of 7 — Writing for an Audience: Beliefs, Values, and Needs**

---

| Section |
|---------|
| 📖 Building an Audience Profile |
| Common Ground: Starting Where the Reader Stands |
| A Real Writer at Work: Wollstonecraft to Talleyrand (1792) |
| Worked Revision: Writing to a Skeptical Council |

Part 1 gave you the planning questions. This part slows down on the one that changes the most choices on the page: **who is reading, and what do they already think?**

> 🔑 **Key Concept:** AP skill **2.B** asks you to *demonstrate an understanding of an audience's beliefs, values, or needs*. You show that understanding through choices a reader can see: the evidence you pick, the words you use, the order of your points, and the objections you answer.
`
    },
    {
      id: 'englangr2-profile',
      type: 'text' as const,
      content: `
## 📖 Building an Audience Profile

Three words in skill 2.B do different jobs. Keep them apart, because each one leads to a different writing decision.

| Dimension | Question to ask | Example: parents at a school board meeting on a phone ban | What it changes in your writing |
|---|---|---|---|
| **Beliefs** | What does this reader hold to be *true*? | "Phones let me reach my child in an emergency." | Which claims you must prove and which you can take for granted |
| **Values** | What does this reader *care about* or rank highest? | Safety; fairness; their child's success | The goal you connect your claim to |
| **Needs** | What must this reader *get from you* before agreeing? | A clear plan for emergencies; proof the ban helps learning | What you must supply: information, reassurance, a workable plan |

A fourth question sits underneath all three: **what does the reader already know?** A school board knows its own budget; a general reader of a newspaper does not. Knowledge decides how much context you supply and how much technical vocabulary you can use.
`
    },
    {
      id: 'englangr2-profile-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student writing to a town council about a skate park learns that members "will not vote for anything without a maintenance budget." This fact is best treated as one of the council's`,
            options: [
              `beliefs, so the student should prove that skate parks are safe`,
              `knowledge, so the student should define basic budget terms`,
              `values, so the student should link the park to their top goal`,
              `needs, so the student should supply a cost plan before asking`
            ],
            correctAnswer: 3,
            explanation: `A maintenance budget is something the council must get from the writer before agreeing, which the lesson calls a need, answered by supplying a workable plan. Calling it a value confuses what the reader cares about with what the reader requires.`
          }
        ]
      }
    },
    {
      id: 'englangr2-profile-2',
      type: 'text' as const,
      content: `
### Beliefs can be argued; values usually cannot

A belief is a claim about the world, so evidence can change it. If parents believe phones keep children safe, you can offer evidence about how schools actually handle emergencies. A value is a priority, and you rarely talk someone out of caring about safety. The skilled move is to **accept the value and argue that your position serves it**: "Because every family wants children safe, the policy keeps a front-office line open during the school day."

## Common Ground: Starting Where the Reader Stands

**Common ground** is a value, belief, or experience that you and your audience share. Opening from it tells the reader that you understand them before you ask them to move.

| Choice | Mismatched to a skeptical audience | Matched to that audience |
|---|---|---|
| **Evidence** | National statistics from an advocacy group the reader distrusts | Data from the reader's own district or a neutral source |
| **Diction** | Loaded words ("only a fool would...") | Precise, respectful words ("a reasonable worry") |
| **Order** | The most disputed claim first | A shared value first, the disputed claim after |
| **Objections** | Ignored | Named fairly, then answered (concession and rebuttal) |

> ⚠️ Common ground is not flattery. Praising the audience ("You are all so wise") is not the same as identifying a value you really share with them.
`
    },
    {
      id: 'englangr2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A student is writing to a school board that has already voted twice against moving to a later school start time. Which fact about this audience should most shape how the student begins?',
            options: [
              'Their record of opposing the change',
              'The general history of bell schedules in the nation',
              'The writer\'s own memories of tired early mornings',
              'The research vocabulary used to describe sleep cycles'
            ],
            correctAnswer: 0,
            explanation: 'A board that has rejected the idea twice holds known objections, so the opening must meet those objections or start from common ground. National history, personal memories, and technical vocabulary do nothing to address what this particular audience already believes.'
          },
          {
            question: 'Which statement describes a VALUE, rather than a belief, held by an audience of small-business owners?',
            options: [
              'They think the new tax will cut their profits this year',
              'They prize their independence more than a higher income',
              'They assume shoppers will go online if prices rise',
              'They expect the council to approve the tax next month'
            ],
            correctAnswer: 1,
            explanation: 'Prizing independence over income is a priority, which makes it a value. The other three are predictions about the world that evidence could confirm or change, which makes them beliefs.'
          },
          {
            question: 'An audience strongly values public safety but believes a proposed bike lane will make the road more dangerous. Which approach best demonstrates understanding of this audience?',
            options: [
              'Argue that safety matters less than reducing traffic',
              'Grant that priority and show the lane makes the road safer',
              'Avoid mentioning safety so the reader is not reminded of it',
              'Point out that the audience has no traffic engineering training'
            ],
            correctAnswer: 1,
            explanation: 'A belief can be changed with evidence, while a value is rarely abandoned, so the writer should keep the shared value and argue that the lane serves it. Downgrading the value, avoiding it, or questioning the reader\'s expertise all work against the audience instead of with it.'
          }
        ]
      }
    },
    {
      id: 'englangr2-wollstonecraft',
      type: 'text' as const,
      content: `
## A Real Writer at Work: Wollstonecraft to Talleyrand (1792)

**The situation.** In 1791 the French statesman Charles-Maurice de Talleyrand presented a plan for national education to France's revolutionary assembly. The plan kept most of girls' education in the home. Mary Wollstonecraft, an English writer, answered with *A Vindication of the Rights of Woman* (1792) and opened the book with a dedication addressed to Talleyrand himself.

Her audience was a single, powerful man who believed in reason, education, and the reform of society, but who did not extend those ideals equally to women. Look at how she writes to him.

> "I dedicate this volume to you; the first dedication that I have ever written, to induce you to read it with attention"
> — Mary Wollstonecraft, dedication to *A Vindication of the Rights of Woman* (1792)

> "Contending for the rights of woman, my main argument is built on this simple principle, that if she be not prepared by education to become the companion of man, she will stop the progress of knowledge and virtue; for truth must be common to all, or it will be inefficacious with respect to its influence on general practice."
> — Wollstonecraft, same dedication
`
    },
    {
      id: 'englangr2-wollstonecraft-2',
      type: 'text' as const,
      content: `
### Annotating the choices

| Choice | What she does | Why it fits this audience |
|---|---|---|
| **Direct address and purpose stated openly** | She tells Talleyrand she wrote the dedication "to induce you to read it with attention." | His **need**: a reason to give a book by a woman serious attention. She names that need instead of hoping he will supply it himself. |
| **"Simple principle"** | She presents her case as one clear principle rather than a list of complaints. | His **values**: a reformer who prizes reason expects arguments built from principles. |
| **"Companion of man"** | She frames women's education as something men will also benefit from. | His **beliefs**: he already thinks education serves society, so she extends a belief he holds rather than asking him to adopt a new one. |
| **"Progress of knowledge and virtue"** | She links her cause to a goal the Revolution claimed for itself. | **Common ground**: progress is the shared value, and her claim is that his plan works against it. |

**The move to learn:** Wollstonecraft does not ask Talleyrand to care about something new. She argues that the things he *already* cares about (reason, progress, virtue) require educating women. That is skill 2.B in action.

> 🔑 **AP Connection:** In the **rhetorical analysis essay**, Row C (sophistication) can be earned by explaining the significance of a writer's choices *given the rhetorical situation*. A sentence such as "Wollstonecraft frames women's education as a condition of the progress Talleyrand himself champions" does exactly that: it links a choice to a specific audience's values.
`
    },
    {
      id: 'englangr2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Belief, Value, or Need?** 🔍

A student is planning a letter to the city council urging longer public library hours. Classify each note in the student's audience profile.
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Council members say extra hours will mostly sit empty: this is a ___',
            options: ['belief', 'value', 'need', 'concession']
          },
          {
            label: 'Council members campaigned on careful use of tax money: this is a ___',
            options: ['belief', 'value', 'need', 'concession']
          },
          {
            label: 'Before voting yes, the council must see a cost estimate: this is a ___',
            options: ['belief', 'value', 'need', 'concession']
          }
        ],
        correctAnswers: ['belief', 'value', 'need'],
        hint1: 'Is it a prediction about the world that evidence could test?',
        hint2: 'Is it a priority the council ranks highly?',
        hint3: 'Is it something the writer must supply before the council can agree?',
        explanation: 'The prediction that hours will sit empty is a belief that attendance data could change. Careful spending is a value the writer should honor rather than fight. A cost estimate is a need: information the council requires before it can say yes.'
      }
    },
    {
      id: 'englangr2-revision',
      type: 'text' as const,
      content: `
## Worked Revision: Writing to a Skeptical Council

**Situation.** A student writes to a city council whose members won office promising to cut spending. The student wants Sunday hours restored at the public library.

### Student draft (weak)

> *Libraries are the heart of democracy, and anyone who votes against funding them is voting against education itself. The council should restore Sunday hours immediately.*

The draft is passionate, but it treats the council as an opponent. It insults the reader's **value** (careful spending), ignores the **belief** that the hours will go unused, and supplies nothing the council **needs** to say yes.

### Student model (revised)

> *(1) Every member of this council ran on a promise to spend public money only where it returns real value to residents. (2) By that standard, Sunday library hours deserve a second look. (3) Before the hours were cut, the library's own logs show that Sunday was its busiest day for computer use, much of it by residents applying for jobs. (4) Some members reasonably worry that reopening would cost money the city cannot spare. (5) A one-year trial, reviewed against attendance each quarter, would let the council test that worry with evidence instead of guessing.*

### Annotations

| Sentence | Move | Audience dimension addressed |
|---|---|---|
| (1) | Opens with the council's own promise | **Value**: careful spending, stated as common ground |
| (2) | Applies the reader's standard to the writer's claim | Turns the shared value into the reason to reconsider |
| (3) | Uses the library's own records | **Belief** that hours sit empty, answered with evidence from a source the council controls |
| (4) | Names the objection with "reasonably" | Concession that respects the reader |
| (5) | Proposes a trial with a review | **Need**: a low-risk, measurable plan |

Notice that the student's position never changes. Only the route to it does. That is the difference between **audience adaptation** (Part 1) and abandoning your claim.
`
    },
    {
      id: 'englangr2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In the revised student model, sentence (5) proposes a one-year trial reviewed each quarter. This sentence primarily addresses the council\'s',
            options: [
              'need for a plan whose results can be checked',
              'belief that libraries matter to a democracy',
              'value of service to residents seeking work',
              'knowledge of how the library\'s budget works'
            ],
            correctAnswer: 0,
            explanation: 'A trial with scheduled reviews gives a cautious council something it requires before agreeing: a limited commitment it can measure. The model never argues about democracy, the job-seekers appear in sentence (3), and the council\'s budget knowledge is assumed rather than addressed.'
          },
          {
            question: 'Wollstonecraft argues that if women are not educated, they will "stop the progress of knowledge and virtue." Given her audience, the main effect of this framing is to',
            options: [
              'admit that most women of her time lacked the virtue her reader prized',
              'present women\'s education as serving a goal Talleyrand already holds',
              'warn Talleyrand that women will oppose the Revolution if left uneducated',
              'shift the subject from education to the reform of France\'s marriage laws'
            ],
            correctAnswer: 1,
            explanation: 'Talleyrand already believed education served social progress, so linking women\'s education to "knowledge and virtue" extends a value he holds instead of asking him to adopt a new one. The sentence makes no concession about women\'s virtue, issues no political threat, and does not turn to marriage law.'
          }
        ]
      }
    }
  ]
}
