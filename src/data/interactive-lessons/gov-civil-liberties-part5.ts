export const govCivilLibertiesPart5Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil5-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 5 of 7 — Change Over Time**

---

| Section |
|---|
| Era 1: Founding-Reconstruction (1791-1868) — Bill of Rights + Barron limitation |
| Era 2: Limited Incorporation (1868-1925) — 14th Am ratified, slow start |
| Era 3: Warren-Burger Revolution (1925-1972) — major incorporation + criminal procedure + speech |
| Era 4: Rehnquist Reconfiguration (1972-2005) — campaign finance + religion + privacy |
| Era 5: Roberts Court (2005-present) — 2nd Am, religious liberty expansion, campaign finance, Dobbs |

> 🔑 Key idea: Civil liberties have changed in five broad eras. At first the Bill of Rights limited only the national government (Barron v. Baltimore, 1833). After the 14th Amendment (1868) the Court was slow to apply the Bill of Rights to the states. From Gitlow (1925) through the Warren Court, selective incorporation and cases such as Mapp, Gideon and Miranda greatly expanded protections, especially for people accused of crimes. The Rehnquist Court adjusted several doctrines, and the Roberts Court has expanded gun rights and religious liberty claims and overruled Roe in Dobbs (2022). Watch how each era reflects the Court's membership and philosophy.
      `
    },
    {
      id: 'govcivil5-content',
      type: 'text' as const,
      content: `
## Era 1 — Founding to Reconstruction (1791-1868)

| Year | Event | Significance |
|---|---|---|
| 1789 | First Congress drafts Bill of Rights | Madison drafted in response to Anti-Federalist demand (Mason + Henry + other Anti-Federalists); 12 amendments proposed |
| 1791 | Bill of Rights RATIFIED | 10 amendments ratified December 15; foundation of civil liberties |
| 1798 | Alien and Sedition Acts | Adams administration prosecuted Republican press critics; constitutional concerns; Acts expired/repealed; Madison + Jefferson Virginia + Kentucky Resolutions argued state nullification |
| 1833 | Barron v. Baltimore | Marshall held Bill of Rights applied ONLY TO FEDERAL GOVERNMENT, not states |
| 1857 | Dred Scott v. Sandford | Held African Americans not citizens; could not sue in federal court; struck Missouri Compromise; major precursor to Civil War |
| 1865 | 13TH AMENDMENT | Abolished slavery |
| 1868 | 14TH AMENDMENT | Ratified — citizenship, due process, equal protection; eventually basis for selective incorporation |

## Era 2 — Limited Incorporation Era (1868-1925)

