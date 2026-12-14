export const govJudiciaryPart3Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic3-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 3 of 7 — Patterns & Examples**

---

| Section |
|---|
| Major Court eras (Marshall, Taney, Lochner, Hughes, Warren, Burger, Rehnquist, Roberts) |
| Landmark cases beyond *Marbury* |
| Activism vs restraint across eras |

> 🔑 Key idea: The Court's role and direction have shifted across eras: Marshall's nation-building decisions (1801-35), the Taney Court's protection of slavery (1836-64), the Lochner era's protection of property rights (1897-1937), the Warren Court's expansion of individual rights (1953-69), and the Roberts Court (2005-present), whose majority has narrowed or overturned several major precedents. Membership changes explain many of these shifts.
      `
    },
    {
      id: 'govjudic3-content',
      type: 'text' as const,
      content: `
## Major Court Eras

| Era | CJ | Years | Key character |
|---|---|---|---|
| **Marshall Court** | John Marshall | 1801-35 | Nation-building federalism; established judicial review (*Marbury* 1803), national supremacy (*McCulloch* 1819), broad commerce power (*Gibbons* 1824) |
| **Taney Court** | Roger Taney | 1836-64 | Pro-states' rights; expanded slavery (*Dred Scott* 1857 — held African Americans were not citizens, voided Missouri Compromise; one of worst SCOTUS decisions ever) |
| **Reconstruction/Gilded Age** | Multiple | 1864-97 | Mixed; gradually narrowed Reconstruction protections (*Slaughter-House* 1873, *Civil Rights Cases* 1883, *Plessy v. Ferguson* 1896 — separate but equal) |
| **Lochner Era** | Multiple | 1897-1937 | Property rights + economic substantive due process; struck progressive labor regulations (*Lochner v. New York* 1905 — struck NY 60-hour bakery law); culminated in resistance to New Deal until 1937 'switch in time' |
| **Hughes Court / New Deal** | Charles Evans Hughes | 1930-41 | 'Switch in time that saved nine' (1937) — abandoned Lochner; *NLRB v. Jones & Laughlin* 1937 + *West Coast Hotel v. Parrish* 1937 upheld federal regulation; *Wickard v. Filburn* 1942 broad commerce power |
| **Warren Court** | Earl Warren | 1953-69 | RIGHTS REVOLUTION — civil rights (*Brown* 1954, *Loving* 1967), criminal procedure (*Mapp* 1961, *Gideon* 1963, *Miranda* 1966), reapportionment (*Baker* 1962, *Reynolds* 1964), free speech (*Tinker* 1969), school prayer (*Engel* 1962); the most ACTIVIST liberal Court in history |
| **Burger Court** | Warren Burger | 1969-86 | Mixed; expanded individual rights (*Roe v. Wade* 1973) but began pulling back on Warren-era criminal procedure; school busing decisions; *US v. Nixon* 1974 |
| **Rehnquist Court** | William Rehnquist | 1986-2005 | Conservative shift; FEDERALISM REVIVAL (*US v. Lopez* 1995, *US v. Morrison* 2000); state sovereign immunity (*Seminole Tribe* 1996); *Bush v. Gore* 2000 |
| **Roberts Court** | John Roberts | 2005-present | Conservative consolidation; *Citizens United* 2010, *McDonald* 2010, *Obergefell* 2015 (Kennedy); since Trump appointees: *Dobbs* 2022, *Students for Fair Admissions* 2023 |

## Landmark Cases Beyond Marbury

