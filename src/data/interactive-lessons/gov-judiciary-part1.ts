export const govJudiciaryPart1Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic1-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 1 of 7: Core Concepts**

---

| Section |
|---|
| What Article III says |
| The three levels of federal courts |
| *Marbury v. Madison* and judicial review |
| Federalist No. 78 |
| How judges read the Constitution |

> 🔑 Key idea: Federal courts have no army and no budget of their own. Their power is **judicial review**, the authority to declare that a law or an action violates the Constitution.
      `
    },
    {
      id: 'govjudic1-content',
      type: 'text' as const,
      content: `
## What Article III Says

Article III, which creates the judicial branch, is short. It does three important things.

- **It creates one Supreme Court** and lets Congress create the lower federal courts.
- **It protects judges.** They serve "during good Behaviour," which in practice means for life, and Congress may not cut their pay. A judge can rule against powerful people without losing the job.
- **It divides the Court's work.** In a few kinds of cases, such as a lawsuit between two states, the Supreme Court hears the case first. This is **original jurisdiction**. In all other cases it has **appellate jurisdiction**, which means that it reviews what a lower court decided. Nearly all of its cases are appeals.

## Three Levels of Federal Courts

| Level | What it does |
|---|---|
| **District courts** (94) | Hold trials, hear witnesses and decide the facts |
| **Courts of appeals** (13) | Review district court decisions for legal errors |
| **Supreme Court** (1) | Has the last word on the meaning of the Constitution and federal law |
      `
    },
    {
      id: 'govjudic1-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Which Jurisdiction?**`,
      exercise: {
        questions: [
          {
            prompt: "Two states sue each other over a shared river, and the case begins in the Supreme Court. The Court is using its ___ jurisdiction.",
            answer: "original",
            acceptableAnswers: ["original", "Original", "original jurisdiction"],
            hint: "The case originates there."
          },
          {
            prompt: "A company loses in a court of appeals and asks the Supreme Court to review the ruling. The Court would be using its ___ jurisdiction.",
            answer: "appellate",
            acceptableAnswers: ["appellate", "Appellate", "appellate jurisdiction"],
            hint: "It comes from the same word as \"appeal.\""
          }
        ]
      }
    },
    {
      id: 'govjudic1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: The Federal Courts**`,
      exercise: {
        questions: [
          {
            question: "Members of Congress want more federal judges to handle a growing number of trials in Texas. What must they do?",
            options: [
              "Pass a law, because Article III lets Congress create and expand the lower federal courts",
              "Propose an amendment, because Article III fixes the number of district courts",
              "Ask the Supreme Court, because it creates the lower courts that report to it",
              "Ask the President, because executive orders set the number of federal judges"
            ],
            correctAnswer: 0,
            explanation: "Article III creates only the Supreme Court and leaves \"inferior Courts\" to Congress. Congress sets their number and organization by law. No amendment is needed, and neither the Court nor the President can create judgeships alone."
          }
        ]
      }
    },
    {
      id: 'govjudic1-content-marbury',
      type: 'text' as const,
      content: `
## A Required Case: *Marbury v. Madison* (1803)

**Facts.** Just before leaving office, President John Adams appointed William Marbury as a judge, but Marbury's official commission was never delivered. The new secretary of state, James Madison, would not hand it over. Marbury asked the Supreme Court to order him to do so, using a power that Congress had given the Court in the Judiciary Act of 1789.

**Holding.** Chief Justice John Marshall said Marbury had a right to his commission. But the Court could not help him. The law he relied on had added to the Court's original jurisdiction, and Article III does not let Congress do that. So that part of the law was unconstitutional.

**Why it matters.** The Court gave up a small power and claimed an enormous one. For the first time it struck down an act of Congress. "It is emphatically the province and duty of the Judicial Department to say what the law is," Marshall wrote.
      `
    },
    {
      id: 'govjudic1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Judicial Review** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the significance of *Marbury v. Madison* (1803)?",
            options: [
              "It established judicial review, letting federal courts strike down laws that conflict with the Constitution",
              "It established national supremacy, letting Congress create a national bank under its implied powers",
              "It established that courts must order officials to deliver any commission a President has signed",
              "It established that states may nullify federal laws they judge to conflict with the Constitution"
            ],
            correctAnswer: 0,
            explanation: "Marbury established judicial review, the power to strike down laws that conflict with the Constitution. National supremacy and the bank come from McCulloch v. Maryland. Marshall said the Court could not order delivery of the commission, and nothing in the case lets states nullify federal laws."
          }
        ]
      }
    },
    {
      id: 'govjudic1-content-2',
      type: 'text' as const,
      content: `
## A Required Document: Federalist No. 78

Alexander Hamilton wrote *Federalist No. 78* in 1788 to answer people who were afraid of judges appointed for life. He made three points.

1. **Courts are the weakest branch.** The President holds the sword, and Congress holds the purse. The judiciary has "neither FORCE nor WILL, but merely judgment." Hamilton called it the "least dangerous" branch.
2. **Judges need independence.** Life tenure lets them apply the Constitution even when a ruling is unpopular, and it helps protect minority groups from an angry majority.
3. **The Constitution comes first.** When an ordinary law conflicts with the Constitution, judges must follow the Constitution. This is the logic of judicial review, fifteen years before *Marbury*.

## How Judges Approach Their Work

Judges disagree about *when* to use their power.

- **Judicial activism** holds that courts may overturn precedent or strike down acts of the other branches when the Constitution calls for it.
- **Judicial restraint** holds that courts should stay close to precedent and leave most questions to elected officials.

They also disagree about *how* to read the Constitution.

- **Originalism** looks for what the words meant to the public when they were adopted.
- The **living Constitution** approach applies the Constitution's principles to changing conditions.

Nearly all judges give weight to **stare decisis**, a Latin phrase for following precedent. A **precedent** is an earlier decision on similar facts. Following it makes the law predictable.
      `
    },
    {
      id: 'govjudic1-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Federalist No. 78** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes Hamilton's argument in *Federalist 78*?",
            options: [
              "The judiciary is the least dangerous branch, so life tenure and judicial review protect the Constitution",
              "The judiciary is the most dangerous branch, so judges should face regular elections to keep them accountable to voters",
              "The judiciary should hold both force and will, so courts can enforce their rulings without relying on other branches",
              "Judges should serve fixed terms set by Congress, so that the legislature can remove those who strike down its laws"
            ],
            correctAnswer: 0,
            explanation: "Hamilton argued that courts have only judgment, not force or will, so judges with life tenure are not a threat. Their independence lets them hold laws up against the Constitution. He opposed elections and short terms for judges because they would make judges depend on politics."
          }
        ]
      }
    },
    {
      id: 'govjudic1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Reading Like a Judge**`,
      exercise: {
        questions: [
          {
            prompt: "A justice says the Eighth Amendment should mean today exactly what the public understood it to mean in 1791. This approach is called ___.",
            answer: "originalism",
            acceptableAnswers: ["originalism", "Originalism", "originalist"],
            hint: "It looks to the original meaning."
          },
          {
            prompt: "A court follows its own earlier decision because the facts are similar. The Latin name for this practice is ___.",
            answer: "stare decisis",
            acceptableAnswers: ["stare decisis", "Stare Decisis", "stare-decisis", "Stare decisis"],
            hint: "The two words mean \"to stand by things decided.\""
          }
        ]
      }
    },
    {
      id: 'govjudic1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each statement to the approach.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"Elected lawmakers made this choice. The law is clearly allowed by past cases, so I will leave it alone.\": ___.",
            options: ["judicial restraint", "judicial activism", "living Constitution"]
          },
          {
            label: "\"Our past ruling was wrong, and the Constitution requires us to overturn it.\": ___.",
            options: ["judicial restraint", "judicial activism", "living Constitution"]
          },
          {
            label: "\"The framers never imagined cell phones, so we must apply their principle to new facts.\": ___.",
            options: ["judicial restraint", "judicial activism", "living Constitution"]
          }
        ],
        correctAnswers: ["judicial restraint", "judicial activism", "living Constitution"],
        hint1: "The judge is holding back.",
        hint2: "The judge is willing to reject precedent.",
        hint3: "The judge is applying an old principle to a changing world.",
        explanation: "Restraint means deferring to elected branches and to precedent. Activism means a willingness to overturn laws or precedent. The living Constitution approach reads constitutional principles in light of modern conditions. A judge may combine these in different ways."
      }
    },
    {
      id: 'govjudic1-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Connecting a Case and a Document**`,
      exercise: {
        questions: [
          {
            question: "Which statement best explains how *Marbury v. Madison* put the argument of *Federalist No. 78* into practice?",
            options: [
              "The Court treated the Constitution as higher law and refused to apply a statute that conflicted with it",
              "The Court treated Congress as the final judge of its own powers and applied the statute as written",
              "The Court used the power of the sword to force James Madison to hand over the commission",
              "The Court decided that justices should stand for election so that the people could control them"
            ],
            correctAnswer: 0,
            explanation: "Hamilton said that judges must prefer the Constitution to a conflicting law. Marshall did exactly that when he refused to use part of the Judiciary Act. The Court did not defer to Congress, did not order delivery and said nothing about electing judges. Its lack of force is one of Hamilton's main points."
          }
        ]
      }
    }
  ]
}
