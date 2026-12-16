export const govBureaucracyPart5Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea5-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 5 of 7: Change Over Time**

---

| In this part |
|---|
| From patronage to the merit system |
| How crises made the bureaucracy grow |
| Presidents try to take control |

> 🔑 Key idea: Two things have changed over time: how federal workers are chosen, and how much power Congress hands to agencies. Both are still being argued about.
      `
    },
    {
      id: 'govburea5-content',
      type: 'text' as const,
      content: `
## From Patronage to Merit

**The patronage era (about 1829 to 1883).** President Andrew Jackson argued that ordinary citizens could do government jobs and that power should change hands after elections. Winning parties gave jobs to their supporters. This practice is called **patronage** or the **spoils system**, from the saying "to the victor belong the spoils."

It had real costs. Workers were chosen for loyalty, not skill, and they were often expected to give part of their pay to the party. Every election could bring mass firings.

**The turning point.** In 1881 Charles Guiteau, who believed he was owed a government post, shot President James Garfield. Public anger pushed Congress to act.

**The merit system.** The reform era began with the **Pendleton Act** (1883), which required competitive exams for some jobs and protected those workers from being fired for political reasons. The act covered only about a tenth of federal jobs at first. Later presidents added many more. The **Hatch Act** (1939) went further by limiting federal employees' political activity.

