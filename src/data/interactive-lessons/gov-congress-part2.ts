export const govCongressPart2Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong2-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 2 of 7: Key Processes**

---

| In this part |
|---|
| How a bill becomes a law |
| What committees do |
| Special rules in the House and the Senate |
| The federal budget |

> 🔑 Key idea: A bill must survive many separate steps, and it can die at any one of them. Opponents need to win only once. Supporters need to win every time.
      `
    },
    {
      id: 'govcong2-content',
      type: 'text' as const,
      content: `
## From Bill to Law

1. **Introduction.** A member introduces the bill. Revenue bills must start in the House.
2. **Committee.** The bill goes to a committee on its subject. Members hold hearings, then **mark up** the bill by changing and adding to it. Most bills never leave this step.
3. **Floor debate and vote.** The full chamber debates and votes. Passage takes a simple majority.
4. **The other chamber.** The bill goes through the same steps there.
5. **Conference committee.** If the two versions differ, members of both chambers can meet to write one version. Both chambers must then pass identical text.
6. **The President.** The President has ten days (not counting Sundays) to act.

| The President... | Result |
|---|---|
| Signs the bill | It becomes law |
| Vetoes it | It returns to Congress, which can override with two-thirds of each chamber |
| Does nothing, and Congress stays in session | It becomes law without a signature |
| Does nothing, and Congress adjourns within the ten days | It dies. This is a **pocket veto**, and it cannot be overridden |

## Committees

The majority party picks every committee chair, so it controls which bills move.

