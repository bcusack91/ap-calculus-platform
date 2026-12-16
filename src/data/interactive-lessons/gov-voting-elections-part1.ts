export const govVotingElectionsPart1Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin1-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 1 of 7: Core Concepts**

---

In this part you will learn:

- how the right to vote grew, and how it has been limited
- who votes and why turnout changes
- four models of how people choose
- how the Electoral College works

> 🔑 Key idea: The Constitution now forbids denying the vote because of race, sex, age (18 and over) or failure to pay a poll tax. But states still run elections, so the *rules* for voting differ from state to state.
      `
    },
    {
      id: 'govvotin1-content',
      type: 'text' as const,
      content: `
## The Amendments That Expanded Voting

In 1789 each state decided who could vote, and most allowed only white men who owned property. These amendments changed that.

| Amendment | Year | What it did |
|---|---|---|
| 14th | 1868 | Made everyone born or naturalized in the United States a citizen |
| 15th | 1870 | Barred denying the vote because of race |
| 17th | 1913 | Let voters, not state legislatures, elect senators |
| 19th | 1920 | Barred denying the vote because of sex |
| 23rd | 1961 | Gave Washington, D.C. electoral votes |
| 24th | 1964 | Banned poll taxes in federal elections |
| 26th | 1971 | Lowered the voting age to 18 |

