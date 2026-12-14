export const govPublicOpinionPart1Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli1-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 1 of 7 — Core Concepts**

---

| Section |
|---|
| What is public opinion (aggregate of individual attitudes; salience + intensity + stability) |
| Political socialization (process of acquiring beliefs; family strongest agent) |
| Polling fundamentals (random sampling + margin of error + sampling error vs non-sampling error) |
| Types of polls (benchmark, tracking, exit, focus group, push polls) |
| Demographic patterns in public opinion (race, gender, religion, age, education, region) |

> 🔑 Key idea: Public opinion is the distribution of political attitudes across a population, and it varies in salience (how important an issue is to people), intensity (how strongly they feel) and stability (how long their views last). People acquire these attitudes through political socialization: the family is the strongest early agent, and school, religion, peers, media and major events add to it over a lifetime. Because no one can ask every citizen, scientific polls question a random sample and report a margin of error, and a poll is only as good as its sampling and its question wording. This part also introduces the main types of polls and the demographic groups whose opinions differ most.
      `
    },
    {
      id: 'govpubli1-content',
      type: 'text' as const,
      content: `
## What Is Public Opinion?

PUBLIC OPINION = the AGGREGATE of individual ATTITUDES + BELIEFS about politics + government + policy issues held by a defined population at a given time. Public opinion is NOT a single unified view but a DISTRIBUTION of opinions that can be more or less polarized, more or less intensely held, and more or less stable.

### Three Dimensions of Public Opinion

| Dimension | Definition | Example |
|---|---|---|
| **SALIENCE** | How IMPORTANT an issue is to respondents | Inflation + immigration + abortion = high salience 2024; foreign aid to specific small countries = low salience |
| **INTENSITY** | How STRONGLY respondents hold the view | Pro-life + pro-choice activists = very intense; views on lifelong tenured judges = often weak intensity |
| **STABILITY** | How DURABLE the opinion is over time | Party identification + religious views = highly stable; presidential approval + economic confidence = volatile |

### Why Public Opinion Matters

Public opinion influences policymaking through multiple channels:
- **ELECTIONS** — candidates respond to voter preferences; losing candidates exit politics
- **REPRESENTATIVES' BEHAVIOR** — members of Congress monitor polls + constituent contacts; vote responsively especially in swing districts
- **PRESIDENTIAL DECISIONS** — modern presidents poll heavily + adjust messaging + sometimes policy (LBJ Vietnam, Carter inflation, Obama health care, Trump immigration)
- **JUDICIAL CONFIRMATION** — Senate considers public reaction (Bork 1987 lost partly due to negative public reaction)
- **AGENDA SETTING** — issues that gain public attention force policy response (e.g., gun control after mass shootings; abortion after Dobbs 2022)

But policy doesn't always follow opinion:
- **MAJORITY views often lose**: universal background checks for gun buyers have polled above 80% support for years but have not passed Congress
- **INTENSITY beats numbers**: small, intense, organized minorities (for example, single-issue groups whose members vote on that issue alone) often beat large lukewarm majorities
- **INSTITUTIONAL FILTERS** — filibuster (60-vote Senate), Electoral College (2016 + 2000), gerrymandering, judicial independence all filter public preferences
      `
    },
    {
      id: 'govpubli1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What is PUBLIC OPINION + its three DIMENSIONS (salience, intensity, stability), and why does public opinion sometimes FAIL to translate into policy outcomes?",
            options: [
              "It is the distribution of political attitudes, varying in salience, intensity and stability, and intense minorities or institutions can block majorities.",
              "It is the single unified view of the majority, measured by turnout, donations and protests, and it always becomes policy once a poll shows 51 percent support.",
              "It is the official position of each party's platform, ranked by salience, intensity and stability, and courts must follow it when deciding constitutional cases.",
              "It is the opinion of elected officials and journalists, varying mainly in partisanship, region and age, and it fails only when pollsters rely on small samples.",
            ],
            correctAnswer: 0,
            explanation: 'Public opinion is a distribution of attitudes, not one unified view, and it varies in salience, intensity and stability. It reaches policy through elections, representatives and presidents, yet majorities often lose: an intense, organized minority can outwork a lukewarm majority, and institutions such as the Senate filibuster, the Electoral College and an independent judiciary filter what the public wants. That filtering is Madison\'s design in Federalist 10 and 51. A poll showing 51 percent support does not automatically become law, party platforms and courts are not bound by polls, and public opinion belongs to the whole population, not just officials and journalists.'
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-2',
      type: 'text' as const,
      content: `
