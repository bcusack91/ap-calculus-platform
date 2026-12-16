export const govBureaucracyPart4Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea4-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 4 of 7: Connections and Interactions**

---

| In this part |
|---|
| How Congress controls agencies |
| How the President controls agencies |
| How courts control agencies |
| Interest groups, the media and the states |

> 🔑 Key idea: The bureaucracy has many bosses. Congress, the President and the courts each control part of it, and they often want different things. An agency's behavior is usually the result of that tug of war.
      `
    },
    {
      id: 'govburea4-content',
      type: 'text' as const,
      content: `
## How Congress Controls Agencies

| Tool | Example |
|---|---|
| **Pass or change laws** | Narrow what an agency may regulate |
| **Power of the purse** | Cut a program's budget, or forbid spending on one rule |
| **Hearings and investigations** | Make an agency head testify about a failure |
| **Confirmation** (Senate) | Reject a nominee to lead an agency |

Reviewing and supervising agencies in these ways is called **oversight**.

## How the President Controls Agencies

| Tool | Example |
|---|---|
| **Appoint and remove leaders** | Choose a secretary who shares the administration's goals |
| **Executive orders** | Tell agencies what to put first |
| **Budget proposals** (through OMB) | Ask Congress for more or less money |

Executive orders are fast but not permanent. On their first days in office, both President Biden in 2021 and President Trump in 2025 canceled many of the orders of the president before them. An order also cannot go against a statute or the Constitution.

## How Courts Control Agencies

Courts act only when someone sues. A judge may strike down an agency action because

- it goes beyond what the statute allows,
- the agency skipped required steps, such as public comment, or
- it violates the Constitution.

