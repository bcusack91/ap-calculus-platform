export const govBureaucracyPart2Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea2-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 2 of 7: Key Processes**

---

| In this part |
|---|
| How an agency writes a rule |
| How rules are enforced |
| Discretion, and the agencies the AP course names |
| How agencies get their money |

> 🔑 Key idea: Follow one idea through this whole part: **delegated discretionary authority**. Congress hands an agency a goal, and the agency uses its own judgment to decide how to reach it.
      `
    },
    {
      id: 'govburea2-content',
      type: 'text' as const,
      content: `
## How an Agency Writes a Rule

Suppose Congress passes a law telling the Department of Transportation to make trucks safer. The law does not say how. The department now uses its **rulemaking authority**.

1. **Proposal.** The department publishes a proposed rule, such as requiring automatic brakes, and explains its reasons.
2. **Public comment.** Anyone may respond. Trucking companies, safety groups, engineers and ordinary citizens send in comments, usually for a month or more.
3. **Revision.** The department reads the comments and may change the rule. The White House budget office reviews major rules to see that they fit the President's agenda.
4. **Final rule.** The department publishes the final rule with an explanation. It now has the force of law.
5. **Challenge.** Those affected may sue. A court can strike down a rule that goes beyond what Congress allowed.

The steps come from a 1946 law called the Administrative Procedure Act. You do not need its name for the exam. What you need is the idea behind it: every step is an **access point**, a place where people and groups can try to influence policy.
      `
    },
    {
      id: 'govburea2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: making a rule**`,
      exercise: {
        questions: [
          {
            question: "A trucking company thinks a proposed safety rule would cost too much. The agency has published the proposal but has not made it final. What is the company's best next step within the rulemaking process?",
            options: [
              'Submit a public comment that explains the costs before the rule becomes final',
              'Ask the House and Senate to vote on the proposal before it becomes final',
              'Ask the Supreme Court for an advisory opinion before the rule becomes final',
              'Ask the President to pass a law that cancels the proposal before it becomes final'
            ],
            correctAnswer: 0,
            explanation: 'Agencies must accept and consider public comments before they issue a final rule, so this is the direct way to be heard. Congress does not vote on each agency rule, federal courts do not give advisory opinions, and presidents cannot pass laws. If the final rule went beyond the statute, the company could then sue.'
          }
        ]
      }
    },
    {
      id: 'govburea2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Name the process.**`,
      exercise: {
        dropdowns: [
          {
            label: 'The EPA publishes a proposed limit on a chemical, reads thousands of comments and issues a final version: ___',
            options: ['Rulemaking', 'Enforcement', 'Adjudication', 'Budgeting']
          }
        ],
        correctAnswers: ['Rulemaking'],
        hint1: 'The result is a regulation that has the force of law.'
      }
    },
    {
      id: 'govburea2-content-2',
      type: 'text' as const,
      content: `
## Enforcing the Rules

Writing a rule is not enough. Agencies also have to make people follow it.

- **Inspect and investigate.** Safety inspectors visit workplaces, and investigators look into complaints.
- **Issue fines.** The Federal Communications Commission can fine a broadcaster. The EPA can fine a company that pollutes.
- **Settle disputes.** Many agencies hold hearings in front of their own judges. Someone denied Social Security disability benefits can appeal to one. This court-like work is called **adjudication**.

## Discretion in Enforcement

No agency has the staff to check everything, so officials choose which problems come first. An agency that focuses on the largest polluters and gives small ones a warning is using its **discretion**. A new president can shift those priorities without changing a word of the law.

**Compliance monitoring** means checking that money is spent properly and rules are followed. It protects taxpayers, but it can slow a program down. A city that spends months on reports about its housing grant is spending less time building houses.
      `
    },
    {
      id: 'govburea2-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Name the process.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A veteran appeals a denied benefit, and a judge who works within the agency hears evidence and makes a decision: ___',
            options: ['Rulemaking', 'Enforcement', 'Adjudication', 'Budgeting']
          }
        ],
        correctAnswers: ['Adjudication'],
        hint1: 'It resembles a court case, but it takes place inside the agency.'
      }
    },
    {
      id: 'govburea2-content-3',
      type: 'text' as const,
      content: `
## Agencies the AP Course Names

You should be able to say what each of these agencies uses its rulemaking authority to do.

| Agency | Example of what it decides |
|---|---|
| **Department of Homeland Security** | How airport screening works; how immigration laws are enforced |
| **Department of Transportation** | Safety standards for cars, trucks and airlines |
| **Department of Veterans Affairs** | Who qualifies for veterans' health care and benefits |
| **Department of Education** | Rules for student aid and for schools that receive federal money |
| **Environmental Protection Agency (EPA)** | Limits on air and water pollution |
| **Federal Election Commission (FEC)** | Rules for reporting campaign money |
| **Securities and Exchange Commission (SEC)** | What companies must tell investors |

Since 2025 the administration has moved many Education Department programs to other agencies. Only Congress can abolish the department, because Congress created it by law.

## How Agencies Get Their Money

1. Each agency asks for money, and the **Office of Management and Budget (OMB)** shapes the requests to fit the President's goals.
2. The President sends a budget proposal to Congress.
3. **Congress decides.** It passes spending bills that may give an agency more, less, or money with conditions attached.

So the President proposes, but the **power of the purse** belongs to Congress.

> 🔑 Key takeaway: Congress delegates, agencies use discretion, and every branch can push back. Look for those three moves in any question about an agency.
      `
    },
    {
      id: 'govburea2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: discretion**`,
      exercise: {
        questions: [
          {
            question: 'Congress directs the EPA to set air-quality limits that protect public health but writes no specific numbers into the law. How are the actual limits set?',
            options: [
              'The EPA uses the discretion Congress gave it to write binding rules',
              'The EPA sends each number back to Congress for a vote in both chambers',
              'The EPA waits for the Supreme Court to decide what the law requires',
              'The EPA suggests numbers, and each business decides whether to follow them'
            ],
            correctAnswer: 0,
            explanation: "Congress set a goal and left the numbers to the agency's experts. Using that room for judgment to write binding rules is delegated discretionary authority. Congress does not vote on each limit, courts review rules only when someone sues, and rules made under a statute do bind private businesses."
          }
        ]
      }
    },
    {
      id: 'govburea2-input',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: 'After a train derails, the Department of Transportation writes new regulations on track inspections under a law Congress passed years ago. Which power is it using? (one word)',
            answer: 'rulemaking',
            acceptableAnswers: ['rulemaking', 'rule making', 'rule-making', 'rulemaking authority', 'rulemaking power'],
            hint: 'It is the process of making rules.'
          },
          {
            prompt: "A candidate's campaign fails to report its donors. Which commission, known by three letters, enforces federal campaign finance rules?",
            answer: 'FEC',
            acceptableAnswers: ['FEC', 'Federal Election Commission', 'the FEC'],
            hint: 'The E stands for "Election."'
          },
          {
            prompt: 'The law says schools must offer "equal opportunity" in sports, and an agency decides what that means in practice. What do we call the judgment that Congress has allowed the agency to use? (two words)',
            answer: 'discretionary authority',
            acceptableAnswers: [
              'discretionary authority',
              'discretionary power',
              'discretion',
              'delegated discretion',
              'delegated discretionary authority',
              'bureaucratic discretion',
              'administrative discretion'
            ],
            hint: 'The first word is related to "discretion."'
          }
        ]
      }
    },
    {
      id: 'govburea2-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Name the process.**`,
      exercise: {
        dropdowns: [
          {
            label: "OMB trims an agency's request, and the President sends a spending plan to Congress: ___",
            options: ['Rulemaking', 'Enforcement', 'Adjudication', 'Budgeting']
          }
        ],
        correctAnswers: ['Budgeting'],
        hint1: 'The question is how much money the agency will get.'
      }
    },
    {
      id: 'govburea2-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: who is using which power?**`,
      exercise: {
        questions: [
          {
            question: 'Congress tells the Department of Transportation to set "reasonable" safety standards for self-driving cars but does not define "reasonable." After a public comment period, the department writes detailed rules. Which concept does this show best?',
            options: [
              'Discretionary authority, because Congress delegated to the agency the job of filling in the law',
              'Judicial review, because the department decides whether the statute is constitutional before applying it',
              "Pork-barrel spending, because the department directs federal money to projects in members' districts",
              'Executive privilege, because the department withholds its internal deliberations from Congress'
            ],
            correctAnswer: 0,
            explanation: 'Congress left a key term undefined and gave the agency the job of filling it in. Agencies do not decide whether statutes are constitutional, since judicial review belongs to the courts. Pork-barrel spending is money for local projects, and executive privilege is a claim that certain communications may be kept secret.'
          },
          {
            question: 'A House appropriations subcommittee, unhappy with how an agency enforces a regulation, writes a spending bill that bars the agency from using any funds to enforce that rule. Which congressional oversight tool is being used?',
            options: [
              'The power of the purse, by withholding the money the agency needs to carry out the rule',
              'Senate confirmation, by refusing to approve the agency head the President has nominated',
              'A discharge petition, by forcing the bill out of a committee that has refused to act on it',
              "Impeachment, by formally charging the agency's officials with abuse of power in the House"
            ],
            correctAnswer: 0,
            explanation: 'Withholding money is the power of the purse. The law behind the rule stays the same, but the agency cannot pay anyone to enforce it. Confirmation applies to nominees, a discharge petition moves a bill out of committee, and impeachment is used against officials, not policies.'
          }
        ]
      }
    }
  ]
}
