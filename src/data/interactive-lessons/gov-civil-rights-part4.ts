export const govCivilRightsPart4Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr4-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Civil Rights × Congress (CRA, VRA, FHA, ADA, Lilly Ledbetter, Hate Crimes, RFMA) |
| Civil Rights × President (executive orders + enforcement) |
| Civil Rights × Federalism (Reconstruction, Jim Crow, state resistance, state RFRAs) |
| Civil Rights × Interest Groups + Social Movements (NAACP, ACLU, NOW, HRC, CRM, BLM) |

> 🔑 Key idea: No single institution produces civil rights change. Congress writes statutes such as the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Presidents act through executive orders and enforcement, as when Truman desegregated the armed forces and Eisenhower sent troops to Little Rock. Federalism cuts both ways: states have resisted federal civil rights rules and have also expanded rights on their own. Interest groups and social movements supply the litigation, protest and public pressure that push the branches to act. This part shows how these actors interact.
      `
    },
    {
      id: 'govcivr4-content',
      type: 'text' as const,
      content: `
## Civil Rights × Congress

| Statute | Year | Provisions + Significance |
|---|---|---|
| **Civil Rights Act of 1866** | 1866 | First post-Civil War civil rights law; granted citizenship to all persons born in US (precursor to 14th Am); right to make contracts, own property, sue + be sued; reach private discrimination via 13th Am (Jones v. Mayer 1968) |
| **Civil Rights Act of 1875** | 1875 | Prohibited private discrimination in public accommodations; STRUCK by CIVIL RIGHTS CASES 1883 (state action requirement of 14th Am) |
| **CIVIL RIGHTS ACT 1964** | 1964 | Title II public accommodations + Title VI federal funding + Title VII employment + EEOC; LBJ; Commerce Clause basis (Heart of Atlanta + Katzenbach v. McClung 1964) |
| **24TH AMENDMENT** | 1964 | Banned poll taxes in federal elections; Harper 1966 extended to state |
| **VOTING RIGHTS ACT 1965** | 1965 | Section 2 nationwide + Section 5 preclearance; reauthorized 1970, 1975, 1982, 2006 |
| **IMMIGRATION ACT 1965** | 1965 | Repealed national origin quotas of 1924 Act; eliminated explicit racial discrimination in immigration |
| **FAIR HOUSING ACT 1968** | 1968 | Banned housing discrimination on race, color, religion, national origin; expanded to sex 1974 + disability + familial status 1988 |
| **TITLE IX** | 1972 | Sex discrimination in federally funded education; transformed women's athletics |
| **REHABILITATION ACT 1973** | 1973 | §504 banned disability discrimination in federally funded programs |
| **IDEA** | 1975 | Free Appropriate Public Education for students with disabilities |
| **AMERICANS WITH DISABILITIES ACT 1990** | 1990 | Comprehensive disability rights; Title I employment + II state/local + III public accommodations + IV telecom; GHW Bush signed |
| **CIVIL RIGHTS ACT 1991** | 1991 | Allowed jury trials + compensatory + punitive damages for Title VII violations; reversed several SCOTUS decisions narrowing employment discrimination law |
| **VIOLENCE AGAINST WOMEN ACT 1994** | 1994 | Federal protections for victims of domestic violence + sexual assault; civil remedy provision struck US v. Morrison 2000 |
| **DON'T ASK DON'T TELL REPEAL** | 2010 | Allowed openly LGBTQ+ service in military |
| **LILLY LEDBETTER FAIR PAY ACT 2009** | 2009 | First bill Obama signed; reset 180-day SOL for pay discrimination; reversed Ledbetter v. Goodyear 2007 |
| **MATTHEW SHEPARD HATE CRIMES ACT 2009** | 2009 | Expanded federal hate crimes to gender, sexual orientation, gender identity, disability |
| **ADA AMENDMENTS ACT 2008** | 2008 | Broadened definition of "disability" after Sutton 1999 + Toyota v. Williams 2002 narrowed |
| **RESPECT FOR MARRIAGE ACT 2022** | 2022 | Repealed DOMA; required federal + state recognition of same-sex + interracial marriages performed legally elsewhere; bipartisan response to Dobbs 2022 |
      `
    },
    {
      id: 'govcivr4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of the amendment that permanently abolished slavery after the Emancipation Proclamation.",
            answer: '13',
            acceptableAnswers: ['13', '13th', 'thirteenth', 'thirteen'],
            hint: 'Ratified 1865; marked a shift toward civil rights for the formerly enslaved (EK 3.12.A.1.i).'
          }
        ]
      }
    },
    {
      id: 'govcivr4-content-2',
      type: 'text' as const,
      content: `
