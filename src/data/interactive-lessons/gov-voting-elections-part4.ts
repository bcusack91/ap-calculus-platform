export const govVotingElectionsPart4Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin4-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 4 of 7: Connections and Interactions**

---

In this part you will connect elections to:

- political parties
- interest groups
- the media and public opinion
- what government does after the votes are counted

> 🔑 Key idea: Elections are one of four **linkage institutions**, the channels that carry people's wishes to the government. The other three are political parties, interest groups and the media. All of them meet during a campaign.
      `
    },
    {
      id: 'govvotin4-content',
      type: 'text' as const,
      content: `
## Parties and Elections

Parties recruit candidates, write platforms, raise money, and register and mobilize voters.

Voters have become more loyal to parties over the past 50 years. One reason is **partisan sorting**: liberals have moved into the Democratic Party and conservatives into the Republican Party. In the 1960s both parties had liberal and conservative wings, so many voters were pulled in two directions. Fewer are now.

Two results follow:

- **Ticket-splitting has declined.** Fewer people vote for one party's presidential candidate and the other party's Senate candidate. Most states now choose the same party in both races.
- **Campaigns stress mobilization.** With fewer undecided voters, it often makes sense to get your own supporters to the polls.

Some voters are driven mostly by dislike of the other side. Political scientists call this **negative partisanship**.

## The Incumbency Advantage

Sorting helps explain why most House seats are safe for one party. The **incumbency advantage** adds to it. Officeholders are better known, raise money more easily, and can point to the constituents they have helped. That is why voters often say they dislike Congress but reelect their own member.
      `
    },
    {
      id: 'govvotin4-input',
      type: 'input-boxes' as const,
      content: `**Check: sorting and safe seats**`,
      exercise: {
        questions: [
          {
            prompt: "Over 50 years, conservatives leave one party and liberals leave the other until each party is more alike inside. What is this process called? Partisan ___.",
            answer: "sorting",
            acceptableAnswers: ["sorting", "Sorting", "partisan sorting", "party sorting"],
            hint: "It is like arranging cards by suit."
          }
        ]
      }
    },
    {
      id: 'govvotin4-content-2',
      type: 'text' as const,
      content: `
## Interest Groups and Elections

An **interest group** tries to influence policy but does not run its own candidates. During elections, groups use several tools.

| Tool | How it works |
|---|---|
| Endorsements and ratings | A group tells voters which candidates agree with it. Some publish letter grades |
| PAC donations | A group gives limited amounts directly to candidates |
| Independent spending | A super PAC spends unlimited amounts but cannot coordinate with a candidate |
| Mobilization | Members knock on doors, make calls and drive people to the polls |

Resources differ, and so does influence. AARP has tens of millions of older members, who vote at high rates. A business association may have few members but a great deal of money. A **single-issue group**, such as the National Rifle Association, can have influence far beyond its size, because its members may choose a candidate on that issue alone.

