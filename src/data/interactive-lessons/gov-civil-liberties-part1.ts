export const govCivilLibertiesPart1Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil1-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 1 of 7: Core Concepts**

---

| In this part |
|---|
| Civil liberties and civil rights |
| What the Bill of Rights protects |
| How those protections came to apply to the states |

> 🔑 Key idea: Civil liberties are freedoms that the government may not take away. The Bill of Rights lists many of them. At first it limited only the national government. Today most of it limits your state, your city and your public school as well.
      `
    },
    {
      id: 'govcivil1-content',
      type: 'text' as const,
      content: `
## Liberties or Rights?

The two phrases sound alike, but the exam treats them differently.

| | Civil liberties | Civil rights |
|---|---|---|
| **Question** | Is the government interfering with my freedom? | Am I being treated unequally because of who I am? |
| **Main source** | The Bill of Rights | The 14th Amendment's Equal Protection Clause, plus laws such as the Civil Rights Act of 1964 |
| **Example** | Police search your phone without a warrant | A school refuses to admit students of one race |
| **Required case** | *Tinker v. Des Moines* (student speech) | *Brown v. Board of Education* (school segregation) |

**A quick test.** If everyone is being denied a freedom, think of civil liberties. If one group is being treated worse than another, think of civil rights.
      `
    },
    {
      id: 'govcivil1-content-2',
      type: 'text' as const,
      content: `
## What the Bill of Rights Protects

The first ten amendments were ratified in 1791. Learn the ones in bold first, because the exam uses them most.

| Amendment | Protects |
|---|---|
| **1st** | Religion, speech, press, assembly and petition |
| **2nd** | The right to keep and bear arms |
| 3rd | No soldiers housed in your home in peacetime |
| **4th** | No unreasonable searches or seizures |
| **5th** | No forced confession, no second trial for the same crime, **due process**, fair payment if the government takes property |
| **6th** | In criminal cases: a lawyer, a speedy and public trial, an impartial jury |
| 7th | A jury in many civil cases |
| **8th** | No cruel and unusual punishment, no excessive bail or fines |
| **9th** | People have other rights that are not listed |
| **10th** | Powers not given to the national government belong to the states or the people |

