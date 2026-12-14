export const govVotingElectionsPart7Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin7-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield concepts (suffrage amendments + VRA + turnout patterns + voting models + Electoral College + campaign finance + gerrymandering + realignment) |
| AP foundational documents table (the 13 required documents) |
| Required SCOTUS cases (the 14) + other election cases (not required) |
| SCAR template (State a claim + Cite evidence + Apply it + Respond to an opposing view) for FRQ writing |
| Sprint terms (50+ key vocab + concepts + dates + people for rapid review) |

> 🔑 Key idea: This review pulls the unit together around what the exam tests most. Know the suffrage amendments (15th, 19th, 23rd, 24th, 26th) and how the Voting Rights Act of 1965 enforced the 15th. Know who votes (turnout rises with age, education and income) and the four CED models of how people vote: rational choice, retrospective, prospective and straight-ticket. Know how the Electoral College works (538 electors, 270 to win, winner-take-all in 48 states) and why it can split from the popular vote. Know the campaign finance sequence from FECA to Buckley, BCRA, Citizens United and SpeechNow, and the court rules on gerrymandering. Then practice using the 13 required documents and the election-related required cases (Baker v. Carr, Shaw v. Reno, Citizens United) in a SCAR argument: State a claim, Cite evidence, Apply it, Respond to an opposing view.
      `
    },
    {
      id: 'govvotin7-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: models of voting behavior**`,
      exercise: {
        questions: [
          {
            question: "According to the overview, which model of voting behavior describes a voter who supports every candidate of one party on the ballot?",
            options: [
                "Retrospective voting",
                "Prospective voting",
                "Rational-choice voting",
                "Straight-ticket voting"
            ],
            correctAnswer: 3,
            explanation: "Among the overview's four models (EK 5.1.B.1), STRAIGHT-TICKET means voting for all of one party's candidates. Retrospective voting judges the party in power by the recent past, prospective voting is based on predictions of future performance, and rational choice means voting for one's perceived best interest."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content',
      type: 'text' as const,
      content: `
## High-Yield AP Concepts

### Suffrage Amendments

| Amendment | Year | Provision |
|---|---|---|
| **15th** | 1870 | Race-based voting denial banned (Reconstruction; suspended 1877-1965) |
| **19th** | 1920 | Sex-based voting denial banned (Seneca Falls 1848 → 72 years) |
| **23rd** | 1961 | DC residents vote in presidential elections (3 EV) |
| **24th** | 1964 | Poll taxes banned in federal elections |
| **26th** | 1971 | Voting age lowered to 18 (Vietnam-era; fastest amendment ratification) |

### Voting Rights Act 1965 + Aftermath

- **VRA 1965** — signed by LBJ Aug 6 1965 after Selma Bloody Sunday + LBJ "We Shall Overcome" speech
- **SECTION 2** — bans VOTE DILUTION nationwide (permanent provision)
- **SECTION 5** — required PRECLEARANCE for jurisdictions with HISTORY OF DISCRIMINATION
- **SECTION 4(b)** — coverage formula identifying covered jurisdictions
- **REAUTHORIZED** 1970 + 1975 + 1982 (Reagan; results test) + 2006 (Bush 25 years)
- **IMPACT** — Black voter registration in MS rose 6.7% (1964) → 59.8% (1967); transformed Southern politics
- **STATE VOTING LAWS** — voter ID, registration rules, polling hours and early/mail voting still vary by state (EK 5.2.A.2)

### Voter Turnout Patterns

| Election Type | Typical Turnout |
|---|---|
| **Presidential** | ~60-67% (~60% 2016; ~67% 2020; ~64% 2024, VEP) |
| **Midterm** | ~40-50% (50% 2018; 47% 2022) |
| **Local** | ~15-25% |
| **Off-year** | ~5-15% |

### Demographic Turnout Patterns

| Demographic | Pattern |
|---|---|
| **Age** | LOW for 18-29 (~50%); HIGH for 65+ (~75%); ~25 pt gap |
| **Education** | LOW for HS or less; HIGH for college graduates (~75% vs ~50%); ~25 pt gap |
| **Income** | LOW for under \\$30K; HIGH for over \\$100K (~80% vs ~50%); ~30 pt gap |
| **Race** | HIGHEST White (~70%); BLACK (~63%); LOWEST Hispanic + Asian (~50%) |
| **Gender** | WOMEN slightly HIGHER (~3 pt gap; women have voted at higher rates than men since 1980) |

### Voting Models

| Model (EK 5.1.B.1) | What the voter does | Example |
|---|---|---|
| **RATIONAL CHOICE** | Votes for what they see as their own best interest | Downs (1957); a business owner backs the tax cut that helps their firm |
| **RETROSPECTIVE** | Judges the party in power by its recent record | "It's the economy, stupid" (1992) |
| **PROSPECTIVE** | Votes on predictions of future performance | Backing the candidate whose plan they expect to work |
| **STRAIGHT-TICKET** | Votes for all of one party's candidates | Closely tied to party identification |

### Electoral College

- **538 ELECTORAL VOTES** = 435 House + 100 Senate + 3 DC (per 23rd Amendment 1961)
- **270 TO WIN**
- **WINNER-TAKE-ALL** in 48 states + DC
- **DISTRICT METHOD** in Maine + Nebraska (2 statewide + 1 per congressional district)
- **5 POPULAR VOTE LOSSES** — 1824 Adams + 1876 Hayes + 1888 Harrison + 2000 Bush + 2016 Trump
- **2024** — Trump won popular vote +1.5% AND EC 312-226 (no mismatch)
- **FAITHLESS ELECTORS** — states may require electors to vote for the state's popular-vote winner
      `
    },
    {
      id: 'govvotin7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year the 24th Amendment banned poll taxes in federal elections.",
            answer: '1964',
            acceptableAnswers: ['1964'],
            hint: 'Same year as the Civil Rights Act; poll taxes were a structural barrier to voting (EK 5.1.A.1.v).'
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-2',
      type: 'text' as const,
      content: `
### Campaign Finance

| Era | Key Law/Case | Impact |
|---|---|---|
| **Tillman 1907** | Banned corporate contributions | Rarely enforced |
| **FECA 1971** | Federal Election Campaign Act + 1974 amendments | FEC + disclosure + limits + public financing (post-Watergate) |
| **Buckley v. Valeo 1976** | "Money = speech" | Upheld contribution limits; struck spending limits + independent expenditures |
| **BCRA 2002** | McCain-Feingold | Banned soft money to national parties; limited corporate/union electioneering ads |
| **Citizens United v. FEC 2010** | Corporate 1st Am rights | Reversed Austin 1990; corporate independent expenditures |
| **SpeechNow v. FEC 2010** | DC Circuit | Created Super PACs |
| **McCutcheon v. FEC 2014** | Roberts | Struck aggregate individual limits |

- **2024 SPENDING**: about \\$16B for the whole federal cycle (OpenSecrets estimate); Harris and her committees about \\$1.5B; Trump about \\$1.2B; Musk gave more than \\$250M to groups backing Trump
- **TOP DONORS**: the top 0.01% of donors supply a large share (estimates range from about 25% to 40%) of disclosed political money
- **DARK MONEY** via 501(c)(4)s

### Gerrymandering

- **ELBRIDGE GERRY 1812** — Massachusetts governor; salamander-shaped district named "gerrymander"
- **PACKING** — concentrating opposition voters into few districts
- **CRACKING** — splitting opposition voters across multiple districts
- **SHAW v. RENO (1993)** — race CANNOT be PREDOMINANT redistricting factor
- **RUCHO v. COMMON CAUSE (2019)** — partisan gerrymandering NON-JUSTICIABLE in federal court

      `
    },
    {
      id: 'govvotin7-content-realign',
      type: 'text' as const,
      content: `
### Realignment Theory

- **V.O. KEY 1955** — A Theory of Critical Elections — sharp + lasting realignments
- **WALTER DEAN BURNHAM 1970** — Critical Elections + the Mainsprings of American Politics
- **DAVID MAYHEW 2002** — Electoral Realignments — A Critique — argued realignments overstated; gradual change more typical
- **MATTHEW LEVENDUSKY 2009** — The Partisan Sort — gradual sorting since 1970s
- **MARTIN WATTENBERG 1996** — The Decline of American Political Parties — DEALIGNMENT thesis

### Major Realigning Elections

| Year | Winner | Key Outcome |
|---|---|---|
| **1800** | Jefferson | Democratic-Republicans defeated Federalists |
| **1828** | Jackson | Democrats founded; mass party era began |
| **1860** | Lincoln | Republicans replaced Whigs; Civil War coalition |
| **1896** | McKinley | GOP ascendancy + industrial vs agrarian |
| **1932** | FDR | New Deal coalition; Democratic dominance 1932-1968 |
| **1968** | Nixon | Sun Belt/Southern Strategy; GOP coalition shift |
| **2024?** | Trump | Working-class multiracial coalition? Or cyclical? |

### 2024 Election Detail

- **RESULT**: Trump won the Electoral College 312-226 and the popular vote by about 1.5 points (49.8% to 48.3%), the first Republican popular-vote win since 2004
- **NON-CONSECUTIVE TERMS**: the first since Grover Cleveland (1884 and 1892)
- **OLDEST PRESIDENT** ever inaugurated (78)
- **COALITION SHIFTS** (exit polls, approximate): Latino voters about 46% Trump (Latino men about 54%); Black men about 21%; Asian voters about 40%; young men about evenly split after favoring Biden in 2020
- **DIPLOMA DIVIDE** widened: White college graduates Harris 53-45; White non-college Trump 66-32
- **GENDER GAP**: women Harris by about 8; men Trump by about 12
- **RETROSPECTIVE VOTING**: voters rated the economy and inflation as top issues and moved against the party in power
      `
    },
    {
      id: 'govvotin7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each REQUIRED voting-related SCOTUS case to its KEY HOLDING.**`,
      exercise: {
        dropdowns: [
          {
            label: "CITIZENS UNITED v. FEC (2010) — _______:",
            options: ['Established justiciability of redistricting; "one person one vote" framework via Equal Protection Clause', 'Held a district drawn only on the basis of race is subject to an equal protection challenge', 'Held political spending by corporations and unions is protected speech under the First Amendment', 'Created Super PACs (DC Circuit); held individuals can give unlimited contributions to independent expenditure-only PACs', 'Held partisan gerrymandering non-justiciable in federal court; political question']
          }
        ],
        correctAnswers: ['Held political spending by corporations and unions is protected speech under the First Amendment'],
        hint1: 'CITIZENS UNITED v. FEC (2010) — 5-4 Kennedy; struck BCRA limits on corporate and union independent expenditures (EK 5.11.A.1.ii).'
      }
    },
    {
      id: 'govvotin7-content-3',
      type: 'text' as const,
      content: `
## AP Foundational Documents Table (the 13 required)

| Document | Year | Author | Key Voting/Elections Connection |
|---|---|---|---|
| **Declaration of Independence** | 1776 | Jefferson | Consent of governed; right to alter/abolish |
| **The Wealth of Nations** (core principles) | 1776 | Adam Smith | Free enterprise, a core value that shapes economic issue voting (EK 4.1.A.1) |
| **Articles of Confederation** | 1781 | Continental Congress | Weak central; states equal; informed federalism design |
| **Constitution** (incl. Bill of Rights + amendments) | 1787 | Convention | Articles I + II election structures; 1st Am speech + assembly + petition; suffrage amendments |
| **Federalist 10** | 1787 | Madison | Extended republic + factions + representation refining |
| **Brutus 1** | 1787 | Yates? | Anti-Federalist; extended republic dangerous |
| **Federalist 39** | 1788 | Madison | Mixed national + federal features: for example, the House chosen by the people and the Senate originally by state legislatures |
| **Federalist 51** | 1788 | Madison | Separation of powers + checks + balances |
| **Federalist 70** | 1788 | Hamilton | Energetic executive; unitary president |
| **Federalist 78** | 1788 | Hamilton | Judicial independence; counter-majoritarian |
| **Emancipation Proclamation** | 1863 | Lincoln | Step toward the 13th, 14th and 15th Amendments and Black citizenship and suffrage |
| **Gettysburg Address** | 1863 | Lincoln | "Government of the people, by the people, for the people": popular sovereignty and equality |
| **MLK Letter from Birmingham Jail** | 1963 | King | Civil disobedience for civil + voting rights |

Federalist Nos. 49, 52, 57, 68 and 71 are useful background (68 defends the Electoral College) but are NOT on the required list.
      `
    },
    {
      id: 'govvotin7-content-4',
      type: 'text' as const,
      content: `
## Required SCOTUS Cases (14 College Board) + Other Election Cases

### 14 Required Cases (College Board)

| Case | Year | Topic |
|---|---|---|
| **Marbury v. Madison** | 1803 | Judicial review |
| **McCulloch v. Maryland** | 1819 | National supremacy + necessary + proper |
| **Schenck v. US** | 1919 | Free speech + clear and present danger |
| **Brown v. Board** | 1954 | Equal protection + desegregation |
| **Baker v. Carr** | 1962 | Justiciability of redistricting; "one person one vote" framework |
| **Engel v. Vitale** | 1962 | Establishment clause + school prayer |
| **Gideon v. Wainwright** | 1963 | Right to counsel in state felony trials |
| **Tinker v. Des Moines** | 1969 | Free speech + students |
| **NYT v. US** | 1971 | Free press + prior restraint |
| **Wisconsin v. Yoder** | 1972 | Free exercise + compulsory schooling |
| **Shaw v. Reno** | 1993 | Racial gerrymandering |
| **US v. Lopez** | 1995 | Commerce Clause limits |
| **McDonald v. Chicago** | 2010 | 2nd Amendment incorporation |
| **Citizens United v. FEC** | 2010 | Campaign finance + corporate speech |

### Other Election Cases (not required)

| Case | Year | Topic |
|---|---|---|
| **Reynolds v. Sims** | 1964 | "One person one vote" applied to state legislatures |
| **Buckley v. Valeo** | 1976 | Campaign finance; "money = speech"; struck spending limits |
| **McConnell v. FEC** | 2003 | Upheld most BCRA provisions |
| **SpeechNow v. FEC** | 2010 (DC Cir) | Created Super PACs |
| **McCutcheon v. FEC** | 2014 | Struck aggregate individual contribution limits |
| **Rucho v. Common Cause** | 2019 | Partisan gerrymandering non-justiciable in federal court |
      `
    },
    {
      id: 'govvotin7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Required case (1993) holding that a congressional district drawn so irregularly that only race can explain it may be challenged under the Equal Protection Clause.",
            answer: 'Shaw v. Reno',
            acceptableAnswers: ['Shaw v. Reno', 'Shaw v Reno', 'Shaw', 'shaw v. reno', 'shaw v reno'],
            hint: 'North Carolina\'s 12th District after the 1990 census (EK 3.12.A.1.iv).'
          }
        ]
      }
    },
    {
      id: 'govvotin7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each REQUIRED voting-related SCOTUS case to its KEY HOLDING.**`,
      exercise: {
        dropdowns: [
          {
            label: "BAKER v. CARR (1962) — _______:",
            options: ['Established justiciability of redistricting; "one person one vote" framework via Equal Protection Clause', 'Held a district drawn only on the basis of race is subject to an equal protection challenge', 'Held political spending by corporations and unions is protected speech under the First Amendment', 'Created Super PACs (DC Circuit); held individuals can give unlimited contributions to independent expenditure-only PACs', 'Held partisan gerrymandering non-justiciable in federal court; political question']
          },
          {
            label: "SHAW v. RENO (1993) — _______:",
            options: ['Established justiciability of redistricting; "one person one vote" framework via Equal Protection Clause', 'Held a district drawn only on the basis of race is subject to an equal protection challenge', 'Held political spending by corporations and unions is protected speech under the First Amendment', 'Created Super PACs (DC Circuit); held individuals can give unlimited contributions to independent expenditure-only PACs', 'Held partisan gerrymandering non-justiciable in federal court; political question']
          }
        ],
        correctAnswers: ['Established justiciability of redistricting; "one person one vote" framework via Equal Protection Clause', 'Held a district drawn only on the basis of race is subject to an equal protection challenge'],
        hint1: 'BAKER v. CARR (1962) — Tennessee had not redrawn districts since 1901; the Court held malapportionment claims are not political questions, leading to Reynolds v. Sims (1964) "one person, one vote" (EK 2.3.A.2).',
        hint2: 'SHAW v. RENO (1993) — North Carolina\'s snake-like 12th District; race-based districting limited (EK 3.12.A.1.iv).'
      }
    },
    {
      id: 'govvotin7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the ROLE of the SUPREME COURT in shaping VOTING RIGHTS through THREE SPECIFIC CASES. Apply the SCAR FRAMEWORK + connect to FOUNDATIONAL DOCUMENTS + provide HISTORICAL CONTEXT.",
            options: [
              "Trace Baker v. Carr opening redistricting to the courts, Shaw v. Reno allowing challenges to race-based districts and Citizens United protecting election spending, tied to the 14th and 1st Amendments.",
              "Explain that Baker v. Carr closed redistricting to courts, Shaw v. Reno required race-based districts and Citizens United banned super PACs, tied to the Articles of Confederation.",
              "List Marbury, McCulloch and Gibbons as the three voting rights cases, and connect them to the 19th Amendment without explaining any of their holdings.",
              "Describe one case in depth, Bush v. Gore, and argue that the Supreme Court has never shaped voting rights apart from that single decision.",
            ],
            correctAnswer: 0,
            explanation: "Using SCAR: STATE that the Court has shaped elections by opening redistricting to review, limiting race-based districts and protecting campaign spending. CITE three required cases: Baker v. Carr (1962) made redistricting justiciable, leading to one person, one vote; Shaw v. Reno (1993) let voters challenge districts explainable only by race under the Equal Protection Clause; Citizens United v. FEC (2010) protected corporate and union spending under the First Amendment. APPLY each to how votes become representation or how campaigns are funded. RESPOND to critics who say the rulings hurt minority representation or political equality. The other options misstate holdings or use non-election cases."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-5',
      type: 'text' as const,
      content: `
## SCAR Template for FRQ Writing

Use SCAR for ALL FRQs (Free Response Questions):

| Letter | Stands For | Description |
|---|---|---|
| **S** | STATE a claim | A defensible claim that directly answers the prompt |
| **C** | CITE evidence | Specific evidence: a required document or case, data, amendments, laws |
| **A** | APPLY the evidence | Explain how and why the evidence supports the claim (your reasoning) |
| **R** | RESPOND to an opposing view | Refute, concede or rebut an alternative perspective |

### Example Application

**Q:** Explain how the Voting Rights Act of 1965 affected voter participation in the South.

**S (State)**: VRA 1965 dramatically INCREASED Black voter participation in the South by banning literacy tests + creating federal preclearance.

**C (Cite)**: Signed by LBJ Aug 6 1965 after Selma Bloody Sunday March 7 1965; Section 5 required preclearance for jurisdictions with history of discrimination; Section 4(b) coverage formula identified covered jurisdictions; reauthorized 1970 + 1975 + 1982 + 2006.

**A (Apply)**: Federal preclearance prevented states from implementing new discriminatory laws + literacy tests/poll taxes (24th Am 1964) + grandfather clauses (Guinn 1915) + white primaries (Smith v. Allwright 1944) had previously blocked Black voting; impact: Black voter registration in MS rose 6.7% (1964) → 59.8% (1967); transformed Southern politics + created majority-minority districts.

**R (Respond)**: A critic could argue that participation gaps remain because states still control many election rules (voter ID, registration, polling hours, early and mail voting). The response: those debates are real (EK 5.2.A.1-2), but they do not erase the VRA's effect, since the jump in Southern Black registration after 1965 came from federal enforcement of the 15th Amendment.
      `
    },
    {
      id: 'govvotin7-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "SCAR framework for AP FRQ writing: S = STATE a claim; C = ___ evidence; A = APPLY the evidence; R = RESPOND to an opposing view.",
            answer: 'cite',
            acceptableAnswers: ['cite', 'Cite', 'CITE', 'cite evidence', 'CITE EVIDENCE'],
            hint: 'The C step means naming specific evidence, such as a required document or case, before explaining how it supports your claim.'
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-6',
      type: 'text' as const,
      content: `
## Sprint Terms for Rapid Review

**Suffrage**: 15th Am 1870; 19th Am 1920; 23rd Am 1961; 24th Am 1964; 26th Am 1971; Seneca Falls 1848; NAWSA Catt; NWP Paul; Selma Bloody Sunday March 7 1965; LBJ "We Shall Overcome" March 15 1965

**VRA + Voting Rights**: VRA 1965; Section 2 vote dilution; Section 5 preclearance; Section 4(b) coverage formula; reauthorizations 1970/75/82/2006; Smith v. Allwright 1944; Guinn v. US 1915; state voter ID + registration laws; Motor Voter Act 1993; HAVA 2002

**Voting Models** (EK 5.1.B.1): rational choice; retrospective; prospective; straight-ticket

**Electoral College**: 538 EV; 270 to win; winner-take-all; ME + NE district; 1824 Adams + 1876 Hayes + 1888 Harrison + 2000 Bush + 2016 Trump popular losses; faithless electors

**Campaign Finance**: Tillman 1907; FECA 1971 + 1974; Buckley v. Valeo 1976 "money = speech"; BCRA 2002 McCain-Feingold; McConnell v. FEC 2003; Wisconsin Right to Life 2007; Citizens United v. FEC 2010 5-4 Kennedy; SpeechNow v. FEC 2010 Super PACs; McCutcheon v. FEC 2014 aggregate limits; 501(c)(4) dark money; ~\\$16B 2024 cycle

**Gerrymandering**: Elbridge Gerry 1812; packing; cracking; Shaw v. Reno 1993; Rucho v. Common Cause 2019 partisan non-justiciable; Baker v. Carr 1962; Reynolds v. Sims 1964

**Realignment**: V.O. Key 1955 critical elections; Walter Dean Burnham 1970; David Mayhew 2002 critique; Matthew Levendusky 2009 sorting; Martin Wattenberg 1996 dealignment; 1800 Jefferson; 1828 Jackson; 1860 Lincoln; 1896 McKinley; 1932 FDR New Deal; 1968 Nixon; 2024 Trump?

**2024 Election**: Biden withdrawal July 21; Harris nominated; Trump EC 312-226 + popular +1.5%; all 7 swing states; first non-consecutive terms since Cleveland; Latino 46% Trump; young men about even; diploma divide; retrospective voting on inflation
      `
    },
    {
      id: 'govvotin7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which is the CORRECT structure of the ELECTORAL COLLEGE per CONSTITUTION ARTICLE II + 12TH AMENDMENT 1804 + 23RD AMENDMENT 1961?",
            options: [
              "538 electors from 435 House seats, 100 senators and 3 for DC, with 270 needed to win",
              "535 electors from 435 House seats and 100 senators, with DC excluded and 268 needed to win",
              "538 electors from 435 House seats, 100 senators and 3 for Puerto Rico, with 269 needed to win",
              "538 electors split equally among the 50 states and DC, with a two-thirds majority needed to win",
            ],
            correctAnswer: 0,
            explanation: "Article II gives each state electors equal to its House seats plus its two senators (435 + 100), and the 23rd Amendment (1961) adds 3 for DC, for 538. A majority, 270, wins; if no one reaches it, the House chooses. Electors meet on the first Tuesday after the second Wednesday in December (December 17, 2024), and Congress counts the votes on January 6. Omitting DC gives 535, Puerto Rico has no electors, and the Constitution requires a majority, not two-thirds or equal shares by state."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-7',
      type: 'text' as const,
      content: `
**Polarization**: 1960 ~75% party loyalty → 2024 ~95%; ticket-splitting RARE; nationalization; negative partisanship (Abramowitz); Levendusky 2009 sorting; Mason 2018 Uncivil Agreement

**Historical Cases**: Smith v. Allwright 1944 white primaries; Guinn v. US 1915 grandfather clauses; Harper v. Virginia BoE 1966 state poll taxes; Oregon v. Mitchell 1970 voting age federal/state

**Foundational Documents** (all 13 required): Declaration of Independence 1776; Articles of Confederation 1781; Constitution 1787; Federalist 10 Madison factions + extended republic; Federalist 39 Madison national + federal; Federalist 51 Madison checks; Federalist 70 Hamilton energetic executive; Federalist 78 Hamilton judicial independence; Brutus 1 Anti-Federalist; Wealth of Nations 1776 free enterprise; Emancipation Proclamation 1863; Gettysburg Address 1863; MLK Letter from Birmingham Jail 1963

> 🔑 Key takeaway: High scores on this unit come from linking facts to concepts. Suffrage expanded through amendments and federal law, but states still run elections, so access remains contested. Turnout gaps by age, education and income shape whose voices are heard. Voters weigh their interests, the incumbent's record and future promises, and most vote a straight party ticket. The Electoral College rewards winning states rather than national vote totals, which focuses campaigns on swing states. Campaign finance law treats spending as protected speech while limiting direct contributions, which is why super PACs have grown. Courts police racial gerrymanders (Shaw v. Reno) but leave partisan ones to states and Congress (Rucho). In an FRQ, use SCAR: State a defensible claim, Cite specific evidence, Apply it to explain why it supports the claim, and Respond to an opposing view.
      `
    }
  ]
}
