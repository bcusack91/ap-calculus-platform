export const govCivilRightsPart7Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr7-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 7 of 7: AP Review**

---

| In this part |
|---|
| The timeline in three stages |
| Brown and Shaw side by side |
| Key terms |
| How to write about civil rights |

> 🔑 Key idea: Know two required cases very well, *Brown v. Board of Education* and *Shaw v. Reno*. Know two required documents, "Letter from a Birmingham Jail" and the Emancipation Proclamation. Most civil rights questions can be answered with those four and the Equal Protection Clause.
      `
    },
    {
      id: 'govcivr7-content',
      type: 'text' as const,
      content: `
## Stage 1: Promise and Betrayal (1863 to 1953)

| Year | Event | Direction |
|---|---|---|
| 1863 | Emancipation Proclamation | Protects |
| 1865 to 1870 | 13th, 14th and 15th Amendments | Protects |
| 1883 | *Civil Rights Cases*: the 14th Amendment covers only state action | Restricts |
| 1896 | *Plessy v. Ferguson*: separate but equal | Restricts |
| 1920 | 19th Amendment | Protects |
| 1948 | Armed forces ordered to desegregate | Protects |

## Stage 2: The Movement (1954 to 1968)

| Year | Event |
|---|---|
| **1954** | ***Brown v. Board of Education*** strikes down segregated public schools |
| 1955 to 1956 | Montgomery bus boycott |
| 1962 | ***Baker v. Carr*** opens federal courts to districting cases |
| **1963** | **"Letter from a Birmingham Jail"** and the March on Washington |
| 1964 | Civil Rights Act and 24th Amendment |
| 1965 | Voting Rights Act |
| 1968 | Fair Housing Act |
      `
    },
    {
      id: 'govcivr7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which year?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A unanimous Court says that separate schools for Black and white children can never be equal: ___',
            options: ['1954', '1964', '1965', '1972', '1993', '2015', '2023']
          }
        ],
        correctAnswers: ['1954'],
        hint1: 'It came ten years before the Civil Rights Act.'
      }
    },
    {
      id: 'govcivr7-content-2',
      type: 'text' as const,
      content: `
## Stage 3: Wider Claims, New Limits (1971 to Now)

| Year | Event |
|---|---|
| 1971 | *Reed v. Reed*: equal protection covers sex discrimination |
| 1972 | Title IX |
| 1978 | *Bakke*: no racial quotas in admissions |
| 1990 | Americans with Disabilities Act |
| **1993** | ***Shaw v. Reno***: districts explained only by race can be challenged |
| 2013 | *Shelby County v. Holder* ends preclearance in practice |
| 2015 | *Obergefell v. Hodges*: same-sex marriage |
| 2022 | *Dobbs* overrules *Roe* and returns abortion policy to the states |
| 2023 | *Students for Fair Admissions v. Harvard* ends race-conscious admissions |
| 2025 | Executive Order 11246, on affirmative action by federal contractors, is revoked |
| 2026 | *Louisiana v. Callais* narrows Section 2 of the Voting Rights Act |

**What to take from it.** After the 1960s, two arguments run side by side. One says equal protection should reach more groups. The other says government should stop using race at all, even to help. You can see both in the cases above.
      `
    },
    {
      id: 'govcivr7-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "Roe v. Wade stood from 1973 to 2022. Name the case that overruled it.",
            answer: "Dobbs v. Jackson Women's Health Organization",
            acceptableAnswers: ["Dobbs", "Dobbs v. Jackson", "Dobbs v Jackson", "Dobbs vs. Jackson", "Dobbs vs Jackson", "Dobbs v. Jackson Women's Health Organization", "Dobbs v Jackson Women's Health Organization"],
            hint: "The case came from Mississippi. The first name begins with D."
          }
        ]
      }
    },
    {
      id: 'govcivr7-content-3',
      type: 'text' as const,
      content: `
## The Two Required Cases Side by Side

| | *Brown v. Board of Education* (1954) | *Shaw v. Reno* (1993) |
|---|---|---|
| **Facts** | Black children had to attend separate schools | A state drew a long, narrow majority-Black district |
| **Clause** | Equal Protection | Equal Protection |
| **Holding** | Segregated public schools are unconstitutional | A district explained only by race can be challenged |
| **Vote** | 9 to 0 | 5 to 4 |
| **Reasoning** | Separation by race is harmful in itself | Sorting voters by race is suspicious, even if the goal is to help |
| **Effect** | Reversed *Plessy* for public schools, though enforcement took years | Limited the use of race in redistricting |

**Pair them with documents**

