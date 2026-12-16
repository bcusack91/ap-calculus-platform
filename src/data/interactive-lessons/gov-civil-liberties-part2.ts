export const govCivilLibertiesPart2Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil2-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 2 of 7: Key Processes**

---

| In this part |
|---|
| Two clauses about religion |
| When speech can be limited |
| Guns and public safety |
| Searches, privacy and due process |

> 🔑 Key idea: The Constitution uses broad words such as "free exercise" and "unreasonable." The Court turns them into tests it can apply. Learn the test for each kind of case, and you can work out situations you have never seen.
      `
    },
    {
      id: 'govcivil2-content',
      type: 'text' as const,
      content: `
## Religion: Two Clauses

The 1st Amendment protects religion in two ways, and they can pull against each other.

- The **Establishment Clause** stops government from sponsoring religion. In ***Engel v. Vitale* (1962, required)**, New York had written a short prayer for public schools. Students could stay silent, and the prayer named no particular religion. The Court still struck it down. Writing official prayers is not the government's job.
- The **Free Exercise Clause** protects people who practice their religion. In ***Wisconsin v. Yoder* (1972, required)**, Amish parents refused to send their children to school after eighth grade, because high school conflicted with their way of life. The Court sided with the parents. The state's interest in one or two more years of school did not outweigh their religious freedom.

**The tension:** a school that leads prayer violates the first clause. A school that punishes a student for praying quietly on her own may violate the second.

## Speech: Where Is the Line?

***Schenck v. United States* (1919, required).** During World War I, Charles Schenck mailed leaflets urging men to resist the draft. The Court upheld his conviction. Speech that creates a **"clear and present danger"** may be limited, it said, and the danger depends on the circumstances.

**A stricter rule.** In *Brandenburg v. Ohio* (1969) the Court narrowed this idea. Government may punish a call for illegal action only if it is meant to cause **immediate** lawless action and is likely to do so.

