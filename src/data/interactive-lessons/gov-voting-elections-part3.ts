export const govVotingElectionsPart3Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin3-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Realigning elections (1800 Jefferson + 1828 Jackson + 1860 Lincoln + 1896 McKinley + 1932 FDR + 1968 Nixon + 2024 Trump?) |
| Critical/realignment theory (V.O. Key 1955 + Burnham 1970 + Sundquist 1983; modern critique — gradual sorting + dealignment) |
| Coalition shifts (New Deal coalition 1932-68 + Sun Belt/Reagan coalition 1968-92 + Clinton/Obama 1992-2016 + Trump 2016-?) |
| Gender + race + class + age + region patterns 2020 + 2024 (gender gap + diploma divide + Latino shift + young men shift) |
| Battleground state evolution (FL/OH/IA dropping out + AZ/GA/NV/NC emerging; PA/MI/WI/NV/AZ/GA/NC = 2024 Big 7) |

> 🔑 Key idea: Political scientists look for patterns across elections. Realignment theory (V.O. Key, 1955) says certain "critical elections," such as 1860, 1896 and 1932, durably reshuffle which groups back which party. Critics such as David Mayhew argue that change is usually gradual: voters "sort" over decades into the party that matches their ideology, and dealignment means more voters call themselves independents. This part traces four coalitions (New Deal, Sun Belt/Reagan, Clinton/Obama and Trump) and the divides that define voting today: gender, education (the "diploma divide"), race and ethnicity, age, income and marital status. It also shows how the list of battleground states changes as coalitions shift. The open question for 2024 is whether it marked a realignment or an ordinary swing against the party in power.
      `
    },
    {
      id: 'govvotin3-content',
      type: 'text' as const,
      content: `
## Realigning Elections in American History

REALIGNMENT THEORY (V.O. Key Jr. "A Theory of Critical Elections" 1955; Walter Dean Burnham CRITICAL ELECTIONS AND THE MAINSPRINGS OF AMERICAN POLITICS 1970) holds that American politics has been periodically reshaped by CRITICAL ELECTIONS that DURABLY REORDER COALITIONS + DOMINANT PARTY for ~30-40 years.

### Six Classic Realignments

| Year | Winner | Realigned Coalition |
|---|---|---|
| **1800** | THOMAS JEFFERSON (DEM-REP) | First peaceful transfer of power; Federalists declined; agrarian South + West vs Federalist Northeast |
| **1828** | ANDREW JACKSON (DEM) | Mass democracy + universal white male suffrage; common man populism vs elite rule; Whigs vs Dems |
| **1860** | ABRAHAM LINCOLN (REP) | Slavery dominated; Whigs collapsed → Republicans new major party; Civil War + Reconstruction; sectional realignment lasting ~30 years |
| **1896** | WILLIAM McKINLEY (REP) | Industrial vs agrarian; gold standard vs free silver (Bryan Cross of Gold); urban-industrial dominance; pro-business Republican coalition lasting until 1932 |
| **1932** | FRANKLIN ROOSEVELT (DEM) | Great Depression response; NEW DEAL COALITION (White Southerners + ethnic Catholics + Jews + urban workers + Black voters added 1936 + intellectuals); Dem dominance until 1968 |
| **1968** | RICHARD NIXON (REP) | Southern Strategy + law & order + silent majority; SUN BELT/REAGAN COALITION (Sun Belt suburbs + South + evangelicals + Reagan Democrats + economic conservatives + Cold War hawks); GOP dominance ~1968-1992 |

### Was 2024 a Realignment?

