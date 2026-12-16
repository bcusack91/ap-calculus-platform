export const govSeparationOfPowersPart2Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep2-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 2 of 7: Key Processes**

---

In this part you will learn the main checks each branch holds over the others.

> 🔑 Key idea: For any check, be able to say three things: *who* uses it, *on whom*, and *what it stops*. "The Senate can reject a nominee, which keeps the president from filling the courts alone" earns a point. "Checks and balances" by itself does not.
      `
    },
    {
      id: 'govsep2-content',
      type: 'text' as const,
      content: `
## Checks Held by Congress

**On the president**

- **Override** a veto with two-thirds of each chamber.
- Use the **power of the purse**. No money leaves the Treasury unless Congress appropriates it, so Congress can fund a program, starve it, or attach conditions.
- **Confirm or reject** nominees (a Senate majority) and treaties (two-thirds of the Senate).
- **Declare war**, or decline to.
- **Investigate** through hearings and demands for documents.
- **Impeach and remove.** The House charges by majority vote, and the Senate convicts by two-thirds.

**On the courts**

- Confirm or reject judges, and impeach and remove them for serious misconduct.
- **Pass a new law** when the Court has interpreted a *law* in a way Congress dislikes.
- **Propose a constitutional amendment** when the Court has interpreted the *Constitution*.
- Decide how many justices there are and which appeals the Supreme Court may hear.

Look closely at the second and third items. Suppose the Court says a law about job discrimination sets a short filing deadline. Congress can rewrite the deadline in an ordinary law. But if the Court says the Constitution forbids something, an ordinary law cannot change that. An amendment can, but it needs two-thirds of both chambers and three-fourths of the states. Only 27 have ever been ratified.

## Checks Held by the President

**On Congress:** the veto, the pocket veto, the threat of a veto, and calling Congress into special session.

