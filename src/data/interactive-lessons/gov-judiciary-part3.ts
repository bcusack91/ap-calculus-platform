export const govJudiciaryPart3Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic3-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 3 of 7: Patterns & Examples**

---

| Section |
|---|
| How the Court's direction has shifted |
| The 14 required cases |
| Activism on both sides |

> 🔑 Key idea: The Constitution's words rarely change, but the Court's direction does. Most shifts follow changes in who sits on the Court.
      `
    },
    {
      id: 'govjudic3-content',
      type: 'text' as const,
      content: `
## How the Court's Direction Has Shifted

Historians often name a period after its chief justice. You do not need every era. These four show the pattern.

**The Marshall Court (1801 to 1835)** built up national power. *Marbury v. Madison* established judicial review, and *McCulloch v. Maryland* upheld implied powers and federal supremacy.

**The *Lochner* era (about 1897 to 1937)** protected business from regulation. The Court struck down many state and federal economic laws. In *Lochner v. New York* (1905), for example, it threw out a limit on bakers' working hours, saying it interfered with the freedom to make contracts. It also struck down parts of the early New Deal. In 1937 the Court reversed direction and began to uphold economic regulation.

**The Warren Court (1953 to 1969)** expanded individual rights. It ended legal school segregation, barred school-sponsored prayer, protected student speech and gave poor defendants the right to a lawyer.