None of these protections is absolute. The Court constantly weighs a person's freedom against public order and safety.
      `
    },
    {
      id: 'govcivil1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which amendment protects them?**`,
      exercise: {
        dropdowns: [
          {
            label: 'Police enter an apartment without a warrant and go through every drawer: ___',
            options: ['1st Amendment', '4th Amendment', '6th Amendment', '8th Amendment']
          },
          {
            label: 'A man is put on trial for burglary without a lawyer because he cannot afford one: ___',
            options: ['1st Amendment', '4th Amendment', '6th Amendment', '8th Amendment']
          }
        ],
        correctAnswers: ['4th Amendment', '6th Amendment'],
        hint1: 'The key words are "unreasonable searches and seizures."',
        hint2: 'This amendment lists the rights of people accused of crimes.',
        explanation: 'The 4th Amendment covers searches, and the 6th covers the right to a lawyer and a fair trial. The 1st protects expression and religion, and the 8th limits punishments.'
      }
    },
    {
      id: 'govcivil1-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: liberties or rights?**`,
      exercise: {
        questions: [
          {
            question: 'Two students sue their public schools. One was suspended for wearing a political button. The other was kept out of a class because of her race. How should the two cases be classified?',
            options: [
              'The button case is about a civil liberty, and the class case is about a civil right',
              'The button case is about a civil right, and the class case is about a civil liberty',
              'Both cases are about civil liberties, because both involve actions by a public school',
              'Both cases are about civil rights, because both students were punished unfairly'
            ],
            correctAnswer: 0,
            explanation: 'Wearing a button is expression, so the question is whether the school violated freedom of speech, a civil liberty. Excluding someone because of race is unequal treatment, so the question is equal protection, a civil right. A public school is part of the government in both cases, but that does not decide which kind of claim it is.'
          }
        ]
      }
    },
    {
      id: 'govcivil1-content-3',
      type: 'text' as const,
      content: `
## Why a Bill of Rights?

Anti-Federalists warned that the new national government would threaten personal liberty and that the Constitution listed few protections. Federalists answered that a list was unnecessary and might suggest that unlisted rights did not exist. The promise of a Bill of Rights helped win ratification. The **9th Amendment** answers the Federalist worry: listing some rights does not mean there are no others.

## Selective Incorporation

The 1st Amendment begins, "Congress shall make no law." For many years the whole Bill of Rights limited only the national government. The Supreme Court said so in *Barron v. Baltimore* (1833).

The **14th Amendment** (1868) opened a new door. It says that no *state* may deprive a person of "life, liberty, or property, without due process of law." The Court decided that the word *liberty* includes many of the protections in the Bill of Rights, and it applied them to the states **one at a time**. This is **selective incorporation**.

| Right applied to the states | Case |
|---|---|
| Freedom of speech | *Gitlow v. New York* (1925) |
| Protection from illegally seized evidence | *Mapp v. Ohio* (1961) |
| Right to a lawyer in felony cases | ***Gideon v. Wainwright*** (1963, required) |
| Right to keep and bear arms | ***McDonald v. Chicago*** (2010, required) |

How does the Court choose? It asks whether a right is **fundamental** to American ideas of liberty and justice. Almost all of the Bill of Rights has now been applied to the states. A few parts have not, including the right to a grand jury and the right to a jury in civil cases.

> 🔑 Key takeaway: The Bill of Rights limits the nation directly. The 14th Amendment's Due Process Clause is what lets courts apply it to your state.
      `
    },
    {
      id: 'govcivil1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: incorporation**`,
      exercise: {
        questions: [
          {
            question: 'A state jails a newspaper editor for criticizing the governor. The 1st Amendment says only that "Congress" shall make no law limiting the press. Why can the editor still use it against the state?',
            options: [
              'The Court has applied freedom of the press to the states through the 14th Amendment',
              'The 1st Amendment was rewritten in 1868 to name the states as well as Congress',
              'The 10th Amendment requires every state to follow the whole Bill of Rights',
              'Congress passed a law that makes the 1st Amendment binding on state officials'
            ],
            correctAnswer: 0,
            explanation: 'This is selective incorporation. The 14th Amendment bars states from taking away liberty without due process, and the Court has ruled that freedom of the press is part of that liberty. The words of the 1st Amendment have never changed, the 10th Amendment reserves powers to the states, and no statute was needed.'
          },
          {
            question: 'Why did the Anti-Federalists insist on adding a Bill of Rights?',
            options: [
              'They feared that a strong national government would threaten personal liberty',
              'They wanted the national government to have more control over state courts',
              'They thought the Articles of Confederation already protected too many rights',
              'They wanted to give the Supreme Court the power of judicial review over states'
            ],
            correctAnswer: 0,
            explanation: 'Anti-Federalists worried about a large, distant government, and the original Constitution listed few individual protections. Agreeing to add a list helped win ratification. They did not want more national control, and judicial review came later, in Marbury v. Madison (1803).'
          }
        ]
      }
    },
    {
      id: 'govcivil1-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "Anti-Federalists feared that the new Constitution did not protect individual rights. In 1791 the states ratified ten amendments to answer them. What are these ten amendments called together?",
            answer: "Bill of Rights",
            acceptableAnswers: ["Bill of Rights", "the Bill of Rights"],
            hint: "The name uses the legal word for a formal list."
          },
          {
            prompt: 'A city tries to punish a speaker, and a court says the 1st Amendment applies to cities. Which amendment, by number, carries the 1st Amendment to state and local governments?',
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'fourteen'],
            hint: 'It was ratified in 1868 and says "No State shall."'
          },
          {
            prompt: "Chicago banned handguns, and a retired maintenance engineer named Otis sued. In 2010 the Supreme Court ruled that the 2nd Amendment applies to the states. Name the case.",
            answer: "McDonald v. Chicago",
            acceptableAnswers: ["McDonald v. Chicago", "McDonald", "McDonald v Chicago", "McDonald vs. Chicago", "McDonald vs Chicago", "McDonald v. City of Chicago", "McDonald v City of Chicago"],
            hint: "Cases are named for the people on each side. The city is on one side, and Otis's last name is on the other."
          }
        ]
      }
    },
    {
      id: 'govcivil1-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which amendment protects them?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A group gathers peacefully outside city hall to ask for lower bus fares: ___',
            options: ['1st Amendment', '4th Amendment', '6th Amendment', '8th Amendment']
          }
        ],
        correctAnswers: ['1st Amendment'],
        hint1: 'Assembly and petition are listed here, along with speech, press and religion.'
      }
    },
    {
      id: 'govcivil1-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: what has not been incorporated**`,
      exercise: {
        questions: [
          {
            question: 'In some states a prosecutor can charge a person with a felony without using a grand jury, even though the 5th Amendment requires one in federal cases. Why is this allowed?',
            options: [
              'The Court has not called grand juries fundamental, so that clause limits only federal cases',
              'The 14th Amendment lists grand juries as one of the rights that states may choose to ignore',
              'The states voted against that part of the 5th Amendment when the Bill of Rights was ratified',
              'The Supreme Court removed grand juries from the 5th Amendment in Gideon v. Wainwright'
            ],
            correctAnswer: 0,
            explanation: 'Incorporation is selective. The Court applies a protection to the states only if it finds the right fundamental, and it has never said that about grand juries. The 14th Amendment contains no list of exceptions, states ratified whole amendments instead of choosing parts, and the Court cannot remove words from the Constitution.'
          }
        ]
      }
    }
  ]
}