Since 2024 courts no longer have to defer to an agency's reading of an unclear law. In *Loper Bright v. Raimondo*, the Supreme Court said judges must decide for themselves what a statute means. That makes agency rules easier to challenge.
      `
    },
    {
      id: 'govburea4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: congressional oversight**`,
      exercise: {
        questions: [
          {
            question: 'Reports say that a federal agency mishandled disaster aid. Which set of actions could Congress itself take?',
            options: [
              "Hold hearings, cut the agency's budget, or rewrite the law that governs it",
              'Fire the agency head, issue an executive order, or pardon the employees involved',
              "Strike down the agency's rules, issue an injunction, or award damages to the victims",
              'Order a new public comment period, issue fines, or write new regulations for the agency'
            ],
            correctAnswer: 0,
            explanation: 'Hearings, funding and legislation are tools of congressional oversight. Firing officials, issuing executive orders and granting pardons are presidential powers. Striking down rules, issuing injunctions and awarding damages are for courts. Comment periods, fines and regulations are the work of agencies.'
          }
        ]
      }
    },
    {
      id: 'govburea4-input',
      type: 'input-boxes' as const,
      content: `**Name the power**`,
      exercise: {
        questions: [
          {
            prompt: 'A House committee cannot persuade an agency to change a rule, so it writes a bill that gives the agency no money to enforce it. Congress is using the power of the ___.',
            answer: 'purse',
            acceptableAnswers: ['purse', 'power of the purse', 'the purse'],
            hint: 'It is an old word for a bag that holds money.'
          }
        ]
      }
    },
    {
      id: 'govburea4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Who is using the power?**`,
      exercise: {
        dropdowns: [
          {
            label: 'An agency head is ordered to testify and then loses part of her budget: ___',
            options: ['Congress', 'President', 'Courts', 'Interest groups']
          },
          {
            label: 'A rule is thrown out because it goes beyond what the statute allows: ___',
            options: ['Congress', 'President', 'Courts', 'Interest groups']
          }
        ],
        correctAnswers: ['Congress', 'Courts'],
        hint1: 'Think of hearings and the power of the purse.',
        hint2: 'This happens only after someone sues.'
      }
    },
    {
      id: 'govburea4-content-2',
      type: 'text' as const,
      content: `
## Interest Groups and the Media

Groups do not have to win an election to shape policy. They can

- send **comments** on proposed rules,
- sue an agency,
- press a congressional committee to act, or
- build a lasting **iron triangle** with a committee and an agency.

An **issue network** is wider and looser. Think of the mix of scientists, companies, parents, reporters and officials who argue about rules for social media. They come together around the issue, they disagree, and the group breaks up or changes when attention moves on.

Journalists matter too. In 2014 news reports about long waits at veterans' hospitals led to hearings, the resignation of the Secretary of Veterans Affairs, and a new law.

## The States

Many federal programs are carried out by state governments.

| Tool | How it works |
|---|---|
| **Categorical grant** | Money for a specific purpose, with strict conditions, such as Medicaid |
| **Block grant** | Money for a broad purpose, with more state choice, such as TANF (cash assistance) |
| **Mandate** | A requirement. If no money comes with it, it is an **unfunded mandate** |

A federal agency checks that states follow the conditions. This is **compliance monitoring**. It protects public money, but it adds paperwork and can cause conflict between states and Washington.

> 🔑 Key takeaway: For any agency decision, ask who could reverse it. Congress can change the law or the money, the President can change the leaders or the orders, and a court can strike the decision down.
      `
    },
    {
      id: 'govburea4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: iron triangles and issue networks**`,
      exercise: {
        questions: [
          {
            question: 'For 30 years, the sugar industry, the House Agriculture Committee and the Department of Agriculture have worked together to keep sugar price supports. Why is this an iron triangle and not an issue network?',
            options: [
              'It is a stable alliance of a committee, an agency and an interest group',
              'It is a temporary coalition of experts, reporters and officials on one issue',
              'It is a formal agreement among the President, Congress and the courts',
              'It is a public debate in which groups on all sides regularly disagree'
            ],
            correctAnswer: 0,
            explanation: 'An iron triangle has three partners who benefit from one another over a long time: a congressional committee, an agency and an interest group. An issue network is wider, temporary and often divided. The President and the courts are not part of an iron triangle.'
          }
        ]
      }
    },
    {
      id: 'govburea4-input-2',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: 'Doctors, app developers, parents and senators come together to argue over rules for health apps, and then go their separate ways. What is this loose group called? (two words)',
            answer: 'issue network',
            acceptableAnswers: ['issue network', 'issue networks', 'an issue network'],
            hint: 'It is the looser cousin of an iron triangle.'
          },
          {
            prompt: 'The Department of Housing audits a city to make sure its grant was spent only on approved projects. What is this activity called? (two words)',
            answer: 'compliance monitoring',
            acceptableAnswers: ['compliance monitoring', 'compliance-monitoring', 'monitoring compliance'],
            hint: 'The first word means "following the rules."'
          }
        ]
      }
    },
    {
      id: 'govburea4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Who is using the power?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A new administrator is chosen, and an order tells agencies to review every climate rule: ___',
            options: ['Congress', 'President', 'Courts', 'Interest groups']
          }
        ],
        correctAnswers: ['President'],
        hint1: 'Look for appointments and executive orders.'
      }
    },
    {
      id: 'govburea4-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: the "fourth branch"**`,
      exercise: {
        questions: [
          {
            question: 'Some writers call the bureaucracy a "fourth branch" of government. Which fact about agencies best supports that label?',
            options: [
              'A single agency may write rules, enforce them and judge disputes about them',
              'Agencies are listed in Article IV, which gives them the same standing as Congress',
              'Agency heads are chosen by voters, so they do not answer to the other branches',
              'Agencies can only give advice, so they stand apart from the three real branches'
            ],
            correctAnswer: 0,
            explanation: 'The Constitution separates lawmaking, enforcement and judging, yet one agency may do something like all three. That worries people who value separation of powers. Article IV does not mention agencies, voters do not choose agency heads, and agency rules are binding.'
          },
          {
            question: 'The federal government sets standards for Medicaid and pays much of the cost, and each state runs its own program. How does this affect policymaking?',
            options: [
              'States can shape the program, but they must meet federal conditions to receive the money',
              'States have no influence, because federal employees run every Medicaid office directly',
              'States can ignore the standards, because the 10th Amendment protects their share of funds',
              'States control all of the money, because block grants come without any federal conditions'
            ],
            correctAnswer: 0,
            explanation: 'Medicaid is funded through categorical grants, which come with conditions. States make many choices inside those limits, so both levels shape the result. States run the offices themselves, and a state that breaks the conditions can lose money.'
          }
        ]
      }
    }
  ]
}
