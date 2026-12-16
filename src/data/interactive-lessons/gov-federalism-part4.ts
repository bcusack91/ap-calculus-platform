export const govFederalismPart4Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed4-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 4 of 7: Connections & Interactions**

---

| Section |
|---|
| Federalism and civil rights |
| How each branch shapes the balance |
| Federalism and ideology |
| Federalism and policymaking: access points |

> 🔑 Key idea: Federalism touches every other unit of the course. It helps decide whose rights are protected, where interest groups take their arguments, and why laws on the same subject differ from state to state.
      `
    },
    {
      id: 'govfed4-content',
      type: 'text' as const,
      content: `
## Federalism and Civil Rights

When the Bill of Rights was ratified in 1791, it limited only the national government. A state could restrict speech or religion without violating the First Amendment. States also decided whether slavery was legal.

The **Fourteenth Amendment** (1868) changed the structure. It told the states that they may not deny any person due process of law or the equal protection of the laws, and it gave Congress power to enforce those promises. On paper, the national government could now protect people from their own states.

For decades it rarely did. In 1896 the Supreme Court allowed "separate but equal" segregation, and Southern states kept most Black citizens from voting. Two developments finally gave the amendment force:

- **Selective incorporation.** Case by case, starting in the 1920s, the Court used the Due Process Clause to apply most of the Bill of Rights to the states. *Gideon v. Wainwright* (1963) and *McDonald v. Chicago* (2010) are required examples.
- **National action against segregation.** ***Brown v. Board of Education*** (1954) held that school segregation violates the Equal Protection Clause. Congress then passed the Civil Rights Act of 1964 and the Voting Rights Act of 1965.

