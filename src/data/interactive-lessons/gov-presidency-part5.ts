export const govPresidencyPart5Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres5-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 5 of 7 — Change Over Time**

---

| Era | Defining feature |
|---|---|
| Founding-Jacksonian (1789-1837) | Limited Article II presidency; Jackson invented modern democratic + assertive presidency |
| Lincoln + Reconstruction (1861-77) | Wartime expansion + Johnson impeachment retreat |
| Progressive Era (1901-21) | TR's "stewardship theory" + Wilson's rhetorical presidency |
| Modern presidency (1933-present) | FDR's transformation; rhetorical + administrative + national-security state |
| Imperial/post-imperial (1945-present) | Limited vs expansive views of the office debated (EK 2.6.A.3); Watergate response; modern reassertion |

> 🔑 Key idea: The presidency has expanded from a limited Article II office to the dominant institution of American government: driven by INTERNAL TRANSFORMATIONS (TR/Wilson/FDR) + EXTERNAL FORCES (industrialization, Cold War, mass media).
      `
    },
    {
      id: 'govpres5-content',
      type: 'text' as const,
      content: `
## Founding-Jacksonian Era (1789-1837)

| Period | Key developments |
|---|---|
| **Washington (1789-97)** | Set precedents (2 terms, Cabinet, neutrality, Farewell Address); refused 3rd term |
| **Adams-Jefferson-Madison-Monroe-JQA (1797-1829)** | Modest exercise of Article II authority; presidents largely deferential to Congress |
| **Marshall Court (1801-35)** | *Marbury* 1803 + *McCulloch* 1819 expanded judicial + congressional authority during weak-presidency era |
| **Andrew Jackson (1829-37)** | INVENTED the modern democratic + assertive presidency: claimed mandate from popular vote; vetoed Bank recharter (1832); invoked Maysville Road veto (1830); used spoils system (Pendleton Act 1883 reaction); Indian Removal Act 1830; Kitchen Cabinet vs. official Cabinet |

### Jackson's Innovations

| Innovation | Significance |
|---|---|
| Claimed direct popular mandate | First president elected primarily by popular vote (after 1828 democratization); first to claim representative authority outside Congress |
| Active veto use | First president to veto on policy grounds (Bank veto 1832); previous presidents vetoed only on constitutional grounds |
| Spoils system | "To the victor belong the spoils" — replaced Federalist civil service w/ Jacksonian Democrats |
| Removal of officeholders | Asserted unlimited removal authority (later limited by Congress + courts) |

## Lincoln + Reconstruction (1861-77)

| Period | Key developments |
|---|---|
| **Lincoln (1861-65)** | Civil War — suspended habeas corpus; issued the Emancipation Proclamation (1863) as a war measure; blockade declared without congressional declaration; massive federal expansion (Homestead, Pacific Railroad, Morrill Act, National Banking Acts); set precedent for wartime presidential expansion |
| **Andrew Johnson (1865-69)** | Reconstruction conflict w/ Radical Republican Congress; impeached (1868) for violating Tenure of Office Act; acquitted by 1 vote; presidency weakened |
| **Grant (1869-77)** | Scandals + congressional dominance; further presidential weakness |

### Lincoln's Wartime Constitutional Innovations

