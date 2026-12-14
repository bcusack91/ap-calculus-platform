export const govJudiciaryPart6Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic6-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for analyzing SCOTUS rulings |
| Worked example — *Dobbs v. Jackson Women's Health* (2022) |
| Required documents + required cases linkage |
| AP argument essay structure with sample |

> 🔑 Key idea: Master a 5-STEP FRAMEWORK to analyze any SCOTUS ruling: (1) constitutional/statutory provision; (2) precedent + stare decisis; (3) judicial approach (activism vs restraint); (4) holding + reasoning; (5) practical impact.
      `
    },
    {
      id: 'govjudic6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Analyzing SCOTUS Rulings

| Step | Question | Examples |
|---|---|---|
| **1. Provision** | What constitutional or statutory provision is at issue? | Dobbs — 14th Am Due Process; Citizens United — 1A speech + BCRA; McCulloch — N&P clause + Commerce + Supremacy |
| **2. Precedent** | What relevant precedents exist? Does the Court follow them (stare decisis, EK 2.9.A.1) or reject them? | Dobbs — Roe 1973 + Casey 1992; Brown — Plessy 1896; McDonald — Heller 2008 |
| **3. Judicial approach** | Does the ruling reflect judicial ACTIVISM (overturning precedent or striking down acts of other branches) or RESTRAINT (adhering to precedent, deferring to elected branches)? (EK 2.11.A.1) | Brown — activism in overturning Plessy; Dobbs — critics say activism, majority says returning the issue to legislatures; Lopez — striking down an act of Congress |
| **4. Holding + reasoning** | What did the Court hold and why? | Dobbs — no constitutional right to abortion; Lopez — carrying guns near schools is not interstate commerce; Citizens United — independent political spending is protected speech |
| **5. Practical impact** | What real-world consequences flow from the ruling? | Dobbs — abortion to states (about a dozen states enforced near-total bans as of 2025); Citizens United — rise of super PACs; Brown — slow, contested desegregation |
      `
    },
    {
      id: 'govjudic6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each piece of the Dobbs analysis to its framework step.**`,
      exercise: {
        dropdowns: [
          {
            label: "More than a dozen states enforce near-total bans, and abortion ballot measures follow: ___",
            options: ['Provision', 'Precedent', 'Holding + reasoning', 'Practical impact']
          }
        ],
        correctAnswers: ['Practical impact'],
        hint1: 'Step 5 — real-world consequences after the ruling.'
      }
    },
    {
      id: 'govjudic6-content-2',
      type: 'text' as const,
      content: `
## Worked Example — Dobbs v. Jackson Women's Health (2022)

| Step | Application |
|---|---|
| **1. Provision** | 14th Amendment Due Process Clause (Section 1) — does it protect the right to abortion? |
| **2. Precedent** | *Roe v. Wade* (1973) recognized constitutional abortion right under privacy/due process; *Planned Parenthood v. Casey* (1992) affirmed Roe but adopted 'undue burden' standard; both decisions had been heavily debated for ~50 years |
| **3. Judicial approach** | ALITO majority asked whether an abortion right was 'deeply rooted in this Nation's history and tradition' and concluded NOT — abortion was criminalized in most states from founding through 1973. Critics called overturning a 49-year precedent judicial ACTIVISM; the majority described it as RESTRAINT — handing the question back to elected legislatures (EK 2.11.A.1) |
| **4. Holding + reasoning** | Constitution does NOT protect right to abortion; Roe + Casey OVERRULED; rationale: (1) text doesn't mention abortion; (2) historically not protected; (3) substantive due process is suspect doctrine; (4) abortion involves moral question on which the people may decide; (5) stare decisis does not require keeping a precedent the majority viewed as 'egregiously wrong' from the start |
| **5. Practical impact** | Abortion regulation returned to states; about a dozen states enforced near-total bans and others kept broad access (as of 2025); political mobilization on both sides, with state ballot measures since 2022 producing results in both directions; ongoing legal battles over interstate travel + medication abortion + emergency care (EMTALA) |
      `
    },
    {
      id: 'govjudic6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — apply your knowledge**`,
      exercise: {
        questions: [
          {
            prompt: "Number of the amendment whose Due Process Clause was at issue in *Dobbs* (and in *Griswold*, the 1965 privacy case).",
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'Fourteenth', 'Fourteenth Amendment', '14th Amendment'],
            hint: 'The due process clause that applies to the states (EK 3.8.A.1).'
          },
          {
            prompt: "Term for the view that courts should adhere to precedent and defer to the elected branches (two words).",
            answer: 'judicial restraint',
            acceptableAnswers: ['judicial restraint', 'restraint', 'Judicial Restraint'],
            hint: 'EK 2.11.A.1 — the opposite of judicial activism.'
          }
        ]
      }
    },
    {
      id: 'govjudic6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each piece of the Dobbs analysis to its framework step.**`,
      exercise: {
        dropdowns: [
          {
            label: "The Fourteenth Amendment's Due Process Clause: ___",
            options: ['Provision', 'Precedent', 'Holding + reasoning', 'Practical impact']
          },
          {
            label: "The Court's 1973 and 1992 decisions recognizing a constitutional right to abortion: ___",
            options: ['Provision', 'Precedent', 'Holding + reasoning', 'Practical impact']
          }
        ],
        correctAnswers: ['Provision', 'Precedent'],
        hint1: 'Step 1 — which part of the Constitution is at issue?',
        hint2: 'Step 2 — the earlier decisions the Court had to follow or overrule.'
      }
    },
    {
      id: 'govjudic6-content-3',
      type: 'text' as const,
      content: `
## Required Documents + Required Cases Linkage

| Document or case | Connection to Judicial Review |
|---|---|
| **Article III** | Created federal judiciary; 'judicial Power' vested in SCOTUS; 'good Behaviour' tenure; jurisdiction provisions |
| **Article VI cl. 2 (Supremacy Clause)** | Constitution + federal laws + treaties = SUPREME LAW; binds state judges; basis for Court's authority over states |
| **Federalist 78** — required document | Hamilton — 'least dangerous branch' with 'neither force nor will, but merely judgment'; defends life tenure + judicial review; argues judiciary protects MINORITY RIGHTS against tyranny of the majority |
| **Marbury v. Madison (1803)** — required case | Established judicial review — Marshall: 'It is emphatically the province and duty of the Judicial Department to say what the law is'; foundation of modern federal judicial power |
| **McCulloch v. Maryland (1819)** — required case | Established national supremacy + broad implied powers via 'necessary and proper'; Marshall: 'the power to tax involves the power to destroy' |
| **Brutus No. 1** — required document | Anti-Federalist — warned of expansive federal authority + danger of judicial review absent democratic accountability |

## AP Argument Essay Structure

> ⚡ Sample argument essay prompt:
> *"Develop an argument that explains whether the Supreme Court's overruling of long-standing precedent in Dobbs (2022) is a legitimate exercise of judicial review or an inappropriate departure from stare decisis. Use at least one piece of evidence from one of the following: Federalist No. 78, Brutus No. 1, or the required case Marbury v. Madison."*
      `
    },
    {
      id: 'govjudic6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Dobbs Analysis** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best applies the 5-step framework to analyze *Dobbs v. Jackson Women's Health Organization* (2022)?",
            options: [
              "Under the 14th Amendment, the majority found abortion not deeply rooted in history and tradition and overruled earlier precedents",
              "Under the 9th Amendment, the majority found abortion a right reserved to the people and reaffirmed earlier precedents",
              "Under the Commerce Clause, the majority found abortion regulation a federal power and imposed a national ban",
              "Under the 1st Amendment, the majority found abortion protected as religious liberty and struck state limits"
            ],
            correctAnswer: 0,
            explanation: '5-step Dobbs analysis: (1) PROVISION — 14th Am DPC; abortion right "deeply rooted in history and tradition"? (2) PRECEDENT — the Court\'s 1973 and 1992 abortion decisions had recognized a constitutional abortion right, debated for nearly 50 years; (3) JUDICIAL APPROACH — history-and-tradition reasoning (Alito), criticized as activism, defended as returning the issue to voters; abortion criminalized most states founding through 1973 → NOT deeply rooted; (4) HOLDING — no constitutional right; those precedents OVERRULED; rationale: text silent, historically not protected, substantive due process suspect, abortion = moral question for the people; (5) IMPACT — abortion returned to the states; more than a dozen states enforced near-total bans, while others added protections, and in 2022 voters in some Republican-leaning states, such as Kansas, rejected anti-abortion ballot measures.'
          }
        ]
      }
    },
    {
      id: 'govjudic6-content-4',
      type: 'text' as const,
      content: `
| Component | Sample for 'legitimate exercise' position |
|---|---|
| **THESIS** | The Supreme Court's overruling of long-standing precedent in *Dobbs* (2022) is a LEGITIMATE EXERCISE OF JUDICIAL REVIEW because it applies Hamilton's foundational principle from *Federalist 78* — that the judiciary must apply the Constitution as the supreme law even when this requires correcting prior errors |
| **EVIDENCE 1 (Federalist 78)** | Hamilton's *Federalist 78* (REQUIRED FOUNDATIONAL DOCUMENT) argues that 'no legislative act, therefore, contrary to the Constitution, can be valid' and that courts must apply the Constitution as 'fundamental law' over conflicting statutes; the same logic applies to PRIOR JUDICIAL DECISIONS that incorrectly interpreted the Constitution; if Roe (1973) lacked constitutional foundation (as Alito argued in Dobbs — abortion was criminalized in most states from founding through 1973 and has no roots in 'this Nation's history and tradition'), then maintaining it would itself violate Hamilton's principle |
| **EVIDENCE 2 (Marbury)** | *Marbury v. Madison* (1803) established that 'It is emphatically the province and duty of the Judicial Department to say what the law is' — this duty is ONGOING, not satisfied by deference to prior incorrect decisions; the Marshall Court did not consider itself bound by erroneous British or colonial precedents but applied the Constitution as it understood it |
| **EVIDENCE 3 (Brown v. Board)** | Stare decisis plays an important role (EK 2.9.A.1) but has never been absolute — the required case *Brown v. Board* (1954) rejected the 'separate but equal' doctrine of *Plessy* (1896) after 58 years, and a Court whose composition changes through appointments has repeatedly established new or rejected existing precedents (EK 2.9.A.2) |
| **REBUTTAL** | Critics argue overruling 50-year precedents undermines the Court's legitimacy and predictability; HOWEVER, prior Courts have overruled equally long-standing precedents (Brown 1954 overruled Plessy 1896 after 58 years; West Coast Hotel 1937 overruled Adkins 1923 after 14 years) and we now consider those overrulings legitimate corrections; the test is whether the prior precedent was correctly decided, not how long it stood |
| **CONCLUSION** | Dobbs reflects Hamilton's principle that the Constitution as supreme law must prevail over erroneous prior decisions; provided the Court takes stare decisis seriously, overruling incorrect precedents is the Court's CONSTITUTIONAL DUTY, not a departure from judicial role |
      `
    },
    {
      id: 'govjudic6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Dobbs Analysis** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best demonstrates how Federalist 78 supports the legitimacy of judicial review even when overturning long-standing precedents?",
            options: [
              "If the Constitution is supreme law, a precedent that misreads it must yield just as a conflicting statute must",
              "Hamilton held that precedent outranks the Constitution, so courts may never revisit an earlier constitutional ruling",
              "Hamilton said judges should follow public opinion, so overruling precedent is legitimate whenever polls favor it",
              "Hamilton argued that Congress should decide when precedents are wrong, since the legislature holds the power of will"
            ],
            correctAnswer: 0,
            explanation: 'Federalist 78 supports judicial review even of long-standing precedents: (1) CONSTITUTION AS SUPREME LAW — "no legislative act...contrary to the Constitution, can be valid" → applies equally to JUDICIAL DECISIONS misinterpreting Constitution; (2) JUDGMENT AS DEFINING POWER — judiciary has "merely judgment" → must be EXERCISED in each case based on Constitution as judges currently understand it; (3) LIFE TENURE PURPOSE — enables INDEPENDENT application of Constitution, not entrenchment of prior decisions; (4) MINORITY RIGHTS PROTECTION — protecting against ENTRENCHED MAJORITARIAN ERRORS in earlier decisions. → Constitutional DUTY to overrule precedents current Court determines were incorrectly decided.'
          }
        ]
      }
    },
    {
      id: 'govjudic6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — apply your knowledge**`,
      exercise: {
        questions: [
          {
            prompt: "Year the Supreme Court decided *Dobbs v. Jackson Women's Health Organization*, holding that the Constitution does not confer a right to abortion.",
            answer: '2022',
            acceptableAnswers: ['2022'],
            hint: 'Same year as Russia invading Ukraine; Biden 2nd year.'
          }
        ]
      }
    },
    {
      id: 'govjudic6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Argument Essay**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: 'Develop an argument explaining whether the modern Roberts Court's overruling of its abortion precedents in Dobbs reflects a LEGITIMATE EXERCISE of judicial review or an INAPPROPRIATE DEPARTURE from stare decisis.' What is the strongest argument for LEGITIMATE EXERCISE?",
            options: [
              "Precedents that misread the Constitution deserve no deference, and Marbury makes saying what the law is the Court's duty",
              "Stare decisis is a constitutional command, so the Court must keep every earlier precedent in place no matter how flawed it is",
              "Congress approved the overruling in advance, so the Court was merely carrying out the legislature's will",
              "Public opinion polls favored overruling, so the Court simply followed the majority"
            ],
            correctAnswer: 0,
            explanation: 'Strongest LEGITIMATE EXERCISE: (1) HAMILTON FEDERALIST 78 — "no legislative act...contrary to the Constitution, can be valid" → applies to PRIOR JUDICIAL DECISIONS misinterpreting Constitution; if the 1973 precedent lacked constitutional foundation, maintaining it would violate Hamilton\'s principle; (2) MARBURY DUTY ONGOING — "say what the law is" not satisfied by deference to incorrect prior decisions; (3) HISTORICAL PRECEDENT — Brown rejected Plessy after 58 years and is now seen as a legitimate correction; (4) EK 2.9.A.2 — new majorities have always established new or rejected existing precedents; (5) DEMOCRATIC ACCOUNTABILITY — Dobbs returned abortion to political process consistent with Federalist 78 democratic legitimacy emphasis.'
          },
          {
            question: "What is the strongest argument that the recent overrulings represent an INAPPROPRIATE DEPARTURE from stare decisis?",
            options: [
              "Rapidly overruling settled precedents undermines stability and reliance interests, eroding the Court's legitimacy",
              "The overrulings were unanimous, so they strengthened public trust in the Court",
              "Stare decisis forbids overruling any precedent older than twenty years, so both decisions were void from the start under Article III",
              "The Court lacks power to hear abortion cases, so the overruling exceeded its jurisdiction"
            ],
            correctAnswer: 0,
            explanation: 'Counter (INAPPROPRIATE DEPARTURE): (1) STARE DECISIS LEGITIMACY — the Court depends on perceived legitimacy, and respect for precedent gives PREDICTABILITY + STABILITY; overruling a precedent that had stood for nearly 50 years can erode that legitimacy, and the Court\'s public approval fell after the decision; (2) PARTISAN PATTERN — an ideologically split vote suggests a result-driven change (contrast Brown, 9-0); (3) RELIANCE INTERESTS — people had organized their lives around the old rule for decades; (4) ACCOUNTABILITY — life-tenured, unelected judges reversed a long-settled rule (EK 2.11.A.1 activism debate); (5) BRUTUS 1 WARNING — the Anti-Federalist feared life-tenured judges with no accountability reshaping constitutional law. The other choices misstate the vote, invent an age limit on precedent, or deny the Court\'s jurisdiction.'
          }
        ]
      }
    }
  ]
}
