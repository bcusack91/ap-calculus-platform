export const govPresidencyPart3Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres3-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Modern presidencies — FDR through Trump-Biden-Trump |
| Supreme Court cases + CED illustrative examples on executive power |
| Famous executive orders + executive agreements |
| Patterns in presidential power expansion |

> 🔑 Key idea: Across the modern era (FDR 1933 onward), presidential power has trended upward through accumulation of statutory delegations, expanded national security authority, growth of the Executive Office of the President (EOP), and the rise of the "rhetorical presidency."
      `
    },
    {
      id: 'govpres3-content',
      type: 'text' as const,
      content: `
## Modern Presidencies — Major Patterns

### FDR (1933-45) — The Modern Presidency Origins

| Achievement | Significance |
|---|---|
| Hundred Days (1933) | 15 major bills (NIRA, AAA, FERA, Glass-Steagall, TVA, FDIC) — set template for activist presidency |
| New Deal expansion | Wagner Act 1935, Social Security 1935, Fair Labor Standards 1938 |
| Court-packing failure (1937) | But "switch in time" → SCOTUS accepts federal regulatory power (NLRB 1937, Wickard 1942) |
| WWII (1941-45) | Massively expanded federal government + presidential war power |
| 4 terms (1933-45) | Led to 22nd Amendment 1951 limiting to 2 terms |

### LBJ (1963-69) — The Great Society Peak

| Achievement | Significance |
|---|---|
| Civil Rights Act 1964 | Ended legal segregation; enforced via Title II + Title VII |
| Voting Rights Act 1965 | Prohibited racial discrimination in voting; federal oversight of Southern election laws (EK 3.11.A.1.iv) |
| Medicare + Medicaid (1965) | Federal health insurance for elderly + poor |
| ESEA 1965 | First major federal aid to elementary + secondary education |
| Vietnam escalation (1965-68) | Gulf of Tonkin Resolution 1964 = effective war declaration without formal Article I declaration |

### Nixon (1969-74) — Imperial Presidency + Watergate

