export const govFederalismPart5Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed5-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 5 of 7: Change Over Time**

---

| Section |
|---|
| From the Articles to the Civil War |
| Reconstruction to the New Deal |
| The New Deal to today |

> 🔑 Key idea: National power has grown since 1789, but not in a straight line. Wars, economic crises and social movements pushed power toward Washington, and courts, Congress and the states have sometimes pushed it back.
      `
    },
    {
      id: 'govfed5-content',
      type: 'text' as const,
      content: `
## From the Articles to the Civil War (1781 to 1865)

**A government too weak to govern.** Under the Articles of Confederation, Congress could not tax, regulate trade or enforce its own laws. States put tariffs on one another's goods. When indebted farmers in western Massachusetts rose up in **Shays' Rebellion** (1786 to 1787), Congress could not raise an army to respond. The rebellion helped convince leaders to meet in Philadelphia in 1787 and write a new Constitution.

**National power grows through the Court.** Chief Justice John Marshall led the Court from 1801 to 1835. *McCulloch v. Maryland* (1819) approved implied powers and confirmed that valid federal law is supreme.

**States resist.** In the Virginia and Kentucky Resolutions (1798 to 1799), Madison and Jefferson argued that states could object to federal laws they believed were unconstitutional. South Carolina went further in 1832. It declared a federal tariff void inside the state, an idea called **nullification**. President Jackson threatened to use force, Congress lowered the tariff, and the state backed down. But in 1832, when the Court ruled in *Worcester v. Georgia* that Georgia had no authority over Cherokee land, Georgia refused to obey and Jackson did not act to support the decision.

