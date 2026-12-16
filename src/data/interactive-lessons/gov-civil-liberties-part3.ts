export const govCivilLibertiesPart3Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil3-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 3 of 7: Patterns and Examples**

---

| In this part |
|---|
| The seven required cases in one table |
| Speech: the different kinds of limits |
| Religion in public schools |
| Rights of people accused of crimes |

> 🔑 Key idea: The exam will give you a case you have never seen and ask you to compare it with a required case. To do that, you need three things for each required case: the facts, the holding and the reasoning.
      `
    },
    {
      id: 'govcivil3-content',
      type: 'text' as const,
      content: `
## The Seven Required Civil Liberties Cases

| Case | Facts | Holding and reasoning |
|---|---|---|
| ***Schenck v. United States*** (1919) | Mailed leaflets against the draft during World War I | Conviction upheld. Speech that creates a clear and present danger is not protected |
| ***Engel v. Vitale*** (1962) | New York wrote a voluntary prayer for public schools | Struck down. Government may not sponsor prayer |
| ***Gideon v. Wainwright*** (1963) | Clarence Gideon had to defend himself in a Florida felony trial because he could not pay a lawyer | States must provide one. A fair trial requires a lawyer |
| ***Tinker v. Des Moines*** (1969) | Students were suspended for black armbands | Protected symbolic speech, because school was not seriously disrupted |
| ***New York Times v. United States*** (1971) | The Nixon administration tried to stop newspapers from publishing the Pentagon Papers, a secret history of the Vietnam War | The papers could publish. There is a heavy presumption against **prior restraint**, which means blocking publication in advance |
| ***Wisconsin v. Yoder*** (1972) | Amish parents were fined for keeping children home after eighth grade | Free exercise outweighed the state's interest |
| ***McDonald v. Chicago*** (2010) | Chicago banned handguns | Struck down. The 2nd Amendment applies to the states |

