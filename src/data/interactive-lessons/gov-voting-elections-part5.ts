export const govVotingElectionsPart5Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin5-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Suffrage expansion timeline (1789 mostly White male property owners, a small fraction of adults → universal White male 1850s → Black men 1870/15th Am → women 1920/19th Am → 18+ 1971/26th Am) |
| Campaign + media evolution (front-porch 1880s → whistle-stops 1900s-30s → radio 1930s-50s → television 1960-2000 → digital 2008-present → podcasts/social/AI 2020s) |
| Campaign finance evolution (Tillman 1907 + FECA 1971 + Buckley 1976 + BCRA 2002 + Citizens United 2010 + SpeechNow 2010 + McCutcheon 2014; from soft money to Super PAC era) |
| Voting access evolution (Jim Crow 1877-1965 → 15th Amendment enforced through the VRA 1965 + reauthorizations → ongoing debates over state voting laws → 2020 COVID expansion of mail and early voting) |
| Polarization + partisan voting evolution (more crossover voting in the 1960s-70s → about 95% of partisans backing their own nominee today; declining ticket-splitting; nationalization of politics) |

> 🔑 Key idea: This part tracks four long-term changes. Suffrage grew from mainly White male property owners in 1789 to nearly all adult citizens through amendments (15th, 19th, 23rd, 24th, 26th), the Voting Rights Act of 1965 and court rulings, after Jim Crow laws blocked Black voters for almost a century. Campaigns moved from front-porch speeches to train tours, radio, television, the internet and now podcasts and social media, each giving candidates new ways to reach voters. Campaign finance moved from little regulation to post-Watergate rules: FECA (1971, amended 1974) created the FEC and disclosure; Buckley v. Valeo (1976) struck spending limits and opened the door to unlimited independent spending; BCRA (2002) banned soft money; Citizens United and SpeechNow (2010) produced super PACs; and McCutcheon (2014) struck aggregate limits. Meanwhile, voters became far more loyal to one party.
      `
    },
    {
      id: 'govvotin5-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: campaign finance over time**`,
      exercise: {
        questions: [
          {
            question: "According to the overview, what did Buckley v. Valeo (1976) do to campaign finance?",
            options: [
                "Created the Federal Election Commission and the first disclosure rules",
                "Struck down spending limits and opened an independent-spending loophole",
                "Banned unlimited soft-money donations to the national party committees",
                "Struck down aggregate limits on how much one person can give in total"
            ],
            correctAnswer: 1,
            explanation: "The overview says BUCKLEY (1976) struck spending limits and created the independent-expenditure loophole. FECA (1971, with its 1974 amendments) created the FEC and disclosure rules, BCRA (2002) banned soft money, and McCutcheon (2014) struck aggregate individual limits."
          }
        ]
      }
    },
    {
      id: 'govvotin5-content',
      type: 'text' as const,
      content: `
## Suffrage Expansion Timeline (1789-Present)

### Founding Era (1789-1850s)

- **1789 ELECTORATE** — states limited voting mainly to White men who owned property, a small fraction of the adult population
- **STATE PROPERTY QUALIFICATIONS** — most required White + male + property-owning + adult (21+)
- **NJ 1776-1807** — only state allowing women to vote (rescinded 1807)
- **PROPERTY QUALIFICATIONS DROPPED** — gradually 1790s-1850s; complete by Civil War
- **JACKSONIAN DEMOCRACY** (1828-) — universal White male suffrage; mass democracy emerged

### Civil War + Reconstruction (1865-1877)

- **15TH AMENDMENT (1870)** — vote cannot be denied based on race; Reconstruction-era
- **BLACK VOTING SURGED** in South (1870-77); Black congressmen elected (Hiram Revels MS 1870 1st Black senator; Joseph Rainey SC 1st Black House)
- **15TH AM EFFECTIVELY SUSPENDED 1877-1965** — Compromise of 1877 ended Reconstruction; Jim Crow began

### Jim Crow Era (1877-1965)

Following Compromise of 1877 + federal abandonment of enforcement:
- **POLL TAXES** — required payment to vote (\\$1-2 was significant in poor South); cumulative often
- **LITERACY TESTS** — read + interpret state constitution; arbitrary enforcement
- **GRANDFATHER CLAUSES** — exempted those whose grandfathers voted before 1867 (only Whites); struck down Guinn v. US 1915
- **WHITE PRIMARIES** — only White Democrats could vote in Dem primary (only competitive election in South); struck down Smith v. Allwright 1944
- **REGISTRATION BARRIERS** — purges + restricted registration windows + irregular hours
- **VIOLENCE + INTIMIDATION** — KKK + White League + lynchings + economic retaliation
- **EFFECT** — Black voter registration in MS dropped from 67% (1867) to 6.7% (1964); ~90% of Black Southerners disenfranchised

### Women's Suffrage (1920)

- **SENECA FALLS CONVENTION** (1848) — first women's rights convention; Stanton + Mott Declaration of Sentiments
- **WYOMING TERRITORY 1869** — first place to grant women full voting rights
- **PROGRESSIVE ERA** — state-by-state expansion 1890s-1910s
- **NAWSA** (Carrie Chapman Catt) + **NWP** (Alice Paul) — leadership organizations
- **19TH AMENDMENT (Aug 18 1920)** — TN was 36th state to ratify; "Anthony Amendment" — vote cannot be denied based on sex
- **EFFECT**: added about 26M potential women voters, roughly doubling the electorate; women's turnout was lower at first and has exceeded men's since 1980
      `
    },
    {
      id: 'govvotin5-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: suffrage and Jim Crow**`,
      exercise: {
        questions: [
          {
            question: "Why did the 15th Amendment (1870) fail to protect most Black Southerners' voting rights until 1965?",
            options: [
                "It covered only federal elections and left state elections unregulated",
                "Congress formally repealed it as part of the Compromise of 1877 deal",
                "The Supreme Court struck it down in the 1915 case Guinn v. United States",
                "After 1877, states blocked them with poll taxes and literacy tests"
            ],
            correctAnswer: 3,
            explanation: "The lesson says the 15th Amendment was effectively suspended from 1877 to 1965: after federal enforcement ended, Jim Crow states used poll taxes, literacy tests, grandfather clauses, white primaries and violence. The amendment was never repealed and covers all elections, and Guinn v. United States (1915) struck down grandfather clauses rather than the amendment."
          }
        ]
      }
    },
    {
      id: 'govvotin5-content-2',
      type: 'text' as const,
      content: `
### Civil Rights Era (1957-1968)

- **CIVIL RIGHTS ACT 1957** — Eisenhower-era; created Civil Rights Commission + DOJ Civil Rights Division
- **CIVIL RIGHTS ACT 1960** — strengthened voting protections
- **24TH AMENDMENT (1964)** — banned poll taxes in federal elections
- **CIVIL RIGHTS ACT 1964** — banned discrimination in public accommodations + employment
- **VOTING RIGHTS ACT 1965** — THE landmark; signed by LBJ Aug 6 after Selma Bloody Sunday March 7 + LBJ "We Shall Overcome" speech March 15; Section 5 preclearance + Section 4(b) coverage formula + Section 2 vote dilution
- **HARPER v. VIRGINIA BOARD OF ELECTIONS (1966)** — extended poll tax ban to state elections via 14th Amendment
- **EFFECT** — Black voter registration in MS rose 6.7% (1964) → 59.8% (1967); transformed Southern politics

### Vietnam Era + Voting Age (1971)

- **OREGON v. MITCHELL (1970)** — SCOTUS held Congress could lower voting age to 18 for FEDERAL but not STATE elections (would have created chaos)
- **26TH AMENDMENT (1971)** — lowered voting age to 18 for ALL elections; FASTEST amendment ratification in US history (3 months 8 days); expanded electorate by ~11M young voters
- **VIETNAM CONTEXT** — "old enough to fight, old enough to vote"

### Modern Era (1965-present)

- **VRA REAUTHORIZATIONS** — 1970 + 1975 + 1982 (Reagan; added results test) + 2006 (Bush 25-year extension)
- **MOTOR VOTER ACT (NVRA) 1993** — required states to offer voter registration at DMVs + welfare offices + military recruitment
- **HELP AMERICA VOTE ACT (HAVA) 2002** — post-2000 FL fiasco; election administration reform + provisional ballots + voter ID standards + voting machine standards
- **AFTER THE VRA** — Congress reauthorized the act several times (most recently in 2006); states still set many voting rules, and debates over voter ID, early voting and mail voting continue. Note: later court rulings on the VRA's coverage formula are not tested; the exam focuses on the 15th Amendment → VRA → state voting laws sequence (EK 5.1)
- **AUTOMATIC VOTER REGISTRATION** — adopted by about two dozen states + DC since 2015
- **2020 COVID EXPANSION** — more than 40% of voters cast ballots by mail; early voting expanded
- **POST-2020 CHANGES**: some states tightened rules on mail voting, drop boxes and ID (for example Georgia's SB 202 in 2021, Florida and Texas), while others expanded mail and early voting; courts blocked some provisions
- **2024 SHIFT**: after discouraging mail voting in 2020, the Trump campaign and the Republican Party urged supporters to vote early and by mail
      `
    },
    {
      id: 'govvotin5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which 1965 LANDMARK LEGISLATION restored BLACK VOTING ACCESS by banning literacy tests + creating PRECLEARANCE for jurisdictions with HISTORY OF DISCRIMINATION?",
            options: [
              "The Voting Rights Act of 1965, suspending literacy tests and requiring preclearance in covered jurisdictions",
              "The Civil Rights Act of 1964, banning segregation in public accommodations and creating preclearance for school jurisdictions",
              "The 24th Amendment, banning poll taxes and literacy tests for voting in federal and state elections",
              "The Civil Rights Act of 1957, creating the Civil Rights Commission and a Justice Department division",
            ],
            correctAnswer: 0,
            explanation: "The Voting Rights Act of 1965, passed after the Selma marches, suspended literacy tests and required jurisdictions with a history of discrimination to get federal preclearance before changing voting rules (Section 5). Black registration in Mississippi rose from 6.7% in 1964 to 59.8% in 1967. The Civil Rights Act of 1964 targeted segregation in public accommodations and jobs and created no preclearance. The 24th Amendment banned poll taxes only, and only in federal elections. The Civil Rights Act of 1957 created the Civil Rights Commission but was far weaker."
          }
        ]
      }
    },
    {
      id: 'govvotin5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year that 26TH AMENDMENT lowered VOTING AGE from 21 to 18 during VIETNAM WAR (fastest amendment ratification ever).",
            answer: '1971',
            acceptableAnswers: ['1971'],
            hint: '26TH AMENDMENT (1971) — lowered voting age 21 → 18; Vietnam War context ("old enough to fight, old enough to vote"); FASTEST amendment ratification in US history (3 months 8 days from Congress passage); expanded electorate by ~11M young voters; followed Oregon v. Mitchell 1970 SCOTUS decision that Congress could lower voting age for federal but not state elections (would have created chaos); 18-29 turnout has historically been LOWEST.'
          }
        ]
      }
    },
    {
      id: 'govvotin5-content-3',
      type: 'text' as const,
      content: `
## Campaign + Media Evolution

### Front-Porch Campaigns (1880s-1900s)

- **CANDIDATES DID NOT ACTIVELY CAMPAIGN** — considered undignified to seek office
- **GARFIELD 1880** — front-porch in Mentor, OH; voters came to him
- **HARRISON 1888** — front-porch in Indianapolis
- **MCKINLEY 1896** — front-porch in Canton, OH; ~750,000 visitors
- **JENNINGS BRYAN 1896** — broke convention by traveling country giving speeches; lost to McKinley but established precedent

### Whistle-Stop Era (1900s-1940s)

- **CANDIDATES TRAVELED BY TRAIN** — gave dozens of speeches per day from rear platforms
- **TR + WILSON + FDR + TRUMAN** — extensive train tours
- **TRUMAN 1948** — famous "Give 'em Hell, Harry" whistle-stop tour through Midwest; defeated heavily favored Dewey
- **EISENHOWER 1952** — combined train + plane (jet age beginning)

### Radio Era (1930s-1950s)

- **FDR FIRESIDE CHATS** (1933-44) — 30 radio addresses; intimate medium; transformed presidential communication
- **POLITICAL ADS ON RADIO** — first political radio ads
- **HUEY LONG** + **FATHER COUGHLIN** — populist radio voices

### Television Era (1960-2000)

- **NIXON-KENNEDY DEBATE 1960** — first televised presidential debate; Kennedy looked young + tan + relaxed; Nixon sweaty + 5 o'clock shadow + recovering from illness; radio listeners thought Nixon won; TV viewers thought Kennedy won; signaled TV importance
- **DAISY AD 1964** — Johnson campaign nuclear war ad against Goldwater; ran ONCE but became famous
- **REAGAN MEDIA AGE 1980-1988** — "Great Communicator"; daily message discipline; theatrical campaign events
- **NEGATIVE ADS EXPLOSION** — Willie Horton 1988; Swift Boat 2004; defining genre of TV politics
- **CABLE NEWS** — CNN founded 1980; Fox News 1996 (launched by Rupert Murdoch with Roger Ailes as its chief; it became the most-watched cable news channel, with a largely conservative audience); MSNBC 1996; transformed news cycle from daily to 24/7
      `
    },
    {
      id: 'govvotin5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Cable news network launched in 1996 by Rupert Murdoch, with Roger Ailes as its chief, that became the most-watched cable news channel, with a largely conservative audience.",
            answer: 'Fox News',
            acceptableAnswers: ['Fox News', 'Fox', 'fox news', 'Fox News Channel', 'FOX', 'FOX News'],
            hint: 'Launched the same year as MSNBC (1996); Roger Ailes had been a Republican media consultant. It helped move cable news toward opinion programming.'
          },
          {
            prompt: "Democratic president who won the 1948 election in an upset after a whistle-stop tour, defeating Tom DEWEY, whom pollsters predicted would win.",
            answer: 'Truman',
            acceptableAnswers: ['Truman', 'Harry Truman', 'TRUMAN', 'truman', 'President Truman'],
            hint: 'HARRY TRUMAN 1948 — defeated Tom DEWEY in upset (Chicago Daily Tribune\'s "DEWEY DEFEATS TRUMAN" headline became iconic); famous WHISTLE-STOP TOUR through Midwest with "Give \'em Hell, Harry" rallying cry; pollsters used FLAWED QUOTA SAMPLING + stopped polling weeks before election; 1948 marked end of pre-scientific quota polling + transition to systematic random sampling; 303-189 EC + 49.6-45.1 popular vote.'
          }
        ]
      }
    },
    {
      id: 'govvotin5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each CAMPAIGN ERA to its DOMINANT MEDIUM/CHARACTERISTICS.**`,
      exercise: {
        dropdowns: [
          {
            label: "FRONT-PORCH ERA (1880s-1900s) — _______:",
            options: ['Candidates did not actively campaign; voters came to candidate; Garfield + Harrison + McKinley exemplars', 'FDR Fireside Chats transformed presidential communication; first political radio ads; Long + Coughlin populist voices', 'Kennedy-Nixon 1960 first televised debate; Daisy Ad 1964; Reagan Great Communicator; negative ads explosion (Horton 1988; Swift Boat 2004)', 'Obama 2008 transformative digital operation; small donor Internet fundraising; social media; Big Data analytics', 'Long-form podcast interviews + TikTok and other social platforms + concern over AI deepfakes']
          },
          {
            label: "TELEVISION ERA (1960-2004) — _______:",
            options: ['Candidates did not actively campaign; voters came to candidate; Garfield + Harrison + McKinley exemplars', 'FDR Fireside Chats transformed presidential communication; first political radio ads; Long + Coughlin populist voices', 'Kennedy-Nixon 1960 first televised debate; Daisy Ad 1964; Reagan Great Communicator; negative ads explosion (Horton 1988; Swift Boat 2004)', 'Obama 2008 transformative digital operation; small donor Internet fundraising; social media; Big Data analytics', 'Long-form podcast interviews + TikTok and other social platforms + concern over AI deepfakes']
          }
        ],
        correctAnswers: ['Candidates did not actively campaign; voters came to candidate; Garfield + Harrison + McKinley exemplars', 'Kennedy-Nixon 1960 first televised debate; Daisy Ad 1964; Reagan Great Communicator; negative ads explosion (Horton 1988; Swift Boat 2004)'],
        hint1: 'FRONT-PORCH ERA (1880s-1900s) — considered undignified for candidates to actively seek office; voters came to candidate\'s home; James Garfield 1880 (Mentor OH) + Benjamin Harrison 1888 (Indianapolis) + William McKinley 1896 (Canton OH ~750,000 visitors); William Jennings Bryan 1896 BROKE convention by traveling country giving speeches (lost to McKinley but established precedent for active campaigning).',
        hint2: 'TELEVISION ERA (1960-2000) — Kennedy-Nixon 1960 first televised presidential debate (Kennedy looked young + tan + relaxed; Nixon sweaty + 5 o\'clock shadow + recovering from illness; radio listeners thought Nixon won; TV viewers thought Kennedy won — signaled TV importance); Daisy Ad 1964 LBJ nuclear war ad against Goldwater (ran ONCE but became famous); Reagan 1980-88 "Great Communicator" daily message discipline + theatrical events; negative ads explosion — Willie Horton 1988 (Bush vs Dukakis) + Swift Boat 2004 (anti-Kerry); cable news (CNN 1980 + Fox 1996 + MSNBC 1996) transformed news cycle to 24/7.'
      }
    },
    {
      id: 'govvotin5-content-4',
      type: 'text' as const,
      content: `
### Digital Era (2000-present)

- **DEAN 2004** — first major digital campaign; Internet fundraising + organizing; collapsed
- **OBAMA 2008** — transformative digital operation; small donor fundraising via Internet; social media use; Big Data analytics
- **ROMNEY 2012**: its Election Day turnout app, Orca, failed
- **OBAMA 2012** — sophisticated Project Narwhal data + microtargeting
- **TRUMP 2016**: used Twitter for free media and heavily targeted Facebook ads (digital director Brad Parscale); the campaign era also brought disputes over Cambridge Analytica's data use and Russian social-media interference
- **BIDEN 2020 + HARRIS 2024**: digital fundraising plus a traditional ground game

### Podcast + Social Media + AI Era (2020s)

- **PODCASTS** — Joe Rogan #1 podcast; The Daily NYT; Pod Save America (left); Ben Shapiro + Megyn Kelly (right)
- **PODCAST INTERVIEWS 2024**: candidates sat for long-form interviews to reach audiences that skip traditional news (Trump on shows popular with young men such as The Joe Rogan Experience; Harris on Call Her Daddy); young men moved toward Trump between 2020 and 2024
- **SOCIAL MEDIA**: TikTok rising; Instagram, YouTube and X (whose owner, Elon Musk, backed Trump in 2024); Facebook less central for politics
- **AI + DEEPFAKES**: an emerging concern (for example an AI robocall imitating President Biden before the 2024 New Hampshire primary)
      `
    },
    {
      id: 'govvotin5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each CAMPAIGN ERA to its DOMINANT MEDIUM/CHARACTERISTICS.**`,
      exercise: {
        dropdowns: [
          {
            label: "PODCAST + SOCIAL + AI ERA (2020s) — _______:",
            options: ['Candidates did not actively campaign; voters came to candidate; Garfield + Harrison + McKinley exemplars', 'FDR Fireside Chats transformed presidential communication; first political radio ads; Long + Coughlin populist voices', 'Kennedy-Nixon 1960 first televised debate; Daisy Ad 1964; Reagan Great Communicator; negative ads explosion (Horton 1988; Swift Boat 2004)', 'Obama 2008 transformative digital operation; small donor Internet fundraising; social media; Big Data analytics', 'Long-form podcast interviews + TikTok and other social platforms + concern over AI deepfakes']
          }
        ],
        correctAnswers: ['Long-form podcast interviews + TikTok and other social platforms + concern over AI deepfakes'],
        hint1: 'PODCAST + SOCIAL + AI ERA (2020s): candidates use long podcast interviews and social platforms to reach voters directly, and AI-made fakes are a new worry.'
      }
    },
    {
      id: 'govvotin5-content-5',
      type: 'text' as const,
      content: `
## Campaign Finance Evolution

### Pre-Regulation Era (Pre-1907)

- **NO COMPREHENSIVE REGULATION** — money flowed freely
- **GILDED AGE** scandals — corporate funds dominant; Standard Oil + railroads + banks
- **MARK HANNA** — McKinley campaign manager 1896 + 1900; pioneered systematic corporate fundraising

### Early Regulation (1907-1971)

- **TILLMAN ACT (1907)** — banned corporate contributions to federal campaigns; rarely enforced
- **PUBLICITY ACT (1910)** — required campaign disclosure; weak enforcement
- **TAFT-HARTLEY (1947)** — extended corporate ban to unions; rarely enforced
- **NO COMPREHENSIVE REGULATION** — workarounds easy + scandals frequent

### FECA Era (1971-2002)

- **FEDERAL ELECTION CAMPAIGN ACT 1971 + 1974 amendments** (post-Watergate) — created FEDERAL ELECTION COMMISSION; required disclosure; CONTRIBUTION + SPENDING LIMITS; PUBLIC FINANCING for presidential elections
- **BUCKLEY v. VALEO (1976)** — UPHELD contribution limits + disclosure + public financing; STRUCK spending limits as 1st Amendment violation; created INDEPENDENT EXPENDITURE LOOPHOLE
- **SOFT MONEY ERA (1990s-2002)** — parties received unlimited "soft money" for "party building"; circumvented hard money limits

### BCRA Era (2002-2010)

- **BIPARTISAN CAMPAIGN REFORM ACT 2002 (McCAIN-FEINGOLD)** : banned SOFT MONEY to national parties + limited corporate- and union-funded ELECTIONEERING COMMUNICATIONS near elections; signed by Bush 2002
- **MCCONNELL v. FEC (2003)** — upheld most BCRA provisions
- **WISCONSIN RIGHT TO LIFE (2007)** — narrowed BCRA's electioneering definition

### Citizens United Era (2010-Present)

- **CITIZENS UNITED v. FEC (2010)** — corporations have 1st Amendment right to make INDEPENDENT EXPENDITURES; struck BCRA restrictions
- **SPEECHNOW v. FEC (2010 DC Circuit)** — created SUPER PACs; unlimited contributions to independent expenditure-only PACs
- **MCCUTCHEON v. FEC (2014)** — struck aggregate individual limits
- **DARK MONEY ERA** — 501(c)(4) groups spending undisclosed
- **SUPER PAC + MEGA-DONOR ERA** — Adelson + Soros + Bloomberg + Musk + Mercer + Koch
- **2024 SPENDING** — the most expensive federal cycle on record (about \\$16 billion by OpenSecrets' estimate); Elon Musk alone spent more than \\$250 million backing Trump
      `
    },
    {
      id: 'govvotin5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the LONG-TERM TRAJECTORY of CAMPAIGN FINANCE LAW from FECA 1971 through CITIZENS UNITED 2010 to PRESENT. Which response BEST CAPTURES the COMPREHENSIVE CONSTITUTIONAL + POLITICAL SHIFTS?",
            options: [
              "FECA and Buckley built limits and disclosure, BCRA curbed soft money, and Citizens United and SpeechNow opened unlimited independent spending through super PACs.",
              "Buckley and FECA removed all disclosure rules, BCRA expanded soft money, and Citizens United restored strict limits on corporate spending in federal elections.",
              "Campaign finance law has stayed fixed since the Tillman Act of 1907, and Citizens United only renamed existing PACs without changing spending rules.",
              "Buckley banned independent spending, McCutcheon restored it in 1976, and Citizens United applied those limits to unions but not to corporations.",
            ],
            correctAnswer: 0,
            explanation: "The law moved from building limits to protecting spending. FECA (1971, amended 1974 after Watergate) created the FEC, disclosure and limits; Buckley v. Valeo (1976) kept contribution limits but struck spending limits as limits on speech; BCRA (2002) banned soft money to national parties; Citizens United (2010) protected corporate and union independent spending; SpeechNow (2010) produced super PACs; McCutcheon (2014) struck aggregate limits. The other options reverse these: Buckley kept disclosure, BCRA cut soft money, Citizens United loosened limits, and McCutcheon came in 2014, not 1976."
          }
        ]
      }
    },
    {
      id: 'govvotin5-content-6',
      type: 'text' as const,
      content: `
## Voting Access Evolution

| Era | Voting Access |
|---|---|
| **Founding 1789-1850s** | A small fraction of adults; mostly White male property owners |
| **Jacksonian 1828-1860** | Property requirements dropped; most White men could vote |
| **Reconstruction 1865-77** | Black men + 15th Am 1870; brief surge then suppression |
| **Jim Crow 1877-1965** | Black voters systematically excluded via poll taxes + literacy tests + grandfather clauses + white primaries + violence |
| **Women's Suffrage 1920** | 19th Am added ~26M potential women voters; roughly doubled the electorate |
| **Civil Rights 1965** | VRA 1965 restored Black voting access; transformed Southern politics |
| **Vietnam 1971** | 26th Am lowered voting age to 18; +11M young voters |
| **Motor Voter 1993** | DMV registration; expanded access |
| **2000s-Present** | States keep changing voting rules (voter ID, early and mail voting); the changes remain contested |
| **COVID 2020** | More than 40% voted by mail; early voting expanded |
| **Post-2020** | Some states tightened rules (GA SB 202), others expanded access; in 2024 Republicans urged supporters to vote early and by mail |
      `
    },
    {
      id: 'govvotin5-content-7',
      type: 'text' as const,
      content: `
## Polarization Evolution

| Year | Party Loyalty (Pres) | Ticket-Splitting | Congressional Party Voting |
|---|---|---|---|
| **1960** | ~75% | High (cross-party voting common) | ~70% |
| **1980** | ~85% | Declining | ~80% |
| **2000** | ~90% | Significantly declining | ~88% |
| **2024** | ~95% | RARE | ~95%+ |

> 🔑 Key takeaway: Change in American elections has come in bursts, usually after a crisis or a movement: Reconstruction, the women's suffrage campaign, the civil rights movement, Vietnam and Watergate each produced new amendments or laws. Expansion was not one-way: the 15th Amendment was undercut for nearly a century until the Voting Rights Act enforced it, and states still revise rules on ID, registration and mail voting. New media have repeatedly let candidates bypass gatekeepers, from FDR's radio chats to 2020s podcasts. Campaign finance law has swung from limits toward protecting spending as speech, so money now flows heavily through independent groups. And partisanship has hardened: crossover voting and ticket-splitting were common in the 1960s, but today about 95% of partisans back their own party's presidential nominee.
      `
    }
  ]
}