| Type | Purpose |
|---|---|
| **Standing** | Permanent. Handles bills in one subject, such as House Ways and Means (taxes) or Senate Judiciary (judges) |
| **Select** | Usually temporary. Investigates a particular issue |
| **Joint** | Members of both chambers. Usually studies or reports |
| **Conference** | Temporary. Settles differences between House and Senate versions of one bill |
      `
    },
    {
      id: 'govcong2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: committees**`,
      exercise: {
        questions: [
          {
            question: 'A popular bill has 200 sponsors in the House, but the chair of the committee that received it never schedules a hearing. The session ends and the bill dies. What does this show?',
            options: [
              'Committee leaders act as gatekeepers, because most bills must get through a committee first',
              'Committee leaders can veto bills, because the Constitution gives them the same power as the President',
              'Committees only give advice, because the full House votes on every bill that is introduced',
              'Committees are chosen by the Senate, because each chamber must check the work of the other'
            ],
            correctAnswer: 0,
            explanation: 'Chairs, who come from the majority party, decide which bills get hearings and markups. Most bills die in committee without any vote at all. No committee has a veto under the Constitution, the full House never votes on most bills, and each chamber picks its own committees.'
          }
        ]
      }
    },
    {
      id: 'govcong2-input',
      type: 'input-boxes' as const,
      content: `**Name the committee**`,
      exercise: {
        questions: [
          {
            prompt: 'The House passes an infrastructure bill worth \\$400 billion, and the Senate passes one worth \\$550 billion. What kind of committee, with members from both chambers, works out a single version? (two words)',
            answer: 'conference committee',
            acceptableAnswers: ['conference committee', 'Conference Committee', 'Conference committee'],
            hint: 'It is temporary and exists for one bill.'
          }
        ]
      }
    },
    {
      id: 'govcong2-dropdown',
      type: 'dropdown-select' as const,
      content: `**What happens next?**`,
      exercise: {
        dropdowns: [
          {
            label: 'Congress sends the President a bill on a Monday. He does nothing, and Congress adjourns for the year four days later: ___',
            options: ['It becomes law without a signature', 'It dies by pocket veto', 'It goes to conference committee', 'It goes to the Supreme Court']
          },
          {
            label: 'Congress sends the President a bill. He does nothing for two weeks while Congress remains in session: ___',
            options: ['It becomes law without a signature', 'It dies by pocket veto', 'It goes to conference committee', 'It goes to the Supreme Court']
          },
          {
            label: 'The President vetoes a bill, and supporters want to pass it anyway. What share of each chamber do they need? ___',
            options: ['A simple majority', 'Three-fifths', 'Two-thirds', 'Three-fourths']
          }
        ],
        correctAnswers: ['It dies by pocket veto', 'It becomes law without a signature', 'Two-thirds'],
        hint1: 'Congress must still be in session for an unsigned bill to become law.',
        hint2: 'The ten-day limit has passed.',
        hint3: 'This is the same share Congress needs to propose a constitutional amendment.',
        explanation: 'A regular veto can be overridden by two-thirds of each chamber. A pocket veto cannot be overridden. If Congress stays in session and the President does nothing, the bill becomes law.'
      }
    },
    {
      id: 'govcong2-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: the Origination Clause**`,
      exercise: {
        questions: [
          {
            question: 'The House passes a small tax bill. The Senate removes most of the text, writes in a large new tax plan, and passes it. The House then agrees to the Senate version. Does this violate the rule that revenue bills must start in the House?',
            options: [
              'No, because the bill began in the House and the Senate may amend revenue bills',
              'Yes, because the Senate may only accept or reject a revenue bill without any changes',
              'No, because the rule was repealed when voters began to elect senators in 1913',
              'Yes, because only the House may vote on taxes, whichever chamber writes the bill'
            ],
            correctAnswer: 0,
            explanation: 'Article I, Section 7 says revenue bills "shall originate in the House of Representatives; but the Senate may propose or concur with Amendments as on other Bills." The framers wanted the chamber closest to voters to begin tax bills, but they still gave the Senate a full part in shaping them. The 17th Amendment did not change this rule.'
          }
        ]
      }
    },
    {
      id: 'govcong2-content-2',
      type: 'text' as const,
      content: `
## Rules That Belong to One Chamber

**House: rules help the majority move.**

- The **Speaker**, elected by the House, presides and has great influence over what reaches the floor.
- The **Rules Committee** sets the terms of debate for each bill, such as how long it lasts and which amendments are allowed.
- The **Committee of the Whole** is the entire House meeting under looser rules so that debate moves faster.
- A **discharge petition**, signed by a majority of members (218), forces a bill out of committee and onto the floor. It has been rare in most of the House's history, although several succeeded in 2025 and 2026.

**Senate: rules help individuals and the minority.**

- Most bills reach the floor by **unanimous consent**, so a single senator can slow things down.
- A **hold** is a senator's request to keep a bill or nominee off the floor.
- A **filibuster** prolongs debate in order to delay or prevent a vote.
- **Cloture** ends debate. For most bills it takes 60 votes. Nominations need only a majority.

## The Budget

Congress must approve all federal spending. This is its **power of the purse**.

| Type of spending | How it works | Examples |
|---|---|---|
| **Mandatory** | Required by existing law. Anyone who qualifies receives it, so it continues without a yearly vote | Social Security, Medicare, Medicaid |
| **Discretionary** | Congress approves it every year | Defense, education, infrastructure |

As the population ages, the cost of **entitlements** such as Social Security and Medicare rises. Unless taxes go up or the government borrows more, less money is left for discretionary programs.
      `
    },
    {
      id: 'govcong2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: the Senate**`,
      exercise: {
        questions: [
          {
            question: 'A bill has the support of 56 senators. The other 44 are determined to stop it and refuse to end debate. What is the most likely result?',
            options: [
              'The bill stalls, because ending debate on most bills takes 60 votes',
              'The bill passes, because 56 votes is a majority of the 100 senators',
              'The bill goes to the House Rules Committee, which can end the debate',
              'The bill passes, because the Vice President can end debate at any time'
            ],
            correctAnswer: 0,
            explanation: 'Passing a bill takes only a majority, but senators must first vote to end debate. Cloture takes 60 votes for most bills, so 44 determined opponents can block it. The Rules Committee that sets debate terms belongs to the House, and the Vice President votes only to break ties.'
          }
        ]
      }
    },
    {
      id: 'govcong2-input-2',
      type: 'input-boxes' as const,
      content: `**Name the procedure**`,
      exercise: {
        questions: [
          {
            prompt: 'Sixty senators vote to stop a filibuster and move to a final vote. What is this procedure called? (one word)',
            answer: 'cloture',
            acceptableAnswers: ['cloture', 'Cloture'],
            hint: 'The word comes from French and means "closing."'
          },
          {
            prompt: 'A committee chair refuses to act on a bill, so 218 House members sign a document that brings it to the floor. What did they sign? (two words)',
            answer: 'discharge petition',
            acceptableAnswers: ['discharge petition', 'Discharge petition', 'Discharge Petition', 'discharge'],
            hint: 'It "discharges" the committee from its duty.'
          }
        ]
      }
    },
    {
      id: 'govcong2-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: reading the budget**`,
      exercise: {
        questions: [
          {
            question: 'A graph shows Social Security and Medicare growing from one-third of federal spending to nearly one-half. Taxes and borrowing stay the same. What does this mean for programs like highways and education?',
            options: [
              'They face pressure to shrink, because less money is left for discretionary spending',
              'They are protected, because they are paid for automatically under existing law',
              'They grow at the same pace, because the Constitution requires a balanced budget',
              'They move to the states, because Congress may fund only entitlement programs'
            ],
            correctAnswer: 0,
            explanation: 'Social Security and Medicare are mandatory spending, so their cost rises with the number of people who qualify. If total spending cannot grow, discretionary programs such as highways and education have to absorb the difference. The Constitution does not require a balanced budget, and Congress may fund both kinds of programs.'
          }
        ]
      }
    },
    {
      id: 'govcong2-takeaway',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: The House is designed for majority rule, and the Senate is designed to protect the minority. When you explain why a bill failed, name the exact step that stopped it: committee, filibuster, a disagreement between chambers, or a veto.
      `
    }
  ]
}
