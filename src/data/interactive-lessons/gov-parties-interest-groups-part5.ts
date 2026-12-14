export const govPartiesInterestGroupsPart5Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti5-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Party system evolution (1st 1790s Federalists v. Democratic-Republicans → 2nd 1828 Jacksonian Democrats v. Whigs → 3rd 1854 Republicans rise → New Deal 1932 → Sun Belt 1968 → 2016-2024 shift?) |
| Major realignments (1860 Lincoln Civil War + 1896 McKinley industrial + 1932 FDR New Deal + 1968 Nixon Sun Belt + debate over 2016-2024) |
| Interest group EXPLOSION since 1960s (Putnam 2000 Bowling Alone; Skocpol 2003 Diminished Democracy; from federated membership to professional advocacy) |
| Lobbying evolution (early limited → modern \\$4.4B + 13,000 registered + ALEC + revolving door) |
| Campaign finance evolution (Tillman Act 1907 → FECA 1971/1974 → Buckley v. Valeo 1976 → BCRA 2002 McCain-Feingold → Citizens United 2010 → SpeechNow 2010 → McCutcheon 2014) |
| Polarization evolution (1960 ~75% party loyalty → 2024 ~95%; congressional polarization Poole + Rosenthal DW-NOMINATE; affective polarization Iyengar 2012) |

