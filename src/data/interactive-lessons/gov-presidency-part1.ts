export const govPresidencyPart1Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres1-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 1 of 7: Core Concepts**

---

In this part you will learn:

- how a president is chosen and how long a president may serve
- which powers Article II grants
- how formal powers differ from informal powers
- why Hamilton defended a single executive in Federalist No. 70

> 🔑 Key idea: The Constitution gives the president a fairly short list of **formal powers**, such as the veto and command of the military. Presidents have added **informal powers**, such as executive orders and public persuasion, that appear nowhere in the text. Most exam questions about the presidency ask you to tell the two apart and to explain how the other branches respond.
      `
    },
    {
      id: 'govpres1-content',
      type: 'text' as const,
      content: `
## Choosing a President

Article II, Section 1 opens with the **Vesting Clause**: "The executive Power shall be vested in a President of the United States of America." Notice the word *a*. The framers chose one executive, not a council.

A president must be a natural-born citizen, at least 35 years old, and a resident of the United States for at least 14 years. The term is four years. Under the **22nd Amendment** (ratified in 1951), no one may be *elected* president more than twice. The two wins do not have to be consecutive: Grover Cleveland and Donald Trump each won, lost, and won again.

Voters in each state choose **electors**. A state has as many electors as it has members of Congress (House seats plus two senators), and Washington, D.C. has three, for a total of 538. A candidate needs a majority, 270. If nobody reaches 270, the 12th Amendment sends the choice to the House, which picks from the top three candidates. Each *state delegation* casts one vote, so Wyoming counts as much as California. The Senate picks the vice president.
      `
    },
    {
      id: 'govpres1-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: an election with no majority**`,
      exercise: {
        questions: [
          {
            question: "In a hypothetical election, three candidates win electoral votes and nobody reaches 270. What happens next?",
            options: [
              "The Senate chooses between the top two, with each senator casting one vote",
              "The House chooses among the top three, with each state delegation casting one vote",
              "The House chooses among the top three, with each member casting one vote",
              "The states hold a runoff election between the top two candidates"
            ],
            correctAnswer: 1,
            explanation: "The 12th Amendment sends the choice to the House, where each state delegation gets a single vote, so 26 states are needed to win. The Senate chooses the vice president, not the president, and the Constitution provides for no national runoff."
          }
        ]
      }
    },
    {
      id: 'govpres1-content-powers',
      type: 'text' as const,
      content: `
## What Article II Lets a President Do

| Power | The check built into it |
|---|---|
| Commander in chief of the armed forces | Only Congress can declare war and fund the military |
| Negotiate treaties | Two-thirds of the Senate must approve |
| Nominate judges, ambassadors and Cabinet secretaries | A Senate majority must confirm |
| Grant pardons for federal crimes | Cannot be used in cases of impeachment |
| Recommend laws and report on the state of the union | Congress decides what to pass |

Article II, Section 3 also sets a duty: the president "shall take Care that the Laws be faithfully executed." This **Take Care Clause** is the main basis for the president's authority to supervise federal agencies. It also cuts the other way, because critics cite it when a president declines to enforce a law.

Finally, Section 4 allows removal for "Treason, Bribery, or other high Crimes and Misdemeanors." The House impeaches (charges) by majority vote, and the Senate convicts by a two-thirds vote.
      `
    },
    {
      id: 'govpres1-input',
      type: 'input-boxes' as const,
      content: `**Check: qualifications and duties**`,
      exercise: {
        questions: [
          {
            prompt: "A candidate was born a U.S. citizen, is 50 years old, and moved back to the United States 10 years ago. She falls short of the residency rule in Article II. How many years of residence does it require?",
            answer: "14",
            acceptableAnswers: ["14", "fourteen", "14 years"],
            hint: "It is less than half of the minimum age of 35."
          },
          {
            prompt: "A president tells agencies to stop enforcing a valid law that he dislikes. Critics say he is violating a duty in Article II, Section 3. Name the clause: the ___ Clause.",
            answer: "Take Care",
            acceptableAnswers: ["Take Care", "Take Care Clause", "take care", "faithful execution"],
            hint: "It is named for two words in the phrase that ends \"that the Laws be faithfully executed.\""
          }
        ]
      }
    },
    {
      id: 'govpres1-content-2',
      type: 'text' as const,
      content: `
## Formal and Informal Powers

**Formal powers** are written in the Constitution: the veto and pocket veto, command of the military, treaties, appointments and pardons. (The veto is described in Article I, Section 7, where the Constitution explains how a bill becomes law.)

**Informal powers** grew out of practice:

- **Executive orders** tell executive branch officials how to carry out the law. They have legal force, but they must rest on the Constitution or on power Congress delegated.
- **Executive agreements** are deals with other countries made without a Senate vote.
- **Signing statements** explain how the president interprets a bill at the moment of signing it.
- **Bargaining and persuasion** win votes in Congress. Political scientist Richard Neustadt argued that presidential power is mainly "the power to persuade."
- **Going public** means appealing directly to voters so that they pressure Congress.

A quick test: can you point to words in the Constitution that grant the power? If so, it is formal.

## Federalist No. 70: Why One President?

Some Americans feared that a single executive would become a king. In **Federalist No. 70**, a required document, Alexander Hamilton answered that "Energy in the Executive is a leading character in the definition of good government." He named four ingredients of energy: **unity**, **duration**, **adequate support** and **competent powers**.

Unity matters most. One person can act with "decision, activity, secrecy, and dispatch," while a committee argues and delays. One person is also easier to hold responsible. In a council, Hamilton warned, members can hide their mistakes and blame one another.

Today, supporters of strong presidential control over the executive branch cite the Vesting Clause and Federalist No. 70. Their view is called the **unitary executive theory**.
      `
    },
    {
      id: 'govpres1-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the case for a single executive**`,
      exercise: {
        questions: [
          {
            question: "A convention delegate proposes a three-person executive committee so that no one person holds all executive power. Which reply is closest to Hamilton's argument in Federalist No. 70?",
            options: [
              "A committee would be too efficient, and Congress would lose its control over lawmaking",
              "A committee would act slowly, and its members could hide their mistakes by blaming each other",
              "A committee would represent the states unequally, so the Senate should pick its members",
              "A committee would be safer than one person, but only if its members served for life"
            ],
            correctAnswer: 1,
            explanation: "Hamilton defended unity for two reasons: one executive can act with energy, and one executive can be held responsible. He thought a plural executive would conceal faults and destroy responsibility."
          },
          {
            question: "A president's lawyers argue that because \"the executive Power\" belongs to \"a President,\" the president must be able to direct every official in the executive branch. Which idea does this argument express?",
            options: [
              "Unitary executive theory, based on the Vesting Clause",
              "Judicial review, based on the Supremacy Clause",
              "Federalism, based on the Tenth Amendment",
              "Popular sovereignty, based on the Preamble"
            ],
            correctAnswer: 0,
            explanation: "The unitary executive theory reads the Vesting Clause to place all executive power in one person, the president. The other ideas concern the courts, the states and the authority of the people."
          }
        ]
      }
    },
    {
      id: 'govpres1-input-2',
      type: 'input-boxes' as const,
      content: `**Check: treaties**`,
      exercise: {
        questions: [
          {
            prompt: "A president negotiates a treaty with Japan. If all 100 senators vote, how many must approve it?",
            answer: "67",
            acceptableAnswers: ["67", "67 senators", "sixty-seven", "two-thirds", "2/3", "two thirds"],
            hint: "Treaties need a supermajority. Multiply 100 by the required fraction and round up."
          }
        ]
      }
    },
    {
      id: 'govpres1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Decide whether each action uses a formal or an informal power.**`,
      exercise: {
        dropdowns: [
          {
            label: "The president vetoes a tax bill: ___",
            options: ["Formal power", "Informal power"]
          },
          {
            label: "The president orders federal agencies to buy only electric vehicles: ___",
            options: ["Formal power", "Informal power"]
          },
          {
            label: "The president signs a climate agreement with other nations without asking the Senate to vote: ___",
            options: ["Formal power", "Informal power"]
          }
        ],
        correctAnswers: ["Formal power", "Informal power", "Informal power"],
        hint1: "Article I, Section 7 describes this power in the text of the Constitution.",
        hint2: "The Constitution never mentions executive orders. They are implied by the executive power or delegated by Congress.",
        hint3: "Skipping the Senate means this is an executive agreement, not a treaty."
      }
    },
    {
      id: 'govpres1-applied-2',
      type: 'multiple-choice' as const,
      content: `**Apply it: term limits**`,
      exercise: {
        questions: [
          {
            question: "A president wins in 2016, loses in 2020 and wins again in 2024. How does the 22nd Amendment apply to this person?",
            options: [
              "The person may run once more, because the two terms were not consecutive",
              "The person has been elected twice, so the person cannot be elected president again",
              "The person may run again after sitting out at least one full term",
              "The person may run again if Congress approves by a two-thirds vote"
            ],
            correctAnswer: 1,
            explanation: "The 22nd Amendment says no person shall be elected president more than twice. It does not matter whether the terms are consecutive, and Congress cannot waive the limit. The amendment reflected concern about growing presidential power after Franklin Roosevelt won four elections."
          }
        ]
      }
    }
  ]
}
