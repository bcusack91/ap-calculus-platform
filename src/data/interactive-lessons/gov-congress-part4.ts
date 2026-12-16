export const govCongressPart4Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong4-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 4 of 7: Connections and Interactions**

---

| In this part |
|---|
| Congress and the President: laws, war and appointments |
| Congress and the courts |
| Congress and federal agencies |
| Congress and the states |
| Polarization and gridlock |

> 🔑 Key idea: Congress rarely acts alone. Almost everything it does either gives power to another institution or takes some back. As the parties have moved apart, these relationships have become more hostile.
      `
    },
    {
      id: 'govcong4-content',
      type: 'text' as const,
      content: `
## Congress and the President

**Lawmaking.** The President can veto bills, and Congress can override with two-thirds of each chamber. Under **divided government**, when one party holds the presidency and the other controls at least one chamber, vetoes and stalemates are more common. The 2026 midterm elections produced this situation: Democrats won both chambers while President Trump, a Republican, remained in office.

**War.** Congress declares war, and the President commands the armed forces. In practice the President has gained ground. Congress last declared war in 1942. Since then, presidents have used force with a congressional authorization or on their own authority. The **War Powers Resolution** (1973) was an attempt to take power back. It says the President must notify Congress within 48 hours of sending troops into combat, and must withdraw them within about 60 days unless Congress approves. Presidents of both parties have disputed it.

**Appointments and treaties.** The Senate must confirm Cabinet members, ambassadors and federal judges, and two-thirds of senators must approve treaties. Senators of the other party often resist, especially when a president is a **lame duck** near the end of a final term.

## Congress and the Courts

Congress has several checks on the judicial branch.

| Tool | Example |
|---|---|
| Confirm or reject judges | The Senate took no action on Merrick Garland's Supreme Court nomination in 2016 |
| Rewrite a law the Court has interpreted | The Lilly Ledbetter Fair Pay Act (2009) |
| Propose a constitutional amendment | The 16th Amendment allowed an income tax the Court had struck down |
| Set the number of justices and limit appeals | Nine justices since 1869, set by law |

