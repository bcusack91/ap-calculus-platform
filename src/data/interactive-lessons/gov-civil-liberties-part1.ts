export const govCivilLibertiesPart1Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil1-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 1 of 7 — Core Concepts**

---

| Section |
|---|
| Civil liberties vs. civil rights distinction |
| The Bill of Rights (1791) — 10 amendments |
| Selective Incorporation via 14th Amendment Due Process Clause |
| Why a Bill of Rights was added — the Anti-Federalist demand and the 9th Amendment |

> 🔑 Key idea: CIVIL LIBERTIES = constitutional PROTECTIONS FROM GOVERNMENT (what government CANNOT do); CIVIL RIGHTS = protections AGAINST DISCRIMINATION (what government MUST DO to ensure equality). Bill of Rights (1791): 10 amendments ratified after Anti-Federalist demand. SELECTIVE INCORPORATION applies most Bill of Rights protections to STATES via 14th Amendment Due Process Clause (1868), case by case, from Gitlow v. New York 1925 (1st Am speech) to McDonald v. Chicago 2010 (2nd Am) and Timbs v. Indiana 2019 (8th Am Excessive Fines).
      `
    },
    {
      id: 'govcivil1-content',
      type: 'text' as const,
      content: `
## Civil Liberties vs. Civil Rights

| Concept | Civil Liberties | Civil Rights |
|---|---|---|
| **Definition** | Constitutional PROTECTIONS FROM government action | Protections AGAINST DISCRIMINATION + ensuring equal treatment |
| **Source** | Bill of Rights (1791) + 14th Amendment Due Process Clause (1868) | 13th, 14th, 15th, 19th, 24th, 26th Amendments + Civil Rights Act 1964 + Voting Rights Act 1965 |
| **Question asked** | What can government NOT do to me? | Am I being treated EQUALLY by government and others? |
| **Examples** | Free speech (1st), gun ownership (2nd), search-and-seizure (4th), due process (5th + 14th), jury trial (6th + 7th), no cruel and unusual punishment (8th) | Equal protection regardless of race, sex, national origin; voting rights; integration; non-discrimination in employment, housing, public accommodations |
| **Key cases** | Schenck v. US 1919, Gideon v. Wainwright 1963, Mapp v. Ohio 1961, Engel v. Vitale 1962, McDonald v. Chicago 2010 | Brown v. Board 1954, Loving v. Virginia 1967, Reed v. Reed 1971, US v. Virginia 1996, Obergefell v. Hodges 2015 |
      `
    },
    {
      id: 'govcivil1-content-2',
      type: 'text' as const,
      content: `
## The Bill of Rights (1791)

The first 10 amendments were ratified December 15, 1791 to address Anti-Federalist concerns voiced by George Mason + Patrick Henry and other Anti-Federalists that the original Constitution lacked sufficient protection of individual liberty.

