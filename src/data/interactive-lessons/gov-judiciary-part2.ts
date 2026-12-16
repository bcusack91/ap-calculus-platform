export const govJudiciaryPart2Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic2-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 2 of 7: Key Processes**

---

| Section |
|---|
| How the Court chooses and decides cases |
| The types of opinions |
| When precedent changes |
| How justices are chosen |

> 🔑 Key idea: The Supreme Court picks its own cases, explains its decisions in written opinions, and usually follows its earlier rulings. Who sits on the Court depends on presidents and senators.
      `
    },
    {
      id: 'govjudic2-content',
      type: 'text' as const,
      content: `
## How the Court Chooses Cases

Thousands of people ask the Supreme Court for review each year, and it hears only about 60 to 70 cases. The request is called a **petition for a writ of certiorari**, or "cert." Nine justices consider the petitions. If at least four vote to hear a case, the Court takes it. This custom is the **Rule of Four**.

If the Court turns a case down, the lower court's decision stands. That does *not* mean the justices agreed with the lower court. They only declined to decide.

## How the Court Decides

1. **Written arguments.** Each side files a brief. Interest groups and others who are not part of the case may file an ***amicus curiae*** ("friend of the court") brief to add information or urge a result.
2. **Oral argument.** Lawyers for each side usually get about 30 minutes and answer the justices' questions.
3. **Conference.** The justices meet privately and vote.
4. **Opinions.** A justice in the majority writes an explanation of the ruling.

## The Types of Opinions

| Opinion | Who writes it | Effect |
|---|---|---|
| **Majority** | A justice speaking for more than half of the Court | Sets precedent that lower courts must follow |
| **Concurring** | A justice who agrees with the result but has different or additional reasons | No binding effect |
| **Dissenting** | A justice who disagrees with the result | No binding effect, but it may persuade a later Court |