| Achievement | Significance |
|---|---|
| EPA + OSHA (1970) | Major regulatory expansion despite conservative president |
| Opening to China (1972) | Major foreign-policy initiative; example of presidential foreign-policy primacy |
| Watergate (1972-74) | Burglary cover-up → impeachment investigation → resignation August 1974 |
| *US v. Nixon* (1974) | Executive privilege qualified, not absolute — Court ordered tape release |
| War Powers Resolution 1973 | Congressional reaction limiting presidential war power |
      `
    },
    {
      id: 'govpres3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — major presidencies + cases**`,
      exercise: {
        questions: [
          {
            prompt: "Year the 22nd Amendment was ratified, limiting the President to two elected terms (in response to FDR's 4 terms).",
            answer: '1951',
            acceptableAnswers: ['1951'],
            hint: 'Two years before Korean War armistice (1953).'
          }
        ]
      }
    },
    {
      id: 'govpres3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each modern president to a defining constitutional/political achievement.**`,
      exercise: {
        dropdowns: [
          {
            label: "Hundred Days legislative blitz (1933) + court-packing failure (1937): ___",
            options: ['FDR', 'LBJ', 'Reagan', 'Obama']
          },
          {
            label: "Great Society — Civil Rights Act 1964 + Voting Rights Act 1965 + Medicare/Medicaid 1965: ___",
            options: ['FDR', 'LBJ', 'Reagan', 'Obama']
          }
        ],
        correctAnswers: ['FDR', 'LBJ'],
        hint1: 'FDR launched the modern activist presidency through the Hundred Days + New Deal.',
        hint2: 'LBJ engineered the most dramatic peacetime legislative achievement in modern American history during the Great Society peak.'
      }
    },
    {
      id: 'govpres3-content-2',
      type: 'text' as const,
      content: `
### Reagan (1981-89)

| Achievement | Significance |
|---|---|
| Reaganomics + tax cuts 1981 | Dramatic federal tax reduction; supply-side economic theory |
| Defense buildup | Large increases in Cold War defense spending |
| Cold War end | Reykjavik 1986, INF Treaty 1987, Berlin Wall fall 1989 |
| Conservative judiciary | O'Connor, Rehnquist (CJ), Scalia, Kennedy SCOTUS appointments |
| Iran-Contra 1986-87 | Major scandal but no presidential conviction |

### Obama (2009-17)

| Achievement | Significance |
|---|---|
| ACA 2010 | Largest health-care expansion since Medicare 1965 |
| Dodd-Frank 2010 | Major financial regulation post-2008 crisis |
| EOs (DACA 2012, etc.) | Used executive orders extensively when Congress was blocked |
| 2 SCOTUS appointments | Sotomayor + Kagan |
| Foreign policy | Iran nuclear deal 2015 (executive agreement), Paris Climate 2015 (executive agreement) |

### Trump (2017-21, 2025-)

| Achievement | Significance |
|---|---|
| Tax Cuts and Jobs Act 2017 | Major tax reduction (party-line vote) |
| 3 SCOTUS appointments (Gorsuch, Kavanaugh, Barrett) | Largest SCOTUS impact since Reagan |
| Withdrawals (Paris Climate, Iran deal, TPP) | Used executive agreement reversibility |
| Impeached twice (2019, 2021) | Acquitted both times |
| 2025 second term | Many executive orders early in the term; agency workforce reductions and restructuring (as of 2025) |

### Biden (2021-25)

| Achievement | Significance |
|---|---|
| ARPA 2021 | \\$1.9T COVID relief (party-line vote) |
| Bipartisan Infrastructure Law 2021 | \\$1.2T infrastructure (rare bipartisan major bill) |
| Inflation Reduction Act 2022 | Climate + healthcare + minimum corporate tax (party-line vote) |
| 1 SCOTUS appointment (Jackson) | First Black woman justice |

## Supreme Court Cases on Executive Power

None of the 14 required cases is mainly about presidential power; *United States v. Nixon* is a CED illustrative example, and the exam supplies the facts for any other case.

| Case | Year | Holding | Significance |
|---|---|---|---|
| *Youngstown Sheet & Tube v. Sawyer* | 1952 | Truman's seizure of steel mills during Korean War unconstitutional | No law authorized the seizure — a judicial check on executive action |
| *US v. Nixon* | 1974 | Executive privilege qualified — Court ordered tape release | Limits absolute executive privilege; established judicial review of presidential claims |
      `
    },
    {
      id: 'govpres3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — major presidencies + cases**`,
      exercise: {
        questions: [
          {
            prompt: "Year of *United States v. Nixon* — Court holds executive privilege qualified, not absolute; Nixon resigns weeks later.",
            answer: '1974',
            acceptableAnswers: ['1974'],
            hint: 'Same year as War Powers Resolution\'s 1st year + Nixon\'s resignation August 9.'
          }
        ]
      }
    },
    {
      id: 'govpres3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each modern president to a defining constitutional/political achievement.**`,
      exercise: {
        dropdowns: [
          {
            label: "Affordable Care Act 2010 + Iran nuclear deal 2015 + Paris Climate 2015: ___",
            options: ['FDR', 'LBJ', 'Reagan', 'Obama']
          }
        ],
        correctAnswers: ['Obama'],
        hint1: 'Obama signed the ACA and used executive agreements for major foreign-policy initiatives.'
      }
    },
    {
      id: 'govpres3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Modern Presidential Power**`,
      exercise: {
        questions: [
          {
            question: "AP scenario: 'A president nominates a Supreme Court justice. The Senate confirms the nominee on a party-line 52-48 vote.' What does this illustrate about modern Supreme Court confirmation politics?",
            options: [
              "Confirmations have become partisan contests, and a simple majority of senators is enough to confirm a justice",
              "Confirmations still need 60 votes to end debate, so a 52-48 vote shows the nominee won a broad bipartisan compromise",
              "Supreme Court confirmations now require a two-thirds Senate vote, so a 52-48 tally means the nomination failed",
              "The House must also confirm justices, so a 52-48 Senate vote completes only half of the process"
            ],
            correctAnswer: 0,
            explanation: 'Party-line ~52-48 SCOTUS confirmations = modern norm. Gorsuch 54-45 (2017), Kavanaugh 50-48 (2018), Barrett 52-48 (2020), Jackson 53-47 (2022). Illustrates: (1) END of bipartisan tradition (Scalia 98-0 1986; Ginsburg 96-3 1993; Kennedy 97-0 1988); (2) SIMPLE MAJORITY confirms — the Senate needs no supermajority for nominees; (3) INCREASED IDEOLOGICAL STAKES — 6-3 conservative majority post-Barrett; each appointment shapes doctrine for decades (Dobbs 2022 overturned Roe 1973 — made possible by 3 Trump appointees).'
          }
        ]
      }
    },
    {
      id: 'govpres3-content-3',
      type: 'text' as const,
      content: `
## CED Illustrative Examples for the Presidency (Topics 2.5-2.6)

| Example | What it shows |
|---|---|
| **Conflicts in Vietnam, Iraq, Kosovo, Libya, Syria** | Presidents committing forces with limited or no congressional authorization — tension with Congress's war power (EK 2.5.A) |
| **Appointments of Thurgood Marshall (1967) and Sandra Day O'Connor (1981)** | Judicial appointments as a president's longest-lasting influence (EK 2.5.A.2) |
| **Failed appointments: Abe Fortas (1968), Robert Bork (1987), John Tower (1989)** | Senate confirmation as a real check on appointments (EK 2.5.A.1) |
| **No Child Left Behind (2001)** | President working with Congress to pass a signature agenda item (EK 2.5.A.3) |
| **Theodore Roosevelt's "stewardship" vs. Taft's limited view; FDR's 1941 State of the Union** | Competing interpretations of how far presidential power extends (EK 2.6.A.3) |

## Famous Executive Orders + Agreements

| Order/Agreement | President | Year | Subject |
|---|---|---|---|
| EO 9066 — Japanese-American internment | FDR | 1942 | Authorized internment camps |
| EO 9981 — Military desegregation | Truman | 1948 | Desegregated armed forces |
| EO 11063 — Equal housing | JFK | 1962 | Banned racial discrimination in federally-funded housing |
| EO 11246 — Affirmative action | LBJ | 1965 | Required federal contractors to take affirmative action |
| Camp David Accords | Carter | 1978 | Israel-Egypt peace agreement (executive agreement) |
| EO 12333 — Intelligence | Reagan | 1981 | Reorganized U.S. intelligence community |
| NAFTA | Clinton | 1993 | Congressional-executive agreement |
| Iran nuclear deal (JCPOA) | Obama | 2015 | Executive agreement; rescinded by Trump 2018; restoration attempted by Biden |
| Paris Climate Accord | Obama | 2015 | Executive agreement; withdrawn by Trump 2017; rejoined by Biden 2021; withdrawn by Trump 2025 |
| EO 13769 — Travel ban | Trump | 2017 | Restricted travel from majority-Muslim countries; upheld in *Trump v. Hawaii* 2018 |
| USMCA | Trump | 2020 | Congressional-executive agreement replacing NAFTA |

## Patterns in Modern Presidential Power Expansion

| Pattern | Mechanism |
|---|---|
| **Statutory delegations** | Congress delegates broad authority to executive (e.g., emergency powers, trade, agency rulemaking) |
| **National security expansion** | War + intelligence + counter-terrorism authority since WWII (Korea, Vietnam, post-9/11 AUMFs) |
| **Executive Office expansion** | EOP grew from ~50 (1939) to ~1,800 (modern); centralizes policy in White House |
| **Going public (rhetorical presidency)** | Presidents bypass Congress by mobilizing public opinion (Kernell *Going Public* 1986) |
| **Unilateralism via EOs + agreements** | When Congress is gridlocked, presidents act unilaterally (Obama, Trump, Biden, Trump 2025) |
| **Polarized confirmation politics** | SCOTUS + judicial nominations increasingly party-line (post-Bork 1987) |

> 🔑 Key takeaway: The modern presidency since FDR has expanded through statutory delegations, national security authority, EOP growth, public persuasion, and unilateral action: but remains checked by impeachment, judicial review, congressional override, advice and consent, and election outcomes.
      `
    },
    {
      id: 'govpres3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Modern Presidential Power & Cases** 🎯`,
      exercise: {
        questions: [
          {
            question: "In 1987 the Senate rejected Robert Bork's Supreme Court nomination 42-58, and in 1989 it rejected John Tower's nomination as Secretary of Defense. Which concept do these CED illustrative examples best show?",
            options: [
              "Senate confirmation is a check on the President's appointment power that can produce conflict between the branches",
              "The Senate may remove Cabinet officers and federal judges at any time by a simple majority vote",
              "Presidents need House approval as well as Senate approval for their most important appointments",
              "Judicial review lets the Supreme Court veto any nominee it considers unqualified"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.5.A.1: Senate confirmation is an important check on appointment powers, but there can be conflict based on who the President chooses — for Cabinet members, ambassadors, and federal judges. Bork and Tower are CED illustrative failed appointments. The Senate cannot remove officials by simple vote (removal requires impeachment and a 2/3 conviction), the House has no confirmation role, and courts do not review nominations.'
          },
          {
            question: "Which best illustrates the difference between treaties and executive agreements in modern American foreign policy?",
            options: [
              "Presidents now make far more executive agreements than treaties to avoid the Senate's two-thirds ratification vote",
              "Presidents now make far more treaties than executive agreements, because executive agreements need both the House and Senate",
              "Presidents now submit every executive agreement to the Senate, which must approve each one by a two-thirds vote before it takes effect",
              "Executive agreements and treaties are legally identical, and both must win ratification by a majority of the House of Representatives"
            ],
            correctAnswer: 0,
            explanation: 'Modern ~10:1 executive agreements:treaties ratio because executive agreements bypass Senate 2/3 (67) — increasingly hard. Examples: (1) NAFTA 1993 = congressional-executive agreement (majority both chambers) — 2/3 Senate unattainable; (2) JCPOA Iran 2015 = executive agreement — avoided Senate Republicans; Trump rescinded 2018 (binds only signing admin); (3) Paris Climate 2015 → Trump out 2017 → Biden in 2021 → Trump out 2025 oscillation. DRAWBACK = POLICY INSTABILITY (treaties require formal abrogation, historically stable).'
          }
        ]
      }
    },
    {
      id: 'govpres3-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — major presidencies + cases**`,
      exercise: {
        questions: [
          {
            prompt: "Year the Senate rejected Robert Bork's Supreme Court nomination, a CED illustrative failed appointment.",
            answer: '1987',
            acceptableAnswers: ['1987'],
            hint: 'Reagan\'s second term; vote was 42-58.'
          }
        ]
      }
    },
    {
      id: 'govpres3-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Modern Presidential Power**`,
      exercise: {
        questions: [
          {
            question: "AP scenario: 'Following a major terrorist attack, Congress passes an Authorization for the Use of Military Force (AUMF) granting the President broad authority to use military force against those responsible. The AUMF remains in force for over 20 years and is used by 4 successive administrations to justify military operations in dozens of countries.' What does this illustrate about modern presidential war power?",
              options: [
                "Broad congressional authorizations let presidents wage long military campaigns without a formal declaration of war",
                "Congress's war powers grow stronger over time, since each new administration must return to Congress to renew the 2001 AUMF",
                "The War Powers Resolution voids any broad military authorization of force lasting longer than 60 days",
                "Only a formal declaration of war lets presidents use force abroad, and the AUMF legally counted as one"
              ],
              correctAnswer: 0,
              explanation: '2001 AUMF (Sept 14, 3 days after 9/11) — "those nations, organizations, or persons" responsible for 9/11. Used by Bush (Afghanistan, al-Qaeda), Obama (drone strikes Pakistan/Yemen/Somalia, Libya 2011), Trump (Syria, ISIS), Biden (Afghanistan withdrawal 2021, ISIS) — ~20 countries, 20+ years. Illustrates: (1) MASSIVE EXEC WAR POWER EXPANSION via OPEN-ENDED authorization (no geographic/temporal/target limits); (2) CONGRESSIONAL ABDICATION (no declaration since WWII; no revision despite proposals); (3) WAR POWERS RESOLUTION 1973 IRRELEVANT (withdrawal requirement doesn\'t apply to authorized ops); (4) CED illustrative conflicts (Iraq, Libya, Syria) show the continuing tension between the commander-in-chief role and Congress\'s war power.'
          }
        ]
      }
    }
  ]
}
