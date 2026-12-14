export const govPartiesInterestGroupsPart7Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti7-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield concepts table (party functions + interest group categories + lobbying tactics + electoral tactics) |
| Foundational documents table (required: Federalist 10 + 51 + 70 + 78 + Brutus 1 + Constitution) |
| Key Supreme Court cases (required: Citizens United; enrichment: Buckley + SpeechNow + McCutcheon) |
| SCAR template for FRQ structure (State + Cite + Apply + Respond) |
| Sprint terms vocabulary list (50+ key terms) |

> 🔑 Key idea: This review gathers the unit's high-yield ideas: what parties do (recruit, nominate, write platforms, organize, mobilize voters), the types of interest groups, the tactics groups use in lobbying, courts and elections, and the campaign finance rules that govern money. The required case is Citizens United v. FEC (2010); Buckley v. Valeo, SpeechNow.org v. FEC and McCutcheon v. FEC are useful context. The key foundational documents are Federalist 10 on factions and Federalist 51 on checks and balances, with Brutus 1 as the Anti-Federalist counterpoint. For free-response answers, use the SCAR template: State a defensible claim, Cite specific evidence, Apply the evidence by explaining with an explicit logical link how and why it supports the claim, and Respond to an opposing or alternative perspective. A sprint list of key terms closes the part.
      `
    },
    {
      id: 'govparti7-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: the SCAR template**`,
      exercise: {
        questions: [
          {
            question: "In the SCAR template described in the overview, what does the A step require?",
            options: [
                "Stating a clear claim or argument at the start of the response",
                "Citing specific evidence such as a case or a document",
                "Applying evidence to the claim with an explicit logical link",
                "Explaining the broader significance and implications of the claim"
            ],
            correctAnswer: 2,
            explanation: "In the overview's SCAR template, A stands for APPLY: explain how and why the evidence supports the claim, with an explicit logical link. Stating a clear claim is the S step and citing specific evidence is the C step. Explaining broader significance is not one of the four steps; the R step asks you to respond to an opposing or alternative perspective."
          }
        ]
      }
    },
    {
      id: 'govparti7-content',
      type: 'text' as const,
      content: `
## High-Yield Concepts

### Party Functions

| Function | Description |
|---|---|
| **CANDIDATE RECRUITMENT** | Hill committees (DCCC + DSCC + NRCC + NRSC) recruit candidates |
| **NOMINATION** | Primaries + caucuses + conventions select nominees |
| **PLATFORM** | Adopted at national convention; reflects winning faction's preferences |
| **ORGANIZATION** | National (DNC + RNC) + state + county + precinct |
| **GOTV** | Get out the vote; mobilize voters; door-knocking + calls + texts + digital |

### Interest Group Categories

| Category | Examples |
|---|---|
| **ECONOMIC** | US Chamber of Commerce + AFL-CIO + AMA + ABA + NAR + NFIB + Business Roundtable |
| **PUBLIC INTEREST** | League of Women Voters + Common Cause + Public Citizen + Sierra Club + LCV |
| **SINGLE-ISSUE** | NRA (gun rights) + NARAL (abortion rights) + National Right to Life (anti-abortion) + MADD |
| **IDEOLOGICAL** | ACLU (civil liberties) + Heritage Foundation + Federalist Society + American Conservative Union + ADA |
| **FOREIGN POLICY** | AIPAC (Israel) + JStreet + Council on Foreign Relations + ethnic organizations |
| **PROFESSIONAL** | AMA (doctors) + ABA (lawyers) + NEA + AFT (teachers) + AARP (seniors) |

### Lobbying Tactics

| Tactic | Description + Example |
|---|---|
| **DIRECT LOBBYING** | Capitol Hill + agency + White House; ~13,000 registered + ~\\$4.4B 2024 |
| **GRASSROOTS** | Member mobilization + emails/calls/town halls; "astroturfing" |
| **COALITION** | Allied groups together; Koch network + AFL-CIO + Heritage Action |
| **REVOLVING DOOR** | Former officials become lobbyists; ~50% departing senators + ~40% House |
| **EXPERT TESTIMONY** | Congressional testimony + ALEC model bills + think tanks |
| **PAC CONTRIBUTIONS** | Campaign donations (~\\$5K limit per election) |

### Electoral Tactics

| Tactic | Description + Example |
|---|---|
| **PACs** | Limited contributions ~\\$5K; thousands of registered PACs |
| **SUPER PACs** | Unlimited (post-SpeechNow 2010); American Bridge + American Crossroads + Senate Majority + Senate Leadership + Future Forward + MAGA Inc. + America PAC (funded mostly by about \\$240M from Musk) |
| **501(c)(4) DARK MONEY** | Crossroads GPS + CAP + AFP + One Nation + Priorities USA |
| **ENDORSEMENTS + RATINGS** | NRA A-F + ACU + ADA + LCV + NEA |
| **GOTV** | Mobilize favorable voters |
| **ISSUE ADS** | Advocate position without express advocacy |

### Litigation Tactics

| Tactic | Example |
|---|---|
| **TEST CASES** | NAACP Brown v. Board 1954 strategic case selection |
| **AMICUS BRIEFS** | "Friend of court"; SCOTUS cases routinely 30+ |
| **CLASS ACTIONS** | Representative plaintiff sues for class |

### Modern Coalitions

Approximate figures from the 2024 national exit poll:

| Component | Republican (Trump 2024) | Democratic (Harris 2024) |
|---|---|---|
| **EDUCATION** | Non-college voters (diploma divide) | College-educated suburban voters |
| **RACE/ETHNICITY** | White non-college; gains among Latino and Black men | Black, Latino and Asian American majorities (smaller than in 2020) |
| **GENDER** | Men about +13 Trump | Women about +8 Harris |
| **AGE** | Narrowed the gap among voters under 30 | Won voters 18-29 |
| **GEOGRAPHY** | Rural + small towns + much of the Sun Belt | Large cities + many suburbs |
| **RELIGION** | White evangelicals; gains among Catholics | Religiously unaffiliated; Jewish voters |
| **ISSUE PRIORITIES** | Immigration, inflation, tariffs, traditional values | Abortion rights, climate, health care, democracy |
      `
    },
    {
      id: 'govparti7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each campaign finance LAW, CASE or ORGANIZATION to its description (EK 5.11).**`,
      exercise: {
        dropdowns: [
          {
            label: "SUPER PAC — _______:",
            options: ['Banned soft money to national parties and added the "I approve this message" disclaimer to campaign ads', 'Corporations, associations and labor unions have a First Amendment right to make independent political expenditures', 'Committee that may raise unlimited sums for independent expenditures but may not coordinate with candidates', 'Created the Federal Election Commission and the first contribution limits after Watergate', 'Banned all corporate and union spending in federal elections']
          }
        ],
        correctAnswers: ['Committee that may raise unlimited sums for independent expenditures but may not coordinate with candidates'],
        hint1: 'SUPER PAC — independent-expenditure-only committee; grew out of Citizens United and a 2010 lower-court ruling; a type of PAC (EK 5.11.A.3).'
      }
    },
    {
      id: 'govparti7-content-2',
      type: 'text' as const,
      content: `
## Foundational Documents

| Document | Author | Year | Key Argument |
|---|---|---|---|
| **Federalist 10** | Madison | 1787 | Faction; extended republic; multiple competing factions check each other |
| **Federalist 51** | Madison | 1788 | Ambition counter ambition; separation of powers + checks; double security federalism |
| **Federalist 70** | Hamilton | 1788 | Energetic executive; unity in single executive accountable |
| **Federalist 78** | Hamilton | 1788 | Judiciary "least dangerous branch"; life tenure; judicial review |
| **Brutus 1** | Anti-Federalist | 1787 | Federal too powerful + far from people; standing army; large republic too diverse |
| **Constitution** | — | 1787 | Separation of powers + federalism + checks + 1st Amendment foundation |

## Key Supreme Court Cases (required: Citizens United v. FEC; others are enrichment)

| Case | Year | Holding |
|---|---|---|
| **Buckley v. Valeo** | 1976 | "Money = speech"; struck spending limits; upheld contribution limits |
| **First National Bank v. Bellotti** | 1978 | Corporate political speech rights (limited) |
| **Citizens United v. FEC** | 2010 | Corporate 1st Am speech rights for independent expenditures; struck BCRA Section 203 |
| **SpeechNow.org v. FEC** | 2010 (DC Cir.) | Created Super PACs (unlimited individual contributions) |
| **McCutcheon v. FEC** | 2014 | Struck aggregate individual contribution limits |
| **DC v. Heller** | 2008 | 2nd Amendment individual right; NRA litigation |

## SCAR Template for FRQ Structure

When responding to AP FRQs on parties + interest groups, use SCAR:

### S: STATE

State a defensible claim that answers the prompt:
> "Citizens United v. FEC (2010) significantly expanded interest group electoral influence by enabling unlimited corporate independent expenditures."

### C: CITE

Cite specific evidence (a required case or document, plus course concepts):
> "In Citizens United v. FEC (2010), the Supreme Court held that corporations have 1st Amendment speech rights for independent political expenditures, striking BCRA Section 203."

### A: APPLY

Explain with an explicit logical link how and why the evidence supports the claim:
> "Because the ruling removed limits on independent spending, it opened the way for super PACs (SpeechNow.org v. FEC, 2010) and for 501(c)(4) groups that spend without naming donors. Influence therefore shifted toward groups able to raise unlimited sums."

### R: RESPOND

Respond to an opposing or alternative perspective (refute, concede or rebut):
> "Pluralists (Dahl 1961) might reply that super PACs exist on every side, so competition among groups still balances influence, as Madison hoped in Federalist 10. But a very small share of donors supplies a large share of disclosed political money, so that competition is weighted toward the wealthy, the pattern elite theorists (Mills 1956; Gilens and Page 2014) predict."
      `
    },
    {
      id: 'govparti7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each campaign finance LAW, CASE or ORGANIZATION to its description (EK 5.11).**`,
      exercise: {
        dropdowns: [
          {
            label: "CITIZENS UNITED v. FEC (2010, required case) — _______:",
            options: ['Banned soft money to national parties and added the "I approve this message" disclaimer to campaign ads', 'Corporations, associations and labor unions have a First Amendment right to make independent political expenditures', 'Committee that may raise unlimited sums for independent expenditures but may not coordinate with candidates', 'Created the Federal Election Commission and the first contribution limits after Watergate', 'Banned all corporate and union spending in federal elections']
          }
        ],
        correctAnswers: ['Corporations, associations and labor unions have a First Amendment right to make independent political expenditures'],
        hint1: 'CITIZENS UNITED v. FEC (2010) — 5-4 Kennedy; political spending by corporations, associations and unions is protected speech (EK 5.11.A.1.ii).'
      }
    },
    {
      id: 'govparti7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms Vocabulary List

### Faction + Interest Group Theory
- **Faction** — Madison Federalist 10; group united by passion/interest adverse to others
- **Pluralism** — Dahl 1961; multiple competing groups balance each other
- **Elitism** — Mills 1956; interlocking elite controls major decisions
- **Hyperpluralism** — Lowi 1969; too many groups paralyze government
- **Iron triangle**: committee + agency + interest group sub-government in one policy area (EK 2.12.A.1.iv)
- **Issue network** — Heclo 1978; looser groupings of experts + advocates
- **Collective action problem** — Olson 1965; rational individuals don't contribute
- **Free rider** — Olson 1965; benefits without costs
- **Selective benefits** — Olson 1965; member-only benefits to overcome free rider
- **Agency capture** — Stigler 1971; regulated industries influence regulators
- **Two faces of power** — Bachrach + Baratz 1962; visible + invisible (agenda-setting)

### Party System Concepts
- **Duverger's Law** — Duverger 1951; SMD plurality favors two-party system
- **The Party Decides** — Cohen + Karol + Noel + Zaller 2008; party elites control nominations
- **Invisible primary** — pre-primary fundraising + endorsements + media
- **Super Tuesday** — early March; ~12-15 states; ~1/3 delegates
- **Closed primary** — only registered party members vote
- **Open primary** — any voter (including independents) votes
- **Semi-closed primary** — partisans + independents vote
- **Caucus**: party members meet in person to choose delegates (used by some state parties, for example the Iowa Republicans)
- **Critical election** — V.O. Key 1955; sudden durable shift
- **Realignment** — Burnham 1970; periodic ~30-40 years
- **Dealignment** — Wattenberg 1996; voters detach from parties
- **Party loyalty** — voting same party; ~95% in 2024 (1960 ~75%)
- **Ticket-splitting** — voting different parties for different offices

### Polarization Concepts
- **Affective polarization** — Iyengar 2012; emotional dislike more than policy
- **Partisan sort** — Levendusky 2009; voters align with party on most issues
- **Negative partisanship** — Abramowitz + Webster 2016; vote AGAINST opposing party
- **Mega-identity** — Mason 2018 Uncivil Agreement; party identity incorporates race/religion/region/culture
- **Cross-cutting cleavage** — different group memberships pull in different directions

### Modern Coalitions
- **Diploma divide** — college-educated D vs non-college R; ~30+ pt White swing since 1992
- **Gender gap**: women lean D, men lean R; about 20 points in 2024 exit polls
- **Working-class multiracial coalition**: Republican gains among non-college voters of all races, 2016-2024
- **Sun Belt** — Nixon 1968 strategy; Republican South + Southwest
- **New Deal coalition** — FDR 1932-1968 (urban workers + Catholics + Jews + Black + Southern + labor)
- **Reagan Democrats** — White working-class breaking from FDR coalition
- **Rising American electorate** — Judis + Teixeira 2002; Obama coalition (minorities + young + women + college)
      `
    },
    {
      id: 'govparti7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Voting system used in most U.S. elections in which the candidate with the most votes wins the entire district or all of a state's electors (EK 5.5.A.1, 5.8.B.1).",
            answer: 'winner-take-all',
            acceptableAnswers: ['winner-take-all', 'winner take all', 'Winner-take-all', 'Winner take all', 'winner-takes-all', 'plurality', 'first past the post', 'first-past-the-post'],
            hint: 'A structural barrier to third parties, compared with proportional systems.'
          },
          {
            prompt: "1965 BOOK by MANCUR OLSON arguing rational individuals would NOT contribute to collective action without SELECTIVE BENEFITS or SMALL GROUP coordination:",
            answer: 'The Logic of Collective Action',
            acceptableAnswers: ['The Logic of Collective Action', 'Logic of Collective Action', 'logic of collective action', 'LOGIC OF COLLECTIVE ACTION'],
            hint: "The Logic of Collective Action (Mancur Olson, 1965) argues that rational individuals will not pay toward a shared benefit unless the group is small or offers selective benefits only members receive (AARP discounts, AAA roadside help). This free-rider problem is why concentrated interests such as an industry often organize more easily than diffuse ones such as consumers or taxpayers."
          }
        ]
      }
    },
    {
      id: 'govparti7-content-4',
      type: 'text' as const,
      content: `
### Campaign Finance
- **Tillman Act 1907** — banned corporate contributions
- **FECA 1971/74** — disclosure + limits + FEC creation
- **Buckley v. Valeo 1976** — "money = speech"
- **BCRA 2002 McCain-Feingold** — banned soft money + electioneering
- **Citizens United 2010** — corporate independent expenditure rights
- **SpeechNow 2010** — created Super PACs
- **McCutcheon 2014** — struck aggregate individual limits
- **Soft money** — unlimited party contributions (banned BCRA 2002)
- **Electioneering communications** — ads naming candidate (banned then struck)
- **Super PAC** — unlimited independent expenditures
- **501(c)(4) dark money** — unlimited spending without donor disclosure
- **PAC** — limited campaign contributions (\\$5K per election)
- **ALEC** — American Legislative Exchange Council; model bills

### Modern Politics Players
- **AIPAC United Democracy Project**: pro-Israel super PAC; spent heavily in 2024 Democratic House primaries
- **AFL-CIO**: labor federation; endorses mostly Democrats; declining union density
- **NRA**: A-F ratings; financial troubles + LaPierre resignation 2024
- **AARP**: ~38M members; Social Security + Medicare; nonpartisan
- **Podcast campaigning**: in 2024 both presidential campaigns used long-form podcast interviews to reach voters outside traditional news
- **America PAC**: super PAC backing Trump in 2024, funded mainly by about \\$240M from Elon Musk
- **Crossroads GPS** — Karl Rove dark money
- **Americans for Prosperity** — Koch network

> 🔑 Key takeaway: Parties seek power through elections, so their core jobs are recruiting, nominating and mobilizing; interest groups seek influence, so they lobby, litigate and spend in elections. Campaign finance rules decide how that money can flow: contributions to candidates are limited and disclosed, soft money to national parties is banned, and, after Citizens United v. FEC (2010), independent spending by corporations, unions and super PACs is unlimited as long as it is not coordinated with a campaign. On the exam, connect these facts to Federalist 10 (many competing factions) and Federalist 51 (checks and balances), and build each argument with SCAR: state a claim, cite evidence, apply it, and respond to an opposing view.
      `
    },
    {
      id: 'govparti7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which statement describes Citizens United v. FEC (2010), the required case on campaign finance?",
            options: [
              "Corporate and union independent spending is protected speech",
              "Corporations may give unlimited sums directly to candidates",
              "Super PACs must disclose donors within 24 hours or be dissolved",
              "Congress may ban all election ads paid for by unions and corporations",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.11.A.1.ii: CITIZENS UNITED v. FEC (2010, required case) held that political spending by corporations, associations and labor unions is a form of protected speech under the First Amendment, striking BCRA limits on their INDEPENDENT expenditures. It did not allow unlimited direct contributions to candidates (those limits remain), it did not create a 24-hour disclosure rule, and it struck down rather than upheld limits on corporate and union election ads.'
          }
        ]
      }
    },
    {
      id: 'govparti7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Approximate TOTAL SPENDING on 2024 FEDERAL ELECTIONS in BILLIONS USD per OpenSecrets, to the nearest billion (record cycle):",
            answer: '16',
            acceptableAnswers: ['16', '16B', '\\$16B', '\\$16 billion', '~\\$16B', '\\$16', '16 billion', '15.9', '\\$15.9B', '\\$15.9 billion'],
            hint: "OpenSecrets projected about \\$15.9 billion for 2024 federal races (presidential and congressional), a record, up from about \\$14 billion in 2020. Outside groups, mostly super PACs, spent more than \\$5 billion. Growth since 2010 reflects Citizens United, SpeechNow and McCutcheon."
          }
        ]
      }
    },
    {
      id: 'govparti7-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each campaign finance LAW, CASE or ORGANIZATION to its description (EK 5.11).**`,
      exercise: {
        dropdowns: [
          {
            label: "BIPARTISAN CAMPAIGN REFORM ACT (2002) — _______:",
            options: ['Banned soft money to national parties and added the "I approve this message" disclaimer to campaign ads', 'Corporations, associations and labor unions have a First Amendment right to make independent political expenditures', 'Committee that may raise unlimited sums for independent expenditures but may not coordinate with candidates', 'Created the Federal Election Commission and the first contribution limits after Watergate', 'Banned all corporate and union spending in federal elections']
          }
        ],
        correctAnswers: ['Banned soft money to national parties and added the "I approve this message" disclaimer to campaign ads'],
        hint1: 'BCRA (McCain-Feingold) 2002 — an effort to ban soft money and reduce attack ads with the "Stand by Your Ad" provision (EK 5.11.A.1.i).'
      }
    },
    {
      id: 'govparti7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the relationship between MADISON's vision in FEDERALIST 10 + 51 + the MODERN AMERICAN PARTY SYSTEM + INTEREST GROUP UNIVERSE + KEY CASES (Buckley 1976 + Citizens United 2010, a required case + SpeechNow 2010 + McCutcheon 2014) to evaluate whether MADISON's CONSTITUTIONAL DESIGN is FUNCTIONING AS INTENDED. Which response BEST CAPTURES the COMPREHENSIVE ANALYSIS using SCAR template?",
            options: [
              "It argues Madison's design still works in part through competing groups and checks, but Citizens United-era money and nationalized parties strain his controls on faction.",
              "It argues Madison's design works perfectly, since Buckley and Citizens United ended outside money and Janus strengthened public unions and interest groups as a check on faction.",
              "It argues Madison's design has collapsed entirely, since Federalist 51 banned parties and the courts have struck every campaign finance law on the books.",
              "It argues Madison's design works only in part, but it summarizes each case's facts and vote count without connecting the cases to factions or parties.",
            ],
            correctAnswer: 0,
            explanation: "A strong SCAR answer: STATE that Madison's design still works in part but is under strain. CITE Federalist 10 (an extended republic of many competing factions), Federalist 51 (ambition counteracting ambition), and Buckley v. Valeo, Citizens United v. FEC, SpeechNow and McCutcheon, which removed limits on independent spending and on total giving. APPLY: thousands of groups still compete and the branches still check each other, but unlimited outside money and sorted, nationalized parties concentrate influence. RESPOND: pluralists reply that money flows to all sides and voters still decide. The option saying those cases ended outside money reverses them, Federalist 51 bans nothing, and summarizing facts without linking them to factions is not analysis."
          }
        ]
      }
    }
  ]
}