| Innovation | Significance |
|---|---|
| Suspended habeas corpus | Without congressional approval (Art I § 9 cl. 2 reserves this power); challenged in *Ex parte Merryman* 1861 (Chief Justice Taney circuit-ruled against; Lincoln ignored) |
| Blockade of Confederate ports (1861) | Without congressional war declaration; upheld in *Prize Cases* 1863 |
| Emancipation Proclamation (1863) — required foundational document | Executive war measure freeing enslaved people in states in rebellion; the 13th Amendment (1865) then abolished slavery permanently (EK 3.12.A.1.i) |
| Habeas Corpus Suspension Act 1863 | Congressional ratification of Lincoln's earlier suspension |
      `
    },
    {
      id: 'govpres5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Presidential Evolution** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes Andrew Jackson's transformation of the presidency?",
            options: [
              "He claimed a direct mandate from the people and vetoed bills on policy grounds, making the office a rival to Congress",
              "He deferred to Congress on policy and vetoed bills only on constitutional grounds, following Washington's example",
              "He created the Executive Office of the President and the modern Cabinet system to manage a growing bureaucracy",
              "He expanded presidential war powers by asking Congress for a declaration of war against Mexico in 1846"
            ],
            correctAnswer: 0,
            explanation: 'Andrew Jackson (1829-37) INVENTED modern democratic + assertive presidency: (1) DIRECT POPULAR MANDATE — first elected primarily by popular vote (1828 democratization) → first to claim representative authority outside Congress as tribune of "the people"; (2) ACTIVE VETO on POLICY grounds (not just constitutional); BANK VETO 1832 = defining moment, central issue 1832 election (Jackson won); (3) SPOILS SYSTEM "to the victor belong the spoils" — replaced Federalist civil service; (4) ASSERTIVE REMOVAL — unlimited removal authority; (5) KITCHEN CABINET — informal advisors. Template for TR + Wilson + FDR.'
          },
          {
            question: "Which best describes Lincoln's Emancipation Proclamation (1863), a required foundational document, as an exercise of presidential power?",
            options: [
              "A wartime order issued as commander in chief that freed enslaved people only in the states in rebellion",
              "A constitutional amendment passed by Congress and ratified by the states that abolished slavery in every state at once",
              "A Supreme Court order, issued after a ruling that slavery violated the Equal Protection Clause, that freed all enslaved people",
              "A treaty negotiated with Great Britain and ratified by two-thirds of the Senate to end the international slave trade for good"
            ],
            correctAnswer: 0,
            explanation: 'EK 3.12.A.1.i: the Emancipation Proclamation freed enslaved people in the states in rebellion against the United States; Lincoln justified it as a WAR MEASURE under his commander-in-chief power — an expansive use of presidential power (EK 2.6.A.3). Permanent, nationwide abolition came only with the 13th Amendment (1865). It was not a court order, and it was not a treaty.'
          }
        ]
      }
    },
    {
      id: 'govpres5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — Presidential evolution dates**`,
      exercise: {
        questions: [
          {
            prompt: "Year Lincoln issued the Emancipation Proclamation, a required foundational document.",
            answer: '1863',
            acceptableAnswers: ['1863'],
            hint: 'January 1, in the middle of the Civil War; same year as the Gettysburg Address.'
          }
        ]
      }
    },
    {
      id: 'govpres5-content-2',
      type: 'text' as const,
      content: `
## Progressive Era (1901-21)

| Period | Key developments |
|---|---|
| **Theodore Roosevelt (1901-09)** | "STEWARDSHIP THEORY" — president can do whatever Constitution + statutes don't forbid; trust-busting (Northern Securities 1904); Pure Food + Drug 1906; conservation (national parks); Bully Pulpit |
| **Taft (1909-13)** | "LITERAL CONSTRUCTION THEORY" — president can do only what Constitution + statutes specifically authorize; rejected TR's expansive view; lost 1912 election to Wilson |
| **Wilson (1913-21)** | RHETORICAL PRESIDENCY — direct appeals to public; Federal Reserve 1913, Federal Trade Commission 1914, Clayton Antitrust 1914, 17th + 18th + 19th + 16th Amendments; WWI mobilization; League of Nations failure |

### Roosevelt vs. Taft on Presidential Power

| Roosevelt | Taft |
|---|---|
| Stewardship theory | Literal construction theory |
| President can do whatever Constitution + statutes don't FORBID | President can do only what Constitution + statutes specifically AUTHORIZE |
| Result: expansive presidency | Result: limited presidency |
| Modern legacy: dominant theory in modern era | Modern legacy: minority view among presidents |

## Modern Presidency (1933-present)

| Period | Key developments |
|---|---|
| **FDR (1933-45)** | Hundred Days; New Deal; Court-packing failure 1937; WWII mobilization; 4 terms → 22nd Amendment 1951; Brownlow Committee 1937 → EOP 1939; transformed presidency into modern institutional + administrative form |
| **Truman (1945-53)** | Atomic bomb decision; Marshall Plan; NATO; Korean War (no congressional declaration); steel-mill seizure (*Youngstown* 1952); MacArthur firing |
| **Eisenhower (1953-61)** | Korean War end; Suez crisis; civil rights enforcement (Little Rock 1957); Eisenhower Doctrine; military-industrial complex warning (1961 Farewell) |
| **JFK + LBJ (1961-69)** | Cuban Missile Crisis; Civil Rights + Voting Rights + Great Society; Vietnam escalation |
| **Nixon-Ford-Carter (1969-81)** | Watergate (Imperial Presidency thesis); War Powers 1973; pardon (Ford 1974); Iran hostage crisis |
| **Reagan-GHW Bush (1981-93)** | Conservative restoration; Cold War end; Gulf War 1991 |
| **Clinton-GW Bush-Obama (1993-2017)** | Globalization era; 9/11 + War on Terror; financial crisis 2008; ACA 2010 |
| **Trump-Biden-Trump (2017-)** | Polarization era; impeachment used more often (3 of the 4 presidential impeachments since 1998, none convicted); policies reversed by executive order with each change of party |

### FDR's Modern-Presidency Transformation

| Innovation | Modern legacy |
|---|---|
| Hundred Days legislative blitz | Set template for activist presidency (Reagan 1981, Obama 2009, Trump 2017 + 2025) |
| Brownlow Committee + EOP 1939 | Created institutional presidency (~1,800 staff modern); centralized policy in White House |
| Use of radio (Fireside Chats) | Pioneered direct presidential public communication; precursor to TV + social media |
| 4 terms (1933-45) | Led to 22nd Amendment 1951 limiting to 2 terms |
| Court-packing failure | But "switch in time" → SCOTUS accepted federal regulatory power; long-term transformation of constitutional doctrine |
      `
    },
    {
      id: 'govpres5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — Presidential evolution dates**`,
      exercise: {
        questions: [
          {
            prompt: "Year of FDR's failed Court-packing plan attempting to add up to 6 SCOTUS justices.",
            answer: '1937',
            acceptableAnswers: ['1937'],
            hint: 'Same year as "switch in time" with NLRB v. Jones & Laughlin Steel.'
          },
          {
            prompt: "Year the 22nd Amendment was ratified, limiting the President to two elected terms (in response to FDR's 4 terms).",
            answer: '1951',
            acceptableAnswers: ['1951'],
            hint: 'Two years before Korean War armistice (1953).'
          }
        ]
      }
    },
    {
      id: 'govpres5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each presidential-power theory to its proponent.**`,
      exercise: {
        dropdowns: [
          {
            label: "Stewardship theory — president can do whatever Constitution + statutes don't forbid: ___",
            options: ['Theodore Roosevelt', 'William Howard Taft', 'Woodrow Wilson', 'Andrew Jackson']
          },
          {
            label: "Literal construction theory — president can do only what Constitution + statutes specifically authorize: ___",
            options: ['Theodore Roosevelt', 'William Howard Taft', 'Woodrow Wilson', 'Andrew Jackson']
          },
          {
            label: "Rhetorical presidency — direct appeals to mass public bypassing Congress: ___",
            options: ['Theodore Roosevelt', 'William Howard Taft', 'Woodrow Wilson', 'Andrew Jackson']
          }
        ],
        correctAnswers: ['Theodore Roosevelt', 'William Howard Taft', 'Woodrow Wilson'],
        hint1: 'TR\'s expansive view dominated 20th century practice (FDR through Trump-Biden-Trump).',
        hint2: 'Taft\'s narrow view lost the 1912 election to Wilson + remains minority view among modern presidents.',
        hint3: 'Wilson pioneered direct presidential appeals to public via tours + speeches — modernized via TV (FDR), social media (Trump).'
      }
    },
    {
      id: 'govpres5-content-3',
      type: 'text' as const,
      content: `
## Imperial Presidency Era (1945-present)

### The "Imperial Presidency" Debate (EK 2.6.A.3)

| Element | Description |
|---|---|
| **Definition** | Arthur Schlesinger Jr.'s *The Imperial Presidency* (1973) — modern presidency had grown beyond constitutional bounds, particularly in war + national security |
| **Key drivers** | Cold War + nuclear weapons + intelligence + standing military + EOP growth |
| **Examples** | Truman Korean War (no declaration); Vietnam escalation; Watergate; Nixon impoundment + secret bombing of Cambodia |
| **Reaction** | War Powers Resolution 1973, Budget Act 1974, FOIA expansion, FISA 1978, Independent Counsel statute 1978 |

### Modern Presidency's Imperial Resurgence

| Period | Imperial elements |
|---|---|
| Reagan-GHW Bush (1981-93) | Iran-Contra; Grenada (1983); Panama (1989); Gulf War 1991 |
| GW Bush (2001-09) | Post-9/11 AUMF; Iraq War 2003; warrantless wiretapping; enhanced interrogation; military commissions; Guantanamo |
| Obama (2009-17) | Drone strikes (~500+); Libya 2011 without congressional authorization; Iran nuclear deal as executive agreement |
| Trump (2017-21, 2025-) | Travel ban (3 versions, upheld in *Trump v. Hawaii*); border wall funding via emergency declaration; Soleimani strike 2020; broad use of the pardon power; many executive orders early in the second term |
| Biden (2021-25) | Afghanistan withdrawal; student-loan forgiveness by executive action (blocked by the courts in 2023); Israel + Ukraine military aid |

> 🔑 Key takeaway: The presidency has evolved from a LIMITED Article II office (1789-1900) through PROGRESSIVE-ERA EXPANSION (TR + Wilson) to the MODERN PRESIDENCY (FDR onward) characterized by institutional EOP + administrative state + national security state + rhetorical presidency + unilateral action; Schlesinger's Imperial Presidency thesis (1973) captured a critical moment but the underlying expansion has continued and accelerated.
      `
    },
    {
      id: 'govpres5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Presidential Power Evolution**`,
      exercise: {
        questions: [
          {
            question: "AP scenario: 'A scholar argues that the modern presidency since FDR represents a fundamental break from the framers' constitutional design.' What is the strongest argument supporting this thesis?",
            options: [
              "The framers built an executive to carry out Congress's laws, but modern presidents set the national policy agenda",
              "The framers built a plural executive council, and FDR was the first to serve as a single executive",
              "The framers gave the President power to declare war, and modern presidents have stopped using that power entirely",
              "The framers expected presidents to lead Congress, and modern presidents have become weaker than the framers wanted"
            ],
            correctAnswer: 0,
            explanation: 'Strongest argument modern presidency = fundamental break: framers designed LIMITED Article II to EXECUTE Congress\'s laws (Take Care). Modern expansion: (1) EOP — Brownlow + FDR 1939; ~1,800 staff (vs ~50 1939) → centralizes policy in WH; (2) NATIONAL SECURITY STATE — standing military ~2M, intelligence ~17 agencies, nuclear (sole launch), AUMFs (2001/2002 open-ended); (3) ADMINISTRATIVE STATE — ~2M civilian bureaucrats implementing massive delegations; (4) RHETORICAL PRESIDENCY — radio FDR, TV Eisenhower-Trump, social media; (5) UNILATERAL ACTION — EOs, agreements, signing statements, emergency declarations when Congress gridlocked. Schlesinger 1973 + modern critics: constitutional transformation framers never anticipated.'
          },
          {
            question: "What is the strongest counter-argument that the modern presidency does NOT represent a fundamental break from the framers' design?",
            options: [
              "Article II was written in broad terms, and Federalist 70 already called for an energetic and unified executive",
              "The Constitution lists the President's powers in exhaustive detail, so modern presidents act only within those specific limits",
              "Federalist 10 promised a weak executive, and modern presidents have stayed within that promise",
              "The framers favored a congressional council to run the government, so modern change fits their plan"
            ],
            correctAnswer: 0,
            explanation: 'Counter (modern presidency NOT fundamental break): framers wrote Art II in DELIBERATELY GENERAL TERMS expecting adaptation. (1) HAMILTON Federalist 70 ANTICIPATED energetic executive — "Energy in the Executive is a leading character in the definition of good government" — defended unity + 4-yr term for ACTIVE NATIONAL LEADERSHIP. (2) WASHINGTON set modern precedents (refused 3rd term but flexibility; Cabinet outside Constitution; neutrality power). (3) STRUCTURAL CHECKS REMAIN ROBUST — Congress (lawmaking/appropriations/impeachment/override/advice + consent); courts (Youngstown, US v. Nixon); voters (elections). (4) POPULAR SOVEREIGNTY — president only nationally-elected official. (5) ALL expansions subject to constitutional checks — even controversial (steel-mill seizure, Watergate, Pentagon Papers, NSA surveillance) faced judicial + congressional + electoral pushback.'
          }
        ]
      }
    }
  ]
}