Because federal judges serve for life, confirmation fights matter long after the President who chose them is gone.
      `
    },
    {
      id: 'govcong4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: war powers**`,
      exercise: {
        questions: [
          {
            question: 'A president orders airstrikes on another country and tells Congress the next day. Congress has passed neither a declaration of war nor an authorization. Two months later the strikes continue. Which law would critics in Congress point to?',
            options: [
              'The War Powers Resolution, which requires approval or withdrawal after about 60 days',
              'The Necessary and Proper Clause, which lets only Congress command troops in combat',
              'The Budget and Impoundment Control Act, which forbids spending on undeclared wars',
              'The 22nd Amendment, which limits how long a president may keep troops overseas'
            ],
            correctAnswer: 0,
            explanation: 'The War Powers Resolution (1973) requires notice within 48 hours and sets a limit of about 60 days unless Congress approves. Presidents have often disputed it, so the argument is political as well as legal. The President, not Congress, commands troops. The 1974 budget law concerns spending that Congress has approved, and the 22nd Amendment limits how many times a person may be elected president.'
          }
        ]
      }
    },
    {
      id: 'govcong4-input',
      type: 'input-boxes' as const,
      content: `**Name the law**`,
      exercise: {
        questions: [
          {
            prompt: "After the Vietnam War, Congress passed a law over President Nixon's veto that requires the President to report to Congress within 48 hours of sending forces into combat. What is it called? (three words)",
            answer: 'War Powers Resolution',
            acceptableAnswers: ['War Powers Resolution', 'war powers resolution', 'War Powers Act'],
            hint: 'It was passed in 1973, and its name describes what it limits.'
          }
        ]
      }
    },
    {
      id: 'govcong4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each action to the power Congress is using.**`,
      exercise: {
        dropdowns: [
          {
            label: 'The Senate questions a nominee for Attorney General for two days and then votes: ___',
            options: ['Advice and consent', 'Power of the purse', 'Oversight', 'Veto override']
          },
          {
            label: 'A House committee orders agency leaders to testify about delays in helping disaster victims: ___',
            options: ['Advice and consent', 'Power of the purse', 'Oversight', 'Veto override']
          }
        ],
        correctAnswers: ['Advice and consent', 'Oversight'],
        hint1: 'Article II uses this phrase.',
        hint2: 'Congress is checking how a law is being carried out.',
        explanation: 'The Senate gives advice and consent on nominees. Oversight means checking how the executive branch carries out the law, through hearings and investigations. The Constitution does not use the word, but the power is implied by the power to make laws.'
      }
    },
    {
      id: 'govcong4-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: judicial confirmations**`,
      exercise: {
        questions: [
          {
            question: 'Justice Antonin Scalia was confirmed 98 to 0 in 1986. Justice Ketanji Brown Jackson was confirmed 53 to 47 in 2022. What best explains the change?',
            options: [
              'Parties are more polarized, and a nominee no longer needs 60 votes to reach a final vote',
              'Parties are less polarized, and senators now judge each nominee on experience alone',
              'The Constitution was amended to require a smaller majority for Supreme Court nominees',
              'The Senate now confirms justices for ten-year terms, so each vote matters less than before'
            ],
            correctAnswer: 0,
            explanation: 'Presidents now choose judges who share their views, and senators mostly vote with their party. The Senate also ended the filibuster for lower-court and executive nominees in 2013 and for Supreme Court nominees in 2017, so a bare majority is enough. The Constitution was not amended, and justices still serve for life.'
          }
        ]
      }
    },
    {
      id: 'govcong4-content-2',
      type: 'text' as const,
      content: `
## Congress and Federal Agencies

Congress creates agencies by law, decides what they may do, and pays for them. Then it watches them.

- **Oversight hearings** and investigations
- **Power of the purse:** raising, cutting or attaching conditions to an agency's money
- The **Government Accountability Office (GAO)**, which audits agencies for Congress
- **New laws** that expand or shrink an agency's authority

## Congress and the States

- **Preemption:** valid federal law overrides conflicting state law under the Supremacy Clause.
- **Conditions on money:** Congress cannot order states to set a drinking age of 21, but it can reduce highway funds for states that refuse. The Court approved this approach in 1987.

## Parties, Polarization and Gridlock

**Polarization** means the parties have moved toward opposite ends of the political spectrum. In the 1960s each party had liberals and conservatives, so members often worked across party lines. Today there is almost no overlap, and most major votes split along party lines.

When neither side will compromise, the result is **gridlock**: no action at all. A dramatic example is a **government shutdown**. If Congress and the President do not agree on spending by October 1, many agencies must close. A government-wide shutdown in fall 2025 lasted 43 days, longer than any before it.

Members also use spending to serve their districts. **Pork-barrel** spending pays for a local project inside a larger bill. An **earmark** is the provision that directs money to that project.
      `
    },
    {
      id: 'govcong4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: polarization**`,
      exercise: {
        questions: [
          {
            question: 'In a closely divided Congress, the parties vote almost completely along party lines. Few bills pass, and the President starts acting without Congress. Which action by the President would this situation most likely produce?',
            options: [
              "More executive orders directing agencies to carry out the administration's goals",
              'More treaties sent to the Senate, since they need only a simple majority to pass',
              'More constitutional amendments proposed by the President to get around Congress',
              'More vetoes of bills passed by large majorities made up of members of both parties'
            ],
            correctAnswer: 0,
            explanation: 'When Congress is gridlocked, presidents turn to tools that do not need a vote, such as executive orders and directives to agencies. Treaties need two-thirds of the Senate, so they get harder. Presidents have no formal role in proposing amendments. In gridlock, large two-party majorities are rare, so there are fewer such bills to veto.'
          }
        ]
      }
    },
    {
      id: 'govcong4-input-2',
      type: 'input-boxes' as const,
      content: `**Name the agency and the practice**`,
      exercise: {
        questions: [
          {
            prompt: 'Members of Congress want to know whether a $2 billion agency program wasted money, so they ask for an audit. Which agency works for Congress and does this? (three letters)',
            answer: 'GAO',
            acceptableAnswers: ['GAO', 'Government Accountability Office', 'general accounting office'],
            hint: 'The G stands for "Government" and the A for "Accountability."'
          },
          {
            prompt: "A large transportation bill includes $12 million for a small museum in one committee member's hometown. What is this kind of spending called? (two words)",
            answer: 'pork barrel',
            acceptableAnswers: ['pork barrel', 'pork-barrel', 'pork', 'pork-barrel legislation', 'pork barrel spending', 'earmark', 'earmarks'],
            hint: 'The name compares the spending to salted meat stored in a barrel.'
          }
        ]
      }
    },
    {
      id: 'govcong4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Apply the Supremacy Clause.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A state sets its own rules for airline safety that conflict with federal rules, and a court says the federal rules control: ___',
            options: ['Preemption', 'Reserved powers', 'Conditional spending', 'Necessary and Proper Clause']
          }
        ],
        correctAnswers: ['Preemption'],
        hint1: 'Valid federal law "preempts" conflicting state law.'
      }
    },
    {
      id: 'govcong4-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: delegation and control**`,
      exercise: {
        questions: [
          {
            question: 'Congress passes a law telling an agency to keep drinking water "safe" and leaves the details to the agency. Later, members think the agency has gone too far. What can Congress do?',
            options: [
              "Hold hearings, cut the agency's funding, or rewrite the law to narrow its authority",
              'Fire the head of the agency by a majority vote and choose the next one itself',
              'Issue an executive order telling the agency to withdraw the rules that it wrote',
              "Rule that the agency's actions are unconstitutional and order it to pay damages"
            ],
            correctAnswer: 0,
            explanation: 'Congress gave the agency its power, so Congress can watch how it is used, control its money and change the law. The President appoints and removes agency heads, with Senate confirmation for the appointment. Executive orders come from the President, and rulings on constitutionality come from the courts.'
          }
        ]
      }
    }
  ]
}