| Amendment | Protections | Key cases |
|---|---|---|
| **1st** | Freedom of religion (Establishment + Free Exercise) + speech + press + assembly + petition | Engel v. Vitale 1962, Tinker v. Des Moines 1969, NYT v. US 1971, Citizens United v. FEC 2010, Wisconsin v. Yoder 1972 |
| **2nd** | Right to keep and bear arms | DC v. Heller 2008 (individual right), McDonald v. Chicago 2010 (incorporated to states) |
| **3rd** | No quartering of soldiers in private homes during peace | Engblom v. Carey 1982 (only major case; rarely litigated) |
| **4th** | No unreasonable searches and seizures; warrant requirement | Mapp v. Ohio 1961 (exclusionary rule incorporated), Terry v. Ohio 1968 (stop-and-frisk), Carpenter v. US 2018 (cell phone location) |
| **5th** | Grand jury indictment, no double jeopardy, no self-incrimination, due process, takings (eminent domain with just compensation) | Miranda v. Arizona 1966, Kelo v. City of New London 2005 |
| **6th** | Speedy + public + jury trial in criminal cases; counsel; confrontation; subpoena | Gideon v. Wainwright 1963 (right to counsel), Crawford v. Washington 2004 |
| **7th** | Jury trial in civil cases >\\$20 (federal) | Rarely litigated; not incorporated to the states |
| **8th** | No excessive bail, no excessive fines, no cruel and unusual punishment | Furman v. Georgia 1972, Gregg v. Georgia 1976, Roper v. Simmons 2005, Timbs v. Indiana 2019 |
| **9th** | Enumeration not denial of unenumerated rights | Griswold v. Connecticut 1965 (penumbral right to privacy), Roe v. Wade 1973 (overruled by Dobbs 2022) |
| **10th** | Powers not delegated to federal government reserved to states + people | US v. Lopez 1995 (federalism limit on the Commerce Clause; required case) |
      `
    },
    {
      id: 'govcivil1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each Bill of Rights amendment to its core protection.**`,
      exercise: {
        dropdowns: [
          {
            label: "No unreasonable searches + seizures; warrant requirement: ___",
            options: ['1st Amendment', '4th Amendment', '6th Amendment', '8th Amendment']
          },
          {
            label: "Speedy + public + jury trial; right to counsel; confrontation; subpoena: ___",
            options: ['1st Amendment', '4th Amendment', '6th Amendment', '8th Amendment']
          }
        ],
        correctAnswers: ['4th Amendment', '6th Amendment'],
        hint1: '4th Amendment — search-and-seizure protections; warrant requirement based on probable cause; exclusionary rule (Mapp v. Ohio 1961).',
        hint2: '6th Amendment — criminal trial rights including right to counsel (Gideon v. Wainwright 1963 incorporated to states).'
      }
    },
    {
      id: 'govcivil1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How does the distinction between civil liberties and civil rights map onto specific constitutional provisions and Supreme Court cases?",
            options: [
              "Liberties limit government through the Bill of Rights, as in Tinker, while rights demand equal treatment, as in Brown",
              "Liberties demand equal treatment, as in Brown, while rights limit government through the Bill of Rights, as in Tinker v. Des Moines",
              "Liberties come only from state constitutions, as in Yoder, while rights come from federal statutes alone",
              "Liberties and rights are the same thing, so cases like Tinker and Brown rest on identical clauses of the 14th Amendment"
            ],
            correctAnswer: 0,
            explanation: 'CIVIL LIBERTIES (protections FROM government) ↔ Bill of Rights + 14th Am Due Process: 1st Am speech (Schenck 1919, Tinker 1969, Citizens United 2010), free exercise (Yoder 1972, Smith 1990), 4th Am (Mapp 1961, Carpenter 2018), 6th Am (Gideon 1963), 8th Am (Roper 2005), 2nd Am (Heller 2008, McDonald 2010, Bruen 2022). CIVIL RIGHTS (protections AGAINST DISCRIMINATION) ↔ 13th + 14th Equal Protection + 15th + 19th + 24th + 26th + CRA 1964 + VRA 1965 + ADA 1990: Brown 1954, Loving 1967, Reed 1971, US v. Virginia 1996, Obergefell 2015, Shaw v. Reno 1993, Shelby County 2013.'
          }
        ]
      }
    },
    {
      id: 'govcivil1-content-3',
      type: 'text' as const,
      content: `
## Selective Incorporation

Original Bill of Rights applied ONLY to FEDERAL GOVERNMENT (Barron v. Baltimore 1833). After 14th Amendment ratified 1868, Supreme Court began INCORPORATING individual protections to STATES via DUE PROCESS CLAUSE on case-by-case basis.

| Year | Case | Right incorporated |
|---|---|---|
| 1925 | Gitlow v. New York | 1st Am free speech |
| 1931 | Near v. Minnesota | 1st Am free press; no prior restraint |
| 1937 | DeJonge v. Oregon | 1st Am freedom of assembly |
| 1940 | Cantwell v. Connecticut | 1st Am free exercise of religion |
| 1947 | Everson v. Board of Education | 1st Am establishment clause |
| 1961 | Mapp v. Ohio | 4th Am exclusionary rule |
| 1962 | Robinson v. California | 8th Am ban on cruel and unusual punishment |
| 1963 | Gideon v. Wainwright | 6th Am right to counsel in felony cases |
| 1964 | Malloy v. Hogan | 5th Am protection against self-incrimination |
| 1969 | Benton v. Maryland | 5th Am protection against double jeopardy |
| 2010 | McDonald v. Chicago | 2nd Am right to bear arms |
| 2019 | Timbs v. Indiana | 8th Am excessive fines clause |

NOT INCORPORATED: 3rd Am quartering of soldiers (no major case); 5th Am grand jury indictment (Hurtado v. California 1884); 7th Am civil jury trial.

## Why a Bill of Rights Was Added

| Step | What happened |
|---|---|
| **Anti-Federalist demand** | Anti-Federalists, who wanted more power left to the states (Brutus No. 1 is the required Anti-Federalist document), warned that a strong central government endangered personal liberty and that the Constitution listed no protections for individuals |
| **Ratification compromise** | Promising to add a Bill of Rights was one of the compromises needed to win ratification (EK 1.5.A.1); Madison drafted the amendments in the First Congress and ten were ratified in 1791 |
| **9th Amendment** | Federalists worried that listing some rights would imply that unlisted rights were unprotected; the 9th Amendment answers this — 'the enumeration in the Constitution, of certain rights, shall not be construed to deny or disparage others retained by the people' — and is one basis for unenumerated rights such as privacy (EK 3.9.A.1) |

> 🔑 Key takeaway: CIVIL LIBERTIES = protections FROM government (Bill of Rights 1791) vs. CIVIL RIGHTS = protections AGAINST DISCRIMINATION. SELECTIVE INCORPORATION applies most Bill of Rights to STATES case-by-case via 14th Amendment Due Process Clause from 1925 (Gitlow) to 2019 (Timbs). The Bill of Rights itself was added to answer the ANTI-FEDERALIST demand for written protections; the 9th Amendment protects rights the list leaves out.
      `
    },
    {
      id: 'govcivil1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the doctrine of SELECTIVE INCORPORATION?",
            options: [
              "The Court applies most Bill of Rights protections to the states case by case through the 14th Amendment's Due Process Clause",
              "The Supreme Court applies the entire Bill of Rights to the states at once through the 10th Amendment's reserved powers",
              "Congress applies chosen Bill of Rights protections to the states by statute under the Commerce Clause",
              "The states choose which Bill of Rights protections to adopt, as Barron v. Baltimore required in 1833"
            ],
            correctAnswer: 0,
            explanation: 'SELECTIVE INCORPORATION = SCOTUS applies most Bill of Rights to STATES case-by-case via 14TH AM DUE PROCESS CLAUSE (1868). (1) ORIGINAL — Barron v. Baltimore 1833 — Bill of Rights only federal; (2) 14TH AM 1868 — no state shall deprive "life, liberty, or property without due process"; (3) INCORPORATION — from Gitlow 1925 (1st Am speech); "fundamental to ordered liberty" (Palko 1937) → "fundamental to American scheme of justice" (Duncan 1968); (4) MAJORS — Near 1931 (press); Cantwell 1940 (free exercise); Everson 1947 (establishment); Mapp 1961; Gideon 1963; McDonald 2010 (2nd Am); Timbs 2019 (excessive fines); (5) NOT INCORPORATED — 3rd Am, 5th Am grand jury (Hurtado 1884), 7th Am civil jury.'
          },
          {
            question: "Why was a Bill of Rights added to the Constitution soon after ratification?",
            options: [
              "Anti-Federalists feared a strong central government, and promising one helped win their support",
              "Federalists wanted to expand national power, and listing rights let Congress regulate them more freely",
              "The Articles of Confederation required it, since every amendment had to protect the rights of states",
              "The Supreme Court ordered it, ruling in Marbury v. Madison that the Constitution lacked individual rights"
            ],
            correctAnswer: 0,
            explanation: 'The Bill of Rights answered the ANTI-FEDERALISTS (EK 1.3.A.2, 1.5.A.1): they wanted more power reserved to the states and warned that a large, centralized government endangered personal liberty, while the original Constitution listed few protections for individuals. Agreeing to add a Bill of Rights was one of the compromises needed to secure ratification; Madison drafted the amendments in the First Congress and ten were ratified in 1791. It did not come from the Articles of Confederation or from any Supreme Court ruling (Marbury v. Madison, 1803, established judicial review), and it limits government rather than expanding Congress\'s power.'
          }
        ]
      }
    },
    {
      id: 'govcivil1-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year the BILL OF RIGHTS was ratified.",
            answer: '1791',
            acceptableAnswers: ['1791'],
            hint: 'December 15; 4 years after Constitution drafted; 2 years after Washington inaugurated.'
          },
          {
            prompt: "Number of the amendment whose Due Process Clause is used to apply (incorporate) Bill of Rights protections to the states.",
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'fourteen'],
            hint: 'Ratified in 1868 after the Civil War; it says no STATE may deprive any person of life, liberty, or property without due process of law.'
          },
          {
            prompt: "Year *MCDONALD v. CHICAGO* incorporated the 2nd Amendment to states via 14th Am Due Process Clause.",
            answer: '2010',
            acceptableAnswers: ['2010'],
            hint: 'Two years after DC v. Heller 2008 established individual right.'
          }
        ]
      }
    },
    {
      id: 'govcivil1-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each Bill of Rights amendment to its core protection.**`,
      exercise: {
        dropdowns: [
          {
            label: "Freedom of religion + speech + press + assembly + petition: ___",
            options: ['1st Amendment', '4th Amendment', '6th Amendment', '8th Amendment']
          }
        ],
        correctAnswers: ['1st Amendment'],
        hint1: '1st Amendment — five freedoms: religion (Establishment + Free Exercise) + speech + press + assembly + petition.'
      }
    },
    {
      id: 'govcivil1-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Why are some Bill of Rights provisions NOT INCORPORATED to apply against state governments?",
            options: [
              "The Court has not found them fundamental to ordered liberty, as with grand jury indictment in Hurtado v. California",
              "The 14th Amendment lists the rights it excludes, such as the right to bear arms",
              "States must vote to accept each amendment, and a few provisions never won approval from three-fourths of state legislatures",
              "Those provisions were ruled obsolete by the Court, as with the Third Amendment's quartering ban in Griswold"
            ],
            correctAnswer: 0,
            explanation: 'SOME NOT INCORPORATED: (1) NOT "fundamental to ordered liberty" (Palko 1937) or "fundamental to American scheme of justice" (Duncan 1968); (2) HISTORICAL — Hurtado v. California 1884 held 5TH AM GRAND JURY not required (states can use information); (3) NEVER LITIGATED — 3RD AM QUARTERING — almost no modern state action; (4) PROCEDURAL EFFICIENCY — 7TH AM CIVIL JURY TRIAL not incorporated (would burden state courts); (5) ONGOING — Timbs 2019 (excessive fines); Ramos v. Louisiana 2020 (unanimous criminal jury); (6) IMPLICATIONS — states have FLEXIBILITY (information vs. grand jury; civil jury rules — some non-unanimous or smaller).'
          }
        ]
      }
    }
  ]
}
