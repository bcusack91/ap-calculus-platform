export const govPublicOpinionPart2Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli2-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 2 of 7 — Key Processes**

---

| Section |
|---|
| Political socialization lifecycle (childhood → adolescence → early adulthood → middle adulthood → later adulthood) |
| Polling methodology in detail (random digit dial → cellphone → online panels → post-stratification weighting) |
| Question wording + framing effects + house effects |
| Aggregate processing of polls (RealClearPolitics, FiveThirtyEight, Silver Bulletin, Polymarket) |
| Public opinion + policymaking linkages (delegate, trustee, politico models) |

> 🔑 Key idea: This part follows public opinion from where it comes from to what it does. Socialization works across the whole life cycle, from family influence in childhood to the settled views and high turnout of older adults. Polling methods have moved from door-to-door interviews to phones and online panels, but every method faces the same problems: question wording, framing and each pollster's house effects can all move the results. Aggregators and forecasters average many polls to reduce that noise. Finally, opinion reaches policy through representatives, who may act as delegates, trustees or politicos.
      `
    },
    {
      id: 'govpubli2-content',
      type: 'text' as const,
      content: `
## Political Socialization Lifecycle

POLITICAL SOCIALIZATION operates throughout the LIFESPAN with different agents dominant at different stages:

### Childhood (0-12 years)

- **FAMILY** transmits party identification + religious affiliation + basic political identification
- ~70% of children share parents' party identification by age 12
- **SCHOOL** introduces civic education + American government basics + Pledge of Allegiance + national symbols
- **PRIMARY ORIENTATIONS** form: nation, president, parties as basic categories
- Most children believe president is benevolent + government works for citizens (Easton + Hess "BENEVOLENT LEADER" research 1960s)

### Adolescence (13-17)

