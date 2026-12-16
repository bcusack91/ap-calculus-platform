export const govCongressPart6Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong6-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 6 of 7: Problem-Solving Workshop**

---

| In this part |
|---|
| Five questions to ask about any action by Congress |
| Worked example: the Civil Rights Act of 1964 |
| Using documents in an essay about Congress |

> 🔑 Key idea: Exam questions describe a situation and ask you to explain it. Five questions will get you to an answer: What power? Who is in control? Which rule? What do members want? What has happened before?
      `
    },
    {
      id: 'govcong6-content',
      type: 'text' as const,
      content: `
## Five Questions

| Ask | Look for |
|---|---|
| 1. **What power** is Congress using? | A listed power, an implied power, oversight, or the purse |
| 2. **Who is in control?** | Unified or divided government, and how large the majority is |
| 3. **Which rule** matters? | Committee, Rules Committee, hold, filibuster, cloture, discharge petition |
| 4. **What do members want?** | Reelection, party goals, or their own view of good policy |
| 5. **What has happened before?** | A similar law, case or conflict |

## Worked Example: The Civil Rights Act of 1964

*How did this law pass, when Southern senators had blocked civil rights bills for decades?*

1. **Power.** Congress used the **Commerce Clause** to ban discrimination in hotels and restaurants, because those businesses serve people and buy goods from other states.
2. **Control.** Democrats held the presidency and both chambers, but they were divided. Southern Democrats were the strongest opponents, so supporters needed Republican votes.
3. **Rules.** In the House, the chair of the Rules Committee tried to bury the bill. Supporters began a **discharge petition**, and as signatures grew he let the bill go. In the Senate, opponents used a **filibuster** that lasted about 60 working days. It ended when the Senate voted 71 to 29 for **cloture**, at a time when 67 votes were needed.
4. **Goals.** The Republican leader, Everett Dirksen, brought over votes in exchange for changes to the bill. Many members acted as trustees, voting for what they believed was right.
5. **History.** It was the first time cloture had succeeded on a civil rights bill. The movement's protests in Birmingham and Washington had changed public opinion.

