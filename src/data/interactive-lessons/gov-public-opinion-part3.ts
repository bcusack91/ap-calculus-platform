export const govPublicOpinionPart3Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli3-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Demographic patterns deep dive (race + gender + religion + age + education + region + income + marital + union) |
| Ideological cleavages on major issues (abortion + guns + immigration + climate + taxes + healthcare) |
| Generational differences (Silent + Boomer + Gen X + Millennial + Gen Z) |
| Partisan opinion gaps growing on previously consensus issues |
| Race + ethnicity patterns evolving (Black + Hispanic + Asian + White realignments) |

> 🔑 Key idea: Public opinion is not spread evenly across the country. It varies in predictable ways by gender, race and ethnicity, education, religion, age, region, income and marital status, and those patterns explain who belongs to each party's coalition. This part looks at the demographic patterns, at the issues that most divide the parties (abortion, guns, immigration, climate, taxes and health care), at how generations differ, and at the growing partisan gaps on issues that once drew bipartisan agreement.
      `
    },
    {
      id: 'govpubli3-content',
      type: 'text' as const,
      content: `
## Demographic Patterns Deep Dive

### Gender (Gender Gap since 1980)

- WOMEN ~4-12 pts more Democratic than men since Reagan-Mondale 1980
- 2024: Harris won women 53-45 (+8); Trump won men 55-43 (+12) — 20-pt gender gap
- WIDENED post-Dobbs 2022 — abortion rights mobilized women, especially in midwest swing states
- Young women dramatically more Dem than young men (Gen Z gender gap = ~24 pts (margins) in some surveys)
- 2024 exit polls showed young men moving toward Republicans while young women stayed strongly Democratic

### Race + Ethnicity

| Group | Pattern |
|---|---|
| **BLACK** | ~85-90% Dem (most loyal Dem constituency since 1964 Civil Rights Act); Black Protestant churches + NAACP + Urban League + Divine Nine sororities/fraternities; Trump made GAINS with Black men 2024 (~21%); Black women 90%+ Dem |
| **HISPANIC** | Dem majority but ERODING — 2012 Obama 71%; 2024 Harris 51% to Trump 46% (highest GOP share in modern exit polls); GENERATIONAL + REGIONAL variation (Cuban + Venezuelan Rep, Mexican-American shifting Rep especially border + working class, Puerto Rican mixed); Republicans gained among working-class Hispanic voters |
| **ASIAN** | Dem majority but TRUMP GAINS 2024 (~40% — up from 27% in 2016); national-origin variation (Indian-American Dem 70%+, Vietnamese Rep lean, Chinese mixed, Korean mixed) |
| **WHITE** | DIPLOMA DIVIDE central to modern alignment — White college grads → Dem (Harris 53-45 2024); White non-college → Rep (Trump 66-32 2024); evangelical Whites 80% Trump; Catholic Whites split; non-religious Whites Dem |
      `
    },
    {
      id: 'govpubli3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Demographic group that has been the MOST LOYAL Democratic constituency since the Civil Rights Act 1964, voting ~85-90% Democratic in presidential elections.",
            answer: 'Black Americans',
            acceptableAnswers: ['Black Americans', 'African Americans', 'Black voters', 'Black', 'African American voters', 'Blacks', 'Black men and women', 'Black community', 'African-American'],
            hint: 'Civil Rights Act 1964 + Voting Rights Act 1965 (LBJ Dem) cemented Dem loyalty; Black Protestant churches central mobilization; Trump made gains with Black men 2024 (~21%) but Black women 90%+ Dem; central to Dem primary (SC firewall propelled Biden 2020).'
          },
          {
            prompt: "Phenomenon (about 4-12 points since 1980) in which WOMEN vote more Democratic than MEN; widened post-Dobbs 2022.",
            answer: 'gender gap',
            acceptableAnswers: ['gender gap', 'Gender gap', 'Gender Gap', 'gender voting gap', 'gendergap'],
            hint: 'First emerged Reagan-Mondale 1980; women voted Dem ~4-12 pts more than men; widened post-Dobbs 2022 mobilizing women on abortion; 2024 Harris won women 53-45 + Trump won men 55-43 = ~20-pt gap; Gen Z gender gap = ~24 pts (margins); young men moved toward Republicans in 2024.'
          }
        ]
      }
    },
    {
      id: 'govpubli3-content-2',
      type: 'text' as const,
      content: `
