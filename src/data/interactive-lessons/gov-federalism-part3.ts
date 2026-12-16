export const govFederalismPart3Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed3-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 3 of 7: Patterns & Examples**

---

| Section |
|---|
| Dual federalism: the layer cake |
| Cooperative federalism: the marble cake |
| New federalism and devolution |
| *United States v. Lopez* and the limits of national power |

> 🔑 Key idea: The text of the Constitution has changed very little, but the balance between nation and states has shifted several times. Crises, federal money and Supreme Court decisions did the shifting.
      `
    },
    {
      id: 'govfed3-content',
      type: 'text' as const,
      content: `
## Dual Federalism: The Layer Cake (1789 to the 1930s)

For more than a century, national and state governments mostly did different jobs. Washington handled defense, foreign affairs, the mail and tariffs. States handled schools, crime, health and most business rules. Political scientists compare this to a **layer cake**, with two separate layers.

The Supreme Court helped keep the layers apart by reading the Commerce Clause narrowly. In 1918, for example, it struck down a national child labor law on the ground that making goods was a local activity, not interstate commerce.

## Cooperative Federalism: The Marble Cake (1930s to the 1960s)

The Great Depression overwhelmed the states. Under the New Deal, Congress began regulating wages and workplaces and paying for relief. The Court blocked some early New Deal laws, then changed course in 1937 and began to uphold broad national regulation of the economy.

Now the two levels worked on the same problems. Congress supplied money and rules, and states ran the programs. Interstate highways and Medicaid are good examples. This is the **marble cake**, with the two layers swirled together. Grants were what mixed the batter.

## New Federalism and Devolution (1970s on)

By the 1970s many leaders thought Washington had taken on too much. **Devolution** means returning power from the national government to the states.

- President Nixon supported revenue sharing and the first large block grants.
- President Reagan and Congress merged dozens of categorical grants into nine block grants in 1981. This push is often called the **devolution revolution** of the 1980s.
- In 1996 Congress replaced a national welfare guarantee with TANF, a block grant that let states design their own programs.

