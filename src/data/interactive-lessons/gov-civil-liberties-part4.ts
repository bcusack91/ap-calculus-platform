export const govCivilLibertiesPart4Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil4-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Civil liberties × Congress (statutes + RFRA + Patriot Act + FISA) |
| Civil liberties × President (executive orders + national security + emergencies) |
| Civil liberties × Federalism (state expansions + state restrictions + Dobbs trigger laws) |
| Civil liberties × Interest groups + media + technology (ACLU, NRA, social media) |

> 🔑 Key idea: Civil liberties are shaped by every part of the political system, not just the courts. Congress writes laws that expand or limit liberties, such as the Religious Freedom Restoration Act (1993) and the Patriot Act (2001). Presidents act in wartime and emergencies, as with Executive Order 9066 and the internment of Japanese Americans. Under federalism, states may protect more than the federal minimum but may not fall below incorporated rights. Interest groups such as the ACLU and the NRA bring test cases, and the First Amendment limits government, not private companies or platforms.
      `
    },
    {
      id: 'govcivil4-content',
      type: 'text' as const,
      content: `
## Civil Liberties × Congress

| Tool | Application |
|---|---|
| **Statutory protection beyond Constitution** | RELIGIOUS FREEDOM RESTORATION ACT (RFRA 1993) — restored compelling interest test for religious exemptions after Employment Division v. Smith 1990 narrowed Free Exercise; signed by Clinton; applied to federal government (City of Boerne v. Flores 1997 limited to federal); 21 states have STATE RFRAs |
| **National security surveillance** | USA PATRIOT ACT (2001) expanded surveillance authorities — roving wiretaps, business records (§ 215), National Security Letters; FISA AMENDMENTS ACT 2008 + FISA REAUTHORIZATIONS — § 702 (warrantless surveillance of foreigners; incidental collection of US persons' communications); FREEDOM ACT 2015 reformed NSA bulk collection after Snowden 2013 disclosures |
| **Civil rights enforcement (also affects liberties)** | Civil Rights Act 1964; Voting Rights Act 1965; ADA 1990; Hate Crimes Prevention Act 2009 |
| **Marriage + family** | Defense of Marriage Act 1996 (DOMA) defined marriage as man-woman; partially struck US v. Windsor 2013; rest displaced by Obergefell 2015; RESPECT FOR MARRIAGE ACT 2022 codified protection for same-sex + interracial marriage |
| **Constitutional override attempts** | Failed flag-burning constitutional amendments (1989-2006 multiple attempts after Texas v. Johnson 1989); failed school prayer amendments after Engel 1962 |

## Civil Liberties × President

| Action | Example |
|---|---|
| **Executive Orders** | EO 9066 (FDR 1942) authorized JAPANESE AMERICAN INTERNMENT — upheld at the time by the Court and later widely condemned; Congress apologized and paid reparations in 1988 |
| **National security surveillance** | NSA bulk collection programs revealed by Snowden 2013; PRISM + STELLAR WIND |
| **Pardon power** | Article II § 2 unlimited federal pardon (no state); used to address civil liberty controversies (e.g., Vietnam draft evader pardons by Carter 1977; Nixon's Ford 1974) |
      `
    },
    {
      id: 'govcivil4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year RELIGIOUS FREEDOM RESTORATION ACT (RFRA) restored compelling interest test for religious exemptions.",
            answer: '1993',
            acceptableAnswers: ['1993'],
            hint: 'Clinton signed; Congress responded to Employment Division v. Smith 1990.'
          },
          {
            prompt: "Year USA PATRIOT ACT expanded post-9/11 surveillance authorities.",
            answer: '2001',
            acceptableAnswers: ['2001'],
            hint: 'Signed Oct 26 2001; only 6 weeks after 9/11 attacks.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each civil-liberties × institution interaction to its example.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congressional statutory protection beyond Constitution after Employment Division v. Smith 1990: ___",
            options: ['RFRA 1993', 'USA Freedom Act (2015)', 'Section 230 (1996)', 'State trigger laws post-Dobbs']
          },
          {
            label: "Congressional act that limited the bulk collection of telephone metadata after the 2013 Snowden disclosures: ___",
            options: ['RFRA 1993', 'USA Freedom Act (2015)', 'Section 230 (1996)', 'State trigger laws post-Dobbs']
          }
        ],
        correctAnswers: ['RFRA 1993', 'USA Freedom Act (2015)'],
        hint1: 'RFRA 1993 — Clinton signed; restored compelling-interest + least-restrictive-means test for religious exemptions; congressional response to Employment Division v. Smith 1990.',
        hint2: 'USA Freedom Act 2015 — ended NSA bulk storage of phone records under the Patriot Act; one of the limits on metadata collection named in EK 3.8.A.3.'
      }
    },
    {
      id: 'govcivil4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How did the SNOWDEN DISCLOSURES (2013) affect the relationship between civil liberties and national security surveillance?",
            options: [
              "Revelations of bulk phone data collection led Congress to pass the 2015 USA Freedom Act, ending NSA storage of those records",
              "Revelations of bulk collection led Congress to expand the program, making NSA phone data storage permanent in 2015",
              "Revelations of drone strikes led the Supreme Court to strike down the Patriot Act in 2015, ending all NSA foreign surveillance",
              "Revelations of bulk collection had no policy effect, since courts ruled the disclosures inadmissible"
            ],
            correctAnswer: 0,
            explanation: 'SNOWDEN 2013: (1) NSA contractor leaked to Guardian + WaPo: (a) BULK COLLECTION of US phone metadata under § 215 Patriot Act; (b) PRISM internet under § 702 FISA Amendments Act 2008; (c) STELLAR WIND; (d) intl surveillance of allies; (2) ACLU + EFF challenges; Klayman v. Obama 2013 (likely unconstitutional); ACLU v. Clapper 2015 (2nd Cir — § 215 didn\'t authorize bulk); (3) USA FREEDOM ACT 2015 — ended bulk metadata; telecoms retain data; NSA needs court orders for specific queries; FISC reform; (4) FISA § 702 reauths 2017 + 2024 — INCIDENTAL COLLECTION of US persons; backdoor searches; (5) Strengthened ENCRYPTION (Apple-FBI 2016); ODNI transparency reports; warrant canaries; (6) Snowden Russia asylum; Espionage Act indicted; (7) Fundamental shift in public debate.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-content-2',
      type: 'text' as const,
      content: `
## Civil Liberties × Federalism

| Pattern | Example |
|---|---|
| **STATES CAN EXPAND beyond federal floor** | State constitutions can provide GREATER protection than federal Constitution (e.g., California right to privacy; Massachusetts marriage equality 2003 before Obergefell 2015); states can recognize unenumerated rights (e.g., state constitutional protections for abortion post-Dobbs 2022 in Michigan, Ohio, California) |
| **STATES CANNOT FALL BELOW federal floor** | After incorporation, states cannot violate Bill of Rights protections (e.g., must provide counsel post-Gideon 1963; cannot ban handguns post-McDonald 2010) |
| **POST-DOBBS ABORTION REGULATION** | Dobbs v. Jackson 2022 returned abortion to STATES; ~14 states enacted near-total bans via TRIGGER LAWS; ~18 states + DC expanded protections; voters in Kansas, Michigan, Ohio, Vermont, California, Kentucky, Montana, Ohio, Arizona, Maryland, New York, Nevada, Florida, South Dakota, Nebraska enshrined or rejected abortion-related amendments 2022-2024 |
| **STATE RFRAs** | 21 states + Indiana, Mississippi controversies (2015) — religious liberty laws beyond federal RFRA; some used to protect refusal to serve same-sex weddings |
| **MARIJUANA LAWS** | State-federal conflict — federal Controlled Substances Act prohibits while ~38 states have legalized medical + ~24 states recreational; raises commerce + supremacy + civil liberty issues |
| **DEATH PENALTY** | States vary widely — abolished in 23 states + moratoria; federal death penalty rare |
      `
    },
    {
      id: 'govcivil4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does federalism interact with civil liberties protection AFTER *Dobbs v. Jackson* (2022) returned abortion to state regulation?",
            options: [
              "Abortion rights now vary by state, with bans in some and new protections in others via laws and ballot measures",
              "Abortion rights are now set by Congress alone, which passed a national standard that overrides all state protections after Dobbs",
              "Abortion rights are now fixed nationwide by Dobbs, which required every state to adopt the same trimester framework",
              "Abortion rights are now decided by federal courts case by case under one national test, which states cannot alter by law"
            ],
            correctAnswer: 0,
            explanation: 'POST-DOBBS FEDERALISM: Dobbs held that the Constitution does not confer a right to abortion and left its regulation to legislatures (EK 3.9.A.2). State policy then diverged: more than a dozen states enforced near-total bans, several through "trigger laws" written to take effect once the Court changed course, while other states added protections by statute, by state constitutional amendment, or through ballot measures (Kansas voters, for example, rejected an anti-abortion amendment in August 2022). State constitutions and courts can protect rights beyond the federal floor, which gives advocates on both sides state-level access points (EK 1.9.A.1). Congress passed no national standard, Dobbs imposed no national framework, and federal courts do not decide each case under a national abortion right.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each civil-liberties × institution interaction to its example.**`,
      exercise: {
        dropdowns: [
          {
            label: "Post-Dobbs federalism — more than a dozen states put near-total abortion restrictions into effect almost immediately: ___",
            options: ['RFRA 1993', 'USA Freedom Act (2015)', 'Section 230 (1996)', 'State trigger laws post-Dobbs']
          }
        ],
        correctAnswers: ['State trigger laws post-Dobbs'],
        hint1: 'Trigger laws — state laws written in advance to take effect if the Supreme Court ended the constitutional abortion right; several took effect within days or weeks of Dobbs (June 2022).'
      }
    },
    {
      id: 'govcivil4-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "A state supreme court interprets its state constitution to protect more speech than the U.S. Supreme Court protects under the First Amendment. Which statement is accurate?",
            options: [
              "This is allowed, because incorporated rights set a minimum that states may exceed but may not fall below",
              "This is unconstitutional, because the Supremacy Clause bars states from granting more rights than the Constitution",
              "This is allowed only if Congress first approves the state constitution under the Commerce Clause",
              "This is unconstitutional, because selective incorporation applies the 10th Amendment to speech"
            ],
            correctAnswer: 0,
            explanation: 'SELECTIVE INCORPORATION (EK 3.7.A.1) imposes LIMITATIONS on state regulation of civil liberties: through the 14th Amendment\'s Due Process Clause, incorporated Bill of Rights protections are a FLOOR the states cannot go below. Nothing stops a state from giving its residents MORE protection under its own constitution, so the state ruling is allowed without any action by Congress. The Supremacy Clause makes federal law prevail over conflicting state law, but broader state protection of speech does not conflict with the First Amendment.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-content-3',
      type: 'text' as const,
      content: `
## Civil Liberties × Interest Groups + Media + Technology

| Actor | Role |
|---|---|
| **AMERICAN CIVIL LIBERTIES UNION (ACLU)** | Founded 1920; major civil liberties litigator; ~1.5M members; defends speech (often unpopular speech), religious liberty, criminal procedure, privacy; involved in many landmark cases including Scopes Monkey Trial 1925 + Tinker 1969 + Citizens United 2010 (filed amicus) + many Patriot Act + Snowden surveillance challenges |
| **NATIONAL RIFLE ASSOCIATION (NRA)** | Founded 1871; major 2nd Amendment advocacy; central to Heller 2008 + McDonald 2010 cases; significant lobbying + electoral spending |
| **NATIONAL ASSOCIATION OF EVANGELICALS + ALLIANCE DEFENDING FREEDOM** | Religious liberty advocacy; involved in Hobby Lobby 2014 + Trinity Lutheran 2017 + 303 Creative 2023 |
| **PLANNED PARENTHOOD + NARAL** | Reproductive rights advocacy; central to Roe 1973 + Casey 1992 + post-Dobbs ballot initiatives |
| **MEDIA + 1ST AM** | Press freedom protected against prior restraint (NYT v. US 1971); Branzburg v. Hayes 1972 — no constitutional reporters' privilege from grand jury subpoenas; ~50 state shield laws |
| **SOCIAL MEDIA + 1ST AM** | First Amendment only restricts STATE actors, not PRIVATE platforms (Manhattan Community Access v. Halleck 2019); Section 230 of Communications Decency Act 1996 immunizes platforms from user content; ongoing debates about platform moderation, government 'jawboning' (Murthy v. Missouri 2024 limited standing) |

> 🔑 Key takeaway: The scope of a civil liberty at any moment reflects bargaining among institutions. Congress can respond to Court rulings with statutes (RFRA answered Employment Division v. Smith) and can trade liberty for security in laws like the Patriot Act. Presidents have restricted liberties most sharply in wartime and emergencies. Federalism lets states add protections above the federal floor, as several did for abortion access after Dobbs. Interest groups on all sides use litigation to set precedent. Finally, constitutional limits apply to government action: private platforms set their own content rules, shielded in part by Section 230.
      `
    },
    {
      id: 'govcivil4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does the doctrine that the FIRST AMENDMENT only restricts STATE actors (not PRIVATE entities) shape modern social media debates?",
            options: [
              "The First Amendment limits only government, so private platforms may moderate posts, though government pressure raises questions",
              "The First Amendment binds large platforms as public forums, so they must carry every lawful post, however offensive",
              "The First Amendment lets the government order platforms to remove false posts, since private companies have no speech rights",
              "The First Amendment applies to platforms only when they earn ad revenue, so free services may moderate however they like"
            ],
            correctAnswer: 0,
            explanation: '1ST AM STATE-ACTION DOCTRINE in social media: (1) DOCTRINE — "Congress shall make no law" + structurally only GOVERNMENT, not PRIVATE; (2) MANHATTAN COMMUNITY ACCESS v. HALLECK (2019) — private public-access cable operator NOT state actor; (3) SECTION 230 (CDA 1996) — STATUTORY IMMUNITY for (a) user content + (b) good-faith moderation; protected platform model + explosive growth; (4) GOVERNMENT "JAWBONING" — MURTHY v. MISSOURI (2024) limited standing in case challenging Biden COVID misinformation outreach; (5) NETCHOICE 2024 (PAXTON + MOODY) — challenged TX + FL content moderation laws; SCOTUS sent back; signaled PLATFORMS HAVE 1ST AM EDITORIAL RIGHTS; (6) Wide latitude to moderate; users seek government intervention → compelled speech concerns.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of the amendment whose ban on unreasonable searches and seizures is at the center of the debate over government collection of digital metadata.",
            answer: '4',
            acceptableAnswers: ['4', '4th', 'fourth', 'four'],
            hint: 'EK 3.6.A.2 pairs this amendment with the 2nd in debates over public safety vs. individual rights.'
          }
        ]
      }
    }
  ]
}