### Education (Diploma Divide)

- WHITE COLLEGE GRADS: shifted Dem dramatically since 1990s
- WHITE NON-COLLEGE: shifted Rep dramatically since Reagan, accelerated under Trump
- 1992: White college Bush 41%, Clinton 39%, Perot 19% (essentially even); 2024: White college Harris 53-45
- 1992: White non-college Clinton 39, Bush 41, Perot 21; 2024: White non-college Trump 66-32 (+34)
- DIPLOMA DIVIDE = central realignment of modern American politics
- HISPANIC + ASIAN + BLACK NON-COLLEGE also shifting Rep (more slowly than White non-college but visible)

### Religion

| Group | Pattern |
|---|---|
| **WHITE EVANGELICALS** | ~76-82% Trump (3 elections, exit polls); core GOP base; ~13% of US adults (PRRI 2024) |
| **BLACK PROTESTANTS** | 85%+ Dem; Civil Rights legacy; Black church central to Dem mobilization |
| **CATHOLICS** | Split — Hispanic Catholics Dem majority (slipping), White Catholics Rep (especially observant); ~21% US |
| **MAINLINE PROTESTANTS** | Slight Rep lean; declining share of population (~15%); United Methodists, Presbyterians, Episcopalians, Lutherans |
| **JEWS** | 70%+ Dem (consistent since FDR); Orthodox + Israel-focused increasingly Rep |
| **MUSLIMS** | Dem majority; supported Bush 2000 then shifted Dem after 9/11 + Iraq |
| **MORMONS (LDS)** | Heavily Rep (Romney 2012 nominee); Trump-skeptical 2016 + 2020 + 2024 (Utah closest of red states) |
| **NONES (no religious affiliation)** | ~28% of US (Pew 2024; rising); 65%+ Dem; Gen Z 40% nones |
| **HINDUS + BUDDHISTS + SIKHS** | Generally Dem majority |

### Age + Generation

