export const govCivilLibertiesPart5Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil5-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 5 of 7: Change Over Time**

---

| In this part |
|---|
| 1791 to 1925: a limit on the national government |
| 1925 to 1972: rights reach the states |
| 1973 to now: new majorities, new directions |

> 🔑 Key idea: The words of the Bill of Rights have not changed since 1791. The people who interpret them have. As presidents appoint new justices, the Court expands some rights and narrows others.
      `
    },
    {
      id: 'govcivil5-content',
      type: 'text' as const,
      content: `
## 1791 to 1868: Only the National Government

Anti-Federalist pressure led James Madison to draft the Bill of Rights, ratified in 1791. Its protections were tested quickly. In 1798 the **Sedition Act** made it a crime to publish "false, scandalous and malicious" criticism of the government, and newspaper editors went to jail.

In *Barron v. Baltimore* (1833) the Supreme Court ruled that the Bill of Rights did not limit the states at all. A state that wanted to restrict speech or skip jury trials had only its own constitution to worry about.

## 1868 to 1925: A New Tool, Rarely Used

The **14th Amendment** (1868) told states that they may not deprive anyone of liberty "without due process of law." For more than 50 years the Court refused to read this as applying the Bill of Rights to the states.

Speech was not strongly protected against the national government either. In ***Schenck v. United States* (1919)** the Court upheld a conviction for mailing leaflets against the draft.

Then came *Gitlow v. New York* (1925). Benjamin Gitlow lost his case, but the Court said for the first time that freedom of speech is part of the "liberty" that states must respect. That sentence started **selective incorporation**.
      `
    },
    {
      id: 'govcivil5-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "Selective incorporation rests on one clause of the 14th Amendment, which was ratified in 1868. Name the clause.",
            answer: "Due Process Clause",
            acceptableAnswers: ["Due Process", "Due Process Clause", "the Due Process Clause"],
            hint: "It says that no state may take away life, liberty or property without this."
          },
          {
            prompt: "In 1919 the Court upheld a man's conviction for mailing leaflets against the draft. It said that speech creating a \"clear and present danger\" is not protected. Name the case.",
            answer: "Schenck v. United States",
            acceptableAnswers: ["Schenck", "Schenck v. United States", "Schenck v United States", "Schenck v. U.S.", "Schenck v US", "Schenck v. US", "Schenck vs. United States"],
            hint: "His first name was Charles, and the federal government was on the other side."
          }
        ]
      }
    },
    {
      id: 'govcivil5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the situation to its period.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A state punishes a newspaper, and the Court says the Bill of Rights does not limit the states at all: ___',
            options: ['1791 to 1868', '1868 to 1925', '1925 to 1972', '2005 to now']
          }
        ],
        correctAnswers: ['1791 to 1868'],
        hint1: 'The 14th Amendment did not exist yet.',
        explanation: 'Before the 14th Amendment was ratified in 1868, nothing in the Constitution let courts apply the Bill of Rights to the states. Barron v. Baltimore (1833) said so directly.'
      }
    },
    {
      id: 'govcivil5-content-2',
      type: 'text' as const,
      content: `
## 1925 to 1972: Rights Reach the States

**First came expression.** By the 1940s the Court had applied freedom of speech, press, assembly and religion to the states.

**Then came the Warren Court (1953 to 1969).** Under Chief Justice Earl Warren, the Court applied most protections for people accused of crimes.

| Case | What it added |
|---|---|
| *Mapp v. Ohio* (1961) | Illegally seized evidence is excluded from state trials |
| ***Engel v. Vitale*** (1962) | No school-sponsored prayer |
| ***Gideon v. Wainwright*** (1963) | A lawyer for poor defendants in felony cases |
| *Griswold v. Connecticut* (1965) | A right to privacy |
| *Miranda v. Arizona* (1966) | Warnings before police questioning |
| ***Tinker v. Des Moines*** (1969) | Student expression |
| *Brandenburg v. Ohio* (1969) | A stricter test that replaced the broad version of *Schenck* |

Supporters said the Court was finally enforcing the Constitution for everyone. Critics called it **judicial activism** and said that judges were making policy. The same argument is still used today, often by different sides.