Groups also face the **free rider** problem. If a union wins higher pay for every worker, some people will enjoy the raise without joining. Groups respond with benefits for members only, such as discounts or insurance.
      `
    },
    {
      id: 'govvotin4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which tool is the group using?**`,
      exercise: {
        dropdowns: [
          {
            label: "A teachers' union offers rides to the polls on Election Day: ___",
            options: ["Endorsements and ratings", "PAC donations", "Independent spending", "Mobilization"]
          },
          {
            label: "A gun rights group gives every senator a grade from A to F: ___",
            options: ["Endorsements and ratings", "PAC donations", "Independent spending", "Mobilization"]
          }
        ],
        correctAnswers: ["Mobilization", "Endorsements and ratings"],
        hint1: "The goal is to raise turnout among supporters.",
        hint2: "Voters can use it as a shortcut."
      }
    },
    {
      id: 'govvotin4-content-3',
      type: 'text' as const,
      content: `
## The Media and Elections

The media influence elections less by telling people *what* to think than by telling them what to think *about*. This is **agenda setting**. If the news covers immigration every night, more voters will call it a top issue.

Coverage often treats elections as a **horse race**. Reports focus on who is ahead in the polls and who is gaining, not on qualifications and policies.

Today's media are divided. Many people choose outlets that match their views, which can strengthen the beliefs they already hold. Candidates can also skip reporters entirely. In 2024 both campaigns put their candidates on long podcasts to reach people who rarely watch the news.
      `
    },
    {
      id: 'govvotin4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which media effect is this?**`,
      exercise: {
        dropdowns: [
          {
            label: "A network spends an hour on poll numbers and never mentions the candidates' health plans: ___",
            options: ["Agenda setting", "Horse race coverage"]
          }
        ],
        correctAnswers: ["Horse race coverage"],
        hint1: "The focus is on who is winning."
      }
    },
    {
      id: 'govvotin4-content-4',
      type: 'text' as const,
      content: `
## Public Opinion and Elections

**Retrospective voting** connects opinion to results. Voters reward the party in power when times are good and punish it when times are bad. The 1992 Clinton campaign kept its staff focused with a sign that included the line "The economy, stupid."

**Presidential approval** matters even when the president is not on the ballot. Since World War II, the president's party has lost House seats in almost every midterm. The exceptions were 1998 and 2002, when the president was unusually popular. The pattern returned in 2026, when President Trump's party lost control of the House and the Senate.
      `
    },
    {
      id: 'govvotin4-content-policy',
      type: 'text' as const,
      content: `
## After the Election

Winners often claim a **mandate**, meaning that voters approved their whole program. The claim is strongest after a landslide. It is weak after a close race, when many people voted *against* the other side.

Policy also depends on who controls what:

- **Unified government:** one party holds the presidency, the House and the Senate. Major laws are more likely. Republicans used this position in 2025 to pass a large tax and spending law without Democratic votes.
- **Divided government:** control is split. Expect more vetoes, investigations and gridlock.

An official who has lost or cannot run again is a **lame duck** and has less influence, because others are already planning for the next person.
      `
    },
    {
      id: 'govvotin4-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: a claim of victory**`,
      exercise: {
        questions: [
          {
            question: "A president wins with 49 percent of the vote and says that Americans have approved every item in his plan. What is he claiming, and why is the claim weak?",
            options: [
              "A realignment, but one election does not prove that change will last",
              "A mandate, but a narrow win does not show support for every policy",
              "An endorsement, but only interest groups may endorse a candidate",
              "A filibuster, but only senators can use one to block a bill"
            ],
            correctAnswer: 1,
            explanation: "Claiming that voters approved an agenda is claiming a mandate. More than half of voters chose someone else here, and some of his supporters may have cared about only one issue or disliked his opponent."
          }
        ]
      }
    },
    {
      id: 'govvotin4-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: midterm patterns**`,
      exercise: {
        questions: [
          {
            question: "The president's party loses 30 House seats in a midterm election. Which explanation fits the usual pattern?",
            options: [
              "Voters may not vote for the president's party in a midterm election",
              "Midterms attract more voters than presidential elections always do",
              "Voters treat the midterm as a judgment on the sitting president",
              "The Constitution reduces the president's party in each midterm"
            ],
            correctAnswer: 2,
            explanation: "Midterms often act as a referendum on the president, which is a form of retrospective voting. Unhappy voters are more motivated to turn out. Turnout is lower in midterms, and no rule takes away seats."
          }
        ]
      }
    },
    {
      id: 'govvotin4-input-2',
      type: 'input-boxes' as const,
      content: `**Check: key terms**`,
      exercise: {
        questions: [
          {
            prompt: "One party wins the presidency, the House and the Senate. What is this situation called? ___ government.",
            answer: "unified",
            acceptableAnswers: ["unified", "Unified", "unified government"],
            hint: "It is the opposite of divided government."
          },
          {
            prompt: "A voter says Congress is terrible but reelects her own representative, who once helped her mother get veterans' benefits. Name the effect: the ___ advantage.",
            answer: "incumbency",
            acceptableAnswers: ["incumbency", "Incumbency", "incumbent", "incumbency advantage"],
            hint: "It belongs to the person already in office."
          }
        ]
      }
    },
    {
      id: 'govvotin4-content-5',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Parties organize, groups mobilize, the media set the agenda, and voters judge the party in power. Elections then decide whether government will be unified or divided.
      `
    },
    {
      id: 'govvotin4-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: connect two linkage institutions**`,
      exercise: {
        questions: [
          {
            question: "Which answer best explains how the media and interest groups *interact* during an election?",
            options: [
              "A group has a large membership, and news programs have large audiences that include many of those members",
              "A group donates money to a candidate, and the candidate uses the money to pay campaign workers",
              "A group runs ads about crime, news programs cover the ads, and voters start to rank crime as a top issue",
              "News programs report on the polls every day, and voters learn which candidate is leading in their state"
            ],
            correctAnswer: 2,
            explanation: "A good answer shows one institution affecting the other. Here the group's ads shape coverage, and coverage sets the agenda. The other answers describe a single institution or list two facts that are not connected."
          }
        ]
      }
    }
  ]
}
