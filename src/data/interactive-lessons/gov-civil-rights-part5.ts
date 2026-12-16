export const govCivilRightsPart5Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr5-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 5 of 7: Change Over Time**

---

| In this part |
|---|
| Reconstruction: promises |
| Jim Crow: promises broken |
| The movement: promises enforced |
| Wider claims and shifting rulings |

> 🔑 Key idea: Civil rights have not grown in a straight line. Government has restricted the rights of minority groups at some times and protected them at others. Your job is to explain what caused each turn.
      `
    },
    {
      id: 'govcivr5-content',
      type: 'text' as const,
      content: `
## Reconstruction (1865 to 1877): Promises

The Emancipation Proclamation (1863) freed enslaved people in the rebelling states, and the Union victory made that freedom real. Then came three amendments.

| Amendment | Promise |
|---|---|
| **13th** (1865) | No slavery |
| **14th** (1868) | Citizenship, due process, equal protection |
| **15th** (1870) | No racial discrimination in voting |

For a few years federal troops enforced these promises in the South. Black men voted in large numbers, and more than a dozen served in Congress.

**How it ended.** After the disputed election of 1876, the parties made a deal: Republicans kept the presidency, and the last federal troops stopped protecting Republican governments in the South. Without enforcement, Southern states could ignore the new amendments.

