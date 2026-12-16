export const govPresidencyPart5Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres5-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 5 of 7: Change Over Time**

---

In this part you will learn:

- how Jackson and Lincoln stretched the office
- how Theodore Roosevelt and Taft disagreed about presidential power
- why critics later spoke of an "imperial presidency"

> 🔑 Key idea: Article II has barely changed since 1789, but the presidency has changed enormously. Most of the growth came during wars and crises. After each one, Americans argued about whether the president had gone too far.
      `
    },
    {
      id: 'govpres5-content',
      type: 'text' as const,
      content: `
## The Early Presidency

George Washington set customs that the Constitution does not mention. He met with a Cabinet, and he left after two terms. Early presidents used the veto sparingly and mostly let Congress lead.

**Andrew Jackson** (1829 to 1837) changed that. He said he spoke for the whole people. He vetoed 12 bills, more than all six earlier presidents combined (10), and he often did so because he disagreed with the policy, not only because he thought a bill unconstitutional. His 1832 veto of the national bank became the main issue in that year's election, which he won. After Jackson, the veto was a tool for shaping laws.

## Lincoln and the Civil War

**Abraham Lincoln** used power no president had claimed before. When the war began in 1861, Congress was not in session. Lincoln blockaded Southern ports and suspended the writ of *habeas corpus*, the right to make the government justify a detention in court. The Constitution mentions suspending it in Article I, which covers Congress, so critics said Lincoln had no such power. Congress later approved it.

