export const govMediaTechnologyPart5Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia5-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Era of partisan press (1790s-1850s) — Hamilton's Gazette + Jefferson's National Gazette |
| Penny press + commercial newspapers (1830s-1890s) — Sun + Herald + Pulitzer + Hearst |
| Yellow journalism + muckraking (1890s-1910s) — Spanish-American War + Sinclair + Tarbell |
| Broadcast era (1920s-1980s) — radio + TV networks + Fairness Doctrine 1949-87 |
| Cable + 24-hour news (1980-2000s) — CNN 1980 + Fox 1996 + MSNBC 1996 |
| Digital + social media era (2000s-present) — internet + Facebook + Twitter + smartphones + AI |

> 🔑 Key idea: American media developed through six eras, and each changed how politics works. In the PARTISAN PRESS era (1790s-1850s), papers such as Hamilton's Gazette of the United States and Jefferson's National Gazette were party organs, and the Sedition Act of 1798 punished opposition editors. The PENNY PRESS (from the New York Sun, 1833) made cheap, advertising-funded papers for mass audiences. In the YELLOW JOURNALISM and MUCKRAKING era (1890s-1910s), sensational coverage fed the push for the Spanish-American War, while muckrakers such as Upton Sinclair (The Jungle, 1906) and Ida Tarbell spurred Progressive reforms. The BROADCAST era brought FDR's fireside chats, televised debates from 1960 and the Fairness Doctrine (1949-1987). CABLE brought 24-hour news (CNN, 1980) and partisan outlets after 1987. The DIGITAL era, shaped by Section 230 (1996), social media and smartphones, fragmented the audience.
      `
    },
    {
      id: 'govmedia5-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: eras of American media**`,
      exercise: {
        questions: [
          {
            question: "Upton Sinclair's The Jungle exposed conditions in meatpacking and led to the Pure Food and Drug Act. Which era of American media does this example illustrate?",
            options: [
                "The partisan press era",
                "The penny press era",
                "The muckraking era",
                "The broadcast era"
            ],
            correctAnswer: 2,
            explanation: "The overview places Upton Sinclair's The Jungle (1906) in the YELLOW JOURNALISM + MUCKRAKING era (1890s-1910s) of progressive investigative journalism. The partisan press era featured party-funded papers, the penny press era introduced cheap advertising-supported papers, and the broadcast era centered on radio and television."
          }
        ]
      }
    },
    {
      id: 'govmedia5-content',
      type: 'text' as const,
      content: `
## Era 1: Partisan Press (1790s-1850s)

| Element | Details |
|---|---|
| **HAMILTON's GAZETTE** | Gazette of the United States (1789-1804); John Fenno editor; Federalist organ |
| **JEFFERSON's NATIONAL GAZETTE** | (1791-93); Philip Freneau editor; Republican response |
| **GOVERNMENT PRINTING** | Federal printing contracts subsidized partisan papers; Niles' Weekly Register; Daily National Intelligencer |
| **TOM PAINE** | Common Sense (1776; tens of thousands of copies or more); Crisis (1776-83 boost morale at Valley Forge) |
| **SEDITION ACT 1798** | Adams + Federalists prosecuted opposition Republican press; ~25 indicted + 10 convicted; expired 1801 under Jefferson |
| **PENNY PRESS** | Benjamin Day NY Sun (1833 first penny paper at 1¢) + James Gordon Bennett NY Herald (1835); REVOLUTIONIZED journalism |

## Era 2: Penny Press + Commercial Newspapers (1830s-1890s)

| Element | Details |
|---|---|
| **NY SUN (1833)** | Benjamin Day; first penny paper (1¢ vs traditional 6¢); CHEAP MASS-PRODUCED + ADVERTISING-SUPPORTED model |
| **NY HERALD (1835)** | James Gordon Bennett; sensational + objective reporting; technological innovation (telegraph + speed) |
| **NY TRIBUNE (1841)** | Horace Greeley; Whig + later Republican leanings; "Go West, young man"; published Marx + Engels 1851-62 |
| **NY TIMES (1851)** | Henry Raymond; rapidly grew to major paper |
| **JOSEPH PULITZER NY WORLD (1883)** | Sensational + investigative + working-class appeal; circulation wars |
| **WILLIAM RANDOLPH HEARST NY JOURNAL (1895)** | Acquired by Hearst; competition with Pulitzer drove yellow journalism |
| **TELEGRAPH** | Samuel Morse 1844; AP (Associated Press) 1846 cooperative news service |
| **CIVIL WAR COVERAGE** | First major war with extensive press coverage + photography (Mathew Brady) |
      `
    },
    {
      id: 'govmedia5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA EVOLUTION ERA to its KEY DEVELOPMENTS.**`,
      exercise: {
        dropdowns: [
          {
            label: "PARTISAN PRESS ERA (1790s-1850s) — _______:",
            options: ['Party-funded papers such as Hamilton\'s and Jefferson\'s gazettes; Sedition Act prosecutions of editors', 'Cheap, advertising-funded papers such as the New York Sun; the telegraph and the Associated Press', 'Sensational circulation wars and muckrakers such as Upton Sinclair, Ida Tarbell and Ida B. Wells', 'Radio and network TV, FDR\'s fireside chats, the Fairness Doctrine and the 1960 televised debate', 'CNN\'s 24-hour news, repeal of the Fairness Doctrine, national talk radio, Fox News and MSNBC', 'Section 230, social media platforms, smartphones and algorithm-driven news feeds']
          }
        ],
        correctAnswers: ['Party-funded papers such as Hamilton\'s and Jefferson\'s gazettes; Sedition Act prosecutions of editors'],
        hint1: "Before the 1830s newspapers were openly partisan: Hamilton's allies backed the Gazette of the United States, Jefferson's backed the National Gazette, and the Sedition Act of 1798 was used to prosecute Republican editors."
      }
    },
    {
      id: 'govmedia5-content-2',
      type: 'text' as const,
      content: `
## Era 3: Yellow Journalism + Muckraking (1890s-1910s)

### Yellow Journalism

**HEARST + PULITZER CIRCULATION WAR** drove SENSATIONALIST + EXAGGERATED coverage; "yellow journalism" named after Yellow Kid comic; **SPANISH-AMERICAN WAR 1898** — Hearst alleged "remember the Maine"; "you furnish the pictures, I'll furnish the war" (likely apocryphal but captures dynamic).

### Muckraking

**MUCKRAKING** — Theodore Roosevelt's term (1906) for progressive investigative journalism; named after Pilgrim's Progress muckraker:

| Journalist | Work + Year | Reform |
|---|---|---|
| **UPTON SINCLAIR** | The Jungle (1906); Chicago meatpacking | Pure Food + Drug Act 1906 + Meat Inspection Act 1906 |
| **IDA TARBELL** | History of the Standard Oil Company (1904) | Standard Oil antitrust breakup 1911 |
| **LINCOLN STEFFENS** | The Shame of the Cities (1904); urban corruption | Municipal reform |
| **JACOB RIIS** | How the Other Half Lives (1890); tenement photographs | Housing reform |
| **IDA B. WELLS** | A Red Record (1895); lynching investigations | Anti-lynching advocacy |
| **DAVID GRAHAM PHILLIPS** | The Treason of the Senate (1906) | 17th Amendment 1913 (direct election senators) |

### Era of Reform
- **MUCKRAKING JOURNALISM** drove PROGRESSIVE ERA reforms (~1890-1920)
- **MAGAZINE ERA** — McClure's + Cosmopolitan + Hampton's + American Magazine
- **HUDDLED MASSES** + IMMIGRATION COVERAGE
- **WORLD WAR I** (1917-18) — Committee on Public Information (George Creel) propaganda
      `
    },
    {
      id: 'govmedia5-content-3',
      type: 'text' as const,
      content: `
## Era 4: Broadcast Era (1920s-1980s)

| Element | Details |
|---|---|
| **RADIO** | KDKA Pittsburgh first commercial 1920 + RCA + NBC 1926 + CBS 1927 + ABC 1943 |
| **FDR FIRESIDE CHATS** | 1933-44; ~30 radio addresses; reassured during Depression + WWII |
| **TV EMERGES** | Demonstrations 1939 + post-WWII expansion + 1948 Truman-Dewey first TV election + 1948-50 ~9% household TV → 1955 ~65% → 1960 ~88% |
| **MAJOR NETWORKS** | NBC + CBS + ABC dominated; "Big Three" oligopoly until cable |
| **FAIRNESS DOCTRINE 1949-1987** | FCC required broadcasters present BALANCED views on controversial issues; INTRODUCED 1949 + REPEALED 1987 (Reagan FCC) |
| **KENNEDY-NIXON DEBATE 1960** | First televised presidential debate Sept 26 1960; TV viewers said Kennedy won (look + tan) + radio listeners said Nixon; transformed campaigning |
| **WALTER CRONKITE** | "Most trusted man in America" CBS Evening News 1962-81; "We are mired in stalemate" Vietnam 1968 reportedly turned LBJ |
| **TET OFFENSIVE 1968** | Viet Cong/NVA surprise attacks; turned US public opinion against Vietnam war via TV coverage |
| **WATERGATE 1972-74** | Bob Woodward + Carl Bernstein WaPo + Deep Throat Mark Felt FBI; brought down Nixon (resigned Aug 1974) |
| **NETWORK NEWS PEAK** | Network evening news ~50M viewers 1970s; declined to ~20M by 2024 |

## Era 5: Cable + 24-Hour News (1980-2000s)

| Year | Event |
|---|---|
| **1980** | CNN founded (Ted Turner); first 24-HOUR NEWS network |
| **1987** | FAIRNESS DOCTRINE REPEALED (Reagan FCC); ENABLED partisan broadcasting |
| **1988** | RUSH LIMBAUGH SHOW national syndication; talk radio explosion |
| **1991** | CNN GULF WAR coverage; 24/7 live war coverage cemented cable news |
| **1995** | DRUDGE REPORT (Matt Drudge) launched; broke Lewinsky scandal Jan 17 1998 |
| **1996** | TELECOMMUNICATIONS ACT — deregulated broadcasting + telecom + enabled cross-ownership; FOX NEWS founded (Murdoch + Roger Ailes); MSNBC founded (NBC + Microsoft) |
| **2000** | BUSH v. GORE — extensive cable coverage of Florida recount + decision |
| **2001** | 9/11 — wall-to-wall cable news coverage cemented dominance |
| **2003** | IRAQ WAR coverage; embedded journalists |
      `
    },
    {
      id: 'govmedia5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which 1987 FCC ACTION enabled the EXPLOSION of CONSERVATIVE TALK RADIO (Rush Limbaugh 1988+) by ELIMINATING the requirement that broadcasters present BALANCED views on controversial issues?",
            options: [
              "The FCC's repeal of the Fairness Doctrine",
              "The FCC's repeal of the equal-time rule for candidates",
              "Congress's passage of the Telecommunications Act",
              "The FCC's adoption of the Section 315 debate exemption",
            ],
            correctAnswer: 0,
            explanation: 'The FCC repealed the Fairness Doctrine in August 1987. Since 1949 it had required broadcast licensees to cover controversial issues and present contrasting views, justified by the scarcity of broadcast frequencies (upheld in Red Lion Broadcasting v. FCC, 1969). Once it ended, stations could air one-sided programming, and nationally syndicated conservative talk radio, led by Rush Limbaugh from 1988, grew rapidly. The equal-time rule is a separate rule giving candidates equal airtime, and it was not repealed. The Telecommunications Act came in 1996 and dealt with ownership and competition, and the Section 315 debate exemption concerns candidate debates, not balanced coverage of issues. The doctrine never applied to cable or the internet.'
          }
        ]
      }
    },
    {
      id: 'govmedia5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Independent regulatory commission that licenses broadcasters and enforced the Fairness Doctrine until 1987 (an illustrative example in Topic 2.12).",
            answer: 'FCC',
            acceptableAnswers: ['FCC', 'fcc', 'Federal Communications Commission'],
            hint: 'Abbreviation of the Federal Communications Commission.'
          },
          {
            prompt: "YEAR FOX NEWS + MSNBC were both FOUNDED (cable news partisan revolution):",
            answer: '1996',
            acceptableAnswers: ['1996', "Oct 1996", "October 1996", "Jul 1996", "July 1996"],
            hint: '1996. Fox News launched in October 1996 (Rupert Murdoch and Roger Ailes) and MSNBC in July 1996 (a venture of NBC and Microsoft). The same year Congress passed the Telecommunications Act, including Section 230, so 1996 marks the start of the modern cable and internet news landscape.'
          }
        ]
      }
    },
    {
      id: 'govmedia5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA EVOLUTION ERA to its KEY DEVELOPMENTS.**`,
      exercise: {
        dropdowns: [
          {
            label: "BROADCAST ERA (1920s-1980s) — _______:",
            options: ['Party-funded papers such as Hamilton\'s and Jefferson\'s gazettes; Sedition Act prosecutions of editors', 'Cheap, advertising-funded papers such as the New York Sun; the telegraph and the Associated Press', 'Sensational circulation wars and muckrakers such as Upton Sinclair, Ida Tarbell and Ida B. Wells', 'Radio and network TV, FDR\'s fireside chats, the Fairness Doctrine and the 1960 televised debate', 'CNN\'s 24-hour news, repeal of the Fairness Doctrine, national talk radio, Fox News and MSNBC', 'Section 230, social media platforms, smartphones and algorithm-driven news feeds']
          }
        ],
        correctAnswers: ['Radio and network TV, FDR\'s fireside chats, the Fairness Doctrine and the 1960 televised debate'],
        hint1: 'The broadcast era runs from the first commercial radio station (KDKA, 1920) through the peak of network TV. FDR\'s fireside chats, the Fairness Doctrine (1949-1987) and the first televised presidential debate (1960) all belong here.'
      }
    },
    {
      id: 'govmedia5-content-4',
      type: 'text' as const,
      content: `
## Era 6: Digital + Social Media Era (2000s-present)

| Year | Event |
|---|---|
| **1996** | SECTION 230 of CDA — "26 words that created the internet" (Kosseff 2019); platform immunity |
| **2004** | FACEBOOK founded (Zuckerberg + Harvard); BLOG explosion |
| **2005** | YOUTUBE founded; most watch time now comes from algorithmic recommendations |
| **2006** | TWITTER founded (renamed X in 2023); used by about 22% of U.S. adults in 2024 |
| **2007** | iPHONE launched June 29 (Steve Jobs); MOBILE INTERNET REVOLUTION; Politico founded |
| **2008** | OBAMA campaign first major SOCIAL MEDIA campaign; Android launches |
| **2010** | INSTAGRAM founded (Kevin Systrom + Mike Krieger; acquired by Facebook 2012 \\$1B) |
| **2011** | SNAPCHAT founded (Evan Spiegel) |
| **2013** | EDWARD SNOWDEN NSA leaks (Glenn Greenwald + Laura Poitras + Barton Gellman; Pulitzer 2014) |
| **2016** | TIKTOK launched (owned by China-based ByteDance); RUSSIAN influence operation in the election (Internet Research Agency; Mueller Report 2019); Trump's Twitter use drives news coverage |
| **2017** | NETFLIX surpassed cable subscribers; cord-cutting accelerated; Axios founded; Substack founded |
| **2020** | COVID-19 pandemic + virtual campaigning + platforms label health and election misinformation, and their choices are disputed |
| **2021** | After JANUARY 6, major platforms suspend Trump's accounts (restored 2022-23) |
| **2022** | DOBBS DRAFT LEAK May 2 (Politico); ELON MUSK buys Twitter Oct 27 (\\$44B) and loosens moderation; SUBSTACK growing |
| **2023** | DOMINION v. FOX NEWS defamation suit settled for \\$787.5M (April 18); generative AI boom (ChatGPT) |
| **2024** | Podcasts and influencers central to both presidential campaigns; TikTok divest-or-ban law (April 2024; upheld in TikTok v. Garland, January 2025); Moody v. NetChoice + NetChoice v. Paxton recognize platforms' editorial discretion while sending Florida and Texas laws back to lower courts; AI-generated content spreads |

## Patterns Across Eras

| Pattern | Manifestation |
|---|---|
| **TECHNOLOGY-DRIVEN TRANSFORMATION** | Each new technology (printing press → telegraph → radio → TV → cable → internet → smartphone → AI) reshaped media-politics |
| **CONSOLIDATION + FRAGMENTATION** | Cycles between media consolidation (Big Three networks) + fragmentation (cable + internet); current era HIGHLY FRAGMENTED |
| **PARTISAN ↔ OBJECTIVE** | Partisan press (1790s-1850s) → objective journalism (1890s-1990s) → partisan again (post-1987 Fairness Doctrine repeal + cable + internet) |
| **REGULATION CHANGES** | Sedition Act 1798 + Espionage + Sedition 1917-18 + Fairness Doctrine 1949-87 + Section 230 1996 + ongoing reform debates |
| **DECLINING TRUST** | 1976 ~72% Gallup → 2024 ~31%, with a wide partisan gap |
| **WATCHDOG → ADVOCATE** | Earlier watchdog ideal → modern advocacy + alternative media + influencer politics |
      `
    },
    {
      id: 'govmedia5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Factor in the CED describing people's expanding ability to choose among cable, online and social outlets (EK 5.13.A.3.i): increased media ___.",
            answer: 'choices',
            acceptableAnswers: ['choices', 'choice', 'Choices'],
            hint: 'More options let audiences pick ideologically congenial sources.'
          }
        ]
      }
    },
    {
      id: 'govmedia5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each MEDIA EVOLUTION ERA to its KEY DEVELOPMENTS.**`,
      exercise: {
        dropdowns: [
          {
            label: "DIGITAL + SOCIAL MEDIA ERA (2000s-present) — _______:",
            options: ['Party-funded papers such as Hamilton\'s and Jefferson\'s gazettes; Sedition Act prosecutions of editors', 'Cheap, advertising-funded papers such as the New York Sun; the telegraph and the Associated Press', 'Sensational circulation wars and muckrakers such as Upton Sinclair, Ida Tarbell and Ida B. Wells', 'Radio and network TV, FDR\'s fireside chats, the Fairness Doctrine and the 1960 televised debate', 'CNN\'s 24-hour news, repeal of the Fairness Doctrine, national talk radio, Fox News and MSNBC', 'Section 230, social media platforms, smartphones and algorithm-driven news feeds']
          }
        ],
        correctAnswers: ['Section 230, social media platforms, smartphones and algorithm-driven news feeds'],
        hint1: 'The digital era begins with the internet and Section 230 (1996) and includes Facebook (2004), YouTube (2005), Twitter (2006), the iPhone (2007) and TikTok (2016), along with algorithmic feeds and AI-generated content.'
      }
    },
    {
      id: 'govmedia5-content-5',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Each new technology reshaped political communication: the printing press served parties, cheap mass papers and the telegraph created a national news business, radio and television let leaders speak directly to the public, cable created 24-hour news, and the internet put publishing in everyone's hands. Three patterns repeat. Audiences swing between consolidation (the Big Three networks) and fragmentation (cable and online). Journalism swings between partisan and objective norms, with partisanship returning after the Fairness Doctrine ended in 1987. And regulation shifts with the medium, from the Sedition Act to the Fairness Doctrine to Section 230. Trust in the mass media has fallen from about 72% (1976) to about 31% (2024), which helps explain the growth of alternative and partisan sources.
      `
    },
    {
      id: 'govmedia5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to TRACE the EVOLUTION of AMERICAN MEDIA from PARTISAN PRESS (1790s-1850s) → PENNY PRESS (1830s-1890s) → MUCKRAKING (1890s-1910s) → BROADCAST (1920s-1980s) → CABLE (1980-2000s) → DIGITAL/SOCIAL MEDIA (2000s-present) and ANALYZE PATTERNS (technology-driven transformation + consolidation/fragmentation cycles + partisan↔objective oscillation + regulation changes + declining trust + watchdog → advocate). Which response BEST CAPTURES the COMPREHENSIVE HISTORICAL ANALYSIS?",
            options: [
              "It traces party-funded papers, the penny press, muckrakers, broadcast consensus, partisan cable and social media, showing technology-driven swings between partisan and objective norms.",
              "It traces broadcast television first, then the penny press and party papers, showing that media became steadily more partisan with each new technology.",
              "It claims American media have always been objective and unregulated, since the First Amendment barred party-driven newspapers until cable.",
              "It lists famous muckrakers, publishers and social media founders from each era but never identifies patterns in technology, regulation or trust.",
            ],
            correctAnswer: 0,
            explanation: 'The strongest response traces the eras in order and names the patterns behind them: party-funded papers, the advertising-funded penny press, muckraking, broadcast-era consensus under the Fairness Doctrine, partisan cable after its 1987 repeal, and fragmented social media, with new technology driving each shift and journalism swinging between partisan and objective norms. The other responses fail. Starting with broadcast television reverses the chronology, and media did not grow steadily more partisan, since the broadcast era was less partisan than the party press. The First Amendment never barred partisan papers; the early press was openly partisan. A list of names without patterns in technology, regulation or trust does not analyze.'
          }
        ]
      }
    }
  ]
}
