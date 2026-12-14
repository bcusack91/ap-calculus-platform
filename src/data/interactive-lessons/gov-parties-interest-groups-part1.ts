export const govPartiesInterestGroupsPart1Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti1-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 1 of 7 — Core Concepts**

---

| Section |
|---|
| Political parties — definition (organized groups seeking POWER through ELECTIONS); 5 functions (recruitment + nomination + platform + organization + GOTV); contrast with INTEREST GROUPS (seek INFLUENCE not power) |
| TWO-PARTY SYSTEM in US — Duverger's Law (1951; single-member plurality favors 2 parties); Republican (1854-) + Democratic (1828-); third parties usually FAIL but can SHIFT major party policies (Perot 1992; Wallace 1968; Anderson 1980; Nader 2000) |
| Major party HISTORY: 1st Federalists vs Democratic-Republicans (1790s) → 2nd Democrats vs Whigs (1828-1850s) → 3rd Republicans vs Democrats (1854-) → MAJOR REALIGNMENTS (1860 + 1896 + 1932 + the post-1960s South; debate over 2016-2024) |
| Interest groups — categories (ECONOMIC: business + labor + professional + agriculture; PUBLIC INTEREST: environmental + civil rights + good government; SINGLE-ISSUE: NRA + AARP + Sierra Club; IDEOLOGICAL: liberal/conservative; FOREIGN POLICY: AIPAC) |
| FREE RIDER PROBLEM (Mancur Olson 1965 The Logic of Collective Action) — large groups struggle because individuals benefit without contributing; PIG explanation; SELECTIVE BENEFITS solve free rider problem |

