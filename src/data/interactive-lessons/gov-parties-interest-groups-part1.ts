export const govPartiesInterestGroupsPart1Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti1-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 1 of 7: Core Concepts**

---

| Section |
|---|
| Parties and interest groups compared |
| Why there are only two major parties |
| What third parties accomplish |
| Types of interest groups and the free-rider problem |

> 🔑 Key idea: Both parties and interest groups connect people to government. A party tries to *win* elections and run the government. An interest group tries to *influence* whoever wins.
      `
    },
    {
      id: 'govparti1-content',
      type: 'text' as const,
      content: `
## Parties and Interest Groups Compared

Parties and interest groups are both **linkage institutions**, channels that carry people's preferences to policymakers. They do it in different ways.

| | Political party | Interest group |
|---|---|---|
| **Goal** | Win office and control government | Influence policy |
| **Candidates** | Nominates them under its own name | Supports candidates but does not nominate them |
| **Issues** | Takes positions on nearly everything | Usually focuses on one area |

## What Parties Do

- **Recruit candidates** and help them run.
- **Nominate** one candidate for each office.
- **Write a platform**, the official statement of what the party stands for.
- **Educate and mobilize voters**, for example by registering people and getting them to the polls.
- **Manage campaigns**, including raising money and planning media strategy.
- **Organize government.** In Congress, the majority party chooses the leaders and committee chairs.

