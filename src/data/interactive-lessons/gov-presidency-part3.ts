export const govPresidencyPart3Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres3-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 3 of 7: Patterns and Examples**

---

In this part you will learn:

- how Franklin Roosevelt built the modern presidency
- four reasons presidential power keeps growing
- how courts and the Senate push back

> 🔑 Key idea: Since 1933, crises, new laws, a larger White House staff and new media have all added to presidential power. You do not need to memorize what every president did. You need to recognize the *pattern* in an example the exam gives you.
      `
    },
    {
      id: 'govpres3-content',
      type: 'text' as const,
      content: `
## Franklin Roosevelt Builds the Modern Presidency

When Franklin Roosevelt (FDR) took office in 1933, about a quarter of American workers had no job. In his first hundred days Congress passed one major bill after another, most of them written by his administration. Voters have expected presidents to lead on national policy ever since.

Three changes from FDR's years lasted:

- **A larger White House.** In 1939 Congress let him create the **Executive Office of the President (EOP)**, which grew into a large permanent staff. It includes the Office of Management and Budget and the National Security Council. Much policy is now planned there instead of in Cabinet departments.
- **A direct line to the public.** His radio "fireside chats" let him speak to millions of families.
- **A reaction.** He won four elections, so the country ratified the 22nd Amendment in 1951 to limit presidents to two.

## Johnson and Nixon: Success, Then Backlash

Lyndon Johnson (1963 to 1969) worked with Congress to pass the Civil Rights Act of 1964, the Voting Rights Act of 1965, Medicare and Medicaid. He also sent huge forces to Vietnam without a declaration of war, relying on a broad 1964 resolution from Congress.

Richard Nixon (1969 to 1974) went further. He ordered bombing in Cambodia without telling the public, refused to spend money Congress had appropriated, and helped cover up the **Watergate** break-in. Congress answered with two laws:

- The **War Powers Resolution (1973)** requires a president to notify Congress within 48 hours of sending forces into hostilities, and to withdraw them within 60 to 90 days unless Congress approves.
- The **Budget and Impoundment Control Act (1974)** limits a president's ability to refuse to spend appropriated money.
      `
    },
    {
      id: 'govpres3-input',
      type: 'input-boxes' as const,
      content: `**Check: the institutional presidency**`,
      exercise: {
        questions: [
          {
            prompt: "In 1939 Congress let President Franklin Roosevelt group his staff agencies into one organization. Today it includes the Office of Management and Budget and the National Security Council. Give its three-letter abbreviation.",
            answer: "EOP",
            acceptableAnswers: ["EOP", "E.O.P.", "Executive Office of the President", "Executive Office"],
            hint: "The letters stand for the Executive O___ of the P___."
          }
        ]
      }
    },
    {
      id: 'govpres3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the pattern it shows.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congress passes a wave of bills written by FDR's team in his first hundred days: ___",
            options: ["The public expects the president to lead on policy", "Congress tries to take power back", "A change limits how long one person can serve"]
          },
          {
            label: "Congress passes the War Powers Resolution in 1973: ___",
            options: ["The public expects the president to lead on policy", "Congress tries to take power back", "A change limits how long one person can serve"]
          }
        ],
        correctAnswers: ["The public expects the president to lead on policy", "Congress tries to take power back"],
        hint1: "Think about who wrote the agenda.",
        hint2: "This law followed Vietnam and the secret bombing of Cambodia."
      }
    },
    {
      id: 'govpres3-content-2',
      type: 'text' as const,
      content: `
## Why Presidential Power Keeps Growing

**1. Congress delegates.** Congress writes broad laws and leaves the details to the executive branch. After the attacks of September 11, 2001, Congress authorized force against those responsible. Four presidents in a row then used that single authorization for operations in many countries.

**2. National security.** Congress has not formally declared war since World War II, yet presidents have used force in Korea, Vietnam, Iraq, Kosovo, Libya and Syria.

**3. Going public.** Television and social media let presidents pressure Congress by speaking straight to voters. In 1981 Ronald Reagan asked viewers on national television to contact Congress about his tax cut, and many did. The bill passed.

**4. Acting alone.** When Congress is divided or gridlocked, presidents turn to executive orders, executive agreements and directives to agencies. In 2012, after Congress failed to pass the DREAM Act, President Obama's Department of Homeland Security began the DACA program to protect some young immigrants from deportation.

## The Courts Push Back

Presidents do not always win. In *United States v. Nixon* (1974), the Supreme Court ordered Nixon to hand over his White House tapes. The Court agreed that presidents have some **executive privilege**, meaning a right to keep certain communications private. But that privilege is not absolute, and it gave way to the needs of a criminal trial. Nixon resigned 16 days later.

