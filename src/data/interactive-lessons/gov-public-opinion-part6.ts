export const govPublicOpinionPart6Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli6-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for analyzing public opinion + polling questions |
| Worked example: Why polls underestimated Trump 2016 + 2020 |
| Worked example: How to evaluate poll quality + read a poll |
| Worked example: How to interpret partisan opinion gap on contested issue (climate change) |
| Required foundational documents: Federalist 10 (factions); Federalist 51 (checks and balances); Federalist 78 (judicial independence); Brutus No. 1 |

> 🔑 Key idea: This part turns the unit's concepts into a method for free-response questions. A five-step framework works on almost any public opinion prompt: identify the question type, identify the relevant concepts, apply them explicitly to the facts given, connect the answer to the wider political system, and predict the consequences for policy, elections and accountability. Three worked examples practice it: why polls missed in 2016 and 2020, how to judge a poll's quality, and why the parties split on climate change. The part ends with the required documents that link public opinion to constitutional design: Federalist 10, 51 and 78 and Brutus No. 1.
      `
    },
    {
      id: 'govpubli6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Public Opinion Analysis

When analyzing AP FRQ questions about public opinion + polling, work through:

### Step 1 — IDENTIFY the question type

| Question Type | Approach |
|---|---|
| **FACTUAL INTERPRETATION** (poll data presented) | Read carefully + identify central trend/gap; compute percentages + differences; identify any baseline comparison |
| **METHODOLOGICAL EVALUATION** (poll quality assessment) | Apply criteria: sample size, MOE, methodology, dates, sponsor, question wording, weighting |
| **POLICY IMPLICATION** (how does opinion affect policy?) | Apply linkage frameworks: presidential responsiveness, congressional voting, judicial constraint, electoral feedback |
| **POLITICAL CONSEQUENCES** (how does opinion affect parties/coalitions/elections?) | Apply party identification + motivated reasoning + sorting + negative partisanship frameworks |
| **CONSTITUTIONAL/DEMOCRATIC** (how does opinion fit democratic theory?) | Apply Madisonian institutional design + delegate vs trustee + counter-majoritarian considerations |

### Step 2 — IDENTIFY relevant CONCEPTS

Common AP-relevant concepts:
- **POLLING METHODOLOGY** — random sampling, MOE, sources of error (sampling, selection, non-response, social desirability, question wording)
- **POLL TYPES** — benchmark, tracking, exit, focus group, push polls
- **POLITICAL SOCIALIZATION** — agents (family, education, religion, peers, media, generational events, geography, race/gender)
- **PARTY IDENTIFICATION** — perceptual screen, motivated reasoning, partisan sorting, negative partisanship
- **MEDIA EFFECTS** — agenda-setting, framing, priming, hostile media perception, partisan media ecosystem
- **REPRESENTATION MODELS** — delegate, trustee, politico
- **OPINION-POLICY LINKAGE** — responsiveness, intensity vs numbers, institutional filters

### Step 3 — APPLY to specific situation

- Use FACTS provided in question + bring in OUTSIDE EVIDENCE from coursework
- Apply concepts EXPLICITLY (don't assume reader knows what you mean)
- Be SPECIFIC about which agent/concept/effect operates here

### Step 4 — CONNECT to broader institutional + political context

- How does this fit MADISONIAN DESIGN (filtering opinion through institutions)?
- How does this affect ELECTORAL ACCOUNTABILITY?
- How does this interact with FEDERALISM + SEPARATION OF POWERS + JUDICIAL REVIEW?
- How does this connect to CIVIL LIBERTIES + CIVIL RIGHTS?

### Step 5 — PREDICT impact on POLICYMAKING + ELECTIONS + DEMOCRATIC ACCOUNTABILITY

- Will opinion translate into POLICY CHANGE? Through what channels? With what intensity gap?
- Will opinion shift VOTING BEHAVIOR? In which direction? Among which groups?
- Will opinion strengthen or weaken DEMOCRATIC LEGITIMACY + INSTITUTIONAL TRUST?
      `
    },
    {
      id: 'govpubli6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does the 5-STEP FRAMEWORK for analyzing public opinion + polling questions help you APPROACH AP FRQ questions, and what CONCEPTS should you have ready to apply?",
            options: [
              "Identify the question type and relevant concepts, apply them explicitly to the facts given, and connect the answer to broader context like Madisonian design.",
              "Restate the prompt, summarize the poll, apply a personal opinion, list related court cases, and end with a prediction about the next presidential election in detail.",
              "Skip the stimulus and the question type, define every concept you know, and write one long paragraph so the reader can find the points.",
              "Find the pollster's party, reject data that contradicts your view, and argue that every poll is biased so the question cannot be answered.",
            ],
            correctAnswer: 0,
            explanation: 'The framework gives every answer the same structure. First identify what kind of question it is (interpreting data, evaluating a poll\'s method, or explaining a policy or constitutional consequence). Then name the concepts that fit, such as random sampling and margin of error, motivated reasoning, agenda-setting or the delegate and trustee models. Apply each concept explicitly to the facts in the prompt, connect the answer to broader context such as Madisonian design or electoral accountability, and predict the effect on policy or elections. Restating the prompt and adding personal opinions earns no credit, skipping the stimulus loses points, and dismissing every poll as biased dodges the question.'
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-2',
      type: 'text' as const,
      content: `
## Worked Example 1: Why Polls Underestimated Trump 2016 + 2020

### Step 1 — Question type
Methodological evaluation + factual interpretation of polling failures across two elections.

### Step 2 — Relevant concepts
NON-RESPONSE BIAS, education weighting, sampling methodology, house effects, "shy Trump voter" phenomenon, voter file calibration.

### Step 3 — Apply
**2016 results**: National polls showed Clinton +3; she actually won popular vote +2.1 (within MOE). State polls in Rust Belt failed dramatically — MI + PA + WI all called for Clinton; Trump won all three by ~1 pt; Trump won Electoral College 304-227.
**2020 results**: National polls showed Biden +8; he actually won by +4.5 (outside MOE). State polls again underestimated Trump in FL + IA + OH + TX + NC. Biden won 306-232 narrowly.
**Causes**:
- **NON-RESPONSE BIAS** — Trump voters less likely to participate in polls (distrust of media/establishment)
- **EDUCATION WEIGHTING** — pollsters historically didn't weight by education; non-college Whites became central to Trump coalition + were underrepresented in samples
- **"SHY TRUMP VOTER" / SOCIAL DESIRABILITY** — some Trump voters reluctant to admit support to pollsters (controversial; empirical research mixed on magnitude)
- **COVID-ERA effects 2020** — Trump voters less likely to be home + answering pollsters during stay-at-home orders
- **STATE POLLING POOR QUALITY** — academic + media organizations cut state polling investment
- **HOUSE EFFECTS** visible

### Step 4 — Broader context
Polling misses eroded TRUST IN POLLING + MEDIA institutions, gave critics of the press a ready example, and left many voters and analysts surprised by the results. They raised a broader question: how well can polls inform democratic accountability if they misjudge the electorate?

### Step 5 — Predict
- POLLING INDUSTRY would adopt reforms (and did by 2024)
- COMPETITION from PREDICTION MARKETS (Polymarket + Kalshi) would intensify
- Political analysts more cautious about probabilistic forecasts
- 2024 polling more accurate (Trump +1.5% popular vote within MOE for most aggregators)
      `
    },
    {
      id: 'govpubli6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: why the polls missed**`,
      exercise: {
        questions: [
          {
            question: "According to the worked example, why did leaving out education weighting cause polls to underestimate Trump in 2016 and 2020?",
            options: [
                "College-educated voters were far less likely than others to answer polls",
                "Non-college White voters, central to his coalition, were underrepresented",
                "Pollsters gave too much weight to rural voters, who favored Democrats",
                "Voters with college degrees hid their support for Trump from pollsters"
            ],
            correctAnswer: 1,
            explanation: "The worked example says pollsters historically did not weight by education, while non-college White voters became central to Trump's coalition and were underrepresented in samples. It does not say college graduates avoided polls; rural voters favored Trump, not his opponents; and the 'shy Trump voter' idea is a separate, contested explanation about social desirability."
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-3',
      type: 'text' as const,
      content: `
## Worked Example 2: How to Evaluate Poll Quality

When evaluating any poll, check:

### Critical Quality Indicators

| Criterion | What to Check |
|---|---|
| **POLLSTER REPUTATION** | Pew + NYT/Siena + ABC/WaPo + Marquette + Quinnipiac + Marist = high-quality reference standards; AAPOR membership; transparent methodology |
| **SAMPLE SIZE (n)** | Larger n = smaller MOE; n=1000 → MOE ≈ ±3.1%; n=500 → ±4.4%; n=100 → ±9.8% |
| **MARGIN OF ERROR (MOE)** | At what confidence level (typically 95%); only accounts for sampling error; does NOT account for non-sampling error |
| **METHODOLOGY** | Phone (RDD) vs cellphone-included vs online probability panel (Pew ATP, NORC AmeriSpeak, Ipsos KnowledgePanel) vs online opt-in with weighting |
| **SAMPLE COMPOSITION** | All adults vs registered voters vs likely voters; demographic weighting transparency |
| **DATES (FIELD PERIOD)** | Recent (last 1-2 weeks) vs old; events between field period + reading change context |
| **QUESTION WORDING** | Exact wording matters enormously ("welfare" vs "assistance"; "death tax" vs "estate tax") |
| **QUESTION ORDER** | Earlier questions can prime later responses |
| **SPONSOR** | Independent academic/media vs partisan/advocacy groups (different incentives) |
| **HOUSE EFFECTS** | Does this pollster systematically lean (Rasmussen → GOP; Civiqs → Dem; etc.) |

### Red Flags

- **PUSH POLLS** (disguised negative campaigning) — banned by AAPOR
- **TINY SAMPLES** (<300) with implausibly precise claims
- **SPONSOR-FRIENDLY RESULTS** (poll commissioned by candidate/group + showing them ahead) — treat skeptically
- **OUTDATED FIELD PERIOD** (poll from weeks ago presented as current)
- **CHERRY-PICKED CROSSTABS** (presenting only favorable subgroups)
- **OPT-IN INTERNET POLLS** without weighting (Drudge online polls)
- **SINGLE OUTLIER POLLS** — wait for confirmation; trust AGGREGATORS over individual polls

### Use Aggregators

- **REALCLEARPOLITICS** — simple average
- **FIVETHIRTYEIGHT** (closed 2025) — weighted by quality
- **SILVER BULLETIN** (Nate Silver post-538)
- **NYT UPSHOT** — quality polling + analysis
- **THE ECONOMIST FORECAST** — Andrew Gelman + Merlin Heidemanns probabilistic
- **DECISION DESK HQ + RACE TO THE WH**
- **POLYMARKET + KALSHI** — prediction markets
      `
    },
    {
      id: 'govpubli6-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: judging poll quality**`,
      exercise: {
        questions: [
          {
            question: "A poll used a loaded question that called the estate tax a 'death tax.' According to the evaluation table, does the poll's reported margin of error capture the bias this wording creates?",
            options: [
                "Yes, because the margin of error covers every source of poll error",
                "Yes, as long as the sample is larger than 1,000 respondents",
                "No, because wording bias only matters in polls of fewer than 300 people",
                "No, because the margin of error covers only random sampling error"
            ],
            correctAnswer: 3,
            explanation: "The table says the margin of error accounts ONLY for sampling error, not for non-sampling error such as question wording ('death tax' vs 'estate tax'). A larger sample shrinks sampling error but does not remove wording bias, and wording matters in polls of every size."
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-4',
      type: 'text' as const,
      content: `
## Worked Example 3: Climate Change Partisan Opinion Gap

### Background
Pew (2023): 78% of Democrats vs 23% of Republicans call climate change a major threat, one of the largest partisan gaps on any major issue.

### Step 1: Question type
Factual interpretation + political consequences of a partisan opinion gap on a scientific and policy issue.

### Step 2: Relevant concepts
PARTY IDENTIFICATION as perceptual screen + motivated reasoning + partisan sorting + elite cues + framing + polarization.

### Step 3: Apply
**HOW DID THE GAP EMERGE?**
- 1988: GHW Bush campaigned on addressing the greenhouse effect; 2008: GOP nominee McCain backed cap-and-trade
- 2010: cap-and-trade stalled in the Senate
- After 2010, Republican leaders and conservative groups increasingly opposed climate regulation as too costly for the economy and energy jobs, while Democratic leaders and environmental groups pressed for faster action
- Policy has swung with each administration: Trump withdrew from the Paris Agreement (2017), Biden rejoined it (2021) and signed the IRA's clean-energy spending (2022), and Trump withdrew again (2025)

**WHAT DRIVES THE GAP?**
- MOTIVATED REASONING: partisans weigh the same evidence differently depending on what it implies for their side's policies
- ELITE CUES: voters follow signals from their party's leaders and media, which diverged after 2010
- INTEREST GROUP ALLIANCES: fossil-fuel producers align more with Republicans; environmental groups and clean-energy firms with Democrats
- IDEOLOGY: many climate policies rely on government regulation, which conflicts with free-market conservatism (conservatives more often favor nuclear power, innovation or market-based approaches)
- GEOGRAPHY: energy-producing and rural areas bear more of the costs of regulation; urban and coastal areas lean toward action
- FEDERALISM: states such as California act on their own while others resist

### Step 4: Broader context
Climate is a leading example of PARTISAN POLARIZATION (EK 2.3.A.1): a once-bipartisan issue now divides the parties. Long-term policy is hard to sustain when control of the White House changes hands, and each party's voters tend to reward its current position.

### Step 5: Predict
- Federal climate policy will keep OSCILLATING with changes in party control
- STATE-LEVEL policy will keep varying widely
- Generational replacement could narrow the gap (younger Republicans express more concern than older ones)
      `
    },
    {
      id: 'govpubli6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Cognitive psychology framework by Kunda 1990 + Lodge + Taber 2000 — TENDENCY TO PROCESS INFORMATION in ways that confirm prior BELIEFS or IDENTITIES.",
            answer: 'motivated reasoning',
            acceptableAnswers: ['motivated reasoning', 'Motivated reasoning', 'Motivated Reasoning'],
            hint: 'Differential standards for accepting vs rejecting information; central to political psychology; explains why partisans see same data differently (economic perceptions through partisan lens); explains why many Republicans told pollsters they doubted the 2020 result; explains climate denial concentrated among Reps; explains COVID vaccine refusal correlated with Rep ID; explains hostile media perception (both sides see media as biased against them).'
          }
        ]
      }
    },
    {
      id: 'govpubli6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-STEP PUBLIC OPINION ANALYSIS FRAMEWORK to evaluate why GUN CONTROL POLICY OFTEN FAILS DESPITE 80%+ PUBLIC SUPPORT for UNIVERSAL BACKGROUND CHECKS.",
            options: [
              "Intense, organized gun-rights voters outweigh a diffuse majority, and the Senate filibuster, safe districts and the Heller line of cases filter out new national limits.",
              "Background checks lack majority support in either party, and the Constitution bars Congress from regulating firearms sales under the Commerce Clause.",
              "Supporters of background checks are the more intense and better-organized side, and the House filibuster blocks bills that pass the Senate.",
              "Most states, including Texas and Florida, have already adopted universal background checks, so Congress sees no need to act and the Supreme Court has upheld every gun law since Heller.",
            ],
            correctAnswer: 0,
            explanation: 'Universal background checks have polled above 80 percent for years, yet Congress has not passed them. Intensity explains part of the gap: gun-rights supporters are fewer but far more likely to vote, give and contact officials on this single issue. Institutional filters explain the rest: the Senate\'s 60-vote cloture rule stopped the Manchin-Toomey bill in 2013, members in safe districts fear primary challenges more than general-election voters, and Heller (2008) and McDonald (2010) recognized an individual right that limits some regulation. This is Madison\'s filtering design at work. Supporters of checks are not the more intense side, the House has no filibuster, Congress can regulate gun sales under the Commerce Clause, and Texas and Florida have no universal-check law.'
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-5',
      type: 'text' as const,
      content: `
## Foundational Documents on Public Opinion

### Federalist 10 (Madison, 1787)

**On factions + majority tyranny:**
- DEFINED FACTION = "a number of citizens, whether amounting to a majority or a minority of the whole, who are united and actuated by some common impulse of passion, or of interest, adversed to the rights of other citizens, or to the permanent and aggregate interests of the community"
- IDENTIFIED CAUSES OF FACTION = "sown in the nature of man" — different opinions, attachments, interests
- REJECTED ELIMINATING FACTIONS (would require destroying liberty)
- ARGUED LARGE REPUBLIC + REPRESENTATION + DIVERSITY would CONTROL faction effects
- Multiple factions in extended republic CHECK each other — no single majority can dominate
- REPRESENTATIVES "REFINE AND ENLARGE" public views via deliberation

**Connection to public opinion**: Madison saw public opinion as POTENTIALLY DANGEROUS (passions could overwhelm interests) + designed institutions to FILTER + DELIBERATE rather than directly implement.

### Federalist 51 (Madison)

**On checks and balances as a filter on majorities (EK 1.6.A.2):**
- SEPARATION OF POWERS gives each branch its own will and powers
- CHECKS AND BALANCES — "ambition must be made to counteract ambition"
- "If men were angels, no government would be necessary" — government must control the governed AND itself
- Multiple branches + federalism mean a passing majority must win several institutions before its opinion becomes policy

### Federalist 78 (Hamilton)

**On judicial independence from public opinion:**
- LIFETIME TENURE for judges
- COUNTER-MAJORITARIAN role to protect rights against majorities
- Judiciary "least dangerous branch" but must be insulated to perform constitutional duty
      `
    },
    {
      id: 'govpubli6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Madison's Federalist essay (1787) on FACTIONS, MAJORITY TYRANNY, and the EXTENDED REPUBLIC remedy through representation + diversity.",
            answer: 'Federalist 10',
            acceptableAnswers: ['Federalist 10', 'Federalist No. 10', 'Federalist No 10', 'Federalist Number 10', 'Federalist Paper 10', 'Federalist Paper No. 10', 'F10', '10', 'No. 10'],
            hint: 'Famous defense of large republic; defined faction = "number of citizens... united and actuated by some common impulse of passion, or of interest, adversed to the rights of other citizens, or to the permanent and aggregate interests of the community"; rejected eliminating factions (would require destroying liberty); argued large republic + representation + diversity controls faction effects via multiple checking factions.'
          },
          {
            prompt: "Madison's required Federalist essay arguing that separation of powers and checks and balances let 'ambition... counteract ambition' to control abuses by majorities.",
            answer: 'Federalist 51',
            acceptableAnswers: ['Federalist 51', 'Federalist No. 51', 'Federalist No 51', 'Federalist Number 51', 'F51', 'Federalist Paper 51', '51'],
            hint: '"If men were angels, no government would be necessary" (EK 1.6.A.2).'
          }
        ]
      }
    },
    {
      id: 'govpubli6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each FOUNDATIONAL DOCUMENT to its CONNECTION TO PUBLIC OPINION.**`,
      exercise: {
        dropdowns: [
          {
            label: "FEDERALIST 10 (Madison) — controlling FACTIONS via EXTENDED REPUBLIC + REPRESENTATION + DIVERSITY: ___",
            options: ['Large republic + representation refines + enlarges public views; multiple factions check each other', 'A large republic cannot reflect the people and will swallow the states', 'Separation of powers + checks and balances let ambition counteract ambition', 'Lifetime tenure for judges; counter-majoritarian role protecting rights against majorities', 'Bill of Rights specifically enumerates limits on government action against individuals']
          },
          {
            label: "FEDERALIST 78 (Hamilton) — JUDICIAL INDEPENDENCE from public opinion via LIFETIME TENURE; COUNTER-MAJORITARIAN role: ___",
            options: ['Large republic + representation refines + enlarges public views; multiple factions check each other', 'A large republic cannot reflect the people and will swallow the states', 'Separation of powers + checks and balances let ambition counteract ambition', 'Lifetime tenure for judges; counter-majoritarian role protecting rights against majorities', 'Bill of Rights specifically enumerates limits on government action against individuals']
          }
        ],
        correctAnswers: ['Large republic + representation refines + enlarges public views; multiple factions check each other', 'Lifetime tenure for judges; counter-majoritarian role protecting rights against majorities'],
        hint1: 'FEDERALIST 10 — Madison\'s most famous essay; defines FACTION; rejects eliminating (would require destroying liberty); identifies CAUSES "sown in the nature of man"; argues LARGE REPUBLIC + REPRESENTATION (not direct democracy) + DIVERSITY OF INTERESTS solves problem; "REFINE AND ENLARGE the public views"; multiple factions in extended republic CHECK each other.',
        hint2: 'FEDERALIST 78 — Hamilton on judiciary; LIFETIME TENURE for federal judges; COUNTER-MAJORITARIAN role to protect RIGHTS against MAJORITIES; "LEAST DANGEROUS BRANCH" (judges have no purse + no sword) but must be INSULATED from public opinion to perform constitutional duty; foundational for judicial independence; explains Marshall Court self-aware of public opinion (Marbury 1803) vs Roberts protection of ACA (NFIB 2012) to preserve legitimacy vs Dobbs 2022 reversed Roe DESPITE ~60% public support.'
      }
    },
    {
      id: 'govpubli6-content-6',
      type: 'text' as const,
      content: `
### Brutus No. 1 (Anti-Federalist, 1787)

**The opposing view of public opinion:**
- A free republic must be SMALL so representatives know and share the views of the people
- A LARGE republic cannot reflect public opinion; distant representatives will not be trusted
- Warned that the Necessary and Proper and Supremacy clauses would let the national government swallow the states
- Popular-democratic theory: government should stay close to, not filter, public opinion (EK 1.3.A.2)

> 🔑 Key takeaway: Strong public opinion answers name the concept, apply it to the specific facts, and connect it to the larger system. The worked examples show the pattern: nonresponse among non-college voters explained the 2016 and 2020 polling misses; a poll's margin of error covers only random sampling error, never wording or selection bias; and elite cues plus motivated reasoning turned climate change from a bipartisan issue into a partisan one. The founders disagreed about how much public opinion should rule. Madison (Federalist 10 and 51) designed institutions to filter and slow majorities, Hamilton (Federalist 78) insulated judges from opinion, and Brutus No. 1 argued that only a small republic could stay close to the people.
      `
    },
    {
      id: 'govpubli6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each FOUNDATIONAL DOCUMENT to its CONNECTION TO PUBLIC OPINION.**`,
      exercise: {
        dropdowns: [
          {
            label: "BRUTUS No. 1 (Anti-Federalist) — warned against a large, centralized republic far from the people: ___",
            options: ['Large republic + representation refines + enlarges public views; multiple factions check each other', 'A large republic cannot reflect the people and will swallow the states', 'Separation of powers + checks and balances let ambition counteract ambition', 'Lifetime tenure for judges; counter-majoritarian role protecting rights against majorities', 'Bill of Rights specifically enumerates limits on government action against individuals']
          }
        ],
        correctAnswers: ['A large republic cannot reflect the people and will swallow the states'],
        hint1: 'BRUTUS No. 1 — the required Anti-Federalist document; argued a free republic must be small so representatives share the views of the people, and that the national government would absorb the states (EK 1.3.A.2).'
      }
    }
  ]
}
