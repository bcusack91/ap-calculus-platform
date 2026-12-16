export const govCivilRightsPart6Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr6-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 6 of 7: Problem-Solving Workshop**

---

| In this part |
|---|
| Five steps for any civil rights question |
| Worked example: SFFA v. Harvard |
| Worked example: Shaw v. Reno |
| Documents and a model essay |

> 🔑 Key idea: Use the same five steps every time: the source of the right, who acted, which group is affected, the closest precedent, and the competing interests.
      `
    },
    {
      id: 'govcivr6-content',
      type: 'text' as const,
      content: `
## Step 1: What Is the Source of the Right?

| If the problem is... | Start with... |
|---|---|
| A state or city treats groups differently | 14th Amendment, Equal Protection Clause |
| A hotel, restaurant or employer discriminates | Civil Rights Act of 1964 |
| Race and voting | 15th Amendment and Voting Rights Act of 1965 |
| Sex discrimination at a school that gets federal money | Title IX (1972) |
| Disability | Americans with Disabilities Act (1990) |

## Step 2: Who Acted?

This step decides whether the Constitution applies at all.

- **Government acted.** The 14th Amendment applies. Remember that public schools, police and cities count.
- **A private person or business acted.** The 14th Amendment usually does not apply, so look for a statute.

**Example.** A public university and a private gym both refuse to admit women. The 14th Amendment reaches the university. Only a statute could reach the gym.
      `
    },
    {
      id: 'govcivr6-input',
      type: 'input-boxes' as const,
      content: `**Find the source**`,
      exercise: {
        questions: [
          {
            prompt: "A public high school spends ten times as much on boys' sports as on girls' sports. The federal law to use is Title ___ (a Roman numeral) of the Education Amendments of 1972.",
            answer: 'IX',
            acceptableAnswers: ['IX', 'ix', '9', 'nine', 'Title IX'],
            hint: 'It is the Roman numeral for nine.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which step is it?**`,
      exercise: {
        dropdowns: [
          {
            label: '"The bakery is a private business, so the 14th Amendment does not reach it and we need a statute": ___',
            options: ['Step 1: Source', 'Step 2: Who acted', 'Step 3: Group affected', 'Step 4: Precedent', 'Step 5: Interests']
          }
        ],
        correctAnswers: ['Step 2: Who acted'],
        hint1: 'It asks whether the government did something.',
        explanation: 'Step 2 separates government action, which the 14th Amendment covers, from private conduct, which usually takes a statute to reach.'
      }
    },
    {
      id: 'govcivr6-content-2',
      type: 'text' as const,
      content: `
## Step 3: Which Group Is Affected?

Name the characteristic: race, national origin, religion, sex, disability or age. Then say how the group is treated differently from others. "The law is unfair" is not enough. "The law lets men but not women serve" is.

## Step 4: What Is the Closest Precedent?

| Facts | Closest case |
|---|---|
| Separating people by race | *Brown v. Board of Education* (required) |
| Districts with very unequal populations | *Baker v. Carr* (required) |
| Districts drawn by race | *Shaw v. Reno* (required) |
| A law that favors men over women | *Reed v. Reed* |
| Race in college admissions | *Students for Fair Admissions v. Harvard* |

Say how the facts are alike, and also how they differ.

## Step 5: What Are the Competing Interests?

Each side has an argument. A state may want diversity, fair representation or order. A person wants equal treatment as an individual. The exam often asks how the Court has **balanced the rights of minority and majority groups**.
      `
    },
    {
      id: 'govcivr6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which step is it?**`,
      exercise: {
        dropdowns: [
          {
            label: '"The rule lets citizens born here apply, but it turns away citizens who were born in other countries": ___',
            options: ['Step 1: Source', 'Step 2: Who acted', 'Step 3: Group affected', 'Step 4: Precedent', 'Step 5: Interests']
          }
        ],
        correctAnswers: ['Step 3: Group affected'],
        hint1: 'It names the characteristic and the difference in treatment.',
        explanation: 'Step 3 names the group and says how it is treated differently. Here the characteristic is national origin.'
      }
    },
    {
      id: 'govcivr6-content-3',
      type: 'text' as const,
      content: `
## Worked Example: *Students for Fair Admissions v. Harvard* (2023)

**Facts.** A group sued Harvard, a private university, and the University of North Carolina (UNC), a public one. Both considered race when they chose students.

1. **Source.** For UNC, the Equal Protection Clause. For Harvard, Title VI of the Civil Rights Act of 1964.
2. **Who acted?** UNC is part of the state, so the 14th Amendment applies. Harvard is private, but it accepts federal money, so Title VI applies. Step 2 explains why two sources were needed.
3. **Group.** The group argued that Asian American applicants were harmed because of race.
4. **Precedent.** *Grutter* (2003) had allowed race as one factor. The Court did not follow it. It said that the programs had no clear goals, treated race as a negative for some applicants, and had no end point.
5. **Interests.** The universities wanted diverse student bodies. The challengers wanted applicants judged as individuals. The dissenters said that ignoring race does not end inequality.

**Result.** Race-conscious admissions are unconstitutional. Applicants may still write about how race has affected their lives.
      `
    },
    {
      id: 'govcivr6-check-sffa',
      type: 'multiple-choice' as const,
      content: `**Quick check: why two sources?**`,
      exercise: {
        questions: [
          {
            question: 'Why did the case against Harvard rest on Title VI of the Civil Rights Act when the case against the University of North Carolina also rested on the 14th Amendment?',
            options: [
              'Harvard is private, so a statute was needed to reach it, while UNC is part of a state',
              'Harvard is older than the 14th Amendment, so the amendment does not apply to it',
              'Harvard had used race as one factor, while UNC had used a system of strict quotas',
              'Harvard is in a Northern state, and the 14th Amendment was written for the South'
            ],
            correctAnswer: 0,
            explanation: 'The Equal Protection Clause limits states. UNC is a state university, so the clause applies to it. Harvard is private, but it receives federal money, so Title VI covers it. The age of a school and its region do not matter, and the Court treated both programs as using race as one factor.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-content-4',
      type: 'text' as const,
      content: `
## Worked Example: *Shaw v. Reno* (1993, required)

**Facts.** North Carolina drew a majority-Black district that stretched about 160 miles along a highway. White voters sued.

1. **Source.** The Equal Protection Clause.
2. **Who acted?** The state legislature drew the map, so this is government action.
3. **Group.** Voters were sorted into districts by race.
4. **Precedent.** *Baker v. Carr* (1962) had already said that federal courts may hear redistricting cases. *Shaw* added a new reason to sue.
5. **Interests.** The state wanted to give Black voters a fair chance to elect candidates after a long history of exclusion. The challengers wanted the state to treat voters as individuals.

**Result.** By 5 to 4 the Court said that a district so irregular that only race can explain it may be challenged under equal protection.

**Compare it with *Brown*.** Both cases use the same clause. In *Brown* the government separated people by race to keep a minority group down. In *Shaw* the state said that it was trying to help a minority group. The Court was still suspicious of sorting people by race.
      `
    },
    {
      id: 'govcivr6-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: apply Shaw v. Reno**`,
      exercise: {
        questions: [
          {
            question: 'A state draws a district shaped like a long staircase. The mapmakers admit that they looked only at race. Voters sue. What does Shaw v. Reno suggest?',
            options: [
              'The voters may challenge the district under the Equal Protection Clause',
              'The district must stand, because courts may not review how states draw maps',
              'The voters may challenge the district only if its population is too large',
              'The district must stand, because states must draw as many such districts as they can'
            ],
            correctAnswer: 0,
            explanation: 'Race alone explains the lines, so the map is open to an equal protection challenge. Courts have been able to hear redistricting cases since Baker v. Carr. Population is a separate issue, and no rule requires states to draw as many majority-minority districts as possible.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-content-5',
      type: 'text' as const,
      content: `
## Documents You Can Use

| Document | Argument for a civil rights essay |
|---|---|
| **Declaration of Independence** | "All men are created equal." Movements have used these words to demand that the nation live up to them |
| **Constitution** | The 13th, 14th, 15th and 19th Amendments |
| **Emancipation Proclamation** | Executive power can advance rights, within limits |
| **Gettysburg Address** | Equality is the nation's founding purpose |
| **"Letter from a Birmingham Jail"** (1963) | Waiting for justice can mean never getting it. Peaceful direct action against unjust laws is justified |
| ***Federalist No. 10*** | A majority faction can threaten the rights of others |
| ***Federalist No. 78*** | Independent courts can protect people whom the majority dislikes |

**Know the difference.** *Brown v. Board* is a required **case**, and the Civil Rights Act is a **law**. Neither is a founding document. Both work well as your *second* piece of evidence.
      `
    },
    {
      id: 'govcivr6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: King's letter**`,
      exercise: {
        questions: [
          {
            question: 'A city bans all marches. A group plans to march anyway, peacefully and in public, and its members say they will accept arrest. Which argument from "Letter from a Birmingham Jail" supports them?',
            options: [
              'People may openly and peacefully break an unjust law if they accept the penalty',
              'People should wait for the courts to act, because protest only slows progress down',
              'People may use force against officials when a law treats them unfairly',
              'People should obey every law, because breaking one law weakens all of the others'
            ],
            correctAnswer: 0,
            explanation: 'King argued for nonviolent direct action: break the unjust law openly, peacefully and with a willingness to accept punishment. He rejected the advice to wait, and he rejected violence. He also separated just laws, which people should obey, from unjust ones.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "In 1963 King was jailed for leading protests without a permit and wrote an answer to clergymen who called the protests \"unwise and untimely.\" In which Alabama city was he jailed?",
            answer: "Birmingham",
            acceptableAnswers: ["Birmingham", "Birmingham, Alabama", "Birmingham Alabama"],
            hint: "The city is in the title of his letter."
          }
        ]
      }
    },
    {
      id: 'govcivr6-content-6',
      type: 'text' as const,
      content: `
## A Model Argument Essay

**Prompt.** Develop an argument that explains whether courts or social movements have done more to expand civil rights. Use at least one of these documents: the 14th Amendment, "Letter from a Birmingham Jail," *Federalist No. 78*.

**Claim.** "Social movements have done more, because court rulings on civil rights have had little effect until public pressure forced government to act on them."

**Evidence 1.** "In 'Letter from a Birmingham Jail,' King argues that privileged groups rarely give up their advantages without pressure, so direct action is needed."

**Evidence 2.** "Ten years after *Brown v. Board of Education*, most Southern schools were still segregated. Real change followed the protests that led to the Civil Rights Act of 1964."

**Reasoning.** "*Brown* announced a right, but the Court could not enforce it. Protest changed public opinion, and Congress then gave the right real force."

**Opposing view and rebuttal.** "Some argue that nothing could have changed without *Brown*. The ruling did matter as a legal foundation. But the ten years after it show that a ruling without a movement behind it can be ignored."
      `
    },
    {
      id: 'govcivr6-content-7',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Step 2 is the one students skip. Always ask whether government acted before you use the 14th Amendment.
      `
    },
    {
      id: 'govcivr6-input-3',
      type: 'input-boxes' as const,
      content: `**Find the clause**`,
      exercise: {
        questions: [
          {
            prompt: 'Families in Topeka and voters in North Carolina won at the Supreme Court almost 40 years apart, using the same Equal Protection Clause. Which amendment, by number, contains it?',
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'fourteen'],
            hint: 'It was ratified in 1868 and limits the states.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Which step is it?**`,
      exercise: {
        dropdowns: [
          {
            label: '"This map looks a lot like the one from North Carolina in 1993, except that this district is compact": ___',
            options: ['Step 1: Source', 'Step 2: Who acted', 'Step 3: Group affected', 'Step 4: Precedent', 'Step 5: Interests']
          }
        ],
        correctAnswers: ['Step 4: Precedent'],
        hint1: 'It compares the new facts with an earlier case.',
        explanation: 'Step 4 finds the closest case and explains how the facts are alike and different. The case here is Shaw v. Reno.'
      }
    }
  ]
}