**The Civil War settles part of the question.** Eleven states claimed a right to leave the Union over slavery. The Union victory in 1865 ended serious claims that a state may secede or cancel a federal law. It did not settle how much power Congress should have over everyday matters.
      `
    },
    {
      id: 'govfed5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Articles** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the federalism crisis of 1781-1789 under the Articles of Confederation?",
            options: [
              "The confederation Congress could not tax, regulate commerce, or enforce its laws, so it could not pay war debts or respond to Shays' Rebellion",
              "Congress under the Confederation taxed citizens so heavily, through tariffs, excises, and levies, that farmers rose up in Shays' Rebellion",
              "The national courts struck down so many state laws that the states demanded a convention to restore their sovereignty",
              "The President vetoed most acts of Congress, which left the national government unable to act on trade or debt"
            ],
            correctAnswer: 0,
            explanation: "The Confederation's problem was weakness. Congress could only ask the states for money, could not control trade and had no way to enforce its laws, so it could not pay its debts or put down Shays' Rebellion. It could not levy taxes at all, and the Articles created no national president and no national court system."
          }
        ]
      }
    },
    {
      id: 'govfed5-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Early Conflicts**`,
      exercise: {
        questions: [
          {
            prompt: "A 1786 uprising of indebted farmers in Massachusetts showed that the Confederation Congress could not raise an army. It is known as ___ Rebellion.",
            answer: "Shays'",
            acceptableAnswers: ["Shays'", "Shays", "Shay's", "Shays' Rebellion", "Shays Rebellion", "shays’"],
            hint: "It is named after Daniel, one of its leaders."
          },
          {
            prompt: "In 1832 South Carolina declared that a federal tariff had no force inside the state. The claim that a state may cancel a federal law is called ___.",
            answer: "nullification",
            acceptableAnswers: ["nullification", "Nullification"],
            hint: "The word is related to \"null,\" meaning without effect."
          }
        ]
      }
    },
    {
      id: 'govfed5-content-2',
      type: 'text' as const,
      content: `
## Reconstruction to the New Deal (1865 to 1937)

Three amendments rewrote the relationship between the nation and the states. The Thirteenth (1865) abolished slavery. The Fourteenth (1868) required states to provide due process and equal protection. The Fifteenth (1870) barred states from denying the vote because of race.

Enforcement soon faded. Federal troops stopped protecting Reconstruction governments in the South in 1877, and states built a system of segregation that the Court accepted in 1896. On the economy, the Court also limited government. It read the commerce power narrowly, and it struck down parts of the early New Deal, including the National Industrial Recovery Act in 1935.

**1937 was the turning point.** President Franklin Roosevelt proposed adding justices to the Court. The plan failed in Congress, but the Court began to uphold New Deal laws, including national protection for labor unions. Dual federalism was ending.

## The New Deal to Today

- **1937 to the 1960s: shared programs grow.** Congress used the commerce power and grants to build a large national role in the economy, health care and civil rights.
- **1970s to the 1990s: devolution.** Presidents Nixon and Reagan, and later President Clinton working with a Republican Congress, gave states more control through block grants.
- **1995 on: the Court sets some limits.** *United States v. Lopez* (1995) limited the commerce power. *NFIB v. Sebelius* (2012) held that Congress could not threaten to take away all of a state's existing Medicaid money to make it expand the program. Expansion became a choice, and some states declined.
- **Recent flashpoints.** During the COVID-19 pandemic, governors set most rules on closing schools and businesses, while Congress supplied much of the money. In 2022, *Dobbs* returned abortion policy to the states.
      `
    },
    {
      id: 'govfed5-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Long View** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which pair of events moved the balance in opposite directions?",
            options: [
              "The Court upheld New Deal labor laws in 1937, and the Court decided United States v. Lopez in 1995",
              "The states ratified the Fourteenth Amendment in 1868, and Congress passed the Civil Rights Act of 1964",
              "The Court decided McCulloch v. Maryland in 1819, and the Union won the Civil War in 1865",
              "Congress passed welfare block grants in 1996, and the Court returned abortion policy to the states in 2022"
            ],
            correctAnswer: 0,
            explanation: "The 1937 decisions widened the commerce power and strengthened the national government. Lopez limited that same power and strengthened the states. In each of the other pairs, both events pushed the same way: the Fourteenth Amendment and the Civil Rights Act both increased national power over states, McCulloch and the Union victory both strengthened the nation, and block grants and Dobbs both gave states more control."
          }
        ]
      }
    },
    {
      id: 'govfed5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Turning Points**`,
      exercise: {
        questions: [
          {
            prompt: "After 1937 the Court stopped treating national and state powers as two separate layers. The older system that was ending is called ___ federalism.",
            answer: "dual",
            acceptableAnswers: ["dual", "Dual", "dual federalism"],
            hint: "It is compared to a layer cake."
          },
          {
            prompt: "In NFIB v. Sebelius, the Court said Congress could not force states to expand a health program by threatening all of their existing funds. The program is ___.",
            answer: "Medicaid",
            acceptableAnswers: ["Medicaid", "medicaid"],
            hint: "It covers people with low incomes and is run jointly with the states."
          }
        ]
      }
    },
    {
      id: 'govfed5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each event to the period it belongs to.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congress asks the states for money, and most of them do not pay in full: ___.",
            options: ["Articles of Confederation", "dual federalism", "cooperative federalism", "devolution"]
          },
          {
            label: "The Court strikes down an early New Deal law because it reaches business inside a state: ___.",
            options: ["Articles of Confederation", "dual federalism", "cooperative federalism", "devolution"]
          },
          {
            label: "Congress funds highways and Medicaid, and the states run the programs: ___.",
            options: ["Articles of Confederation", "dual federalism", "cooperative federalism", "devolution"]
          }
        ],
        correctAnswers: ["Articles of Confederation", "dual federalism", "cooperative federalism"],
        hint1: "In which period did Congress have no power to tax?",
        hint2: "The Court was still protecting two separate layers.",
        hint3: "Look for shared money and shared work.",
        explanation: "Under the Articles, Congress could only request money. Before 1937 the Court kept national power out of business it considered local, which is dual federalism. Shared programs mark cooperative federalism. Devolution came later and moved control back toward the states."
      }
    },
    {
      id: 'govfed5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Change Over Time**`,
      exercise: {
        questions: [
          {
            question: "A historian claims that 1937 changed federalism more than any other year in the twentieth century. Which evidence best supports the claim?",
            options: [
              "Before 1937 the Court blocked several national economic laws, and afterward it upheld them for decades",
              "Before 1937 the Bill of Rights applied to every state, and afterward it applied only to Congress",
              "Before 1937 Congress had no power to tax, and afterward an amendment allowed it to do so",
              "Before 1937 states could not run their own schools, and afterward the Court gave them that power"
            ],
            correctAnswer: 0,
            explanation: "The change in how the Court read the commerce power opened the way for national labor, civil rights and environmental laws. The other statements get the history wrong: incorporation expanded the reach of the Bill of Rights over time, Congress has been able to tax since 1789, and states have always run schools."
          },
          {
            question: "After *NFIB v. Sebelius* (2012), some states expanded Medicaid and others did not. What does this outcome best illustrate?",
            options: [
              "Conditions on federal money must leave states a real choice, so their policies may differ",
              "Congress has no power to attach any conditions to the money that it gives the states",
              "The Supremacy Clause lets states cancel a federal health law that they believe is unwise",
              "States gained the power to control how the national government spends its own tax revenue"
            ],
            correctAnswer: 0,
            explanation: "The Court held that threatening all of a state's existing Medicaid funds went beyond encouragement and became force. Once expansion was optional, states chose differently. Congress may still attach reasonable conditions, as it did with the drinking age. States may decline an offer of money, but they may not cancel a federal law."
          }
        ]
      }
    }
  ]
}
