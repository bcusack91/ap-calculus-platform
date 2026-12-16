export const govVotingElectionsPart7Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin7-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 7 of 7: AP Review**

---

In this part you will review:

- voting rights, turnout and models of voting
- elections, districts and money
- the three required cases about elections
- how to write a strong answer

> 🔑 Key idea: Four ideas cover most exam questions here. The right to vote grew. States shape access to it. Rules shape who wins. And political spending is treated as speech.
      `
    },
    {
      id: 'govvotin7-content',
      type: 'text' as const,
      content: `
## Voting Rights

- **15th** (race), **19th** (sex), **24th** (poll taxes), **26th** (age 18). The **17th** let voters choose senators.
- The **Voting Rights Act of 1965** enforced the 15th Amendment by suspending literacy tests and requiring preclearance. Preclearance has not been in use since *Shelby County v. Holder* (2013).

## Turnout

- Presidential elections draw more voters than midterms, and midterms draw more than most local elections.
- Older, better educated and wealthier citizens vote at higher rates.
- **Structural barriers** lower turnout: registration deadlines, short polling hours, limits on mail voting, and voting on a workday. In many other democracies, the government registers voters automatically.
- High **political efficacy** raises turnout.

## Models of Voting

| Model | The voter asks... |
|---|---|
| Rational choice | Which candidate is best for me? |
| Retrospective | How has the party in power done? |
| Prospective | Who will do better in the future? |
| Straight-ticket | Which party is mine? |

## The Electoral College