## Civil Rights × President (Executive Action)

| Action | President | Year | Significance |
|---|---|---|---|
| **Emancipation Proclamation** | Lincoln | 1863 | Freed enslaved persons in Confederate states; preceded 13th Am 1865 |
| **EXECUTIVE ORDER 8802** | FDR | 1941 | Banned racial discrimination by federal contractors; created Fair Employment Practices Committee (FEPC); response to A. Philip Randolph threatened March on Washington |
| **EXECUTIVE ORDER 9981** | Truman | 1948 | DESEGREGATED MILITARY; established Committee on Equality of Treatment + Opportunity in Armed Forces |
| **EXECUTIVE ORDER 9980** | Truman | 1948 | Desegregated federal civilian workforce |
| **101st Airborne to Little Rock** | Eisenhower | 1957 | Federalized Arkansas National Guard + sent 101st Airborne to enforce Brown v. Board at Central High School after Gov. Faubus blocked desegregation |
| **EXECUTIVE ORDER 10925** | Kennedy | 1961 | First use of phrase "AFFIRMATIVE ACTION"; required federal contractors take affirmative action to prevent discrimination |
| **Civil Rights Act 1964 signing** | LBJ | 1964 | Signed July 2, 1964, after a cloture vote ended a Senate filibuster |
| **Voting Rights Act 1965 signing** | LBJ | 1965 | "We Shall Overcome" speech to Congress March 15 1965; signed Aug 6 1965 |
| **EXECUTIVE ORDER 11246** | LBJ | 1965 | Required AFFIRMATIVE ACTION by federal contractors; basis for affirmative action regulations; Carter later consolidated its enforcement in the Labor Department (1978) |
| **EXECUTIVE ORDER 11375** | LBJ | 1967 | Added sex to EO 11246 |
| **DACA (Deferred Action for Childhood Arrivals)** | Obama | 2012 | Deferred deportation for ~700K childhood arrivals; in DHS v. Regents of UC (2020) the Court blocked the 2017 rescission as arbitrary and capricious under the Administrative Procedure Act |
| **EXECUTIVE ORDER 13988** | Biden | 2021 | Directed agencies to apply Bostock's reasoning to other federal sex-discrimination laws; rescinded by the next president in January 2025, a reminder that executive orders can be reversed |
| **EXECUTIVE ORDER 14074** | Biden | 2022 | Set policing standards for federal law enforcement agencies after the 2020 protests over George Floyd's killing |
      `
    },
    {
      id: 'govcivr4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How have presidents used EXECUTIVE ORDERS to advance civil rights from FDR through Biden, and how do these executive actions interact with congressional civil rights statutes and judicial enforcement?",
            options: [
              "Truman desegregated the military and Johnson's Executive Order 11246 required affirmative action by contractors, acting faster than Congress but subject to court review and reversal.",
              "Eisenhower desegregated the military by executive action and Kennedy's Executive Order 11246 created the EEOC, carrying the force of statute so later presidents could not reverse them.",
              "Kennedy desegregated public schools by executive order and Nixon's Executive Order 9981 banned contractor bias, acting only after Congress authorized each order.",
              "Roosevelt ended poll taxes by executive order and Ford's Executive Order 8802 created Title IX, acting under powers the Supreme Court later said presidents lack.",
            ],
            correctAnswer: 0,
            explanation: 'Executive orders let presidents act without waiting for Congress. FDR\'s Executive Order 8802 (1941) banned racial discrimination by defense contractors, Truman\'s Executive Order 9981 (1948) desegregated the armed forces, and Johnson\'s Executive Order 11246 (1965) required affirmative action by federal contractors. Because they rest on presidential power, such orders can be reviewed by courts and reversed by later presidents. Eisenhower did not desegregate the military and Kennedy did not issue Order 11246 (the EEOC was created by the Civil Rights Act of 1964). Order 9981 was Truman\'s, not Nixon\'s, and Order 8802 was Roosevelt\'s and has nothing to do with Title IX.'
          }
        ]
      }
    },
    {
      id: 'govcivr4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year Lincoln issued the EMANCIPATION PROCLAMATION, a required foundational document that freed enslaved people in the states in rebellion.",
            answer: '1863',
            acceptableAnswers: ['1863'],
            hint: 'Issued during the Civil War, effective January 1; the 13th Amendment followed in 1865 (EK 3.12.A.1.i).'
          },
          {
            prompt: "Year *EXECUTIVE ORDER 11246* (LBJ) required AFFIRMATIVE ACTION by federal contractors.",
            answer: '1965',
            acceptableAnswers: ['1965'],
            hint: 'Followed CRA 1964; foundation of modern affirmative action regulations; sex added by EO 11375 in 1967.'
          }
        ]
      }
    },
    {
      id: 'govcivr4-content-3',
      type: 'text' as const,
      content: `
