export const govVotingElectionsPart4Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin4-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Elections × Parties (party recruitment + nomination + platforms; party sorting + polarization make general elections more partisan) |
| Elections × Interest groups (PACs + Super PACs + 501(c)(4)s + ratings + endorsements + GOTV) |
| Elections × Media (free media + paid ads + debates + partisan media; podcasts and social media) |
| Elections × Public opinion (polling + retrospective voting + economy + presidential approval + congressional approval; "It's the economy stupid") |
| Elections × Policy (mandate claims + electoral cycles affecting policy; lame duck periods + presidential transitions + first 100 days + midterm losses) |

> 🔑 Key idea: Elections are linked to almost every other part of the political system. Parties recruit and nominate candidates, and because voters are now sorted by ideology, most partisans vote for their own party and few swing voters remain. Interest groups give through PACs, spend independently through super PACs and 501(c)(4) groups, rate candidates and mobilize members. The media decide which issues and candidates get attention (agenda-setting) and how they are presented (framing), while podcasts and social media let candidates reach voters directly. Public opinion feeds back through polling and retrospective voting: voters reward or punish the party in power for the economy, and presidential approval predicts midterm losses. Finally, elections shape policy: winners claim a mandate, unified party control (a trifecta) makes major laws easier to pass, and lame-duck periods and the first 100 days affect what gets done.
      `
    },
    {
      id: 'govvotin4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: elections and policy**`,
      exercise: {
        questions: [
          {
            question: "After winning the presidency, a candidate argues that voters endorsed the full campaign agenda. According to the overview, what is the candidate doing?",
            options: [
                "Engaging in retrospective voting",
                "Using a lame-duck period",
                "Claiming an electoral mandate",
                "Practicing ticket-splitting"
            ],
            correctAnswer: 2,
            explanation: "The overview says election winners claim MANDATES, arguing that voters endorsed their agenda. Retrospective voting is what voters do when they judge incumbents on past performance, a lame-duck period is the stretch before an outgoing official leaves office, and ticket-splitting is voting for candidates of different parties."
          }
        ]
      }
    },
    {
      id: 'govvotin4-content',
      type: 'text' as const,
      content: `
## Elections × Parties

### Party Functions in Elections

POLITICAL PARTIES perform CRITICAL FUNCTIONS in American elections:

| Function | Description |
|---|---|
| **CANDIDATE RECRUITMENT** | Parties identify + recruit candidates; party leaders work behind scenes to encourage strong candidates + discourage weak; especially important for OPEN SEATS + CHALLENGING incumbents |
| **NOMINATIONS** | Primaries + caucuses select party nominees; modern primary system (post-1972 McGovern-Fraser reforms) gives voters more direct say than party bosses |
| **PARTY PLATFORMS** | Adopted at NATIONAL CONVENTIONS; symbolic statements of party priorities; not binding on candidates but signal party direction |
| **CAMPAIGN ORGANIZATION** | National + state + local committees provide infrastructure + technology + databases + voter files |
| **VOTER MOBILIZATION** | Parties run massive GOTV operations; identify supporters; ensure they vote |
| **FUNDRAISING** | Party committees (DNC + RNC + DCCC + DSCC + NRCC + NRSC) raise hundreds of millions |
| **CANDIDATE TRAINING** | Parties run candidate schools + training programs for first-time candidates |

### Modern Party Sorting + Polarization Effects on Elections

- **PARTY SORTING** (Levendusky 2009; Mason 2018) — voters increasingly aligned ideologically with their party (liberals = Dems; conservatives = Reps); LESS CROSS-PRESSURED VOTERS
- **STRAIGHT-TICKET VOTING** — increased dramatically; ~90%+ of partisans vote for their party in presidential elections (vs ~75% in 1960s); ticket-splitting (vote D for president + R for Senate) RARE
- **DECLINE OF SWING VOTERS** — fewer true independents/persuadables; campaigns focus on MOBILIZATION over PERSUASION
- **NATIONALIZATION** — local + state elections increasingly determined by NATIONAL PARTY BRAND; candidates rise/fall with presidential ticket
- **NEGATIVE PARTISANSHIP** (Abramowitz): voters motivated more by dislike of the opposing party than by support for their own
      `
    },
    {
      id: 'govvotin4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Theory by Levendusky (2009) + Mason (2018) that voters increasingly aligned ideologically with their party, creating fewer cross-pressured voters.",
            answer: 'party sorting',
            acceptableAnswers: ['party sorting', 'partisan sorting', 'Party Sorting', 'Party sorting', 'sorting', 'Sorting'],
            hint: 'PARTY/PARTISAN SORTING (Levendusky THE PARTISAN SORT 2009; Mason UNCIVIL AGREEMENT 2018) — voters increasingly aligned ideologically with their party (liberals = Dems; conservatives = Reps); LESS CROSS-PRESSURED VOTERS; explains modern partisan polarization without requiring people to change their actual views — they just SORTED into matching parties; effect — more straight-ticket voting (~90%+ party loyalty in pres elections vs ~75% in 1960s) + fewer swing voters + nationalized politics + negative partisanship (Abramowitz).'
          }
        ]
      }
    },
    {
      id: 'govvotin4-content-2',
      type: 'text' as const,
      content: `
## Elections × Interest Groups

### How Interest Groups Influence Elections

| Method | Description |
|---|---|
| **PACs** (Political Action Committees) | Regulated direct contributions to candidates (\\$5,000 to candidate per election); ~7,000+ PACs registered with FEC |
| **SUPER PACs** | Unlimited contributions to independent expenditure-only PACs (post-SpeechNow 2010); cannot coordinate with candidates; mega-donor vehicle |
| **501(c)(4)s** | "Social welfare" organizations; can spend on politics with UNDISCLOSED donors ("dark money"); limited to <50% political spending; for example Crossroads GPS (right) and Majority Forward (left) |
| **RATINGS + SCORECARDS** | NRA grades (A+ to F); ACU + ADA + ACLU + AFL-CIO COPE + League of Conservation Voters scores; help voters identify ideologically aligned candidates |
| **ENDORSEMENTS** | Public statements of support; cue voters who trust group; especially impactful for low-information voters |
| **GOTV (Get Out The Vote)** | Mobilization operations — phone banks + door-knocking + mailers + transportation to polls |
| **ISSUE ADS** | Run by groups during campaigns; not coordinated with campaigns |
| **CANDIDATE TRAINING** | Recruit + train candidates aligned with group's positions |

### Major Interest Groups in Elections (examples)

| Group | Sector | Activity |
|---|---|---|
| **NRA** | Gun rights | Long a major election spender; its spending fell in the 2020s amid internal disputes and a leadership change |
| **AIPAC** | Israel | American Israel Public Affairs Committee; bipartisan; Super PAC United Democracy Project + AIPAC PAC |
| **AARP** | Seniors | Lobbying focus; Medicare + Social Security |
| **AFL-CIO + SEIU + UAW** | Labor | Dem-aligned; ground game + endorsements |
| **CHAMBER OF COMMERCE** | Business | Bipartisan but trends Republican; tax + regulatory issues |
| **NATIONAL FEDERATION OF INDEPENDENT BUSINESS** | Small business | Republican-leaning |
| **SIERRA CLUB + LCV + NRDC** | Environment | Dem-aligned; climate + EPA issues |
| **NEA + AFT** | Teachers | Dem-aligned; education + public schools |
| **ACLU** | Civil liberties | Bipartisan; civil rights + voting rights litigation |
| **AFP (AMERICANS FOR PROSPERITY)** | Libertarian-conservative | Koch network; its political arm endorsed Nikki Haley in the 2024 Republican primaries |
| **HERITAGE ACTION + HERITAGE FOUNDATION** | Conservative | Think tank plus advocacy arm; produced the Project 2025 policy plan |
| **PHARMACEUTICAL + INSURANCE** | Healthcare | PhRMA + AHIP; significant lobbying + campaign giving |
| **OIL + GAS** | Energy | API + ExxonMobil + Chevron; Republican-aligned |
| **TECH GIANTS** | Technology | Google + Meta + Amazon + Microsoft; X owner Elon Musk backed Trump in 2024 |
| **EVANGELICAL** | Religious | Family Research Council + American Family Association + Concerned Women for America; Republican-aligned |
| **PRO-CHOICE** | Reproductive | Planned Parenthood + NARAL + EMILY's List; Dem-aligned |
      `
    },
    {
      id: 'govvotin4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each INTEREST GROUP to its SECTOR/IDEOLOGICAL ALIGNMENT.**`,
      exercise: {
        dropdowns: [
          {
            label: "NEA + AFT — _______:",
            options: ['Bipartisan; pro-Israel lobby; Super PAC United Democracy Project + AIPAC PAC', 'Republican-aligned; small business; tax + regulatory issues', 'Dem-aligned; teachers union; education + public schools focus', 'Republican-aligned; gun rights; grades candidates and endorses them', 'Conservative think tank and advocacy arm; produced the Project 2025 plan']
          },
          {
            label: "HERITAGE FOUNDATION + HERITAGE ACTION — _______:",
            options: ['Bipartisan; pro-Israel lobby; Super PAC United Democracy Project + AIPAC PAC', 'Republican-aligned; small business; tax + regulatory issues', 'Dem-aligned; teachers union; education + public schools focus', 'Republican-aligned; gun rights; grades candidates and endorses them', 'Conservative think tank and advocacy arm; produced the Project 2025 plan']
          }
        ],
        correctAnswers: ['Dem-aligned; teachers union; education + public schools focus', 'Conservative think tank and advocacy arm; produced the Project 2025 plan'],
        hint1: 'NEA (National Education Association) + AFT (American Federation of Teachers) = teachers unions; combined ~5M members; Dem-aligned; powerful in education policy + state-level politics; Randi Weingarten AFT President since 2008; strong endorsements + GOTV; opposed by school choice advocates.',
        hint2: 'The Heritage Foundation is a conservative think tank founded in 1973; Heritage Action is its advocacy arm. It led Project 2025, a policy and personnel plan for a Republican administration.'
      }
    },
    {
      id: 'govvotin4-content-3',
      type: 'text' as const,
      content: `
## Elections × Media

### Media Functions in Elections

| Function | Description |
|---|---|
| **AGENDA-SETTING** | Determines what issues voters consider important (McCombs + Shaw 1972) |
| **FRAMING** | Shapes how voters think about issues (Tversky + Kahneman 1981) |
| **GATEKEEPING** | Decides which candidates + issues get coverage |
| **CANDIDATE COVERAGE** | Reports on candidate statements + actions + scandals + biographies |
| **DEBATE HOSTING** | Commission on Presidential Debates + state/local groups |
| **AD PLATFORMS** | Sells advertising slots (TV + cable + digital + radio) |
| **POLLING + ANALYSIS** | News organizations conduct polls + provide analysis |

### Media Ecosystem Evolution

- **TRADITIONAL MEDIA DECLINE** — broadcast network news (ABC + NBC + CBS) audiences shrunk dramatically since 1980s; newspapers laid off ~half of journalists since 2008
- **CABLE NEWS**: Fox News (founded 1996; mostly Republican audience; about 2.4M primetime viewers in 2024), MSNBC (mostly Democratic audience; about 1.2M) and CNN (audience leans Democratic; about 700K), per Pew audience studies and Nielsen
- **DIGITAL NEWS**: national outlets (NYT, Washington Post, Politico, Axios) plus openly ideological sites on the left and right
- **PODCASTS** — Joe Rogan Experience #1 podcast; The Daily (NYT); Pod Save America (left); The Ben Shapiro Show + Megyn Kelly Show (right)
- **PODCAST INTERVIEWS** (2024): both campaigns used long-form podcasts to reach voters who avoid traditional news; Trump appeared on shows with large young male audiences (for example The Joe Rogan Experience), and Harris appeared on Call Her Daddy and The Howard Stern Show
- **SOCIAL MEDIA**: TikTok, Instagram, YouTube and X; Facebook less central than a decade ago; TikTok especially important for young voters
- **AI + DEEPFAKES**: an emerging concern; an AI robocall imitating President Biden's voice urged New Hampshire Democrats to skip the January 2024 primary, and the FCC fined the consultant behind it \\$6 million
      `
    },
    {
      id: 'govvotin4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each INTEREST GROUP to its SECTOR/IDEOLOGICAL ALIGNMENT.**`,
      exercise: {
        dropdowns: [
          {
            label: "AIPAC (American Israel Public Affairs Committee) — _______:",
            options: ['Bipartisan; pro-Israel lobby; Super PAC United Democracy Project + AIPAC PAC', 'Republican-aligned; small business; tax + regulatory issues', 'Dem-aligned; teachers union; education + public schools focus', 'Republican-aligned; gun rights; grades candidates and endorses them', 'Conservative think tank and advocacy arm; produced the Project 2025 plan']
          }
        ],
        correctAnswers: ['Bipartisan; pro-Israel lobby; Super PAC United Democracy Project + AIPAC PAC'],
        hint1: 'AIPAC (American Israel Public Affairs Committee), founded in 1963, lobbies both parties for pro-Israel US policy; its PAC and affiliated super PAC (United Democracy Project) spend in races in both parties.'
      }
    },
    {
      id: 'govvotin4-content-4',
      type: 'text' as const,
      content: `
## Elections × Public Opinion

### Polling

- **CAMPAIGNS POLL CONSTANTLY** — internal polls + tracking polls + focus groups
- **FOCUS PRECIOUS RESOURCES** — campaigns + Super PACs spend in states + with voter groups based on polling
- **AD MESSAGING** — tested in focus groups before deployment

### Retrospective Voting (V.O. Key 1966; Fiorina 1981)

- VOTERS reward/punish INCUMBENTS based on PERFORMANCE (especially ECONOMY)
- "It's the economy, stupid" — Carville 1992 Clinton campaign
- INFLATION + UNEMPLOYMENT + GDP + STOCK MARKET + GAS PRICES all matter
- PRESIDENTIAL APPROVAL strongly predicts midterm losses + reelection chances
- 2024: many voters cited inflation and immigration, and the incumbent party lost even though unemployment was low

### Presidential Approval Effects

- HIGH APPROVAL (60%+) → Bush 2002 GOP gained midterms; LBJ 1964 landslide
- LOW APPROVAL (~40%) → midterm wave losses; reelection difficult
- 2024 — Biden ~40% approval = his party lost (Carter ~37% lost 1980; Trump mid-40s lost 2020)
- MIDTERMS: the president's approval rating is one of the best predictors of how the president's party does

### Congressional Approval

- HISTORICALLY LOW — 15-25% typically
- VOTERS DISAPPROVE OF CONGRESS but usually approve of THEIR OWN REPRESENTATIVE, which helps explain 90%+ House reelection
- Fenno's PARADOX (1978) — voters distinguish between Congress (institution) + their member (individual)

      `
    },
    {
      id: 'govvotin4-content-policy',
      type: 'text' as const,
      content: `
## Elections × Policy

### Mandate Claims

- WINNERS often claim MANDATE for policy agenda
- NARROW WINS (for example Kennedy 1960, Bush 2000, Trump 2024 by about 1.5 points) make mandate claims weaker
- LANDSLIDE WINS (FDR 1932 17 pts; LBJ 1964 23 pts; Reagan 1984 18 pts) provide stronger mandates
- ELECTORAL COLLEGE WIN with POPULAR LOSS (2000 Bush; 2016 Trump) creates legitimacy + mandate questions

### Electoral Cycles Affect Policy

- **FIRST 100 DAYS** — presidents push popular initiatives during honeymoon (FDR 1933; LBJ 1965; Obama 2009; Trump 2017+2025; Biden 2021)
- **MIDTERM LOSSES** — typically 25-30 House seats for president's party; limit ambitious agenda
- **PRE-ELECTION CONGRESSIONAL TIMING** — delay controversial policies (vote on tough issues just after midterms)
- **LAME DUCK PERIODS** — after election but before transition; can act on controversial policies (Trump 2020-21; Biden 2024-25)
- **PRESIDENTIAL TRANSITIONS** — old administration finishes business; new administration prepares (~75 days)

### Trifecta Government

- **TRIFECTA** = same party controls White House + House + Senate
- **EFFECT** — much easier to pass major legislation
- **RECENT TRIFECTAS**: Bush 43 (2003-07), Obama (2009-11), Trump (2017-19), Biden (2021-23), Trump (2025-27 Congress)
- **2025-27 REPUBLICAN TRIFECTA**: a narrow House majority; used budget reconciliation, which cannot be filibustered, to pass a major tax-and-spending law in July 2025

### Congressional Member Voting

- **NATIONALIZATION**: members of Congress vote with their party on about 90% or more of party-line votes (vs about 70% in the 1960s)
- **SAFE DISTRICTS** — gerrymandering creates few competitive districts; primary challenges from a party's ideological wing are a bigger threat than general elections
- **REPRESENTATION MODELS** (delegate vs trustee vs politico) still apply, but party loyalty now drives most roll-call votes
      `
    },
    {
      id: 'govvotin4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which CARVILLE PHRASE captures RETROSPECTIVE VOTING — that VOTERS reward/punish INCUMBENTS based on ECONOMIC PERFORMANCE?",
            options: [
              "'It's the economy, stupid,' from Clinton's 1992 campaign",
              "'Yes, we can,' from Obama's 2008 presidential primary campaign",
              "'Read my lips: no new taxes,' from Bush's 1988 convention speech",
              "'It's morning again in America,' from Reagan's 1984 economic recovery ad",
            ],
            correctAnswer: 0,
            explanation: "James Carville, strategist for Bill Clinton's 1992 campaign, made \"It's the economy, stupid\" the campaign's core message, capturing retrospective voting: voters judge the party in power by recent performance, especially the economy, as they did against Carter in 1980 and Bush in 1992. \"Yes, we can\" was an Obama slogan of hope, not a judgment on an incumbent's record. \"Read my lips: no new taxes\" was a Bush promise about the future. \"Morning again in America\" was a Reagan ad, not a Carville phrase."
          }
        ]
      }
    },
    {
      id: 'govvotin4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for SAME PARTY CONTROLLING WHITE HOUSE + HOUSE + SENATE simultaneously, enabling much easier major legislation passage.",
            answer: 'trifecta',
            acceptableAnswers: ['trifecta', 'Trifecta', 'TRIFECTA', 'government trifecta', 'party trifecta', 'unified government', 'Unified government', 'unified'],
            hint: 'One party holds the White House, House and Senate at once. Recent examples: Obama 2009-11 (Affordable Care Act), Trump 2017-19 (2017 tax law), Biden 2021-23 (Inflation Reduction Act), Trump in the 2025-27 Congress.',
          },
          {
            prompt: "Term for the benefits current officeholders possess over challengers — name recognition, casework, fundraising and media access (EK 5.9.A.1).",
            answer: 'incumbency advantage',
            acceptableAnswers: ['incumbency advantage', 'Incumbency advantage', 'incumbency', 'incumbent advantage', 'incumbency advantage phenomenon'],
            hint: 'It helps explain why voters dislike Congress yet reelect their own representative more than 90% of the time.'
          }
        ]
      }
    },
    {
      id: 'govvotin4-content-5',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Elections are the hub that connects parties, groups, media, opinion and policy. Party sorting has made general elections more predictable and nationalized: about 90% or more of partisans back their party's presidential nominee, and members of Congress usually vote with their party. Interest groups and the media shape what voters hear, though money and coverage tend to work at the margins rather than decide most races. Retrospective voting means the economy and presidential approval heavily influence results, especially in midterms, when the president's party usually loses House seats. Mandate claims are strongest after landslides and weakest after narrow wins. Unified government speeds up lawmaking and divided government slows it, so each election sets the limits of what the winners can actually do.
      `
    },
    {
      id: 'govvotin4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to EXPLAIN how MEDIA + INTEREST GROUPS interact with ELECTIONS in MODERN AMERICAN POLITICS. Which response BEST DEMONSTRATES the COMPLEXITIES of these connections?",
            options: [
              "It explains how agenda-setting and framing shape races, how super PACs and endorsements fund and mobilize, and how fragmented media and groups reinforce polarization.",
              "It argues media coverage has no effect on voters, and interest groups influence elections only by lobbying Congress after the votes are counted.",
              "It lists major networks and interest groups by name, describes their founding dates and budgets, and never links them to how campaigns or voters behave at election time.",
              "It explains that interest groups control all media outlets directly, so agenda-setting and framing come only from lobbyists, and voters follow their orders.",
            ],
            correctAnswer: 0,
            explanation: "The best response connects specific mechanisms to elections. Media coverage sets the agenda and frames candidates; partisan outlets, podcasts and social media let voters choose news that fits their views, which reinforces polarization. Interest groups give through PACs, spend unlimited sums through super PACs and undisclosed 501(c)(4) groups, endorse and rate candidates, and run get-out-the-vote drives. The other options deny that coverage affects voters, list names without explaining effects, or claim interest groups control the media, none of which the evidence supports."
          }
        ]
      }
    }
  ]
}