Many Southern officials opposed these steps by claiming **states' rights**, the argument that the national government had no business interfering in matters reserved to the states. The result is a lesson worth remembering for essays: state power can protect liberty from a distant government, and it can also be used to deny liberty at home.
      `
    },
    {
      id: 'govfed4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Rights and the States** 🎯`,
      exercise: {
        questions: [
          {
            question: "In 1850 a state punishes a newspaper for criticizing slavery. In 2020 a state punishes a newspaper for criticizing the governor. Why could the second newspaper, but not the first, win a First Amendment case against its state?",
            options: [
              "The Fourteenth Amendment later allowed courts to apply most of the Bill of Rights to the states",
              "The Supremacy Clause was added after the Civil War, so state laws became subject to review",
              "The Tenth Amendment was repealed, so states lost their power to pass criminal laws",
              "The First Amendment was rewritten so that it names state legislatures as well as Congress"
            ],
            correctAnswer: 0,
            explanation: "In 1850 the Bill of Rights limited only the national government. The Fourteenth Amendment was ratified in 1868, and the Court later used its Due Process Clause to apply First Amendment freedoms to the states. The Supremacy Clause has been in the Constitution from the start, the Tenth Amendment is still in force, and the First Amendment has never been reworded."
          }
        ]
      }
    },
    {
      id: 'govfed4-content-2',
      type: 'text' as const,
      content: `
## How Each Branch Shapes the Balance

- **Congress** decides how much money to send, what conditions to attach and when a national law should displace state law. It can also enforce the Fourteenth Amendment, as it did with the Civil Rights Act.
- **The President and the bureaucracy** carry the laws out. The Department of Health and Human Services runs Medicaid with the states, and the Federal Emergency Management Agency (FEMA) works with governors after disasters. Presidents also choose priorities, such as how hard to enforce federal marijuana or immigration law.
- **The courts** draw the line when the two levels disagree. *McCulloch v. Maryland* widened national power, and *United States v. Lopez* limited it.
      `
    },
    {
      id: 'govfed4-content-3',
      type: 'text' as const,
      content: `
## Federalism and Ideology

In general, conservatives favor leaving more to the states on issues such as education and health care, and liberals favor a larger national role. On the exam, that general pattern is the one to use.

Real politics is messier, because people also care about results. When a party loses the national government, its state leaders often discover the Tenth Amendment.

One example is the **anti-commandeering** rule. The Supreme Court has held that Congress may not order state officials to carry out a federal program. In 1997 that rule helped conservative local sheriffs who did not want to run background checks under a federal gun law. Today, liberal "sanctuary" cities use the same rule when they decline to help federal agents enforce immigration law.

> 🔑 Key idea: Arguments about federalism often depend on which level of government holds the policy a group opposes.
      `
    },
    {
      id: 'govfed4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each amendment or case to its effect on federalism.**`,
      exercise: {
        dropdowns: [
          {
            label: "Forbids states to deny due process or equal protection, which lets national courts protect people against their own states: ___.",
            options: ["Fourteenth Amendment", "Tenth Amendment", "McCulloch v. Maryland", "Bill of Rights in 1791"]
          },
          {
            label: "Reserves powers that are not given to the national government: ___.",
            options: ["Fourteenth Amendment", "Tenth Amendment", "McCulloch v. Maryland", "Bill of Rights in 1791"]
          },
          {
            label: "Limited only the national government when it was first adopted: ___.",
            options: ["Fourteenth Amendment", "Tenth Amendment", "McCulloch v. Maryland", "Bill of Rights in 1791"]
          }
        ],
        correctAnswers: ["Fourteenth Amendment", "Tenth Amendment", "Bill of Rights in 1791"],
        hint1: "It was ratified in 1868, after the Civil War.",
        hint2: "States that resist a national policy usually cite this one.",
        hint3: "The Court did not begin applying it to the states until the twentieth century.",
        explanation: "The Fourteenth Amendment binds the states directly. The Tenth Amendment protects state authority over powers not given to the national government. The Bill of Rights originally restrained only the national government and was later applied to the states through the Fourteenth. McCulloch is the 1819 case about the national bank."
      }
    },
    {
      id: 'govfed4-content-4',
      type: 'text' as const,
      content: `
## Federalism and Policymaking

Dividing power does two things to policymaking.

**It creates access points.** A group that loses in Congress can try a state legislature, a governor, a court or a ballot measure. Supporters of legal marijuana could not change federal law, so they went to voters in Colorado and Washington in 2012 and won. Other states followed.

**It slows and complicates national policy.** Many powers are **concurrent**, meaning both levels hold them, so Washington often needs the states to cooperate. After Hurricane Katrina in 2005, federal, state and local officials disagreed about who was in charge, and help arrived late. The No Child Left Behind Act of 2001 required states that took federal school money to test students every year. States objected to the cost and the control, and in 2015 Congress replaced the law with one that gave much of the decision-making back to them.
      `
    },
    {
      id: 'govfed4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Access Points** 🎯`,
      exercise: {
        questions: [
          {
            question: "A group wants longer prison terms for drunk driving. Congress refuses to act, so the group persuades nine state legislatures to change their own laws. Which feature of federalism does this show?",
            options: [
              "Dividing power between levels gives groups more than one place to seek a policy",
              "Dividing power between levels means both must approve a policy before it takes effect",
              "The Supremacy Clause lets private groups write state laws when Congress refuses to act",
              "Devolution requires Congress to send each failed bill to the states for a vote"
            ],
            correctAnswer: 0,
            explanation: "Federalism creates multiple access points. Losing in Congress did not end the group's campaign, because criminal law is mostly a state power. Most policies need approval at only one level, the Supremacy Clause is about conflicts between federal and state law, and Congress has no duty to refer failed bills to the states."
          }
        ]
      }
    },
    {
      id: 'govfed4-content-5',
      type: 'text' as const,
      content: `
## Different States, Different Policies

Federalism also means that laws on the same subject can differ across a state line.

Before 2015, each state decided whether same-sex couples could marry, and the federal Defense of Marriage Act (1996) refused to recognize those marriages. *Obergefell v. Hodges* (2015) then required every state to license them. Abortion moved the other way. In *Dobbs v. Jackson Women's Health Organization* (2022), the Court held that the Constitution does not give a right to abortion and returned the issue to elected officials. State laws now range from near-total bans to strong protections.

Because states differ, Article IV sets rules for how they treat one another:

- The **Full Faith and Credit Clause** requires each state to honor the court rulings and public records of the others. A couple divorced in one state is divorced in all of them.
- The **Privileges and Immunities Clause** stops a state from unfairly discriminating against people from other states. It may not, for example, shut visitors out of earning a living there. Some differences are allowed, such as higher tuition for out-of-state students at public colleges.
      `
    },
    {
      id: 'govfed4-check-article4',
      type: 'multiple-choice' as const,
      content: `**Quick Check: States and One Another**`,
      exercise: {
        questions: [
          {
            question: "A court in Oregon orders a man to pay child support. He moves to Georgia and says the order no longer counts. Which clause defeats his argument?",
            options: [
              "The Full Faith and Credit Clause, because Georgia must honor Oregon's court rulings",
              "The Privileges and Immunities Clause, because new residents may not be charged higher fees",
              "The Supremacy Clause, because an Oregon court order ranks above any Georgia state law",
              "The Necessary and Proper Clause, because child support is an enumerated power of Congress"
            ],
            correctAnswer: 0,
            explanation: "Full faith and credit covers court judgments, so the Oregon order follows him to Georgia. Privileges and immunities is about unfair treatment of people from other states. The Supremacy Clause ranks federal law above state law; it does not rank one state above another. Child support is not an enumerated power."
          }
        ]
      }
    },
    {
      id: 'govfed4-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Federalism and Policymaking**`,
      exercise: {
        questions: [
          {
            prompt: "A group that loses in Congress turns to a state legislature. Each place where a group can influence policy is called an ___ point.",
            answer: "access",
            acceptableAnswers: ["access", "Access", "access points"],
            hint: "Think of a door that lets people in."
          },
          {
            prompt: "Both levels of government can tax people and build roads. Shared powers like these are called ___ powers.",
            answer: "concurrent",
            acceptableAnswers: ["concurrent", "Concurrent", "concurrent powers"],
            hint: "The word means \"happening at the same time.\""
          },
          {
            prompt: "Before 2015, a federal law refused to recognize same-sex marriages that some states allowed. It was the Defense of ___ Act.",
            answer: "Marriage",
            acceptableAnswers: ["Marriage", "marriage"],
            hint: "It was passed in 1996. The Court struck down its key section in 2013."
          }
        ]
      }
    },
    {
      id: 'govfed4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Federalism Interactions**`,
      exercise: {
        questions: [
          {
            question: "AP scenario: After Hurricane Katrina struck in 2005, federal, state, and local officials disagreed over who was responsible for evacuation and relief, and the response was badly delayed. Which concept does this best illustrate?",
            options: [
              "Shared national and state powers can complicate and slow national policymaking",
              "The Supremacy Clause lets federal agencies take over state governments completely whenever a disaster strikes",
              "Disaster relief is a reserved power, so the national government has no role in responding to hurricanes",
              "Block grants require states to return any unused disaster relief money to the federal Treasury"
            ],
            correctAnswer: 0,
            explanation: "The national, state and local governments all have disaster duties, so no single official was clearly in charge. That is the cost of shared power: national policy depends on cooperation. FEMA does not take over state governments, the national government does have a role in disasters, and block grant rules have nothing to do with the delay."
          },
          {
            question: "AP scenario: After the Supreme Court held in *Dobbs v. Jackson Women's Health Organization* (2022) that the Constitution does not confer a right to abortion, some states adopted near-total abortion bans while others passed laws protecting access. Which concept does this variation best illustrate?",
            options: [
              "Returning an issue to state legislatures lets policy differ from state to state under federalism",
              "The Supremacy Clause requires every state to adopt the same policy once the Supreme Court has ruled",
              "Selective incorporation applied one national abortion standard to every state through the Fourteenth Amendment",
              "Categorical grants force the states to adopt identical health policies in exchange for federal money"
            ],
            correctAnswer: 0,
            explanation: "Dobbs held that the Constitution does not give a right to abortion, so elected officials decide. When 50 legislatures decide, policies differ. The Supremacy Clause makes valid federal law supreme, but it does not force states to pass matching laws. Incorporation would set one national standard, which is the opposite of what happened here."
          }
        ]
      }
    }
  ]
}
