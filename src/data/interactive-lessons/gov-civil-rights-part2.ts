export const govCivilRightsPart2Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr2-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 2 of 7 — Key Processes**

---

| Section |
|---|
| Civil Rights Movement strategies (litigation + direct action + electoral + legislative) |
| Landmark civil rights legislation (CRA 1964, VRA 1965, FHA 1968, ADA 1990) |
| Judicial doctrine evolution (Plessy → Brown → desegregation) |
| Affirmative action evolution (Bakke → Grutter → SFFA) |

> 🔑 Key idea: The Civil Rights Movement combined four strategies that reinforced each other: litigation in the courts, nonviolent direct action such as boycotts, sit-ins and marches, voter registration drives, and lobbying Congress. Together they produced the landmark statutes of the 1960s, especially the Civil Rights Act of 1964 and the Voting Rights Act of 1965. This part also traces how the Court moved from "separate but equal" in Plessy (1896) to Brown (1954), and how its affirmative action rulings shifted from Bakke (1978) to SFFA (2023).
      `
    },
    {
      id: 'govcivr2-content',
      type: 'text' as const,
      content: `
## Four Parallel Civil Rights Movement Strategies

| Strategy | Organizations + Tactics + Examples |
|---|---|
| **LITIGATION** | NAACP (founded 1909, W.E.B. Du Bois) + NAACP LEGAL DEFENSE & EDUCATIONAL FUND (founded 1940, Thurgood Marshall first director-counsel); systematic constitutional challenges to Jim Crow; Smith v. Allwright 1944 (white primary); Sweatt v. Painter 1950 + McLaurin v. Oklahoma 1950 (graduate education segregation); BROWN v. BOARD 1954 + BROWN II 1955; Cooper v. Aaron 1958; Loving v. Virginia 1967; Marshall later 1st Black Supreme Court Justice (1967-1991) |
| **DIRECT ACTION** | SOUTHERN CHRISTIAN LEADERSHIP CONFERENCE (SCLC, founded 1957, MLK president) + STUDENT NONVIOLENT COORDINATING COMMITTEE (SNCC, founded 1960) + CONGRESS OF RACIAL EQUALITY (CORE, founded 1942, James Farmer); Montgomery Bus Boycott 1955-1956 (Rosa Parks, MLK rises); Greensboro lunch counter sit-ins Feb 1960; Freedom Rides 1961 (CORE + SNCC, integrated buses through South); Birmingham campaign 1963 (Bull Connor fire hoses + dogs televised — turned national opinion); March on Washington Aug 28 1963 (250,000+, "I Have a Dream"); Selma to Montgomery March 1965 ("Bloody Sunday" March 7 → VRA pushed through) |
| **ELECTORAL** | Voter registration drives in South; Mississippi Freedom Summer 1964 (1,000+ northern volunteers — Goodman, Chaney, Schwerner murdered by Klan); Mississippi Freedom Democratic Party challenged seating of all-white Mississippi delegation at 1964 DNC; Fannie Lou Hamer "Is this America?" testimony; Selma march led directly to VRA 1965 |
| **LEGISLATIVE** | Lobbying federal officials; alliance with religious groups, labor unions (UAW especially), Northern liberal Democrats, moderate Republicans; LBJ used Kennedy assassination momentum + legislative skill to push CRA 1964 + VRA 1965 + 24th Am 1964 + Immigration Act 1965 + Great Society programs |
      `
    },
    {
      id: 'govcivr2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "What were the FOUR PARALLEL STRATEGIES of the Civil Rights Movement and how did they combine to produce the landmark legislation of the 1960s?",
            options: [
              "Litigation, nonviolent direct action, voter registration and coalition lobbying reinforced each other and produced the Civil Rights Act of 1964 and Voting Rights Act of 1965.",
              "Armed self-defense, a third-party presidential campaign, a national boycott and court-packing pressure produced the Civil Rights Act of 1957 and the Fair Housing Act.",
              "Litigation alone produced the 1960s statutes, since direct action, voter drives and lobbying were dropped after Brown v. Board was decided in 1954.",
              "State ballot initiatives, constitutional conventions, tax strikes and petitions to the United Nations produced the 24th Amendment and the Voting Rights Act.",
            ],
            correctAnswer: 0,
            explanation: 'CIVIL RIGHTS MOVEMENT FOUR STRATEGIES: (1) LITIGATION — NAACP (1909) + LDF (1940, Marshall); Smith v. Allwright 1944, Sweatt + McLaurin 1950, BROWN 1954 + Brown II 1955, Cooper v. Aaron 1958, Loving 1967; Marshall 1st Black Justice 1967; (2) DIRECT ACTION — SCLC (1957, MLK) + SNCC (1960) + CORE (1942, Farmer); Montgomery 1955-1956 (Parks, MLK), Greensboro sit-ins Feb 1960, Freedom Rides 1961, Birmingham 1963 (Connor + Letter from Birmingham Jail), MOW Aug 28 1963 (250k+, "I Have a Dream"), Selma 1965 ("Bloody Sunday"); (3) ELECTORAL — Mississippi Freedom Summer 1964 (Goodman/Chaney/Schwerner), MFDP DNC challenge (Hamer), Selma → VRA; (4) LEGISLATIVE — religious groups + UAW + N. liberal Dems + moderate Reps; LBJ + Kennedy momentum; (5) PRODUCED CRA 1964 + 24th Am 1964 + VRA 1965 + Immigration Act 1965 + FHA 1968 + Great Society.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year of the VOTING RIGHTS ACT, which prohibits racial discrimination in voting.",
            answer: '1965',
            acceptableAnswers: ['1965'],
            hint: 'Followed Selma "Bloody Sunday" March 7 1965; LBJ "We Shall Overcome" speech to Congress.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-content-2',
      type: 'text' as const,
      content: `
