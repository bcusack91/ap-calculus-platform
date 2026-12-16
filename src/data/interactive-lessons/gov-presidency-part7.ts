export const govPresidencyPart7Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres7-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 7 of 7: AP Review**

---

In this part you will review:

- the few dates and documents worth knowing
- the key terms, grouped by idea
- how to answer a concept application question

> 🔑 Key idea: You can answer most exam questions about the presidency with three contrasts: formal or informal power, acting with Congress or acting alone, and an energetic executive or a limited one.
      `
    },
    {
      id: 'govpres7-content',
      type: 'text' as const,
      content: `
## Moments Worth Knowing

The exam rarely asks for a date by itself. Use these events as evidence.

| Year | Event | What it is evidence of |
|---|---|---|
| 1788 | Federalist No. 70 | The case for a single, energetic executive |
| 1797 | Washington leaves after two terms | Limits that began as custom |
| 1832 | Jackson vetoes the national bank | The veto as a tool for making policy |
| 1863 | Emancipation Proclamation | War powers used to make major change |
| 1939 | Executive Office of the President created | The growth of the White House staff |
| 1951 | 22nd Amendment ratified | Concern about growing presidential power |
| 1952 | Court blocks the steel mill seizure | Limits on acting without legal authority |
| 1973 | War Powers Resolution | Congress taking power back |
| 1974 | *United States v. Nixon* | Executive privilege is not absolute |
| 1987 | Senate rejects Robert Bork | Confirmation as a check |
| 2001 | Congress authorizes force after September 11 | Congress delegating broad power |
      `
    },
    {
      id: 'govpres7-input',
      type: 'input-boxes' as const,
      content: `**Check: use the evidence**`,
      exercise: {
        questions: [
          {
            prompt: "A president refuses to give prosecutors recordings of his conversations. A student cites *United States v. ___* (1974) to show that presidents cannot always keep such records secret. Fill in the blank.",
            answer: "Nixon",
            acceptableAnswers: ["Nixon", "United States v. Nixon", "US v. Nixon", "Richard Nixon"],
            hint: "The recordings in that case were about the Watergate cover-up."
          }
        ]
      }
    },
    {
      id: 'govpres7-content-2',
      type: 'text' as const,
      content: `
## Required Cases and the Presidency

None of the 14 required Supreme Court cases is mainly about the presidency. Two are useful anyway:

- ***Marbury v. Madison* (1803)** established judicial review. It is the reason courts can strike down a president's actions.
- ***McCulloch v. Maryland* (1819)** upheld implied powers and national supremacy. A stronger national government means a stronger executive branch too.

If the exam uses another case, such as *United States v. Nixon*, it will describe the facts and the ruling. Your job is to compare it with a required case.
      `
    },
    {
      id: 'govpres7-content-3',
      type: 'text' as const,
      content: `
## Key Terms by Group

**Formal powers:** veto, pocket veto (Congress cannot override it), treaties (two-thirds of the Senate), appointments (a Senate majority), pardons (federal crimes only, and never for impeachment), commander in chief.

**Informal powers:** executive order, executive agreement, signing statement, bargaining and persuasion, going public.

**Clauses in Article II:**

- *Vesting Clause:* places "the executive Power" in one president. It supports the unitary executive theory.
- *Take Care Clause:* the president must see that the laws are faithfully executed. It supports supervision of agencies.

**The president's team:** the Cabinet (heads of the 15 executive departments), the Executive Office of the President, and the White House staff. Cabinet secretaries need Senate confirmation. The chief of staff does not.

**Views of the office:**

- *Stewardship (Theodore Roosevelt):* a president may act unless a law forbids it.
- *Limited view (William Howard Taft):* a president may act only when the Constitution or a law allows it.

