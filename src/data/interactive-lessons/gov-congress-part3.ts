export const govCongressPart3Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong3-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 3 of 7: Patterns and Examples**

---

| In this part |
|---|
| When Congress passes major laws |
| Two cases on how far congressional power reaches |
| Redistricting and gerrymandering |
| Why incumbents usually win |

> 🔑 Key idea: Two questions explain a lot about Congress. Does one party control the House, the Senate and the presidency? And how were the members' districts drawn?
      `
    },
    {
      id: 'govcong3-content',
      type: 'text' as const,
      content: `
## When Congress Passes Major Laws

Look for a pattern in these examples. You do not need to memorize the list.

| Period | Major laws | Who was in control |
|---|---|---|
| **1933 to 1938** | Social Security Act and other New Deal laws | Democrats held the presidency and very large majorities in Congress |
| **1964 to 1965** | Civil Rights Act, Voting Rights Act, Medicare and Medicaid | Democrats held the presidency and large majorities, with Republican help on civil rights |
| **2010** | Affordable Care Act | Democrats held the presidency and both chambers. The bill needed all 60 of their Senate votes to end debate |
| **2017** | Tax Cuts and Jobs Act | Republicans held the presidency and both chambers |
| **2021 to 2022** | Infrastructure law (with votes from both parties) and Inflation Reduction Act (with votes from one) | Democrats held the presidency and very narrow majorities |

**What the pattern shows**