**The lesson:** a filibuster can be beaten, but it takes a broad coalition that crosses party lines.
      `
    },
    {
      id: 'govcong6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: arguing against the filibuster**`,
      exercise: {
        questions: [
          {
            question: 'Prompt: "Develop an argument that explains whether the Senate filibuster weakens the framers\' design for Congress." Which is the strongest argument that it does?',
            options: [
              'The Constitution names the few actions that need supermajorities, and passing ordinary bills is not one of them',
              'The filibuster lets the President write laws alone, which removes Congress from the process that the framers designed',
              'The filibuster violates the Origination Clause, since every bill that is filibustered must have started in the Senate',
              'Article I forbids each chamber from setting its own rules, so any filibuster in the Senate is unconstitutional'
            ],
            correctAnswer: 0,
            explanation: 'The Constitution names specific actions that need more than a majority: overriding a veto, approving treaties, removing an official, expelling a member and proposing amendments. Ordinary bills are not on the list. When 41 senators can stop a bill, a minority decides. The President does not write laws, revenue bills are the only ones that must start in the House, and Article I, Section 5 lets each chamber set its own rules.'
          }
        ]
      }
    },
    {
      id: 'govcong6-input',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: 'A group of senators holds the floor for days so that a bill they oppose cannot come to a vote. What is this tactic called? (one word)',
            answer: 'filibuster',
            acceptableAnswers: ['filibuster', 'Filibuster'],
            hint: 'It is a tactic of delay used in the Senate, not the House.'
          },
          {
            prompt: 'A member votes for a bill that most of his district opposes, because his own study of the issue convinced him it was right. Which role is he playing? (one word)',
            answer: 'trustee',
            acceptableAnswers: ['trustee', 'Trustee', 'trustee model'],
            hint: 'The other roles are delegate and politico.'
          },
          {
            prompt: 'The Senate votes 62 to 38 to end debate on a bill. What is this procedure called? (one word)',
            answer: 'cloture',
            acceptableAnswers: ['cloture', 'Cloture'],
            hint: 'It takes 60 votes for most bills.'
          }
        ]
      }
    },
    {
      id: 'govcong6-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: using the five questions**`,
      exercise: {
        questions: [
          {
            question: 'Members of both parties have tried several times since 2000 to pass a comprehensive immigration reform, and those attempts have failed. Which explanation uses the five questions best?',
            options: [
              'Congress has the power, but divisions inside both parties and the 60-vote rule block a deal',
              'Congress lacks the power, because the Constitution leaves immigration to the states',
              'Congress has the power, but the President must approve each bill before it is debated',
              'Congress lacks the power, because the Court has ruled that only treaties can change immigration'
            ],
            correctAnswer: 0,
            explanation: 'The Constitution gives Congress power over naturalization, so power is not the problem. Both parties contain groups that disagree, primaries punish compromise, and a Senate bill usually needs 60 votes. A 2013 bill passed the Senate with 68 votes, but the House never voted on it. The President does not approve bills before debate.'
          },
          {
            question: 'A member of Congress sends a weekly video to voters, holds a press conference about a new bridge in the district and gives a speech on a bill that has no chance of passing. What goal best explains all three actions?',
            options: [
              'Reelection, since all three build name recognition and credit with voters',
              'Oversight, since all three check how agencies carry out the law',
              'Lawmaking, since all three are formal steps that a bill must go through',
              'Logrolling, since all three trade support with other members of Congress'
            ],
            correctAnswer: 0,
            explanation: 'Reaching voters, claiming credit for projects and taking positions all help a member win the next election. Political scientists describe reelection as the goal that explains much of what members do. None of the three checks an agency, moves a bill forward or trades votes.'
          }
        ]
      }
    },
    {
      id: 'govcong6-content-2',
      type: 'text' as const,
      content: `
## Documents for Essays About Congress

| Document | Argument you can use |
|---|---|
| ***Federalist No. 10*** | Many factions must bargain, so laws reflect broad coalitions |
| ***Federalist No. 51*** | Two chambers and separate branches check each other, so lawmaking is slow on purpose |
| ***Federalist No. 70*** | A single executive can act with energy. Use it to explain why presidents step in when Congress is slow |
| ***Brutus No. 1*** | Broad clauses will let Congress take power from the states, and distant members cannot represent everyone |
| **Constitution, Article I** | The specific powers and procedures of Congress |

## A Short Model

**Claim.** "Gridlock mostly shows that the framers' design is working."

**Evidence.** *Federalist No. 51* explains that power was divided so each part could resist the others. The Civil Rights Act of 1964 passed only after it won support from both parties.

**Reasoning.** "Because a bill needs wide agreement to survive every step, the laws that do pass are more likely to last."

**Opposing view and rebuttal.** "Critics say that gridlock keeps Congress from solving real problems. Delay does have costs, but the framers feared a temporary majority more than they feared delay."
      `
    },
    {
      id: 'govcong6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: defending the filibuster**`,
      exercise: {
        questions: [
          {
            question: "Which is the strongest argument that the filibuster fits the framers' design?",
            options: [
              'The framers built the Senate to slow down hasty majorities, and a rule that demands broad support does the same',
              'The framers wrote the filibuster into Article I, so using it follows a procedure that they planned for the Senate',
              'The framers gave the House a filibuster too, so both chambers were meant to protect the views of the minority',
              "The framers let the Supreme Court set the Senate's rules, and the Court has ordered it to keep the filibuster"
            ],
            correctAnswer: 0,
            explanation: 'Six-year terms, staggered elections and equal votes for each state were all meant to make the Senate more deliberate. A rule that forces wider agreement serves the same purpose. The filibuster is a Senate rule that grew up later, though. It is not in Article I, the House has no such rule today, and the Senate controls its own rules.'
          }
        ]
      }
    },
    {
      id: 'govcong6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which document would you use?**`,
      exercise: {
        dropdowns: [
          {
            label: 'You argue that Congress passes fair laws because so many groups have to compromise: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Federalist No. 70', 'Brutus No. 1']
          },
          {
            label: 'You argue that having two chambers protects people from a rushed or unfair law: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Federalist No. 70', 'Brutus No. 1']
          },
          {
            label: 'You argue that Congress has used broad clauses to take over decisions that belong to the states: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Federalist No. 70', 'Brutus No. 1']
          }
        ],
        correctAnswers: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1'],
        hint1: 'It is the document about factions.',
        hint2: 'It explains why the legislature was divided.',
        hint3: 'It is the Anti-Federalist document.',
        explanation: 'Federalist No. 10 explains bargaining among factions, Federalist No. 51 explains divided power, and Brutus No. 1 warns about federal power. Federalist No. 70 defends a strong single executive.'
      }
    }
  ]
}