## Landmark Civil Rights Legislation

| Statute | Provisions |
|---|---|
| **CIVIL RIGHTS ACT OF 1964** | (1) TITLE II — prohibits private discrimination in PUBLIC ACCOMMODATIONS (hotels, restaurants, theaters, etc.) on basis of race, color, religion, national origin; upheld Heart of Atlanta Motel v. US 1964 + Katzenbach v. McClung 1964 under Commerce Clause; (2) TITLE VI — prohibits discrimination in FEDERALLY FUNDED PROGRAMS (schools, hospitals, etc.); used to enforce school desegregation by threatening funding; (3) TITLE VII — prohibits discrimination in EMPLOYMENT on basis of race, color, religion, sex, national origin; created EEOC (Equal Employment Opportunity Commission); foundation of employment discrimination law (extended to LGBTQ+ in Bostock 2020); (4) Other titles addressed voting registration, public facilities, education |
| **15TH AMENDMENT (1870)** | Last of the three Reconstruction Amendments: the right to vote cannot be denied "on account of race, color, or previous condition of servitude." Southern states evaded it for decades with poll taxes, literacy tests and white primaries, so Congress passed the Voting Rights Act to enforce it |
| **VOTING RIGHTS ACT OF 1965** | (1) SECTION 2 — nationwide ban on voting practices that "deny or abridge the right of any citizen to vote on account of race or color"; basis for vote dilution challenges; (2) SECTION 5 — PRECLEARANCE — required jurisdictions with history of voting discrimination (mostly South + Alaska + parts of NY, AZ, CA) to get DOJ or DC District Court preclearance before changing voting practices; (3) suspended LITERACY TESTS and sent federal examiners to register voters, sharply raising Black registration in the South; (4) Reauthorized 1970, 1975 (added language minorities), 1982, 2006 (25-year extension) |
| **24TH AMENDMENT (1964)** | Banned POLL TAXES in federal elections; Harper v. Virginia Board of Elections 1966 extended to state elections under Equal Protection |
      `
    },
    {
      id: 'govcivr2-content-2b',
      type: 'text' as const,
      content: `
## Later Civil Rights Statutes