**Communication:** the bully pulpit, the nationally broadcast State of the Union address, and social media all let presidents set the agenda.
      `
    },
    {
      id: 'govpres7-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: documents side by side**`,
      exercise: {
        questions: [
          {
            question: "How do Federalist No. 70 and the 22nd Amendment reflect different concerns?",
            options: [
              "Federalist No. 70 worries about a weak executive, and the amendment worries about one who keeps power too long",
              "Federalist No. 70 worries about a strong executive, and the amendment worries about one who is elected too rarely",
              "Federalist No. 70 worries about a weak Congress, and the amendment worries about a Court that is too powerful",
              "Federalist No. 70 worries about state power, and the amendment worries about a lack of national unity"
            ],
            correctAnswer: 0,
            explanation: "Hamilton argued that a feeble executive means bad government. The 22nd Amendment came after FDR won four elections and reflects concern about the growth of presidential power."
          },
          {
            question: "A president's lawyers argue that she can fire the head of any agency because all executive power belongs to her. Which clause are they relying on most directly?",
            options: [
              "The Commerce Clause of Article I",
              "The Supremacy Clause of Article VI",
              "The Vesting Clause of Article II",
              "The Necessary and Proper Clause of Article I"
            ],
            correctAnswer: 2,
            explanation: "The Vesting Clause places the executive power in one president, which is the basis for the unitary executive theory. The other clauses concern Congress and the relationship between national and state law."
          }
        ]
      }
    },
    {
      id: 'govpres7-input-2',
      type: 'input-boxes' as const,
      content: `**Check: key terms**`,
      exercise: {
        questions: [
          {
            prompt: "A president signs a bill but announces that he will not enforce one section, which he considers unconstitutional. He announced this in a signing ___.",
            answer: "statement",
            acceptableAnswers: ["statement", "signing statement", "statements"],
            hint: "Critics say this works like vetoing part of a bill."
          },
          {
            prompt: "No constitutional rule limited Washington to two terms, but later presidents followed his example until FDR. Which amendment finally made it a rule? Give its number.",
            answer: "22nd",
            acceptableAnswers: ["22nd", "22", "Twenty-Second", "twenty second", "22nd Amendment"],
            hint: "It was ratified six years after FDR died."
          }
        ]
      }
    },
    {
      id: 'govpres7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each action to the part of Article II that supports it.**`,
      exercise: {
        dropdowns: [
          {
            label: "Moving troops to defend an ally: ___",
            options: ["Vesting Clause", "Commander in Chief Clause", "Treaty and Appointments Clauses", "Take Care Clause"]
          },
          {
            label: "Ordering an agency to carry out a law it has been ignoring: ___",
            options: ["Vesting Clause", "Commander in Chief Clause", "Treaty and Appointments Clauses", "Take Care Clause"]
          },
          {
            label: "Sending the Senate a nominee for the Supreme Court: ___",
            options: ["Vesting Clause", "Commander in Chief Clause", "Treaty and Appointments Clauses", "Take Care Clause"]
          }
        ],
        correctAnswers: ["Commander in Chief Clause", "Take Care Clause", "Treaty and Appointments Clauses"],
        hint1: "It concerns the armed forces.",
        hint2: "It is about making sure laws are faithfully executed.",
        hint3: "Both powers in this part are shared with the Senate."
      }
    },
    {
      id: 'govpres7-content-4',
      type: 'text' as const,
      content: `
## Answering a Concept Application Question

> *In 2012, after Congress failed to pass the DREAM Act, President Obama's Department of Homeland Security announced that it would not deport many immigrants who had been brought to the country as children. The program was called DACA.*
>
> *(A) Describe the presidential power at work. (B) Explain why a president might use it instead of waiting for Congress. (C) Explain how Congress could respond.*

**(A) Describe.** The president directed an executive agency to set enforcement priorities. This is an informal power. It rests on the executive power and on discretion that Congress gave the agency. DACA was a department memorandum, not a formal executive order, so "directive" or "executive action" is the safest wording.

**(B) Explain.** Give a reason and a link. *"When Congress is gridlocked, a president can still change policy by directing agencies, because that step needs no vote in Congress."*

**(C) Explain.** Name a check and say what it would do. *"Congress could refuse to fund the program, which would stop the agency from carrying it out."* Passing a law to end the program or to make it permanent also works.

> 🔑 Key takeaway: Name the power, say where it comes from, and name a check. If you can do those three things for any example, you are ready for questions about the presidency.
      `
    },
    {
      id: 'govpres7-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: both sides of the debate**`,
      exercise: {
        questions: [
          {
            question: "Which evidence best supports the claim that a strong presidency has been *good* for American democracy?",
            options: [
              "Nixon refused to release tapes about Watergate until the Supreme Court ordered him to do so",
              "Truman desegregated the armed forces by executive order in 1948, when Congress was unlikely to act",
              "Roosevelt ordered the removal that led to the imprisonment of Japanese Americans in 1942",
              "Taft argued that a president may act only when the Constitution or a law grants the power"
            ],
            correctAnswer: 1,
            explanation: "Truman's order advanced equality through presidential leadership. Watergate and the imprisonment of Japanese Americans are evidence of the dangers of executive power, and Taft argued for a limited presidency."
          },
          {
            question: "Which evidence best supports the claim that a strong presidency has been *harmful* to American democracy?",
            options: [
              "Presidents must ask the Senate to confirm judges, which gives one chamber too much influence",
              "Presidents have fought long wars without a declaration from Congress, which weakens a key check",
              "Presidents may serve only two elected terms, which keeps popular leaders from staying longer",
              "Presidents can be overridden by two-thirds of Congress, which makes the veto meaningless"
            ],
            correctAnswer: 1,
            explanation: "Article I gives Congress the power to declare war. If presidents decide alone, that check weakens. The other choices describe limits on the president, so they do not show a presidency that is too strong."
          }
        ]
      }
    }
  ]
}
