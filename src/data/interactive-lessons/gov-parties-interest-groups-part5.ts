export const govPartiesInterestGroupsPart5Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti5-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 5 of 7: Change Over Time**

---

| Section |
|---|
| Parties rise, fall and realign |
| Realignment or dealignment? |
| Money in politics: laws and court cases |
| How parties have adapted |

> 🔑 Key idea: The names Democrat and Republican are old, but what they stand for and who supports them have changed several times. The rules on campaign money have changed even more.
      `
    },
    {
      id: 'govparti5-content',
      type: 'text' as const,
      content: `
## Parties Rise, Fall and Realign

The Constitution does not mention parties, and George Washington warned against them. They formed anyway, within a few years.

**Federalists and Democratic-Republicans (1790s).** Hamilton's Federalists wanted a strong national government. Jefferson's followers wanted more power left to the states.

**Democrats and Whigs (1830s to 1850s).** Andrew Jackson's Democrats built the first mass party. Their rivals, the Whigs, won the presidency twice, with William Henry Harrison in 1840 and Zachary Taylor in 1848. They then split over slavery and collapsed.

**Republicans and Democrats (1850s to today).** The Republican Party began in 1854 to oppose the spread of slavery. It won the presidency with Abraham Lincoln in 1860.

The same two parties have competed ever since, but their supporters have not stayed the same. A lasting shift in party support is a **realignment**. The election that shows it is a **critical election**.

| Critical election | Crisis | Result |
|---|---|---|
| **1860** | Slavery | Republicans become a major party based in the North |
| **1932** | The Great Depression | Franklin Roosevelt's **New Deal coalition** of workers, city voters, Black voters and white Southerners makes Democrats the majority |

