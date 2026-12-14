export const govCivilRightsPart3Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr3-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Race & ethnicity (Brown, Loving, Bakke, Grutter, SFFA) |
| Gender equality (Reed → VMI → Bostock) |
| LGBTQ+ rights (Lawrence → Windsor → Obergefell → Bostock) |
| Disability + voting rights + women's suffrage + Native Americans |

> 🔑 Key idea: Civil rights protections spread from one group to many, usually by applying the logic of earlier cases to new claims. Race cases from Brown (1954) to SFFA (2023) set the pattern. Sex discrimination doctrine grew through Reed v. Reed and the VMI case, plus Title IX. Gay and lesbian rights expanded from Lawrence to Obergefell and Bostock, and disability rights came mainly through the ADA. Voting rights grew through Baker v. Carr, one person, one vote, the Voting Rights Act and Shaw v. Reno. Look for the pattern each time: a group organizes, litigates, and pushes Congress or the courts to act.
      `
    },
    {
      id: 'govcivr3-content',
      type: 'text' as const,
      content: `
## Race & Ethnicity

| Case | Year | Holding |
|---|---|---|
| **PLESSY v. FERGUSON** | 1896 | Upheld separate but equal; Harlan dissent |
| **BROWN v. BOARD OF EDUCATION** | 1954 | OVERRULED Plessy in education; Warren unanimous; "separate educational facilities are inherently unequal" |
| **LOVING v. VIRGINIA** | 1967 | Struck Virginia anti-miscegenation law (interracial marriage); Equal Protection + Due Process; unanimous Warren |
| **REGENTS v. BAKKE** | 1978 | Powell controlling — struck UC Davis quota but allowed race as one factor (Harvard Plan) |
| **GRUTTER v. BOLLINGER** | 2003 | Upheld Michigan Law School holistic race-conscious admissions; diversity = compelling interest |
| **PARENTS INVOLVED v. SEATTLE** | 2007 | Struck K-12 race-conscious student assignment plans |
| **FISHER v. UT II** | 2016 | Upheld UT Austin Top 10% + holistic |
| **STUDENTS FOR FAIR ADMISSIONS v. HARVARD/UNC** | 2023 | STRUCK Harvard + UNC race-conscious admissions; effectively OVERRULED Grutter; race as negative against Asian Americans + race as stereotype + no logical endpoint |

## Gender Equality

| Case | Year | Holding |
|---|---|---|
| **REED v. REED** | 1971 | First case striking law as sex-discriminatory; Idaho preference for males as estate administrators violated EP |
| **US v. VIRGINIA (VMI)** | 1996 | Ginsburg majority — struck Virginia Military Institute's all-male admissions as sex discrimination violating equal protection |
| **BOSTOCK v. CLAYTON COUNTY** | 2020 | Title VII of CRA 1964 protects LGBTQ+ employment discrimination (sex includes sexual orientation + gender identity); Gorsuch majority; STATUTORY not constitutional |

## LGBTQ+ Rights