**The early 1970s** added two more required cases. ***New York Times v. United States* (1971)** protected the press against prior restraint, and ***Wisconsin v. Yoder* (1972)** protected religious practice.
      `
    },
    {
      id: 'govcivil5-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "In 1965 Iowa students were suspended for wearing black armbands to protest the Vietnam War. In 1969 the Court ruled for them. Name the case.",
            answer: "Tinker v. Des Moines",
            acceptableAnswers: ["Tinker", "Tinker v. Des Moines", "Tinker v Des Moines", "Tinker vs. Des Moines", "Tinker vs Des Moines", "Tinker v. Des Moines Independent Community School District"],
            hint: "Mary Beth was one of the students. The case has her last name and the name of Iowa's capital."
          }
        ]
      }
    },
    {
      id: 'govcivil5-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: two religion cases**`,
      exercise: {
        questions: [
          {
            question: 'Engel v. Vitale (1962) and Wisconsin v. Yoder (1972) both ruled against a state. How do they differ?',
            options: [
              'Engel stopped a state from promoting religion, and Yoder stopped one from burdening it',
              'Engel stopped a state from burdening religion, and Yoder stopped one from promoting it',
              'Engel and Yoder both removed religious students from regular public school classrooms',
              'Engel and Yoder both rested on freedom of speech and not on the religion clauses'
            ],
            correctAnswer: 0,
            explanation: 'Engel used the Establishment Clause: New York could not sponsor prayer. Yoder used the Free Exercise Clause: Wisconsin could not force Amish families to keep their children in school past eighth grade. Together they show the two sides of religious liberty.'
          }
        ]
      }
    },
    {
      id: 'govcivil5-content-3',
      type: 'text' as const,
      content: `
## 1973 to Now: New Majorities, New Directions

Presidents have appointed justices with different views, and the law has shifted.

**Privacy rose and then shrank.** *Roe v. Wade* (1973) protected a right to abortion. *Obergefell v. Hodges* (2015) protected same-sex marriage. Then *Dobbs* (2022) overruled *Roe*. Three justices appointed between 2017 and 2020 were in that majority.

**Gun rights grew.** *Heller* (2008) recognized an individual right. ***McDonald* (2010)** applied it to the states. *New York State Rifle & Pistol Association v. Bruen* (2022) extended it to carrying a handgun in public.

**Religious claims have often won.** The current Court has tended to favor people who say that government is burdening their religious practice.

**Digital privacy grew.** The Court has required warrants for searches of phones and for location records.

## Precedent and Change

***Stare decisis*** means that courts normally follow earlier decisions. It makes the law stable. It is a strong habit, not an absolute rule. *Dobbs* is a clear case of the Court rejecting its own precedent.

> 🔑 Key takeaway: To explain a change in civil liberties, name what changed besides the text: a new amendment, a new majority on the Court, a crisis, or a new technology.
      `
    },
    {
      id: 'govcivil5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: comparing Courts**`,
      exercise: {
        questions: [
          {
            question: 'Which statement best compares the Warren Court (1953 to 1969) with the Roberts Court (2005 to now)?',
            options: [
              'The Warren Court expanded rights of the accused, and the Roberts Court has expanded gun rights',
              'The Warren Court expanded gun rights, and the Roberts Court has expanded the right to abortion',
              'The Warren Court narrowed rights of the accused, and the Roberts Court has ended gun rights',
              'The Warren Court and the Roberts Court have both refused to apply any rights to the states'
            ],
            correctAnswer: 0,
            explanation: 'Mapp, Gideon and Miranda were Warren Court decisions. Heller, McDonald and Bruen came from the Roberts Court, which also overruled Roe. Both Courts applied rights to the states.'
          },
          {
            question: 'Which rights were applied to the states first, and which came much later?',
            options: [
              'Free expression came first, and the right to bear arms was not applied until 2010',
              'The right to bear arms came first, and free expression was not applied until 2010',
              'Rights of the accused came first, and free expression was not applied until 1969',
              'All of the rights were applied in 1868, when the 14th Amendment was ratified'
            ],
            correctAnswer: 0,
            explanation: 'Speech was recognized in 1925, followed by press and religion. Most rights of the accused came in the 1960s, and the 2nd Amendment came in McDonald (2010). Incorporation was selective and slow. It did not happen all at once in 1868.'
          }
        ]
      }
    },
    {
      id: 'govcivil5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the situation to its period.**`,
      exercise: {
        dropdowns: [
          {
            label: 'States must suddenly provide lawyers to poor defendants and exclude illegally seized evidence: ___',
            options: ['1791 to 1868', '1868 to 1925', '1925 to 1972', '2005 to now']
          },
          {
            label: 'The Court recognizes a right to carry a handgun in public and overrules its 1973 decision on abortion: ___',
            options: ['1791 to 1868', '1868 to 1925', '1925 to 1972', '2005 to now']
          }
        ],
        correctAnswers: ['1925 to 1972', '2005 to now'],
        hint1: 'Think of the Warren Court.',
        hint2: 'Both rulings came in 2022.',
        explanation: 'Gideon and Mapp belong to the Warren Court years. Bruen and Dobbs were both decided in 2022 by the Roberts Court.'
      }
    },
    {
      id: 'govcivil5-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: precedent and appointments**`,
      exercise: {
        questions: [
          {
            question: 'Between 2017 and 2020 the Senate confirmed three new justices. In 2022 the Court overruled Roe v. Wade, a precedent that had stood for 49 years. Which idea does this show best?',
            options: [
              "Presidential appointments can change the Court's majority and lead it to reject a precedent",
              'Stare decisis requires the Court to overrule any decision that has stood for decades',
              'Congress can overturn a constitutional decision by confirming justices who oppose it',
              'Justices must follow the views of the President who appointed them for as long as they serve'
            ],
            correctAnswer: 0,
            explanation: 'New justices changed the balance of views on the Court, and the new majority decided that Roe was wrong. Stare decisis points the other way, toward keeping precedents. Confirming justices does not itself overturn a decision, and because justices serve for life they do not have to follow the President who chose them.'
          }
        ]
      }
    }
  ]
}
