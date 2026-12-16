export const govConstitutionalFoundationsPart2Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst2-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 2 of 7: Key Processes**

---

| In this part |
|---|
| What each branch does |
| How the branches check one another |
| How the Constitution is amended |
| Three cases that show separation of powers at work |

> 🔑 Key idea: The Constitution gives each branch its own job and then gives each one tools to block the others. In Federalist No. 51, Madison called this making "ambition" "counteract ambition."
      `
    },
    {
      id: 'govconst2-content',
      type: 'text' as const,
      content: `
## Three Branches

| Branch | Who | Main powers |
|---|---|---|
| **Legislative** (Article I) | House (435 members, two-year terms, seats based on population) and Senate (100 members, six-year terms, two per state) | Makes laws, taxes and spends, regulates interstate commerce, declares war, and may pass laws "necessary and proper" to carry out its listed powers |
| **Executive** (Article II) | President (four-year term; elected no more than twice under the 22nd Amendment), Vice President, Cabinet and agencies | Carries out the laws, commands the armed forces, makes treaties and appointments with Senate approval, vetoes bills, grants pardons |
| **Judicial** (Article III) | Supreme Court and the lower federal courts that Congress creates. Judges serve for life during "good Behaviour" | Decides cases under federal law and the Constitution |

The power of **judicial review**, striking down laws or executive actions that violate the Constitution, is not written in Article III. The Supreme Court claimed it in *Marbury v. Madison* (1803).

## How They Check Each Other

| If this branch acts... | ...these checks are available |
|---|---|
| **Congress** passes a law | The President can veto it. Courts can strike it down |
| **The President** acts | Congress can override a veto with two-thirds of both chambers, refuse to fund a program, hold hearings, or impeach and remove. The Senate must confirm top appointees and approve treaties (**advice and consent**). Courts can strike down executive actions |
| **The courts** rule | The President nominates new judges and the Senate confirms them. Congress can rewrite a statute, propose an amendment, or limit which appeals the Supreme Court hears |