On January 1, 1863, Lincoln issued the **Emancipation Proclamation**, a required document for the exam. He based it on his power as commander in chief and called it a war measure. It declared free the enslaved people in areas still in rebellion. It did not apply to loyal slave states such as Kentucky. Slavery ended everywhere only with the 13th Amendment in 1865, which Congress proposed and the states ratified.
      `
    },
    {
      id: 'govpres5-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: Jackson and Lincoln**`,
      exercise: {
        questions: [
          {
            question: "How did Andrew Jackson change the way presidents used the veto?",
            options: [
              "He vetoed bills because he disagreed with the policy, giving presidents more say over laws",
              "He stopped using the veto, arguing that only courts may judge whether a law is valid",
              "He vetoed parts of spending bills, beginning the line-item veto that presidents use today",
              "He vetoed only unconstitutional bills, following the custom set by George Washington"
            ],
            correctAnswer: 0,
            explanation: "Earlier presidents had vetoed few bills, mostly on constitutional grounds. Jackson used the veto to fight for his own policy goals, so Congress had to consider the president's views while writing laws. No president has a line-item veto."
          },
          {
            question: "Why did ending slavery throughout the United States require the 13th Amendment as well as the Emancipation Proclamation?",
            options: [
              "The proclamation was struck down by the Supreme Court before the war ended",
              "The proclamation applied only to slave states that had stayed in the Union",
              "The proclamation was a war measure that covered only areas in rebellion",
              "The proclamation was a treaty that the Senate had refused to approve in 1863"
            ],
            correctAnswer: 2,
            explanation: "Lincoln acted as commander in chief, so his order reached only places fighting against the Union. The amendment abolished slavery permanently and nationwide."
          }
        ]
      }
    },
    {
      id: 'govpres5-input',
      type: 'input-boxes' as const,
      content: `**Check: the source of the power**`,
      exercise: {
        questions: [
          {
            prompt: "Lincoln justified the Emancipation Proclamation with his power as the head of the armed forces. Which constitutional role is that? Commander in ___.",
            answer: "chief",
            acceptableAnswers: ["chief", "commander in chief", "commander-in-chief"],
            hint: "Article II, Section 2 gives this role to the president."
          }
        ]
      }
    },
    {
      id: 'govpres5-content-2',
      type: 'text' as const,
      content: `
## Two Theories of Presidential Power

In the early 1900s, two presidents who had been friends gave opposite answers to the same question: *What may a president do when the law says nothing?*

| | Theodore Roosevelt | William Howard Taft |
|---|---|---|
| **Theory** | Stewardship | Limited, literal reading |
| **Rule** | A president may do anything for the public good that the Constitution and laws do not *forbid* | A president may do only what the Constitution or a law *grants* |
| **Example** | Protected millions of acres of public land | Asked Congress for a law to confirm his authority to protect land |

Presidents since then have mostly acted more like Roosevelt. But Taft's question, "Where is your authority?", is still the one courts ask.

## The Modern Presidency

Woodrow Wilson (1913 to 1921) made speaking to the public a regular tool. He delivered his annual message to Congress in person, which no president had done since John Adams.

Franklin Roosevelt (1933 to 1945) then rebuilt the office around national leadership. Not everything worked. In 1937 he proposed adding up to six justices to a Supreme Court that had struck down parts of his New Deal. Even many Democrats saw this **court-packing plan** as an attack on judicial independence, and it died in the Senate.

Roosevelt also broke Washington's two-term custom by winning four elections. The **22nd Amendment** (1951) turned the custom into law. The College Board treats it as evidence of public concern about growing presidential power.
      `
    },
    {
      id: 'govpres5-input-2',
      type: 'input-boxes' as const,
      content: `**Check: reactions to FDR**`,
      exercise: {
        questions: [
          {
            prompt: "Roosevelt's 1937 proposal to add justices who would support his programs is known as the court-___ plan.",
            answer: "packing",
            acceptableAnswers: ["packing", "court-packing", "court packing"],
            hint: "Think of filling a suitcase."
          },
          {
            prompt: "Which amendment shows public concern about presidents holding power too long? Give its number.",
            answer: "22nd",
            acceptableAnswers: ["22nd", "22", "Twenty-Second", "twenty second", "22nd Amendment"],
            hint: "It was ratified in 1951."
          }
        ]
      }
    },
    {
      id: 'govpres5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Whose view of the presidency does each statement match?**`,
      exercise: {
        dropdowns: [
          {
            label: "\"No law stops me from protecting this forest, so I will.\": ___",
            options: ["Theodore Roosevelt", "William Howard Taft", "Woodrow Wilson"]
          },
          {
            label: "\"Show me the law that gives me this power, or I cannot act.\": ___",
            options: ["Theodore Roosevelt", "William Howard Taft", "Woodrow Wilson"]
          },
          {
            label: "\"I will deliver my message to Congress in person so that the whole country hears it.\": ___",
            options: ["Theodore Roosevelt", "William Howard Taft", "Woodrow Wilson"]
          }
        ],
        correctAnswers: ["Theodore Roosevelt", "William Howard Taft", "Woodrow Wilson"],
        hint1: "He believed presidents could act unless something forbade it.",
        hint2: "He believed presidents needed a specific grant of power.",
        hint3: "He revived a practice last used by John Adams.",
        explanation: "The statements in quotation marks are written for this exercise. They sum up each view and are not real quotations."
      }
    },
    {
      id: 'govpres5-content-3',
      type: 'text' as const,
      content: `
## The "Imperial Presidency"

In 1973 historian Arthur Schlesinger Jr. published *The Imperial Presidency*. He argued that presidents had taken over powers the framers gave to Congress, above all the power to go to war. Korea and Vietnam were fought without formal declarations of war, and Watergate showed how far a president might go in secret.

Congress fought back in the 1970s with the War Powers Resolution and the Budget and Impoundment Control Act. Did it work? The answer is mixed:

- **After September 11, 2001,** George W. Bush expanded surveillance and detained suspected terrorists at Guantánamo Bay. Courts limited some of these actions.
- **In 2011,** Barack Obama ordered airstrikes in Libya without asking Congress.
- **In 2019,** Donald Trump declared a national emergency to move military money to a border wall after Congress refused the full amount he wanted.
- **In 2022,** Joe Biden announced a plan to cancel student loans. The Supreme Court struck it down in 2023 because Congress had not clearly authorized it.

Presidents of both parties appear on this list. That is a useful point for an argument essay: the growth of presidential power is a feature of the modern office, not of one party.

> 🔑 Key takeaway: Crises expand the presidency, reactions trim it, and the long-run trend has been upward. Roosevelt and Taft named the two sides of a debate that continues today.
      `
    },
    {
      id: 'govpres5-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: did the framers want this?**`,
      exercise: {
        questions: [
          {
            question: "A writer claims that the modern presidency breaks with the framers' design. Which evidence best supports the claim?",
            options: [
              "The framers created one executive, yet presidents now share power with an elected council",
              "The framers let Congress declare war, yet presidents now start conflicts without a declaration",
              "The framers let presidents make laws alone, yet presidents now need Congress to pass them",
              "The framers set a two-term limit in 1787, yet presidents now serve as long as voters allow"
            ],
            correctAnswer: 1,
            explanation: "Article I gives Congress the power to declare war, but presidents have sent troops into major conflicts without a declaration. The other choices reverse the facts: there is no council, presidents never could make laws alone, and the term limit came in 1951."
          },
          {
            question: "Another writer replies that the modern presidency fits the framers' design. Which evidence best supports this reply?",
            options: [
              "Federalist No. 70 called for a weak executive, and modern presidents have stayed within that limit",
              "Brutus No. 1 called for a powerful president, and the framers accepted the advice in writing Article II",
              "Article II lists every action a president may take, and modern presidents have never gone beyond it",
              "Federalist No. 70 called for an energetic executive, and courts and Congress can still check presidents"
            ],
            correctAnswer: 3,
            explanation: "Hamilton wanted an executive able to act with energy, and the checks in the Constitution still operate. Brutus was an Anti-Federalist who feared concentrated power, and Article II is brief and general, not a complete list."
          }
        ]
      }
    }
  ]
}
