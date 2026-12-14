export const govPublicOpinionPart4Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli4-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Public opinion × political parties (party identification + partisan filtering + motivated reasoning) |
| Public opinion × interest groups (intense minorities mobilizing, from gun-rights groups to AARP and organized labor) |
| Public opinion × media (cable news, newspapers, talk radio, podcasts and social media) |
| Public opinion × policymaking (presidents, Congress, courts and the bureaucracy) |
| Public opinion × elections (campaign effects + targeting + persuasion vs mobilization debates) |

> 🔑 Key idea: Public opinion does not work alone; it interacts with every other part of the political system. Party identification acts as a perceptual screen, so partisans interpret the same facts differently. Interest groups show that an intense, organized minority can beat a lukewarm majority. The media shape which issues people think about and how they judge leaders. Policymakers respond to opinion, though unevenly and through institutional filters. And in elections, campaigns change fewer minds than people assume, so modern campaigns put more effort into turning out their own supporters.
      `
    },
    {
      id: 'govpubli4-content',
      type: 'text' as const,
      content: `
## Public Opinion × Political Parties

### Party Identification as Perceptual Screen

PARTY IDENTIFICATION (PID) is the single STRONGEST predictor of vote choice + policy preferences + political evaluations. Functions as a PERCEPTUAL SCREEN through which voters filter information.

