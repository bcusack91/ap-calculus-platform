export const govCongressPart7Data = {
  topicSlug: 'gov-congress',
  sections: [
    {
      id: 'govcong7-intro',
      type: 'text' as const,
      content: `
# 🏛️ Congress

**Part 7 of 7: AP Review**

---

| In this part |
|---|
| Turning points that still matter |
| The four required cases about Congress |
| Key terms |
| A sample free-response question |

> 🔑 Key idea: Unit 2 is 25 to 36 percent of the multiple-choice section, and Congress is a large part of it. Focus on how structure and rules shape results, because that is what most questions ask.
      `
    },
    {
      id: 'govcong7-content',
      type: 'text' as const,
      content: `
## Turning Points That Still Matter

| Year | Event | Why it still matters |
|---|---|---|
| 1787 | Great Compromise | Two chambers with different constituencies |
| 1819 | *McCulloch v. Maryland* | Implied powers |
| 1913 | 17th Amendment | Voters elect senators |
| 1917 and 1975 | Cloture adopted, then lowered to 60 votes | The filibuster can be ended, but not easily |
| 1929 | House size fixed at 435 by law | When a state gains seats, another loses them |
| 1962 | *Baker v. Carr* | Courts can hear redistricting cases |
| 1964 and 1965 | Civil Rights Act and Voting Rights Act | Congress responds to a social movement |
| 1973 | War Powers Resolution | A check on the President's use of troops |
| 1974 | Budget and Impoundment Control Act | Congress protects its power of the purse |
| 1993 | *Shaw v. Reno* | Limits on drawing districts by race |
| 1995 | *United States v. Lopez* | A limit on the Commerce Clause |
| 2025 | 43-day government-wide shutdown | Gridlock over spending |
      `
    },
    {
      id: 'govcong7-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: does the design still work?**`,
      exercise: {
        questions: [
          {
            question: "Which argument best supports the claim that the framers' design for Congress still works today?",
            options: [
              'Two chambers with different voters still force compromise, while broad powers let Congress respond to new problems',
              'Congress now passes most major laws by unanimous consent, as the framers hoped it would when they wrote Article I',
              'Political parties, which the framers wrote into Article I, still make sure that each branch checks the others',
              'Senators are still chosen by state legislatures, as the Great Compromise intended when it created the chamber'
            ],
            correctAnswer: 0,
            explanation: 'This argument points to real features: bicameralism and flexible powers under the Necessary and Proper Clause. Major bills rarely pass by unanimous consent, the Constitution never mentions political parties, and voters have chosen senators since 1913.'
          }
        ]
      }
    },
    {
      id: 'govcong7-content-2',
      type: 'text' as const,
      content: `
## The Four Required Cases About Congress

| Case | Facts | Holding | Use it for |
|---|---|---|---|
| ***McCulloch v. Maryland*** (1819) | Maryland taxed a national bank | Congress may create a bank, and states may not tax it | Implied powers, Supremacy Clause |
| ***Baker v. Carr*** (1962) | Tennessee's districts had very unequal populations | Federal courts may hear such claims | Fair representation, redistricting |
| ***Shaw v. Reno*** (1993) | North Carolina drew an oddly shaped majority-Black district | A district explained only by race can be challenged under equal protection | Racial gerrymandering |
| ***United States v. Lopez*** (1995) | A student took a gun to school and was charged under a federal law | Congress went beyond the commerce power | Federalism, limits on Congress |

**Do not mix up *Baker* and *Shaw*.** *Baker* is about **how many** people are in a district. *Shaw* is about **why** the lines were drawn as they were.

If the exam uses another case, such as *Rucho v. Common Cause* (2019) on partisan gerrymandering, it will give you a summary of the facts and ruling.
      `
    },
    {
      id: 'govcong7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: required cases**`,
      exercise: {
        questions: [
          {
            question: 'Congress creates a national student loan bank, and a state tries to tax every loan it makes. What would McCulloch v. Maryland suggest?',
            options: [
              'Congress may create the bank as a means to its listed powers, and the state may not tax it',
              'Congress may not create the bank, because banking is not a listed power in Article I',
              'Congress may create the bank, but the 10th Amendment lets the state tax it',
              'Congress may not create the bank, because judicial review belongs only to the states'
            ],
            correctAnswer: 0,
            explanation: "The case upheld Congress's implied power to create a bank and struck down Maryland's tax under the Supremacy Clause. Both parts fit this situation. The Court rejected the argument that an unlisted power cannot exist, and it rejected the state's claim that it could tax a federal institution."
          },
          {
            question: 'A state has two districts of equal population. One of them has a strange shape that can be explained only by the race of its voters. Which required case applies, and why?',
            options: [
              'Shaw v. Reno, because the question is why the lines were drawn',
              'Baker v. Carr, because the question is how many people live in each district',
              'Shaw v. Reno, because the Constitution bans any district with an unusual shape',
              'Baker v. Carr, because it held that partisan maps violate equal protection'
            ],
            correctAnswer: 0,
            explanation: 'The populations are equal, so Baker and one person, one vote are not the issue. Shaw allows an equal protection challenge when race alone explains the lines. An unusual shape is evidence, not a violation by itself, and Baker did not decide anything about partisan maps.'
          }
        ]
      }
    },
    {
      id: 'govcong7-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "\"The power to tax involves the power to destroy,\" wrote Chief Justice Marshall in 1819, when he struck down a state tax on the national bank. Name the case.",
            answer: "McCulloch v. Maryland",
            acceptableAnswers: ["McCulloch", "McCulloch v. Maryland", "McCulloch v Maryland", "McCulloch vs. Maryland", "McCulloch vs Maryland"],
            hint: "The second name is the state that passed the tax."
          },
          {
            prompt: "City voters in Tennessee sued because rural districts with far fewer people had the same number of seats. In 1962 the Supreme Court ruled that federal courts could hear the case. Name the case.",
            answer: "Baker v. Carr",
            acceptableAnswers: ["Baker", "Baker v. Carr", "Baker v Carr", "Baker vs. Carr", "Baker vs Carr"],
            hint: "Charles, the voter who sued, has a last name that is also a job in a bread shop."
          },
          {
            prompt: "White voters in North Carolina sued over a long, narrow district drawn after the 1990 census. In 1993 the Court let the challenge go forward. Which clause of the 14th Amendment did the voters use?",
            answer: "Equal Protection Clause",
            acceptableAnswers: ["Equal Protection", "Equal Protection Clause", "the Equal Protection Clause"],
            hint: "It is the clause about treating people the same under the law."
          }
        ]
      }
    },
    {
      id: 'govcong7-content-3',
      type: 'text' as const,
      content: `
## Key Terms

Cover the right column and test yourself.

| Term | Meaning |
|---|---|
| **Enumerated and implied powers** | Listed in Article I; drawn from the Necessary and Proper Clause |
| **Power of the purse** | Congress controls federal spending |
| **Mandatory and discretionary spending** | Required by existing law; approved each year |
| **Markup** | A committee revises a bill |
| **Conference committee** | Settles House and Senate differences on a bill |
| **Discharge petition** | 218 House members force a bill out of committee |
| **Unanimous consent, hold** | Senate agreement to bring up a bill; one senator's objection |
| **Filibuster, cloture** | Delay by extended debate; a 60-vote motion to end it |
| **Pork barrel, logrolling** | Money for a local project; trading votes |
| **Trustee, delegate, politico** | Own judgment; voters' wishes; a mix |
| **Reapportionment, redistricting** | Dividing House seats among states; drawing district lines |
| **Gerrymandering (cracking, packing)** | Drawing lines for advantage (splitting voters, concentrating voters) |
| **Divided government** | The presidency and at least one chamber are held by different parties |
| **Polarization, gridlock** | Parties far apart; no action for lack of agreement |
| **Lame duck** | An official near the end of a final term |
| **Oversight** | Congress checks how the executive branch carries out laws |
      `
    },
    {
      id: 'govcong7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each law to the part of Article I that supports it.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A law sets safety rules for trucks that carry goods between states: ___',
            options: ['Commerce Clause', 'Necessary and Proper Clause', 'Power to declare war', 'Origination Clause']
          },
          {
            label: 'A law creates a training academy for officers, to help Congress carry out its power to raise an army: ___',
            options: ['Commerce Clause', 'Necessary and Proper Clause', 'Power to declare war', 'Origination Clause']
          },
          {
            label: 'A joint resolution says that a state of war exists with another country: ___',
            options: ['Commerce Clause', 'Necessary and Proper Clause', 'Power to declare war', 'Origination Clause']
          }
        ],
        correctAnswers: ['Commerce Clause', 'Necessary and Proper Clause', 'Power to declare war'],
        hint1: 'Trucks crossing state lines are part of trade among the states.',
        hint2: 'The academy is a means to a listed power.',
        hint3: 'Congress last used this power in 1942.',
        explanation: 'Trade across state lines falls under the Commerce Clause. Creating something unlisted in order to carry out a listed power falls under the Necessary and Proper Clause. Only Congress can declare war.'
      }
    },
    {
      id: 'govcong7-content-4',
      type: 'text' as const,
      content: `
## Sample Question: Concept Application

> *In October 2013 the Republican-controlled House refused to pass a spending bill that paid for the Affordable Care Act. The Democratic-controlled Senate and President Obama refused to remove the money. Much of the government shut down for 16 days.*
>
> *(A) Describe the congressional power at the center of this dispute.*
> *(B) Explain how divided government contributed to the shutdown.*
> *(C) Explain how a member acting as a delegate would decide how to vote on a bill to end the shutdown.*

**(A)** "The dispute was about the power of the purse. Congress must approve federal spending, and without that approval many agencies cannot operate."

**(B)** "Republicans controlled the House, and Democrats controlled the Senate and the presidency. Because each side could block the other, and the parties strongly disagreed about the health law, neither could pass its own plan. The result was gridlock."

**(C)** "A delegate votes the way constituents want. A member whose district had many furloughed federal workers would probably vote to reopen the government, even if she personally opposed the health law."

Notice the verbs. *Describe* needs one accurate statement of the idea. *Explain* needs a *because*.

> 🔑 Key takeaway: The framers made Congress powerful but hard to move. Link a structure or a rule to a result, and you will have answered most questions about Congress.
      `
    },
    {
      id: 'govcong7-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: the opposing view**`,
      exercise: {
        questions: [
          {
            question: "Which argument best supports the claim that the framers' design for Congress no longer works well?",
            options: [
              'Polarized parties, safe seats and the 60-vote rule cause gridlock, so power moves to the President',
              'Congress meets only once every two years, as the Constitution requires, so problems pile up',
              'The House now has more members than the Constitution allows, so each one has less influence',
              'Congress holds too much power, since no other branch can check the laws that it passes'
            ],
            correctAnswer: 0,
            explanation: "This argument names real conditions the framers did not plan for and links them to a result: when Congress cannot act, presidents use executive orders. The Constitution requires Congress to meet at least once a year, the House's size of 435 is set by law within constitutional limits, and presidents and courts do check Congress."
          }
        ]
      }
    }
  ]
}
