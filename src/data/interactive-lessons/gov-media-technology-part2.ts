export const govMediaTechnologyPart2Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia2-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 2 of 7 — Key Processes**

---

| Section |
|---|
| Newsgathering process (beats + sources + editorial process + 24-hour news cycle) |
| Campaign coverage (horse race + gaffe + scandal + debate coverage + advertising) |
| Investigative journalism (Watergate model + ICIJ + ProPublica + nonprofit news) |
| Social media campaigning (Obama 2008 first social campaign + Trump Twitter 2016 + virtual campaigning 2020 + podcast campaigning 2024) |
| Algorithm + content moderation (Facebook News Feed + Twitter/X For You + YouTube recommendation + TikTok For You Page) |
| Misinformation + disinformation (Russia 2016 + COVID 2020 + 2024 election integrity) |

> 🔑 Key idea: This part follows how news is made and how campaigns use it. Reporters work BEATS and rely on officials, experts, leaked documents and FOIA requests, while editors and fact-checkers decide what runs; the 24-hour news cycle, begun by CNN in 1980, adds pressure for constant content. CAMPAIGN COVERAGE leans toward the HORSE RACE (Patterson, 1993: polls and strategy more than policy), along with gaffes, scandals and debates. INVESTIGATIVE JOURNALISM follows the Watergate model of multiple sources and documents, and nonprofit newsrooms now do much of it. Campaigns moved from Obama's 2008 social media organizing to Trump's 2016 use of Twitter and earned media to the podcast and influencer outreach of both 2024 campaigns. ALGORITHMS decide what users see, and MISINFORMATION, such as Russia's 2016 influence operation and AI deepfakes, makes credibility harder to judge.
      `
    },
    {
      id: 'govmedia2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: campaign coverage**`,
      exercise: {
        questions: [
          {
            question: "A study finds that most campaign stories report who is ahead in the polls and how each campaign plans to win, rather than what the candidates propose. Which pattern of campaign coverage does this illustrate?",
            options: [
                "Horse-race coverage",
                "Gaffe coverage",
                "Scandal coverage",
                "Investigative coverage"
            ],
            correctAnswer: 0,
            explanation: "The overview says campaign coverage leans toward the HORSE RACE (Patterson 1993: polls and strategy more than policy). Gaffe and scandal coverage center on candidates' mistakes and misconduct, and investigative journalism digs out hidden wrongdoing, as in Watergate."
          }
        ]
      }
    },
    {
      id: 'govmedia2-content',
      type: 'text' as const,
      content: `
## Newsgathering Process

| Element | Details |
|---|---|
| **BEATS** | Reporters assigned ongoing coverage areas — Capitol Hill + White House + Pentagon + State Dept + courts + state houses + city hall + business + sports + technology |
| **SOURCES** | (1) OFFICIALS (named on-record + background + off-record); (2) EXPERTS (academics + think tanks + practitioners); (3) LEAKS (anonymous insiders); (4) WHISTLEBLOWERS (Snowden 2013 + Reality Winner 2017 + Daniel Hale 2019); (5) DOCUMENTS (court filings + FOIA + whistleblower-provided); (6) FOIA (Freedom of Information Act 1966 + 1974 amendments) |
| **EDITORIAL PROCESS** | Reporter writes → editor reviews + revises → fact-checker verifies → legal review (libel + privacy) → copy editor → publication |
| **24-HOUR NEWS CYCLE** | CNN (1980) created 24-hour news; Fox + MSNBC followed 1996; PRESSURE for constant content + breaking news + speculation; declining accuracy + verification |

## Campaign Coverage

| Type | Description |
|---|---|
| **HORSE RACE** | ~70% campaign coverage focuses on POLLS + STRATEGY + WHO'S WINNING (Patterson 1993 Out of Order); only ~10-15% substantive policy |
| **GAFFE** | Mistakes replayed for days, e.g., Romney's "47%" remark (2012), Obama's "you didn't build that" (2012), Clinton's "deplorables" remark (2016) |
| **SCANDAL** | Investigations and legal cases can dominate coverage, e.g., the 2016 inquiry into Clinton's email server and the 2023-24 criminal cases against Trump |
| **DEBATE COVERAGE** | Debates draw huge audiences and shape the storyline; after the June 27 2024 debate, concerns about Biden's performance led him to withdraw (July 21) and Harris became the nominee |
| **ADVERTISING** | ~\\$11B 2024 cycle (AdImpact); TV declining; broadcast TV fell below half of ad spending for first time 2024; Meta + Google + YouTube dominant |
      `
    },
    {
      id: 'govmedia2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Media coverage that reports mainly which candidate is ahead in the latest polls, rather than candidates' qualifications and platforms, is called:",
            options: [
              "Horse-race journalism, focused on poll standings",
              "Agenda setting, deciding which issues the public considers important",
              "Investigative journalism, uncovering government wrongdoing",
              "Gatekeeping, choosing stories",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.12.A.2: the media\'s use of polling results can turn elections into "HORSE RACES" based more on popularity than on the qualifications and platforms of candidates. Agenda setting (EK 5.12.A.1) concerns which issues seem important; investigative journalism uncovers wrongdoing; gatekeeping is editors deciding which stories run at all.'
          }
        ]
      }
    },
    {
      id: 'govmedia2-content-2',
      type: 'text' as const,
      content: `
## Investigative Journalism

### Watergate Model

**WATERGATE** (1972-74) — Bob Woodward + Carl Bernstein Washington Post + "Deep Throat" Mark Felt FBI Associate Director (revealed 2005); model: (1) MULTIPLE SOURCES; (2) DOCUMENT EVIDENCE; (3) EXTENSIVE TIMELINE; (4) FOLLOW THE MONEY; brought down Nixon (resigned Aug 1974).

### Modern Investigative Outlets

| Outlet | Founded + Notable Work |
|---|---|
| **ProPublica** | Founded 2007; nonprofit; several Pulitzer Prizes; e.g., 2023 reporting on gifts to Supreme Court justices + Dollars for Docs |
| **ICIJ** | International Consortium of Investigative Journalists; Panama Papers 2016 + Pandora Papers 2021 + Paradise Papers 2017 |
| **The Marshall Project** | Founded 2014; criminal justice focused; Pulitzer 2016 |
| **Bellingcat** | Founded 2014 Eliot Higgins; open-source intelligence; MH17 investigation + Russia + Syria |
| **Texas Tribune** | Founded 2009; nonprofit state news; ~\\$10M budget |
| **Spotlight PA + CalMatters** | State investigative nonprofit news |
| **Reveal** | Center for Investigative Reporting; podcast + radio |

### Mainstream Media Investigations

- **NYT**: Pentagon Papers (1971)
- **WaPo**: Watergate (Woodward + Bernstein) + coverage of journalist Jamal Khashoggi's murder (2018)
- **Boston Globe Spotlight** — 2002 Catholic Church abuse exposé (2015 Spotlight film Oscar)

## Social Media Campaigning Evolution

| Election | Innovation + Impact |
|---|---|
| **OBAMA 2008** | First major SOCIAL MEDIA campaign — Facebook + MyBO.com + email lists ~13M + grassroots digital organizing + Chris Hughes (Facebook co-founder) digital director |
| **OBAMA 2012** | DATA-DRIVEN microtargeting — Project Narwhal + Optimizer + 1.0M-person field organization |
| **TRUMP 2016** | TWITTER used to drive news coverage + EARNED (free) MEDIA far beyond paid ads + Cambridge Analytica data controversy; Russia's Internet Research Agency ran a separate influence operation |
| **BIDEN 2020** | Mostly virtual campaign during COVID-19; digital ads + influencer outreach |
| **TRUMP 2024** | PODCAST + INFLUENCER outreach (long interviews with hosts such as Joe Rogan and Theo Von) + Truth Social + support from X owner Elon Musk, who funded a super PAC |
| **HARRIS 2024** | TikTok + meme-driven content + celebrity endorsements (Beyoncé, Taylor Swift) + podcast interviews (Call Her Daddy) + heavy TV advertising |
      `
    },
    {
      id: 'govmedia2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each MODERN CAMPAIGN INNOVATION to its ELECTION.**`,
      exercise: {
        dropdowns: [
          {
            label: "First major SOCIAL MEDIA campaign: Facebook, an email list of about 13 million and online volunteer organizing _______:",
            options: ['Obama 2008', 'Obama 2012', 'Trump 2016', 'Biden 2020', 'Trump 2024', 'Harris 2024']
          },
          {
            label: "Twitter used to drive news coverage, record EARNED (free) MEDIA and the Cambridge Analytica data controversy _______:",
            options: ['Obama 2008', 'Obama 2012', 'Trump 2016', 'Biden 2020', 'Trump 2024', 'Harris 2024']
          },
          {
            label: "PODCAST outreach, including a three-hour Joe Rogan interview, plus an endorsement and super PAC funding from Elon Musk _______:",
            options: ['Obama 2008', 'Obama 2012', 'Trump 2016', 'Biden 2020', 'Trump 2024', 'Harris 2024']
          }
        ],
        correctAnswers: ['Obama 2008', 'Trump 2016', 'Trump 2024'],
        hint1: 'Obama\'s 2008 campaign was the first to organize supporters at scale through Facebook, its own social site (MyBO) and an email list of about 13 million, and it raised record sums online. His 2012 campaign added data-driven microtargeting.',
        hint2: 'Trump\'s 2016 campaign used Twitter to drive news coverage, earning far more free (earned) media than paid advertising could buy. Its digital operation also drew scrutiny over Cambridge Analytica\'s use of improperly obtained Facebook data.',
        hint3: 'In 2024 Trump gave long interviews on podcasts such as The Joe Rogan Experience to reach audiences who skip traditional news, and X owner Elon Musk endorsed him and funded a super PAC. Harris also used podcasts and influencers.'
      }
    },
    {
      id: 'govmedia2-content-3',
      type: 'text' as const,
      content: `
## Algorithm + Content Moderation

| Platform | Algorithm + Moderation |
|---|---|
| **FACEBOOK** | News Feed algorithm prioritizes engagement; ~3B users; META Oversight Board (2020) for major content decisions; suspended Trump after Jan 6 2021 (lifted 2023) |
| **TWITTER/X** | For You feed prioritizes engagement; Elon Musk bought it in Oct 2022 (\\$44B), renamed it X (2023), cut moderation staff and reinstated many suspended accounts, including Trump's |
| **YOUTUBE** | Recommendation algorithm; most watch time comes from recommendations; suspended Trump after Jan 6 (restored 2023) |
| **TIKTOK** | For You Page (FYP) algorithm; owned by China-based ByteDance; a 2024 law required its sale or a U.S. ban, and the Supreme Court upheld the law in TikTok v. Garland (January 2025) |
| **REDDIT** | User upvotes/downvotes + volunteer subreddit moderators enforce community rules |

**MAJOR CONTENT MODERATION DECISIONS**:
- **Jan 6 2021**: Trump banned from Twitter + Facebook + YouTube + Snapchat; Twitter ban Jan 8 (reversed Nov 2022)
- **Hunter Biden laptop Oct 2020**: Twitter + Facebook initially limited sharing; later reversed
- **COVID-19 misinformation**: extensive removal/labeling 2020-22
- **Election integrity**: 2020 election fraud claims labeled or removed
- **X under Musk (after Oct 2022)**: looser moderation rules + reinstated accounts + wider use of crowd-sourced "Community Notes"

## Misinformation + Disinformation

| Event | Details |
|---|---|
| **RUSSIA 2016 INTERFERENCE** | Internet Research Agency (St. Petersburg troll farm) + ~3,500 Facebook ads + ~80,000 organic posts + ~126M Facebook users reached; the Mueller Report (2019) found the operation favored Trump and disparaged Clinton, but did not establish a criminal conspiracy with the Trump campaign |
| **COVID-19 MISINFORMATION 2020-22** | False cures + vaccine misinformation; platforms' labeling decisions (for example, on the virus's origin) were themselves disputed |
| **2020 ELECTION FRAUD CLAIMS** | Claims of widespread fraud were rejected by courts and election officials; false claims about Dominion voting machines led to defamation suits (Fox News settled for \\$787.5M in April 2023); Jan 6 attack on the Capitol |
| **2024 ELECTION INTEGRITY** | AI-generated Biden robocalls before the NH primary (Jan 2024) + foreign influence efforts by Russia, China and Iran identified by U.S. intelligence agencies |
| **DEEPFAKES + AI-GENERATED** | Fake audio and images of candidates and celebrities + AI-generated political ads + voice cloning |
      `
    },
    {
      id: 'govmedia2-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Linkage institution, alongside parties, interest groups and elections, through which citizens acquire political information (EK 5.3.A.1).",
            answer: 'media',
            acceptableAnswers: ['media', 'Media', 'the media', 'mass media', 'news media'],
            hint: 'It links citizens to policymakers by reporting, investigating and setting the agenda.'
          }
        ]
      }
    },
    {
      id: 'govmedia2-content-4',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: News is the product of choices: beats, sources and editors decide what reaches the public, and the 24-hour cycle rewards speed and conflict. Campaign coverage favors the horse race, gaffes and scandals over policy, which is why the CED warns that coverage of polls can turn elections into popularity contests (EK 5.12.A.2). Investigative journalism keeps the watchdog role alive, increasingly through nonprofit outlets. Each recent campaign adopted the newest medium (social media in 2008, Twitter and earned media in 2016, podcasts and influencers in 2024), letting candidates bypass traditional gatekeepers. Platform algorithms and content moderation now act as gatekeepers themselves, and misinformation and deepfakes create the uncertainty over credibility that the CED names as a challenge for democratic debate (EK 5.13.A.3).
      `
    },
    {
      id: 'govmedia2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Communication channel modern campaigns rely on for both messaging and small-donor fundraising (EK 5.10.A.1.iv): ___ media.",
            answer: 'social',
            acceptableAnswers: ['social', 'Social', 'social media'],
            hint: 'Obama 2008 pioneered it; Trump used it for earned media in 2016.'
          },
          {
            prompt: "Paid experts in polling, advertising and strategy whom modern campaigns depend on (EK 5.10.A.1.i): professional ___.",
            answer: 'consultants',
            acceptableAnswers: ['consultants', 'consultant', 'Consultants', 'campaign consultants'],
            hint: 'Their growing role is one reason campaign costs keep rising.'
          }
        ]
      }
    },
    {
      id: 'govmedia2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the EVOLUTION of CAMPAIGN MEDIA STRATEGIES from OBAMA 2008 (first social media) → TRUMP 2016 (Twitter dominance) → TRUMP 2024 (podcast circuit) and CONNECT to BROADER MEDIA TRANSFORMATION (declining traditional media + cable polarization + social media disruption + algorithmic amplification + alternative media). Which response BEST CAPTURES the COMPREHENSIVE ANALYSIS?",
            options: [
              "It traces Obama's social media organizing, Trump's Twitter-driven earned media and his 2024 podcast circuit, tying each to fragmentation and algorithmic amplification.",
              "It traces Obama's reliance on network TV ads alone, Trump's avoidance of Twitter in 2016 and his 2024 focus on newspaper endorsements, tying each to rising trust in media.",
              "It claims campaign media strategies have not changed since 2008, since podcasts, social media and algorithmic amplification reach few voters.",
              "It lists each campaign's slogans, ad budgets and podcast circuit stops in detail but never connects them to broader change in the media environment.",
            ],
            correctAnswer: 0,
            explanation: 'The strongest response traces real changes and ties each to the wider media environment. Obama\'s 2008 campaign organized through Facebook, email and its own social site; Trump\'s 2016 campaign used Twitter to generate earned media; and in 2024 Trump, like Harris, turned to podcasts and influencers to reach audiences who skip traditional news. Each shift reflects fragmentation (more choices, smaller shared audiences) and algorithms that amplify engaging content. The other responses misstate the record: Obama did not rely on network ads alone and Trump embraced Twitter; trust in media has fallen, not risen; strategies have changed sharply since 2008; and a list of slogans and budgets without analysis does not answer an analyze prompt.'
          }
        ]
      }
    }
  ]
}
