export const govBureaucracyPart6Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea6-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for analyzing agency actions |
| Worked example — EPA Superfund management under Reagan (1981-1983) |
| Required AP Gov foundational documents linkage |
| AP argument essay structure |

> 🔑 Key idea: You can analyze any agency action with five questions. What discretion did Congress delegate by statute? Did the agency follow required procedures, such as notice-and-comment rulemaking? How did Congress, the president and the courts check it? Which stakeholders and access points shaped it? What was the practical impact? This part applies the framework to the CED's illustrative example: EPA management of the Superfund program during the Reagan administration.
      `
    },
    {
      id: 'govburea6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Analyzing Agency Actions

| Step | Question | Why it matters |
|---|---|---|
| **1. STATUTORY AUTHORITY** | What power did Congress DELEGATE to this agency, and how much DISCRETION did the statute leave? | Agencies are CREATIONS OF CONGRESS; they interpret and implement policy through delegated discretionary authority (EK 2.13.A.1) |
| **2. PROCEDURAL COMPLIANCE** | Did the agency publish the proposed rule, take public comments, and explain its final decision? | Notice-and-comment rulemaking gives the public and interest groups an access point before a rule binds anyone |
| **3. CHECKS FROM THE BRANCHES** | How are Congress (hearings, investigations, power of the purse), the president (appointments, executive orders), and the courts (lawsuits) responding? | Each branch uses formal and informal powers to keep the bureaucracy accountable (EK 2.14.A.1, 2.14.B.1, 2.15.A.1) |
| **4. STAKEHOLDERS + ACCESS POINTS** | Which interest groups, committees, and media are involved? Is this an iron triangle or an issue network? | Separation of powers creates multiple access points for stakeholders to influence policy (EK 2.15.B.1) |
| **5. PRACTICAL IMPACT** | What changes for regulated parties + the public? Federalism + interest groups + economy + politics? | AP rubric values DEMONSTRATED REASONING about consequences |
      `
    },
    {
      id: 'govburea6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each step of the 5-step framework to its substantive question.**`,
      exercise: {
        dropdowns: [
          {
            label: "What power did Congress delegate to the agency, and how much discretion did the statute leave? ___",
            options: ['Statutory Authority', 'Procedural Compliance', 'Checks from the Branches', 'Practical Impact']
          },
          {
            label: "Did the agency publish the proposed rule, take public comments, and explain its final decision? ___",
            options: ['Statutory Authority', 'Procedural Compliance', 'Checks from the Branches', 'Practical Impact']
          },
          {
            label: "What changes for regulated parties + the public? Federalism + politics + economy implications: ___",
            options: ['Statutory Authority', 'Procedural Compliance', 'Checks from the Branches', 'Practical Impact']
          }
        ],
        correctAnswers: ['Statutory Authority', 'Procedural Compliance', 'Practical Impact'],
        hint1: 'Statutory Authority = Step 1 — agencies use discretion that Congress delegates by statute.',
        hint2: 'Procedural Compliance = Step 2 — notice-and-comment rulemaking + reasoned explanation.',
        hint3: 'Practical Impact = Step 5 — AP rubric values demonstrated reasoning about real-world consequences.'
      }
    },
    {
      id: 'govburea6-content-2',
      type: 'text' as const,
      content: `
## Worked Example — EPA Superfund Management Under Reagan (1981-1983)

The CED lists "EPA Superfund management under the Reagan administration" as an illustrative example for holding the bureaucracy accountable (Topic 2.14).

**FACTS**: The Superfund law (1980) gave the EPA a trust fund (~\\$1.6B) and the authority to identify hazardous-waste sites, set cleanup priorities, and make polluters pay. President Reagan, who campaigned on cutting regulation, appointed Anne Gorsuch (later Burford) as EPA administrator; the agency's budget and enforcement staff were cut sharply. Critics charged that Superfund cleanup money and settlements with polluters were being handled to reward political allies and go easy on industry.

**APPLICATION**:

| Step | Application to the Superfund controversy |
|---|---|
| **1. STATUTORY AUTHORITY** | The Superfund law delegated broad DISCRETION to the EPA — which sites to clean first, when to sue polluters, and what settlements to accept |
| **2. PROCEDURAL COMPLIANCE** | The controversy was less about rule-writing than about ENFORCEMENT DISCRETION — critics argued lenient, politically timed settlements undercut what Congress intended |
| **3. CHECKS FROM THE BRANCHES** | CONGRESS: House committees held hearings, investigated, and subpoenaed Superfund records; when the administration withheld documents, the House voted in December 1982 to hold Gorsuch in contempt of Congress (EK 2.14.A.1.ii). PRESIDENT: Reagan's deregulatory ideology shaped the agency's priorities (EK 2.14.B.1); he fired Superfund chief Rita Lavelle in early 1983. COURTS: Lavelle was later convicted of lying to Congress |
| **4. STAKEHOLDERS + ACCESS POINTS** | Environmental groups, the chemical industry, communities near waste sites, and investigative journalists all pressed committees and the White House — multiple access points in action (EK 2.15.B.1) |
| **5. PRACTICAL IMPACT** | Gorsuch resigned in March 1983; Reagan brought back William Ruckelshaus (the EPA's first administrator) to restore credibility; in 1986 Congress reauthorized and expanded Superfund (~\\$8.5B) — congressional oversight changed how the law was carried out (EK 2.14.A.1) |

**AP takeaway:** one episode shows ALL THREE branches holding an agency accountable, and shows that presidential ideology and congressional intent can pull an agency in different directions (EK 2.14.A.2, 2.15.A.1).
      `
    },
    {
      id: 'govburea6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Applying the 5-step framework to the 1982-83 EPA Superfund controversy, which action best fits Step 3, checks from the branches?",
            options: [
              "House committees held hearings and subpoenaed EPA records, then voted to hold the administrator in contempt of Congress",
              "The Supreme Court struck down the Superfund law as an unconstitutional grant of power to the agency",
              "Congress repealed the Superfund law so that states alone would clean up hazardous waste sites",
              "The Senate impeached and removed the President for his management of the environmental agency"
            ],
            correctAnswer: 0,
            explanation: 'Step 3 asks how the branches check the agency. In 1982-83 House committees used OVERSIGHT — investigation, committee hearings, subpoenas, and a contempt citation (EK 2.14.A.1.ii) — and the EPA administrator resigned in March 1983. The Superfund law was never struck down or repealed; Congress EXPANDED it in 1986. No president was impeached over the episode.'
          }
        ]
      }
    },
    {
      id: 'govburea6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Abbreviation of the independent agency that runs the Superfund hazardous-waste cleanup program.",
            answer: 'EPA',
            acceptableAnswers: ['EPA', 'Environmental Protection Agency', 'the EPA'],
            hint: 'Created 1970; one of the rulemaking agencies the CED names.'
          }
        ]
      }
    },
    {
      id: 'govburea6-content-3',
      type: 'text' as const,
      content: `
## Required AP Gov Foundational Documents Linkage

| Document | Linkage to bureaucracy |
|---|---|
| **U.S. Constitution Art II § 2 cl. 1** | 'Principal Officer in each of the executive Departments' — constitutional foundation for departments + presidential supervision |
| **U.S. Constitution Art II § 2 cl. 2** | Appointments Clause — president nominates + Senate confirms 'Officers of the United States'; Congress may vest inferior officer appointment in president, courts, or department heads |
| **U.S. Constitution Art I § 8 cl. 18** | Necessary and Proper Clause — Congress\'s power to create agencies via statute |
| **U.S. Constitution Art I § 9 cl. 7** | Appropriations Clause — 'No Money shall be drawn from the Treasury, but in Consequence of Appropriations made by Law' — congressional power of the purse over bureaucracy |
| **Federalist 51 (Madison)** | 'Ambition must be made to counteract ambition' — separation of powers + checks-and-balances framework that includes bureaucratic oversight |
| **Federalist 78 (Hamilton)** | An independent judiciary — courts can hear suits claiming an agency exceeded the law, without fear of political retaliation |
      `
    },
    {
      id: 'govburea6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which AP Gov foundational documents are most relevant to bureaucracy questions and how do they apply?",
            options: [
              "Article II's Appointments Clause, Article I's spending power and Federalist 51 frame most bureaucracy questions",
              "The Pendleton Act, the APA and Federalist 10's factions are the required foundational documents for bureaucracy questions",
              "The Declaration of Independence, Federalist 39 and the Letter from a Birmingham Jail frame most questions about agencies",
              "The Articles of Confederation, Federalist 10 and the Declaration of Independence frame most bureaucracy questions directly"
            ],
            correctAnswer: 0,
            explanation: 'AP Gov foundational documents for bureaucracy: (1) ART II § 2 — Cl. 1 (Principal Officer of executive Departments) + Cl. 2 (Appointments Clause — president nominates + Senate confirms); (2) ART I § 8 cl. 18 (N&P Clause) — Congress creates agencies via statute; (3) ART I § 9 cl. 7 (Appropriations Clause) — power of the purse; (4) FEDERALIST 51 — "Ambition must be made to counteract ambition"; SoP + checks include bureaucratic oversight; (5) FEDERALIST 78 — an independent judiciary can rule against agencies. The Pendleton Act and the APA are statutes, not foundational documents.'
          }
        ]
      }
    },
    {
      id: 'govburea6-content-4',
      type: 'text' as const,
      content: `
## AP Argument Essay Structure

**SAMPLE PROMPT**: Develop an argument that explains whether Congress or the president has more effective control over the federal bureaucracy.

| Section | Approach | Example |
|---|---|---|
| **THESIS** | Take a defensible position with a line of reasoning | E.g.: CONGRESS has more effective control because it creates agencies, defines their authority, and controls their funding |
| **EVIDENCE 1 — REQUIRED DOC** | Reference the U.S. Constitution or Federalist 51 | Article I's Appropriations Clause gives Congress the power of the purse; Federalist 51's "ambition must be made to counteract ambition" explains why Congress guards its power over agencies |
| **EVIDENCE 2 — RELEVANT FACT** | Cite a specific example | Superfund 1982-83: House hearings, subpoenas, and a contempt vote forced the EPA administrator out and led Congress to rewrite the program |
| **REASONING** | Explain how this evidence supports the thesis | Because agencies depend on Congress for both their legal authority and their budgets, congressional oversight can change agency behavior even when the president disagrees |
| **OPPOSING PERSPECTIVE** | Acknowledge + REFUTE | Some argue the PRESIDENT has more control through appointments and executive orders — but appointees still need Senate confirmation and funding from Congress, so presidential direction works only within limits Congress sets |

> 🔑 Key takeaway: A strong answer about the bureaucracy names the statute that delegates discretion, explains the procedure the agency used, and identifies which branch checked it and how. In the Superfund case, presidential appointees changed how the EPA enforced the law, and congressional oversight hearings pushed back, showing that agencies answer to more than one branch.
      `
    },
    {
      id: 'govburea6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for Congress's review, monitoring, and investigation of how agencies carry out the laws it passes.",
            answer: 'oversight',
            acceptableAnswers: ['oversight', 'congressional oversight', 'legislative oversight'],
            hint: 'EK 2.14.A.1 — hearings, investigations, power of the purse.'
          },
          {
            prompt: "A presidential directive that manages how federal agencies operate, issued without a vote of Congress, is an executive ___.",
            answer: 'order',
            acceptableAnswers: ['order', 'orders', 'executive order', 'executive orders'],
            hint: 'EK 2.4.A.2.iv.'
          }
        ]
      }
    },
    {
      id: 'govburea6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "AP argument essay: Develop an argument about whether Congress or the president has more effective control over the federal bureaucracy. What is the strongest THESIS that CONGRESS has more control?",
            options: [
              "Congress has more control because it creates agencies and decides both their authority and their budgets",
              "Congress has more control because it appoints and removes agency heads without involving the President",
              "Congress has more control because it can veto any agency rule within ten days",
              "Congress has more control because the Constitution places every federal agency inside Article I as part of the legislature"
            ],
            correctAnswer: 0,
            explanation: 'A strong thesis is defensible and sets up a line of reasoning: Congress CREATES agencies by statute, DELEGATES their discretionary authority (EK 2.13.A.1), and holds the POWER OF THE PURSE (EK 2.14.A.1.iii), backed by Article I and Federalist 51. The President, not Congress, nominates agency heads (the Senate only confirms); Congress has no ten-day veto over rules; and agencies sit in the executive branch, not inside Article I.'
          },
          {
            question: "What is the strongest COUNTER-THESIS that the PRESIDENT has more effective control over the bureaucracy?",
            options: [
              "The President has more control because he appoints agency leaders and directs them through executive orders",
              "The President has more control because he sets every agency's budget without any vote of Congress",
              "The President has more control because career civil servants must resign whenever a president of the other party takes office",
              "The President has more control because federal courts cannot hear lawsuits against executive agencies"
            ],
            correctAnswer: 0,
            explanation: 'The best counter-thesis rests on real presidential powers: appointing agency leaders (EK 2.5.A.1) and directing agencies through executive orders and directives (EK 2.5.A.3, 2.14.B.1). The President proposes a budget, but Congress appropriates; most career staff are protected by the merit system (EK 2.12.A.2); and courts do hear suits against agencies (EK 2.15.A.1).'
          }
        ]
      }
    }
  ]
}
