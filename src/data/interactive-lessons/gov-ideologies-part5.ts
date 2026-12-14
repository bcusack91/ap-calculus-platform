export const govIdeologiesPart5Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol5-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Party systems before 1932 in brief (critical elections of 1800, 1828, 1860 and 1896; the Progressive reformers) |
| New Deal Liberalism (FDR 1932-1945; Great Society 1964-1968; consensus liberalism 1932-1968) |
| Conservative Resurgence (Goldwater 1964; Reagan Revolution 1980; Bush 41+43; conservative ascendance 1980-2016) |
| Polarization Era (1990s+; Newt Gingrich; Tea Party; Trumpism; progressive resurgence; current crisis) |

> 🔑 Key idea: American ideology has reorganized in eras, each opened by a critical election that reshuffled which groups support which party. Before 1932 a series of party systems began with elections such as 1800, 1828, 1860 and 1896. New Deal liberalism (1932-1968) built a consensus around an active federal government. A conservative resurgence (1968-2008), from Goldwater and Nixon through Reagan and the two Bushes, promoted supply-side economics, social conservatism and a strong defense. Since the 1990s, and especially since 2009, the parties have polarized ideologically, by party loyalty and emotionally.
      `
    },
    {
      id: 'govideol5-content',
      type: 'text' as const,
      content: `
## Eras 1–5 in Brief: Party Systems Before 1932

The AP course uses party history for one purpose: to show how **critical elections** realign party coalitions and how parties adapt their positions (EK 5.4.A.3, 5.5.A.2). Know the pattern, not the details.

| Era | Main parties | Realigning (critical) election | Core divide |
|---|---|---|---|
| **Founding (1790s–1820s)** | Federalists vs Democratic-Republicans | **1800**, the first peaceful transfer of power between parties | Strong national government and broad construction vs limited government and states' rights (the debate of Federalist No. 10 and Brutus No. 1 carried into party politics) |
| **Jacksonian (1828–1850s)** | Democrats vs Whigs | **1828** | Expanded white male suffrage and limited federal power vs an active federal role in banking, tariffs and internal improvements |
| **Civil War and Reconstruction (1860–1890s)** | Republicans vs Democrats | **1860** | The Republican Party, founded in 1854 to oppose the spread of slavery, built a Northern coalition; Democrats dominated the "Solid South" after Reconstruction |
| **Industrial era (1896–1932)** | Republicans dominant | **1896** | Republicans' pro-business, urban-industrial coalition defeated William Jennings Bryan's Democratic–Populist farm coalition; Progressive reformers in both parties then pushed for regulation and the 16th, 17th and 19th Amendments |