The 15th Amendment was widely ignored for almost a century. Southern states used **literacy tests**, **poll taxes**, whites-only primaries and violence to keep most Black citizens from voting.
      `
    },
    {
      id: 'govvotin1-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: which amendment?**`,
      exercise: {
        questions: [
          {
            question: "A state requires citizens to show a receipt for a \\$10 voting fee before they vote for members of Congress. Which amendment does this violate?",
            options: [
              "The 19th Amendment, which protects the right of women to vote",
              "The 24th Amendment, which bans poll taxes in federal elections",
              "The 17th Amendment, which lets voters elect their senators",
              "The 26th Amendment, which sets the voting age at 18 for all"
            ],
            correctAnswer: 1,
            explanation: "A fee for voting is a poll tax, and the 24th Amendment bans it in federal elections. In 1966 the Supreme Court used the 14th Amendment to ban poll taxes in state elections too."
          }
        ]
      }
    },
    {
      id: 'govvotin1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which amendment protects each voter?**`,
      exercise: {
        dropdowns: [
          {
            label: "A state refuses to register women: ___",
            options: ["15th", "19th", "24th", "26th"]
          },
          {
            label: "A state refuses to register 19-year-olds: ___",
            options: ["15th", "19th", "24th", "26th"]
          }
        ],
        correctAnswers: ["19th", "26th"],
        hint1: "This amendment was ratified in 1920 after a 72-year campaign.",
        hint2: "It was ratified during the Vietnam War, when 18-year-olds could be drafted but not vote."
      }
    },
    {
      id: 'govvotin1-content-2',
      type: 'text' as const,
      content: `
## The Voting Rights Act: 1965 to Today

Congress finally enforced the 15th Amendment with the **Voting Rights Act of 1965 (VRA)**, passed after state troopers attacked peaceful marchers in Selma, Alabama. The law did three main things:

- It suspended literacy tests.
- **Section 5** required places with a history of discrimination to get federal approval *before* changing their voting rules. This is called **preclearance**.
- **Section 2** banned voting rules that discriminate by race anywhere in the country.

The results were dramatic. In Mississippi, Black voter registration rose from about 7 percent in 1964 to about 60 percent in 1967.

The law is much weaker today. In *Shelby County v. Holder* (2013), the Supreme Court struck down the formula that decided which places needed preclearance, calling it outdated. Congress has not written a new formula, so **preclearance is no longer in use**. In *Louisiana v. Callais* (2026), the Court narrowed Section 2. Challengers must now show strong signs that a state *intentionally* discriminated when it drew its districts. Neither case is on the required list, but both help explain why voting rules are debated now.

## States Set Many of the Rules

States decide how people register, whether voters must show ID, how long polls stay open, and whether people may vote early or by mail. Rules that make voting harder are called **structural barriers**. Supporters of strict rules say they protect against fraud. Opponents say they keep eligible people from voting.
      `
    },
    {
      id: 'govvotin1-input',
      type: 'input-boxes' as const,
      content: `**Check: the Voting Rights Act**`,
      exercise: {
        questions: [
          {
            prompt: "Before 2013, some states had to get federal approval *before* they could change a voting rule. What was this requirement called?",
            answer: "preclearance",
            acceptableAnswers: ["preclearance", "Preclearance", "pre-clearance", "pre clearance"],
            hint: "The word means being approved, or cleared, ahead of time."
          }
        ]
      }
    },
    {
      id: 'govvotin1-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**What is the status of each rule today?**`,
      exercise: {
        dropdowns: [
          {
            label: "The preclearance requirement in the Voting Rights Act: ___",
            options: ["In force", "No longer in use"]
          }
        ],
        correctAnswers: ["No longer in use"],
        hint1: "Think about what the Court decided in 2013."
      }
    },
    {
      id: 'govvotin1-content-3',
      type: 'text' as const,
      content: `
## Who Votes?

**The type of election matters most.** About 64 percent of eligible voters took part in the 2024 presidential election. Midterms draw fewer: about 46 percent in 2022, and close to 49 percent in 2026 by early estimates. Local elections often draw far fewer. Midterms get less media attention, and campaigns do less to bring people out.

**Demographics matter too.** In 2024, about 75 percent of citizens aged 65 and older voted, compared with about 48 percent of those aged 18 to 24. People with more education and higher incomes vote at higher rates. Women have voted at slightly higher rates than men in every presidential election since 1984.

**Attitudes matter.** **Political efficacy** is the belief that your participation makes a difference. People with low efficacy often stay home.

## How Do Voters Decide?

The exam uses four models.

- **Rational choice:** voting for whatever is in your own best interest. *A nurse picks the candidate who promises to raise hospital pay.*
- **Retrospective:** judging the party in power by the recent past. *Prices have gone up, so a voter turns against the president's party.*
- **Prospective:** voting on predictions about the future. *A voter picks the candidate whose housing plan she expects to work.*
- **Straight-ticket:** voting for every candidate of one party.
      `
    },
    {
      id: 'govvotin1-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: models of voting**`,
      exercise: {
        questions: [
          {
            question: "Maria voted for the president four years ago. Now she votes against him because unemployment rose during his term. Which model fits?",
            options: [
              "Retrospective voting, because she is judging his record",
              "Prospective voting, because she is predicting his next term",
              "Straight-ticket voting, because she is loyal to one party",
              "Rational choice voting, because she is comparing new plans"
            ],
            correctAnswer: 0,
            explanation: "Maria looks back at what happened while the president was in office. Prospective voters look ahead, and straight-ticket voters choose one party for every office. Nothing here says that she compared plans."
          }
        ]
      }
    },
    {
      id: 'govvotin1-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the model or term**`,
      exercise: {
        questions: [
          {
            prompt: "A voter ignores the past four years and chooses the candidate whose climate plan seems most likely to succeed. Which model is this? ___ voting.",
            answer: "prospective",
            acceptableAnswers: ["prospective", "Prospective", "prospective voting"],
            hint: "The prefix \"pro\" means forward."
          },
          {
            prompt: "\"My vote won't change anything, so I never bother.\" This citizen has low political ___.",
            answer: "efficacy",
            acceptableAnswers: ["efficacy", "Efficacy", "political efficacy"],
            hint: "It is the belief that taking part makes a difference."
          }
        ]
      }
    },
    {
      id: 'govvotin1-content-5',
      type: 'text' as const,
      content: `
## Kinds of Elections

- In a **closed primary**, only voters registered with a party may help choose its nominee. In an **open primary**, any voter may take part in one party's primary.
- A **caucus** is a meeting where party members choose candidates or decide party business.
- The **general election** decides who takes office.
      `
    },
    {
      id: 'govvotin1-content-4',
      type: 'text' as const,
      content: `
## The Electoral College

The president is not chosen by the national popular vote. Each state gets electors equal to its House seats plus its two senators. Washington, D.C. gets three under the 23rd Amendment. The total is **538**, and a candidate needs **270** to win.

In 48 states and D.C., the statewide winner takes *all* the electoral votes. Maine and Nebraska give two to the statewide winner and one to the winner of each House district.

This **winner-take-all** rule has two big effects:

1. **Campaigns focus on swing states.** In 2024 there were seven. A candidate who is sure to win or lose a state has little reason to visit it.
2. **The popular vote winner can lose.** It has happened five times: 1824, 1876, 1888, 2000 and 2016.
      `
    },
    {
      id: 'govvotin1-content-6',
      type: 'text' as const,
      content: `
## Should It Change?

**Critics** say every vote should count the same, and that most states are ignored. **Defenders** say the system makes candidates win support across many states and respects the role of states in a federal system.

Abolishing it would take a constitutional amendment. Another idea is the **National Popular Vote Interstate Compact**. States that join agree to give their electors to the national popular vote winner, but only once states with 270 electoral votes have joined. By April 2026, 18 states and D.C. had joined, with 222 votes. Supporters say no amendment is needed, because Article II lets each state legislature decide how its electors are chosen.
      `
    },
    {
      id: 'govvotin1-input-3',
      type: 'input-boxes' as const,
      content: `**Check: do the math**`,
      exercise: {
        questions: [
          {
            prompt: "A state has 9 seats in the House. How many electoral votes does it have?",
            answer: "11",
            acceptableAnswers: ["11", "eleven", "11 votes"],
            hint: "Do not forget the senators."
          }
        ]
      }
    },
    {
      id: 'govvotin1-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: the debate**`,
      exercise: {
        questions: [
          {
            question: "Which statement correctly describes an argument in the debate over the Electoral College?",
            options: [
              "Defenders say that it guarantees victory to the winner of the national popular vote",
              "Defenders say that it makes candidates build support across many different states",
              "Critics say that it makes candidates spend too much time in states they cannot win",
              "Critics say that it can be abolished only by a ruling of the United States Supreme Court"
            ],
            correctAnswer: 1,
            explanation: "Building broad coalitions across states is a common defense. The popular vote winner has lost five times, campaigns skip states they cannot win, and ending the system would take an amendment, not a court ruling."
          }
        ]
      }
    }
  ]
}
