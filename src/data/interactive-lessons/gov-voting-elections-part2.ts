export const govVotingElectionsPart2Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin2-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 2 of 7 — Key Processes**

---

| Section |
|---|
| Presidential nomination process (invisible primary → primary calendar Iowa/NH first → Super Tuesday → conventions → general → debates → EC vote → Jan 6 count → inauguration Jan 20) |
| Congressional elections (House every 2 years 435 seats + Senate 1/3 every 2 years; redistricting + gerrymandering; incumbency advantage 90%+ House + 80%+ Senate) |
| Campaign finance system (FECA 1971 + Buckley v. Valeo 1976 + BCRA 2002 + Citizens United 2010 + SpeechNow 2010 + McCutcheon 2014 — hard money limits + Super PACs + 501(c)(4) dark money) |
| Campaign organization + strategy (consultants + pollsters + ad buys + field organization + GOTV + microtargeting + data analytics) |
| The 2024 election as a case study (an incumbent's withdrawal, the nominating process, debates and swing states) |

> 🔑 Key idea: Winning federal office runs through a long, rule-bound process. Presidential candidates compete first in an "invisible primary" for money and endorsements, then in state primaries and caucuses that award delegates, then at the national conventions, and finally in the general election; electors vote in December and Congress counts their votes on January 6. Every House seat and a third of the Senate are on the ballot every two years, and incumbents usually win. Money is regulated by a patchwork: FECA (1971) set limits and disclosure, Buckley v. Valeo (1976) struck spending limits, BCRA (2002) banned soft money (unlimited "party-building" donations) to national parties, Citizens United (2010) protected corporate and union independent expenditures, and SpeechNow.org v. FEC (2010) created super PACs, which raise unlimited sums but cannot coordinate with candidates.
      `
    },
    {
      id: 'govvotin2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: campaign finance**`,
      exercise: {
        questions: [
          {
            question: "According to the overview, what did SpeechNow.org v. FEC (2010) make possible?",
            options: [
                "Direct corporate contributions to candidates, with no limits at all",
                "Public financing of campaigns that caps each candidate's spending",
                "A ban on soft-money donations to the national party committees",
                "Super PACs, which take unlimited money but spend only independently"
            ],
            correctAnswer: 3,
            explanation: "The overview says SpeechNow (2010) created SUPER PACs, independent expenditure-only committees that may accept unlimited contributions. Direct corporate contributions to candidates remain banned, public financing was not the subject of SpeechNow, and the soft-money ban came from BCRA (McCain-Feingold, 2002)."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content',
      type: 'text' as const,
      content: `
## Presidential Nomination Process

### 1. Invisible Primary (2-3 years before election)

- **CANDIDATES SIGNAL** intent + build organization + raise money + visit early states
- **MEDIA + DONOR SCRUTINY** — early frontrunner status often determines fate
- **INVISIBLE PRIMARY** term coined by Cohen + Karol + Noel + Zaller THE PARTY DECIDES (2008) — argued PARTY ELITES (electeds + donors + activists + media) coordinate to pick nominee
- **PARTY DECIDES THESIS CHALLENGED** by Trump 2016 + Sanders 2016/2020 — outsiders won/contended despite party opposition

### 2. Primary Calendar

- **IOWA CAUCUS** (traditionally first, ~Feb) — small + rural + retail politics; Dem caucus replaced by primary 2024 (Biden DNC change after 2020 fiasco); Rep retained
- **NEW HAMPSHIRE PRIMARY** (~Feb) — first PRIMARY (state law); small + retail; "lean toward winners" reputation
- **NEVADA + SOUTH CAROLINA** — added 2008 to diversify early states (Latino/Black populations)
- **SUPER TUESDAY** (~early March) — multiple states vote same day; 2024: AL + AK + AR + CA + CO + ME + MA + MN + NC + OK + TN + TX + UT + VT + VA; ~1/3 of delegates
- **MARCH-JUNE** — remaining states; nominees usually clinched by April
- **DELEGATE ALLOCATION** — Dems use PROPORTIONAL (15% threshold); Rep mix of WINNER-TAKE-ALL + proportional + state-by-state rules
- **2024 DEM PROCESS** — Biden won contested primary (Dean Phillips withdrew); Biden withdrew July 21 + endorsed Harris; DNC virtual roll call ratified Harris by Aug 2

### 3. Conventions (July/August)

- **NATIONAL CONVENTIONS** — Republican (Milwaukee July 15-18 2024) + Democratic (Chicago Aug 19-22 2024)
- **TRUMP-VANCE TICKET**: Trump announced Senator J.D. Vance as his running mate on July 15, the convention's first day
- **HARRIS-WALZ TICKET** — Harris selected MN Governor Tim Walz Aug 6
- **PARTY PLATFORMS** adopted; nominee and running-mate acceptance speeches
- **CONVENTION BOUNCES** — historically 5-8 pts; declining in modern era

      `
    },
    {
      id: 'govvotin2-content-general',
      type: 'text' as const,
      content: `
### 4. General Election (Sept-Nov)

- **DEBATES** organized by Commission on Presidential Debates (since 1988); 2024: Biden-Trump June 27 (Biden withdrew from the race on July 21); Trump-Harris Sept 10; VP Vance-Walz Oct 1
- **AD BUYS**: billions spent (the whole 2024 federal cycle cost about \\$16B, by OpenSecrets' estimate)
- **FIELD ORGANIZATION** — door-knocking + phone banks + GOTV in swing states
- **EARLY VOTING + MAIL VOTING** — ~50%+ vote before Election Day
- **ELECTION DAY** — first Tuesday after first Monday in November (Nov 5 2024)

### 5. Post-Election

- **STATE CERTIFICATION** — within weeks of election
- **ELECTORAL COLLEGE VOTE**: electors meet in their state capitals on the first Tuesday after the second Wednesday in December (Tuesday, December 17, 2024), the date set by the Electoral Count Reform Act of 2022
- **CONGRESSIONAL COUNTING** — Jan 6 — Vice President presides over joint session counting EC votes (per 12th Amendment + ECRA 2022)
- **INAUGURATION** — Jan 20 (per 20th Amendment 1933) — president sworn in at noon
      `
    },
    {
      id: 'govvotin2-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: the nomination process**`,
      exercise: {
        questions: [
          {
            question: "Which statement about the presidential nomination process is supported by the lesson?",
            options: [
                "Outsiders have contended for nominations despite party elites",
                "Democrats award all of a state's delegates to its primary winner",
                "The Iowa caucus is the nation's first primary under state law",
                "Conventions now pick nominees after several rounds of voting"
            ],
            correctAnswer: 0,
            explanation: "The lesson notes that the Party Decides thesis (party elites coordinate to pick the nominee) was challenged by Trump in 2016 and Sanders in 2016 and 2020, outsiders who won or contended despite party opposition. Democrats allocate delegates proportionally (15% threshold), New Hampshire holds the first primary by state law, and nominees are usually clinched by April, well before the conventions."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-2',
      type: 'text' as const,
      content: `
## Congressional Elections

### House Elections (every 2 years)

- **435 SEATS**: apportioned every 10 years per Census; after the 2020 Census, CA 52, TX 38, FL 28, NY 26, PA 17, down to 1 each for AK, DE, ND, SD, VT and WY
- **2-YEAR TERMS** — short cycle creates close attention to constituents
- **SINGLE-MEMBER DISTRICTS** — uniform federal law since 1842
- **REDISTRICTING** — drawn by state legislatures (most), independent commissions (for example CA, AZ, WA, MI and CO), or courts; lawsuits common (Allen v. Milligan 2023; Moore v. Harper 2023 rejected independent state legislature theory)

### Senate Elections (1/3 every 2 years)

- **100 SEATS** — 2 per state regardless of population
- **6-YEAR TERMS** — longer terms designed to insulate from public passions (Federalist 71)
- **CLASSES I, II, III** — divided so 1/3 elected every 2 years
- **17TH AMENDMENT** (1913) — direct election (replaced state legislature selection)
- **2024 SENATE**: Republicans won a 53-47 majority (flipping seats in MT, OH, PA and WV)

### Gerrymandering

- **DEFINITION** — manipulating district boundaries for partisan advantage
- **TERM ORIGIN** — Massachusetts Governor Elbridge GERRY 1812 signed bill creating salamander-shaped district; "Gerry-mander" portmanteau
- **TECHNIQUES** — PACKING (concentrating opponents in few districts) + CRACKING (splitting opponents across many districts)
- **PARTISAN GERRYMANDERING** — Rucho v. Common Cause (2019) — SCOTUS held partisan gerrymandering NON-JUSTICIABLE political question (federal courts cannot decide); state courts can apply state constitutions
- **RACIAL GERRYMANDERING** — Shaw v. Reno (1993) — race CANNOT be PREDOMINANT factor; Allen v. Milligan (2023) — Section 2 VRA still requires majority-minority districts where appropriate
- **EFFECT**: most House seats are safe; only a few dozen districts are competitive in a typical cycle; seat shares can outrun vote shares on both sides (in 2024 Republicans won 25 of Texas's 38 seats with about 56% of its presidential vote, and Democrats won 14 of Illinois's 17 seats with about 54% of its presidential vote)

### Incumbency Advantage

- **HOUSE**: 90%+ reelection rate in nearly every cycle
- **SENATE** — 80%+ reelection rate
- **SOURCES** — name recognition + casework + franking privilege (free mail) + fundraising advantage (PAC and donor money) + scared-off challengers + safe districts via gerrymandering + congressional staff providing constituent service
- **DECLINE** — slightly less true in modern era due to nationalization of politics + party-line voting
      `
    },
    {
      id: 'govvotin2-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term coined from MA Governor Elbridge GERRY's 1812 SALAMANDER-shaped DISTRICT for partisan advantage.",
            answer: 'gerrymander',
            acceptableAnswers: ['gerrymander', 'Gerrymander', 'gerrymandering', 'Gerrymandering', 'gerry-mander'],
            hint: 'GERRYMANDER: from Governor Elbridge Gerry plus "salamander," after a Massachusetts district drawn in 1812 for partisan advantage. Techniques are packing (concentrating opponents in a few districts) and cracking (splitting them across many).'
          },
          {
            prompt: "Number of HOUSE SEATS apportioned to states every 10 years (after Census).",
            answer: '435',
            acceptableAnswers: ['435', '435 seats'],
            hint: 'The House has been fixed at 435 seats since the Reapportionment Act of 1929; seats are reapportioned among the states after each Census, and 218 is a majority.'
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-3',
      type: 'text' as const,
      content: `
## Campaign Finance System

### Pre-FECA Era (Pre-1971)

- **TILLMAN ACT** (1907) — banned corporate contributions to federal campaigns; rarely enforced
- **TAFT-HARTLEY** (1947) — extended ban to unions; rarely enforced
- **NO COMPREHENSIVE REGULATION** — money flowed freely; scandals frequent

### FECA + Buckley v. Valeo (1971-76)

- **FEDERAL ELECTION CAMPAIGN ACT 1971 + 1974 amendments (post-Watergate)** — created FEDERAL ELECTION COMMISSION; required disclosure; set CONTRIBUTION + SPENDING LIMITS; provided PUBLIC FINANCING for presidential elections
- **BUCKLEY v. VALEO (1976)** — landmark SCOTUS decision; UPHELD contribution limits + disclosure + public financing; STRUCK DOWN spending limits as 1st Amendment violation ("money = speech"); created MAJOR LOOPHOLE for INDEPENDENT EXPENDITURES (not coordinated with campaigns)

### BCRA / McCain-Feingold (2002)

- **BIPARTISAN CAMPAIGN REFORM ACT 2002** — sponsored by McCain (R-AZ) + Feingold (D-WI); signed by Bush 2002
- **BANNED SOFT MONEY to parties** (unlimited contributions for "party building" — used as workaround for hard money limits)
- **LIMITED ISSUE ADS**: barred corporate- and union-funded "electioneering communications" (broadcast ads naming a candidate) within 30 days of a primary or 60 days of a general election
- **CHALLENGED IMMEDIATELY** — McConnell v. FEC (2003) upheld most provisions

### Citizens United v. FEC (2010)

- **5-4 KENNEDY MAJORITY** — struck down BCRA restrictions on CORPORATE/UNION INDEPENDENT EXPENDITURES; CORPORATIONS HAVE 1ST AMENDMENT SPEECH RIGHTS
- **REASONING** — government cannot restrict political speech based on speaker identity; corporate "speech" matters in marketplace of ideas
- **EFFECT** — unleashed corporate spending; combined with SpeechNow created SUPER PAC era
- **CONTROVERSIAL**: a 2010 Washington Post-ABC News poll found about 80% of Americans opposed it; President Obama criticized it in his 2010 State of the Union address, while defenders praised it as a free-speech ruling
      `
    },
    {
      id: 'govvotin2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each CAMPAIGN FINANCE LAW or DECISION to its key provision/effect.**`,
      exercise: {
        dropdowns: [
          {
            label: "FECA 1971 + 1974 amendments — created _______:",
            options: ['Federal Election Commission + disclosure + contribution limits + public financing for presidential elections', 'Banned soft money to national parties + limited corporate- and union-funded issue ads close to elections (McCain-Feingold)', 'Created Super PACs: independent expenditure-only PACs with unlimited contributions (cannot coordinate)', 'Struck down aggregate limits on individual contributions to multiple candidates/committees', 'Held corporations have 1st Amendment right to make independent expenditures in elections']
          },
          {
            label: "BCRA 2002 (McCain-Feingold) _______:",
            options: ['Federal Election Commission + disclosure + contribution limits + public financing for presidential elections', 'Banned soft money to national parties + limited corporate- and union-funded issue ads close to elections (McCain-Feingold)', 'Created Super PACs: independent expenditure-only PACs with unlimited contributions (cannot coordinate)', 'Struck down aggregate limits on individual contributions to multiple candidates/committees', 'Held corporations have 1st Amendment right to make independent expenditures in elections']
          },
          {
            label: "Citizens United v. FEC 2010 (required case) _______:",
            options: ['Federal Election Commission + disclosure + contribution limits + public financing for presidential elections', 'Banned soft money to national parties + limited corporate- and union-funded issue ads close to elections (McCain-Feingold)', 'Created Super PACs: independent expenditure-only PACs with unlimited contributions (cannot coordinate)', 'Struck down aggregate limits on individual contributions to multiple candidates/committees', 'Held corporations have 1st Amendment right to make independent expenditures in elections']
          }
        ],
        correctAnswers: ['Federal Election Commission + disclosure + contribution limits + public financing for presidential elections', 'Banned soft money to national parties + limited corporate- and union-funded issue ads close to elections (McCain-Feingold)', 'Held corporations have 1st Amendment right to make independent expenditures in elections'],
        hint1: 'FECA (1971) and its post-Watergate 1974 amendments created the Federal Election Commission, required disclosure, set contribution limits (indexed for inflation; \\$3,500 per candidate per election in 2025-26) and set up public financing for presidential campaigns. Buckley v. Valeo (1976) struck its spending limits.',
        hint2: 'BCRA, or McCain-Feingold (2002), banned soft money (unlimited party-building donations) to the national parties and limited corporate- and union-funded issue ads close to elections. McConnell v. FEC (2003) upheld most of it; Citizens United (2010) later struck the limits on corporate and union independent spending.',
        hint3: 'CITIZENS UNITED v. FEC (2010) — required case; 5-4 Kennedy majority held that political spending by corporations, associations and labor unions is protected speech under the First Amendment, striking BCRA limits on their independent expenditures (EK 5.11.A.1.ii).'
      }
    },
    {
      id: 'govvotin2-content-4',
      type: 'text' as const,
      content: `
### SpeechNow.org v. FEC (2010)

- **DC Circuit decision** — 2 months after Citizens United
- **CREATED SUPER PACs** — independent expenditure-only political action committees with UNLIMITED individual + corporate + union contributions; cannot coordinate with candidates
- **EFFECT**: very wealthy donors on both sides (for example Adelson, Soros, Bloomberg, Musk, Mercer and the Koch network) became major political players
- **DARK MONEY**: 501(c)(4) "social welfare" organizations can spend on politics without disclosing donors (for example Crossroads GPS on the right and Majority Forward on the left)

### McCutcheon v. FEC (2014)

- **5-4 ROBERTS MAJORITY** — struck AGGREGATE LIMITS on individual contributions to candidates/committees
- **EFFECT** — wealthy individuals can give to many candidates simultaneously up to per-recipient limits

### Contribution Limits (2023-24 cycle; indexed for inflation, so they rise each cycle)

| Recipient | Limit |
|---|---|
| To Candidates per Election | \\$3,300 (\\$3,500 in 2025-26) |
| To National Party Committee | \\$41,300 |
| To State Party Committee | \\$10,000 |
| To Multicandidate PAC | \\$5,000 |
| Super PAC | UNLIMITED |
| 501(c)(4) | UNLIMITED + UNDISCLOSED |

### 2024 Spending

- **TOTAL SPENT**: about \\$16 billion in the federal cycle, a record (OpenSecrets estimate)
- **PRESIDENTIAL**: Harris and her committees raised about \\$1.5B; Trump about \\$1.2B; outside groups spent billions more
- **MUSK**: gave more than \\$250M to groups backing Trump, mostly his own America PAC (about \\$240M)
- **HARRIS STRATEGY**: larger paid advertising budget and a traditional campaign-run field operation
- **TRUMP STRATEGY**: relied more on allied groups (such as America PAC) for door-knocking and on earned media, including long podcast interviews
      `
    },
    {
      id: 'govvotin2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Type of political action committee that may raise and spend unlimited sums on independent expenditures but may not coordinate with candidates (EK 5.11.A.3).",
            answer: 'super PAC',
            acceptableAnswers: ['super PAC', 'Super PAC', 'super pac', 'superPAC', 'Super PACs', 'super PACs', 'independent expenditure-only committee'],
            hint: 'Grew out of Citizens United v. FEC (2010) and a lower-court ruling that same year; Elon Musk\'s America PAC was one in 2024.'
          }
        ]
      }
    },
    {
      id: 'govvotin2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Analysts say the 2024 ELECTION DEMONSTRATES BOTH the IMPORTANCE OF MONEY (Elon Musk spent more than \\$250 million backing Trump) and the LIMITS OF MONEY (Trump won despite being outspent overall by Harris). What does the comprehensive evidence show about MONEY'S ROLE in modern elections?",
            options: [
              "Money is necessary to compete but shows diminishing returns, and fundamentals like the economy and partisanship outweighed Harris's spending edge.",
              "Money decides nearly every race, and Trump won only because Musk's donations gave him a large overall spending advantage over Harris in the 2024 campaign.",
              "Money matters only in presidential races, since evidence shows down-ballot voters know candidates well and ignore advertising.",
              "Money has no measurable effect at any level, so campaign finance limits and super PAC spending are irrelevant to modern election outcomes.",
            ],
            correctAnswer: 0,
            explanation: "Research on campaign money finds it is necessary to compete but shows diminishing returns once a candidate is well known. In 2024 Harris and her allies outspent Trump's side, yet Trump won, as Trump also did when outspent in 2016; fundamentals such as views of the economy and party identification mattered more. Musk's spending shows how super PACs let one donor play a large role, but it did not give Trump an overall spending edge. Money tends to matter more in lower-profile races where voters know less about the candidates, not less. And campaign finance rules clearly shape how money flows, through super PACs and dark-money groups, so it is wrong to call them irrelevant."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-5',
      type: 'text' as const,
      content: `
## The 2024 Election: A Case Study

### Nominations
- **INCUMBENT WITHDRAWAL**: President Biden won the 2024 Democratic primaries, then withdrew on July 21 after a June 27 debate raised concerns about his age; he endorsed Vice President Harris, and delegates confirmed her in a virtual roll call in early August
- **REPUBLICAN NOMINATION**: Donald Trump won the Republican primaries after early challenges from Ron DeSantis and Nikki Haley, and chose Senator J.D. Vance as his running mate
- **RUNNING MATES**: Harris chose Minnesota Governor Tim Walz on August 6
- **LEGAL CASES**: Trump faced four criminal cases; a New York jury convicted him on 34 felony counts in May 2024, and the other three cases did not go to trial before the election

### Campaign Events
- **ASSASSINATION ATTEMPTS**: Trump was wounded at a July 13 rally in Butler, Pennsylvania (a rally-goer, Corey Comperatore, was killed), and an armed man was arrested near Trump's Florida golf course on September 15
- **DEBATES**: Trump and Harris debated once (September 10); Vance and Walz debated on October 1
- **SWING STATES**: both campaigns concentrated their visits and ads on seven states: PA, GA, NC, MI, WI, AZ and NV

### Result (November 5)
- **ELECTORAL COLLEGE**: Trump won 312-226, carrying all seven swing states
- **POPULAR VOTE**: Trump won about 49.8% to 48.3%, the first Republican popular-vote win since 2004
- **NON-CONSECUTIVE TERMS**: Trump became the second president, after Grover Cleveland, to serve non-consecutive terms
- **ISSUES AND COALITIONS**: exit polls ranked the economy and inflation as top concerns (retrospective voting) and showed Republican gains among Latino and young voters compared with 2020
- **UNIFIED GOVERNMENT**: Republicans also won the House and Senate, giving them a trifecta for the 2025-27 Congress
      `
    },
    {
      id: 'govvotin2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which 2010 SUPREME COURT DECISION held that CORPORATIONS + UNIONS have FIRST AMENDMENT RIGHT to make INDEPENDENT EXPENDITURES in elections?",
            options: [
              "Citizens United v. FEC, striking limits on corporate and union independent spending",
              "Buckley v. Valeo, upholding contribution limits and striking limits on independent spending by individuals",
              "McConnell v. FEC, upholding the soft-money ban and limits on corporate and union electioneering ads",
              "McCutcheon v. FEC, striking aggregate limits on what one donor may give to candidates, parties and PACs",
            ],
            correctAnswer: 0,
            explanation: "Citizens United v. FEC (2010), a required case, held 5-4 that the First Amendment protects independent political spending by corporations and unions, striking BCRA's limits on it. Buckley v. Valeo (1976) upheld contribution limits and struck spending limits but did not decide corporate rights. McConnell v. FEC (2003) went the other way, upholding BCRA's soft-money ban and limits on corporate electioneering ads. McCutcheon v. FEC (2014) dealt with aggregate limits on individual donors, not corporate spending."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-6',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: The nomination system gives primary voters, not party bosses, the final say, though party elites still shape the field early. In House races, district lines and incumbency often matter more than campaigns: gerrymandering by packing and cracking can create safe seats, Shaw v. Reno (1993) limits districts drawn mainly by race, and Rucho v. Common Cause (2019) left partisan gerrymandering to states and Congress. Campaign finance law separates hard money (limited, disclosed contributions to candidates and parties) from independent expenditures (spending not coordinated with a campaign). Since Citizens United and SpeechNow, independent spending by super PACs and undisclosed "dark money" groups has grown fastest, while soft money to national parties remains banned. The 2024 race showed both the importance and the limits of money: the better-funded side lost.
      `
    }
  ]
}
