export const govPublicOpinionPart5Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli5-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Polling history (Literary Digest 1936 failure → Gallup scientific era → telephone → cellphone → online era) |
| Civil rights opinion evolution (Black equality 1940s-2020s; school desegregation; interracial marriage) |
| Gay rights opinion revolution (DOMA 1996 majority opposed gay marriage → Obergefell 2015 majority supportive → trans rights contested) |
| Abortion opinion (stable ~60% pro-Roe 1973-2022 → Dobbs reaction 2022) |
| Trust in government decline (~73% in 1958 → ~20% post-Watergate sustained low) |

> 🔑 Key idea: Public opinion changes over time, but not at one speed. Some views shift dramatically: support for same-sex marriage rose from about 12 percent in 1988 to about 69 percent in 2024, and approval of interracial marriage climbed even further over sixty years. Others hold steady, such as the roughly 60 percent who supported Roe for decades. Trust in the federal government has fallen sharply since the 1960s and stayed low. This part traces those trends and the history of the polling that measured them, from the Literary Digest's 1936 failure to today's online panels.
      `
    },
    {
      id: 'govpubli5-content',
      type: 'text' as const,
      content: `
## History of Polling

### 1824: First "Straw Poll"

- Harrisburg Pennsylvanian newspaper conducted informal "straw poll" for 1824 election
- Showed Andrew Jackson leading over John Quincy Adams
- Foreshadowed scientific polling but unsystematic + biased

### 1916-1932: Literary Digest Era

- LITERARY DIGEST magazine conducted MAIL-IN polls of millions of readers
- Correctly predicted 5 consecutive elections (1916, 1920, 1924, 1928, 1932)
- Massive sample size compensated for non-random sampling when class less correlated with vote
- Sent postcards to magazine subscribers + automobile owners + telephone listings

### 1936: Literary Digest Failure + Gallup Triumph

- 1936 Literary Digest sent 10M postcards (received 2.4M responses); predicted ALF LANDON landslide
- FDR won 46-2 states (60.8%)
- GEORGE GALLUP, using a far smaller, demographically balanced sample (about 50,000), correctly predicted FDR
- LITERARY DIGEST FOLDED soon after
- Gallup + Roper + Crossley pioneered SCIENTIFIC POLLING era
- Demonstrated SAMPLE QUALITY > SAMPLE SIZE

### 1948: Truman-Dewey Failure

- Polls used QUOTA SAMPLING (filled demographic quotas non-randomly)
- STOPPED POLLING WEEKS BEFORE ELECTION + missed late deciders
- Chicago Tribune "DEWEY DEFEATS TRUMAN" headline (Truman won 49.6-45.1)
- Polling industry adopted RANDOM SAMPLING + continued polling through Election Day

### 1950s-1970s: Telephone Era Begins

- ROPER, GALLUP, HARRIS dominated commercial polling
- ACADEMIC SURVEYS — University of Michigan SURVEY RESEARCH CENTER + AMERICAN NATIONAL ELECTION STUDIES (ANES) since 1948
- Field surveys + telephone surveys
- High response rates (60-80%)

### 1980s-2000s: RDD + Network Polls