**The Roberts Court (2005 to today)** has moved in a conservative direction. It has protected gun rights and political spending. After three appointments by President Trump, it overruled the national right to abortion in 2022.
      `
    },
    {
      id: 'govjudic3-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Direction of the Court**`,
      exercise: {
        questions: [
          {
            prompt: "For about forty years before 1937, the Court struck down many laws on wages and working hours. In 1937 it began to ___ laws like these.",
            answer: "uphold",
            acceptableAnswers: ["uphold", "Uphold", "support", "approve", "allow", "upholding"],
            hint: "It is the opposite of \"strike down.\""
          }
        ]
      }
    },
    {
      id: 'govjudic3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each description to the Court.**`,
      exercise: {
        dropdowns: [
          {
            label: "Its rulings gave the national government room to grow and gave courts the power of judicial review: ___.",
            options: ["Marshall Court", "Warren Court", "Roberts Court"]
          },
          {
            label: "It ended legal school segregation and expanded the rights of people accused of crimes: ___.",
            options: ["Marshall Court", "Warren Court", "Roberts Court"]
          },
          {
            label: "It protected corporate political spending and held that there is no constitutional right to abortion: ___.",
            options: ["Marshall Court", "Warren Court", "Roberts Court"]
          }
        ],
        correctAnswers: ["Marshall Court", "Warren Court", "Roberts Court"],
        hint1: "Marbury and McCulloch were decided in this period.",
        hint2: "Brown and Gideon were decided in this period.",
        hint3: "Citizens United and Dobbs were decided in this period.",
        explanation: "John Marshall's Court strengthened the national government and the judiciary. Earl Warren's Court is known for civil rights and the rights of the accused. John Roberts's Court has generally moved in a conservative direction."
      }
    },
    {
      id: 'govjudic3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: The Lochner Era**`,
      exercise: {
        questions: [
          {
            question: "From 1897 to 1937 the Court struck down many laws that regulated business. Why do scholars describe this period as judicial activism, even though its results pleased conservatives?",
            options: [
              "Activism describes a willingness to strike down laws, whichever side benefits",
              "Activism describes rulings that expand civil rights, which these cases did",
              "Activism describes deference to Congress, which these cases showed",
              "Activism describes any decision that was made before the New Deal"
            ],
            correctAnswer: 0,
            explanation: "Activism is about how courts use their power, not about which side wins. The Court repeatedly overruled the choices of elected lawmakers. Deferring to Congress would be restraint, and these cases concerned business regulation, not the expansion of civil rights."
          }
        ]
      }
    },
    {
      id: 'govjudic3-content-2',
      type: 'text' as const,
      content: `
## The 14 Required Cases

You need the facts, issue, holding and reasoning of each one. Here they are by topic.

| Topic | Cases |
|---|---|
| **Power of the courts** | *Marbury v. Madison* (1803): judicial review |
| **Nation and states** | *McCulloch v. Maryland* (1819): implied powers and supremacy. *United States v. Lopez* (1995): a limit on the commerce power |
| **Speech and press** | *Schenck v. United States* (1919): speech creating a "clear and present danger" may be limited. *Tinker v. Des Moines* (1969): students keep free speech rights at school. *New York Times Co. v. United States* (1971): a heavy presumption against government censorship before publication |
| **Religion** | *Engel v. Vitale* (1962): no school-sponsored prayer. *Wisconsin v. Yoder* (1972): Amish families may end formal schooling after eighth grade |
| **Rights applied to the states** | *Gideon v. Wainwright* (1963): a lawyer for poor defendants facing felony charges. *McDonald v. Chicago* (2010): the right to bear arms |
| **Equal protection and elections** | *Brown v. Board of Education* (1954): no school segregation. *Baker v. Carr* (1962): federal courts may hear challenges to redistricting. *Shaw v. Reno* (1993): voters may challenge districts drawn only on the basis of race |
| **Campaign finance** | *Citizens United v. FEC* (2010): independent political spending by corporations and unions is protected speech |

Five of the fourteen, from *Brown* to *Tinker*, came from the Warren Court.

Any other case on the exam, such as *Roe* or *Dobbs*, comes with a summary. You will be asked to compare it with a required case, so spend your study time on these fourteen.
      `
    },
    {
      id: 'govjudic3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Choosing a Required Case** 🎯`,
      exercise: {
        questions: [
          {
            question: "A question describes a new case: a public school suspended a student for wearing a T-shirt with a political slogan. Which required case is the best comparison?",
            options: [
              "Tinker v. Des Moines, because it also concerned peaceful political expression by a student",
              "Engel v. Vitale, because it also concerned the actions of officials at a public school",
              "Schenck v. United States, because it also concerned a person who criticized the government",
              "New York Times Co. v. United States, because it also concerned a message in print"
            ],
            correctAnswer: 0,
            explanation: "Tinker protected students who wore black armbands to protest a war, so the facts and the clause match closely. Engel happened in a school but is about the Establishment Clause. Schenck is about speech during wartime and danger to the country. The New York Times case is about stopping publication before it happens."
          }
        ]
      }
    },
    {
      id: 'govjudic3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Required Cases**`,
      exercise: {
        questions: [
          {
            prompt: "A man charged with a felony cannot afford a lawyer, so the state must provide one. The required case is ___ v. Wainwright.",
            answer: "Gideon",
            acceptableAnswers: ["Gideon", "gideon", "Gideon v. Wainwright"],
            hint: "It was decided in 1963."
          },
          {
            prompt: "A group sues because its state has not redrawn legislative districts for 60 years. The case holding that federal courts may hear this kind of suit is ___ v. Carr.",
            answer: "Baker",
            acceptableAnswers: ["Baker", "baker", "Baker v. Carr"],
            hint: "It was decided in 1962."
          }
        ]
      }
    },
    {
      id: 'govjudic3-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Limits on the Court**`,
      exercise: {
        questions: [
          {
            question: "After the Supreme Court's 1954 ruling in Brown v. Board of Education, officials in several states kept schools segregated for years, and the Court itself had called only for desegregation 'with all deliberate speed.' Which limit on the Court's power does this best illustrate?",
            options: [
              "States and the president can delay carrying out a judicial decision they oppose",
              "Congress can pass a law removing the Court's jurisdiction to hear that type of case on appeal",
              "A constitutional amendment can be ratified by the states to reverse the Court's interpretation",
              "New appointments can shift the ideological balance of the Court over time"
            ],
            correctAnswer: 0,
            explanation: "The Court cannot enforce its own rulings. After Brown, officials in several states delayed for years, and the ruling had little effect in those places until Congress and the President acted. Removing jurisdiction, amending the Constitution and making new appointments are also real limits on the Court, but none of them describes officials failing to carry out a decision."
          }
        ]
      }
    },
    {
      id: 'govjudic3-content-3',
      type: 'text' as const,
      content: `
## Activism on Both Sides

It is easy to assume that "activist" means "liberal." The record says otherwise.

| Period | What the Court did | Which side was pleased |
|---|---|---|
| *Lochner* era | Struck down laws regulating business | Conservatives |
| Warren Court | Rejected the "separate but equal" precedent and expanded rights of the accused | Liberals |
| Roberts Court | Struck down campaign spending limits and overruled *Roe v. Wade* | Conservatives |

In each period, critics complained that unelected judges were replacing the people's choices with their own. In each period, supporters answered that the Constitution required the result.

The other side of the story is restraint. After 1937, for example, the Court usually left economic policy to Congress.
      `
    },
    {
      id: 'govjudic3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Comparing Brown and Dobbs** 🎯`,
      exercise: {
        questions: [
          {
            question: "What do *Brown v. Board of Education* (1954) and *Dobbs v. Jackson Women's Health Organization* (2022) have in common?",
            options: [
              "In each, the Court rejected a precedent that had stood for decades",
              "In each, the Court expanded a right protected by the Fourteenth Amendment",
              "In each, the Court was unanimous in its reading of the Constitution",
              "In each, the Court returned an issue to the state legislatures to decide"
            ],
            correctAnswer: 0,
            explanation: "Brown rejected \"separate but equal,\" which dated from 1896, and Dobbs overruled Roe, which dated from 1973. Brown expanded a right, while Dobbs held that a claimed right does not exist. Brown was unanimous, and Dobbs was not. Only Dobbs returned an issue to legislatures."
          }
        ]
      }
    }
  ]
}
