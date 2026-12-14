export const govPublicOpinionPart7Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli7-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield concepts (polling fundamentals + political socialization + party ID + media effects + representation models + opinion-policy linkage) |
| AP foundational documents table (the 13 required documents) |
| Supreme Court cases and public opinion (required cases marked) |
| AP FRQ strategy for opinion + polling questions (SCAR template) |
| Sprint terms (50+ key vocabulary) |

> 🔑 Key idea: This review part gathers the unit's highest-yield ideas: how polls work and fail, how socialization and party identification shape opinion, how the media influence it, how representatives respond to it, and why majorities do not always get the policies they want. It ties those ideas to the required foundational documents and Supreme Court cases, gives one template (SCAR) for writing free-response answers, and ends with sprint terms for quick review.
      `
    },
    {
      id: 'govpubli7-content',
      type: 'text' as const,
      content: `
## High-Yield AP Concepts

### Polling Fundamentals (HIGHEST yield)

| Concept | Definition |
|---|---|
| **PUBLIC OPINION** | Aggregate of individual ATTITUDES + BELIEFS about politics + government + policy held by defined population at given time; NOT single unified view but DISTRIBUTION |
| **THREE DIMENSIONS** | SALIENCE (importance), INTENSITY (strength), STABILITY (durability) |
| **RANDOM SAMPLING** | Every member of population has EQUAL PROBABILITY of being selected; required for valid statistical inference |
| **MARGIN OF ERROR (MOE)** | Statistical range around poll result reflecting RANDOM SAMPLING ERROR; typically ±3% for n≈1000 at 95% confidence |
| **SAMPLING ERROR vs NON-SAMPLING ERROR** | Sampling = random variation (in MOE); Non-sampling = selection bias + non-response + social desirability + question wording (NOT in MOE) |
| **SELECTION BIAS** | Sample doesn't represent population (Literary Digest 1936) |
| **NON-RESPONSE BIAS** | Some groups less likely to respond (Trump voters 2016 + 2020) |
| **SOCIAL DESIRABILITY BIAS** | Respondents give socially "acceptable" answer (Bradley Effect 1982) |
| **HOUSE EFFECTS** | Pollsters' methodology systematically tilts results |
| **POLL TYPES** | Benchmark, tracking, exit, focus group, push polls (banned by AAPOR) |

### Political Socialization

| Concept | Definition |
|---|---|
| **POLITICAL SOCIALIZATION** | Lifelong process of acquiring political BELIEFS + VALUES + PARTY IDENTIFICATION |
| **8 AGENTS in order** | Family (~70% strongest) → education → religion → peers → media → generational events → geography → race/gender |
| **LIFECYCLE** | Childhood (0-12 family + school) → adolescence (13-17 peers + first opinions) → early adulthood (18-29 college/work + voting begins, beliefs loosen + restabilize) → middle adulthood (30-64 stabilization) → later adulthood (65+ most stable + highest turnout) |

### Party Identification