- RANDOM DIGIT DIAL (RDD) phone polling dominant
- NETWORK NEWS polls — CBS/NYT, ABC/WaPo, NBC/WSJ partnerships
- 2000 election + Florida exit poll fiasco — networks called Florida for Gore early, then retracted, then called for Bush; Bush v Gore SCOTUS (Bush won by 537 votes)
      `
    },
    {
      id: 'govpubli5-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: lessons from polling history**`,
      exercise: {
        questions: [
          {
            question: "What lesson did pollsters draw from the Literary Digest's failed 1936 prediction and George Gallup's correct one?",
            options: [
                "A smaller sample built to mirror the electorate can beat a huge biased one",
                "Mail-in polls are more accurate than polls built on random samples",
                "Polls should stop several weeks before Election Day to avoid bias",
                "A larger sample will always produce a more accurate prediction of results"
            ],
            correctAnswer: 0,
            explanation: "In 1936 the Literary Digest's 2.4 million mail-in responses from subscribers, car owners and telephone listings predicted a Landon landslide, while Gallup's far smaller, demographically balanced sample correctly predicted FDR: SAMPLE QUALITY matters more than SAMPLE SIZE. The 1948 Truman-Dewey failure exposed the problems with quota sampling and with stopping polling weeks before the election."
          }
        ]
      }
    },
    {
      id: 'govpubli5-content-2',
      type: 'text' as const,
      content: `
### 2000s-2010s: Cellphone Challenge

- Cellphone-only households grew (especially young + minority + lower income)
- TCPA + FCC regulations restricted automated calling to cellphones
- Pollsters added DUAL-FRAME (landline + cellphone) sampling at higher cost
- Response rates declined dramatically (10-15% by 2010s)

### 2010s-Present: Online Era

- Pew RESEARCH AMERICAN TRENDS PANEL (2014) — high-quality probability-based online panel
- NORC AmeriSpeak (Univ of Chicago) + Ipsos KnowledgePanel — also probability-based online
- ONLINE OPT-IN PANELS (YouGov, Morning Consult, Civiqs, Lucid) — convenience samples + post-stratification weighting
- COMBINED with calibration to Census + voter file data

### 2016 + 2020 Polling Failures

- Polls UNDERESTIMATED Trump support
- 2016: National polls showed Clinton +3 (she won popular vote +2.1 — within MOE); state polls in Rust Belt failed dramatically (Michigan, Pennsylvania, Wisconsin all called for Clinton; Trump won all by ~1 pt)
- 2020: National polls showed Biden +8 (he won by +4.5 — outside MOE); state polls again underestimated Trump in Florida + Iowa + Ohio
- CAUSES — non-response bias among Trump voters; education weighting issues; "shy Trump voter" effect; polling methodology challenges
- POLLING INDUSTRY REFORMS — better cellphone + online inclusion; explicit weighting by education + recall vote + voter file calibration

### 2024: Polling Improved

- 2024 polls more accurate
- Trump won popular vote +1.5%; most aggregators showed close race within MOE
- Some pollsters predicted Trump victory (Trafalgar, Insider Advantage)
- Polymarket + Kalshi prediction markets consistently showed Trump favored

## Civil Rights Opinion Evolution

### School Integration (Brown v. Board 1954 + after)

| Year | % Support School Integration |
|---|---|
| 1942 | 32% |
| 1956 | 49% |
| 1964 | 62% |
| 1970 | 71% |
| 1980 | 80% |
| 1995 | 90%+ |
| 2020 | 95%+ |

### Interracial Marriage (Loving v. Virginia 1967)

| Year | % Approve Interracial Marriage (Black-White) |
|---|---|
| 1958 | 4% |
| 1968 | 20% |
| 1978 | 36% |
| 1991 | 48% |
| 2003 | 64% |
| 2013 | 87% |
| 2021 | 94% |

### Black Equality

- 1944 Gunnar Myrdal's AN AMERICAN DILEMMA documented gap between American Creed (equality) + American practice (segregation/discrimination)
- 1947 Truman ordered military integration despite weak public support
- 1954 Brown v. Board began legal transformation
- 1964 Civil Rights Act + 1965 VRA legislative breakthroughs
- 1970s+ INCREASED majority support for desegregation + equal rights
- BUT continued partisan + regional + age divisions on AFFIRMATIVE ACTION + REPARATIONS + POLICE REFORM + race-related issues
- George Floyd murder + BLM protests 2020 produced TEMPORARY surge in Dem support for racial reform; Rep opposition + 2021-24 backlash
      `
    },
    {
      id: 'govpubli5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Why have POLLS UNDERESTIMATED TRUMP SUPPORT in 2016 + 2020, and what METHODOLOGICAL REFORMS did the polling industry adopt by 2024?",
            options: [
              "Nonresponse among low-trust and non-college voters skewed samples, so pollsters began weighting by education and past vote and blending phone, text and online modes.",
              "Polls were too small, too old and too slow to measure Trump support, so by 2024 pollsters simply doubled their sample sizes and kept landline-only methods.",
              "Trump voters lied to pollsters in large numbers, so the industry banned online polling and returned to door-to-door interviews by 2024.",
              "Polls overestimated Trump in 2016 and 2020, so pollsters reduced the weight given to rural and non-college voters in their 2024 samples.",
            ],
            correctAnswer: 0,
            explanation: 'In 2016 national polls were close (Clinton led by about 3 and won the popular vote by 2.1), but state polls in Michigan, Pennsylvania and Wisconsin missed Trump\'s narrow wins. In 2020 polls had Biden up about 8; he won by 4.5. The main cause was nonresponse: voters with low trust in institutions, many without college degrees, were less likely to answer, and many pollsters had not weighted by education. By 2024 most pollsters weighted by education and often by past vote, calibrated samples to voter files and mixed phone, text and online modes and the 2024 polls were more accurate. Samples were not just too small, online polling was not banned, and polls underestimated Trump rather than overestimating him.'
          }
        ]
      }
    },
    {
      id: 'govpubli5-content-3',
      type: 'text' as const,
      content: `
## Gay Rights Opinion Revolution

| Year | % Support Same-Sex Marriage |
|---|---|
| 1988 | 12% |
| 1996 | 27% (DOMA passed bipartisan) |
| 2003 | 32% (Lawrence v. Texas struck sodomy laws) |
| 2008 | 39% (CA Prop 8 banned same-sex marriage) |
| 2011 | 53% (FIRST MAJORITY in Gallup) |
| 2015 | 60% (Obergefell v. Hodges) |
| 2024 | 69% (record 71% in 2022-23) |

ONE OF FASTEST OPINION SHIFTS IN AMERICAN HISTORY — driven by:
- INCREASED VISIBILITY of LGBTQ Americans (coming out + Will & Grace + Modern Family + Ellen)
- INTERPERSONAL CONTACT (knowing gay family/friends/colleagues)
- GENERATIONAL REPLACEMENT (older opponents dying; younger supporters rising)
- COURT RULINGS PRECEDING + FOLLOWING opinion shift (Massachusetts Goodridge 2003; Lawrence 2003; Windsor 2013; Obergefell 2015)
- Obama "EVOLVED" position 2012 (after Biden); subsequent Dem unanimity
- Even Republican leaders (Cheney) expressed personal support for gay family members
- POST-OBERGEFELL: gay marriage now consensus issue
- TRANS RIGHTS more contested (especially trans athletes in women's sports + youth gender-affirming care)

## Abortion Opinion

| Year | % Roe Should Stand |
|---|---|
| 1989 | 58% |
| 2000 | 64% |
| 2010 | 64% |
| 2022 (pre-Dobbs) | 60-65% (consistent for decades) |
| 2022 (post-Dobbs Aug) | 62% |
| 2024 | 65% support legal in all/most cases |

REMARKABLY STABLE for 50 years until Dobbs 2022 reaction:
- Roe v. Wade 1973 + Doe v. Bolton 1973 established constitutional right; immediate political mobilization
- 1980s+ Republican Party adopted pro-life position; Democratic Party pro-choice
- Public opinion ~60% pro-Roe but more nuanced on specific restrictions
- DOBBS v. JACKSON WOMEN'S HEALTH 2022 reversed Roe; mobilized pro-choice
- 2022 KS (red state) referendum 59% rejected abortion ban
- 2022 KY referendum rejected abortion ban
- 2023 OH referendum 57% protected abortion rights
- 2024: AZ + MO + MD + NV + NY + CO + MT + FL + NE + SD voted on abortion measures (abortion-rights side prevailed in most; measures failed in FL, NE and SD)
- 2024: Trump said abortion law should be left to the states

## Gun Control Opinion

| Issue | Public Support | Result |
|---|---|---|
| Universal background checks | 80%+ for decades | FAILED legislatively (Senate 60-vote requirement) |
| Assault weapons ban | 60% | Expired 2004; failed reinstate |
| Red flag laws | 70%+ | Adopted in some states |
| Bipartisan Safer Communities Act 2022 | Modest | Passed post-Uvalde shooting (modest reforms) |

INTENSITY MISMATCH — opponents (NRA + gun rights advocates) much more INTENSE than diffuse majority supporters.

## Climate Change Opinion

| Year | % Climate Change Real + Human-Caused |
|---|---|
| 1989 | ~50% |
| 2010 | ~50% (lower among Reps) |
| 2024 | ~70% Americans + ~95% scientists |

PARTISAN GAP MASSIVE: 78% of Dems vs 23% of Reps call climate change a major threat (Pew, 2023), among the largest partisan gaps on any issue.
      `
    },
    {
      id: 'govpubli5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What explains the DRAMATIC TRANSFORMATION of PUBLIC OPINION on SAME-SEX MARRIAGE — from 12% support in 1988 to 69% in 2024 — making it ONE OF THE FASTEST OPINION SHIFTS IN AMERICAN HISTORY?",
            options: [
              "More people came out and gained gay friends and relatives, younger cohorts replaced older ones, and elite cues and court rulings reinforced the change.",
              "Older Americans changed their minds en masse after Obergefell, while younger cohorts grew more opposed, so generational replacement slowed the overall shift.",
              "A single Supreme Court ruling in 1988 created the shift by itself, since public opinion on marriage rarely changes without a direct order from the courts.",
              "Religious leaders united behind same-sex marriage in the 1990s, and both parties endorsed it before any state legalized it in 2003.",
            ],
            correctAnswer: 0,
            explanation: 'Support for same-sex marriage rose from about 12 percent in 1988 to a majority in 2011 and about 69 percent in 2024. Several forces worked together. As more gay Americans came out, more people knew gay friends, relatives and coworkers, and that personal contact reduced opposition. Younger, more supportive cohorts replaced older, more opposed ones. Visibility in popular culture grew. Court rulings (Goodridge in 2003, Windsor in 2013, Obergefell in 2015) and leaders\' changing positions, such as President Obama\'s in 2012, reinforced the trend. Younger cohorts did not grow more opposed, no 1988 ruling created the shift, and religious leaders and both parties did not unite in support before 2003.'
          }
        ]
      }
    },
    {
      id: 'govpubli5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "1996 federal law (signed by Bill Clinton + bipartisan majorities) defining MARRIAGE federally as ONE MAN + ONE WOMAN + permitting states to refuse recognition of other states' same-sex marriages.",
            answer: 'Defense of Marriage Act',
            acceptableAnswers: ['Defense of Marriage Act', 'DOMA', 'Defense of Marriage Act (DOMA)'],
            hint: 'DOMA passed Congress with bipartisan supermajorities (House 342-67; Senate 85-14); signed by Clinton September 1996; reflected anti-gay-marriage majority public opinion at time; Section 3 (federal definition) struck by Windsor 2013; entire act effectively superseded by Obergefell 2015; Respect for Marriage Act 2022 formally repealed DOMA + codified federal recognition of same-sex marriage.'
          }
        ]
      }
    },
    {
      id: 'govpubli5-content-4',
      type: 'text' as const,
      content: `
## Trust in Government

| Year | % Trust Federal Government Always/Most of Time |
|---|---|
| 1958 | 73% |
| 1964 | 77% (peak) |
| 1972 | 53% |
| 1976 | 33% (Watergate) |
| 1980 | 27% (Carter) |
| 1986 | 44% (Reagan recovery) |
| 1994 | 21% (Clinton/GOP Revolution) |
| 2001 | 60% (post-9/11 spike) |
| 2008 | 17% (Iraq + financial crisis) |
| 2014 | 24% (Obama) |
| 2024 | 22% (Pew; 2023 low: 16%) |

DRAMATIC DECLINE since 1960s — driven by:
- VIETNAM WAR credibility gap
- WATERGATE 1972-74
- ECONOMIC STAGFLATION 1970s
- IRAN HOSTAGE CRISIS 1979-81
- IRAN-CONTRA 1986-87
- BUSH I broken "no new taxes" 1990
- CLINTON IMPEACHMENT 1998-99
- IRAQ WAR + faulty WMD claims 2003+
- FINANCIAL CRISIS 2008-09 + bank bailouts
- COVID + ECONOMIC + GOVERNMENT DYSFUNCTION 2020+
- Sharp partisan polarization and disputes over the 2020 election
- CONGRESSIONAL APPROVAL routinely below 20%

CIVIC ENGAGEMENT (Putnam BOWLING ALONE 2000) declined alongside trust — fewer civic associations + church + bowling leagues + local newspapers + community ties; SOCIAL CAPITAL eroded.

## Other Major Opinion Trends

| Issue | Direction | Magnitude |
|---|---|---|
| Marijuana legalization | Up | 1969 12% → 2024 68% |
| Capital punishment | Down then up then down | 80% 1990s → 53% 2024 |
| Confidence in police | Down (esp post-Floyd 2020) | 64% 1990s → 43% 2023 |
| Confidence in Supreme Court | Down (post-Dobbs) | 50%+ historically → ~30% 2024 (Gallup confidence) |
| Confidence in Congress | Sustained low | <20% routinely |
| Confidence in scientists | Bipartisan high → polarized post-COVID | Reps now skeptical |
| Confidence in higher education | Bipartisan high → Reps now negative | 60% Reps negative view 2024 |
| Confidence in corporations | Sustained low | <30% |

      `
    },
    {
      id: 'govpubli5-content-5',
      type: 'text' as const,
      content: `
## Two Terms to Know

**POLITICAL EFFICACY** is a citizen's belief that their participation can make a difference. *Internal* efficacy is confidence in one's own ability to understand and influence politics; *external* efficacy is the belief that government will respond to people like you. Efficacy tends to fall as trust in government declines, and people with low efficacy are less likely to vote or take part in politics.

Campaigns measure change with **TRACKING POLLS**: the same questions asked again and again, often daily with a rolling sample, to follow how views of a candidate rise or fall over the course of a campaign. Each result is compared against the **benchmark poll** taken at the campaign's start.

> 🔑 Key takeaway: Opinion change has several causes. On same-sex marriage, visibility, personal contact, generational replacement, court rulings and elite cues worked together to produce one of the fastest shifts on record. Abortion opinion stayed remarkably stable, and after Dobbs several state referendums, including in Republican-leaning states, favored abortion rights. Gun policy shows how an intense minority can block a large but less engaged majority. Trust in the federal government fell from about 73 percent in 1958 to about 22 percent in 2024, and low trust tends to lower political efficacy and participation. Campaigns follow these shifts with tracking polls, and polling methods keep adapting, though the 2016 and 2020 misses show that nonresponse can still skew results.
      `
    },
    {
      id: 'govpubli5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Term for the belief that an individual's participation in the political process will make a difference, which falls as trust in government declines (EK 5.2.A.1).",
            answer: 'political efficacy',
            acceptableAnswers: ['political efficacy', 'Political efficacy', 'efficacy', 'Efficacy'],
            hint: 'Low levels of it help explain lower voter turnout.'
          },
          {
            prompt: "Type of poll that follows how views of a candidate change over the course of a campaign (EK 4.5.A.1).",
            answer: 'tracking poll',
            acceptableAnswers: ['tracking poll', 'Tracking poll', 'tracking', 'tracking polls'],
            hint: 'Often a rolling daily sample; compare with a benchmark poll at the campaign\'s start.'
          }
        ]
      }
    },
    {
      id: 'govpubli5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each TRUST IN GOVERNMENT MILESTONE to its YEAR + LEVEL.**`,
      exercise: {
        dropdowns: [
          {
            label: "PEAK TRUST IN FEDERAL GOVERNMENT (post-WWII consensus + civil rights legislation + before Vietnam credibility gap): ___",
            options: ['1964 — 77% (peak)', '1976 — 33% (Watergate aftermath)', '2001 — 60% (post-9/11 spike)', '2008 — 17% (Iraq + financial crisis)', '2024 — 16-22% (sustained low)']
          },
          {
            label: "DRAMATIC POST-WATERGATE COLLAPSE (Nixon resignation 1974 + Vietnam War end 1975 + economic stagflation): ___",
            options: ['1964 — 77% (peak)', '1976 — 33% (Watergate aftermath)', '2001 — 60% (post-9/11 spike)', '2008 — 17% (Iraq + financial crisis)', '2024 — 16-22% (sustained low)']
          },
          {
            label: "POST-9/11 RALLY-AROUND-THE-FLAG SPIKE (briefly recovered to 1960s levels before quickly declining): ___",
            options: ['1964 — 77% (peak)', '1976 — 33% (Watergate aftermath)', '2001 — 60% (post-9/11 spike)', '2008 — 17% (Iraq + financial crisis)', '2024 — 16-22% (sustained low)']
          }
        ],
        correctAnswers: ['1964 — 77% (peak)', '1976 — 33% (Watergate aftermath)', '2001 — 60% (post-9/11 spike)'],
        hint1: '1964 PEAK — 77% trusted federal government always or most of the time; reflected post-WWII consensus + Eisenhower-Kennedy era + Civil Rights Act 1964 + Great Society programs; high faith in institutions; before Vietnam credibility gap (CIA Pentagon Papers 1971; LBJ Tonkin Resolution exaggeration revealed); subsequent decline almost continuous (with rare upticks).',
        hint2: '1976 WATERGATE AFTERMATH — 33% trusted federal government; collapsed from 77% in 1964 to 33% within 12 years; Nixon Watergate scandal 1972-74 + resignation August 1974; Vietnam War end 1975 (Saigon falls); economic stagflation 1973-75 oil shock + 1979 Iran shock; 1976 Carter elected on outsider/honest message; never recovered to mid-60s levels.',
        hint3: '2001 POST-9/11 SPIKE — 60% briefly recovered after September 11 2001 attacks (rally-around-the-flag effect); Bush approval reached 90%+; major bipartisan legislation (PATRIOT Act, Iraq Authorization, NCLB); but quickly declined as Iraq War + faulty WMD claims + Hurricane Katrina + financial crisis tanked trust again; 2008 trust at 17% during financial crisis; never returned to post-9/11 levels; mostly ~15-25% range since 2008.'
      }
    }
  ]
}
