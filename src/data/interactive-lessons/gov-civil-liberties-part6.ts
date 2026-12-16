export const govCivilLibertiesPart6Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil6-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 6 of 7: Problem-Solving Workshop**

---

| In this part |
|---|
| Five steps for any civil liberties question |
| Worked example: an off-campus post |
| Worked example: Dobbs v. Jackson |
| Documents and a model essay |

> 🔑 Key idea: You will meet cases on the exam that you have never heard of. That is the point. The exam gives you the facts, and your job is to match them to a clause, a test and a required case.
      `
    },
    {
      id: 'govcivil6-content',
      type: 'text' as const,
      content: `
## Five Steps

| Step | Ask |
|---|---|
| 1. **Clause** | Which part of the Constitution is involved? If a state or city acted, has that right been incorporated? |
| 2. **Government action** | What did the *government* do? A public school, a police officer and a city council all count |
| 3. **Test** | What question does the Court ask in this kind of case? |
| 4. **Precedent** | Which required case is closest? How are the facts alike, and how are they different? |
| 5. **Interests** | What is the person's interest, and what is the government's? |

**The tests you need**

| Kind of case | Test |
|---|---|
| Speech that urges illegal action | Is it meant to cause immediate lawless action, and likely to? |
| Student speech | Would it seriously disrupt school? |
| Blocking the press in advance | Can the government overcome a heavy presumption against it? |
| School prayer | Is the government sponsoring it? |
| Religious exemption | Does the government's interest outweigh the burden on religion? |
| Evidence from a search | Was the search reasonable, and was there a warrant? |

