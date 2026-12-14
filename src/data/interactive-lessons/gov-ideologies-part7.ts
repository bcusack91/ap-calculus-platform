export const govIdeologiesPart7Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol7-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield concepts (ideology spectrum + Nolan chart + socialization + polarization) |
| Major realignments (1932 + 1964-1980 + 1980 + 2016) |
| Required AP foundational documents (Federalist 10, Brutus 1, Letter from Birmingham Jail) |
| AP FRQ strategy for ideology questions |
| Sprint terms |

> 🔑 Key idea: This review part pulls the unit together: the left-right spectrum and the Nolan chart, the core American ideologies, how socialization forms ideology and how polls measure it, how ideology shapes economic policy and the courts, the realignments that built today's party coalitions, and the forms of polarization. It also reviews the foundational documents most useful for ideology arguments (Federalist 10, Brutus 1, the Letter from Birmingham Jail and others) and how to write the argument essay.
      `
    },
    {
      id: 'govideol7-content',
      type: 'text' as const,
      content: `
## High-Yield Concepts

### Ideological Spectrum + Nolan Chart

**LEFT-RIGHT 1-D SPECTRUM:**

\`RADICAL ← LIBERAL ← MODERATE ← CONSERVATIVE ← REACTIONARY\`

- RADICAL — fundamental + rapid change of existing system
- LIBERAL — change + reform within system; active government for social/economic equality
- MODERATE — center; pragmatic; mixed positions
- CONSERVATIVE — preserve traditions + limited government in economy
- REACTIONARY — restore earlier social/political order

**NOLAN CHART 2-D (David Nolan, a Libertarian Party founder):**
- ECONOMIC axis (more vs less government regulation/redistribution)
- PERSONAL/SOCIAL axis (more vs less government regulation of individual behavior)
- 4 QUADRANTS:
  - LIBERAL/PROGRESSIVE = economic intervention + personal freedom (modern Dems)
  - CONSERVATIVE = economic freedom + personal regulation (modern Reps)
  - LIBERTARIAN = economic freedom + personal freedom (Cato Institute, Reason, Libertarian Party)
  - AUTHORITARIAN/STATIST/POPULIST = economic intervention + personal regulation (some left + some right + populists)

### Core American Ideologies

| Ideology | Government in Economy | Government in Personal Life | Examples |
|---|---|---|---|
| MODERN LIBERALISM | ACTIVE — regulation + redistribution + safety net | LIMITED — protect personal autonomy | New Deal, Great Society, Obama, Biden |
| MODERN CONSERVATISM | LIMITED — free market + tax cuts | ACTIVE — traditional values + religious morality | Reagan Revolution, Heritage Foundation, Bush 43 |
| LIBERTARIANISM | LIMITED — free market + minimal regulation | LIMITED — personal autonomy on all issues | Cato Institute, Reason, Libertarian Party, Rand Paul |
| PROGRESSIVISM | VERY ACTIVE — strong regulation + universal programs (M4A + Green New Deal + free college) | LIMITED — protect autonomy + civil rights | Bernie Sanders, AOC, Elizabeth Warren, Justice Democrats |
| POPULISM (left-wing) | ACTIVE — anti-elite economic programs | Mixed | Bernie Sanders + Occupy Wall Street |
| POPULISM (right-wing) | Mixed (anti-elite + anti-globalization) | ACTIVE — traditional values + nationalism | Trump MAGA + Tea Party |
| SOCIALISM | EXTENSIVE — government ownership/control | Varies | Democratic Socialists of America (DSA) |
      `
    },
    {
      id: 'govideol7-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: the Nolan chart**`,
      exercise: {
        questions: [
          {
            question: "On the Nolan chart, a voter who wants less government regulation of the economy AND less government regulation of personal behavior belongs in which quadrant?",
            options: [
                "The progressive quadrant",
                "The libertarian quadrant",
                "The conservative quadrant",
                "The statist quadrant"
            ],
            correctAnswer: 1,
            explanation: "The Nolan chart's LIBERTARIAN quadrant combines economic freedom with personal freedom (Cato Institute, Libertarian Party). Liberals or progressives pair economic intervention with personal freedom, conservatives pair economic freedom with regulation of personal behavior, and the authoritarian or statist quadrant favors government intervention in both."
          }
        ]
      }
    },
    {
      id: 'govideol7-content-2',
      type: 'text' as const,
      content: `
### Political Socialization Agents (in order of typical influence)

1. **FAMILY** — strongest predictor of party identification + ideology; ~70% of children share parents' party
2. **EDUCATION** — formal schooling + civic education + college experience; college graduates more likely liberal on social issues + Democratic
3. **RELIGION** — denomination + religious attendance; evangelical = strongly Republican; nones = strongly Democratic
4. **PEERS** — friends + workplace + neighbors + community
5. **MEDIA** — news + entertainment + social media; partisan echo chambers
6. **GENERATIONAL EVENTS** — Great Depression (Dem), WWII (silent gen consensus), 1960s (Boomer split), 9/11 (millennial), Great Recession + Obama (younger Dem), COVID + Trump (Gen Z partisan)
7. **GEOGRAPHY** — urban (Dem) vs suburban (mixed) vs rural (Rep); regional variation
8. **RACE/ETHNICITY + GENDER** — Black + Hispanic = Dem majority; women = Dem majority; gender gap

### Polling

- **RANDOM SAMPLING** — every member of population has equal probability of selection
- **MARGIN OF ERROR** — typically ±3-4% for n≈1000; smaller samples = larger MOE; reported at 95% confidence
- **PROBABILITY vs OPT-IN** — probability samples (random digit dial, address-based) vs increasingly common online opt-in panels
- **HISTORIC FAILURES** — Literary Digest 1936 (predicted Landon over FDR; biased sample of car/phone owners during Depression); Truman-Dewey 1948 ("Dewey Defeats Truman" headline; quota sampling failed); 2016 + 2020 (underestimated Trump support; non-response bias among Trump voters)
- **EXIT POLLS** — surveys after voting; demographic breakdowns; subject to selection bias + early voting omission

### Economic Policy Ideologies

| Approach | Theory | Policy Tools | Associated Ideology |
|---|---|---|---|
| **KEYNESIAN** | Aggregate demand drives output; recessions = demand failure | Fiscal stimulus + countercyclical spending + monetary easing | LIBERAL — FDR New Deal, Obama ARRA, Biden ARP |
| **SUPPLY-SIDE / TRICKLE-DOWN** | Tax cuts + deregulation boost investment + work + growth | Cuts to top marginal + corporate + capital gains tax rates + deregulation | CONSERVATIVE — Reagan, Bush 43, Trump TCJA |
| **MONETARIST** | Inflation = monetary phenomenon (Friedman) | Money supply control via Fed; rules-based monetary policy | LIBERTARIAN/CONSERVATIVE |
      `
    },
    {
      id: 'govideol7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Strongest single AGENT OF POLITICAL SOCIALIZATION — the main reason many children grow up sharing their parents' party identification.",
            answer: 'family',
            acceptableAnswers: ['family', 'Family', 'parents', 'Parents'],
            hint: 'First + most enduring agent; transmits party identification + ideology + religious affiliation; explains why children typically inherit parents\' partisanship; weakened by college experience + generational events + new media environments.'
          },
          {
            prompt: "Polling failure of 1936 — magazine's straw poll predicted Alf Landon would defeat FDR in landslide, but FDR won 46/48 states; biased sample of car/phone owners during Depression.",
            answer: 'Literary Digest',
            acceptableAnswers: ['Literary Digest', 'literary digest', 'The Literary Digest', 'Literary Digest 1936'],
            hint: 'Sent 10 million postcards to subscribers + car owners + telephone listings; received 2.4M responses (massive sample but biased toward wealthier Republicans during Depression); FDR won 46-2 (60.8%); magazine folded soon after; demonstrated importance of RANDOM SAMPLING over LARGE SAMPLE SIZE; replaced by GALLUP + scientific polling.'
          }
        ]
      }
    },
    {
      id: 'govideol7-content-3',
      type: 'text' as const,
      content: `
### Ideology and the Courts

| Concept | Meaning | Example |
|---|---|---|
| **JUDICIAL ACTIVISM** | Judicial review lets courts overturn existing precedent or invalidate legislative or executive acts (EK 2.11.A.1) | Brown 1954 overturned Plessy |
| **JUDICIAL RESTRAINT** | Judicial review should be constrained to decisions that adhere to existing precedent (EK 2.11.A.1) | Deferring to laws passed by the elected branches |
| **STARE DECISIS** | Following precedent in cases with similar facts (EK 2.9.A.1) | Lower courts applying Supreme Court rulings |
| **APPOINTMENTS** | Ideological changes in the Court's composition can lead it to set new precedents or reject old ones (EK 2.9.A.2) | Dobbs 2022 overruled Roe after three new appointments |

### Major Realignments

1. **1932 NEW DEAL REALIGNMENT** — FDR built urban + labor + Catholic/Jewish immigrant + Black + Southern White + Western Dem coalition; ended Republican Era 1860-1932; durable until Civil Rights Movement
2. **1964-1980 SOUTHERN SHIFT** — CRA 1964 + VRA 1965 + LBJ "we have lost the South for a generation"; White South gradually moved Dem → Rep; complete by 1990s; permanent
3. **1980 REAGAN REVOLUTION** — added religious right + Reagan Democrats (white working-class who switched from Dem to Rep); broke labor union dominance of Dem coalition
4. **2016 EDUCATIONAL REALIGNMENT** — Trump diploma divide; White college grads → Dem; White non-college → Rep; Hispanic + Asian shifts toward GOP partially compensate Dem losses among Whites; 2024 confirmed pattern

### Polarization

| Type | Definition | Evidence |
|---|---|---|
| **ELITE POLARIZATION** | Politicians + activists more polarized than voters | DW-NOMINATE scores 1879-present show Congress at historic polarization since 2010 |
| **MASS POLARIZATION** | Ordinary voters polarized | Mixed evidence; Pew studies show issue polarization growing modestly |
| **PARTISAN SORTING** | Voters' ideology better aligned with party (fewer liberal Reps + conservative Dems) | Strong evidence; Southern Whites realigned; Northeast Republicans rare |
| **AFFECTIVE POLARIZATION** | Negative feelings toward outparty grow regardless of issues | Strong + accelerating; ANES feeling thermometers; partisan dating + workplace + neighborhood preferences |
| **PEW POLITICAL TYPOLOGY** | Periodic Pew study of 9 distinct ideological groups (e.g., Faith + Flag Conservatives, Populist Right, Ambivalent Right, Stressed Sideliners, Outsider Left, Democratic Mainstays, Establishment Liberals, Progressive Left) | Reveals intra-party diversity; current Pew typology updated 2021 |
      `
    },
    {
      id: 'govideol7-quiz',
      type: 'multiple-choice' as const,
      content: `**AP-Style Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What are the THREE MAJOR REALIGNMENTS of American politics since 1932 + their coalitional consequences?",
            options: [
              "The 1932 New Deal coalition, the post-1964 Southern shift to the GOP, and the 2016 education divide each reordered which groups anchor the two parties.",
              "The 1932 Republican revival, the post-1964 Northern shift to the Democrats, and the 2016 regional divide each left the parties' core groups unchanged.",
              "The 1896 Populist wave, the 1912 Bull Moose split, and the 1948 Dixiecrat revolt are the only realignments to reorder party coalitions since 1932.",
              "The 1932, 1964 and 2016 elections were ordinary swings, since realignments are permanent and no coalition change has lasted since 1932.",
            ],
            correctAnswer: 0,
            explanation: 'Three realignments reordered which groups anchor each party. In 1932 Franklin Roosevelt\'s New Deal built a Democratic coalition of labor, urban Catholic and Jewish voters, Black voters and white Southerners that lasted into the 1960s. After the Civil Rights Act of 1964 and the Voting Rights Act of 1965, white Southerners moved to the Republican Party (Goldwater carried five Deep South states in 1964, and by the 1990s the South was a Republican base), while Black voters became the most loyal Democrats. After 2016 education became a central divide, with college-educated white voters moving Democratic and white voters without a degree moving Republican. The 1932 shift helped Democrats, not Republicans, and these changes have lasted.'
          }
        ]
      }
    },
    {
      id: 'govideol7-content-4',
      type: 'text' as const,
      content: `
## Required AP Foundational Documents (Ideology-Relevant)

| Document | Year | Author | Ideological Significance |
|---|---|---|---|
| **DECLARATION OF INDEPENDENCE** | 1776 | Jefferson + Continental Congress | Natural rights + social contract + right of revolution; Enlightenment liberal foundation |
| **CONSTITUTION** | 1787-1788 | Convention delegates | Republican government + separation + federalism + Bill of Rights compromise; Federalist + Anti-Federalist tensions baked in |
| **FEDERALIST 10** | 1787 | Madison | Large republic controls FACTION better than small republic |
| **FEDERALIST 51** | 1788 | Madison | Separation + checks and balances; "ambition counteract ambition"; "if men were angels" |
| **FEDERALIST 70** | 1788 | Hamilton | Energetic single executive necessary; energy + dispatch + responsibility + secrecy |
| **FEDERALIST 78** | 1788 | Hamilton | Judicial review necessary; judiciary "least dangerous branch" with neither sword nor purse |
| **BRUTUS 1** | 1787 | Anti-Federalist (likely Robert Yates) | Large republic CANNOT preserve liberty; federal government will absorb states; need Bill of Rights |
| **LETTER FROM BIRMINGHAM JAIL** | 1963 | MLK Jr. | Defense of nonviolent direct action + civil disobedience; cites Augustine that "an unjust law is no law at all"; structural injustice critique |
| **THE WEALTH OF NATIONS** (core principles; added to the required list for 2026-27) | 1776 | Adam Smith | Free enterprise + free markets + limited government role in the economy; the CED ties the core American value of free enterprise to Smith |
      `
    },
    {
      id: 'govideol7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each REQUIRED AP FOUNDATIONAL DOCUMENT to its key argument.**`,
      exercise: {
        dropdowns: [
          {
            label: "BRUTUS 1 (Anti-Federalist Oct 1787) — large republic CANNOT preserve liberty; federal government will absorb states; need Bill of Rights: ___",
            options: ['Faction', 'Separation of powers + checks', 'Energetic single executive', 'Judicial review', 'Anti-Federalist warning about large republic', 'Civil disobedience + nonviolent direct action']
          },
          {
            label: "LETTER FROM BIRMINGHAM JAIL (MLK Jr. April 16 1963) — defense of nonviolent direct action + 'unjust law is no law at all' (Augustine) + critique of white moderate: ___",
            options: ['Faction', 'Separation of powers + checks', 'Energetic single executive', 'Judicial review', 'Anti-Federalist warning about large republic', 'Civil disobedience + nonviolent direct action']
          }
        ],
        correctAnswers: ['Anti-Federalist warning about large republic', 'Civil disobedience + nonviolent direct action'],
        hint1: 'BRUTUS 1 (likely Robert Yates) — Anti-Federalist Oct 18 1787 NY Journal; argued large republic too distant from people, federal taxation crowds out states, standing army threatens liberty, Necessary + Proper + Supremacy expansive readings will absorb states, federal judiciary swallows state courts; demanded BILL OF RIGHTS as ratification condition.',
        hint2: 'LETTER FROM BIRMINGHAM JAIL — written in margins of newspaper while jailed for violating Birmingham injunction April 16 1963; responded to 8 white moderate clergymen "Call for Unity" criticizing demonstrations; cites Augustine that "an unjust law is no law at all"; argues that waiting for justice means denying it and that injustice in one place threatens justice everywhere.'
      }
    },
    {
      id: 'govideol7-content-5',
      type: 'text' as const,
      content: `
## AP FRQ Strategy for Ideology Questions

**ARGUMENT ESSAY (FRQ #4):** Often asks about ideology + foundational documents — typical prompts: "Develop an argument that ___ (e.g., political parties effectively represent voter interests / OR / public opinion has too much influence on policymaking)" + must use at least one foundational document listed in the prompt (drawn from the 13 required documents for 2026-27).

**STRUCTURE:**
1. **THESIS** — clear claim that responds to the prompt with defensible position
2. **EVIDENCE** — at least 2 pieces of EVIDENCE; one MUST be from required foundational document; second can be from second document OR specific contemporary example
3. **REASONING** — explain HOW evidence supports thesis (don't just describe)
4. **RESPONSE TO ALTERNATIVE PERSPECTIVE** — concession/refutation/rebuttal
5. **CONCLUSION** — restate position

**SCAR ARGUMENT TEMPLATE:**
- **S**tate a defensible claim that answers the prompt
- **C**ite specific evidence (at least one required document listed in the prompt)
- **A**pply the evidence: explain how and why it supports the claim (your reasoning)
- **R**espond to an opposing or alternative perspective (refute, concede or rebut)

**SCOTUS COMPARISON FRQ (FRQ #3):** Compare a non-required case to a REQUIRED case (14 required cases — Marbury 1803, McCulloch 1819, US v. Lopez 1995, Engel 1962, Wisconsin v. Yoder 1972, Tinker 1969, NYT v. US 1971, Schenck 1919, Gideon 1963, McDonald 2010, Brown 1954, Citizens United 2010, Baker v. Carr 1962, Shaw v. Reno 1993). Identify constitutional clause + comparison + reasoning + impact.

**CONCEPT APPLICATION FRQ (FRQ #1):** Apply political concepts to a specific scenario; identify concept + describe + explain implications.

**QUANTITATIVE ANALYSIS FRQ (FRQ #2):** Interpret data table/chart/map; identify pattern + draw conclusion + connect to political concept.
      `
    },
    {
      id: 'govideol7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each REQUIRED AP FOUNDATIONAL DOCUMENT to its key argument.**`,
      exercise: {
        dropdowns: [
          {
            label: "FEDERALIST 10 (Madison Nov 22 1787) — large republic controls this danger better than small republic by enabling more diverse interests preventing majority oppression: ___",
            options: ['Faction', 'Separation of powers + checks', 'Energetic single executive', 'Judicial review', 'Anti-Federalist warning about large republic', 'Civil disobedience + nonviolent direct action']
          }
        ],
        correctAnswers: ['Faction'],
        hint1: 'F10 — defined faction as "a number of citizens, whether amounting to a majority or minority of the whole, who are united and actuated by some common impulse of passion, or of interest, adverse to the rights of other citizens"; cure must NOT remove cause (liberty) but CONTROL effects (large diverse republic).'
      }
    },
    {
      id: 'govideol7-content-6',
      type: 'text' as const,
      content: `
## Sprint Terms

- **POLITICAL IDEOLOGY** — coherent set of beliefs about government's proper role + human nature + resource distribution
- **POLITICAL SOCIALIZATION** — process by which individuals acquire political beliefs + values
- **PARTY IDENTIFICATION** — psychological attachment to political party
- **PARTISAN SORTING** — alignment of voter ideology with party identification
- **AFFECTIVE POLARIZATION** — negative feelings toward outparty
- **REALIGNMENT** — durable shift in party coalitions (1932, 1964-1980, 2016)
- **IDEOLOGUE** — voter with consistent ideological beliefs across issues
- **GENDER GAP** — difference in voting + opinions between men + women (women +Dem since 1980)
- **DIPLOMA DIVIDE** — gap in voting between college + non-college voters; central to 2016+ realignment
- **ISSUE OWNERSHIP** — perception that one party handles issues better (Dems = healthcare/education; Reps = economy/national security)
- **JUDICIAL ACTIVISM** — view that courts may overturn precedent or invalidate laws through judicial review
- **JUDICIAL RESTRAINT** — view that courts should adhere to existing precedent and defer to elected branches
- **STARE DECISIS** — following precedent in cases with similar facts
- **SUPPLY-SIDE / TRICKLE-DOWN** — economic theory that tax cuts + deregulation boost growth
- **KEYNESIAN** — fiscal stimulus during recessions to boost demand
- **NOLAN CHART** — 2-D ideological mapping (economic + personal axes; 4 quadrants)
- **NEW DEAL COALITION** — FDR's urban + labor + Catholic/Jewish + Black + Southern White + Western Dem alliance (1932-1968)
- **REAGAN DEMOCRATS** — White working-class who switched Dem → Rep starting 1980
- **TEA PARTY**: conservative populist movement 2009-2016; much of its base later backed Trump
- **MAGA** — Make America Great Again; Trump-era populist-nationalist Republican coalition 2016+

> 🔑 Key takeaway: Be able to place a position on the spectrum and on the Nolan chart, explain how liberals, conservatives and libertarians differ on the economy and personal freedom, and trace how family, schooling and events form ideology. Know why random sampling matters, how Keynesian and supply-side views differ, and how appointments move the Court between restraint and activism. Explain how the New Deal, the Southern shift and the 2016 education divide reordered the parties, and how elite, partisan and affective polarization differ. For the argument essay, use SCAR: state a defensible claim, cite a required document, apply the evidence with reasoning, and respond to an opposing view.
      `
    },
    {
      id: 'govideol7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Major REALIGNMENT in 1932 when FDR's response to Great Depression built urban + labor + Catholic + Jewish + Black + Southern White + Western Democratic coalition.",
            answer: 'New Deal',
            acceptableAnswers: ['New Deal', 'New Deal Realignment', 'new deal', 'New Deal coalition', '1932 New Deal'],
            hint: 'Ended REPUBLICAN ERA 1860-1932; critical elections 1932 + 1936; durable through Truman 1948 + JFK 1960 + LBJ 1964; began fracturing during Civil Rights era + completed transformation by Trump 2016.'
          }
        ]
      }
    },
    {
      id: 'govideol7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Argument Essay**`,
      exercise: {
        questions: [
          {
            question: "Develop an argument responding to the prompt: 'POLITICAL POLARIZATION HAS UNDERMINED AMERICAN DEMOCRACY.' Develop an argument that explains whether polarization has undermined democracy. In your essay use ONE piece of evidence from one of the following foundational documents listed in the prompt (FEDERALIST 10, FEDERALIST 51, BRUTUS 1) + ONE additional piece of evidence (another foundational document OR a contemporary example).",
            options: [
              "A defensible thesis using Federalist 10 on faction, a second piece of evidence such as affective polarization data, reasoning, and a response to an opposing view.",
              "A thesis restating the prompt, evidence from Federalist 10 on the Electoral College, a list of polarization statistics without explanation, and no response to opposing views.",
              "A thesis that takes no position, two quotations from the Federalist Papers with no explanation, a summary of 2024 news coverage, and a personal call for more civility.",
              "A defensible thesis using only contemporary examples like January 6, no foundational document as a piece of evidence, sound reasoning, and a summary of the opposing view.",
            ],
            correctAnswer: 0,
            explanation: 'A strong argument essay earns each rubric point: a defensible thesis, evidence from a listed document, a second piece of evidence, reasoning, and a response to an opposing view. Federalist 10 is useful because Madison expected faction and relied on a large, diverse republic to keep any one faction from dominating. A writer can argue that partisan sorting and affective polarization (for example, the sharp rise since 1960 in partisans who would object to a child marrying across party lines) weaken that safeguard, or argue that the system\'s checks have held. Either thesis is defensible if the reasoning explains how the evidence supports it. The other choices lack a position, a required document, real reasoning or a genuine response.'
          }
        ]
      }
    }
  ]
}
