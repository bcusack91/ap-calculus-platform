export const govBureaucracyPart7Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea7-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1789-2025 |
| Required AP Gov foundational documents on the Bureaucracy |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: The federal bureaucracy is the executive-branch workforce that carries out federal law. It is organized into four types of units: cabinet departments, independent executive agencies, independent regulatory commissions and government corporations. Most employees are merit-hired civil servants, while a few thousand top officials are political appointees. This review pulls together how agencies get their authority (delegated discretion from Congress), how they use it (rulemaking and enforcement), and how the other branches hold them accountable.
      `
    },
    {
      id: 'govburea7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1789-2025

| Year | Event | Bureaucratic significance |
|---|---|---|
| 1789 | First Cabinet departments created | State, Treasury, War, AG (later DOJ); foundation of federal bureaucracy |
| 1832 | 'To the victor belong the spoils' (Sen. Marcy) | Articulation of spoils system under Jackson |
| 1881 | Garfield assassinated by Charles Guiteau | Triggered civil service reform |
| 1883 | PENDLETON ACT | Created merit-based civil service |
| 1887 | INTERSTATE COMMERCE COMMISSION | First federal independent regulatory commission |
| 1890 | Sherman Antitrust Act | Federal antitrust enforcement |
| 1903 | Department of Commerce | Federal regulation of commerce expanded |
| 1906 | Pure Food and Drug Act | FDA predecessor created |
| 1913 | FEDERAL RESERVE ACT | Created the Federal Reserve System |
| 1914 | Federal Trade Commission | Antitrust + consumer protection |
| 1921 | BUDGET AND ACCOUNTING ACT | Created Bureau of the Budget (now OMB) + GAO |
| 1933 | TVA + FDIC + Glass-Steagall | New Deal alphabet soup begins |
| 1934 | SEC + FCC | New Deal regulatory expansion |
| 1935 | NLRB + Social Security Administration | New Deal labor + retirement |
| 1937 | Switch in time + court-packing | New Deal upheld |
| 1939 | HATCH ACT | Limits federal employees' political activities |
| 1946 | ADMINISTRATIVE PROCEDURE ACT | Codified rulemaking + adjudication |
| 1947 | NATIONAL SECURITY ACT | Created DoD + CIA + NSC |
| 1949 | GSA created | Federal property + procurement |
| 1953 | Department of HEW (now HHS 1980) | Federal social welfare expansion |
| 1957 | Sputnik launched | Triggered NASA creation |
| 1958 | NASA | Civilian space program |
| 1965 | Medicare + Medicaid + HUD created | Great Society expansion |
| 1965 | Executive Order 11246 (LBJ) | Directed federal contractors to adopt affirmative action — presidential direction of agencies (CED illustrative example) |
| 1966 | Department of Transportation | Federal transportation |
| 1970 | EPA created | Environmental protection consolidation |
| 1972 | CPSC | Consumer product safety |
| 1974 | NRC + FERC | Nuclear + energy regulation |
| 1974 | Congressional Budget and Impoundment Control Act | Created CBO + Budget Committees + reconciliation |
| 1977 | Department of Energy | Energy policy + nuclear weapons |
| 1978 | CIVIL SERVICE REFORM ACT | Created OPM + MSPB + SES |
| 1979 | Department of Education | Federal education programs |
| 1980 | CERCLA/Superfund | Hazardous waste cleanup |
| 1982-83 | EPA Superfund controversy | House hearings, subpoenas + contempt vote; EPA administrator resigns (CED illustrative example of oversight) |
| 1986 | Goldwater-Nichols Act | DoD reorganization + JCS reform |
| 1989 | Department of Veterans Affairs | VA elevated to Cabinet |
| 1990 | Clean Air Act Amendments | Acid rain cap-and-trade |
| 1990 | Americans with Disabilities Act | Disability rights regulatory regime |
| 1995 | Social Security Administration | Spun off as independent |
| 2001 | TSA + USA PATRIOT Act | Post-9/11 security expansion |
| 2002 | DEPARTMENT OF HOMELAND SECURITY | Largest reorganization since 1947 (took effect 2003) |
| 2004 | Intelligence reform after the 9/11 Commission | Congressional oversight of intelligence agencies; created the Director of National Intelligence (CED illustrative example) |
| 2003 | Medicare Part D | Prescription drug benefit |
| 2010 | Dodd-Frank Act + CFPB | Post-2008-crisis reform |
| 2010 | Affordable Care Act + Healthcare.gov | ACA + bureaucratic infrastructure |
| 2012 | DACA | Obama immigration EO |
| 2017 | EO 13771 'two-for-one' (Trump) | Anti-regulatory agenda |
| 2025 | DOGE (Trump Jan) | Major bureaucratic restructuring + legal challenges |
      `
    },
    {
      id: 'govburea7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the accountability tool it illustrates.**`,
      exercise: {
        dropdowns: [
          {
            label: "House committees subpoena EPA records and question officials about mismanaged Superfund cleanups (1982-83): ___",
            options: ['Investigation and hearings', 'Executive order', 'Power of the purse', 'Judicial review']
          },
          {
            label: "President Johnson's 1965 directive requiring federal contractors to adopt affirmative action plans: ___",
            options: ['Investigation and hearings', 'Executive order', 'Power of the purse', 'Judicial review']
          }
        ],
        correctAnswers: ['Investigation and hearings', 'Executive order'],
        hint1: 'EK 2.14.A.1.ii — committees investigate and hold hearings on bureaucratic activity.',
        hint2: 'Executive Order 11246 (1965) — a CED illustrative example of presidential direction of agencies.'
      }
    },
    {
      id: 'govburea7-content-2',
      type: 'text' as const,
      content: `
## Required AP Gov Foundational Documents on the Bureaucracy

| Document | Application to bureaucracy |
|---|---|
| **U.S. Constitution Art II § 2 cl. 1** | 'Principal Officer in each of the executive Departments' — foundation for departments + presidential supervision |
| **U.S. Constitution Art II § 2 cl. 2** | Appointments Clause — president nominates + Senate confirms 'Officers of the United States'; Congress may vest inferior officer appointment in president, courts, or department heads |
| **U.S. Constitution Art I § 8 cl. 18** | Necessary and Proper Clause — congressional power to create agencies via statute |
| **U.S. Constitution Art I § 9 cl. 7** | Appropriations Clause — congressional power of the purse over bureaucracy |
| **Federalist 51 (Madison)** | 'Ambition must be made to counteract ambition' — separation of powers framework that includes bureaucratic oversight by all three branches |
| **Federalist 78 (Hamilton)** | Independent, life-tenured judges can rule that an agency exceeded its legal authority without fear of political retaliation |
| **Federalist 70 (Hamilton)** | 'Energy in the executive' — a single, energetic executive justifies presidential direction of the agencies that carry out the laws (EK 2.6.A.1) |
      `
    },
    {
      id: 'govburea7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — High-Yield Doctrine** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best explains how Federalist 78's argument for an independent judiciary applies to the federal bureaucracy?",
            options: [
              "Life-tenured judges can rule that an agency exceeded its legal authority without fear of losing their jobs over the decision",
              "Hamilton argued that agencies, not courts, should have the final word on what federal laws mean",
              "Hamilton called the judiciary the most dangerous branch, so courts should stay out of every case involving agencies",
              "Hamilton argued that judges should face regular elections so that their rulings reflect public opinion"
            ],
            correctAnswer: 0,
            explanation: 'Federalist 78 argues that an INDEPENDENT judiciary, protected by LIFE TENURE, is needed to check the other branches (EK 2.8.A.1). Agencies are part of the executive branch, so when someone sues claiming an agency rule goes beyond the statute or violates the Constitution, judges can rule against the agency without fearing for their jobs. Hamilton called the judiciary the LEAST dangerous branch, defended the courts\' role in interpreting the laws, and supported appointment with life tenure rather than election.'
          }
        ]
      }
    },
    {
      id: 'govburea7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Federal Bureaucracy** | Executive branch workforce implementing federal laws (~2.1M civil servants + ~4,000 political appointees) |
| **Cabinet Departments** | 15 major executive departments headed by Secretaries (State, Treasury, Defense, Justice, Interior, Ag, Commerce, Labor, HHS, HUD, DOT, Energy, Ed, VA, DHS) |
| **Independent Executive Agencies** | Single-administrator agencies outside Cabinet but under presidential control (EPA, NASA, CIA, GSA, OPM, SSA) |
| **Independent Regulatory Commissions** | Multi-member (5-7) bipartisan boards with fixed terms; for-cause removal (Fed, SEC, FCC, NLRB, FTC, NRC, CPSC) |
| **Government Corporations** | Operate like businesses (USPS, Amtrak, TVA, FDIC) |
| **Pendleton Act 1883** | Created merit-based civil service after Garfield assassination |
| **Hatch Act 1939** | Limits political activities of federal workers |
| **Civil Service Reform Act 1978** | Created OPM + MSPB + SES |
| **Merit System** | Hiring + promotion by professionalism, specialization, and neutrality rather than political patronage (EK 2.12.A.2) |
| **Patronage** | Filling government jobs with political supporters — the spoils system the merit system replaced |
| **Discretionary Authority** | Power delegated by Congress for agencies to interpret and implement policies (EK 2.13.A.1) |
| **Rulemaking Authority** | Agencies' power to create and enforce regulations under a statute (EK 2.13.A.1) |
| **Administrative Procedure Act 1946** | APA — codified rulemaking + adjudication procedures |
| **Notice-and-Comment Rulemaking** | APA § 553 — NPRM in Federal Register + public comment + final rule with reasoned explanation |
| **Federal Register** | Daily publication of proposed + final rules + executive orders |
| **Code of Federal Regulations (CFR)** | Compilation of all final agency regulations |
| **OMB (Office of Management and Budget)** | Executive office; reviews agency budgets + integrates President's Budget |
| **GAO (Government Accountability Office)** | Investigates spending + program effectiveness for Congress |
| **Congressional Oversight** | Review, monitoring, investigations, and hearings to make sure laws are implemented as intended (EK 2.14.A.1) |
| **Power of the Purse** | Congress checks the bureaucracy by appropriating or withholding funds (EK 2.14.A.1.iii) |
| **Compliance Monitoring** | Ensuring funds are used properly and regulations followed; can complicate implementation (EK 2.14.B.2) |
| **Iron Triangle** | Stable 3-way alliance (committee + agency + interest group) |
| **Issue Network** | Looser, more fluid web of multiple actors (Heclo 1978) |
| **Revolving Door** | Movement of personnel between agencies, Congress, lobbying, regulated industries |
| **Regulatory Capture** | Phenomenon where regulated industry effectively controls agency (Stigler 1971) |
| **DOGE (Department of Government Efficiency)** | Initiative created in January 2025 to cut and restructure federal agencies |
      `
    },
    {
      id: 'govburea7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year the PENDLETON ACT created the merit-based civil service.",
            answer: '1883',
            acceptableAnswers: ['1883'],
            hint: 'Two years after Garfield assassination by office-seeker.'
          },
          {
            prompt: "Type of federal agency that operates like a business and charges for its services, such as the Postal Service or Amtrak (two words).",
            answer: 'government corporation',
            acceptableAnswers: ['government corporation', 'government corporations', 'a government corporation'],
            hint: 'EK 2.12.A.1 — departments, agencies, commissions, and government ___.'
          },
          {
            prompt: "Besides writing and enforcing regulations, agencies implement policy by issuing ___ to violators.",
            answer: 'fines',
            acceptableAnswers: ['fines', 'fine', 'civil fines', 'penalties'],
            hint: 'EK 2.12.A.1.ii — e.g., the FCC or EPA penalizing a company.'
          }
        ]
      }
    },
    {
      id: 'govburea7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each example to the accountability tool it illustrates.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congress refuses to fund an agency program it believes is being carried out improperly: ___",
            options: ['Investigation and hearings', 'Executive order', 'Power of the purse', 'Judicial review']
          }
        ],
        correctAnswers: ['Power of the purse'],
        hint1: 'EK 2.14.A.1.iii — appropriating or withholding funds.'
      }
    },
    {
      id: 'govburea7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: 'Develop an argument that explains whether the modern federal bureaucracy is consistent or inconsistent with the framework articulated in the U.S. Constitution and the Federalist Papers.' What is the strongest argument that it is CONSISTENT?",
            options: [
              "Congress creates agencies by statute and the Senate confirms their heads, keeping them inside the constitutional checks",
              "Article II names every agency, so the bureaucracy was fully designed by the constitutional framers",
              "Federalist 10 calls for a permanent expert class to govern without elections, which the modern federal bureaucracy fulfills",
              "Agencies combine all three powers, exactly as Federalist 51 recommended to make government efficient"
            ],
            correctAnswer: 0,
            explanation: 'Pro-CONSISTENT: (1) STATUTORY CREATION — agencies via Congress + N&P Clause (Art I § 8 cl. 18) → Art I + F51 SoP consistent; (2) APPOINTMENTS CLAUSE COMPLIANCE — president nominates + Senate confirms (Art II § 2 cl. 2); accountable appointees; (3) APPROPRIATIONS CONTROL (Art I § 9 cl. 7); (4) F51 OVERSIGHT — "ambition counteract ambition" — all 3 branches oversee (Congress: appropriations + hearings + GAO; President: appointment + EOs + OMB; Judiciary: lawsuits against agencies); (5) F78 JUDICIAL CHECK — independent courts can rule against agencies; (6) DEMOCRATIC ACCOUNTABILITY — implements democratically enacted laws via APA notice-and-comment; (7) F70 "energy in executive" — bureaucracy provides expertise + capacity.'
          },
          {
            question: "What is the strongest argument that the modern federal bureaucracy is INCONSISTENT with the constitutional framework?",
            options: [
              "Agencies combine lawmaking, enforcement and adjudication, merging powers the Constitution keeps separate",
              "Agencies are controlled too tightly by Congress, so presidents cannot faithfully execute the laws",
              "Agencies hold elections, levy taxes and declare war, taking powers that Article I gives only to Congress and the states",
              "Agencies follow Federalist 51 too closely, so their constitutional checks make them unable to act"
            ],
            correctAnswer: 0,
            explanation: 'Counter (modern bureaucracy INCONSISTENT): (1) FOURTH BRANCH — agencies combine LEGISLATIVE-LIKE (rulemaking) + EXECUTIVE-LIKE (enforcement) + JUDICIAL-LIKE (adjudication) power — the Constitution SEPARATES these in Articles I, II and III, and Federalist 51 relies on that separation; (2) DEMOCRATIC ACCOUNTABILITY DEFICIT — unelected career officials make consequential policy through delegated discretion; (3) BRUTUS 1 — the Anti-Federalist warned that a large, distant national government would grow EXPANSIVE and hard to hold accountable. Agencies do not hold elections, levy taxes or declare war; Congress and the president both exercise real control, and Federalist 51 checks do not stop agencies from acting.'
          }
        ]
      }
    },
    {
      id: 'govburea7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample concept-application prompt:
> *"The Department of Education issued new rules explaining how schools that receive federal funds must comply with Title IX. Members of the House Education Committee who opposed the rules held hearings, questioned the Secretary of Education, and added a provision to the department's appropriations bill barring it from enforcing the rules. (A) Describe the power the Department of Education used when it issued the rules. (B) Explain how the committee's actions illustrate congressional oversight of the bureaucracy. (C) Explain how the president could respond to support the department."*

| Part | Approach |
|---|---|
| **(A) Describe the agency's power** | The department used DISCRETIONARY RULEMAKING AUTHORITY delegated by Congress (EK 2.13.A.1): Title IX states a broad goal, and the department writes and enforces the specific regulations that carry it out. The Department of Education is one of the agencies the CED names |
| **(B) Explain congressional oversight** | The committee used two oversight tools from EK 2.14.A.1: (1) INVESTIGATION AND COMMITTEE HEARINGS — questioning the Secretary puts the agency's choices on the record and pressures it to change course; (2) the POWER OF THE PURSE — barring the use of appropriated funds stops enforcement without repealing Title IX. Link the tool to its effect: the agency cannot enforce rules it has no money to enforce |
| **(C) Explain a presidential response** | The president could VETO the appropriations bill containing the funding restriction (Congress then needs a 2/3 vote in both chambers to override, EK 2.4.A.2.i); issue an EXECUTIVE ORDER or directive backing the department's approach (EK 2.5.A.3); or use the BULLY PULPIT to build public support (EK 2.7.A.1). Each response reflects how presidential ideology and authority shape what agencies do (EK 2.14.B.1) |

> 🔑 Key takeaway: The bureaucracy has real policymaking power because Congress delegates discretion to experts, but that power is checked from every side: Congress through oversight and the power of the purse, the president through appointments and executive orders, and the courts through judicial review. Merit hiring under the Pendleton Act protects expertise, while political appointees connect agencies to elected leaders. Expect AP questions to ask how one of these checks shapes a specific agency's behavior.
      `
    },
    {
      id: 'govburea7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — High-Yield Doctrine** 🎯`,
      exercise: {
        questions: [
          {
            question: "The Department of Transportation audits states each year to confirm that federal highway grants were spent only on approved projects and that federal safety rules were followed. Which concept does this best illustrate?",
            options: [
              "Compliance monitoring, which checks that money is used properly and regulations are obeyed",
              "Judicial review, which lets the department decide whether the grant program is constitutional",
              "Logrolling, which lets members of Congress trade votes so projects in their districts get funded",
              "Revenue sharing, which gives states federal money with almost no restrictions on how it is used"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.14.B.2: COMPLIANCE MONITORING ensures that funds are being used properly and regulations are being followed, and it can pose a challenge to policy implementation (paperwork, delays, state-federal friction). Agencies do not exercise judicial review; logrolling is vote-trading in Congress; revenue sharing is the least-restricted form of federal funding (EK 1.7.A.5), the opposite of a grant with conditions to monitor.'
          }
        ]
      }
    }
  ]
}
