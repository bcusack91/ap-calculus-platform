export const govIdeologiesPart3Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol3-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Demographic patterns (gender gap, racial gap, education gap, religion gap, urban/rural divide, generational divide) |
| Realignments (1932 New Deal, 1968 Southern shift, 1980 Reagan, 2016 educational realignment) |
| Polarization (elite vs mass; partisan sorting; affective polarization; Pew typology) |
| Issue ownership (Dem-owned: healthcare, education, environment, civil rights; Rep-owned: defense, taxes, crime, immigration) |

> 🔑 Key idea: Ideology and party loyalty follow clear demographic lines: gender, race and ethnicity, education, religion, place and generation. Those patterns were built by realignments, lasting shifts in party coalitions: the New Deal coalition of 1932, the move of white Southerners to the Republican Party after the civil rights era, and the education divide that sharpened after 2016. This part also explains polarization: elites polarized before ordinary voters, the parties have sorted ideologically, and Americans increasingly dislike the other party, not just its policies. It ends with issue ownership, the issues on which each party is more trusted.
      `
    },
    {
      id: 'govideol3-content',
      type: 'text' as const,
      content: `
## Demographic Patterns in American Ideology

### Gender Gap

The **GENDER GAP** = consistent difference in voting behavior + ideology between men + women, especially since 1980 Reagan election:
- Women lean **MORE DEMOCRATIC** by ~10 percentage points consistently
- Largest among **YOUNG**, **UNMARRIED**, **COLLEGE-EDUCATED** women
- **MARRIED WOMEN** trend more Republican; **UNMARRIED WOMEN** much more Democratic ("MARRIAGE GAP")
- Drivers: women more supportive of social safety net + healthcare + education spending; less supportive of military intervention + gun rights + tax cuts; abortion + reproductive rights especially salient post-Dobbs 2022
- 2024: Harris won women +8 pts; Trump won men +13 pts

### Racial / Ethnic Gap

| Group | Democratic % | Notes |
|---|---|---|
| **Black Americans** | ~85-90% | Most consistently Democratic group since FDR; reinforced by CRA 1964 + VRA 1965 and the parties' positions on civil rights since the 1960s; some shift among Black men toward Trump 2024 (~20% Trump support) |
| **Hispanic Americans** | ~60% (declining) | Diverse — Cuban Americans (FL) lean Republican; Mexican + Puerto Rican lean Democratic; Trump made gains 2016-2024 (~46% Hispanic vote 2024) especially among working-class + religious + male; immigration NOT always top issue |
| **Asian Americans** | ~60-65% | Fastest-growing voter group; lean Democratic but more variable; 2024 Trump gains; education + small business + religion (varies by sub-group: Indian + Chinese strongly Dem; Vietnamese more Rep) |
| **White Americans** | ~55% Republican | Sharp internal split — White COLLEGE GRADUATES increasingly Democratic (especially women); White NON-COLLEGE increasingly Republican (DIPLOMA DIVIDE accelerated 2016+); regional variation — Northeast + Pacific Coast more Dem; South + Plains + Mountain West more Rep |
| **Native Americans** | ~60% Democratic | Vary by tribe + geography; AZ + NM + AK Native vote pivotal in close elections |

### Education Gap (Diploma Divide)

Until 2000s, college-educated voters were MORE Republican (associated with higher income + business). 2016 + 2020 + 2024 cemented REVERSAL — DIPLOMA DIVIDE:
- **WHITE COLLEGE GRADUATES** — increasingly Democratic (Biden won 51-48 2020; Harris won 56-42 2024)
- **WHITE NON-COLLEGE** — increasingly Republican (Trump won 67-32 2024); largest single demographic group
- **DRIVERS** — cultural sorting, social media news consumption, cosmopolitanism vs nationalism, college-educated more socially liberal; non-college more economically populist + culturally conservative
- **HISTORICAL SHIFT** — represents one of largest realignments in American electoral history; reshapes party coalitions
      `
    },
    {
      id: 'govideol3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for the persistent pattern since 1980 in which WOMEN vote more Democratic than men — linked to views on the safety net, health care and abortion rights.",
            answer: 'gender gap',
            acceptableAnswers: ['gender gap', 'Gender gap', 'Gender Gap', 'the gender gap'],
            hint: 'Largest among young, unmarried, college-educated women; "marriage gap" component — married women trend more Republican than unmarried women.'
          }
        ]
      }
    },
    {
      id: 'govideol3-content-2',
      type: 'text' as const,
      content: `
### Religion Gap