- *Brown* fits "Letter from a Birmingham Jail." King wrote nine years later, when many of the promises of *Brown* had not been kept.
- *Brown* also fits *Federalist No. 78*, since independent judges ruled against powerful majorities in many states.
- *Shaw* fits questions about representation, along with *Baker v. Carr*.
      `
    },
    {
      id: 'govcivr7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: what Brown changed**`,
      exercise: {
        questions: [
          {
            question: "A state opens two new public schools, one for each of two ethnic groups, with the same budget, buildings and teachers' pay. The state says that this is equal. How does Brown v. Board of Education apply?",
            options: [
              'The plan fails, because Brown said that separation by race is unequal in itself',
              'The plan passes, because Brown required only that the schools get equal funding',
              'The plan passes, because Brown applied to railroad cars and not to public schools',
              'The plan fails, because Brown said that only Congress may open public schools'
            ],
            correctAnswer: 0,
            explanation: 'Brown rejected "separate but equal" in public education. Equal buildings and budgets do not save the plan, because separation itself causes the harm. Railroad cars were the issue in Plessy, and states and local governments run public schools.'
          }
        ]
      }
    },
    {
      id: 'govcivr7-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: 'Thurgood Marshall argued this case before the Supreme Court and later joined the Court himself. It ended "separate but equal" in public schools. Name the required case.',
            answer: 'Brown v. Board of Education',
            acceptableAnswers: ['Brown v. Board of Education', 'Brown v. Board', 'Brown v Board of Education', 'Brown v Board', 'brown v. board of education', 'brown v. board', 'Brown'],
            hint: 'The other party was the Board of Education of Topeka, Kansas.'
          },
          {
            prompt: "After the 1990 census North Carolina drew a long, narrow district that followed a highway. In 1993 the Court ruled that voters could challenge it. Name the case.",
            answer: "Shaw v. Reno",
            acceptableAnswers: ["Shaw", "Shaw v. Reno", "Shaw v Reno", "Shaw vs. Reno", "Shaw vs Reno"],
            hint: "The second name belongs to the Attorney General at the time, Janet."
          }
        ]
      }
    },
    {
      id: 'govcivr7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which year?**`,
      exercise: {
        dropdowns: [
          {
            label: 'The Court says that voters may challenge a district whose strange shape can be explained only by race: ___',
            options: ['1954', '1964', '1965', '1972', '1993', '2015', '2023']
          }
        ],
        correctAnswers: ['1993'],
        hint1: 'It was two years before United States v. Lopez (1995).'
      }
    },
    {
      id: 'govcivr7-content-4',
      type: 'text' as const,
      content: `
## Key Terms

Cover the right column and test yourself.

| Term | Meaning |
|---|---|
| **Equal Protection Clause** | No state may deny any person the equal protection of the laws |
| **State action** | The 14th Amendment limits government, not private people |
| **Separate but equal** | The doctrine of *Plessy*, rejected in *Brown* |
| ***De jure* segregation** | Required by law |
| ***De facto* segregation** | Exists in practice, without a law |
| **Affirmative action** | Policies meant to correct unequal opportunity in schools and jobs |
| **Civil disobedience** | Breaking an unjust law openly and peacefully and accepting the penalty |
| **Title II, Title VII** | Parts of the Civil Rights Act of 1964: public accommodations; employment |
| **Title IX** | A 1972 law banning sex discrimination in education that receives federal money |
| **Preclearance** | Federal approval before changing voting rules. Not in use since *Shelby County* (2013) |
| **Majority-minority district** | A district where a minority group makes up most of the voters |
      `
    },
    {
      id: 'govcivr7-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Which year?**`,
      exercise: {
        dropdowns: [
          {
            label: 'Congress uses its commerce power to ban discrimination in hotels, restaurants and jobs: ___',
            options: ['1954', '1964', '1965', '1972', '1993', '2015', '2023']
          }
        ],
        correctAnswers: ['1964'],
        hint1: 'It was one year before the Voting Rights Act.'
      }
    },
    {
      id: 'govcivr7-content-5',
      type: 'text' as const,
      content: `
## Writing About Civil Rights

**Supreme Court comparison.** If the new case is about schools or separation by race, think of *Brown*. If it is about race in drawing districts, think of *Shaw*. If it is about unequal district populations, think of *Baker*. Name the clause first, then compare one fact from each case.

**Argument essay.** Choose a document that makes an *argument*. "Letter from a Birmingham Jail" argues for direct action. *Federalist No. 78* argues for independent courts. The 14th Amendment sets a rule you can apply.

**A sample paragraph.** "The federal government should enforce voting rights even when states object. The 15th Amendment gives Congress the power to enforce it by law. When enforcement was weak, from the 1890s to 1965, poll taxes and literacy tests kept most Black Southerners from voting. This shows that a right without enforcement is not a real right."

Count the jobs that paragraph does: claim, document, specific evidence, reasoning. All it still needs is an opposing view and a rebuttal.

> 🔑 Key takeaway: Be precise. Name the clause, name the case, and say who acted.
      `
    },
    {
      id: 'govcivr7-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: which essay plan works?**`,
      exercise: {
        questions: [
          {
            question: 'Prompt: "Develop an argument that explains whether the Equal Protection Clause should allow universities to consider race in admissions." Which plan would earn the most points?',
            options: [
              'Take a side, use the 14th Amendment and a specific case, explain the link, and answer the strongest objection',
              'Take both sides, quote the 14th Amendment twice, list several cases, and end by asking Congress to decide it',
              'Take a side, summarize the history of the 14th Amendment, and say that the other side is clearly mistaken',
              'Take a side, describe news coverage of the 2023 decision, and explain how you feel about college admissions'
            ],
            correctAnswer: 0,
            explanation: 'This plan covers the claim, two pieces of evidence, reasoning and a rebuttal. Either side can earn full points. Refusing to choose a side loses the thesis point. Summary without reasoning, or dismissing the other side without an argument, loses more. News coverage and feelings are not course evidence.'
          }
        ]
      }
    }
  ]
}