The last job is easy to forget. Parties matter after the election as well as before it.
      `
    },
    {
      id: 'govparti1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Parties and Interest Groups**`,
      exercise: {
        questions: [
          {
            question: "What is the key difference between political parties and interest groups?",
            options: [
              "Interest groups nominate candidates, while parties lobby officials between elections",
              "Only parties may legally spend money to support candidates for federal office",
              "Parties operate only nationally, and interest groups operate only in the states",
              "Parties seek power by winning elections; interest groups seek to influence policy"
            ],
            correctAnswer: 3,
            explanation: "A party puts its own candidates on the ballot and tries to run the government. An interest group tries to affect policy no matter who wins. Interest groups also spend money in elections, and both kinds of organization work at the national and state levels."
          }
        ]
      }
    },
    {
      id: 'govparti1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Party Functions**`,
      exercise: {
        questions: [
          {
            question: "In March a party chairwoman persuades a popular mayor to run for Congress. In October the party sends volunteers to drive supporters to the polls. Which two party functions does this show?",
            options: [
              "Candidate recruitment and voter mobilization",
              "Platform writing and committee leadership",
              "Candidate nomination and amicus briefs",
              "Voter education and judicial appointments"
            ],
            correctAnswer: 0,
            explanation: "Persuading the mayor to run is recruitment. Driving supporters to the polls is mobilization. The scenario does not mention a platform or leadership in Congress. The mayor still has to win the nomination, and amicus briefs and court appointments are not party functions."
          }
        ]
      }
    },
    {
      id: 'govparti1-content-2',
      type: 'text' as const,
      content: `
## Why Only Two Major Parties?

Imagine an election for a legislature with 100 seats. The Green Party wins 15 percent of the vote in every district.

- Under **proportional representation**, used in many democracies, a party gets seats in proportion to its votes. The Greens would win about 15 seats.
- The United States mostly uses **single-member districts** with **winner-take-all** rules. Each district elects one person, and the candidate with the most votes wins. The Greens came first nowhere, so they would win zero seats.

Voters learn from this. Many who like a small party vote for a major one, because they do not want to "waste" their vote. The Electoral College has the same effect, since nearly every state gives all of its electors to one winner.

Other barriers add to the problem. States require many signatures to get on the ballot, and small parties have trouble raising money and getting into debates.

## What Third Parties Accomplish

Third parties rarely win, but they can matter in two ways.

**They raise issues.** In 1992 Ross Perot, a Texas businessman running as an independent, won almost 19 percent of the popular vote by talking about the federal deficit. He won no electoral votes. Both major parties then paid more attention to balancing the budget. This is also a barrier to third parties: once a major party adopts the idea, voters have less reason to support the small party.

**They can change who wins.** In 1912 former President Theodore Roosevelt ran as a Progressive and split the Republican vote, which helped Democrat Woodrow Wilson win.
      `
    },
    {
      id: 'govparti1-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Electoral Rules**`,
      exercise: {
        questions: [
          {
            prompt: "In Country X, a party that wins 20 percent of the vote receives about 20 percent of the seats in the legislature. Country X uses ___ representation.",
            answer: "proportional",
            acceptableAnswers: ["proportional", "Proportional", "proportional representation", "Proportional representation"],
            hint: "The seats are in proportion to the votes."
          },
          {
            prompt: "In 1992 an independent candidate won almost 19 percent of the vote by focusing on the deficit. Who was he?",
            answer: "Ross Perot",
            acceptableAnswers: ["Ross Perot", "Perot", "ross perot", "H. Ross Perot"],
            hint: "He was a businessman from Texas."
          }
        ]
      }
    },
    {
      id: 'govparti1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Third Parties** 🎯`,
      exercise: {
        questions: [
          {
            question: "A third party wins 18 percent of the vote in every House district and wins no seats. Which feature of U.S. elections explains this?",
            options: [
              "Single-member districts with winner-take-all rules, because only first place earns a seat",
              "Proportional representation, because seats are given out according to each party's votes",
              "Federal law, because only the two major parties may have candidates on House ballots",
              "The Constitution, because it requires a party to win half of the national vote for a seat"
            ],
            correctAnswer: 0,
            explanation: "In a winner-take-all district, second place earns nothing, so a party with steady but limited support can win no seats at all. Under proportional representation, 18 percent of the vote would earn about 18 percent of the seats. No federal law limits the ballot to two parties, and the Constitution does not mention parties."
          }
        ]
      }
    },
    {
      id: 'govparti1-content-3',
      type: 'text' as const,
      content: `
## Types of Interest Groups

| Type | What it wants | Examples |
|---|---|---|
| **Economic** | Benefits for an industry, a profession or workers | U.S. Chamber of Commerce, AFL-CIO, American Medical Association, National Association of Wheat Growers |
| **Public interest** | A benefit for people in general | Sierra Club, League of Women Voters |
| **Single-issue** | One cause | National Rifle Association, National Right to Life |

Some groups cross these lines. AARP works for Americans over 50 and also sells services to its members.

## The Free-Rider Problem

Suppose an environmental group wins a law that cleans up the air. Everyone breathes it, including people who never gave the group a dollar. So why join?

Someone who enjoys the benefit without helping to pay for it is a **free rider**. The problem is worst for large groups that seek benefits for everyone.

Groups fight back with **selective benefits**, which are available only to members. AARP offers travel discounts, insurance plans and a magazine. A professional association may offer training or a journal. People may join for the discount, and the group gains members, money and influence.
      `
    },
    {
      id: 'govparti1-check-freerider',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Free Riders**`,
      exercise: {
        questions: [
          {
            question: "Which person is a free rider?",
            options: [
              "A worker who gets a raise won by a union but does not pay to support the union",
              "A donor who gives money to a group but does not attend any of its meetings",
              "A member who joins a group only to receive its magazine and travel discounts",
              "A voter who supports a group's goals and pays dues to it every single month"
            ],
            correctAnswer: 0,
            explanation: "The worker receives the benefit without helping to pay for it. The donor and the monthly member both contribute. The person who joins for discounts is responding to selective benefits, and by paying dues that person is helping the group."
          }
        ]
      }
    },
    {
      id: 'govparti1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Why People Join**`,
      exercise: {
        questions: [
          {
            prompt: "A group gives insurance discounts only to people who pay dues. The group is using ___ benefits to attract members.",
            answer: "selective",
            acceptableAnswers: ["selective", "Selective", "selective benefits"],
            hint: "Only selected people, the members, can get them."
          }
        ]
      }
    },
    {
      id: 'govparti1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each group to its type.**`,
      exercise: {
        dropdowns: [
          {
            label: "A national organization of car makers asks for lower taxes on factories: ___.",
            options: ["economic", "public interest", "single-issue"]
          },
          {
            label: "An organization works for cleaner rivers that anyone may use: ___.",
            options: ["economic", "public interest", "single-issue"]
          },
          {
            label: "An organization works only on one question, gun rights: ___.",
            options: ["economic", "public interest", "single-issue"]
          }
        ],
        correctAnswers: ["economic", "public interest", "single-issue"],
        hint1: "The benefit goes to one industry.",
        hint2: "The benefit goes to people in general.",
        hint3: "The group cares about one cause.",
        explanation: "A group that seeks gains for an industry is economic. A group whose goal would benefit everyone is a public interest group. A group that puts all of its effort into one cause is a single-issue group."
      }
    },
    {
      id: 'govparti1-content-4',
      type: 'text' as const,
      content: `
## Putting It Together

| Question | Party | Interest group |
|---|---|---|
| How does it succeed? | Its candidates win | Its policy passes |
| What is its biggest structural problem? | Holding together a broad coalition | Free riders |
| How do election rules affect it? | Winner-take-all rules favor two big parties | It can work with either party |

Be ready for questions that describe an organization and ask which it is. The quickest test is whether it puts its own name on the ballot.
      `
    },
    {
      id: 'govparti1-check-last',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Party or Group?**`,
      exercise: {
        questions: [
          {
            question: "An organization runs ads, endorses candidates from both parties and asks members to call senators. It never has candidates of its own. What is it?",
            options: [
              "An interest group, because it tries to influence officials and does not nominate anyone",
              "A third party, because it supports candidates from both of the two major parties",
              "A major party, because it runs ads and tries to affect the result of elections",
              "A linkage institution only, because it is not a party or an interest group"
            ],
            correctAnswer: 0,
            explanation: "The organization influences elections and policy, but no one runs under its name, so it is an interest group. Third parties nominate their own candidates. Interest groups are one kind of linkage institution, so calling it a linkage institution only leaves out the correct label."
          }
        ]
      }
    }
  ]
}
