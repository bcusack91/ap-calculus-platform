export const govCivilRightsPart4Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr4-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 4 of 7: Connections and Interactions**

---

| In this part |
|---|
| Congress: statutes |
| Presidents: orders and enforcement |
| States: resistance and leadership |
| Interest groups and movements |

> 🔑 Key idea: Each tool for civil rights has a strength and a weakness. Orders are quick but easy to cancel. Laws last but are hard to pass. Court rulings are powerful but depend on others to enforce them.
      `
    },
    {
      id: 'govcivr4-content',
      type: 'text' as const,
      content: `
## Congress: Slow but Lasting

Three Reconstruction Amendments gave Congress the power to protect civil rights. The **13th** (1865) ended slavery, the **14th** (1868) guaranteed equal protection, and the **15th** (1870) protected the vote from racial discrimination. Each one ends by saying that Congress may enforce it with laws.

Congress tried early. The Civil Rights Act of 1875 banned discrimination in hotels and theaters, but in 1883 the Supreme Court struck it down because the 14th Amendment limits only state action. Congress did not pass another major civil rights law until the 1950s and 1960s, when the movement forced the issue.

| Law | Main purpose |
|---|---|
| **Civil Rights Act** (1964) | Public accommodations, federally funded programs, jobs |
| **Voting Rights Act** (1965) | Voting |
| **Fair Housing Act** (1968) | Homes |
| **Title IX** (1972) | Sex discrimination in education |
| **Americans with Disabilities Act** (1990) | Disability |

**Congress can also answer the Court.** When the Court read a law to give a worker named Lilly Ledbetter too little time to sue over unequal pay, Congress changed the law in 2009. In 2022 Congress passed the Respect for Marriage Act, which requires states to recognize same-sex and interracial marriages performed in other states, in case the Court ever reversed its rulings on marriage.
      `
    },
    {
      id: 'govcivr4-input',
      type: 'input-boxes' as const,
      content: `**Which amendment, by number?**`,
      exercise: {
        questions: [
          {
            prompt: 'In 1866 a former slaveholder could no longer legally hold anyone in bondage, in any state. Which amendment, ratified the year before, made this permanent?',
            answer: '13',
            acceptableAnswers: ['13', '13th', 'thirteenth', 'thirteen'],
            hint: 'It is the first of the three Reconstruction Amendments.'
          }
        ]
      }
    },
    {
      id: 'govcivr4-content-2',
      type: 'text' as const,
      content: `
## Presidents: Fast but Reversible

| Action | President | What it did |
|---|---|---|
| **Emancipation Proclamation** (1863) | Lincoln | Freed enslaved people in the rebelling states |
| **Executive Order 9981** (1948) | Truman | Began to desegregate the armed forces |
| **Troops to Little Rock** (1957) | Eisenhower | Enforced a court order to integrate a high school |
| **Executive Order 11246** (1965) | Johnson | Required federal contractors to practice affirmative action |
| **DACA** (2012) | Obama | A Homeland Security memorandum that protected some immigrants brought here as children from deportation. It was not an executive order |

**Orders can disappear.** Because an executive order comes from one president, a later president can revoke it.

- Executive Order 11246 stood for almost 60 years. President Trump revoked it in January 2025.
- President Biden issued an order in 2022 that set policing standards for federal officers after the killing of George Floyd. It was also revoked in January 2025.

