export const govVotingElectionsPart6Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin6-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for voting/elections AP problems (identify question type → identify concepts → apply data → connect to documents/cases → predict consequences) |
| Worked example 1: Why did Trump win in 2024 despite trailing in fundraising? (multi-causal analysis: economy, immigration, media strategy, coalition shifts) |
| Worked example 2: Continuity + change in voting rights (15th Amendment → Voting Rights Act 1965 → today's state voting laws) |
| Worked example 3: Should the Electoral College be abolished? (Federalism vs majoritarianism + reform proposals + constitutional constraints) |
| Foundational documents for voting + elections (required: Federalist 10, 51, 78; Brutus No. 1; Constitution Articles I + II + Bill of Rights + 12th + 15th + 17th + 19th + 22nd + 23rd + 24th + 25th + 26th amendments) |

> 🔑 Key idea: AP questions on elections reward a method, not memorized lists. This part uses five steps: (1) identify the question type (cause, comparison, evaluation or prediction); (2) name the relevant concepts; (3) apply specific evidence such as results, laws and court rulings; (4) connect to required documents and cases; and (5) weigh consequences and counterarguments. Three worked examples apply it. The 2024 election shows multi-causal explanation: views of the economy, immigration, media strategy and coalition shifts mattered more than fundraising. Voting rights show continuity and change from the 15th Amendment to the Voting Rights Act to today's state laws. The Electoral College debate shows evaluation: federalism and broad coalitions versus majority rule. Abolishing it would need an amendment passed by 2/3 of Congress and 3/4 of the states, so reformers back the National Popular Vote Interstate Compact instead.
      `
    },
    {
      id: 'govvotin6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: reforming the Electoral College**`,
      exercise: {
        questions: [
          {
            question: "According to the overview, why is abolishing the Electoral College difficult?",
            options: [
                "The Supreme Court ruled in 2000 that it can never be changed",
                "Federal law lets only the states' governors propose replacing it",
                "It requires an amendment passed by 2/3 and 3/4 supermajorities",
                "Article II forbids any amendment that changes presidential elections"
            ],
            correctAnswer: 2,
            explanation: "The overview says reform is constitutionally difficult because an amendment needs 2/3 and 3/4 supermajorities, which is why the National Popular Vote Interstate Compact is offered as an alternative. No Supreme Court ruling forbids change, governors have no special power to propose amendments, and Article II does not bar amendments on presidential elections (the 12th and 23rd changed them)."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content',
      type: 'text' as const,
      content: `
## 5-Step Problem-Solving Framework

For AP Voting/Elections problems, use this systematic approach:

### Step 1: Identify Question Type

| Type | Approach |
|---|---|
| **CAUSAL EXPLANATION** | Why did X happen? Use multi-causal analysis + competing explanations |
| **COMPARISON** | How do X + Y differ? Use parallel framework |
| **EVALUATION** | Should X be done? Pro/con + criteria for evaluation |
| **PREDICTION** | What will happen if X? Identify causal chains + uncertainties |

### Step 2: Identify Relevant Concepts

- **Electoral systems** (Electoral College + plurality + proportional + winner-take-all)
- **Party theory** (sorting + polarization + nationalization + negative partisanship)
- **Media effects** (agenda-setting + framing + priming + cultivation + minimal effects + podcast and social media outreach)
- **Interest groups** (PACs + Super PACs + 501(c)(4)s + ratings + endorsements + GOTV)
- **Suffrage history** (5 amendments + VRA 1965 + state voting laws)
- **Campaign finance** (FECA 1971 + Buckley 1976 + BCRA 2002 + Citizens United 2010 + SpeechNow 2010 + McCutcheon 2014)
- **Voting behavior** (the CED's four models: rational choice + retrospective + prospective + straight-ticket)
- **Realignment theory** (V.O. Key 1955 + Burnham 1970 + Mayhew 2002 + Levendusky 2009)

### Step 3: Apply Data + Evidence

- **POLL NUMBERS** with margins of error
- **ELECTION RESULTS** (popular + electoral)
- **COURT DECISIONS** with vote counts + reasoning
- **CONSTITUTIONAL PROVISIONS** + AMENDMENTS
- **HISTORICAL TRENDS** + COMPARISONS

### Step 4: Connect to Foundational Documents + Cases

- **FOUNDATIONAL DOCUMENTS** — required ones most useful here: Federalist 10 + 51 + 78; Brutus 1; Constitution + Bill of Rights + Amendments
- **REQUIRED CASES** — the 14: Marbury + McCulloch + Schenck + Brown + Baker v. Carr + Engel + Gideon + Tinker + NYT v. US + Yoder + Shaw v. Reno + Lopez + McDonald + Citizens United; for elections, Baker v. Carr, Shaw v. Reno and Citizens United matter most

### Step 5: Predict Consequences + Counterarguments

- INSTITUTIONAL CHECKS (filibuster + EC + courts + bureaucracy + states)
- COUNTERARGUMENTS — address opposing perspectives
- BROADER CONTEXT — democratic legitimacy + constitutional design + future implications
      `
    },
    {
      id: 'govvotin6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the IMPACT of CITIZENS UNITED v. FEC (2010) on AMERICAN ELECTIONS. Apply the 5-step problem-solving framework + connect to FOUNDATIONAL DOCUMENTS + REQUIRED CASES.",
            options: [
              "Citizens United is a required case that treated independent spending as protected speech, fueling super PACs and raising Federalist 10 concerns about factions.",
              "Citizens United is a required case that banned corporate independent spending, shrinking super PACs and easing Federalist 10 concerns about factions in elections.",
              "Citizens United is a foundational document that set contribution limits for candidates, and it has had no measurable effect on spending.",
              "Citizens United is a required case that upheld BCRA's limits on corporate ads, so super PACs remain illegal and Brutus 1's fears were answered.",
            ],
            correctAnswer: 0,
            explanation: "Citizens United v. FEC (2010) is a required case. The 5-4 Court held that the First Amendment protects independent political spending by corporations and unions, striking BCRA's limits while keeping disclosure rules and the ban on direct corporate contributions to candidates. Weeks later SpeechNow.org v. FEC applied that logic to create super PACs. Critics link the ruling to the growth of super PACs and undisclosed spending and invoke Federalist 10's warning about factions; defenders say it protects political speech and note that donors on both sides spend heavily. The other options reverse the holding, call the case a foundational document, or say it upheld BCRA's limits."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-2',
      type: 'text' as const,
      content: `
## Worked Example 1: Why Did Trump Win 2024 Despite Trailing in Fundraising?

**QUESTION**: Despite Harris raising more money (about \\$1.5B vs about \\$1.2B for Trump) and running a larger paid field operation, Trump won the 2024 election sweeping all 7 swing states + winning the popular vote by ~1.5%. Explain the key factors driving this outcome.

**STEP 1 — QUESTION TYPE** — Causal explanation; multi-causal phenomenon; requires identifying competing/complementary causes

**STEP 2 — RELEVANT CONCEPTS** — Retrospective voting (V.O. Key 1966; Fiorina 1981); economic voting; presidential approval; partisan media ecosystem; new media outreach such as podcasts; coalition shifts (diploma divide + Latino realignment + young men shift); Electoral College advantages; campaign finance reality (money matters at margins not as primary determinant); realignment theory (V.O. Key 1955; Burnham 1970)

**STEP 3 — APPLY DATA + EVIDENCE**:

(1) **VIEWS OF THE ECONOMY**: Biden's approval was about 40%; inflation peaked at 9.1% in June 2022 (a 40-year high), and prices rose about 20% from early 2021 to 2024. Unemployment was low, but many voters judged the economy by prices, a case of retrospective voting

(2) **IMMIGRATION**: southwest border encounters peaked at about 300,000 in December 2023, and many voters ranked immigration a top issue; Trump campaigned on large-scale deportations and finishing the border wall, and Republican ads tied Harris to the administration's border record

(3) **MEDIA STRATEGY**: Trump gave long interviews on popular podcasts with young male audiences (for example The Joe Rogan Experience), earning free media that substituted for paid ads; Harris also used podcasts and talk shows but relied more on paid advertising

(4) **COALITION SHIFTS** (exit polls): the diploma divide widened; Latino voters about 46% Trump (Latino men about 54%); Asian voters about 40%; Black men about 21%; young men about evenly split after favoring Biden in 2020; non-college voters of all races favored Trump by about 14 points
      `
    },
    {
      id: 'govvotin6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "5-step problem-solving framework: STEP 5 = PREDICT CONSEQUENCES + ___",
            answer: 'counterarguments',
            acceptableAnswers: ['counterarguments', 'counter-arguments', 'counter arguments', 'Counterarguments', 'COUNTERARGUMENTS', 'counterargument'],
            hint: 'STEP 5 = PREDICT CONSEQUENCES + COUNTERARGUMENTS; address opposing perspectives; identify INSTITUTIONAL CHECKS (filibuster + Electoral College + courts + bureaucracy + states); BROADER CONTEXT (democratic legitimacy + constitutional design + future implications); strong AP responses always address counterarguments to demonstrate full understanding of complexity + tradeoffs; never present only one side; reflect on consequences for future + alternative scenarios.'
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-3',
      type: 'text' as const,
      content: `
(5) **LATE CANDIDATE SWITCH**: Biden withdrew on July 21 after a June 27 debate raised concerns about his age; Harris had about 3.5 months to campaign and no primary of her own; exit polls showed her share below Biden's 2020 share in most groups

(6) **ASSASSINATION ATTEMPT**: Trump was wounded at a July 13 rally in Butler, PA (a rally-goer was killed); the Republican convention opened two days later

(7) **CAMPAIGN STRATEGY DIFFERENCES**: Harris spent more on ads and a campaign-run field operation; the Trump campaign relied more on allied groups such as America PAC (funded mostly by about \\$240M from Musk) for door-knocking, and on earned media; both sides had heavy super PAC backing

(8) **STRUCTURAL ELECTORAL COLLEGE FACTORS** — Trump won popular vote (no EC mismatch this time) but EC system favored geographic distribution of Trump's coalition

**STEP 4 — CONNECT to FOUNDATIONAL DOCUMENTS + CASES**:
- FEDERALIST 10 (Madison): in an extended republic, a winning coalition must unite many different interests, as both 2024 campaigns tried to do
- CITIZENS UNITED v. FEC (2010): the super PAC system it opened let single donors give on a large scale (Musk gave more than \\$250M in 2024)

**STEP 5 — PREDICT CONSEQUENCES + COUNTERARGUMENTS**:
- COUNTERARGUMENT: money still mattered at the margins (both sides had enough to compete), but fundamentals such as the economy outweighed the spending gap
- COUNTERARGUMENT: analysts disagree about the late switch; some say it hurt Democrats, others that Biden would have done worse. A strong answer weighs evidence rather than asserting either
- CONSEQUENCES: a Republican trifecta for the 2025-27 Congress (White House, Senate 53-47, narrow House), which makes the president's agenda easier to pass
- BROADER CONTEXT: the result fits retrospective voting and party sorting; whether 2024 was a realignment (V.O. Key 1955) or a cyclical swing depends on whether the coalition shifts last in later elections
      `
    },
    {
      id: 'govvotin6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Using the 5-step problem-solving framework, which APPROACH BEST explains TRUMP's 2024 VICTORY despite trailing in fundraising?",
            options: [
              "Weigh several causes together, like inflation-driven retrospective voting, coalition shifts and new media, rather than any single factor.",
              "Credit a single cause, the Musk donations, since fundraising totals alone decide presidential elections according to the 5-step framework.",
              "Explain the result only through Harris's late entry into the race, since the framework rejects economic and coalition explanations entirely.",
              "Treat the outcome as random polling error, since retrospective voting theory does not apply to an election in which the incumbent did not run.",
            ],
            correctAnswer: 0,
            explanation: "A causal question like this calls for several causes weighed together. Retrospective voting (voters judging the party in power on inflation and immigration), shifts among Latino, young and non-college voters, and campaign use of podcasts and other new media all mattered, while Harris's fundraising edge did not decide the race. The framework never credits one factor alone, such as Musk's donations or Harris's late entry, and polling error does not explain a result that matched broad shifts. Retrospective voting still applies when the incumbent president is not running, because voters judge the party in power."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-4',
      type: 'text' as const,
      content: `
## Worked Example 2: Continuity + Change in Voting Rights (15th Amendment → VRA 1965 → State Voting Laws)

**QUESTION** — How do the 15th Amendment, the Voting Rights Act of 1965 and today's state election laws show CONTINUITY + CHANGE in American voting rights?

**STEP 1 — QUESTION TYPE** — Comparison over time; identify what stayed the same and what changed

**STEP 2 — RELEVANT CONCEPTS** — suffrage amendments (EK 5.1.A.1); government responses to social movements (EK 3.11.A.1.iv); structural barriers + state-controlled election rules (EK 5.2.A.1, 5.2.A.2); federalism

**STEP 3 — APPLY DATA + EVIDENCE**:
- **15TH AMENDMENT (1870)** — barred denying the vote on account of race, but Jim Crow states blocked Black voters with poll taxes, literacy tests, grandfather clauses and white primaries
- **24TH AMENDMENT (1964)** — banned poll taxes in federal elections
- **VOTING RIGHTS ACT 1965** — passed after the Selma marches; prohibited racial discrimination in voting, suspended literacy tests, sent federal examiners, and required covered jurisdictions to preclear changes (Section 5); Black registration in Mississippi rose from 6.7% (1964) to 59.8% (1967)
- **TODAY'S STATE LAWS** — states still control polling hours, voter ID, registration (in person, online, automatic), and early, absentee and mail voting, so access varies by state

**STEP 4 — CONNECT to FOUNDATIONAL DOCUMENTS + CASES**:
- 14TH AMENDMENT EQUAL PROTECTION + 15TH AMENDMENT (no race-based voting denial)
- BAKER v. CARR (1962) — redistricting is justiciable; led to "one person, one vote"
- SHAW v. RENO (1993) — districts drawn only on the basis of race face equal protection challenges

**STEP 5 — PREDICT CONSEQUENCES + COUNTERARGUMENTS**:

**CONTINUITY** — the constitutional principle that the vote cannot be denied on account of race, sex, age 18+ or failure to pay a poll tax remains; federalism still leaves most election administration to states

**CHANGE** — federal law now actively protects minority voting, and turnout gaps by race have narrowed, but state rules differ widely and debates over access vs. security continue

**COUNTERARGUMENT** — supporters of strict ID and registration rules argue they protect election integrity; opponents argue they act as structural barriers that lower turnout (EK 5.2.A.1)
      `
    },
    {
      id: 'govvotin6-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: continuity and change in voting rights**`,
      exercise: {
        questions: [
          {
            question: "According to Worked Example 2, which statement describes CONTINUITY rather than change in American voting rights?",
            options: [
                "States still run most election administration under federalism",
                "Federal law now actively protects minority voting rights",
                "Turnout gaps between racial groups have narrowed over time",
                "Literacy tests were suspended by the Voting Rights Act of 1965"
            ],
            correctAnswer: 0,
            explanation: "The worked example lists as CONTINUITY that the vote cannot be denied on account of race, sex, age 18+ or a poll tax, and that federalism still leaves most election administration to the states. Active federal protection of minority voting, narrower racial turnout gaps and the VRA's suspension of literacy tests are all changes."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-5',
      type: 'text' as const,
      content: `
## Worked Example 3: Should the Electoral College Be Abolished?

**QUESTION** — Critics argue the Electoral College is undemocratic + outdated + should be replaced by national popular vote. Defenders argue it protects federalism + small states + requires broad geographic coalitions. Analyze the debate.

**STEP 1 — QUESTION TYPE** — Evaluation; pro/con structure; requires criteria for evaluation

**STEP 2 — RELEVANT CONCEPTS** — Electoral College; federalism; majoritarianism; popular vote vs electoral vote; small state protection; swing states; battleground states; constitutional design; Madisonian institutional filtering

**STEP 3 — APPLY DATA + EVIDENCE**:

**CRITIC ARGUMENTS** — (1) UNDEMOCRATIC (5 popular vote losses 1824 Adams + 1876 Hayes + 1888 Harrison + 2000 Bush + 2016 Trump; Clinton won by 2.9M in 2016); (2) SIDELINES SAFE STATES (campaigns focus on ~7-10 swing states; voters in safe states get little attention, which may depress turnout); (3) SKEWS POLICY ATTENTION toward swing-state issues (fracking in PA, autos in MI, ethanol in IA); (4) WINNER-TAKE-ALL DISTORTION (1% PA win = all 19 EV); (5) SMALL STATE OVERREPRESENTATION (WY 580K/3 EV = 193K per EV; CA 39M/54 EV = 722K per EV; WY 3.7x weight); (6) SLAVERY ORIGINS (3/5 compromise gave South more EV); (7) NPVIC reform (17 states + DC = 209 EV); doesn't require constitutional amendment

**DEFENDER ARGUMENTS** — (1) FEDERALISM (presidents elected by STATES not just people; preserves state role); (2) SMALL STATE PROTECTION (1787 grand bargain — small states wouldn't ratify without; abolishing alienates small states); (3) BROAD COALITION (popular vote could win solely with megacities NY/LA/Chicago); EC requires building coalition across many states; (4) FINALITY + LEGITIMACY (avoids a nationwide recount; the 2000 recount was limited to Florida); (5) SWING STATE ROTATION (different states get attention different cycles — FL/OH/VA → AZ/GA/NV); (6) MODERATION INCENTIVES (winner-take-all encourages appeal to median voter); (7) SEPARATION OF POWERS (Founders feared direct democracy + executive demagoguery)
      `
    },
    {
      id: 'govvotin6-check-3',
      type: 'multiple-choice' as const,
      content: `**Quick check: the Electoral College debate**`,
      exercise: {
        questions: [
          {
            question: "Which argument in Worked Example 3 DEFENDS the Electoral College?",
            options: [
                "It lets campaigns ignore voters in safe states and focus on a few",
                "It forces candidates to build coalitions across many different states",
                "It traces back to the three-fifths compromise and slavery",
                "It lets a candidate win the presidency while losing the popular vote"
            ],
            correctAnswer: 1,
            explanation: "Defenders argue the Electoral College requires a BROAD COALITION across many states rather than wins in a few megacities. Focusing on swing states while ignoring safe states, its slavery origins under the three-fifths compromise, and popular-vote losers winning the presidency are all critics' arguments."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-6',
      type: 'text' as const,
      content: `
**REFORM PROPOSALS** — (1) NATIONAL POPULAR VOTE INTERSTATE COMPACT (NPVIC); 17 states + DC = 209 EV; would not require constitutional amendment but face SCOTUS challenges; (2) CONSTITUTIONAL AMENDMENT — never gained 2/3 + 3/4; defenders cite federalism + small state protection; (3) PROPORTIONAL ALLOCATION (Maine + Nebraska districts; CO proposed 2004 lost referendum); (4) DISTRICT METHOD; (5) AUTOMATIC PLAN (abolish human electors but keep electoral votes)

**STEP 4 — CONNECT to FOUNDATIONAL DOCUMENTS + CASES**:
- ARTICLE II + 12TH AMENDMENT 1804 (separated President + VP ballots after 1800 Jefferson/Burr tie)
- EK 5.8.B.1 — states choose how to allocate electors; because the Electoral College result may differ from the national popular vote, the debate continues

**STEP 5 — PREDICT CONSEQUENCES + COUNTERARGUMENTS**:

**ABOLITION CONSEQUENCES** — eliminated state-by-state strategy; campaigns would focus on POPULATION CENTERS + MAXIMIZING TURNOUT in friendly areas; rural/small-state voters deprioritized; possibility of fragmented results in close elections (multiple candidates above plurality)

**RETENTION CONSEQUENCES** — preserves status quo; future popular-vote-loser presidents possible; continued focus on swing states; possible legitimacy disputes if a popular-vote loser wins again

**REFORM PROBABILITY**: a CONSTITUTIONAL AMENDMENT is very unlikely (requires 2/3 + 3/4 supermajorities); NPVIC could change system without amendment but faces SCOTUS challenges + states could withdraw

**BROADER CONTEXT** — debate reflects deep tension between MAJORITARIANISM + FEDERALISM in American democracy; both arguments have legitimate constitutional + democratic basis; fundamental design question about whether American democracy should be more DIRECT or INDIRECT; defenders draw on Madison's idea of filtering public opinion through institutions, while reformers stress political equality (one person, one vote)
      `
    },
    {
      id: 'govvotin6-content-7',
      type: 'text' as const,
      content: `
## Foundational Documents for Voting + Elections

| Document | Year | Key Voting/Elections Connection |
|---|---|---|
| **Constitution Article I §2** | 1787 | House election qualifications determined by states |
| **Constitution Article I §3** | 1787 | Senate elected by state legislatures (changed by 17th Amendment 1913) |
| **Constitution Article II §1** | 1787 | President elected by Electoral College |
| **Federalist 10** | 1787 | Madison — extended republic + representation; representatives "refine and enlarge the public views" |
| **Federalist 51** | 1788 | Madison — separation of powers + checks and balances; two-year House terms and six-year staggered Senate terms give each chamber a different relationship to voters |
| **Federalist 78** | 1788 | Hamilton — judicial independence; counter-majoritarian role |
| **Brutus 1** | 1787 | Anti-Federalist — extended republic dangers; lost ratification but won Bill of Rights |
| **Bill of Rights** | 1791 | 1st Amendment speech + assembly + petition (campaign + voting protections) |
| **12th Amendment** | 1804 | Separated President + VP ballots after 1800 Jefferson/Burr tie |
| **15th Amendment** | 1870 | Race-based voting denial banned (effectively suspended 1877-1965) |
| **17th Amendment** | 1913 | Direct election of senators (replaced state legislature selection) |
| **19th Amendment** | 1920 | Sex-based voting denial banned |
| **22nd Amendment** | 1951 | Two-term presidential limit (post-FDR) |
| **23rd Amendment** | 1961 | DC residents vote in presidential elections (3 EV) |
| **24th Amendment** | 1964 | Poll taxes banned in federal elections |
| **25th Amendment** | 1967 | Presidential succession + disability (post-Kennedy assassination) |
| **26th Amendment** | 1971 | Voting age lowered to 18 (Vietnam-era) |
      `
    },
    {
      id: 'govvotin6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of electoral votes a presidential candidate needs to win (a majority of the 538).",
            answer: '270',
            acceptableAnswers: ['270'],
            hint: '538 = 435 House + 100 Senate + 3 for DC; if no one reaches a majority, the House chooses (EK 5.8.A.1).'
          },
          {
            prompt: "Year that 17TH AMENDMENT changed SENATE ELECTION from STATE LEGISLATURES to DIRECT VOTE BY PEOPLE.",
            answer: '1913',
            acceptableAnswers: ['1913'],
            hint: 'Ratified in 1913 during the Progressive Era, after deadlocks and corruption in state legislatures sometimes left Senate seats empty; it moved the choice of senators from state legislatures to the voters.'
          }
        ]
      }
    },
    {
      id: 'govvotin6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each FOUNDATIONAL DOCUMENT to its VOTING/ELECTIONS CONNECTION.**`,
      exercise: {
        dropdowns: [
          {
            label: "FEDERALIST 51 (Madison 1788) — _______:",
            options: ['Madison defended separation of powers + checks and balances; ambition must counteract ambition', 'Madison defended extended republic + representation refining + enlarging public views; controlling effects of factions', 'Madison defended House design — close to people + 2-year terms; representation checks against tyranny', 'Hamilton defended judicial independence + lifetime tenure + counter-majoritarian role + "least dangerous branch"', 'Anti-Federalist (Robert Yates likely) argued extended republic dangerous + lost ratification but won Bill of Rights']
          },
          {
            label: "FEDERALIST 10 (Madison 1787) — _______:",
            options: ['Madison defended separation of powers + checks and balances; ambition must counteract ambition', 'Madison defended extended republic + representation refining + enlarging public views; controlling effects of factions', 'Madison defended House design — close to people + 2-year terms; representation checks against tyranny', 'Hamilton defended judicial independence + lifetime tenure + counter-majoritarian role + "least dangerous branch"', 'Anti-Federalist (Robert Yates likely) argued extended republic dangerous + lost ratification but won Bill of Rights']
          }
        ],
        correctAnswers: ['Madison defended separation of powers + checks and balances; ambition must counteract ambition', 'Madison defended extended republic + representation refining + enlarging public views; controlling effects of factions'],
        hint1: 'FEDERALIST 51 (Madison 1788) — "if men were angels, no government would be necessary"; separation of powers and checks and balances control abuses by majorities (EK 1.6.A.2); the two chambers\' different terms and constituencies are part of that design.',
        hint2: 'FEDERALIST 10 (Madison 1787) — defended EXTENDED REPUBLIC + REPRESENTATION + DIVERSITY as remedy for FACTIONS; representatives "REFINE AND ENLARGE the public views" via deliberation; rejected eliminating factions (would destroy liberty); argued LARGE REPUBLIC SAFER than small (more diverse interests + harder for single faction to dominate); defies Montesquieu small-republic theory; THE central document on Madisonian institutional filtering of public opinion.'
      }
    },
    {
      id: 'govvotin6-content-8',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Strong answers explain causes, use evidence and take on the other side. No single factor explains an election: in 2024, views of inflation and immigration, new media outreach and shifts among Latino, young and non-college voters together outweighed a fundraising gap. Voting rights show both continuity (constitutional bans on denying the vote by race, sex, age and poll tax; state control of election administration) and change (active federal protection since 1965 and narrower racial turnout gaps). The Electoral College debate has legitimate arguments on both sides, federalism and coalition-building against political equality, and the high bar for amendments makes the current system likely to last. For documents, tie Federalist 10 to factions and representation, Federalist 51 to checks and balances, and Brutus 1 to fears that a large republic would lose touch with the people.
      `
    },
    {
      id: 'govvotin6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each FOUNDATIONAL DOCUMENT to its VOTING/ELECTIONS CONNECTION.**`,
      exercise: {
        dropdowns: [
          {
            label: "BRUTUS 1 (1787) — _______:",
            options: ['Madison defended separation of powers + checks and balances; ambition must counteract ambition', 'Madison defended extended republic + representation refining + enlarging public views; controlling effects of factions', 'Madison defended House design — close to people + 2-year terms; representation checks against tyranny', 'Hamilton defended judicial independence + lifetime tenure + counter-majoritarian role + "least dangerous branch"', 'Anti-Federalist (Robert Yates likely) argued extended republic dangerous + lost ratification but won Bill of Rights']
          }
        ],
        correctAnswers: ['Anti-Federalist (Robert Yates likely) argued extended republic dangerous + lost ratification but won Bill of Rights'],
        hint1: 'BRUTUS 1 (1787) — Anti-Federalist essay (Robert Yates likely author); argued extended republic dangerous (loses direct connection to people) + national power threats to liberty + judicial review danger to popular sovereignty + bill of rights necessary; DIRECTLY OPPOSES Federalist 10 extended republic argument; lost ratification debate but secured Bill of Rights as compromise; foundational Anti-Federalist text on direct democracy + small republic + state sovereignty.'
      }
    }
  ]
}
