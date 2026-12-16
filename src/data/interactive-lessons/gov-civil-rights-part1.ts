export const govCivilRightsPart1Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr1-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 1 of 7: Core Concepts**

---

| In this part |
|---|
| What civil rights are |
| The Equal Protection Clause, from Plessy to Brown to today |
| Who has to obey: government and private businesses |
| The Emancipation Proclamation |

> 🔑 Key idea: Civil rights protect people from being treated unequally because of characteristics such as race, national origin, religion or sex. The main tool is one sentence in the 14th Amendment: no state may deny any person "the equal protection of the laws."
      `
    },
    {
      id: 'govcivr1-content',
      type: 'text' as const,
      content: `
## What Are Civil Rights?

**Civil rights** are guarantees of equal treatment. **Civil liberties** are freedoms from government interference. A person who says "you may not silence me" is claiming a liberty. A person who says "you may not treat me worse than others because of my race" is claiming a right.

**Where do civil rights come from?**

| Source | What it does |
|---|---|
| **14th Amendment (1868), Equal Protection Clause** | Bars *states* from denying anyone equal protection of the laws |
| **Due Process Clauses** (5th and 14th Amendments) | Bar unfair treatment by the national government and the states |
| **Voting amendments** (15th, 19th, 24th, 26th) | Remove barriers based on race, sex, poll taxes and age |
| **Acts of Congress** | Reach further, including many private businesses |

