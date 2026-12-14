export const govIdeologiesPart6Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol6-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for analyzing ideological + partisan questions |
| Worked example: Why did Trump win 2016 + 2024 — populist-nationalist realignment |
| Worked example: Why did the Tea Party emerge 2009 + transform into MAGA |
| Foundational documents review (BRUTUS 1, FEDERALIST 10, FEDERALIST 51, LETTER FROM BIRMINGHAM JAIL) |

> 🔑 Key idea: A five-step framework works for any question about ideology and parties: identify the ideological stake (which beliefs about government are in conflict), map the coalitions on each side, connect the case to a historical realignment, analyze the channels it works through (parties, interest groups, media and policymaking), and weigh its short- and long-term impact. This part applies the framework to two recent cases, Trump's 2016 and 2024 victories and the Tea Party movement that began in 2009, and then reviews the required foundational documents most often used in ideology questions.
      `
    },
    {
      id: 'govideol6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Ideological + Partisan Analysis

### STEP 1: Identify the Ideological Stake

What CORE BELIEFS about government's proper role + human nature + resource distribution are at issue?
- Active vs limited government in ECONOMY (Keynesian vs supply-side)
- Active vs limited government in PERSONAL/SOCIAL life (traditional values vs individual autonomy)
- Equality vs liberty / collective vs individual emphasis
- Federal vs state/local primacy
- Universalist vs nationalist / cosmopolitan vs particularist

### STEP 2: Map Coalitions

Which DEMOGRAPHIC GROUPS, INTEREST GROUPS, and GEOGRAPHIC REGIONS align on each side?
- Race/ethnicity (Black + Hispanic + Asian + White college vs White non-college)
- Religion (evangelical, Catholic, mainline, Jewish, Mormon, nones)
- Education (college vs non-college diploma divide)
- Gender (gender gap)
- Age + generation (Boomers vs Millennials/Gen Z)
- Geography (urban vs rural; coast vs heartland; Sun Belt vs Rust Belt)
- Economic interest (wage workers vs investors; manufacturing vs services; agriculture vs tech)
- Interest group alignment (NRA, Heritage, Federalist Society, Chamber on right; ACLU, Sierra Club, NAACP, AFL-CIO, CAP on left)

### STEP 3: Identify Historical Precedent

Does this connect to a MAJOR REALIGNMENT or HISTORICAL PATTERN?
- 1932 NEW DEAL (FDR built urban-labor-Black-Southern Dem coalition)
- 1964-1980 SOUTHERN SHIFT (CRA + VRA → White South to GOP)
- 1980 REAGAN REVOLUTION (added religious right + Reagan Democrats)
- 2016 EDUCATIONAL REALIGNMENT (Trump/diploma divide)

### STEP 4: Analyze Channels

How does ideology OPERATE through institutions?
- POLITICAL PARTIES — internal factional struggles + presidential nominations + congressional party discipline
- INTEREST GROUPS — endorsements + funding + lobbying + grassroots mobilization
- MEDIA — partisan cable, talk radio, social media echo chambers, partisan press
- POLICYMAKING — divided government, executive orders, judicial nominations, congressional procedure (filibuster, cloture)

### STEP 5: Impact

What are SHORT-TERM ELECTORAL consequences vs LONG-TERM DOCTRINAL/COALITIONAL shifts?
- Short-term: which party wins the next election? what policies pass?
- Long-term: does this represent a durable realignment? does it shift Overton window? does it transform party coalitions?

---
      `
    },
    {
      id: 'govideol6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: the 5-step framework**`,
      exercise: {
        questions: [
          {
            question: "A student analyzing a new political movement asks whether it is a durable realignment that will transform the party coalitions. Which step of the 5-step framework is the student working on?",
            options: [
                "Step 1, identifying the ideological stake",
                "Step 2, mapping coalitions on each side",
                "Step 4, analyzing the channels it works through",
                "Step 5, weighing short- and long-term impact"
            ],
            correctAnswer: 3,
            explanation: "Step 5 (Impact) asks about short-term electoral results and long-term shifts, including whether a change is a durable realignment that transforms party coalitions. Step 1 identifies the core beliefs at issue, Step 2 maps the groups on each side, and Step 4 examines how ideology operates through parties, interest groups, media and policymaking."
          }
        ]
      }
    },
    {
      id: 'govideol6-content-2',
      type: 'text' as const,
      content: `
## Worked Example 1: TRUMP 2016 + 2024 — Populist-Nationalist Realignment

**Question:** Why did Donald Trump win the 2016 + 2024 presidential elections, and how does his political coalition represent a populist-nationalist realignment of the Republican Party?

### STEP 1: Ideological Stake

Trump represents a POPULIST-NATIONALIST insurgency challenging the traditional Republican coalition's three pillars (free-market economics, social conservatism, hawkish foreign policy):
- ECONOMIC: REJECTED free trade orthodoxy → embraced TARIFFS (2018 China tariffs; broad tariffs in 2025); RETAINED Reagan-era tax cuts (TCJA 2017); REJECTED entitlement reform (preserved Social Security + Medicare)
- IMMIGRATION/CULTURAL: ANTI-IMMIGRATION + ANTI-GLOBALISM ('AMERICA FIRST'); border wall; travel ban on several majority-Muslim countries 2017; family separations at the border 2018; expanded deportations 2025+
- TRADITIONAL VALUES: alliance with religious right (3 Federalist Society-vetted SCOTUS appointments + Dobbs 2022)
- FOREIGN POLICY: NEO-ISOLATIONIST: withdrew from TPP + Paris + Iran + WHO; questioned NATO + alliances; deal-based approach to Russia + China + N. Korea + Saudi Arabia; agreed in 2020 to withdraw US troops from Afghanistan (Biden completed the withdrawal in 2021)

### STEP 2: Coalitions

**TRUMP COALITION (2016 + 2024):**
- WHITE NON-COLLEGE voters (largest single group; about two-thirds Trump in 2024): concerns about trade and jobs + cultural and religious values + gun rights
- WHITE EVANGELICALS (~80% Trump in 3 elections): alliance over judicial nominations + abortion + religious liberty + Israel
- RURAL voters (~70%+ Trump): agricultural communities + small towns + distrust of national institutions
- HISPANIC voters (Trump 46% in 2024 — highest GOP share since GW Bush 2004) — working-class + religious + male + Florida Cuban-Americans + Texas border counties + Mexican-American men
- ASIAN voters (Trump gains 2024) — Chinese American economic conservatives + Indian American social conservatives + Vietnamese strong GOP
- WORKING-CLASS men of all races (gender gap: Trump +13 men 2024)
- OLDER voters (60+ Trump majority)
- Geographic strongholds: South + Plains + Mountain West + Rust Belt swing states (PA, MI, WI, OH)
      `
    },
    {
      id: 'govideol6-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Trump and the Republican coalition**`,
      exercise: {
        questions: [
          {
            question: "According to the worked example, which position shows Trump breaking with the traditional Republican coalition's free-market economic pillar?",
            options: [
                "Keeping the Reagan-era tax cuts in place",
                "Allying with the religious right on judges",
                "Embracing tariffs over free-trade orthodoxy",
                "Cutting Social Security and Medicare benefits"
            ],
            correctAnswer: 2,
            explanation: "Step 1 says Trump REJECTED free-trade orthodoxy and embraced tariffs, a break with the free-market pillar. He RETAINED the Reagan-era tax cuts (continuity, not a break), his alliance with the religious right concerns social conservatism rather than economics, and he REJECTED entitlement reform, preserving Social Security and Medicare."
          }
        ]
      }
    },
    {
      id: 'govideol6-content-3',
      type: 'text' as const,
      content: `
**ANTI-TRUMP COALITION:**
- WHITE COLLEGE GRADUATES (especially women; Harris won them in 2024)
- BLACK voters (~85% Harris)
- YOUNG voters (Gen Z + Millennials Harris)
- URBAN voters (cities + dense neighborhoods)
- LGBTQ+ voters
- Secular ('nones') voters
- Coastal/Sun Belt urban metros (NYC, LA, SF, Boston, Chicago, Atlanta, Seattle, Portland)

### STEP 3: Historical Precedent

Trump 2016 + 2024 represents the **2016 EDUCATIONAL REALIGNMENT** — one of largest demographic shifts in American electoral history:
- DIPLOMA DIVIDE accelerated — White college voters → Dem; White non-college → Rep
- Hispanic + Asian shift somewhat to GOP reduces previous Democratic minority advantage
- Comparable in scale to 1932 New Deal Realignment (FDR built urban-labor coalition) + 1964-1980 Southern Shift (White South → GOP)
- Continues + intensifies trends from Reagan Democrats 1980 + Tea Party 2009 + Brexit 2016 + global populist movements

### STEP 4: Channels

**PARTIES:**
- Trump won the 2016 Republican nomination over establishment rivals (Bush, Rubio, Cruz) and became the party's dominant leader; Republican critics lost influence (Cheney lost her 2022 primary; Kinzinger and Romney left Congress)
- Democratic Party split between centrist (Biden, Pelosi, Schumer) + progressive (Sanders, AOC, Squad, Justice Democrats); Harris became the 2024 nominee after Biden withdrew

**INTEREST GROUPS:**
- Trump aligned with NRA + religious right + Heritage Foundation + Federalist Society (judicial pipeline: Gorsuch, Kavanaugh, Barrett); Heritage's Project 2025 offered a policy blueprint
- Trump distanced from US Chamber of Commerce on tariffs + immigration; broke with traditional GOP business establishment

**MEDIA:**
- FOX News + talk radio + conservative digital outlets reached his base
- X owner Elon Musk backed Trump in 2024; Trump appeared on podcasts popular with young men, and Joe Rogan endorsed him
- Truth Social founded by Trump after Twitter suspended his account in 2021
- Relations between Trump and much of the national press were adversarial
      `
    },
    {
      id: 'govideol6-content-4',
      type: 'text' as const,
      content: `
**POLICYMAKING:**
- Trump I (2017-2021): TCJA 2017, 3 SCOTUS appointments, regulatory rollbacks, travel ban, border wall, withdrew from Paris/TPP/Iran/WHO; failed ACA repeal (McCain July 2017); 2 impeachments (acquitted)
- Trump II (2025+): federal workforce cuts, broad tariffs, stepped-up immigration enforcement and deportations, withdrew from Paris + WHO again, closed USAID, ended DEI programs in federal agencies and contracting, asserted greater presidential control over agencies + civil service, extended the 2017 tax cuts

### STEP 5: Impact

**SHORT-TERM:** Trump won 2016 (Electoral College only, lost popular vote 2.9M); lost 2020 to Biden (popular -7M, Electoral 232-306); won 2024 popular vote +1.5% + Electoral 312-226; GOP unified control of presidency + Senate + House (narrow); 6-3 conservative SCOTUS majority; heavy use of executive orders

**LONG-TERM:**
- IS IT A DURABLE REALIGNMENT? The diploma divide and the Hispanic shift held from 2016 through 2024; later elections will show whether they last
- DEBATE OVER DEMOCRATIC NORMS: the January 6, 2021 attack on the Capitol and disputes over the 2020 result led many scholars to warn of norm erosion; supporters argue Trump's agenda reflects voters' demand to challenge entrenched institutions
- POLICY SHIFTS — judicial appointments reshaping precedent (Dobbs, SFFA); economic nationalism + tariffs becoming bipartisan (Biden retained Trump China tariffs + added more); immigration restrictions hardening; entitlement programs increasingly partisan
- INTERNATIONAL: debate over US alliances and trade; similar populist-nationalist movements in other democracies (for example in Hungary, Italy, France and Argentina)

---
      `
    },
    {
      id: 'govideol6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-step framework to Trump's 2016 + 2024 victories. What ideological stake, coalitions, historical precedent, channels, and impact characterize the populist-nationalist realignment of the Republican Party?",
            options: [
              "Trump replaced free trade and interventionism with tariffs and America First nationalism, drawing white non-college voters and more working-class Latino voters into the GOP.",
              "Trump strengthened the free-trade and interventionist pillars of Reagan conservatism, drawing college-educated suburban voters away from the Democratic Party in both elections.",
              "Trump ran as a libertarian opposed to tariffs, nationalism and immigration limits, drawing young urban professionals into a new third party.",
              "Trump's coalition matched Romney's 2012 coalition, so 2016 and 2024 produced no shift in which groups vote Republican or in party ideology.",
            ],
            correctAnswer: 0,
            explanation: 'The key captures each step. Stake: Trump replaced two Reagan-era pillars, free trade and an interventionist foreign policy, with tariffs and America First nationalism, while keeping tax cuts and allying with religious conservatives on judges. Coalitions: white voters without a degree, white evangelicals and rural voters formed his base, and more working-class Hispanic voters joined in 2024. Precedent: many scholars compare this education-based realignment to the New Deal and the Southern shift. Channels and impact: he won the nomination over the party establishment, appointed three justices, and won the presidency in 2016 and 2024. He did not strengthen free trade, run as a libertarian or third-party candidate, or keep Romney\'s 2012 coalition unchanged.'
          }
        ]
      }
    },
    {
      id: 'govideol6-content-5',
      type: 'text' as const,
      content: `
## Worked Example 2: Tea Party Emergence 2009 + Transformation into MAGA

**Question:** Why did the Tea Party movement emerge in 2009, and how did it relate to the Trump-led "Make America Great Again" (MAGA) movement that became dominant in the Republican Party by 2016?

### STEP 1: Ideological Stake

Tea Party represented RIGHT-WING POPULIST INSURGENCY against perceived federal government overreach + bailouts + ACA mandate + Obama presidency:
- LIMITED GOVERNMENT — opposed TARP \\$700B Oct 2008 (Bush bank bailout) + ARRA \\$787B Feb 2009 (Obama stimulus) + ACA 2010 (Obamacare individual mandate)
- FISCAL CONSERVATISM — opposed deficit spending + national debt
- CONSTITUTIONALISM — invoked Founders + 10th Am + originalism
- ANTI-ESTABLISHMENT — opposed both Democratic + Republican Washington elites
- CULTURAL: opposition to Obama's agenda + concern about immigration and national identity

### STEP 2: Coalitions

- WHITE older + non-college rural + suburban voters
- EVANGELICAL + religious conservatives
- Business owners + small business + middle-class taxpayers
- Supported by national groups such as Americans for Prosperity (Koch network) + FreedomWorks
- Media amplification: FOX News (Glenn Beck especially) + talk radio (Limbaugh, Hannity, Levin)
- KEY FIGURES: Sarah Palin (2008 VP nominee + post-2008 voice), Michele Bachmann (founded House Tea Party Caucus 2010), Jim DeMint (SC Senator → Heritage), Mike Lee (UT), Rand Paul (KY 2010), Ted Cruz (TX 2012), Marco Rubio (FL 2010)

### STEP 3: Historical Precedent

Tea Party continued + intensified the CONSERVATIVE RESURGENCE pattern from Goldwater 1964 → Reagan 1980 → Gingrich 1994 → MAGA 2016+:
- Grassroots conservative movements have repeatedly reshaped the Republican Party
- Pattern of grassroots movements absorbed by + transforming party establishment
- Comparable to populist movements in other democracies (Brexit 2016, Le Pen France, Meloni Italy)
      `
    },
    {
      id: 'govideol6-content-6',
      type: 'text' as const,
      content: `
### STEP 4: Channels

**PARTIES:**
- 2010 MIDTERM — GOP gained 60+ House seats (largest gain since 1948); recovered House majority; Tea Party-aligned candidates dominated primaries
- HOUSE FREEDOM CAUCUS founded 2015 — Tea Party-aligned hardline GOP faction; ousted Speaker Boehner Sept 2015; thwarted Speaker Ryan + McCarthy
- Primaried moderate Republicans (Bob Bennett UT 2010, Dick Lugar IN 2012, Eric Cantor VA 2014 lost to Brat)

**INTEREST GROUPS:**
- Koch network + Americans for Prosperity + FreedomWorks + Tea Party Patriots organized rallies + funded primary challenges
- Heritage Foundation (under DeMint after 2013) tied itself more closely to activist conservatives
- Citizens United 2010 allowed unlimited independent spending by corporations and groups, including super PACs

**MEDIA:**
- FOX News + Glenn Beck (until 2011) gave constant Tea Party coverage; Beck's "Restoring Honor" rally Aug 28 2010 drew 100K+ to National Mall
- Talk radio + Drudge Report + Breitbart amplified

**POLICYMAKING:**
- DEBT CEILING CRISIS 2011 — Tea Party Republicans demanded spending cuts; brought US to brink of default; S&P downgraded US credit rating; Budget Control Act 2011 + sequester
- GOVERNMENT SHUTDOWN Oct 2013: 16-day shutdown over efforts to defund the ACA, led in the Senate by Ted Cruz; the ACA was not defunded
- Republican majorities blocked much of Obama's agenda and, in 2016, the Garland nomination

### STEP 5: Impact

**SHORT-TERM:** GOP won the House 2010 + Senate 2014; checked Obama's agenda but did not repeal the ACA; set the stage for Trump's 2016 run

**LONG-TERM:**
- MUCH OF THE BASE BACKED TRUMP: many Tea Party voters became part of Trump's 2016 coalition; Tea Party-aligned figures (Cruz, Paul, Rubio) lost the 2016 primary to Trump, and most later supported him
- INSTITUTIONALIZED in House Freedom Caucus → succession of fights over speakership + budget + debt ceiling continuing through 2025
- PARTY LEADERS faced repeated revolts (Boehner resigned 2015; McCarthy was removed as Speaker in 2023)

---
      `
    },
    {
      id: 'govideol6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Populist conservative movement that emerged in 2009 protesting TARP, the ARRA and the ACA; it helped Republicans win the House in 2010, and many of its supporters later backed Trump.",
            answer: 'Tea Party',
            acceptableAnswers: ['Tea Party', 'tea party', 'the Tea Party'],
            hint: 'Backed by groups such as Americans for Prosperity and FreedomWorks; allied House members formed the Freedom Caucus in 2015, whose pressure preceded Speaker Boehner resigning; the 16-day 2013 shutdown was over ACA funding.'
          }
        ]
      }
    },
    {
      id: 'govideol6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Apply the 5-step framework to the TEA PARTY MOVEMENT (2009-2016) and its relationship to the Republican Party under Trump after 2016. What ideological stake, coalitions, historical precedent, channels, and impact characterize this populist conservative movement?",
            options: [
              "The Tea Party rose against bailouts, the ACA and deficits as anti-establishment fiscal conservatism, then shifted under Trump toward cultural and nationalist populism.",
              "The Tea Party rose to support bank bailouts, the ACA and deficit spending as a pro-establishment movement, then shifted under Trump toward free trade.",
              "The Tea Party began as a left-wing populist movement within the Democratic Party, then merged with Occupy Wall Street before the 2016 election.",
              "The Tea Party was a formal third party that won several Senate seats on its own ballot line in 2012, then dissolved after the Republican Party adopted its platform of open immigration.",
            ],
            correctAnswer: 0,
            explanation: 'The Tea Party began in 2009 as an anti-establishment, fiscally conservative movement opposing the 2008 bank bailout (TARP), the 2009 stimulus and the Affordable Care Act, and invoking the 10th Amendment and limited government. Its supporters were mostly older, white conservatives, backed by groups such as Americans for Prosperity and FreedomWorks and covered heavily by conservative media. It worked through Republican primaries, helped the GOP gain more than 60 House seats in 2010, and later produced the House Freedom Caucus. After 2016 much of its base backed Trump, whose agenda stressed trade, immigration and nationalism more than spending cuts. It opposed bailouts and deficits, was never a left-wing movement, and never won seats on its own ballot line.'
          }
        ]
      }
    },
    {
      id: 'govideol6-content-7',
      type: 'text' as const,
      content: `
## Foundational Documents Review (Required AP Gov)

| Document | Year | Author | Key Idea | Ideological Significance |
|---|---|---|---|---|
| **DECLARATION OF INDEPENDENCE** | 1776 | Jefferson + Continental Congress | Natural rights (life, liberty, pursuit of happiness); social contract; right of revolution | Founding ENLIGHTENMENT LIBERAL ideology — Locke + Rousseau influences |
| **CONSTITUTION** | 1787-1788 | Convention delegates | Republican government; separation of powers; federalism; Bill of Rights 1791 | Compromise document — Federalist + Anti-Federalist tensions baked in |
| **FEDERALIST 10** | 1787 | Madison | Large republic controls FACTION better than small republic | FEDERALIST defense of large national government |
| **FEDERALIST 51** | 1788 | Madison | Separation of powers + checks and balances; "ambition counteract ambition" | FEDERALIST defense of complex government structure |
| **FEDERALIST 70** | 1788 | Hamilton | Energetic single executive necessary for energy + dispatch + responsibility + secrecy | FEDERALIST defense of strong unitary executive |
| **FEDERALIST 78** | 1788 | Hamilton | Judicial review necessary; judiciary "least dangerous branch" with neither sword nor purse | FEDERALIST defense of independent + powerful judiciary |
| **BRUTUS 1** | 1787 | Anti-Federalist (likely Robert Yates) | Large republic CANNOT preserve liberty; federal government will absorb states; need Bill of Rights | ANTI-FEDERALIST critique — origin of states' rights tradition + small government conservatism |
| **THE WEALTH OF NATIONS** (core principles) | 1776 | Adam Smith | Free enterprise — pursuit of self-interest, competition, efficient allocation of resources and limited government regulation of the market (EK 4.1.A.1) | Intellectual root of free-market CONSERVATIVE and LIBERTARIAN economic positions (EK 4.9.A.1) |
| **LETTER FROM BIRMINGHAM JAIL** | 1963 | Martin Luther King Jr. | Defense of NONVIOLENT DIRECT ACTION + CIVIL DISOBEDIENCE; cites Augustine that "an unjust law is no law at all"; criticizes white moderates who urged patience; argues that delaying justice amounts to denying it | LIBERAL/PROGRESSIVE tradition — civil rights as moral imperative; structural analysis of injustice; participatory democracy via direct action |

> 🔑 Key takeaway: The framework turns a news event into an AP-level analysis. Trump's coalition shows a party changing its ideological stake: tariffs and immigration limits replaced free-trade orthodoxy, and white voters without a degree and more working-class Hispanic voters moved toward the Republicans. The Tea Party shows an insurgency working through primaries, interest groups and media to move a party from within. Whether such shifts last is the key long-term question. The foundational documents supply evidence for ideological arguments: the Declaration's natural rights, Federalist 10 and 51 on faction and checks, Brutus 1's case for limited national power, the Wealth of Nations on free enterprise, and King's Letter from Birmingham Jail on unjust laws.
      `
    },
    {
      id: 'govideol6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Author of the LETTER FROM BIRMINGHAM JAIL (April 16 1963) — required AP Gov foundational document defending nonviolent direct action + civil disobedience against unjust laws.",
            answer: 'Martin Luther King Jr.',
            acceptableAnswers: ['Martin Luther King Jr.', 'Martin Luther King', 'MLK', 'King', 'Dr. King', 'Martin Luther King Jr', 'Dr. Martin Luther King Jr.'],
            hint: 'Written in margins of newspaper while jailed for violating Birmingham injunction during BIRMINGHAM CAMPAIGN April-May 1963; responded to 8 white moderate clergymen "Call for Unity"; cites Augustine that "an unjust law is no law at all"; argues that waiting for justice means denying it and that injustice in one place threatens justice everywhere.'
          },
          {
            prompt: "Required AP Gov foundational document by Madison (FEDERALIST 10) arguing that a LARGE REPUBLIC controls ___ better than a small republic by enabling more diverse interests preventing majority oppression.",
            answer: 'faction',
            acceptableAnswers: ['faction', 'Faction', 'factions'],
            hint: 'Federalist 10 (Madison Nov 22 1787); defined as "a number of citizens, whether amounting to a majority or minority of the whole, who are united and actuated by some common impulse of passion, or of interest, adverse to the rights of other citizens"; cure must NOT remove cause (liberty) but CONTROL effects (large diverse republic).'
          }
        ]
      }
    },
    {
      id: 'govideol6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each foundational document to its key argument.**`,
      exercise: {
        dropdowns: [
          {
            label: "FEDERALIST 51 (Madison Feb 6 1788) — separation of powers + checks and balances; 'AMBITION COUNTERACT AMBITION'; 'IF MEN WERE ANGELS NO GOVERNMENT NECESSARY': ___",
            options: ['Defense of large republic to control faction', 'Defense of complex government structure', 'Defense of energetic single executive', 'Defense of judicial review', 'Anti-Federalist warning about large republic']
          },
          {
            label: "FEDERALIST 70 (Hamilton 1788) — energetic single executive necessary for energy + dispatch + responsibility + secrecy: ___",
            options: ['Defense of large republic to control faction', 'Defense of complex government structure', 'Defense of energetic single executive', 'Defense of judicial review', 'Anti-Federalist warning about large republic']
          },
          {
            label: "BRUTUS 1 (Anti-Federalist Oct 1787) — large republic CANNOT preserve liberty; federal government will absorb states; need Bill of Rights: ___",
            options: ['Defense of large republic to control faction', 'Defense of complex government structure', 'Defense of energetic single executive', 'Defense of judicial review', 'Anti-Federalist warning about large republic']
          }
        ],
        correctAnswers: ['Defense of complex government structure', 'Defense of energetic single executive', 'Anti-Federalist warning about large republic'],
        hint1: 'F51 — separation of powers + checks; "ambition counteract ambition" so power restrains power; "if men were angels no gov\'t necessary" recognizes human nature flawed (Madisonian realism).',
        hint2: 'F70 — energetic single executive (NOT plural); energy = dispatch + secrecy + responsibility; rejected Roman consul model + state plural executives; established unitary executive theory foundation.',
        hint3: 'BRUTUS 1 — Anti-Federalist (likely Robert Yates) Oct 18 1787 NY Journal; argued large republic too distant from people, federal taxation crowds out states, standing army threatens liberty, Necessary + Proper + Supremacy expansive readings will absorb states, federal judiciary swallows state courts; demanded BILL OF RIGHTS as ratification condition.'
      }
    }
  ]
}