In *Plessy v. Ferguson* (1896), Justice John Marshall Harlan dissented from "separate but equal." Fifty-eight years later, in *Brown v. Board of Education*, the Court rejected that doctrine.
      `
    },
    {
      id: 'govjudic2-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: The Process**`,
      exercise: {
        questions: [
          {
            prompt: "A civil rights group that is not a party to a case files a brief to share its research with the justices. This is an ___ brief.",
            answer: "amicus curiae",
            acceptableAnswers: ["amicus curiae", "amicus", "amicus brief", "amicus curiae brief"],
            hint: "The Latin means \"friend of the court.\""
          },
          {
            prompt: "At least how many of the nine justices must vote to hear a case?",
            answer: "4",
            acceptableAnswers: ["4", "four", "Four"],
            hint: "It is fewer than a majority."
          },
          {
            prompt: "A justice believes the Court reached the wrong result and explains why. She writes a ___ opinion.",
            answer: "dissenting",
            acceptableAnswers: ["dissenting", "dissent", "dissenting opinion", "a dissent"],
            hint: "It comes from the verb meaning \"to disagree.\""
          }
        ]
      }
    },
    {
      id: 'govjudic2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each justice to the type of opinion.**`,
      exercise: {
        dropdowns: [
          {
            label: "Justice A agrees that the law is unconstitutional but would rely on a different amendment: ___.",
            options: ["majority", "concurring", "dissenting"]
          },
          {
            label: "Justice B thinks the law is valid, but the Court strikes it down: ___.",
            options: ["majority", "concurring", "dissenting"]
          },
          {
            label: "Justice C writes for six justices and explains the Court's ruling: ___.",
            options: ["majority", "concurring", "dissenting"]
          }
        ],
        correctAnswers: ["concurring", "dissenting", "majority"],
        hint1: "The justice likes the result but not the reasoning.",
        hint2: "The justice is on the losing side.",
        hint3: "This opinion becomes precedent.",
        explanation: "A concurring justice agrees with the result for different or additional reasons. A dissenting justice disagrees with the result. The majority opinion speaks for more than half of the Court and is the one that lower courts must follow."
      }
    },
    {
      id: 'govjudic2-content-2',
      type: 'text' as const,
      content: `
## When Precedent Changes

The Court usually follows **stare decisis**, because people need to know what the law is. But precedent is not permanent.

The membership of the Court changes as presidents make appointments. A new majority may see an old case differently. Between 2017 and 2020, President Trump appointed three justices, creating a 6 to 3 conservative majority. In 2022, in ***Dobbs v. Jackson Women's Health Organization***, the Court overruled *Roe v. Wade* (1973) and held that the Constitution does not give a right to abortion.

People disagree about such moments. Critics call the overturning of a long-standing precedent judicial activism. Supporters say that a wrong decision should not stand just because it is old.

## How Justices Are Chosen

1. A seat opens because a justice dies or retires.
2. The President **nominates** a replacement, usually someone with a similar outlook.
3. The Senate Judiciary Committee holds hearings.
4. The full Senate votes. A simple majority **confirms**.

That last step has grown more partisan. Senators once used the filibuster, which takes 60 votes to end, as a threat against nominees. The Senate ended the filibuster for Supreme Court nominees in 2017. A president whose party controls the Senate can now fill a seat without any votes from the other party.

Because justices serve for life, they can decide cases independently of current public opinion. That is also why each appointment matters so much.
      `
    },
    {
      id: 'govjudic2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Precedent and Review** 🎯`,
      exercise: {
        questions: [
          {
            question: "The Supreme Court declines to hear an appeal from a court of appeals in California. A newspaper reports, \"Supreme Court agrees with California ruling.\" What is wrong with the headline?",
            options: [
              "The Court only declined review, so the ruling stands but the justices did not approve it",
              "The Court must hear every appeal, so the newspaper has reported something impossible",
              "The Court reversed the ruling by declining it, so the newspaper has the result backward",
              "The Court sent the case to Congress, so lawmakers will now decide whether the ruling stands"
            ],
            correctAnswer: 0,
            explanation: "Denying certiorari leaves the lower court's decision in place and says nothing about whether it is right. The Court chooses its own cases and turns down nearly all of them. Declining a case does not reverse it or send it to Congress."
          },
          {
            question: "In 2022, *Dobbs* overruled a precedent that had stood for almost 50 years. Which explanation best connects the change to the political system?",
            options: [
              "New appointments changed the Court's ideological balance, and the new majority rejected the precedent",
              "Congress passed a law that ordered the Court to overrule the precedent by a certain date",
              "The doctrine of stare decisis requires the Court to reject any precedent after 50 years",
              "The Senate removed the justices who supported the precedent and chose their replacements"
            ],
            correctAnswer: 0,
            explanation: "Three appointments between 2017 and 2020 produced a 6 to 3 conservative majority that viewed the earlier case as wrongly decided. Congress cannot order the Court to change its reading of the Constitution. Stare decisis favors keeping precedent and sets no time limit. Presidents, not senators, choose nominees, and no justice was removed."
          }
        ]
      }
    },
    {
      id: 'govjudic2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Judges and Politics**`,
      exercise: {
        questions: [
          {
            question: "The same party controls the White House and has 51 Senate seats. A Supreme Court seat opens. Which outcome is most likely under current Senate rules?",
            options: [
              "The nominee can be confirmed even if every senator from the other party votes no",
              "The nominee needs 60 votes, so the President must win over several opposing senators",
              "The nominee needs two-thirds of the Senate, because justices are appointed for life",
              "The nominee must be approved by both houses, so the President also needs the House"
            ],
            correctAnswer: 0,
            explanation: "A simple majority confirms, and since 2017 a minority of senators can no longer block a Supreme Court nominee with a filibuster. Two-thirds is needed for treaties and for removing an impeached official, not for confirming judges. The House plays no part in confirmations."
          },
          {
            question: "In 1954 the Supreme Court ruled unanimously that school segregation was unconstitutional, a decision many voters and officials hated. Which feature of the judiciary best explains why the justices could make it?",
            options: [
              "Life tenure, because justices do not have to win reelection or reappointment",
              "Senate confirmation, because justices must follow the wishes of the Senate majority",
              "Original jurisdiction, because the Court heard the case before any lower court did",
              "Judicial restraint, because justices must defer to the choices of state officials"
            ],
            correctAnswer: 0,
            explanation: "Life tenure lets justices make unpopular decisions. Confirmation happens once and does not control later votes. Brown reached the Court on appeal. Restraint would have pointed toward leaving the segregation laws in place."
          }
        ]
      }
    }
  ]
}