**Impeachment** takes two steps. The House brings charges by a majority vote. The Senate then holds a trial, and a two-thirds vote is needed to remove the official.
      `
    },
    {
      id: 'govconst2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: judicial review**`,
      exercise: {
        questions: [
          {
            question: 'A president orders a federal agency to collect a tax that Congress never approved. A business sues, and a federal court rules that the order violates the Constitution. Which power did the court use, and where does that power come from?',
            options: [
              'Judicial review, which the Supreme Court claimed for the courts in Marbury v. Madison',
              'Judicial review, which is spelled out word for word in Article III of the Constitution',
              'The veto, which Article I gives to federal judges as well as to the President',
              'Advice and consent, which lets the courts approve or reject presidential orders'
            ],
            correctAnswer: 0,
            explanation: 'Judicial review is the power to strike down laws and executive actions that violate the Constitution. It is not written in Article III. The Court claimed it in Marbury v. Madison (1803). The veto belongs to the President, and advice and consent belongs to the Senate.'
          }
        ]
      }
    },
    {
      id: 'govconst2-input',
      type: 'input-boxes' as const,
      content: `**Name the process**`,
      exercise: {
        questions: [
          {
            prompt: 'A president picks a new Secretary of State, but the nominee cannot take the job until the Senate approves. What three-word phrase from Article II names this Senate power?',
            answer: 'advice and consent',
            acceptableAnswers: ['advice and consent', 'Advice and Consent', 'advice & consent'],
            hint: 'The same power covers federal judges, ambassadors and treaties.'
          },
          {
            prompt: 'The House passes a bill 260 to 170 and the Senate passes it 60 to 40. The President vetoes it. What fraction of each chamber must vote yes to override the veto?',
            answer: 'two-thirds',
            acceptableAnswers: ['two-thirds', 'two thirds', '2/3', 'two-thirds vote', 'two-thirds of each chamber', '2/3 of each chamber'],
            hint: 'Congress needs the same fraction to propose a constitutional amendment.'
          }
        ]
      }
    },
    {
      id: 'govconst2-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: how well do the checks work?**`,
      exercise: {
        questions: [
          {
            question: 'Which statement best describes how the balance between the branches has changed in modern times, even though the formal checks remain the same?',
            options: [
              'Broad delegation by Congress and wide use of executive orders have moved practical power toward the President',
              'Frequent veto overrides and rejected nominations have moved practical power away from the President',
              'The Court no longer reviews executive actions, so presidents now face no judicial check on their power at all',
              'Very detailed statutes now leave the President and the agencies almost no choices when they carry out the law'
            ],
            correctAnswer: 0,
            explanation: 'The written checks have not changed, but Congress has passed broad laws that leave many decisions to agencies, and presidents have relied heavily on executive orders and executive agreements. Both shifts move practical power toward the executive. Congress overrides few vetoes, courts still review executive actions, and many statutes leave agencies wide discretion.'
          }
        ]
      }
    },
    {
      id: 'govconst2-content-2',
      type: 'text' as const,
      content: `
## Amending the Constitution (Article V)

The framers made the Constitution possible to change, but hard to change. An amendment needs broad agreement twice.

| Step | Usual route | Other route |
|---|---|---|
| **Propose** | Two-thirds vote in both houses of Congress (used for all 27 amendments) | A convention called by two-thirds of the state legislatures (never used) |
| **Ratify** | Three-fourths of the state legislatures, or 38 of 50 (used for 26) | Conventions in three-fourths of the states (used once, for the 21st Amendment) |

Notice who is missing. The President has no formal role and cannot veto an amendment.

**The amendments in groups**

| Amendments | What they did |
|---|---|
| **1 to 10** (1791) | Bill of Rights: protections against the national government |
| **13, 14, 15** (1865 to 1870) | Ended slavery; guaranteed citizenship, due process and equal protection; barred racial discrimination in voting |
| **16 to 19** (1913 to 1920) | Income tax, direct election of senators, Prohibition, women's suffrage |
| **22** (1951) | No one may be elected president more than twice |
| **24 and 26** (1964, 1971) | Ended poll taxes in federal elections; lowered the voting age to 18 |

Some amendments reversed Supreme Court decisions. The 16th Amendment, for example, allowed an income tax after the Court had struck one down in 1895. That makes the amendment process a check on the judicial branch.
      `
    },
    {
      id: 'govconst2-input-2',
      type: 'input-boxes' as const,
      content: `**Apply Article V**`,
      exercise: {
        questions: [
          {
            prompt: 'Both houses of Congress have proposed an amendment with the required votes. What fraction of the states must now ratify it?',
            answer: 'three-fourths',
            acceptableAnswers: [
              'three-fourths',
              'three fourths',
              '3/4',
              'three-fourths of states',
              'three-fourths of the states',
              '3/4 of the states',
              '3/4 of states',
              'three-quarters',
              'three quarters',
              'three-fourths of state legislatures',
              'three-fourths of the state legislatures',
              'three-quarters of the states'
            ],
            hint: 'With 50 states, that is 38.'
          }
        ]
      }
    },
    {
      id: 'govconst2-content-3',
      type: 'text' as const,
      content: `
## Separation of Powers in Three Cases

*Marbury* and *McCulloch* are two of the 14 required cases. *United States v. Nixon* is not required, but it is a helpful example.

***Marbury v. Madison* (1803, required).** Congress had passed a law letting people bring certain cases straight to the Supreme Court. Chief Justice John Marshall ruled that this part of the law conflicted with Article III, so the Court would not follow it. **Why it matters:** the decision established judicial review.

***McCulloch v. Maryland* (1819, required).** Congress created a national bank, and Maryland taxed it. The Court ruled that Congress could create the bank under the Necessary and Proper Clause, even though the Constitution never mentions banks. It also ruled that Maryland could not tax the bank, because federal law is supreme. Marshall wrote that "the power to tax involves the power to destroy." **Why it matters:** Congress has implied powers, and states may not interfere with valid federal action.

***United States v. Nixon* (1974).** President Nixon refused to hand over White House recordings in the Watergate investigation, claiming executive privilege. The Court recognized some privilege but ruled unanimously that it did not allow him to withhold evidence needed in a criminal case. **Why it matters:** the courts can check the President.

> 🔑 Key takeaway: Checks and balances are tools that each branch chooses to use or not use. When an exam question describes a conflict, ask two things: which branch acted, and which tool did the other branch use?
      `
    },
    {
      id: 'govconst2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: the veto override**`,
      exercise: {
        questions: [
          {
            question: 'The President vetoes a bill. The House votes 300 to 135 to override, and the Senate votes 64 to 36 to override. All members are present. What happens to the bill?',
            options: [
              'It fails, because the Senate vote falls short of the two-thirds needed in each chamber',
              'It becomes law, because the House and Senate votes together add up to two-thirds',
              'It becomes law, because only the chamber where the bill began must reach two-thirds',
              'It goes to the Supreme Court, which decides whether the veto was justified'
            ],
            correctAnswer: 0,
            explanation: 'Two-thirds of 435 is 290, so the House vote of 300 is enough. Two-thirds of 100 is 67, so the Senate vote of 64 is not. Both chambers must reach two-thirds separately, so the veto stands. The Supreme Court plays no part in a veto override.'
          }
        ]
      }
    },
    {
      id: 'govconst2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each action to the branch that takes it.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A president is charged with abuse of power, and a trial follows: ___',
            options: ['Legislative', 'Executive', 'Judicial']
          },
          {
            label: 'A law passed by both chambers is sent back unsigned with a list of objections: ___',
            options: ['Legislative', 'Executive', 'Judicial']
          },
          {
            label: 'A federal statute is struck down because it conflicts with the First Amendment: ___',
            options: ['Legislative', 'Executive', 'Judicial']
          }
        ],
        correctAnswers: ['Legislative', 'Executive', 'Judicial'],
        hint1: 'The House charges and the Senate holds the trial.',
        hint2: 'Article I, Section 7 gives this power to the President.',
        hint3: 'Marbury v. Madison established this power.',
        explanation: 'Impeachment and removal belong to Congress, the veto belongs to the President, and judicial review belongs to the courts.'
      }
    },
    {
      id: 'govconst2-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: Supreme Court comparison**`,
      exercise: {
        questions: [
          {
            question: "A federal court rules that a president's executive order violates the separation of powers and declares the order void. On a Supreme Court comparison question, which required case is the source of the authority the court used?",
            options: [
              'Marbury v. Madison (1803), which established the power of courts to strike down unconstitutional acts of other branches',
              'Schenck v. United States (1919), which upheld limits on speech that created a clear and present danger in wartime',
              "McCulloch v. Maryland (1819), which held that a state may not tax a bank created under Congress's implied powers",
              'Engel v. Vitale (1962), which held that school-sponsored prayer in public schools violates the Establishment Clause'
            ],
            correctAnswer: 0,
            explanation: 'The comparison question pairs a case you have not studied with a required one. Striking down an executive action that violates the Constitution is an exercise of judicial review, the power established in Marbury v. Madison (1803). Schenck was about speech in wartime, McCulloch was about federal and state power, and Engel was about the Establishment Clause.'
          }
        ]
      }
    }
  ]
}