*Citizens United v. FEC* (2010) is also a 1st Amendment case. It is usually studied with campaign finance.
      `
    },
    {
      id: 'govcivil3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: comparing student speech cases**`,
      exercise: {
        questions: [
          {
            question: 'In Morse v. Frederick (2007), the Court let a school punish a student who displayed a banner that seemed to promote illegal drug use at a school event. How does this ruling affect Tinker v. Des Moines?',
            options: [
              'It narrows Tinker by letting schools limit drug messages even without a disruption',
              'It overrules Tinker, so students have no free speech rights while they are at school',
              'It extends Tinker, so schools may no longer punish any message that students display',
              'It follows Tinker exactly, since the banner had caused a serious disruption of classes'
            ],
            correctAnswer: 0,
            explanation: 'Tinker protects student expression unless it would seriously disrupt school. Morse allowed punishment without any sign of disruption, because the school could act against speech it reasonably saw as promoting illegal drugs. Tinker was not overruled, so students still have speech rights at school, and those rights have limits.'
          }
        ]
      }
    },
    {
      id: 'govcivil3-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "A man charged with a felony in Florida could not afford a lawyer, so he wrote to the Supreme Court by hand from prison. In 1963 the Court ruled that the state had to give him one. Name the case.",
            answer: "Gideon v. Wainwright",
            acceptableAnswers: ["Gideon", "Gideon v. Wainwright", "Gideon v Wainwright", "Gideon vs. Wainwright", "Gideon vs Wainwright"],
            hint: "His first name was Clarence."
          }
        ]
      }
    },
    {
      id: 'govcivil3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which required case would you compare it to?**`,
      exercise: {
        dropdowns: [
          {
            label: 'Parents ask a court to excuse their children from a class because it conflicts with their religious beliefs: ___',
            options: ['*Wisconsin v. Yoder*', '*Schenck v. US*', '*McDonald v. Chicago*', '*Engel v. Vitale*']
          },
          {
            label: 'A blogger is prosecuted for urging people to block military trains during a war: ___',
            options: ['*Wisconsin v. Yoder*', '*Schenck v. US*', '*McDonald v. Chicago*', '*Engel v. Vitale*']
          },
          {
            label: 'A state limits which guns a person may keep at home, and an owner sues: ___',
            options: ['*Wisconsin v. Yoder*', '*Schenck v. US*', '*McDonald v. Chicago*', '*Engel v. Vitale*']
          }
        ],
        correctAnswers: ['*Wisconsin v. Yoder*', '*Schenck v. US*', '*McDonald v. Chicago*'],
        hint1: 'Look for free exercise and schooling.',
        hint2: 'Look for speech, war and danger.',
        hint3: 'Look for the 2nd Amendment and the states.',
        explanation: 'Yoder fits religious objections to schooling, Schenck fits speech that may be dangerous in wartime, and McDonald fits gun limits set by states and cities. Engel would fit a case about school-sponsored prayer.'
      }
    },
    {
      id: 'govcivil3-content-2',
      type: 'text' as const,
      content: `
## Limits on Speech

Speech is strongly protected, but not all limits are unconstitutional. Ask **what** the government is limiting.

| Kind of limit | Allowed? |
|---|---|
| **Time, place and manner** (how loud, where, when) | Yes, if the rule applies to every message. A city may ban loudspeakers at midnight |
| **Dangerous speech** | Only if it is meant to cause immediate lawless action and is likely to |
| **Defamation** (a false statement that harms a reputation: **libel** if written, **slander** if spoken) | Yes. A public official must also show that the speaker knew the statement was false or recklessly ignored the truth |
| **Obscenity** | Yes, under a strict definition |
| **Offensive or hateful opinions** | Generally protected |
| **Prior restraint** | Almost never allowed |

## Religion in Public Schools

Put the two clauses side by side.

- **The school speaks:** usually not allowed. Schools may not write, lead or sponsor prayer (*Engel*).
- **The student or family acts:** often protected. A student may pray quietly, and some families have won exemptions (*Yoder*).

Newer cases test this line. In *Kennedy v. Bremerton* (2022) the Court protected a football coach who prayed by himself on the field after games, because it saw his prayer as private and not the school's. In December 2026 the Court declined to hear challenges to laws in Texas and Louisiana that put the Ten Commandments in classrooms. It did not explain why, and turning a case away does not decide who is right.
      `
    },
    {
      id: 'govcivil3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: prior restraint**`,
      exercise: {
        questions: [
          {
            question: 'A president learns that a news site is about to publish leaked documents that would embarrass the administration. He asks a court to block the story before it appears. What does New York Times v. United States suggest?',
            options: [
              'The court will probably refuse, because the government must overcome a heavy presumption',
              'The court will probably agree, because national security outweighs freedom of the press',
              'The court will probably agree, because leaked documents are never protected speech',
              'The court will probably refuse, because the press can never be sued for what it prints'
            ],
            correctAnswer: 0,
            explanation: 'Blocking publication in advance is prior restraint, and the government bears a very heavy burden to justify it, even when it claims national security. Embarrassment is not enough. The press does not have total immunity, however. A publisher can be sued for defamation after a story appears.'
          }
        ]
      }
    },
    {
      id: 'govcivil3-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "New York's official school prayer was voluntary and named no religion, yet in 1962 the Court struck it down. Name the case.",
            answer: "Engel v. Vitale",
            acceptableAnswers: ["Engel", "Engel v. Vitale", "Engel v Vitale", "Engel vs. Vitale", "Engel vs Vitale"],
            hint: "The first name begins with E. The case is the usual comparison for school-sponsored prayer."
          }
        ]
      }
    },
    {
      id: 'govcivil3-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: applying Engel**`,
      exercise: {
        questions: [
          {
            question: 'A public school lets students vote on whether to open football games with a prayer over the loudspeaker. Using Engel v. Vitale, what is the strongest argument against the practice?',
            options: [
              'The school is still sponsoring prayer, and making it voluntary does not remove the problem',
              'The prayer is offensive to some people, and schools must avoid offending any student',
              'The students voted for the prayer, and only the state legislature may call an election',
              'The prayer disrupts the game, and Tinker bans all expression that disrupts a school'
            ],
            correctAnswer: 0,
            explanation: "In Engel the prayer was voluntary and nondenominational, and the Court still found a violation because the government was behind it. Here the school provides the event, the microphone and the vote. Offense alone is not the test, the vote itself is not the problem, and disruption is the test for students' own speech. The Court struck down a similar practice in 2000."
          }
        ]
      }
    },
    {
      id: 'govcivil3-content-3',
      type: 'text' as const,
      content: `
## People Accused of Crimes

These protections follow a case from start to finish.

| Stage | Protection | Where it comes from |
|---|---|---|
| **Search** | Police usually need a warrant. Illegally seized evidence is excluded from trial | 4th Amendment; *Mapp v. Ohio* (1961) |
| **Questioning** | Before questioning a person in custody, police must explain the right to stay silent and to have a lawyer | 5th and 6th Amendments; *Miranda v. Arizona* (1966) |
| **Trial** | A lawyer, a speedy and public trial, and an impartial jury | 6th Amendment; ***Gideon v. Wainwright*** (1963) |
| **Punishment** | No cruel and unusual punishment | 8th Amendment |

Together these rules are called **procedural due process**: before government takes away life, liberty or property, it must use fair and non-arbitrary methods.

**The protections have limits.** Under the **public safety exception** to the Miranda rule, police may ask a question first if there is an immediate danger, such as "Where is the gun?" The answer can be used in court even though no warning was given.

**Technology raises new questions.** Police need a warrant to search a phone (*Riley*, 2014) and usually to get records of where a phone has been (*Carpenter*, 2018). In *Chatrie v. United States* (2026) the Court ruled that getting cell phone location data from Google also counts as a search.

> 🔑 Key takeaway: Match the stage to the amendment: searches to the 4th, silence to the 5th, lawyers and trials to the 6th, and punishments to the 8th.
      `
    },
    {
      id: 'govcivil3-input-3',
      type: 'input-boxes' as const,
      content: `**Name the exception**`,
      exercise: {
        questions: [
          {
            prompt: 'Police chase a suspect into a supermarket, see an empty holster and ask, "Where is the gun?" before reading him his rights. The answer may be used in court. Name this exception to the Miranda rule: the ___ exception. (two words)',
            answer: 'public safety',
            acceptableAnswers: ['public safety', 'public-safety', 'public safety exception'],
            hint: 'It exists because shoppers could be hurt if the gun were not found.'
          }
        ]
      }
    },
    {
      id: 'govcivil3-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: applying Gideon**`,
      exercise: {
        questions: [
          {
            question: 'A state says it will provide free lawyers only in death penalty cases, to save money. A man facing ten years in prison for robbery asks for one and is refused. Which argument does Gideon v. Wainwright support?',
            options: [
              'The state must provide a lawyer, because a fair felony trial requires one',
              'The state may refuse, because the 6th Amendment limits only federal courts',
              'The state may refuse, because defendants have a right to speak for themselves',
              'The state must provide a lawyer, because police failed to read him his rights'
            ],
            correctAnswer: 0,
            explanation: 'Before Gideon, many states provided lawyers only in capital cases or special circumstances. The Court held that the right to a lawyer is fundamental and applied it to state felony trials through the 14th Amendment. Defendants may choose to represent themselves, but a state cannot force them to. Warnings before questioning come from Miranda.'
          }
        ]
      }
    }
  ]
}