> 🔑 **AP Connection:** Each row shows the same process the exam tests for 1932, 1968 and later: a major election reshuffles which groups vote for which party, and the parties change their platforms to hold or win those groups.
      `
    },
    {
      id: 'govideol5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How did the FOUNDING ERA debate between FEDERALISTS (Hamilton, Adams) and ANTI-FEDERALISTS / DEMOCRATIC-REPUBLICANS (Patrick Henry, Jefferson; Madison only after 1791) establish enduring American ideological divisions, and how do BRUTUS 1 + FEDERALIST 10 + 51 reflect their opposing visions?",
            options: [
              "Federalists wanted a strong national government and argued in Federalist 10 and 51 that a large republic checks faction, while Brutus 1 warned it would swallow the states and liberty.",
              "Federalists preferred strong state governments and argued in Federalist 10 and 51 that small republics check faction, while Brutus 1 praised a large national republic.",
              "Anti-Federalists wrote Federalist 10 and 51 to defend state sovereignty, while Hamilton's Brutus 1 argued the Necessary and Proper Clause was too weak.",
              "Federalists and Anti-Federalists agreed on a large republic, and Brutus 1 differed from Federalist 10 and 51 only over where to place the national capital.",
            ],
            correctAnswer: 0,
            explanation: 'Federalists such as Hamilton and Adams wanted a strong national government, a broad reading of the Necessary and Proper Clause and a national bank. In Federalist 10 Madison argued that a large republic controls faction better than a small one, and in Federalist 51 that separation of powers and checks and balances let ambition counteract ambition. Brutus 1, an Anti-Federalist essay, warned that a large national republic would be too distant from the people, would use its broad powers to swallow the states and would endanger liberty; Anti-Federalist pressure helped produce the Bill of Rights. Jefferson\'s Democratic-Republicans carried that limited-government view forward. Brutus 1 was not Hamilton\'s, and Federalists did not favor small republics.'
          }
        ]
      }
    },
    {
      id: 'govideol5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for an election in which there is a realignment of political party support among voters, such as 1932 (EK 5.4.A.3).",
            answer: 'critical election',
            acceptableAnswers: ['critical election', 'Critical election', 'critical elections', 'realigning election', 'critical'],
            hint: 'FDR\'s 1932 victory built the New Deal coalition that lasted until the late 1960s.'
          }
        ]
      }
    },
    {
      id: 'govideol5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each major American ideological era to its years.**`,
      exercise: {
        dropdowns: [
          {
            label: "PROGRESSIVE ERA — TR + Wilson reform; trust-busting + women's suffrage + income tax + direct senate election + prohibition: ___",
            options: ['1789-1820s', '1828-1860', '1877-1900', '1900-1920', '1932-1968', '1968-2008', '2009-present']
          }
        ],
        correctAnswers: ['1900-1920'],
        hint1: 'PROGRESSIVE ERA 1900-1920 — TR Square Deal + Wilson New Freedom; cross-party reform; muckrakers; Pure Food + Drug Act 1906 + Meat Inspection 1906 + Sherman/Clayton/FTC; 16th Am income tax 1913 + 17th Am direct senators 1913 + 18th Am prohibition 1919 + 19th Am suffrage 1920.'
      }
    },
    {
      id: 'govideol5-content-2',
      type: 'text' as const,
      content: `
## Era 6: New Deal Liberalism (1932-1968)

### FDR + New Deal Coalition (1932-1945)

GREAT DEPRESSION + FDR response built ENDURING DEMOCRATIC COALITION:
- ECONOMIC recovery: AAA 1933 (farm price supports), NIRA 1933 (industrial codes; struck 1935), CCC, WPA, PWA (jobs programs), TVA 1933 (electrification), HOLC + FHA (housing), Glass-Steagall 1933 (banking + FDIC)
- LABOR: NATIONAL LABOR RELATIONS ACT (Wagner Act) 1935 — federal protection of unionization + collective bargaining; FLSA 1938 — minimum wage + max hours + child labor
- SAFETY NET: SOCIAL SECURITY ACT 1935 — old age + unemployment insurance; ADC (Aid to Dependent Children → AFDC)
- FINANCIAL: SEC 1934, FDIC 1933
- COURT-PACKING PLAN 1937 — failed but Court switched ("switch in time saved nine"); after 1937 SCOTUS upheld New Deal under expansive Commerce Clause + Spending Clause readings
- WWII expanded federal government role; victory + Cold War start

### Truman + Eisenhower + Cold War Consensus (1945-1961)

- TRUMAN — extension of New Deal (FAIR DEAL); CRA + civil rights agenda partly stalled by Southern Democrats; CONTAINMENT abroad; KOREAN WAR 1950-1953
- EISENHOWER (R) — accepted New Deal core (called "modern Republicanism"); INTERSTATE HIGHWAY ACT 1956; NDEA 1958; military-industrial complex warning 1961
- CONSENSUS ERA — bipartisan acceptance of New Deal economic role + Cold War foreign policy + civil rights gradualism

### LBJ Great Society (1964-1968)

LBJ's GREAT SOCIETY = peak of liberal expansion:
- CIVIL RIGHTS ACT 1964; VOTING RIGHTS ACT 1965; FAIR HOUSING ACT 1968
- MEDICARE + MEDICAID 1965 (health insurance for elderly + poor)
- ELEMENTARY + SECONDARY EDUCATION ACT 1965 (federal aid to schools); HIGHER EDUCATION ACT 1965
- HEAD START 1965 (early childhood); JOB CORPS 1965; FOOD STAMPS expanded; HUD created 1965
- IMMIGRATION ACT 1965 — abolished national origins quotas (1924 system); enabled massive non-European immigration
- NEA + NEH 1965 (arts + humanities funding)
- VIETNAM WAR 1965-1973 escalation undid LBJ's domestic agenda + presidency; "guns vs butter"
      `
    },
    {
      id: 'govideol5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "President whose Great Society program (1964-1968) included Civil Rights Act 1964 + VRA 1965 + Medicare/Medicaid 1965 + ESEA + HEA 1965 + Immigration Act 1965 + War on Poverty.",
            answer: 'Lyndon Johnson',
            acceptableAnswers: ['Lyndon Johnson', 'LBJ', 'Lyndon B. Johnson', 'Lyndon B Johnson', 'Johnson'],
            hint: 'Texas Democrat; succeeded JFK after Nov 22 1963 assassination; signed CRA July 2 1964 + VRA Aug 6 1965 + Medicare/Medicaid July 30 1965; Vietnam undid presidency.'
          }
        ]
      }
    },
    {
      id: 'govideol5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each major American ideological era to its years.**`,
      exercise: {
        dropdowns: [
          {
            label: "NEW DEAL LIBERALISM era — FDR coalition + Truman Fair Deal + Eisenhower modern Republicanism + LBJ Great Society; consensus on activist federal government + Cold War: ___",
            options: ['1789-1820s', '1828-1860', '1877-1900', '1900-1920', '1932-1968', '1968-2008', '2009-present']
          }
        ],
        correctAnswers: ['1932-1968'],
        hint1: 'NEW DEAL LIBERALISM 1932-1968 — FDR built coalition through Social Security 1935 + NLRA 1935 + Wagner Act + WPA + CCC + TVA; Truman extension; Eisenhower accepted New Deal core; LBJ Great Society peak with CRA 1964 + VRA 1965 + Medicare/Medicaid 1965; coalition fractured over Vietnam + civil rights backlash + economic stagflation by late 1960s.'
      }
    },
    {
      id: 'govideol5-content-3',
      type: 'text' as const,
      content: `
## Era 7: Conservative Resurgence (1968-2008)

### Goldwater + Reagan Revolution

- BARRY GOLDWATER 1964 — articulated MODERN CONSERVATISM ("extremism in defense of liberty is no vice"); lost 38 states + 61% to LBJ but laid intellectual + organizational groundwork
- NIXON SOUTHERN STRATEGY 1968 + 1972 — wedge issues (busing, law + order, anti-counterculture); won Southern Whites; resigned 1974 over Watergate
- CARTER 1977-1981 (D) — interlude; STAGFLATION + Iran hostage crisis weakened Democrats
- REAGAN 1980-1988 — REAGAN REVOLUTION; supply-side economics ("Reaganomics") — top tax rate 70% → 28%; deregulation; military buildup; "EVIL EMPIRE" speech 1983 + INF Treaty 1987 + Soviet collapse 1989-1991; appointed O'Connor 1981 (1st woman) + Scalia 1986 + Kennedy 1988
- BUSH 41 1989-1993 — "kinder, gentler" continuation; raised taxes 1990 ("READ MY LIPS: NO NEW TAXES" broken pledge cost re-election); Gulf War 1991; ADA 1990 + Clean Air Act 1990; appointed Souter (1990; turned liberal) + Thomas (1991)
- NEWT GINGRICH + CONTRACT WITH AMERICA 1994 — Republican REVOLUTION took House for first time since 1954 (Dem 40-year majority ended); Gingrich Speaker; introduced confrontational tactics + government shutdowns 1995-1996 + Clinton impeachment 1998-1999

### Clinton + New Democrats (1993-2001)

CLINTON "THIRD WAY" CENTRIST:
- TRIANGULATED between liberal Dems + Gingrich Republicans
- WELFARE REFORM 1996 PRWORA (replaced AFDC entitlement with TANF block grants + work requirements)
- NAFTA 1994 (free trade); WTO 1995
- DOMA 1996 + Don't Ask Don't Tell 1993 (anti-LGBTQ+ compromises)
- Crime Bill 1994 (mass incarceration legacy)
- BALANCED BUDGETS 1998-2001 (briefly)
- LEWINSKY scandal 1998 + IMPEACHMENT 1998-1999 (acquitted)

### Bush 43 + Compassionate Conservatism (2001-2009)

- 9/11 → AFGHAN WAR 2001 + IRAQ WAR 2003
- USA PATRIOT ACT 2001 (surveillance expansion)
- NCLB 2001 (No Child Left Behind — bipartisan with Ted Kennedy)
- BUSH TAX CUTS 2001 + 2003 (supply-side, sunset 2010, mostly extended Obama-era)
- MEDICARE PART D 2003 (prescription drug benefit; conservative entitlement expansion)
- HURRICANE KATRINA 2005 (FEMA failures; tarnished Bush)
- 2008 FINANCIAL CRISIS + GREAT RECESSION → TARP \\$700B Oct 2008 (bipartisan); McCain lost to Obama Nov 2008
      `
    },
    {
      id: 'govideol5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each major American ideological era to its years.**`,
      exercise: {
        dropdowns: [
          {
            label: "CONSERVATIVE RESURGENCE era — Goldwater 1964 + Nixon Southern Strategy + Reagan Revolution 1980 + Bush 41+43 + Gingrich 1994 Contract: ___",
            options: ['1789-1820s', '1828-1860', '1877-1900', '1900-1920', '1932-1968', '1968-2008', '2009-present']
          }
        ],
        correctAnswers: ['1968-2008'],
        hint1: 'CONSERVATIVE RESURGENCE 1968-2008 — Goldwater 1964 articulated movement; Nixon Southern Strategy; Reagan Revolution 1980 supply-side + military buildup; Bush 41 1989-1993; Gingrich CONTRACT WITH AMERICA 1994 + GOP House majority for first time since 1954; Bush 43 2001-2009; ended with 2008 financial crisis + Obama victory.'
      }
    },
    {
      id: 'govideol5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Why is the GINGRICH REVOLUTION 1994 + CONTRACT WITH AMERICA considered a major turning point in American POLARIZATION? How did it transform congressional norms + party polarization + relations with the executive branch?",
            options: [
              "Republicans won the House in 1994 for the first time in 40 years on a nationalized Contract with America, and Gingrich's tactics hardened party-line voting.",
              "Democrats won the House in 1994 for the first time in 40 years on the Contract with America, and Gingrich's tactics restored bipartisan bargaining between the two party caucuses.",
              "Republicans lost the House in 1994 after the Contract with America failed, and Gingrich then ended government shutdowns by working closely with Clinton and his party.",
              "The 1994 election changed little in Congress, since the Contract with America was a Senate party plan that focused only on foreign policy and missile defense.",
            ],
            correctAnswer: 0,
            explanation: 'In 1994 Republicans won the House for the first time in 40 years, gaining 54 seats after running a nationalized campaign on the Contract with America, a 10-item platform. Speaker Gingrich relied on confrontational tactics and strict party discipline, and two government shutdowns followed in 1995-96 during budget fights with President Clinton. Party-line voting rose as moderates in both parties became fewer, the nationalized midterm became a model for later campaigns, and the 1998 impeachment of Clinton deepened partisan conflict. Many scholars treat 1994 as a turning point toward today\'s polarized Congress. Republicans won rather than lost the House, Democrats did not run the Contract, and it was a House plan centered on domestic issues.'
          }
        ]
      }
    },
    {
      id: 'govideol5-content-4',
      type: 'text' as const,
      content: `
## Era 8: Polarization Era (2009-Present)

### Obama 2009-2017

- ARRA \\$787B stimulus 2009 (Keynesian); TARP continuation; auto bailouts (saved GM + Chrysler)
- ACA 2010 ("OBAMACARE") — largest health reform since Medicare; passed without single Republican vote; survived NFIB v. Sebelius 2012 + King v. Burwell 2015
- DODD-FRANK 2010 (financial regulation; CFPB created)
- TEA PARTY 2009-2016 — right-wing populist + anti-Obama; took House 2010 (60-seat GOP gain); FREEDOM CAUCUS; ousted Boehner 2015
- DACA 2012 (executive order; deferred deportation 800K childhood arrivals)
- OBERGEFELL 2015 SCOTUS established same-sex marriage right
- Iran JCPOA 2015 + Paris Accord 2015 + Cuba normalization
- TRUMP 2016 ELECTION: Trump defeated Clinton in the Electoral College (304-227) while losing the popular vote by about 2.9M

### Trump 2017-2021

- TAX CUTS AND JOBS ACT 2017 (cut corporate rate 35% → 21%)
- 3 SCOTUS APPOINTMENTS (Gorsuch 2017 replaced Scalia; Kavanaugh 2018 replaced Kennedy; Barrett 2020 replaced Ginsburg) producing a 6-3 conservative majority
- WITHDREW from Paris + TPP + Iran + WHO; tariffs on China + steel + aluminum
- IMMIGRATION ENFORCEMENT: travel ban on several majority-Muslim countries 2017 (upheld Trump v. Hawaii 2018); family separations at the border 2018; border wall construction; rescinded DACA (Reversed by DHS v. Regents 2020)
- FAILED ACA REPEAL July 2017 (McCain thumbs-down)
- 2 IMPEACHMENTS — Ukraine 2019 (acquitted) + Jan 6 incitement Jan 13 2021 (acquitted)
- COVID-19 pandemic 2020; Operation Warp Speed vaccine program; CARES Act \\$2.2T March 2020
- 2020 ELECTION: Biden won (popular vote +7M; Electoral 306-232); Trump disputed the result, and on January 6, 2021 a crowd of his supporters attacked the Capitol as Congress counted electoral votes
      `
    },
    {
      id: 'govideol5-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "President whose 1980 election launched a CONSERVATIVE RESURGENCE with supply-side economics, deregulation, military buildup, and 'New Federalism' devolution to states.",
            answer: 'Ronald Reagan',
            acceptableAnswers: ['Ronald Reagan', 'Reagan'],
            hint: 'Defeated Carter 1980 + Mondale 1984; "REAGAN REVOLUTION"; supply-side cut top tax rate 70% → 28%; "EVIL EMPIRE" speech 1983 + INF Treaty 1987; appointed O\'Connor 1981 + Scalia 1986 + Kennedy 1988.'
          }
        ]
      }
    },
    {
      id: 'govideol5-content-5',
      type: 'text' as const,
      content: `
### Biden 2021-2025

- AMERICAN RESCUE PLAN 2021 (\\$1.9T COVID + economic stimulus)
- BIPARTISAN INFRASTRUCTURE LAW Nov 2021 (\\$1.2T physical infrastructure)
- INFLATION REDUCTION ACT Aug 2022 (largest climate legislation US history; ~\\$370B clean energy + Medicare drug price negotiation)
- CHIPS + SCIENCE ACT Aug 2022 (semiconductor manufacturing); RESPECT FOR MARRIAGE ACT Dec 2022 (federal SS marriage protection)
- KETANJI BROWN JACKSON SCOTUS 2022 (1st Black woman Justice)
- DEMOCRATS LOST HOUSE Nov 2022 narrow margin → multiple Speaker votes (15 ballots McCarthy Jan 2023; ousted Oct 2023; Mike Johnson elected)
- BIDEN withdrew July 2024 after debate; Harris vs Trump
- TRUMP WON 2024 — won popular vote (+1.5%) + Electoral College 312-226 + GOP took Senate + held House

### Trump II 2025+

Heavy use of executive orders; federal workforce cuts and agency reorganizations (including closing USAID); broad tariffs; stepped-up immigration enforcement and deportations; withdrew from the Paris Agreement and WHO again; ended DEI programs in federal agencies and contracting; asserted greater presidential control over agencies and the civil service; extended the 2017 tax cuts (2025).

> 🔑 Key takeaway: The founding debate between Federalists, who wanted a strong national government, and Anti-Federalists and Jeffersonians, who feared one, still frames American ideology. Later eras show the same process at work: critical elections such as 1860, 1896, 1932 and 1980 realigned coalitions, and the winning coalition set the agenda for decades. The New Deal made activist federal government the consensus; Reagan's coalition challenged it with tax cuts, deregulation and New Federalism. Since Gingrich's 1994 Republican House majority, and especially since 2009, party-line voting, close elections and frequent changes in party control have defined the polarization era.
      `
    }
  ]
}
