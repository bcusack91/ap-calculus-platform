export const govMediaTechnologyPart4Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia4-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Media × elections (campaign coverage + advertising + debates + endorsements + alternative media outreach) |
| Media × public opinion (agenda-setting + framing + priming + polarization amplification) |
| Media × political parties (party media ecosystem + candidate selection + Hill committees) |
| Media × interest groups (PR campaigns + advocacy advertising + grassroots mobilization) |
| Media × bureaucracy (regulatory coverage + agency oversight + leaks + whistleblowers) |
| Media × judiciary (SCOTUS coverage + confirmation battles + landmark case coverage) |

> 🔑 Key idea: The media connect to almost every other part of the course. In ELECTIONS, coverage stresses the horse race, and debates, advertising, endorsements and podcast interviews shape campaigns. In PUBLIC OPINION, agenda-setting, framing and priming affect which issues people care about and how they judge leaders. For PARTIES, partisan outlets and early coverage of candidates (the invisible primary) shape nominations. INTEREST GROUPS use advertising, ratings and grassroots mobilization to reach the public. For the BUREAUCRACY, investigative reporting checks agencies, as when reporters exposed the FAA's weak oversight of the Boeing 737 MAX, and leaks and whistleblowers bring hidden actions to light. For the JUDICIARY, coverage of confirmation fights and major rulings, such as the leaked draft opinion in Dobbs (2022), shapes how the public sees the Court.
      `
    },
    {
      id: 'govmedia4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: media connections**`,
      exercise: {
        questions: [
          {
            question: "Which example from the overview shows the media connecting to the BUREAUCRACY rather than to elections or the courts?",
            options: [
                "Coverage of the June 2024 presidential debate between Trump and Biden",
                "Investigative reporting on the FAA's oversight of the Boeing 737 MAX",
                "Coverage of the leaked draft opinion in Dobbs in May of 2022",
                "Coverage of celebrity endorsements in the final days of the 2024 race"
            ],
            correctAnswer: 1,
            explanation: "Under the BUREAUCRACY, the overview lists investigative reporting that exposed the FAA's weak oversight of the Boeing 737 MAX. Debate coverage and celebrity endorsements fall under media and elections, and the leaked Dobbs draft falls under media and the judiciary."
          }
        ]
      }
    },
    {
      id: 'govmedia4-content',
      type: 'text' as const,
      content: `
## Media × Elections

| Connection | Examples |
|---|---|
| **CAMPAIGN COVERAGE** | HORSE-RACE emphasis (Patterson 1993 Out of Order): polls + strategy over policy; debates + gaffes amplified |
| **ADVERTISING** | ~\\$11B in the 2024 cycle (AdImpact); broadcast TV's share fell below half for the first time as digital ads grew |
| **DEBATES** | Huge audiences; after the June 27 2024 debate, Biden withdrew (July 21); Trump-Harris Sept 10 2024; vice-presidential debate Oct 1 2024 |
| **ENDORSEMENTS** | Newspaper endorsements matter less than before (in 2024 the Washington Post and Los Angeles Times declined to endorse a presidential candidate); celebrity endorsements draw coverage |
| **ALTERNATIVE MEDIA** | Both 2024 campaigns courted podcast and influencer audiences (Trump: Joe Rogan, Theo Von; Harris: Call Her Daddy, Howard Stern) |
| **MEDIA EFFECTS** | Limited but real (DellaVigna + Kaplan 2007 Fox News effect + Allcott + Gentzkow 2017 fake news) |

## Media × Public Opinion

| Connection | Examples |
|---|---|
| **AGENDA-SETTING** | McCombs + Shaw 1972 Chapel Hill; media tells people what to THINK ABOUT (issue salience) |
| **FRAMING** | Entman 1993; how stories presented affects interpretation; "rioters" vs "protesters"; "tax cut" vs "tax giveaway"; "border crisis" vs "humanitarian crisis" |
| **PRIMING** | Iyengar + Kinder 1987 News That Matters; activates certain considerations when evaluating leaders/issues |
| **AFFECTIVE POLARIZATION** | Iyengar + Sood + Lelkes 2012; out-party feeling thermometers ~50° 1980 → ~20° 2024 |
| **PARTISAN MEDIA** | Stroud 2011 Niche News + Levendusky 2013 partisan media accelerates polarization |
| **HOSTILE MEDIA EFFECT** | Vallone + Ross + Lepper 1985; partisans see same coverage as biased against their side |

## Media × Presidency

Presidents use the **bully pulpit** (Theodore Roosevelt's term) to go directly to the public through national coverage. The televised State of the Union address and other national addresses tell the public which policies the president thinks matter most (EK 2.7.A.1.ii).
      `
    },
    {
      id: 'govmedia4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA CONNECTION to its CASE/EXAMPLE.**`,
      exercise: {
        dropdowns: [
          {
            label: "MEDIA × PUBLIC OPINION — Heavy news coverage leads voters to rank an issue as more important _______:",
            options: ['Podcast circuit: candidates sit for long interviews on popular podcasts and online shows', 'Agenda setting: heavy coverage tells people which issues to think about', 'Invisible primary: early coverage and elite support shape who becomes the frontrunner', 'Investigative journalism: reporters expose weak oversight by a federal agency', 'Bully pulpit: presidents use national addresses to focus attention on their priorities']
          },
          {
            label: "MEDIA × PRESIDENCY — Presidents speak directly to the nation to rally support for their policy priorities _______:",
            options: ['Podcast circuit: candidates sit for long interviews on popular podcasts and online shows', 'Agenda setting: heavy coverage tells people which issues to think about', 'Invisible primary: early coverage and elite support shape who becomes the frontrunner', 'Investigative journalism: reporters expose weak oversight by a federal agency', 'Bully pulpit: presidents use national addresses to focus attention on their priorities']
          }
        ],
        correctAnswers: ['Agenda setting: heavy coverage tells people which issues to think about', 'Bully pulpit: presidents use national addresses to focus attention on their priorities'],
        hint1: 'Agenda-setting (McCombs and Shaw, 1972): in their Chapel Hill study, voters ranked issues as important in line with how much coverage those issues received. The media tell people what to think about, not what to think.',
        hint2: 'Media and the presidency: the State of the Union and the bully pulpit let presidents use national coverage to tell the public which policies matter most (EK 2.7.A.1.ii).'
      }
    },
    {
      id: 'govmedia4-content-2',
      type: 'text' as const,
      content: `
## Media × Political Parties

### Partisan Media Ecosystems

| Outlets with mostly right-leaning audiences | Outlets with mostly left-leaning audiences |
|---|---|
| Fox News | MSNBC |
| Conservative talk radio (~1,500 stations) | Progressive podcasts (e.g., Pod Save America) |
| Sites such as the Daily Wire and Breitbart | Sites such as Vox and The New Republic |

Audiences lean toward one side, though most outlets are independent of the party organizations.

### Candidate Selection
- **INVISIBLE PRIMARY**: early media coverage and elite endorsements shape who becomes a frontrunner (Cohen + Karol + Noel + Zaller 2008 The Party Decides)
- **CHALLENGE TO "THE PARTY DECIDES"**: Trump won the 2016 nomination with little early support from party leaders, helped by heavy earned (free) media coverage
- **MEDIA AS GATEKEEPER**: weaker now that candidates can reach voters directly online

### Hill Committees + Party Press
- **DCCC** (Democratic Congressional Campaign Committee) press operations
- **DSCC** (Democratic Senatorial)
- **NRCC** (National Republican Congressional)
- **NRSC** (National Republican Senatorial)
- All maintain extensive press operations + opposition research + rapid response

## Media × Interest Groups

| Tactic | Examples |
|---|---|
| **PR CAMPAIGNS** | Groups and corporations hire public relations firms for messaging and crisis management |
| **ADVOCACY ADVERTISING** | Issue ads by groups such as the NRA, AARP, Sierra Club, Chamber of Commerce and AFL-CIO |
| **GRASSROOTS MOBILIZATION** | Groups on the left (MoveOn, Indivisible) and right (Tea Party groups, Heritage Action) use media to mobilize members; mass marches such as the Women's March (2017) and March for Our Lives (2018) |
| **RATINGS** | NRA grades + ACU + ADA + LCV + NEA scorecards communicated to members + voters |
| **EXPERT TESTIMONY** | Think tanks (Heritage Foundation, Brookings, AEI) and groups testify before Congress and amplify it through the media |
      `
    },
    {
      id: 'govmedia4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA CONNECTION to its CASE/EXAMPLE.**`,
      exercise: {
        dropdowns: [
          {
            label: "MEDIA × ELECTIONS: in 2024, candidates reached audiences who skip network news through long interviews with popular hosts _______:",
            options: ['Podcast circuit: candidates sit for long interviews on popular podcasts and online shows', 'Agenda setting: heavy coverage tells people which issues to think about', 'Invisible primary: early coverage and elite support shape who becomes the frontrunner', 'Investigative journalism: reporters expose weak oversight by a federal agency', 'Bully pulpit: presidents use national addresses to focus attention on their priorities']
          }
        ],
        correctAnswers: ['Podcast circuit: candidates sit for long interviews on popular podcasts and online shows'],
        hint1: 'In 2024 Trump gave long interviews to podcast hosts such as Joe Rogan and Theo Von, and Harris appeared on shows such as Call Her Daddy, to reach younger audiences who rarely watch network news.'
      }
    },
    {
      id: 'govmedia4-content-3',
      type: 'text' as const,
      content: `
## Media × Bureaucracy

| Connection | Examples |
|---|---|
| **REGULATORY COVERAGE** | Specialized reporters cover agencies such as the SEC, EPA, FDA and FAA |
| **AGENCY OVERSIGHT** | Investigative reporting after the 2018-19 Boeing 737 MAX crashes (Seattle Times and others) exposed the FAA's weak oversight and possible regulatory capture |
| **LEAKS** | Pentagon Papers 1971 (Daniel Ellsberg) + NSA surveillance programs 2013 (Edward Snowden) |
| **WHISTLEBLOWERS** | Whistleblower Protection Act 1989 + 2012 amendments + Inspector General Act 1978; protections remain imperfect |
| **FOIA REQUESTS** | FOIA 1966 + 1974 amendments; a routine reporting tool; hundreds of thousands of requests a year |
| **REGULATORY CAPTURE** | Stigler 1971: agencies can come to serve the industries they regulate (revolving door + industry expertise + information asymmetry) |

## Media × Judiciary

| Connection | Examples |
|---|---|
| **SCOTUS COVERAGE** | No cameras in the courtroom; live audio of oral arguments since 2020; specialist reporters and SCOTUSblog explain rulings |
| **CONFIRMATION BATTLES** | Bork 1987 (rejected 58-42; spawned "to bork") + Thomas 1991 (Anita Hill testimony) + Kavanaugh 2018 (Christine Blasey Ford testimony) + Barrett 2020 (confirmed eight days before a presidential election) + Jackson 2022 (first Black woman on the Court) |
| **LANDMARK CASE COVERAGE** | Brown 1954 + Roe 1973 + Citizens United 2010 + Obergefell 2015 + Bostock 2020 + Dobbs 2022 (draft leaked May 2022) + Trump v. United States 2024 (presidential immunity) |
| **LEGITIMACY DEBATES** | Public approval of the Court fell in the 2020s; 2023 reporting on gifts to justices preceded the Court's first formal code of conduct (Nov 2023); proposals for term limits or a larger Court are debated |

## Modern Cross-Cutting Examples

### January 6, 2021
- **MEDIA × ELECTIONS**: claims of widespread fraud in the 2020 election, rejected by courts and election officials, spread widely online
- **MEDIA × PUBLIC OPINION**: partisan outlets covered and interpreted the events very differently
- **MEDIA × CONGRESS + BUREAUCRACY**: televised House committee hearings + DOJ investigations
- **MEDIA × JUDICIARY**: later prosecutions + Trump v. United States (2024)

### Platform Ownership
- After Elon Musk bought Twitter (Oct 2022, \\$44B; renamed X), it loosened moderation rules, and Musk became a major 2024 campaign donor, raising questions about private control of a major forum for political debate
      `
    },
    {
      id: 'govmedia4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Media role of holding officials accountable by monitoring government and exposing misconduct: the ___ role.",
            answer: 'watchdog',
            acceptableAnswers: ['watchdog', 'Watchdog', 'watch dog', 'watchdog role'],
            hint: 'Investigative journalism such as Watergate reporting is the classic example (EK 5.12.A.1).'
          }
        ]
      }
    },
    {
      id: 'govmedia4-content-4',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: The media act as a link among institutions, not a separate topic. They set the campaign agenda and reward horse-race storylines; they shape public opinion through agenda-setting, framing and priming, and partisan outlets add to affective polarization; they help parties and interest groups mobilize supporters; they serve as a watchdog on agencies through investigative reporting, leaks and FOIA requests; and they shape the Court's public image through coverage of confirmations and landmark rulings. Presidents also use the media directly: the bully pulpit and the State of the Union let them focus national attention on their priorities (EK 2.7.A.1). On an FRQ, connect a media concept to a specific institution and explain the effect.
      `
    },
    {
      id: 'govmedia4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Critics worry that a few corporations owning many local TV stations could:",
            options: [
              "narrow the range of viewpoints viewers hear",
              "end the First Amendment's protection of the press",
              "require stations to air equal time for all candidates",
              "force a ban on talk radio",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.13.A.2: rising demand for media from an ideologically diverse audience has produced debates over MEDIA BIAS and the impact of MEDIA OWNERSHIP — consolidation can push uniform content and viewpoints across many local stations. Ownership changes cannot repeal the First Amendment, do not create equal-time duties, and would not ban talk radio.'
          }
        ]
      }
    },
    {
      id: 'govmedia4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Theodore Roosevelt's term for the president's platform for using the media to set the public agenda (EK 2.7.A.1.ii): the bully ___.",
            answer: 'pulpit',
            acceptableAnswers: ['pulpit', 'Pulpit', 'bully pulpit'],
            hint: 'Presidents use speeches and national addresses to focus attention on their priorities.'
          },
          {
            prompt: "Annual nationally broadcast presidential address to Congress used for agenda setting (EK 2.7.A.1.ii): the State of the ___.",
            answer: 'Union',
            acceptableAnswers: ['Union', 'union', 'State of the Union'],
            hint: 'Required by Article II; now a prime-time media event.'
          }
        ]
      }
    },
    {
      id: 'govmedia4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE how MEDIA + TECHNOLOGY have TRANSFORMED American politics by CONNECTING to (1) ELECTIONS (Trump 2024 podcast circuit), (2) PUBLIC OPINION (affective polarization), (3) PARTIES (party media ecosystems), (4) INTEREST GROUPS (PR + advocacy advertising), (5) BUREAUCRACY (regulatory coverage + leaks), and (6) JUDICIARY (Dobbs leak + confirmation battles + reporting on justices' ethics). Which response BEST CAPTURES the COMPREHENSIVE CONNECTIONS?",
            options: [
              "It ties podcasts to elections, partisan feeds to affective polarization, party media to parties, and leaks and coverage to courts and agencies, each with an example.",
              "It ties media only to elections, arguing that public opinion, parties, interest groups, bureaucracy and courts are untouched by technology or press coverage of any kind.",
              "It claims technology has made institutions more insulated, since podcasts and social media reduce leaks, polarization and partisan media.",
              "It lists the six institutions, from party ecosystems to affective polarization, but never shows how media changed any of them.",
            ],
            correctAnswer: 0,
            explanation: 'The strongest response names a media link for each institution and gives an example: podcasts and debates for elections, partisan feeds for affective polarization, party-aligned media for parties, advocacy advertising for interest groups, leaks and investigative reporting for agencies, and coverage of confirmations and rulings for the courts. The other responses fail the prompt. Limiting media to elections ignores the watchdog and agenda-setting roles in every other institution. Claiming technology insulated institutions gets the evidence backward, since social media spread leaks and partisan content faster. Listing the six institutions without showing how media changed each one describes but does not analyze.'
          }
        ]
      }
    }
  ]
}
