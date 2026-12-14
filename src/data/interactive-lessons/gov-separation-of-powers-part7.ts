export const govSeparationOfPowersPart7Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep7-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1787-2022 |
| Required AP Gov SCOTUS cases on separation of powers |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: Separation of powers gives each branch its own job, and checks and balances give each branch ways to limit the others. This review connects Federalist No. 51 ("ambition must be made to counteract ambition"), Federalist No. 70 and No. 78 on the executive and judiciary, *Marbury v. Madison*, impeachment and removal, and the multiple access points the design creates.
      `
    },
    {
      id: 'govsep7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1787-2022

| Year | Event | Separation-of-powers significance |
|---|---|---|
| 1787 | Constitutional Convention | Three-branch design adopted |
| 1788 | Federalist Papers (No. 10, 47, 48, 51, 70, 78) | Theoretical foundation |
| 1789 | Constitution effective + Judiciary Act 1789 | Federal courts established |
| 1791 | Bill of Rights | Restrains federal action |
| 1798 | Alien and Sedition Acts | Federalist crackdown on Republican press |
| 1803 | *Marbury v. Madison* | Judicial review established |
| 1819 | *McCulloch v. Maryland* | Implied federal powers |
| 1832 | Worcester v. Georgia | Jackson reportedly defied Court ruling |
| 1867 | Tenure of Office Act | Congress restricts presidential removal |
| 1868 | Andrew Johnson impeachment | Acquitted by 1 vote (Senate) |
| 1937 | Court-packing plan + "switch in time" | New Deal constitutional revolution |
| 1951 | 22nd Amendment | Two-term limit — concern about expanding presidential power (EK 2.6.A.2) |
| 1952 | *Youngstown Sheet & Tube Co. v. Sawyer* | Truman steel seizure unconstitutional — no law authorized it |
| 1958 | *Cooper v. Aaron* | Judicial supremacy over constitutional interpretation |
| 1962 | *Baker v. Carr* | One person, one vote — judicial review of apportionment |
| 1973 | War Powers Resolution | Watergate-era restoration |
| 1974 | *United States v. Nixon* + Budget Act + FECA | Executive privilege not absolute; Nixon resigns |
| 1978 | FISA + Ethics in Government Act | Watergate-era reform |
| 1987 | Senate rejects Robert Bork | Confirmation as a check (CED illustrative) |
| 1993 | Religious Freedom Restoration Act | Congress modifies the impact of a Court ruling (CED illustrative) |
| 1998-99 | Clinton impeachment | House impeaches; Senate acquits (CED illustrative) |
| 2001 | AUMF + PATRIOT Act | Post-9/11 executive expansion |
| 2010 | *Citizens United v. FEC* | Corporate political spending = speech |
| 2012 | *NFIB v. Sebelius* | ACA mandate as tax; Medicaid expansion coercive |
| 2014-16 | Obama immigration executive actions (DAPA) | House defunding vote + court injunction (CED illustrative) |
| 2022 | *Dobbs v. Jackson Women's Health* | Abortion returned to legislatures; appointments reshape precedent (EK 2.9.A.2) |

## Required AP Gov SCOTUS Cases on Separation of Powers

| Case | Year | Holding | Branch direction |
|---|---|---|---|
| ***Marbury v. Madison*** | 1803 | Establishes judicial review of federal acts | Judicial ↑ |
      `
    },
    {
      id: 'govsep7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year of *United States v. Nixon* — Court orders Nixon to turn over Oval Office tapes; Nixon resigns 16 days later.",
            answer: '1974',
            acceptableAnswers: ['1974'],
            hint: 'Same year as Budget Act and Federal Election Campaign Act amendments; Nixon resigned August 9, 1974.'
          }
        ]
      }
    },
    {
      id: 'govsep7-content-2',
      type: 'text' as const,
      content: `
## Other Cases (Not Required Unless Marked)

If the exam uses a non-required case, it supplies the facts and holding.

| Case | Year | Holding |
|---|---|---|
| *Youngstown Sheet & Tube Co. v. Sawyer* | 1952 | Limits on executive emergency authority |
| *Cooper v. Aaron* | 1958 | Judicial supremacy over constitutional interpretation |
| *Baker v. Carr* (REQUIRED) | 1962 | One person, one vote |
| *United States v. Nixon* (CED illustrative) | 1974 | Executive privilege not absolute |

## Sprint Terms

| Term | Definition |
|---|---|
| **Separation of powers** | Constitutional division of authority among legislative, executive, judicial branches |
| **Checks and balances** | Each branch holds tools to limit the others |
| **Vesting clauses** | Art I § 1 (legislative), Art II § 1 (executive), Art III § 1 (judicial) |
| **Enumerated powers** | Specifically listed in Constitution (Art I § 8 for Congress) |
| **Implied powers** | Derived from Necessary and Proper Clause (McCulloch 1819) |
| **Judicial review** | Court authority to declare acts unconstitutional (Marbury 1803) |
| **Executive privilege** | President can withhold communications; not absolute (Nixon 1974) |
| **Executive order** | Presidential directive with force of law within executive branch |
| **Signing statement** | President's interpretation/objection at bill-signing |
| **Veto** | Presidential rejection of legislation (Art I § 7); 2/3 override required |
| **Pocket veto** | Bill dies if Congress adjourns within 10 days of presentment without president signing |
| **Impeachment** | House majority charges + Senate 2/3 conviction (Art II § 4; Art I §§ 2, 3) |
| **Advice and consent** | Senate confirms presidential appointments (Art II § 2) |
| **Power of the purse** | Congress's appropriations authority (Art I § 8 + § 9 cl 7) |
| **War Powers Resolution** | 1973 statute; 48-hour notification, 60-90 day withdrawal absent congressional authorization |
| **Unitary executive theory** | All executive authority belongs to president alone |
| **Independent agency** | Multi-member commission whose members have fixed terms and for-cause removal protection |
| **Multiple access points** | Separation of powers gives stakeholders many places to influence policy (EK 1.6.B.1) |
| **22nd Amendment** | Two-term presidential limit (1951) — concern about expanding presidential power (EK 2.6.A.2) |
| **Counter-majoritarian dilemma** | Tension between unelected courts and majoritarian legislatures (Bickel 1962) |
| **Federalist 10** | Madison on faction; large republic check |
| **Federalist 51** | Madison on separation of powers; "ambition counteract ambition"; "double security" |
| **Federalist 70** | Hamilton on energetic unitary executive |
| **Federalist 78** | Hamilton on judicial independence; "least dangerous branch" |
| **Brutus No. 1** | Anti-Federalist warning against expansive federal authority |
      `
    },
    {
      id: 'govsep7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Documents & Cases** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the relationship among Federalist 10, 51, 70, and 78 as foundational AP Gov documents?",
            options: [
              "Together they justify a large republic, separated and checked powers, an energetic single executive, and an independent judiciary",
              "Together they argue for a small republic, a plural executive council, a supreme legislature, and judges who are elected by the states for short terms",
              "They are four Anti-Federalist essays warning that a large republic, a single executive, and life-tenured judges would destroy liberty",
              "Together they defend the Articles of Confederation, arguing that a weak Congress, sovereign states, and no national courts best protect liberty"
            ],
            correctAnswer: 0,
            explanation: 'Foundational Federalist Papers: (1) FEDERALIST 10 (Madison): large republic + representation = check on majority faction tyranny. (2) FEDERALIST 51 (Madison): separation of powers + checks + federalism = "double security"; "ambition must be made to counteract ambition." (3) FEDERALIST 70 (Hamilton): defends energetic UNITARY executive (vs. plural council); energy in executive = leading character in good government. (4) FEDERALIST 78 (Hamilton): defends judicial independence (life tenure + salary protection) + judicial review (anticipating Marbury); judiciary as "least dangerous branch" — "neither force nor will, but merely judgment."'
          }
        ]
      }
    },
    {
      id: 'govsep7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year of *Marbury v. Madison* — Marshall Court establishes judicial review of federal acts.",
            answer: '1803',
            acceptableAnswers: ['1803'],
            hint: 'First major Marshall Court decision; same year as Louisiana Purchase.'
          },
          {
            prompt: "Year the 22nd Amendment, limiting presidents to two terms, was ratified.",
            answer: '1951',
            acceptableAnswers: ['1951'],
            hint: 'EK 2.6.A.2 — six years after FDR\'s death in his fourth term.'
          }
        ]
      }
    },
    {
      id: 'govsep7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each foundational document to its central argument.**`,
      exercise: {
        dropdowns: [
          {
            label: "Defends large republic + representation as check on tyranny of majority faction: ___",
            options: ['Federalist 10 (Madison)', 'Federalist 51 (Madison)', 'Federalist 70 (Hamilton)', 'Federalist 78 (Hamilton)']
          },
          {
            label: "Defends separation of powers + checks and balances + federalism as 'double security': ___",
            options: ['Federalist 10 (Madison)', 'Federalist 51 (Madison)', 'Federalist 70 (Hamilton)', 'Federalist 78 (Hamilton)']
          },
          {
            label: "Defends judicial independence + judicial review; describes judiciary as 'least dangerous branch': ___",
            options: ['Federalist 10 (Madison)', 'Federalist 51 (Madison)', 'Federalist 70 (Hamilton)', 'Federalist 78 (Hamilton)']
          }
        ],
        correctAnswers: ['Federalist 10 (Madison)', 'Federalist 51 (Madison)', 'Federalist 78 (Hamilton)'],
        hint1: 'Madison on faction: "remedy that is worthy of being sought."',
        hint2: 'Madison: "ambition must be made to counteract ambition."',
        hint3: 'Hamilton: judiciary has "neither force nor will, but merely judgment."',
        explanation: 'Foundational documents: Federalist 10 (Madison) = large republic + representation check on majority faction. Federalist 51 (Madison) = separation of powers + checks + federalism = "double security"; "ambition counteract ambition." Federalist 78 (Hamilton) = judicial independence + judicial review (anticipating Marbury); judiciary as "least dangerous branch" with "neither force nor will, but merely judgment." (Federalist 70 = unitary executive defense.)'
      }
    },
    {
      id: 'govsep7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: 'Develop an argument that explains whether the modern presidency exceeds the framers' design for the executive branch.' What is the strongest argument that the modern presidency DOES exceed the framers' design?",
            options: [
              "Agency rulemaking, national-security power, and unilateral tools like executive orders give presidents far more power than the limited executive the framers designed",
              "Presidents now appoint members of Congress, judges, and governors, which gives them more power than the framers' design allowed for any single officer",
              "Presidents now serve unlimited terms, since the Twenty-second Amendment was repealed in 1951",
              "Presidents can now amend the Constitution by executive order, bypassing Article V, the states, and Congress entirely, which the framers never permitted or anticipated at the founding"
            ],
            correctAnswer: 0,
            explanation: 'Modern presidency exceeds framers\' design: (1) admin state ~2M civilians + ~430 agencies → regulatory authority over virtually all American life beyond limited federal scope framers envisioned; (2) post-1945 national-security executive (NSC + CIA + DoD) → unilateral war-making (presidents have often disputed the limits set by the War Powers Resolution); (3) executive orders substitute for legislation under both parties (DACA 2012, travel ban 2017, student-loan 2022) → bypasses deliberative legislative process; (4) unitary-executive theory gained ground in the White House and among judges; (5) congressional polarization weakened legislative check. Framers (who rejected monarchy) would not recognize.'
          },
          {
            question: "What is the strongest counter-argument that the modern presidency does NOT exceed the framers' design?",
            options: [
              "The framers deliberately created an energetic executive, and much modern presidential power rests on authority Congress delegated and can take back",
              "The framers expected Congress to be weak, so a dominant presidency matches their plan for a branch that controls lawmaking",
              "The modern presidency is weaker than in 1789, since presidents no longer command the military or make treaties",
              "The framers created an energetic executive, and since Federalist 70 promised presidents could legislate by decree, modern executive orders simply fulfill that original plan"
            ],
            correctAnswer: 0,
            explanation: 'Counter (modern presidency NOT exceeding framers\' design): (1) framers DELIBERATELY created energetic unitary executive (Federalist 70 Hamilton: "energy in the executive = leading character in good government"); presidency expected to grow with country. (2) admin state operates per CONGRESSIONAL DELEGATION — Congress retains ultimate authority through statutes/appropriations/oversight. (3) modern war-making via AUMF 2001 + 2002 — Congress acquiesced, not bypassed. (4) executive orders struck when exceeding (DACA partial, Trump travel ban v1/v2, Biden student-loan). (5) courts actively check executive action (e.g., blocking DAPA 2015-16). (6) impeachment available (Trump 2x impeached, not convicted). Framers\' design adapting while preserving balance.'
          }
        ]
      }
    },
    {
      id: 'govsep7-content-3',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample concept-application prompt:
> *"In 1990 the Supreme Court ruled that a neutral, generally applicable law does not violate the free exercise clause even if it burdens a religious practice. In 1993 Congress passed the Religious Freedom Restoration Act (RFRA), requiring government to meet a much higher standard before substantially burdening religious exercise. In 1997 the Court ruled that RFRA could not be applied to state governments. (A) Describe the power Congress used when it passed RFRA. (B) Explain how this sequence illustrates checks and balances. (C) Explain one other way Congress could respond to the 1997 ruling."*

| Part | Approach |
|---|---|
| **(A) Describe the power** | Congress passed LEGISLATION TO MODIFY THE IMPACT OF A PRIOR SUPREME COURT DECISION (EK 2.11.B.1.i). RFRA is a CED illustrative example for Topic 1.6 |
| **(B) Explain checks and balances** | Each branch used its own tool: the Court interpreted the Constitution; Congress answered with a statute; the Court then used JUDICIAL REVIEW to limit that statute. No branch had the final word alone — separation of powers channels conflict rather than ending it (EK 1.6.A.1) |
| **(C) Another response** | Congress could propose a CONSTITUTIONAL AMENDMENT (2/3 of both houses, then 3/4 of the states — EK 1.5.A.2, 2.11.B.1.ii); the Senate could weigh nominees' views on religious liberty in CONFIRMATIONS (EK 2.11.B.1.iii); or advocates could use other ACCESS POINTS — many states passed their own RFRAs (EK 1.6.B.1) |

> 🔑 Key takeaway: The framers expected officials to defend their own branch's powers, so ambition in one branch would check ambition in another. The result is a system that protects liberty and creates many access points for citizens and groups, but also makes quick action difficult. When one branch expands its power, such as through executive orders, the others respond through legislation, funding decisions, lawsuits or, in extreme cases, impeachment.
      `
    },
    {
      id: 'govsep7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Documents & Cases** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the role of Marbury v. Madison (1803) in the AP Gov separation-of-powers framework?",
            options: [
              "It established judicial review, letting the Court void acts of the other branches that violate the Constitution and making the judiciary a coequal check",
              "It established executive privilege, letting the President withhold documents from the courts during criminal investigations",
              "It established the Court's power to appoint federal judges, removing the Senate from the confirmation process",
              "It established that Congress may expand the Court's original jurisdiction by ordinary statute"
            ],
            correctAnswer: 0,
            explanation: 'Marbury v. Madison (1803) = SINGLE required AP Gov SCOTUS case on separation of powers + foundational decision establishing judicial review. Marshall: Court has constitutional authority to review acts of Congress (+ executive) for conformity with Constitution + declare void if conflict. Grounded in: (1) Art III judicial power over "cases arising under this Constitution"; (2) Supremacy Clause "supreme Law of the Land"; (3) written-constitution structure ("constitution set aside by ordinary legislation = no constitution"). Implicit but universally accepted since 1803 — foundational mechanism for ALL subsequent constitutional litigation.'
          }
        ]
      }
    }
  ]
}
