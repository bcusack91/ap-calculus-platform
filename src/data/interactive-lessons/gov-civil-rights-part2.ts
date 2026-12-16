export const govCivilRightsPart2Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr2-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 2 of 7: Key Processes**

---

| In this part |
|---|
| How the civil rights movement won |
| The laws it produced |
| From Plessy to Brown, and the fight over enforcement |
| The Voting Rights Act today |
| Affirmative action |

> 🔑 Key idea: A court ruling alone did not end segregation. Neither did protest alone or a law alone. Change came when the three reinforced each other.
      `
    },
    {
      id: 'govcivr2-content',
      type: 'text' as const,
      content: `
## Four Ways to Make Change

| Strategy | How it worked |
|---|---|
| **Litigation** | Lawyers for the **NAACP**, led by Thurgood Marshall, challenged segregation in court for years before they won *Brown* in 1954 |
| **Nonviolent direct action** | The Montgomery bus boycott (1955 to 1956), lunch counter sit-ins (1960) and the Birmingham marches (1963) put pressure on businesses and officials and showed the country what segregation looked like |
| **Voter registration** | Volunteers risked their lives to register Black voters in the South. In 1965 state troopers beat marchers in Selma, Alabama |
| **Lobbying** | Leaders worked with religious groups, labor unions and members of both parties to pass laws |

**Why use several?** *Brown* said that segregated schools were unconstitutional, but the Court could not make anyone obey. Protest created public pressure, and public pressure helped Congress pass laws with real penalties.

## "Letter from a Birmingham Jail" (1963, required)

Dr. Martin Luther King Jr. wrote this letter after he was arrested for marching. He was answering local clergy who told him to be patient. His main arguments:

