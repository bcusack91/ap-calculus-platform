export const govSeparationOfPowersPart1Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep1-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers & Checks and Balances

**Part 1 of 7: Core Concepts**

---

In this part you will learn:

- where the idea of separated powers came from
- what each branch does
- why Madison wanted the branches to *overlap*

> 🔑 Key idea: **Separation of powers** gives each branch its own job. **Checks and balances** give each branch ways to limit the others. The exam treats them as two ideas that work together, so be ready to tell them apart.
      `
    },
    {
      id: 'govsep1-content',
      type: 'text' as const,
      content: `
## Where the Idea Came From

The framers had lived under a king, and they had read political philosophers who warned about concentrated power. The most important on this topic was the French writer **Baron de Montesquieu**. In *The Spirit of the Laws* (1748) he divided government into three powers: making laws, carrying them out, and judging disputes. If one person holds both of the first two, he argued, "there can be no liberty." A ruler who writes the laws *and* enforces them can write any rule he likes and use it against his enemies.

## Three Branches, Three Jobs

The first three articles of the Constitution each open by placing one kind of power in one branch. These openings are called **vesting clauses**.

| Article | Branch | Main job | Examples of its powers |
|---|---|---|---|
| I | Legislative (Congress) | Makes laws | Taxes, spends, declares war, regulates interstate commerce |
| II | Executive (president) | Carries out laws | Commands the military, makes treaties, appoints officials |
| III | Judicial (federal courts) | Interprets laws | Decides cases about the Constitution and federal law |

Federal agencies, such as the Environmental Protection Agency, are not a fourth branch in the Constitution. Congress creates them by law, and they operate within the executive branch.
      `
    },
    {
      id: 'govsep1-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: why divide power?**`,
      exercise: {
        questions: [
          {
            question: "A proposed state constitution would let the governor write criminal laws and also command the police who enforce them. What would Montesquieu say?",
            options: [
              "Liberty is in danger, because one person would both make the law and carry it out",
              "Liberty is safe, because one person can act more quickly than a legislature can",
              "Liberty is in danger, because only judges should be allowed to write criminal laws",
              "Liberty is safe, because the governor would be elected by the people of the state"
            ],
            correctAnswer: 0,
            explanation: "Montesquieu warned against uniting legislative and executive power in the same hands. Speed and elections do not solve the problem, because the governor could still write rules to suit himself. He did not think judges should make laws."
          }
        ]
      }
    },
    {
      id: 'govsep1-input',
      type: 'input-boxes' as const,
      content: `**Check: sources and structure**`,
      exercise: {
        questions: [
          {
            prompt: "Which article of the Constitution describes the powers of Congress? Give the Roman numeral.",
            answer: "I",
            acceptableAnswers: ["I", "Article I", "1", "Article 1"],
            hint: "Lawmaking came first in the framers' minds."
          },
          {
            prompt: "Name the French philosopher who argued that liberty depends on dividing government into three powers.",
            answer: "Montesquieu",
            acceptableAnswers: ["Montesquieu", "Baron de Montesquieu", "montesquieu"],
            hint: "He wrote The Spirit of the Laws."
          }
        ]
      }
    },
    {
      id: 'govsep1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which branch does each job belong to?**`,
      exercise: {
        dropdowns: [
          {
            label: "Setting the federal income tax rate: ___",
            options: ["Legislative", "Executive", "Judicial"]
          },
          {
            label: "Directing the armed forces during a war: ___",
            options: ["Legislative", "Executive", "Judicial"]
          },
          {
            label: "Deciding whether a federal law violates the First Amendment: ___",
            options: ["Legislative", "Executive", "Judicial"]
          }
        ],
        correctAnswers: ["Legislative", "Executive", "Judicial"],
        hint1: "Article I gives the power to tax.",
        hint2: "Article II names the commander in chief.",
        hint3: "Article III covers cases that arise under the Constitution.",
        explanation: "Congress makes law, the president carries it out, and the courts interpret it."
      }
    },
    {
      id: 'govsep1-content-2',
      type: 'text' as const,
      content: `
## Madison's Problem

Writing rules on paper was not enough for James Madison. In *Federalist No. 48* he said that "parchment barriers" would not stop one branch from grabbing power. He worried most about the legislature, because it controls the money and can claim to speak for the people.

His solution appears in ***Federalist No. 51***, a required document. He started with human nature: "If men were angels, no government would be necessary." People are not angels, so the system should use their ambition instead of hoping for their virtue. Give each branch the tools to defend itself, and officials who want to protect their own power will resist the others. In his words, "Ambition must be made to counteract ambition."

## Shared Powers

That is why the Constitution does *not* completely separate the branches. Each one has a small share in the work of the others.

- The president has a role in lawmaking, through the **veto**.
- The Senate has a role in executive choices, through **confirmation** and treaty approval.
- The courts have a role in both, through **judicial review**.

## A Double Security

Madison pointed to a second division of power, between the national government and the states. Power is first split between two levels of government, and then split again among branches at each level. He called the result "a double security" for "the rights of the people." A group that wants to abuse power would have to capture many separate institutions at once.

> 🔑 Key takeaway: Separation of powers hands out the jobs. Checks and balances make the branches share just enough power to stop one another.
      `
    },
    {
      id: 'govsep1-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: Madison's reasoning**`,
      exercise: {
        questions: [
          {
            question: "Why did Madison want officials in each branch to have \"ambition\"?",
            options: [
              "Officials who want higher office will cooperate with the other branches to pass more laws",
              "Officials with strong goals will be virtuous enough to make checks on power unnecessary",
              "Officials protecting their own branch's power will resist overreach by the other branches",
              "Officials seeking fame will move the government toward a single powerful leader"
            ],
            correctAnswer: 2,
            explanation: "Madison did not expect officials to be angels. He designed a system in which self-interest does useful work: each branch defends its own turf, which keeps the others in their place."
          }
        ]
      }
    },
    {
      id: 'govsep1-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the document**`,
      exercise: {
        questions: [
          {
            prompt: "An essay says the Constitution works because it sets one official's ambition against another's. Which Federalist Paper makes this argument? Give its number.",
            answer: "51",
            acceptableAnswers: ["51", "No. 51", "Federalist 51", "Federalist No. 51"],
            hint: "It is the same paper that says government would be unnecessary \"if men were angels.\""
          }
        ]
      }
    },
    {
      id: 'govsep1-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: shared powers**`,
      exercise: {
        questions: [
          {
            question: "Which feature of the Constitution best shows *shared* powers, not complete separation?",
            options: [
              "Congress is the only branch that can write a tax law",
              "The president can veto a bill that Congress has passed",
              "The Supreme Court decides its cases without the president",
              "Members of Congress may not serve in the president's Cabinet"
            ],
            correctAnswer: 1,
            explanation: "The veto gives the executive a role in lawmaking, which is mainly a legislative job. The other choices keep the branches apart: each describes something one branch does alone or a rule that keeps people from serving in two branches."
          },
          {
            question: "A political movement wins control of the presidency and wants to silence its critics. Which situation shows Madison's \"double security\" at work?",
            options: [
              "The president's party also wins both chambers of Congress and the states adopt its plans",
              "The president replaces the Cabinet, and the new secretaries carry out the orders faster",
              "Voters reelect the president, and Congress votes to expand the powers of the office",
              "Federal courts block one of its orders, and several states refuse to help carry out others"
            ],
            correctAnswer: 3,
            explanation: "The double security combines checks among the branches with the division of power between the nation and the states. Here a federal court is one barrier and the states are another. The other choices describe power coming together."
          }
        ]
      }
    }
  ]
}