## Civil Rights × Federalism

| Era | State Resistance + Cooperation |
|---|---|
| **Reconstruction (1865-1877)** | Federal occupation of South enforced 13th + 14th + 15th Amendments + civil rights statutes; Hayes-Tilden Compromise of 1877 ended Reconstruction; federal troops withdrew |
| **Jim Crow (1877-1954)** | Southern states enacted comprehensive segregation + disenfranchisement laws (literacy tests, poll taxes, grandfather clauses, white primaries, residency requirements); Plessy v. Ferguson 1896 gave constitutional cover; federal acquiescence |
| **Massive Resistance (1954-1968)** | Southern states resisted Brown v. Board — Southern Manifesto 1956 (101 Congressional signatories); George Wallace "Stand in the Schoolhouse Door" 1963; Prince Edward County VA closed all public schools 1959-1964; required federal intervention (Eisenhower Little Rock 1957; Kennedy James Meredith Ole Miss 1962; LBJ + civil rights statutes); BROWN II 1955 "with all deliberate speed" allowed delay |
| **Voting Rights Restoration (1965+)** | VRA 1965 Section 5 preclearance forced federal review of state voting changes in covered jurisdictions; states still set many election rules (voter ID, polling hours, early voting) that affect turnout (EK 5.2.A.2) |
| **State RFRAs (1993+)** | Religious Freedom Restoration Act 1993 federal version + state versions (~30 states); allow religious exemptions from civil rights laws in some cases (Hobby Lobby 2014, Masterpiece 2018, 303 Creative 2023) |
| **State Voting Laws** | Since 2010 states have diverged: some (for example Georgia and Texas) adopted stricter voter ID and mail-ballot rules, which supporters defend as election security and critics say burden minority voters; others (for example California and Michigan) expanded automatic registration, same-day registration and mail voting |
| **State Abortion Laws (post-Dobbs)** | After Dobbs (2022) returned abortion policy to the states, about a dozen states banned most abortions while others protected access (as of 2025). Voters decided several ballot measures: Michigan and Ohio added state constitutional protections, while Kansas and Kentucky voters rejected amendments that would have removed them |
| **Sanctuary Cities (immigration)** | State + local governments decline to cooperate with federal immigration enforcement (LA, NYC, Chicago, SF, etc.) |
      `
    },
    {
      id: 'govcivr4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does FEDERALISM create both barriers to + venues for civil rights — Reconstruction, Jim Crow, Massive Resistance, state voting laws, state RFRAs, and post-Dobbs state abortion politics?",
            options: [
              "States enforced Jim Crow and resisted Brown, yet federalism also lets states expand rights through their own laws and ballot measures, as after Dobbs.",
              "States led the fight against Jim Crow while Congress resisted Brown, and federalism since Dobbs blocks states from passing their own voting, religious-liberty or abortion laws.",
              "States lost nearly all authority over civil rights after Reconstruction, so Jim Crow, massive resistance and later state voting laws were all federal statutes.",
            ],
            correctAnswer: 0,
            explanation: 'Federalism has been both a barrier and a venue. After Reconstruction, Southern states used their power over elections and schools to build Jim Crow, and after Brown they practiced massive resistance until federal troops, statutes and the Voting Rights Act\'s preclearance forced change. Yet the same structure lets states go beyond federal minimums: after Dobbs, some states protected abortion access through their own constitutions while others banned it. States did not lead the fight against Jim Crow, Dobbs did not bar states from making their own laws, and Jim Crow laws were state laws, not federal statutes.'
          }
        ]
      }
    },
    {
      id: 'govcivr4-content-4',
      type: 'text' as const,
      content: `