- People who have waited for centuries are right not to wait any longer.
- Nonviolent direct action creates tension on purpose, so that a community has to face a problem and negotiate.
- A person may break an **unjust law**, but must do it openly, peacefully and with a willingness to accept the penalty.
      `
    },
    {
      id: 'govcivr2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: combining strategies**`,
      exercise: {
        questions: [
          {
            question: 'Ten years after Brown v. Board of Education, only a tiny share of Black students in the Deep South attended school with white students. After the Civil Rights Act of 1964 threatened to cut off federal money, integration sped up. What does this show?',
            options: [
              'Court rulings may need laws and enforcement behind them to bring real change',
              'Court rulings take effect only after Congress has voted to approve each of them',
              'Court rulings matter less than protest, because judges have no influence on policy',
              'Court rulings apply only to the one school district that was part of the lawsuit'
            ],
            correctAnswer: 0,
            explanation: 'Brown declared the principle, but the Court has no army and no budget. Congress added pressure with money, and the executive branch enforced the law. Rulings do not need a vote in Congress. Brown influenced policy greatly, and its principle applied to public schools everywhere.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "In March 1965 the nation watched on television as state troopers beat peaceful marchers who wanted the right to vote. In which Alabama city did this happen?",
            answer: "Selma",
            acceptableAnswers: ["Selma", "Selma, Alabama", "Selma Alabama"],
            hint: "It is not Birmingham or Montgomery. The marchers were on their way from this city to Montgomery."
          }
        ]
      }
    },
    {
      id: 'govcivr2-content-2',
      type: 'text' as const,
      content: `
## The Laws That Changed Things

**Civil Rights Act of 1964.** Three parts matter most.

| Part | Bans discrimination in |
|---|---|
| **Title II** | Hotels, restaurants and other public accommodations |
| **Title VI** | Programs that receive federal money |
| **Title VII** | Employment |

**Voting amendments.** The **15th Amendment** (1870) barred denying the vote because of race. Southern states got around it with poll taxes, literacy tests and violence. The **24th Amendment** (1964) banned poll taxes in federal elections.

**Voting Rights Act of 1965.** This law finally put force behind the 15th Amendment.

- It suspended literacy tests in places with a history of discrimination, and Congress later banned them nationwide. It also sent federal officials to register voters.
- **Section 2** bans racial discrimination in voting everywhere in the country.
- **Section 5** required places with a history of discrimination to get federal approval, called **preclearance**, before they changed any voting rule.

**Preclearance is no longer in use.** In *Shelby County v. Holder* (2013) the Court struck down the formula that decided which places were covered, because it was based on old data. Congress has not written a new one. States that once needed approval can now change their voting rules without it.
      `
    },
    {
      id: 'govcivr2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: which part of the law?**`,
      exercise: {
        questions: [
          {
            question: 'A hospital that receives federal money runs separate waiting rooms for patients of different races. Which part of the Civil Rights Act of 1964 fits best?',
            options: [
              'Title VI, which covers programs that receive federal money',
              'Title VII, which covers hiring, pay and firing by employers',
              'Title II, which covers the registration of voters by states',
              'Title IX, which covers sports teams at public universities'
            ],
            correctAnswer: 0,
            explanation: 'Title VI bans discrimination in programs that get federal funds, and the government can cut off the money. Title VII covers employment, and Title II covers public accommodations, not voter registration. Title IX is part of a different law, the Education Amendments of 1972, and covers sex discrimination in education.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "A Black family is refused a hotel room in 1962 and has no federal law to use. In 1964 Congress bans discrimination in hotels, restaurants and jobs. Name the law.",
            answer: "Civil Rights Act",
            acceptableAnswers: ["Civil Rights Act", "the Civil Rights Act", "Civil Rights Act of 1964", "the Civil Rights Act of 1964"],
            hint: "The name uses the general term for protection from unequal treatment."
          },
          {
            prompt: "The last of the three Reconstruction Amendments, ratified in 1870, said that the vote could not be denied because of race. Which amendment is it? (number)",
            answer: "15th",
            acceptableAnswers: ["15th", "15", "fifteenth", "Fifteenth", "15th Amendment", "Fifteenth Amendment", "the 15th Amendment"],
            hint: "The first one, which ended slavery, is the 13th."
          }
        ]
      }
    },
    {
      id: 'govcivr2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which law or amendment?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A state charges citizens two dollars to vote in a congressional election: ___',
            options: ['Civil Rights Act of 1964', 'Voting Rights Act of 1965', '24th Amendment', 'Title IX']
          },
          {
            label: 'A county uses a reading test to keep Black citizens from registering: ___',
            options: ['Civil Rights Act of 1964', 'Voting Rights Act of 1965', '24th Amendment', 'Title IX']
          },
          {
            label: 'A restaurant owner refuses to serve customers because of their national origin: ___',
            options: ['Civil Rights Act of 1964', 'Voting Rights Act of 1965', '24th Amendment', 'Title IX']
          }
        ],
        correctAnswers: ['24th Amendment', 'Voting Rights Act of 1965', 'Civil Rights Act of 1964'],
        hint1: 'Look for poll taxes.',
        hint2: 'It suspended literacy tests.',
        hint3: 'Title II covers public accommodations.',
        explanation: 'The 24th Amendment ended poll taxes in federal elections, the Voting Rights Act suspended literacy tests, and the Civil Rights Act covers public accommodations, federally funded programs and employment.'
      }
    },
    {
      id: 'govcivr2-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: preclearance**`,
      exercise: {
        questions: [
          {
            question: 'Before 2013, Texas had to get federal approval before it changed its voting rules. After Shelby County v. Holder (2013) it did not. What had the Court decided?',
            options: [
              'The formula for choosing which places needed approval was outdated and unconstitutional',
              'The whole Voting Rights Act was unconstitutional, including the ban on literacy tests',
              'The 15th Amendment no longer applied, because racial discrimination in voting had ended',
              'The states had voted to end federal approval, and the Court had to accept their decision'
            ],
            correctAnswer: 0,
            explanation: 'The Court struck down the coverage formula in Section 4(b). Without a formula, Section 5 preclearance covers almost no one unless Congress writes a new one. The rest of the act, including Section 2 and the ban on literacy tests, stayed in force, and so did the 15th Amendment. The states did not vote on it.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-content-2b',
      type: 'text' as const,
      content: `
## Section 2 and Redistricting

With preclearance gone, **Section 2** became the main tool for challenging voting rules and district maps. In *Louisiana v. Callais* (2026) the Court narrowed it. Challengers now need evidence that strongly suggests a state *intentionally* gave minority voters less opportunity, and they must show that the problem is race and not party. Supporters say this keeps race out of mapmaking. The dissenting justices said that it leaves the section with almost no force.

## Later Civil Rights Laws

| Law | What it does |
|---|---|
| **Fair Housing Act** (1968) | Bans discrimination in selling and renting homes |
| **Title IX** (1972) | Bans sex discrimination in education programs that receive federal money. Best known for expanding women's sports |
| **Americans with Disabilities Act** (1990) | Bans discrimination based on disability and requires reasonable accommodations |

The meaning of a law can be fought over long after it passes. In 2020 the Court ruled that Title VII's ban on discrimination "because of sex" protects gay and transgender workers. In *West Virginia v. B. P. J.* (2026) it ruled that Title IX lets schools limit girls' teams to players who are female at birth.

## The Fight Over *Brown*

***Brown II*** (1955) told schools to desegregate "with all deliberate speed," which many officials took as permission to delay. More than 100 Southern members of Congress signed a statement opposing *Brown*. In 1957 President Eisenhower had to send Army troops to protect nine Black students entering a high school in Little Rock, Arkansas. Later cases allowed busing to integrate schools (*Swann*, 1971) and then limited it (*Milliken v. Bradley*, 1974).
      `
    },
    {
      id: 'govcivr2-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: limits on the Court**`,
      exercise: {
        questions: [
          {
            question: 'After Brown, many Southern officials delayed integration for years, until a president sent troops and Congress threatened to withhold money. Which limit on the Supreme Court does this show?',
            options: [
              'The Court depends on other officials to carry out its decisions, and they can delay',
              'The Court must get approval from Congress before any of its rulings take effect',
              'The Court may issue rulings about schools only when a state asks it to do so',
              'The Court can send the National Guard to a state, but only if the governor agrees'
            ],
            correctAnswer: 0,
            explanation: 'The AP course lists delay by presidents and states as one of the checks on the Court. The Court can decide a case but cannot enforce the result by itself. Its rulings do not need approval from Congress, states do not have to invite them, and the Court commands no troops.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-content-3',
      type: 'text' as const,
      content: `
## Segregation: By Law or in Fact?

- ***De jure*** segregation is created by law. Southern states had separate schools because statutes required them. *Brown* made this unconstitutional.
- ***De facto*** segregation exists in practice without a law, often because of where people live. It is much harder to challenge in court, because no government rule requires it.
      `
    },
    {
      id: 'govcivr2-content-4',
      type: 'text' as const,
      content: `
## Affirmative Action

**Affirmative action** means policies that try to correct unequal opportunity in schools and workplaces. The Supreme Court's debate is about whether the Equal Protection Clause allows them.

| Case | Ruling |
|---|---|
| *Regents v. Bakke* (1978) | No racial quotas, but race may be one factor |
| *Grutter v. Bollinger* (2003) | A law school may consider race as one part of a full review |
| *Students for Fair Admissions v. Harvard* (2023) | Race-conscious admissions violate equal protection |

> 🔑 Key takeaway: For any civil rights change, ask who acted: movements, courts, Congress or the President. Then ask whether the change was enforced, because a right on paper is not the same as a right in practice.
      `
    },
    {
      id: 'govcivr2-check-aa',
      type: 'multiple-choice' as const,
      content: `**Quick check: segregation and affirmative action**`,
      exercise: {
        questions: [
          {
            question: 'A city has no law separating students by race, but its neighborhoods are divided, so most of its schools enroll students of mainly one race. Which term describes this situation?',
            options: [
              'De facto segregation, because it exists in practice without a law that requires it',
              'De jure segregation, because the schools are run by the city and not by private groups',
              'Affirmative action, because the city is taking steps to correct unequal opportunity',
              'Preclearance, because the federal government has approved the way schools are assigned'
            ],
            correctAnswer: 0,
            explanation: 'De facto means "in fact." Housing patterns produce the separation, and no law requires it. De jure segregation would need a law or official policy. Affirmative action is a policy that tries to correct unequal opportunity, and preclearance was federal approval of changes to voting rules.'
          },
          {
            question: 'After Students for Fair Admissions v. Harvard (2023), which admissions policy is most clearly unconstitutional at a public university?',
            options: [
              "Adding points to an application because of the applicant's race",
              'Adding points to an application because the applicant plays an instrument',
              'Reading an essay about how an applicant dealt with discrimination',
              'Recruiting students from low-income neighborhoods across the state'
            ],
            correctAnswer: 0,
            explanation: 'The Court ruled that treating applicants differently because of their race violates equal protection. Talents and family income are not racial classifications. The majority said that applicants may still write about how race has affected their own lives.'
          }
        ]
      }
    }
  ]
}