***Tinker v. Des Moines* (1969, required).** Students wore black armbands to protest the Vietnam War and were suspended. The Court called the armbands **symbolic speech**, which means communicating an idea without words. Students do not "shed their constitutional rights to freedom of speech or expression at the schoolhouse gate." A school may step in only if the expression would seriously disrupt school.
      `
    },
    {
      id: 'govcivil2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which required case fits best?**`,
      exercise: {
        dropdowns: [
          {
            label: 'In wartime a speaker urges soldiers to refuse orders, and the government argues that the speech is dangerous: ___',
            options: ['*Schenck v. United States*', '*Tinker v. Des Moines*', '*Engel v. Vitale*', '*Wisconsin v. Yoder*']
          },
          {
            label: 'A student is sent home for wearing a shirt that protests a war, although no class was disrupted: ___',
            options: ['*Schenck v. United States*', '*Tinker v. Des Moines*', '*Engel v. Vitale*', '*Wisconsin v. Yoder*']
          },
          {
            label: 'A school principal writes a short prayer and reads it over the loudspeaker every morning: ___',
            options: ['*Schenck v. United States*', '*Tinker v. Des Moines*', '*Engel v. Vitale*', '*Wisconsin v. Yoder*']
          }
        ],
        correctAnswers: ['*Schenck v. United States*', '*Tinker v. Des Moines*', '*Engel v. Vitale*'],
        hint1: 'The test in this case was "clear and present danger."',
        hint2: 'Think of black armbands.',
        hint3: 'Think of the Establishment Clause.',
        explanation: 'Schenck covers dangerous speech in wartime, Tinker covers student expression, and Engel covers school-sponsored prayer. Yoder is about families whose religious practice conflicts with a school attendance law.'
      }
    },
    {
      id: 'govcivil2-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: religion and government**`,
      exercise: {
        questions: [
          {
            question: 'A state requires every child to attend school until age 18. A small religious community says that this conflicts with its faith and cites Wisconsin v. Yoder. Which question would a court following Yoder ask?',
            options: [
              "Does the state's interest in extra schooling outweigh the burden on religious practice?",
              'Did the state write an official prayer and ask students to recite it at school?',
              "Does the community's religion create a clear and present danger to public order?",
              "Did Congress approve the state's attendance law under the Commerce Clause?"
            ],
            correctAnswer: 0,
            explanation: "Yoder was a free exercise case. The Court weighed the state's interest in one or two more years of school against the harm to the families' religious life, and the families won. Official prayer is the issue in Engel, clear and present danger is a speech test from Schenck, and states do not need Congress to approve their school laws."
          }
        ]
      }
    },
    {
      id: 'govcivil2-content-2',
      type: 'text' as const,
      content: `
## Guns

In *District of Columbia v. Heller* (2008) the Court said that the 2nd Amendment protects an individual's right to keep a handgun at home for self-defense. ***McDonald v. Chicago* (2010, required)** applied that right to states and cities through the 14th Amendment. The debate continues over which regulations are still allowed.

## Searches and Evidence

The 4th Amendment bans "unreasonable searches and seizures." Police usually need a **warrant** from a judge, based on **probable cause**.

Under the **exclusionary rule**, evidence that police seize illegally cannot be used against that person in a criminal trial. The Court applied this rule to the states in *Mapp v. Ohio* (1961). Police also generally need a warrant to search a cell phone (*Riley v. California*, 2014).

## Cruel and Unusual Punishment

The 8th Amendment is the center of debates about the death penalty. The Court has allowed executions under careful procedures, but not for crimes committed by people under 18.

## Privacy

The Constitution never uses the word *privacy*. The Court has found this right through **substantive due process**, the idea that some liberties are so basic that government may not take them away, whatever procedure it uses.

| Case | Ruling |
|---|---|
| *Griswold v. Connecticut* (1965) | A state may not ban contraceptives for married couples. There is a right to privacy |
| *Roe v. Wade* (1973) | Privacy includes a right to abortion |
| *Dobbs v. Jackson* (2022) | Overruled *Roe*. The Constitution does not protect a right to abortion, so legislatures decide |

These three are named in the AP course but are not on the list of required cases.

> 🔑 Key takeaway: For any situation, name the clause, then the test, then the result.
      `
    },
    {
      id: 'govcivil2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: speech and guns**`,
      exercise: {
        questions: [
          {
            question: 'At a rally a speaker says, "Someday we should tear this government down." No one does anything. Under the rule from Brandenburg v. Ohio (1969), can the speaker be punished?',
            options: [
              'No, because the speech was not meant to cause immediate lawless action and was not likely to',
              'Yes, because any speech that criticizes the government creates a clear and present danger',
              'Yes, because the 1st Amendment protects written words but not words spoken at a rally',
              'No, because the 1st Amendment protects all speech, including a direct order to attack'
            ],
            correctAnswer: 0,
            explanation: 'Brandenburg narrowed the older test from Schenck. Talk about "someday" is not a call for immediate illegal action, and nobody was likely to act on it. Criticism of government is protected, and so is spoken speech, but speech meant to spark immediate violence and likely to do so can still be punished.'
          },
          {
            question: 'A city bans all handguns, even in private homes. Residents sue under the 2nd Amendment, and the city says the amendment limits only the national government. What does McDonald v. Chicago say?',
            options: [
              'The city is wrong, because the 14th Amendment applies the 2nd Amendment to cities and states',
              'The city is right, because the Bill of Rights has never been applied to local governments',
              'The city is wrong, because the Commerce Clause lets Congress set gun rules for every city',
              'The city is right, because the 2nd Amendment protects state militias and not individuals'
            ],
            correctAnswer: 0,
            explanation: "McDonald is an example of selective incorporation. The Court struck down Chicago's handgun ban because the right to keep arms for self-defense applies to state and local governments. Heller had already rejected the idea that the amendment protects only militias. The Commerce Clause was the issue in Lopez."
          }
        ]
      }
    },
    {
      id: 'govcivil2-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "For almost 50 years states could not ban abortion early in pregnancy. In 2022 the Court held that the Constitution does not protect a right to abortion. Name the case.",
            answer: "Dobbs v. Jackson Women's Health Organization",
            acceptableAnswers: ["Dobbs", "Dobbs v. Jackson", "Dobbs v Jackson", "Dobbs vs. Jackson", "Dobbs vs Jackson", "Dobbs v. Jackson Women's Health Organization", "Dobbs v Jackson Women's Health Organization"],
            hint: "The first name belongs to Mississippi's health officer."
          },
          {
            prompt: 'Police break into a garage without a warrant and find stolen goods. The judge says the goods cannot be used as evidence at trial. What is this rule called? (two words)',
            answer: 'exclusionary rule',
            acceptableAnswers: ['exclusionary rule', 'exclusionary', 'the exclusionary rule'],
            hint: 'The rule keeps evidence out, or "excludes" it.'
          },
          {
            prompt: 'Lawyers argue that a method of execution causes needless pain. Which amendment, by number, are they using?',
            answer: '8',
            acceptableAnswers: ['8', '8th', 'eighth', 'eight'],
            hint: 'It bans "cruel and unusual punishments."'
          }
        ]
      }
    },
    {
      id: 'govcivil2-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: the right to privacy**`,
      exercise: {
        questions: [
          {
            question: 'A student writes: "Griswold, Roe and Dobbs show that the Court can both expand and shrink a right that is not written in the Constitution." Which explanation supports the student?',
            options: [
              'Griswold recognized privacy, Roe extended it to abortion, and Dobbs took that extension back',
              'Griswold rejected privacy, Roe recognized it for married couples, and Dobbs extended it to all',
              'Griswold based privacy on the Commerce Clause, Roe moved it to the 10th Amendment, and Dobbs kept it',
              'Griswold, Roe and Dobbs each extended privacy to a new group of people that had been left out'
            ],
            correctAnswer: 0,
            explanation: 'Griswold (1965) found a right to privacy that protected contraceptive use, Roe (1973) applied it to abortion, and Dobbs (2022) overruled Roe and left abortion to legislatures. The cases rest on the Due Process Clause of the 14th Amendment. Which actions the right to privacy protects is still debated.'
          }
        ]
      }
    }
  ]
}
