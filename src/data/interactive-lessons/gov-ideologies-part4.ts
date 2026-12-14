export const govIdeologiesPart4Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol4-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Ideology × political parties (Democratic + Republican coalitions; minor parties — Libertarian, Green, Constitution; Tea Party 2009; MAGA 2016) |
| Ideology × interest groups (NRA, AARP, Sierra Club, ACLU, Federalist Society, Heritage Foundation, Brookings) |
| Ideology × media (FOX News, MSNBC, NPR, talk radio, social media echo chambers, partisan press) |
| Ideology × policymaking (gridlock, divided government, executive orders, judicial nominations, polarized Congress) |

> 🔑 Key idea: Ideology reaches government through four channels. Political parties are ideological coalitions: Democrats are the more liberal coalition and Republicans the more conservative one, and insurgent movements inside each party (the Tea Party, the Trump movement, progressive challengers) pull them further apart. Interest groups line up ideologically and lobby, litigate and endorse accordingly. Partisan media and social media reinforce what audiences already believe. In policymaking, polarization makes divided government prone to gridlock, so presidents increasingly use executive orders as a substitute for legislation, and fights over judicial nominations have intensified.
      `
    },
    {
      id: 'govideol4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: ideology and policymaking**`,
      exercise: {
        questions: [
          {
            question: "Based on the overview of ideology and policymaking, why do presidents increasingly rely on executive orders?",
            options: [
                "They substitute for legislation when a polarized, divided Congress is gridlocked",
                "The Constitution requires an executive order before Congress can take up a major bill",
                "Divided government makes Congress pass laws faster, leaving presidents little to do",
                "Executive orders need Senate confirmation, which is easier to win than a new law"
            ],
            correctAnswer: 0,
            explanation: "The key idea says a polarized Congress and divided government produce gridlock, and presidential executive orders substitute for legislation when Congress is stuck. No constitutional rule requires an executive order before a bill, divided government tends to produce stalemate rather than speed, and executive orders are not sent to the Senate for confirmation."
          }
        ]
      }
    },
    {
      id: 'govideol4-content',
      type: 'text' as const,
      content: `
## Ideology × Political Parties

| Party | Ideological Coalition | Key Factions |
|---|---|---|
| **DEMOCRATIC PARTY** | Liberal + progressive coalition | (1) ESTABLISHMENT LIBERALS (Biden, Pelosi, Schumer, Obama wing; pragmatic incrementalism); (2) PROGRESSIVES (Sanders, Warren, AOC, Squad, Justice Democrats; Medicare for All, Green New Deal, wealth tax); (3) BLUE DOG / MODERATE DEMOCRATS (often from Republican-leaning districts; fiscal restraint, slower social change); (4) BLACK CAUCUS (Clyburn; civil rights, voting rights focus); (5) HISPANIC CAUCUS; (6) NEW DEMOCRATS / DEMOCRATIC LEADERSHIP COUNCIL (Clinton-era centrist); demographic base = Black + Latino + Asian + LGBTQ+ + young + secular + college-educated White + organized labor + urban |
| **REPUBLICAN PARTY** | Conservative coalition | (1) TRADITIONAL CONSERVATIVES / ESTABLISHMENT (limited government, free trade, hawkish foreign policy; dominant before 2016); (2) POPULIST-NATIONALIST / MAGA (Trump and his allies; economic nationalism, tariffs, immigration restriction, skepticism of international institutions, traditional values); (3) RELIGIOUS RIGHT (evangelical and other religious conservatives; abortion restrictions, religious liberty, traditional marriage); (4) LIBERTARIANS / FREEDOM CAUCUS (for example, Sen. Rand Paul; minimal government, civil liberties, non-interventionism); (5) TEA PARTY (2009-2016 fiscal conservative movement; much of its base later backed Trump); demographic base = White non-college + religious + rural + older + Hispanic + Asian gains |
| **LIBERTARIAN PARTY** | Libertarian (minimal government in economy + personal life + non-interventionism abroad) | Founded 1971; Gary Johnson 2016 (3.3% best ever); typically <1%; spoiler concerns in close races |
| **GREEN PARTY** | Progressive + ecological + anti-corporate | Founded 1984 US; Ralph Nader 2000 (2.7%); Jill Stein 2012/2016/2024; critics call it a spoiler in close races |
| **CONSTITUTION PARTY** | Religious conservative + originalist | Founded 1992; very small; advocates small federal government + Christian nation |

### Major Insurgencies Reshaping Parties

| Insurgency | Year | Effect |
|---|---|---|
| **TEA PARTY** | 2009-2016 | Conservative populist, anti-establishment Republican movement; protested ACA, TARP, ARRA stimulus; took House 2010 (60-seat GOP gain; largest midterm shift since 1948); produced Freedom Caucus; ousted Boehner 2015; much of its base later backed Trump |
| **MAGA / TRUMP MOVEMENT** | 2015+ | Populist-nationalist movement that won control of the Republican Party; Trump won the 2016 nomination over establishment rivals (Bush, Rubio, Cruz); shifted GOP positions toward tariffs and immigration restriction; Trump won again in 2024 |
| **JUSTICE DEMOCRATS / SQUAD** | 2018+ | Progressive insurgency in Democratic Party; primaried establishment Democrats; AOC defeated Joe Crowley 2018; Squad (AOC, Omar, Tlaib, Pressley + later additions) advocates Medicare for All, Green New Deal and other progressive priorities; pulls party left |
| **NEVER TRUMP REPUBLICANS** | 2016+ | Anti-Trump conservatives (Romney, Cheney, Kinzinger, Lincoln Project); lost influence within the GOP; some endorsed Biden 2020 + Harris 2024 |
      `
    },
    {
      id: 'govideol4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Populist conservative movement that emerged in 2009 protesting the ACA, TARP and the ARRA stimulus; it helped produce the House Freedom Caucus, and many of its supporters later backed Trump in 2016.",
            answer: 'Tea Party',
            acceptableAnswers: ['Tea Party', 'tea party', 'the Tea Party'],
            hint: 'Republicans gained 63 House seats in the 2010 midterms, the largest midterm gain since 1938; the movement stressed lower spending, lower taxes and limited government.'
          }
        ]
      }
    },
    {
      id: 'govideol4-content-2',
      type: 'text' as const,
      content: `
## Ideology × Interest Groups

| Right-Leaning Groups | Left-Leaning Groups |
|---|---|
| **NRA** (National Rifle Association) — gun rights | **ACLU** (American Civil Liberties Union) — civil liberties + civil rights |
| **HERITAGE FOUNDATION** — conservative think tank; Project 2025 policy blueprint | **CENTER FOR AMERICAN PROGRESS** — liberal think tank |
| **FEDERALIST SOCIETY** — conservative legal pipeline; trains + screens judicial nominees for Republican administrations | **AMERICAN CONSTITUTION SOCIETY** — liberal legal counterpart |
| **US CHAMBER OF COMMERCE** — pro-business, generally Republican | **AFL-CIO** — labor federation, Democratic |
| **NATIONAL FEDERATION OF INDEPENDENT BUSINESS (NFIB)** — small business, Republican | **SEIU** (Service Employees) — Democratic; growing influence |
| **CHRISTIAN COALITION / FAMILY RESEARCH COUNCIL** — religious right, abortion + LGBTQ+ + religious liberty | **HUMAN RIGHTS CAMPAIGN** — LGBTQ+ rights |
| **CLUB FOR GROWTH** — anti-tax, primaries non-conservative Republicans | **EMILY'S LIST** — funds pro-choice Democratic women candidates |
| **NATIONAL RIGHT TO LIFE COMMITTEE / SUSAN B. ANTHONY LIST** — anti-abortion | **PLANNED PARENTHOOD ACTION FUND / NARAL** — abortion rights |
| **CATO INSTITUTE** — libertarian think tank | **SIERRA CLUB / NRDC / EDF** — environment |
| **AMERICANS FOR PROSPERITY (Koch)** — anti-tax, anti-regulation, libertarian-conservative | **MOVEON.ORG** — progressive organizing |
| **CONCERNED WOMEN FOR AMERICA** — religious conservative women | **NOW** (National Organization for Women) — feminist |
| **NATIONAL ASSOCIATION OF MANUFACTURERS** — pro-business | **NAACP / ACLU LDF** — civil rights |

### Special Cases

- **AARP** — bipartisan but defends Social Security + Medicare (often aligns with Democrats on entitlement preservation)
- **CHAMBER OF COMMERCE** — historically Republican but split on Trump (more comfortable with traditional GOP business agenda; uncertain on tariffs + immigration restrictions)
- **EVANGELICALS** — increasingly aligned with Trump despite earlier suspicion (transactional alliance over judicial nominations + abortion restrictions; Robert Jeffress, Franklin Graham endorsements)
      `
    },
    {
      id: 'govideol4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each interest group to its primary ideological alignment.**`,
      exercise: {
        dropdowns: [
          {
            label: "AARP — represents 50+ Americans; defends Social Security + Medicare (officially nonpartisan; endorses no candidates and lobbies both parties): ___",
            options: ['Right (Republican-leaning)', 'Left (Democratic-leaning)', 'Bipartisan']
          }
        ],
        correctAnswers: ['Bipartisan'],
        hint1: 'AARP — bipartisan officially; ~38M members 50+; defends Social Security + Medicare; aligns with Dems on entitlement preservation; aligns with Reps on prescription drug coverage at times; powerful interest group given older voter turnout.'
      }
    },
    {
      id: 'govideol4-content-3',
      type: 'text' as const,
      content: `
## Ideology × Media

| Outlet | Lean | Notes |
|---|---|---|
| **FOX NEWS** | Conservative | Largest cable news; Rupert Murdoch; Hannity, Carlson (until 2023), Ingraham, Bret Baier (more news-focused); fundamental to Republican media ecosystem |
| **MSNBC** | Liberal | Maddow, Joy Reid, Reverend Al Sharpton, Lawrence O'Donnell; Comcast/NBC; mirror of FOX for left |
| **CNN** | Center-left (perceived); has shifted somewhat under new management 2022+ | Anderson Cooper, Wolf Blitzer, Jake Tapper |
| **NPR / PBS** | Center to center-left | Higher educational + older audience; relatively balanced but accused of liberal lean |
| **NEW YORK TIMES / WASHINGTON POST** | Center-left editorial; broadly mainstream news coverage | Newsroom claims neutrality but accused of liberal lean; cover Trump era critically |
| **WALL STREET JOURNAL** | News center-right; editorial conservative | Murdoch-owned; news + opinion firewall; Bret Stephens + Peggy Noonan; influential among business + financial elites |
| **ASSOCIATED PRESS / REUTERS** | Wire services; relatively nonpartisan | Used by all outlets |
| **TALK RADIO** | Overwhelmingly conservative | Rush Limbaugh (1988-2021), Sean Hannity, Mark Levin; rural + commuter audiences; AM radio |
| **NEWSMAX / OAN / DAILY WIRE / BREITBART** | Far right | Grew during Trump era; voter fraud claims 2020; sometimes more loyal to Trump than FOX |
| **HUFFPOST / VOX / DAILY BEAST / SLATE / MOTHER JONES** | Liberal / progressive | Online-first; younger audience |
| **JACOBIN / NATION** | Progressive / left | Sanders + DSA-aligned |
| **NATIONAL REVIEW / WEEKLY STANDARD (defunct) / DISPATCH / BULWARK** | Conservative; some Never Trump | Bulwark + Dispatch founded by Never Trump conservatives 2018+ |
| **SOCIAL MEDIA** | Algorithmic amplification of ideologically congenial content; ECHO CHAMBERS + FILTER BUBBLES | Twitter/X under Musk shifted right; Facebook reduces political content; TikTok dominant for Gen Z; YouTube + Joe Rogan-style podcasts (Rogan endorsed Trump 2024) influential |

### Decline of Centrist News

- LOCAL NEWSPAPERS — over 2,500 closed since 2005; "NEWS DESERTS" leave communities reliant on national + partisan sources
- NETWORK EVENING NEWS — declining audience (~6M each for ABC + NBC + CBS, down from ~50M cumulative 1980); older demographic
- FAIRNESS DOCTRINE — abolished 1987 by FCC under Reagan; enabled rise of partisan talk radio
- 24-HOUR CABLE NEWS — CNN founded 1980; FOX + MSNBC 1996; need to fill airtime drives opinion + outrage content
      `
    },
    {
      id: 'govideol4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each interest group to its primary ideological alignment.**`,
      exercise: {
        dropdowns: [
          {
            label: "ACLU — civil liberties + civil rights litigation; sides with liberals on most policy fights (abortion rights, immigrant rights, criminal-justice reform), though it has defended unpopular speakers such as the neo-Nazi Skokie march 1977: ___",
            options: ['Right (Republican-leaning)', 'Left (Democratic-leaning)', 'Bipartisan']
          }
        ],
        correctAnswers: ['Left (Democratic-leaning)'],
        hint1: 'ACLU — left/Democratic-leaning on policy advocacy but defends civil liberties of all (neo-Nazi Skokie march 1977 free speech + Citizens United 2010 corporate speech for nonprofit advocacy); roots in 1920 founding to defend WWI dissenters.'
      }
    },
    {
      id: 'govideol4-content-4',
      type: 'text' as const,
      content: `
## Ideology × Policymaking

### Gridlock + Divided Government

| Period | President | Senate | House | Notes |
|---|---|---|---|---|
| 2007-2008 | Bush 43 (R) | Dem | Dem | Divided; passed TARP (Oct 2008) bipartisan |
| 2009-2010 | Obama (D) | Dem 60* | Dem | UNIFIED — passed ARRA, ACA (briefly 60 Dem senators with Specter switch + Franken seated July 2009 to Brown election Jan 2010); largest legislative window since LBJ |
| 2011-2014 | Obama (D) | Dem | Rep (Tea Party wave) | Divided; debt ceiling crises 2011 + 2013; government shutdown 2013 (16 days over ACA defunding) |
| 2015-2016 | Obama (D) | Rep | Rep | Divided; McConnell blocked Garland nomination 2016 |
| 2017-2018 | Trump (R) | Rep | Rep | UNIFIED — passed Tax Cuts and Jobs Act 2017; failed ACA repeal (McCain thumbs down July 2017) |
| 2019-2020 | Trump (R) | Rep | Dem (2018 blue wave) | Divided; impeachments 2019 + 2021; CARES Act 2020 bipartisan; Trump judicial nominees (incl. Barrett 2020, 52-48) confirmed by the Republican Senate |
| 2021-2022 | Biden (D) | Dem 50/50* (Harris breaks ties) | Dem | UNIFIED narrowly — passed ARP 2021, Bipartisan Infrastructure 2021, CHIPS 2022, Inflation Reduction Act 2022, Respect for Marriage Act 2022 |
| 2023-2024 | Biden (D) | Dem | Rep | Divided; multiple speaker votes (15 ballots McCarthy Jan 2023; ousted Oct 2023; Mike Johnson elected); debt ceiling deal June 2023; minimal legislation |
| 2025-2026 | Trump (R) | Rep | Rep (narrow) | Unified; extended the 2017 tax cuts (2025); focus on border enforcement and tariffs; 43-day shutdown in fall 2025 |

### Executive Orders as Workaround

When Congress is gridlocked or hostile, Presidents use **EXECUTIVE ORDERS** + memoranda + agency action:
- OBAMA — DACA 2012, Clean Power Plan 2015, transgender military service, Title IX guidance, immigration enforcement priorities
- TRUMP I: travel ban on several majority-Muslim countries 2017 (upheld in Trump v. Hawaii 2018), withdrew from Paris Accord + TPP + Iran deal, repealed Obama EOs, regulatory rollbacks
- BIDEN: rejoined Paris + WHO, sought to revive the Iran deal (JCPOA), reversed Trump EOs day 1, student debt forgiveness (struck Biden v. Nebraska 2023), Title IX expansion
- TRUMP II 2025+: federal workforce cuts, stepped-up immigration enforcement, tariffs, withdrew from Paris + WHO again
      `
    },
    {
      id: 'govideol4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for when one party controls the presidency and the other party controls at least one chamber of Congress (EK 2.3.A.3).",
            answer: 'divided government',
            acceptableAnswers: ['divided government', 'Divided government', 'Divided Government', 'divided'],
            hint: 'It can lead to more intense partisanship and to votes against a president\'s initiatives and appointments.'
          }
        ]
      }
    },
    {
      id: 'govideol4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How does DIVIDED GOVERNMENT (different parties controlling Presidency + at least one chamber) produce GRIDLOCK, and how do PRESIDENTIAL EXECUTIVE ORDERS function as a workaround when Congress is hostile or polarized?",
            options: [
              "Divided control makes major bills and budgets hard to pass, so presidents turn to executive orders that act fast but can be reversed by successors or blocked by courts.",
              "Divided control speeds major bills, since each party must compromise, so presidents rarely issue executive orders except during wartime emergencies.",
              "Divided government means one party controls both chambers and the presidency, and executive orders then become permanent laws that successors cannot change or courts review.",
              "Divided control has no effect on lawmaking, and executive orders require approval from two-thirds of the Senate before they take effect.",
            ],
            correctAnswer: 0,
            explanation: 'Divided government means one party holds the presidency and the other controls at least one chamber of Congress. In a polarized era that makes major bills, budgets and debt-limit increases hard to pass, producing gridlock and repeated shutdown threats. Presidents respond with executive orders and agency actions, such as Obama\'s DACA program, Trump\'s travel ban and Biden\'s student-debt relief. These act quickly but have limits: a successor can reverse them, courts can strike them down (Biden v. Nebraska ended the debt plan in 2023), and they cannot create new statutory authority or money. Divided control slows rather than speeds lawmaking, and executive orders need no Senate approval.'
          }
        ]
      }
    },
    {
      id: 'govideol4-content-5',
      type: 'text' as const,
      content: `
### Judicial Nominations Escalation

| Year | Event |
|---|---|
| 1987 | Robert Bork rejected 42-58; "Borking" of nominees begins; Reagan eventually appoints Anthony Kennedy |
| 1991 | Clarence Thomas confirmed 52-48 after Anita Hill testimony |
| 2016 | Senate Majority Leader McConnell holds no hearing on Merrick Garland; nomination expires after 293 days; "Biden Rule" cited |
| 2017 | Neil Gorsuch confirmed 54-45 to the seat left open after the Garland blockade |
| 2018 | Brett Kavanaugh confirmed 50-48 after Christine Blasey Ford testimony |
| 2020 | Amy Coney Barrett confirmed 52-48 eight days before the election; critics contrasted it with the 2016 Garland reasoning, while supporters noted that the same party now held the Senate and the White House |
| 2022 | Ketanji Brown Jackson confirmed 53-47 (1st Black woman Justice) — Republicans Collins, Murkowski, Romney joined Dems |

> 🔑 Key takeaway: Each party is a coalition of factions, and insurgencies inside a party can move its agenda faster than general elections do. Interest groups and media sort along ideological lines, which deepens polarization. When control of government is divided, major bills and budgets stall, and presidents turn to executive orders, which act quickly but can be reversed by successors and struck down by courts. Senate confirmation of judges, a check on the president's appointment power, has become a party-line contest since the Bork fight in 1987, and appointments produced the 6-3 conservative Supreme Court majority in place since 2020.
      `
    },
    {
      id: 'govideol4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does the FEDERALIST SOCIETY operate as the conservative judicial pipeline, and how have escalating SCOTUS confirmation battles (Bork 1987, Garland 2016, Kavanaugh 2018, Barrett 2020, KBJ 2022) reshaped the Court?",
            options: [
              "The Federalist Society vets conservative nominees, and fights from Bork through Garland, Kavanaugh and Barrett hardened party-line votes and produced a 6-3 conservative majority.",
              "The Federalist Society is a liberal bar group that rates nominees, and fights from Bork through Barrett produced a 5-4 liberal majority with mostly bipartisan votes in the Senate.",
              "The Federalist Society is a Senate committee that schedules hearings, and Bork, Garland and Barrett were each confirmed unanimously within a month.",
              "The Federalist Society trains only conservative state judges, and the confirmations of Kavanaugh, Barrett and Jackson were decided by the House.",
            ],
            correctAnswer: 0,
            explanation: 'FEDERALIST SOCIETY (founded 1982) trains + screens conservative judicial nominees for Republican administrations; Leonard Leo key adviser; ALL current Republican Justices (Roberts, Thomas, Alito, Gorsuch, Kavanaugh, Barrett) have ties; liberal counterpart American Constitution Society (2001) less institutionally powerful. ESCALATION: BORK 1987 rejected 42-58; Ted Kennedy speech; Kennedy nominated → Lawrence + Obergefell. THOMAS 1991 — Anita Hill 52-48. GARLAND 2016 — McConnell 269-day blockade citing "Biden Rule"; Gorsuch nominated. GORSUCH 2017 — 54-45. KAVANAUGH 2018 — Ford testimony 50-48. BARRETT 2020 — REVERSED Garland reasoning, 8 days before election, 52-48; cemented 6-3. KBJ 2022 — first Black woman 53-47. 6-3 IMPACT — e.g., Dobbs 2022 overruled Roe (EK 2.9.A.2).'
          }
        ]
      }
    },
    {
      id: 'govideol4-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Presidential power that Senate confirmation checks — at stake in the Bork, Garland, Kavanaugh and Barrett fights (EK 2.5.A.1): the ___ power.",
            answer: 'appointment',
            acceptableAnswers: ['appointment', 'appointments', 'appointment power', 'Appointment', 'nomination', 'nominating'],
            hint: 'The president\'s longest-lasting influence comes from life-tenured judges chosen this way (EK 2.5.A.2).'
          }
        ]
      }
    },
    {
      id: 'govideol4-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each interest group to its primary ideological alignment.**`,
      exercise: {
        dropdowns: [
          {
            label: "Federalist Society — trains + screens conservative judicial nominees; Leonard Leo Bush 43 + Trump adviser; every current Republican-appointed Justice has ties: ___",
            options: ['Right (Republican-leaning)', 'Left (Democratic-leaning)', 'Bipartisan']
          }
        ],
        correctAnswers: ['Right (Republican-leaning)'],
        hint1: 'FEDERALIST SOCIETY — right/Republican-leaning; founded 1982; trains conservative law students; screens + recommends judicial nominees for Republican administrations; pipeline produced Roberts/Thomas/Alito/Gorsuch/Kavanaugh/Barrett.'
      }
    }
  ]
}
