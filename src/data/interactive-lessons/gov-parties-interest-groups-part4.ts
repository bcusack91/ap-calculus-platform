export const govPartiesInterestGroupsPart4Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti4-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 4 of 7: Connections & Interactions**

---

| Section |
|---|
| Parties, voters and public opinion |
| Parties and the media |
| Interest groups and Congress |
| Interest groups and the bureaucracy |

> 🔑 Key idea: Parties shape how people vote. Interest groups shape what happens after the election, in committee rooms and agencies that most voters never see.
      `
    },
    {
      id: 'govparti4-content',
      type: 'text' as const,
      content: `
## Parties, Voters and Public Opinion

Imagine you are voting for county sheriff. You know nothing about the two candidates except their parties. Most people would use that. **Party identification**, a person's sense of belonging to a party, works as a shortcut. It saves time, and it is often a fair guide to what a candidate will do.

Parties and voters influence each other.

- Platforms **reflect** what supporters want.
- Platforms also **shape** opinion. When trusted leaders take a new position, many followers adopt it.

Over the past fifty years, ideology and party have lined up more closely. This is **partisan sorting**. Conservative Democrats and liberal Republicans, once common, are now rare. One result is that few people now split their ticket by voting for different parties for different offices.

Feelings have changed as well. Many partisans now dislike and distrust the other side even when they do not disagree much about policy. This is **affective polarization**.
      `
    },
    {
      id: 'govparti4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Two Kinds of Change**`,
      exercise: {
        questions: [
          {
            question: "A voter admits that the two parties' tax plans are nearly the same. She votes against one of them anyway, because she cannot stand \"those people.\" Which concept does this describe?",
            options: [
              "Affective polarization",
              "Partisan sorting on issues",
              "Regulatory agency capture",
              "Elite opinion leadership"
            ],
            correctAnswer: 0,
            explanation: "Her vote is based on dislike, not policy, which is affective polarization. Partisan sorting is about ideology and party lining up. Agency capture is about regulators and industries. Opinion leadership would mean that she was following a leader's position on an issue."
          }
        ]
      }
    },
    {
      id: 'govparti4-content-2',
      type: 'text' as const,
      content: `
## Parties and the Media

Parties once relied on local clubs and newspapers. Now they use cable shows, podcasts, text messages and social media. Two changes stand out.

**Data.** Parties keep huge databases about voters: registration, how often they vote, and sometimes their shopping habits. They use the data to decide who gets which message. A parent may receive a video about schools, while a retiree receives one about Medicare.

**Choice.** People can fill their day with sources that favor their own party. That keeps supporters loyal and excited. It can also make the other side look worse than it is.
      `
    },
    {
      id: 'govparti4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Parties and Data** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which development best illustrates how parties use communication technology and voter data management?",
            options: [
              "Targeting text messages and ads to likely supporters identified from voter files",
              "Holding national conventions where delegates formally nominate the ticket",
              "Asking the FEC to approve every party message before it airs",
              "Mailing the same printed platform to every registered voter regardless of past turnout or party"
            ],
            correctAnswer: 0,
            explanation: "Voter files tell a party who is likely to support it and who needs a reminder to vote, so it can send the right message to the right person. Conventions are for nominating candidates and adopting platforms. The FEC does not approve messages, and sending everyone the same mail makes no use of data."
          }
        ]
      }
    },
    {
      id: 'govparti4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the concept.**`,
      exercise: {
        dropdowns: [
          {
            label: "A voter picks a candidate for state treasurer only because of the party label: ___.",
            options: ["party identification as a shortcut", "partisan sorting", "affective polarization", "targeting with voter data"]
          },
          {
            label: "Nearly all liberals are now in one party and nearly all conservatives in the other: ___.",
            options: ["party identification as a shortcut", "partisan sorting", "affective polarization", "targeting with voter data"]
          },
          {
            label: "A party sends different ads to farmers and to nurses: ___.",
            options: ["party identification as a shortcut", "partisan sorting", "affective polarization", "targeting with voter data"]
          }
        ],
        correctAnswers: ["party identification as a shortcut", "partisan sorting", "targeting with voter data"],
        hint1: "The label saves the voter time.",
        hint2: "Ideology and party line up.",
        hint3: "The party knows who is receiving each message.",
        explanation: "Party identification gives voters a quick guide. Sorting means that ideology and party match. Targeting uses information about voters to choose messages. Affective polarization would describe dislike of the other party."
      }
    },
    {
      id: 'govparti4-content-3',
      type: 'text' as const,
      content: `
## Interest Groups and Congress

A bill passes through many hands, and each step gives interest groups a chance.

| Step | What a group can do |
|---|---|
| Writing the bill | Offer facts, or even a draft |
| Committee | Testify at hearings and meet with staff |
| Floor vote | Ask members to call, and announce that the vote will count on a scorecard |
| Spending | Press the committees that decide how much money a program gets |

The last step matters more than it seems. The Constitution gives Congress the **power of the purse**: no money may be spent unless Congress approves it. A program without funding exists only on paper, so groups fight over the budget as hard as they fight over the law itself.

When a committee, an agency and a group cooperate for years, they form an **iron triangle**. When many groups and experts gather around an issue for a time, they form an **issue network**.
      `
    },
    {
      id: 'govparti4-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "For decades the veterans' committees, the Department of Veterans Affairs and veterans' organizations have worked closely together. This lasting alliance is an ___.",
            answer: "iron triangle",
            acceptableAnswers: ["iron triangle", "Iron triangle", "Iron Triangle", "iron triangles", "subgovernment"],
            hint: "It is a strong shape with three sides."
          },
          {
            prompt: "Scientists, tech companies, privacy groups and reporters all join a debate about face-recognition software, and then move on. This loose group is an ___.",
            answer: "issue network",
            acceptableAnswers: ["issue network", "Issue network", "Issue Network", "issue networks"],
            hint: "It is the more open and temporary of the two arrangements."
          }
        ]
      }
    },
    {
      id: 'govparti4-content-4',
      type: 'text' as const,
      content: `
## Interest Groups and the Bureaucracy

Passing a law is not the end. Agencies write the detailed rules. If a law says that factories must limit "harmful emissions," an agency decides which chemicals count and how much is allowed. That decision may be worth billions of dollars.

Before most new rules take effect, the agency must publish a proposal and accept comments from the public. This is the **notice-and-comment** process. Anyone may comment. In practice, industries with lawyers and engineers often send the most detailed ones.

Agencies need information, and interest groups have it. That can lead to better rules. It can also go too far. When an agency begins to serve the industry it is supposed to regulate, critics call it **agency capture**.

Groups that dislike a final rule have two more choices. They can ask Congress to change the law or cut the agency's money. Or they can sue and argue that the agency went beyond its authority.
      `
    },
    {
      id: 'govparti4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Congress dislikes what an agency is doing, so it cuts the agency's funding. It is using the power of the ___.",
            answer: "purse",
            acceptableAnswers: ["purse", "Purse", "the purse", "power of the purse"],
            hint: "Think of a bag that holds money."
          }
        ]
      }
    },
    {
      id: 'govparti4-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each action to the stage of policymaking.**`,
      exercise: {
        dropdowns: [
          {
            label: "A group sends an agency 80 pages of data about a proposed rule: ___.",
            options: ["notice and comment", "congressional committee", "federal court"]
          },
          {
            label: "A group's expert testifies about a bill at a hearing: ___.",
            options: ["notice and comment", "congressional committee", "federal court"]
          },
          {
            label: "A group argues that a rule goes beyond what the law allows: ___.",
            options: ["notice and comment", "congressional committee", "federal court"]
          }
        ],
        correctAnswers: ["notice and comment", "congressional committee", "federal court"],
        hint1: "The agency has proposed a rule and is accepting responses.",
        hint2: "Hearings on bills are held here.",
        hint3: "Judges decide whether an agency stayed within its authority.",
        explanation: "Comments on proposed rules go to the agency. Testimony on a bill takes place in a committee. A claim that an agency broke the law is decided by a court. Groups often try more than one of these."
      }
    },
    {
      id: 'govparti4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Influence after the Vote**`,
      exercise: {
        questions: [
          {
            question: "Congress passes a food safety law that a growers' association opposed. The association wants to limit the law's effect. Which action best shows how groups can influence the bureaucracy?",
            options: [
              "Submitting detailed comments when the agency proposes rules to carry out the law",
              "Endorsing a candidate for governor in a state where most members are retired",
              "Asking the Supreme Court to nominate a new director for the food safety agency",
              "Registering voters in cities so that turnout in the next primary election goes up"
            ],
            correctAnswer: 0,
            explanation: "The agency must write rules to carry out the law, and the comment period gives the association a direct way to affect them. An endorsement for governor and voter registration are election activities. The Supreme Court does not nominate agency directors; the President does, with Senate approval for many posts."
          }
        ]
      }
    }
  ]
}
