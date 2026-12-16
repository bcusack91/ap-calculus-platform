export const govBureaucracyPart7Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea7-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 7 of 7: AP Review**

---

| In this part |
|---|
| Turning points |
| Documents and agencies |
| Key terms |
| A sample free-response question |

> 🔑 Key idea: Review the bureaucracy as a relationship. Congress delegates power to agencies, agencies use discretion, and all three branches try to hold them accountable.
      `
    },
    {
      id: 'govburea7-content',
      type: 'text' as const,
      content: `
## Turning Points

| Year | Event | Why it matters |
|---|---|---|
| 1789 | First departments created | Congress, not the Constitution, builds the bureaucracy |
| 1883 | Pendleton Act | Merit hiring begins to replace patronage |
| 1930s | New Deal agencies | Rapid growth and broad delegated discretion |
| 1965 | Executive Order 11246 | President Johnson required companies with federal contracts to practice affirmative action. It shows a president directing policy through agencies |
| 1970 | EPA created | One agency for environmental rules |
| 1974 | Budget and Impoundment Control Act | Congress limits the President's power to withhold money |
| 1982 to 1983 | Superfund investigation | Congressional oversight changes an agency's behavior |
| 2003 | Homeland Security opens | Reorganization after a crisis |
| 2025 | DOGE and large staff cuts | A president uses executive power to shrink agencies |
| 2026 | *Trump v. Slaughter* | Presidents may remove commissioners who use executive power |

**A lesson from Executive Order 11246.** It stayed in force for almost 60 years, and then President Trump revoked it in January 2025. An executive order can last a long time, but any later president can end it. A law can be repealed only by Congress and the President together, or by a two-thirds vote over a veto.
      `
    },
    {
      id: 'govburea7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the action to the tool.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Committee members question the head of the EPA for hours about missing records: ___',
            options: ['Investigation and hearings', 'Executive order', 'Power of the purse', 'Judicial review']
          },
          {
            label: 'A president requires companies that work for the government to adopt fair hiring plans, without asking Congress: ___',
            options: ['Investigation and hearings', 'Executive order', 'Power of the purse', 'Judicial review']
          }
        ],
        correctAnswers: ['Investigation and hearings', 'Executive order'],
        hint1: 'Congress is gathering information.',
        hint2: 'The President is directing the executive branch.'
      }
    },
    {
      id: 'govburea7-content-2',
      type: 'text' as const,
      content: `
## What Agencies Do, and Who Holds Them Accountable

Agencies write and enforce regulations, issue fines, testify before Congress, and take part in iron triangles and issue networks.

| Branch | Tools | Document that supports it |
|---|---|---|
| **Congress** | Laws, funding, hearings, Senate confirmation | Article I; *Federalist No. 51* |
| **President** | Appointments, removal, executive orders, budget proposals | Article II; *Federalist No. 70* |
| **Courts** | Striking down actions that go beyond the law or violate the Constitution | Article III; *Federalist No. 78* |

**Outside the branches,** interest groups comment on rules, sue and lobby. The media expose problems. States run many federal programs, and they can resist or shape them.

**Two useful contrasts**