There are 538 electors, and 270 win. Almost every state is winner-take-all, so campaigns focus on swing states. If nobody reaches 270, the House decides, with one vote per state.
      `
    },
    {
      id: 'govvotin7-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: one voter, one model**`,
      exercise: {
        questions: [
          {
            question: "A voter marks every Republican on the ballot, from president to county clerk, without reading about the candidates. Which model fits best?",
            options: [
              "Retrospective voting",
              "Prospective voting",
              "Rational choice voting",
              "Straight-ticket voting"
            ],
            correctAnswer: 3,
            explanation: "The voter chooses by party for every office. Retrospective voters judge the recent past, prospective voters compare future plans, and rational choice voters weigh their own interests."
          }
        ]
      }
    },
    {
      id: 'govvotin7-input',
      type: 'input-boxes' as const,
      content: `**Check: turnout**`,
      exercise: {
        questions: [
          {
            prompt: "A state closes half its polling places, and the lines grow to three hours. The long lines are an example of a ___ barrier to voting.",
            answer: "structural",
            acceptableAnswers: ["structural", "Structural", "structural barrier"],
            hint: "It is built into the rules and the system, not into the voter's attitude."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-2',
      type: 'text' as const,
      content: `
## Congress and Districts

- **Incumbency advantage:** name recognition, casework, easier fundraising, and free official mail (the **franking privilege**).
- **Gerrymandering:** *packing* crowds opponents into a few districts, and *cracking* spreads them thin.
- **Primaries:** a *closed* primary is for registered party members. An *open* primary is for any voter.
- A **caucus** is a meeting where party members choose candidates.

## Campaign Money

- Contributions to candidates may be limited. Independent spending may not be (*Buckley*, *Citizens United*).
- BCRA (2002) banned soft money to national parties.
- A **PAC** gives limited amounts to candidates. A **super PAC** spends unlimited amounts but may not coordinate with a candidate.
      `
    },
    {
      id: 'govvotin7-content-realign',
      type: 'text' as const,
      content: `
## Realignment

A **realignment** is a lasting shift in which groups support which party. The clearest example is the **New Deal coalition** of 1932, which joined union members, city voters, white Southerners and later Black voters. It broke apart over civil rights in the 1960s.

Recent shifts, such as the split between voters with and without college degrees, may or may not last. Describe them as trends.
      `
    },
    {
      id: 'govvotin7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the situation to the term.**`,
      exercise: {
        dropdowns: [
          {
            label: "A group spends \\$50 million on ads without talking to any campaign: ___",
            options: ["Packing", "Super PAC", "Franking privilege", "Realignment"]
          }
        ],
        correctAnswers: ["Super PAC"],
        hint1: "It can spend without limit only if it stays independent."
      }
    },
    {
      id: 'govvotin7-content-3',
      type: 'text' as const,
      content: `
## Documents to Connect

All 13 required documents can appear on the exam. These are the most useful for elections:

- **Declaration of Independence:** government rests on "the consent of the governed."
- **Constitution and its amendments:** the Electoral College, voting rights and free speech.
- **Gettysburg Address:** "government of the people, by the people, for the people." Lincoln ties democracy to equality.
- **Federalist No. 10:** representatives filter public opinion, and a large republic controls factions.
- **Federalist No. 39:** the government mixes national and federal features. The people elect the House, while states have a role in choosing the president.
- **Brutus No. 1:** in a large republic, representatives will not know the people they serve.
- **Letter from Birmingham Jail:** Dr. King defends nonviolent direct action against unjust laws, including laws made by officials whom Black citizens were not allowed to elect.
      `
    },
    {
      id: 'govvotin7-content-4',
      type: 'text' as const,
      content: `
## Three Required Cases About Elections

| Case | Issue | Ruling |
|---|---|---|
| ***Baker v. Carr* (1962)** | Tennessee had not redrawn its districts since 1901, so city votes counted less | Federal courts may hear these claims under the Equal Protection Clause. This led to "one person, one vote" |
| ***Shaw v. Reno* (1993)** | North Carolina drew a long, thin district to create a Black majority | Voters may challenge a district that can be explained only by race |
| ***Citizens United v. FEC* (2010)** | A law limited political ads paid for by corporations and unions | Independent political spending is protected by the First Amendment |

Keep *Baker* and *Shaw* apart. *Baker* is about districts with unequal **populations**. *Shaw* is about districts drawn by **race**.
      `
    },
    {
      id: 'govvotin7-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the case**`,
      exercise: {
        questions: [
          {
            prompt: "A state has not redrawn its districts for 50 years. One has 600,000 people, and another has 60,000. Which required case opened the courts to a challenge like this?",
            answer: "Baker v. Carr",
            acceptableAnswers: ["Baker v. Carr", "Baker v Carr", "Baker", "Baker vs. Carr"],
            hint: "The problem is unequal population, not race."
          }
        ]
      }
    },
    {
      id: 'govvotin7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each required case to its constitutional basis.**`,
      exercise: {
        dropdowns: [
          {
            label: "Baker v. Carr (1962): ___",
            options: ["Equal protection, unequal population", "Equal protection, race in redistricting", "First Amendment, political spending"]
          },
          {
            label: "Shaw v. Reno (1993): ___",
            options: ["Equal protection, unequal population", "Equal protection, race in redistricting", "First Amendment, political spending"]
          }
        ],
        correctAnswers: ["Equal protection, unequal population", "Equal protection, race in redistricting"],
        hint1: "Tennessee had not redrawn its map in 60 years.",
        hint2: "North Carolina's district had a strange shape."
      }
    },
    {
      id: 'govvotin7-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: compare a new case**`,
      exercise: {
        questions: [
          {
            question: "In a case that is not on the required list, the Court strikes down a law that stopped corporations from buying ads about a ballot measure. Which required case has the most similar reasoning?",
            options: [
              "*Shaw v. Reno*, because both protect voters from districts drawn by race",
              "*Citizens United v. FEC*, because both protect political spending as speech",
              "*Baker v. Carr*, because both protect voters from districts of unequal size",
              "*Tinker v. Des Moines*, because both protect the speech of public school students"
            ],
            correctAnswer: 1,
            explanation: "Both cases treat spending on political messages as speech under the First Amendment. *Tinker* is also about speech, but it concerns students. For the comparison question, name the shared constitutional clause and then explain the link."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-5',
      type: 'text' as const,
      content: `
## Writing a Strong Argument: SCAR

- **S: State a claim** that answers the question and gives a reason.
- **C: Cite evidence**, such as a required document, a case or a law.
- **A: Apply it.** Explain how the evidence proves the claim.
- **R: Respond** to an opposing view.

*Example: Did the Voting Rights Act of 1965 change American democracy?*

- **S:** "Yes. The act made the promise of the 15th Amendment real in the South."
- **C:** "Black registration in Mississippi rose from about 7 percent in 1964 to about 60 percent in 1967."
- **A:** "Such a fast change shows that state barriers, not a lack of interest, had kept Black citizens from voting."
- **R:** "Some note that states still control many rules and that courts have since weakened the act. But literacy tests never returned, so its central achievement remains."
      `
    },
    {
      id: 'govvotin7-input-3',
      type: 'input-boxes' as const,
      content: `**Check: find the missing step**`,
      exercise: {
        questions: [
          {
            prompt: "A student states a claim and cites *Shaw v. Reno*, but never says how the case supports the claim. Which step of SCAR is missing?",
            answer: "Apply",
            acceptableAnswers: ["Apply", "A", "apply it", "applying", "apply the evidence"],
            hint: "It is the step that connects evidence to the claim."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-6',
      type: 'text' as const,
      content: `
## Mix-Ups to Avoid

- *Citizens United* did **not** let corporations give money directly to candidates for federal office.
- The Voting Rights Act is still law, but preclearance is not in use.
- The House chooses the president only when nobody has a majority of electoral votes.
- A **delegate** helps nominate a candidate at a party convention. An **elector** casts a vote in the Electoral College.
      `
    },
    {
      id: 'govvotin7-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: elections under pressure**`,
      exercise: {
        questions: [
          {
            question: "A candidate wins the national popular vote by 2 million votes but gets 260 electoral votes to her opponent's 278. What happens?",
            options: [
              "She becomes president, because she won the national popular vote",
              "The House chooses the president, because the results are in conflict",
              "Her opponent becomes president, because he has a majority of electors",
              "The states hold a new election, because neither side won both counts"
            ],
            correctAnswer: 2,
            explanation: "A candidate who reaches 270 electoral votes wins, whatever the popular vote. The House decides only when nobody has a majority, and there is no national runoff."
          }
        ]
      }
    },
    {
      id: 'govvotin7-content-7',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: On this topic, always connect a *rule* to a *result*. Closed primaries shape who is nominated. Winner-take-all shapes where candidates campaign. Voting laws shape who turns out. Protection for spending shapes whose message is heard.
      `
    }
  ]
}
