export const govMediaTechnologyPart4Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia4-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 4 of 7: Connections & Interactions**

---

| Section |
|---|
| Media and elections |
| Media and the presidency |
| Media, agencies and the courts |
| Media ownership and bias |

> 🔑 Key idea: Every institution in this course has to deal with the media. Presidents and candidates use them, agencies are investigated by them, and the Court is judged partly through them.
      `
    },
    {
      id: 'govmedia4-content',
      type: 'text' as const,
      content: `
## Media and Elections

Long before anyone votes, candidates compete for attention, money and the support of party leaders. This stage is called the **invisible primary**. For years many scholars believed that party insiders effectively chose the nominee at this stage.

The 2016 Republican race challenged that view. Donald Trump had little support from party leaders. But his rallies and posts drew constant coverage, worth several billion dollars by one estimate, and he won. Media attention had done much of the work that party support usually does.

Interest groups use the media too. They buy ads, publish scorecards on how members of Congress voted and ask their members to call their representatives.

## Media and the Presidency

A senator is one of 100 voices. A president speaks alone, and cameras follow. Theodore Roosevelt called the office a **bully pulpit**, meaning an excellent platform for reaching the public. (In his day "bully" meant "wonderful.")

Presidents use it to set the agenda. The yearly **State of the Union** address, carried live in the evening, tells Congress and the country what the president wants to do. Social media now lets presidents speak to millions of people at any hour without a reporter in between.
      `
    },
    {
      id: 'govmedia4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Attention and Nominations**`,
      exercise: {
        questions: [
          {
            question: "Why did the 2016 Republican primary surprise scholars who believed that party insiders choose the nominee?",
            options: [
              "A candidate with little insider support won with the help of heavy free coverage",
              "A candidate with the most insider support won because reporters ignored the others",
              "A candidate won the nomination without taking part in any primaries or debates",
              "A candidate was chosen by a vote of reporters in place of a vote by the people"
            ],
            correctAnswer: 0,
            explanation: "Trump had few endorsements from party leaders, but he dominated news coverage. That suggests that attention can make up for a lack of insider support. He did compete in primaries and debates, and voters, not reporters, chose the nominee."
          }
        ]
      }
    },
    {
      id: 'govmedia4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the concept.**`,
      exercise: {
        dropdowns: [
          {
            label: "The President gives an evening address to build support for a budget plan: ___.",
            options: ["bully pulpit", "invisible primary", "agenda setting by the press"]
          },
          {
            label: "A year before any votes are cast, candidates court donors, leaders and reporters: ___.",
            options: ["bully pulpit", "invisible primary", "agenda setting by the press"]
          },
          {
            label: "Daily stories about water safety make it a top public concern: ___.",
            options: ["bully pulpit", "invisible primary", "agenda setting by the press"]
          }
        ],
        correctAnswers: ["bully pulpit", "invisible primary", "agenda setting by the press"],
        hint1: "The President is using the office as a platform.",
        hint2: "No one has voted yet.",
        hint3: "Coverage changed what people think about.",
        explanation: "A presidential address uses the bully pulpit. The early competition for money, support and attention is the invisible primary. When coverage raises the importance of an issue, the press is setting the agenda."
      }
    },
    {
      id: 'govmedia4-content-2',
      type: 'text' as const,
      content: `
## Media and the Bureaucracy

Federal agencies make thousands of decisions that the public never sees. Reporters act as a **watchdog** by finding out what went wrong and telling people.

One important tool is the **Freedom of Information Act** (FOIA) of 1966. It lets anyone, including reporters, request records from federal agencies. Agencies must hand them over unless an exception applies, such as national security or personal privacy. Suppose an agency skipped required safety inspections. A FOIA request can produce the records that prove it.

Coverage then sets off other checks. Voters complain, Congress holds hearings, and the agency may change its rules.
      `
    },
    {
      id: 'govmedia4-check-foia',
      type: 'multiple-choice' as const,
      content: `**Quick Check: The Watchdog at Work**`,
      exercise: {
        questions: [
          {
            question: "A reporter suspects that an agency ignored complaints about a dangerous drug. Which step best uses the tools described above?",
            options: [
              "File a FOIA request for the agency's records and report what they show",
              "Ask a court for prior restraint so that the agency cannot publish reports",
              "Use the bully pulpit to order the agency to take the drug off the market",
              "Enter the invisible primary so that party leaders will look into the issue"
            ],
            correctAnswer: 0,
            explanation: "FOIA gives the public a right to request agency records, and reporting on them is the watchdog role. Prior restraint means government blocking publication. The bully pulpit belongs to the president, and the invisible primary is about nominations."
          }
        ]
      }
    },
    {
      id: 'govmedia4-content-3',
      type: 'text' as const,
      content: `
## Media and the Courts

The Supreme Court does not allow cameras in its courtroom, so most people learn about a ruling from a short news summary. That gives the media a large role in how the public sees the Court. Coverage of confirmation hearings matters as well. When hearings look like party battles, more people see the justices as politicians.

## Media Ownership and Bias

Two debates run through this whole unit.

**Ownership.** A few large companies now own many of the country's local TV stations. One owner can send the same segment to stations in dozens of cities. Critics worry that this narrows the range of viewpoints and that local stories get less attention.

**Bias.** People across the political spectrum complain about slanted news. Studies show that partisans on opposite sides can watch the *same* report and each think it favors the other side. So a claim of bias tells you something about the viewer as well as the news.
      `
    },
    {
      id: 'govmedia4-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A newspaper reveals that a federal agency wasted millions of dollars. By holding officials responsible, the press is playing its ___ role.",
            answer: "watchdog",
            acceptableAnswers: ["watchdog", "Watchdog", "watch dog", "watchdog role"],
            hint: "Think of an animal that guards a house."
          }
        ]
      }
    },
    {
      id: 'govmedia4-content-4',
      type: 'text' as const,
      content: `
## Connecting the Pieces

| Institution | How the media affect it |
|---|---|
| **Voters** | Agenda setting and framing shape which issues matter and how they look |
| **Parties and candidates** | Attention can make a candidate, with or without party support |
| **Interest groups** | Ads and scorecards put pressure on lawmakers |
| **Presidents** | The bully pulpit focuses the country on their priorities |
| **Agencies** | Investigations and FOIA requests expose mistakes |
| **Courts** | Coverage shapes public trust in the justices |

In a free-response answer, pick *one* row and explain it fully. Naming three without explaining any earns less.
      `
    },
    {
      id: 'govmedia4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Media Ownership** 🎯`,
      exercise: {
        questions: [
          {
            question: "One company owns television stations in 80 cities and requires all of them to air the same commentary. What is the strongest concern about this kind of ownership?",
            options: [
              "It may narrow the range of viewpoints that viewers hear",
              "It may end the First Amendment's protection of the press",
              "It may force the stations to give all candidates equal time",
              "It may cause the government to ban political talk radio"
            ],
            correctAnswer: 0,
            explanation: "When one owner supplies the same content to many cities, viewers may hear fewer points of view. Ownership does not cancel the First Amendment, create a rule about equal time or lead to a ban on talk radio."
          }
        ]
      }
    },
    {
      id: 'govmedia4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Theodore Roosevelt thought that the presidency was an excellent platform for reaching the public. He called it a bully ___.",
            answer: "pulpit",
            acceptableAnswers: ["pulpit", "Pulpit", "bully pulpit"],
            hint: "It is the raised stand from which a minister speaks."
          },
          {
            prompt: "Each year the President lays out goals in a televised speech to Congress, the State of the ___ address.",
            answer: "Union",
            acceptableAnswers: ["Union", "union", "State of the Union"],
            hint: "The word is another name for the nation as a group of states."
          }
        ]
      }
    },
    {
      id: 'govmedia4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Media as a Check**`,
      exercise: {
        questions: [
          {
            question: "A prompt asks how the media can act as a check on the federal bureaucracy. Which response is strongest?",
            options: [
              "Reporters can obtain agency records through FOIA and publicize failures, which leads Congress to investigate",
              "Reporters can vote to remove the head of an agency when the agency's work is poor or wasteful",
              "The media are the fourth branch of government under Article IV, so agencies must follow their advice",
              "The media cover agencies, elections, the courts, the presidency, Congress and interest groups each day"
            ],
            correctAnswer: 0,
            explanation: "The strongest response names a tool, describes what reporters do with it and explains the effect on the agency. Reporters cannot remove officials. \"Fourth branch\" is only a nickname, and the Constitution gives the media no power to direct agencies. A list of topics the media cover does not explain how a check works."
          }
        ]
      }
    }
  ]
}