ARGUABLY YES — but realignment theorists divided.
      `
    },
    {
      id: 'govvotin3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Theory by V.O. Key Jr. (1955) that argues American politics has been periodically reshaped by ___ ELECTIONS that durably reorder coalitions.",
            answer: 'critical',
            acceptableAnswers: ['critical', 'Critical', 'CRITICAL', 'realigning', 'Realigning', 'realignment', 'critical realigning'],
            hint: 'V.O. Key Jr. ("A Theory of Critical Elections," 1955), expanded by Walter Dean Burnham (1970): certain elections durably reshape coalitions and the dominant party, as in 1860, 1896 and 1932. David Mayhew (2002) argued the theory overstates sudden change.'
          }
        ]
      }
    },
    {
      id: 'govvotin3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each ELECTION to its REALIGNMENT/PATTERN.**`,
      exercise: {
        dropdowns: [
          {
            label: "1860 ELECTION — slavery dominated; Whigs collapsed; new major party emerged: ___",
            options: ['FDR vs Hoover during Great Depression; Dem dominance until 1968', 'Lincoln vs split Democrats during slavery crisis; Whigs collapsed → Republicans new major party; sectional realignment lasting ~30 years', 'Nixon vs Humphrey vs Wallace during 1968 chaos; Sun Belt/Reagan Republican coalition lasting until 1992', 'Trump vs Harris in 2024; arguably new realignment or cyclical correction', 'Jackson defeated Adams; mass democracy + universal white male suffrage; Whigs vs Dems era began']
          },
          {
            label: "1968 ELECTION — launched SUN BELT/REAGAN REPUBLICAN COALITION via Southern Strategy: ___",
            options: ['FDR vs Hoover during Great Depression; Dem dominance until 1968', 'Lincoln vs split Democrats during slavery crisis; Whigs collapsed → Republicans new major party; sectional realignment lasting ~30 years', 'Nixon vs Humphrey vs Wallace during 1968 chaos; Sun Belt/Reagan Republican coalition lasting until 1992', 'Trump vs Harris in 2024; arguably new realignment or cyclical correction', 'Jackson defeated Adams; mass democracy + universal white male suffrage; Whigs vs Dems era began']
          }
        ],
        correctAnswers: ['Lincoln vs split Democrats during slavery crisis; Whigs collapsed → Republicans new major party; sectional realignment lasting ~30 years', 'Nixon vs Humphrey vs Wallace during 1968 chaos; Sun Belt/Reagan Republican coalition lasting until 1992'],
        hint1: 'LINCOLN 1860 — slavery dominated; Whigs collapsed → Republicans new major party 1854; Lincoln won via electoral path despite ~40% popular vote (4-way race with Stephen Douglas + Breckinridge + Bell); 11 Southern states seceded → Civil War 1861-65 + Reconstruction; sectional realignment lasting ~30 years until 1896.',
        hint2: 'NIXON 1968 — Vietnam + civil rights backlash + 1968 chaos (MLK + RFK assassinations + DNC Chicago riots + Tet Offensive); Nixon SOUTHERN STRATEGY + LAW & ORDER + SILENT MAJORITY; defeated Humphrey + Wallace (American Independent Party); Sun Belt/Reagan Republican coalition (Sun Belt suburbs + South + evangelicals + Reagan Democrats + economic conservatives + Cold War hawks); GOP dominance ~1968-1992.'
      }
    },
    {
      id: 'govvotin3-content-2',
      type: 'text' as const,
      content: `
**ARGUMENTS FOR 2024 REALIGNMENT:**
- TRUMP WON all 7 swing states (PA, GA, NC, AZ, NV, WI, MI), the largest Republican electoral-vote total since 1988
- POPULAR VOTE — first GOP presidential popular vote win since 2004 Bush
- LATINO, ASIAN AND BLACK MALE VOTERS: Republican gains compared with 2020
- YOUNG MEN SHIFT — sharp swing toward Trump
- WORKING-CLASS MULTIRACIAL COALITION — Trump won non-college voters by ~14 pts across all races
- TRIFECTA WIN — Senate 53-47 + House (narrow) + Trump White House

**ARGUMENTS AGAINST 2024 REALIGNMENT:**
- NARROW POPULAR VOTE MARGIN — ~1.5% (much smaller than 1932 FDR or 1968 Nixon margins)
- PLURALITY, NOT MAJORITY: Trump won about 49.8% of the popular vote
- NARROW HOUSE: Republicans won 220 of 435 seats
- CYCLICAL FACTORS: incumbent parties lost ground in many democracies after post-pandemic inflation, a pattern that may reverse
- DEALIGNMENT — true independents + soft partisans more numerous than realignment theory predicts

### Modern Critique of Realignment Theory

- **MAYHEW** PARTISAN BALANCE (2002) + ELECTORAL REALIGNMENTS: A CRITIQUE OF AN AMERICAN GENRE (2002) — argued realignment theory is OVERHYPED + inconsistent + cherry-picked evidence
- **GRADUAL SORTING** thesis (Levendusky THE PARTISAN SORT 2009; Mason UNCIVIL AGREEMENT 2018) — realignments are GRADUAL SORTING by ideology + race + religion + culture, NOT sudden shifts
- **DEALIGNMENT** thesis — declining party identification + rising independents (Wattenberg THE DECLINE OF AMERICAN POLITICAL PARTIES 1996); modified by sorting research

## New Deal Coalition (1932-1968)

FRANKLIN ROOSEVELT'S 1932 victory + GREAT DEPRESSION + NEW DEAL programs created DEMOCRATIC DOMINANT COALITION:

- **WHITE SOUTHERNERS** — Solid South Democratic since Reconstruction
- **ETHNIC CATHOLICS** — Irish + Italian + Polish + other immigrants in northern cities
- **JEWS** — moved to FDR; ~80% Dem voting
- **URBAN WORKERS** — labor union movement (Wagner Act 1935 + CIO 1935 + AFL-CIO merger 1955)
- **BLACK VOTERS**: historic shift FROM REPUBLICAN ("Party of Lincoln") TO DEMOCRAT 1936; New Deal economic relief + Eleanor Roosevelt symbolism + later Civil Rights leadership LBJ
- **INTELLECTUALS + ACADEMICS** — supported FDR's expert governance + later anti-McCarthyism

**COALITION CRACKED** — Civil Rights Act 1964 + Voting Rights Act 1965 + Fair Housing Act 1968 alienated White Southerners (LBJ predicted "we have lost the South for a generation"); Vietnam + 1968 chaos + crime/disorder concerns drove White working class toward Nixon.
      `
    },
    {
      id: 'govvotin3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which 1932 ELECTION created the LONG-LASTING DEMOCRATIC COALITION known as the NEW DEAL COALITION?",
            options: [
              "Franklin Roosevelt's 1932 win over Hoover, uniting Southern whites, urban ethnics, union workers and, by 1936, Black voters",
              "Herbert Hoover's 1932 reelection, uniting business leaders, farmers, Northern Protestants and Black voters behind the Republican Party",
              "Al Smith's 1932 nomination, uniting Catholic voters, Prohibition opponents and Western farmers behind a third party",
              "Norman Thomas's 1932 Socialist campaign, uniting union workers, immigrants and farmers into a lasting labor party",
            ],
            correctAnswer: 0,
            explanation: "Franklin Roosevelt defeated Herbert Hoover in 1932, when voters blamed Hoover and the Republicans for the Great Depression. The New Deal coalition joined White Southerners, Catholic and Jewish voters in Northern cities, union workers and, from 1936, Black voters who had long backed the party of Lincoln. It lasted until civil rights laws and Vietnam split it in the 1960s. Hoover lost in 1932, Al Smith was the 1928 nominee rather than a 1932 third-party leader, and the Socialist Norman Thomas never built a lasting labor party."
          }
        ]
      }
    },
    {
      id: 'govvotin3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each ELECTION to its REALIGNMENT/PATTERN.**`,
      exercise: {
        dropdowns: [
          {
            label: "1932 ELECTION — created NEW DEAL DEMOCRATIC COALITION lasting ~36 years: ___",
            options: ['FDR vs Hoover during Great Depression; Dem dominance until 1968', 'Lincoln vs split Democrats during slavery crisis; Whigs collapsed → Republicans new major party; sectional realignment lasting ~30 years', 'Nixon vs Humphrey vs Wallace during 1968 chaos; Sun Belt/Reagan Republican coalition lasting until 1992', 'Trump vs Harris in 2024; arguably new realignment or cyclical correction', 'Jackson defeated Adams; mass democracy + universal white male suffrage; Whigs vs Dems era began']
          }
        ],
        correctAnswers: ['FDR vs Hoover during Great Depression; Dem dominance until 1968'],
        hint1: 'FDR 1932 — Hoover blamed for Great Depression + Bonus Army; FDR 472-59 EC + 57.4% popular vote; New Deal Coalition (Southerners + ethnic Catholics + Jews + urban workers + Black voters from 1936 + intellectuals); Dem dominance ~1932-1968; cracked by Civil Rights Acts 1964/65/68 + Vietnam + 1968 chaos.'
      }
    },
    {
      id: 'govvotin3-content-3',
      type: 'text' as const,
      content: `
## Sun Belt / Reagan Coalition (1968-1992)

NIXON 1968 SOUTHERN STRATEGY + REAGAN 1980 WIN created REPUBLICAN DOMINANT COALITION:

- **SUN BELT SUBURBS** — fast-growing TX + AZ + FL + NC + SC + GA suburbs
- **SOUTH**: the Southern Strategy (Nixon, later Reagan) appealed to White Southern voters after the civil rights era with themes of states' rights, law and order and cultural conservatism
- **EVANGELICAL CHRISTIANS** — Moral Majority (Falwell 1979) + Christian Coalition (Robertson 1989); abortion + school prayer + traditional values
- **REAGAN DEMOCRATS** — White working-class Catholics in Macomb County MI + similar areas; defected from Dems on social/cultural issues
- **ECONOMIC CONSERVATIVES** — supply-side tax cuts + deregulation + free trade + small government
- **COLD WAR HAWKS** — anti-communist; Reagan defense buildup + Strategic Defense Initiative

**COALITION CRACKED** — END OF COLD WAR removed unifying theme; Bush 41 broke "no new taxes" pledge; Perot 1992 split right; Clinton's New Democrat strategy + cultural liberalism + economic centrism.

## Clinton/Obama Coalition (1992-2016)

CLINTON 1992 + OBAMA 2008 + 2012 created DEMOCRATIC COALITION based on CULTURAL CHANGE + DEMOGRAPHIC SHIFTS:

- **MINORITIES**: Black voters 90%+ Dem; Hispanic voters ~65% Dem; Asians ~60-65% Dem (post-2000)
- **YOUNG VOTERS** — Millennials + Gen Z lean Dem; Obama 2008 won 18-29 by ~34 pts
- **COLLEGE-EDUCATED WHITES** — diploma divide grew; women especially shifted
- **WOMEN** — gender gap ~4-12 pts Dem since 1980
- **URBAN VOTERS** — cities + dense suburbs Dem
- **CULTURAL LIBERALS** — pro-choice + pro-LGBT (especially after Obergefell 2015) + pro-immigration + pro-environment

**COALITION CRACKED** — Trump 2016 broke "blue wall" (PA + MI + WI by ~80K combined votes); 2024 Latino + Asian + young men shifts toward Trump; college-educated still Dem but not enough to compensate.

## Trump Coalition (2016-?)

TRUMP 2016 + 2024 created REPUBLICAN COALITION based on POPULISM + ANTI-ESTABLISHMENT + MULTIRACIAL WORKING CLASS:

- **WORKING-CLASS WHITES** — non-college Whites Trump 66-32 in 2024 (far wider margin than in 2004)
- **WORKING-CLASS MINORITIES** — Latino men ~54% Trump 2024; Black men ~21% Trump 2024 (exit poll)
- **RURAL VOTERS** — overwhelmingly Trump
- **WHITE EVANGELICAL CHRISTIANS**: about 80% Trump (exit polls)
- **HEARTLAND VOTERS** — Midwest manufacturing + rural communities
- **YOUNG MEN**: 18-29 men about evenly split in 2024 exit polls (Trump 49-48) after favoring Biden in 2020; Trump campaigned heavily on podcasts with large young male audiences
- **ANTI-ESTABLISHMENT**: distrust of national institutions such as the news media, universities and federal agencies

**OPEN QUESTIONS**: whether the coalition lasts without Trump on the ballot, and whether gains among working-class minority voters hold when economic conditions change.
      `
    },
    {
      id: 'govvotin3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "1968 ELECTION won by Richard Nixon launched the SUN BELT/REAGAN REPUBLICAN COALITION based on SOUTHERN STRATEGY, LAW & ORDER, and SILENT ___.",
            answer: 'majority',
            acceptableAnswers: ['majority', 'Majority', 'MAJORITY', 'silent majority'],
            hint: 'SILENT MAJORITY — term Nixon used in Nov 3 1969 speech defending Vietnam War policy; appealed to "great silent majority" of Americans not in protest movements; central to Nixon\'s 1968 winning strategy + Southern Strategy + law-and-order rhetoric responding to 1968 chaos (MLK + RFK assassinations + DNC Chicago riots + Tet Offensive); foundational concept for SUN BELT/REAGAN COALITION dominance 1968-1992.'
          }
        ]
      }
    },
    {
      id: 'govvotin3-content-4',
      type: 'text' as const,
      content: `
## Modern Voting Patterns (2024 exit polls; figures are approximate and vary by poll)

### Gender Gap
- Women Harris ~+8 pts; Men Trump ~+12 pts
- Widest in MARRIED MEN (~+22 Trump) vs SINGLE WOMEN (~+23 Harris)
- Similar in size to other recent elections

### Diploma Divide (Education)
- White college: Harris 53-45 (~+8)
- White non-college: Trump 66-32 (~+34)
- 2024 ~30+ pt swing among White non-college since 1992
- Most powerful predictor for White voters

### Race + Ethnicity
- White: Trump ~57%; Harris ~42%
- Black: Harris ~86%; Trump ~13% (with Black men ~21%)
- Hispanic: Harris ~52%; Trump ~46% (historic GOP performance)
  - Hispanic men: ~54% Trump
  - Hispanic women: ~58% Harris
- Asian: Harris ~55%; Trump ~40%

### Age + Generation
- 18-29: Harris ~54%; Trump ~43% (closest in decades; Biden was ~+24 in 2020)
- 30-44: Harris ~50%; Trump ~48%
- 45-64: Trump ~52%; Harris ~46%
- 65+: Trump ~52%; Harris ~46%

### Region
- Northeast: Harris ~55-60%
- South: Trump ~55-60% (except VA + GA + NC competitive)
- Midwest: Trump narrow; Industrial Midwest swung Trump (PA + WI + MI)
- West: Mixed (CA Dem + Mountain West mixed; AZ + NV competitive; AK Trump)

### Income
- Lower- and middle-income voters leaned Trump
- Voters earning \\$100K+ leaned Harris
- A reversal of the older pattern in which higher-income voters leaned Republican

### Marital Status
- Married men: Trump ~+22
- Married women: Slightly Trump
- Single men: about even (48-48)
- Single women: Harris ~+23
- One of the largest divides in modern politics

## Battleground State Evolution

### Once-Battleground States Now Solid

| State | Was | Now |
|---|---|---|
| **OHIO** | 2004-2016 swing | Solid Trump 2024 (+11) |
| **FLORIDA** | 2000-2016 swing | Solid Trump 2024 (+13) |
| **IOWA** | 2008-2016 swing | Solid Trump 2024 (+13) |
| **MISSOURI** | 2008 swing | Solid Trump 2024 (+18) |
| **INDIANA** | 2008 swung Obama | Solid Trump 2024 (+19) |

### The 2024 Big 7 Battlegrounds (All Won by Trump)

| State | Margin | EVs |
|---|---|---|
| **PENNSYLVANIA** | Trump +1.7 | 19 |
| **GEORGIA** | Trump +2.2 | 16 |
| **NORTH CAROLINA** | Trump +3.1 | 16 |
| **MICHIGAN** | Trump +1.4 | 15 |
| **ARIZONA** | Trump +5.5 | 11 |
| **WISCONSIN** | Trump +0.9 | 10 |
| **NEVADA** | Trump +3.1 | 6 |

### Emerging Battlegrounds for Future

- **TEXAS** — Long-term Latino growth + Austin suburbs; could become competitive
- **NORTH CAROLINA** — Will likely remain competitive
- **VIRGINIA**: competitive in state races (Republican Glenn Youngkin won the governorship in 2021; Democrat Abigail Spanberger won it in 2025)
- **NEW HAMPSHIRE** — Already competitive in some elections
      `
    },
    {
      id: 'govvotin3-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for the voting divide in which MARRIED voters lean Republican while UNMARRIED voters, especially unmarried women, lean Democratic (two words).",
            answer: 'marriage gap',
            acceptableAnswers: ['marriage gap', 'Marriage gap', 'Marriage Gap', 'the marriage gap', 'marital gap'],
            hint: 'Related to the gender gap, but it splits voters by marital status; in recent exit polls, married men and unmarried women sit at opposite ends of the divide.'
          }
        ]
      }
    },
    {
      id: 'govvotin3-content-5',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Coalitions are not permanent. The New Deal coalition held from 1932 until civil rights laws and Vietnam split it in the 1960s; a Republican Sun Belt coalition then won most presidential elections from 1968 to 1988; Democrats rebuilt around minority, young, urban and college-educated voters. Since 2016, education has become one of the sharpest dividing lines: White voters without a college degree moved strongly Republican, and in 2024 Republicans also gained among Latino, Asian and young male voters. These shifts moved the battlegrounds: Ohio, Florida and Iowa became reliably Republican, while Arizona, Georgia, Nevada and North Carolina became swing states. Whether 2024 was a realignment is still debated: supporters point to broad coalition change, skeptics to a 1.5-point margin and the usual penalty for the party in power during high inflation.
      `
    },
    {
      id: 'govvotin3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to EXPLAIN how the DEMOGRAPHIC + GEOGRAPHIC PATTERNS of the 2024 ELECTION REFLECT BOTH CONTINUITY and CHANGE in American voting coalitions. Which response demonstrates COMPREHENSIVE UNDERSTANDING?",
            options: [
              "It notes continuity in Black, urban and female support for Democrats and change in Trump's gains among Latino, young male and working-class voters, citing specific data.",
              "It claims 2024 showed only change, with Black and urban voters shifting Republican and rural voters shifting Democratic, and offers no specific data.",
              "It claims 2024 showed only continuity, with every group voting exactly as in 2020, and lists national totals without any demographic breakdown.",
              "It describes the candidates' biographies, slogans and debate moments in detail but never connects them to demographic or geographic voting patterns.",
            ],
            correctAnswer: 0,
            explanation: "A strong response shows both continuity and change with specific data. Continuity: Black voters (about 85% Democratic), women, city dwellers and college-educated White voters still favored Democrats, while rural and White evangelical voters stayed Republican. Change: Republicans gained among Latino voters (about 46% Trump), Asian voters and young men, and the diploma divide widened (White non-college voters about 66-32 Trump). These shifts flipped all seven swing states. The other options claim only change or only continuity without evidence, invent reversals such as Black voters shifting Republican, or describe the campaign without connecting it to voting patterns."
          }
        ]
      }
    }
  ]
}
