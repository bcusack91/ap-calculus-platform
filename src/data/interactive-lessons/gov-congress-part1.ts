export const govCongressPart1Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong1-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 1 of 7: Core Concepts**

---

| In this part |
|---|
| Why there are two chambers and how they differ |
| What Article I lets Congress do |
| Three ways members decide how to vote |
| What the required documents say about Congress |

> 🔑 Key idea: Congress is two very different bodies. The House is built to respond quickly to voters, and the Senate is built to slow things down. A bill has to please both, and that is the main reason most bills fail.
      `
    },
    {
      id: 'govcong1-content',
      type: 'text' as const,
      content: `
## House and Senate

At the Constitutional Convention, large states wanted seats based on population and small states wanted equal votes. The **Great (Connecticut) Compromise** gave each side one chamber. A two-chamber legislature is called **bicameral**.

| Feature | House of Representatives | Senate |
|---|---|---|
| Represents | People in districts (about 760,000 each) | Whole states, two senators each |
| Size | 435 | 100 |
| Term | Two years, with every seat up at once | Six years, with one-third of seats up every two years |
| Chosen by | Voters, since 1789 | State legislatures at first; voters since the **17th Amendment** (1913) |
| Debate | Formal, with strict time limits | Looser, with few limits |
| Powers only it has | Starts revenue (tax) bills; brings impeachment charges | Confirms presidential appointees; approves treaties (two-thirds); holds impeachment trials |

**Why the differences matter.** House members face voters every two years, so they stay close to current opinion. Senators have more time before the next election and represent more varied populations, so they can afford to take a longer view. With only a third of the Senate elected at a time, the Senate never turns over all at once.

## What Congress Can Do

**Enumerated powers** are listed in Article I, Section 8. Congress may tax, borrow and spend money, coin money, regulate interstate commerce, declare war and fund the armed forces, set the rules for becoming a citizen, and create federal courts.

**Implied powers** come from the **Necessary and Proper Clause**, which lets Congress pass laws needed to carry out its listed powers. In *McCulloch v. Maryland* (1819) the Court read this clause broadly and allowed a national bank.

