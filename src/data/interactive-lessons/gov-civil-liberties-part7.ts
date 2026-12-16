export const govCivilLibertiesPart7Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil7-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 7 of 7: AP Review**

---

| In this part |
|---|
| Two timelines: 1791 to 1972, and 1973 to now |
| Holdings, fast |
| Key terms |
| How to answer each question type |

> 🔑 Key idea: Unit 3 is 13 to 18 percent of the multiple-choice section, and its cases are the most common material for the Supreme Court comparison question. If you can match facts to a required case quickly, you are ready.
      `
    },
    {
      id: 'govcivil7-content',
      type: 'text' as const,
      content: `
## Timeline, Part 1: Building Protection

| Year | Event | Effect |
|---|---|---|
| 1791 | Bill of Rights ratified | Limits the national government |
| 1833 | *Barron v. Baltimore* | The Bill of Rights does not limit the states |
| 1868 | 14th Amendment | States must respect due process and equal protection |
| **1919** | ***Schenck*** | Dangerous speech may be limited |
| 1925 | *Gitlow* | Free speech applies to the states. Incorporation begins |
| 1961 | *Mapp* | The exclusionary rule applies to the states |
| **1962** | ***Engel*** | No school-sponsored prayer |
| **1963** | ***Gideon*** | A lawyer in state felony trials |
| 1965 | *Griswold* | Right to privacy |
| 1966 | *Miranda* | Warnings before questioning |
| **1969** | ***Tinker*** | Student symbolic speech |
| **1971** | ***New York Times*** | Heavy presumption against prior restraint |
| **1972** | ***Yoder*** | Free exercise outweighs school attendance law |