| Group | Democratic % | Republican % |
|---|---|---|
| **WHITE EVANGELICAL PROTESTANTS** | ~15-20% | ~80% (most consistently Republican; abortion + traditional family values + religious liberty + Israel + Trump 80%+ in 2016, 2020, 2024) |
| **BLACK PROTESTANTS** | ~85-90% | ~10% |
| **WHITE MAINLINE PROTESTANTS** | ~45% | ~50% (split, slight Republican lean; declining as share of population) |
| **CATHOLICS** | ~50% | ~50% (split; Hispanic Catholics → Dem; White Catholics → Rep; Latino Catholics shifting somewhat) |
| **JEWISH AMERICANS** | ~70% | ~25% (most consistently Dem after Black Americans; ~3% of electorate but concentrated in NY, FL, NJ, CA) |
| **MUSLIMS** | ~65% | ~25% (shifted Dem after 9/11 and the Iraq War; some moved away from Democrats in 2024 over the war in Gaza) |
| **NONES** (religiously unaffiliated) | ~65% | ~25% (FASTEST-GROWING religious group ~28-30% of US adults; younger; lean Dem; secular outlook on social issues) |
| **MORMONS / LDS** | ~25% | ~70% (consistently Republican; UT, ID; some Trump-skeptical wing — Mitt Romney) |

### Urban / Rural Divide

| Setting | Lean | Notes |
|---|---|---|
| **URBAN** (cities + dense neighborhoods) | DEMOCRATIC | Larger metros 70%+ Dem; younger, more diverse, more college-educated, more secular; higher density correlates with Dem vote |
| **SUBURBAN** | COMPETITIVE / SHIFTED DEMOCRATIC 2018-2024 | Suburban voters (especially college-educated women + minorities) shifted Dem during Trump era; key swing group |
| **RURAL** | REPUBLICAN | 70%+ Rep; older, Whiter, less college-educated, more religious; cultural + economic resentment toward urban/coastal elites; gun ownership; agricultural concerns |

This URBAN/RURAL DIVIDE is now LARGER than racial or class divides in many elections + drives state-level polarization (deep red rural states like WY, ID, ND, SD, OK; deep blue urban + coastal states like CA, NY, IL, MA).

### Generational Divide

| Generation | Birth Years | Lean | Formative Events |
|---|---|---|---|
| **GREATEST + SILENT** | 1901-1945 | Mostly deceased; surviving slightly Republican | Great Depression + WWII + Cold War start |
| **BABY BOOMERS** | 1946-1964 | Split (slightly Republican) | Vietnam + Civil Rights Movement + Watergate + Reagan Revolution |
| **GEN X** | 1965-1980 | Split (slightly Republican) | Cold War end + AIDS + Reagan/Bush + Clinton |
| **MILLENNIALS** | 1981-1996 | DEMOCRATIC (~55-60%) | 9/11 + Iraq + Great Recession 2008 + Obama + same-sex marriage |
| **GEN Z** | 1997-2012 | DEMOCRATIC (~60%+) | COVID-19 + climate + school shootings + BLM 2020 + Trump era + economic anxiety |

