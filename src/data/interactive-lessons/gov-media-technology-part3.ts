export const govMediaTechnologyPart3Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia3-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Cable news polarization (Fox News + MSNBC + CNN parallel universes) |
| Filter bubbles + echo chambers (Pariser 2011 + Sunstein Republic.com 2001) |
| Partisan media exposure patterns (Stroud 2011 Niche News + Levendusky 2013) |
| Social media usage demographics (Pew Research 2024 + age/race/ed/income) |
| Trust in media decline (Gallup 1972-2024; ~30% trust from ~70%; partisan gap massive) |
| Specific case studies of ideologically oriented programming (talk radio, cable hosts, podcasts, satire) |

> 🔑 Key idea: This part shows the patterns that more media choice has produced. Cable news split into outlets with distinct audiences (Fox News on the right, MSNBC on the left, CNN nearer the center), so partisans can live in parallel information worlds. FILTER BUBBLES (Pariser, 2011) arise when algorithmic personalization isolates users in customized information environments; ECHO CHAMBERS (Sunstein) arise when people choose agreeable sources themselves. Research by Stroud and Levendusky links partisan media to higher participation but also to stronger dislike of the other party. Social media use differs sharply by age (Pew, 2024): young adults lean on Instagram, TikTok and Snapchat, while older adults favor Facebook. Trust in the mass media fell from about 72% in 1976 to about 31% in 2024 (Gallup), with a wide gap between Democrats and Republicans. Short case studies show ideologically oriented programming at work.
      `
    },
    {
      id: 'govmedia3-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: filter bubbles and echo chambers**`,
      exercise: {
        questions: [
          {
            question: "Without the user choosing it, an app's algorithm personalizes a news feed so the user sees mostly content that matches what they already engage with. Which concept from the overview describes this?",
            options: [
                "An echo chamber",
                "Media agenda-setting",
                "Horse-race coverage",
                "A filter bubble"
            ],
            correctAnswer: 3,
            explanation: "The overview defines FILTER BUBBLES (Pariser 2011) as algorithmic personalization that isolates users in customized information environments. An echo chamber (Sunstein) stresses people's own selective exposure to agreeable information, agenda-setting is media shaping which issues seem important, and horse-race coverage treats elections as poll contests."
          }
        ]
      }
    },
    {
      id: 'govmedia3-content',
      type: 'text' as const,
      content: `
## Cable News Polarization

| Network | Founded | Audience (2024) | Lean |
|---|---|---|---|
| **CNN** | 1980 (Ted Turner) | ~700K primetime 2024 (down from peak) | Center |
| **Fox News** | 1996 (Murdoch + Roger Ailes) | ~2.4M primetime 2024 (#1 cable) | Right-leaning opinion lineup |
| **MSNBC** | 1996 (NBC + Microsoft) | ~1.2M primetime (2024) | Left-leaning opinion lineup |
| **NewsNation** | 2020 | ~150K primetime | Center |
| **Newsmax** | 2014 | ~250K | Right |
| **OAN** | 2013 | ~50K | Right |

**PARALLEL POLITICAL UNIVERSES** — Fox + MSNBC viewers see different stories + framings + facts; **Pew 2014** found <8% of regular Fox or MSNBC viewers regularly watch the other; **Stroud 2011** documented partisan selective exposure; **Levendusky 2013** showed partisan media accelerates AFFECTIVE POLARIZATION.

## Filter Bubbles + Echo Chambers

### Filter Bubbles (Pariser 2011)

**Eli Pariser** "The Filter Bubble: What the Internet Is Hiding from You" (2011) — coined term FILTER BUBBLE; ALGORITHMIC PERSONALIZATION (Google search + Facebook News Feed + YouTube recommendations + Twitter timeline + Amazon recommendations + Netflix) ISOLATES USERS in CUSTOMIZED INFORMATION ENVIRONMENTS based on past behavior + clicks + likes + searches; UNIVERSAL EXPERIMENT — search "BP" during oil spill yielded different results for liberals vs conservatives; CONCERNED about EROSION OF SHARED REALITY + DEMOCRATIC DELIBERATION.

### Echo Chambers (Sunstein 2001)

**Cass Sunstein** "Republic.com" (2001) + revised "#Republic" (2017) — argued INTERNET enables ECHO CHAMBERS where people SELECTIVELY EXPOSE themselves to IDEOLOGICALLY CONGRUENT information + AMPLIFIES POLARIZATION through GROUP POLARIZATION dynamics (groups of like-minded individuals become MORE EXTREME after deliberation; established by Stoner 1961 + Myers + Lamm 1976).

### Modern Research

| Study | Finding |
|---|---|
| **Sunstein 2017 #Republic** | Echo chambers + group polarization on social media |
| **Bakshy + Messing + Adamic 2015** | Facebook study; user choice + algorithm both contribute to filter bubbles; users self-select more than algorithm |
| **Boxell + Gentzkow + Shapiro 2017** | Polarization GREATEST among demographics LEAST LIKELY to use internet (older Americans); challenges pure filter bubble thesis |
| **Allcott + Gentzkow 2017** | "Social Media and Fake News in the 2016 Election"; Pro-Trump fake news shared 30M times + Pro-Hillary 8M; but most exposure on Facebook + likely small effect on outcome |
      `
    },
    {
      id: 'govmedia3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Programming aimed at audiences with a particular political leaning, which the CED says affects democratic debate (EK 5.13.A.3.ii): ideologically ___ programming.",
            answer: 'oriented',
            acceptableAnswers: ['oriented', 'Oriented', 'ideologically oriented'],
            hint: 'Prime-time cable opinion shows and many podcasts are examples.'
          }
        ]
      }
    },
    {
      id: 'govmedia3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the CED factor that affects democratic debate (EK 5.13.A.3).**`,
      exercise: {
        dropdowns: [
          {
            label: "Prime-time cable opinion shows aimed at partisan audiences: ___",
            options: ['Ideologically oriented programming', 'Technologies that reinforce existing beliefs', 'Uncertainty over the credibility of news sources', 'Increased media choices', 'Agenda setting']
          },
          {
            label: "Social media feeds that keep showing users posts like the ones they already liked: ___",
            options: ['Ideologically oriented programming', 'Technologies that reinforce existing beliefs', 'Uncertainty over the credibility of news sources', 'Increased media choices', 'Agenda setting']
          },
          {
            label: "Viral fake stories and doctored videos that leave readers unsure what is true: ___",
            options: ['Ideologically oriented programming', 'Technologies that reinforce existing beliefs', 'Uncertainty over the credibility of news sources', 'Increased media choices', 'Agenda setting']
          }
        ],
        correctAnswers: ['Ideologically oriented programming', 'Technologies that reinforce existing beliefs', 'Uncertainty over the credibility of news sources'],
        hint1: 'EK 5.13.A.3.ii — programming built for one ideological audience.',
        hint2: 'EK 5.13.A.3.iii — consumer-driven outlets and algorithms that reinforce beliefs.',
        hint3: 'EK 5.13.A.3.iv — doubt about which sources and information can be trusted.'
      }
    },
    {
      id: 'govmedia3-content-2',
      type: 'text' as const,
      content: `
## Partisan Media Exposure Patterns

| Study | Finding |
|---|---|
| **Stroud 2011 Niche News** | Partisan selective exposure INCREASES political participation BUT increases polarization; chooses partisan media when available |
| **Levendusky 2013 How Partisan Media Polarize America** | Partisan media accelerates AFFECTIVE POLARIZATION (Iyengar 2012); even SHORT exposure increases partisan animus |
| **Iyengar + Hahn 2009** | "Red Media, Blue Media"; partisans choose ideologically congruent news sources; less likely to consume balanced sources |
| **Sides + Tausanovitch + Vavreck 2022 The Bitter End** | 2020 election analysis; affective polarization + media role |

## Social Media Usage Demographics (Pew Research 2024)

| Platform | All Adults | 18-29 | 50+ |
|---|---|---|---|
| **YouTube** | ~83% | ~93% | ~70% |
| **Facebook** | ~68% | ~67% | ~70% |
| **Instagram** | ~47% | ~78% | ~25% |
| **TikTok** | ~33% | ~62% | ~14% |
| **WhatsApp** | ~29% | — | — |
| **Snapchat** | ~27% | ~65% | ~5% |
| **Twitter/X** | ~22% | ~42% | ~10% |
| **Reddit** | ~22% | ~44% | ~7% |
| **LinkedIn** | ~30% | ~32% | ~24% |

**EDUCATION + INCOME** — Higher SES use MORE platforms; LinkedIn especially skews higher SES; **RACE** — Black + Hispanic adults use Instagram + TikTok + WhatsApp at higher rates than White adults; **GENDER** — Women slightly more on Facebook + Instagram + Pinterest; men more on Reddit + YouTube + X.

## Trust in Media Decline

**Gallup tracking 1972-2024** — Trust in mass media (newspapers + TV + radio):

| Year | All | Democrats | Independents | Republicans |
|---|---|---|---|---|
| **1976** | ~72% | — | — | — |
| **2015** | ~40% | ~55% | — | ~32% |
| **2016** | ~32% | ~51% | ~30% | ~14% |
| **2024** | ~31% | ~54% | ~27% | ~12% |

**PARTISAN GAP**: in 2024 about 54% of Democrats but only about 12% of Republicans trusted the mass media. Republican trust fell sharply after 2015 (32% in 2015, 14% in 2016). Low trust feeds demand for alternative outlets and leaves fewer facts that both sides accept.
      `
    },
    {
      id: 'govmedia3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Type of online news site accused of slanting coverage toward one party, a focus of debates over media bias (EK 5.13.A.2): ___ news sites.",
            answer: 'partisan',
            acceptableAnswers: ['partisan', 'Partisan', 'partisan news'],
            hint: 'Debates over bias and ownership grew as ideologically diverse audiences demanded more outlets.'
          }
        ]
      }
    },
    {
      id: 'govmedia3-content-3',
      type: 'text' as const,
      content: `
## Specific Case Studies: Ideologically Oriented Programming

| Example | What it shows |
|---|---|
| **Rush Limbaugh** (national talk radio, 1988-2021) | After the Fairness Doctrine ended in 1987, conservative talk radio built a national audience (about 15 million weekly listeners at its peak) |
| **Prime-time cable hosts** (e.g., Sean Hannity on Fox News, Rachel Maddow on MSNBC) | Opinion shows aimed at one side's audience draw cable news's largest ratings |
| **The Joe Rogan Experience** (2009-) | Long-form podcasts reach audiences who skip traditional news; in 2024 candidates of both parties gave long podcast interviews (Trump and Vance on Rogan's show; Harris on Call Her Daddy) |
| **Tucker Carlson** | After leaving Fox News in 2023 he moved to X and his own subscription network, showing how hosts can now bypass traditional outlets |
| **Stephen Colbert** (The Colbert Report, The Late Show) | Political satire and late-night comedy are a news source for many younger viewers |
      `
    },
    {
      id: 'govmedia3-content-4',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: More choice has fragmented the audience. Cable, talk radio, podcasts and personalized feeds let people pick sources that match their views, through their own selective exposure (echo chambers) and through algorithms (filter bubbles). Research suggests the effect is real but limited: users' own choices matter more than algorithms, and polarization has grown fastest among older Americans, who use the internet least. Partisan media raise participation and also deepen dislike of the other side. Trust in the mass media has fallen to about 31% (Gallup, 2024), with Republicans far less trusting than Democrats, which feeds demand for alternative outlets and leaves fewer shared facts. These are the CED's factors that affect democratic debate: increased choices, ideologically oriented programming, belief-reinforcing technology and uncertain credibility (EK 5.13.A.3).
      `
    },
    {
      id: 'govmedia3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "A news app keeps showing a user more stories that match the political views of articles she has already clicked. According to the CED, what is the likely effect on democratic debate?",
            options: [
              "It reinforces her existing beliefs",
              "It exposes her to a wider range of viewpoints than before",
              "It makes her more trusting of all news sources equally",
              "It ends partisan media by replacing editors with algorithms",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.13.A.3.iii: consumer-driven media outlets and emerging technologies that REINFORCE EXISTING BELIEFS affect the nature of democratic debate and the level of political knowledge. Personalized feeds (often called filter bubbles) narrow rather than widen exposure, tend to deepen distrust of outlets on the other side, and amplify rather than end partisan content.'
          }
        ]
      }
    },
    {
      id: 'govmedia3-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "GALLUP TRUST in MASS MEDIA among REPUBLICANS in 2024 (approximate percentage):",
            answer: "12",
            acceptableAnswers: ["12", "12%", "~12%", "~12", "10-15", "10-15%"],
            hint: "About 12%. In Gallup's 2024 survey, 12% of Republicans, 27% of independents and 54% of Democrats trusted the mass media a great deal or a fair amount (31% of all adults). Republican trust had been 32% in 2015, one of the steepest partisan shifts in the series."
          }
        ]
      }
    },
    {
      id: 'govmedia3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the COLLAPSE in REPUBLICAN TRUST in MAINSTREAM MEDIA from 32% (2015) to 12% (2024, Gallup) and CONNECT it to (1) RISE of ALTERNATIVE MEDIA (Fox News + talk radio + podcasts + Truth Social), (2) AFFECTIVE POLARIZATION (Iyengar 2012), and (3) DEMOCRATIC IMPLICATIONS (declining shared facts). Which response BEST CAPTURES the COMPREHENSIVE ANALYSIS?",
            options: [
              "It links falling Republican trust to elite attacks on the press and partisan alternative media, then to affective polarization and the loss of shared facts that democracy needs.",
              "It links falling Republican trust to a decline in newspaper prices, then argues polarization has led both parties to trust the same outlets and share more facts.",
              "It claims Republican trust in mainstream media rose after 1997, since Fox News and talk radio moved conservatives from alternative media toward network news.",
              "It cites the Gallup trend numbers but never explains causes, links to affective polarization, or consequences for democratic debate.",
            ],
            correctAnswer: 0,
            explanation: 'The strongest response explains causes, links them to polarization and states the democratic consequence. Gallup found Republican trust fell from 32% (2015) to 12% (2024). Likely causes include repeated attacks on the press by political leaders, conservative alternatives (Fox News, talk radio, podcasts, newer platforms) and selective exposure that confirms distrust. Partisan media deepen affective polarization (dislike of the other party), and when the two sides trust different sources they share fewer facts, which weakens deliberation and acceptance of results. The other responses fail: newspaper prices do not explain the trend, polarization pushed partisans toward different outlets, Republican trust fell rather than rose, and citing numbers without causes or consequences does not analyze.'
          }
        ]
      }
    }
  ]
}