## Political Socialization

POLITICAL SOCIALIZATION = the LIFELONG process by which individuals acquire POLITICAL BELIEFS + VALUES + PARTY IDENTIFICATION through interaction with agents in their environment.

### Agents of Political Socialization (in order of typical influence)

| Agent | Mechanism | Strength of Influence |
|---|---|---|
| **FAMILY** | Direct transmission of party ID + ideology + religious affiliation; childhood household discussion + voting examples | STRONGEST — ~70% of children share parents' party identification; childhood transmission especially powerful |
| **EDUCATION** | Civic education + history + American government courses; college experience + professorial influence + peer diversity | College graduates more LIBERAL on social issues + Democratic; "college effect" partly self-selection partly genuine influence |
| **RELIGION** | Denomination + religious attendance + religious community values | Evangelicals strongly Republican (80% Trump); Catholics split (Hispanic Dem, White Catholic Rep); Jews 70%+ Dem; Muslims Dem; Mormons heavily Rep; NONES (~25%) heavily Dem |
| **PEERS** | Friends + workplace + neighborhood community | Reinforces existing beliefs; peer pressure on political activism; "echo chamber" effects |
| **MEDIA** | News + entertainment + social media; framing + agenda-setting + priming | Increasingly partisan + fragmented; partisan echo chambers reinforce views; social media + algorithm-driven content |
| **GENERATIONAL EVENTS** | Major historical events (Depression, WWII, 1960s, 9/11, Great Recession, COVID) shape generation's political worldview | Great Depression generation (Dem); WWII Silent Gen (consensus); 1960s Boomers (split); 9/11 Millennials; Great Recession + Obama (younger Dem); COVID + Trump (Gen Z partisan) |
| **GEOGRAPHY** | Urban (Dem) vs suburban (mixed) vs rural (Rep); regional culture (Northeast vs South vs Midwest vs West) | Geographic sorting reinforces partisan polarization |
| **RACE/ETHNICITY + GENDER** | Group identity + shared experiences + group leaders + group institutions | Black ~85% Dem (Civil Rights legacy + group cohesion); Hispanic + Asian shifting; gender gap women +Dem since 1980 |

### Stages of Political Socialization

| Stage | Characteristics |
|---|---|
| **CHILDHOOD (0-12)** | Family transmits party ID + religious affiliation + basic political identification; school adds civic education |
| **ADOLESCENCE (13-17)** | Refinement of beliefs; peer influence grows; political awakening through current events; first political opinions form |
| **EARLY ADULTHOOD (18-29)** | College/work/military experiences; voting behavior begins; party identification often loosens then re-stabilizes |
| **MIDDLE ADULTHOOD (30-64)** | Beliefs stabilize; family + workplace + community reinforce; major events can shift but baseline stable |
| **LATER ADULTHOOD (65+)** | Most stable beliefs; resistant to change; turnout highest; active political engagement |
      `
    },
    {
      id: 'govpubli1-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Strongest agent of POLITICAL SOCIALIZATION — the main reason many children grow up sharing their parents' party identification.",
            answer: 'family',
            acceptableAnswers: ['family', 'Family', 'parents', 'Parents'],
            hint: 'First + most enduring agent; transmits party identification + ideology + religious affiliation; explains why children typically inherit parents\' partisanship; weakened by college experience + generational events + new media environments.'
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-3',
      type: 'text' as const,
      content: `
## Polling Fundamentals

Modern public opinion measurement relies on SCIENTIFIC POLLING using RANDOM SAMPLING. Pioneered by GEORGE GALLUP, who founded the American Institute of Public Opinion (later the Gallup Organization) in 1935 and won national credibility by correctly calling the 1936 election that the Literary Digest got wrong.

