export const govFederalismPart7Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed7-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 7 of 7: AP Review**

---

| Section |
|---|
| The story in eight events |
| Two required cases side by side |
| Terms to know |
| Free-response strategy |

> 🔑 Key idea: Federalism divides power between the national government and the states. You need the clauses that draw the line, the documents that argue about it (Federalist No. 39, Federalist No. 51 and Brutus No. 1), the cases that moved it (*McCulloch v. Maryland* and *United States v. Lopez*), and the grants and mandates Washington uses to influence states.
      `
    },
    {
      id: 'govfed7-content',
      type: 'text' as const,
      content: `
## The Story in Eight Events

You will not be asked for dates alone. Learn which way each event moved the balance.

| Event | What changed | Who gained |
|---|---|---|
| Articles of Confederation (1781) | Congress could not tax or enforce laws | States |
| Constitution (takes effect 1789) | Congress can tax, regulate interstate commerce and make supreme law | Nation |
| *McCulloch v. Maryland* (1819) | Implied powers approved, and states may not tax the national bank | Nation |
| Fourteenth Amendment (1868) | States must respect due process and equal protection | Nation |
| The Court's shift in 1937 | Broad use of the commerce power upheld | Nation |
| Devolution (1980s and 1990s) | Block grants give states more control | States |
| *United States v. Lopez* (1995) | The commerce power has limits | States |
| *Dobbs* (2022) | Abortion policy returns to elected officials, mostly in the states | States |

