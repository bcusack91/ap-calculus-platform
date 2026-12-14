export const govCivilRightsPart5Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr5-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Reconstruction Era (1865-1877) — 13th + 14th + 15th Amendments + civil rights statutes |
| Jim Crow Era (1877-1954) — Plessy + disenfranchisement + lynching |
| CRM Era (1954-1968) — Brown + Montgomery + Birmingham + Selma + CRA + VRA + FHA |
| Post-CRM Expansion (1968-2000s) — gender + ADA + LGBTQ+ rights |
| Marriage Equality + Shifting Precedents Era (2003-present): Lawrence + Obergefell + Bostock + Dobbs + SFFA |

> 🔑 Key idea: Civil rights in the United States did not expand in a straight line. This part follows five eras: Reconstruction, when the 13th, 14th and 15th Amendments promised freedom, citizenship and the vote; Jim Crow, when segregation and disenfranchisement restricted those rights and the Court allowed it in Plessy; the Civil Rights Movement, when litigation, protest and new federal laws dismantled legal segregation; an era of expansion to sex, disability and other groups; and the period since 2003, when the Court both extended rights (Obergefell) and overruled earlier precedents (Dobbs, SFFA). As you read, ask which branch or group drove each change.
      `
    },
    {
      id: 'govcivr5-content',
      type: 'text' as const,
      content: `
## Era 1 — Reconstruction (1865-1877)