### Random Sampling

RANDOM SAMPLING = every member of the population has an EQUAL PROBABILITY of being selected for the sample. Required for valid statistical inference.

| Method | Description | Status |
|---|---|---|
| **RANDOM DIGIT DIAL (RDD)** | Random phone numbers | Declining due to cellphone-only households + caller ID + low response rates |
| **ADDRESS-BASED SAMPLING (ABS)** | Random USPS addresses + mail/in-person | Higher quality but expensive + slow |
| **ONLINE PROBABILITY PANELS** | Pre-recruited probability panels (Pew ATP, NORC AmeriSpeak, Ipsos KnowledgePanel) | Industry standard for high-quality polls |
| **ONLINE OPT-IN PANELS** | Convenience samples + post-stratification weighting | Lower quality but cheap + fast; common in elections |

### Margin of Error (MOE)

MOE = statistical range around poll result reflecting RANDOM SAMPLING ERROR; typically reported at 95% CONFIDENCE LEVEL.
- For n≈1000: MOE ≈ ±3.1%
- For n≈500: MOE ≈ ±4.4%
- For n≈100: MOE ≈ ±9.8%
- LARGER samples = SMALLER MOE (but with diminishing returns)
- 95% confidence = if poll repeated 100 times, 95 results would fall within MOE
- MOE applies only to RANDOM SAMPLING ERROR — does NOT account for non-sampling error
      `
    },
    {
      id: 'govpubli1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Statistical range around poll result reflecting RANDOM SAMPLING ERROR; typically ±3-4% for sample of 1000 at 95% confidence.",
            answer: 'margin of error',
            acceptableAnswers: ['margin of error', 'Margin of error', 'Margin of Error', 'MOE'],
            hint: 'For n≈1000: MOE ≈ ±3.1%; for n≈500: MOE ≈ ±4.4%; LARGER samples = SMALLER MOE but diminishing returns; 95% confidence means if poll repeated 100 times, 95 results would fall within MOE; only accounts for sampling error NOT non-sampling error (selection bias, non-response, social desirability, question wording).'
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-4',
      type: 'text' as const,
      content: `
### Sources of Error

| Error Type | Cause | Examples |
|---|---|---|
| **SAMPLING ERROR** | Random variation from sampling | Reflected in MOE; reduces with larger n |
| **SELECTION BIAS** | Sample doesn't represent population | LITERARY DIGEST 1936 — sampled car/phone owners (wealthier Reps) |
| **NON-RESPONSE BIAS** | Some groups less likely to respond | 2016 + 2020 Trump voters less likely to participate in polls |
| **SOCIAL DESIRABILITY BIAS** | Respondents give socially "acceptable" answer | Bradley Effect 1982 (CA gov race); under-reporting of racism + partisan extremism |
| **QUESTION WORDING** | Subtle phrasing differences shift responses | "Welfare" (negative) vs "assistance to the poor" (positive); "death tax" vs "estate tax"; framing effects |
| **QUESTION ORDER** | Earlier questions prime later responses | Asking about Iraq before Bush approval lowers approval |
| **HOUSE EFFECTS** | Pollsters' methodology choices systematically tilt results | Some pollsters consistently lean Dem or Rep due to weighting/sampling choices |

### Famous Polling Failures

- **LITERARY DIGEST 1936** — magazine sent 10M postcards to subscribers + car owners + telephone listings; received 2.4M responses (massive sample but BIASED toward wealthier Republicans during Depression); predicted ALF LANDON over FDR in landslide; FDR won 46-2 (60.8%); magazine folded; demonstrated importance of RANDOM SAMPLING over LARGE SAMPLE SIZE; Gallup correctly predicted FDR using a far smaller (~50,000) demographically balanced sample = scientific polling era began
- **TRUMAN-DEWEY 1948** — "DEWEY DEFEATS TRUMAN" headline (Chicago Tribune); polls used QUOTA SAMPLING (filled demographic quotas non-randomly) + STOPPED POLLING WEEKS BEFORE ELECTION + missed late deciders; Truman won 49.6-45.1
- **2016 + 2020 ELECTIONS** — polls underestimated Trump support; NON-RESPONSE BIAS among Trump voters (less likely to participate); state polls especially flawed in Rust Belt; Trump won EC 2016 + lost narrowly 2020; polling industry adopted reforms but 2024 polling more accurate