Congress also conducts **oversight**: it checks how the executive branch carries out the laws.
      `
    },
    {
      id: 'govcong1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: two chambers**`,
      exercise: {
        questions: [
          {
            question: 'A wave of public anger leads voters to replace dozens of House members in one election, but control of the Senate barely changes. Which feature of the Constitution best explains the difference?',
            options: [
              'All House seats are up every two years, while only one-third of Senate seats are',
              'House seats are based on population, while Senate seats are assigned to the political parties',
              'House members are chosen by voters, while senators are still chosen by state legislatures',
              'House members may serve only two terms, while senators may serve for as long as they win'
            ],
            correctAnswer: 0,
            explanation: 'Staggered six-year terms protect the Senate from sudden swings, because two-thirds of senators are not on the ballot in any election. Senators have been chosen by voters since the 17th Amendment (1913), seats are not assigned to parties, and neither chamber has term limits.'
          },
          {
            question: 'Congress wants to create a national weather service. The Constitution does not mention weather, but members say the service helps regulate interstate shipping and air travel. Which part of the Constitution supports them?',
            options: [
              'The Necessary and Proper Clause, which supports laws that help carry out listed powers',
              'The Supremacy Clause, which lets Congress use any power the states have not claimed',
              'The 10th Amendment, which gives unlisted powers to the national government',
              'The Origination Clause, which lets the House start new federal programs'
            ],
            correctAnswer: 0,
            explanation: 'Regulating interstate commerce is a listed power, and a weather service is a reasonable way to carry it out. This is the reasoning of McCulloch v. Maryland. The Supremacy Clause settles conflicts between federal and state law, the 10th Amendment reserves unlisted powers to the states and the people, and the Origination Clause is only about revenue bills.'
          }
        ]
      }
    },
    {
      id: 'govcong1-input',
      type: 'input-boxes' as const,
      content: `**Name the provision**`,
      exercise: {
        questions: [
          {
            prompt: 'Congress has power to raise an army. It passes a law setting up military hospitals, which the Constitution does not mention. Which clause allows this?',
            answer: 'Necessary and Proper Clause',
            acceptableAnswers: ['Necessary and Proper Clause', 'necessary and proper clause', 'Necessary and Proper', 'Elastic Clause', 'elastic clause'],
            hint: 'It is nicknamed the Elastic Clause.'
          },
          {
            prompt: 'Delegates from Virginia wanted seats based on population. Delegates from New Jersey wanted equal votes. Name the deal that gave each side one chamber (two words).',
            answer: 'Great Compromise',
            acceptableAnswers: ['Great Compromise', 'great compromise', 'Connecticut Compromise', 'connecticut compromise'],
            hint: 'It is also named for Connecticut, the home state of the delegates who proposed it.'
          },
          {
            prompt: 'A senator who used to spend her time pleasing state legislators now has to campaign among ordinary voters. Which amendment made the change?',
            answer: '17th Amendment',
            acceptableAnswers: ['17th Amendment', 'Seventeenth Amendment', 'seventeenth amendment', '17th amendment'],
            hint: 'It was ratified in 1913.'
          }
        ]
      }
    },
    {
      id: 'govcong1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which chamber, or which number?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A president nominates a judge. Which body votes on the nomination? ___',
            options: ['House only', 'Senate only', 'Both chambers', 'Supreme Court']
          },
          {
            label: 'A member of Congress wants to propose a new income tax. Where must the bill begin? ___',
            options: ['House of Representatives', 'Senate', 'Either chamber', 'The White House']
          },
          {
            label: 'A senator is elected in 2026. In what year will that seat next be up in a regular election? ___',
            options: ['2028', '2030', '2032', '2034']
          }
        ],
        correctAnswers: ['Senate only', 'House of Representatives', '2032'],
        hint1: 'Article II calls this "Advice and Consent."',
        hint2: 'Article I, Section 7 says all bills for raising revenue start here.',
        hint3: 'A Senate term lasts six years.',
        explanation: 'The Senate confirms nominees, revenue bills begin in the House, and a senator elected in 2026 serves a six-year term that ends with the election of 2032.'
      }
    },
    {
      id: 'govcong1-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: rules shape results**`,
      exercise: {
        questions: [
          {
            question: 'A bill with strong majority support passes the House in two days and then sits in the Senate for months. Which difference between the chambers best explains this?',
            options: [
              'House rules limit debate, while Senate rules let a minority delay a vote',
              'House rules require sixty votes for a bill, while Senate rules require only a majority',
              'House rules let any member block a bill, while the Senate leader controls all debate',
              'House rules are set by the Constitution, while Senate rules are set by the President'
            ],
            correctAnswer: 0,
            explanation: 'In the House, a majority can set time limits and move straight to a vote. In the Senate, members can extend debate with a filibuster, and ending it usually takes 60 votes. Each chamber writes its own rules under Article I, Section 5. They do not come from the Constitution or the President.'
          }
        ]
      }
    },
    {
      id: 'govcong1-content-2',
      type: 'text' as const,
      content: `
## How Members Decide to Vote

| Role | The member asks... | Example |
|---|---|---|
| **Trustee** | "What do I think is best, using my own knowledge and judgment?" | Votes for an unpopular bank rescue because she believes it will prevent a collapse |
| **Delegate** | "What do the people who elected me want?" | Votes against a trade deal because most of his district opposes it |
| **Politico** | "It depends on the issue." | Follows voters on issues they watch closely, and uses her own judgment on technical ones |

Members also feel pressure from their party, especially when the parties are far apart.

## What the Documents Say About Congress

- ***Federalist No. 10*:** elected representatives can "refine and enlarge the public views" and resist sudden passions. That is close to the trustee idea.
- ***Federalist No. 51*:** the lawmaking branch is naturally the strongest in a republic, so it should be split into two chambers that check each other.
- ***Brutus No. 1*:** the Necessary and Proper Clause and the Supremacy Clause will let Congress swallow the states, and a few representatives cannot speak for a huge country. Brutus wanted representatives who think and live like their voters, which is close to the delegate idea.

> 🔑 Key takeaway: Structure shapes behavior. Short House terms push members toward the delegate role, and six-year Senate terms give senators more room to act as trustees.
      `
    },
    {
      id: 'govcong1-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: representation**`,
      exercise: {
        questions: [
          {
            question: 'A senator votes for a climate treaty that polls show most of her state opposes. She says, "I have studied the evidence, and my voters elected me to use my judgment." Which role is she playing, and which document fits her view best?',
            options: [
              'Trustee, and Federalist No. 10, which says representatives should refine public views',
              'Delegate, and Brutus No. 1, which says representatives should mirror their voters',
              'Politico, and Federalist No. 51, which says ambition must counteract ambition',
              'Delegate, and Federalist No. 10, which says representatives should follow public opinion'
            ],
            correctAnswer: 0,
            explanation: "She relies on her own knowledge instead of her voters' wishes, which is the trustee role. Madison argued in Federalist No. 10 that representatives would refine public opinion. A delegate would have voted with the state's majority. A politico switches between roles, and nothing here shows her doing that."
          }
        ]
      }
    }
  ]
}