| | Patronage | Merit system |
|---|---|---|
| Hired for | Political support | Skill and qualifications |
| Strength | Workers follow the winning party's goals | Expertise, neutrality and continuity |
| Weakness | Incompetence and corruption | Harder for elected leaders to change direction |
      `
    },
    {
      id: 'govburea5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: patronage and merit**`,
      exercise: {
        questions: [
          {
            question: 'Which statement describes a real trade-off between patronage and the merit system?',
            options: [
              'Patronage makes workers loyal to elected leaders, while merit hiring protects skill and neutrality',
              'Patronage protects skilled workers from politics, while merit hiring rewards campaign volunteers',
              'Patronage lets courts choose agency staff, while merit hiring gives the choice to Congress',
              'Patronage was created by the Pendleton Act, while merit hiring began with Andrew Jackson'
            ],
            correctAnswer: 0,
            explanation: 'Under patronage, workers owe their jobs to the winning side, so they follow its wishes, but they may not be qualified. Merit hiring brings skill and stability, though career staff may be slower to change direction for a new president. The Pendleton Act began the merit system, and Jackson is linked to patronage. Neither system lets courts or Congress hire agency staff.'
          }
        ]
      }
    },
    {
      id: 'govburea5-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "In 1880 a clerk could be fired for voting for the losing party. The Pendleton Act of 1883 began to replace that practice with hiring by exam and qualifications. What is this kind of hiring system called?",
            answer: "merit system",
            acceptableAnswers: ["merit", "merit system", "the merit system", "merit-based", "merit based", "merit-based hiring", "civil service", "civil service system"],
            hint: "People are chosen for what they can do, not for whom they support."
          }
        ]
      }
    },
    {
      id: 'govburea5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the situation to its era.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A new president takes office, and thousands of postmasters lose their jobs to his supporters: ___',
            options: ['Patronage era', 'Merit reform era', 'New Deal era', 'Post-9/11 era']
          }
        ],
        correctAnswers: ['Patronage era'],
        hint1: 'The saying was "to the victor belong the spoils."',
        explanation: 'Before the Pendleton Act (1883), the winning party handed out jobs as rewards.'
      }
    },
    {
      id: 'govburea5-content-2',
      type: 'text' as const,
      content: `
## How Crises Made the Bureaucracy Grow

The bureaucracy usually grows when voters want the government to solve a new problem.

**The New Deal (1930s).** During the Great Depression, Congress created many agencies. The SEC watches the stock market, the FDIC insures bank deposits, and Social Security began. Congress also gave agencies wide discretion, because it could not foresee every detail. The Supreme Court struck down some early New Deal laws and then, starting in 1937, accepted much broader federal power.

**The Great Society (1960s).** Under President Lyndon Johnson, new laws on civil rights, health care, housing and poverty brought new agencies and programs, including Medicare and Medicaid.

**The environment and safety (1970s).** The EPA and several consumer and workplace safety agencies were created.

## The Push to Cut Back

From the late 1970s on, presidents of both parties talked about smaller government.

- Presidents Carter and Reagan supported **deregulation**, which means removing government rules, in industries such as airlines and trucking.
- The **devolution** movement returned some decisions to the states, often through block grants.
- President Clinton's administration cut several hundred thousand federal jobs.

The number of federal employees has stayed near two million for decades, even as the population and the budget have grown. Much of the work has moved to contractors and to state and local governments that spend federal money.
      `
    },
    {
      id: 'govburea5-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: why agencies grow**`,
      exercise: {
        questions: [
          {
            question: 'During the 1930s Congress created agencies to supervise banks and the stock market. Why did it give them wide discretion and not write every rule itself?',
            options: [
              'The problems were complex and changing, so Congress relied on agencies with expertise',
              'The Constitution bars Congress from passing any law about banks or the stock market',
              'The Supreme Court had ordered Congress to transfer its lawmaking power to agencies',
              'The states had asked for federal agencies to replace their own banking departments'
            ],
            correctAnswer: 0,
            explanation: 'Members of Congress are generalists with limited time. Agencies can hire specialists and adjust rules as conditions change. Congress may regulate banking and securities under its commerce power, the Court gave no such order and at first struck down some New Deal delegations, and state banking departments still exist.'
          }
        ]
      }
    },
    {
      id: 'govburea5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the situation to its era.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Banks have failed across the country, and Congress creates an agency to insure deposits and another to watch the stock market: ___',
            options: ['Patronage era', 'Merit reform era', 'New Deal era', 'Post-9/11 era']
          }
        ],
        correctAnswers: ['New Deal era'],
        hint1: 'Franklin Roosevelt was president during the Great Depression.',
        explanation: 'The FDIC and the SEC were both New Deal agencies created in the 1930s.'
      }
    },
    {
      id: 'govburea5-content-3',
      type: 'text' as const,
      content: `
## Security, and a Struggle for Control

**After September 11, 2001,** Congress created the Transportation Security Administration and the Department of Homeland Security, and it reorganized the intelligence agencies. Once again a crisis changed the bureaucracy.

**Directing agencies from the White House.** Presidents work through the **Cabinet**, the heads of the executive departments, and through staff in the White House. When Congress is gridlocked, they try to make policy through agencies. Here are three examples from different presidents.

- **Obama (2012):** the Department of Homeland Security issued a memorandum creating **DACA**, which protected some immigrants brought to the country as children from deportation. It was an agency directive, not an executive order or a law.
- **Biden (2021):** on his first day he ordered agencies to reverse many of the previous administration's policies.
- **Trump (2025):** he reversed many of Biden's orders, set up DOGE to cut agencies, and directed agencies to reduce their staffs.

**Reopening the merit question.** In 2026 the administration finished a rule creating **Schedule Policy/Career**. It would let the President move career employees who influence policy into a category with fewer job protections. Supporters say this makes the bureaucracy answer to voters. Opponents say it brings back patronage, and they have sued. You can see the same trade-off that people debated in 1883.

> 🔑 Key takeaway: Crises expand the bureaucracy, and presidents then compete with Congress and career staff to control it. The central question never goes away: should agencies be run by neutral experts or by people who follow the elected President?
      `
    },
    {
      id: 'govburea5-input-2',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: 'A mayor gives city jobs to the people who worked on his campaign, whether or not they are qualified. What is this practice called? (one word)',
            answer: 'patronage',
            acceptableAnswers: ['patronage', 'political patronage', 'spoils system', 'the spoils system', 'spoils'],
            hint: 'It is the opposite of merit hiring and is also known as the spoils system.'
          },
          {
            prompt: 'The heads of the 15 executive departments advise the President as a group. What is this group called? (one word)',
            answer: 'Cabinet',
            acceptableAnswers: ['Cabinet', 'the Cabinet', 'cabinet'],
            hint: 'It shares its name with a piece of furniture.'
          }
        ]
      }
    },
    {
      id: 'govburea5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match the situation to its era.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Airport screeners become federal employees, and 22 agencies are combined into one new department: ___',
            options: ['Patronage era', 'Merit reform era', 'New Deal era', 'Post-9/11 era']
          }
        ],
        correctAnswers: ['Post-9/11 era'],
        hint1: 'It began in the fall of 2001.',
        explanation: 'The Transportation Security Administration (2001) and the Department of Homeland Security (2003) followed the attacks of September 11.'
      }
    },
    {
      id: 'govburea5-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: comparing changes**`,
      exercise: {
        questions: [
          {
            question: 'What do the New Deal agencies of the 1930s and the Department of Homeland Security have in common?',
            options: [
              'Each was a response by Congress to a national crisis',
              'Each was created by an executive order without any law',
              'Each was set up by a constitutional amendment',
              'Each was designed to return power to the states'
            ],
            correctAnswer: 0,
            explanation: 'The Depression led to new economic agencies, and the attacks of 2001 led to a new security department. There is a difference too: the New Deal mostly created new agencies, while Homeland Security mostly combined existing ones. Congress passed laws in both cases, no amendment was involved, and both increased national power.'
          },
          {
            question: 'Presidents Biden and Trump each began their terms by canceling many directives that the previous president had given to agencies. Which idea does this show best?',
            options: [
              "A president's ideology shapes how agencies carry out the law",
              "A president's orders can be changed only by a vote in Congress",
              "A president's power over agencies ends once the Senate confirms their leaders",
              "A president's control of agencies depends on the approval of career employees"
            ],
            correctAnswer: 0,
            explanation: 'Executive orders and directives let a new president quickly change what agencies focus on, so policy often swings when party control changes. Orders can be canceled without Congress, control does not end when leaders are confirmed, and career employees do not have to approve orders.'
          }
        ]
      }
    }
  ]
}