> 🔑 Key idea: Political parties and interest groups both link citizens to government, but they want different things. A party is an organized group that tries to win elections so it can gain power and control government; to do that it recruits candidates, nominates them, writes a platform, builds an organization and mobilizes voters. An interest group seeks influence over policy without running its own candidates. The United States has a two-party system largely because of its election rules: single-member, winner-take-all districts reward only the top finisher, so minor parties rarely win seats (Duverger's Law), although they can push a major party to adopt their issues. The two major parties have changed through several party systems and realignments. Interest groups come in several types (economic, public interest, single-issue, ideological, foreign policy), and large groups must overcome the free-rider problem.
      `
    },
    {
      id: 'govparti1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: parties and interest groups**`,
      exercise: {
        questions: [
          {
            question: "According to the overview, what is the key difference between political parties and interest groups?",
            options: [
                "Interest groups nominate candidates, while parties lobby officials between elections",
                "Only parties may legally spend money to support candidates for federal office",
                "Parties operate only nationally, and interest groups operate only in the states",
                "Parties seek power by winning elections; interest groups seek to influence policy"
            ],
            correctAnswer: 3,
            explanation: "The overview defines parties as organized groups seeking POWER through ELECTIONS, while interest groups seek INFLUENCE on policy without seeking power directly. Parties, not interest groups, nominate candidates; both work at national and state levels; and interest groups also spend money in elections, for example through PACs."
          }
        ]
      }
    },
    {
      id: 'govparti1-content',
      type: 'text' as const,
      content: `
## What Is a Political Party?

A **POLITICAL PARTY** is an ORGANIZED GROUP seeking POWER through ELECTIONS by:

1. **RECRUITMENT** — finding + recruiting candidates for office
2. **NOMINATION** — choosing nominees via primaries + caucuses + conventions
3. **PLATFORM** — creating policy positions + party platform
4. **ORGANIZATION** — state parties + DNC/RNC + national committees + party infrastructure
5. **GOTV** — getting out the vote on Election Day; voter mobilization + turnout operations

### Parties vs Interest Groups

| Feature | Parties | Interest Groups |
|---|---|---|
| **GOAL** | Win ELECTIONS to gain POWER | Influence POLICY |
| **APPROACH** | Run candidates under party label | Lobby + endorse + rate + GOTV |
| **SCOPE** | Broad coalition + multiple issues | Often narrow + specific issues |
| **STRUCTURE** | National + state + local + DNC/RNC | Organizational membership-based |
| **ACCOUNTABILITY** | Voters can punish in elections | Members can leave; donors withdraw |

## Two-Party System

### Duverger's Law

**Maurice Duverger (1951)** — French political scientist; theorized that ELECTORAL SYSTEM SHAPES PARTY SYSTEM:
- **SINGLE-MEMBER PLURALITY** + **WINNER-TAKE-ALL** → favors TWO PARTIES (US, UK pre-2010)
- **PROPORTIONAL REPRESENTATION** → favors MULTI-PARTY systems (Germany, Israel, Netherlands)
- **MIXED SYSTEMS** → produce intermediate results (Mexico, NZ, Japan)

### Why US Has Two Parties

- **CONSTITUTIONAL DESIGN** — single-member House districts + Electoral College winner-take-all
- **STATE LAWS** — ballot access requirements favor major parties
- **CAMPAIGN FINANCE** — major parties have institutional advantages
- **HISTORICAL PRECEDENT** — Republican + Democratic since 1854; voters habituated to choice
- **WASTED VOTE** dynamic — voters reluctant to vote for third parties

### Third Parties + Influence

Despite two-party dominance, third parties have INFLUENCED American politics:

| Year | Third Party | Vote % | Outcome |
|---|---|---|---|
| **1912** | Theodore Roosevelt's Bull Moose | 27.4% | Split GOP; Wilson won |
| **1948** | Strom Thurmond Dixiecrats | 2.4% | Won 4 Deep South states |
| **1968** | George Wallace American Independent | 13.5% | Won 5 Deep South states |
| **1980** | John Anderson Independent | 6.6% | Showed center-right discontent |
| **1992** | Ross Perot Reform | 18.9% | Influenced Clinton balanced budget |
| **2000** | Ralph Nader Green | 2.7% | May have cost Gore Florida |
| **2024** | RFK Jr. Independent (suspended) | <1% | Endorsed Trump |

**THIRD PARTY ROLES** — (1) "SAFETY VALVE" for discontent; (2) ISSUE INTRODUCTION (Perot debt; Greens environment); (3) SPOILER potential (Nader 2000); (4) MAJOR PARTY ABSORPTION (Bull Moose Progressives mostly absorbed back into GOP)
      `
    },
    {
      id: 'govparti1-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Electoral system, used in many democracies, that gives parties seats in proportion to their share of the vote, unlike U.S. winner-take-all districts (EK 5.5.A.1).",
            answer: 'proportional representation',
            acceptableAnswers: ['proportional representation', 'Proportional representation', 'proportional', 'PR', 'proportional system'],
            hint: 'Under it, a party winning 15% of the vote gets about 15% of the seats, so third parties survive.'
          },
          {
            prompt: "1992 INDEPENDENT CANDIDATE (later Reform Party founder) won 18.9% popular vote highlighting BALANCED BUDGET concerns; influenced Clinton's deficit focus.",
            answer: 'Ross Perot',
            acceptableAnswers: ['Ross Perot', 'Perot', 'ross perot', 'PEROT', 'H. Ross Perot', 'Henry Ross Perot'],
            hint: 'ROSS PEROT (1930-2019) — Texas billionaire (EDS founder); ran 1992 as INDEPENDENT (then Reform Party 1996); 1992 won 18.9% of popular vote (highest 3rd party since TR 1912 27.4%); zero electoral votes (uniformly spread); influenced Clinton balanced budget focus + deficit reduction; ran again 1996 as Reform Party (8.4%); famous for "giant sucking sound" criticism of NAFTA; demonstrated that 3rd parties can shift major party policies even without winning electoral votes.'
          }
        ]
      }
    },
    {
      id: 'govparti1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the FUNCTIONS of POLITICAL PARTIES in American democracy. Which response BEST CAPTURES the 5 KEY FUNCTIONS + EVIDENCE from MODERN American politics?",
            options: [
              "It explains recruitment, nomination, platform building, organizing and mobilizing voters, with examples like the Hill committees, primaries and party GOTV drives.",
              "It lists lobbying, judicial review, rulemaking, treaty negotiation and law enforcement as party functions, citing a DNC power to veto bills in Congress.",
              "It explains that parties only raise money for candidates, since primaries, platforms and voter outreach are now run entirely by the FEC.",
              "It describes party history from Jefferson to Jackson in detail, with names and dates, but never identifies functions or modern evidence.",
            ],
            correctAnswer: 0,
            explanation: "A strong response names the five functions and ties each to modern evidence. Parties recruit candidates (the Hill committees such as the DCCC and NRCC look for strong challengers), nominate them through primaries, caucuses and conventions, write a platform at the national convention, organize at the national, state and local levels, and mobilize voters with get-out-the-vote drives built on voter files. The response listing lobbying, judicial review and rulemaking confuses parties with interest groups and the branches, and the DNC has no veto over bills. Parties do far more than raise money, and the FEC enforces campaign finance law rather than running primaries. A history of names and dates with no functions or modern evidence misses the prompt."
          }
        ]
      }
    },
    {
      id: 'govparti1-content-2',
      type: 'text' as const,
      content: `
## Major Party History

### 1st Party System (1790s-1820s)

- **FEDERALISTS** (Hamilton + Adams) — strong central government + pro-British + commercial elite + New England base
- **DEMOCRATIC-REPUBLICANS** (Jefferson + Madison) — states' rights + pro-French + agrarian + South/West base
- **CRITICAL ELECTIONS** — 1796 Adams win + 1800 Jefferson win
- **ERA OF GOOD FEELINGS** (1817-1825) — Federalists collapsed after War of 1812 + Hartford Convention (treason associations)
- **CRITICAL DECISION** — 1824 Adams won via House (corrupt bargain claim by Jackson)

### 2nd Party System (1828-1850s)

- **DEMOCRATS** (Jackson + Van Buren) — Jacksonian Democracy + populist + spoils system + states' rights + South/frontier base
- **WHIGS** (Clay + Webster + later Lincoln) — pro-Bank + tariffs + internal improvements + Northern + commercial
- **CRITICAL ELECTIONS** — 1828 Jackson + 1840 Harrison (only Whig win) + 1844 Polk + 1848 Taylor
- **WHIG COLLAPSE** — over slavery (1850s); Republicans replaced

### 3rd Party System (1854-1896) and Later Realignments (Democrats vs Republicans to the present)

- **REPUBLICANS** founded 1854 (anti-slavery; absorbed Whigs + Free Soilers + Liberty Party)
- **DEMOCRATS** continued (split into Northern + Southern wings 1860 over slavery)
- **1860 LINCOLN** — Republicans won; Civil War coalition
- **1896 MCKINLEY** — GOP industrial era ascendancy
- **1932 FDR** — New Deal Democratic coalition (urban workers + Catholics + Jews + Black Americans + Southern whites + farmers + intellectuals + labor)
- **1968 NIXON** — Sun Belt + Southern Strategy realignment; GOP coalition shift
- **2016-2024** — Republicans gained among non-college voters of all races; scholars debate whether this is a realignment in V.O. Key's sense (1955) or a gradual shift of the kind David Mayhew (2002) argues is more typical
      `
    },
    {
      id: 'govparti1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Why do winner-take-all, single-member districts make it hard for third parties to win seats in the United States?",
            options: [
              "A party must finish first to win anything, so minor-party votes earn no seats",
              "Third parties are barred by the Constitution from holding seats in Congress or the Electoral College",
              "Proportional representation gives seats only to parties that win at least half the vote nationwide",
              "Federal law requires every candidate to be nominated by either the Democratic or Republican Party",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.5.A.1: in comparison to proportional systems, WINNER-TAKE-ALL voting districts serve as a structural barrier to third-party and independent candidates — only the top finisher wins, so a party with 15% everywhere can win nothing, and voters avoid "wasting" votes. (Political scientists call this pattern Duverger\'s Law.) The Constitution does not bar third parties, proportional representation awards seats in proportion to vote share, and no law limits nominations to the two major parties.'
          }
        ]
      }
    },
    {
      id: 'govparti1-content-3',
      type: 'text' as const,
      content: `
## Interest Group Categories

### Economic Interest Groups

| Category | Major Examples |
|---|---|
| **BUSINESS** | US Chamber of Commerce, NFIB, NAM, Business Roundtable, AHIP, PhRMA, API |
| **LABOR** | AFL-CIO (union of unions), SEIU, UAW, Teamsters, NEA + AFT (teachers) |
| **PROFESSIONAL** | AMA (doctors), ABA (lawyers), AICPA (accountants), engineers |
| **AGRICULTURE** | Farm Bureau, National Farmers Union, commodity groups (NCBA cattle; AFBF wheat) |

### Public Interest Groups

| Category | Major Examples |
|---|---|
| **ENVIRONMENTAL** | Sierra Club, NRDC, EDF, LCV, Greenpeace, Audubon |
| **CIVIL RIGHTS** | NAACP, ACLU, La Raza/UnidosUS, Asian Americans Advancing Justice |
| **GOOD GOVERNMENT** | Common Cause, League of Women Voters, Public Citizen |
| **CONSUMER** | Consumer Federation, Consumer Reports |

### Single-Issue Groups

| Issue | Major Examples |
|---|---|
| **GUN RIGHTS/CONTROL** | NRA + Gun Owners of America vs Brady Campaign + Everytown |
| **ABORTION** | NRLC + SBA Pro-Life vs Planned Parenthood + NARAL + EMILY's List |
| **SENIORS** | AARP (~38M members; one of largest interest groups) |
| **VETERANS** | American Legion, VFW, IAVA |

### Ideological Groups

| Ideology | Major Examples |
|---|---|
| **LIBERAL/PROGRESSIVE** | ADA (Americans for Democratic Action), MoveOn, Indivisible, Working Families |
| **CONSERVATIVE** | Heritage Foundation, AFP (Americans for Prosperity, Koch), Club for Growth, FRC (Family Research Council) |
| **LIBERTARIAN** | Cato Institute, Reason Foundation |

### Foreign Policy Groups

| Focus | Major Examples |
|---|---|
| **ISRAEL** | AIPAC + JINSA + ZOA |
| **CUBA** | Cuban American National Foundation |
| **CHINA** | US-China Business Council vs human rights groups |
| **EU** | European-American Business Council |

## Free Rider Problem + Mancur Olson

**MANCUR OLSON (1965) — The Logic of Collective Action** — landmark text on collective action problem:

- **CENTRAL INSIGHT** — large groups struggle to organize because individuals can BENEFIT FROM PUBLIC GOODS WITHOUT CONTRIBUTING
- **EXAMPLE** — environmental policy benefits everyone; why pay Sierra Club dues when you'll benefit anyway?
- **SMALL GROUPS** organize more easily — each member's contribution makes more difference; shirking more visible

### Solutions to Free Rider Problem

- **SELECTIVE BENEFITS** — exclusive benefits only members get
  - **AARP magazine + travel discounts + insurance**
  - **AAA roadside service + maps + insurance**
  - **Farm Bureau insurance + market services**
  - **Sierra Club outings + magazine + recreation**
  - **NRA insurance + magazine + range access**
- **SOCIAL SOLIDARITY** — friendships + community + sense of belonging
- **PURPOSIVE BENEFITS** — ideological satisfaction; "doing the right thing"
- **COERCION** — closed shops + union dues (now limited by Janus v. AFSCME 2018)
      `
    },
    {
      id: 'govparti1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "POLITICAL ECONOMIST whose 1965 book THE LOGIC OF COLLECTIVE ACTION explains FREE RIDER PROBLEM in INTEREST GROUPS.",
            answer: 'Mancur Olson',
            acceptableAnswers: ['Mancur Olson', 'Olson', 'mancur olson', 'M. Olson', 'OLSON', 'Mancur Olson Jr.'],
            hint: 'MANCUR OLSON (1932-1998) — American political economist; THE LOGIC OF COLLECTIVE ACTION (1965) explains FREE RIDER PROBLEM; central insight: large groups struggle to organize because individuals can BENEFIT FROM PUBLIC GOODS WITHOUT CONTRIBUTING; small groups organize more easily; SOLUTIONS — SELECTIVE BENEFITS (AARP magazine + travel discounts; AAA roadside service; Farm Bureau insurance; Sierra Club outings; NRA insurance) + SOCIAL SOLIDARITY + PURPOSIVE BENEFITS + COERCION (limited by Janus v. AFSCME 2018); foundational text for political science.'
          }
        ]
      }
    },
    {
      id: 'govparti1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each INTEREST GROUP CATEGORY to its EXAMPLES.**`,
      exercise: {
        dropdowns: [
          {
            label: "ECONOMIC — BUSINESS interest groups: _______:",
            options: ['US Chamber of Commerce + NFIB + NAM + Business Roundtable + AHIP + PhRMA + API', 'AFL-CIO + SEIU + UAW + Teamsters + NEA + AFT (teachers)', 'Sierra Club + NRDC + EDF + LCV + Greenpeace + Audubon', 'NAACP + ACLU + La Raza/UnidosUS + Asian Americans Advancing Justice', 'AARP (~38M members) + American Legion + VFW + IAVA']
          },
          {
            label: "MEMBERSHIP — SENIOR + VETERANS groups: _______:",
            options: ['US Chamber of Commerce + NFIB + NAM + Business Roundtable + AHIP + PhRMA + API', 'AFL-CIO + SEIU + UAW + Teamsters + NEA + AFT (teachers)', 'Sierra Club + NRDC + EDF + LCV + Greenpeace + Audubon', 'NAACP + ACLU + La Raza/UnidosUS + Asian Americans Advancing Justice', 'AARP (~38M members) + American Legion + VFW + IAVA']
          }
        ],
        correctAnswers: ['US Chamber of Commerce + NFIB + NAM + Business Roundtable + AHIP + PhRMA + API', 'AARP (~38M members) + American Legion + VFW + IAVA'],
        hint1: 'BUSINESS INTEREST GROUPS — US Chamber of Commerce (largest business federation; ~3M businesses); NFIB (National Federation of Independent Business; small business focus); NAM (National Association of Manufacturers); Business Roundtable (CEOs of major corporations); AHIP (insurance); PhRMA (pharmaceutical); API (American Petroleum Institute oil + gas); central to lobbying + campaign finance; Republican-leaning historically though split on some issues.',
        hint2: 'AARP (formerly American Association of Retired Persons; ~38M members; one of LARGEST interest groups; powerful voice on Social Security + Medicare); American Legion (founded 1919; one of the largest veterans groups); VFW (Veterans of Foreign Wars; ~1.5M members); IAVA (Iraq + Afghanistan Veterans of America); single-issue/membership groups; AARP especially powerful in retirement policy debates.'
      }
    },
    {
      id: 'govparti1-content-4',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Parties seek power by winning elections; interest groups seek influence over policy. Winner-take-all, single-member districts make it hard for third parties to win seats, so their main effect is to pressure the major parties, as Ross Perot's 1992 campaign did on the deficit. Democrats and Republicans have competed since the 1850s, but each party's coalition has shifted in realignments such as 1860, 1896, 1932 and the gradual move of the South after the 1960s. Interest groups differ in whom they represent, and the hardest to organize are large groups seeking public goods, because people can enjoy the benefits without paying. Mancur Olson showed that groups overcome this free-rider problem with selective benefits (such as AARP discounts), along with social and purposive rewards.
      `
    },
    {
      id: 'govparti1-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each INTEREST GROUP CATEGORY to its EXAMPLES.**`,
      exercise: {
        dropdowns: [
          {
            label: "PUBLIC INTEREST — ENVIRONMENTAL groups: _______:",
            options: ['US Chamber of Commerce + NFIB + NAM + Business Roundtable + AHIP + PhRMA + API', 'AFL-CIO + SEIU + UAW + Teamsters + NEA + AFT (teachers)', 'Sierra Club + NRDC + EDF + LCV + Greenpeace + Audubon', 'NAACP + ACLU + La Raza/UnidosUS + Asian Americans Advancing Justice', 'AARP (~38M members) + American Legion + VFW + IAVA']
          }
        ],
        correctAnswers: ['Sierra Club + NRDC + EDF + LCV + Greenpeace + Audubon'],
        hint1: 'ENVIRONMENTAL GROUPS — Sierra Club (founded 1892 by John Muir; ~3.5M members); NRDC (Natural Resources Defense Council; legal advocacy); EDF (Environmental Defense Fund); LCV (League of Conservation Voters; tracks votes + endorses); Greenpeace (international direct action); Audubon (bird + habitat focus); central to climate change lobbying + endorsements + GOTV; Democratic-leaning.'
      }
    }
  ]
}