The CED requires exactly 14 Supreme Court cases. The table marks them, along with the decisions whose holdings the CED names in its essential knowledge (EK) and a few illustrative examples.
      `
    },
    {
      id: 'govjudic3-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year of the 'switch in time that saved nine' as Hughes Court abandoned Lochner-era jurisprudence.",
            answer: '1937',
            acceptableAnswers: ['1937'],
            hint: 'Same year FDR\'s court-packing plan failed but Court still shifted.'
          }
        ]
      }
    },
    {
      id: 'govjudic3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each Chief Justice to their characteristic Court era.**`,
      exercise: {
        dropdowns: [
          {
            label: "Established judicial review and national supremacy (1801-35): ___",
            options: ['John Marshall', 'Roger Taney', 'Earl Warren', 'John Roberts']
          },
          {
            label: "Presided over the Rights Revolution (1953-69): ___",
            options: ['John Marshall', 'Roger Taney', 'Earl Warren', 'William Rehnquist']
          },
          {
            label: "Presides over the modern conservative majority (2005-present): ___",
            options: ['Warren Burger', 'William Rehnquist', 'John Roberts', 'Earl Warren']
          }
        ],
        correctAnswers: ['John Marshall', 'Earl Warren', 'John Roberts'],
        hint1: 'Marshall (1801-35) = Marbury, McCulloch, Gibbons; nation-building federalism.',
        hint2: 'Warren (1953-69) = Brown, Mapp, Gideon, Miranda, Baker, Reynolds, Engel.',
        hint3: 'Roberts (2005-present) = Citizens United, McDonald, Obergefell, Dobbs.'
      }
    },
    {
      id: 'govjudic3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Court Eras + Limits on the Court**`,
      exercise: {
        questions: [
          {
            question: "Which best describes the Lochner Era and the 1937 'switch in time'?",
            options: [
              "The Court struck down economic regulations as violating liberty of contract until 1937, when it began upholding them",
              "The Court upheld every New Deal law from the start, so the 1937 switch referred to FDR dropping his plan",
              "The Court struck down civil rights laws under the 14th Amendment until 1937, when Brown v. Board reversed that course",
              "The Court used the Commerce Clause to expand federal power until 1937, when it began striking down labor laws"
            ],
            correctAnswer: 0,
            explanation: 'LOCHNER ERA (1897-1937) = economic substantive due process under 14th Am to STRIKE progressive labor regulations as violations of LIBERTY OF CONTRACT. (1) Lochner 1905 struck NY 60-hour bakery as "unreasonable" interference; (2) Adkins 1923 struck minimum wage for women; (3) Schechter 1935 + Carter Coal 1936 struck major New Deal. SWITCH IN TIME 1937: facing FDR court-packing threat → Justice OWEN ROBERTS shifted → West Coast Hotel v. Parrish 1937 upheld minimum wage; NLRB v. Jones & Laughlin 1937 upheld federal labor regulation; Darby 1941 + Wickard v. Filburn 1942 cemented broad federal regulatory power. → enabled modern administrative + regulatory state.'
          }
        ]
      }
    },
    {
      id: 'govjudic3-content-2',
      type: 'text' as const,
      content: `
| Case | Year | Holding | Significance | Status |
|---|---|---|---|---|
| *McCulloch v. Maryland* | 1819 | Necessary + proper clause supports Bank of US; states cannot tax federal entities | NATIONAL SUPREMACY; broad implied powers | REQUIRED |
| *Plessy v. Ferguson* | 1896 | 'Separate but equal' constitutional | Established Jim Crow until *Brown* | Doctrine named in EK 3.12.A.1 |
| *Schenck v. United States* | 1919 | 'Clear and present danger' test for speech restrictions | Holmes's famous 'fire in crowded theater' analogy | REQUIRED |
| *Brown v. Board* | 1954 | Segregated schools unconstitutional | Overruled *Plessy*; ignited civil rights movement | REQUIRED |
| *Mapp v. Ohio* | 1961 | Exclusionary rule applies to states | Expanded 4th Amendment protections | Rule named in EK 3.8.A.4 (case not required) |
| *Engel v. Vitale* | 1962 | Public-school prayer unconstitutional | Establishment Clause expansion | REQUIRED |
| *Baker v. Carr* | 1962 | Reapportionment is justiciable | One person, one vote era | REQUIRED |
| *Gideon v. Wainwright* | 1963 | Right to counsel for indigent defendants | 6th Amendment incorporation | REQUIRED |
| *Griswold v. Connecticut* | 1965 | Right to privacy protected by due process | Foundation for substantive due process privacy cases | Named in EK 3.9.A.2 |
| *Miranda v. Arizona* | 1966 | Miranda warnings required | 5th Amendment protections | Rule named in EK 3.8.A.2 (case not required) |
| *Tinker v. Des Moines* | 1969 | Student speech protected | 'Schoolhouse gate' standard | REQUIRED |
| *New York Times v. United States* | 1971 | Government cannot block publication of the Pentagon Papers | Heavy presumption against prior restraint | REQUIRED |
| *Wisconsin v. Yoder* | 1972 | Amish parents may stop schooling after 8th grade | Free exercise outweighs compulsory-attendance law | REQUIRED |
| *Roe v. Wade* | 1973 | Abortion right constitutional | Overruled by *Dobbs* 2022 | Named in EK 3.9.A.2 |
| *Planned Parenthood v. Casey* | 1992 | 'Undue burden' abortion standard | Overruled by *Dobbs* 2022 | Illustrative |
| *Shaw v. Reno* | 1993 | Race-based district lines face equal protection challenge | Limits majority-minority districting | REQUIRED |
| *United States v. Lopez* | 1995 | Gun-Free School Zones Act exceeded the commerce power | First limit on the Commerce Clause in decades | REQUIRED |
| *McDonald v. Chicago* | 2010 | Second Amendment right incorporated against states (building on *DC v. Heller* 2008) | Selective incorporation of 2A | REQUIRED |
| *Citizens United v. FEC* | 2010 | Corporate independent political expenditures protected | Massive campaign-finance impact | REQUIRED |
| *Obergefell v. Hodges* | 2015 | Same-sex marriage right | 14th Amendment due process + equal protection | Illustrative |
| *Dobbs v. Jackson Women's Health* | 2022 | Overruled *Roe* + *Casey* | Abortion returned to states | Named in EK 3.9.A.2 |
| *Students for Fair Admissions v. Harvard* | 2023 | Race-based affirmative action in college admissions unconstitutional | Latest turn in the affirmative action debate (EK 3.13.A.1) | Context only |
      `
    },
    {
      id: 'govjudic3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Court Eras** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the Warren Court (1953-69)?",
            options: [
              "It expanded civil rights and the rights of the accused in cases like Brown, Gideon and Miranda, launching a rights revolution",
              "It narrowed civil liberties in cases like Plessy, Korematsu and Dennis, deferring broadly to government power",
              "It struck down New Deal economic laws to protect liberty of contract, dismantling the federal regulatory state",
              "It returned abortion and gun rules to the states, adopting history and tradition as its method"
            ],
            correctAnswer: 0,
            explanation: 'WARREN COURT (1953-69, CJ Earl Warren) = most ACTIVIST LIBERAL court in U.S. history. RIGHTS REVOLUTION: (1) CIVIL RIGHTS — Brown 1954 overruled Plessy, Loving 1967; (2) CRIMINAL PROCEDURE — Mapp 1961 exclusionary, Gideon 1963 counsel, Miranda 1966 warnings, Terry 1968 stop-and-frisk; (3) REAPPORTIONMENT — Baker 1962, Reynolds 1964 one-person-one-vote; (4) FREE SPEECH — NYT v. Sullivan 1964, Tinker 1969; (5) SCHOOL PRAYER — Engel 1962, Abington 1963. Fundamentally transformed American constitutional law toward individual rights protection.'
          }
        ]
      }
    },
    {
      id: 'govjudic3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: "Year *Brown v. Board of Education* declared school segregation unconstitutional, overruling *Plessy*.",
            answer: '1954',
            acceptableAnswers: ['1954'],
            hint: 'Same year Vietnam War began (Dien Bien Phu); Eisenhower 2nd year.'
          },
          {
            prompt: "Year *Dobbs v. Jackson Women's Health Organization* overruled *Roe v. Wade* and *Casey*.",
            answer: '2022',
            acceptableAnswers: ['2022'],
            hint: 'Same year as Russia\'s invasion of Ukraine; Biden 2nd year.'
          }
        ]
      }
    },
    {
      id: 'govjudic3-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Court Eras + Limits on the Court**`,
      exercise: {
        questions: [
          {
            question: "After the Supreme Court's 1954 ruling in Brown v. Board of Education, officials in several states kept schools segregated for years, and the Court itself had called only for desegregation 'with all deliberate speed.' Which limit on the Court's power does this best illustrate?",
            options: [
              "States and the president can delay carrying out a judicial decision they oppose",
              "Congress can pass a law removing the Court's jurisdiction to hear that type of case on appeal",
              "A constitutional amendment can be ratified by the states to reverse the Court's interpretation",
              "New appointments can shift the ideological balance of the Court over time"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.11.B.1.iv: the president and states can DELAY IMPLEMENTATION of a Supreme Court decision. The Court has no enforcement power of its own (Federalist 78: "neither force nor will"), so resistance by state officials slowed school desegregation after Brown for more than a decade. Jurisdiction-stripping, constitutional amendments, and new appointments are also real limits, but none of them describes officials simply not carrying out a ruling.'
          }
        ]
      }
    },
    {
      id: 'govjudic3-content-3',
      type: 'text' as const,
      content: `
## Activism + Restraint Across Eras

EK 2.9.A.2 and EK 2.11.A.1 explain WHY the Court's direction changes: presidents appoint justices with different ideologies, and each new majority decides how far to follow or overturn precedent.

| Era | Pattern | Why it matters for the exam |
|---|---|---|
| **Lochner Era (1897-1937)** | Conservative ACTIVISM — struck down state and federal economic regulations | Shows activism is not tied to one ideology |
| **After 1937** | RESTRAINT on economic regulation — the Court deferred to Congress on the New Deal after FDR's court-packing threat | Court-packing = an attempted check on the Court through appointments (EK 2.11.B.1) |
| **Warren Court (1953-69)** | Liberal ACTIVISM — overturned precedent (*Plessy*) and expanded rights of the accused | Required cases *Brown*, *Engel*, *Baker*, *Gideon*, *Tinker* |
| **Rehnquist Court (1986-2005)** | Revived limits on federal power (*Lopez*) | Federalism case required for Unit 1 |
| **Roberts Court (2005-present)** | 6-3 conservative majority after 2017-2020 appointments; overturned *Roe* in *Dobbs* (2022) | Appointments reshaping precedent (EK 2.9.A.2); critics call it activism, supporters call it correcting error |
      `
    },
    {
      id: 'govjudic3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Court Eras** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the modern Roberts Court since the Trump appointees solidified the 6-3 conservative majority?",
            options: [
              "Its conservative majority held in Dobbs that the Constitution confers no abortion right, returning the issue to the states",
              "Its six conservatives reaffirmed a national right to abortion, keeping the 1973 rule in place for every state",
              "Its liberal majority expanded abortion rights in Dobbs and upheld strict state limits on handguns",
              "Its moderate majority avoided major rulings, declining to hear any abortion or gun cases at all"
            ],
            correctAnswer: 0,
            explanation: 'MODERN ROBERTS COURT — Trump\'s three appointments (2017-2020) produced a 6-3 conservative majority, and in Dobbs (2022) the Court overruled its 1973 abortion precedent, holding that the Constitution does not confer a right to abortion and leaving regulation to legislatures (EK 3.9.A.2). This is the EK 2.9.A.2 pattern: ideological change through appointments leads the Court to reject existing precedent. The Court did not reaffirm a national abortion right, does not have a liberal majority, and has taken major abortion and gun cases.'
          }
        ]
      }
    }
  ]
}
