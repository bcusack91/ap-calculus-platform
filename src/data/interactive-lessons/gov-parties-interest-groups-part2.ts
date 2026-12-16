export const govPartiesInterestGroupsPart2Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti2-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 2 of 7: Key Processes**

---

| Section |
|---|
| How parties are organized |
| How candidates are nominated |
| Lobbying |
| Using the courts and elections |

> 🔑 Key idea: Voters, not party leaders, now choose most nominees. Interest groups look for the place where they have the best chance: Congress, an agency, a court or an election.
      `
    },
    {
      id: 'govparti2-content',
      type: 'text' as const,
      content: `
## How Parties Are Organized

American parties are loose networks, not armies. There are national, state and local organizations, and none can simply give orders to the others.

- The **national committees**, the Democratic National Committee (DNC) and Republican National Committee (RNC), raise money, shape the party's message and run the national convention.
- The **congressional campaign committees** recruit and fund candidates for the House and Senate.
- **State and local parties** register voters and organize volunteers.

## How Candidates Are Nominated

Until the early 1970s, party leaders had great influence over presidential nominations. Now voters decide in state contests.

- A **primary** is an election in which voters choose a party's nominee.
- A **caucus** is a meeting where party members discuss and choose candidates. It takes more time than voting, so fewer people take part.

States set their own rules about who may vote in a primary.

| Type | Who may vote |
|---|---|
| **Closed** | Only voters registered with that party |
| **Open** | Any registered voter, choosing one party's ballot |

A few states use a mix. Some let independents, but not members of the other party, take part.