| Year | Event | Significance |
|---|---|---|
| 1884 | Hurtado v. California | Held 5th Am GRAND JURY INDICTMENT requirement NOT incorporated to states; states can use information |
| 1896 | Plessy v. Ferguson | 'Separate but equal' upheld for racial segregation; major civil rights setback (overruled Brown v. Board 1954) |
| 1900 | Maxwell v. Dow | Held 6th Am 12-juror requirement NOT incorporated to states (later modified) |
| 1908 | Twining v. New Jersey | Held 5th Am self-incrimination NOT incorporated (later overruled by Malloy v. Hogan 1964) |
| 1919 | Schenck v. US | Holmes — clear-and-present-danger standard; upheld Espionage Act conviction |
      `
    },
    {
      id: 'govcivil5-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year the 14th Amendment, whose Due Process Clause later became the vehicle for selective incorporation, was ratified.",
            answer: '1868',
            acceptableAnswers: ['1868'],
            hint: 'Reconstruction; three years after the 13th Amendment abolished slavery.'
          },
          {
            prompt: "Year *SCHENCK v. UNITED STATES* upheld a conviction for anti-draft leaflets under the clear-and-present-danger test.",
            answer: '1919',
            acceptableAnswers: ['1919'],
            hint: 'Decided just after World War I ended; Holmes wrote the opinion.'
          }
        ]
      }
    },
    {
      id: 'govcivil5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each civil liberties era to its defining characteristic.**`,
      exercise: {
        dropdowns: [
          {
            label: "Bill of Rights ratified 1791; Barron v. Baltimore 1833 limited to federal; pre-14th Am: ___",
            options: ['Founding-Reconstruction (1791-1868)', 'Warren-Burger Revolution (1925-1972)', 'Roberts Court (2005-present)', 'Limited Incorporation (1868-1925)']
          }
        ],
        correctAnswers: ['Founding-Reconstruction (1791-1868)'],
        hint1: 'Founding era — Bill of Rights ratified Dec 15, 1791; Barron v. Baltimore 1833 (Marshall) limited to federal; Alien and Sedition Acts 1798; Dred Scott 1857; era ended with 13th + 14th Am 1865-68.'
      }
    },
    {
      id: 'govcivil5-content-2',
      type: 'text' as const,
      content: `
## Era 3 — Warren-Burger Revolution (1925-1972)

| Year | Event | Significance |
|---|---|---|
| 1925 | GITLOW v. NEW YORK | FIRST INCORPORATION — 1st Am free speech applied to states via 14th Am Due Process Clause |
| 1931 | Near v. Minnesota | 1st Am free press incorporated; no prior restraint |
| 1937 | Palko v. Connecticut | Established 'fundamental to ordered liberty' framework for incorporation; declined to incorporate double jeopardy (later overruled by Benton 1969) |
| 1940 | Cantwell v. Connecticut | 1st Am free exercise incorporated |
| 1947 | Everson v. Board of Education | 1st Am Establishment Clause incorporated; allowed school bus reimbursement |
| 1954 | Brown v. Board of Education | OVERRULED Plessy 'separate but equal'; school desegregation; major CIVIL RIGHTS turning point |
| 1961 | MAPP v. OHIO | Incorporated 4th Am EXCLUSIONARY RULE to states |
| 1962 | ENGEL v. VITALE | Struck NY Regents school prayer under Establishment Clause |
| 1963 | GIDEON v. WAINWRIGHT | Right to counsel in state felony cases under 6th Am |
| 1964 | NYT v. Sullivan | Established ACTUAL MALICE standard for public-figure defamation |
| 1965 | GRISWOLD v. CONNECTICUT | Right to PRIVACY in marital contraception; 'penumbras + emanations' |
| 1966 | MIRANDA v. ARIZONA | Required pre-interrogation warnings |
| 1968 | Terry v. Ohio | Established stop-and-frisk under 4th Am reasonable suspicion |
| 1969 | Brandenburg v. Ohio | Replaced clear-and-present-danger with IMMINENT LAWLESS ACTION test |
| 1969 | TINKER v. DES MOINES | Symbolic speech protected (Vietnam armbands) |
| 1971 | NYT v. United States | Pentagon Papers — heavy presumption against prior restraint |
| 1972 | WISCONSIN v. YODER | Amish exempt from compulsory schooling under Free Exercise |

## Era 4 — Rehnquist Reconfiguration (1972-2005)

| Year | Event | Significance |
|---|---|---|
| 1973 | Roe v. Wade | Right to abortion (overruled Dobbs 2022) |
| 1973 | Miller v. California | OBSCENITY 3-part test |
| 1976 | Buckley v. Valeo | Spending = speech; campaign finance restrictions limited |
| 1976 | Gregg v. Georgia | Allowed death penalty with bifurcated trials + guidelines |
| 1984 | US v. Leon | Good-faith exception to exclusionary rule |
| 1986 | Bowers v. Hardwick | Upheld Georgia anti-sodomy law (overruled Lawrence 2003) |
| 1989 | Texas v. Johnson | Flag burning protected as symbolic speech (5-4 Brennan) |
| 1990 | EMPLOYMENT DIVISION v. SMITH | Scalia — neutral generally-applicable laws don't require religious exemption |
| 1992 | Planned Parenthood v. Casey | Replaced trimester with UNDUE BURDEN; reaffirmed Roe core |
| 1993 | RELIGIOUS FREEDOM RESTORATION ACT | Congressional response to Smith 1990 — restored compelling interest test |
| 1997 | City of Boerne v. Flores | Limited RFRA to federal government |
| 2002 | Zelman v. Simmons-Harris | Allowed school vouchers used at religious schools |
| 2003 | Lawrence v. Texas | Struck Texas anti-sodomy law; OVERRULED Bowers 1986 |
      `
    },
    {
      id: 'govcivil5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Year *TINKER v. DES MOINES* protected students' black armbands protesting the Vietnam War as symbolic speech.",
            answer: '1969',
            acceptableAnswers: ['1969'],
            hint: 'Late Warren Court; the Vietnam War was at its height.'
          }
        ]
      }
    },
    {
      id: 'govcivil5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How do *Engel v. Vitale* (1962) and *Wisconsin v. Yoder* (1972) reflect the two religion clauses of the First Amendment?",
            options: [
              "Engel limited government under the establishment clause, while Yoder protected a religious practice under free exercise",
              "Engel protected a religious practice under free exercise, while Yoder limited government under the establishment clause",
              "Both cases relied on the establishment clause to remove religion from public schools",
              "Both cases upheld state laws, showing deference to states on religious matters"
            ],
            correctAnswer: 0,
            explanation: 'Both are required cases, and together they show the tension in EK 3.2.A.1. ENGEL (1962) applied the ESTABLISHMENT CLAUSE: a state may not compose or sponsor an official school prayer, even a voluntary, nondenominational one — a limit on government. YODER (1972) applied the FREE EXERCISE CLAUSE: Wisconsin could not force Amish children to attend school past eighth grade — protection for a religious practice. Each case struck down (not upheld) the state policy.'
          }
        ]
      }
    },
    {
      id: 'govcivil5-content-3',
      type: 'text' as const,
      content: `
## Era 5 — Roberts Court (2005-present)

| Year | Event | Significance |
|---|---|---|
| 2005 | Roper v. Simmons (decided in March, months before Roberts became Chief Justice) | Ban execution of those under 18 at time of crime |
| 2008 | DC v. Heller | 2ND AM as INDIVIDUAL RIGHT (rejected collective militia-only interpretation) |
| 2010 | MCDONALD v. CHICAGO | INCORPORATED 2nd Am to states |
| 2010 | Citizens United v. FEC | Corporate independent expenditures protected as speech |
| 2014 | BURWELL v. HOBBY LOBBY | RFRA contraceptive exemption for closely-held corporations |
| 2014 | Riley v. California | Cell phone search requires warrant |
| 2014 | Town of Greece v. Galloway | Allowed legislative prayers under historical practice |
| 2015 | OBERGEFELL v. HODGES | Same-sex marriage right under 14th Am Due Process + Equal Protection |
| 2017 | Trinity Lutheran v. Comer | Cannot exclude religious schools from neutral playground funding |
| 2018 | Carpenter v. US | Cell-site location info requires warrant |
| 2019 | Timbs v. Indiana | Incorporated 8th Am EXCESSIVE FINES CLAUSE |
| 2020 | Espinoza v. Montana | Cannot exclude religious schools from neutral tax credit programs |
| 2020 | Bostock v. Clayton County | 1964 Civil Rights Act protects LGBTQ+ employment |
| 2020 | Ramos v. Louisiana | Required UNANIMOUS criminal jury verdicts in state courts |
| 2022 | Carson v. Makin | Cannot exclude religious schools from tuition assistance |
| 2022 | DOBBS v. JACKSON | OVERRULED Roe + Casey; abortion returned to states |
| 2023 | 303 Creative v. Elenis | Web designer's 1st Am right not to design same-sex wedding sites |

> 🔑 Key takeaway: The meaning of the Bill of Rights is not fixed. It began as a limit on the national government only, reached the states one right at a time through selective incorporation after 1925, and expanded rapidly for criminal defendants and speakers in the 1960s. Later Courts narrowed some of those rulings and expanded others: the Roberts Court incorporated the right to bear arms (McDonald, 2010), widened protection for campaign spending (Citizens United) and religious claims, and overruled Roe (Dobbs, 2022). Shifts like these usually follow changes in the Court's membership, which is why appointments matter so much.
      `
    },
    {
      id: 'govcivil5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "How does the WARREN COURT (1953-1969) compare to the ROBERTS COURT (2005-present) on civil liberties?",
            options: [
              "The Warren Court expanded rights of the accused and free speech, while the Roberts Court has expanded gun and religious rights",
              "The Warren Court narrowed rights of the accused and free speech, while the Roberts Court has expanded abortion rights",
              "The Warren Court and Roberts Court both focused on economic liberty, striking down federal labor and wage laws",
              "The Warren Court expanded gun and religious rights, while the Roberts Court has expanded rights of the accused"
            ],
            correctAnswer: 0,
            explanation: 'The Warren Court (1953-1969) expanded rights for people accused of crimes (Mapp, Gideon, Miranda), for speech (Tinker, Brandenburg, New York Times v. Sullivan) and against school prayer (Engel). The Roberts Court (2005-present) has expanded other claims: an individual right to bear arms that applies to the states (Heller, McDonald), religious liberty claims (Hobby Lobby, Carson) and campaign spending as speech (Citizens United), while overruling or narrowing earlier precedents on abortion (Dobbs) and the Voting Rights Act (Shelby County). Neither Court focused on economic liberty, the Warren Court did not narrow defendants\' rights, and the Roberts Court did not expand abortion rights.'
          },
          {
            question: "How does the SELECTIVE INCORPORATION timeline reflect changing constitutional priorities from Gitlow v. New York (1925) to Timbs v. Indiana (2019)?",
            options: [
              "Speech and press came first, criminal procedure rights followed in the 1960s, and gun and fines protections came last",
              "Criminal procedure rights came first in the 1920s, speech followed in the 1960s, and religion was incorporated last in 2019",
              "All Bill of Rights protections were incorporated together in 1925, so the timeline reflects no change in priorities at all",
              "Gun rights came first in 1925, speech and press followed in the 1960s, and criminal procedure rights came last in 2019"
            ],
            correctAnswer: 0,
            explanation: 'INCORPORATION TIMELINE 1925-2019: (1) FRAMEWORK — Palko 1937 ("fundamental to ordered liberty") → Duncan 1968 ("fundamental to American scheme of justice"); (2) FREE EXPRESSION 1925-1947 — Gitlow 1925 (speech) → Near 1931 (press) → DeJonge 1937 (assembly) → Cantwell 1940 (free exercise) → Everson 1947 (establishment); New Deal era national power + dissident speech; (3) CRIMINAL PROCEDURE WAVE 1961-1969 — Mapp 1961, Robinson 1962, Gideon 1963, Malloy 1964, Pointer 1965, Klopfer 1967, Washington v. Texas 1967, Duncan 1968, Benton 1969; Warren Court revolution; (4) MODERN 2010-2020 — McDonald 2010 (2nd Am), Timbs 2019 (8th Am excessive fines), Ramos 2020 (6th Am unanimous jury); modern conservative gun rights + scrutiny of state criminal justice (asset forfeiture); (5) NEVER INCORPORATED — 3rd Am quartering, 5th Am grand jury (Hurtado 1884), 7th Am civil jury.'
          }
        ]
      }
    },
    {
      id: 'govcivil5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each civil liberties era to its defining characteristic.**`,
      exercise: {
        dropdowns: [
          {
            label: "Gitlow 1925 first incorporation; Mapp 1961 + Gideon 1963 + Miranda 1966 + Tinker 1969 + Engel 1962 + Brandenburg 1969 + Griswold 1965 criminal procedure + speech revolution: ___",
            options: ['Founding-Reconstruction (1791-1868)', 'Warren-Burger Revolution (1925-1972)', 'Roberts Court (2005-present)', 'Limited Incorporation (1868-1925)']
          },
          {
            label: "Heller 2008 + McDonald 2010 (2nd Am); Hobby Lobby 2014 (religious liberty); Citizens United 2010; Obergefell 2015; Dobbs 2022 left abortion to legislatures: ___",
            options: ['Founding-Reconstruction (1791-1868)', 'Warren-Burger Revolution (1925-1972)', 'Roberts Court (2005-present)', 'Limited Incorporation (1868-1925)']
          }
        ],
        correctAnswers: ['Warren-Burger Revolution (1925-1972)', 'Roberts Court (2005-present)'],
        hint1: 'Warren-Burger Revolution — Gitlow v. New York 1925 first incorporation; explosion of incorporation 1961-1969 (Mapp + Gideon + Malloy + Duncan + Benton); Engel + Tinker + Brandenburg + Griswold + Yoder defining cases.',
        hint2: 'Roberts Court — EXPANSION of 2nd Am (Heller/McDonald) + religious liberty (Hobby Lobby/Trinity/Espinoza/Carson/303 Creative) + corporate speech (Citizens United); Obergefell 2015; Dobbs 2022 ended the constitutional abortion right.'
      }
    },
    {
      id: 'govcivil5-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Which development best illustrates how changes in the Court's membership can lead it to reject an existing precedent?",
            options: [
              "Dobbs v. Jackson (2022) overturning a 1973 abortion ruling and returning abortion regulation to legislatures",
              "Gideon v. Wainwright (1963) reaffirming that states need not provide lawyers in felony trials",
              "Engel v. Vitale (1962) overturning Schenck's clear-and-present-danger test for wartime speech",
              "McDonald v. Chicago (2010) overturning Tinker v. Des Moines and ending protection for student armbands in public schools"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.9.A.2: ideological changes in the Court\'s composition due to presidential appointments have led it to establish new precedents or reject existing ones. After several new appointments, the Court in DOBBS (2022) overruled its 1973 abortion precedent and left abortion regulation to legislatures (EK 3.9.A.2) — a sharp departure from stare decisis. Gideon required, rather than rejected, counsel for poor felony defendants; Engel was an establishment-clause case that did not touch Schenck; McDonald incorporated the Second Amendment and left Tinker in place.'
          }
        ]
      }
    }
  ]
}
