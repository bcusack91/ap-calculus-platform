export const govMediaTechnologyPart1Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia1-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 1 of 7 — Core Concepts**

---

| Section |
|---|
| Functions of mass media (Lasswell 1948 surveillance + correlation + transmission + entertainment + Wright 1959 mobilization) |
| Types of media (print + broadcast + cable + digital + social media + podcasts) |
| Media as 4th estate (Burke 1787 + Carlyle 1841) + watchdog function |
| Media bias frameworks (gatekeeping White 1950 + framing Entman 1993 + agenda-setting McCombs + Shaw 1972 + priming Iyengar + Kinder 1987) |
| 1st Amendment press freedoms (NYT v. Sullivan 1964 actual malice + Pentagon Papers 1971 + Branzburg v. Hayes 1972) |
| Section 230 of CDA 1996 + platform immunity + ongoing reform debates |

> 🔑 Key idea: The media are a LINKAGE INSTITUTION: they connect citizens to government by informing, interpreting and mobilizing. Lasswell (1948) named three functions of mass communication (surveillance, correlation and transmission of culture), and later scholars added entertainment and mobilization. Americans now get news from print, broadcast, cable, digital sites, social media and podcasts. As the FOURTH ESTATE, the press acts as a WATCHDOG: investigative journalism (as in Watergate) exposes wrongdoing. Four ideas explain media influence: GATEKEEPING (White, 1950: editors decide what becomes news), AGENDA-SETTING (coverage shapes which issues people think about), FRAMING (how a story is presented shapes how it is understood) and PRIMING (coverage activates the considerations people use to judge leaders). The First Amendment protects the press: public officials must prove actual malice to win libel suits, and prior restraint faces a heavy presumption against it. Section 230 shows how new technology raises new regulation questions.
      `
    },
    {
      id: 'govmedia1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: media bias frameworks**`,
      exercise: {
        questions: [
          {
            question: "A newspaper editor decides which of the day's many stories will run and which will be dropped. Which concept from the overview describes this power?",
            options: [
                "Framing",
                "Priming",
                "Gatekeeping",
                "Prior restraint"
            ],
            correctAnswer: 2,
            explanation: "In the overview, GATEKEEPING (David Manning White 1950) means editors decide what becomes news. Framing concerns how a story is presented, priming activates the considerations people use to judge leaders, and prior restraint is government blocking publication in advance, not an editor's choice."
          }
        ]
      }
    },
    {
      id: 'govmedia1-content',
      type: 'text' as const,
      content: `
## Functions of Mass Media

Harold **LASSWELL** (1948) identified **3 functions**; **WRIGHT** (1959) added entertainment, and later scholars added mobilization:

| Function | Description |
|---|---|
| **SURVEILLANCE** | News about world; "watchman of horizon" |
| **CORRELATION** | Interpretation + commentary linking events |
| **TRANSMISSION** | Cultural socialization across generations |
| **ENTERTAINMENT** | (Wright 1959) escapism + leisure |
| **MOBILIZATION** | Promoting collective action (campaigns + movements) |

## Types of Media

| Type | Examples + Reach |
|---|---|
| **PRINT** | Newspapers (NYT + WaPo + WSJ + USA Today) + magazines (Time + Newsweek + Atlantic + New Yorker + National Review) — DECLINING by roughly half since 2010 (~21M weekday circulation 2022, Pew) |
| **BROADCAST TV** | ABC + CBS + NBC + PBS — DECLINING evening news ~20M (down from ~50M 1970s) |
| **CABLE TV** | Fox News (1996) + MSNBC (1996) + CNN (1980) — Fox ~2.4M primetime + MSNBC ~1.2M + CNN ~700K (2024) |
| **TALK RADIO** | ~1,500 stations; hosts such as Rush Limbaugh (1988-2021) and Sean Hannity; mostly conservative |
| **DIGITAL NEWS** | Politico (2007) + Axios (2017) + The Hill + Bloomberg + Reuters + AP + Substack newsletters |
| **SOCIAL MEDIA** | Facebook (2004) + Twitter, now X (2006; bought by Elon Musk in 2022) + YouTube (2005) + Instagram (2010) + TikTok (2016; owned by ByteDance); Facebook and YouTube each had well over 2 billion users worldwide as of 2024 |
| **PODCASTS** | The Joe Rogan Experience (2009) + Pod Save America + The Daily; in 2024 both major presidential candidates courted podcast audiences |

## Media as 4th Estate + Watchdog

Term **4TH ESTATE** attributed to **Edmund Burke** (1787) referring to PRESS as 4th branch beyond clergy + nobility + commons; **Thomas Carlyle** (1841) popularized:

> "Burke said there were Three Estates in Parliament; but, in the Reporters' Gallery yonder, there sat a Fourth Estate more important far than they all."

**WATCHDOG function** — press as crucial check on government:
- **WATERGATE** (1972-1974) — Bob Woodward + Carl Bernstein Washington Post + "Deep Throat" Mark Felt FBI + brought down Nixon
- **PENTAGON PAPERS** (1971) — Daniel Ellsberg leaked + NYT + WaPo published + SCOTUS upheld
- **SPOTLIGHT** (2002) — Boston Globe Catholic Church abuse exposé + 2015 Oscar-winning film
- **NSA REVELATIONS** (2013) — Edward Snowden + Glenn Greenwald + Laura Poitras + Barton Gellman + Pulitzer 2014
- **PANAMA PAPERS** (2016) — ICIJ international investigation tax havens
      `
    },
    {
      id: 'govmedia1-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Reporting that digs out hidden government wrongdoing, as the Washington Post did with Watergate (EK 5.12.A.1): ___ journalism.",
            answer: 'investigative',
            acceptableAnswers: ['investigative', 'Investigative', 'investigative journalism', 'investigative reporting'],
            hint: 'It is one way the media act as a watchdog on government.'
          }
        ]
      }
    },
    {
      id: 'govmedia1-content-2',
      type: 'text' as const,
      content: `
## Media Bias Frameworks

| Framework | Theorist + Key Insight |
|---|---|
| **GATEKEEPING** | David Manning White (1950) — editors decide what becomes news; case study Mr. Gates wire editor accepting/rejecting stories |
| **AGENDA-SETTING** | Maxwell McCombs + Donald Shaw (1972) Chapel Hill study — media tells people what to THINK ABOUT (issue salience), not necessarily WHAT to think |
| **FRAMING** | Robert Entman (1993) — how stories presented; framing means selecting some parts of a story and giving them more prominence |
| **PRIMING** | Iyengar + Kinder (1987) News That Matters — media coverage activates certain considerations when evaluating leaders/issues |
| **HORSE RACE COVERAGE** | Patterson 1993 Out of Order — campaign coverage focuses on polls + strategy not policy; ~70% of campaign coverage |
| **HOSTILE MEDIA EFFECT** | Vallone + Ross + Lepper 1985 — partisans on both sides perceive same coverage as biased against their side |

## 1st Amendment Press Freedoms

| Case | Year | Holding |
|---|---|---|
| **NEAR v. MINNESOTA** | 1931 | Prior restraint unconstitutional except in extreme cases (military secrets + obscenity + incitement) |
| **NYT v. SULLIVAN** | 1964 | "ACTUAL MALICE" standard for public officials (knowledge of falsity or reckless disregard for truth); revolutionized libel law; landmark 1st Amendment victory |
| **NYT v. US (PENTAGON PAPERS)** | 1971 | Heavy presumption against prior restraint; government failed to meet burden; upheld publication |
| **BRANZBURG v. HAYES** | 1972 | NO constitutional reporter privilege to refuse grand jury testimony; states can create privilege by statute (most have) |
| **HAZELWOOD v. KUHLMEIER** | 1988 | School-sponsored student press has limited 1st Amendment protection; school can censor school-sponsored speech for legitimate pedagogical purposes |
| **CITIZENS UNITED v. FEC** | 2010 | Corporate (including media corporation) 1st Amendment speech rights for independent political expenditures |
      `
    },
    {
      id: 'govmedia1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "A week of nonstop coverage of a border crisis leads many voters to tell pollsters that immigration is the nation's most important problem, though their views on immigration policy do not change. This illustrates:",
            options: [
              "Agenda setting, shaping the issues people think about",
              "Horse-race coverage, turning the campaign into a popularity contest",
              "Prior restraint, blocking stories before they are published",
              "Political socialization, forming lifelong values in childhood",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.12.A.1: AGENDA SETTING occurs when the media influence which issues citizens consider important — the media tell people what to think ABOUT rather than what to think, so salience rises while opinions stay the same. Horse-race coverage (EK 5.12.A.2) focuses on who is ahead in polls; prior restraint is government blocking publication (EK 3.4.A.1); political socialization is the lifelong development of political values (EK 4.2.A.1).'
          }
        ]
      }
    },
    {
      id: 'govmedia1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Written defamation, which the First Amendment does not protect (EK 3.3.A.2.iii).",
            answer: 'libel',
            acceptableAnswers: ['libel', 'Libel'],
            hint: 'Spoken defamation is slander; public officials must show actual malice to win such suits.'
          },
          {
            prompt: "Government action blocking publication in advance, against which New York Times Co. v. United States (1971) set a heavy presumption: prior ___.",
            answer: 'restraint',
            acceptableAnswers: ['restraint', 'Restraint', 'prior restraint'],
            hint: 'EK 3.4.A.1 — even national-security claims did not justify stopping the Pentagon Papers.'
          }
        ]
      }
    },
    {
      id: 'govmedia1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA THEORY to its INSIGHT.**`,
      exercise: {
        dropdowns: [
          {
            label: "GATEKEEPING (David Manning White 1950) — _______:",
            options: ['Editors decide which stories become news and which are dropped', 'Coverage shapes which issues people think about, not what they think', 'The way a story is presented shapes how audiences interpret it', 'Coverage activates the considerations people use to judge leaders', 'Coverage focuses on polls and strategy rather than on policy', 'Partisans on both sides see the same coverage as biased against them']
          },
          {
            label: "AGENDA-SETTING (McCombs + Shaw 1972) — _______:",
            options: ['Editors decide which stories become news and which are dropped', 'Coverage shapes which issues people think about, not what they think', 'The way a story is presented shapes how audiences interpret it', 'Coverage activates the considerations people use to judge leaders', 'Coverage focuses on polls and strategy rather than on policy', 'Partisans on both sides see the same coverage as biased against them']
          },
          {
            label: "FRAMING (Entman 1993) — _______:",
            options: ['Editors decide which stories become news and which are dropped', 'Coverage shapes which issues people think about, not what they think', 'The way a story is presented shapes how audiences interpret it', 'Coverage activates the considerations people use to judge leaders', 'Coverage focuses on polls and strategy rather than on policy', 'Partisans on both sides see the same coverage as biased against them']
          }
        ],
        correctAnswers: ['Editors decide which stories become news and which are dropped', 'Coverage shapes which issues people think about, not what they think', 'The way a story is presented shapes how audiences interpret it'],
        hint1: 'Gatekeeping: in White\'s 1950 \'Mr. Gates\' study, a wire editor chose which stories ran and which were dropped. Today editors share that gatekeeping role with platform algorithms.',
        hint2: 'Agenda-setting: McCombs and Shaw compared the issues the media emphasized in the 1968 campaign with the issues voters called important and found a close match. The media tell people what to think about, not what to think.',
        hint3: 'Framing: Entman (1993) described framing as selecting and highlighting some parts of a story so the audience sees the problem, its cause and its solution a certain way, as in \'protesters\' versus \'rioters\'.'
      }
    },
    {
      id: 'govmedia1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks how *New York Times Co. v. United States* (1971) supports the media's role as a watchdog on government. Which response is strongest?",
            options: [
              "The Court refused to stop publication of the Pentagon Papers, so the heavy presumption against prior restraint lets the press expose government secrets even when national security is claimed.",
              "The Court let the government block the Pentagon Papers, showing that national security claims always override the press's role as a watchdog on government officials.",
              "The Court held newspapers liable for any error about public officials, making reporters cautious about criticizing the government.",
              "The Court ruled that broadcasters must present balanced views, which turned the press into a neutral recorder rather than a watchdog.",
            ],
            correctAnswer: 0,
            explanation: 'NYT v. US (1971) is a required case: the Nixon administration sought to stop the New York Times and Washington Post from publishing the classified Pentagon Papers, and the Court refused because the government had not overcome the HEAVY PRESUMPTION AGAINST PRIOR RESTRAINT, even in a national-security case (EK 3.4.A.1). That protection is what lets investigative journalism expose government wrongdoing (EK 5.12.A.1). The Court did not side with the government, did not impose liability for any error (public officials must show actual malice in libel suits), and the case had nothing to do with broadcast balance rules.'
          }
        ]
      }
    },
    {
      id: 'govmedia1-content-3',
      type: 'text' as const,
      content: `
## Regulating Online Platforms: Section 230 (brief example)

**Section 230** of the Communications Decency Act (1996) generally shields online platforms from liability for content their users post and lets them moderate content without losing that protection. Debates over changing it illustrate a CED theme: emerging technologies raise new questions about media regulation, credibility and free expression (EK 5.13.A.3). Know the idea, not the bill or case names.

> 🔑 Key takeaway: The media shape politics less by telling people what to think than by deciding what they see and how it is presented. Gatekeeping, agenda-setting, framing and priming are the tools to name on the exam, and horse-race coverage shows how reporting on polls can crowd out policy. The audience has shifted from print and network news toward cable, social media and podcasts, which gives citizens more choice but fewer shared sources. The press's watchdog role depends on strong First Amendment protection: NYT v. Sullivan (1964) set the actual-malice standard for libel of public officials, and NYT v. United States (1971), a required case, made prior restraint very hard to justify. Section 230 is a brief example of the debate over regulating online platforms.
      `
    }
  ]
}
