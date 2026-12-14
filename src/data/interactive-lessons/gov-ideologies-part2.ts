export const govIdeologiesPart2Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol2-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 2 of 7 — Key Processes**

---

| Section |
|---|
| Political socialization process (lifecycle stages) |
| Measuring ideology (PUBLIC OPINION POLLS — random sampling, sampling error, weighting, exit polls, tracking polls) |
| Ideology → policy (KEYNESIAN demand-side vs SUPPLY-SIDE / monetarist) |
| Ideology → the courts (judicial activism vs judicial restraint; appointments) |
| Federalism preference by ideology (devolution vs federal power) |

> 🔑 Key idea: This part follows ideology from formation to measurement to policy. Socialization shapes ideology across the life cycle, and young adulthood is the stage when shared events leave their strongest mark. Polls measure ideology, and they are accurate only when they use random samples. Ideology then shapes policy in three arenas: economic policy (Keynesian spending versus supply-side tax cuts), the courts (appointments and the debate over judicial activism versus judicial restraint) and federalism (whether power should rest with the states or the national government).
      `
    },
    {
      id: 'govideol2-content',
      type: 'text' as const,
      content: `
## Political Socialization — Lifecycle Stages

| Stage | Process |
|---|---|
| **CHILDHOOD (3-12)** | Initial PARTY IDENTIFICATION inherited from family — children develop diffuse positive attachment to country (flag, president); learn party labels from parents; rarely develop policy views |
| **ADOLESCENCE (13-18)** | PEER groups + SCHOOL increasingly influential; SOCIAL STUDIES + civic education; first awareness of political controversies; some break with family ideology (especially in liberal-leaning college-bound youth) |
| **YOUNG ADULTHOOD (18-29)** | College + entry into workforce + first elections — IDEOLOGY CRYSTALLIZES via direct political experience; GENERATIONAL EVENT IMPRINT strongest (e.g., Vietnam shaped Boomers; Great Recession 2008 shaped Millennials; COVID-19 + BLM 2020 shaping Gen Z); voter participation lowest at this stage but lifelong patterns established |
| **MIDLIFE (30-65)** | RELATIVE STABILITY of ideology + party ID; punctuated by major events (e.g., 9/11 brief rally-around-flag effect; Great Recession 2008 + COVID-19 reshaped trust in government) |
| **OLDER ADULTHOOD (65+)** | High turnout + stable ideology; Social Security + Medicare = HIGH-SALIENCE issues; older voters skew Republican (since ~2000) due to generational composition (older cohorts skew White, religious, less college-educated) |
      `
    },
    {
      id: 'govideol2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: the socialization lifecycle**`,
      exercise: {
        questions: [
          {
            question: "According to the lifecycle table, at which stage do generational events such as the Great Recession or COVID-19 leave their strongest lasting imprint on a person's ideology?",
            options: [
                "Early childhood (ages 3 through 12)",
                "Middle adulthood (ages 30 to 65)",
                "Young adulthood (ages 18 to 29)",
                "Older adulthood (ages 65 and up)"
            ],
            correctAnswer: 2,
            explanation: "The table says ideology crystallizes in YOUNG ADULTHOOD, when the imprint of generational events is strongest (Vietnam for Boomers, the 2008 Great Recession for Millennials). Childhood is when party identification is first inherited from family, midlife is a period of relative stability, and older adulthood brings stable ideology and high turnout."
          }
        ]
      }
    },
    {
      id: 'govideol2-content-2',
      type: 'text' as const,
      content: `
## Measuring Ideology — Public Opinion Polls

| Concept | Definition |
|---|---|
| **PUBLIC OPINION** | Aggregate of individual attitudes about politics + government + policy |
| **PUBLIC OPINION POLL** | Survey of representative sample to estimate population views |
| **RANDOM SAMPLING** | Each member of population has equal probability of selection — essential for representativeness; ~1,000 respondents → ~3-4% margin of error at 95% confidence |
| **SAMPLING ERROR / MARGIN OF ERROR** | Statistical range capturing likely population value at given confidence level — typically reported as ±3-4 percentage points |
| **STRATIFIED SAMPLING** | Sample organized by demographic groups (region, race, age, gender) proportional to population — improves representativeness |
| **WEIGHTING** | Statistical adjustment to make sample match known population demographics — essential when certain groups are under-sampled (low cell-phone-only response, low non-college response) |
| **LITERARY DIGEST 1936 FAIL** | Magazine predicted Landon over FDR by ~14 points using 2.4M responses from auto + telephone owners — non-random sample missed Depression-era FDR landslide; demonstrated importance of RANDOM sampling over large convenience samples |
| **GALLUP / ROPER 1936 SUCCESS** | New scientific polling firms used far smaller, demographically balanced samples (Gallup's was about 50,000) and correctly predicted FDR's victory, launching modern polling methods |
| **TRUMAN-DEWEY 1948 FAIL** | All major polls predicted Dewey; Gallup stopped polling weeks before election + missed late shift to Truman → Chicago Tribune "Dewey Defeats Truman" headline |
| **2016 + 2020 POLLING ERRORS** | National polls underestimated Trump slightly in 2016 (about 1 point) and by about 4 points in 2020; state polls in Wisconsin, Michigan and Pennsylvania especially off; theories: SHY TRUMP voters; weighting errors (under-representing non-college Whites); 2020 specifically: COVID-19 differential response between parties |
| **POLL TYPES** | TRACKING POLL (daily rolling sample to detect shifts); ENTRANCE POLL (interviewed before voting at caucus); EXIT POLL (interviewed after voting at precincts; basis for election-night network projections); BENCHMARK POLL (early in campaign to measure baseline); BRUSHFIRE POLL (mid-campaign for candidate strategy); FOCUS GROUP (qualitative discussion with 8-12 participants); DELIBERATIVE POLL (random sample given balanced information then re-polled to measure informed opinion) |
      `
    },
    {
      id: 'govideol2-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Statistical range capturing likely population value at given confidence level — typically reported as ±3-4 percentage points for a sample of 1,000 respondents.",
            answer: 'margin of error',
            acceptableAnswers: ['margin of error', 'Margin of error', 'Margin of Error', 'sampling error'],
            hint: 'Critical metric for evaluating poll reliability; smaller sample = larger margin; affects whether candidates within margin can be called.'
          },
          {
            prompt: "Magazine that predicted Landon over FDR in 1936 by ~14 points using 2.4M responses from auto + telephone owners — biased non-random sample missed Depression-era FDR landslide.",
            answer: 'Literary Digest',
            acceptableAnswers: ['Literary Digest', 'literary digest', 'The Literary Digest'],
            hint: 'Famous polling fail; demonstrated importance of RANDOM sampling over large convenience samples; Gallup + Roper used far smaller, demographically balanced samples + correctly predicted FDR victory.'
          }
        ]
      }
    },
    {
      id: 'govideol2-content-3',
      type: 'text' as const,
      content: `
## Ideology → Economic Policy

| Approach | Theory | Policy Tools | Associated With |
|---|---|---|---|
| **KEYNESIAN (DEMAND-SIDE)** | John Maynard Keynes (1936) — government spending + tax cuts during recession STIMULATE AGGREGATE DEMAND, increase consumer spending, reduce unemployment; deficit spending acceptable in downturn (paid down in expansion) | Stimulus packages (Obama ARRA 2009 = \\$787B; CARES Act 2020 = \\$2.2T; American Rescue Plan 2021 = \\$1.9T); unemployment benefits expansion; infrastructure spending; SAFETY NET expansion | Liberal / Progressive — FDR New Deal; Obama recovery; Biden ARP |
| **SUPPLY-SIDE / MONETARIST** | Tax cuts + deregulation INCREASE PRODUCTIVE INVESTMENT + work incentives; Federal Reserve controls money supply to manage inflation; smaller government reduces "crowding out" of private investment; LAFFER CURVE (cutting taxes can increase revenue if rates above optimal) | Tax cuts (Reagan 1981 + 1986; Bush 2001 + 2003; Trump 2017); deregulation (Reagan, Trump); reduced federal spending (Reagan tried, mixed success); Federal Reserve interest rate management | Conservative / Libertarian — Reagan REAGANOMICS; Bush; Trump TCJA 2017 |

## Ideology → The Courts

| Concept | What it means | Example |
|---|---|---|
| **JUDICIAL ACTIVISM** | View that judicial review allows courts to OVERTURN existing constitutional and case precedent or INVALIDATE legislative or executive acts (EK 2.11.A.1) | Brown v. Board 1954 overturned Plessy's "separate but equal" |
| **JUDICIAL RESTRAINT** | View that judicial review should be constrained to decisions that ADHERE to existing constitutional and case precedent, deferring to the elected branches (EK 2.11.A.1) | Upholding laws passed by Congress unless they clearly violate the Constitution |
| **STARE DECISIS** | Courts follow precedent when deciding cases with similar facts (EK 2.9.A.1) | Later rulings applying Brown's reasoning to other segregated public facilities |
| **APPOINTMENTS + IDEOLOGY** | Presidents nominate justices who share their ideology; ideological changes in the Court's composition have led it to establish new precedents or reject existing ones (EK 2.9.A.2) | The liberal Warren Court (1953-1969) expanded the rights of the accused; a more conservative Court overruled Roe in Dobbs 2022 |
| **ACTIVISM IS NOT ONE IDEOLOGY** | Liberal and conservative majorities have both overturned precedent; "activist" describes a willingness to overturn, not a side | Brown 1954 (liberal outcome); Citizens United 2010 and Dobbs 2022 (conservative outcomes) |
      `
    },
    {
      id: 'govideol2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How do the competing views of JUDICIAL ACTIVISM and JUDICIAL RESTRAINT connect to ideology and the composition of the Supreme Court?",
              options: [
              "Restraint favors keeping existing precedent and deferring to elected branches, activism favors overturning precedent or laws, and appointments can shift the Court between them.",
              "Activism means deferring to Congress and the president, restraint means striking down laws freely, and justices' views never change once their Senate confirmation hearings end.",
              "Activism and restraint describe the size of the Court's caseload, so ideology has no effect on which approach a justice takes.",
              "Restraint is required by Article III, so activism is unconstitutional and has never been used to overturn a precedent.",
            ],
            correctAnswer: 0,
            explanation: 'EK 2.11.A.1: JUDICIAL ACTIVISM asserts that judicial review allows courts to overturn current constitutional and case precedent or invalidate legislative or executive acts; JUDICIAL RESTRAINT asserts that judicial review should be constrained to decisions that adhere to current precedent. EK 2.9.A.2: ideological changes in the Court\'s composition due to presidential appointments have led it to establish new precedents or reject existing ones (e.g., Brown 1954 rejecting Plessy; Dobbs 2022 overruling Roe). Neither approach belongs to one ideology, the Constitution does not require restraint, and the terms are not about caseload.'
          }
        ]
      }
    },
    {
      id: 'govideol2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "View that courts should decide cases in line with existing constitutional and case precedent and defer to the elected branches rather than overturn laws (EK 2.11.A.1).",
            answer: 'judicial restraint',
            acceptableAnswers: ['judicial restraint', 'Judicial restraint', 'Judicial Restraint', 'restraint'],
            hint: 'The opposite view, judicial activism, holds that judicial review lets courts overturn precedent or invalidate laws.'
          }
        ]
      }
    },
    {
      id: 'govideol2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each economic policy approach to its description.**`,
      exercise: {
        dropdowns: [
          {
            label: "Government spending + tax cuts during recession STIMULATE AGGREGATE DEMAND; deficit spending acceptable in downturn — used by FDR New Deal + Obama ARRA 2009 + Biden ARP 2021: ___",
            options: ['Keynesian demand-side', 'Supply-side', 'Monetarism', 'Marxism', 'Austrian school']
          },
          {
            label: "Tax cuts + deregulation INCREASE PRODUCTIVE INVESTMENT + work incentives; LAFFER CURVE — Reagan 1981 + Bush 2001 + Trump TCJA 2017: ___",
            options: ['Keynesian demand-side', 'Supply-side', 'Monetarism', 'Marxism', 'Austrian school']
          },
          {
            label: "Federal Reserve controls MONEY SUPPLY to manage inflation — Volcker raised rates to 20% to break stagflation 1979-1982: ___",
            options: ['Keynesian demand-side', 'Supply-side', 'Monetarism', 'Marxism', 'Austrian school']
          }
        ],
        correctAnswers: ['Keynesian demand-side', 'Supply-side', 'Monetarism'],
        hint1: 'KEYNESIAN — John Maynard Keynes 1936 *General Theory*; New Deal + Obama ARRA \\$787B + CARES \\$2.2T + ARP \\$1.9T; deficit spending in recession (paid down in expansion).',
        hint2: 'SUPPLY-SIDE / REAGANOMICS — Arthur Laffer Laffer Curve; Reagan 1981 cut top rate 70% → 28%; Bush 2001 + 2003; Trump TCJA 2017 cut corporate 35% → 21%; criticism: deficit increases.',
        hint3: 'MONETARISM — Milton Friedman; Federal Reserve manages inflation via interest rates + money supply; Paul Volcker 1979-1982 raised fed funds rate to 20% to break stagflation; current Fed (Powell) raised rates 2022-2023 to combat post-COVID inflation.'
      }
    },
    {
      id: 'govideol2-content-4',
      type: 'text' as const,
      content: `
## Ideology → Federalism Preference

| Ideology | Federalism Preference | Examples |
|---|---|---|
| **CONSERVATIVE / LIBERTARIAN** | DEVOLUTION to states + 10TH AMENDMENT + states' rights; opposes federal mandates; favors block grants over categorical grants | Reagan New Federalism 1981+; welfare reform 1996 PRWORA; opposition to ACA Medicaid expansion (NFIB v. Sebelius 2012); opposition to federal mask/vaccine mandates COVID-19 |
| **LIBERAL / PROGRESSIVE** | FEDERAL ACTION when states fail to protect rights or provide adequate social welfare | New Deal 1933+; Civil Rights Act 1964 + VRA 1965 (federal override of state segregation); ACA 2010 (federal individual mandate, Medicaid expansion); environmental regulation (EPA 1970) |
| **CONTEXT-DEPENDENT** | Both parties switch when convenient — conservatives favor FEDERAL preemption of state regulation when business prefers (federal arbitration, immigration enforcement); liberals favor STATE action on cannabis legalization, sanctuary cities, climate (CA cap-and-trade) | Conservatives: federal abortion ban proposals post-Dobbs; liberals: state DACA-like protections + state public option |

## Public Opinion Polls — Reliability Issues

**Random Sampling Crisis:**
- DECLINING RESPONSE RATES — typical phone polls now <10% (vs ~30-40% in 1990s); cell phones harder to reach + caller ID lets people screen; younger + non-college Americans especially under-respond
- COVERAGE — pure landline polls miss cell-phone-only households (now 60%+); proper polls require cell phone supplement
- SOCIAL DESIRABILITY BIAS — respondents may misreport on sensitive topics (race, abortion, voter fraud beliefs)
- WEIGHTING — when certain groups under-sampled, statistical weighting can correct but introduces error if weighting categories wrong (2016 + 2020 errors partly from under-weighting non-college Whites)

**House Effects:**
Different polling firms produce systematically different results due to methodology choices (likely-voter screens, weighting decisions, question wording). Aggregators (FiveThirtyEight, RealClearPolitics) average polls + adjust for house effects.

> 🔑 Key takeaway: Ideology is learned over a lifetime, measured by polls that depend on random sampling, and turned into policy by elected officials and judges. Liberals tend to favor Keynesian spending to fight recessions; conservatives tend to favor supply-side tax cuts. Presidents shape the courts through appointments, which can move the Supreme Court toward judicial restraint (following precedent and deferring to the elected branches) or toward activism (overturning laws or precedent). On federalism, conservatives usually favor devolution to the states and liberals favor national standards, though both sides switch when the other party controls Washington.
      `
    },
    {
      id: 'govideol2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How do CONSERVATIVES + LIBERTARIANS prefer DEVOLUTION to states + 10th Amendment federalism, while LIBERALS + PROGRESSIVES prefer FEDERAL action when states fail to protect rights or provide social welfare? Why does each side STRATEGICALLY SWITCH positions when convenient?",
            options: [
              "Conservatives cite the 10th Amendment and block grants and liberals seek federal floors for rights, but each side flips when the other party controls Washington.",
              "Liberals cite the 10th Amendment and favor block grants and conservatives seek federal mandates for rights and welfare, and neither side ever changes its federalism stance.",
              "Conservatives favor categorical grants and federal mandates and liberals favor devolution to states, and each side keeps that stance under every president.",
              "Both sides oppose federal action on principle, and switching happens only when the Supreme Court orders states to run a federal welfare program.",
            ],
            correctAnswer: 0,
            explanation: 'Conservatives and libertarians usually favor devolution: they cite the 10th Amendment, prefer block grants with few strings, and backed Reagan\'s New Federalism and the block grants in the 1996 welfare law. Liberals and progressives usually favor national action when states fail to protect rights or provide services, as in the Civil Rights Act of 1964, the Voting Rights Act of 1965 and the ACA. Each side also switches when it serves its goals: conservatives have backed federal preemption of state laws when Republicans held power in Washington, and liberals have embraced state action, such as state climate rules and sanctuary policies, when they did not. Neither side holds one fixed position under every president.'
          }
        ]
      }
    }
  ]
}
