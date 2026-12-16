export const govJudiciaryPart4Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic4-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 4 of 7: Connections & Interactions**

---

| Section |
|---|
| How Congress can limit the Court |
| The President and the Court |
| The Court, agencies and the states |
| The Court and the public |

> 🔑 Key idea: The Court can strike down what the other branches do, but it needs them to carry out its rulings. Congress, presidents and states all have ways to push back.
      `
    },
    {
      id: 'govjudic4-content',
      type: 'text' as const,
      content: `
## How Congress Can Limit the Court

Suppose most members of Congress hate a Supreme Court ruling. What can they do?

- **Pass a new law.** If the Court interpreted a *statute*, Congress can rewrite it. In 2007 the Court read a pay discrimination law narrowly and ruled against Lilly Ledbetter. In 2009 Congress changed the law.
- **Propose an amendment.** If the Court interpreted the *Constitution*, an ordinary law will not be enough. In 1895 the Court struck down a national income tax. The Sixteenth Amendment, ratified in 1913, allowed one.
- **Take away jurisdiction.** Article III gives the Court appellate jurisdiction "with such Exceptions" as Congress makes. Under this **Exceptions Clause**, Congress can remove some types of cases from the Court's appeals. It has seldom used this power.
- **Change the Court's size or membership.** The Constitution does not say how many justices there should be. Congress has kept the number at nine since 1869. The Senate also confirms nominees, and each new justice can shift the balance.

