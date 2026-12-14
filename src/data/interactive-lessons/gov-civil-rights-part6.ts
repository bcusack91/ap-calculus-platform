export const govCivilRightsPart6Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr6-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for civil rights cases (provision + state action + characteristic + precedent + impact) |
| Worked example: SFFA v. HARVARD/UNC (2023) |
| Worked example: SHAW v. RENO (1993) — required case |
| Foundational documents linkage (14th Am + Letter from Birmingham Jail) + key case and statute links (Brown 1954 + CRA 1964) |
| AP Argument Essay structure |

> 🔑 Key idea: Any civil rights scenario on the exam can be worked through in five steps. First, name the constitutional provision or statute at issue. Second, decide whether the conduct is state action, which the 14th Amendment reaches, or private conduct, which only statutes (or the 13th Amendment) reach. Third, identify the characteristic, such as race or sex, and the group affected. Fourth, apply the relevant precedent. Fifth, weigh the competing interests, including majority and minority rights. This part models the steps on SFFA v. Harvard (2023) and the required case Shaw v. Reno (1993), then links them to foundational documents.
      `
    },
    {
      id: 'govcivr6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Civil Rights Cases

**STEP 1 — Identify the constitutional provision or statute**

| Provision/Statute | What it covers |
|---|---|
| 14th Am Equal Protection Clause (1868) | Equal treatment by STATES regardless of race, national origin, religion or sex (EK 3.10.A.1); basis of Brown 1954 and Shaw v. Reno 1993 |
| 14th Am Due Process Clause (1868) | Substantive due process for fundamental rights (Lawrence 2003, Obergefell 2015 partly) |
| 13th Amendment (1865) | Reaches PRIVATE racial discrimination directly (Jones v. Mayer 1968) |
| 15th Amendment (1870) | Voting on basis of race (also VRA 1965 enforcement) |
| 19th Amendment (1920) | Voting on basis of sex |
| 24th Amendment (1964) | Poll tax in federal elections |
| 26th Amendment (1971) | 18-year-old vote |
| Civil Rights Act 1964 Title II | Public accommodations — private discrimination via Commerce Clause |
| Civil Rights Act 1964 Title VI | Federally funded programs |
| Civil Rights Act 1964 Title VII | Employment — created EEOC; "because of sex" includes LGBTQ+ (Bostock 2020) |
| Voting Rights Act 1965 §2 | Nationwide ban on racially discriminatory voting practices |
| VRA §5 (preclearance) | Federal approval of voting changes in covered jurisdictions |
| Fair Housing Act 1968 | Housing discrimination |
| Title IX 1972 | Federally funded education |
| ADA 1990 Titles I-IV | Disability discrimination — reasonable accommodations |

**STEP 2 — Identify whether STATE ACTION or PRIVATE conduct**

| Type | Reaches |
|---|---|
| 14th Am | STATE ACTION ONLY (Civil Rights Cases 1883) |
| Federal civil rights statutes (CRA 1964 + VRA 1965 + FHA 1968 + ADA 1990 etc.) | Reach PRIVATE discrimination via COMMERCE CLAUSE (Heart of Atlanta 1964 + Katzenbach v. McClung 1964) or §5 of 14th Am |
| 13th Amendment | Directly reaches PRIVATE racial discrimination (Jones v. Mayer 1968 — CRA 1866 housing) |
      `
    },
    {
      id: 'govcivr6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Title number of the 1972 Education Amendments provision that bars sex discrimination in federally funded education programs: Title ___",
            answer: 'IX',
            acceptableAnswers: ['IX', 'ix', '9', 'nine', 'Title IX'],
            hint: 'It transformed women\'s athletics (EK 3.11.A.1.iii).'
          }
        ]
      }
    },
    {
      id: 'govcivr6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each step of civil rights case analysis.**`,
      exercise: {
        dropdowns: [
          {
            label: "Identify whether the conduct is STATE ACTION (reachable under 14th Am) or PRIVATE conduct (reachable only via Commerce Clause statutes or 13th Am): ___",
            options: ['Step 1: Identify provision', 'Step 2: State vs. private action', 'Step 3: Characteristic + group affected', 'Step 4: Apply precedent', 'Step 5: Weigh impact + interests']
          }
        ],
        correctAnswers: ['Step 2: State vs. private action'],
        hint1: 'Step 2 — Civil Rights Cases 1883 confirmed 14th Am only reaches STATE ACTION; private discrimination reached via Commerce Clause statutes (CRA 1964 Title II — Heart of Atlanta + Katzenbach v. McClung 1964) or 13th Am (Jones v. Mayer 1968).'
      }
    },
    {
      id: 'govcivr6-content-2',
      type: 'text' as const,
      content: `
**STEP 3 — Identify the characteristic and the group affected**

| Characteristic | Key protections |
|---|---|
| Race + national origin | 14th Am Equal Protection (Brown 1954, Shaw v. Reno 1993); CRA 1964 Titles II, VI, VII; VRA 1965 |
| Sex | CRA 1964 Title VII; Title IX 1972; Equal Protection (Reed v. Reed 1971, US v. Virginia 1996) |
| Religion | CRA 1964 Titles II + VII |
| Disability + age | ADA 1990; affirmative action debates also cover disability and age (EK 3.13.A.1) |

**STEP 4 — Apply relevant precedent + reasoning**

| Step | Action |
|---|---|
| 1 | Identify governing precedent (e.g., Brown v. Board 1954, Shaw v. Reno 1993, Loving v. Virginia 1967, Reed v. Reed 1971, US v. Virginia 1996, Grutter v. Bollinger 2003, SFFA v. Harvard 2023, Obergefell v. Hodges 2015, Bostock v. Clayton County 2020) |
| 2 | Apply precedent's reasoning to facts |
| 3 | Distinguish or extend precedent as appropriate |
| 4 | Address counterarguments |

**STEP 5 — Weigh impact + competing interests**

| Step | Action |
|---|---|
| 1 | Identify the government's stated goal (e.g., diversity, remedying past discrimination, fair representation) |
| 2 | Assess whether the policy treats groups unequally and how the Court has balanced majority and minority rights (EK 3.12.A.1) |
| 3 | Identify alternative measures government could use |
| 4 | Identify competing interests (religious liberty, free speech, federalism, judicial restraint) |
| 5 | Weigh impact on individuals + groups + institutions |
      `
    },
    {
      id: 'govcivr6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each step of civil rights case analysis.**`,
      exercise: {
        dropdowns: [
          {
            label: "Determine which characteristic is involved — race, national origin, religion, sex, disability or age — and which group the policy affects: ___",
            options: ['Step 1: Identify provision', 'Step 2: State vs. private action', 'Step 3: Characteristic + group affected', 'Step 4: Apply precedent', 'Step 5: Weigh impact + interests']
          }
        ],
        correctAnswers: ['Step 3: Characteristic + group affected'],
        hint1: 'Step 3 — Civil rights protect against discrimination based on characteristics such as race, national origin, religion and sex (EK 3.10.A.1); statutes such as the ADA add disability.'
      }
    },
    {
      id: 'govcivr6-content-3',
      type: 'text' as const,
      content: `
## Worked Example: SFFA v. HARVARD/UNC (2023)

**FACTS:** Students for Fair Admissions challenged Harvard + UNC race-conscious admissions programs as violating Equal Protection Clause (UNC) + Title VI of Civil Rights Act 1964 (Harvard, private but receives federal funds).

**STEP 1:** Provision = 14th Am EP (UNC) + Title VI (Harvard); race-conscious admissions challenged as unequal treatment.

**STEP 2:** UNC = STATE ACTION (state university); Harvard = PRIVATE but Title VI reaches federally funded programs (Harvard receives federal funds).

**STEP 3:** Characteristic = RACE; SFFA argued that Asian American applicants were disadvantaged by the policies.

**STEP 4:** Precedent — Bakke 1978 (race as one factor permissible) → Grutter v. Bollinger 2003 (UPHELD Michigan Law's holistic review; accepted diversity as a goal that could justify considering race as one factor in individualized review; predicted such policies would be unnecessary in 25 years) → Fisher I 2013 + Fisher II 2016 (UPHELD UT Austin) → SFFA 2023.

**STEP 5:** Government interest = diversity in higher education (accepted as a valid goal in Grutter); SFFA majority (Roberts 6-3) held Harvard + UNC violated equal protection (UNC) and Title VI (Harvard) because the programs: (a) lacked SUFFICIENTLY FOCUSED + MEASURABLE OBJECTIVES warranting use of race; (b) used race as 'NEGATIVE' against Asian American applicants; (c) used race as STEREOTYPE; (d) lacked a LOGICAL ENDPOINT (rejected reliance on O'Connor's 25-year prediction). Applicants may still write about how race affected their own lives, and the Court did not decide the question for the military service academies.

**HOLDING:** Harvard + UNC race-conscious admissions violate EP (UNC) + Title VI (Harvard); effectively OVERRULED Grutter. In dissent, Justices Sotomayor and Jackson argued that race-conscious admissions remain necessary to address lasting inequality.

**IMPACT:** Colleges + universities revising admissions; impact on diversity numbers in 2024+ admissions cycles studied.
      `
    },
    {
      id: 'govcivr6-content-4',
      type: 'text' as const,
      content: `
## Worked Example: SHAW v. RENO (1993) — required case

**FACTS:** After the 1990 census, North Carolina drew a second majority-Black congressional district (the 12th) that snaked about 160 miles along Interstate 85, in places no wider than the highway. White voters challenged it.

**STEP 1:** Provision = 14th Am EQUAL PROTECTION CLAUSE.

**STEP 2:** North Carolina's redistricting plan = STATE ACTION.

**STEP 3:** Characteristic = RACE; the district lines grouped voters by race.

**STEP 4:** Precedent — Baker v. Carr 1962 (redistricting challenges are justiciable) + Reynolds v. Sims 1964 (one person, one vote). O'Connor (5-4) held that a district so irregular that it can be explained only by race is subject to an equal protection challenge.

**STEP 5:** Competing interests — creating districts in which minority voters can elect candidates of their choice vs. equal treatment of every voter regardless of race. The Court upheld the rights of the majority by limiting majority-minority districting (EK 3.12.A.1.iv).

**HOLDING:** Racial gerrymanders can be challenged under the Equal Protection Clause; the case was sent back to the lower court.

**IMPACT:** States drawing districts must avoid making race the predominant factor; connects to EK 2.3.A.2 (Supreme Court cases opened the door to equal protection challenges to redistricting).
      `
    },
    {
      id: 'govcivr6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-step framework to *Shaw v. Reno* (1993). North Carolina drew a long, snake-like majority-Black congressional district, and white voters challenged it. What did the Court hold, and what does the case show?",
            options: [
              "A district drawn so irregularly that only race explains it is open to an equal protection lawsuit, limiting majority-minority districting.",
              "The district was valid because the Voting Rights Act requires states to maximize majority-minority districts.",
              "Redistricting is a political question, so federal courts may not review how states draw district lines.",
              "The district violated the 15th Amendment because it lowered Black voter turnout in the general election.",
            ],
            correctAnswer: 0,
            explanation: 'SHAW v. RENO (1993, a required case) under 5 STEPS: (1) PROVISION — 14th Am Equal Protection Clause; (2) STATE ACTION — North Carolina\'s redistricting plan; (3) CHARACTERISTIC — race; (4) PRECEDENT — Baker v. Carr (1962) had made redistricting justiciable, so the claim could be heard; O\'Connor (5-4) held that a district so irregular it can be explained only by race is subject to an equal protection challenge; (5) IMPACT — the Court upheld the rights of the majority by limiting majority-minority districting (EK 3.12.A.1.iv; EK 2.3.A.2). The VRA does not require maximizing such districts, and the case was decided under equal protection, not the 15th Amendment.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-content-5',
      type: 'text' as const,
      content: `
## Foundational Documents Linkage

| Document | Key Civil Rights Connection |
|---|---|
| **DECLARATION OF INDEPENDENCE 1776** | "All men are created equal" — aspirational language invoked by abolitionists + civil rights movement to challenge inequality (Lincoln Gettysburg Address 1863, MLK "I Have a Dream" 1963) |
| **U.S. CONSTITUTION (Original 1787)** | 3/5 Compromise (Article I, §2) + Slave Trade Clause (Article I, §9) + Fugitive Slave Clause (Article IV, §2) — protected slavery; later amended by 13th + 14th + 15th |
| **EMANCIPATION PROCLAMATION 1863** | Required foundational document — Lincoln freed enslaved people in the states in rebellion; the 13th Amendment (1865) then abolished slavery permanently, a shift toward civil rights for the formerly enslaved (EK 3.12.A.1.i) |
| **BILL OF RIGHTS 1791** | Originally only applied to federal government; later INCORPORATED against states via 14th Am Due Process Clause (Gitlow 1925 → Timbs 2019) |
| **14TH AMENDMENT 1868** | EQUAL PROTECTION CLAUSE — foundation of modern civil rights law; Brown 1954, Loving 1967, US v. Virginia 1996, Obergefell 2015, SFFA 2023 |
| **15TH AMENDMENT 1870** | Voting on basis of race; foundation for VRA 1965 |
| **19TH AMENDMENT 1920** | Voting on basis of sex |
| **BROWN v. BOARD 1954** | OVERRULED Plessy in education; FOUNDATIONAL CIVIL RIGHTS PRECEDENT; required AP Gov SCOTUS case |
| **LETTER FROM BIRMINGHAM JAIL (King 1963)** | Required AP GOV FOUNDATIONAL DOCUMENT: King's defense of NONVIOLENT DIRECT ACTION + CIVIL DISOBEDIENCE; argued that people have a moral duty to disobey unjust laws, citing Augustine's view that "an unjust law is no law at all"; answered eight Alabama clergymen who had urged patience, arguing that delay itself denies justice (own-words summary; the Letter is not quoted here) |
| **CIVIL RIGHTS ACT 1964** | Title II + Title VI + Title VII + EEOC; enforced via Commerce Clause for private discrimination (Heart of Atlanta + Katzenbach v. McClung 1964); foundation of modern employment + public accommodations + federal funding civil rights law |
| **VOTING RIGHTS ACT 1965** | §2 + §5 preclearance; foundation of modern voting rights enforcement |
| **OBERGEFELL v. HODGES 2015** | Same-sex marriage right |
      `
    },
    {
      id: 'govcivr6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does the LETTER FROM BIRMINGHAM JAIL (Martin Luther King Jr., April 16 1963) defend NONVIOLENT DIRECT ACTION + CIVIL DISOBEDIENCE, and why is it a required AP Government foundational document?",
            options: [
              "King argues that people may openly break unjust laws through nonviolent direct action, and the CED lists the Letter as a required foundational document.",
              "King argues that civil disobedience and direct action should wait until courts rule, and the CED lists the Letter as a required foundational document on judicial review.",
              "King argues that nonviolent protest has failed and armed resistance is justified, and the CED lists the Letter as a required Supreme Court case.",
              "King argues that only Congress can repeal unjust laws, so civil disobedience is never justified, and the CED lists the Letter among the Federalist Papers.",
            ],
            correctAnswer: 0,
            explanation: 'Writing from jail during the 1963 Birmingham campaign, King answered eight white Alabama clergymen who called the protests unwise and untimely. In summary, he argued that nonviolent direct action creates pressure that forces negotiation, that people have a moral duty to disobey unjust laws openly and accept the penalty, and that waiting for gradual change only prolongs injustice. The CED lists the Letter as one of the required foundational documents, so it can be used as evidence in the argument essay. It is not a Supreme Court case or a Federalist Paper, and King did not reject nonviolence, defer to the courts, or say only Congress can change unjust laws.'
          }
        ]
      }
    },
    {
      id: 'govcivr6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year *LETTER FROM BIRMINGHAM JAIL* was written by Martin Luther King Jr.",
            answer: '1963',
            acceptableAnswers: ['1963'],
            hint: 'April 16 1963; King jailed for violating Birmingham injunction during Birmingham Campaign (April-May 1963).'
          }
        ]
      }
    },
    {
      id: 'govcivr6-content-6',
      type: 'text' as const,
      content: `
## AP Argument Essay Structure (CRM era essay example)

| Section | Content |
|---|---|
| **THESIS** | Defensible claim with reasoning — e.g., "The Civil Rights Movement of 1954-1968 succeeded primarily through the COMBINATION of NAACP LDF litigation strategy + SCLC + SNCC direct action + LBJ legislative coalition, with each strategy reinforcing the others; no single strategy alone could have dismantled Jim Crow, but together they produced the Brown 1954 decision + CRA 1964 + VRA 1965 + FHA 1968 trifecta of landmark legislation." |
| **EVIDENCE 1** | LITIGATION — NAACP LDF (Marshall) systematic challenges to Jim Crow; Sweatt v. Painter 1950 + McLaurin 1950 → Brown v. Board 1954 + Brown II 1955 → Cooper v. Aaron 1958 → Loving v. Virginia 1967; created legal foundation for direct action + legislation |
| **EVIDENCE 2** | DIRECT ACTION — SCLC (1957, MLK) + SNCC (1960) + CORE (1942, Farmer); Montgomery Bus Boycott 1955-1956 + Greensboro sit-ins Feb 1960 + Freedom Rides 1961 + Birmingham 1963 (Bull Connor fire hoses + dogs televised) + March on Washington Aug 28 1963 + Selma 'Bloody Sunday' March 7 1965; created moral pressure + media imagery + Letter from Birmingham Jail justified direct action |
| **EVIDENCE 3** | LEGISLATIVE COALITION — LBJ used Kennedy assassination momentum + legislative skill; alliance with religious groups + UAW + Northern liberal Democrats + moderate Republicans; produced CRA 1964 + 24th Am 1964 + VRA 1965 + Immigration Act 1965 + FHA 1968 + Great Society programs |
| **REASONING** | Each strategy alone insufficient — litigation alone (Brown 1954) faced massive resistance + 'all deliberate speed' delay; direct action alone produced moral pressure but not durable legal change; legislation alone required litigation + direct action to create political pressure; COMBINED they produced transformation |
| **RESPOND TO COUNTERARGUMENT** | Counter — some argue Cold War + LBJ's personal commitment + Vietnam War distraction were primary causes; respond — these were enabling conditions, but movement strategies themselves drove change |
      `
    },
    {
      id: 'govcivr6-content-7',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: The five steps turn a civil rights prompt into an organized answer: provision, state or private action, characteristic and group, precedent, and competing interests. The worked examples show the payoff. In SFFA (2023) the Court applied equal protection and Title VI and ended race-conscious college admissions, effectively overruling Grutter. In Shaw v. Reno (1993) it held that a district drawn mainly by race can be challenged under the Equal Protection Clause. For argument essays, pair a required document such as the 14th Amendment or King's Letter from Birmingham Jail with specific evidence, explain your reasoning, and answer the strongest opposing view.
      `
    },
    {
      id: 'govcivr6-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of the amendment whose Equal Protection Clause was the basis for both Brown v. Board (1954) and Shaw v. Reno (1993).",
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'fourteen'],
            hint: 'Ratified 1868: "No State shall ... deny to any person within its jurisdiction the equal protection of the laws."'
          }
        ]
      }
    },
    {
      id: 'govcivr6-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each step of civil rights case analysis.**`,
      exercise: {
        dropdowns: [
          {
            label: "Identify governing precedent (e.g., Brown 1954, Shaw v. Reno 1993, US v. Virginia 1996, Grutter 2003, SFFA 2023, Obergefell 2015) and apply its reasoning: ___",
            options: ['Step 1: Identify provision', 'Step 2: State vs. private action', 'Step 3: Characteristic + group affected', 'Step 4: Apply precedent', 'Step 5: Weigh impact + interests']
          }
        ],
        correctAnswers: ['Step 4: Apply precedent'],
        hint1: 'Step 4 — Apply precedent — Brown 1954 (race), Shaw v. Reno 1993 (racial gerrymandering), Loving 1967 (interracial marriage), US v. Virginia 1996 (VMI all-male admissions), Grutter 2003 (race-conscious admissions upheld) → SFFA 2023 (effectively overruled), Obergefell 2015 (same-sex marriage), Bostock 2020 (Title VII LGBTQ+).'
      }
    }
  ]
}