Required cases are in bold. Look at how many of these decisions came between 1961 and 1972.
      `
    },
    {
      id: 'govcivil7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the argument to the required case. The arguments are paraphrased.**`,
      exercise: {
        dropdowns: [
          {
            label: '"In ordinary times this leaflet would be protected, but during a war it is dangerous": ___',
            options: ['Schenck v. US (1919)', 'New York Times v. US (1971)', 'Tinker v. Des Moines (1969)', 'Engel v. Vitale (1962)']
          },
          {
            label: '"The government cannot stop the story in advance just by saying the words national security": ___',
            options: ['Schenck v. US (1919)', 'New York Times v. US (1971)', 'Tinker v. Des Moines (1969)', 'Engel v. Vitale (1962)']
          },
          {
            label: '"Nobody\'s lessons were interrupted, so the school had no reason to punish her": ___',
            options: ['Schenck v. US (1919)', 'New York Times v. US (1971)', 'Tinker v. Des Moines (1969)', 'Engel v. Vitale (1962)']
          }
        ],
        correctAnswers: ['Schenck v. US (1919)', 'New York Times v. US (1971)', 'Tinker v. Des Moines (1969)'],
        hint1: 'The test was clear and present danger.',
        hint2: 'The case was about prior restraint.',
        hint3: 'The test was serious disruption of school.',
        explanation: 'Schenck allowed limits on dangerous speech, New York Times protected the press from being blocked in advance, and Tinker protected student expression that does not disrupt school. Engel is about school prayer.'
      }
    },
    {
      id: 'govcivil7-content-2',
      type: 'text' as const,
      content: `
## Timeline, Part 2: New Directions

| Year | Event | Effect |
|---|---|---|
| 1973 | *Roe v. Wade* | Right to abortion, until 2022 |
| 1993 | Religious Freedom Restoration Act | Congress strengthens religious exemptions |
| 2001 | USA PATRIOT Act | Wider surveillance after September 11 |
| 2008 | *Heller* | An individual right to keep a handgun at home |
| **2010** | ***McDonald*** | The 2nd Amendment applies to the states |
| **2010** | ***Citizens United*** | Independent political spending by corporations and unions is protected speech |
| 2014 | *Riley* | Warrant needed to search a phone |
| 2015 | USA Freedom Act | Ends bulk collection of phone metadata |
| 2015 | *Obergefell* | Right to same-sex marriage |
| 2022 | *Bruen* | Right to carry a handgun in public |
| 2022 | *Dobbs* | Overrules *Roe* |

**Two patterns to notice**

- **Crisis and correction.** Security powers expanded in 2001 and were cut back in 2015.
- **New majorities.** Gun rights grew and abortion rights ended as the Court's membership changed.
      `
    },
    {
      id: 'govcivil7-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: 'A state bans handguns in the home, and a court says the Bill of Rights applies to states here too. Which required case from 2010 does the court cite?',
            answer: 'McDonald v. Chicago',
            acceptableAnswers: ['mcdonald v. chicago', 'mcdonald v chicago', 'mcdonald'],
            hint: 'The other party in the case was the city of Chicago.'
          },
          {
            prompt: "In 2013 Edward Snowden revealed that the government was collecting phone records in bulk. Which amendment, about searches and seizures, do critics say this kind of program violates? (number)",
            answer: "4th",
            acceptableAnswers: ["4th", "4", "fourth", "Fourth", "4th Amendment", "Fourth Amendment", "the 4th Amendment", "the Fourth Amendment"],
            hint: "It is the amendment that usually requires police to get a warrant."
          }
        ]
      }
    },
    {
      id: 'govcivil7-content-3',
      type: 'text' as const,
      content: `
## Holdings, Fast

These seven civil liberties cases are half of the 14 required cases. Read the question, say the answer out loud, and then check it.

| Question | Answer |
|---|---|
| May government limit speech that creates a clear and present danger? | Yes: *Schenck* |
| May a public school sponsor a voluntary prayer? | No: *Engel* |
| Must states provide lawyers to poor felony defendants? | Yes: *Gideon* |
| May a school punish a silent protest that disrupts nothing? | No: *Tinker* |
| May government stop a newspaper from publishing secret documents? | Almost never: *New York Times* |
| May a state force Amish children into high school? | No: *Yoder* |
| Does the 2nd Amendment limit cities and states? | Yes: *McDonald* |

**How the clause groups them**

- **Speech and press:** *Schenck*, *Tinker*, *New York Times*
- **Religion:** *Engel* (establishment), *Yoder* (free exercise)
- **Incorporation:** *Gideon* (6th Amendment), *McDonald* (2nd Amendment)
      `
    },
    {
      id: 'govcivil7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: two cases about guns**`,
      exercise: {
        questions: [
          {
            question: 'United States v. Lopez (1995) and McDonald v. Chicago (2010) both involved guns. Why would it be a mistake to treat them as the same kind of case?',
            options: [
              "Lopez was about the limits of Congress's power, and McDonald was about an individual right",
              "Lopez was about an individual right, and McDonald was about the limits of Congress's power",
              'Lopez was about guns in private homes, and McDonald was about guns carried near schools',
              'Lopez was about a state gun law, and McDonald was about a federal law that applied to all cities'
            ],
            correctAnswer: 0,
            explanation: 'In Lopez the Court asked whether the Commerce Clause let Congress ban guns near schools, and it said no. In McDonald the Court asked whether the 2nd Amendment limits cities and states, and it said yes. One is a federalism case, and the other is a civil liberties case.'
          }
        ]
      }
    },
    {
      id: 'govcivil7-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: apply a required case**`,
      exercise: {
        questions: [
          {
            question: 'A state passes a law requiring students to recite a prayer each morning. The prayer names no religion. What is the most likely result in court, and why?',
            options: [
              'Struck down, because Engel bars government-sponsored prayer even when it is voluntary',
              'Upheld, because Yoder protects religious practice in and around public schools',
              'Upheld, because Tinker protects religious expression as a kind of symbolic speech',
              'Struck down, because Gideon requires the state to treat all students fairly'
            ],
            correctAnswer: 0,
            explanation: 'In Engel a voluntary prayer was unconstitutional, so a required one is an easier case. Yoder protected families from a state law and did not let a state lead prayer. Tinker protects what students choose to say, not what a state makes them say. Gideon is about lawyers.'
          }
        ]
      }
    },
    {
      id: 'govcivil7-content-4',
      type: 'text' as const,
      content: `
## Key Terms: Expression and Religion

| Term | Meaning |
|---|---|
| **Civil liberties** | Freedoms the government may not take away |
| **Establishment Clause** | Government may not sponsor religion |
| **Free Exercise Clause** | Government may not prohibit religious practice |
| **Symbolic speech** | Communicating an idea through action, such as wearing an armband |
| **Clear and present danger** | The test from *Schenck*, later made stricter |
| **Prior restraint** | Blocking publication in advance |
| **Time, place and manner rules** | Limits on how and when people speak that do not depend on the message |
| **Defamation** | False statements that harm a reputation: libel (written) or slander (spoken) |
      `
    },
    {
      id: 'govcivil7-content-5',
      type: 'text' as const,
      content: `
## Key Terms: Due Process and Rights of the Accused

| Term | Meaning |
|---|---|
| **Selective incorporation** | Applying the Bill of Rights to the states one right at a time through the 14th Amendment |
| **Procedural due process** | Government must use fair methods |
| **Substantive due process** | Some liberties are protected no matter what methods are used |
| **Exclusionary rule** | Illegally seized evidence may not be used at trial |
| **Miranda rule** | Police must explain rights before questioning someone in custody |
| **Public safety exception** | Allows urgent questions before the Miranda warning |
| **Metadata** | Information about a communication, such as the time and the number called |
| ***Stare decisis*** | Following earlier decisions |
| **Unenumerated rights** | Rights that are not listed, such as privacy. The 9th Amendment supports the idea |
      `
    },
    {
      id: 'govcivil7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: sorting cases**`,
      exercise: {
        questions: [
          {
            question: "A comparison question describes a city that cut off a protest march because of the marchers' political message. Which group of required cases should you think of first?",
            options: [
              'Schenck, Tinker and New York Times, because they are about expression',
              'Engel, Yoder and Gideon, because they are about limits on public schools',
              'Marbury, McCulloch and Lopez, because they are about national power',
              'Brown, Baker and Shaw, because they are about equal protection'
            ],
            correctAnswer: 0,
            explanation: 'The city stopped people from expressing a message, so start with the cases on speech and press. Only two of Engel, Yoder and Gideon involve schools, and none is about expression. Marbury, McCulloch and Lopez are about the powers of government, and Brown, Baker and Shaw rest on equal protection.'
          }
        ]
      }
    },
    {
      id: 'govcivil7-content-6',
      type: 'text' as const,
      content: `
## How to Answer Each Question Type

**Supreme Court comparison.** You get a summary of a case you do not know. (A) Name the clause that both cases share. (B) Explain how the facts led to a similar or different holding. Use the word *because* and one fact from each case. (C) Explain how the ruling relates to a wider idea or political behavior.

**Concept application.** You get a news-style scenario. Use the correct term, and connect it to details in the scenario.

**Quantitative analysis.** You get a graph or table. Read the title and labels first. Give a specific number when you are asked to describe data.

**Argument essay.** Make a claim, support it with two pieces of evidence (one from a listed document), explain your reasoning, and rebut an opposing view.

**A common mistake in comparison questions:** writing everything you know about the required case. Use only the facts that help the comparison.

> 🔑 Key takeaway: Clause, test, case. If you can say all three for a new situation, you can answer almost any civil liberties question.
      `
    },
    {
      id: 'govcivil7-input-2',
      type: 'input-boxes' as const,
      content: `**Know the list**`,
      exercise: {
        questions: [
          {
            prompt: 'Seven of the required cases deal mainly with civil liberties. How many Supreme Court cases are on the whole AP required list?',
            answer: '14',
            acceptableAnswers: ['14', 'fourteen'],
            hint: 'The other seven include Marbury, McCulloch, Brown, Baker, Shaw, Lopez and Citizens United.'
          }
        ]
      }
    },
    {
      id: 'govcivil7-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: gun rights essay**`,
      exercise: {
        questions: [
          {
            question: 'Prompt: "Develop an argument that explains whether the Supreme Court has struck the right balance between gun rights and public safety." Which answer uses evidence accurately?',
            options: [
              'The Court has favored gun rights, since McDonald limits how far cities and states can go in banning handguns',
              'The Court has favored public safety, since McDonald and Heller let cities ban handguns in private homes',
              'The Court has not taken a side, since it has never decided a case about the meaning of the 2nd Amendment',
              'The Court has favored gun rights, since Lopez held that the 2nd Amendment applies to public schools'
            ],
            correctAnswer: 0,
            explanation: "McDonald applied the 2nd Amendment to the states and struck down Chicago's handgun ban, so it is accurate evidence that the Court has favored gun rights. Heller and McDonald both ruled against handgun bans, so the Court has decided major 2nd Amendment cases. Lopez was about the Commerce Clause."
          }
        ]
      }
    }
  ]
}
