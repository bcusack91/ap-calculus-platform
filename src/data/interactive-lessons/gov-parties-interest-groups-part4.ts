export const govPartiesInterestGroupsPart4Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti4-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Parties × Media (partisan cable news + social media + podcasts; campaign advertising; partisan media ecosystem) |
| Parties × Public Opinion (platforms reflect AND shape opinion; partisan sorting; affective polarization Iyengar 2012) |
| Parties × Elections (candidate recruitment + primaries + general election support + GOTV + party brand voting) |
| Interest Groups × Policy (lobbying influence + iron triangles + issue networks + ALEC model bills + amicus briefs) |
| Interest Groups × Bureaucracy (agency capture + revolving door + comments on rules + technical expertise) |

> 🔑 Key idea: Parties and interest groups do not act alone; this part traces how they connect to the media, public opinion, elections, policy and the bureaucracy. Partisan cable channels, social media and podcasts let voters choose news that matches their views. Partisan sorting means voters now line up with their party on most issues, while affective polarization means partisans dislike the other party, more than they disagree with it on policy. Party elites act as opinion leaders, cueing followers on new issues. Parties recruit candidates and mobilize voters, and most voters now back their own party's candidates. Interest groups shape policy through lobbying, iron triangles, issue networks and amicus briefs, and they shape the bureaucracy through rulemaking comments, expertise, the revolving door and, at worst, agency capture, when regulators come to serve the industry they regulate.
      `
    },
    {
      id: 'govparti4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: parties and public opinion**`,
      exercise: {
        questions: [
          {
            question: "A voter backs their own party's candidates mainly because they strongly dislike the other party, more than because they disagree with it on policy. Which concept from the overview does this describe?",
            options: [
                "Affective polarization",
                "Partisan sorting on issues",
                "Regulatory agency capture",
                "Elite opinion leadership"
            ],
            correctAnswer: 0,
            explanation: "The overview defines AFFECTIVE POLARIZATION (Iyengar 2012) as emotional dislike of the opposing party MORE THAN policy disagreement. Partisan sorting means voters aligning with their party on most issues, agency capture is regulated industries influencing their regulators, and opinion leadership is partisan elites cueing followers on new issues."
          }
        ]
      }
    },
    {
      id: 'govparti4-content',
      type: 'text' as const,
      content: `
## Parties × Media

### Cable News Partisan Ecosystem

Surveys of who watches each channel (for example, Pew Research Center audience studies) show sharply different partisan audiences:

| Network | Audience |
|---|---|
| **FOX NEWS** | Mostly Republican viewers; opinion programming aimed at conservatives |
| **MSNBC** (renamed MS NOW in 2025) | Mostly Democratic viewers; opinion programming aimed at liberals |
| **CNN** | Leans Democratic in audience surveys, less sharply than MSNBC |
| **NEWSMAX + OAN** | Smaller channels with mostly Republican viewers |

### Social Media

- **TWITTER/X** — Musk acquired October 2022 (\\$44B); algorithm shifted post-acquisition; community notes; Trump banned 2021 → reinstated 2022
- **FACEBOOK**: about 3 billion monthly users worldwide (2024); Cambridge Analytica scandal 2018 (data on up to 87M users harvested); disputes over moderating election and COVID-19 claims
- **INSTAGRAM** — Visual-first; younger demographic; political influencers
- **TIKTOK**: about 170M U.S. users (company figure, 2024); a 2024 law required its sale or a ban (Protecting Americans from Foreign Adversary Controlled Applications Act); the Supreme Court upheld it in January 2025, and enforcement was repeatedly delayed by executive order in 2025 while a sale was negotiated
- **YOUTUBE** — Algorithm + recommendation system; political content monetization
- **TRUTH SOCIAL** — Trump's platform launched 2022; smaller audience

### Podcast Ecosystem

- **LONG-FORM INTERVIEWS**: in 2024 both presidential campaigns courted podcast audiences outside traditional news, especially younger voters (for example, Trump on *The Joe Rogan Experience* and Harris on *Call Her Daddy*)
- **PARTISAN SHOWS** on both sides (for example, *Pod Save America*, hosted by former Obama staffers, and *The Ben Shapiro Show*)
- **DAILY NEWS PODCASTS** such as *The Daily* (New York Times) reach large general audiences

### Campaign Advertising

- **AD SPENDING**: about \\$11B across all 2024 races (AdImpact estimate), a record; total 2024 federal election spending was about \\$16B (OpenSecrets)
- **SHIFT TO DIGITAL**: a growing share goes to streaming and online ads
- **OUTSIDE GROUPS**: super PACs pay for a large share of ads
- **TARGETING** — sophisticated micro-targeting via consumer data + voter files (NGP VAN D + i360 R)

### Media Effects

- **FRAGMENTATION** — voters can choose partisan media
- **BIASED ASSIMILATION** — process info to confirm priors
- **MOTIVATED REASONING** — reach desired conclusions
- **ECHO CHAMBERS** — exposure mainly to like-minded content
- **REDUCED SHARED FACTS** — Pew + Gallup show declining cross-partisan agreement on basic facts
      `
    },
    {
      id: 'govparti4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which development best illustrates how parties use communication technology and voter data management?",
            options: [
              "Targeting text messages and ads to likely supporters identified from voter files",
              "Holding national conventions where delegates formally nominate the ticket",
              "Asking the FEC to approve every party message before it airs",
              "Mailing the same printed platform to every registered voter regardless of past turnout or party",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.4.A.4: parties use communication technology and VOTER DATA MANAGEMENT to disseminate, control and clarify political messages and to enhance outreach and mobilization — e.g., building voter files from registration, turnout and consumer data and then micro-targeting texts, ads and door knocks to likely supporters. Conventions are a nominating event, the FEC does not pre-approve messages, and sending identical mail to everyone is the opposite of data-driven targeting.'
          }
        ]
      }
    },
    {
      id: 'govparti4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each INTERACTION to its DESCRIPTION + EXAMPLE.**`,
      exercise: {
        dropdowns: [
          {
            label: "PARTIES × MEDIA — _______:",
            options: ['Partisan cable channels, social media and podcasts let parties reach chosen audiences', 'Platforms reflect and shape opinion; partisan sorting and affective polarization deepen', 'Hill committees recruit candidates; parties coordinate and mobilize loyal voters', 'Lobbying, model bills, testimony, iron triangles, issue networks and amicus briefs', 'Agency capture, the revolving door, rulemaking comments and technical expertise']
          }
        ],
        correctAnswers: ['Partisan cable channels, social media and podcasts let parties reach chosen audiences'],
        hint1: "PARTIES and MEDIA: partisan cable channels, social media platforms and podcasts let parties and candidates reach chosen audiences directly, and campaigns spend billions on targeted advertising."
      }
    },
    {
      id: 'govparti4-content-2',
      type: 'text' as const,
      content: `
## Parties × Public Opinion

### Platforms Reflect + Shape Opinion

- **REFLECT** — platforms incorporate winning faction's preferences
- **SHAPE** — once adopted, platforms cue followers on new positions

### Partisan Sorting

**LEVENDUSKY (2009)** — The Partisan Sort — voters increasingly ALIGN with party on most issues:
- 1970s — many "conservative Democrats" (Southern) + "liberal Republicans" (Northeast)
- 2024 — almost no cross-pressured voters; partisans agree with own party on most issues

### Affective Polarization

**IYENGAR + SOOD + LELKES (2012)** — Affect Not Ideology — argued POLARIZATION primarily AFFECTIVE (emotional) not IDEOLOGICAL:
- **OUT-PARTY FEELING THERMOMETERS** dropped from ~50° (neutral) 1980 to ~20° (cold) 2024
- **DISLIKE OPPOSING PARTY** more than POLICY DISAGREEMENT
- **NEGATIVE PARTISANSHIP** (Abramowitz) — vote AGAINST opposing party as much as FOR own
- **PARTISAN ANIMUS** affects: hiring + dating + neighborhoods + friendships

### Opinion Leadership

- **PARTISAN ELITES** cue followers on new issues
- **EXAMPLE**: after party leaders took new positions on issues such as trade agreements, their voters' opinions often moved the same way within months, in both parties

## Parties × Elections

### Candidate Recruitment

- **HILL COMMITTEES** (DCCC + DSCC + NRCC + NRSC) recruit candidates
- **TARGET** competitive seats; recruit incumbents to retire or stay
- **NATIONAL** + state party coordination

### Primary Support

- **OFFICIALLY NEUTRAL** but informally signal
- **2016 DNC**: accused of favoring Clinton over Sanders (DNC chair Wasserman Schultz resigned)
- **2024 RNC**: once Trump had clinched the nomination in March 2024, leaders he backed (Michael Whatley, Lara Trump) took over the RNC

### General Election Coordination

- **DNC/RNC** + state parties + Hill committees + outside groups all coordinate
- **JOINT FUNDRAISING COMMITTEES** allow large coordinated contributions
- **GROUND GAME** — door-knocking + phone banking + texting

### Party Brand Voting

- **MOST VOTERS** vote PARTY regardless of candidate
- **PARTY LOYALTY**: about 95% of partisans voted for their own party's presidential nominee in 2024, among the highest rates on record
- **TICKET-SPLITTING RARE**: party loyalty was roughly 75% in 1960
- **STRAIGHT TICKET VOTING** — many voters vote entire party slate
      `
    },
    {
      id: 'govparti4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each INTERACTION to its DESCRIPTION + EXAMPLE.**`,
      exercise: {
        dropdowns: [
          {
            label: "PARTIES × PUBLIC OPINION — _______:",
            options: ['Partisan cable channels, social media and podcasts let parties reach chosen audiences', 'Platforms reflect and shape opinion; partisan sorting and affective polarization deepen', 'Hill committees recruit candidates; parties coordinate and mobilize loyal voters', 'Lobbying, model bills, testimony, iron triangles, issue networks and amicus briefs', 'Agency capture, the revolving door, rulemaking comments and technical expertise']
          }
        ],
        correctAnswers: ['Platforms reflect and shape opinion; partisan sorting and affective polarization deepen'],
        hint1: "PARTIES and PUBLIC OPINION: platforms both reflect and shape opinion; partisan sorting (Levendusky 2009) aligns voters with their party on most issues; affective polarization (Iyengar, Sood and Lelkes 2012) means partisans dislike the other party more than they disagree with it."
      }
    },
    {
      id: 'govparti4-content-3',
      type: 'text' as const,
      content: `
## Interest Groups × Policy

### Lobbying Influence

- **~\\$4.4B** federal lobbying spending in 2024 (OpenSecrets)
- **~13,000** registered federal lobbyists
- **ALEC** (American Legislative Exchange Council) provides MODEL BILLS to state legislators (often pre-written by industry groups)
- **CONGRESSIONAL TESTIMONY** — interest groups testify before committees
- **DRAFT LEGISLATION** — interest groups draft bills for member offices

### Iron Triangles

- **AGRICULTURE** — USDA + House/Senate Ag committees + Farm Bureau + commodity groups
- **DEFENSE (MIC)** — DOD + Armed Services committees + Lockheed/Boeing/RTX
- **VETERANS** — VA + VA committees + American Legion + VFW

### Issue Networks (Heclo 1978)

- **LOOSER** groupings of experts + advocates + think tanks + journalists
- **MORE OPEN + DIVERSE** than iron triangles
- **MODERN POLICY** mostly involves issue networks

### Amicus Briefs

- **SCOTUS CASES** routinely 30+ amicus briefs
- **PROVIDE** additional perspectives + expertise + political signal
- **AMICUS COALITIONS** — businesses + states + civil rights groups

### Litigation

| Case | Year | Group(s) |
|---|---|---|
| **Brown v. Board** | 1954 | NAACP LDF |
| **Roe v. Wade** | 1973 | Attorneys Sarah Weddington + Linda Coffee; reproductive-rights groups as amici |
| **Obergefell v. Hodges** | 2015 | Lambda Legal + ACLU |
| **DC v. Heller** | 2008 | Cato + NRA |
| **Citizens United v. FEC** | 2010 | Citizens United |
| **Dobbs v. Jackson** | 2022 | ADF + Becket Fund |
      `
    },
    {
      id: 'govparti4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Alliance of congressional committees, bureaucratic agencies and interest groups that are prominent in a specific policy area (EK 2.12.A.1.iv).",
            answer: 'iron triangle',
            acceptableAnswers: ['iron triangle', 'Iron triangle', 'Iron Triangle', 'iron triangles', 'subgovernment'],
            hint: 'Example: the agriculture committees + the Department of Agriculture + farm groups.'
          },
          {
            prompt: "Temporary coalition of groups and individuals that forms to promote a common issue or agenda (EK 2.12.A.1.v).",
            answer: 'issue network',
            acceptableAnswers: ['issue network', 'Issue network', 'Issue Network', 'issue networks'],
            hint: 'Looser and more open than an iron triangle; it can cross party lines (EK 5.6.A.2).'
          }
        ]
      }
    },
    {
      id: 'govparti4-content-4',
      type: 'text' as const,
      content: `
## Interest Groups × Bureaucracy

### Agency Capture

- **GEORGE STIGLER (1971)** — The Theory of Economic Regulation — coined "AGENCY CAPTURE"
- **REGULATED INDUSTRIES** influence regulators
- **EXAMPLES** — historical ICC + FCC + airline industry pre-1978 deregulation
- **MODERN EXAMPLES** — banking + telecom + pharma + agriculture

### Revolving Door

- **FORMER AGENCY OFFICIALS** become industry lobbyists
- **CONTROVERSY** — provides industries with insider access
- **REGULATIONS** — usually 1-year cooling off period (rarely effective)

### Rulemaking Comments

- **APA 1946 § 553** — notice-and-comment rulemaking
- **INTEREST GROUPS** submit comments on proposed regulations
- **INDUSTRY COMMENTS** typically detailed + technical
- **PUBLIC INTEREST GROUPS** may submit comments + organize public comment campaigns

### Technical Expertise

- **INTEREST GROUPS** provide research + data + technical analysis
- **AGENCIES OFTEN UNDERSTAFFED** — rely on outside expertise
- **CREATES** information asymmetries favoring well-resourced groups

### Congress, Funding and Lobbying

Congress also checks the bureaucracy with the **power of the purse**. Article I, Section 9 says no money may be drawn from the Treasury except through appropriations made by law, so agencies can spend only what Congress appropriates, and revenue bills must start in the House (Article I, Section 7). Because funding decides what an agency can actually do, interest groups lobby the appropriations committees as hard as they lobby the agencies themselves.

> 🔑 Key takeaway: Media fragmentation, partisan sorting and affective polarization reinforce each other: voters hear more from their own side, agree with their party on more issues and view the other party more negatively, so party loyalty in voting is very high and ticket-splitting is rare. Parties matter most at election time, through recruitment, coordination and turnout. Interest groups seek influence at every stage of policymaking: they lobby and testify in Congress, bring test cases and file amicus briefs in court, comment on proposed rules, and supply expertise to agencies. That close contact raises concerns about capture, and it explains why groups also lobby Congress, which controls agency budgets through the power of the purse.
      `
    },
    {
      id: 'govparti4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Congress's ability to check the bureaucracy by appropriating or withholding funds (EK 2.14.A.1): the power of the ___.",
            answer: 'purse',
            acceptableAnswers: ['purse', 'Purse', 'the purse', 'power of the purse'],
            hint: 'Interest groups lobby appropriations committees because funding decisions shape what agencies can do.'
          }
        ]
      }
    },
    {
      id: 'govparti4-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each INTERACTION to its DESCRIPTION + EXAMPLE.**`,
      exercise: {
        dropdowns: [
          {
            label: "INTEREST GROUPS × BUREAUCRACY — _______:",
            options: ['Partisan cable channels, social media and podcasts let parties reach chosen audiences', 'Platforms reflect and shape opinion; partisan sorting and affective polarization deepen', 'Hill committees recruit candidates; parties coordinate and mobilize loyal voters', 'Lobbying, model bills, testimony, iron triangles, issue networks and amicus briefs', 'Agency capture, the revolving door, rulemaking comments and technical expertise']
          }
        ],
        correctAnswers: ['Agency capture, the revolving door, rulemaking comments and technical expertise'],
        hint1: "INTEREST GROUPS and the BUREAUCRACY: groups comment on proposed rules (notice-and-comment under the Administrative Procedure Act of 1946), supply technical expertise, hire former officials through the revolving door, and in the worst case capture the agency that regulates them (Stigler 1971)."
      }
    },
    {
      id: 'govparti4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the IMPACT of MEDIA FRAGMENTATION + AFFECTIVE POLARIZATION on AMERICAN PARTY SYSTEM + DEMOCRATIC GOVERNANCE. Which response BEST CAPTURES the COMPREHENSIVE TRANSFORMATION?",
            options: [
              "It links partisan cable, social media and podcasts to echo chambers and hostility, then explains gridlock, norm erosion and weaker accountability.",
              "It argues fragmentation produced a shared news diet that reduced hostility, so parties now cooperate more and gridlock has largely disappeared since 2010.",
              "It lists cable channels, podcast hosts and influencers by audience size, and never explains effects on parties or on democratic governance.",
              "It claims affective polarization comes only from Congress, since media choices have no influence on how voters see the opposing party.",
            ],
            correctAnswer: 0,
            explanation: "The strongest response connects causes to effects. Media fragmentation (partisan cable, social media feeds, podcasts) lets voters stay in echo chambers, which feeds affective polarization: partisans dislike the other party more than they disagree with it on policy. Together with partisan sorting, this produces very high party loyalty, fewer cross-pressured voters and more ideological primary electorates. In government it means less compromise (the ACA in 2010 and the 2017 tax law each passed with votes from only one party), more gridlock and weaker accountability. Fragmentation did not create a shared news diet or reduce hostility, polarization does not come only from Congress, and a list of outlets by audience size never analyzes effects."
          }
        ]
      }
    }
  ]
}
