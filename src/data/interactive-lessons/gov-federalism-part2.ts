export const govFederalismPart2Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed2-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 2 of 7: Key Processes**

---

| Section |
|---|
| Grants: how federal money reaches the states |
| Strings attached: conditions, mandates and preemption |
| Who prefers which funding tool |

> 🔑 Key idea: Much of modern federalism is about money. Federal funds made up about a third of all state government revenue in fiscal year 2024. The rules attached to that money let Congress shape policies it could not order the states to adopt.
      `
    },
    {
      id: 'govfed2-content',
      type: 'text' as const,
      content: `
## Grants: How Federal Money Reaches the States

Schools, highways and health care are run mostly by the states, but the national government helps pay for them. The main question about any grant is how much freedom the state gets.

**Categorical grants** are for a specific purpose, and the national government sets detailed rules for spending the money. Head Start, for example, pays for preschool programs for children from low-income families. Head Start money may not be spent on anything else. Categorical grants are the most common form of federal aid, and the national government prefers them because it keeps control.

**Block grants** are for a broad area, with few rules. Temporary Assistance for Needy Families (TANF), created by the 1996 welfare reform law, gives each state a fixed sum, and the state designs much of its own welfare program. The Community Development Block Grant works the same way for housing and neighborhood projects. States prefer block grants because they keep more control.

**Revenue sharing** gives states money with almost no rules. Congress ran a general revenue sharing program from 1972 to 1986. It is the least used form of funding today.

