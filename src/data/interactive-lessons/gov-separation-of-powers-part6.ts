export const govSeparationOfPowersPart6Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep6-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 6 of 7: Problem-Solving Workshop**

---

In this part you will practice:

- a four-step method for conflicts between branches
- a full example: President Obama's immigration actions
- building an argument from required documents

> 🔑 Key idea: The exam gives you a conflict you may never have seen. You are not expected to know the story. You are expected to find the check in it.
      `
    },
    {
      id: 'govsep6-content',
      type: 'text' as const,
      content: `
## Four Steps for Any Conflict

1. **Who is in conflict?** Name the branches. Do not settle for "the government."
2. **What power is each side using?** Name the tool: veto, order, appropriation, confirmation, lawsuit.
3. **Where does that power come from?** Point to an article of the Constitution or to a law.
4. **What happened, and why does it matter?** Say who was limited and how.

Here is a short example. Congress passed the **Religious Freedom Restoration Act** in 1993 because it disliked a 1990 Supreme Court ruling that had made it easier for general laws to burden religious practices.

- *Who?* Congress and the Supreme Court.
- *What power?* The Court used judicial review. Congress used legislation.
- *Where from?* Article III and Article I.
- *Why does it matter?* Congress can pass a law that reduces the effect of a ruling, so the Court does not always have the last word.
      `
    },
    {
      id: 'govsep6-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: find the branches**`,
      exercise: {
        questions: [
          {
            question: "The Senate refuses to confirm any of the president's nominees to a federal commission until he releases certain documents. Which statement describes the conflict best?",
            options: [
              "The legislative branch is using judicial review to put pressure on the commission",
              "The legislative branch is using its confirmation power to put pressure on the executive",
              "The executive branch is using the power of the purse to put pressure on the Senate",
              "The judicial branch is using its confirmation power to put pressure on the president"
            ],
            correctAnswer: 1,
            explanation: "The Senate belongs to the legislative branch, and confirmation is its tool. The president is the target. Judicial review belongs to the courts, and the power of the purse belongs to Congress."
          }
        ]
      }
    },
    {
      id: 'govsep6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: Immigration, 2014 to 2016

After Congress failed to pass an immigration bill, President Obama announced a program in November 2014. The Department of Homeland Security would delay deportation for millions of undocumented parents of citizens and permanent residents.

The House voted to block money for the program, but the Senate did not go along. Texas and 25 other states sued. A federal judge stopped the program before it began, and an appeals court agreed. In 2016 the Supreme Court split 4 to 4, because one seat was empty. A tie leaves the lower court's decision in place, so the program never took effect.

**Step 1: Who?** The president against Congress, and then the president against the states in court.

**Step 2: What powers?** The president used a directive to an agency. The House tried the power of the purse. The courts used judicial review of executive action.

**Step 3: Where from?** The president cited his duty to carry out the law and his discretion to set priorities. Opponents said that Article I gives Congress the power to make immigration law, and that the program went beyond enforcing it.

**Step 4: What happened, and why does it matter?** Opponents lost in Congress but won in court. That shows **multiple access points**. It also shows that acting alone is risky: a court can block an order, and the next president can cancel it.
      `
    },
    {
      id: 'govsep6-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: which check was it?**`,
      exercise: {
        questions: [
          {
            question: "In this dispute, which event was a *judicial* check on the executive?",
            options: [
              "The House voted to block money for the program",
              "Texas and 25 other states filed a lawsuit",
              "The president directed an agency to delay deportations",
              "A federal judge stopped the program before it began"
            ],
            correctAnswer: 3,
            explanation: "The judge's order limited the executive branch. The House vote was an attempted legislative check, and filing a lawsuit asks a court to act but does not limit anyone by itself. The directive was the action being checked."
          }
        ]
      }
    },
    {
      id: 'govsep6-input',
      type: 'input-boxes' as const,
      content: `**Check: apply the method**`,
      exercise: {
        questions: [
          {
            prompt: "The House tried to stop the program by denying it money. That check is the power of the ___.",
            answer: "purse",
            acceptableAnswers: ["purse", "power of the purse"],
            hint: "It is sometimes called Congress's strongest tool."
          },
          {
            prompt: "After a court ruling on religion in 1990, Congress passed a new law in 1993 to reduce its effect: the Religious Freedom ___ Act.",
            answer: "Restoration",
            acceptableAnswers: ["Restoration", "restoration"],
            hint: "Congress wanted to restore an earlier, stricter standard."
          }
        ]
      }
    },
    {
      id: 'govsep6-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: losing and winning**`,
      exercise: {
        questions: [
          {
            question: "A group of business owners loses a fight in Congress over a new labor law. Later it wins a court order blocking an agency rule based on that law. Which concept does this show?",
            options: [
              "Federalism requires states to approve each rule before it takes effect",
              "Separation of powers gives groups more than one place to influence policy",
              "Judicial restraint keeps courts from reviewing the actions of agencies",
              "Unified government makes it easier for groups to pass the laws they want"
            ],
            correctAnswer: 1,
            explanation: "The group failed in the legislative branch and succeeded in the judicial branch. States do not approve federal rules, and the court clearly did review the agency's action."
          }
        ]
      }
    },
    {
      id: 'govsep6-content-3',
      type: 'text' as const,
      content: `
## Choosing a Required Document

| Document | Use it to argue that... |
|---|---|
| Federalist No. 51 | each branch must be able to check the others |
| Federalist No. 70 | the country needs one energetic executive |
| Federalist No. 78 | judges must be independent of politics |
| Federalist No. 10 | a large republic keeps one faction from taking over |
| Brutus No. 1 | a powerful national government will swallow the states |
| The Constitution | a particular branch does or does not have a power |

## Writing the Essay

*Prompt: Develop an argument about whether executive orders undermine the framers' separation of powers.*

- **Claim with a reason:** "Executive orders undermine the design, because they let presidents make major policy without the approval of Congress."
- **Evidence 1 (a listed document):** Madison wrote in *Federalist No. 51* that "ambition must be made to counteract ambition."
- **Reasoning:** "If a president can act without Congress, the ambition of Congress never gets a chance to counteract the president's."
- **Evidence 2:** the 2014 immigration program, announced after Congress refused to pass a bill.
- **Response to the other side:** "Supporters say orders are needed when Congress is gridlocked. But the framers made lawmaking slow on purpose, and orders that skip Congress can be erased by the next president."

> 🔑 Key takeaway: Evidence earns credit when you explain how it proves your claim. Always add a sentence that says "this shows."
      `
    },
    {
      id: 'govsep6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: pick the document**`,
      exercise: {
        questions: [
          {
            question: "A student claims that judges should not have to worry about elections. Which document is the best evidence?",
            options: [
              "Federalist No. 70, which defends a single energetic executive",
              "Federalist No. 10, which defends a large and diverse republic",
              "Brutus No. 1, which defends small republics and state power",
              "Federalist No. 78, which defends permanent terms for judges"
            ],
            correctAnswer: 3,
            explanation: "Hamilton argued in No. 78 that life tenure protects judicial independence. The other documents address the executive, factions and the size of a republic."
          }
        ]
      }
    },
    {
      id: 'govsep6-input-2',
      type: 'input-boxes' as const,
      content: `**Check: one more document**`,
      exercise: {
        questions: [
          {
            prompt: "\"If men were angels, no government would be necessary.\" A student quotes this line to argue for checks and balances. Which Federalist Paper is it from? Give its number.",
            answer: "51",
            acceptableAnswers: ["51", "No. 51", "Federalist 51", "Federalist No. 51"],
            hint: "The same paper says that ambition must counteract ambition."
          }
        ]
      }
    },
    {
      id: 'govsep6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Identify the check.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congress passes a law to reduce the effect of a Supreme Court ruling: ___",
            options: ["Legislative check on the executive", "Judicial check on the executive", "Executive check on the legislature", "Legislative check on the judiciary"]
          },
          {
            label: "A court rules that a president cannot use a law to impose tariffs: ___",
            options: ["Legislative check on the executive", "Judicial check on the executive", "Executive check on the legislature", "Legislative check on the judiciary"]
          },
          {
            label: "The president threatens to veto a bill that would end a program: ___",
            options: ["Legislative check on the executive", "Judicial check on the executive", "Executive check on the legislature", "Legislative check on the judiciary"]
          }
        ],
        correctAnswers: ["Legislative check on the judiciary", "Judicial check on the executive", "Executive check on the legislature"],
        hint1: "The target is a court decision.",
        hint2: "Judges are limiting the president.",
        hint3: "The threat is aimed at Congress.",
        explanation: "First name the branch that acts, and then name the branch that is limited."
      }
    },
    {
      id: 'govsep6-applied-2',
      type: 'multiple-choice' as const,
      content: `**Apply it: judge the response**`,
      exercise: {
        questions: [
          {
            question: "Which response to an opposing view would earn credit in an essay arguing that executive orders undermine the framers' design?",
            options: [
              "Some say orders are needed in a crisis, and this is an important opinion that everyone should respect",
              "Executive orders also undermine the design because they let presidents avoid the Senate",
              "Executive orders are directions to federal agencies, and every president has issued them",
              "Some say orders are needed in a crisis, but most cover routine policy that Congress has time to debate"
            ],
            correctAnswer: 3,
            explanation: "Credit goes to a response that states the opposing view and then answers it. Calling a view important does not answer it. More support for the claim and a definition are not responses."
          }
        ]
      }
    }
  ]
}