| Generation | Birth Years | Pattern |
|---|---|---|
| **GREATEST/SILENT** | Pre-1945 | Mostly deceased; consensus generation; Eisenhower-FDR; high trust in institutions |
| **BOOMERS** | 1946-1964 | Split — 1960s-shaped; Boomers split between Bush + Clinton; older Boomers Rep |
| **GEN X** | 1965-1980 | Slight Rep lean; Reagan-era socialization; pragmatic + skeptical |
| **MILLENNIALS** | 1981-1996 | Dem lean; 9/11 + Iraq + Great Recession + Obama shaped them; remained Dem despite "millennials get more conservative as they age" predictions failing |
| **GEN Z** | 1997-2012 | Dem majority but TRUMP GAINS with young men 2024; COVID + Trump + climate + social media + manosphere podcasts |
      `
    },
    {
      id: 'govpubli3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each demographic group to its 2024 PRESIDENTIAL VOTE PATTERN.**`,
      exercise: {
        dropdowns: [
          {
            label: "WHITE EVANGELICALS — voted: ___",
            options: ['Harris 53-45 (+8 Dem)', 'Trump 66-32 (+34 Rep)', 'Trump 82-17 (+65 Rep)', 'Trump 46-51 Hispanic shift', 'Roughly even split']
          }
        ],
        correctAnswers: ['Trump 82-17 (+65 Rep)'],
        hint1: 'WHITE EVANGELICALS — ~76-82% Trump in 3 elections (2016 + 2020 + 2024 exit polls); core GOP base; ~13% of US adults (PRRI 2024); mobilized by abortion + religious liberty + judicial appointments (judicial appointments that led to Dobbs); Faith and Freedom Coalition (Ralph Reed) + Family Research Council + Focus on the Family + American Family Association.'
      }
    },
    {
      id: 'govpubli3-content-3',
      type: 'text' as const,
      content: `
### Region

- **NORTHEAST** — Dem stronghold (NY, MA, CT, NJ, RI, VT, MD, DE)
- **PACIFIC COAST** — Dem stronghold (CA, OR, WA, HI)
- **SOUTH** — Rep stronghold (most former Confederate states + KY + WV + OK); GA + NC + VA contested
- **MIDWEST** — Mostly contested; OH increasingly Rep; MI + WI + PA + MN swingers
- **MOUNTAIN WEST** — Mostly Rep (UT + WY + ID + MT) but CO + NV + AZ + NM contested
- **GREAT PLAINS** — Heavily Rep (NE + KS + ND + SD + IA)
- **APPALACHIA** — Rapidly shifting Rep (former Dem ancestral areas)

### Income

- BOTTOM 20%: Dem majority but Trump gains 2024
- LOWER MIDDLE: Split, Trump gains
- MIDDLE INCOME: Roughly even
- UPPER MIDDLE: Slight Dem lean (especially college-educated suburban)
- TOP 1%: Increasingly Dem (Wall Street + Silicon Valley + Hollywood + academia + medicine)
- Income predicts vote LESS WELL than in mid-20th century when class was central

### Marital Status

- MARRIED: Rep lean (especially with children)
- SINGLE: Dem lean (especially single women)
- "MARRIAGE GAP" — single women Harris +23 vs married men Trump +22 (2024 exit poll)
- Cohabiting + LGBTQ relationships also Dem lean

### Union Membership

- Union households Dem lean BUT eroding
- Manufacturing + construction unions split (Trump cracked these)
- Public sector unions (teachers, nurses, government workers) heavily Dem
- Police + corrections + fire unions Rep lean
- Total union density only ~10% (down from 35% in 1950s)
      `
    },
    {
      id: 'govpubli3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What is the DIPLOMA DIVIDE in American politics, why did it emerge, and how has it RESHAPED the parties' coalitions?",
            options: [
              "White college graduates have moved toward Democrats and white non-college voters toward Republicans, making education a central coalition divide.",
              "College-educated whites have moved toward Republicans and non-college voters toward Democrats, reversing the New Deal coalition pattern of education and party.",
              "The diploma divide is the gap in turnout between graduates and dropouts, and it emerged when several states began requiring diplomas to register in the 1990s.",
              "The diploma divide is a gap in campaign donations from universities, and it emerged after Citizens United allowed colleges to fund super PACs directly.",
            ],
            correctAnswer: 0,
            explanation: 'The diploma divide is the sorting of white voters by whether they hold a four-year degree. In 1992 both groups split almost evenly; by 2024 white college graduates voted about 53 to 45 Democratic and white voters without a degree about 66 to 32 Republican. Explanations include cultural issues (graduates tend to be more liberal on social questions), the economy (non-college workers lost more manufacturing jobs to trade), different levels of trust in experts and universities, and geography. The result is a Democratic coalition anchored in college-educated suburbs and cities and a Republican coalition anchored in non-college, small-town and rural areas. Graduates did not move toward Republicans, and the divide describes how groups vote, not registration rules or campaign donations.'
          }
        ]
      }
    },
    {
      id: 'govpubli3-content-4',
      type: 'text' as const,
      content: `
## Ideological Cleavages on Major Issues

### Abortion

- DEM = pro-choice + Roe codification + Hyde Amendment repeal
- REP = pro-life + restrictions + post-Dobbs state bans
- Public opinion ~60% pro-Roe but more nuanced on specific restrictions
- Post-Dobbs 2022 mobilized pro-choice voters; KS + KY + OH + MI + MT + VT + CA + AZ + MO referenda all favored abortion rights (including red states), though 2024 measures failed in FL, NE and SD
- 2024: Trump said abortion policy should be left to the states

### Guns

- DEM = control (universal background checks 80%+ support, assault weapons ban majority, red flag laws majority)
- REP = rights (Second Amendment originalism, NRA influence, concealed carry expansion)
- Public opinion: 80%+ for background checks (failed legislatively), 60% assault weapons ban, but 70%+ Dems vs 30% Reps on intensity
- INTENSITY beats numbers — NRA + Gun Owners of America small intense beat lukewarm majority
- 2008 DC v. Heller individual right to bear arms; 2010 McDonald incorporation

### Immigration

- DEM = inclusive (DACA + path to citizenship + asylum + comprehensive reform)
- REP = restrictive (border wall + restrictionism + asylum limits + deportation focus)
- 80%+ for DACA Dreamers; 50/50 on path to citizenship; 60%+ for border security; rising support for restriction after record border crossings in 2022-23
- Hispanic voters not monolithically pro-immigrant — many working-class Hispanics support enforcement

### Climate Change

- DEM = urgent action (Paris Agreement + IRA + transition to clean energy)
- REP = skeptical (rejoin Paris uncertain; oil + gas friendly; "clean coal"; nuclear support bipartisan)
- Wider partisan gap than almost any other issue
- Pew 2023: 78% of Democrats vs 23% of Republicans call it a major threat
- Gen Z + Millennials more concerned than older voters across both parties

### Taxes

- DEM = progressive (raise on wealthy + corporate; expand earned income credit + child credit)
- REP = lower across board (TCJA 2017 lowered + want extension; cut corporate)
- 60%+ support raising taxes on wealthy; 60%+ support raising corporate tax
- TCJA 2017 polled poorly when passed, but tax cuts remain central to the GOP brand
- 2024 Harris proposed taxes on \\$400K+; Trump proposed extending TCJA + new tax cuts

### Healthcare

- DEM = expansion (ACA preservation + Medicare for All wing + drug pricing + Medicaid expansion)
- REP = market-based (ACA repeal attempted; HSAs + insurance market reform; opposition to Medicare for All)
- ACA approval flipped from negative to positive after passage + GOP repeal threat 2017
- Drug pricing reform popular bipartisan; IRA Medicare price negotiation 2022
      `
    },
    {
      id: 'govpubli3-content-5',
      type: 'text' as const,
      content: `
## Generational Differences

| Issue | Silent | Boomer | Gen X | Millennial | Gen Z |
|---|---|---|---|---|---|
| **Gay marriage** | Opposed | Split | Mixed | Strong support | Overwhelming support |
| **Marijuana legalization** | Opposed | Split | Mostly support | Strong support | Overwhelming support |
| **Climate urgency** | Skeptical | Mixed | Mixed | High concern | Highest concern |
| **Israel/Palestine** | Strong Israel | Strong Israel | Mixed | Mixed | Most pro-Palestine (esp campus) |
| **Trust in institutions** | High | Declined | Low | Low | Lowest |
| **Religion** | Most religious | Declining | Declining | Less religious | Least religious (40% nones) |
      `
    },
    {
      id: 'govpubli3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each demographic group to its 2024 PRESIDENTIAL VOTE PATTERN.**`,
      exercise: {
        dropdowns: [
          {
            label: "WHITE COLLEGE GRADUATES — voted: ___",
            options: ['Harris 53-45 (+8 Dem)', 'Trump 66-32 (+34 Rep)', 'Trump 82-17 (+65 Rep)', 'Trump 46-51 Hispanic shift', 'Roughly even split']
          }
        ],
        correctAnswers: ['Harris 53-45 (+8 Dem)'],
        hint1: 'WHITE COLLEGE — shifted Dem dramatically since 1990s; in 1992 essentially even (Bush 41/Clinton 39); now Dem +8; this is the suburban college-educated Dem coalition (especially women); fled GOP under Trump (2018 + 2020 + 2024 election losses among this group); central to Dem urban/suburban geography.'
      }
    },
    {
      id: 'govpubli3-content-6',
      type: 'text' as const,
      content: `
## Partisan Opinion Gaps Growing on Previously Consensus Issues

Polarization has produced partisan gaps on issues that were CONSENSUS even a decade ago:

| Issue | Then | Now |
|---|---|---|
| **CLIMATE CHANGE** | Bipartisan acknowledgment of problem (Bush + McCain favored cap-and-trade 2008) | Pew 2023: 78% of Dems vs 23% of Reps call it a major threat |
| **COVID VACCINES** | Initial bipartisan support (Operation Warp Speed under Trump) | By 2021-22 a 20-30 pt partisan gap in vaccination rates |
| **NATO + UKRAINE** | Bipartisan Cold War + post-9/11 consensus | Wide gap on continued Ukraine aid (Democrats far more supportive than Republicans in 2023-24 polls) |
| **ELECTION INTEGRITY** | Bipartisan acceptance of vote results | Confidence that votes are counted accurately splits by party and flips with who wins (after 2020, most Republicans in many polls doubted the result) |
| **TRUST IN MEDIA** | Higher across both parties | Gallup 2024: about 54% of Democrats vs 12% of Republicans trust the mass media |
| **TRUST IN FBI/CIA** | Republicans historically pro-FBI/CIA | Since 2016 Democrats more favorable; Republicans more critical |
| **FREE TRADE** | Both parties pro-free-trade post-Cold War | Both parties now skeptical (Trump tariffs + Biden CHIPS + IRA Buy America) |
| **HIGHER EDUCATION** | Bipartisan support | In Pew surveys since 2019, most Republicans say colleges have a negative effect on the country; most Democrats say positive |

Growing partisan gaps like these are a form of POLARIZATION — political attitudes moving toward ideological extremes — which can produce partisan voting and gridlock in Congress (EK 2.3.A.1).

> 🔑 Key takeaway: Demographics predict opinion and vote choice, but the patterns shift over time. Women have voted more Democratic than men since 1980, Black voters remain the most loyal Democratic group, and Hispanic and Asian voters moved toward Republicans in 2024. Education is now a central divide: white college graduates lean Democratic and white voters without a degree lean Republican. Religion and age matter too, with white evangelicals strongly Republican and younger voters leaning Democratic. Most important for the exam, partisan gaps have grown even on once-consensus issues such as climate change and trust in the media. That polarization makes cross-party majorities harder to build and contributes to partisan voting and gridlock in Congress (EK 2.3.A.1).
      `
    },
    {
      id: 'govpubli3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for political attitudes moving toward ideological extremes, which can lead to partisan voting and gridlock in Congress (EK 2.3.A.1).",
            answer: 'polarization',
            acceptableAnswers: ['polarization', 'Polarization', 'political polarization', 'partisan polarization', 'ideological polarization'],
            hint: 'Growing Democrat-Republican gaps on climate, media trust and free trade are examples.'
          }
        ]
      }
    },
    {
      id: 'govpubli3-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each demographic group to its 2024 PRESIDENTIAL VOTE PATTERN.**`,
      exercise: {
        dropdowns: [
          {
            label: "WHITE NON-COLLEGE — voted: ___",
            options: ['Harris 53-45 (+8 Dem)', 'Trump 66-32 (+34 Rep)', 'Trump 82-17 (+65 Rep)', 'Trump 46-51 Hispanic shift', 'Roughly even split']
          }
        ],
        correctAnswers: ['Trump 66-32 (+34 Rep)'],
        hint1: 'WHITE NON-COLLEGE — shifted Rep dramatically since Reagan, accelerated under Trump; in 1992 essentially even (Clinton 39/Bush 41); now Rep +34; ~30+ pt swing; central to Trump GOP coalition; manufacturing job loss to China + Mexico fueled anti-trade + anti-immigration appeal; geographically dispersed in small towns + rural areas.'
      }
    },
    {
      id: 'govpubli3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Polls show the gap between Democrats and Republicans growing on issues that once drew bipartisan support, such as climate change, free trade and trust in the media. Which consequence for Congress does the CED associate with this kind of polarization?",
            options: [
              "More partisan voting and gridlock, because members find fewer areas of agreement on which to build cross-party majorities for legislation.",
              "More frequent cross-party coalitions, because polarized voters reward members who compromise with the other side.",
              "Stronger committee independence, because polarization moves major decisions out of party leaders' hands.",
              "Fewer divided governments, because polarized voters always give one party the presidency and both chambers.",
            ],
            correctAnswer: 0,
            explanation: 'EK 2.3.A.1: congressional behavior is influenced by ideological divisions between the parties; PARTISAN VOTING and POLARIZATION (political attitudes moving toward ideological extremes) can lead to GRIDLOCK, a situation in which no action can be taken for lack of consensus. Growing partisan opinion gaps reduce cross-party coalitions rather than increase them; committee leadership is set by the majority party (EK 2.2.A.2); and polarized electorates have often produced divided government (EK 2.3.A.3), which can intensify partisanship further.'
          }
        ]
      }
    }
  ]
}
