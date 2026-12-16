export const govBureaucracyPart3Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea3-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 3 of 7: Patterns and Examples**

---

| In this part |
|---|
| How an agency's structure affects the President's control |
| Three agencies up close |
| Debates about controlling the bureaucracy |

> 🔑 Key idea: When Congress creates an agency, it decides how close that agency will be to the President. That choice affects who gets blamed, who can be fired, and how quickly policy changes after an election.
      `
    },
    {
      id: 'govburea3-content',
      type: 'text' as const,
      content: `
## Structure and Control

Compare the four types on one question: **how much control does the President have?**

| Type | President's control | Why |
|---|---|---|
| **Cabinet department** | Strong | The President picks the secretary and can fire that person at any time |
| **Independent executive agency** | Strong | One administrator, chosen and removable by the President |
| **Independent regulatory commission** | Weaker, but growing | Several members with fixed, staggered terms and limits on party balance. A new president cannot replace everyone at once by waiting for terms to end |
| **Government corporation** | Weaker | Often led by a board. Much of its money comes from customers |

**Why give up control on purpose?** Congress sometimes wants decisions made by experts who are not thinking about the next election. Setting interest rates is the classic example. A president might like low rates before an election, even if they cause inflation later.

**What the Supreme Court changed.** In 1935 the Court had allowed Congress to protect commissioners from being fired without cause. *Trump v. Slaughter* (2026) overruled that decision. The majority relied on Article II and cited Hamilton: an executive branch needs unity, and officials who carry out the law must answer to the President. The dissenters argued that Congress may decide that some jobs need protection from politics.