Devolution did not end national power. Money and mandates kept flowing from Washington at the same time.
      `
    },
    {
      id: 'govfed3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Federalism Eras** 🎯`,
      exercise: {
        questions: [
          {
            question: "In the 1960s, Congress created Medicaid. The national government pays much of the cost and sets basic rules, while each state runs its own program. Which idea does Medicaid best illustrate?",
            options: [
              "Cooperative federalism, because the two levels share the work of a single program",
              "Dual federalism, because health care is left entirely to the national government",
              "Devolution, because the program took power away from Washington and gave it to the states",
              "Confederal government, because states may ignore any program rule that they dislike"
            ],
            correctAnswer: 0,
            explanation: "Shared money, shared rules and state administration make Medicaid a \"marble cake\" program. Under dual federalism each level would do its own separate job. Devolution moves existing national power to the states, but Medicaid added a new national role. States that take part must follow the basic federal rules, so this is not a confederal arrangement."
          }
        ]
      }
    },
    {
      id: 'govfed3-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Federalism Eras**`,
      exercise: {
        questions: [
          {
            prompt: "In 1996 Congress ended a national welfare guarantee and gave states block grants to design their own programs. Returning power to the states in this way is called ___.",
            answer: "devolution",
            acceptableAnswers: ["devolution", "Devolution"],
            hint: "The push of the 1980s is often called the \"___ revolution.\""
          }
        ]
      }
    },
    {
      id: 'govfed3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to its era of federalism.**`,
      exercise: {
        dropdowns: [
          {
            label: "The Court strikes down a national child labor law because making goods is a local matter: ___.",
            options: ["dual federalism", "cooperative federalism", "devolution"]
          },
          {
            label: "Congress pays most of the cost of interstate highways, and states build them to federal standards: ___.",
            options: ["dual federalism", "cooperative federalism", "devolution"]
          },
          {
            label: "Dozens of narrow federal grants are merged into nine block grants that states control: ___.",
            options: ["dual federalism", "cooperative federalism", "devolution"]
          }
        ],
        correctAnswers: ["dual federalism", "cooperative federalism", "devolution"],
        hint1: "Think of two separate layers with separate jobs.",
        hint2: "Think of national money and state work swirled together.",
        hint3: "Which word means sending power back to the states?",
        explanation: "A narrow reading of national power fits dual federalism, the layer cake. Shared funding and state construction fit cooperative federalism, the marble cake. Merging categorical grants into block grants hands decisions back to the states, which is devolution."
      }
    },
    {
      id: 'govfed3-content-2',
      type: 'text' as const,
      content: `
## A Required Case: *United States v. Lopez* (1995)

**Facts.** Alfonso Lopez, a high school senior in San Antonio, brought a handgun to school. He was convicted under the federal Gun-Free School Zones Act of 1990, which made it a crime to have a gun near a school.

**Issue.** Did the Commerce Clause give Congress the power to pass that law?

**Holding.** No. By a vote of 5 to 4, the Court struck the law down.

**Reasoning.** Having a gun near a school is not an economic activity, and it does not substantially affect interstate commerce. If Congress could regulate it by arguing that guns hurt education and education affects the economy, there would be almost nothing it could not regulate. Crime and schools are areas the states traditionally control.

**Why it matters.** It was the first time since the New Deal era that the Court struck down a federal law for going beyond the commerce power. It showed that the power has limits, so it strengthened the states.

## The Balance Keeps Moving

The Court has not moved in only one direction since *Lopez*. If a question uses one of these cases, it will give you the facts and the holding.

| Case | Result | Who gained |
|---|---|---|
| *United States v. Morrison* (2000) | Congress could not use the commerce power to let victims of gender-based violence sue their attackers in federal court | States |
| *Gonzales v. Raich* (2005) | Congress could ban marijuana even when it was grown at home for medical use | Nation |
| *NFIB v. Sebelius* (2012) | The health care law's penalty for going without insurance was valid as a tax, but Congress could not threaten all of a state's existing Medicaid money | Both, in part |
      `
    },
    {
      id: 'govfed3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Court and the Balance** 🎯`,
      exercise: {
        questions: [
          {
            question: "How did the reasoning in *United States v. Lopez* differ from the Court's earlier approach in the decades after 1937?",
            options: [
              "The Court said the commerce power has limits and does not reach activity that is not economic",
              "The Court said the Tenth Amendment had been repealed, so states have no reserved powers",
              "The Court said states may ignore any federal law that affects schools or local crime",
              "The Court said Congress may regulate any activity that could affect the economy in some way"
            ],
            correctAnswer: 0,
            explanation: "After 1937 the Court upheld broad uses of the commerce power for nearly sixty years. Lopez drew a line: possessing a gun near a school is not economic activity. The idea that anything with some effect on the economy can be regulated is the argument the Court rejected. The Court did not say states can ignore federal laws; it said this federal law was outside the powers of Congress."
          }
        ]
      }
    },
    {
      id: 'govfed3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: The Lopez Case**`,
      exercise: {
        questions: [
          {
            prompt: "In United States v. Lopez, the government defended the Gun-Free School Zones Act as a use of the ___ Clause.",
            answer: "Commerce",
            acceptableAnswers: ["Commerce", "commerce", "commerce clause", "interstate commerce"],
            hint: "This clause lets Congress regulate trade among the states."
          },
          {
            prompt: "Lopez limited Congress and left gun possession near schools to the ordinary criminal laws of the ___.",
            answer: "states",
            acceptableAnswers: ["states", "States", "state", "state governments"],
            hint: "Crime and education are traditionally reserved powers."
          }
        ]
      }
    },
    {
      id: 'govfed3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Federalism Eras**`,
      exercise: {
        questions: [
          {
            question: "Congress passes a law making it a federal crime to skip school, arguing that an educated workforce helps the national economy. Opponents sue. Which case gives them their strongest argument?",
            options: [
              "United States v. Lopez, which held that possessing a gun near a school is not economic activity that substantially affects interstate commerce",
              "McDonald v. Chicago, which held that the Second Amendment bars any federal regulation of firearms near schools",
              "Gonzales v. Raich, which held that Congress may regulate local possession of any good that has some effect on commerce",
              "McCulloch v. Maryland, which held that the Necessary and Proper Clause lets Congress pass any criminal law that it considers useful for regulating interstate commerce"
            ],
            correctAnswer: 0,
            explanation: "In Lopez the government made nearly the same argument: schools affect the economy, so Congress may regulate what happens there. The Court rejected it because the activity was not economic and the link to commerce was too distant. McCulloch reads national power broadly, but it still requires a law to be tied to a listed power. McDonald is about the Second Amendment and state gun laws, and Raich upheld a national law, so neither helps the opponents."
          },
          {
            question: "Colorado allows adults to buy marijuana for recreational use. Recreational marijuana is still illegal under federal law, and a state-licensed grower is prosecuted in federal court. Which part of the Constitution most directly lets the prosecution go forward?",
            options: [
              "The Supremacy Clause, because a valid federal law takes precedence over a conflicting state law",
              "The Tenth Amendment, because drug policy is a reserved power that the federal government may enforce only with state consent",
              "The Full Faith and Credit Clause, because every state must honor the drug laws of the other states",
              "The Necessary and Proper Clause, because it lets states carry out federal laws in whatever way they choose"
            ],
            correctAnswer: 0,
            explanation: "The Supremacy Clause makes a valid federal law superior to a conflicting state law, so a state license is no defense in federal court. Legal state markets keep operating mainly because federal officials have usually chosen not to prosecute. The Tenth Amendment does not let a state cancel a valid federal law, and the Full Faith and Credit Clause is about states respecting one another's records and court rulings."
          }
        ]
      }
    }
  ]
}
