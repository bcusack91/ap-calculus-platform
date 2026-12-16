export const govCongressPart5Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong5-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 5 of 7: Change Over Time**

---

| In this part |
|---|
| Who elects Congress: the 17th Amendment |
| Who runs Congress: from committee chairs to party leaders |
| How the filibuster changed |
| Congress takes back power in the 1970s |
| Congress today |

> 🔑 Key idea: The Constitution says little about how Congress should organize itself. Most of what you read about today, including the filibuster, powerful party leaders and the budget process, developed later.
      `
    },
    {
      id: 'govcong5-content',
      type: 'text' as const,
      content: `
## Who Elects Congress?

Under the original Constitution, state legislatures chose senators. Reformers in the Progressive Era said this led to corruption and deadlocks. The **17th Amendment** (1913) gave the choice to voters. It made the Senate more democratic, and it also weakened the direct influence of state governments in Washington.

## Who Runs Congress?

Power in the House has moved back and forth between party leaders and committees.

| Period | Who held power | Why |
|---|---|---|
| **Before 1910** | The Speaker | The Speaker named committee members and chaired the Rules Committee. House members rebelled in 1910 and took those powers away |
| **About 1910 to the early 1970s** | Committee chairs | Chairs were chosen by **seniority**, meaning years of service. Some Southern chairs used this power to bury civil rights bills |
| **1970s** | More members | Reforms let party members vote on chairs, so seniority no longer guaranteed the job |
| **1990s to now** | Party leaders again | The parties became more united inside and further apart from each other, so members gave leaders more control |

## The Filibuster

The filibuster is not in the Constitution. The Senate had no way to end debate until 1917, when it adopted **cloture**. At first cloture took two-thirds of the senators voting. In 1975 the Senate lowered the requirement to three-fifths, or 60 votes.

In the 1950s and 1960s Southern senators used the filibuster mainly against civil rights bills. Since then both parties have used it so often that most major bills now need 60 votes to move forward.

## A Constant: Logrolling

