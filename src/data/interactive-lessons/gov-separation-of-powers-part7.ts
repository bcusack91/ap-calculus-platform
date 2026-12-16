export const govSeparationOfPowersPart7Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep7-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 7 of 7: AP Review**

---

In this part you will review:

- the checks, in one table
- the documents and the case that matter most
- how to answer a free-response question about branches in conflict

> 🔑 Key idea: Every question on this topic comes down to one sentence: *This branch used this power to limit that branch.* Practice filling in the blanks.
      `
    },
    {
      id: 'govsep7-content',
      type: 'text' as const,
      content: `
## The Checks in One Table

| Branch | Can check Congress by... | Can check the president by... | Can check the courts by... |
|---|---|---|---|
| **Congress** | | overriding vetoes, controlling money, rejecting nominees and treaties, investigating, impeaching | rejecting or impeaching judges, passing new laws, proposing amendments |
| **President** | vetoing bills, or using a pocket veto | | nominating judges, granting pardons, delaying enforcement |
| **Courts** | striking down laws | striking down executive actions | |

## Details Students Mix Up

- **Simple majority:** impeaching in the House, and confirming nominees in the Senate.
- **Two-thirds:** overriding a veto (both chambers), convicting an impeached official (Senate), and approving a treaty (Senate).
- **Three-fourths of the states:** ratifying an amendment.
- **No signature for 10 days (Sundays excepted):** the bill becomes law if Congress is in session. It dies by pocket veto if Congress has adjourned.

## Evidence Worth Remembering

- 1803: *Marbury v. Madison* establishes judicial review.
- 1868, 1998, 2019 and 2021: the House impeaches a president. The Senate never convicts.
- 1937: Congress rejects Roosevelt's plan to add justices.
- 1952: the Court ends the steel mill seizure.
- 1973: Congress passes the War Powers Resolution.
- 1974: *United States v. Nixon* limits executive privilege.
- 1987: the Senate rejects Robert Bork.
- 1993: Congress passes the Religious Freedom Restoration Act in response to a Court ruling.
      `
    },
    {
      id: 'govsep7-input',
      type: 'input-boxes' as const,
      content: `**Check: the numbers**`,
      exercise: {
        questions: [
          {
            prompt: "All 100 senators vote on a treaty, and 60 vote yes. How many *more* yes votes did the treaty need?",
            answer: "7",
            acceptableAnswers: ["7", "seven", "7 votes"],
            hint: "Approval takes two-thirds, which is 67 of 100."
          }
        ]
      }
    },
    {
      id: 'govsep7-content-2',
      type: 'text' as const,
      content: `
## Required Documents, One Idea Each

- **Federalist No. 10** (Madison): a large republic, with many competing groups, keeps a majority faction from taking over.
- **Federalist No. 51** (Madison): separated branches with checks control abuse of power, and federalism adds "a double security."
- **Federalist No. 70** (Hamilton): good government needs a single, energetic executive.
- **Federalist No. 78** (Hamilton): independent judges with life tenure protect the Constitution. The judiciary is the "least dangerous" branch.
- **Brutus No. 1** (Anti-Federalist): a large national government will take over the states and lose touch with the people.

## Key Terms

