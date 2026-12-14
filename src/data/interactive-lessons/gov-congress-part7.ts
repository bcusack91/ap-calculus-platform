export const govCongressPart7Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong7-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1787-2024 |
| Required AP Gov SCOTUS cases on Congress |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: Congress is the first branch described in the Constitution. This review connects its bicameral structure, its Article I powers, the lawmaking process, and the required documents and cases that explain it: Federalist No. 10 and No. 51, Brutus No. 1, and *McCulloch*, *Lopez*, *Baker v. Carr* and *Shaw v. Reno*.
      `
    },
    {
      id: 'govcong7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1787-2024

| Year | Event | Congressional significance |
|---|---|---|
| 1787 | Constitutional Convention | Bicameral Congress designed via Connecticut Compromise |
| 1789 | Constitution effective | Congress convenes; Judiciary Act creates federal courts |
| 1791 | Bill of Rights | First Congress proposes; states ratify |
| 1803 | *Marbury v. Madison* | Judicial review of acts of Congress established |
| 1810 | Cannon Revolt precursor | Henry Clay Speaker — first powerful Speaker |
| 1819 | *McCulloch v. Maryland* | Necessary and Proper Clause = broad implied powers |
| 1861-65 | Civil War + Republican legislative dominance | Homestead Act, Pacific Railroad Acts, Morrill Act, National Banking Acts |
| 1868 | Andrew Johnson impeached | House 126-47; Senate acquits 35-19 (1 vote short of 2/3) |
| 1910 | Cannon Revolt | Speaker stripped of Rules Committee chairmanship + committee-appointment authority |
| 1913 | 17th Amendment | Direct popular election of senators |
| 1917 | Senate Rule 22 | First cloture rule (originally 2/3 = 67 votes) |
| 1929 | Permanent Apportionment Act | Caps House at 435 members |
| 1933 | "Hundred Days" | New Deal Congress passes 15 major bills in 100 days |
| 1937 | Court-packing failure + "switch in time" | Federal regulatory authority expansion accepted |
| 1938 | Conservative Coalition emerges | Southern Democrats + Republicans block further New Deal |
| 1946 | Legislative Reorganization Act | Modernizes committee system |
| 1957 | Civil Rights Act 1957 | Strom Thurmond filibuster (24h 18m, longest individual) |
| 1962 | *Baker v. Carr* | Apportionment justiciable; one person, one vote |
| 1964 | *Wesberry v. Sanders* + Civil Rights Act 1964 | Districts equal population; broke 75-day filibuster |
| 1965 | Voting Rights Act + Medicare + Medicaid + ESEA + Immigration Act | Great Society peak |
| 1973 | War Powers Resolution | Watergate-era reform of war powers |
| 1974 | Budget and Impoundment Control Act | Creates CBO + budget committees; limits impoundment (CED illustrative) |
| 1975 | Senate cloture lowered to 60 (3/5) | Replaces 67 (2/3) requirement |
| 1986 | Tax Reform Act | Last major bipartisan economic legislation (passed 97-3 Senate) |
| 1993 | *Shaw v. Reno* | Race-based redistricting open to equal protection challenge (REQUIRED) |
| 1994 | Republican Revolution | Gingrich Speaker; Contract with America |
| 1995 | *United States v. Lopez* | First Commerce Clause limit since 1937 |
| 1996 | Welfare Reform (PRWORA) + Telecommunications Act + DOMA | Gingrich-Clinton bipartisan compromise |
| 2010 | Affordable Care Act | Passed the Senate with exactly 60 votes — enough for cloture |
| 2012 | *NFIB v. Sebelius* | ACA Commerce Clause limit but valid as tax; Medicaid expansion coercive |
| 2018-19 | 35-day government shutdown | Longest in U.S. history (border wall fight) |
| 2019, 2021 | Trump impeached twice | Senate acquits both times |
| 2019 | *Rucho v. Common Cause* | Partisan gerrymandering non-justiciable in federal court |
| 2021 | American Rescue Plan Act | Party-line; \\$1.9T COVID relief |
| 2022 | Inflation Reduction Act | Party-line; climate + healthcare + minimum corporate tax |
| 2023 | Speaker Kevin McCarthy ousted | First Speaker removed by motion to vacate; 22-day vacancy |
      `
    },
    {
      id: 'govcong7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: 'Develop an argument that explains whether the framers' original design for Congress remains effective in the modern era.' What is the strongest argument that the design REMAINS EFFECTIVE?",
            options: [
              "Bicameralism, flexible Article I powers, and checks between the branches still force compromise while letting Congress adapt to new problems",
              "The framers' design remains effective because Congress now passes most major laws by unanimous consent, as the founders intended",
              "Political parties, which the framers built into Article I, still guarantee that each branch checks the others, along with frequent elections and state legislatures",
              "The design remains effective because senators are still chosen by state legislatures, as the 1787 compromise intended"
            ],
            correctAnswer: 0,
            explanation: 'Framers\' design REMAINS EFFECTIVE: (1) BICAMERALISM requires accommodation across population + state-based → broad geographic + demographic support; (2) ARTICLE I POWERS (esp. McCulloch interpretation of Necessary + Proper) flexible enough for modern federal action across regulatory/fiscal/social/civil-rights without amendment; (3) CHECKS — Congress retains oversight (impeachment, confirmations, appropriations, hearings) — Watergate, Iran-Contra, Trump impeachments, Jan 6; (4) FEDERALISM check (Lopez 1995, NFIB 2012); (5) ADAPTABILITY — each chamber sets its own rules (Art I § 5 cl 2). System continues producing major legislation (ACA 2010, Trump 2017, IRA 2022) + crisis response (CARES 2020). Anti-tyranny design (slow process + multiple veto points) functioning as intended.'
          }
        ]
      }
    },
    {
      id: 'govcong7-content-2',
      type: 'text' as const,
      content: `
## Required AP Gov SCOTUS Cases on Congress

| Case | Year | Holding | Significance |
|---|---|---|---|
| ***McCulloch v. Maryland*** | 1819 | Necessary and Proper Clause supports implied powers; states cannot tax federal instruments | Foundation of expansive Article I authority |
| ***Baker v. Carr*** | 1962 | Apportionment is justiciable; one person, one vote | Foundation for redistricting jurisprudence |
| ***Shaw v. Reno*** | 1993 | District lines drawn mainly by race can violate the Equal Protection Clause | Limits racial gerrymandering |
| ***United States v. Lopez*** | 1995 | Gun-Free School Zones Act exceeded the Commerce Clause | First limit on the commerce power since 1937 |

## Other Cases on Congress (Context — Not Required)

If the exam uses one of these, it supplies the facts and holding.

| Case | Year | Holding |
|---|---|---|
| *Gibbons v. Ogden* | 1824 | Commerce Clause includes navigation; broad federal authority |
| *NLRB v. Jones & Laughlin Steel* | 1937 | Commerce Clause supports labor regulation |
| *Wesberry v. Sanders* | 1964 | Congressional districts equal population |
| *NFIB v. Sebelius* | 2012 | ACA mandate exceeded Commerce Clause but valid as tax |
| *Rucho v. Common Cause* | 2019 | Partisan gerrymandering non-justiciable federal |
      `
    },
    {
      id: 'govcong7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Cases & Documents** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the role of McCulloch v. Maryland (1819) in the AP Gov Congress framework?",
            options: [
              "It upheld the national bank under the Necessary and Proper Clause, establishing implied powers, and barred Maryland from taxing the bank under the Supremacy Clause",
              "It struck down the national bank, holding that Congress has only the powers expressly listed, which limited congressional authority for decades",
              "It allowed Maryland to tax the national bank, holding that the Tenth Amendment protects state taxing power",
              "It established judicial review over acts of Congress by striking down part of the Judiciary Act of 1789"
            ],
            correctAnswer: 0,
            explanation: 'McCulloch v. Maryland (1819, Marshall) = REQUIRED AP Gov case on Congress IMPLIED POWERS. (1) Congress can charter Bank of US under Necessary and Proper Clause (Art I § 8 cl 18): "Let the end be legitimate...all means which are appropriate, which are plainly adapted to that end...are constitutional." (2) States can\'t tax federal instruments — "power to tax is power to destroy" + Supremacy Clause. Foundation of expansive Article I authority — supports virtually all modern federal regulatory + spending exceeding strict enumerated.'
          },
          {
            question: "Which best describes the relationship between Baker v. Carr (1962) and Shaw v. Reno (1993) as required AP Gov Congress cases?",
            options: [
              "Baker made districting disputes justiciable and led to equal-population districts, and Shaw opened racial districts to equal protection challenge",
              "Baker held that districting is a political question for legislatures alone, and Shaw required states to draw majority-minority districts wherever possible",
              "Baker banned partisan gerrymandering in every state, and Shaw later extended that ban to any district drawn mainly to protect incumbent members",
              "Baker and Shaw both held that Senate seats must be apportioned by population, which the Seventeenth Amendment had left unsettled when ratified in 1913"
            ],
            correctAnswer: 0,
            explanation: 'Baker + Shaw both address congressional districting limits: BAKER v. CARR (1962) = apportionment JUSTICIABLE under Equal Protection (rejecting political-question doctrine); "one person, one vote" applied to Congress via Wesberry v. Sanders (1964). SHAW v. RENO (1993) = when race is the predominant factor in drawing a district, the map can be challenged under the 14th Amendment Equal Protection Clause (NC 12th Congressional District) (EK 2.3.A.2). Federal courts review for POPULATION EQUALITY (Baker/Wesberry) + RACIAL FAIRNESS (Shaw). Partisan gerrymandering non-justiciable per Rucho v. Common Cause (2019).'
          }
        ]
      }
    },
    {
      id: 'govcong7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year of *McCulloch v. Maryland* — Marshall Court establishes implied powers via Necessary and Proper Clause.",
            answer: '1819',
            acceptableAnswers: ['1819'],
            hint: 'Marshall Court; same year as Adams-Onís Treaty acquiring Florida.'
          },
          {
            prompt: "Year of *Baker v. Carr* — Court holds legislative apportionment is justiciable; foundation of one person, one vote.",
            answer: '1962',
            acceptableAnswers: ['1962'],
            hint: 'Warren Court; same year as Cuban Missile Crisis.'
          },
          {
            prompt: "Year of *Shaw v. Reno* — Court holds that race-based congressional districts can be challenged under the Equal Protection Clause.",
            answer: '1993',
            acceptableAnswers: ['1993'],
            hint: 'Rehnquist Court; same year as Family Medical Leave Act + NAFTA.'
          }
        ]
      }
    },
    {
      id: 'govcong7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Bicameralism** | Two-chamber legislature (House + Senate) |
| **Connecticut Compromise** | Great Compromise reconciling Virginia + New Jersey Plans |
| **Necessary and Proper Clause** | Art I § 8 cl. 18 — basis of implied powers |
| **Enumerated powers** | Specifically listed in Article I § 8 |
| **Implied powers** | Derived from Necessary and Proper Clause |
| **Power of the purse** | Congress's appropriations authority (Art I § 8 + § 9 cl. 7) |
| **Origination Clause** | Revenue bills must originate in House (Art I § 7) |
| **Standing committee** | Permanent committee with subject-area jurisdiction |
| **Conference committee** | Temporary committee reconciling House + Senate versions |
| **Filibuster** | Senator's right to unlimited debate; threats often used |
| **Cloture** | Procedure ending debate; 60 votes since 1975 (Rule 22) |
| **Discharge petition** | House petition signed by a majority (218) to force a bill out of committee (EK 2.2.A.3.i) |
| **Hold** | Senator's objection that keeps a bill off the floor (EK 2.2.A.3.ii) |
| **Pork-barrel legislation** | Funding for a local project in a larger appropriations bill (EK 2.2.A.5) |
| **Logrolling** | Trading votes or favors among legislators (EK 2.2.A.5) |
| **Mandatory vs discretionary spending** | Entitlements required by law vs spending approved each year (EK 2.2.A.4) |
| **Divided government** | One party holds the presidency, the other at least one chamber (EK 2.3.A.3) |
| **Gridlock** | No action possible for lack of consensus (EK 2.3.A.1) |
| **Continuing resolution** | Stopgap funding measure when annual appropriations stall |
| **Omnibus bill** | Single bill combining many appropriations / authorizations |
| **Reapportionment** | Redistribution of 435 House seats among states post-Census |
| **Redistricting** | Drawing of district lines after reapportionment |
| **Gerrymandering** | Drawing district lines for political advantage |
| **Cracking** | Splitting opposing voters across districts |
| **Packing** | Concentrating opposing voters in few districts |
| **Majority-minority district** | District drawn so racial minority is voting majority |
| **Trustee, delegate, politico** | Models of representation |
| **Incumbency advantage** | Sitting members' electoral advantages |
| **Speaker of the House** | Presiding officer; elected by House majority |
| **Senate Majority Leader** | Senate floor leader of majority party |
| **17th Amendment** | Direct popular election of senators (1913) |
| **War Powers Resolution** | 1973 statute requiring presidential notification + withdrawal absent congressional authorization |
| **Impeachment** | House majority charges + Senate 2/3 conviction |
| **Federalist 10** | Madison on faction; large republic check |
| **Federalist 51** | Madison on separation of powers + checks and balances |
| **Federalist 70** | Hamilton on energetic unitary executive |
| **Brutus 1** | Anti-Federalist warning against expansive federal authority |
      `
    },
    {
      id: 'govcong7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each Article I clause to its substantive grant.**`,
      exercise: {
        dropdowns: [
          {
            label: "Source of Congress's power to regulate interstate and foreign commerce: ___",
            options: ['Art I § 8 cl. 1 (Spending Clause)', 'Art I § 8 cl. 3 (Commerce Clause)', 'Art I § 8 cl. 11 (War Power)', 'Art I § 8 cl. 18 (Necessary and Proper)']
          },
          {
            label: "Source of Congress's implied powers (basis of Bank of US in McCulloch): ___",
            options: ['Art I § 8 cl. 1 (Spending Clause)', 'Art I § 8 cl. 3 (Commerce Clause)', 'Art I § 8 cl. 11 (War Power)', 'Art I § 8 cl. 18 (Necessary and Proper)']
          },
          {
            label: "Source of Congress's exclusive power to declare war: ___",
            options: ['Art I § 8 cl. 1 (Spending Clause)', 'Art I § 8 cl. 3 (Commerce Clause)', 'Art I § 8 cl. 11 (War Power)', 'Art I § 8 cl. 18 (Necessary and Proper)']
          }
        ],
        correctAnswers: ['Art I § 8 cl. 3 (Commerce Clause)', 'Art I § 8 cl. 18 (Necessary and Proper)', 'Art I § 8 cl. 11 (War Power)'],
        hint1: 'Commerce Clause = "To regulate Commerce with foreign Nations, and among the several States, and with the Indian Tribes."',
        hint2: 'Necessary and Proper = "To make all Laws which shall be necessary and proper for carrying into Execution the foregoing Powers."',
        hint3: 'War Power = "To declare War, grant Letters of Marque and Reprisal, and make Rules concerning Captures on Land and Water."'
      }
    },
    {
      id: 'govcong7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample concept-application prompt:
> *"In October 2013 the Republican-controlled House refused to pass any spending bill that funded the Affordable Care Act, while the Democratic-controlled Senate and President Obama refused to defund it. Without appropriations, the federal government shut down for 16 days. (A) Describe the congressional power at the center of the dispute. (B) Explain how divided government contributed to the shutdown. (C) Explain how a member of Congress acting as a delegate would decide how to vote on a bill ending the shutdown."*

| Part | Approach |
|---|---|
| **(A) Describe the power** | The POWER OF THE PURSE — Congress must pass a federal budget and appropriate the money agencies spend (EK 2.1.A.4.i, 2.2.A.4); without appropriations, discretionary government operations stop |
| **(B) Explain divided government** | With one party controlling the House and the other controlling the Senate and presidency, DIVIDED GOVERNMENT intensified partisanship (EK 2.3.A.3); polarization and partisan voting left no majority for a compromise, producing GRIDLOCK (EK 2.3.A.1) until public pressure forced a deal |
| **(C) Explain the delegate model** | A DELEGATE votes according to the interests and preferences of the constituents who elected them (EK 2.3.A.4) — for example, a member from a district full of furloughed federal workers would vote to reopen the government, while one whose voters strongly opposed the ACA might hold out |

> 🔑 Key takeaway: The framers made Congress powerful but hard to move. Two chambers with different terms and constituencies, Senate rules such as the filibuster, and checks from the president and courts mean that most bills fail. Members balance the views of their constituents against party pressure, and the way districts are drawn (*Baker v. Carr*, *Shaw v. Reno*) shapes who gets elected. *McCulloch* and *Lopez* show that the reach of Article I powers is itself contested.
      `
    },
    {
      id: 'govcong7-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "What is the strongest counter-argument that the framers' design DOES NOT remain effective?",
            options: [
              "Polarized parties the framers did not expect, safe gerrymandered seats, and Senate supermajority rules now produce gridlock and push power to the President",
              "The framers' design fails because Congress meets too rarely, gathering only once every two years as the Constitution requires",
              "The design fails because the House now has more members than the framers allowed, which has weakened each member's influence",
              "Congress now holds too much power, since the courts, the President, and the states can no longer check any of its laws, and the framers' balance has been lost entirely"
            ],
            correctAnswer: 0,
            explanation: 'Counter (design NOT effective): overwhelmed by modern conditions framers didn\'t anticipate. (1) PARTY POLARIZATION — framers didn\'t anticipate parties (Washington\'s Farewell 1796 warned); modern party homogeneity + ideological distance → party-line voting bypasses framers\' assumption institutional self-interest dominates. (2) GERRYMANDERING + INCUMBENCY — computerized redistricting + ~95% reelection → Congress insulated from majority opinion (~20% approval). (3) MEDIA + FUNDRAISING distorts toward partisan + donor interests. (4) FILIBUSTER — 60-vote threshold produces gridlock on most contested bills. (5) DYSFUNCTION — shutdowns, debt-ceiling, Speaker vacancies, impeachments without conviction. Framers\' design assumed conditions (limited govt, deferential committees, bipartisan accommodation, less polarized media) that no longer exist.'
          }
        ]
      }
    }
  ]
}
