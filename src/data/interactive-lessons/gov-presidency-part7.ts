export const govPresidencyPart7Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres7-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1789-2025 |
| Required AP Gov SCOTUS cases on the Presidency |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: Article II gives the president a short list of formal powers, but presidents have expanded their influence through informal powers. This review connects Federalist No. 70's case for a single, energetic executive, the 22nd Amendment's two-term limit, the checks Congress and the courts apply, and tools such as executive orders, executive agreements, signing statements and the bully pulpit.
      `
    },
    {
      id: 'govpres7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1789-2025

| Year | Event | Presidential significance |
|---|---|---|
| 1789 | Washington inaugurated | Sets precedents (Cabinet, neutrality, 2 terms, Farewell Address) |
| 1803 | *Marbury v. Madison* | Established judicial review of presidential actions |
| 1832 | Jackson Bank veto | First policy-grounds veto; "Bank War" |
| 1861-65 | Lincoln Civil War presidency | Massive wartime expansion (habeas suspension, blockade) |
| 1863 | Emancipation Proclamation | Required foundational document — wartime executive order freeing enslaved people in rebel states (EK 3.12.A.1.i) |
| 1868 | Andrew Johnson impeached | House 126-47; Senate acquits 35-19 (1 vote short of 2/3) |
| 1883 | Pendleton Act | Created merit-based federal civil service |
| 1898 | Spanish-American War | Beginning of American imperial presidency |
| 1901 | TR assumes presidency after McKinley assassination | Stewardship theory of presidency |
| 1913 | 17th Amendment | Direct election of senators; Wilson rhetorical presidency |
| 1933 | FDR's Hundred Days | Modern presidency begins |
| 1937 | Court-packing failure | But "switch in time" → SCOTUS accepts federal regulatory power |
| 1939 | Brownlow Committee + EOP creation | Institutional presidency created |
| 1942 | EO 9066 — Japanese-American internment | Massive wartime executive action; upheld in *Korematsu* 1944, repudiated 2018 |
| 1945-53 | Truman | Atomic bomb, Marshall Plan, NATO, Korean War, MacArthur firing, steel-mill seizure |
| 1948 | EO 9981 — Military desegregation | Truman desegregated armed forces |
| 1951 | 22nd Amendment | Limits to two elected terms (response to FDR's 4) |
| 1952 | *Youngstown Sheet & Tube v. Sawyer* | Truman steel-mill seizure unconstitutional — no law authorized it |
| 1962 | Cuban Missile Crisis | EXCOMM crisis management; nuclear brinkmanship |
| 1964 | Gulf of Tonkin Resolution | Effective Vietnam War declaration without formal Article I declaration |
| 1965 | Great Society peak | Voting Rights Act + Medicare + Medicaid + ESEA + Immigration Act |
| 1968 | LBJ withdraws | Vietnam-driven decision; signaled presidential limits |
| 1973 | War Powers Resolution | Watergate-era reform of war powers |
| 1974 | *US v. Nixon* + Nixon resignation + Ford assumes + Ford pardons Nixon | Most significant constitutional crisis since Civil War |
| 1976 | Carter elected post-Watergate outsider | Reaction to imperial presidency |
| 1981 | Reagan inauguration + Iran hostage release + Reagan tax cuts | Conservative restoration |
| 1986 | Iran-Contra | Major scandal but no presidential conviction |
| 1987 | Senate rejects Robert Bork | Confirmation as a check on appointments (CED illustrative) |
| 1989-91 | Cold War end + Gulf War | Bipartisan post-Cold War foreign-policy moment |
| 1998 | Clinton impeachment | House impeaches; Senate acquits (CED illustrative) |
| 2001 | 9/11 + AUMF + USA PATRIOT Act | Beginning of post-9/11 imperial presidency revival |
| 2008 | Obama elected | Historic first African-American president |
| 2010 | ACA passed | Largest health-care expansion since 1965 |
| 2017 | Trump inauguration + travel ban + tax cuts | First president with no prior government or military service |
| 2019, 2021 | Trump impeached twice | Senate acquits both times |
| 2021 | January 6 Capitol attack during the electoral count + Biden inauguration + ARPA | Second Trump impeachment; Senate acquits |
| 2025 | Trump second term begins | Many first-day executive orders; pardons and commutations for about 1,500 January 6 defendants |
      `
    },
    {
      id: 'govpres7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year of *United States v. Nixon* — Court orders release of Watergate tapes; Nixon resigns 16 days later.",
            answer: '1974',
            acceptableAnswers: ['1974'],
            hint: 'Same year as Budget Act + War Powers Resolution\'s 1st full year.'
          }
        ]
      }
    },
    {
      id: 'govpres7-content-2',
      type: 'text' as const,
      content: `
## Required AP Gov SCOTUS Cases on the Presidency

| Case | Year | Holding | Significance |
|---|---|---|---|
| *Marbury v. Madison* | 1803 | Established judicial review | Founded judicial review of executive + legislative actions |

> ⚡ Note: *Marbury v. Madison* is the only required AP Gov SCOTUS case directly on the Presidency, but other required cases like *McCulloch* and the cases on Congress + Bureaucracy + Civil Liberties + Civil Rights all interact with presidential authority.

## Other Cases on the Presidency (Not Required)

*United States v. Nixon* is a CED illustrative example; for any other case, the exam supplies the facts and holding.

| Case | Year | Holding |
|---|---|---|
| *Ex parte Merryman* | 1861 | Lincoln's habeas suspension challenged (Taney circuit-ruled against; Lincoln ignored) |
| *Prize Cases* | 1863 | Lincoln's blockade of Confederate ports without declaration upheld |
| *Korematsu v. United States* | 1944 | Japanese-American internment upheld (since repudiated) |
| *Youngstown Sheet & Tube v. Sawyer* | 1952 | Truman's steel-mill seizure unconstitutional |
| *US v. Nixon* (CED illustrative) | 1974 | Executive privilege qualified, not absolute; tape release ordered |
      `
    },
    {
      id: 'govpres7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Vesting Clause** | Art II § 1 — "executive Power shall be vested in a President"; basis of unitary executive |
| **Take Care Clause** | Art II § 3 — "shall take Care that the Laws be faithfully executed"; basis of bureaucratic supervision |
| **Commander-in-Chief** | Art II § 2 cl. 1 — military command authority |
| **Pardon Power** | Art II § 2 cl. 1 — absolute except in impeachment |
| **Treaty Power** | Art II § 2 cl. 2 — Senate 2/3 ratification |
| **Appointment Power** | Art II § 2 cl. 2 — Senate confirmation |
| **Recess Appointment** | Art II § 2 cl. 3 — fill vacancies while the Senate is in recess |
| **State of the Union** | Art II § 3 — annual address |
| **Recommendation Power** | Art II § 3 — agenda-setting |
| **Veto** | Art I § 7 — return bill with objections; 2/3 override |
| **Pocket Veto** | Art I § 7 — Congress adjourns within 10 days |
| **Executive Order** | Presidential directive with force of law if consistent w/ Constitution + statute |
| **Executive Agreement** | International agreement by president alone (no Senate ratification) |
| **Congressional-executive agreement** | Approved by majority of both chambers (NAFTA, USMCA) |
| **Signing Statement** | Statement at signing articulating constitutional + interpretive guidance |
| **Going Public (Kernell)** | Mobilize public opinion to pressure Congress |
| **Bully Pulpit** | Using the presidency's visibility (State of the Union, speeches, social media) to set the agenda (EK 2.7.A.1) |
| **Bargaining (Neustadt)** | "Power to persuade" |
| **Stewardship Theory (TR)** | President can do whatever Constitution + statutes don't forbid |
| **Literal Construction (Taft)** | President can do only what Constitution + statutes specifically authorize |
| **Unitary Executive Theory** | All executive power belongs to President; presidential control over independent agencies |
| **EOP** | Executive Office of the President — ~1,800 staff; OMB, NSC, CEA |
| **OMB** | Office of Management and Budget — central budget + regulatory review |
| **Cabinet** | 15 executive department heads; serve at presidential pleasure |
| **22nd Amendment** | Two-term limit (1951) |
| **War Powers Resolution** | 1973 statute requiring presidential notification + withdrawal absent congressional authorization |
| **AUMF** | Authorization for the Use of Military Force (2001 + 2002 still in force) |
| **Impeachment** | House majority impeaches; Senate 2/3 convicts; 4 presidents impeached, 0 convicted |
| **Federalist 70** | Hamilton on energetic unitary executive |
| **Brutus 1** | Anti-Federalist warning against expansive federal authority |
      `
    },
    {
      id: 'govpres7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Cases & Documents** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the role of Federalist 70 in the AP Gov Presidency framework?",
            options: [
              "It is a required founding document where Hamilton argues that a single, energetic executive is essential to good government",
              "It is a required founding document where Hamilton argues for a plural executive council to guard against one tyrant",
              "It is an Anti-Federalist essay where Brutus warns that a single executive will become an elected monarch",
              "It is a required founding document where Madison argues that factions are best controlled by a large republic"
            ],
            correctAnswer: 0,
            explanation: 'Federalist 70 (Hamilton 1788) = REQUIRED AP Gov foundational document; most important Federalist on executive. "Energy in the Executive is a leading character in the definition of good government." FOUR INGREDIENTS: (1) UNITY — one president → decisive + accountable; (2) DURATION — 4-yr term to develop + execute; (3) SUPPORT — salary/resources to attract talent; (4) COMPETENT POWERS — constitutional authority. Response to Anti-Federalist concerns (Brutus 1) — Hamilton: unitary + accountable + term-limited = BEST defense against tyranny + BEST guarantee of effective national government. Modern: cited in every modern debate over executive power (EK 2.6.A.1).'
          },
          {
            question: "Which best describes the relationship between Federalist No. 70 (1788) and the 22nd Amendment (1951)?",
            options: [
              "Federalist 70 defends an energetic executive, while the 22nd Amendment reflects later worry about presidential power",
              "Both call for a plural executive council so that no single person can hold too much power over the national government",
              "Federalist 70 proposed strict presidential term limits, which the 22nd Amendment then repealed after Roosevelt's four terms",
              "The 22nd Amendment created the Electoral College system that Hamilton had opposed in Federalist 70 as undemocratic"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.6.A.1-2: Federalist No. 70 justifies a single, energetic executive; passage of the 22nd Amendment, establishing presidential term limits after FDR won four elections, demonstrates later concern about the expansion of presidential power. Hamilton rejected a plural executive, proposed no term limits, and the Electoral College comes from Article II (1787), not the 22nd Amendment.'
          }
        ]
      }
    },
    {
      id: 'govpres7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year Washington left office after two terms, the precedent the 22nd Amendment later wrote into the Constitution.",
            answer: '1797',
            acceptableAnswers: ['1797'],
            hint: 'Farewell Address was published the year before.'
          },
          {
            prompt: "Year the 22nd Amendment, limiting presidents to two terms, was ratified.",
            answer: '1951',
            acceptableAnswers: ['1951'],
            hint: 'EK 2.6.A.2 — six years after FDR died in his fourth term.'
          }
        ]
      }
    },
    {
      id: 'govpres7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each Article II clause to its substantive grant.**`,
      exercise: {
        dropdowns: [
          {
            label: "Source of presidential authority over military operations: ___",
            options: ['Art II § 1 (Vesting Clause)', 'Art II § 2 cl. 1 (Commander-in-Chief)', 'Art II § 2 cl. 2 (Treaty + Appointment)', 'Art II § 3 (Take Care Clause)']
          },
          {
            label: "Source of presidential duty to see that federal laws are carried out + supervise bureaucracy: ___",
            options: ['Art II § 1 (Vesting Clause)', 'Art II § 2 cl. 1 (Commander-in-Chief)', 'Art II § 2 cl. 2 (Treaty + Appointment)', 'Art II § 3 (Take Care Clause)']
          },
          {
            label: "Source of presidential authority to nominate Supreme Court justices: ___",
            options: ['Art II § 1 (Vesting Clause)', 'Art II § 2 cl. 1 (Commander-in-Chief)', 'Art II § 2 cl. 2 (Treaty + Appointment)', 'Art II § 3 (Take Care Clause)']
          }
        ],
        correctAnswers: ['Art II § 2 cl. 1 (Commander-in-Chief)', 'Art II § 3 (Take Care Clause)', 'Art II § 2 cl. 2 (Treaty + Appointment)'],
        hint1: 'Commander-in-Chief = "shall be Commander in Chief of the Army and Navy of the United States, and of the Militia of the several States, when called into the actual Service of the United States."',
        hint2: 'Take Care Clause = "he shall take Care that the Laws be faithfully executed" — basis of bureaucratic supervision.',
        hint3: 'Treaty + Appointment = "by and with the Advice and Consent of the Senate, shall appoint Ambassadors, other public Ministers and Consuls, Judges of the supreme Court."'
      }
    },
    {
      id: 'govpres7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample concept-application prompt:
> *"In 2012, after Congress failed to pass the DREAM Act, President Obama directed the Department of Homeland Security to stop deporting many undocumented immigrants who had been brought to the United States as children (the DACA program). (A) Identify the presidential power Obama used. (B) Explain why a president might use this power instead of waiting for Congress. (C) Explain one way Congress could respond to the president's action."*

| Part | Approach |
|---|---|
| **(A) Identify the power** | An EXECUTIVE ORDER / directive to the bureaucracy — implied by the president's vested executive power and used to manage how the executive branch enforces the law (EK 2.4.A.2.iv) |
| **(B) Explain why** | When the president's agenda conflicts with the congressional agenda, presidents use executive orders and directives to the bureaucracy to address their own priorities (EK 2.5.A.3); in a polarized or divided Congress, gridlock makes new legislation unlikely (EK 2.3.A.1). The DREAM Act debate is a CED illustrative example (Topic 4.8) |
| **(C) Explain a congressional response** | Congress could pass a law overriding the program (subject to veto and a 2/3 override); use the POWER OF THE PURSE to bar funds for it; hold OVERSIGHT HEARINGS on how DHS carries it out (EK 2.14.A.1); or pass the DREAM Act itself and make the policy permanent |

> 🔑 Key takeaway: Presidential power grows most through informal tools that need no new law, such as executive orders, executive agreements and appeals to the public. Each tool has limits: Congress can refuse funding or override a veto, the Senate can reject nominees and treaties, courts can strike down actions (as in *United States v. Nixon*), and a successor can reverse executive orders. Federalist No. 70 explains why the framers wanted energy in one executive; the checks explain why that energy is bounded.
      `
    },
    {
      id: 'govpres7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Comprehensive Synthesis**`,
      exercise: {
        questions: [
          {
            question: "AP comprehensive prompt: 'Develop an argument that explains whether the modern presidency since FDR has been good or bad for American constitutional democracy.' What is the strongest argument that it has been GOOD?",
            options: [
              "An energetic presidency like the one Federalist 70 envisioned has let the nation respond decisively to depression and war",
              "The modern presidency has stayed within the framers' narrow design, so Congress still sets most national policy",
              "Strong presidents have reduced the need for courts and elections, letting White House experts govern without partisan conflict",
              "Executive orders have replaced legislation entirely, which is what the framers wanted"
            ],
            correctAnswer: 0,
            explanation: 'Pro-modern-presidency: (1) Hamilton\'s ENERGETIC EXECUTIVE FULFILLED — FDR New Deal response to Depression, Truman Cold War, LBJ civil rights, Reagan economic restoration, Obama healthcare. (2) NATIONAL CRISIS RESPONSE — Depression (1933+), WWII (1941-45), Cold War (1947-91), 9/11 (2001+), 2008 financial crisis, COVID-19 (2020-21). (3) CIVIL RIGHTS LEADERSHIP — Truman EO 9981 1948 military desegregation, JFK + LBJ Civil Rights + Voting Rights, Obama. (4) FOREIGN POLICY — Marshall Plan, NATO, China opening, Cold War end, Iran deal, Paris Climate. (5) DEMOCRATIC ACCOUNTABILITY — only nationally elected official → legitimacy diffuse Congress can\'t match. (6) INSTITUTIONAL CHECKS REMAIN robust (impeachment, override, judicial review, advice + consent, election) prevent worst abuses.'
          },
          {
            question: "What is the strongest argument that the modern presidency has been BAD for American constitutional democracy?",
            options: [
              "Presidents now wage undeclared wars and govern by executive action, eroding the checks the framers built into the Constitution",
              "Presidents have grown too weak to meet their constitutional duties, leaving a gridlocked Congress to manage crises",
              "Modern presidents ignored Federalist 70's call for a weak, plural executive, so the office now lacks the restraint the framers demanded",
              "Presidents today share power with an elected council, slowing decisions the framers expected to be quick"
            ],
            correctAnswer: 0,
            explanation: 'Counter (modern presidency BAD): UNDERMINED framers\' design + fostered conditions for tyranny: (1) EXPANSIVE PRESIDENCY — beyond constitutional bounds in war (Korea, Vietnam, Iraq, Afghanistan, Libya, Syria — no formal declaration), surveillance (warrantless wiretapping, NSA mass collection), drones (~500+ Obama), emergency declarations, mass deportations. (2) CONGRESSIONAL ABDICATION — no declaration since 1941, no AUMF revision, no on-schedule appropriations, massive regulatory delegations. (3) DEMOCRATIC EROSION — bypass via EOs + agreements + signing statements + emergency declarations. (4) JANUARY 6 + ELECTION DENIAL. (6) TWO IMPEACHMENTS WITHOUT CONVICTION → impeachment no longer meaningful check. (7) RHETORICAL PRESIDENCY undermines deliberation → mass mobilization.'
          }
        ]
      }
    }
  ]
}