| Year | Event |
|---|---|
| **1863** | Lincoln's EMANCIPATION PROCLAMATION freed enslaved persons in Confederate states |
| **1865** | 13TH AMENDMENT abolished slavery (except as criminal punishment); Civil War ended |
| **1866** | CIVIL RIGHTS ACT 1866 — granted citizenship; right to make contracts, own property, sue + be sued; passed over Andrew Johnson veto; foundation for Jones v. Mayer 1968 enforcing against private discrimination via 13th Am |
| **1868** | 14TH AMENDMENT ratified — citizenship clause + privileges or immunities + due process + equal protection (Section 1); apportionment (Section 2); 14th Section 5 enforcement power |
| **1870** | 15TH AMENDMENT — voting rights "shall not be denied or abridged ... on account of race, color, or previous condition of servitude"; DID NOT include sex |
| **1870-1871** | ENFORCEMENT ACTS / KU KLUX KLAN ACT — federal enforcement against KKK + voting violence |
| **1872** | Amnesty Act restored most former Confederate political rights |
| **1875** | CIVIL RIGHTS ACT 1875 — prohibited private discrimination in public accommodations; struck Civil Rights Cases 1883 |
| **1877** | HAYES-TILDEN COMPROMISE — disputed 1876 election resolved; Hayes presidency in exchange for federal troops withdrawing from South; END OF RECONSTRUCTION |
| **1883** | CIVIL RIGHTS CASES — STRUCK CRA 1875 as exceeding 14th Am power; STATE ACTION REQUIREMENT confirmed |
      `
    },
    {
      id: 'govcivr5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year 14TH AMENDMENT was ratified (Equal Protection Clause foundation).",
            answer: '1868',
            acceptableAnswers: ['1868'],
            hint: 'Reconstruction Amendment; followed 13th Am 1865; preceded 15th Am 1870.'
          }
        ]
      }
    },
    {
      id: 'govcivr5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each event to its civil rights era.**`,
      exercise: {
        dropdowns: [
          {
            label: "13th + 14th + 15th Amendments + Civil Rights Acts 1866 + 1875: ___",
            options: ['Reconstruction Era (1865-1877)', 'Jim Crow Era (1877-1954)', 'CRM Era (1954-1968)', 'Post-CRM Expansion (1968-2000s)', 'Marriage Equality + Shifting Precedents Era (2003-present)']
          }
        ],
        correctAnswers: ['Reconstruction Era (1865-1877)'],
        hint1: 'Reconstruction 1865-1877 — federal occupation of South enforced 13th + 14th + 15th + CRA 1866 + CRA 1875; ended Hayes-Tilden Compromise 1877; Civil Rights Cases 1883 confirmed state action.'
      }
    },
    {
      id: 'govcivr5-content-2',
      type: 'text' as const,
      content: `
## Era 2 — Jim Crow (1877-1954)

| Year | Event |
|---|---|
| **1880s-1890s** | Southern states enacted comprehensive SEGREGATION + DISENFRANCHISEMENT laws — literacy tests, poll taxes, grandfather clauses, white primaries, residency requirements; legal SEGREGATION in schools, transportation, public facilities, restaurants, hotels, theaters, hospitals, even cemeteries |
| **1892** | Homer Plessy arrested for sitting in white railroad car (planned test case) |
| **1896** | PLESSY v. FERGUSON — UPHELD Louisiana railroad segregation under SEPARATE BUT EQUAL; Harlan dissent: "Constitution is color-blind"; gave constitutional cover to Jim Crow |
| **1909** | NAACP founded after Springfield 1908 race riot |
| **1915** | Guinn v. US — struck Oklahoma grandfather clause (limited blow to disenfranchisement); D.W. Griffith "Birth of a Nation" film glorified KKK |
| **1919** | RED SUMMER — racial violence in 25+ cities; Black veterans returning from WWI faced lynching + race riots (Chicago, Washington DC, Elaine AR) |
| **1920** | 19TH AMENDMENT ratified: the vote cannot be denied "on account of sex"; came 72 years after the Seneca Falls Convention (1848) |
| **1921** | TULSA RACE MASSACRE — Greenwood "Black Wall Street" destroyed; ~300 killed |
| **1925** | Gitlow v. New York — incorporated 1st Am Speech against states (selective incorporation begins) |
| **1930s-1940s** | NAACP LDF (founded 1940, Marshall) systematic litigation strategy challenging Jim Crow |
| **1944** | SMITH v. ALLWRIGHT — struck Texas all-white primary; KOREMATSU v. US — upheld Japanese American internment (later widely condemned) |
| **1948** | TRUMAN EO 9981 desegregated military; Shelley v. Kraemer — court enforcement of restrictive covenants = state action |
| **1950** | SWEATT v. PAINTER + MCLAURIN v. OKLAHOMA — graduate school segregation cases; foundation for Brown |
| **1954** | BROWN v. BOARD OF EDUCATION — OVERRULED Plessy in education |
      `
    },
    {
      id: 'govcivr5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Which pair best illustrates that the government has at times RESTRICTED and at other times PROTECTED the civil rights of minority groups?",
            options: [
              "State laws upheld under the \"separate but equal\" doctrine, followed by Brown v. Board's ruling that school segregation violates equal protection.",
              "The 15th Amendment and the Voting Rights Act of 1965, which both expanded voting rights for African American citizens.",
              "Engel v. Vitale and Tinker v. Des Moines, which both limited government power over public schools.",
              "The 19th Amendment and Title IX of the Education Amendments of 1972, which both expanded protections against sex discrimination in politics and education.",
            ],
            correctAnswer: 0,
            explanation: 'EK 3.12.A.1: decisions showing minority rights restricted at times and protected at other times include STATE LAWS AND COURT HOLDINGS BASED ON "SEPARATE BUT EQUAL" (restriction — Plessy 1896 and Jim Crow) and COURT DECISIONS DECLARING RACE-BASED SCHOOL SEGREGATION A VIOLATION OF EQUAL PROTECTION (protection — Brown 1954). The other pairs each show only protection or expansion (voting rights, sex discrimination) or concern civil liberties rather than minority rights (Engel, Tinker).'
          }
        ]
      }
    },
    {
      id: 'govcivr5-content-3',
      type: 'text' as const,
      content: `
## Era 3 — Civil Rights Movement (1954-1968)

| Year | Event |
|---|---|
| **1954** | BROWN v. BOARD I — Warren unanimous; "separate educational facilities are inherently unequal" |
| **1955** | BROWN II — "all deliberate speed"; EMMETT TILL lynched in Mississippi (Aug); ROSA PARKS arrested Dec 1; MONTGOMERY BUS BOYCOTT begins (MLK rises) |
| **1956** | Browder v. Gayle ended Montgomery bus segregation; SOUTHERN MANIFESTO (101 Congressional signatories pledged to fight Brown) |
| **1957** | SCLC founded (MLK president); Eisenhower sent 101st AIRBORNE to Little Rock to enforce Brown at Central High; Civil Rights Act 1957 (modest, voting protections) |
| **1958** | COOPER v. AARON — state officials bound by SCOTUS interpretation of Constitution |
| **1960** | GREENSBORO LUNCH COUNTER SIT-INS Feb 1; SNCC founded; Civil Rights Act 1960 |
| **1961** | FREEDOM RIDES (CORE + SNCC) — integrated buses through South; riders were attacked by mobs; the Kennedy administration sent federal marshals |
| **1962** | JAMES MEREDITH integrated Ole Miss with federal marshals + federal troops (Kennedy ordered); BAKER v. CARR (required case): federal courts can hear challenges to legislative apportionment |
| **1963** | BIRMINGHAM CAMPAIGN (Apr-May) — Bull Connor fire hoses + dogs televised; LETTER FROM BIRMINGHAM JAIL (King); MEDGAR EVERS assassinated (June 12); MARCH ON WASHINGTON Aug 28 (250,000+, "I HAVE A DREAM"); 16TH STREET BAPTIST CHURCH BOMBING Sept 15 (4 girls killed); Kennedy assassinated Nov 22 |
| **1964** | Mississippi Freedom Summer — Goodman, Chaney, Schwerner murdered by Klan; CRA 1964 signed July 2; 24th AMENDMENT (poll tax federal); MFDP DNC challenge; LBJ landslide |
| **1965** | SELMA TO MONTGOMERY MARCH — "BLOODY SUNDAY" March 7; LBJ "We Shall Overcome" speech to Congress March 15; VRA signed Aug 6; MALCOLM X assassinated Feb 21; WATTS RIOTS Aug 11-16; Immigration Act 1965 (repealed national origin quotas) |
| **1966** | Black Panther Party founded; Stokely Carmichael "Black Power" |
| **1967** | LOVING v. VIRGINIA — interracial marriage; THURGOOD MARSHALL confirmed (1st Black Justice); Detroit + Newark riots |
| **1968** | MLK ASSASSINATED April 4 in Memphis; King's death triggered urban uprisings in 100+ cities; FAIR HOUSING ACT signed April 11; Robert Kennedy assassinated June 6; Nixon elected on "law and order" platform |
      `
    },
    {
      id: 'govcivr5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How did the CIVIL RIGHTS MOVEMENT (1954-1968) sequence — Brown 1954 → Montgomery 1955 → Little Rock 1957 → sit-ins 1960 → Freedom Rides 1961 → Birmingham 1963 → MOW 1963 → CRA 1964 → Selma 1965 → VRA 1965 → MLK assassinated 1968 → FHA 1968 — combine litigation, direct action, and legislation to dismantle Jim Crow?",
              options: [
              "Brown won in court, Montgomery, the sit-ins, Birmingham and Selma built pressure, and Congress answered with the Civil Rights Act of 1964 and Voting Rights Act of 1965.",
              "Brown ended segregation at once, so Montgomery, the sit-ins and Selma were symbolic and Congress passed the 1964 and 1965 acts before any protests began.",
              "Congress passed the Civil Rights Act first in 1954, then Brown, Montgomery and Selma followed as states tested the law before the 1965 Voting Rights Act.",
              "Brown was reversed in 1955, so the movement abandoned courts for Montgomery, Birmingham and Selma, and the 1964 and 1965 acts came from state legislatures.",
            ],
            correctAnswer: 0,
            explanation: 'The three strategies built on each other. Brown v. Board (1954) won the legal argument that segregated schools violate equal protection, but enforcement was slow. Direct action (the Montgomery boycott, the 1960 sit-ins, the Birmingham campaign and the Selma march) drew national attention and pressured elected officials. Congress then passed the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Brown did not end segregation at once and was never reversed, the 1964 act came after Brown and the protests rather than before them, and both statutes were passed by Congress, not state legislatures.'
          }
        ]
      }
    },
    {
      id: 'govcivr5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each event to its civil rights era.**`,
      exercise: {
        dropdowns: [
          {
            label: "Brown 1954 + Montgomery 1955-1956 + Little Rock 1957 + sit-ins 1960 + Freedom Rides 1961 + Birmingham 1963 + MOW 1963 + CRA 1964 + Selma 1965 + VRA 1965 + FHA 1968: ___",
            options: ['Reconstruction Era (1865-1877)', 'Jim Crow Era (1877-1954)', 'CRM Era (1954-1968)', 'Post-CRM Expansion (1968-2000s)', 'Marriage Equality + Shifting Precedents Era (2003-present)']
          }
        ],
        correctAnswers: ['CRM Era (1954-1968)'],
        hint1: 'CRM 1954-1968 — Brown overruled Plessy in education; led to direct action (Montgomery, Birmingham, Selma) + landmark legislation (CRA 1964, 24th Am 1964, VRA 1965, Immigration Act 1965, FHA 1968).'
      }
    },
    {
      id: 'govcivr5-content-4',
      type: 'text' as const,
      content: `
## Era 4 — Post-CRM Expansion (1968-2000s)

| Year | Event |
|---|---|
| **1971** | REED v. REED — first sex discrimination strike (Idaho probate); Swann v. Charlotte-Mecklenburg — busing as remedy |
| **1972** | TITLE IX — sex discrimination in federally funded education; ERA passed Congress (never ratified); Furman v. Georgia death penalty moratorium |
| **1973** | ROE v. WADE; San Antonio v. Rodriguez (no fundamental right to education); Rehabilitation Act §504; Lambda Legal founded |
| **1974** | Milliken v. Bradley limited cross-district busing remedies |
| **1975** | IDEA — Free Appropriate Public Education for students with disabilities |
| **1977** | "Section 504 sit-ins" — disability rights activists occupied federal buildings demanding §504 regulations |
| **1978** | REGENTS v. BAKKE — race as one factor permissible (no quotas) |
| **1990** | AMERICANS WITH DISABILITIES ACT — comprehensive disability rights; GHW Bush signed |
| **1991** | CRA 1991 — jury trials + damages for Title VII violations; Anita Hill testimony at Clarence Thomas confirmation hearings |
| **1993** | Religious Freedom Restoration Act (RFRA); Don't Ask Don't Tell compromise (Clinton) |
| **1994** | VAWA — Violence Against Women Act |
| **1993** | SHAW v. RENO (required case) — race-based districts open to equal protection challenge |
| **1996** | US v. VIRGINIA (VMI) — Ginsburg struck VMI's all-male admissions as sex discrimination; DOMA enacted (struck Windsor 2013) |
| **1999** | Olmstead v. LC — community-based services for disabled |
| **2003** | LAWRENCE v. TEXAS — overruled Bowers; substantive due process liberty in private consensual conduct; GRUTTER v. BOLLINGER — upheld holistic race-conscious admissions; Massachusetts SJC Goodridge — first state same-sex marriage |
| **2007** | Parents Involved v. Seattle — struck race-conscious K-12 student assignment |
| **2008** | ADA Amendments Act — broadened "disability" definition; Heller — individual right to bear arms |

### Voting and Representation Milestones

Two earlier landmarks shaped who votes and how votes count. The **19th Amendment (1920)**, ratified 72 years after the Seneca Falls Convention of 1848, barred denying the vote on account of sex. In **Baker v. Carr (1962)**, a required case, the Court held that federal courts can hear challenges to unequal legislative districts. That opened the way to "one person, one vote" (*Reynolds v. Sims*, 1964) and later to limits on race-based districting (*Shaw v. Reno*, 1993).
      `
    },
    {
      id: 'govcivr5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year the 19th Amendment granted women the right to vote.",
            answer: '1920',
            acceptableAnswers: ['1920'],
            hint: 'Ratified 72 years after the Seneca Falls Convention of 1848 (EK 5.1.A.1.iv).'
          },
          {
            prompt: "Year *BAKER v. CARR* held that challenges to legislative apportionment can be heard by federal courts.",
            answer: '1962',
            acceptableAnswers: ['1962'],
            hint: 'Required case; Tennessee had not redrawn its districts since 1901 (EK 2.3.A.2).'
          }
        ]
      }
    },
    {
      id: 'govcivr5-content-5',
      type: 'text' as const,
      content: `
## Era 5: Marriage Equality + Shifting Precedents (2003-Present)

| Year | Event |
|---|---|
| **2003** | LAWRENCE v. TEXAS; GRUTTER v. BOLLINGER; Massachusetts *Goodridge* decision makes it the first state to allow same-sex marriage |
| **2008** | Barack Obama elected the first Black president |
| **2009** | LILLY LEDBETTER FAIR PAY ACT; Matthew Shepard and James Byrd Jr. Hate Crimes Prevention Act |
| **2010** | DON'T ASK DON'T TELL REPEAL allowed openly gay, lesbian and bisexual people to serve in the military |
| **2012** | DACA (executive action) deferred deportation for about 700,000 people brought to the U.S. as children |
| **2013** | US v. WINDSOR struck DOMA §3; SHELBY COUNTY v. HOLDER struck the VRA's preclearance coverage formula; Black Lives Matter movement founded |
| **2015** | OBERGEFELL v. HODGES: same-sex marriage is a constitutional right |
| **2016** | FISHER v. UT II: upheld UT Austin's race-conscious admissions plan |
| **2020** | George Floyd killed by a Minneapolis police officer (convicted of murder in 2021); protests among the largest in U.S. history; BOSTOCK v. CLAYTON COUNTY: Title VII protects gay and transgender employees; DHS v. Regents: Court blocked the DACA rescission on procedural grounds |
| **2022** | DOBBS v. JACKSON: overruled Roe and Planned Parenthood v. Casey; RESPECT FOR MARRIAGE ACT repealed DOMA and required recognition of same-sex and interracial marriages performed legally elsewhere |
| **2023** | SFFA v. HARVARD/UNC: struck race-conscious admissions, effectively overruling Grutter |
      `
    },
    {
      id: 'govcivr5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each event to its civil rights era.**`,
      exercise: {
        dropdowns: [
          {
            label: "Lawrence 2003 + Lilly Ledbetter 2009 + Windsor 2013 + Obergefell 2015 + Bostock 2020 + Dobbs 2022 + SFFA 2023: ___",
            options: ['Reconstruction Era (1865-1877)', 'Jim Crow Era (1877-1954)', 'CRM Era (1954-1968)', 'Post-CRM Expansion (1968-2000s)', 'Marriage Equality + Shifting Precedents Era (2003-present)']
          }
        ],
        correctAnswers: ['Marriage Equality + Shifting Precedents Era (2003-present)'],
        hint1: 'Since 2003: Lawrence overruled Bowers, rights expanded through Windsor, Obergefell and Bostock, and the Court overruled earlier precedents in Dobbs and SFFA.'
      }
    },
    {
      id: 'govcivr5-content-6',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Minority rights have been restricted at some times and protected at others (EK 3.12.A.1). Constitutional promises after the Civil War were undercut for nearly a century by Jim Crow laws and Plessy. Protection came when courts (Brown), social movements (Montgomery, Birmingham, Selma) and Congress (the Civil Rights Act of 1964 and Voting Rights Act of 1965) acted together. Later decades extended equal protection arguments to sex, disability and sexual orientation. Recent decisions show that Supreme Court doctrine can still shift in either direction, which is why the composition of the Court and the confirmation process matter for civil rights.
      `
    }
  ]
}