**On the courts:** nominating judges and granting pardons. Presidents can also be slow to enforce a ruling. Courts have no army, so they depend on the executive branch to carry out their decisions.
      `
    },
    {
      id: 'govsep2-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the power of the purse**`,
      exercise: {
        questions: [
          {
            question: "Congress dislikes a new military program that the president supports. Which step uses the power of the purse?",
            options: [
              "Passing a spending bill that provides no money for the program",
              "Holding a hearing at which generals must answer questions",
              "Refusing to confirm the president's next secretary of defense",
              "Asking a federal court to declare the program unconstitutional"
            ],
            correctAnswer: 0,
            explanation: "The power of the purse is the power to provide or withhold money. Hearings are oversight, rejecting a nominee is the confirmation power, and a lawsuit asks another branch to act."
          }
        ]
      }
    },
    {
      id: 'govsep2-input',
      type: 'input-boxes' as const,
      content: `**Check: the numbers**`,
      exercise: {
        questions: [
          {
            prompt: "If all 435 members vote, how many House votes does it take to override a veto?",
            answer: "290",
            acceptableAnswers: ["290", "290 votes", "two hundred ninety"],
            hint: "Find two-thirds of 435."
          },
          {
            prompt: "If all 100 senators vote, how many votes does it take to convict an impeached president?",
            answer: "67",
            acceptableAnswers: ["67", "67 votes", "67 senators", "sixty-seven"],
            hint: "A 57 to 43 vote in 2021 was not enough."
          }
        ]
      }
    },
    {
      id: 'govsep2-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: answering the Supreme Court**`,
      exercise: {
        questions: [
          {
            question: "The Supreme Court interprets a federal pay law so narrowly that a worker loses her case. Most members of Congress think the Court misread the law. What is their simplest response?",
            options: [
              "Propose a constitutional amendment to the states",
              "Impeach the justices who were in the majority",
              "Order the lower courts to ignore the ruling",
              "Pass a new law that states clearly what Congress meant"
            ],
            correctAnswer: 3,
            explanation: "The Court interpreted a statute, so Congress can change the statute. Amendments are needed only for constitutional rulings. Judges are impeached for misconduct, not for disagreements, and Congress cannot order courts to ignore a decision."
          },
          {
            question: "The Supreme Court strikes down a law because it violates the First Amendment. Congress passes the same law again. What is most likely to happen?",
            options: [
              "Courts will uphold it, because Congress has now voted for the same law twice",
              "Courts will strike it down again, because a law cannot override the Constitution",
              "It will stand, because only the president can enforce the First Amendment",
              "It will stand unless three-fourths of the states vote to reject the new law"
            ],
            correctAnswer: 1,
            explanation: "An ordinary law ranks below the Constitution, no matter how many times it passes. To change a constitutional ruling, Congress and the states would need an amendment, or the Court would have to change its mind."
          }
        ]
      }
    },
    {
      id: 'govsep2-content-2',
      type: 'text' as const,
      content: `
## Checks Held by the Courts

The Constitution never says in so many words that courts may strike down laws. The Supreme Court claimed that power in ***Marbury v. Madison* (1803)**, a required case.

William Marbury had been promised a job as a justice of the peace, but the new administration would not deliver his papers. He asked the Supreme Court to order delivery, relying on part of the Judiciary Act of 1789. Chief Justice John Marshall wrote that Marbury deserved the job. But the Court could not help him, because the section of the law he relied on conflicted with Article III. Since the Constitution is the supreme law, the conflicting section was void.

That reasoning created **judicial review**: the power to decide whether laws and executive actions fit the Constitution. Marbury lost, but the Court gained its most important check on the other two branches.

Article III adds a protection. Federal judges serve during "good Behaviour," which usually means for life, so they can rule against powerful people without fear of losing their jobs.

## Watch a Conflict Unfold

Follow one dispute through the system:

1. Congress passes a bill limiting the president's use of emergency powers.
2. The president vetoes it. *(Executive check on Congress)*
3. Two-thirds of each chamber overrides. *(Congress checks back)*
4. The president uses the emergency power anyway, and someone harmed by it sues.
5. The Supreme Court rules that the law is constitutional and the president must obey it. *(Judicial check on the executive)*

No branch gets the last word for long. The president could still ask Congress to change the law, and a future Court could see things differently.
      `
    },
    {
      id: 'govsep2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: what *Marbury* decided**`,
      exercise: {
        questions: [
          {
            question: "What did the Supreme Court do in *Marbury v. Madison*?",
            options: [
              "It ordered the new administration to give Marbury the job he had been promised",
              "It refused to apply part of a federal law because that part conflicted with the Constitution",
              "It ruled that presidents may remove any official who was named by an earlier president",
              "It gave Congress the power to decide whether the Court's rulings are constitutional"
            ],
            correctAnswer: 1,
            explanation: "Marshall said Marbury had a right to the job, but the law he used to reach the Court violated Article III. By setting that law aside, the Court established judicial review."
          }
        ]
      }
    },
    {
      id: 'govsep2-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the power**`,
      exercise: {
        questions: [
          {
            prompt: "A federal court cancels an executive order because it violates the Constitution. What is this power called? Judicial ___.",
            answer: "review",
            acceptableAnswers: ["review", "judicial review"],
            hint: "It was established in Marbury v. Madison."
          }
        ]
      }
    },
    {
      id: 'govsep2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which branch holds each tool?**`,
      exercise: {
        dropdowns: [
          {
            label: "Refusing to sign a bill after Congress has adjourned: ___",
            options: ["Congress", "The president", "The courts"]
          },
          {
            label: "Striking down part of a law: ___",
            options: ["Congress", "The president", "The courts"]
          },
          {
            label: "Demanding that agency leaders testify about how they spent money: ___",
            options: ["Congress", "The president", "The courts"]
          }
        ],
        correctAnswers: ["The president", "The courts", "Congress"],
        hint1: "This is how a pocket veto works.",
        hint2: "This is judicial review.",
        hint3: "This is oversight.",
        explanation: "The president checks Congress with vetoes, the courts check both other branches with judicial review, and Congress checks the executive through oversight and funding."
      }
    }
  ]
}