| Statute | Provisions |
|---|---|
| **FAIR HOUSING ACT OF 1968** | Prohibits discrimination in sale, rental, financing of housing on basis of race, color, religion, national origin; expanded over time to sex (1974), disability + familial status (1988); enforcement by HUD; 13th Am companion: Jones v. Mayer 1968 + 42 USC 1982 |
| **TITLE IX OF EDUCATION AMENDMENTS 1972** | Prohibits sex discrimination in federally funded education programs; transformed women's athletics; later applied to sexual harassment + Title IX investigations on campuses |
| **AMERICANS WITH DISABILITIES ACT 1990** | Prohibits discrimination on basis of disability in (1) employment (Title I), (2) state/local government services (Title II), (3) public accommodations (Title III), (4) telecommunications (Title IV); requires "REASONABLE ACCOMMODATIONS"; signed by GHW Bush; landmark disability rights statute; Olmstead v. LC 1999 (community-based services for institutionalized) |
| **LILLY LEDBETTER FAIR PAY ACT 2009** | First bill Obama signed; reset 180-day statute of limitations for pay discrimination claims with each discriminatory paycheck; reversed Ledbetter v. Goodyear 2007 |
| **MATTHEW SHEPARD/JAMES BYRD HATE CRIMES ACT 2009** | Expanded federal hate crimes law to include crimes motivated by gender, sexual orientation, gender identity, disability |
| **RESPECT FOR MARRIAGE ACT 2022** | Repealed Defense of Marriage Act 1996; required federal + state recognition of same-sex + interracial marriages performed legally elsewhere; bipartisan in response to Dobbs 2022 + Thomas concurrence suggesting reconsidering Obergefell |
      `
    },
    {
      id: 'govcivr2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How did the CIVIL RIGHTS ACT OF 1964 use the Commerce Clause to reach private discrimination, and how do its key Titles operate?",
            options: [
              "Congress used the Commerce Clause to reach private businesses, with Title II covering public accommodations, Title VI federally funded programs and Title VII employment.",
              "Congress used the 14th Amendment alone to reach private businesses, with Title II covering voting, Title VI housing sales and Title VII interstate bus terminals.",
              "Congress used the Spending Clause to reach private businesses, with Title II covering schools, Title VI employment and Title VII hotels and restaurants serving travelers.",
              "Congress used the 15th Amendment instead of the Commerce Clause to reach private businesses, with Title II covering polling places, Title VI juries and Title VII the civil service.",
            ],
            correctAnswer: 0,
            explanation: 'CRA 1964 + COMMERCE CLAUSE: (1) STATE ACTION PROBLEM — Civil Rights Cases 1883 struck CRA 1875 (14th Am state action only); (2) COMMERCE CLAUSE WORKAROUND — Congress used Article I §8 cl. 3 to reach PRIVATE discrimination; (3) TITLE II — public accommodations (hotels, restaurants, theaters); (4) HEART OF ATLANTA MOTEL 1964 — UPHELD Title II — motel serving interstate travelers; (5) KATZENBACH v. McCLUNG 1964 — UPHELD Title II for OLLIE\'S BARBECUE Birmingham AL under AGGREGATION PRINCIPLE (serves travelers + interstate supplies); (6) TITLE VI — federally funded programs (schools, hospitals); enforce desegregation by funding cutoff; (7) TITLE VII — employment (race, color, religion, sex, national origin); EEOC; sex added by Howard Smith as poison pill — backfired; sexual harassment (Meritor 1986); LGBTQ+ (BOSTOCK 2020).'
          }
        ]
      }
    },
    {
      id: 'govcivr2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year of the CIVIL RIGHTS ACT (Title II + VI + VII).",
            answer: '1964',
            acceptableAnswers: ['1964'],
            hint: 'LBJ signed; passed after Kennedy assassination; a long Senate filibuster was broken by a cloture vote.'
          },
          {
            prompt: "Year the 15th Amendment barred denying the vote on account of race, color, or previous condition of servitude.",
            answer: '1870',
            acceptableAnswers: ['1870'],
            hint: 'The last of the three Reconstruction Amendments; it granted African American men the right to vote (EK 5.1.A.1.ii).'
          }
        ]
      }
    },
    {
      id: 'govcivr2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each civil rights statute to its key provision.**`,
      exercise: {
        dropdowns: [
          {
            label: "Banned poll taxes in federal elections (extended to state by Harper v. Virginia Board 1966): ___",
            options: ['CRA 1964 Title II', 'VRA 1965 Section 5', '24th Amendment 1964', 'FHA 1968', 'ADA 1990 Title I']
          },
          {
            label: "Required jurisdictions with history of voting discrimination to get DOJ or DC District Court preclearance before changing voting practices: ___",
            options: ['CRA 1964 Title II', 'VRA 1965 Section 5', '24th Amendment 1964', 'FHA 1968', 'ADA 1990 Title I']
          },
          {
            label: "Prohibits discrimination on basis of disability in employment, requires reasonable accommodations: ___",
            options: ['CRA 1964 Title II', 'VRA 1965 Section 5', '24th Amendment 1964', 'FHA 1968', 'ADA 1990 Title I']
          }
        ],
        correctAnswers: ['24th Amendment 1964', 'VRA 1965 Section 5', 'ADA 1990 Title I'],
        hint1: '24th Am 1964 — banned POLL TAXES in federal elections; Harper v. Virginia Board of Elections 1966 extended to state elections under Equal Protection.',
        hint2: 'VRA 1965 Section 5 — PRECLEARANCE for jurisdictions with history of voting discrimination (mostly South + parts of NY, AZ, CA).',
        hint3: 'ADA 1990 Title I — employment discrimination; Title II — state/local government services; Title III — public accommodations; Title IV — telecommunications; signed by GHW Bush.'
      }
    },
    {
      id: 'govcivr2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Which statement best describes the Voting Rights Act of 1965 as a government response to the civil rights movement?",
            options: [
              "It prohibited racial discrimination in voting and sent federal oversight to places that had used literacy tests to block Black voters.",
              "It granted women the right to vote in federal and state elections after decades of organizing and marching by the women's suffrage movement.",
              "It lowered the voting age to 18 after student protests against the Vietnam War and the military draft swept college campuses.",
              "It ended winner-take-all allocation of electors in the South so Black voters' presidential choices would count.",
            ],
            correctAnswer: 0,
            explanation: 'EK 3.11.A.1.iv: the Voting Rights Act of 1965 prohibits racial discrimination in voting. Passed after the Selma marches, it suspended literacy tests, sent federal examiners to register voters, and required covered jurisdictions to preclear changes in voting rules (Section 5). Women\'s suffrage came from the 19th Amendment (1920), the voting age of 18 from the 26th Amendment (1971), and the act did not change how states allocate electors.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-content-3',
      type: 'text' as const,
      content: `
## Judicial Doctrine Evolution: Plessy → Brown → Desegregation

| Era | Cases |
|---|---|
| **Pre-Plessy** | CIVIL RIGHTS CASES 1883 — struck Civil Rights Act 1875 prohibiting private discrimination in public accommodations (state action requirement) |
| **Separate but Equal** | PLESSY v. FERGUSON 1896 — upheld Louisiana railroad segregation under "separate but equal"; Harlan dissent: "Constitution is color-blind" |
| **Cracks in Plessy** | Missouri ex rel. Gaines v. Canada 1938 (separate law school); SWEATT v. PAINTER 1950 (Texas separate law school inherently unequal — couldn't replicate intangibles); MCLAURIN v. OKLAHOMA 1950 (segregating Black graduate student within white classroom unequal) |
| **Brown era** | BROWN v. BOARD OF EDUCATION 1954 — OVERRULED Plessy in education; "separate educational facilities are inherently unequal"; Warren unanimous; relied on Kenneth Clark doll studies; BROWN II 1955 — "all deliberate speed"; COOPER v. AARON 1958 — Little Rock, state officials bound by SCOTUS interpretation; per curiam decisions extended Brown to other public facilities |
| **Massive resistance** | Southern Manifesto 1956 (101 Congressional signatories vowed to fight Brown); George Wallace "Stand in the Schoolhouse Door" 1963; Prince Edward County VA closed all public schools 1959-1964 |
| **Desegregation enforcement** | GREEN v. COUNTY SCHOOL BOARD 1968 — "freedom of choice" plans inadequate; required affirmative steps to dismantle dual systems; SWANN v. CHARLOTTE-MECKLENBURG 1971 — upheld busing as remedy for de jure segregation; KEYES v. SCHOOL DISTRICT NO. 1 1973 (Denver — first non-Southern busing case); MILLIKEN v. BRADLEY 1974 — limited cross-district busing remedies (de jure required for cross-district remedy) |
| **Recent limits** | PARENTS INVOLVED v. SEATTLE 2007: struck race-conscious K-12 student assignment plans; Roberts: "way to stop discrimination on basis of race is to stop discriminating on basis of race"; SFFA v. HARVARD 2023: struck race-conscious college admissions |
      `
    },
    {
      id: 'govcivr2-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "For years after *Brown v. Board of Education* (1954), many Southern officials delayed or refused to desegregate their schools until presidents sent federal troops and Congress threatened federal funds. What does this show about the Supreme Court's power?",
            options: [
              "The Court relies on the executive branch and states to enforce its rulings, so they can postpone implementation.",
              "The Court can enforce its rulings directly by commanding the National Guard and arresting the state officials who resist.",
              "The Court's rulings bind only the parties in the case, so other states were never legally required to desegregate any schools at all.",
              "The Court's rulings take effect only after Congress votes to approve them, so desegregation waited for that vote.",
            ],
            correctAnswer: 0,
            explanation: 'EK 2.11.B.1.iv: one restriction on the Supreme Court is the president and the states DELAYING IMPLEMENTATION of its decisions. The Court has no army or purse; after Brown (a required case) and Brown II\'s "all deliberate speed," Southern states resisted (Southern Manifesto 1956, Little Rock 1957, school closings) until Eisenhower sent the 101st Airborne and the Civil Rights Act of 1964 tied federal funds to desegregation. The Court cannot command troops, its constitutional rulings bind all states (Cooper v. Aaron 1958), and they take effect without a vote of Congress.'
          }
        ]
      }
    },
    {
      id: 'govcivr2-content-4',
      type: 'text' as const,
      content: `
## Affirmative Action Evolution

| Case | Holding |
|---|---|
| **REGENTS v. BAKKE (1978)** | Powell controlling — STRUCK UC Davis 16-of-100 racial QUOTA but ALLOWED race as ONE FACTOR in individualized admissions ("Harvard Plan"); compromise foundation |
| **GRUTTER v. BOLLINGER (2003)** | UPHELD Michigan Law School holistic race-conscious admissions; diversity accepted as a goal; O'Connor 5-4; predicted 25-year sunset |
| **GRATZ v. BOLLINGER (2003)** | STRUCK Michigan undergraduate point-based system (mechanical 20-point race bonus) |
| **PARENTS INVOLVED v. SEATTLE (2007)** | Struck K-12 race-conscious student assignment plans |
| **FISHER v. UNIVERSITY OF TEXAS II (2016)** | UPHELD UT Austin Top 10% + holistic plan |
| **SFFA v. HARVARD/UNC (2023)** | Roberts 6-3 STRUCK Harvard and UNC race-conscious admissions, effectively OVERRULING Grutter; the majority found the programs' goals too vague to measure, saw race used as a negative for some applicants, and found no logical end point; applicants may still discuss how race affected their own lives; the Court did not decide the question for military academies |

> 🔑 Key takeaway: Civil rights advanced when courts, protest movements and Congress pushed in the same direction. Litigation won Brown, direct action built public pressure, and Congress wrote protections into law: the Civil Rights Act of 1964 reached private discrimination through the Commerce Clause, and the Voting Rights Act of 1965 enforced the 15th Amendment. Court doctrine also changes over time. Plessy allowed segregation, Brown rejected it in schools, and later cases limited remedies such as busing. On affirmative action, the Court first allowed race as one factor (Bakke, Grutter) and then ruled against race-conscious admissions (SFFA, 2023).
      `
    }
  ]
}
