export const govPartiesInterestGroupsPart3Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti3-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Modern Republican coalition (non-college voters of all races + white evangelicals + Sun Belt + small business + rural) |
| Modern Democratic coalition (college-educated suburban + Black, Latino and Asian American voters + young + urban + public sector + organized labor) |
| Major interest group case studies (NRA gun rights; AARP seniors; AIPAC pro-Israel; AFL-CIO labor; Chamber of Commerce business; Sierra Club + LCV environment) |
| Iron triangles + issue networks (sub-government model; agriculture iron triangle USDA + ag committees + Farm Bureau; defense MIC; Heclo 1978 issue networks) |
| Pluralism vs elitism vs hyperpluralism debates (Dahl 1961 Who Governs; Mills 1956 Power Elite; Lowi 1969 End of Liberalism; Bachrach + Baratz 1962 Two Faces of Power) |

> 🔑 Key idea: This part looks at who supports each party today, which interest groups matter most, and three theories of how group power works. Since 2016 the Republican coalition has grown among working-class voters without college degrees of every race, alongside its base of white evangelicals, rural voters and the South; 2024 exit polls showed gains among Latino and Black men. The Democratic coalition relies on college-educated suburban voters (especially women), Black, Latino and Asian American voters, young and urban voters, public-sector workers and union members. Case studies of the NRA, AARP, the AFL-CIO, the Chamber of Commerce and environmental groups show how groups use members, money and ratings. Iron triangles link a committee, an agency and an interest group in one policy area; issue networks are looser. Pluralists, elite theorists and hyperpluralists disagree about whether group competition serves the public.
      `
    },
    {
      id: 'govparti3-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: modern party coalitions**`,
      exercise: {
        questions: [
          {
            question: "According to the overview, which group became a growing part of the REPUBLICAN coalition in 2016 and 2024?",
            options: [
                "College-educated suburban voters, especially women",
                "Public-sector workers and union members",
                "Non-college working-class voters of all races",
                "Young voters living in large cities"
            ],
            correctAnswer: 2,
            explanation: "The overview describes the modern Republican coalition as WORKING-CLASS MULTIRACIAL: non-college voters across races, with gains among Latino and Black men in 2024. College-educated suburban voters, the public sector and organized labor, and young urban voters are listed as parts of the Democratic coalition."
          }
        ]
      }
    },
    {
      id: 'govparti3-content',
      type: 'text' as const,
      content: `
Figures are approximate 2024 exit-poll estimates (Edison Research).

## Modern Republican Coalition (2024)

| Component | Pattern |
|---|---|
| **NON-COLLEGE VOTERS** | Leaned Republican across races; education gap widened since 2016 |
| **LATINO VOTERS** | About 46% Trump; Latino men about 55% |
| **BLACK MEN** | About 21% Trump |
| **WHITE EVANGELICALS** | About 80% Republican (2016-2024) |
| **SUN BELT + SOUTH** | Shifted Republican gradually after the 1960s |
| **RURAL** | About 64% Trump |
| **SMALL BUSINESS** | NFIB-aligned; tax and regulatory relief priorities |
| **ISSUE PRIORITIES** | Immigration enforcement, tariffs, economic nationalism |

## Modern Democratic Coalition (2024)

| Component | Pattern |
|---|---|
| **COLLEGE-EDUCATED SUBURBAN** | Especially women; white college graduates about 53-45 Harris |
| **VOTERS OF COLOR** | Black about 86%, Latino about 52%, Asian American about 54% Harris; margins smaller than in 2020 |
| **YOUNG (18-29)** | About 54-43 Harris (Biden +24 in 2020) |
| **URBAN** | Large cities 60%+ Harris |
| **PUBLIC SECTOR** | Government employees + teachers (NEA + AFT) |
| **ORGANIZED LABOR** | Union density about 35% (1950s) → 10% (2024) |
| **GENDER GAP** | Women +8 Harris; men +13 Trump |
      `
    },
    {
      id: 'govparti3-content-2',
      type: 'text' as const,
      content: `
## Major Interest Group Case Studies

### NRA (National Rifle Association)

- **MEMBERSHIP**: about 4 million (self-reported; outside estimates are lower)
- **FOUNDED** 1871 (originally for marksmanship); political turn ~1977 Cincinnati Revolt
- **A-F GRADING**: its ratings carry weight in Republican primaries and help hold most Republican lawmakers to gun-rights positions
- **LITIGATION ALLY** — DC v. Heller (2008) individual right; McDonald v. Chicago (2010) incorporation; NYSRPA v. Bruen (2022) carry rights
- **FINANCIAL TROUBLES** since 2018 — NY AG investigation; Wayne LaPierre resigned 2024; reduced political spending

### AARP (American Association of Retired Persons)

- **MEMBERSHIP** — ~38M (one of LARGEST interest groups)
- **SOCIAL SECURITY + MEDICARE** advocacy: defends program benefits and funding
- **NONPARTISAN**: does not endorse candidates or give to campaigns
- **POWER** — Social Security is called the "third rail" of politics; AARP supported both Medicare Part D (2003) and the ACA (2010)
- **MEMBERSHIP BENEFITS** — magazine + travel + insurance discounts (selective benefits per Olson 1965)

### AIPAC (American Israel Public Affairs Committee)

- **PRO-ISRAEL** lobby with support in both parties
- **UNITED DEMOCRACY PROJECT** (its super PAC, formed in 2021): spent more than \\$20M in two 2024 Democratic House primaries; both incumbents it opposed, Reps. Cori Bush (MO-1) and Jamaal Bowman (NY-16), lost
- **DEBATE**: critics argue a national group with large donors has outsized influence in local primaries; supporters argue it is lawful advocacy on an issue many voters care about

### AFL-CIO

- **MEMBERSHIP** — ~12M (federation of 60 unions)
- **LABOR COORDINATION** — political endorsements + GOTV + member education
- **DEMOCRATIC-ALIGNED**: endorses mostly Democrats (Harris in 2024)
- **DECLINE** — union density 1955 35% → 2024 10%; private sector 6%; public sector 32%
- **JANUS v. AFSCME (2018)** — struck mandatory union dues for public employees; weakened public sector unions

### US Chamber of Commerce

- **LARGEST** business federation; ~3M businesses
- **REPUBLICAN-LEANING** historically; backs some Democrats
- **POLICY PRIORITIES**: tax cuts + regulatory relief + free trade + tort reform
- **STATE CHAMBERS** + local chambers extend influence
- **INDEPENDENCE**: has disagreed with presidents of both parties, for example over tariffs

### Sierra Club + LCV (League of Conservation Voters)

- **SIERRA CLUB** founded 1892 by John Muir; ~3.5M members
- **LCV** — endorsements + ratings + GOTV; tracks every member of Congress
- **DEMOCRATIC-ALIGNED** — climate change + clean energy + environmental protection
      `
    },
    {
      id: 'govparti3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Approximate UNION DENSITY (% of workers in unions) in US in 2024 — declined from ~35% in 1955.",
            answer: '10',
            acceptableAnswers: ['10', '10%', '~10', '~10%', '10 percent'],
            hint: "About 10% of U.S. wage and salary workers belonged to unions in 2024 (Bureau of Labor Statistics), down from roughly a third in the mid-1950s. The rate is about 6% in the private sector but about 32% in the public sector. Janus v. AFSCME (2018) ended mandatory fees for public-sector workers who choose not to join a union."
          }
        ]
      }
    },
    {
      id: 'govparti3-content-3',
      type: 'text' as const,
      content: `
## Iron Triangles + Issue Networks

### Iron Triangles (Sub-Government Model)

Political scientists call these stable **sub-governments** "iron triangles." Critics such as **Theodore Lowi** (*The End of Liberalism*, 1969) argued that such arrangements let narrow interests dominate a policy area:

\`\`\`
        CONGRESSIONAL COMMITTEE
       (subcommittee actually)
              /  \\
             /    \\
            /      \\
           /        \\
   BUREAUCRATIC ── INTEREST
       AGENCY       GROUP
\`\`\`

**KEY DYNAMIC** — 3 actors share interests + exchange resources:
- **COMMITTEE** wants reelection + campaign donations + member benefits
- **AGENCY** wants budget + autonomy + bureaucratic survival
- **INTEREST GROUP** wants favorable policy + access

### Classic Iron Triangle Examples

| Iron Triangle | Committee | Agency | Interest Group |
|---|---|---|---|
| **AGRICULTURE** | House/Senate Ag committees | USDA | Farm Bureau + commodity groups |
| **DEFENSE (MIC)** | Armed Services committees | DOD | Lockheed + Boeing + RTX |
| **VETERANS** | VA committees | Department of Veterans Affairs | American Legion + VFW |
| **EDUCATION** | Education committees | Department of Education | NEA + AFT |

### Issue Networks (Hugh Heclo 1978)

**HUGH HECLO (1978)** — Issue Networks and the Executive Establishment — challenged iron triangle theory; argued modern policy involves LOOSER groupings:

| Iron Triangle | Issue Network |
|---|---|
| **3 actors** | Many actors |
| **Closed** | Open |
| **Stable membership** | Fluid membership |
| **Shared interests** | Mixed interests |
| **Specialized** | Diverse expertise |
| **Hidden** | More transparent |

**ISSUE NETWORK ACTORS** — experts + advocates + think tanks + journalists + academics + agency officials + congressional staff + interest groups across many topics; broader than iron triangles; more accurate description of modern complex policy areas

**TREND**: many policy areas have moved from iron triangles to issue networks because of:
- Increased media coverage
- More interest groups (advocacy explosion since 1970s)
- More congressional staff + complex policy
- Sunshine laws + transparency requirements
      `
    },
    {
      id: 'govparti3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What is an iron triangle?",
            options: [
              "An alliance of an interest group, a congressional committee and an agency",
              "A temporary coalition of many groups that forms around one issue and then dissolves",
              "A three-way split in the Supreme Court in which no opinion wins a majority of justices",
              "A partnership of the president, the Speaker and the Senate majority leader on the budget",
            ],
            correctAnswer: 0,
            explanation: 'EK 2.12.A.1.iv and 5.6.A.2: an IRON TRIANGLE is an alliance of congressional committees, bureaucratic agencies and interest groups that are prominent in a specific policy area (e.g., agriculture committees + USDA + farm groups). A temporary coalition around one issue is an ISSUE NETWORK (EK 2.12.A.1.v). The other two options describe a fractured Court and a leadership summit, neither of which is an iron triangle.'
          }
        ]
      }
    },
    {
      id: 'govparti3-content-4',
      type: 'text' as const,
      content: `
## Pluralism vs Elitism vs Hyperpluralism

### Pluralism (Robert Dahl 1961)

- **ROBERT DAHL** — Who Governs? Democracy and Power in an American City (1961)
- **NEW HAVEN STUDY** — found multiple competing groups + issue-specific influence
- **JAMES MADISON** Federalist 10 (1787) — extended republic + diverse factions check each other
- **PLURALIST CLAIM** — democratic + diverse + groups balance each other; no single dominant group
- **MODERN PLURALISM** — acknowledges INEQUALITIES but maintains MULTIPLE groups + ACCESS POINTS

### Elitism (C. Wright Mills 1956)

- **C. WRIGHT MILLS** — The Power Elite (1956) — landmark sociological text
- **CLAIM** — small INTERLOCKING ELITE (corporate + military + political) controls major decisions
- **EVIDENCE** — interlocking directorates + revolving door + shared social backgrounds + Yale/Harvard/Princeton networks
- **MODERN ELITISTS** — Bartels (Unequal Democracy 2008); Gilens + Page (Affluence + Influence 2014); Gilens (Wealth + Influence 2012)
- **GILENS + PAGE FINDING** — average voter preferences correlate ~0 with policy outcomes; economic elite + business interest groups correlate strongly

### Hyperpluralism (Theodore Lowi 1969)

- **THEODORE LOWI** — The End of Liberalism (1969)
- **CLAIM** — TOO MANY COMPETING groups paralyze government + serve NO CLEAR PUBLIC INTEREST
- **INTEREST GROUP LIBERALISM** — government becomes captured by competing demands; cannot prioritize
- **CONSEQUENCE** — democratic accountability suffers; bureaucratic discretion expands

### Two Faces of Power (Bachrach + Baratz 1962)

- **PETER BACHRACH + MORTON BARATZ** — Two Faces of Power (1962)
- **VISIBLE FACE** — decisions made on issues
- **INVISIBLE FACE** — issues kept OFF the agenda (non-decisions)
- **CRITICISM OF DAHL** — pluralist studies miss agenda-setting power
- **EXAMPLES** — corporate power to keep certain issues off the agenda; class-based bias in what gets debated

### Modern Political Science Synthesis

Most modern political scientists use a MODIFIED PLURALIST framework:
- **MULTIPLE GROUPS** with varying influence (basic pluralist insight)
- **SYSTEMATIC BIAS** toward wealthy + organized + sophisticated (elitist insight)
- **AGENDA-SETTING POWER** important (Bachrach + Baratz insight)
- **COLLECTIVE ACTION PROBLEMS** affect group formation (Olson insight)
- **INTEREST GROUP CAPTURE** of policy by well-funded groups
      `
    },
    {
      id: 'govparti3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Model of representative democracy that emphasizes limited participation in politics and civil society (EK 1.2.A.1): ___ democracy.",
            answer: 'elite',
            acceptableAnswers: ['elite', 'Elite', 'elite democracy', 'Elite democracy', 'elitist'],
            hint: 'Associated with filtered participation such as the Electoral College; contrast with participatory and pluralist democracy.'
          },
          {
            prompt: "Model of representative democracy that emphasizes group-based activism by nongovernmental interests striving to affect political decisions (EK 1.2.A.1): ___ democracy.",
            answer: 'pluralist',
            acceptableAnswers: ['pluralist', 'Pluralist', 'pluralist democracy', 'pluralism', 'Pluralism'],
            hint: 'Interest groups competing for influence are its clearest modern example.'
          }
        ]
      }
    },
    {
      id: 'govparti3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each FRAMEWORK on AMERICAN POWER to its KEY CLAIM + ASSOCIATED THEORIST.**`,
      exercise: {
        dropdowns: [
          {
            label: "PLURALISM — _______:",
            options: ['Multiple competing groups balance each other; democratic + diverse + no dominant group; Robert Dahl 1961 Who Governs + Madison Federalist 10', 'Small interlocking elite (corporate + military + political) controls major decisions; C. Wright Mills 1956 The Power Elite', 'Too many competing groups paralyze government + serve no clear public interest; Theodore Lowi 1969 The End of Liberalism', 'Power has 2 faces — visible (decisions made) + invisible (issues kept OFF agenda); Bachrach + Baratz 1962 Two Faces of Power', 'Average voter preferences correlate ~0 with policy outcomes; economic elite + business interest groups correlate strongly; Gilens + Page 2014']
          },
          {
            label: "ELITISM (classic mid-century statement) — _______:",
            options: ['Multiple competing groups balance each other; democratic + diverse + no dominant group; Robert Dahl 1961 Who Governs + Madison Federalist 10', 'Small interlocking elite (corporate + military + political) controls major decisions; C. Wright Mills 1956 The Power Elite', 'Too many competing groups paralyze government + serve no clear public interest; Theodore Lowi 1969 The End of Liberalism', 'Power has 2 faces — visible (decisions made) + invisible (issues kept OFF agenda); Bachrach + Baratz 1962 Two Faces of Power', 'Average voter preferences correlate ~0 with policy outcomes; economic elite + business interest groups correlate strongly; Gilens + Page 2014']
          },
          {
            label: "HYPERPLURALISM — _______:",
            options: ['Multiple competing groups balance each other; democratic + diverse + no dominant group; Robert Dahl 1961 Who Governs + Madison Federalist 10', 'Small interlocking elite (corporate + military + political) controls major decisions; C. Wright Mills 1956 The Power Elite', 'Too many competing groups paralyze government + serve no clear public interest; Theodore Lowi 1969 The End of Liberalism', 'Power has 2 faces — visible (decisions made) + invisible (issues kept OFF agenda); Bachrach + Baratz 1962 Two Faces of Power', 'Average voter preferences correlate ~0 with policy outcomes; economic elite + business interest groups correlate strongly; Gilens + Page 2014']
          }
        ],
        correctAnswers: ['Multiple competing groups balance each other; democratic + diverse + no dominant group; Robert Dahl 1961 Who Governs + Madison Federalist 10', 'Small interlocking elite (corporate + military + political) controls major decisions; C. Wright Mills 1956 The Power Elite', 'Too many competing groups paralyze government + serve no clear public interest; Theodore Lowi 1969 The End of Liberalism'],
        hint1: 'PLURALISM — Robert Dahl 1961 Who Governs? Democracy and Power in an American City (New Haven study found multiple competing groups + issue-specific influence; no single dominant elite); supports Madisonian Federalist 10 1787 vision of extended republic + diverse factions checking each other; democratic + diverse + multiple access points + groups balance each other; modern pluralism acknowledges INEQUALITIES but maintains MULTIPLE groups + ACCESS POINTS; foundational pluralism text.',
        hint2: 'ELITISM — C. Wright Mills 1956 The Power Elite (landmark sociological text); argued small INTERLOCKING ELITE (corporate + military + political) controls major decisions in American society; evidence: interlocking directorates + revolving door + shared social backgrounds + Yale/Harvard/Princeton networks; modern elitists Bartels Unequal Democracy 2008 + Gilens + Page Affluence + Influence 2014 confirmed empirically (average voter preferences correlate ~0 with policy outcomes vs economic elite strongly).',
        hint3: "HYPERPLURALISM: Theodore Lowi's The End of Liberalism (1969) argued that when government tries to satisfy every organized group ('interest group liberalism'), it cannot set priorities or serve a clear public interest, and accountability suffers."
      }
    },
    {
      id: 'govparti3-content-5',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Party coalitions are not fixed. Education now divides voters more sharply than in the past, with non-college voters trending Republican and college graduates trending Democratic, but whether 2016 to 2024 is a lasting realignment is still debated. Interest groups gain influence from large memberships (AARP), money (the Chamber of Commerce), or intense, well-organized supporters (the NRA). In stable policy areas an iron triangle of committee, agency and interest group can dominate, but many areas now involve open issue networks instead. Pluralists (Dahl) see competition among many groups as democratic; elite theorists (Mills, and later Gilens and Page) see a small, wealthy set of interests winning most often; and hyperpluralists (Lowi) worry that so many groups make it hard for government to act in the public interest.
      `
    },
    {
      id: 'govparti3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the EVOLUTION of MAJOR PARTY COALITIONS from 1932 NEW DEAL to 2024 TRUMP. Which response BEST CAPTURES the COMPREHENSIVE COALITION TRANSFORMATIONS + VOTER REALIGNMENTS?",
            options: [
              "It traces the New Deal coalition, its breakup over civil rights as the South turned Republican, and the 2016-2024 shift of non-college whites and some Latinos to Trump.",
              "It traces the New Deal coalition as a Republican alliance of business, farmers and bankers, one that held together without change through Trump's 2024 victory.",
              "It claims Black voters moved to the Republicans after 1964, while Southern whites became the core of the modern Democratic coalition.",
              "It describes FDR's and Trump's personalities in detail but never explains which voter groups joined or left either party over time.",
            ],
            correctAnswer: 0,
            explanation: "The best response traces change over time. FDR's New Deal coalition joined urban workers, Catholics, Jews, Black Americans, white Southerners and organized labor. The civil rights laws of 1964 and 1965 split it: over the following decades white Southerners moved toward the Republicans while Black voters became strongly Democratic. From 2016 to 2024, Republicans gained among non-college white voters and, in 2024, among some Latino voters, while college-educated suburbanites moved toward the Democrats. The New Deal coalition was Democratic, not Republican, and it did not stay unchanged; Black voters moved toward the Democrats, not away from them; and a description of personalities that never names voter groups does not analyze coalitions."
          }
        ]
      }
    }
  ]
}
