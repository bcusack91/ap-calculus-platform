export const govJudiciaryPart6Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic6-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 6 of 7: Problem-Solving Workshop**

---

| Section |
|---|
| Four steps for any Supreme Court case |
| Worked example: *Dobbs* |
| Worked example: a SCOTUS comparison |
| Writing an argument about the Court |

> 🔑 Key idea: The SCOTUS Comparison question gives you a case you have not studied and asks you to connect it to one you have. A steady set of steps makes that much easier.
      `
    },
    {
      id: 'govjudic6-content',
      type: 'text' as const,
      content: `
## Four Steps for Any Supreme Court Case

1. **Provision.** Which part of the Constitution or which law is at issue?
2. **Precedent.** What earlier cases matter? Does the Court follow them or reject them?
3. **Holding and reasoning.** What did the Court decide, and why?
4. **Impact.** What happened next? Who gained power, and how did other branches or states respond?

Try it on a required case, *Gideon v. Wainwright*.

| Step | *Gideon v. Wainwright* (1963) |
|---|---|
| **Provision** | The Sixth Amendment right to a lawyer, applied to the states through the Fourteenth Amendment |
| **Precedent** | The Court overruled a 1942 case that had let states deny lawyers to many poor defendants |
| **Holding and reasoning** | States must provide a lawyer to felony defendants who cannot afford one, because a trial without one is not fair |
| **Impact** | States created or expanded public defender systems |
      `
    },
    {
      id: 'govjudic6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each fact about Gideon to its step.**`,
      exercise: {
        dropdowns: [
          {
            label: "States set up public defender offices: ___.",
            options: ["provision", "precedent", "holding and reasoning", "impact"]
          },
          {
            label: "The case turned on the Sixth and Fourteenth Amendments: ___.",
            options: ["provision", "precedent", "holding and reasoning", "impact"]
          },
          {
            label: "A trial without a lawyer is not fair, so the state must provide one: ___.",
            options: ["provision", "precedent", "holding and reasoning", "impact"]
          }
        ],
        correctAnswers: ["impact", "provision", "holding and reasoning"],
        hint1: "This happened after the ruling.",
        hint2: "Which step asks about parts of the Constitution?",
        hint3: "This is what the Court decided and why.",
        explanation: "The public defender offices came after the decision, so they are its impact. The amendments are the provisions at issue. The statement about fair trials is the Court's holding together with its reason. The precedent was the 1942 case the Court overruled."
      }
    },
    {
      id: 'govjudic6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: *Dobbs v. Jackson Women's Health Organization* (2022)

**Provision.** The Fourteenth Amendment says that no state may deprive a person of "liberty" without due process of law. Does "liberty" include a right to abortion?

**Precedent.** *Roe v. Wade* (1973) said yes, and a 1992 case kept the core of *Roe*.

**Holding and reasoning.** The Court upheld Mississippi's ban on most abortions after 15 weeks. It then went further and overruled *Roe*. The majority asked whether the right was "deeply rooted in this Nation's history and tradition" and concluded that it was not. It said that by the time the Fourteenth Amendment was adopted in 1868, most states treated abortion as a crime. The dissenters answered that the majority was taking away a right that people had relied on for almost 50 years.

**Impact.** The issue returned to elected officials. As of early 2026, 13 states banned nearly all abortions, and others had passed laws or amendments to protect access. Voters have decided the question directly in several states.

**Activism or restraint?** You can argue either side, which makes this a good essay case. Overturning a long-standing precedent looks like activism. Sending a question back to legislatures looks like restraint.
      `
    },
    {
      id: 'govjudic6-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Dobbs**`,
      exercise: {
        questions: [
          {
            prompt: "The majority in Dobbs asked whether the right was \"deeply rooted in this Nation's history and ___.\"",
            answer: "tradition",
            acceptableAnswers: ["tradition", "Tradition", "traditions"],
            hint: "It means customs passed down over time."
          },
          {
            prompt: "A supporter of Dobbs says that the Court properly left the question to elected lawmakers. The supporter is describing the ruling as judicial ___.",
            answer: "restraint",
            acceptableAnswers: ["restraint", "judicial restraint", "Judicial Restraint", "Restraint"],
            hint: "It is the opposite of activism."
          }
        ]
      }
    },
    {
      id: 'govjudic6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Dobbs** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which summary of *Dobbs v. Jackson Women's Health Organization* (2022) is accurate?",
            options: [
              "Under the 14th Amendment, the majority found abortion not deeply rooted in history and tradition and overruled earlier precedents",
              "Under the 9th Amendment, the majority found abortion a right reserved to the people and reaffirmed earlier precedents",
              "Under the Commerce Clause, the majority found abortion regulation a federal power and imposed a national ban",
              "Under the 1st Amendment, the majority found abortion protected as religious liberty and struck state limits"
            ],
            correctAnswer: 0,
            explanation: "The case was about the word \"liberty\" in the Fourteenth Amendment's Due Process Clause. The majority found no deep historical roots for an abortion right and overruled its earlier cases. The decision did not impose a national ban and did not rest on the Ninth Amendment, the Commerce Clause or religious liberty."
          }
        ]
      }
    },
    {
      id: 'govjudic6-content-3',
      type: 'text' as const,
      content: `
## Worked Example: A SCOTUS Comparison

**The new case (summary as the exam would give it).** In *Betts v. Brady* (1942), a Maryland man charged with robbery asked for a lawyer because he could not afford one. The state refused. The Supreme Court ruled for the state, saying that the Fourteenth Amendment did not require states to provide a lawyer in every criminal case.

**(A) Identify the constitutional right at issue in both *Betts* and *Gideon v. Wainwright*.**
The Sixth Amendment right to a lawyer.

**(B) Explain how the holdings differ.**
In *Betts* the Court said that states need not always provide a lawyer. In *Gideon* it said that they must provide one to felony defendants who cannot afford one, because a fair trial requires it.

**(C) Explain how *Gideon* illustrates selective incorporation.**
*Gideon* applied a protection in the Bill of Rights to the states through the Due Process Clause of the Fourteenth Amendment.

Notice that every answer uses facts from both cases when the question asks for a comparison. Describing only one case loses points.
      `
    },
    {
      id: 'govjudic6-check-compare',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Making a Comparison**`,
      exercise: {
        questions: [
          {
            question: "The exam describes a new case in which a city tried to stop a newspaper from printing leaked documents. You are asked how it is similar to a required case. Which answer is best?",
            options: [
              "As in New York Times Co. v. United States, officials tried to block publication in advance, which the First Amendment disfavors",
              "New York Times Co. v. United States was decided in 1971 and involved the Pentagon Papers, a secret history of the Vietnam War",
              "The city was wrong, because people have a right to know what their government is doing and newspapers are important to democracy",
              "Both this case and Schenck v. United States involved speech, and the Court has decided many cases about speech since 1919"
            ],
            correctAnswer: 0,
            explanation: "A comparison must connect a fact or principle found in both cases. The answer about blocking publication in advance does that with prior restraint, which means stopping publication before it happens. One of the others describes only the required case, one gives an opinion, and one offers a link so broad that it could fit hundreds of cases."
          }
        ]
      }
    },
    {
      id: 'govjudic6-content-4',
      type: 'text' as const,
      content: `
## Writing an Argument about the Court

**Practice prompt:** *Develop an argument about whether life tenure for Supreme Court justices strengthens or weakens American democracy.*

**Thesis (strengthens).** "Life tenure strengthens democracy because it lets justices protect rights that a majority would ignore."

**Document evidence.** In *Federalist No. 78*, Hamilton argued that judges need permanent tenure to guard the Constitution and the rights of individuals.

**Second piece of evidence.** In *Brown v. Board of Education*, the justices ended school segregation even though many voters opposed the decision. Elected judges in the South would have found that very hard.

**Reasoning.** Because justices do not face elections, they can follow the Constitution when it is unpopular.

**The other side.** *Brutus No. 1* warned that the federal courts would absorb the powers of the state courts, and critics today say that unelected judges have too much power. A reply: the other branches still hold real checks, including appointments, amendments and control over jurisdiction.
      `
    },
    {
      id: 'govjudic6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Precedent and the Constitution** 🎯`,
      exercise: {
        questions: [
          {
            question: "A student wants to argue that the Court may overrule an old precedent. Which use of *Federalist No. 78* supports this best?",
            options: [
              "Hamilton said judges must prefer the Constitution to conflicting acts, so a precedent that misreads it should yield",
              "Hamilton said judges must follow public opinion, so a precedent that polls badly should be dropped",
              "Hamilton said Congress should review court decisions, so lawmakers may cancel a precedent by vote",
              "Hamilton said that precedent ranks above the Constitution, so only a new amendment can change a past ruling"
            ],
            correctAnswer: 0,
            explanation: "Hamilton argued that the Constitution outranks ordinary acts. A student can extend that logic to rulings that misread it. Hamilton wanted judges to be independent of public opinion and of Congress. He also valued precedent, saying that judges should be \"bound down by strict rules and precedents,\" so the other side can quote him too."
          }
        ]
      }
    },
    {
      id: 'govjudic6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Documents**`,
      exercise: {
        questions: [
          {
            prompt: "Hamilton defended life tenure for judges in Federalist No. ___.",
            answer: "78",
            acceptableAnswers: ["78", "No. 78", "Federalist No. 78", "Federalist 78"],
            hint: "It is the only required Federalist paper about the courts."
          }
        ]
      }
    },
    {
      id: 'govjudic6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Argument Essay**`,
      exercise: {
        questions: [
          {
            question: "An essay claims that *Dobbs* was a legitimate use of judicial review. Which piece of evidence, with reasoning, supports that claim best?",
            options: [
              "Marbury made it the Court's duty to say what the law is, including when it corrects an error",
              "Dobbs was decided in 2022 after oral arguments were held in December of the year before",
              "Stare decisis requires the Court to keep every past ruling, and Dobbs changed a past ruling",
              "Opinion polls in 2022 showed that most adults disagreed with the decision to overrule Roe"
            ],
            correctAnswer: 0,
            explanation: "The Marbury statement gives a principle and explains how it applies. The dates are facts without reasoning. The statement about stare decisis is too absolute, and it argues against the claim. Poll results do not show whether a reading of the Constitution is legitimate."
          },
          {
            question: "Another essay claims that *Dobbs* was an improper break with precedent. Which argument is strongest?",
            options: [
              "People had relied on the precedent for decades, and sudden change can weaken trust in the Court",
              "The Court had no power to hear the case, because abortion is never a question for judges",
              "The decision was unanimous, which shows that the justices ignored the other point of view",
              "No court in the history of the country has ever overruled one of its earlier decisions"
            ],
            correctAnswer: 0,
            explanation: "Reliance and public trust are the main reasons for stare decisis, so this argument speaks directly to the claim. The Court did have jurisdiction, the vote was divided, and the Court has overruled itself before, as in Brown."
          }
        ]
      }
    }
  ]
}