Commissions still have several members, party limits and fixed terms. What has changed is how easily the President can remove the members.
      `
    },
    {
      id: 'govburea3-check-slaughter',
      type: 'multiple-choice' as const,
      content: `**Quick check: independence**`,
      exercise: {
        questions: [
          {
            question: 'A president wants a regulatory commission to drop an investigation. The chair refuses, and the President fires her. Before 2026, the law usually blocked this. What did Trump v. Slaughter (2026) change?',
            options: [
              'It let presidents remove commissioners who use executive power without showing a cause',
              'It let presidents remove federal judges who rule against their policies without a trial',
              'It abolished regulatory commissions and moved their work into Cabinet departments',
              "It required the Senate to approve a commissioner's removal as well as the appointment"
            ],
            correctAnswer: 0,
            explanation: 'The Court held that officials who exercise executive power must be removable by the President, and it overruled a 1935 decision that had protected commissioners. Federal judges still serve for life and can be removed only by impeachment. The commissions still exist, and the Senate has no vote on removals.'
          }
        ]
      }
    },
    {
      id: 'govburea3-input',
      type: 'input-boxes' as const,
      content: `**Name the type**`,
      exercise: {
        questions: [
          {
            prompt: 'NASA has one administrator, sits outside the Cabinet and answers to the President. Is it an independent regulatory commission or an independent ___ agency? Fill in the one missing word.',
            answer: 'executive',
            acceptableAnswers: ['executive', 'Executive', 'independent executive', 'executive agency'],
            hint: 'It names the branch of government that the agency belongs to.'
          }
        ]
      }
    },
    {
      id: 'govburea3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the situation to the agency.**`,
      exercise: {
        dropdowns: [
          {
            label: 'It sets interest rates, and its governors serve 14-year terms so that elections do not drive its decisions: ___',
            options: ['Federal Reserve', 'EPA', 'NASA', 'Department of Homeland Security']
          }
        ],
        correctAnswers: ['Federal Reserve'],
        hint1: "It is the nation's central bank.",
        explanation: 'The Federal Reserve was designed to keep decisions about interest rates away from election pressure.'
      }
    },
    {
      id: 'govburea3-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: structure and control**`,
      exercise: {
        questions: [
          {
            question: 'On the day she takes office, a new president wants to change the direction of both the EPA and the Securities and Exchange Commission (SEC). Why will the EPA probably change faster?',
            options: [
              'The EPA has one administrator she can replace at once, while the SEC has a board with several members',
              'The EPA is a commission whose members all resign together, while the SEC has one permanent director',
              'The EPA was created by the Constitution, while the SEC was created by an executive order',
              'The EPA has no civil servants, while the SEC is staffed almost completely by career employees'
            ],
            correctAnswer: 0,
            explanation: 'A single administrator can be replaced with one decision and one Senate vote. A board has several members from both parties with staggered terms. Trump v. Slaughter (2026) makes it easier to remove commissioners, but filling several seats still takes time. Congress created the SEC by law, President Nixon created the EPA through a reorganization plan, and both agencies have career staff.'
          },
          {
            question: 'After the attacks of September 11, 2001, Congress moved 22 separate agencies into the new Department of Homeland Security. What problem was this meant to solve?',
            options: [
              'Agencies that handled security did not share information or coordinate well',
              'Agencies that handled security had been controlled by the state governments',
              'Agencies that handled security had been struck down by the Supreme Court',
              'Agencies that handled security had refused to accept money from Congress'
            ],
            correctAnswer: 0,
            explanation: 'Investigators found that warning signs had been missed partly because agencies worked separately. Bringing border, airport, disaster and other security work under one secretary was meant to improve coordination. These were federal agencies, the Court had not struck them down, and they relied on federal money.'
          }
        ]
      }
    },
    {
      id: 'govburea3-content-2',
      type: 'text' as const,
      content: `
## Three Agencies Up Close

**Environmental Protection Agency (1970).** Pollution rules used to be scattered across many departments. President Nixon combined them in one agency, led by one administrator. Congress then passed laws such as the Clean Air Act, which tell the EPA to protect public health and let it work out the details. The EPA's priorities often shift sharply when a new party wins the presidency.

**Federal Reserve (1913).** The "Fed" is the central bank. Its seven governors are appointed by the President, confirmed by the Senate and serve 14-year terms. It pays for itself instead of depending on Congress for yearly funding. Both features protect it from political pressure. In *Trump v. Cook* (2026), the Supreme Court let a governor the President had tried to fire keep her job while her lawsuit continued.

**Department of Homeland Security (created by a 2002 law, opened in 2003).** It includes airport screening, border and immigration agencies, the Coast Guard and disaster relief. It is the clearest modern example of Congress reorganizing the bureaucracy after a crisis.

## Debates About Control

- **How far can a president go in reshaping agencies?** In January 2025 President Trump created the Department of Government Efficiency (DOGE) to cut spending and staff. Despite its name, it was not a Cabinet department. Federal employment fell by roughly a tenth in a year, and many of the cuts were challenged in court. The group had largely broken up by the end of 2025.
- **How should Congress respond?** It can hold hearings, change funding or write stricter laws.
- **Who should have the last word, experts or elected officials?** Experts bring knowledge, and elected officials bring accountability. Most arguments about the bureaucracy come down to this trade-off.
      `
    },
    {
      id: 'govburea3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: two agencies**`,
      exercise: {
        questions: [
          {
            question: "One president has the EPA write strict limits on power plants. The next president's EPA replaces them with looser limits, under the same Clean Air Act. How is this possible?",
            options: [
              'The law leaves the agency discretion, and each president appoints leaders who share his goals',
              'The law expires after every election, and each president has to ask Congress to pass it again',
              'The Constitution lets each president cancel any statute that an earlier president has signed',
              'The Supreme Court assigns the EPA new limits each time the White House changes hands'
            ],
            correctAnswer: 0,
            explanation: 'The statute stayed the same. What changed was how appointees used the discretion it gives them. Laws do not expire with elections unless they say so, presidents cannot cancel statutes, and courts do not assign limits.'
          },
          {
            question: 'Why does the Federal Reserve have governors with 14-year terms and its own source of money?',
            options: [
              'To let it make unpopular decisions about the economy without fear of political punishment',
              "To let it carry out the President's economic plan without needing approval from the Senate",
              'To let Congress set interest rates each year when it passes the annual spending bills',
              "To let member banks choose the governors and overrule the President's appointments"
            ],
            correctAnswer: 0,
            explanation: "Raising interest rates can slow the economy and anger voters, yet it may be needed to control inflation. Long terms and independent funding protect the Fed from pressure. The Fed does not simply carry out the President's plan, Congress does not set interest rates, and the President appoints the governors with Senate approval."
          }
        ]
      }
    },
    {
      id: 'govburea3-takeaway',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: An agency with one leader follows the President closely. A board with fixed terms was designed to keep some distance, though the Court has reduced that distance. When you explain an agency's behavior, start with who can hire, fire and fund it.
      `
    },
    {
      id: 'govburea3-input-2',
      type: 'input-boxes' as const,
      content: `**Name the agency**`,
      exercise: {
        questions: [
          {
            prompt: 'President Nixon wanted one agency, with one administrator, to handle air and water pollution. Name the agency by its three letters.',
            answer: 'EPA',
            acceptableAnswers: ['EPA', 'Environmental Protection Agency', 'the EPA'],
            hint: 'The E stands for "Environmental."'
          },
          {
            prompt: "A governor of the nation's central bank votes to raise interest rates just before an election, and the President is furious but cannot easily punish her. Name the institution.",
            answer: 'Federal Reserve',
            acceptableAnswers: ['Federal Reserve', 'the Federal Reserve', 'the Fed', 'Fed', 'Federal Reserve System', 'Federal Reserve Board'],
            hint: 'It was created in 1913, and people often use a three-letter nickname for it.'
          }
        ]
      }
    },
    {
      id: 'govburea3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the situation to the agency.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Congress combined 22 agencies after a terrorist attack so they would work together: ___',
            options: ['Federal Reserve', 'EPA', 'NASA', 'Department of Homeland Security']
          },
          {
            label: 'A state asks this agency to approve its plan for meeting federal air-quality limits: ___',
            options: ['Federal Reserve', 'EPA', 'NASA', 'Department of Homeland Security']
          }
        ],
        correctAnswers: ['Department of Homeland Security', 'EPA'],
        hint1: 'Airport screening and disaster relief are both part of it.',
        hint2: 'It carries out the Clean Air Act.',
        explanation: 'Homeland Security was built by combining existing agencies after September 11. The EPA sets air-quality limits and works with states to meet them.'
      }
    }
  ]
}