The pattern continues. In 2026 the Court ruled in *Learning Resources v. Trump* that an emergency powers law did not authorize the president to impose tariffs. None of the 14 required cases is mainly about presidential power, so if the exam uses cases like these, it will give you the facts.
      `
    },
    {
      id: 'govpres3-input-2',
      type: 'input-boxes' as const,
      content: `**Check: limits on secrecy**`,
      exercise: {
        questions: [
          {
            prompt: "A president refuses to give a court his emails with his advisers, saying that presidents must be able to keep some communications private. What is this claim called? Executive ___.",
            answer: "privilege",
            acceptableAnswers: ["privilege", "executive privilege", "priviledge"],
            hint: "In 1974 the Supreme Court said that it exists but is not absolute."
          }
        ]
      }
    },
    {
      id: 'govpres3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which cause of growing presidential power does this example show?**`,
      exercise: {
        dropdowns: [
          {
            label: "A bill stalls in the Senate, so the president tours three states asking voters to call their senators: ___",
            options: ["Congress delegates broad authority", "Going public", "Acting alone during gridlock"]
          }
        ],
        correctAnswers: ["Going public"],
        hint1: "The president is using voters to put pressure on Congress."
      }
    },
    {
      id: 'govpres3-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: one authorization, many wars**`,
      exercise: {
        questions: [
          {
            question: "In 2001 Congress authorized force against those responsible for the September 11 attacks. More than 20 years later, presidents still cited it to justify operations in other countries. What does this show?",
            options: [
              "The War Powers Resolution cancels any authorization that lasts more than 60 days",
              "Only a formal declaration of war allows a president to order troops into combat",
              "Congress gains power over the military each time a new president takes office",
              "A broad grant of authority from Congress can enlarge presidential war power for years"
            ],
            correctAnswer: 3,
            explanation: "The authorization named no countries and had no end date, so later presidents kept using it. The 60-day clock applies when Congress has *not* authorized the action. Presidents have often used force without a formal declaration."
          }
        ]
      }
    },
    {
      id: 'govpres3-content-3',
      type: 'text' as const,
      content: `
## The Senate Pushes Back

The Senate's power over appointments is one of its strongest checks. The College Board's examples include two successful nominees and three who failed.

| Nominee | Position | Result |
|---|---|---|
| Thurgood Marshall (1967) | Supreme Court | Confirmed as the first Black justice |
| Sandra Day O'Connor (1981) | Supreme Court | Confirmed as the first woman justice |
| Abe Fortas (1968) | Chief justice | Blocked by a filibuster and withdrawn |
| Robert Bork (1987) | Supreme Court | Rejected 42 to 58 |
| John Tower (1989) | Secretary of defense | Rejected 47 to 53 |

Recent votes on Supreme Court nominees have mostly followed party lines. Antonin Scalia was confirmed 98 to 0 in 1986. Amy Coney Barrett was confirmed 52 to 48 in 2020, and Ketanji Brown Jackson 53 to 47 in 2022. A simple majority is enough, and since 2017 a minority of senators can no longer filibuster a Supreme Court nominee.

These votes matter for decades. President Trump appointed three justices in his first term. All three voted with the majority in *Dobbs* (2022), which overturned *Roe v. Wade*.

> 🔑 Key takeaway: Presidential power has grown through delegation by Congress, national security, direct communication and unilateral action. The main checks are court rulings, Senate confirmation, the power of the purse, impeachment and elections.
      `
    },
    {
      id: 'govpres3-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the Senate and foreign policy**`,
      exercise: {
        questions: [
          {
            question: "The Senate rejected Robert Bork in 1987 and John Tower in 1989. What do the two votes have in common?",
            options: [
              "Both show the Senate removing officials who were already serving",
              "Both show the courts reviewing whether a nominee is qualified",
              "Both show the House and the Senate sharing the confirmation power",
              "Both show the Senate checking a president's power to choose top officials"
            ],
            correctAnswer: 3,
            explanation: "Nominees cannot take office without Senate approval, so rejection is a check on the appointment power. Neither man had taken the job, so nobody was removed. Courts and the House have no role in confirmation."
          },
          {
            question: "A president wants to join an international health agreement, but only 55 senators support it. Which choice is the president most likely to make, and what is its main drawback?",
            options: [
              "Sign an executive agreement, which a later president can easily abandon",
              "Submit a treaty, which needs only a simple majority but takes many years",
              "Issue a pardon, which other nations can refuse to recognize as valid",
              "Sign an executive agreement, which the House may veto within 60 days"
            ],
            correctAnswer: 0,
            explanation: "A treaty would need 67 votes, so 55 is not enough. An executive agreement avoids the Senate, but a successor can leave it without the Senate too. The House has no veto over such agreements."
          }
        ]
      }
    },
    {
      id: 'govpres3-input-3',
      type: 'input-boxes' as const,
      content: `**Check: the vote to confirm**`,
      exercise: {
        questions: [
          {
            prompt: "All 100 senators vote on a Supreme Court nominee. Without help from the vice president, what is the smallest number of yes votes that confirms the nominee?",
            answer: "51",
            acceptableAnswers: ["51", "fifty-one", "51 votes"],
            hint: "Confirmation takes a simple majority, not a two-thirds vote."
          }
        ]
      }
    },
    {
      id: 'govpres3-applied-2',
      type: 'multiple-choice' as const,
      content: `**Apply it: a party-line vote**`,
      exercise: {
        questions: [
          {
            question: "The Senate confirms a Supreme Court justice 52 to 48, with every senator voting along party lines. Which statement explains why both parties fight so hard over these votes?",
            options: [
              "Justices serve six-year terms, so each vote decides the Court's majority until the next election",
              "Justices can be removed by a later majority, so each party tries to lock in its choices early",
              "Justices serve for life, so one appointment can shape rulings long after the president leaves",
              "Justices must be confirmed again by each new Senate, so the first vote sets the pattern"
            ],
            correctAnswer: 2,
            explanation: "Life tenure is what raises the stakes. Article III judges serve during \"good Behaviour\" and can be removed only by impeachment and conviction. They face no fixed term and no second confirmation."
          }
        ]
      }
    }
  ]
}