- **Unified government**, when one party controls the presidency and both chambers, makes major laws more likely.
- **Divided government** makes them harder, though not impossible. A divided government passed a major tax reform in 1986.
- Even unified government can fail. The Senate filibuster means a party often needs some votes from the other side. One exception is **reconciliation**, a process for budget bills that needs only a majority. Both the 2017 tax law and the Inflation Reduction Act used it.
      `
    },
    {
      id: 'govcong3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: conditions for major laws**`,
      exercise: {
        questions: [
          {
            question: 'In 1965 Congress passed Medicare, Medicaid and the Voting Rights Act within a few months. Which condition did most to make this possible?',
            options: [
              "President Johnson's party held large majorities in both chambers after the 1964 election",
              'The two parties split control of Congress, which forced them to compromise on every bill',
              'The Supreme Court ordered Congress to create health programs for older and poorer people',
              'The Senate had ended the filibuster, so every bill could pass with a simple majority'
            ],
            correctAnswer: 0,
            explanation: 'The 1964 election gave Democrats a landslide and very large majorities, so Johnson had the votes to overcome opposition. Government was unified, not divided. The Court ordered no such programs, and the filibuster still existed. Southern senators had used it against the Civil Rights Act just a year earlier.'
          }
        ]
      }
    },
    {
      id: 'govcong3-content-2',
      type: 'text' as const,
      content: `
## How Far Does Congressional Power Reach?

Two required cases mark the two ends of the argument.

***McCulloch v. Maryland* (1819)** reads Congress's power broadly. Congress could create a bank because a bank helped carry out its listed powers.

***United States v. Lopez* (1995)** shows the limit. Congress had made it a federal crime to carry a gun near a school. The government argued that guns lead to crime, crime hurts education, and poor education hurts the economy. The Court, voting 5 to 4, rejected that chain of reasoning. Carrying a gun near a school is not commercial activity, so the Commerce Clause did not cover it. It was the first time since the 1930s that the Court had struck down a federal law for going beyond the commerce power.

**Why it matters.** If Congress could regulate anything with a distant link to the economy, nothing would be left for the states. *Lopez* protects **federalism** and the powers reserved by the 10th Amendment.
      `
    },
    {
      id: 'govcong3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: United States v. Lopez**`,
      exercise: {
        questions: [
          {
            question: 'Congress passes a law making it a federal crime to skip high school classes, arguing that poor attendance weakens the national economy. A student challenges the law. What would the reasoning in United States v. Lopez suggest?',
            options: [
              'The law goes too far, because skipping class is not commercial activity',
              'The law is valid, because anything that affects the economy is interstate commerce',
              'The law is valid, because the Necessary and Proper Clause has no limits',
              'The law goes too far, because only the Supreme Court may make rules for schools'
            ],
            correctAnswer: 0,
            explanation: 'This is the same kind of argument the Court rejected in Lopez: a chain of effects that starts with something noncommercial and ends with the economy. If it worked, Congress could regulate almost anything. The Necessary and Proper Clause still requires a link to a listed power, and schools are mainly run by states, not by the Court.'
          }
        ]
      }
    },
    {
      id: 'govcong3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each argument to the required case it fits. The arguments are paraphrased.**`,
      exercise: {
        dropdowns: [
          {
            label: '"Congress may choose a useful means even if the Constitution does not list it": ___',
            options: ['McCulloch v. Maryland (1819)', 'United States v. Lopez (1995)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)']
          },
          {
            label: '"The link between this activity and interstate trade is too weak for a federal law": ___',
            options: ['McCulloch v. Maryland (1819)', 'United States v. Lopez (1995)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)']
          }
        ],
        correctAnswers: ['McCulloch v. Maryland (1819)', 'United States v. Lopez (1995)'],
        hint1: 'The case was about a national bank.',
        hint2: 'The case was about a gun at a school.',
        explanation: 'McCulloch supports broad implied powers. Lopez sets a limit on the Commerce Clause. Baker and Shaw are about legislative districts.'
      }
    },
    {
      id: 'govcong3-content-3',
      type: 'text' as const,
      content: `
## Drawing the Districts

Every ten years, after the census, two things happen.

- **Reapportionment:** the 435 House seats are divided again among the states. Growing states gain seats, and others may lose them.
- **Redistricting:** each state redraws its district lines. In most states the legislature does this. Some use an independent commission.

**Gerrymandering** means drawing lines to help one side. It relies on two tactics.

| Tactic | How it works | Result |
|---|---|---|
| **Cracking** | Spread the other side's voters across many districts | They lose almost everywhere |
| **Packing** | Squeeze the other side's voters into a few districts | They win those easily and waste extra votes |

## What the Courts Have Said

- ***Baker v. Carr* (1962, required).** Tennessee had not redrawn its legislative districts in about 60 years, so city voters were badly underrepresented. The Court ruled that federal courts may hear such cases. Later rulings required districts of nearly equal population: **one person, one vote**.
- ***Shaw v. Reno* (1993, required).** North Carolina drew a long, thin, majority-Black district. The Court ruled that a district that can be explained only by race may be challenged under the Equal Protection Clause.
- ***Rucho v. Common Cause* (2019, not required).** Federal courts may not decide claims that a map is too *partisan*. State courts and state laws still can.
- ***Louisiana v. Callais* (2026, not required).** The Court struck down a second majority-Black district in Louisiana as a racial gerrymander. It also made it harder to win a vote-dilution claim under Section 2 of the Voting Rights Act.
      `
    },
    {
      id: 'govcong3-input',
      type: 'input-boxes' as const,
      content: `**Name the practice or case**`,
      exercise: {
        questions: [
          {
            prompt: 'A party in power redraws a map so that it wins 10 of 13 seats with barely half of the statewide vote. What is this practice called? (one word)',
            answer: 'gerrymandering',
            acceptableAnswers: ['gerrymandering', 'Gerrymandering'],
            hint: 'It is named after Elbridge Gerry, a governor of Massachusetts whose 1812 map had a district shaped like a salamander.'
          },
          {
            prompt: 'A city of 1 million leans heavily toward one party. The other party splits the city into five pieces and joins each piece to a large rural area. Which tactic is this? (one word)',
            answer: 'cracking',
            acceptableAnswers: ['cracking', 'Cracking'],
            hint: 'The other tactic is packing.'
          },
          {
            prompt: 'Voters sue because one district has ten times as many people as another. Which required case from 1962 lets a federal court hear the lawsuit?',
            answer: 'Baker v. Carr',
            acceptableAnswers: ['Baker v. Carr', 'Baker v Carr', 'Baker', 'baker v carr', 'Baker vs Carr'],
            hint: 'The state in the case was Tennessee.'
          }
        ]
      }
    },
    {
      id: 'govcong3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the situation to a required case.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A state draws a twisting district whose shape can be explained only by the race of the voters inside it, and other voters sue: ___',
            options: ['McCulloch v. Maryland (1819)', 'NLRB v. Jones & Laughlin Steel (1937)', 'United States v. Lopez (1995)', 'Shaw v. Reno (1993)']
          }
        ],
        correctAnswers: ['Shaw v. Reno (1993)'],
        hint1: 'The state in this case was North Carolina.'
      }
    },
    {
      id: 'govcong3-content-4',
      type: 'text' as const,
      content: `
## The Incumbency Advantage

An **incumbent** is the person who already holds the office. In most elections, more than 90 percent of House incumbents who run again win. Senate incumbents win most of the time too, although their races tend to be closer.

Several advantages add up:

- **Name recognition.** Voters know the incumbent from news and official mail.
- **Casework.** Members help people with problems such as a late Social Security check, and those people remember it.
- **Money.** Donors prefer likely winners, so incumbents usually raise far more than challengers.
- **Credit for local projects.** Members can point to a new bridge or clinic.
- **Safe districts.** Many districts lean strongly toward one party, so the general election is not close.

**One important effect.** In a safe district, the real contest is the primary. Members may worry more about a challenger from their own party than about the other party, and that pushes them away from compromise.
      `
    },
    {
      id: 'govcong3-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: elections and districts**`,
      exercise: {
        questions: [
          {
            question: 'A House member comes from a district where her party always wins by 30 points. How is this most likely to affect her votes in Congress?',
            options: [
              "She will avoid compromise, because her main threat is a challenger in her own party's primary",
              'She will seek compromise, because she needs votes from the other party to win in November',
              'She will ignore her party, because safe seats are controlled by independent commissions',
              'She will act as a delegate for the whole nation, because her own district cannot remove her'
            ],
            correctAnswer: 0,
            explanation: 'When one party always wins the general election, the primary decides who holds the seat. Primary voters tend to be strong partisans, so compromise can be risky. She does not need votes from the other party, commissions do not control members, and a delegate follows her own constituents, not the whole nation.'
          },
          {
            question: 'In 2019 the Supreme Court ruled that federal courts cannot decide whether a district map is unfairly partisan. Which step could reformers still take after that ruling?',
            options: [
              'Ask voters to approve a state ballot measure that creates an independent redistricting commission',
              'Ask a federal court to strike down the partisan map under the same ruling but for a new reason',
              'Ask the President to redraw the districts by executive order before the next federal election',
              'Ask the Census Bureau to assign each party the seats that match its share of the statewide vote'
            ],
            correctAnswer: 0,
            explanation: 'Rucho v. Common Cause closed federal courts to claims of partisan gerrymandering, but states control their own redistricting process. Reformers can use state courts, state laws and ballot measures. Presidents cannot draw districts, and the Census Bureau counts people. It does not assign seats to parties.'
          }
        ]
      }
    }
  ]
}