Contests run from winter to June of the election year. Early wins bring attention and donations. By the time of the **national convention** in the summer, the winner is usually known. So the modern convention mainly confirms the nominee, adopts the platform and puts on a show for television.
      `
    },
    {
      id: 'govparti2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Types of Primaries**`,
      exercise: {
        questions: [
          {
            question: "A state lets every registered voter, whatever his or her party, choose either party's ballot on primary day. What kind of contest is this?",
            options: [
              "A closed primary election",
              "An open primary election",
              "A semi-closed primary election",
              "A caucus meeting"
            ],
            correctAnswer: 1,
            explanation: "In an open primary, any registered voter may choose one party's ballot. A closed primary is limited to voters registered with the party. A semi-closed primary lets independents in but keeps out members of the other party. A caucus is a meeting."
          }
        ]
      }
    },
    {
      id: 'govparti2-content-2',
      type: 'text' as const,
      content: `
## Candidate-Centered Campaigns

A century ago, voters thought mainly about the party. Today the focus is usually on the person: the candidate's story, personality and social media presence. This is called a **candidate-centered campaign**.

It has consequences for parties. A candidate who is famous, rich or good at raising money online may win the nomination without help from party leaders. Once in office, that person owes the party less.

Parties have not disappeared. They still supply voter data, money and volunteers, and their label still guides most voters. They have adapted by offering services to candidates in place of giving them orders.
      `
    },
    {
      id: 'govparti2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Who Controls Nominations?** 🎯`,
      exercise: {
        questions: [
          {
            question: "How has the growth of primaries changed the role of party leaders in choosing nominees?",
            options: [
              "It has weakened, because candidates can appeal directly to voters",
              "It has grown, because leaders now pick nominees at closed meetings",
              "It is the same, because the Constitution gives parties this power",
              "It has ended, because the FEC now chooses each party's nominee"
            ],
            correctAnswer: 0,
            explanation: "Primaries moved the decision from leaders to voters. Candidates raise their own money and build their own following, so campaigns are now **candidate-centered**. Leaders still try to influence the result with endorsements. The Constitution does not mention parties, and the FEC enforces campaign finance law."
          }
        ]
      }
    },
    {
      id: 'govparti2-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Nominations**`,
      exercise: {
        questions: [
          {
            prompt: "In this kind of primary, only voters who are registered with the party may take part: a ___ primary.",
            answer: "closed",
            acceptableAnswers: ["closed", "Closed", "closed primary"],
            hint: "The door is shut to everyone else."
          },
          {
            prompt: "Delegates meet in the summer to confirm the nominee and adopt a platform. This event is the national ___.",
            answer: "convention",
            acceptableAnswers: ["convention", "Convention", "national convention", "party convention"],
            hint: "It is held every four years and shown on television."
          }
        ]
      }
    },
    {
      id: 'govparti2-content-3',
      type: 'text' as const,
      content: `
## Lobbying

**Lobbying** means trying to persuade officials. Lobbyists are often useful, because members of Congress cannot be experts on everything. A lobbyist can explain how a bill would affect farms, hospitals or banks, and may even help write it. Interest groups also testify at hearings.

- **Direct lobbying** is contact with officials or their staff.
- **Grassroots lobbying** asks members of the public to do the contacting. "Call your senator before Thursday's vote" is a grassroots message. It works best for groups with many active members.

**The revolving door.** Some lawmakers and agency officials become lobbyists after they leave government. They know the rules and the people. The law makes them wait before lobbying their old colleagues: two years for former senators and one year for former House members. Critics still worry that officials will do favors for a future employer, or that groups which can hire insiders have an unfair advantage.
      `
    },
    {
      id: 'govparti2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the tactic.**`,
      exercise: {
        dropdowns: [
          {
            label: "A lobbyist meets with a senator's staff to explain a farm bill: ___.",
            options: ["direct lobbying", "grassroots lobbying", "revolving door"]
          },
          {
            label: "A group emails a million members and asks them to call Congress: ___.",
            options: ["direct lobbying", "grassroots lobbying", "revolving door"]
          },
          {
            label: "A retired committee chair takes a job lobbying for an industry that she once oversaw: ___.",
            options: ["direct lobbying", "grassroots lobbying", "revolving door"]
          }
        ],
        correctAnswers: ["direct lobbying", "grassroots lobbying", "revolving door"],
        hint1: "The lobbyist is talking to the official's office.",
        hint2: "Ordinary citizens do the contacting.",
        hint3: "A person moves from government to industry.",
        explanation: "Direct lobbying is contact between lobbyists and officials. Grassroots lobbying mobilizes the public. The revolving door is the movement of people between government jobs and the industries they dealt with."
      }
    },
    {
      id: 'govparti2-content-4',
      type: 'text' as const,
      content: `
## Using the Courts

A group that loses in Congress can sue. Courts do not count votes or donations, so this path can help groups that are unpopular.

- **Test cases.** A group finds a case with strong facts and brings it to court to challenge a law. The NAACP did this for years before *Brown v. Board of Education* (1954) ended school segregation.
- ***Amicus curiae* briefs.** The Latin means "friend of the court." A group that is not part of a case files a written argument to give the justices information or to urge a result.
      `
    },
    {
      id: 'govparti2-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: In the Courts**`,
      exercise: {
        questions: [
          {
            prompt: "A trade association is not a party to a Supreme Court case, but it files a written argument supporting one side. This is an ___ brief.",
            answer: "amicus curiae",
            acceptableAnswers: ["amicus curiae", "amicus", "Amicus curiae", "Amicus", "amicus curiae brief", "amicus brief"],
            hint: "The Latin phrase means \"friend of the court.\""
          }
        ]
      }
    },
    {
      id: 'govparti2-content-5',
      type: 'text' as const,
      content: `
## Using Elections

Interest groups also try to affect who wins.

- A **political action committee (PAC)** collects money from a group's members and gives limited amounts to candidates.
- A **super PAC** may raise and spend unlimited amounts on its own ads, but it may not give money to candidates or coordinate its spending with them. Super PACs appeared in 2010, after ***Citizens United v. FEC***, a required case. The Court held that corporations, associations and unions have a First Amendment right to spend money independently on political messages. A lower court soon applied the same reasoning to groups that take unlimited donations.
- **Endorsements and scorecards** tell members which candidates agree with the group.
- **Volunteers** make calls and knock on doors.
      `
    },
    {
      id: 'govparti2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Money in Elections**`,
      exercise: {
        questions: [
          {
            prompt: "A committee raises unlimited money for its own ads and may not coordinate with any candidate. It is a ___.",
            answer: "super PAC",
            acceptableAnswers: ["super PAC", "Super PAC", "super pac", "superPAC", "SuperPAC"],
            hint: "It is the more powerful relative of an ordinary PAC."
          }
        ]
      }
    },
    {
      id: 'govparti2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Choosing a Strategy**`,
      exercise: {
        questions: [
          {
            question: "A small group defends an unpopular religious minority. It has little money and few members, and most voters oppose its goal. Which strategy is most likely to help it?",
            options: [
              "Bringing a test case, because judges with life tenure need not follow public opinion",
              "Grassroots lobbying, because a small membership can flood Congress with phone calls",
              "Forming a super PAC, because the group can outspend its larger and richer opponents",
              "Writing a party platform, because interest groups decide what each party stands for"
            ],
            correctAnswer: 0,
            explanation: "Courts are a good path for groups that majorities dislike, since federal judges do not face elections. A few members cannot make much noise in a grassroots campaign, and a group with little money cannot outspend its rivals. Parties, not interest groups, adopt platforms."
          }
        ]
      }
    },
    {
      id: 'govparti2-content-6',
      type: 'text' as const,
      content: `
## Match the Tool to the Group

| If a group has... | It will often choose... |
|---|---|
| Many active members | Grassroots lobbying and volunteers |
| Expert knowledge | Direct lobbying and testimony |
| Money | PACs, super PACs and paid lobbyists |
| A strong legal argument | Test cases and amicus briefs |

On the exam, connect the group's **resources** to its **tactics**, and explain why that tactic fits.
      `
    }
  ]
}