After the civil rights laws of the 1960s, white Southerners gradually moved to the Republicans. That change took decades and had no single critical election.
      `
    },
    {
      id: 'govparti5-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: What Counts as a Realignment?**`,
      exercise: {
        questions: [
          {
            question: "Which situation is the best example of a realignment?",
            options: [
              "A popular governor wins one election with votes from both parties",
              "A party loses ten seats in a midterm and wins them back two years later",
              "A candidate changes her position on trade during a hard primary race",
              "A large group of voters leaves one party and supports the other for decades"
            ],
            correctAnswer: 3,
            explanation: "A realignment is a *lasting* change in which groups support which party. One candidate's personal appeal, a normal swing in a midterm and a change in one candidate's position do not reshape the parties' coalitions."
          }
        ]
      }
    },
    {
      id: 'govparti5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each event to its result.**`,
      exercise: {
        dropdowns: [
          {
            label: "The Whig Party splits over slavery in the 1850s: ___.",
            options: ["Republicans become a major party", "Democrats become the majority for decades", "white Southerners move toward the Republicans"]
          },
          {
            label: "The Great Depression begins and Roosevelt responds: ___.",
            options: ["Republicans become a major party", "Democrats become the majority for decades", "white Southerners move toward the Republicans"]
          },
          {
            label: "Congress passes the civil rights laws of 1964 and 1965: ___.",
            options: ["Republicans become a major party", "Democrats become the majority for decades", "white Southerners move toward the Republicans"]
          }
        ],
        correctAnswers: ["Republicans become a major party", "Democrats become the majority for decades", "white Southerners move toward the Republicans"],
        hint1: "A new party filled the gap in the North.",
        hint2: "Think of the New Deal coalition.",
        hint3: "The change began in the 1960s and took decades.",
        explanation: "The collapse of the Whigs made room for the Republican Party. The Depression produced the New Deal coalition. The civil rights laws broke that coalition apart, as white Southerners slowly changed parties and Black voters became firmly Democratic."
      }
    },
    {
      id: 'govparti5-content-2',
      type: 'text' as const,
      content: `
## Realignment or Dealignment?

Not every change moves people from one party to the other. Some people leave parties altogether. **Dealignment** is a weakening of party loyalty. Voters call themselves independents, and some split their tickets.

The evidence is mixed.

- In 2025 a record 45 percent of adults told Gallup that they were independents. Only 27 percent named each party.
- But most of those independents lean toward one party and usually vote for it. Ticket-splitting is now rare.

So many Americans have dropped the *label* without changing the way they *vote*.

## Interest Groups Multiply

In the 1960s and 1970s the number of interest groups in Washington grew quickly. The national government was doing more, so there was more to influence. New movements for civil rights, consumers, women and the environment formed lasting organizations. Business groups grew in response.

Many modern groups are run by a professional staff. Members may send a donation each year and never attend a meeting.
      `
    },
    {
      id: 'govparti5-check-dealign',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Reading the Evidence**`,
      exercise: {
        questions: [
          {
            question: "A reporter writes, \"With 45 percent calling themselves independents, party loyalty is dead.\" Which fact is the best reply?",
            options: [
              "Most independents lean toward one party and usually vote for its candidates",
              "Most independents are too young to vote, so they do not affect elections",
              "Most independents belong to a third party that wins seats in Congress",
              "Most independents stopped voting when the two parties became polarized"
            ],
            correctAnswer: 0,
            explanation: "The label and the behavior do not match. Many people who call themselves independent vote much like partisans. Gallup surveys adults, not children, and independents are not a single party."
          }
        ]
      }
    },
    {
      id: 'govparti5-content-3',
      type: 'text' as const,
      content: `
## Money in Politics: Laws and Court Cases

The basic conflict is between two goals. One is preventing corruption and keeping elections fair. The other is protecting free speech.

**Congress sets limits.** After the Watergate scandal, Congress set limits on contributions to federal candidates and created the **Federal Election Commission (FEC)** to enforce the rules. In 2002 the **Bipartisan Campaign Reform Act (BCRA)** banned **soft money**, the unlimited donations that had been flowing to national parties. It also restricted some ads close to elections and required candidates to say, "I approve this message."

**The Court protects speech.** In 1976 the Court said that spending money on politics is a form of speech. Government may limit *contributions* to a candidate, because large gifts can lead to corruption. It may not limit most *spending*. In ***Citizens United v. FEC*** (2010), a required case, the Court applied this to groups. Corporations, associations and unions may spend freely on political messages if they act **independently** of candidates. The decision struck down part of BCRA. Super PACs soon followed.

**The trend continues.** In June 2026 the Court struck down limits on how much parties may spend in coordination with their own candidates.

One more thing has *not* changed. Corporations still may not give money directly to federal candidates, and individuals still face limits on what they may give to each candidate.
      `
    },
    {
      id: 'govparti5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: A Required Case** 🎯`,
      exercise: {
        questions: [
          {
            question: "A law bars a labor union from paying for its own ad about a candidate during the month before an election. Which required case most directly supports striking down the law?",
            options: [
              "Citizens United v. FEC, because independent political spending by unions and corporations is protected speech",
              "Schenck v. United States, because political ads create a clear and present danger near an election",
              "Baker v. Carr, because federal courts may hear challenges to the way that election districts are drawn",
              "United States v. Lopez, because Congress may not regulate any activity that takes place within one state"
            ],
            correctAnswer: 0,
            explanation: "Citizens United struck down a similar part of BCRA and protects independent spending by corporations, associations and unions. Schenck allowed limits on some speech in wartime. Baker is about redistricting. Lopez limited the commerce power and did not say that Congress can never regulate activity inside a state."
          }
        ]
      }
    },
    {
      id: 'govparti5-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Before 2002, donors could give unlimited amounts to national parties for \"party building.\" BCRA banned this kind of ___ money.",
            answer: "soft",
            acceptableAnswers: ["soft", "Soft", "soft money", "Soft money"],
            hint: "It is the opposite of \"hard.\""
          },
          {
            prompt: "A TV ad ends with the candidate saying, \"I approve this message.\" Which 2002 law requires this? (An abbreviation is fine.)",
            answer: "BCRA",
            acceptableAnswers: ["BCRA", "bcra", "Bipartisan Campaign Reform Act", "McCain-Feingold", "Bipartisan Campaign Reform Act of 2002"],
            hint: "The first word of its full name means \"supported by both parties.\""
          },
          {
            prompt: "A union collects voluntary donations from its members and gives limited amounts to candidates through a political action ___.",
            answer: "committee",
            acceptableAnswers: ["committee", "Committee", "PAC", "committee (PAC)"],
            hint: "It is abbreviated PAC."
          }
        ]
      }
    },
    {
      id: 'govparti5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Contributions and Spending**`,
      exercise: {
        questions: [
          {
            question: "Why has the Supreme Court allowed limits on contributions to candidates but not on independent spending?",
            options: [
              "Large gifts to a candidate may lead to corruption, while independent spending is treated as protected speech",
              "Gifts to a candidate are protected speech, while independent spending is a form of bribery under federal law",
              "Congress may regulate only gifts above one million dollars, and few people are able to spend that much",
              "The Constitution names contributions as a power of Congress but leaves all spending to the states"
            ],
            correctAnswer: 0,
            explanation: "The Court sees a risk that a large donor will expect favors from a candidate. It has said that the risk is much smaller when the spender acts independently. Critics of Citizens United disagree, and argue that a grateful candidate will know who paid for the ads. The Constitution does not mention campaign contributions."
          }
        ]
      }
    },
    {
      id: 'govparti5-content-4',
      type: 'text' as const,
      content: `
## How Parties Have Adapted

Parties have lost some of their old tools. They no longer control nominations, and outside groups can outspend them. They have adjusted.

- **They work with candidate-centered campaigns.** They provide data, staff and training.
- **They use technology.** Databases combine voting history with consumer information so that the party can send different messages to different voters.
- **They seek new coalitions.** They change their messages to attract groups that might switch.

In Congress, parties are stronger than they were fifty years ago. Members vote with their own party most of the time, and leaders have more control over what reaches the floor.

So parties are weaker in one way and stronger in another: less control over *who runs*, more unity among *those who win*.
      `
    },
    {
      id: 'govparti5-check-adapt',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Weaker or Stronger?**`,
      exercise: {
        questions: [
          {
            question: "Which pair of facts best supports the claim that parties are weaker in some ways and stronger in others?",
            options: [
              "Voters choose nominees in primaries, and members of Congress rarely vote against their party",
              "Voters choose nominees in primaries, and members of Congress often vote against their party",
              "Party leaders choose all nominees, and members of Congress rarely vote against their party",
              "Party leaders choose all nominees, and members of Congress have left the two major parties"
            ],
            correctAnswer: 0,
            explanation: "Primaries took the choice of nominees away from party leaders, which weakened them. Unity in Congress shows that parties have grown stronger there. The other pairs include at least one statement that is not true today."
          }
        ]
      }
    }
  ]
}