In every era, members have traded votes: "Support my bridge, and I will support your farm bill." This is **logrolling**.
      `
    },
    {
      id: 'govcong5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: committees and leaders**`,
      exercise: {
        questions: [
          {
            question: "In 1960 a committee chair could block a bill for years, even when his own party's leaders wanted it to pass. Today that would be very unusual. Which change best explains the difference?",
            options: [
              'Chairs no longer get their posts by seniority alone, so they depend on party support',
              'Chairs are now elected by voters in their home states, so they follow public opinion',
              "Chairs now serve for life, so they have no reason to resist their party's leaders",
              'Chairs are now appointed by the President, so they support the White House agenda'
            ],
            correctAnswer: 0,
            explanation: 'Under the old seniority rule, a chair held the post no matter what the party thought. The reforms of the 1970s let party members vote on chairs, and since the 1990s leaders have had more control. Voters and presidents do not choose committee chairs, and chairs do not serve for life.'
          }
        ]
      }
    },
    {
      id: 'govcong5-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: 'In 1910 an Illinois senator was chosen by the state legislature. In 1914 an Illinois senator was chosen by the voters. Which amendment came in between?',
            answer: '17th Amendment',
            acceptableAnswers: ['17th Amendment', 'Seventeenth Amendment', 'seventeenth amendment', '17th amendment'],
            hint: 'It was ratified in 1913.'
          },
          {
            prompt: 'A senator from a farm state votes for a subway project, and in return a senator from New York votes for a crop insurance bill. What is this trade called? (one word)',
            answer: 'logrolling',
            acceptableAnswers: ['logrolling', 'Logrolling', 'log-rolling', 'log rolling'],
            hint: 'Think of neighbors helping each other move heavy logs.'
          }
        ]
      }
    },
    {
      id: 'govcong5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Cause or effect? Choose the best match.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Senators must now campaign among ordinary voters instead of winning over state lawmakers: ___',
            options: ['17th Amendment', 'Cloture rule', 'Seniority system', 'Logrolling']
          },
          {
            label: 'A group of 60 senators can end a debate and force a final vote: ___',
            options: ['17th Amendment', 'Cloture rule', 'Seniority system', 'Logrolling']
          },
          {
            label: 'A member becomes a committee chair because he has served longer than anyone else on the committee: ___',
            options: ['17th Amendment', 'Cloture rule', 'Seniority system', 'Logrolling']
          }
        ],
        correctAnswers: ['17th Amendment', 'Cloture rule', 'Seniority system'],
        hint1: 'It was ratified in 1913.',
        hint2: 'The Senate adopted it in 1917 and changed it in 1975.',
        hint3: 'It decided who led committees for most of the 20th century.',
        explanation: 'The 17th Amendment changed who elects senators, cloture lets the Senate end debate, and the seniority system rewarded long service with committee leadership.'
      }
    },
    {
      id: 'govcong5-content-2',
      type: 'text' as const,
      content: `
## Congress Takes Back Power: The 1970s

During the Vietnam War and the Watergate scandal, many members thought the presidency had grown too strong. Congress responded with two laws.

- **War Powers Resolution (1973).** Limits how long the President can keep troops in combat without approval.
- **Budget and Impoundment Control Act (1974).** President Nixon had refused to spend money that Congress had approved, a practice called **impoundment**. The act restricts impoundment. It also created budget committees and the **Congressional Budget Office (CBO)**, so that Congress has its own experts and does not have to rely on the President's numbers.

This second law is a favorite AP example, because it shows Congress protecting its power of the purse. Arguments about impoundment returned in 2025, when the administration froze or canceled spending that Congress had approved and was taken to court.

## Congress Today

- **More party-line voting.** Since the 1990s, members of each party have voted together on most major bills.
- **More shutdowns.** Long funding fights closed much of the government in 1995 to 1996, 2013, 2018 to 2019 and fall 2025.
- **More impeachments.** The House impeached President Clinton in 1998 and President Trump in 2019 and 2021. The Senate acquitted each time.
- **Weaker Speakers when margins are thin.** In October 2023 eight Republicans joined all the Democrats to remove Speaker Kevin McCarthy. It was the first time the House had ever voted a Speaker out.

That last event shows a limit on party leaders. A Speaker needs a majority of the whole House, so when the majority party has only a few seats to spare, a small group can cause a crisis.
      `
    },
    {
      id: 'govcong5-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: the 1974 budget law**`,
      exercise: {
        questions: [
          {
            question: 'Congress approves $500 million for a housing program. The President dislikes the program and orders the agency not to spend the money. Which law did Congress pass to prevent this?',
            options: [
              "The Budget and Impoundment Control Act, which limits a president's power to withhold funds",
              "The War Powers Resolution, which limits a president's power to act without Congress's approval",
              'The 22nd Amendment, which limits the power of presidents who are serving a second term',
              'The Civil Rights Act of 1964, which limits how federal money may be spent on housing'
            ],
            correctAnswer: 0,
            explanation: 'Refusing to spend approved money is called impoundment. After President Nixon used it widely, the 1974 act required presidents to ask Congress before canceling approved spending. The War Powers Resolution covers military force, and the 22nd Amendment covers how many times a person may be elected president.'
          }
        ]
      }
    },
    {
      id: 'govcong5-input-2',
      type: 'input-boxes' as const,
      content: `**Name the office**`,
      exercise: {
        questions: [
          {
            prompt: 'Before it votes on a health bill, Congress wants a cost estimate from experts who do not work for the President. The 1974 law that created this office is the Congressional ___ and Impoundment Control Act. Fill in the one missing word.',
            answer: 'Budget',
            acceptableAnswers: [
              'Budget',
              'Budget Act',
              'Congressional Budget',
              'Congressional Budget Act',
              'Budget and Impoundment Control',
              'Budget and Impoundment Control Act',
              'Congressional Budget and Impoundment Control Act'
            ],
            hint: 'It is also the middle word in the name of the office known as the CBO.'
          }
        ]
      }
    },
    {
      id: 'govcong5-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: change in Congress**`,
      exercise: {
        questions: [
          {
            question: 'Which statement best describes how power in the House has shifted since the 1950s?',
            options: [
              'From committee chairs protected by seniority to party leaders who set the agenda',
              'From party leaders who set the agenda to committee chairs protected by seniority',
              'From the House as a whole to the President, who now assigns bills to committees',
              'From party leaders to the courts, which now decide which bills reach the floor'
            ],
            correctAnswer: 0,
            explanation: 'In the 1950s, chairs chosen by seniority controlled what left their committees. Reforms in the 1970s weakened them, and as the parties polarized, members gave leaders more control. Neither the President nor the courts assign bills or schedule votes.'
          },
          {
            question: 'In 2023 a few members of the majority party helped vote out their own Speaker. Which condition made this possible?',
            options: [
              "The party's majority was so small that a few defectors could deny the Speaker a majority",
              'The Senate voted to convict the Speaker after the House had brought impeachment charges',
              'The Speaker had reached the end of the fixed term that is set by the Constitution',
              'The President had asked members of both parties to choose a Speaker from outside the House'
            ],
            correctAnswer: 0,
            explanation: 'A Speaker needs the support of a majority of the House. Republicans held only a few more seats than Democrats, so eight Republican votes were enough. Speakers are not removed by impeachment, they have no fixed term beyond the two-year Congress, and the President has no role in the choice.'
          }
        ]
      }
    }
  ]
}