**Worked example.** A student is dropped from the cheerleading team for a rude post made at home on a weekend. (1) The clause is freedom of speech. (2) A public school acted. (3) The test asks about serious disruption. (4) *Tinker* is the closest case. The armbands were worn in school, though, and this post was made off campus, where the school has less reason to step in. (5) The student wants freedom to speak, and the school wants order and respect. In 2021 the Court ruled for the student.
      `
    },
    {
      id: 'govcivil6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which step is it?**`,
      exercise: {
        dropdowns: [
          {
            label: '"The 8th Amendment ban on excessive fines applies to the states, so the driver can use it here": ___',
            options: ['Step 1: Clause', 'Step 3: Test', 'Step 4: Precedent', 'Step 5: Interests']
          },
          {
            label: '"The Court will ask whether the government was trying to block publication before it happened": ___',
            options: ['Step 1: Clause', 'Step 3: Test', 'Step 4: Precedent', 'Step 5: Interests']
          },
          {
            label: '"The city wants quiet streets, and the marchers want to be heard": ___',
            options: ['Step 1: Clause', 'Step 3: Test', 'Step 4: Precedent', 'Step 5: Interests']
          }
        ],
        correctAnswers: ['Step 1: Clause', 'Step 3: Test', 'Step 5: Interests'],
        hint1: 'It names the part of the Constitution and checks incorporation.',
        hint2: 'It names the question that the Court asks.',
        hint3: 'It describes what each side wants.',
        explanation: 'Step 1 names the clause, Step 3 names the question the Court asks, and Step 5 compares what each side wants. Step 4 would name a case such as Tinker and compare the facts.'
      }
    },
    {
      id: 'govcivil6-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: use the five steps**`,
      exercise: {
        questions: [
          {
            question: "A public school suspends a student for handing out flyers that criticize the school's dress code. Classes were not disrupted. Which analysis is best?",
            options: [
              'Tinker protects the student, because the flyers did not seriously disrupt the school',
              'Schenck protects the school, because any criticism creates a clear and present danger',
              'Engel protects the student, because the school may not sponsor a message of its own',
              'Yoder protects the school, because the state controls attendance and discipline'
            ],
            correctAnswer: 0,
            explanation: 'Handing out flyers is student expression, so Tinker is the closest case, and its test is serious disruption. There was none. Schenck was about dangerous speech in wartime, Engel was about school-sponsored prayer, and Yoder was about religious exemption from school attendance.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: *Dobbs v. Jackson Women's Health Organization* (2022)

1. **Clause.** The Due Process Clause of the 14th Amendment, which the Court had read to protect some unlisted liberties.
2. **Government action.** Mississippi banned most abortions after 15 weeks of pregnancy.
3. **Test.** Is this a liberty that is deeply rooted in the nation's history and traditions?
4. **Precedent.** *Griswold* (1965) recognized privacy. *Roe* (1973) applied it to abortion. The majority said that *Roe* was wrong from the start and overruled it. The dissenters said that people had relied on the right for almost 50 years and that nothing but the Court's membership had changed.
5. **Interests.** A woman's control over her own body and future, set against the state's interest in protecting fetal life. There is also a question about who decides: judges, or elected legislatures?

**Result.** No federal right to abortion. Each state sets its own rules.

**Use it on the exam** as an example of three ideas: substantive due process, the limits of *stare decisis*, and federalism.
      `
    },
    {
      id: 'govcivil6-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: apply a required case**`,
      exercise: {
        questions: [
          {
            question: 'A state writes a one-sentence prayer that mentions no specific religion. Teachers read it aloud each morning, and students may stay silent. Which result does Engel v. Vitale support?',
            options: [
              'The practice is unconstitutional, because the state is sponsoring a prayer',
              'The practice is constitutional, because students are free to stay silent',
              'The practice is constitutional, because the prayer favors no religion',
              'The practice is unconstitutional, because teachers have no speech rights'
            ],
            correctAnswer: 0,
            explanation: 'These are almost exactly the facts of Engel. The Court said that government may not write or sponsor official prayers, and that making a prayer voluntary or neutral among religions does not fix the problem. Teachers do have some speech rights, but here they are carrying out a state program.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-content-3',
      type: 'text' as const,
      content: `
## Documents You Can Use

| Document | Argument for a civil liberties essay |
|---|---|
| **Bill of Rights** | Some freedoms are beyond the reach of majorities |
| **14th Amendment** | States must respect liberty and due process too |
| ***Federalist No. 78*** | Independent judges are needed to guard "the Constitution and the rights of individuals" |
| ***Federalist No. 51*** | Dividing power protects people from government |
| ***Brutus No. 1*** | A strong, distant government threatens personal liberty |
| **Declaration of Independence** | Governments exist to protect rights that people already have |
| **"Letter from a Birmingham Jail"** | People may peacefully break unjust laws and accept the punishment in order to bring change |

**Choosing well.** Suppose the prompt asks whether courts should protect unpopular speakers. *Federalist No. 78* is a strong choice, because it explains why judges should not depend on public approval. Then add a required case, such as *Tinker*, as your second piece of evidence.
      `
    },
    {
      id: 'govcivil6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: press freedom**`,
      exercise: {
        questions: [
          {
            question: 'Work through the five steps for New York Times v. United States (1971). Which statement gets the clause, the test and the result right?',
            options: [
              'Press freedom, the presumption against prior restraint, and a win for the newspapers',
              'Press freedom, the clear and present danger test, and a win for the government',
              'Protection from searches, the exclusionary rule, and a win for the newspapers',
              'Free speech at school, the serious disruption test, and a win for the government'
            ],
            correctAnswer: 0,
            explanation: 'The government tried to stop the papers from printing the Pentagon Papers. The clause is freedom of the press, the test is the heavy presumption against prior restraint, and the government failed to meet its burden. Clear and present danger comes from Schenck, the exclusionary rule is about evidence, and the disruption test comes from Tinker.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-content-4',
      type: 'text' as const,
      content: `
## A Model Argument Essay

**Prompt.** Develop an argument that explains whether the Supreme Court should defer to the President and Congress when civil liberties conflict with national security. Use at least one of these documents: the Bill of Rights, *Federalist No. 78*, *Federalist No. 70*.

**Claim.** "The Court should not simply defer, because liberties are in the most danger when people are afraid."

**Evidence 1.** "In *Federalist No. 78*, Hamilton argues that judges serve for life so that they can protect individual rights, even against strong public feeling."

**Evidence 2.** "In *Korematsu v. United States* (1944) the Court accepted the government's claim of military need, and about 120,000 people of Japanese descent were held in camps."

**Reasoning.** "*Korematsu* shows what happens when courts do not ask hard questions in wartime. Judges who are protected by life tenure are the officials best able to ask them."

**Opposing view and rebuttal.** "*Federalist No. 70* says that the executive must act quickly to protect the country, and judges lack secret information. But a court can review an action without stopping a real emergency response, and it can require the government to show evidence."

> 🔑 Key takeaway: Five steps for a case, four parts for an essay: claim, evidence, reasoning, rebuttal.
      `
    },
    {
      id: 'govcivil6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: evidence for an essay**`,
      exercise: {
        questions: [
          {
            question: 'Which pair of sources best supports the claim that courts should protect civil liberties even during a national crisis?',
            options: [
              'Federalist No. 78 on independent judges, and Korematsu as a warning about deferring',
              'Federalist No. 70 on an energetic executive, and Korematsu as proof that deferring works',
              'Federalist No. 10 on factions, and Schenck as an example of the Court blocking Congress',
              'Brutus No. 1 on the need for a strong judiciary, and Schenck as a win for free speech'
            ],
            correctAnswer: 0,
            explanation: 'Federalist No. 78 explains why independent judges matter, and Korematsu shows the cost when judges give way. Federalist No. 70 supports a strong executive, which helps the other side. Schenck lost his case, so it is not an example of the Court protecting speech, and Brutus feared powerful federal courts.'
          }
        ]
      }
    },
    {
      id: 'govcivil6-input',
      type: 'input-boxes' as const,
      content: `**Essay essentials**`,
      exercise: {
        questions: [
          {
            prompt: 'A student writes one strong piece of evidence and moves on. At least how many specific, relevant pieces of evidence does the essay need to earn all three evidence points?',
            answer: '2',
            acceptableAnswers: ['2', 'two', '2 pieces', 'two pieces'],
            hint: 'One must come from a document listed in the prompt. Another may come from course knowledge.'
          },
          {
            prompt: 'You want a required document saying that independent judges with life tenure protect individual rights. Which Federalist Paper, by number?',
            answer: '78',
            acceptableAnswers: ['78', 'No. 78', 'no. 78', 'Federalist 78', 'federalist 78', 'Federalist No. 78'],
            hint: 'Hamilton wrote it about the judiciary.'
          },
          {
            prompt: 'A court must decide whether the 1st Amendment limits a private shopping mall. Step 2 asks whose action is being challenged. The 1st Amendment limits only action by the ___. (one word)',
            answer: 'government',
            acceptableAnswers: ['government', 'the government', 'Government', 'state', 'the state'],
            hint: 'A public school and a police officer are part of it. A private company is not.'
          }
        ]
      }
    }
  ]
}