| Case | Year | Holding |
|---|---|---|
| **LAWRENCE v. TEXAS** | 2003 | OVERRULED Bowers; struck Texas sodomy law; Kennedy majority — substantive due process liberty interest in private consensual adult intimate conduct; O'Connor concurrence on equal protection grounds |
| **US v. WINDSOR** | 2013 | Struck Defense of Marriage Act (DOMA) Section 3 (federal definition of marriage as man-woman); Kennedy 5-4 — equal protection + federalism mix; required federal recognition of state-recognized same-sex marriages |
| **OBERGEFELL v. HODGES** | 2015 | Established constitutional right to same-sex marriage under 14th Am Due Process + Equal Protection; Kennedy 5-4; Roberts + Scalia + Thomas + Alito dissents |
| **BOSTOCK v. CLAYTON COUNTY** | 2020 | Title VII protects LGBTQ+ employment discrimination; Gorsuch majority — sex discrimination "necessarily" includes sexual orientation + gender identity; STATUTORY |
| **RESPECT FOR MARRIAGE ACT** | 2022 | Statute — repealed DOMA; required federal + state recognition of same-sex + interracial marriages performed legally elsewhere; bipartisan response to Dobbs 2022 + Thomas concurrence |
      `
    },
    {
      id: 'govcivr3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "The CED cites advocacy for LGBTQ rights as evidence of how the equal protection clause can support and motivate social movements. Which development best illustrates this?",
            options: [
              "Same-sex couples suing under the 14th Amendment in cases that led to Obergefell v. Hodges (2015) and its requirement that states license same-sex marriages.",
              "Gun-rights groups pressing for concealed-carry laws, relying on the Second Amendment right to keep and bear arms that was recognized in McDonald v. Chicago (2010).",
              "Anti-Federalists demanding a Bill of Rights, relying on Brutus No. 1's warnings about a large central government.",
              "Campaign finance reformers pushing for the Bipartisan Campaign Reform Act, relying on Congress's power to regulate interstate commerce.",
            ],
            correctAnswer: 0,
            explanation: 'EK 3.10.A.2: the civil rights movement, the women\'s rights movement and ADVOCACY FOR LGBTQ RIGHTS show how the EQUAL PROTECTION CLAUSE can support and motivate social movements. Same-sex couples challenged state marriage bans under the 14th Amendment\'s equal protection and due process clauses, and in Obergefell v. Hodges (2015, an illustrative case in Topic 4.10) the Court required states to license and recognize same-sex marriages. The gun-rights, Anti-Federalist and campaign-finance examples rest on other provisions.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each required case to its holding.**`,
      exercise: {
        dropdowns: [
          {
            label: "Race-based segregation of public schools violates the 14th Amendment's Equal Protection Clause: ___",
            options: ['Brown v. Board of Education (1954)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)', 'Plessy v. Ferguson (1896)', 'Obergefell v. Hodges (2015)']
          }
        ],
        correctAnswers: ['Brown v. Board of Education (1954)'],
        hint1: 'Brown 1954 — Warren unanimous; "separate educational facilities are inherently unequal"; overruled Plessy in education.'
      }
    },
    {
      id: 'govcivr3-content-2',
      type: 'text' as const,
      content: `
## Disability Rights

| Case/Statute | Year | Holding |
|---|---|---|
| **AMERICANS WITH DISABILITIES ACT (ADA)** | 1990 | Comprehensive disability rights statute; signed by GHW Bush; Title I employment + Title II state/local govt + Title III public accommodations + Title IV telecommunications; "REASONABLE ACCOMMODATIONS" required |
| **OLMSTEAD v. LC** | 1999 | Held unjustified institutionalization of persons with disabilities is discrimination under ADA; required community-based services where appropriate |

## Voting Rights

| Case/Statute | Year | Holding |
|---|---|---|
| **SMITH v. ALLWRIGHT** | 1944 | Struck Texas all-white primary; primaries are state action even if conducted by political parties |
| **BAKER v. CARR** (required case) | 1962 | Held legislative apportionment is JUSTICIABLE (not political question); opened federal courts to one-person-one-vote claims |
| **REYNOLDS v. SIMS** | 1964 | "ONE PERSON ONE VOTE" — required state legislative districts of equal population under EP |
| **WESBERRY v. SANDERS** | 1964 | One-person-one-vote for US House districts |
| **HARPER v. VIRGINIA BOARD OF ELECTIONS** | 1966 | Struck poll tax in state elections under EP (24th Am banned in federal elections 1964) |
| **VOTING RIGHTS ACT** | 1965 | Section 2 + Section 5 preclearance; reauthorized 1970, 1975, 1982, 2006 |
| **SHAW v. RENO** (required case) | 1993 | A congressional district drawn so irregularly that it can be explained only by race is subject to an EQUAL PROTECTION challenge — an example of the Court limiting majority-minority districting (EK 3.12.A.1.iv) |
      `
    },
    {
      id: 'govcivr3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each required case to its holding.**`,
      exercise: {
        dropdowns: [
          {
            label: "Redistricting challenges are justiciable, opening federal courts to 'one person, one vote' claims: ___",
            options: ['Brown v. Board of Education (1954)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)', 'Plessy v. Ferguson (1896)', 'Obergefell v. Hodges (2015)']
          },
          {
            label: "A congressional district drawn so oddly that only race can explain it may be challenged under equal protection: ___",
            options: ['Brown v. Board of Education (1954)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)', 'Plessy v. Ferguson (1896)', 'Obergefell v. Hodges (2015)']
          }
        ],
        correctAnswers: ['Baker v. Carr (1962)', 'Shaw v. Reno (1993)'],
        hint1: 'Baker 1962 — Tennessee had not redrawn legislative districts in 60 years; the Court said such claims are not "political questions."',
        hint2: 'Shaw 1993 — North Carolina\'s snake-like 12th District; limits majority-minority districting (EK 3.12.A.1.iv).'
      }
    },
    {
      id: 'govcivr3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How do *Baker v. Carr* (1962) and *Shaw v. Reno* (1993) affect the drawing of legislative districts?",
            options: [
              "Baker let federal courts hear apportionment challenges, and Shaw allowed equal protection challenges to districts drawn mainly by race.",
              "Baker made redistricting a political question that courts may not review, and Shaw required every state to draw majority-minority districts.",
              "Baker gave Congress sole power to draw state legislative districts, and Shaw ended the use of single-member districts for the House of Representatives.",
              "Baker and Shaw both rested on the 15th Amendment, and together they banned states from considering population when drawing any district lines.",
            ],
            correctAnswer: 0,
            explanation: 'Both are REQUIRED cases tied to EK 2.3.A.2 (Supreme Court cases opened the door to equal protection challenges to redistricting). BAKER v. CARR (1962) held that malapportionment claims are JUSTICIABLE, not political questions, leading to "one person, one vote" (Reynolds v. Sims 1964). SHAW v. RENO (1993) held that a district drawn so irregularly that it can be explained only by race is subject to an EQUAL PROTECTION challenge — the Court limiting majority-minority districting (EK 3.12.A.1.iv). Neither case gave Congress control of state districts or rested on the 15th Amendment.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-content-3',
      type: 'text' as const,
      content: `
## Women's Suffrage + Native Americans

| Event/Statute | Year | Significance |
|---|---|---|
| **SENECA FALLS CONVENTION** | 1848 | First women's rights convention; Declaration of Sentiments |
| **15TH AMENDMENT** | 1870 | Voting rights "shall not be denied or abridged ... on account of race, color, or previous condition of servitude" — DID NOT include sex; split women's suffrage movement from racial equality movement |
| **MINOR v. HAPPERSETT** | 1875 | Held 14th Am did not give women right to vote |
| **19TH AMENDMENT** | 1920 | Granted women's suffrage; 72-year struggle from Seneca Falls 1848; Susan B. Anthony, Elizabeth Cady Stanton, Alice Paul |
| **EQUAL RIGHTS AMENDMENT (ERA)** | 1923-2020+ | Proposed Alice Paul 1923; passed Congress 1972; ratified by 38 states (last 3 after deadline contested); never formally added to Constitution |
| **TITLE IX** | 1972 | Sex discrimination in federally funded education; transformed women's athletics; later applied to sexual harassment |
| **INDIAN CITIZENSHIP ACT** | 1924 | Granted US citizenship to all Native Americans born in US (most previously excluded under Elk v. Wilkins 1884) |
| **AMERICAN INDIAN MOVEMENT (AIM)** | 1968-present | Activist organization; occupation of Alcatraz 1969-1971; Wounded Knee occupation 1973; raised awareness of Native American civil rights issues |
| **INDIAN SELF-DETERMINATION ACT** | 1975 | Allowed tribes to administer federal programs; restored measure of tribal sovereignty |

> 🔑 Key takeaway: The same tools have been used for group after group. Litigation under the Equal Protection Clause (Brown, Reed, United States v. Virginia, Obergefell) and federal statutes (the Civil Rights Act, Title IX, the ADA, the Voting Rights Act) did most of the work, while constitutional amendments widened the vote (the 19th Amendment in 1920, after decades of organizing since Seneca Falls). Progress is not one-directional: affirmative action was allowed in Bakke and Grutter and then ended in SFFA. When you meet a new civil rights scenario, ask which category it fits and which earlier case or statute it most resembles.
      `
    },
    {
      id: 'govcivr3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "In *Reed v. Reed* (1971), the Court struck down an Idaho law that automatically preferred men over women as administrators of estates. What constitutional basis did the ruling rest on, and what does the case show?",
            options: [
              "The 14th Amendment's equal protection clause, showing how it was used to challenge sex discrimination as the women's rights movement grew.",
              "The 19th Amendment, showing that women's suffrage also guaranteed women equal treatment in property and inheritance law.",
              "The commerce clause, showing Congress's power to regulate estates whose property crosses state lines.",
              "The establishment clause, showing that religious beliefs about gender cannot shape state inheritance laws.",
            ],
            correctAnswer: 0,
            explanation: 'REED v. REED (1971) is an illustrative case for Topic 3.10 (holding given in the stem): the Court held that Idaho\'s automatic preference for men violated the 14th Amendment\'s EQUAL PROTECTION CLAUSE — the first time it struck down a law for discriminating on the basis of sex. It shows how the equal protection clause supported the women\'s rights movement (EK 3.10.A.2.ii; NOW, founded 1966). The 19th Amendment protects only the right to vote, and the commerce and establishment clauses were not at issue.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Number of the amendment that granted women the right to vote.",
            answer: '19',
            acceptableAnswers: ['19', '19th', 'nineteenth', 'nineteen'],
            hint: 'Ratified 1920, 72 years after the Seneca Falls Convention (EK 5.1.A.1.iv).'
          },
          {
            prompt: "Number of the amendment that eliminated poll taxes in federal elections.",
            answer: '24',
            acceptableAnswers: ['24', '24th', 'twenty-fourth', 'twenty fourth', 'twenty-four'],
            hint: 'Ratified 1964; poll taxes were a structural barrier to voting (EK 5.1.A.1.v).'
          },
          {
            prompt: "Number of the amendment that granted citizenship to all persons born or naturalized in the United States, including the formerly enslaved.",
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'fourteen'],
            hint: 'Ratified 1868; the same amendment contains the Equal Protection Clause (EK 5.1.A.1.i).'
          }
        ]
      }
    },
    {
      id: 'govcivr3-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Disability rights activists staged sit-ins in federal buildings in 1977 and lobbied for years before Congress passed the Americans with Disabilities Act (1990). This sequence is best described as an example of:",
            options: [
              "A social movement prompting a government response through legislation enacted by Congress.",
              "Judicial activism, in which a Supreme Court ruling replaced the movement's demands with a court-made rule.",
              "A constitutional amendment proposed by Congress and ratified by three-fourths of the states to protect disability rights.",
              "An executive order issued by the president without any action from Congress.",
            ],
            correctAnswer: 0,
            explanation: 'EK 3.11.A.1: the government can respond to social movements through court rulings and/or POLICIES. The ADA was a statute — Congress passed it and President George H. W. Bush signed it — after years of protest and lobbying by disability rights activists, so it is a LEGISLATIVE response. It was not a court ruling, a constitutional amendment or an executive order.'
          }
        ]
      }
    }
  ]
}