> 🔑 Key idea: This part tracks how parties and interest groups have changed over time. The United States has moved through several party systems, each ended by a realignment, a lasting shift in which groups support which party (1860, 1896, 1932, and the gradual Southern shift after the 1960s). Scholars debate whether such shifts come in sudden critical elections (V.O. Key) or gradually (David Mayhew). Interest groups multiplied after the 1960s and changed form: Robert Putnam documented falling membership in civic clubs like the Elks and Rotary, and Theda Skocpol showed a shift from federated, local membership groups to professionally staffed, Washington-based advocacy groups. Lobbying grew with the federal government. Campaign finance law moved from bans and limits (Tillman Act, FECA) toward fewer limits after Buckley v. Valeo and Citizens United. Polarization in Congress and among voters has risen since the 1970s.
      `
    },
    {
      id: 'govparti5-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: the interest group explosion**`,
      exercise: {
        questions: [
          {
            question: "According to Theda Skocpol's argument in the overview, how did American interest groups change after the 1960s?",
            options: [
                "Their number fell sharply as the federal regulatory state shrank",
                "Most of them merged into the two parties as official committees",
                "Civic clubs like the Elks and Rotary gained members and influence",
                "Local membership groups gave way to Washington-based advocacy groups"
            ],
            correctAnswer: 3,
            explanation: "Skocpol (Diminished Democracy, 2003) describes a shift from FEDERATED MEMBERSHIP organizations rooted in local communities to PROFESSIONAL ADVOCACY groups that are Washington-based and staff-driven. The number of groups exploded rather than fell, groups did not merge into the parties, and Putnam documents declining membership in clubs like the Elks and Rotary."
          }
        ]
      }
    },
    {
      id: 'govparti5-content',
      type: 'text' as const,
      content: `
## Party System Evolution

### 1st Party System (1790s-1820s)

| Federalists | Democratic-Republicans |
|---|---|
| Hamilton + Adams | Jefferson + Madison |
| Strong central government | States' rights |
| Commerce + manufacturing | Agrarian + farmers |
| Pro-British | Pro-French |
| Loose construction | Strict construction |

- **DECLINE** — Federalists died after Hartford Convention 1814-15 + War of 1812
- **ERA OF GOOD FEELINGS** (1817-1825) — one-party rule under James Monroe

### 2nd Party System (1828-1854)

| Jacksonian Democrats | Whigs |
|---|---|
| Andrew Jackson + Van Buren | Henry Clay + Daniel Webster |
| Expanded suffrage + spoils system | Protective tariffs + American System |
| Indian Removal + states' rights | Internal improvements + national bank |
| Built modern party (grassroots + conventions) | Anti-Jackson coalition |

- **JACKSON 1828** — built MODERN PARTY with grassroots organization + national conventions
- **PARTY MACHINES** emerged in cities (Tammany Hall NY)

### 3rd Party System (1854-1896)

- **REPUBLICANS** rose from anti-slavery (1854 founding in Ripon WI; Lincoln 1860 first GOP president)
- **CIVIL WAR** + RECONSTRUCTION + Republican dominance North
- **DEMOCRATS** — Bourbon Democrats + Solid South (post-1877 Compromise) + Catholic immigrants + machine politics

### 4th Party System (1896-1932)

- **REPUBLICAN DOMINANCE** — McKinley 1896 industrial realignment over Bryan populism + silver
- **GOLD STANDARD** + protective tariffs + pro-business
- **PROGRESSIVE ERA** — Roosevelt + Taft Republican; Wilson D 1912/1916 won due to Roosevelt 1912 Bull Moose split
- **1920s** — Republican prosperity (Harding + Coolidge + Hoover)

### 5th Party System (1932-1968) — New Deal Era

- **FDR NEW DEAL COALITION** — urban workers + Catholics + Jews + Black Americans + Southern whites + farmers + intellectuals + labor
- **DEMOCRATIC DOMINANCE** 36 years
- **FRACTURED** — Civil Rights (1948 Dixiecrats; 1964 CRA + 1965 VRA Southern shift) + Vietnam (1968)

### 6th Party System (1968-?) — Modern Era

- **NIXON SUN BELT STRATEGY** — Sun Belt + suburbs + business + religious right + neoconservatives
- **REAGAN 1980/1984** — expanded with EVANGELICALS (Moral Majority Falwell 1979) + Reagan Democrats
- **CLINTON 1992/96** — DLC + Third Way + reclaimed Reagan Democrats
- **OBAMA 2008/2012** — "rising American electorate" minorities + young + women + college-educated
- **TRUMP 2016-2024**: Republican gains among non-college voters of all races (in 2024 exit polls, about 55% of Latino men and 21% of Black men), alongside white evangelicals and rural voters

### 7th Party System? (2024-?)

- Some scholars argue 2016-2024 is a NEW REALIGNMENT, with non-college voters of all races moving Republican
- The DIPLOMA DIVIDE (education gap) has widened
- Others see a candidate-specific or gradual shift; later elections will show whether it lasts
      `
    },
    {
      id: 'govparti5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each PARTY SYSTEM to its KEY CHARACTERISTICS + ERA.**`,
      exercise: {
        dropdowns: [
          {
            label: "2nd PARTY SYSTEM (1828-1854) — _______:",
            options: ['Federalists (Hamilton + Adams; strong central government + commerce + Britain) v. Democratic-Republicans (Jefferson + Madison; states rights + agrarian + France); ended Hartford Convention 1814-15', 'Jacksonian Democrats (Jackson + Van Buren; expanded suffrage + spoils + Indian Removal) v. Whigs (Clay + Webster; tariffs + American System + national bank); 1828-1854', 'Republicans rise from anti-slavery (1854 Ripon WI; Lincoln 1860); Civil War + Reconstruction; pro-business + pro-tariff v. Democrats Bourbon Democrats + Solid South + Catholic immigrants + machine politics', 'FDR NEW DEAL COALITION 1932-1968 — urban workers + Catholics + Jews + Black Americans + Southern whites + farmers + intellectuals + labor; Democratic dominance 36 years; fractured by Civil Rights + Vietnam', 'Nixon SUN BELT STRATEGY 1968-? — Sun Belt + suburbs + business + religious right + neocons; Reagan evangelicals; Clinton DLC; Obama rising electorate; Trump working-class multiracial 2016/2024']
          },
          {
            label: "5th PARTY SYSTEM (1932-1968) — _______:",
            options: ['Federalists (Hamilton + Adams; strong central government + commerce + Britain) v. Democratic-Republicans (Jefferson + Madison; states rights + agrarian + France); ended Hartford Convention 1814-15', 'Jacksonian Democrats (Jackson + Van Buren; expanded suffrage + spoils + Indian Removal) v. Whigs (Clay + Webster; tariffs + American System + national bank); 1828-1854', 'Republicans rise from anti-slavery (1854 Ripon WI; Lincoln 1860); Civil War + Reconstruction; pro-business + pro-tariff v. Democrats Bourbon Democrats + Solid South + Catholic immigrants + machine politics', 'FDR NEW DEAL COALITION 1932-1968 — urban workers + Catholics + Jews + Black Americans + Southern whites + farmers + intellectuals + labor; Democratic dominance 36 years; fractured by Civil Rights + Vietnam', 'Nixon SUN BELT STRATEGY 1968-? — Sun Belt + suburbs + business + religious right + neocons; Reagan evangelicals; Clinton DLC; Obama rising electorate; Trump working-class multiracial 2016/2024']
          }
        ],
        correctAnswers: ['Jacksonian Democrats (Jackson + Van Buren; expanded suffrage + spoils + Indian Removal) v. Whigs (Clay + Webster; tariffs + American System + national bank); 1828-1854', 'FDR NEW DEAL COALITION 1932-1968 — urban workers + Catholics + Jews + Black Americans + Southern whites + farmers + intellectuals + labor; Democratic dominance 36 years; fractured by Civil Rights + Vietnam'],
        hint1: '2nd PARTY SYSTEM (1828-1854) — JACKSONIAN DEMOCRATS (Andrew Jackson + Van Buren; expanded suffrage to all white men + spoils system + Indian Removal Trail of Tears 1838-39 + states rights + agrarian; built MODERN PARTY with grassroots organization + national conventions) v. WHIGS (Henry Clay + Daniel Webster; protective tariffs + American System internal improvements + national bank + anti-Jackson coalition); PARTY MACHINES emerged in cities (Tammany Hall NY 1789-1960s); foundation of modern American party politics.',
        hint2: '5th PARTY SYSTEM (1932-1968) — FDR NEW DEAL COALITION — urban workers + Catholics + Jews + Black Americans (shifted from Republican post-Reconstruction; FDR economic recovery + later civil rights) + Southern whites (still Democratic from Civil War era) + farmers + intellectuals + labor; DEMOCRATIC DOMINANCE 36 years; FDR won 4 elections (1932/36/40/44); fractured over CIVIL RIGHTS (1948 Strom Thurmond Dixiecrats split; 1964 Civil Rights Act + 1965 Voting Rights Act began Southern shift; LBJ "lost the South for a generation") + VIETNAM WAR (1968 Hubert Humphrey lost Democratic nominee; George Wallace took 13.5% as American Independent winning 5 Deep South states).'
      }
    },
    {
      id: 'govparti5-content-2',
      type: 'text' as const,
      content: `
## Major Realignments

### Critical Election Theory

**V.O. KEY (1955)** — A Theory of Critical Elections:
- **CRITICAL ELECTION** — sudden, durable shift in party support
- **REALIGNMENT** — new majority coalition emerges
- **DEALIGNMENT** — voters detach from parties

**WALTER DEAN BURNHAM (1970)** — Critical Elections and the Mainsprings of American Politics:
- **PERIODIC REALIGNMENTS** every ~30-40 years
- **1860 + 1896 + 1932 + 1968** classic realignments
- **NORMS** — broken by transformative election

**DAVID MAYHEW (2002)** — Electoral Realignments: A Critique of an American Genre:
- **CRITIQUE** — gradual change more typical than sudden realignment
- **MOST "REALIGNMENTS"** were really gradual coalition shifts

### Major Realignments

| Year | President | Realignment | Coalition Shift |
|---|---|---|---|
| **1800** | Jefferson | Democratic-Republican | Federalists displaced |
| **1828** | Jackson | Jacksonian Democracy | Democrats founded; mass politics |
| **1860** | Lincoln | Civil War | Republicans rise; Whigs collapsed |
| **1896** | McKinley | Industrial | Republican dominance until 1932 |
| **1932** | FDR | New Deal | Democratic dominance 36 years |
| **1968** | Nixon | Sun Belt/Southern Strategy | GOP gains South + suburbs |
| **2016-2024?** | Trump | Debated | Non-college voters of all races move Republican |

## Interest Group Explosion

### Decline of Federated Membership

**ROBERT PUTNAM (2000)** — Bowling Alone: The Collapse and Revival of American Community:
- **DECLINING MEMBERSHIP** in traditional groups (Elks + Rotary + bowling leagues + churches + PTA)
- **DECLINING SOCIAL CAPITAL** (norms + networks + trust)
- **CAUSES** — TV + suburbanization + women in workforce + generational change

**THEDA SKOCPOL (2003)** — Diminished Democracy: From Membership to Management:
- **SHIFT** from FEDERATED MEMBERSHIP organizations (Veterans + Masons + cross-class membership rooted in local communities) to PROFESSIONAL ADVOCACY (Washington-based + staff-driven + foundation-funded)
- **OLD GROUPS** — local chapters + cross-class + face-to-face civic activity
- **NEW GROUPS** — Washington offices + checkbook membership + narrow-issue
- **CONSEQUENCES** — civic engagement weakened + political activity professionalized

### Advocacy Explosion

- **NUMBERS**: roughly 5,000 national associations in 1960 versus more than 20,000 by the 2000s (estimates vary)
- **CAUSES** — Civil Rights movement model + foundation funding + tax law changes + technology + Public Interest Law movement (Nader 1970s)
- **CONSEQUENCES** — interest groups more PROFESSIONAL + SPECIALIZED + WASHINGTON-BASED + LESS GRASSROOTS; weaker connection to citizens
      `
    },
    {
      id: 'govparti5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each PARTY SYSTEM to its KEY CHARACTERISTICS + ERA.**`,
      exercise: {
        dropdowns: [
          {
            label: "1st PARTY SYSTEM (1790s-1820s) — _______:",
            options: ['Federalists (Hamilton + Adams; strong central government + commerce + Britain) v. Democratic-Republicans (Jefferson + Madison; states rights + agrarian + France); ended Hartford Convention 1814-15', 'Jacksonian Democrats (Jackson + Van Buren; expanded suffrage + spoils + Indian Removal) v. Whigs (Clay + Webster; tariffs + American System + national bank); 1828-1854', 'Republicans rise from anti-slavery (1854 Ripon WI; Lincoln 1860); Civil War + Reconstruction; pro-business + pro-tariff v. Democrats Bourbon Democrats + Solid South + Catholic immigrants + machine politics', 'FDR NEW DEAL COALITION 1932-1968 — urban workers + Catholics + Jews + Black Americans + Southern whites + farmers + intellectuals + labor; Democratic dominance 36 years; fractured by Civil Rights + Vietnam', 'Nixon SUN BELT STRATEGY 1968-? — Sun Belt + suburbs + business + religious right + neocons; Reagan evangelicals; Clinton DLC; Obama rising electorate; Trump working-class multiracial 2016/2024']
          }
        ],
        correctAnswers: ['Federalists (Hamilton + Adams; strong central government + commerce + Britain) v. Democratic-Republicans (Jefferson + Madison; states rights + agrarian + France); ended Hartford Convention 1814-15'],
        hint1: '1st PARTY SYSTEM (1790s-1820s) — FEDERALISTS (Hamilton + Adams; strong central government + commerce + manufacturing + pro-British + loose construction) v. DEMOCRATIC-REPUBLICANS (Jefferson + Madison; states rights + agrarian + farmers + pro-French + strict construction); FEDERALISTS DECLINED after Hartford Convention 1814-15 + War of 1812; ERA OF GOOD FEELINGS 1817-1825 one-party rule under James Monroe; first competitive party system in American history.'
      }
    },
    {
      id: 'govparti5-content-3',
      type: 'text' as const,
      content: `
## Lobbying Evolution

| Era | Characteristics |
|---|---|
| **Early Republic** | Limited federal government; few regulations; minimal lobbying |
| **Gilded Age (1870s-1900s)** | Industrial trusts + railroad lobbyists; Tillman Act 1907 banned corporate contributions |
| **Progressive Era + New Deal** | Government grew; some industry lobbying; labor + farm lobbying emerged |
| **Post-WWII** | Defense + agriculture + labor dominant; iron triangles |
| **1960s-1970s** | Advocacy explosion; consumer + environmental + civil rights groups |
| **1980s-Today** | Modern era — \\$4.4B 2024 + 13,000 registered + ALEC + revolving door + think tanks |

## Campaign Finance Evolution

| Year | Law/Case | Impact |
|---|---|---|
| **1907** | Tillman Act | Banned corporate contributions to federal campaigns |
| **1925** | Federal Corrupt Practices Act | Required disclosure of campaign expenditures |
| **1939** | Hatch Act | Restricted federal employee political activity |
| **1971** | FECA (Federal Election Campaign Act) | Disclosure + contribution limits + matching funds |
| **1974** | FECA Amendments (post-Watergate) | Stricter limits + FEC creation 1975 |
| **1976** | **Buckley v. Valeo** | Struck spending limits unconstitutional; upheld contribution limits; "money = speech" framework |
| **1978** | First National Bank v. Bellotti | Corporate political speech rights (limited) |
| **2002** | **BCRA (McCain-Feingold)** | Banned soft money + electioneering communications |
| **2003** | McConnell v. FEC | Upheld BCRA |
| **2007** | Wisconsin Right to Life | Limited electioneering communications restriction |
| **2010** | **Citizens United v. FEC** | Struck BCRA Section 203; corporate independent expenditure rights |
| **2010** | **SpeechNow.org v. FEC** (DC Circuit) | Created Super PACs (unlimited individual contributions) |
| **2014** | **McCutcheon v. FEC** | Struck aggregate individual contribution limits |

### Modern Era Consequences

- **UNLIMITED SUPER PAC SPENDING**
- **DARK MONEY** 501(c)(4)s
- **MEGA-DONOR ERA** (Adelson + Soros + Mercer + Koch + Bloomberg + Musk)
- **TOTAL 2024** — ~\\$16B record cycle
- **0.01% of donors** give ~25-40% of disclosed political money
      `
    },
    {
      id: 'govparti5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which 2010 SCOTUS DECISION held that CORPORATIONS HAVE 1ST AMENDMENT SPEECH RIGHTS for INDEPENDENT POLITICAL EXPENDITURES + struck BCRA Section 203?",
            options: [
              "Citizens United v. FEC, overruling Austin v. Michigan Chamber",
              "McConnell v. FEC, upholding Section 203 against a facial challenge",
              "FEC v. Wisconsin Right to Life, narrowing Section 203 for issue ads",
              "Buckley v. Valeo, striking limits on independent expenditures by individuals",
            ],
            correctAnswer: 0,
            explanation: "Citizens United v. FEC (2010), decided 5-4 with Justice Kennedy writing, held that the First Amendment protects independent political spending by corporations and unions, because government may not restrict political speech based on the speaker's identity. It overruled Austin v. Michigan Chamber of Commerce (1990) and struck BCRA Section 203, which had barred corporate and union electioneering ads shortly before elections; the ban on direct corporate contributions and the disclosure rules remained. McConnell v. FEC (2003) had upheld Section 203, FEC v. Wisconsin Right to Life (2007) only narrowed it for issue ads, and Buckley v. Valeo (1976) concerned individual spending rather than corporations."
          }
        ]
      }
    },
    {
      id: 'govparti5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Unregulated money given to political parties for 'party building' that the Bipartisan Campaign Reform Act of 2002 banned (EK 5.11.A.1.i): ___ money.",
            answer: 'soft',
            acceptableAnswers: ['soft', 'soft money', 'Soft', 'Soft money'],
            hint: 'Contrast with "hard money" — contributions to candidates that are capped and disclosed.'
          },
          {
            prompt: "2002 CAMPAIGN FINANCE REFORM ACT (BCRA) commonly called by the names of its 2 SENATE SPONSORS — first name McCain (R-AZ); second name?:",
            answer: 'Feingold',
            acceptableAnswers: ['Feingold', 'feingold', 'FEINGOLD', 'Russ Feingold', 'McCain-Feingold', 'McCain Feingold'],
            hint: "Russ Feingold (D-WI) co-sponsored the Bipartisan Campaign Reform Act of 2002 with John McCain (R-AZ). It banned soft money to national parties, restricted corporate and union electioneering ads close to elections, and added the 'I approve this message' disclaimer. The Court upheld it in McConnell v. FEC (2003) but struck the electioneering limits in Citizens United v. FEC (2010)."
          },
          {
            prompt: "Committee formed by an interest group, corporation or union to raise and spend money on elections (EK 5.11.A.3): political action ___.",
            answer: 'committee',
            acceptableAnswers: ['committee', 'Committee', 'committee (PAC)', 'PAC'],
            hint: 'Abbreviated PAC; super PACs are the version that can raise unlimited sums for independent spending.'
          }
        ]
      }
    },
    {
      id: 'govparti5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the EVOLUTION of CAMPAIGN FINANCE LAW from TILLMAN ACT (1907) to CITIZENS UNITED v. FEC (2010) + SPEECHNOW v. FEC (2010) + McCUTCHEON v. FEC (2014). Which response BEST CAPTURES the COMPREHENSIVE TRANSFORMATION?",
            options: [
              "It traces the Tillman Act ban, FECA limits, Buckley's money-as-speech rule, then Citizens United, SpeechNow and McCutcheon loosening limits on outside and aggregate giving.",
              "It traces the Tillman Act as a limit on union dues, FECA as a ban on PACs, and Citizens United, SpeechNow and McCutcheon as rulings that tightened aggregate limits.",
              "It claims the Tillman Act was struck in 2010 along with every disclosure rule and contribution limit, so donors now give unlimited sums directly to candidates.",
              "It summarizes each law's sponsors, dates and vote counts in order, but it never explains the constitutional reasoning or the effects on campaigns.",
            ],
            correctAnswer: 0,
            explanation: "The strongest response traces both the laws and the reasoning. The Tillman Act (1907) banned corporate contributions. FECA (1971, strengthened in 1974 after Watergate) required disclosure, set contribution limits and created the FEC. Buckley v. Valeo (1976) treated spending money as speech: it upheld contribution limits to prevent corruption but struck spending limits. Citizens United (2010) extended that logic to corporate and union independent spending, SpeechNow.org v. FEC (2010) allowed unlimited donations to super PACs, and McCutcheon v. FEC (2014) struck aggregate limits on an individual's total giving. The Tillman Act did not limit union dues, the later cases loosened rather than tightened limits, and direct contributions to candidates are still limited."
          }
        ]
      }
    },
    {
      id: 'govparti5-content-4',
      type: 'text' as const,
      content: `
## Polarization Evolution

### Congressional Polarization

**POOLE + ROSENTHAL** — DW-NOMINATE scores show:
- **STEADY INCREASE** since 1970s
- **MOST POLARIZED CONGRESS** since Reconstruction (~1880s)
- **OVERLAP** between parties dropped from substantial to near-zero
- **MOST CONSERVATIVE D** more liberal than MOST LIBERAL R

### Party Loyalty

- **1960** — ~75% party loyalty in voting
- **2024** — ~95% party loyalty
- **TICKET-SPLITTING** rare (was common 1960s-80s)

### Affective Polarization (Iyengar 2012)

- **OUT-PARTY FEELING THERMOMETERS** dropped from ~50° (neutral) 1980 to ~20° (cold) 2024
- **DISLIKE OPPOSING PARTY** more than DISAGREE on POLICY

### Causes of Polarization

1. **PARTISAN SORTING** (Levendusky 2009)
2. **MEDIA FRAGMENTATION** (cable + social media + podcasts)
3. **PRIMARY ELECTORATES** more ideological than general electorates
4. **DECLINE of CROSS-CUTTING CLEAVAGES** (race + religion + region + class + party aligned)
5. **GERRYMANDERING** (creates safe seats where the primary is the real contest)
6. **CAMPAIGN FINANCE** (Citizens United enabled ideological mega-donors)
7. **GLOBALIZATION + TRADE** (working-class realignment)
8. **CULTURAL CHANGES** (LGBTQ rights + immigration + secularization)

> 🔑 Key takeaway: Change in party politics usually comes through shifting coalitions: the New Deal coalition held from 1932 into the 1960s, then broke apart over civil rights and Vietnam as the South moved toward the Republicans. Interest groups are more numerous and more professional than ever, but fewer rely on active local members. Campaign finance law has swung between regulation and deregulation: Congress limited contributions (FECA) and banned soft money to national parties (BCRA, 2002), while the Court, treating political spending as speech, struck limits on independent spending (Buckley, Citizens United) and on an individual's total giving (McCutcheon). Polarization grew from several causes at once, including partisan sorting, media fragmentation, primaries, safe districts and the loss of cross-cutting identities.
      `
    }
  ]
}
