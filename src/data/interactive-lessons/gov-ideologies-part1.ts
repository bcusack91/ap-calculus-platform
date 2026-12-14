export const govIdeologiesPart1Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol1-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 1 of 7 — Core Concepts**

---

| Section |
|---|
| Political ideology defined (coherent set of beliefs about government's proper role) |
| LEFT-RIGHT spectrum (radical → liberal → moderate → conservative → reactionary) |
| Core American ideologies (LIBERAL, CONSERVATIVE, LIBERTARIAN, PROGRESSIVE, POPULIST) |
| Two-dimensional models (economic vs social; Nolan chart) |
| Sources of ideology (political socialization — family, education, religion, peers, media, generational events) |

> 🔑 Key idea: A political ideology is a coherent set of beliefs about the proper role of government, human nature and how society's resources should be distributed. Americans are usually placed on a left-right spectrum running from radical through liberal, moderate and conservative to reactionary. Modern liberals favor active government in the economy and less government in personal life; modern conservatives favor free markets and more support for traditional social values. A two-dimensional model, the Nolan chart, separates economic freedom from personal freedom, which places libertarians and populists that a single line cannot. This part also covers the core values Americans share and how socialization passes ideology from one generation to the next.
      `
    },
    {
      id: 'govideol1-content',
      type: 'text' as const,
      content: `
## Political Ideology Defined

A **POLITICAL IDEOLOGY** is a coherent set of beliefs about:
1. **PROPER ROLE OF GOVERNMENT** — size, scope, intervention in economy + society
2. **HUMAN NATURE** — perfectible (Rousseau, progressives) vs. flawed (Hobbes, Madison Federalist 51); rational vs. emotional
3. **PROPER DISTRIBUTION OF RESOURCES** — equality vs liberty; redistribution vs free market
4. **PRIORITY VALUES** — liberty, equality, order, justice, community, tradition

Ideologies provide **MENTAL SHORTCUTS** (heuristics) for evaluating political issues — voters with strong ideologies use them as cognitive economy to navigate complex policy.

## Left-Right Spectrum (One-Dimensional)

| Position | Beliefs |
|---|---|
| **RADICAL (far left)** | Fundamental, immediate change to existing order; e.g., democratic socialism, revolutionary socialism |
| **LIBERAL (left)** | Active government to remedy economic inequality + protect civil rights/liberties; supports regulation, social safety net, cultural pluralism |
| **MODERATE / CENTRIST** | Pragmatic mix; rejects ideological extremes; "common sense" approach |
| **CONSERVATIVE (right)** | Limited government in economy; traditional values + institutions; free markets; gradual change; strong national defense |
| **REACTIONARY (far right)** | Return to earlier social/political order; opposes most contemporary developments |
      `
    },
    {
      id: 'govideol1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: the left-right spectrum**`,
      exercise: {
        questions: [
          {
            question: "A candidate wants active government to reduce economic inequality and strong protection of civil rights and liberties, pursued through reform of the existing order rather than its overthrow. Where does this candidate fall on the one-dimensional left-right spectrum?",
            options: [
                "Radical, at the far left end of the spectrum",
                "Liberal, toward the left of the spectrum",
                "Moderate, near the center of the spectrum",
                "Conservative, toward the right of the spectrum"
            ],
            correctAnswer: 1,
            explanation: "The spectrum table defines LIBERAL (left) as favoring active government to remedy economic inequality and protect civil rights and liberties. A radical wants fundamental, immediate change to the existing order, a moderate takes a pragmatic mix and rejects ideological extremes, and a conservative favors limited government in the economy."
          }
        ]
      }
    },
    {
      id: 'govideol1-content-2',
      type: 'text' as const,
      content: `
## Core American Ideologies

| Ideology | Government Role | Key Issues | Examples |
|---|---|---|---|
| **MODERN LIBERALISM** | ACTIVE government in ECONOMY (regulation, redistribution, social safety net); LIMITED government in PERSONAL/SOCIAL life (civil liberties + civil rights expansion) | Universal healthcare; minimum wage increase; progressive taxation; abortion rights; LGBTQ+ rights; voting rights expansion; climate action | Democratic Party mainstream (e.g., Obama, Biden, Pelosi); Bernie Sanders + Elizabeth Warren (more progressive variant) |
| **MODERN CONSERVATISM** | LIMITED government in ECONOMY (low taxes, minimal regulation, free markets); MORE government in some PERSONAL/SOCIAL areas (traditional values, abortion restrictions) | Tax cuts; deregulation; school choice; abortion restrictions; gun rights; strong national defense; restrictive immigration | Republican Party mainstream (e.g., Reagan, GW Bush, Mitch McConnell); Trump movement (populist-nationalist variant) |
| **LIBERTARIANISM** | MINIMAL government in BOTH economy AND personal life; non-interventionist foreign policy | Drug legalization; opposition to surveillance state; abolish income tax; non-interventionism abroad; private property absolutism | Libertarian Party; Rand Paul; Justin Amash; Cato Institute; Reason magazine |
| **PROGRESSIVISM** | ACTIVE government addressing structural inequality (race, gender, class); democratic reform; trust-busting | Wealth tax; Medicare for All; Green New Deal; student debt cancellation; D.C. + PR statehood; campaign finance reform | Bernie Sanders; AOC + Squad; Elizabeth Warren; Justice Democrats; Working Families Party |
| **POPULISM** | Government should serve "ordinary people" against "corrupt elites"; suspicious of established institutions; can be LEFT (anti-corporate) or RIGHT (anti-immigrant + anti-globalist) | Anti-trade-deals; anti-immigration (right); anti-Wall Street (left); economic nationalism; immigration restrictions (right variant) | Right populist: Trump, Marjorie Taylor Greene, Josh Hawley; Left populist: Bernie Sanders (overlap with progressivism) |
| **SOCIALISM** | Public ownership/control of means of production OR robust welfare state with strong unions + labor protections; democratic socialists work within liberal democracy | Single-payer healthcare; free college; large-scale wealth redistribution; expanded labor rights; some industries publicly owned | Bernie Sanders (democratic socialist); DSA (Democratic Socialists of America); Nordic model often cited (though Nordic countries are mixed market economies with strong welfare states) |
      `
    },
    {
      id: 'govideol1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What distinguishes MODERN LIBERALISM from MODERN CONSERVATISM in their views about the proper role of government in the ECONOMY versus PERSONAL/SOCIAL life?",
            options: [
              "Liberals favor active government in the economy and less in personal life, and conservatives favor free markets and more government support for traditional social values.",
              "Liberals favor free markets and less regulation of business, and conservatives favor active government in the economy and fewer limits on personal life.",
              "Liberals favor limited government in both the economy and personal life, and conservatives favor active government in the economy and social life.",
              "Liberals and conservatives agree about the economy and personal life, and they differ only over foreign policy and the size of the military.",
            ],
            correctAnswer: 0,
            explanation: 'MODERN LIBERALISM (Democratic) — ACTIVE gov in ECONOMY (progressive taxes, regulation, safety net, Medicare/Medicaid, minimum wage); LIMITED in PERSONAL life (civil liberties, abortion rights, LGBTQ+ rights). Roots: FDR New Deal + LBJ Great Society + Obama ACA. MODERN CONSERVATISM (Republican) — LIMITED gov in ECONOMY (low taxes, deregulation, free markets); MORE in some SOCIAL areas (traditional values, abortion restrictions, religious liberty, immigration enforcement). Roots: Goldwater 1964, Reagan 1980, Trump 2016 (populist-nationalist variant adds tariffs + immigration restrictions). Both coalitions: liberals split centrist/progressive; conservatives split traditional/populist/libertarian.'
          }
        ]
      }
    },
    {
      id: 'govideol1-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Ideology favoring MINIMAL government in BOTH economic AND personal life, plus non-interventionist foreign policy — exemplified by the Libertarian Party + Rand Paul + Cato Institute.",
            answer: 'libertarianism',
            acceptableAnswers: ['libertarianism', 'Libertarianism', 'libertarian', 'Libertarian'],
            hint: 'Top-right quadrant of Nolan chart (high economic + high social freedom); Drug legalization + opposition to surveillance + low taxes; Friedrich Hayek + Milton Friedman influences.'
          }
        ]
      }
    },
    {
      id: 'govideol1-content-3',
      type: 'text' as const,
      content: `
## 2-Dimensional Models (Nolan Chart)

The **NOLAN CHART** (David Nolan) separates two dimensions:
- **ECONOMIC FREEDOM** (high = low taxes, deregulation, free markets; low = high taxes, regulation, redistribution)
- **SOCIAL/PERSONAL FREEDOM** (high = no government interference in private life; low = government enforcement of moral/social order)

| Quadrant | Economic Freedom | Social Freedom | Examples |
|---|---|---|---|
| **LIBERAL** | LOW (more redistribution + regulation) | HIGH (personal autonomy) | Modern Democratic Party |
| **CONSERVATIVE** | HIGH (free markets, low taxes) | LOW (traditional values via law) | Modern Republican Party |
| **LIBERTARIAN** | HIGH | HIGH | Libertarian Party |
| **POPULIST / STATIST / AUTHORITARIAN** | LOW | LOW | Some forms of populism + authoritarianism |

The Nolan chart helps explain why the LEFT-RIGHT spectrum oversimplifies — a libertarian and a progressive both favor LGBTQ+ rights but disagree sharply on taxation; a populist and a conservative both favor immigration restrictions but disagree on free trade.
      `
    },
    {
      id: 'govideol1-core-values',
      type: 'text' as const,
      content: `
## Core American Values (EK 4.1.A.1)

Americans broadly share a set of core values, but they interpret them differently, and those interpretations shape their views on the proper role of government:
- **INDIVIDUALISM**: each person can shape their own life and destiny through the choices they make
- **EQUALITY OF OPPORTUNITY**: all people are given an equal chance to compete (not a promise of equal results)
- **FREE ENTERPRISE**: the pursuit of self-interest, competition, efficient allocation of resources and limited government regulation of the market
- **RULE OF LAW**: every person, even those in power, must follow and is accountable to the same laws

### The Wealth of Nations (required document)

Adam Smith's *The Wealth of Nations* (1776) sets out the core principles of free enterprise. Smith argued that self-interest, disciplined by competition, serves society as a whole: "It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest" (Book I, Chapter 2). A person seeking only their own gain is "led by an invisible hand to promote an end which was no part of his intention" (Book IV, Chapter 2). These ideas underlie the case for limiting government regulation of markets.
      `
    },
    {
      id: 'govideol1-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: core values**`,
      exercise: {
        questions: [
          {
            question: "A senator opposes a bill that would let the government set prices for prescription drugs. She argues that drug makers competing for profit will lower costs and develop new medicines more effectively than government control would. Which core value, as Adam Smith described it, does her argument rely on?",
            options: [
                "Rule of law: every official and every company must obey the same laws as everyone else",
                "Equality of opportunity: every drug maker deserves the same fair chance to compete for buyers",
                "Free enterprise: self-interest and competition allocate resources better than government control",
                "Individualism: each patient can shape their own life and health through the choices they make"
            ],
            correctAnswer: 2,
            explanation: "The senator argues that companies pursuing profit, disciplined by competition, will serve patients better than government price-setting. That is free enterprise as Smith described it in The Wealth of Nations: self-interest channeled through competition produces results that benefit society, so government should regulate markets lightly. Rule of law concerns everyone obeying the same laws, equality of opportunity concerns a fair chance to compete rather than the benefits competition produces, and individualism concerns personal choices about one's own life. None of these is the senator's point."
          }
        ]
      }
    },
    {
      id: 'govideol1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Core American value holding that each person can shape their own life and destiny through the choices they make (EK 4.1.A.1).",
            answer: 'individualism',
            acceptableAnswers: ['individualism', 'Individualism'],
            hint: 'One of four core values in the CED, alongside equality of opportunity, free enterprise and rule of law.'
          }
        ]
      }
    },
    {
      id: 'govideol1-content-4',
      type: 'text' as const,
      content: `
## Political Socialization (Sources of Ideology)

Americans acquire political ideology through **POLITICAL SOCIALIZATION** — the lifelong process by which individuals develop political values, beliefs, and behaviors:

| Agent | Influence |
|---|---|
| **FAMILY** | STRONGEST predictor of party identification + ideology — children inherit parents' partisan attachments at high rates (~60% retain parents' party); strongest when both parents share ideology + politically active |
| **EDUCATION** | Higher education correlates with greater liberalism on social issues + greater political tolerance + higher turnout; civic education affects political knowledge + efficacy |
| **RELIGION** | Strong predictor — White evangelical Protestants → Republican; Black Protestants → Democrat; Catholics SPLIT (more Republican than 1960s Kennedy era); Jewish Americans → Democrat; "NONES" (religiously unaffiliated, growing rapidly) → Democrat |
| **PEERS** | Reinforce or modify family socialization, especially in young adulthood + college |
| **MEDIA** | Selective exposure — Americans increasingly consume news matching ideology (FOX News conservatives; MSNBC liberals); social media algorithms amplify; generational differences in source (TV → cable → social media → TikTok) |
| **GENERATIONAL EVENTS** | Shared formative events imprint cohort attitudes lasting decades — GREATEST GENERATION (1901-1927; Great Depression + WWII → New Deal Democrats); SILENT (1928-1945); BABY BOOMERS (1946-1964; Vietnam, civil rights, Watergate, Reagan); GEN X (1965-1980; Cold War end, AIDS); MILLENNIALS (1981-1996; 9/11, Iraq, Great Recession 2008, Obama); GEN Z (1997-2012; COVID-19, climate, school shootings, BLM 2020, Trump era) |
| **GEOGRAPHY / REGION** | URBAN areas trend Democrat; RURAL areas trend Republican; SUBURBS competitive (shifted Democratic 2018-2020); REGIONAL — Northeast + Pacific Coast → Democrat; South + Plains + Mountain West → Republican; SUNBELT (TX, FL, NC, GA, AZ) increasingly competitive |
| **RACE / ETHNICITY** | Black Americans ~85-90% Democratic; Hispanic Americans ~60% Democratic (declining slightly); Asian Americans ~60-65% Democratic; White Americans ~55% Republican (with sharp education divide — White college graduates increasingly Democratic; White non-college increasingly Republican) |
| **GENDER** | GENDER GAP since 1980 — women more Democratic than men (~10-point gap); largest among young + unmarried + college-educated women |
      `
    },
    {
      id: 'govideol1-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Lifelong process by which individuals acquire political values, beliefs, and behaviors — strongest agent is FAMILY.",
            answer: 'political socialization',
            acceptableAnswers: ['political socialization', 'Political socialization', 'Political Socialization', 'socialization'],
            hint: 'Process; agents include family (strongest), education, religion, peers, media, generational events, geography, race, gender.'
          }
        ]
      }
    },
    {
      id: 'govideol1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each agent of political socialization to its primary effect.**`,
      exercise: {
        dropdowns: [
          {
            label: "STRONGEST early influence on party identification — many children grow up to share their parents' party: ___",
            options: ['Family', 'Education', 'Religion', 'Peers', 'Media', 'Generational events']
          },
          {
            label: "Higher levels correlate with greater liberalism on social issues + greater political tolerance + higher turnout: ___",
            options: ['Family', 'Education', 'Religion', 'Peers', 'Media', 'Generational events']
          },
          {
            label: "Shared formative experiences (Great Depression, Vietnam, 9/11, Great Recession 2008, COVID-19) imprint cohort attitudes lasting decades: ___",
            options: ['Family', 'Education', 'Religion', 'Peers', 'Media', 'Generational events']
          }
        ],
        correctAnswers: ['Family', 'Education', 'Generational events'],
        hint1: 'FAMILY is strongest — children inherit parents\' partisan attachments at high rates; effect strongest when both parents share ideology + politically active.',
        hint2: 'EDUCATION — higher levels correlate with social liberalism, political tolerance, civic engagement; college experience + civic education key.',
        hint3: 'GENERATIONAL EVENTS — Greatest Generation (Depression + WWII → New Deal Democrats); Boomers (Vietnam, civil rights, Watergate); Millennials (9/11, Iraq, Great Recession 2008, Obama); Gen Z (COVID, BLM 2020, climate).'
      }
    },
    {
      id: 'govideol1-content-5',
      type: 'text' as const,
      content: `
## How Ideology Translates to Issue Positions

| Issue | Liberal | Conservative | Libertarian | Progressive |
|---|---|---|---|---|
| **TAXES** | Higher on wealthy + corporations | Lower across the board | Eliminate or minimize | Wealth tax + much higher on top earners |
| **HEALTHCARE** | Public option / regulated private | Market-based | Eliminate Medicare/Medicaid | Medicare for All single-payer |
| **MINIMUM WAGE** | Raise federally | State decision / oppose increase | Eliminate | \\$15+ federal minimum |
| **REGULATION** | More EPA, SEC, CFPB | Deregulate | Eliminate most | Aggressive antitrust + climate regulation |
| **ABORTION** | Codify Roe protections | Restrict (post-Dobbs) | State decision (varies) | Codify + expand access |
| **GUNS** | Universal background checks + assault weapon restrictions | Protect 2nd Am robustly | Oppose all federal regulation | Comprehensive gun control |
| **IMMIGRATION** | Path to citizenship + DACA | Restrict + border enforcement | Open immigration | Path to citizenship + abolish ICE/CBP |
| **CLIMATE** | Paris Accord + EPA regulation | Deregulate fossil fuels | Market solutions only | Green New Deal + fossil fuel ban |
| **CRIMINAL JUSTICE** | Reform sentencing + community policing | Tough on crime + back police | Decriminalize drugs + reform | Defund/reform police + mass decarceration |

> 🔑 Key takeaway: Ideology links beliefs about government's role to positions on specific issues. Liberals and conservatives split mainly over how much government should do in the economy and in personal life; libertarians want little government in both, and populists cast politics as ordinary people against elites. Because many Americans mix economic and social views, the Nolan chart describes them better than a single left-right line. Americans broadly share core values (individualism, equality of opportunity, free enterprise and rule of law) but interpret them differently, and Adam Smith's Wealth of Nations supplies the classic case for free enterprise. Ideology is learned through socialization, with the family strongest and generational events leaving lasting marks.
      `
    },
    {
      id: 'govideol1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Why does the LEFT-RIGHT one-dimensional ideological spectrum often OVERSIMPLIFY American political views, and how does the NOLAN CHART (2-D) reveal coalition complexity that single-dimension analysis misses?",
            options: [
              "Many Americans mix economic and social views, so a 2-D chart separates libertarians and populists whom a single left-right line cannot place.",
              "Nearly all Americans hold consistent liberal or conservative views, so the Nolan Chart only confirms that a single left-right line already places every voter.",
              "The Nolan Chart measures party registration rather than ideology, so it shows how many voters joined the Libertarian or Green Party in each state.",
              "The Nolan Chart ranks voters by income and education, so it reveals class divisions that a left-right spectrum of social views cannot capture.",
            ],
            correctAnswer: 0,
            explanation: 'LEFT-RIGHT OVERSIMPLIFIES + NOLAN CHART REVEALS: (1) LIBERTARIAN QUADRANT (high econ + high social) — overlaps with conservatives on taxes + regulation + with liberals on drug legalization + abortion + surveillance; (2) POPULIST/STATIST QUADRANT (low econ + low social) — right populists (Trump, Hawley, MTG) — gov intervention in economy (tariffs, welfare) + traditional social values (immigration restrictions, anti-globalism); left populists (Sanders) — economic activism + cosmopolitan culture; (3) CROSS-PRESSURED voters hold mix (e.g., pro-choice + anti-immigration; pro-gun + pro-Medicare); (4) COALITION COMPLEXITY — Rep: traditional + populist + libertarian + religious right; Dem: centrist + progressive + Black + Latino + suburban; (5) PARTISAN SORTING up but only ~20% hold consistently liberal/conservative positions across all issues (Pew).'
          }
        ]
      }
    }
  ]
}
