export const govVotingElectionsPart1Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin1-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 1 of 7 — Core Concepts**

---

| Section |
|---|
| Suffrage expansion (15th + 19th + 23rd + 24th + 26th Amendments + VRA 1965 + reauthorizations) |
| Voter turnout patterns (~60-67% presidential + ~40% midterm + 25% local; demographic patterns by age + education + income + race + gender + region) |
| Models of voting behavior (rational choice, retrospective, prospective, straight-ticket) |
| Election types (general + primary — open/closed/blanket + caucus + runoff + recall + initiative + referendum) |
| Electoral College (538 electors = 435 House + 100 Senate + 3 DC; winner-take-all 48 states + Maine/Nebraska district; 270 to win; faithless electors) |

> 🔑 Key idea: Elections are how public opinion is turned into decisions about who governs. Three questions run through this part. Who can vote? The electorate grew through amendments (the 15th, 1870, barred denying the vote by race; the 19th, 1920, by sex; the 24th, 1964, banned poll taxes in federal elections; the 26th, 1971, set the voting age at 18) and through the Voting Rights Act of 1965, while state rules on ID, registration and early or mail voting still shape access. Who actually votes? Turnout is higher in presidential years than in midterms and rises with education, age and income. How do people decide? The CED names four models: rational choice, retrospective, prospective and straight-ticket voting. Finally, the Electoral College turns state results into a winner, which is why the national popular-vote winner has lost five times.
      `
    },
    {
      id: 'govvotin1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: suffrage amendments**`,
      exercise: {
        questions: [
          {
            question: "A state charges citizens a fee before they may vote in a federal election. Which amendment from the overview does this violate?",
            options: [
                "The 15th Amendment",
                "The 24th Amendment",
                "The 19th Amendment",
                "The 26th Amendment"
            ],
            correctAnswer: 1,
            explanation: "The overview lists the 24th Amendment (1964) as banning the poll tax. The 15th (1870) bars denying the vote on account of race, the 19th (1920) on account of sex, and the 26th (1971) sets the voting age at 18."
          }
        ]
      }
    },
    {
      id: 'govvotin1-content',
      type: 'text' as const,
      content: `
## Suffrage Expansion

The American electorate has expanded dramatically over 235 years through CONSTITUTIONAL AMENDMENTS + LEGISLATION + COURT DECISIONS — but expansion has been UNEVEN + REVERSIBLE.

### Original Constitution (1787)

- **NO NATIONAL VOTING STANDARD** — states set qualifications (Article I §2: House electors must have qualifications "requisite for Electors of the most numerous Branch of the State Legislature")
- **STATE PRACTICE** — most states required WHITE + MALE + PROPERTY-OWNING + ADULT (21+); some New England/mid-Atlantic states allowed free Black men (NY required higher property qualification for Black voters); some allowed property-owning widows briefly
- **NJ 1776-1807** — only state allowing women to vote (allowed "all inhabitants" worth £50; rescinded 1807 due to alleged fraud)
- **PROPERTY QUALIFICATIONS DROPPED** — gradually eliminated 1790s-1850s; complete by Civil War (Jacksonian democracy)
- **POPULATION** — fewer than 100,000 voters in 1789 election; only ~6% of adult population

### Suffrage Expansion Amendments

| Amendment | Year | Expansion |
|---|---|---|
| **15th Amendment** | 1870 | Vote cannot be denied based on RACE, COLOR, or PREVIOUS CONDITION OF SERVITUDE; Reconstruction-era; effectively suspended 1877-1965 by Jim Crow (poll taxes + literacy tests + grandfather clauses + white primaries + violence) |
| **17th Amendment** | 1913 | DIRECT ELECTION OF SENATORS (replaced state legislature selection); Progressive Era democratization |
| **19th Amendment** | 1920 | Vote cannot be denied based on SEX; women's suffrage; ratified after 72-year campaign Seneca Falls 1848 → Susan B. Anthony + Elizabeth Cady Stanton + Carrie Chapman Catt + Alice Paul + NAWSA + NWP |
| **23rd Amendment** | 1961 | DC residents vote in PRESIDENTIAL ELECTIONS (3 electoral votes — minimum of any state); DC still has no voting representation in Congress |
| **24th Amendment** | 1964 | POLL TAXES PROHIBITED in federal elections; Harper v. Virginia Board of Elections 1966 extended ban to state elections via 14th Amendment Equal Protection |
| **26th Amendment** | 1971 | Vote cannot be denied based on AGE for those 18+; Vietnam War context ("old enough to fight, old enough to vote"); fastest amendment process in US history (3 months 8 days); expanded electorate by ~11M young voters |
      `
    },
    {
      id: 'govvotin1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each VOTING-EXPANSION AMENDMENT to its EXPANSION + DATE.**`,
      exercise: {
        dropdowns: [
          {
            label: "19th AMENDMENT — vote cannot be denied based on SEX: ___",
            options: ['1870 (Reconstruction Era; effectively suspended 1877-1965 by Jim Crow)', '1920 (women\'s suffrage; ratified after 72-year campaign Seneca Falls 1848)', '1971 (lowered voting age to 18 during Vietnam War; fastest amendment ever)', '1964 (banned poll taxes in federal elections; extended to states by Harper 1966)', '1961 (DC residents vote in presidential elections; 3 electoral votes)']
          },
          {
            label: "26th AMENDMENT — vote cannot be denied based on AGE for those 18+: ___",
            options: ['1870 (Reconstruction Era; effectively suspended 1877-1965 by Jim Crow)', '1920 (women\'s suffrage; ratified after 72-year campaign Seneca Falls 1848)', '1971 (lowered voting age to 18 during Vietnam War; fastest amendment ever)', '1964 (banned poll taxes in federal elections; extended to states by Harper 1966)', '1961 (DC residents vote in presidential elections; 3 electoral votes)']
          }
        ],
        correctAnswers: ['1920 (women\'s suffrage; ratified after 72-year campaign Seneca Falls 1848)', '1971 (lowered voting age to 18 during Vietnam War; fastest amendment ever)'],
        hint1: '19th AMENDMENT (1920) — women\'s suffrage; "the right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of sex"; ratified Aug 18 1920 (Tennessee was 36th state — Harry Burn changed his vote based on his mother\'s letter); culmination of 72-year campaign starting Seneca Falls Convention 1848 (Stanton + Mott Declaration of Sentiments); leaders Susan B. Anthony + Elizabeth Cady Stanton + Carrie Chapman Catt + Alice Paul; NAWSA (mainstream) + NWP (militant).',
        hint2: '26th AMENDMENT (1971) — lowered voting age from 21 to 18; passed during Vietnam War ("old enough to fight, old enough to vote"); FASTEST amendment process in US history (3 months 8 days from Congress passage to ratification); expanded electorate by ~11M young voters; followed Oregon v. Mitchell 1970 SCOTUS decision that Congress could lower voting age for federal but not state elections (would have created chaos); turnout for 18-29 group has historically been LOWEST.'
      }
    },
    {
      id: 'govvotin1-content-2',
      type: 'text' as const,
      content: `
### Voting Rights Act of 1965 (VRA)

THE most important VOTING RIGHTS LAW in US history; signed by LBJ Aug 6 1965 after Selma Bloody Sunday (March 7 1965) + LBJ's "We Shall Overcome" speech (March 15 1965).

- **SECTION 2** — bans VOTE DILUTION nationwide; permanent provision; basis for challenges to election rules and district lines that dilute minority votes
- **SECTION 5 (PRECLEARANCE)** — required jurisdictions with HISTORY OF DISCRIMINATION (most of South + parts of NY/CA/NH/MI/SD/AK) to get federal approval before changing voting laws; covered by SECTION 4(b) FORMULA
- **SECTION 4(b) (COVERAGE FORMULA)** — identified covered jurisdictions based on 1964/1968/1972 voting practices + low turnout
- **REAUTHORIZATIONS** — 1970, 1975, 1982 (Reagan signed; banned VOTE DILUTION practices intentionally OR by RESULT/EFFECT), 2006 (Bush signed 25-year extension)
- **IMPACT** — Black voter registration in MS rose 6.7% (1964) → 59.8% (1967); transformed Southern politics; created MAJORITY-MINORITY DISTRICTS

### State Voting Laws (EK 5.2.A.2)

- **VOTER ID LAWS**: about 36 states request or require ID at the polls (NCSL, 2024); some require photo ID (for example Georgia, Indiana and Tennessee), while others accept non-photo ID
- **VOTER REGISTRATION REQUIREMENTS** — registering in person, online or AUTOMATICALLY (about two dozen states plus DC, as of 2024); same-day registration in some states; voter-roll purges
- **EARLY VOTING** — expanded in many states; restricted in others
- **MAIL + ABSENTEE VOTING** — exploded during 2020 COVID (~69% voted by mail or early, Census); some states later added limits (Georgia SB 202 2021), others expanded
- **POLLING HOURS + FUNDING** — hours polls are open and funding for polling places and workers vary by state and county
- **FELON DISENFRANCHISEMENT** — 4.6M Americans cannot vote due to felony conviction (2022 Sentencing Project); FL Amendment 4 2018 restored voting rights to ~1.4M felons (legislature limited via Senate Bill 7066 requiring all fines/fees paid)
- **ELECTION ADMINISTRATION**: many chief election officials (secretaries of state) are elected as party candidates, which draws scrutiny when results are disputed
      `
    },
    {
      id: 'govvotin1-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "1965 federal law that BANNED RACIAL DISCRIMINATION in voting + required PRECLEARANCE in covered jurisdictions; signed by LBJ after Selma Bloody Sunday.",
            answer: 'Voting Rights Act',
            acceptableAnswers: ['Voting Rights Act', 'VRA', 'voting rights act', 'Voting Rights Act of 1965', 'Voting Rights Act 1965', 'voting rights act of 1965'],
            hint: 'VOTING RIGHTS ACT 1965 — THE most important voting rights law in US history; signed by LBJ Aug 6 1965 after Selma Bloody Sunday March 7 1965 + LBJ "We Shall Overcome" speech March 15 1965; SECTION 2 bans vote dilution nationwide (permanent); SECTION 5 required preclearance in covered jurisdictions per SECTION 4(b) coverage formula; REAUTHORIZED 1970, 1975, 1982 (results test), 2006 (25 years).'
          }
        ]
      }
    },
    {
      id: 'govvotin1-content-3',
      type: 'text' as const,
      content: `
### Voter Turnout Patterns

| Election Type | Typical Turnout |
|---|---|
| **PRESIDENTIAL** | ~60-67% of eligible voters (66.6% in 2020, the highest since 1900; about 64% in 2024) |
| **MIDTERM CONGRESSIONAL** | ~40-50% (~50% 2018 highest midterm in a century; ~47% 2022) |
| **PRIMARY** | ~15-25% |
| **MUNICIPAL/LOCAL** | ~15-25% |
| **SPECIAL ELECTIONS** | Highly variable (5-30%) |

### Demographic Turnout Patterns

| Group | Pattern |
|---|---|
| **AGE** | Older vote MORE (65+ ~75% in 2020; 18-29 ~52%); 18-29 voters 47% in 2024 vs 50% 2020 |
| **EDUCATION** | College graduates vote MUCH MORE (~80%) than non-college (~55%) — strongest single predictor |
| **INCOME** | Higher income votes more (top quintile ~80%; bottom quintile ~50%) |
| **RACE/ETHNICITY** | White (~71%) > Black (~63%) > Hispanic (~54%) > Asian (~60%) in 2020 |
| **GENDER** | Women vote slightly more than men (~3-5 pt advantage, Census) |
| **MARITAL STATUS** | Married vote more than single |
| **PARTY ID + STRENGTH** | Strong partisans vote much more than weak partisans/independents |

### Why Don't Americans Vote?

- **REGISTRATION BARRIERS**: unlike many democracies where the government registers voters automatically, most US states require citizens to register themselves, some with deadlines up to 30 days before the election
- **TUESDAY VOTING** — 1845 law set first Tuesday after first Monday in November; not weekend (most other democracies vote Sunday) or holiday
- **ALIENATION** — distrust government/parties; "doesn't matter" (especially in safe states/districts)
- **APATHY** — too busy + don't care + don't follow politics
- **IGNORANCE** — don't know candidates/issues
- **STRUCTURAL** — gerrymandering makes most House districts uncompetitive; Electoral College makes most states irrelevant ("safe states")
- **PARADOX OF VOTING** — Downs 1957: rational individual benefit ≈ 0 (one vote rarely decisive); cost > benefit; vote anyway due to civic duty/expressive value
      `
    },
    {
      id: 'govvotin1-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each VOTING-EXPANSION AMENDMENT to its EXPANSION + DATE.**`,
      exercise: {
        dropdowns: [
          {
            label: "15th AMENDMENT — vote cannot be denied based on RACE/COLOR/PREVIOUS CONDITION OF SERVITUDE: ___",
            options: ['1870 (Reconstruction Era; effectively suspended 1877-1965 by Jim Crow)', '1920 (women\'s suffrage; ratified after 72-year campaign Seneca Falls 1848)', '1971 (lowered voting age to 18 during Vietnam War; fastest amendment ever)', '1964 (banned poll taxes in federal elections; extended to states by Harper 1966)', '1961 (DC residents vote in presidential elections; 3 electoral votes)']
          }
        ],
        correctAnswers: ['1870 (Reconstruction Era; effectively suspended 1877-1965 by Jim Crow)'],
        hint1: '15th AMENDMENT (1870) — Reconstruction-era; "the right of citizens of the United States to vote shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude"; effectively SUSPENDED 1877-1965 by Jim Crow (poll taxes + literacy tests + grandfather clauses + white primaries + Klan/White League violence); enforcement abandoned after Compromise of 1877; revived by VRA 1965.'
      }
    },
    {
      id: 'govvotin1-content-4',
      type: 'text' as const,
      content: `
## Models of Voting Behavior (EK 5.1.B.1)

### 1. Rational Choice

- **VOTERS** base decisions on what they perceive to be in their BEST INTEREST — choosing the party/candidate closest to their preferences (Anthony Downs 1957 popularized the idea)
- **PARADOX OF VOTING** — one vote is rarely decisive, so many vote out of civic duty or to express identity
- **EXAMPLE** — a small-business owner votes for the candidate promising the tax cut that helps her firm

### 2. Retrospective Voting

- Voters decide whether the party or candidate IN POWER should be REELECTED based on the RECENT PAST (especially the economy)
- "It's the economy, stupid" (Carville, 1992 Clinton campaign) — voters punished the incumbent for a recession
- **EXAMPLE**: voters unhappy about inflation in 2022-2024 were more likely to vote against the incumbent party in 2024

### 3. Prospective Voting

- Voters choose based on PREDICTIONS of how a party or candidate will perform in the FUTURE
- **EXAMPLE** — a voter backs the candidate whose health-care plan she expects to lower her costs

### 4. Straight-Ticket Voting

- Voters choose ALL the candidates from ONE PARTY on the ballot
- Tied to PARTY IDENTIFICATION, a leading factor in voter choice (EK 5.2.A.4); fewer split tickets as partisanship has hardened

## Election Types

| Type | Description | Examples |
|---|---|---|
| **GENERAL** | Final election; first Tuesday after first Monday in November | Presidential, congressional, state, local |
| **PRIMARY (CLOSED)** | Only registered party members vote | Florida + Pennsylvania + most states |
| **PRIMARY (OPEN)** | Any registered voter can vote in either party's primary | ~15 states |
| **PRIMARY (BLANKET/TOP-TWO)** | All candidates on single ballot; top 2 advance | California + Washington + Louisiana |
| **CAUCUS** | In-person meetings to select candidates | Iowa famous (Dem caucus 2024 → primary; Rep retained); Nevada + ND + WY; declining |
| **RUNOFF** | Required when no candidate gets majority | Georgia (50%+1 for federal/state; created 1964 to prevent Black candidate plurality wins); Louisiana |
| **RECALL** | Voters remove elected official before term ends | CA Davis 2003 (Schwarzenegger); CA Newsom 2021 (failed); about 19 states allow for state officials |
| **INITIATIVE** | Voters propose + pass laws/amendments directly | About 24 states; CA Prop 13 1978 (property tax cap), Prop 8 2008 (gay marriage ban — overturned), Prop 187 1994 (immigrant services) |
| **REFERENDUM** | Voters approve/reject legislature actions | All 50 states for some matters |
| **SPECIAL ELECTION** | Fill vacancies + decide ballot measures | High variability |
      `
    },
    {
      id: 'govvotin1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "A voter decides whether to reelect the president mainly by asking how the economy has performed over the past four years. Which model of voting behavior does this illustrate?",
            options: [
              "Retrospective voting, judging the party in power by its recent record",
              "Prospective voting, predicting how each candidate will perform in the future",
              "Straight-ticket voting, choosing every candidate from one party on the ballot",
              "Rational choice voting, based only on self-interest",
            ],
            correctAnswer: 0,
explanation: 'EK 5.1.B.1: RETROSPECTIVE VOTING refers to individuals who decide whether the party or candidate in power should be reelected based on the recent past — exactly the voter judging the president by the last four years of economic performance. Prospective voting looks forward to predicted performance, straight-ticket voting means choosing all of one party\'s candidates, and rational choice voting is any decision based on perceived self-interest rather than a judgment of the incumbent\'s record.'
          }
        ]
      }
    },
    {
      id: 'govvotin1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Model of voting behavior in which individuals vote based on predictions of how a party or candidate will perform in the future (EK 5.1.B.1): ___ voting.",
            answer: 'prospective',
            acceptableAnswers: ['prospective', 'Prospective', 'prospective voting', 'Prospective voting'],
            hint: 'The opposite of retrospective voting, which looks back at the recent record of the party in power.'
          }
        ]
      }
    },
    {
      id: 'govvotin1-content-5',
      type: 'text' as const,
      content: `
## Electoral College

THE most distinctive + controversial American electoral institution.

### Structure

- **538 ELECTORS** = 435 House + 100 Senate + 3 DC (per 23rd Amendment 1961)
- **270 to win** — majority required; if no candidate gets 270, election goes to House (each state delegation gets 1 vote — Tied 1800 Jefferson/Burr → 12th Amendment 1804 separated President + VP ballots; 1824 Adams/Jackson/Crawford/Clay → House chose Adams "corrupt bargain")
- **WINNER-TAKE-ALL** in 48 states + DC — winner of state's popular vote gets ALL electors
- **MAINE + NEBRASKA** — 2 electors statewide + 1 per House district (splits happen: Obama won NE-2 in 2008, Biden in 2020 and Harris in 2024; Trump won ME-2 in 2016, 2020 and 2024)

### Faithless Electors

- **HISTORICAL** — 165 faithless electors in US history (most votes for losing candidates)
- **2016**: 7 faithless electoral votes (4 WA Clinton → Powell 3 + Faith Spotted Eagle 1; 2 TX Trump → Kasich/Paul; 1 HI Clinton → Sanders)
- **STATE LAWS**: most states require electors to vote for the winner of the state's popular vote; *Chiafalo v. Washington* (2020) upheld state power to penalize or replace those who do not

### Mismatch with Popular Vote

PRESIDENT WON ELECTORAL COLLEGE BUT LOST POPULAR VOTE 5 TIMES:
- **1824** — John Quincy Adams (House decision; Andrew Jackson won plurality popular + electoral)
- **1876** — Rutherford B. Hayes vs Samuel Tilden (Compromise of 1877 ended Reconstruction)
- **1888** — Benjamin Harrison vs Grover Cleveland
- **2000** — George W. Bush vs Al Gore (Bush won EC 271-266 after Bush v. Gore SCOTUS 5-4 stopped FL recount)
- **2016** — Donald Trump vs Hillary Clinton (Clinton won popular by 2.9M; Trump won EC 304-227)
      `
    },
    {
      id: 'govvotin1-content-6',
      type: 'text' as const,
      content: `
### Electoral College Reform Proposals

- **NATIONAL POPULAR VOTE INTERSTATE COMPACT (NPVIC)** — states agree to give electors to national popular vote winner once states totaling 270 EVs join; as of 2025, 17 states plus DC with 209 electoral votes have joined; it would not require a constitutional amendment but would likely face a court challenge
- **CONSTITUTIONAL AMENDMENT** — never gained 2/3 each chamber + 3/4 states; defenders cite federalism + small state protection + need for broad geographic coalition

> 🔑 Key takeaway: Voting rights expanded unevenly. Amendments and the Voting Rights Act removed formal barriers based on race, sex, poll taxes and age, but states still write many election rules, so access remains debated. Turnout is lowest among young, less educated and lower-income citizens, and far lower in midterm and local elections than in presidential ones. Voters decide through rational choice, retrospective, prospective or straight-ticket reasoning, and party identification remains a leading guide. Because 48 states award electors winner-take-all and 270 of 538 electoral votes are needed, campaigns concentrate on competitive states, and the Electoral College can elect a candidate who lost the national popular vote. A constitutional amendment to change it has never passed; the National Popular Vote Interstate Compact is the main alternative.
      `
    },
    {
      id: 'govvotin1-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of ELECTORS in the ELECTORAL COLLEGE = 435 House + 100 Senate + ___ DC (per 23rd Amendment 1961).",
            answer: '3',
            acceptableAnswers: ['3', 'three', 'Three'],
            hint: 'DC has 3 electoral votes, the minimum any state has, under the 23rd Amendment (1961). DC still has no voting member of Congress. Total: 538 electors, so 270 wins.'
          }
        ]
      }
    },
    {
      id: 'govvotin1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Critics of the ELECTORAL COLLEGE argue it is UNDEMOCRATIC + OUTDATED + should be replaced by NATIONAL POPULAR VOTE; defenders argue it PROTECTS FEDERALISM + SMALL STATES + REQUIRES BROAD COALITIONS. Which statement BEST CAPTURES the COMPREHENSIVE DEBATE?",
            options: [
              "Critics stress popular-vote losers and swing-state focus, defenders stress federalism and broad coalitions, and abolition would require an amendment or an interstate compact.",
              "Opponents stress that small states lose influence, defenders stress that it guarantees the popular-vote winner, and abolition requires only a simple act of Congress.",
              "Critics and defenders agree it is undemocratic and builds no broad coalitions, and the debate concerns only whether legislatures or governors pick electors.",
              "Defenders stress that it eliminates swing states and protects federalism, critics stress that it overweights large states, and the Supreme Court can abolish it.",
            ],
            correctAnswer: 0,
            explanation: "The strongest answer presents both sides accurately. Critics point to five presidents who lost the popular vote (most recently 2000 and 2016), campaigns that ignore safe states, and unequal weight per voter (a Wyoming vote carries about 3.7 times the weight of a California vote). Defenders say it protects federalism and small states, forces broad geographic coalitions and confines recounts to single states. Abolition needs a constitutional amendment, so reformers back the National Popular Vote Interstate Compact instead. The other options misstate the facts: the system does not guarantee the popular-vote winner, Congress or the Court cannot abolish it alone, and the debate is not only about who picks electors."
          }
        ]
      }
    }
  ]
}
