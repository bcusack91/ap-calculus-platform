export const govBureaucracyPart6Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea6-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 6 of 7: Problem-Solving Workshop**

---

| In this part |
|---|
| Five questions about any agency action |
| Worked example: the EPA and Superfund |
| Documents you can use |
| A model argument essay |

> 🔑 Key idea: Questions about the bureaucracy almost always come down to this: an agency did something, so where did it get the power, and who can stop it?
      `
    },
    {
      id: 'govburea6-content',
      type: 'text' as const,
      content: `
## Five Questions

| Step | Ask |
|---|---|
| 1. **Statutory authority** | What did Congress tell the agency to do, and how much discretion did it leave? |
| 2. **Procedure** | Did the agency follow the required steps, such as publishing a proposal and taking comments? |
| 3. **Checks from the branches** | What are Congress, the President and the courts doing about it? |
| 4. **Access points** | Which groups are trying to influence the decision, and where? |
| 5. **Practical effect** | Who is better or worse off? |

**A quick example.** A commission proposes a rule that limits bank fees.

1. A law tells it to prevent "unfair" practices, so it has discretion to decide what is unfair.
2. It publishes the proposal and takes comments for 60 days.
3. Some members of Congress threaten its budget, and a bank group sues.
4. Banks comment and lobby. Consumer groups do the same on the other side.
5. Customers pay less, and banks earn less.
      `
    },
    {
      id: 'govburea6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which question is being answered?**`,
      exercise: {
        dropdowns: [
          {
            label: '"The Clean Water Act gives the agency room to decide which waters need protection": ___',
            options: ['Statutory authority', 'Procedure', 'Checks from the branches', 'Practical effect']
          },
          {
            label: '"The agency issued the rule without publishing a proposal or reading any comments": ___',
            options: ['Statutory authority', 'Procedure', 'Checks from the branches', 'Practical effect']
          },
          {
            label: '"Farmers will pay more, and towns downstream will have cleaner water": ___',
            options: ['Statutory authority', 'Procedure', 'Checks from the branches', 'Practical effect']
          }
        ],
        correctAnswers: ['Statutory authority', 'Procedure', 'Practical effect'],
        hint1: 'Look for the law and the discretion it leaves.',
        hint2: 'Look for the steps an agency has to follow.',
        hint3: 'Look for who gains and who loses.',
        explanation: 'Authority asks what Congress allowed, procedure asks whether the steps were followed, and practical effect asks who gains or loses. Checks from the branches would describe a hearing, an executive order or a lawsuit.'
      }
    },
    {
      id: 'govburea6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: The EPA and Superfund (1981 to 1983)

**What happened.** In 1980 Congress created **Superfund**, a program to clean up toxic waste sites and make polluters pay. President Reagan, who had promised to reduce regulation, chose Anne Gorsuch to lead the EPA. The agency's budget and enforcement staff were cut. Critics said it was going easy on polluters and using cleanup money for political purposes.

**Working the questions**

1. **Authority.** The law let the EPA choose which sites to clean first and when to sue polluters. That is broad discretion.
2. **Procedure.** The complaint was not about a rule. It was about how officials used their discretion in enforcement.
3. **Checks.** House committees investigated and demanded records. When the administration refused to hand over some of them, the House voted in December 1982 to hold Gorsuch in contempt. The President fired the Superfund director, who was later convicted of lying to Congress. Gorsuch resigned in March 1983.
4. **Access points.** Towns near waste sites, environmental groups, chemical companies and reporters all pressed Congress and the White House.
5. **Effect.** Reagan brought back the EPA's first administrator to restore trust. In 1986 Congress renewed Superfund with much more money.

**What it shows.** A president's ideology can change how an agency carries out a law, and Congress can use **oversight** to push the agency back toward what the law intended.
      `
    },
    {
      id: 'govburea6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: the Superfund case**`,
      exercise: {
        questions: [
          {
            question: 'In the Superfund case, which action is an example of congressional oversight?',
            options: [
              'House committees held hearings and demanded records about how cleanup money was used',
              'The President appointed an administrator who wanted to reduce environmental regulation',
              'The EPA decided which toxic waste sites should be cleaned up before the others',
              'A chemical company asked EPA officials for a smaller penalty than the one they proposed'
            ],
            correctAnswer: 0,
            explanation: 'Oversight means Congress reviewing how the executive branch carries out a law. Appointing an administrator is a presidential power, choosing sites is agency discretion, and a company asking for a smaller penalty is an interested party using an access point.'
          }
        ]
      }
    },
    {
      id: 'govburea6-input',
      type: 'input-boxes' as const,
      content: `**Name the agency**`,
      exercise: {
        questions: [
          {
            prompt: 'A town finds barrels of chemicals leaking near its wells and asks for a federal Superfund cleanup. Which agency, known by three letters, decides how urgent the site is?',
            answer: 'EPA',
            acceptableAnswers: ['EPA', 'Environmental Protection Agency', 'the EPA'],
            hint: 'Anne Gorsuch led it in 1981.'
          }
        ]
      }
    },
    {
      id: 'govburea6-content-3',
      type: 'text' as const,
      content: `
## Documents You Can Use

| Document | How it connects to agencies |
|---|---|
| **Constitution, Article I** | Congress makes the laws that create agencies, and no money may be spent unless Congress approves it |
| **Constitution, Article II** | The President must "take Care that the Laws be faithfully executed" and appoints officers with Senate approval |
| ***Federalist No. 51*** | Each branch should be able to check the others, which is why all three supervise agencies |
| ***Federalist No. 70*** | A single, energetic executive is easier to hold responsible. This supports strong presidential control of agencies |
| ***Federalist No. 78*** | Independent judges can rule against the government, which includes agencies |
| ***Brutus No. 1*** | A distant and powerful national government will be hard for citizens to control |

Laws such as the Pendleton Act and the Clean Air Act are useful evidence too, but they are **not** founding documents. In the essay they count as your second piece of evidence, not your first.
      `
    },
    {
      id: 'govburea6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: choosing a document**`,
      exercise: {
        questions: [
          {
            question: 'You are arguing that the President should have firm control over every agency. Which required document gives you the best support?',
            options: [
              'Federalist No. 70, which says one energetic executive is easier to hold responsible',
              'Federalist No. 78, which says judges need independence in order to check the government',
              'Brutus No. 1, which says that a distant national government will threaten liberty',
              'The Pendleton Act, which says that federal jobs should be filled by competitive exam'
            ],
            correctAnswer: 0,
            explanation: 'Hamilton argued in Federalist No. 70 that when one person is in charge, everyone knows whom to blame or praise. The Supreme Court used similar reasoning in Trump v. Slaughter (2026). Federalist No. 78 is about courts, Brutus warned against national power, and the Pendleton Act is a law that protects workers from political control, not a founding document.'
          }
        ]
      }
    },
    {
      id: 'govburea6-content-4',
      type: 'text' as const,
      content: `
## A Model Argument Essay

**Prompt.** Develop an argument that explains whether Congress or the President has more effective control over the bureaucracy. Use at least one of these documents: the Constitution, *Federalist No. 51*, *Federalist No. 70*.

**Claim.** "Congress has more effective control, because agencies get both their authority and their money from Congress."

**Evidence 1.** "Article I says no money may be drawn from the Treasury unless Congress appropriates it."

**Evidence 2.** "In 1982 and 1983 House investigations into the Superfund program led to the resignation of the head of the EPA."

**Reasoning.** "An agency can survive without the President's approval for a time, but it cannot operate without legal authority or funding. That dependence gives Congress lasting influence."

**Opposing view and rebuttal.** "Some argue that the President has more control because he chooses agency leaders and directs them with executive orders. But an order cannot give an agency money or powers that Congress has refused."

A strong essay could also argue the other side. The rubric rewards support, not a particular position.

> 🔑 Key takeaway: Tie every claim about an agency to a source of power: a law, a budget, an appointment or a court ruling.
      `
    },
    {
      id: 'govburea6-input-2',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: 'A Senate committee spends a year reviewing how an agency has carried out a law. What is this kind of review called? (one word)',
            answer: 'oversight',
            acceptableAnswers: ['oversight', 'congressional oversight', 'legislative oversight'],
            hint: 'It means supervising, or "looking over," something.'
          },
          {
            prompt: 'Without any vote in Congress, the President signs a directive telling all agencies to freeze hiring. The directive is an executive ___.',
            answer: 'order',
            acceptableAnswers: ['order', 'orders', 'executive order', 'executive orders'],
            hint: 'The word also means a command.'
          }
        ]
      }
    },
    {
      id: 'govburea6-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: both sides**`,
      exercise: {
        questions: [
          {
            question: 'Which thesis best argues that Congress has more effective control over the bureaucracy?',
            options: [
              'Congress has more control because it decides what agencies may do and how much they may spend',
              'Congress has more control because it appoints and removes agency heads without the President',
              'Congress has more control because it can veto any agency rule within ten days of its release',
              'Congress has more control because the Constitution places all agencies in the legislative branch'
            ],
            correctAnswer: 0,
            explanation: 'This thesis is accurate and gives two reasons the essay can develop. The President nominates agency heads, Congress has no ten-day veto over rules, and agencies belong to the executive branch.'
          },
          {
            question: 'Which thesis best argues that the President has more effective control over the bureaucracy?',
            options: [
              'The President has more control because he picks agency leaders and can quickly change their priorities',
              "The President has more control because he sets every agency's budget without a vote in Congress",
              'The President has more control because career employees must resign when a new president takes office',
              'The President has more control because courts are not allowed to hear lawsuits against his agencies'
            ],
            correctAnswer: 0,
            explanation: 'This thesis rests on real powers: appointment, removal and executive orders. Only Congress can approve budgets, the merit system protects most career employees when the presidency changes hands, and courts regularly hear suits against agencies.'
          }
        ]
      }
    }
  ]
}