**The Court helped undo them.** In the *Civil Rights Cases* (1883) it ruled that the 14th Amendment limits only state action, so Congress could not use it to ban discrimination by private businesses.
      `
    },
    {
      id: 'govcivr5-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "Reconstruction produced the 13th Amendment in 1865 and the 15th in 1870. In 1868 came the one between them. What did its best-known clause promise everyone? (two words)",
            answer: "equal protection",
            acceptableAnswers: ["equal protection", "equal protection of the laws", "Equal Protection Clause", "the Equal Protection Clause"],
            hint: "Brown v. Board of Education was based on this clause."
          }
        ]
      }
    },
    {
      id: 'govcivr5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which period?**`,
      exercise: {
        dropdowns: [
          {
            label: 'Federal troops are stationed in the South, and Black candidates win seats in Congress for the first time: ___',
            options: ['Reconstruction', 'Jim Crow era', 'Civil rights movement', 'Since 2003']
          }
        ],
        correctAnswers: ['Reconstruction'],
        hint1: 'It ended in 1877.',
        explanation: 'Black men first served in Congress during Reconstruction, when the new amendments were still being enforced.'
      }
    },
    {
      id: 'govcivr5-content-2',
      type: 'text' as const,
      content: `
## Jim Crow (1877 to 1954): Promises Broken

**Voting.** Southern states could not openly ban Black voters, so they used rules that did not mention race.

| Barrier | How it worked |
|---|---|
| **Poll tax** | Pay a fee to vote |
| **Literacy test** | Pass a test that officials could make impossible |
| **Grandfather clause** | Skip the test if your grandfather could vote, which helped only white voters |
| **White primary** | Only white voters could take part in the primary that really decided elections |

**Daily life.** Laws separated people in schools, trains, hospitals and parks. In *Plessy v. Ferguson* (1896) the Supreme Court approved, as long as facilities were "separate but equal." Violence, including lynching, punished those who resisted.

**Fighting back.** The NAACP was founded in 1909 and slowly built its case in the courts. In 1948 President Truman ordered the armed forces desegregated. In 1950 the Court ruled that separate law and graduate schools were not truly equal. The next step was public schools.

**An important point.** Both the states *and* the Supreme Court restricted rights in this period. Courts do not always protect minorities.
      `
    },
    {
      id: 'govcivr5-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: restricted and protected**`,
      exercise: {
        questions: [
          {
            question: 'Which pair of examples best shows that government has at some times restricted and at other times protected minority rights?',
            options: [
              'Plessy v. Ferguson, followed by Brown v. Board of Education',
              'The 15th Amendment, followed by the Voting Rights Act of 1965',
              'Engel v. Vitale, followed by Tinker v. Des Moines',
              'The 19th Amendment, followed by Title IX in 1972'
            ],
            correctAnswer: 0,
            explanation: 'Plessy allowed segregation, and Brown struck it down in public schools, so the pair shows both directions. The 15th Amendment and the Voting Rights Act both protect voting, and the 19th Amendment and Title IX both protect women. Engel and Tinker are about civil liberties.'
          }
        ]
      }
    },
    {
      id: 'govcivr5-content-3',
      type: 'text' as const,
      content: `
## The Civil Rights Movement (1954 to 1968): Promises Enforced

Read this as a chain in which each link leads to the next.

1. ***Brown v. Board of Education*** (1954) says that segregated public schools are unconstitutional. Many states refuse to act.
2. **Montgomery** (1955 to 1956). Rosa Parks is arrested, and Black residents refuse to ride the buses for more than a year. They win, and Dr. King becomes a national figure.
3. **Little Rock** (1957). A president uses troops to enforce a court order.
4. **Sit-ins and Freedom Rides** (1960 to 1961). Students challenge segregation at lunch counters and on interstate buses.
5. **Birmingham** (1963). Police use dogs and fire hoses on young marchers, and television shows it to the country. King writes his **"Letter from a Birmingham Jail."** That August about 250,000 people join the March on Washington.
6. **Civil Rights Act** (1964). Congress bans segregation in public places and discrimination in jobs.
7. **Selma** (1965). Troopers beat voting rights marchers.
8. **Voting Rights Act** (1965). The federal government begins to register voters and oversee elections in the South.

**The pattern:** court ruling, resistance, protest, public attention, law, enforcement.
      `
    },
    {
      id: 'govcivr5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: cause and effect**`,
      exercise: {
        questions: [
          {
            question: 'Why did protests in Birmingham and Selma matter so much to the passage of the Civil Rights Act and the Voting Rights Act?',
            options: [
              'They showed the country the violence behind segregation and put pressure on Congress',
              'They gave the Supreme Court the evidence that it needed to decide Brown v. Board',
              'They persuaded Southern state legislatures to repeal segregation laws on their own',
              'They ended segregation in those cities, so that Congress only had to copy the results'
            ],
            correctAnswer: 0,
            explanation: 'Television pictures of peaceful marchers being attacked changed public opinion, and lawmakers responded with the 1964 and 1965 acts. Brown had been decided in 1954, years before either protest. Southern legislatures did not give in on their own, and segregation had not ended in those cities.'
          }
        ]
      }
    },
    {
      id: 'govcivr5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which period?**`,
      exercise: {
        dropdowns: [
          {
            label: 'Black residents of Montgomery walk to work for more than a year to avoid segregated buses: ___',
            options: ['Reconstruction', 'Jim Crow era', 'Civil rights movement', 'Since 2003']
          }
        ],
        correctAnswers: ['Civil rights movement'],
        hint1: 'It began the year after Brown v. Board of Education.',
        explanation: 'The Montgomery bus boycott (1955 to 1956) was one of the first major victories of the civil rights movement.'
      }
    },
    {
      id: 'govcivr5-content-4',
      type: 'text' as const,
      content: `
## Widening the Circle (1968 to 2003)

Other groups used the same clause and the same tactics.

| Group | Milestone |
|---|---|
| **Women** | *Reed v. Reed* (1971); Title IX (1972) |
| **People with disabilities** | Americans with Disabilities Act (1990) |
| **Language minorities** | Voting Rights Act extended in 1975 to require help in other languages in some places |
| **Gay and lesbian Americans** | *Lawrence v. Texas* (2003) |

The Court also began to limit some remedies. It restricted busing between school districts in 1974 and rejected racial quotas in college admissions in 1978. In ***Shaw v. Reno* (1993)** it allowed challenges to districts drawn only by race.

## Voting and Representation

Two earlier landmarks belong in any timeline of political equality.

- The **19th Amendment** (1920) came 72 years after the Seneca Falls Convention (1848).
- ***Baker v. Carr*** (1962) let federal courts hear cases about unequal districts, which led to **one person, one vote**.
      `
    },
    {
      id: 'govcivr5-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "The campaign for women's suffrage is often dated from Seneca Falls in 1848. It won a constitutional amendment in 1920. Which amendment? (number)",
            answer: "19th",
            acceptableAnswers: ["19th", "19", "nineteenth", "Nineteenth", "19th Amendment", "Nineteenth Amendment", "the 19th Amendment"],
            hint: "It comes right after the one that began Prohibition, the 18th."
          },
          {
            prompt: "Tennessee had not redrawn its legislative districts since 1901. In 1962 the Supreme Court said that federal courts could hear a challenge. Name the case.",
            answer: "Baker v. Carr",
            acceptableAnswers: ["Baker", "Baker v. Carr", "Baker v Carr", "Baker vs. Carr", "Baker vs Carr"],
            hint: "Both last names are short. The first is also someone who makes bread."
          }
        ]
      }
    },
    {
      id: 'govcivr5-content-5',
      type: 'text' as const,
      content: `
## Since 2003: Wider Claims and Shifting Rulings

**Rights that grew**

- *Obergefell v. Hodges* (2015): same-sex couples may marry in every state.
- *Bostock v. Clayton County* (2020): federal job discrimination law protects gay and transgender workers.

**Protections that shrank**

- *Shelby County v. Holder* (2013) ended preclearance under the Voting Rights Act in practice.
- *Dobbs* (2022) ended the federal right to abortion.
- *Students for Fair Admissions v. Harvard* (2023) ended race-conscious college admissions.
- *Louisiana v. Callais* (2026) made it harder to challenge maps that weaken minority voting power.

People disagree about how to describe some of these. Supporters of the 2023 decision, for example, see it as a win for equal treatment, not as a loss. On the exam, describe the holding and avoid loaded words.

**New movements.** Black Lives Matter began in 2013 and grew into some of the largest protests in U.S. history after a Minneapolis police officer killed George Floyd in 2020.
      `
    },
    {
      id: 'govcivr5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Which period?**`,
      exercise: {
        dropdowns: [
          {
            label: 'The Court requires states to license same-sex marriages and later ends race-conscious college admissions: ___',
            options: ['Reconstruction', 'Jim Crow era', 'Civil rights movement', 'Since 2003']
          }
        ],
        correctAnswers: ['Since 2003'],
        hint1: 'The first ruling came in 2015 and the second in 2023.',
        explanation: 'Obergefell (2015) and Students for Fair Admissions (2023) both came from the Roberts Court.'
      }
    },
    {
      id: 'govcivr5-content-6',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Amendments make promises, courts interpret them, movements create pressure, and Congress and presidents enforce them. When rights shrink, one of those four has usually stepped back. That is a strong framework for any question about civil rights over time.
      `
    }
  ]
}
