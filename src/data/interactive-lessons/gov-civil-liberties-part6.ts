export const govCivilLibertiesPart6Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil6-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for civil liberties analysis |
| Worked example: applying framework to Dobbs v. Jackson 2022 |
| Foundational documents linkage (required documents) |
| AP argument essay structure |

> 🔑 Key idea: Civil liberties questions can be solved with five steps. Identify the constitutional provision and whether it has been incorporated against the states. Identify the government action being challenged. Name the governing test, such as imminent lawless action for speech, the heavy presumption against prior restraint, Tinker's substantial-disruption test or the exclusionary rule. Apply the relevant precedent and its reasoning. Then weigh the competing interests, such as liberty against order or safety. This part practices the steps and shows how to support an argument essay with required documents such as the Bill of Rights, Federalist No. 78, Brutus No. 1 and the Letter from Birmingham Jail.
      `
    },
    {
      id: 'govcivil6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Civil Liberties Analysis

| Step | Question | Tools |
|---|---|---|
| **1. Constitutional Provision** | Which Bill of Rights amendment applies? Has it been incorporated to states? | Bill of Rights (1791); 14th Am Due Process (1868); Selective Incorporation timeline (Gitlow 1925 → Timbs 2019); 'fundamental to ordered liberty' (Palko 1937) → 'fundamental to American scheme of justice' (Duncan 1968) |
| **2. Government Action** | What is the government doing that's being challenged? Federal, state, or local? Statute, regulation, executive order, or specific action? | State action doctrine — 1st Am only restricts STATE not PRIVATE actors (Manhattan Community Access v. Halleck 2019); identify exact policy + agency + level |
| **3. Standard of Review** | What test does the Court use for this kind of claim? | CLEAR AND PRESENT DANGER (Schenck 1919) as refined by IMMINENT LAWLESS ACTION (Brandenburg 1969) — speech advocating illegal acts; HEAVY PRESUMPTION AGAINST PRIOR RESTRAINT (NYT v. US 1971) — press; TIME, PLACE AND MANNER limits — events and protests; SUBSTANTIAL DISRUPTION (Tinker 1969) — student speech; EXCLUSIONARY RULE + MIRANDA RULE — rights of the accused; SUBSTANTIVE DUE PROCESS (Griswold 1965, Roe 1973, Dobbs 2022) — unenumerated rights such as privacy |
| **4. Apply Precedent + Reasoning** | What controlling Supreme Court decisions apply? What's the reasoning chain? | Required AP Gov SCOTUS cases (Engel + Tinker + Schenck + NYT v. US + Yoder + Gideon + McDonald), plus the privacy cases named in EK 3.9.A.2 (Griswold, Roe, Dobbs); related precedents in same doctrinal area; analogical reasoning; distinguishing facts |
| **5. Impact + Competing Interests** | What are practical impacts? What competing constitutional + policy interests? | Individual liberty vs. government interest (national security, public safety, public order, public health, equality); federalism implications (state floor); democratic accountability vs. constitutional protection |
      `
    },
    {
      id: 'govcivil6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each civil liberties tool to its 5-step framework function.**`,
      exercise: {
        dropdowns: [
          {
            label: "Identify which Bill of Rights amendment applies + whether incorporated to states via 14th Am Due Process: ___",
            options: ['Step 1 (Constitutional Provision)', 'Step 3 (Standard of Review)', 'Step 4 (Apply Precedent)', 'Step 5 (Impact + Competing Interests)']
          },
          {
            label: "Determine which test governs the claim — e.g., clear and present danger as refined by imminent lawless action, the presumption against prior restraint, or Tinker's substantial-disruption test: ___",
            options: ['Step 1 (Constitutional Provision)', 'Step 3 (Standard of Review)', 'Step 4 (Apply Precedent)', 'Step 5 (Impact + Competing Interests)']
          },
          {
            label: "Analyze practical consequences + balance individual liberty vs. competing government interests (national security, public safety, public order, public health, equality): ___",
            options: ['Step 1 (Constitutional Provision)', 'Step 3 (Standard of Review)', 'Step 4 (Apply Precedent)', 'Step 5 (Impact + Competing Interests)']
          }
        ],
        correctAnswers: ['Step 1 (Constitutional Provision)', 'Step 3 (Standard of Review)', 'Step 5 (Impact + Competing Interests)'],
        hint1: 'Step 1 — Identify constitutional source; check incorporation status; e.g., 2nd Am incorporated via McDonald 2010, 8th Am excessive fines incorporated via Timbs 2019; 5th Am grand jury NOT incorporated (Hurtado 1884).',
        hint2: 'Step 3 — Different rights have different tests; speech advocating illegal acts = clear and present danger as refined by imminent lawless action; press = heavy presumption against prior restraint; student speech = Tinker substantial disruption; searches = exclusionary rule.',
        hint3: 'Step 5 — Real-world consequences + balancing; identify federal/state/local impacts; consider federalism (state floor); democratic accountability vs. constitutional protection; political mobilization in response.'
      }
    },
    {
      id: 'govcivil6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-STEP FRAMEWORK to this scenario: a public school suspends a student from the cheer team for a profane social media post made away from school on a weekend, and the post causes no disruption at school. Using *Tinker v. Des Moines* (1969), what is the most likely outcome?",
            options: [
              "Under Tinker, schools have weaker interests in off-campus speech, so suspending the student for this post violated the First Amendment",
              "Tinker lets schools regulate any student speech at all, so the cheer suspension was upheld",
              "Under Bethel v. Fraser, vulgar student speech may be punished wherever it occurs, so the suspension was upheld as fair team discipline",
              "Under Hazelwood, the off-campus post counted as school-sponsored speech, so the school could punish it"
            ],
            correctAnswer: 0,
            explanation: 'Under 5 STEPS: (1) PROVISION — 1st Am speech, which applies to public schools; (2) GOVERNMENT ACTION — a public school disciplining a student for speech made away from school; (3) TEST — TINKER (1969, a required case): student speech is protected unless it causes a material and substantial disruption; (4) PRECEDENT + REASONING — the post caused no disruption at school and was made off campus, where the school\'s interest is weaker, so the suspension violated the First Amendment (the Court reached this result in Mahanoy v. B.L., 2021); (5) IMPACT — student expression vs. school discipline. Vulgar speech AT a school assembly (Fraser) and school-sponsored newspapers (Hazelwood) are different settings.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: DOBBS v. JACKSON WOMEN'S HEALTH ORGANIZATION (2022)

| Step | Application |
|---|---|
| **1. Constitutional Provision** | 14TH AM DUE PROCESS CLAUSE — Roe v. Wade 1973 had located right to abortion in 14th Am Due Process (substantive due process protecting privacy + autonomy); Casey 1992 reaffirmed but reframed as 'liberty interest' under 14th Am Due Process |
| **2. Government Action** | MISSISSIPPI GESTATIONAL AGE ACT — banned abortions after 15 weeks of pregnancy (with limited exceptions); challenged by Jackson Women's Health Organization (state's only licensed abortion clinic) |
| **3. Standard of Review** | SUBSTANTIVE DUE PROCESS — does the 14th Amendment's Due Process Clause protect abortion as part of the privacy right recognized in Griswold and extended in Roe? The majority answered NO, overruling Roe + Casey; with no constitutional right at stake, regulation of abortion was left to legislatures |
| **4. Apply Precedent** | MAJORITY (Alito, joined by Thomas, Gorsuch, Kavanaugh, Barrett — Roberts concurred only in judgment): Used 'DEEPLY ROOTED IN HISTORY AND TRADITION' test from Washington v. Glucksberg (1997); held abortion right NOT deeply rooted (most states criminalized at 14th Am ratification 1868); rejected Roe's trimester framework + Casey's undue burden; emphasized stare decisis CAN be overcome for 'egregiously wrong' decisions like Plessy. DISSENT (Breyer, Sotomayor, Kagan): Argued Roe + Casey reaffirmed for ~50 years; reliance interests (~50 years of women's autonomy + economic + family decisions); slippery slope to other privacy rights (Griswold 1965, Lawrence 2003, Obergefell 2015) — Thomas concurrence explicitly suggested revisiting these |
| **5. Impact + Competing Interests** | RETURNED ABORTION POLICY TO THE STATES (federalism). About a dozen states enforced near-total bans, several through TRIGGER LAWS written to take effect if Roe fell, while other states expanded protections. Voters decided BALLOT INITIATIVES in many states from 2022 to 2024, with results in both directions (as of 2025). COMPETING INTERESTS: a woman's bodily autonomy and privacy versus the state's interest in protecting potential life, and decision by courts versus decision by elected legislatures and voters |
      `
    },
    {
      id: 'govcivil6-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-STEP FRAMEWORK to ENGEL v. VITALE (1962) — required AP Gov SCOTUS case on school prayer.",
            options: [
              "A state-composed prayer in public schools violates the Establishment Clause, as incorporated by Everson, even if voluntary",
              "A voluntary prayer is protected by the Free Exercise Clause, so the Regents' prayer was upheld",
              "State education boards may compose prayers under the Tenth Amendment, since states control their own schools, staff and curricula",
              "A nondenominational prayer passes the Lemon test, so the Court upheld New York's practice"
            ],
            correctAnswer: 0,
            explanation: 'Working the steps: the provision is the Establishment Clause, applied to the states through the 14th Amendment (Everson, 1947). The government action is New York\'s Board of Regents composing a short nondenominational prayer for voluntary daily recitation. The Court (6-1, Justice Black) held that government may not compose or sponsor official prayers, and that making the prayer voluntary or nondenominational does not cure the violation. The case protects religious minorities and nonbelievers in public schools. It was not decided under the Free Exercise Clause or the Tenth Amendment, and the Lemon test did not yet exist (it came in 1971).'
          }
        ]
      }
    },
    {
      id: 'govcivil6-content-3',
      type: 'text' as const,
      content: `
## Foundational Documents Linkage (Required Documents)

| Document | Civil Liberties Connection |
|---|---|
| **BILL OF RIGHTS (1791)** | Source of all federal civil liberties protections; 10 amendments protecting speech, religion, assembly, press, arms, search/seizure, due process, jury trial, counsel, cruel and unusual punishment, etc. |
| **14TH AMENDMENT (1868)** | Due Process Clause vehicle for SELECTIVE INCORPORATION applying Bill of Rights to states; basis for substantive due process protecting unenumerated fundamental rights (Griswold 1965, Roe 1973, Lawrence 2003, Obergefell 2015, partially OVERRULED Dobbs 2022); Equal Protection Clause for civil rights |
| **FEDERALIST 78 (Hamilton) — required** | Independent, life-tenured judges guard 'the Constitution and the rights of individuals' against majority 'ill humors' — strong required-document evidence for courts protecting civil liberties |
| **BRUTUS No. 1 — required** | The required Anti-Federalist document: warned that a vast national government armed with the Necessary and Proper and Supremacy clauses would overpower the states and threaten liberty — the fear that led to the Bill of Rights |
| **'LETTER FROM A BIRMINGHAM JAIL' — required** | King's defense of nonviolent protest and of breaking unjust laws — evidence for speech, assembly and petition rights and for the equal protection clause motivating social movements (EK 3.10.A.2) |
| **9th Amendment** | Answers the worry that listing some rights implies no others exist; 'enumeration ... shall not be construed to deny or disparage others retained by the people' — one basis for unenumerated rights (EK 3.9.A.1) |
| **10th Amendment** | Reserved powers to states; emphasized limited federal powers + state sovereignty (became less important after incorporation) |

## AP Argument Essay Structure

| Element | Requirement |
|---|---|
| **THESIS** | Defensible thesis responding to prompt; must take a position |
| **EVIDENCE** | At least TWO pieces of evidence — at least ONE from a REQUIRED FOUNDATIONAL DOCUMENT (e.g., the Constitution and Bill of Rights, Federalist 51 or 78, Brutus No. 1; Federalist 84 and Brutus 2 are NOT on the required list); other can be from required SCOTUS case (Engel + Tinker + Schenck + NYT v. US + Yoder + Gideon + McDonald); other foundational document; or other relevant evidence |
| **REASONING** | Explain HOW evidence supports thesis; not just description but ANALYTICAL EXPLANATION |
| **RESPOND TO ALTERNATIVE PERSPECTIVE** | Acknowledge counterargument + REFUTE, CONCEDE, or REBUT; demonstrates sophisticated argumentation |
| **SCORING** | Argument essay typically scored on 6-point rubric; partial credit available for incomplete arguments; thesis + evidence + reasoning + alternative perspective each can earn points |
      `
    },
    {
      id: 'govcivil6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-STEP FRAMEWORK to *New York Times Co. v. United States* (1971), in which the Nixon administration sought a court order to stop newspapers from publishing the classified Pentagon Papers. What does the analysis show?",
            options: [
              "Under the First Amendment, the order failed because the government could not overcome the heavy presumption against prior restraint",
              "Under the Fourth Amendment, the papers could be seized because classified documents are not protected",
              "Under the First Amendment, the order was upheld because national security always outweighs the press",
              "Under the Tenth Amendment, the dispute was left to New York, which regulates newspapers in the state"
            ],
            correctAnswer: 0,
            explanation: 'NYT v. US (1971, a required case) under 5 STEPS: (1) PROVISION — 1st Am freedom of the press; (2) GOVERNMENT ACTION — the national government asked courts to block publication in advance (PRIOR RESTRAINT); (3) TEST — a HEAVY PRESUMPTION AGAINST PRIOR RESTRAINT, even when national security is claimed (EK 3.4.A.1); (4) PRECEDENT + REASONING — the government did not meet its heavy burden, so the newspapers could publish; (5) IMPACT — press freedom as a check on government secrecy vs. the national-security interest. The case was decided under the First Amendment, not the Fourth or Tenth, and national security does not automatically win.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-content-4',
      type: 'text' as const,
      content: `
## Sample AP Argument Essay Question

**PROMPT**: 'Develop an argument that explains whether or not the Supreme Court should defer to elected officials when civil liberties conflict with national security concerns. Use at least one piece of evidence from one of the following foundational documents: (1) Bill of Rights; (2) Federalist No. 78; (3) Brutus No. 1.'

**SAMPLE THESIS** (one position): The Supreme Court should NOT generally defer to elected officials when civil liberties conflict with national security because the judiciary's role is precisely to protect minority and individual rights against majority pressure during crises, as both the Bill of Rights and Federalist No. 78 anticipated.

**EVIDENCE**:
1. FEDERALIST No. 78 — Hamilton argued that independent, life-tenured judges guard 'the Constitution and the rights of individuals' against 'ill humors' that can sweep the majority — the judiciary exists to resist pressure in tense moments
2. KOREMATSU v. UNITED STATES (1944) (other relevant evidence; not a required case) — Court deferred to executive military judgment in upholding Japanese American internment under EO 9066; widely condemned since; demonstrates DANGER of deference

**REASONING**: Both pieces of evidence support deference resistance — Federalist No. 78's THEORETICAL CASE for an independent judiciary (rights matter most when government claims emergency necessity); Korematsu shows EMPIRICAL danger of deference (allowed mass civil liberties violation later widely condemned).

**ALTERNATIVE PERSPECTIVE**: Critics argue judicial deference appropriate during national security crises because (a) executive has unique expertise + information; (b) democratic accountability requires elected officials to make hard tradeoffs; (c) judiciary lacks competence in military/intelligence matters. REBUT: While these concerns are real, history shows deference has produced rulings the Court later repudiated (Korematsu); courts can apply scrutiny while still recognizing legitimate national security interests; the very purpose of constitutional protections is to constrain government precisely when it claims emergency necessity.

> 🔑 Key takeaway: The five steps (provision and incorporation, government action, governing test, precedent, competing interests) keep a civil liberties answer organized and specific. Applied to Dobbs (2022), they show the Court reading the 14th Amendment's Due Process Clause narrowly, overruling Roe and returning abortion regulation to elected legislatures. In the argument essay, choose a defensible claim, support it with at least one required foundational document plus a second piece of evidence, explain the reasoning that links evidence to claim, and respond to an opposing view.
      `
    },
    {
      id: 'govcivil6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Sample AP Argument Essay — How would you defend the thesis: 'The Supreme Court should NOT defer to elected officials when civil liberties conflict with national security'?",
            options: [
              "Federalist 78 casts courts as guardians of rights against majority passions, and Korematsu shows the cost of deference",
              "Federalist 70 says courts must defer to an energetic executive in crises, so Korematsu shows the system working as intended",
              "Brutus No. 1 praised life-tenured judges as protectors of the states, so Trump v. Hawaii proves courts never defer in crises",
              "Federalist 10 says factions should decide security policy, so judges should follow polls when liberties and safety conflict"
            ],
            correctAnswer: 0,
            explanation: 'A strong defense pairs a required document with historical evidence. Federalist No. 78 argues that independent, life-tenured judges must guard "the Constitution and the rights of individuals" against the passing moods of the majority. Korematsu v. United States (1944), which deferred to the military and upheld the internment of Japanese Americans, shows what deference can cost; the Court later called it gravely wrong (Trump v. Hawaii, 2018). A full essay would answer the opposing view that the executive has expertise and accountability in crises. Federalist 70 does not tell courts to defer, Brutus No. 1 warned against federal judges, and Federalist 10 does not hand security policy to factions.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of steps in the framework for analyzing civil liberties problems.",
            answer: '5',
            acceptableAnswers: ['5', 'five'],
            hint: 'Constitutional Provision → Government Action → Standard of Review → Apply Precedent → Impact + Competing Interests.'
          },
          {
            prompt: "Number of the required Federalist Paper in which Hamilton argues that independent, life-tenured judges guard the Constitution and individual rights.",
            answer: '78',
            acceptableAnswers: ['78', 'no. 78', 'federalist 78'],
            hint: 'Hamilton; the judiciary as the "least dangerous" branch (EK 2.8.A.1).'
          },
          {
            prompt: "Number of pieces of EVIDENCE required for AP Argument Essay (at least how many).",
            answer: '2',
            acceptableAnswers: ['2', 'two'],
            hint: 'At least one must be from a REQUIRED FOUNDATIONAL DOCUMENT.'
          }
        ]
      }
    }
  ]
}