- **Separation of powers:** each branch has its own job.
- **Checks and balances:** each branch can limit the others.
- **Judicial review:** courts can strike down laws and executive actions that violate the Constitution.
- **Executive privilege:** a president's limited right to keep communications private.
- **Oversight:** Congress reviewing how the executive branch carries out laws.
- **Multiple access points:** divided power gives people many places to influence policy.
- **Divided government:** one party holds the presidency, and the other holds at least one chamber of Congress.
- **Gridlock:** Congress cannot act because there is no consensus.
      `
    },
    {
      id: 'govsep7-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: what the documents share**`,
      exercise: {
        questions: [
          {
            question: "Which idea do Federalist No. 51 and Federalist No. 78 share?",
            options: [
              "The national government should stay small and close to the people",
              "The president should have the power to remove federal judges",
              "Each branch needs enough independence to resist the others",
              "Elections alone are enough to prevent abuses of power"
            ],
            correctAnswer: 2,
            explanation: "Madison wanted each branch to have the means to defend itself. Hamilton applied that idea to judges, who need life tenure to stay independent. Brutus favored small republics, and neither author trusted elections alone."
          }
        ]
      }
    },
    {
      id: 'govsep7-input-2',
      type: 'input-boxes' as const,
      content: `**Check: key terms**`,
      exercise: {
        questions: [
          {
            prompt: "A group loses in Congress, then succeeds in federal court. Divided power gave it multiple access ___.",
            answer: "points",
            acceptableAnswers: ["points", "access points", "point"],
            hint: "They are places where people can influence policy."
          },
          {
            prompt: "A House committee questions agency leaders about a failed computer project. What is this power of Congress called?",
            answer: "oversight",
            acceptableAnswers: ["oversight", "Oversight", "congressional oversight"],
            hint: "Congress is reviewing how laws are carried out."
          }
        ]
      }
    },
    {
      id: 'govsep7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each argument to its document.**`,
      exercise: {
        dropdowns: [
          {
            label: "A country with many interests makes it hard for one group to dominate: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 70", "Federalist No. 78"]
          },
          {
            label: "Officials will defend their own branch, and that keeps power in balance: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 70", "Federalist No. 78"]
          },
          {
            label: "Judges who cannot be fired for unpopular rulings will protect the Constitution: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 70", "Federalist No. 78"]
          }
        ],
        correctAnswers: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 78"],
        hint1: "Madison is writing about factions.",
        hint2: "Madison is writing about ambition.",
        hint3: "Hamilton is writing about the courts.",
        explanation: "No. 10 is about factions, No. 51 about checks, No. 70 about the executive, and No. 78 about the courts."
      }
    },
    {
      id: 'govsep7-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: both sides**`,
      exercise: {
        questions: [
          {
            question: "Which evidence best supports the claim that the modern presidency goes *beyond* what the framers intended?",
            options: [
              "Presidents must give Congress information on the state of the union",
              "Presidents need the Senate's consent to appoint Supreme Court justices",
              "Presidents may veto bills that they believe are bad policy",
              "Presidents have fought major wars without a declaration from Congress"
            ],
            correctAnswer: 3,
            explanation: "Article I gives the power to declare war to Congress, so undeclared wars are evidence that presidents now use a power the framers placed elsewhere. The other choices describe powers and limits written into the Constitution."
          },
          {
            question: "Which evidence best supports the *opposite* claim?",
            options: [
              "Much presidential power comes from laws that Congress passed and can change",
              "Congress has not formally declared war since World War II ended in 1945",
              "Presidents now issue orders that reverse the policies of earlier presidents",
              "The White House staff is far larger than it was when Washington was president"
            ],
            correctAnswer: 0,
            explanation: "If Congress delegated the power and can take it back, the framers' balance still exists. The other choices are evidence that the presidency has expanded."
          }
        ]
      }
    },
    {
      id: 'govsep7-content-3',
      type: 'text' as const,
      content: `
## Answering a Free-Response Question

> *In 1990 the Supreme Court ruled that a general law does not violate the Free Exercise Clause just because it burdens a religious practice. In 1993 Congress passed the Religious Freedom Restoration Act (RFRA), which requires a much stronger reason for such burdens. In 1997 the Court ruled that RFRA could not be applied to the states.*
>
> *(A) Describe the power Congress used in 1993. (B) Explain how the events show checks and balances. (C) Explain another way Congress could respond to the 1997 ruling.*

**(A)** Congress used its power to legislate. It passed a law to reduce the effect of a Supreme Court decision.

**(B)** "Each branch limited the other. Congress used a law to answer the 1990 ruling, and the Court used judicial review in 1997 to limit that law." Notice that the answer names *both* branches and *both* tools.

**(C)** "Congress could propose a constitutional amendment protecting religious practices. If three-fourths of the states ratified it, the Court would have to follow it." The explanation says *how* the step would work.

> 🔑 Key takeaway: Name the branch, the tool and the target. Then add one sentence on why it worked or failed.
      `
    },
    {
      id: 'govsep7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: finish the answer**`,
      exercise: {
        questions: [
          {
            question: "A student answers part (B) with one sentence: \"This shows checks and balances because the branches disagreed.\" Why would the answer probably *not* earn the point?",
            options: [
              "It never gives the year in which each of the events took place",
              "It should have argued that the Supreme Court was right",
              "It should have quoted a passage from a Federalist Paper",
              "It never says which branch used which power to limit the other"
            ],
            correctAnswer: 3,
            explanation: "A good explanation names the tools: Congress passed a law, and the Court used judicial review. Dates are already in the prompt, and this type of question does not ask for an opinion or a document."
          }
        ]
      }
    }
  ]
}