## Types of Polls

| Poll Type | Purpose | Use |
|---|---|---|
| **BENCHMARK POLLS** | Establish campaign baseline; identify voter universe + key issues | Campaign strategy at outset |
| **TRACKING POLLS** | Daily/weekly polling over time | Identify trends + late shifts |
| **EXIT POLLS** | Surveys voters as they leave polling locations | Demographic breakdowns of voting; ELECTION NIGHT calls (sometimes wrong — FL 2000) |
| **FOCUS GROUPS** | Small (8-12) facilitated discussions | Qualitative depth on attitudes; messaging testing |
| **DELIBERATIVE POLLS** | Survey before + after informed deliberation | Test how informed citizens would think; James Fishkin innovation |
| **PUSH POLLS** | Disguised negative campaigning posing as polls | UNETHICAL — used to plant negative info; not real research; banned by AAPOR |
| **STRAW POLLS** | Non-scientific opinion samples (Iowa GOP straw poll, online polls) | Limited validity; opt-in bias |
      `
    },
    {
      id: 'govpubli1-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Quality of poll-question wording that avoids loaded or leading language, one of the features that makes a poll more precise (EK 4.5.A.2): ___ framing.",
            answer: 'neutral',
            acceptableAnswers: ['neutral', 'neutral framing', 'Neutral', 'neutral wording', 'unbiased'],
            hint: 'Compare "assistance to the poor" with "welfare" — loaded wording shifts answers.'
          }
        ]
      }
    },
    {
      id: 'govpubli1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each poll TYPE to its purpose.**`,
      exercise: {
        dropdowns: [
          {
            label: "BENCHMARK POLL — establishes campaign baseline + identifies voter universe + key issues at outset of campaign: ___",
            options: ['Campaign strategy at outset', 'Daily/weekly tracking over time', 'Post-vote demographic breakdowns + election night calls', 'Small qualitative discussion (8-12 participants)', 'Disguised negative campaigning posing as polls (unethical)']
          },
          {
            label: "EXIT POLL — survey voters as they leave polling locations; demographic breakdowns of voting + election night network calls: ___",
            options: ['Campaign strategy at outset', 'Daily/weekly tracking over time', 'Post-vote demographic breakdowns + election night calls', 'Small qualitative discussion (8-12 participants)', 'Disguised negative campaigning posing as polls (unethical)']
          },
          {
            label: "PUSH POLL — disguised negative campaigning posing as polls; not real research; banned by AAPOR: ___",
            options: ['Campaign strategy at outset', 'Daily/weekly tracking over time', 'Post-vote demographic breakdowns + election night calls', 'Small qualitative discussion (8-12 participants)', 'Disguised negative campaigning posing as polls (unethical)']
          }
        ],
        correctAnswers: ['Campaign strategy at outset', 'Post-vote demographic breakdowns + election night calls', 'Disguised negative campaigning posing as polls (unethical)'],
        hint1: 'BENCHMARK POLLS — typically conducted at start of campaign to establish "where we stand"; identify voter universe (likely voters by demographic + region + issue), key issues, candidate strengths + weaknesses; used for strategy development + ad targeting + resource allocation.',
        hint2: 'EXIT POLLS — National Election Pool (NEP) consortium of major networks + AP commissions Edison Research; surveys voters at sample precincts; provides DEMOGRAPHIC BREAKDOWNS (race + gender + age + education + income + religion); ELECTION NIGHT NETWORK CALLS based on exit polls + actual returns; sometimes wrong (FL 2000 — networks called for Gore early; later retracted; Bush won by 537 votes; Bush v. Gore 2000).',
        hint3: 'PUSH POLLS — NOT real research; designed to PLANT negative information about opponent under guise of polling (e.g., "Would you support John McCain knowing he fathered an illegitimate Black child?" — South Carolina GOP primary 2000 push poll spreading a false rumor about McCain); BANNED by American Association for Public Opinion Research (AAPOR) Code of Professional Ethics + Practices; should NOT be confused with legitimate "message testing" research.'
      }
    },
    {
      id: 'govpubli1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Why did the LITERARY DIGEST 1936 poll fail to predict FDR's landslide victory, and how did GEORGE GALLUP's correct prediction launch the era of SCIENTIFIC POLLING?",
            options: [
              "The Digest's huge sample of car owners, phone users and subscribers skewed wealthy and Republican, and Gallup's far smaller but representative sample called the race correctly.",
              "The Digest's sample was too small, too local and too young to measure national opinion, and Gallup succeeded by mailing millions more postcards to registered voters.",
              "The Digest's poll was accurate until Landon withdrew in October, and Gallup succeeded because he surveyed only likely voters in a few swing states.",
              "The Digest's editors deliberately falsified results to help Landon, and Gallup succeeded by interviewing Democratic party officials about turnout.",
            ],
            correctAnswer: 0,
            explanation: 'The Digest mailed about 10 million ballots to its subscribers and to car and telephone owners and got about 2.4 million back. During the Depression those lists overrepresented wealthier, Republican-leaning voters, so a huge sample still suffered from selection bias, and most recipients never replied. It predicted a Landon win; Roosevelt carried 46 of 48 states. Gallup used a far smaller sample built to match the electorate and called the race correctly. The lesson: a sample\'s quality matters more than its size, and a properly random sample of about 1,000 gives roughly a 3-point margin of error. The Digest\'s sample was not too small, Landon never withdrew, and no fraud was involved.'
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-5',
      type: 'text' as const,
      content: `
## Demographic Patterns in Public Opinion

| Demographic | Pattern |
|---|---|
| **GENDER** | Women +Dem ~4-12 pts since 1980 (gender gap); Harris won women 53-45 in 2024; widened post-Dobbs 2022 |
| **RACE/ETHNICITY** | Black ~85% Dem (most loyal Dem constituency); Hispanic Dem majority eroding (Trump 46% 2024); Asian Dem majority but Trump gains; White college vs non-college diploma divide |
| **EDUCATION** | DIPLOMA DIVIDE — White college grads → Dem (Harris 53-45 2024); White non-college → Rep (Trump 66-32 2024) |
| **RELIGION** | White evangelicals 80% Rep (3 Trump elections); Black Protestants 85%+ Dem; Catholics split (Hispanic Dem, White Catholic Rep); Jews 70%+ Dem; Muslims Dem; Mormons heavily Rep; NONES (~25%) heavily Dem |
| **AGE/GENERATION** | Older voters Rep lean (Silent + Boomer); younger voters Dem (Millennials + Gen Z); but Trump gained among young men in 2024 |
| **GEOGRAPHY** | Urban (Dem) > suburban (mixed) > rural (Rep ~64% in 2024); coastal metros vs heartland; Sun Belt vs Rust Belt |
| **INCOME** | Middle income split; high income split (top 1% increasingly Dem; small business + non-billionaire wealthy split); low income Dem lean but Trump gains 2024 |
| **MARITAL STATUS** | Married more Rep; single + cohabiting more Dem; "marriage gap" |
| **UNION MEMBERSHIP** | Union households Dem lean but eroding (Trump cracked Reagan Democrat coalition further) |

> 🔑 Key takeaway: Public opinion shapes policy through elections, representatives and presidents, but majorities do not always win: an intense, organized minority can outwork a lukewarm majority, and institutions such as the Senate filibuster and the Electoral College filter what the public wants. Socialization explains where opinions come from, and the family remains its strongest agent. Good polls depend on random sampling, not size: the Literary Digest's 2.4 million biased responses lost to Gallup's far smaller, representative sample in 1936. The margin of error covers only random sampling error, so selection bias, nonresponse, social desirability and question wording must be judged separately. Benchmark polls set a campaign's baseline, tracking polls follow change over time, and exit polls describe who voted and why.
      `
    }
  ]
}
