export const englangRhetoricalSituationWritingPart3Data = {
  topicSlug: 'englang-rhetorical-situation-writing',
  sections: [
    {
      id: 'englangr3-intro',
      type: 'text' as const,
      content: `
# 🧭 Rhetorical Situation in Writing

**Part 3 of 7 — Introductions and Conclusions That Fit the Situation**

---

| Section |
|---------|
| 📖 What an Introduction Does |
| Close Reading: Roosevelt Opens in a Crisis (1933) |
| Close Reading: Stanton Borrows the Founders' Opening (1848) |
| What a Conclusion Does, With a Student Model |

> 🔑 **Key Concept:** AP skill **2.A** asks you to *write introductions and conclusions appropriate to the purpose and context of the rhetorical situation*. There is no single correct opening or closing. An introduction is right when it prepares *this* audience for *this* argument; a conclusion is right when it brings the argument to a unified end that matters to that same audience.
`
    },
    {
      id: 'englangr3-openings',
      type: 'text' as const,
      content: `
## 📖 What an Introduction Does

An introduction does three jobs, in whatever order the situation calls for.

| Job | What it means | Question to ask |
|---|---|---|
| **Orient** | Give the reader the context needed to follow the argument | What does my reader need to know first? |
| **Engage** | Give the reader a reason to keep reading | Why should this reader care now? (exigence) |
| **Focus** | Point the reader toward the claim | Where is this going? (often the thesis) |

### Ways to open, and when each one fits

| Opening strategy | Fits when... | Misfires when... |
|---|---|---|
| **Anecdote or scenario** | The audience needs to see the human stakes of an abstract issue | The story runs long and the claim arrives late |
| **Statistic or data** | The audience is skeptical and respects evidence | The number is unexplained or comes from a source the reader distrusts |
| **Quotation** | The quoted words carry authority for *this* audience | The quote is a generic famous saying with no link to the claim |
| **Question** | It names a real tension the essay will resolve | It is rhetorical filler ("Have you ever wondered...?") |
| **Contextualized information** | The audience lacks background on the issue | It turns into a history lesson with no claim |
| **Intriguing or surprising statement** | It challenges something the audience believes | It is shock for its own sake |

### The thesis in the introduction

In an argument or synthesis essay, the thesis usually closes the introduction, where a reader expects it. The AP scoring guidelines do not require that placement, but a reader who meets your position early can follow your line of reasoning more easily. On a timed exam, an introduction of two to four sentences that ends with a defensible thesis is a sound default.

> ⚠️ An introduction that only restates the prompt orients no one: the reader already has the prompt in front of them.
`
    },
    {
      id: 'englangr3-openings-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student opens an essay on later school start times with "Have you ever wondered why mornings feel so hard?" and then states the thesis. Based on the lesson, this opening most likely`,
            options: [
              `succeeds, because any question engages a reader by inviting a direct response`,
              `misfires, because a thesis must come before any strategy for opening an essay`,
              `misfires, because the question is filler rather than a real tension to resolve`,
              `succeeds, because ending an introduction with the thesis is always required`
            ],
            correctAnswer: 2,
            explanation: `The table says a question opening misfires when it is rhetorical filler such as "Have you ever wondered...?" and fits only when it names a real tension the essay will resolve. Placing the thesis last is a sound default, but the lesson notes the scoring guidelines do not require that placement.`
          }
        ]
      }
    },
    {
      id: 'englangr3-fdr',
      type: 'text' as const,
      content: `
## Close Reading: Roosevelt Opens in a Crisis (1933)

**The situation.** Franklin D. Roosevelt took office on March 4, 1933, more than three years into the Great Depression. Roughly one in four American workers was unemployed, and a wave of bank failures had led many states to close or restrict their banks. His audience was a frightened nation listening in person and by radio. Its most urgent **need** was not a policy list; it was a reason to trust that the government would act.

> "I am certain that my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our Nation impels. This is preeminently the time to speak the truth, frankly and boldly. Nor need we shrink from honestly facing conditions in our country today. This great Nation will endure as it has endured, will revive and will prosper. So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance."
> — Franklin D. Roosevelt, First Inaugural Address (March 4, 1933)
`
    },
    {
      id: 'englangr3-fdr-2',
      type: 'text' as const,
      content: `
### Annotating the opening

| Words | Choice | How it fits the situation |
|---|---|---|
| "my fellow Americans expect" | Names what the audience wants before giving it | Shows he understands their **need** for honesty after years of reassurances |
| "speak the truth, frankly and boldly" | Promises a persona of candor | A distrustful audience must believe the speaker before it will believe the plan |
| "will endure... will revive and will prosper" | Three future-tense verbs, rising in strength | Turns a description of crisis into a statement of confidence |
| "the only thing we have to fear is fear itself" | Redefines the problem | In a bank panic, fear itself causes harm: frightened depositors rush to withdraw. Naming fear as the enemy gives listeners something they can control |

**Why it works as an introduction:** it **orients** (the "present situation"), **engages** (it speaks to the listener's own fear), and **focuses** (it promises frank action, which the rest of the address goes on to describe). It does not open with statistics. Every listener already knew the numbers; what they lacked was confidence.

> 🔑 **AP Connection:** A rhetorical analysis essay on this speech earns more than a list of devices. A strong claim links the opening to the situation: "Roosevelt first promises candor because a public worn out by reassurance would not accept his plan until it trusted the speaker."
`
    },
    {
      id: 'englangr3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In the opening of his first inaugural address, Roosevelt says Americans "expect" him to speak "with a candor and a decision." This statement primarily serves to',
            options: [
              'present frankness as the very thing his listeners need from him now',
              'suggest that his listeners doubt he won the election fairly',
              'signal that the address will focus mainly on foreign affairs',
              'concede that his campaign promises were too vague to keep'
            ],
            correctAnswer: 0,
            explanation: 'Roosevelt names the audience\'s need for honesty and promises to meet it, which builds trust before he outlines any plan. Nothing in the passage questions the election, turns to foreign affairs, or admits vague promises.'
          },
          {
            question: 'Roosevelt describes fear as "nameless, unreasoning, unjustified terror." Given that the nation was in the middle of a banking panic, this description mainly',
            options: [
              'blames the bankers for spreading fear among depositors',
              'treats the fear itself as a danger the nation can overcome',
              'admits that the nation\'s economic problems were imaginary',
              'denies that ordinary citizens have any real reason for concern'
            ],
            correctAnswer: 1,
            explanation: 'In a bank panic, fear drives the withdrawals that cause failures, so calling the fear unjustified makes it a problem listeners can act on. Roosevelt does not blame bankers in this sentence, and elsewhere he describes real hardship, so he is not calling the problems imaginary or the concern baseless.'
          },
          {
            question: 'An AP reader already has the essay prompt in hand. Which introductory move gives that reader the least new value?',
            options: [
              'Echoing the task\'s exact wording',
              'Naming a tension within the issue right away',
              'Opening with a brief and relevant local example',
              'Stating a defensible position by the paragraph\'s end'
            ],
            correctAnswer: 0,
            explanation: 'Restating the prompt orients a reader who is already oriented, so it adds nothing. A tension engages, a local example grounds the issue, and a defensible position focuses the essay.'
          }
        ]
      }
    },
    {
      id: 'englangr3-stanton',
      type: 'text' as const,
      content: `
## Close Reading: Stanton Borrows the Founders' Opening (1848)

**The situation.** In July 1848 a convention on women's rights met at Seneca Falls, New York. Elizabeth Cady Stanton was the principal author of its Declaration of Sentiments. Her audience included the convention, the newspapers that would report on it, and an American public that revered the Declaration of Independence but denied women the vote.

| Declaration of Independence (1776) | Declaration of Sentiments (1848) |
|---|---|
| "When in the Course of human events, it becomes necessary for one people to dissolve the political bands which have connected them with another, and to assume among the powers of the earth, the separate and equal station to which the Laws of Nature and of Nature's God entitle them, a decent respect to the opinions of mankind requires that they should declare the causes which impel them to the separation." | "When, in the course of human events, it becomes necessary for one portion of the family of man to assume among the people of the earth a position different from that which they have hitherto occupied, but one to which the laws of nature and of nature's God entitle them, a decent respect to the opinions of mankind requires that they should declare the causes that impel them to such a course." |
| "We hold these truths to be self-evident, that all men are created equal" | "We hold these truths to be self-evident: that all men and women are created equal" |
| "The history of the present King of Great Britain is a history of repeated injuries and usurpations" | "The history of mankind is a history of repeated injuries and usurpations on the part of man toward woman" |
`
    },
    {
      id: 'englangr3-stanton-2',
      type: 'text' as const,
      content: `
### Why the echo is an introduction choice

- **It uses the audience's own belief as the premise.** Americans already accepted that the Declaration's principles were true. By adding "and women," Stanton makes the reader choose between rejecting a founding text and accepting her claim.
- **It borrows authority.** A new, controversial demand arrives in the form of the most honored political document the audience knew.
- **It sets up the structure.** Like the 1776 Declaration, hers moves from principles to a list of grievances ("He has never permitted her to exercise her inalienable right to the elective franchise"), so readers know what kind of document they are reading from its first sentence.
- **It reframes the conflict.** "One portion of the family of man" replaces "one people," presenting women's rights as a claim within a shared human family rather than a call to separate.

This kind of reference to a well-known text is an **allusion**. It works only when the audience recognizes the source and respects it, which is why the choice fits this audience in particular.
`
    },
    {
      id: 'englangr3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Opening Strategy** 🔍

A student is writing to a school board that doubts a proposed later start time would help students. Identify the strategy in each draft opening.
      `,
      exercise: {
        dropdowns: [
          {
            label: '"At 6:15 a.m., Maya is already waiting in the dark for a bus that will get her to first period by 7:20." The strategy is ___',
            options: ['anecdote', 'statistic', 'allusion', 'question']
          },
          {
            label: '"In our district, first-period absences run nearly twice as high as absences in any other period." The strategy is ___',
            options: ['anecdote', 'statistic', 'allusion', 'question']
          },
          {
            label: 'For this skeptical board, the opening most likely to persuade is the one built on ___',
            options: ['district data', 'a famous quote', 'a dictionary entry', 'a general question']
          }
        ],
        correctAnswers: ['anecdote', 'statistic', 'district data'],
        hint1: 'One student, one specific morning.',
        hint2: 'A measured comparison.',
        hint3: 'A doubtful audience trusts evidence it can check, from a source it controls.',
        explanation: 'The story of Maya is an anecdote; the absence comparison is a statistic. A board that doubts the change needs evidence it can verify, so its own district data fits this audience better than a quotation, a definition, or a generic question.'
      }
    },
    {
      id: 'englangr3-conclusions',
      type: 'text' as const,
      content: `
## What a Conclusion Does

A conclusion brings the argument to a **unified end**. Summary is one option, but rarely the strongest on its own. A conclusion can also:

| Move | What it does |
|---|---|
| **Explain significance** | Shows why the argument matters in a broader context |
| **Explain implications** | Says what follows if the reader accepts (or ignores) the claim |
| **Call to action** | Asks the audience to do something specific |
| **Suggest a change** | Asks for a new attitude or behavior |
| **Propose a solution** | Offers a concrete next step |
| **Leave an image** | Ends on a picture the reader will remember |
| **Return to the introduction** | Answers the question, story, or image the essay opened with |

### Roosevelt closes the same address

> "We do not distrust the future of essential democracy. The people of the United States have not failed. In their need they have registered a mandate that they want direct, vigorous action. They have asked for discipline and direction under leadership. They have made me the present instrument of their wishes. In the spirit of the gift I take it."
> — Franklin D. Roosevelt, First Inaugural Address (March 4, 1933)

Roosevelt has just told the nation that he may ask Congress for broad executive power. His conclusion answers a worry that request could raise: he presents that power as something "the people" asked for. The opening promised candor to a frightened audience; the close tells the same audience that the action to come is theirs. Intro and conclusion form a frame around the speech.
`
    },
    {
      id: 'englangr3-conclusions-2',
      type: 'text' as const,
      content: `
### Student model: introduction and conclusion for an argument essay

*Prompt (paraphrased): Take a position on whether communities should require public apologies from officials who make serious mistakes.*

> **Introduction (student model):** When a city's water department failed to warn residents about contamination for three weeks, its director issued a statement that began, "Mistakes were made." The phrase admits an error without naming who made it. Required public apologies can rebuild trust, but only when they name the person responsible, the harm done, and the change that will follow.

> **Conclusion (student model):** An apology that names no one asks a community to trust an institution that has just shown it will protect itself first. Requiring officials to say "I made this mistake, and here is what I will change" turns an apology from a public-relations exercise into a promise residents can hold someone to. The water department did not need a better phrase; it needed a person willing to be named.

| Annotation | |
|---|---|
| Intro: **anecdote** | Engages and orients with a concrete case |
| Intro: final sentence | Defensible, qualified thesis ("but only when...") that previews the line of reasoning |
| Conclusion: **implications** | Explains what changes if the reader accepts the claim |
| Conclusion: **return to the introduction** | Ends on the water department, giving the essay a unified frame |

The water-department case is a hypothetical example written for this model, not a real event.
`
    },
    {
      id: 'englangr3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Stanton opens the Declaration of Sentiments with wording that closely follows the Declaration of Independence. For her audience, the primary effect of this choice is to',
            options: [
              'make her readers\' respect for a founding text work for her claim',
              'propose that women form a nation apart from the United States',
              'concede that the founders had already guaranteed women\'s rights',
              'signal that her document is meant as a parody of the original text'
            ],
            correctAnswer: 0,
            explanation: 'Her audience already accepted the 1776 Declaration, so adding "and women" to its premises turns that acceptance into support for her demand. Her wording replaces separation with "one portion of the family of man," she argues that women\'s rights had been denied, and the document is a serious demand rather than a parody.'
          },
          {
            question: 'A student\'s argument essay on cell phones ends, "In conclusion, phones are distracting, schools should ban them, and teachers agree." Which revision would best fit the conclusion to the essay\'s purpose of persuading a school board?',
            options: [
              'Add a fourth reason that the body of the essay did not discuss',
              'Repeat the same three points in more formal language',
              'Explain what the ban would change in daily classroom life',
              'Close with a famous quotation about technology and modern life'
            ],
            correctAnswer: 2,
            explanation: 'Explaining what the ban would change gives the board the implications it needs to act. A new reason belongs in the body, formal repetition is still only summary, and a generic quotation does not connect to this board\'s decision.'
          },
          {
            question: 'In the conclusion of his address, Roosevelt says the people "have made me the present instrument of their wishes." In context, this sentence mainly',
            options: [
              'admits that he will follow public opinion rather than lead it',
              'casts the broad power he will use as a mandate from the public',
              'shifts the blame for the Depression onto the voters themselves',
              'returns to his opening claim that fear is the nation\'s enemy'
            ],
            correctAnswer: 1,
            explanation: 'Having just raised the possibility of broad executive power, Roosevelt frames that power as a mandate the people gave him, which answers worry about it. He promises "leadership," assigns the people no blame, and the sentence is about authority rather than fear.'
          }
        ]
      }
    }
  ]
}