## Civil Rights × Interest Groups + Social Movements

| Organization/Movement | Founded | Focus |
|---|---|---|
| **NAACP** | 1909 (W.E.B. Du Bois et al.) | Racial equality litigation + advocacy; founded after Springfield 1908 race riot |
| **NAACP Legal Defense & Educational Fund (LDF)** | 1940 (Thurgood Marshall) | Litigation arm; Brown v. Board 1954; ongoing affirmative action + voting rights cases |
| **American Civil Liberties Union (ACLU)** | 1920 | Civil liberties + civil rights litigation across multiple categories |
| **Anti-Defamation League (ADL)** | 1913 | Combat antisemitism + bigotry generally |
| **National Organization for Women (NOW)** | 1966 (Betty Friedan et al.) | Women's rights + ERA + reproductive rights + workplace equality |
| **National Women's Law Center** | 1972 | Sex discrimination litigation + advocacy |
| **MALDEF (Mexican American Legal Defense)** | 1968 | Latino civil rights litigation |
| **National Council of La Raza (now UnidosUS)** | 1968 | Hispanic civil rights + advocacy |
| **Asian American Legal Defense Fund (AALDEF)** | 1974 | Asian American civil rights litigation |
| **Lambda Legal** | 1973 | LGBTQ+ rights litigation; Lawrence v. Texas 2003, Obergefell 2015 |
| **Human Rights Campaign (HRC)** | 1980 | LGBTQ+ political advocacy + lobbying |
| **GLAAD** | 1985 | LGBTQ+ media representation |
| **Disability Rights Education + Defense Fund (DREDF)** | 1979 | Disability rights litigation + advocacy |
| **Council of Parent Attorneys + Advocates (COPAA)** | 1998 | IDEA + special education advocacy |
      `
    },
    {
      id: 'govcivr4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each civil rights organization to its description.**`,
      exercise: {
        dropdowns: [
          {
            label: "Founded 1909 (W.E.B. Du Bois et al.); racial equality litigation + advocacy; legal arm (LDF) founded 1940 by Thurgood Marshall: ___",
            options: ['NAACP', 'ACLU', 'NOW', 'HRC', 'Lambda Legal']
          },
          {
            label: "Founded 1966 by Betty Friedan et al.; women's rights + ERA + reproductive rights + workplace equality: ___",
            options: ['NAACP', 'ACLU', 'NOW', 'HRC', 'Lambda Legal']
          },
          {
            label: "Founded 1973; LGBTQ+ rights LITIGATION; Lawrence v. Texas 2003, Obergefell 2015: ___",
            options: ['NAACP', 'ACLU', 'NOW', 'HRC', 'Lambda Legal']
          }
        ],
        correctAnswers: ['NAACP', 'NOW', 'Lambda Legal'],
        hint1: 'NAACP — founded 1909 after Springfield 1908 race riot; LDF founded 1940 with Thurgood Marshall as first director-counsel; Brown v. Board 1954.',
        hint2: 'NOW — Betty Friedan ("The Feminine Mystique" 1963) co-founded; primary mainstream women\'s rights organization; pushed ERA in 1970s.',
        hint3: 'Lambda Legal — primary LGBTQ+ litigation organization; Lawrence v. Texas 2003 (overruled Bowers); Obergefell v. Hodges 2015 (marriage equality); HRC (founded 1980) does political advocacy/lobbying.'
      }
    },
    {
      id: 'govcivr4-content-5',
      type: 'text' as const,
      content: `
| Movement | Years | Significance |
|---|---|---|
| **Abolitionist Movement** | 1830s-1865 | Garrison, Douglass, Stowe; led to 13th Am 1865 |
| **Women's Suffrage Movement** | 1848-1920 | Seneca Falls 1848 → 19th Am 1920; Anthony, Stanton, Paul |
| **Civil Rights Movement (CRM)** | 1954-1968 | Brown 1954 → MLK assassination 1968; SCLC + SNCC + CORE + NAACP; Montgomery + Birmingham + Selma; CRA 1964 + VRA 1965 + FHA 1968 |
| **Black Power Movement** | 1966-1975 | Stokely Carmichael; Black Panthers (1966-1982); Malcolm X (assassinated 1965); separate political/cultural strand |
| **Chicano Movement** | 1960s-1970s | Cesar Chavez + United Farm Workers; Brown Berets; La Raza Unida Party |
| **American Indian Movement (AIM)** | 1968-present | Alcatraz occupation 1969-1971; Wounded Knee 1973 |
| **Disability Rights Movement** | 1970s-present | "Section 504 sit-ins" 1977; ADA 1990 |
| **LGBTQ+ Rights Movement** | 1969-present | Stonewall riots June 28 1969; AIDS activism (ACT UP 1987); marriage equality movement; trans rights movement (2010s+) |
| **Black Lives Matter** | 2013-present | Founded after George Zimmerman acquittal in Trayvon Martin killing; mass protests after George Floyd's killing by a Minneapolis police officer in May 2020; policing and criminal justice focus |
| **Me Too Movement** | 2017+ (Tarana Burke 2006) | Sexual harassment + assault accountability |

> 🔑 Key takeaway: Lasting civil rights change usually needs more than one institution. Statutes passed by Congress are the most durable tools; executive orders act faster but can be narrowed by courts or reversed by the next president. Federalism means a right can look very different from state to state, as the eras of Jim Crow, massive resistance and post-Dobbs abortion law all show. Interest groups such as the NAACP and NOW and social movements from abolition to Black Lives Matter create the pressure and the test cases that lead the branches to respond.
      `
    },
    {
      id: 'govcivr4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How does the BLACK LIVES MATTER movement (2013-present) compare to the CIVIL RIGHTS MOVEMENT (1954-1968) in terms of organizational structure, tactics, focus, and federal response?",
            options: [
              "BLM is decentralized and social-media driven with a focus on policing, while the hierarchical 1950s-60s movement won landmark statutes against legal segregation.",
              "BLM is a single hierarchical organization led by one president, while the decentralized 1950s-60s movement focused mainly on policing and won few federal statutes.",
              "BLM relies on litigation by one legal fund, while the 1950s-60s movement relied on social media networks and focused on mass incarceration.",
              "BLM and the 1950s-60s movement had identical structures, tactics and goals, and both produced the Civil Rights Act of 1964 and the Voting Rights Act.",
            ],
            correctAnswer: 0,
            explanation: 'The two movements differ in structure, focus and results. Black Lives Matter, founded in 2013, is decentralized and organized largely through social media, and it focuses on policing and criminal justice. The 1950s-60s movement worked through organizations with recognized leaders (SCLC, SNCC, CORE, NAACP) and targeted legal segregation and voting barriers, winning the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Federal responses to the 2020 protests were narrower (a federal policing executive order; the George Floyd Justice in Policing Act passed the House but not the Senate). BLM is not one hierarchical organization or a litigation fund, and the movements differ in goals and tactics.'
          }
        ]
      }
    }
  ]
}