A way to remember the order: from categorical grants to block grants to revenue sharing, federal control falls and state freedom rises.
      `
    },
    {
      id: 'govfed2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Types of Grants** 🎯`,
      exercise: {
        questions: [
          {
            question: "Congress combines twelve separate health programs, each with its own rules, into one fund that states may spend on any public health need. Which change does this describe?",
            options: [
              "Categorical grants are replaced by a block grant, which gives states more control over spending",
              "A block grant is replaced by categorical grants, which give states more control over spending",
              "Revenue sharing is replaced by mandates, which give Congress less control over spending",
              "Block grants are replaced by revenue sharing, which gives Congress more control over spending"
            ],
            correctAnswer: 0,
            explanation: "Twelve narrow programs with their own rules are categorical grants. One fund for a broad area with few rules is a block grant, so states gain control. It is not revenue sharing, because the money must still go to public health."
          }
        ]
      }
    },
    {
      id: 'govfed2-content-2',
      type: 'text' as const,
      content: `
## Strings Attached

**Conditions of aid.** Congress can offer money and require something in return. In 1984 it wanted every state to set a drinking age of 21, but drinking ages are a reserved power. So the **National Minimum Drinking Age Act** held back part of the highway money of any state that allowed drinking under 21. Every state had raised its age by 1988. South Dakota sued, and in 1987 the Supreme Court upheld the condition, reasoning that a small penalty was encouragement and not force.

**Mandates.** A mandate is a requirement the national government places on the states. Some come with money. An **unfunded mandate** does not. The Americans with Disabilities Act (1990), for example, requires state and local governments to make their buildings and services accessible, and they pay most of the cost. After complaints from governors and mayors, Congress passed the Unfunded Mandates Reform Act of 1995, which makes it harder, though not impossible, to impose costly new mandates without paying for them.

## Preemption: When Federal Law Displaces State Law

Because of the Supremacy Clause, a valid federal law can push aside state law on the same subject. This is called **preemption**. Sometimes Congress says so directly. Sometimes a court finds that a state law conflicts with a federal one.

Congress can also choose to leave room for the states. The federal minimum wage, for example, is only a floor, so a state may set a higher one. The Clean Air Act generally stops states from writing their own pollution rules for new cars, but it lets California ask the Environmental Protection Agency for permission, called a **waiver**, to set stricter rules. Other states may then adopt California's rules. What Congress allows, it can also fight over: in 2025 Congress and the President canceled several of California's waivers, and California and other states went to court to challenge that decision.
      `
    },
    {
      id: 'govfed2-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Strings Attached**`,
      exercise: {
        questions: [
          {
            prompt: "A federal law orders every city to install new equipment at polling places and provides no money to do it. This is an ___ mandate.",
            answer: "unfunded",
            acceptableAnswers: ["unfunded"],
            hint: "A 1995 reform act tried to limit this kind of requirement."
          }
        ]
      }
    },
    {
      id: 'govfed2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Federalism in Action**`,
      exercise: {
        questions: [
          {
            question: "The federal minimum wage is \\$7.25 an hour. A state sets its own minimum wage at \\$15. An employer argues that the state law is void under the Supremacy Clause. Why is the employer most likely wrong?",
            options: [
              "Congress set a floor and left states free to go higher, so there is no conflict between the two laws",
              "Wages are a reserved power, so Congress has no authority to set any minimum wage",
              "The Supremacy Clause applies only to treaties, so state laws always prevail over federal statutes",
              "The state law was passed later, and the more recent of two conflicting laws always controls"
            ],
            correctAnswer: 0,
            explanation: "A state law falls to federal law only when the two conflict or Congress has taken over the subject. An employer who pays \\$15 obeys both laws, and Congress chose to set only a minimum. Congress can regulate wages under its commerce power, so the claim that it has no authority is wrong. The Supremacy Clause covers the Constitution and federal statutes as well as treaties, and the date of a state law does not let it override a federal one."
          }
        ]
      }
    },
    {
      id: 'govfed2-content-3',
      type: 'text' as const,
      content: `
## Who Prefers Which Funding Tool

| Tool | Rules on the states | Who prefers it | How common |
|---|---|---|---|
| **Revenue sharing** | Almost none | States | Least used |
| **Block grants** | Few | States | Used for some broad programs |
| **Categorical grants** | Detailed | National government | Most common |
| **Mandates** | A requirement, with or without money | National government | Common |

Notice what the drinking-age law shows about the balance of power. Congress could not order the states to change a reserved power, yet it got the result it wanted by using money. National policy still depended on each state legislature passing its own law, so the states kept a real role.

States push back in three ways. They ask for block grants with fewer strings. They sue when they think a condition goes too far. And they can refuse the money, which is legal but expensive.
      `
    },
    {
      id: 'govfed2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Who Prefers Which Tool?** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best explains why state governments generally prefer block grants while the national government generally prefers categorical grants?",
            options: [
              "Block grants let states set their own priorities, while categorical grants let Washington control how money is spent",
              "Block grants must be repaid to the Treasury with interest, while categorical grants are gifts that states never have to account for",
              "Block grants come with more detailed federal rules, while categorical grants let states spend the money on any purpose they choose",
              "Block grants are the most commonly used form of federal aid, while categorical grants are rarely used by Congress today"
            ],
            correctAnswer: 0,
            explanation: "The difference is control. A block grant has few rules, so state officials set priorities. A categorical grant spells out how the money is used, so the national government keeps control. Neither one is a loan. Categorical grants carry more rules and are the more common form of aid, so the statements that reverse those facts are wrong."
          }
        ]
      }
    },
    {
      id: 'govfed2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Funding Tools**`,
      exercise: {
        questions: [
          {
            prompt: "Federal highway money is cut for any state that refuses to adopt a certain law. The state requirement attached to the money is called a ___ of aid.",
            answer: "condition",
            acceptableAnswers: ["condition", "Condition", "conditions"],
            hint: "It is also described as a \"string attached\" to the grant."
          },
          {
            prompt: "A federal program pays states only to test drinking water for lead, under detailed federal rules. This is a ___ grant.",
            answer: "categorical",
            acceptableAnswers: ["categorical", "Categorical", "categorical grant", "categorical grants"],
            hint: "The purpose is narrow and the national government keeps control."
          }
        ]
      }
    },
    {
      id: 'govfed2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each description to the funding tool.**`,
      exercise: {
        dropdowns: [
          {
            label: "Money for one specific purpose, with detailed federal rules: ___.",
            options: ["categorical grant", "block grant", "revenue sharing", "unfunded mandate"]
          },
          {
            label: "Money for a broad area such as community development, with few rules: ___.",
            options: ["categorical grant", "block grant", "revenue sharing", "unfunded mandate"]
          },
          {
            label: "Money with almost no rules on its use, the least used form of funding: ___.",
            options: ["categorical grant", "block grant", "revenue sharing", "unfunded mandate"]
          }
        ],
        correctAnswers: ["categorical grant", "block grant", "revenue sharing"],
        hint1: "This tool leaves the national government with the most control over spending.",
        hint2: "TANF is an example.",
        hint3: "Congress ran a general program of this kind from 1972 to 1986.",
        explanation: "Categorical grants are narrow and closely regulated. Block grants cover a broad area and leave many choices to the states. Revenue sharing has almost no restrictions. An unfunded mandate is a requirement that comes without money, so it is not a way of sending funds to states."
      }
    },
    {
      id: 'govfed2-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Money and the Balance of Power**`,
      exercise: {
        questions: [
          {
            question: "Congress threatens to withhold 5 percent of highway funds from any state that does not ban texting while driving. Traffic law is a reserved power. Which statement best explains how this affects the balance of power?",
            options: [
              "It moves influence toward the national government, because states that depend on the money have a strong reason to comply",
              "It moves influence toward the states, because only state legislatures may decide how highway funds are raised",
              "It has no effect on the balance, because Congress may already write traffic laws under the Tenth Amendment",
              "It ends the states' role, because the Supremacy Clause turns any condition of aid into a direct order to the states"
            ],
            correctAnswer: 0,
            explanation: "This works like the National Minimum Drinking Age Act. Congress cannot easily command the states on a reserved power, but it can attach a condition to money, and states that rely on the money usually go along. The Tenth Amendment reserves traffic law to the states, so it does not give Congress that power. A condition is an offer, not an order, so a state may still refuse the money."
          }
        ]
      }
    }
  ]
}