In 1937 President Franklin Roosevelt asked Congress to add up to six justices because the Court kept striking down New Deal laws. This **court-packing plan** failed. But around the same time the Court began to uphold those laws, so many historians think that the pressure mattered.
      `
    },
    {
      id: 'govjudic4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Choosing the Right Tool** 🎯`,
      exercise: {
        questions: [
          {
            question: "The Supreme Court rules that the First Amendment bars a federal law limiting certain political ads. A majority in Congress wants to restore the limits. Which step could reverse the ruling itself?",
            options: [
              "Ratifying a constitutional amendment, because the Court was interpreting the Constitution",
              "Passing the same law again, because a newer statute always replaces an older court ruling",
              "Passing a joint resolution, because Congress may overrule constitutional decisions by vote",
              "Cutting the pay of the justices, because the Court must respond to pressure from Congress"
            ],
            correctAnswer: 0,
            explanation: "A ruling based on the Constitution can be reversed only by an amendment or by the Court itself. A new statute works when the Court was only interpreting a statute. Congress cannot vote to overrule a constitutional decision, and Article III forbids cutting judges' pay."
          },
          {
            question: "Why has the Supreme Court had nine justices since 1869?",
            options: [
              "Congress set the number by law and has not changed it since then",
              "Article III sets the number, so a change would require an amendment",
              "The Court votes on its own size at the start of each annual term",
              "The President sets the number by executive order after an election"
            ],
            correctAnswer: 0,
            explanation: "The Constitution creates \"one supreme Court\" and leaves its size to Congress, which has changed the number several times, most recently in 1869. That is why Franklin Roosevelt asked Congress to approve his plan in 1937. Neither the Court nor the President can set the number alone."
          }
        ]
      }
    },
    {
      id: 'govjudic4-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Checks on the Court**`,
      exercise: {
        questions: [
          {
            prompt: "Franklin Roosevelt's 1937 proposal to add up to six justices is known as the court-___ plan.",
            answer: "packing",
            acceptableAnswers: ["packing", "Packing", "court-packing"],
            hint: "Think of filling a suitcase."
          },
          {
            prompt: "Congress passes a law saying that the Supreme Court may no longer hear appeals in one type of case. Congress is limiting the Court's appellate ___.",
            answer: "jurisdiction",
            acceptableAnswers: ["jurisdiction", "Jurisdiction"],
            hint: "It means the authority to hear a case."
          }
        ]
      }
    },
    {
      id: 'govjudic4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the check on the Court.**`,
      exercise: {
        dropdowns: [
          {
            label: "The Court reads a job-safety statute narrowly, and Congress rewrites the statute: ___.",
            options: ["new legislation", "constitutional amendment", "judicial appointments", "delayed implementation"]
          },
          {
            label: "The Court strikes down the income tax, and the states approve a change to the Constitution: ___.",
            options: ["new legislation", "constitutional amendment", "judicial appointments", "delayed implementation"]
          },
          {
            label: "The President and Senate fill three seats with judges who share their views: ___.",
            options: ["new legislation", "constitutional amendment", "judicial appointments", "delayed implementation"]
          }
        ],
        correctAnswers: ["new legislation", "constitutional amendment", "judicial appointments"],
        hint1: "The dispute is about the meaning of a statute.",
        hint2: "The dispute is about the meaning of the Constitution.",
        hint3: "The membership of the Court changes.",
        explanation: "Congress can answer a reading of a statute by changing the statute. A reading of the Constitution can be reversed by amendment. New appointments can change the balance of the Court. Delayed implementation happens when presidents or states are slow to carry out a ruling."
      }
    },
    {
      id: 'govjudic4-content-2',
      type: 'text' as const,
      content: `
## The President and the Court

**Appointments** are the President's strongest influence. Justices serve for life, so a president's choices can shape the law for decades after that president leaves office.

**Arguing cases.** The **Solicitor General**, a Justice Department official, represents the national government before the Supreme Court.

**Enforcement.** The Court relies on the executive branch to carry out its rulings. In 1957 the governor of Arkansas used the National Guard to keep nine Black students out of Little Rock's Central High School. President Eisenhower sent in the Army to enforce the court order. Other presidents have been less willing. In 1832, after a ruling that protected the Cherokee Nation from Georgia's laws, Andrew Jackson did nothing to support it. A famous line is attributed to him, "John Marshall has made his decision; now let him enforce it," but there is no reliable evidence that he said it.

**Being checked.** The Court also limits presidents. In *United States v. Nixon* (1974), it ordered President Nixon to hand over tape recordings that he wanted to keep secret. He resigned about two weeks later. In 2026 the Court ruled that an emergency powers law did not allow President Trump to impose broad tariffs.

## Agencies and the States

People who lose in Congress or at a federal agency can take the fight to court. They may argue that an agency rule goes beyond what Congress authorized.

The Court also settles disputes between the nation and the states. It sided with national power in *McCulloch* and with the states in *Lopez*.

## The Court and the Public

Justices do not run for office, so the Court's power rests on **legitimacy**, the public's belief that its decisions deserve to be obeyed. When rulings look political to many people, trust falls, and calls to change the Court grow louder.
      `
    },
    {
      id: 'govjudic4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Presidents and the Court**`,
      exercise: {
        questions: [
          {
            question: "A president serves one four-year term and appoints two justices, ages 49 and 51. Which statement best explains the long-term effect?",
            options: [
              "The justices may shape the law for decades, long after the president has left office",
              "The justices must step down when the next president is sworn in and names new ones",
              "The justices must vote as that president directs for as long as they serve on the Court",
              "The justices will serve ten-year terms, so their influence will end soon after hers does"
            ],
            correctAnswer: 0,
            explanation: "Life tenure means an appointment can outlast a presidency by thirty years. Justices do not leave when a president does and have no fixed terms. Nor can a president direct their votes, which is why presidents are sometimes disappointed by the justices they chose."
          }
        ]
      }
    },
    {
      id: 'govjudic4-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Checks on the Court**`,
      exercise: {
        questions: [
          {
            question: "Angered by Supreme Court rulings on prayer in public schools, members of Congress introduce a bill that would bar the Supreme Court from hearing any appeal involving school prayer. Which check on the judiciary does this bill represent?",
            options: [
              "Removing the Court's jurisdiction over a category of cases",
              "Amending a federal statute to override the Court's reading of that statute",
              "Ratifying a constitutional amendment that reverses the Court's earlier rulings",
              "Impeaching and then removing the justices who joined the majority opinions"
            ],
            correctAnswer: 0,
            explanation: "The bill uses the Exceptions Clause of Article III to remove one type of case from the Court's appellate jurisdiction. The school prayer rulings, including the required case Engel v. Vitale, interpreted the Constitution, so changing a statute would not reverse them. The bill does not propose an amendment, and it does not try to remove any justice."
          }
        ]
      }
    },
    {
      id: 'govjudic4-check-enforce',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Who Carries Out a Ruling?**`,
      exercise: {
        questions: [
          {
            question: "A court orders a state to stop separating students by race, and the governor refuses. Based on the Little Rock example, what does the court most need?",
            options: [
              "Support from the executive branch, because courts have no force of their own",
              "Support from a majority of the state's voters, because rulings need public approval",
              "A second ruling from the same court, because the first is only a recommendation",
              "A new law from the state legislature, because courts may not give orders to states"
            ],
            correctAnswer: 0,
            explanation: "Federalist No. 78 says that the courts have neither force nor will. In Little Rock, the President supplied the force. A court order is binding without a vote of the public or the state legislature, and it is not a recommendation."
          }
        ]
      }
    }
  ]
}