Younger generations are MORE LIBERAL on social issues (LGBTQ+ rights, climate, racial justice, immigration), MORE ECONOMICALLY PROGRESSIVE (favor expanded government role, Medicare for All, student debt relief), and MORE SECULAR. As they replace older generations, electorate shifts left — but offset by minority shift right + suburban-rural sorting.
      `
    },
    {
      id: 'govideol3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each demographic group to its approximate Democratic vote share in recent elections.**`,
      exercise: {
        dropdowns: [
          {
            label: "BLACK Americans — most consistently Democratic group since FDR; reinforced by CRA 1964 + VRA 1965: ~___",
            options: ['25% Democratic', '50% Democratic', '60% Democratic', '70% Democratic', '85-90% Democratic']
          },
          {
            label: "WHITE EVANGELICAL PROTESTANTS — most consistently Republican group; abortion + traditional values + roughly three-quarters or more for Trump in 2016, 2020 and 2024 exit polls: ~___",
            options: ['25% Democratic', '50% Democratic', '60% Democratic', '70% Democratic', '85-90% Democratic']
          },
          {
            label: "JEWISH AMERICANS — second most consistently Democratic religious group after Black Protestants; concentrated in NY, FL, NJ, CA: ~___",
            options: ['25% Democratic', '50% Democratic', '60% Democratic', '70% Democratic', '85-90% Democratic']
          }
        ],
        correctAnswers: ['85-90% Democratic', '25% Democratic', '70% Democratic'],
        hint1: 'BLACK ~85-90% Dem (Trump gained some ground with Black men in 2024, roughly one in five); the most loyal Democratic bloc; concentrated in major cities + the South.',
        hint2: 'WHITE EVANGELICALS roughly 75-80% or more Rep in exit polls (about a fifth to a quarter Dem); abortion + religious liberty + judicial appointments; Southern Baptist Convention + non-denominational megachurches.',
        hint3: 'JEWISH AMERICANS roughly 70% Dem; a small share of the electorate but concentrated in NY, FL, NJ, CA; Orthodox Jews lean more Republican.'
      }
    },
    {
      id: 'govideol3-content-3',
      type: 'text' as const,
      content: `
## Major Realignments

| Realignment | Year | Cause | Coalition Shift |
|---|---|---|---|
| **NEW DEAL REALIGNMENT** | 1932 | Great Depression + FDR's response | Built Democratic coalition: Black + ethnic White urban + Southern Whites + organized labor + Catholics + Jews + farmers |
| **CIVIL RIGHTS / SOUTHERN SHIFT** | 1964-1968-1980 | LBJ signing CRA 1964 + VRA 1965 ("we have lost the South for a generation"); Nixon Southern Strategy 1968 + 1972; Reagan coalition 1980 | White Southern Democrats migrated to Republican Party over civil rights, social issues; Black voters fully consolidated in Democratic Party; began LONG REALIGNMENT |
| **REAGAN REALIGNMENT** | 1980 | Reagan's appeal to religious right + Reagan Democrats (working-class Whites attracted by anti-tax, anti-Carter, hawkish foreign policy, traditional values) | Added religious right (Moral Majority 1979 - Falwell) to GOP; began GOP dominance South + Mountain West |
| **CLINTON / NEW DEMOCRAT** | 1992 | Clinton "Third Way" centrist (welfare reform, NAFTA, balanced budget) | Recovered some suburban + younger voters; sustained Democratic plurality but lost rural |
| **2016 EDUCATIONAL REALIGNMENT** | 2016+ | Trump's populist-nationalist appeal drew White non-college voters; college-educated suburban voters moved toward Democrats | DIPLOMA DIVIDE accelerated — White college voters + suburbs shifted Dem; White non-college voters fully consolidated Rep; Hispanic + Asian shifted somewhat toward GOP especially 2024 |

## Polarization

**ELITE vs MASS POLARIZATION:**
- ELITE polarization (Congress + activists + party officials) preceded mass polarization; began in 1980s + accelerated in 1990s
- MASS polarization (ordinary voters) follows but lags — most Americans hold moderate or mixed positions
- **PARTISAN SORTING**: voters increasingly align ideology with party (liberals → Dem; conservatives → Rep; few "Conservative Democrats" or "Liberal Republicans" remain, though a handful of moderates such as Sen. Susan Collins do)
- **AFFECTIVE POLARIZATION**: Americans increasingly DISLIKE the OPPOSING PARTY beyond policy disagreement; would be UPSET if child married someone from other party (1960: about 5%; a far larger share in recent surveys); many see opposing partisans as immoral or dishonest; scholars worry it weakens democratic norms

**PEW POLITICAL TYPOLOGY (2021)** identifies 9 clusters:
- **DEMOCRATIC ALIGNED**: Progressive Left (~6%), Establishment Liberals (~13%), Democratic Mainstays (~16%), Outsider Left (~10%)
- **INDEPENDENT/MIXED**: Stressed Sideliners (~15%) — disengaged
- **REPUBLICAN ALIGNED**: Ambivalent Right (~12%), Populist Right (~11%), Committed Conservatives (~7%), Faith and Flag Conservatives (~10%)
      `
    },
    {
      id: 'govideol3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How did the 1932 NEW DEAL realignment, the 1964-1980 SOUTHERN SHIFT realignment, and the 2016 EDUCATIONAL REALIGNMENT each reshape American party coalitions?",
            options: [
              "The New Deal built a Democratic coalition of labor, urban ethnics, Black voters and Southern whites, the South later shifted Republican, and college graduates moved Democratic after 2016.",
              "FDR's New Deal built a Republican coalition of business and farmers, the South shifted Democratic after 1964, and college graduates moved Republican after 2016.",
              "The 1932 election kept the Lincoln-era Republican coalition intact, the South stayed Democratic through 1980, and the 2016 shift split voters by region alone.",
              "Each realignment reshaped only Congress, and presidential coalitions of labor, farmers and Southern whites stayed fixed from 1932 through 2016.",
            ],
            correctAnswer: 0,
            explanation: 'Each realignment rebuilt the parties\' coalitions. In 1932 Franklin Roosevelt\'s response to the Depression assembled a Democratic coalition of organized labor, urban Catholic and Jewish voters, Black voters (who left their Lincoln-era Republican loyalty) and white Southerners. After Democrats passed the Civil Rights Act of 1964 and the Voting Rights Act of 1965, white Southerners moved toward the Republican Party over the following decades, while Black voters became strongly Democratic. After 2016 education became a central divide, with college-educated white voters moving Democratic and white voters without a degree moving Republican. The New Deal coalition was Democratic, not Republican, and these shifts reshaped presidential as well as congressional voting.'
          }
        ]
      }
    },
    {
      id: 'govideol3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year of the New Deal Realignment when FDR built the Democratic coalition (Black + ethnic White urban + Southern White + labor + farmers) in response to the Great Depression.",
            answer: '1932',
            acceptableAnswers: ['1932'],
            hint: 'FDR election; built coalition through Social Security, NLRA, FDIC, SEC, AAA, CCC, WPA programs; coalition lasted 1932-1968.'
          },
          {
            prompt: "Type of polarization measuring Americans' growing emotional DISLIKE of opposing party (e.g., would be upset if a child married someone from the other party — about 5% in 1960, a far larger share in recent surveys).",
            answer: 'affective polarization',
            acceptableAnswers: ['affective polarization', 'Affective polarization', 'Affective Polarization', 'affective'],
            hint: 'Beyond mere policy disagreement; sees opposing partisans as immoral, dangerous, ignorant; drives democratic backsliding concerns; distinct from issue + ideological polarization.'
          }
        ]
      }
    },
    {
      id: 'govideol3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How does AFFECTIVE POLARIZATION (dislike of opposing party) differ from ISSUE/IDEOLOGICAL POLARIZATION (policy disagreement), and what are its democratic backsliding implications?",
            options: [
              "Affective polarization is dislike and distrust of the other party beyond policy disputes, and it raises tolerance for norm-breaking by one's own side.",
              "Affective polarization is disagreement over specific policies like taxes and abortion, and it strengthens democracy by giving voters clearer party choices at election time.",
              "Affective polarization measures how far apart each party's members of Congress vote on bills, and it has fallen since 1960 as feeling thermometer scores rose.",
              "Issue polarization is emotional dislike of opposing partisans, and affective polarization is policy disagreement that rarely affects democratic norms or elections.",
            ],
            correctAnswer: 0,
            explanation: 'Affective polarization is emotional: partisans dislike and distrust the other party, not just its policies. In 1960 about 5 percent of Americans said they would be upset if their child married someone from the other party; recent surveys find a far larger share, and ratings of the opposing party have fallen sharply. Issue polarization is disagreement over policy, and policy views have moved apart less than feelings have. Scholars worry about its effects: people who see the other side as a threat become more willing to excuse norm-breaking by their own side and less willing to compromise or accept defeat. It does not strengthen democracy, and it has risen, not fallen, since 1960.'
          }
        ]
      }
    },
    {
      id: 'govideol3-content-4',
      type: 'text' as const,
      content: `
## Issue Ownership

**ISSUE OWNERSHIP** = consistent voter perception that one party handles a particular issue better:

| Democratic-Owned | Republican-Owned |
|---|---|
| Healthcare | National defense / military |
| Education | Taxes |
| Environment / climate | Crime + law enforcement |
| Civil rights | Immigration |
| Social Security + Medicare | Border security |
| Income inequality + workers' rights | Religious liberty |
| Voting rights | Gun rights |
| Abortion rights post-Dobbs (Dems gained) | Inflation + economy (varies — Reps usually trusted; Trump gained 2024 on inflation + immigration) |

Voters tend to elect parties when their OWNED issues become salient — Republicans benefit from crime/immigration/national security focus; Democrats benefit from healthcare/social safety net/civil rights focus. CAMPAIGNS attempt to set the agenda toward their owned issues.

> 🔑 Key takeaway: Demographics predict ideology: women, Black voters, secular voters, city dwellers and younger voters lean Democratic, while white evangelicals, rural residents and white voters without a degree lean Republican. Realignments explain how those coalitions formed: the New Deal Democratic coalition, the shift of the white South to the Republicans after the civil rights laws of 1964 and 1965, and the education divide that widened after 2016. Polarization began among elites and spread to voters through partisan sorting, and affective polarization, a dislike of the other party, now runs deeper than disagreement over policy. Each party is trusted more on certain issues, and campaigns try to make elections about the issues they own.
      `
    }
  ]
}