| Concept | Definition |
|---|---|
| **PARTY IDENTIFICATION (PID)** | Stable psychological attachment to political party formed via socialization; STRONGEST predictor of vote choice |
| **THE AMERICAN VOTER** (1960) | Campbell + Converse + Miller + Stokes — foundational PID research |
| **PARTY LOYALTY** | 90%+ of partisans vote for their party in presidential elections (up from 75% in 1960s) |
| **TRUE INDEPENDENTS** | Only ~10% of electorate (most "independents" lean + vote like partisans) |
| **MOTIVATED REASONING** | Tendency to PROCESS INFORMATION in ways confirming prior beliefs (Kunda 1990; Lodge + Taber 2000) |
| **PARTISAN SORTING** | Ideological + demographic + cultural alignment with party (Levendusky 2009; Mason 2018 "mega-identity") |
| **NEGATIVE PARTISANSHIP** | Voters motivated by FEAR/HATRED of opposing party more than support of own (Abramowitz) |
      `
    },
    {
      id: 'govpubli7-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: party identification**`,
      exercise: {
        questions: [
          {
            question: "Most voters who call themselves independents actually lean toward one party and vote like partisans. Which conclusion from the high-yield tables does this support?",
            options: [
                "Random sampling cannot work when many voters call themselves independents",
                "Political socialization ends once a voter turns eighteen and registers",
                "Party identification remains the strongest predictor of how people vote",
                "Salience, not party, is the best predictor of a voter's final choice"
            ],
            correctAnswer: 2,
            explanation: "The tables say PARTY IDENTIFICATION is the STRONGEST predictor of vote choice and that only about 10% of the electorate are true independents, since most 'independents' lean and vote like partisans. Random sampling still works when a population includes independents, socialization is lifelong, and salience is one dimension of opinion (importance), not the strongest predictor of the vote."
          }
        ]
      }
    },
    {
      id: 'govpubli7-content-2',
      type: 'text' as const,
      content: `
### Media Effects

| Concept | Definition |
|---|---|
| **AGENDA-SETTING** | Media tells us WHAT TO THINK ABOUT (issue salience) — McCombs + Shaw 1972 Chapel Hill Study |
| **FRAMING** | Media shapes HOW we think about issues (Tversky + Kahneman 1981 prospect theory) |
| **PRIMING** | Media shapes criteria voters use to evaluate (Iyengar + Kinder NEWS THAT MATTERS 1987) |
| **CULTIVATION THEORY** | Heavy TV viewers absorb worldview cues over time (Gerbner) |
| **MINIMAL EFFECTS** | Berelson + Lazarsfeld 1940s — campaigns + media REINFORCE rather than CONVERT |
| **HOSTILE MEDIA PERCEPTION** | Both partisans see same media as biased against their side (Vallone + Ross + Lepper 1985) |
| **PARTISAN MEDIA ECOSYSTEM** | Outlets with conservative audiences (Fox, talk radio) and liberal audiences (MSNBC); podcasts and social media increasingly central for younger voters |

### Representation Models

| Model | Theory |
|---|---|
| **DELEGATE** | Vote constituent preferences via polling/contacts |
| **TRUSTEE** | Vote informed judgment per Burke 1774 SPEECH TO ELECTORS OF BRISTOL |
| **POLITICO** | Blend delegate + trustee depending on issue salience (most common in practice) |

### Opinion-Policy Linkage

| Concept | Definition |
|---|---|
| **PRESIDENTIAL RESPONSIVENESS** | Presidents poll constantly + adjust messaging + sometimes policy; "permanent campaign" (Blumenthal); honeymoon periods + midterm losses |
| **CONGRESSIONAL RESPONSIVENESS** | Closer to constituents than presidents; delegate in safe districts; trustee on technical/non-salient; HOMESTYLE (Fenno) |
| **JUDICIAL RESPONSIVENESS** | LIFETIME TENURE insulates; but judges read newspapers + worry about LEGITIMACY; COUNTER-MAJORITARIAN DIFFICULTY (Bickel) |
| **INTENSITY vs NUMBERS** | Small intense minorities (NRA + AIPAC + AARP + evangelicals + PhRMA + teachers unions + trial lawyers + oil/gas) often beat large lukewarm majorities |
| **INSTITUTIONAL FILTERS** | Filibuster (60-vote Senate) + Electoral College + gerrymandering + judicial independence + federalism — all filter public preferences |
      `
    },
    {
      id: 'govpubli7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which COMBINATION of CONCEPTS would be MOST USEFUL for an AP FRQ asking 'Explain how PUBLIC OPINION affects PRESIDENTIAL DECISION-MAKING and identify TWO INSTITUTIONAL CONSTRAINTS that limit responsiveness'?",
            options: [
              "Approval ratings and the permanent campaign shape presidential choices, while congressional opposition and judicial review limit responsiveness.",
              "Presidents ignore approval ratings once elected, while the Electoral College and the 22nd Amendment limit how they respond to public opinion each year.",
              "Exit polls legally bind presidential choices, while the Federal Reserve and state governors are the only institutions that can limit responsiveness.",
              "The bully pulpit lets presidents set opinion rather than follow it, while lobbyists and pollsters are the institutional constraints on responsiveness.",
            ],
            correctAnswer: 0,
            explanation: 'Public opinion reaches presidents mainly through approval ratings: high approval helps a president pass legislation, and in the permanent campaign presidents poll constantly and adjust their messages, and sometimes their policies, to match. Institutional constraints limit how far they can respond: Congress can refuse to pass or fund their agenda, and courts can strike down their actions through judicial review. Presidents do not ignore approval once elected, exit polls bind no one, and the Federal Reserve and governors are not the only limits. The bully pulpit lets presidents shape opinion, but lobbyists and pollsters are not institutional constraints.'
          }
        ]
      }
    },
    {
      id: 'govpubli7-content-3',
      type: 'text' as const,
      content: `
## AP Foundational Documents (the 13 required)

| Document | Year | Author | Key Idea |
|---|---|---|---|
| **Declaration of Independence** | 1776 | Jefferson + Continental Congress | Consent of governed; right to alter/abolish; popular sovereignty foundation |
| **The Wealth of Nations** (core principles) | 1776 | Adam Smith | Free enterprise — self-interest, competition, limited regulation of the market (EK 4.1.A.1) |
| **Articles of Confederation** | 1781-89 | Continental Congress | Weak central; states sovereign; Shays' Rebellion exposed weakness; replaced by Constitution |
| **Constitution** (including the Bill of Rights and later amendments) | 1787 | Federal Convention | Madisonian design — separation + checks + federalism + representation; Article V supermajority change; Bill of Rights (1791) enumerates civil liberties |
| **Federalist 10** | 1787 | Madison | FACTIONS + EXTENDED REPUBLIC + REPRESENTATION + DIVERSITY check majority tyranny |
| **Brutus 1** | 1787 | Anti-Federalist (Robert Yates likely) | Anti-Federalist concerns about extended republic + national power; lost ratification but won Bill of Rights |
| **Federalist 39** | 1788 | Madison | The Constitution is partly national and partly federal, limiting concentration of power while giving multiple access points (EK 1.7.A.1) |
| **Federalist 51** | 1788 | Madison | Separation + checks: "ambition counteracting ambition"; "if men were angels..." |
| **Federalist 70** | 1788 | Hamilton | Energetic single executive; unity + duration + adequate powers + accountability |
| **Federalist 78** | 1788 | Hamilton | Judicial INDEPENDENCE + LIFETIME TENURE; counter-majoritarian role; "least dangerous branch" |
| **Emancipation Proclamation** | 1863 | Lincoln | Freed enslaved people in the states in rebellion; step toward the 13th Amendment (EK 3.12.A.1) |
| **Gettysburg Address** | 1863 | Lincoln | Reaffirmed equality and popular sovereignty — "government of the people, by the people, for the people" (EK 1.1.A.3) |
| **Letter from Birmingham Jail** | 1963 | MLK Jr | Justice + just vs unjust laws; civil rights nonviolent direct action |
      `
    },
    {
      id: 'govpubli7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each FOUNDATIONAL DOCUMENT to its CONNECTION TO PUBLIC OPINION.**`,
      exercise: {
        dropdowns: [
          {
            label: "FEDERALIST 10 — REJECTED eliminating factions; argued LARGE REPUBLIC + REPRESENTATION + DIVERSITY + multiple checking factions: ___",
            options: ['Madison defended extended republic + representation refining + enlarging public views', 'Madison argued separation of powers + checks and balances control abuses by majorities', 'Hamilton argued judiciary requires lifetime tenure + counter-majoritarian role + least dangerous branch', 'Brutus warned a large republic would be far from the people and swallow the states', 'Putnam documented declining civic engagement + social capital from TV + suburbanization']
          },
          {
            label: "FEDERALIST 51 — separation of powers + checks and balances; 'ambition must be made to counteract ambition': ___",
            options: ['Madison defended extended republic + representation refining + enlarging public views', 'Madison argued separation of powers + checks and balances control abuses by majorities', 'Hamilton argued judiciary requires lifetime tenure + counter-majoritarian role + least dangerous branch', 'Brutus warned a large republic would be far from the people and swallow the states', 'Putnam documented declining civic engagement + social capital from TV + suburbanization']
          }
        ],
        correctAnswers: ['Madison defended extended republic + representation refining + enlarging public views', 'Madison argued separation of powers + checks and balances control abuses by majorities'],
        hint1: 'FEDERALIST 10 — Madison\'s most famous essay (1787); defines FACTION = "number of citizens... united and actuated by common impulse of passion or interest, adversed to rights of other citizens or aggregate interests"; rejects eliminating factions (would destroy liberty); argues REMOVING CAUSES impossible + CONTROLLING EFFECTS via large republic + representation + diversity; multiple checking factions in extended republic; representatives "REFINE AND ENLARGE the public views"; THE central document on Madisonian institutional filtering of public opinion.',
        hint2: 'FEDERALIST 51 — Madison (1788); "if men were angels, no government would be necessary"; separation of powers and checks and balances control potential abuses by majorities (EK 1.6.A.2).'
      }
    },
    {
      id: 'govpubli7-content-4',
      type: 'text' as const,
      content: `
## Supreme Court Cases and Public Opinion (required cases unless marked)

| Case | Year | Public Opinion Connection |
|---|---|---|
| **Marbury v. Madison** | 1803 | Marshall established judicial review; politically savvy avoided confrontation with Jefferson |
| **McCulloch v. Maryland** | 1819 | National supremacy + implied powers; Marshall protected national bank against state opposition |
| **Brown v. Board of Education** | 1954 | Started CIVIL RIGHTS REVOLUTION; opinion shift followed (32% support school integration 1942 → 90%+ by 1995) |
| **Engel v. Vitale** | 1962 | School prayer; opposed by 70%+ Americans + over 60 years; SCOTUS acted counter-majoritarian |
| **Tinker v. Des Moines** | 1969 | Student speech rights; Vietnam War context shaped opinion |
| **NY Times v. United States** | 1971 | Pentagon Papers; press freedom + government accountability + Vietnam War credibility gap |
| **Roe v. Wade** (named in EK 3.9.A.2; not a required case) | 1973 | Abortion right; ~60% public support for Roe sustained 50 years; reversed by Dobbs 2022 |
| **Shaw v. Reno** | 1993 | Racial gerrymandering; affects public opinion translation through electoral geography |
| **United States v. Lopez** | 1995 | Limited federal commerce clause; shifted federalism balance; opinion divided on federal vs state power |
| **NY Times Co. v. Sullivan** (not required) | 1964 | Press freedom + actual malice standard; supports media's role in shaping opinion |
| **Citizens United v. FEC** | 2010 | Corporate political spending; affects media + advertising shaping opinion |
| **DC v. Heller** (not required) | 2008 | Individual right to bear arms; shifted gun policy debate despite 80%+ background check support |
| **Obergefell v. Hodges** (illustrative; not required) | 2015 | Same-sex marriage; opinion transformed dramatically (12% 1988 → 69% 2024; record 71% 2022-23) |
| **Dobbs v. Jackson Women's Health** (named in EK 3.9.A.2; not a required case) | 2022 | Overruled Roe even though about 60% supported Roe; mobilized abortion-rights voters; Court approval fell to about 40% in Gallup polling (2022) |
      `
    },
    {
      id: 'govpubli7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Concept by Bickel that JUDGES OVERRULING DEMOCRATIC MAJORITIES creates problem for democratic legitimacy.",
            answer: 'counter-majoritarian difficulty',
            acceptableAnswers: ['counter-majoritarian difficulty', 'Counter-majoritarian difficulty', 'counter majoritarian difficulty', 'Counter Majoritarian Difficulty'],
            hint: 'Alexander Bickel THE LEAST DANGEROUS BRANCH (1962); foundational concept in constitutional theory; addresses tension between LIFETIME-TENURED unelected judges striking down democratically-enacted laws + the claim that judiciary is "least dangerous branch" per Federalist 78; Roberts Court partly motivated by legitimacy concerns (NFIB v. Sebelius 2012 protected ACA partly to preserve legitimacy; Dobbs 2022 reversed Roe DESPITE ~60% public support for Roe).'
          }
        ]
      }
    },
    {
      id: 'govpubli7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each FOUNDATIONAL DOCUMENT to its CONNECTION TO PUBLIC OPINION.**`,
      exercise: {
        dropdowns: [
          {
            label: "FEDERALIST 78 — defended JUDICIAL INDEPENDENCE via LIFETIME TENURE + COUNTER-MAJORITARIAN role: ___",
            options: ['Madison defended extended republic + representation refining + enlarging public views', 'Madison argued separation of powers + checks and balances control abuses by majorities', 'Hamilton argued judiciary requires lifetime tenure + counter-majoritarian role + least dangerous branch', 'Brutus warned a large republic would be far from the people and swallow the states', 'Putnam documented declining civic engagement + social capital from TV + suburbanization']
          }
        ],
        correctAnswers: ['Hamilton argued judiciary requires lifetime tenure + counter-majoritarian role + least dangerous branch'],
        hint1: 'FEDERALIST 78 — Hamilton (1788); defended judicial INDEPENDENCE via LIFETIME TENURE for federal judges; COUNTER-MAJORITARIAN role to PROTECT RIGHTS against majorities; "LEAST DANGEROUS BRANCH" (no purse + no sword — depends on respect + legitimacy); foundational for judicial independence + judicial review; Marshall famously cited in Marbury 1803; explains Roberts Court\'s legitimacy concerns (NFIB protected ACA 2012; Dobbs 2022 reversed Roe despite ~60% support).'
      }
    },
    {
      id: 'govpubli7-content-5',
      type: 'text' as const,
      content: `
## AP FRQ Strategy: SCAR Template

For public opinion and polling FRQs, and for the argument essay, use SCAR:

### S: State a defensible claim
- Answer the prompt directly in one clear sentence
- Make the claim specific enough to be argued

### C: Cite specific evidence
- Name a required document or case, or specific course concepts (random sampling, margin of error, motivated reasoning, agenda-setting)
- Use specific poll results, dates, elections and examples from the stimulus or your own knowledge

### A: Apply the evidence
- Explain HOW and WHY each piece of evidence supports the claim (this is your reasoning)
- Don't just list concepts; show how they operate in the situation in the prompt

### R: Respond to an opposing view
- State an alternative perspective, then refute, concede or rebut it
- Connect to broader context (constitutional design, electoral accountability) when it strengthens the answer

### Common AP FRQ Question Stems

- "Describe one method political scientists use to measure public opinion + explain its limitations"
- "Explain how political socialization shapes individual political beliefs + identify two agents"
- "Describe one factor that affects the accuracy of public opinion polls + explain how it could be addressed"
- "Explain how a political ideology might affect a citizen's view of [policy area]"
- "Compare the views of [two ideologies] on [policy issue]"
- "Explain how public opinion affects [presidential/congressional/judicial] decision-making"
      `
    },
    {
      id: 'govpubli7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Four-step FRQ template used throughout this course: State a claim, Cite evidence, Apply the evidence, Respond to an opposing view.",
            answer: 'SCAR',
            acceptableAnswers: ['SCAR', 'scar', 'S.C.A.R.', 'SCAR template'],
            hint: 'Take the first letter of each step: S, C, A, R.'
          }
        ]
      }
    },
    {
      id: 'govpubli7-content-6',
      type: 'text' as const,
      content: `
## Sprint Terms (50+)

### Polling
- Public opinion
- Salience
- Intensity
- Stability
- Polling
- Random sampling
- Sample size
- Margin of error (MOE)
- Sampling error
- Non-sampling error
- Selection bias
- Non-response bias
- Social desirability bias
- Bradley Effect
- House effects
- Question wording
- Question order
- Push poll
- Benchmark poll
- Tracking poll
- Exit poll
- Focus group
- Deliberative poll
- Straw poll
- AAPOR (American Association for Public Opinion Research)

### Socialization + Party ID
- Political socialization
- Agents of socialization
- Family + education + religion + peers + media + generational events + geography + race/gender
- Party identification (PID)
- The American Voter (1960)
- Party loyalty
- True independents
- Cross-pressured voters
- Motivated reasoning
- Hostile media perception
- Partisan sorting
- Negative partisanship

### Media + Communication
- Mass media
- Partisan media
- Agenda-setting (McCombs + Shaw 1972)
- Framing (Tversky + Kahneman 1981)
- Priming (Iyengar + Kinder 1987)
- Cultivation theory (Gerbner)
- Minimal effects (Berelson + Lazarsfeld 1940s)
- Hostile media perception (Vallone + Ross + Lepper 1985)
- Podcasts and other long-form online media
- Echo chamber
- Filter bubble

### Representation + Policymaking
- Delegate model
- Trustee model (Edmund Burke 1774 Speech to Electors of Bristol)
- Politico model
- Permanent campaign (Blumenthal)
- Honeymoon period
- Midterm losses
- Homestyle (Fenno)
- Casework
- Counter-majoritarian difficulty (Bickel)
- Intensity vs numbers
- Institutional filters (filibuster + Electoral College + gerrymandering + judicial independence + federalism)
- Political action committee (PAC)
- Lobbyist
- Interest group

### Demographics
- Gender gap
- Diploma divide
- Generational divide
- Racial/ethnic patterns
- Religious patterns
- Regional patterns
- Income patterns
- Marital status patterns
- Union membership

### Foundational
- Federalist 10 (factions + extended republic)
- Federalist 39 (national + federal features)
- Federalist 51 (separation + checks)
- Federalist 70 (executive)
- Federalist 78 (judicial)
- Brutus 1 (Anti-Federalist)
- Letter from Birmingham Jail
- Bill of Rights
      `
    },
    {
      id: 'govpubli7-content-7',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: For the exam, be ready to explain how a random sample and a margin of error work and which errors the margin of error does not cover; why the family and party identification shape opinion so strongly; how agenda-setting, framing and priming work; and how delegates, trustees and politicos respond to constituents. Know why policy can diverge from majority opinion: intense minorities and institutional filters such as the filibuster, the Electoral College and judicial review. Connect these ideas to the founders' debate over public opinion in Federalist 10, 51 and 78 and Brutus No. 1, and write each answer with SCAR: state a claim, cite evidence, apply it, and respond to an opposing view.
      `
    },
    {
      id: 'govpubli7-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Theodore Roosevelt's term for PRESIDENTIAL PLATFORM used to shape PUBLIC OPINION via speeches + press conferences + SOTU + national addresses.",
            answer: 'bully pulpit',
            acceptableAnswers: ['bully pulpit', 'Bully Pulpit', 'Bully pulpit', 'the bully pulpit'],
            hint: 'TR coined term ("bully" = "excellent" in early 20th century slang); described use of presidential office to advocate ideas + shape public agenda; varies in effectiveness — depends on president\'s communication skills (Reagan + Obama strong; Carter + Bush II weaker); modern era complicated by partisan media ecosystem + declining presidential reach to non-supporters.'
          }
        ]
      }
    },
    {
      id: 'govpubli7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks: 'Use a FOUNDATIONAL DOCUMENT to explain how the FOUNDERS' DESIGN of GOVERNMENT INSTITUTIONS reflects a particular view of PUBLIC OPINION + POPULAR SOVEREIGNTY.' Construct a STRONG RESPONSE using the SCAR template.",
            options: [
              "Cite Federalist 10, explain that Madison saw majority faction as a danger, and connect representation and a large republic to filtering popular passions.",
              "Use Federalist 10, explain that Madison wanted direct democracy, and connect town meetings and frequent referendums to expressing public opinion.",
              "Cite Brutus 1, explain that Madison feared a strong executive, and connect the Electoral College to direct popular election of the president.",
              "Cite the Articles of Confederation, explain that Madison praised small republics, and connect state sovereignty to rule by local majorities.",
            ],
            correctAnswer: 0,
            explanation: 'State: the founders distrusted unfiltered popular passion and designed institutions to refine it. Cite: Federalist 10, where Madison defines a faction as a group whose interests are adverse to the rights of others and treats a majority faction as the greatest danger. Apply: since the causes of faction cannot be removed without destroying liberty, Madison controls its effects through representation, which filters opinion through elected officials, and a large republic, where many competing interests make a single majority faction less likely. Respond: Brutus No. 1 answered that a large republic would leave government too distant from the people. Madison opposed direct democracy, Brutus 1 was not his essay, and the Articles do not state his design.'
          }
        ]
      }
    }
  ]
}