- **Iron triangle or issue network?** An iron triangle has three stable partners: a committee, an agency and an interest group. An issue network is wide, temporary and often divided.
- **Merit or patronage?** The merit system hires for skill and protects neutrality. Patronage hires for loyalty.
      `
    },
    {
      id: 'govburea7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: courts and agencies**`,
      exercise: {
        questions: [
          {
            question: 'A judge strikes down a popular agency rule that went beyond its statute. The President is furious, but the judge keeps her job. Which document best explains why the Constitution protects her?',
            options: [
              'Federalist No. 78, which says life tenure lets judges rule against the other branches',
              'Federalist No. 70, which says that energy in the executive is needed for good government',
              'Federalist No. 10, which says that a large republic limits the power of factions',
              'Brutus No. 1, which says that the courts should have the final say over every law'
            ],
            correctAnswer: 0,
            explanation: 'Hamilton argued in Federalist No. 78 that judges who hold office during good behavior can protect the Constitution without fear. Agencies are part of the executive branch, so this independence matters when someone sues one. Federalist No. 70 defends a strong president, Federalist No. 10 is about factions, and Brutus feared federal courts.'
          }
        ]
      }
    },
    {
      id: 'govburea7-content-3',
      type: 'text' as const,
      content: `
## Key Terms

Cover the right column and test yourself.

| Term | Meaning |
|---|---|
| **Delegated discretionary authority** | Judgment that Congress allows an agency to use when it carries out a law |
| **Rulemaking authority** | An agency's power to write binding regulations |
| **Cabinet department** | One of 15 major departments, led by a secretary |
| **Independent executive agency** | One administrator, outside the Cabinet, such as the EPA |
| **Independent regulatory commission** | A board with fixed terms and members of both parties, such as the SEC |
| **Government corporation** | Sells a service, such as the Postal Service |
| **Civil service** | Career employees hired on merit |
| **Merit system, patronage** | Hiring by qualifications; hiring by political support |
| **Iron triangle** | Committee, agency and interest group in a stable alliance |
| **Issue network** | A temporary coalition around one issue |
| **Congressional oversight** | Review of how agencies carry out laws |
| **Power of the purse** | Control of agencies through money |
| **Compliance monitoring** | Checking that funds and rules are used properly |
| **Executive order** | A presidential directive to the executive branch |
| **OMB, GAO** | The President's budget office; the auditors who work for Congress |
      `
    },
    {
      id: 'govburea7-input',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: "\"To the victor belong the spoils\" described federal hiring for about 50 years. What is the practice of giving government jobs to political supporters called?",
            answer: "patronage",
            acceptableAnswers: ["patronage", "spoils system", "the spoils system", "political patronage", "spoils"],
            hint: "The slogan names it. A one-word term that begins with the letter P also works."
          },
          {
            prompt: 'The Postal Service charges for stamps and competes with private delivery companies. What type of agency is it? (two words)',
            answer: 'government corporation',
            acceptableAnswers: ['government corporation', 'government corporations', 'a government corporation'],
            hint: 'It is one of the four types, and it is run somewhat like a business.'
          },
          {
            prompt: 'A broadcaster breaks federal rules, and the agency orders it to pay $50,000. What kind of penalty has the agency issued? (one word, plural or singular)',
            answer: 'fines',
            acceptableAnswers: ['fines', 'fine', 'civil fines', 'penalties'],
            hint: 'You might pay one for an overdue library book.'
          }
        ]
      }
    },
    {
      id: 'govburea7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the action to the tool.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A spending bill says that no money may be used to enforce a new labor rule: ___',
            options: ['Investigation and hearings', 'Executive order', 'Power of the purse', 'Judicial review']
          }
        ],
        correctAnswers: ['Power of the purse'],
        hint1: 'Follow the money.'
      }
    },
    {
      id: 'govburea7-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: is the bureaucracy constitutional?**`,
      exercise: {
        questions: [
          {
            question: "Which argument best supports the claim that the modern bureaucracy fits the framers' design?",
            options: [
              'Congress creates agencies by law, and all three branches can check what they do',
              'Article II lists every agency, so the framers planned the whole bureaucracy themselves',
              'Federalist No. 10 calls for a class of permanent experts who govern without elections',
              'Agencies combine all three kinds of power, as Federalist No. 51 recommended for efficiency'
            ],
            correctAnswer: 0,
            explanation: 'Agencies rest on statutes passed by Congress, their leaders are appointed under Article II, and courts can review their actions. Article II does not list agencies, Federalist No. 10 does not call for rule by experts, and Federalist No. 51 argues for keeping powers separate.'
          },
          {
            question: "Which argument best supports the claim that the modern bureaucracy conflicts with the framers' design?",
            options: [
              'One agency may write rules, enforce them and judge disputes, which mixes separate powers',
              'Congress controls agencies so tightly that presidents cannot influence them in any way',
              'Agencies collect income taxes and declare war, which are powers the states once held',
              'Agencies follow Federalist No. 51 so closely that they are unable to make decisions'
            ],
            correctAnswer: 0,
            explanation: 'The Constitution puts lawmaking, executive and judicial power in different branches, while many agencies do some of each. Presidents influence agencies a great deal, agencies do not declare war, and checks slow agencies down without stopping them.'
          }
        ]
      }
    },
    {
      id: 'govburea7-content-4',
      type: 'text' as const,
      content: `
## Sample Question: Concept Application

> *The Department of Education issued new rules explaining how schools that receive federal money must follow Title IX. Members of the House who opposed the rules held hearings, questioned the Secretary of Education, and added a line to a spending bill that bars the department from enforcing them.*
>
> *(A) Describe the power the department used when it issued the rules.*
> *(B) Explain how the House members' actions show congressional oversight.*
> *(C) Explain how the President could respond in support of the department.*

**(A)** "The department used its rulemaking authority. Congress passed Title IX as a broad law, and the department used its discretion to write specific rules."

**(B)** "The hearings let members investigate and question the department in public. The spending bill uses the power of the purse. Because the department could not pay anyone to enforce the rules, the rules would have little effect."

**(C)** "The President could veto the spending bill. Congress would then need two-thirds of both chambers to override, so the department might keep its funding."

> 🔑 Key takeaway: For each part, name the power first, then say what it does in this situation. Use *because* whenever the question says *explain*.
      `
    },
    {
      id: 'govburea7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: name the concept**`,
      exercise: {
        questions: [
          {
            question: 'Each year the Department of Transportation checks that states spent federal highway grants only on approved projects and followed federal safety rules. Which concept does this show?',
            options: [
              'Compliance monitoring, which checks that money is used properly and regulations are obeyed',
              'Judicial review, which lets the department decide whether the grant program is constitutional',
              'Logrolling, which lets members of Congress trade votes so projects in their districts get funded',
              'Revenue sharing, which gives states federal money with almost no restrictions on how it is used'
            ],
            correctAnswer: 0,
            explanation: 'Compliance monitoring checks that funds are used properly and rules are followed. It can also slow a program down with paperwork. Courts, not agencies, exercise judicial review. Logrolling is vote trading in Congress, and revenue sharing gives states money with almost no conditions, so there would be little to check.'
          }
        ]
      }
    }
  ]
}