The pattern: national power grew most after a crisis (the failure of the Articles, the Civil War, the Great Depression). Since the 1980s the movement has gone in both directions.
      `
    },
    {
      id: 'govfed7-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Cause and Effect**`,
      exercise: {
        questions: [
          {
            prompt: "McCulloch v. Maryland and the Fourteenth Amendment both moved the balance in the same direction. Which level of government gained power, national or state?",
            answer: "national",
            acceptableAnswers: ["national", "National", "the national government", "national government", "federal", "the federal government"],
            hint: "One let Congress create a bank, and the other lets courts protect people against their own states."
          },
          {
            prompt: "The amendment that lets national courts stop a state from denying equal protection is the ___ Amendment.",
            answer: "14th",
            acceptableAnswers: ["14th", "fourteenth", "14", "Fourteenth", "XIV", "14th amendment", "fourteenth amendment"],
            hint: "It was ratified in 1868, after the Civil War."
          }
        ]
      }
    },
    {
      id: 'govfed7-content-2',
      type: 'text' as const,
      content: `
## Two Required Cases Side by Side

| | *McCulloch v. Maryland* (1819) | *United States v. Lopez* (1995) |
|---|---|---|
| **Facts** | Congress created a bank, and Maryland taxed it | A student brought a gun to school and was charged under a federal law |
| **Clause** | Necessary and Proper, and Supremacy | Commerce |
| **Holding** | Congress may create a bank, and a state may not tax it | Congress went beyond the commerce power |
| **Reasoning** | A bank is a useful means to listed powers, and "the power to tax involves the power to destroy" | Having a gun near a school is not economic activity |
| **Effect** | National power grows | State power is protected |

Both cases ask the same question: is this law connected closely enough to a power the Constitution lists? In *McCulloch* the answer was yes. In *Lopez* it was no.

If the SCOTUS Comparison question pairs one of these with a case you have never seen, such as *Gonzales v. Raich* (2005), the exam will summarize the new case for you. Your job is to explain how the reasoning is similar or different.
      `
    },
    {
      id: 'govfed7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Comparing the Cases**`,
      exercise: {
        questions: [
          {
            prompt: "In McCulloch, the Court approved a power that the Constitution does not list but that helps carry out listed ones. This is an ___ power.",
            answer: "implied",
            acceptableAnswers: ["implied", "Implied", "implied power"],
            hint: "It comes from the Necessary and Proper Clause."
          },
          {
            prompt: "In Lopez, the Court said the activity Congress tried to regulate was not ___ in nature.",
            answer: "economic",
            acceptableAnswers: ["economic", "Economic", "commercial", "commerce"],
            hint: "Think about what the Commerce Clause covers."
          }
        ]
      }
    },
    {
      id: 'govfed7-content-3',
      type: 'text' as const,
      content: `
## Terms to Know

**The kinds of power**

- **Enumerated:** listed in the Constitution
- **Implied:** inferred from the Necessary and Proper Clause
- **Reserved:** left to the states by the Tenth Amendment
- **Concurrent:** held by both levels

**The history**

- **Dual federalism:** separate jobs, the layer cake, until the 1930s
- **Cooperative federalism:** shared programs, the marble cake, from the New Deal on
- **Devolution:** returning power to the states

**The tools**

- **Categorical grant:** money for a narrow purpose with detailed rules
- **Block grant:** money for a broad area with few rules
- **Revenue sharing:** money with almost no rules
- **Mandate:** a federal requirement on the states, called unfunded when no money comes with it
- **Condition of aid:** something a state must do to keep its federal money
- **Preemption:** valid federal law displacing state law

**The effect**

- **Multiple access points:** divided power gives people more places to influence policy
      `
    },
    {
      id: 'govfed7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Fourteenth Amendment** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the importance of the 14th Amendment (1868) for modern federalism?",
            options: [
              "Its Due Process and Equal Protection Clauses let federal courts hold states to national rights standards, as in Brown and McDonald",
              "Its Citizenship Clause let each state define its own citizenship rules, as the Court held in Dred Scott v. Sandford and Plessy v. Ferguson",
              "Its Equal Protection Clause applies only to the federal government, so the Court relied on the Tenth Amendment in Brown v. Board and McDonald",
              "Its enforcement clause let states veto federal civil rights laws, which the Court confirmed in Marbury v. Madison and McCulloch v. Maryland"
            ],
            correctAnswer: 0,
            explanation: "The Fourteenth Amendment limits the states directly. Brown used the Equal Protection Clause to end school segregation, and McDonald used the Due Process Clause to apply the Second Amendment to the states. The Citizenship Clause reversed Dred Scott by making people born in the country citizens. The enforcement clause gives power to Congress, not a veto to the states."
          }
        ]
      }
    },
    {
      id: 'govfed7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each description to the case.**`,
      exercise: {
        dropdowns: [
          {
            label: "A state may not tax a bank that Congress had the power to create: ___.",
            options: ["McCulloch v. Maryland", "United States v. Lopez", "Brown v. Board of Education", "McDonald v. Chicago"]
          },
          {
            label: "Congress may not use the commerce power to ban guns near schools: ___.",
            options: ["McCulloch v. Maryland", "United States v. Lopez", "Brown v. Board of Education", "McDonald v. Chicago"]
          },
          {
            label: "The right to keep and bear arms applies to the states through the Fourteenth Amendment: ___.",
            options: ["McCulloch v. Maryland", "United States v. Lopez", "Brown v. Board of Education", "McDonald v. Chicago"]
          }
        ],
        correctAnswers: ["McCulloch v. Maryland", "United States v. Lopez", "McDonald v. Chicago"],
        hint1: "The dispute was over a national bank.",
        hint2: "A high school student was charged under a federal law.",
        hint3: "The case challenged a city handgun ban.",
        explanation: "McCulloch rests on implied powers and the Supremacy Clause. Lopez limited the Commerce Clause. McDonald incorporated the Second Amendment against the states. Brown is about equal protection and school segregation. All four are required cases."
      }
    },
    {
      id: 'govfed7-content-4',
      type: 'text' as const,
      content: `
## Free-Response Strategy

**Practice prompt (concept application).** *In 1984 Congress passed the National Minimum Drinking Age Act. It withheld part of a state's highway funds unless the state set its drinking age at 21. Within a few years every state had complied.*

*(A) Describe the power Congress used. (B) Explain how the law shows the relationship between the national government and the states. (C) Explain what a state that opposed the law could do.*

**(A)** Congress used its spending power. It attached a condition to grant money because it could not simply set a drinking age, which is a reserved power.

**(B)** Power is shared. Congress influenced state policy through money, but each state legislature still had to change its own law. Because states rely on highway funds, the balance tilted toward the national government.

**(C)** A state could refuse the money and keep its own drinking age. It could sue, as South Dakota did, although the Court upheld the condition in 1987. Or it could lobby Congress for a grant with fewer strings.

Each answer names a concept and then ties it to a fact in the scenario. Naming the concept alone does not earn the *explain* points.
      `
    },
    {
      id: 'govfed7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: McCulloch and Lopez** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which statement correctly compares *McCulloch v. Maryland* and *United States v. Lopez*?",
            options: [
              "McCulloch approved a use of implied power, while Lopez found a law outside the commerce power",
              "McCulloch limited Congress to listed powers, while Lopez widened the commerce power",
              "McCulloch let Maryland tax the national bank, while Lopez barred states from regulating guns",
              "McCulloch and Lopez both upheld federal laws against claims of state authority"
            ],
            correctAnswer: 0,
            explanation: "McCulloch allowed Congress to create a bank as a means to its listed powers, so national power grew. Lopez struck down the Gun-Free School Zones Act because having a gun near a school is not economic activity, so state authority was protected. The Court did not let Maryland tax the bank, and only McCulloch upheld a federal law."
          }
        ]
      }
    },
    {
      id: 'govfed7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Free Response**`,
      exercise: {
        questions: [
          {
            question: "In *NFIB v. Sebelius* (2012), the Supreme Court considered a law that would have taken away all of a state's existing Medicaid money if the state refused to expand the program. The Court held that this part of the law was unconstitutional. Which statement best explains the effect of the decision on federalism?",
            options: [
              "Spending conditions may not be coercive, so Congress could not pull all existing Medicaid funds and states were free to decline the expansion",
              "The commerce power covers health care, so no condition is coercive and Congress could require states to expand Medicaid and penalize state officials who refused",
              "Conditions on federal spending are never reviewable by courts, so states must accept every condition attached to federal money and cannot decline the expansion",
              "The Tenth Amendment bars all federal health spending, so states must now fund Medicaid on their own"
            ],
            correctAnswer: 0,
            explanation: "Congress may attach conditions to money, but the states must have a real choice. Losing every Medicaid dollar left them none, so the Court treated the threat as force. Expansion became optional, and some states declined. The decision did not free Congress from limits, did not stop courts from reviewing conditions and did not end federal health spending."
          },
          {
            question: "Argument essay prompt: \"Develop an argument about whether modern federalism balances national and state power well.\" A student argues that it does not. Which opposing view should the student be ready to answer?",
            options: [
              "Modern federalism is adequately balanced, since cases like Lopez and Morrison limit federal power while incorporation protects rights nationwide",
              "Modern federalism is adequately balanced, since the states now hold most powers they had under the Articles of Confederation",
              "Modern federalism is inadequately balanced, since Congress can now commandeer state legislatures and officers whenever it chooses",
              "Modern federalism is adequately balanced, since the Supreme Court has stopped deciding federalism cases and left every dispute to negotiation between governors and Congress"
            ],
            correctAnswer: 0,
            explanation: "The best opposing view is accurate and directly challenges the thesis. Lopez limited the commerce power, and incorporation protects rights in every state, so a reader could say the balance works. The states do not have the powers they held under the Articles, Congress may not simply command state legislatures, and the Court continues to decide federalism cases."
          }
        ]
      }
    }
  ]
}