- Refinement + first independent political thinking
- **PEER INFLUENCE** grows; can challenge family beliefs
- **CURRENT EVENTS AWARENESS** increases (high school history + AP US Gov + media exposure)
- First political opinions on specific issues form
- Generational differences emerge (Gen Z's experience with COVID + Trump + climate + social media shapes worldview)

### Early Adulthood (18-29)

- **VOTING ELIGIBILITY** at 18 (26th Am 1971); first voting opportunity
- **COLLEGE/WORK/MILITARY** experiences expose to new perspectives
- Party identification often LOOSENS in college then RE-STABILIZES
- Marriage + children often correlate with conservative shift
- "EMERGING ADULTHOOD" psychological stage (Arnett) — extended exploration of identity + ideology
- Lowest TURNOUT — only ~50% of 18-29 vote in presidential elections (vs 70%+ for 65+)

### Middle Adulthood (30-64)

- Beliefs STABILIZE
- **OCCUPATIONAL/PROFESSIONAL** identity reinforces party identification (lawyers + academics → Dem; small business + ranchers + military → Rep)
- **HOME OWNERSHIP + CHILDREN** correlate with conservative shift
- Family + workplace + community reinforce existing beliefs
- Major events can shift but baseline stable
- Highest middle-class income → moderate centrism in some studies

### Later Adulthood (65+)

- MOST STABLE beliefs; most resistant to change
- **HIGHEST TURNOUT** — ~70%+ in presidential elections; age gap even wider in midterms
- ACTIVE POLITICAL ENGAGEMENT — phone calls + town halls + AARP + religious community
- Generational events that shaped them (Depression, WWII, 1960s) continue to color worldview
- Older voters disproportionately Republican since Reagan; Boomers split
      `
    },
    {
      id: 'govpubli2-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Amendment ratified 1971 lowering voting age from 21 to 18 during Vietnam War; argued 'old enough to fight, old enough to vote.'",
            answer: '26th Amendment',
            acceptableAnswers: ['26th Amendment', '26th Am', 'Twenty-Sixth Amendment', '26th', 'Twenty-sixth Amendment'],
            hint: 'Ratified July 1 1971 in fastest amendment ratification in US history (3 months 8 days); came amid Vietnam War draft + youth protest movement; expanded electorate by ~11M young voters; followed Oregon v. Mitchell 1970 SCOTUS ruling.'
          }
        ]
      }
    },
    {
      id: 'govpubli2-content-2',
      type: 'text' as const,
      content: `
## Polling Methodology Evolution

### Generation 1: Face-to-Face (1936-1970s)

- George Gallup + Elmo Roper + Archibald Crossley pioneered scientific polling 1935-1936
- Field interviewers conducted in-person interviews at random addresses
- High response rates (60-80%) + careful sampling
- Slow + expensive + geographically limited
- Used through 1970s for major academic + commissioned polls

### Generation 2: Random Digit Dial (RDD) Phone (1970s-2000s)

- Computer-generated random phone numbers covered all listed + unlisted households
- Faster + cheaper + nationwide
- High response rates initially (50-60% in 1980s)
- DECLINING response rates over time (10-15% by 2010s)
- CELLPHONE PROBLEM emerged 2000s — landline-only sampling missed younger + minority + lower-income households
- Federal Communications Act + TCPA restricted automated calls to cellphones (1991, 2002, 2012)

### Generation 3: Cellphone-Inclusive Phone (2000s-2010s)

- Pollsters began calling BOTH landlines + cellphones (dual-frame samples)
- Required additional cost (cellphone numbers more expensive to acquire)
- Manual dialing required by TCPA for cellphones
- Response rates continued declining as caller ID + spam filters proliferated
- 2016 + 2020 polling failures partly reflect challenges of this transition + non-response bias

### Generation 4: Online Probability Panels (2010s-Present)

- Pew RESEARCH CENTER American Trends Panel (ATP) — recruited via address-based sampling, surveyed online
- NORC AmeriSpeak — University of Chicago probability-based panel
- IPSOS KnowledgePanel — original online probability panel
- HIGHER RESPONSE RATES + faster + cheaper than RDD
- Industry standard for HIGH-QUALITY polls

### Generation 5: Online Opt-In + Weighted (2010s-Present)

- ONLINE OPT-IN PANELS (YouGov, Morning Consult, Civiqs, Lucid) — convenience samples + post-stratification weighting
- Cheap + fast + large samples
- LOWER QUALITY but rapidly improving methodology
- Common in election polling + commercial market research
- Combined with calibration to Census + voter file data
      `
    },
    {
      id: 'govpubli2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does POLITICAL SOCIALIZATION operate across the LIFECYCLE (childhood → adolescence → early adulthood → middle adulthood → later adulthood), and which AGENTS are dominant at each stage?",
            options: [
              "Family and school dominate childhood, peers and media grow in adolescence, college and work reshape early adulthood, and views harden with age as turnout rises.",
              "Media and peers dominate childhood, family takes over in early adulthood, and views become least stable after 65 as turnout falls among older voters at every level of government.",
              "Family dominates every stage equally, so schools, peers, media and jobs have no measurable effect on political views at any point in life.",
              "School and church dominate adolescence, family matters most after retirement, and political views are fixed permanently by age 12 for nearly everyone.",
            ],
            correctAnswer: 0,
            explanation: 'Socialization is lifelong, and different agents lead at different stages. In childhood the family and school dominate, which is why most children who adopt a party share their parents\' party. In adolescence peers and media gain influence. Early adulthood (college, work, the military, and first votes after the 26th Amendment set the voting age at 18) is when party ties loosen and then settle again. In middle adulthood views stabilize, and after 65 they are the most stable of all and turnout is highest. So views are not fixed by age 12, the family does not dominate every stage equally, and older adults\' turnout rises rather than falls.'
          }
        ]
      }
    },
    {
      id: 'govpubli2-content-3',
      type: 'text' as const,
      content: `
## Question Wording + Framing + House Effects

### Question Wording

Subtle phrasing differences shift responses dramatically:
- **"WELFARE" vs "ASSISTANCE TO THE POOR"** — same policy, different responses (welfare reads as wasteful; assistance reads as compassionate)
- **"DEATH TAX" vs "ESTATE TAX"**: opponents of the tax popularized "death tax," which draws more opposition than "estate tax"
- **"BUREAUCRACY" vs "GOVERNMENT AGENCIES"** — bureaucracy negative
- **"OBAMACARE" vs "AFFORDABLE CARE ACT"** — many polls showed people opposed Obamacare but supported ACA (same law)
- **"RIGHT TO LIFE" vs "RIGHT TO CHOOSE"** — abortion polling deeply sensitive to wording
- **"TAX BREAKS FOR THE WEALTHY" vs "TAX RELIEF FOR JOB CREATORS"** — same policy, opposite responses
- **"CLIMATE CHANGE" vs "GLOBAL WARMING"** — Republicans more accepting of "climate change" (perceived as natural variation)

### Framing Effects

How an issue is FRAMED shapes responses:
- **GAIN frame vs LOSS frame** — "this policy will save 200 lives" (gain) vs "this policy will let 800 die" (loss); same outcome, different responses (Tversky + Kahneman 1981 prospect theory)
- **EPISODIC vs THEMATIC framing** — individual story vs systemic analysis
- **PRIMING** — what issues respondents think about before answering

### House Effects

Pollsters' methodology choices SYSTEMATICALLY tilt results:
- **WEIGHTING** — how pollsters weight by party ID, education, race, religious affiliation
- **TURNOUT MODELS** — likely voter screens vs registered voters vs all adults
- **MODE EFFECTS** — phone vs online vs in-person produce different responses (especially on sensitive topics)
- **PARTY-WEIGHTING DEBATE** — should pollsters weight by party identification (a CHANGEABLE attitude) or only stable demographics? Most don't but some do

### Reading House Effects

Aggregators measure each pollster's average lean against the final results and adjust for it. Some pollsters' results run a few points more Republican than the average and others a few points more Democratic, and the direction can change from one election to the next. A single poll that differs sharply from the average is more often a house effect or random noise than a real shift in opinion.
      `
    },
    {
      id: 'govpubli2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How do QUESTION WORDING + FRAMING EFFECTS + HOUSE EFFECTS shape POLLING RESULTS, and what implications does this have for interpreting public opinion data?",
            options: [
              "Wording and framing can shift answers on the same policy, and house effects make pollsters differ, so readers should compare wording, methods and averages.",
              "Framing and wording change answers only in online polls, and house effects disappear once a sample passes 1,000, so any single large poll can be trusted as accurate.",
              "House effects are the margin of error for House races, and framing applies only to focus groups, so wording never matters in national polls.",
              "Question wording affects only uninformed respondents, and house effects come from interviewers' accents, so the most recent poll is always the best one to read.",
            ],
            correctAnswer: 0,
            explanation: 'Small changes in wording can flip results: "welfare" draws far less support than "assistance to the poor," and "death tax" polls differently from "estate tax," even though each pair names the same policy. Framing works the same way: a loss frame ("800 will die") moves people more than an equivalent gain frame ("200 will be saved"). House effects are a pollster\'s systematic tilt, produced by its choices about weighting, turnout models and survey mode. They do not vanish in large samples and have nothing to do with House races or interviewers\' accents. The practical lesson is to compare question wording and methods and to rely on polling averages rather than any single poll.'
          }
        ]
      }
    },
    {
      id: 'govpubli2-content-4',
      type: 'text' as const,
      content: `
## Poll Aggregation + Forecasting

### Poll Aggregators

- **REALCLEARPOLITICS (RCP)**: simple average of recent polls; doesn't weight for quality
- **WEIGHTED AVERAGES AND FORECASTS** (FiveThirtyEight until it closed in 2025, Nate Silver's Silver Bulletin, the New York Times, The Economist): weight polls by pollster quality, recency and sample size

### Probabilistic Forecasting

Combines polls + FUNDAMENTALS (economy, incumbency, approval) into a probability ("70% chance of winning"):
- 538 gave Trump a 28.6% chance in 2016 (most models gave 1-15%); Trump won
- 2024 forecasts were close to a coin flip; Trump won

### Prediction Markets

- **POLYMARKET** and **KALSHI** let people bet real money on outcomes, aggregating decentralized information
- Critics warn that large bettors can move prices

### Campaign Polls: Benchmark and Tracking

Campaigns also run their own polls in a set order. A **BENCHMARK POLL** comes first, early in the campaign: it creates a baseline view of the candidate (name recognition, strengths, weaknesses and the issues voters care about) that the campaign uses to plan its strategy. **TRACKING POLLS** follow, repeated daily or weekly, often as a rolling sample, to measure how support changes against that baseline as the race goes on.
      `
    },
    {
      id: 'govpubli2-content-5',
      type: 'text' as const,
      content: `
## Public Opinion → Policymaking: Three Models

| Model | Theory | Behavior | Example |
|---|---|---|---|
| **DELEGATE** | Representatives should vote CONSTITUENT PREFERENCES even if disagreeing | Survey district + vote majority view | Members in safe partisan districts; populist candidates |
| **TRUSTEE** | Representatives should use INFORMED JUDGMENT per Burke 1774 SPEECH TO ELECTORS OF BRISTOL | Vote per own analysis + values + expertise | Senate (longer terms, broader perspective); judiciary; foreign policy votes |
| **POLITICO** | Representatives BLEND delegate + trustee depending on issue salience + information levels | High-salience issue = delegate; low-salience = trustee | Most members in practice; situational |

### Edmund Burke's Speech to Electors of Bristol (1774)

Burke famously rejected delegate model: "Your representative owes you, not his industry only, but his judgment; and he betrays, instead of serving you, if he sacrifices it to your opinion." Foundational TRUSTEE doctrine. Burke lost his next election (1780) — voters rejected his independent voting on issues like Catholic emancipation + free trade with Ireland.

### Modern American Practice

- **POLITICO MODEL** is most common in practice
- Members face TRADE-OFFS between constituent + leadership + interest groups + personal conviction
- DESCRIPTIVE REPRESENTATION (members reflecting demographic identity) vs SUBSTANTIVE REPRESENTATION (members advocating for group interests)
- INSTRUCTED DELEGATE position — strict delegate even on personal moral issues — extreme rare
- INDEPENDENT TRUSTEE position — strict trustee independence — also rare
- Most members emphasize CONSTITUENT SERVICE + RESPONSIVENESS while exercising judgment on technical/non-salient votes

> 🔑 Key takeaway: Political views form early in the family, shift most in early adulthood, and harden with age, when turnout is highest. Online probability panels are now the standard for high-quality polling, yet no method escapes wording and framing effects: calling the same program "welfare" or "assistance to the poor" changes the answers. Read polls as averages rather than single results, and check each poll's wording, sample and pollster. Campaigns begin with a benchmark poll and then follow change with tracking polls. When opinion reaches Congress, a delegate follows constituents, a trustee follows their own judgment (Burke, 1774), and most members act as politicos, choosing a role issue by issue.
      `
    },
    {
      id: 'govpubli2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Role conception in which a representative votes on issues based on their own knowledge and judgment rather than constituent opinion (EK 2.3.A.4).",
            answer: 'trustee',
            acceptableAnswers: ['trustee', 'Trustee', 'trustee model', 'trustee role'],
            hint: 'Contrast with the delegate (votes constituents\' interests) and the politico (a mix of both).'
          },
          {
            prompt: "Type of poll taken early in a campaign to create a baseline view of a candidate (EK 4.5.A.1).",
            answer: 'benchmark poll',
            acceptableAnswers: ['benchmark poll', 'Benchmark poll', 'benchmark', 'Benchmark'],
            hint: 'Later tracking polls measure change against this starting point.'
          }
        ]
      }
    },
    {
      id: 'govpubli2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each REPRESENTATION MODEL to its description.**`,
      exercise: {
        dropdowns: [
          {
            label: "DELEGATE MODEL — representatives should vote CONSTITUENT PREFERENCES even if personally disagreeing: ___",
            options: ['Vote constituent preferences via polling/contacts', 'Vote informed judgment per Burke 1774', 'Blend delegate + trustee depending on issue salience', 'Vote party leadership preferences', 'Vote campaign donor preferences']
          },
          {
            label: "TRUSTEE MODEL — representatives should use INFORMED JUDGMENT per Burke 1774 SPEECH TO ELECTORS OF BRISTOL: ___",
            options: ['Vote constituent preferences via polling/contacts', 'Vote informed judgment per Burke 1774', 'Blend delegate + trustee depending on issue salience', 'Vote party leadership preferences', 'Vote campaign donor preferences']
          },
          {
            label: "POLITICO MODEL — representatives BLEND delegate + trustee depending on issue salience + information levels (most common in practice): ___",
            options: ['Vote constituent preferences via polling/contacts', 'Vote informed judgment per Burke 1774', 'Blend delegate + trustee depending on issue salience', 'Vote party leadership preferences', 'Vote campaign donor preferences']
          }
        ],
        correctAnswers: ['Vote constituent preferences via polling/contacts', 'Vote informed judgment per Burke 1774', 'Blend delegate + trustee depending on issue salience'],
        hint1: 'DELEGATE — populist/Jeffersonian/Anti-Federalist tradition; representatives surveys district preferences + votes accordingly; close to PURE DEMOCRACY ideal; common in safe partisan districts where representative\'s own preferences align with constituents; populist candidates like 2016 Trump claimed to be delegate of "forgotten" voters.',
        hint2: 'TRUSTEE — Federalist/Hamiltonian/Madisonian tradition; represented in Federalist 10 (Madison rejected pure democracy + favored REPRESENTATIVE REPUBLIC where representatives "refine and enlarge" public views); Burke 1774 rejected delegate model; lost re-election 1780 over independent votes; Senate (6-year terms, broader perspective) more often trustee than House.',
        hint3: 'POLITICO — most common in practice; situational mix; HIGH-SALIENCE local issue (e.g., votes on military bases, agricultural subsidies in farm districts) → DELEGATE; LOW-SALIENCE technical issue (e.g., obscure regulatory matters) → TRUSTEE; depends on issue + visibility + electoral pressure + member\'s confidence in own expertise + party leadership pressure.'
      }
    }
  ]
}