**Courts can step in too.** In 2020 the Supreme Court blocked an attempt to end DACA, because the administration had not followed the required procedures. In *Trump v. Barbara* (2026) it struck down an executive order that would have denied citizenship to children born here to parents who were in the country unlawfully or temporarily. The Court relied on the Citizenship Clause of the 14th Amendment. An order cannot override the Constitution.
      `
    },
    {
      id: 'govcivr4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: executive orders**`,
      exercise: {
        questions: [
          {
            question: 'In 1965 President Johnson used an executive order to require affirmative action by federal contractors. In 2025 another president revoked it in a single day. What does this show about civil rights policy made by executive order?',
            options: [
              'It can be made quickly without Congress, but any later president can undo it',
              'It has the same force as an amendment, so it can be undone only by the states',
              'It must be approved by the Senate, so it lasts as long as the same party is in power',
              'It must be renewed each year, so it ends when Congress stops paying for the program'
            ],
            correctAnswer: 0,
            explanation: 'Executive orders direct the executive branch and do not need a vote. That makes them fast, and it also makes them fragile. Orders do not have the force of an amendment, do not go to the Senate, and do not need to be renewed. By contrast, the Civil Rights Act of 1964 can be changed only by passing another law.'
          }
        ]
      }
    },
    {
      id: 'govcivr4-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "On New Year's Day, 1863, President Lincoln's order declared enslaved people in the rebelling states free. Name this document.",
            answer: "Emancipation Proclamation",
            acceptableAnswers: ["Emancipation Proclamation", "the Emancipation Proclamation"],
            hint: "The first word means being set free."
          },
          {
            prompt: "In 1965 President Johnson told companies with federal contracts to take active steps to hire and promote people fairly, whatever their race. What is this kind of policy called?",
            answer: "affirmative action",
            acceptableAnswers: ["affirmative action", "Affirmative Action"],
            hint: "The first word means positive. Taking positive steps goes further than just not discriminating."
          }
        ]
      }
    },
    {
      id: 'govcivr4-content-3',
      type: 'text' as const,
      content: `
## States: Obstacle and Opportunity

**States as obstacles.** After Reconstruction ended in 1877, Southern states built the **Jim Crow** system: segregation laws, poll taxes, literacy tests and all-white primaries. After *Brown*, many states resisted. One Virginia county closed all of its public schools for five years so it would not have to integrate them.

**States as leaders.** Western states gave women the vote long before the 19th Amendment. Massachusetts allowed same-sex marriage in 2004, eleven years before *Obergefell*.

**States going different ways today**

- **Voting.** Some states have added ID requirements and limits on mail ballots, which supporters say protect elections and critics say make voting harder for some groups. Others have expanded early voting and automatic registration.
- **Abortion.** Since *Dobbs* (2022), some states ban most abortions and others protect access.

**The lesson for the exam.** Federalism gives people many **access points**. If one level of government says no, a group can try another. It also means that rights can depend on where you live, unless the Constitution or a federal law sets a minimum.
      `
    },
    {
      id: 'govcivr4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: federalism and rights**`,
      exercise: {
        questions: [
          {
            question: 'Which pair of examples best shows that federalism can both slow down and speed up civil rights?',
            options: [
              'Southern states resisted Brown, while Western states gave women the vote early',
              'Southern states resisted Brown, while Congress passed the Voting Rights Act',
              'Western states gave women the vote early, while Congress proposed the 19th Amendment',
              'The Court decided Plessy in 1896, while the Court decided Brown in 1954'
            ],
            correctAnswer: 0,
            explanation: 'Both halves of this pair are about states: one set used its power to block equality, and the other used it to move ahead of the nation. The other pairs compare states with Congress or compare two Court decisions, so they do not show states doing both things.'
          }
        ]
      }
    },
    {
      id: 'govcivr4-content-4',
      type: 'text' as const,
      content: `
## Interest Groups

Groups give people a way to act together over many years.

| Group | Focus | Known for |
|---|---|---|
| **NAACP** (1909) | Racial equality | The lawsuits that led to *Brown* |
| **ACLU** (1920) | Civil liberties and civil rights | Cases for clients with many different views |
| **National Organization for Women** (1966) | Women's equality | Workplace rights and support for the Equal Rights Amendment |

Some groups focus on one method. Litigation groups bring test cases, and others lobby Congress or endorse candidates. Groups also oppose each other. On abortion, for example, pro-life and pro-choice organizations both lobby, sue and run ballot campaigns.
      `
    },
    {
      id: 'govcivr4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the action to the group.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Lawyers spend years bringing cases against segregated schools and finally win in 1954: ___',
            options: ['NAACP', 'ACLU', 'National Organization for Women', 'National Rifle Association']
          },
          {
            label: 'Members press employers and lawmakers to end job discrimination against women: ___',
            options: ['NAACP', 'ACLU', 'National Organization for Women', 'National Rifle Association']
          },
          {
            label: "Lawyers defend a student's right to wear an armband one year and an unpopular speaker the next: ___",
            options: ['NAACP', 'ACLU', 'National Organization for Women', 'National Rifle Association']
          }
        ],
        correctAnswers: ['NAACP', 'National Organization for Women', 'ACLU'],
        hint1: 'Thurgood Marshall led its lawyers.',
        hint2: 'It was founded in 1966.',
        hint3: 'Its focus is civil liberties for people of every view.',
        explanation: "The NAACP fought segregation in court, the National Organization for Women works for women's equality, and the ACLU defends civil liberties for clients with many different views. The National Rifle Association focuses on gun rights."
      }
    },
    {
      id: 'govcivr4-content-5',
      type: 'text' as const,
      content: `
## Social Movements Then and Now

| | Civil rights movement (1950s and 1960s) | Black Lives Matter (since 2013) |
|---|---|---|
| **Structure** | National organizations with well-known leaders, such as Dr. King's Southern Christian Leadership Conference | Many local groups, with no single leader |
| **Communication** | Churches, newspapers, television | Social media and phone video |
| **Main target** | Segregation laws and barriers to voting | Policing and criminal justice |
| **Government response** | Major federal laws in 1964, 1965 and 1968 | Mostly changes by states and cities. A federal policing bill passed the House but not the Senate |

**Why the difference in results?** In the 1960s the goal was to end specific laws, and one party held large majorities in Congress. Today policing is mostly a state and local matter, and Congress is closely divided.

> 🔑 Key takeaway: Compare movements by structure, tactics, goals and government response. Then use federalism, polarization or divided government to explain why the results differed.
      `
    },
    {
      id: 'govcivr4-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: comparing movements**`,
      exercise: {
        questions: [
          {
            question: 'Which factor best explains why protests in 2020 led to more changes by cities and states than by Congress?',
            options: [
              'Policing is mostly a state and local responsibility, and Congress was closely divided',
              'Policing is controlled by the Supreme Court, and Congress may not pass laws about it',
              'Policing was a small concern for protesters, and most of them focused on voting laws',
              'Policing is run by the President, and an executive order had already settled the issue'
            ],
            correctAnswer: 0,
            explanation: 'Under federalism, states and cities hire, fund and supervise most police, so that is where change is easiest. A bill in Congress passed the House but failed in the Senate, where the parties did not agree. Congress may pass some laws about policing, policing was the central concern, and a later executive order covered only federal officers.'
          }
        ]
      }
    }
  ]
}
