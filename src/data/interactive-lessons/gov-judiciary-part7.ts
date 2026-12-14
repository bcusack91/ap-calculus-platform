export const govJudiciaryPart7Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic7-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1789-2023 |
| Required AP Gov SCOTUS cases on the Judiciary |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: Hamilton called the judiciary the "least dangerous" branch in Federalist No. 78 because it has neither the purse nor the sword, yet *Marbury v. Madison* (1803) gave it the power of judicial review. This review connects Article III, Federalist No. 78 and Brutus No. 1, the required cases, and the debates over judicial activism, restraint and precedent.
      `
    },
    {
      id: 'govjudic7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1789-2023

| Year | Event | Judicial significance |
|---|---|---|
| 1789 | Judiciary Act | Created lower federal courts + 6-justice SCOTUS |
| 1803 | *Marbury v. Madison* | Established judicial review |
| 1819 | *McCulloch v. Maryland* | National supremacy + broad implied powers |
| 1865-70 | 13th + 14th + 15th Amendments | Civil War Amendments — abolished slavery, defined citizenship + equal protection, barred racial denial of the vote (EK 3.12.A.1, 5.1.A.1) |
| 1869 | Judiciary Act | Set SCOTUS at 9 justices (held since) |
| 1896 | *Plessy v. Ferguson* | 'Separate but equal'; Harlan dissent |
| 1919 | *Schenck v. United States* | Clear and present danger (REQUIRED) |
| 1925 | *Gitlow v. New York* | First major incorporation (1A speech) |
| 1937 | FDR court-packing plan + 'Switch in time' | Hughes Court abandoned Lochner |
| 1937 | *West Coast Hotel v. Parrish* + *NLRB v. Jones & Laughlin* | New Deal upheld |
| 1954 | *Brown v. Board of Education* | Overruled *Plessy*; ended de jure school segregation |
| 1957 | Eisenhower deploys 101st Airborne to Little Rock | Enforce *Brown* against Faubus's resistance |
| 1961 | *Mapp v. Ohio* | Exclusionary rule incorporated |
| 1962 | *Engel v. Vitale* + *Baker v. Carr* | School prayer + reapportionment |
| 1963 | *Gideon v. Wainwright* | Right to counsel incorporated |
| 1964 | *Reynolds v. Sims* | One-person-one-vote (follows *Baker*) |
| 1965 | *Griswold v. Connecticut* | Right to privacy (named in EK 3.9.A.2) |
| 1966 | *Miranda v. Arizona* | Miranda warnings |
| 1969 | *Tinker v. Des Moines* + Burger CJ | Student speech + Burger Court begins |
| 1971 | *New York Times v. United States* | Prior restraint (REQUIRED) |
| 1972 | *Wisconsin v. Yoder* | Free exercise (REQUIRED) |
| 1973 | *Roe v. Wade* | Abortion right (overruled 2022) |
| 1974 | *US v. Nixon* | Executive privilege qualified |
| 1976 | *Buckley v. Valeo* | Campaign finance framework |
| 1978 | *Regents of UC v. Bakke* | Affirmative action mixed |
| 1986 | Rehnquist becomes CJ | Conservative shift begins |
| 1987 | Bork rejected 42-58 | Modern partisan judicial nomination era begins |
| 1991 | Thomas confirmed 52-48 (Anita Hill) | Contentious confirmations |
| 1993 | *Shaw v. Reno* | Racial gerrymandering (REQUIRED) |
| 1995 | *US v. Lopez* | First Commerce Clause limit since 1937 |
| 2005 | Roberts becomes CJ | Roberts Court begins |
| 2010 | *Citizens United v. FEC* + *McDonald v. Chicago* | Corporate political expenditures + 2A incorporated (both REQUIRED) |
| 2015 | *Obergefell v. Hodges* | Same-sex marriage |
| 2016 | Garland blockade | McConnell refused hearing for 11 months |
| 2018 | Kavanaugh confirmed 50-48 (Ford) | Narrowest margin since 1881 |
| 2020 | Barrett confirmed 8 days before election | 6-3 conservative majority cemented |
| 2022 | *Dobbs v. Jackson Women's Health* | Overruled Roe; no constitutional right to abortion (named in EK 3.9.A.2) |
| 2023 | *SFFA v. Harvard* | Race-based affirmative action in college admissions struck |
      `
    },
    {
      id: 'govjudic7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year *Brown v. Board of Education* overruled *Plessy* and ended de jure school segregation.",
            answer: '1954',
            acceptableAnswers: ['1954'],
            hint: 'Decided unanimously 9-0 by Warren Court.'
          }
        ]
      }
    },
    {
      id: 'govjudic7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each historic SCOTUS case to its constitutional principle.**`,
      exercise: {
        dropdowns: [
          {
            label: "Overruled *Plessy v. Ferguson*; ended de jure school segregation (1954): ___",
            options: ['*Marbury v. Madison*', '*McCulloch v. Maryland*', '*Brown v. Board*', '*Gideon v. Wainwright*']
          }
        ],
        correctAnswers: ['*Brown v. Board*'],
        hint1: 'Brown 1954 = unanimous 9-0; overruled Plessy 1896; ended de jure school segregation.'
      }
    },
    {
      id: 'govjudic7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: 'Develop an argument that explains whether the modern Supreme Court has been good or bad for American constitutional democracy.' What is the strongest argument that it has been GOOD?",
            options: [
              "Rulings like Brown and Gideon protected minority rights that majorities ignored, fulfilling Hamilton's vision in Federalist 78",
              "Rulings like Plessy and Korematsu deferred to elected majorities, showing the Court's proper restraint",
              "Rulings like Lochner and Dred Scott protected property rights against Congress, which Brutus 1 praised as essential to liberty",
              "The Court has avoided controversial rulings, letting Congress settle every rights question"
            ],
            correctAnswer: 0,
            explanation: 'Pro-modern-Court: (1) RIGHTS REVOLUTION — Warren Court expanded civil rights (Brown 1954, Loving 1967), criminal procedure (Mapp 1961, Gideon 1963, Miranda 1966), reapportionment (Baker 1962, Reynolds 1964 "one person, one vote"). (2) MINORITY-RIGHTS PROTECTION (Federalist 78) — Court protected unpopular minorities (racial minorities Brown; criminal defendants Gideon + Miranda; religious dissenters Engel; same-sex couples Obergefell 2015) when democratic process wouldn\'t. (3) EXECUTIVE OVERREACH CHECK — rulings against presidents, from Truman\'s 1952 steel-mill seizure to Nixon\'s Watergate tapes in 1974. (4) FEDERALISM BALANCE — expansion (Wickard 1942, Heart of Atlanta 1964) + limitation (Lopez 1995, Morrison 2000, NFIB v. Sebelius 2012). (5) INSTITUTIONAL LEGITIMACY — generally trusted; provides constitutional certainty + dispute resolution.'
          }
        ]
      }
    },
    {
      id: 'govjudic7-content-2',
      type: 'text' as const,
      content: `
## Required AP Gov SCOTUS Cases on the Judiciary

| Case | Year | Holding | Significance |
|---|---|---|---|
| *Marbury v. Madison* | 1803 | Established judicial review | Founded judicial review of executive + legislative actions |
| *McCulloch v. Maryland* | 1819 | National supremacy + broad implied powers | Foundational case on federal-state relations + necessary and proper |

## Other Cases You Will Meet — Required or Not?

The CED requires 14 cases. Know each required case's facts, holding, and reasoning; for every other case, the exam supplies the facts and holding if it uses it.

| Case | Year | Holding | Status |
|---|---|---|---|
| *Plessy v. Ferguson* | 1896 | Separate but equal | Doctrine named in EK 3.12.A.1 |
| *Schenck v. United States* | 1919 | Clear and present danger | REQUIRED |
| *Gitlow v. New York* | 1925 | First major incorporation (1A speech) | Context for selective incorporation |
| *NLRB v. Jones & Laughlin* | 1937 | Federal labor regulation upheld | Context (New Deal conflict) |
| *Brown v. Board* | 1954 | Overruled Plessy | REQUIRED |
| *Mapp v. Ohio* | 1961 | Exclusionary rule incorporated | Rule named in EK 3.8.A.4 |
| *Engel v. Vitale* | 1962 | Public school prayer struck | REQUIRED |
| *Baker v. Carr* | 1962 | Reapportionment justiciable | REQUIRED |
| *Gideon v. Wainwright* | 1963 | Right to counsel incorporated | REQUIRED |
| *Griswold v. Connecticut* | 1965 | Right to privacy | Named in EK 3.9.A.2 |
| *Miranda v. Arizona* | 1966 | Miranda warnings | Rule named in EK 3.8.A.2 |
| *Tinker v. Des Moines* | 1969 | Student speech protected | REQUIRED |
| *New York Times v. United States* | 1971 | No prior restraint of the Pentagon Papers | REQUIRED |
| *Wisconsin v. Yoder* | 1972 | Amish free exercise outweighs compulsory schooling | REQUIRED |
| *Roe v. Wade* | 1973 | Abortion right (overruled by Dobbs 2022) | Named in EK 3.9.A.2 |
| *US v. Nixon* | 1974 | Executive privilege qualified | Illustrative |
| *Buckley v. Valeo* | 1976 | Campaign-finance framework | Context for EK 5.11 |
| *Shaw v. Reno* | 1993 | Race-based districts face equal protection challenge | REQUIRED |
| *US v. Lopez* | 1995 | First Commerce Clause limit since 1937 | REQUIRED |
| *Citizens United v. FEC* | 2010 | Corporate political expenditures | REQUIRED |
| *McDonald v. Chicago* | 2010 | 2A incorporated | REQUIRED |
| *Obergefell v. Hodges* | 2015 | Same-sex marriage | Illustrative |
| *Dobbs v. Jackson Women's Health* | 2022 | Overruled Roe; left abortion to legislatures | Named in EK 3.9.A.2 |
| *Students for Fair Admissions v. Harvard* | 2023 | Race-based affirmative action struck | Context for EK 3.13.A.1 |
      `
    },
    {
      id: 'govjudic7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year *Marbury v. Madison* established judicial review.",
            answer: '1803',
            acceptableAnswers: ['1803'],
            hint: 'Marshall on Court since 1801; 2 years into Jefferson presidency.'
          },
          {
            prompt: "Year *McCulloch v. Maryland* established national supremacy + broad implied powers.",
            answer: '1819',
            acceptableAnswers: ['1819'],
            hint: 'Same year as Adams-Onís Treaty; Marshall Court at peak.'
          }
        ]
      }
    },
    {
      id: 'govjudic7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each historic SCOTUS case to its constitutional principle.**`,
      exercise: {
        dropdowns: [
          {
            label: "Established national supremacy + broad implied powers via 'necessary and proper' (1819): ___",
            options: ['*Marbury v. Madison*', '*McCulloch v. Maryland*', '*Gibbons v. Ogden*', '*Citizens United*']
          }
        ],
        correctAnswers: ['*McCulloch v. Maryland*'],
        hint1: 'McCulloch 1819 = national supremacy + broad implied powers; "the power to tax involves the power to destroy."'
      }
    },
    {
      id: 'govjudic7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Article III** | Judicial branch; vested in 'one supreme Court' + 'inferior Courts' Congress establishes |
| **Judicial Review** | Power of federal courts to declare acts of Congress + executive unconstitutional; Marbury 1803 |
| **Original Jurisdiction** | SCOTUS first hears case (ambassadors + states cases per Art III § 2 cl. 2) |
| **Appellate Jurisdiction** | SCOTUS reviews lower court decisions; ~99% of SCOTUS cases |
| **Stare Decisis** | 'Stand by what is decided' — respect for precedent |
| **Judicial Activism** | Court actively interprets Constitution; may strike statutes; may overturn precedent |
| **Judicial Restraint** | Court defers to elected branches; presumes statutes constitutional |
| **Majority Opinion** | Opinion of 5+ justices; binding precedent |
| **Concurring Opinion** | Justice agrees w/ result, different reasoning |
| **Dissenting Opinion** | Justice disagrees w/ majority; not binding |
| **Plurality Opinion** | When no single opinion gets 5 votes; the opinion with the most votes announces the judgment |
| **Per Curiam** | Unsigned opinion of the Court |
| **Federalist 78** | Hamilton — judiciary 'least dangerous branch'; defends judicial review + life tenure |
| **Brutus 1** | Anti-Federalist — warned of expansive federal authority + unaccountable judiciary |
| **Court-Packing** | Adding justices to alter ideological balance; FDR 1937 plan failed |
| **Life Tenure** | Justices serve 'during good Behaviour' — lets the Court issue unpopular rulings independent of the political climate (EK 2.10.A.1) |
| **Amicus Curiae** | 'Friend of the court' brief filed by an interest group to inform the justices (EK 5.6.A.1) |
| **Limits on the Court** | Statutes modifying a decision, constitutional amendments, appointments, delayed implementation, removing appellate jurisdiction (EK 2.11.B.1) |
| **Incorporation Doctrine** | 14th Am Due Process incorporates Bill of Rights against states |
      `
    },
    {
      id: 'govjudic7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Cases & Documents** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the role of *Marbury v. Madison* (1803) and *McCulloch v. Maryland* (1819) as REQUIRED AP Gov SCOTUS cases on the Judiciary?",
            options: [
              "Marbury established judicial review and McCulloch upheld implied powers and national supremacy, defining federal judicial power",
              "Marbury upheld implied powers and McCulloch established judicial review, together limiting the reach of federal courts",
              "Marbury recognized a state right to nullify federal laws and McCulloch let states tax the national bank",
              "Marbury created the Rule of Four and McCulloch set the Court's size at nine justices"
            ],
            correctAnswer: 0,
            explanation: 'Marbury + McCulloch = TWO of the 14 REQUIRED AP Gov SCOTUS cases; FOUNDATIONAL to Judiciary unit. (1) MARBURY (1803) → JUDICIAL REVIEW; Marshall: "the province and duty of the Judicial Department to say what the law is"; struck Judiciary Act 1789 § 13 as expanding original jurisdiction beyond Art III § 2 cl 2. (2) McCULLOCH (1819) → NATIONAL SUPREMACY + BROAD IMPLIED POWERS; upheld Bank of US via "necessary and proper"; struck MD tax — "the power to tax involves the power to destroy." JOINT: federal judicial power over federal political branches (Marbury) + over states (McCulloch); both by JOHN MARSHALL → Marshall Court nationalist FEDERALIST jurisprudence = foundation of modern American constitutional law.'
          }
        ]
      }
    },
    {
      id: 'govjudic7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample concept-application prompt:
> *"In 2022, the Supreme Court held in Dobbs v. Jackson Women's Health Organization that the Constitution does not protect a right to abortion, overruling the Court's earlier abortion precedents. (A) Identify the constitutional clause that the Court analyzed in Dobbs. (B) Explain how the majority justified overruling those precedents. (C) Explain how this ruling could affect the relationship between federal and state governments."*

| Part | Approach |
|---|---|
| **(A) Constitutional clause** | The 14TH AMENDMENT DUE PROCESS CLAUSE — which provides 'nor shall any State deprive any person of life, liberty, or property, without due process of law' — was the clause analyzed in Dobbs; the question was whether 'liberty' protected by the clause includes a right to abortion under SUBSTANTIVE DUE PROCESS doctrine |
| **(B) Majority justification** | The MAJORITY (Alito + 4 conservatives) justified overruling the earlier precedents through several arguments: (1) HISTORY AND TRADITION — an abortion right is NOT 'deeply rooted in this Nation's history and tradition' because abortion was criminalized in most states from the founding through 1973; (2) TEXT — the Constitution does not mention abortion; (3) SUBSTANTIVE DUE PROCESS should be used cautiously when recognizing rights the text does not name; (4) DEMOCRATIC LEGITIMACY — abortion involves a moral question on which the people may decide through their elected representatives; (5) STARE DECISIS does not require keeping a precedent the majority considered 'egregiously wrong' from the start |
| **(C) Effect on federal-state relationship** | Dobbs SHIFTED ABORTION REGULATION FROM FEDERAL CONSTITUTIONAL RIGHT to STATE LEGISLATIVE PREROGATIVE — a major federalism realignment: (1) MORE THAN A DOZEN STATES ENFORCED NEAR-TOTAL ABORTION BANS, while many others kept or expanded access; (2) RESULT — SIGNIFICANT INTERSTATE VARIATION, much like the state-by-state patterns before 1973; (3) NEW FEDERAL-STATE TENSIONS — for example, over federal rules for medication approved by a federal agency and over travel between states; (4) STATE ACCESS POINTS — advocates on both sides shifted to state legislatures, state courts and ballot measures (EK 1.9.A.1) |

> 🔑 Key takeaway: Life tenure and judicial review let federal courts check the elected branches, which is why Federalist No. 78 defended judicial independence and Brutus No. 1 feared unaccountable judges. The Court's power is still limited: it depends on the other branches to enforce its rulings, Congress can change its jurisdiction and propose amendments, and presidents and senators shape it through appointments. Shifts in membership explain why precedents are sometimes overturned.
      `
    },
    {
      id: 'govjudic7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Cases & Documents** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does the relationship between Federalist 78 and Brutus 1 frame modern debates about judicial power?",
            options: [
              "Hamilton called the courts the least dangerous branch, while Brutus feared federal courts would eclipse state courts",
              "Hamilton warned the federal courts would become too powerful, while Brutus defended life tenure as a guard for liberty",
              "Hamilton and Brutus both called for elected judges, disagreeing only about the length of judicial terms in the new system",
              "Hamilton proposed abolishing judicial review, while Brutus argued the Supreme Court should answer to the state legislatures"
            ],
            correctAnswer: 0,
            explanation: 'Federalist 78 + Brutus 1 = OPPOSITE foundational arguments framing modern judicial power debates. (1) HAMILTON F78 — judiciary "LEAST DANGEROUS" branch; "neither force nor will, but merely judgment"; defended JUDICIAL REVIEW because Constitution as "fundamental law" prevails; defended LIFE TENURE for independence; protects MINORITY RIGHTS against tyranny of majority. (2) BRUTUS 1 (Anti-Federalist Robert Yates) — federal judicial power DANGEROUSLY UNCHECKED; life-tenured judges with no accountability would "feel themselves independent of Heaven itself" + expand federal authority over states + interpret Constitution to favor expansive federal power. (3) MODERN — defenders of SCOTUS expansion cite Hamilton; critics of unaccountable life-tenured judges (esp. modern overruling like Dobbs) cite Brutus 1. Both = REQUIRED AP Gov foundational documents.'
          }
        ]
      }
    },
    {
      id: 'govjudic7-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each historic SCOTUS case to its constitutional principle.**`,
      exercise: {
        dropdowns: [
          {
            label: "Established judicial review (1803): ___",
            options: ['*Marbury v. Madison*', '*McCulloch v. Maryland*', '*Brown v. Board*', '*Dobbs v. Jackson*']
          }
        ],
        correctAnswers: ['*Marbury v. Madison*'],
        hint1: 'Marbury 1803 = judicial review; Marshall: "It is emphatically the province and duty of the Judicial Department to say what the law is."'
      }
    },
    {
      id: 'govjudic7-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "What is the strongest argument that the modern Supreme Court has been BAD for American constitutional democracy?",
            options: [
              "Unelected and life-tenured judges have overridden democratic choices, realizing Brutus's warning about unaccountable federal courts",
              "The Court has deferred too often to democratic majorities in Congress, leaving judicial review unused since Marbury",
              "Judges face reelection every six years, so rulings shift with partisan campaigns rather than with the Constitution's text and history",
              "The Court has shrunk federal power so far that Brutus's fears of national dominance were proved wrong"
            ],
            correctAnswer: 0,
            explanation: 'The strongest argument uses a required document: Brutus No. 1 warned that life-tenured federal judges, answerable to no one, would expand their own power, and justices are in fact unelected and serve for life (EK 2.10.A.1). Critics from different sides cite rulings they see as overriding democratic choices: some point to Roe v. Wade (1973) taking abortion policy away from legislatures, others to Citizens United (2010) striking down spending limits or Dobbs (2022) overruling a long-standing precedent. A full essay would also answer the opposing view that judicial review protects minority rights. The other options fail: the Court uses judicial review often, federal judges never face reelection, and the Court has not shrunk federal power enough to disprove Brutus.'
          }
        ]
      }
    }
  ]
}