- THE AMERICAN VOTER (1960) Campbell + Converse + Miller + Stokes — foundational study; PID = stable psychological attachment formed via socialization
- 90%+ of voters with PID vote for their party in presidential elections (party loyalty has INCREASED in modern era from ~75% in 1960s)
- TRUE INDEPENDENTS (no leaning) only ~10% of electorate; most "independents" lean toward one party + vote like partisans
- PID more stable than ideology + issue positions for most voters
- Predicts not just VOTE but also views on policy + factual perceptions of reality (economy, crime, election results)
- **NEGATIVE PARTISANSHIP** (political scientist Alan Abramowitz's term): many voters are now motivated more by dislike of the opposing party than by enthusiasm for their own, which strengthens party loyalty and turnout

### Motivated Reasoning

MOTIVATED REASONING = tendency to PROCESS INFORMATION in ways that confirm prior beliefs/identities; differential standards for accepting vs rejecting info.

- Reps + Dems literally see different "facts": each side rates the same economy better when its own party holds the White House
- Confidence in election results flips with who wins: the losing side's partisans are far more likely to doubt the count (seen after 2016 and, much more widely, after 2020, when courts and election officials of both parties confirmed the results)
- Views on scientific questions such as climate change and COVID vaccines split sharply by party
- Hostile media perception — both partisans see same media as biased against their side

### Partisan Sorting

PARTISAN SORTING = ideological + demographic + cultural alignment with party (e.g., conservatives in GOP, liberals in Dem) — distinct from POLARIZATION (extremity of views).

- Mid-20th century: parties were COALITIONS of ideologies (Southern conservative Dems + Northeastern liberal Reps); "cross-pressured" voters common
- Today: parties are SORTED — virtually no liberal Reps + virtually no conservative Dems in Congress; voters increasingly consistent
- Mason UNCIVIL AGREEMENT (2018) — partisan sorting + identity = "mega-identity" intersecting race + religion + region + culture + party

### Horse-Race Coverage

Partisans read campaign news through this screen, and much of it is **HORSE-RACE COVERAGE**: reporting that uses the latest polls to treat the election as a contest over who is ahead or gaining, rather than explaining the candidates' qualifications and platforms.
      `
    },
    {
      id: 'govpubli4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Abramowitz's term for voters being motivated more by dislike of the opposing party than by support for their own party.",
            answer: 'negative partisanship',
            acceptableAnswers: ['negative partisanship', 'Negative partisanship', 'Negative Partisanship'],
            hint: 'Alan Abramowitz described it in The Great Alignment (2018): dislike of the other party, not love of one\'s own, increasingly drives party loyalty and turnout.'
          },
          {
            prompt: "Term for election coverage that uses polling results to treat a race as a contest over who is ahead rather than candidates' qualifications and platforms (EK 5.12.A.2).",
            answer: 'horse race',
            acceptableAnswers: ['horse race', 'horse-race', 'horse race journalism', 'horse-race journalism', 'horse race coverage', 'horse-race coverage'],
            hint: 'Named after a sport in which the only question is who is leading.'
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-2',
      type: 'text' as const,
      content: `
## Public Opinion × Interest Groups

INTENSE MINORITIES often beat LUKEWARM MAJORITIES via:
- LOBBYING + campaign contributions
- VOTER MOBILIZATION (members + sympathetic public)
- ELECTORAL THREATS (primary challenges, withhold support)
- LITIGATION (court challenges)
- MESSAGE DEVELOPMENT + PUBLIC RELATIONS

### Examples of Intense Minority Power

| Group | Cause | Result Despite Public Opinion |
|---|---|---|
| **NRA** | Gun rights | Universal background checks 80%+ support but consistently failed; states expanding gun rights (constitutional carry, stand-your-ground) despite public concern after mass shootings |
| **AIPAC** | Pro-Israel | Sustained bipartisan US aid + diplomatic backing even when public opinion is divided |
| **AARP** | Senior issues | Successfully blocks Social Security + Medicare cuts despite long-term fiscal pressure |
| **EVANGELICAL CHRISTIAN GROUPS** | Religious liberty + abortion | Many states enacted abortion restrictions after Dobbs even though national polls show majority support for legal abortion in most cases |
| **PHARMACEUTICAL INDUSTRY (PhRMA)** | Drug pricing | Resisted Medicare price negotiation for decades; finally lost partially in IRA 2022 (negotiation for 10 drugs); but remains influential |
| **TEACHERS UNIONS (NEA + AFT)** | Public schools | Successfully resist school choice expansion in most states; Dem partisan ally |
| **TRIAL LAWYERS (American Association for Justice)** | Tort law | Successfully resist tort reform; Dem partisan ally |
| **OIL + GAS INDUSTRY** | Energy policy | Slowed climate legislation for decades; helped kill cap-and-trade 2010 |

### Federalist 10 + The Problem of Intense Minorities

Madison FEDERALIST 10 worried about MAJORITY FACTIONS oppressing minorities; modern problem is often opposite — INTENSE MINORITIES exercising disproportionate influence. Lowi END OF LIBERALISM (1969) called this INTEREST GROUP LIBERALISM — captured policymaking by organized interests at expense of public interest.
      `
    },
    {
      id: 'govpubli4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does PARTY IDENTIFICATION function as a PERCEPTUAL SCREEN through MOTIVATED REASONING, and why does this matter for democratic accountability?",
            options: [
              "Partisans accept information that flatters their party and discount what hurts it, so voters may fail to punish their own side for poor performance.",
              "Partisans weigh all information neutrally and switch parties often, so party identification makes voters more likely to punish incumbents of their own side in office.",
              "Party identification is formed mainly by campaign ads in the final weeks, so it changes every election and has little effect on how voters read news.",
              "Motivated reasoning affects only independents, so strong partisans judge economic news accurately and hold their own leaders fully accountable at the polls.",
            ],
            correctAnswer: 0,
            explanation: 'Party identification is a stable attachment, usually learned in the family, that works as a perceptual screen. Through motivated reasoning, partisans accept information that supports their side and discount information that hurts it; for example, partisans rate the same economy more favorably when their own party holds the White House. Because more than 90 percent of partisans vote for their party\'s presidential candidate, this screen weakens accountability: voters may not punish their own leaders for poor performance. Party identification is not a neutral weighing of evidence, it forms long before the final weeks of a campaign, and it shapes strong partisans most, not independents.'
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-3',
      type: 'text' as const,
      content: `
## Public Opinion × Media

### Media Ecosystem (audiences as of 2024)

| Outlet | Audience | Lean |
|---|---|---|
| **FOX NEWS** | ~2.4M prime time | Conservative |
| **MSNBC** | ~1.2M prime time | Liberal |
| **CNN** | ~700K prime time | Center-left |
| **NEW YORK TIMES + WASHINGTON POST** | Largest national newspapers | Center-left |
| **WALL STREET JOURNAL** | Major national newspaper | Center-right (news), Right (editorial) |
| **NPR + PBS** | Public broadcasting | Center-left |
| **ASSOCIATED PRESS + REUTERS** | Wire services | Centrist |
| **TALK RADIO** (Limbaugh tradition) | Mass | Conservative |
| **PODCASTS + YOUTUBE** | Fast-growing, especially among young adults | Every lean; long-form interview shows (for example, Joe Rogan's) draw large young-male audiences |
| **X, TIKTOK, INSTAGRAM, FACEBOOK** | Mass | Mixed; feeds chosen by algorithms |

### Media Effects

- **AGENDA-SETTING** (McCombs + Shaw 1972) — media tells us WHAT TO THINK ABOUT (issue salience)
- **FRAMING** — media shapes HOW we think about issues
- **PRIMING** — media shapes the criteria we use to evaluate (Iyengar + Kinder NEWS THAT MATTERS 1987)
- **CULTIVATION THEORY** (Gerbner) — heavy TV viewers absorb worldview cues over time
- **MINIMAL EFFECTS** (Berelson + Lazarsfeld 1940s research) — campaigns + media REINFORCE rather than CONVERT
- **NEW SUBTLE EFFECTS RESEARCH** — partisan media reinforces partisanship + can shift on specific issues

### 2024 Example: Going Around Traditional Media

- Both campaigns used podcasts and online shows to reach voters who rarely watch TV news
- Trump appeared on long-form podcasts popular with young men, including a three-hour interview on Joe Rogan's show in late October (tens of millions of views); Rogan endorsed him on election eve
- Harris appeared on podcasts and shows such as *Call Her Daddy* and *The Howard Stern Show*
- Exit polls showed young men moving toward Trump compared with 2020
- TRADITIONAL MEDIA reach declining; podcast/YouTube/social ascending
      `
    },
    {
      id: 'govpubli4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA EFFECT to its description.**`,
      exercise: {
        dropdowns: [
          {
            label: "AGENDA-SETTING (McCombs + Shaw 1972) — media tells audience WHAT TO THINK ABOUT (issue salience): ___",
            options: ['Determines issue salience and importance', 'Shapes how issues are interpreted/understood', 'Sets criteria voters use to evaluate', 'Long-term worldview cultivation from heavy media exposure', 'Reinforces existing predispositions rather than converting']
          },
          {
            label: "FRAMING — media shapes HOW we think about issues (gain vs loss frames; episodic vs thematic): ___",
            options: ['Determines issue salience and importance', 'Shapes how issues are interpreted/understood', 'Sets criteria voters use to evaluate', 'Long-term worldview cultivation from heavy media exposure', 'Reinforces existing predispositions rather than converting']
          },
          {
            label: "PRIMING (Iyengar + Kinder NEWS THAT MATTERS 1987) — media shapes the criteria voters use to evaluate candidates/issues: ___",
            options: ['Determines issue salience and importance', 'Shapes how issues are interpreted/understood', 'Sets criteria voters use to evaluate', 'Long-term worldview cultivation from heavy media exposure', 'Reinforces existing predispositions rather than converting']
          }
        ],
        correctAnswers: ['Determines issue salience and importance', 'Shapes how issues are interpreted/understood', 'Sets criteria voters use to evaluate'],
        hint1: 'AGENDA-SETTING — McCombs + Shaw 1972 Chapel Hill Study; correlation between media coverage volume + public ranking of issue importance; the press often fails to tell people what to think but is very good at telling them what to think about (the idea comes from Bernard Cohen, 1963).',
        hint2: 'FRAMING — Tversky + Kahneman 1981 prospect theory experimental research; media framing shapes interpretation (e.g., "tax relief for job creators" vs "tax cut for wealthy" — same policy different responses); episodic framing (individual stories) vs thematic framing (systemic analysis) shifts attribution of responsibility (Iyengar IS ANYONE RESPONSIBLE? 1991).',
        hint3: 'PRIMING — Iyengar + Kinder NEWS THAT MATTERS (1987); when media covers issue X heavily, voters use issue X as criterion to evaluate president + candidates; e.g., heavy Iraq coverage → Bush evaluated on Iraq performance → approval ratings reflect Iraq judgment; works alongside agenda-setting + framing to shape political evaluations.'
      }
    },
    {
      id: 'govpubli4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How did TRUMP's 2024 appearances on long-form podcasts such as Joe Rogan's aim to reach voters, and what does this reveal about the evolving MEDIA LANDSCAPE for political communication?",
            options: [
              "Long-form podcasts let Trump reach young men who avoid traditional news, showing that political media is fragmenting toward personality-driven online outlets.",
              "Rogan's podcast endorsed Harris and drove young women away from Trump, showing that traditional television debates still decide presidential elections in America today.",
              "Podcasts reached mostly retirees who already voted Republican, showing that the new media landscape has no effect on which groups shift.",
              "Federal equal-time rules required Rogan to host both candidates, showing that the FCC still regulates political content on online podcasts and streams.",
            ],
            correctAnswer: 0,
            explanation: 'In 2024 Trump appeared on long-form podcasts with large young-male audiences, including a three-hour interview with Joe Rogan that drew tens of millions of views, and young men moved toward him compared with 2020. The broader lesson is that political communication is fragmenting: many Americans, especially younger ones, now get news from podcasts, YouTube and social media rather than network TV or newspapers, and they often trust individual hosts more than institutions. Rogan endorsed Trump, not Harris; the audience was young rather than retired; and the FCC\'s equal-time rule applies to broadcast stations, not to online podcasts.'
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-4',
      type: 'text' as const,
      content: `
## Public Opinion × Policymaking

### Presidential Responsiveness

- Presidents poll constantly + adjust messaging + sometimes policy
- "PERMANENT CAMPAIGN" (Sidney Blumenthal) — Carter onward, presidents constantly campaigning
- Presidential APPROVAL drives congressional success (high approval = more legislative wins)
- LBJ + Nixon + Carter + Reagan + Clinton + Bush II + Obama + Trump + Biden all heavy polling
- HONEYMOON PERIODS (~100 days) early high approval used for major legislation
- MIDTERM LOSSES typical for president's party

### Congressional Responsiveness

- Members closer to constituents than presidents
- DELEGATE model in safe partisan districts; TRUSTEE on technical/non-salient
- HOMESTYLE (Fenno) — members cultivate personal relationships in district
- CASEWORK — solving constituent problems
- Voting roll calls scrutinized by interest groups + opponents
- Some non-responsive votes (e.g., Bork rejection 1987 + impeachment votes + war votes) reflect broader judgment

### Judicial Responsiveness

- Lifetime tenure designed to INSULATE judges from public opinion
- BUT judges read newspapers + worry about institutional legitimacy
- Marshall Court self-aware of public opinion (Marbury 1803 strategically avoided confrontation)
- Roberts Court protected ACA (NFIB v. Sebelius 2012) partly to preserve legitimacy
- Dobbs 2022 overruled Roe even though about 60% of the public supported Roe (Roberts concurred only in the judgment, preferring a narrower ruling)
- Court approval fell to about 40% after Dobbs, a record low in Gallup polling (2022-23)
- THE COUNTER-MAJORITARIAN DIFFICULTY (Bickel) — judges overruling democratic majorities

### Bureaucratic Responsiveness

- Career civil servants insulated from politics by design (Pendleton 1883)
- Political appointees + presidential directives + OMB + Congressional oversight
- BUT bureaucracy often follows public opinion via cues from elected officials
- Some agencies (FCC, FTC) engage public via comment periods (interest groups + occasional citizen mobilization)
      `
    },
    {
      id: 'govpubli4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "1972 theory by McCombs + Shaw that media tells us 'WHAT TO THINK ABOUT' — shapes ISSUE SALIENCE without necessarily changing opinions.",
            answer: 'agenda-setting',
            acceptableAnswers: ['agenda-setting', 'agenda setting', 'Agenda-setting', 'Agenda Setting', 'agenda-setting theory'],
            hint: 'McCombs + Shaw 1972 Chapel Hill Study; demonstrated correlation between media coverage volume and public ranking of issue importance; doesn\'t necessarily change opinions but determines what voters consider important; foundational media effects research.'
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-5',
      type: 'text' as const,
      content: `
## Public Opinion × Elections

### Campaign Effects

- TRADITIONAL VIEW (Berelson + Lazarsfeld 1940s) — MINIMAL EFFECTS; campaigns reinforce existing predispositions
- MODERN VIEW — campaigns matter MARGINALLY (often determinatively in close races) via:
  - PERSUASION (converting undecided/swing voters) — declining as fewer true swing voters exist
  - MOBILIZATION (turn out base) — increasingly central in modern era
  - PRIMING (which issues voters use to evaluate)
  - CANDIDATE PRESENTATION (debates, gaffes, image)
  - EARNED MEDIA + PAID ADS

### Modern Campaign Targeting

- MICROTARGETING via voter file + social media + commercial data
- A/B TESTING of messages
- TURNOUT MODELING (likely voters identified + targeted with mobilization)
- VOTER FILE companies (NGP VAN for Dems; i360 + Data Trust for GOP)
- SOCIAL MEDIA ADS (Facebook Custom Audiences pre-2018 reforms; less used 2020+)
- DOOR-TO-DOOR + PHONE BANKING (still more effective than digital for persuasion)
- Cambridge Analytica scandal 2016/2018 exposed risks of data exploitation

### Persuasion vs Mobilization Debate

- DEMS recently emphasized MOBILIZATION (Obama 2008 + 2012 ground game + organizing model)
- TRUMP 2024 emphasized MOBILIZATION of low-propensity voters, including through podcasts and other online outreach
- HARRIS 2024 emphasized PERSUASION, with moderate messages on the border, crime and the economy aimed at suburban swing voters and moderate Republicans
- Cohen + Karol + Noel + Zaller THE PARTY DECIDES (2008) — party elites + activists shape primaries via endorsements

> 🔑 Key takeaway: Party identification is the strongest predictor of how people vote and even of how they see facts, and motivated reasoning makes it hard for voters to punish their own side. Organized, intense minorities often defeat larger but less engaged majorities, the problem of faction Madison addressed in Federalist 10. The media influence opinion mainly through agenda-setting, framing and priming, and today's audience is split among partisan cable, podcasts and social media. Presidents, Congress and even the courts respond to opinion, but selectively. Because few voters are truly persuadable, campaigns now spend more on mobilization than on persuasion.
      `
    }
  ]
}