**Who is protected?** The 14th Amendment says "any person," not "any citizen."
      `
    },
    {
      id: 'govcivr1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: rights and liberties**`,
      exercise: {
        questions: [
          {
            question: 'A city closes a park to everyone at night. Another city lets only one ethnic group use its park. Which statement describes the civil rights problem?',
            options: [
              'The second city treats people unequally, which raises an equal protection question',
              "The first city limits everyone's freedom, which raises an equal protection question",
              'Both cities raise the same civil rights question, since both limit who uses a park',
              'Neither city raises a constitutional question, since parks are run by local governments'
            ],
            correctAnswer: 0,
            explanation: 'Civil rights are about unequal treatment of groups, so the second city has the problem. A rule that applies to everyone might raise a question about liberty, but it does not single out a group. The 14th Amendment applies to cities, because local governments are part of the state.'
          }
        ]
      }
    },
    {
      id: 'govcivr1-content-2',
      type: 'text' as const,
      content: `
## The Equal Protection Clause Over Time

**1896: the Court allows segregation.** In *Plessy v. Ferguson* the Court upheld a Louisiana law that required separate railroad cars. It said that "separate but equal" facilities did not violate equal protection. In practice, the facilities for Black Americans were almost never equal.

**1954: the Court reverses course.** In ***Brown v. Board of Education* (required)** a unanimous Court struck down segregated public schools. "Separate educational facilities are inherently unequal," it wrote. Even with identical buildings, separating children by race told Black children that they were inferior.

**After *Brown*: equal protection spreads.**

- *Loving v. Virginia* (1967) struck down bans on interracial marriage.
- *Reed v. Reed* (1971) was the first case to strike down a law for discriminating against women.
- *Obergefell v. Hodges* (2015) required states to allow same-sex marriage, using both the Equal Protection and Due Process Clauses.

**Affirmative action: the hard question.** May government or schools consider race in order to *help* groups that have faced discrimination? In *Bakke* (1978) and *Grutter* (2003) the Court let universities use race as one factor, but not quotas. In *Students for Fair Admissions v. Harvard* (2023) it ruled that race-conscious admissions violate equal protection. One side reads the clause as forbidding any use of race. The other reads it as a tool for ending inequality.
      `
    },
    {
      id: 'govcivr1-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "The Equal Protection Clause was added to the Constitution in 1868, after the Civil War. Which amendment contains it? (number)",
            answer: "14th",
            acceptableAnswers: ["14th", "14", "fourteenth", "Fourteenth", "14th Amendment", "Fourteenth Amendment", "the 14th Amendment"],
            hint: "It is the second of the three Reconstruction Amendments."
          },
          {
            prompt: "In 1954 a unanimous Court ruled that segregated public schools violate equal protection. Name the case.",
            answer: "Brown v. Board of Education",
            acceptableAnswers: ["Brown", "Brown v. Board", "Brown v Board", "Brown v. Board of Education", "Brown v Board of Education", "Brown vs. Board of Education", "Brown vs Board of Education", "Brown v. Board of Education of Topeka"],
            hint: "The plaintiff was a father in Topeka, Kansas, suing for his daughter Linda."
          }
        ]
      }
    },
    {
      id: 'govcivr1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which amendment?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A state sets up worse courts for members of one ethnic group than for everyone else: ___',
            options: ['13th Amendment', '14th Amendment', '15th Amendment', '19th Amendment']
          }
        ],
        correctAnswers: ['14th Amendment'],
        hint1: 'Look for "the equal protection of the laws."'
      }
    },
    {
      id: 'govcivr1-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: the debate over affirmative action**`,
      exercise: {
        questions: [
          {
            question: 'In Grutter v. Bollinger (2003) the Court let a law school consider race as one factor in admissions. In Students for Fair Admissions v. Harvard (2023) it ruled against race-conscious admissions. What does this change show?',
            options: [
              'The Court has disagreed over time about what equal protection allows',
              'The Constitution was amended between 2003 and 2023 to settle the issue',
              'The Court has always required universities to use quotas in admissions',
              'The Court moved the issue from the 14th Amendment to the Commerce Clause'
            ],
            correctAnswer: 0,
            explanation: "Both cases rest on equal protection, but the majority in each read it differently, and the Court's membership had changed in between. No amendment was passed. The Court rejected quotas in Bakke (1978), and the Commerce Clause is not involved."
          }
        ]
      }
    },
    {
      id: 'govcivr1-content-3',
      type: 'text' as const,
      content: `
## Who Has to Obey?

The 14th Amendment begins, "No *State* shall." It limits **government**, including cities, public schools and police. It does not directly limit private people or businesses. This is called the **state action** rule.

That left a gap. In 1960 a private restaurant could refuse to serve Black customers without violating the 14th Amendment. Congress filled the gap with a different power. In the **Civil Rights Act of 1964** it used the **Commerce Clause** to ban discrimination in hotels, restaurants and similar businesses, because they serve travelers and buy goods from other states. The Supreme Court upheld the law the same year.

## Movements and Government Responses

The Equal Protection Clause has inspired social movements, and movements have pushed government to respond.

| Movement | Example |
|---|---|
| **Civil rights movement** | Dr. King's "Letter from a Birmingham Jail" (1963) |
| **Women's rights movement** | National Organization for Women, founded in 1966 |
| **LGBTQ rights advocacy** | Lawsuits that led to *Obergefell* |
| **Pro-life and pro-choice movements** | Both use the language of constitutional rights |

Government responds through **court rulings**, such as *Brown*, and through **laws**. Four laws and rulings to know are *Brown*, the Civil Rights Act of 1964, the Voting Rights Act of 1965, and **Title IX** (1972), which bans sex discrimination in schools that receive federal money.
      `
    },
    {
      id: 'govcivr1-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: sources of civil rights**`,
      exercise: {
        questions: [
          {
            question: 'In 1965 a hotel owner refuses to rent rooms to Black travelers. He says the 14th Amendment limits only states. Why does he lose?',
            options: [
              'The Civil Rights Act of 1964 reaches private businesses through the commerce power',
              'The 14th Amendment was changed in 1964 so that it would cover private businesses',
              'The 10th Amendment lets the federal government regulate any hotel in any state',
              'The 1st Amendment gives travelers a right to enter any business that they choose'
            ],
            correctAnswer: 0,
            explanation: "He is right about the 14th Amendment, but Congress used its power over interstate commerce to write a law that covers hotels. The Court upheld it in 1964. The amendment's words have not changed, the 10th Amendment reserves powers to the states, and the 1st Amendment does not cover access to private businesses."
          }
        ]
      }
    },
    {
      id: 'govcivr1-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "A university gives men's teams a new stadium and gives women's teams almost nothing. Which 1972 federal law bans sex discrimination in schools that receive federal money?",
            answer: "Title IX",
            acceptableAnswers: ["Title IX", "title ix", "Title 9", "Title Nine", "IX"],
            hint: "It is called by the word Title and a Roman numeral."
          }
        ]
      }
    },
    {
      id: 'govcivr1-emancipation',
      type: 'text' as const,
      content: `
## A Required Document: The Emancipation Proclamation (1863)

This document was added to the required list for the May 2027 exam. President Lincoln issued it on January 1, 1863, acting "as Commander-in-Chief" and calling it "a fit and necessary war measure." It declared that "all persons held as slaves" in the states still in rebellion "are, and henceforward shall be free."

**Its limits.** Because it rested on war powers, it did not cover slave states that had stayed in the Union, and no one was sure that it would hold up after the war. The **13th Amendment** (1865) then ended slavery everywhere and permanently.

**Why it is in this unit.** The AP course uses it as an example of government at some times restricting, and at other times protecting, the rights of minority groups. It also shows a president using **executive power** to change policy, and the limits of doing so without a law or an amendment.
      `
    },
    {
      id: 'govcivr1-check-emancipation',
      type: 'multiple-choice' as const,
      content: `**Quick check: the Emancipation Proclamation**`,
      exercise: {
        questions: [
          {
            question: 'Why did opponents of slavery still push for the 13th Amendment after the Emancipation Proclamation took effect?',
            options: [
              'The proclamation rested on wartime powers and covered only states in rebellion, so a permanent nationwide ban needed an amendment',
              'The Supreme Court had struck down the proclamation in 1864, so Congress needed an amendment to restore the freedom it granted',
              'The proclamation freed enslaved people everywhere but gave them no citizenship, so the amendment mainly made freed people citizens',
              'The proclamation applied only to border states loyal to the Union, so an amendment was needed to reach the states that seceded'
            ],
            correctAnswer: 0,
            explanation: "Lincoln acted as Commander-in-Chief during a war, and his order covered only areas in rebellion. Slavery was still legal in the loyal border states, and the order's force after the war was uncertain. The 13th Amendment made abolition permanent and nationwide. The Court never struck the proclamation down, the loyal states were left out of it, and citizenship came later, in the 14th Amendment."
          }
        ]
      }
    },
    {
      id: 'govcivr1-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which amendment?**`,
      exercise: {
        dropdowns: [
          {
            label: 'It finished what the Emancipation Proclamation started by ending slavery in every state: ___',
            options: ['13th Amendment', '14th Amendment', '15th Amendment', '19th Amendment']
          },
          {
            label: 'It made it unconstitutional to turn a voter away because she is a woman: ___',
            options: ['13th Amendment', '14th Amendment', '15th Amendment', '19th Amendment']
          }
        ],
        correctAnswers: ['13th Amendment', '19th Amendment'],
        hint1: 'It was ratified in 1865.',
        hint2: 'It was ratified in 1920.'
      }
    },
    {
      id: 'govcivr1-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: the state action rule**`,
      exercise: {
        questions: [
          {
            question: 'A private club refuses to admit members of one religion. Why might a lawyer look for a statute to use, instead of the 14th Amendment?',
            options: [
              'The 14th Amendment limits government action, and the club is not part of the government',
              'The 14th Amendment protects only citizens, and club members may come from other countries',
              'The 14th Amendment covers only race, and the club is discriminating because of religion',
              'The 14th Amendment can be enforced only by Congress, and courts may not hear these cases'
            ],
            correctAnswer: 0,
            explanation: 'The amendment says "No State shall," so private conduct is usually outside it. A law passed by Congress or a state may reach private groups. The amendment protects "any person," its words are not limited to race, and courts enforce it regularly.'
          }
        ]
      }
    }
  ]
}
