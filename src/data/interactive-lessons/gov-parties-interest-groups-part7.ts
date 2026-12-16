export const govPartiesInterestGroupsPart7Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti7-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 7 of 7: AP Review**

---

| Section |
|---|
| Parties in review |
| Interest groups in review |
| Campaign money in review |
| Free-response strategy |

> 🔑 Key idea: Two comparisons organize this topic: parties and interest groups, and contributions and independent spending. If you can explain both, you can answer most of the questions.
      `
    },
    {
      id: 'govparti7-content',
      type: 'text' as const,
      content: `
## Parties in Review

**What they do:** recruit and nominate candidates, write platforms, educate and mobilize voters, manage campaigns and organize Congress.

**Why there are two:** winner-take-all, single-member districts give nothing to second place. A third party may raise an issue, but then a major party often adopts it.

**How they change:**

- **Realignment:** groups of voters switch parties and stay there. A **critical election**, such as 1932, reveals it.
- **Dealignment:** voters loosen their ties to both parties.
- **Candidate-centered campaigns:** voters focus on the person, and primaries have weakened party leaders' control over nominations.
- **Technology:** voter data lets parties send targeted messages.

**Polarization:** ideology and party now line up, and dislike of the other side has grown.
      `
    },
    {
      id: 'govparti7-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Parties**`,
      exercise: {
        questions: [
          {
            question: "A third party wins 12 percent of the national vote by calling for free community college. Two years later, a major party adds the idea to its platform. What is the most likely effect on the third party?",
            options: [
              "It gains seats, because its ideas are now the law of the country",
              "It becomes a major party, because its platform has been accepted",
              "It loses support, because its voters can now back a major party",
              "It must dissolve, because two parties may not share a position"
            ],
            correctAnswer: 2,
            explanation: "When a major party adopts a third party's main issue, voters no longer need the smaller party to support that idea. A platform is not a law. Adopting one idea does not turn a small party into a major one, and no rule stops parties from sharing positions."
          }
        ]
      }
    },
    {
      id: 'govparti7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the term.**`,
      exercise: {
        dropdowns: [
          {
            label: "Large numbers of voters switch parties and stay for decades: ___.",
            options: ["realignment", "dealignment", "mobilization"]
          },
          {
            label: "More voters refuse to identify with any party: ___.",
            options: ["realignment", "dealignment", "mobilization"]
          },
          {
            label: "Volunteers drive supporters to the polls: ___.",
            options: ["realignment", "dealignment", "mobilization"]
          }
        ],
        correctAnswers: ["realignment", "dealignment", "mobilization"],
        hint1: "The party lines are redrawn.",
        hint2: "Ties to the parties are getting weaker.",
        hint3: "The party is getting its voters to take action.",
        explanation: "Realignment is a lasting move from one party to another. Dealignment is a weakening of loyalty to any party. Mobilization means getting supporters to act, especially to vote."
      }
    },
    {
      id: 'govparti7-content-2',
      type: 'text' as const,
      content: `
## Interest Groups in Review

| Tactic | What it looks like |
|---|---|
| **Direct lobbying** | Meeting with lawmakers, staff or agency officials |
| **Grassroots lobbying** | Asking members to contact officials |
| **Litigation** | Bringing a **test case**, or filing an *amicus curiae* brief in someone else's case |
| **Elections** | Endorsements, PAC contributions and independent ads |
| **Rulemaking** | Commenting on rules that an agency proposes |

**Resources matter.** Members, money and access are not shared equally, so influence is not either.

**The free-rider problem.** People can enjoy a benefit that a group won without joining it. Groups answer with **selective benefits** for members only.

**Lasting connections.** An **iron triangle** joins a congressional committee, an agency and an interest group. An **issue network** is larger, looser and often temporary.
      `
    },
    {
      id: 'govparti7-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A civil liberties group finds a student with a strong claim and helps her sue in order to challenge a state law. This lawsuit is a ___ case.",
            answer: "test",
            acceptableAnswers: ["test", "Test", "test case"],
            hint: "The group wants to see whether the law will survive."
          },
          {
            prompt: "A professional group gives free training only to dues-paying members. It is trying to solve the ___ problem.",
            answer: "free-rider",
            acceptableAnswers: ["free-rider", "free rider", "Free rider", "Free-rider", "free-rider problem"],
            hint: "Some people enjoy the benefits without paying."
          }
        ]
      }
    },
    {
      id: 'govparti7-content-3',
      type: 'text' as const,
      content: `
## Campaign Money in Review

| Who | What it may do | Must it name its donors? |
|---|---|---|
| **Individual** | Give limited amounts to each candidate, and spend without limit independently | Contributions above a small amount are public |
| **PAC** | Give limited amounts to candidates | Yes |
| **Super PAC** | Spend without limit, but not in coordination with a candidate | Yes |
| **501(c)(4) group** | Spend on politics as long as that is not its main purpose | Usually not |

Money from groups that do not reveal their donors is often called **dark money**. The name 501(c)(4) comes from the part of the tax law that covers "social welfare" nonprofits.

**Three milestones**

- **BCRA (2002)** banned soft money to national parties and added "I approve this message."
- ***Citizens United v. FEC* (2010)**, a required case, held that independent political spending by corporations, associations and unions is protected speech.
- **In 2026** the Court struck down limits on what parties may spend in coordination with their own candidates.
      `
    },
    {
      id: 'govparti7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Citizens United** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which action is protected by the Court's decision in *Citizens United v. FEC* (2010)?",
            options: [
              "A corporation pays for its own ad urging voters to defeat a senator",
              "A corporation gives a large sum directly to a senator's campaign",
              "A corporation and a senator's campaign plan an ad campaign together",
              "A corporation offers a senator money in return for a vote on a bill"
            ],
            correctAnswer: 0,
            explanation: "The case protects *independent* spending under the First Amendment. Corporations still may not give money directly to federal candidates. Planning ads together is coordination, not independent spending. Offering money for a vote is bribery."
          }
        ]
      }
    },
    {
      id: 'govparti7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A nonprofit spends heavily on political ads and does not reveal who paid for them. The money is often called ___ money.",
            answer: "dark",
            acceptableAnswers: ["dark", "Dark", "dark money"],
            hint: "The public cannot see where it came from."
          },
          {
            prompt: "Citizens United protects political spending only if it is made ___ of candidates' campaigns.",
            answer: "independently",
            acceptableAnswers: ["independently", "independent", "Independently", "separately"],
            hint: "It is the opposite of \"in coordination with.\""
          }
        ]
      }
    },
    {
      id: 'govparti7-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each description to the law, case or group.**`,
      exercise: {
        dropdowns: [
          {
            label: "Banned soft money and required candidates to approve their ads on air: ___.",
            options: ["BCRA (2002)", "Citizens United v. FEC (2010)", "super PAC", "501(c)(4) group"]
          },
          {
            label: "Protected independent political spending by corporations and unions: ___.",
            options: ["BCRA (2002)", "Citizens United v. FEC (2010)", "super PAC", "501(c)(4) group"]
          },
          {
            label: "Raises unlimited money for independent ads and reports its donors: ___.",
            options: ["BCRA (2002)", "Citizens United v. FEC (2010)", "super PAC", "501(c)(4) group"]
          },
          {
            label: "A \"social welfare\" nonprofit that usually keeps its donors private: ___.",
            options: ["BCRA (2002)", "Citizens United v. FEC (2010)", "super PAC", "501(c)(4) group"]
          }
        ],
        correctAnswers: ["BCRA (2002)", "Citizens United v. FEC (2010)", "super PAC", "501(c)(4) group"],
        hint1: "It was sponsored by one senator from each party.",
        hint2: "It is a required Supreme Court case.",
        hint3: "One of the two groups must reveal its donors, and the other usually does not.",
        explanation: "BCRA was an act of Congress. Citizens United was the Court's answer to part of it. A super PAC must report its donors. A 501(c)(4) group usually does not have to name them, which is why its spending is called dark money."
      }
    },
    {
      id: 'govparti7-content-4',
      type: 'text' as const,
      content: `
## Free-Response Strategy

**Practice prompt (concept application).** *A national association of nurses wants Congress to limit the number of patients each nurse must care for. The hospital industry opposes the idea. The nurses' association has 200,000 members, and the hospital industry spends ten times as much on lobbying.*

*(A) Describe a strategy that fits the nurses' resources. (B) Explain how the hospitals' resources could affect the outcome. (C) Explain how the nurses could still influence policy if Congress rejects their bill.*

**(A)** The nurses have members, so grassroots lobbying fits. They can ask 200,000 people to contact their representatives.

**(B)** The hospitals have money. They can hire lobbyists who meet often with key lawmakers, which gives them more access and may keep the bill in committee.

**(C)** They could press a federal agency to write a safety rule and send comments, or they could go to state legislatures. Government has many **access points**.

Each answer uses a fact from the scenario. That is what separates *applying* a concept from *defining* it.
      `
    },
    {
      id: 'govparti7-check-apply',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Define or Apply?**`,
      exercise: {
        questions: [
          {
            question: "Which sentence applies a concept to the nurses' scenario?",
            options: [
              "With 200,000 members, the nurses can flood offices with calls, which puts pressure on lawmakers who want their votes",
              "Grassroots lobbying is a tactic in which a group asks ordinary people to contact their elected officials about a bill",
              "Interest groups have used many kinds of tactics to influence Congress since the early years of the country",
              "Nurses do important work, and Congress should listen to them when it makes decisions about health care"
            ],
            correctAnswer: 0,
            explanation: "The sentence about 200,000 members ties the tactic to the size of the association and explains the effect on lawmakers. The definition of grassroots lobbying is accurate but uses nothing from the scenario. The sentence about the early years of the country is too general, and the one about nurses doing important work is an opinion."
          }
        ]
      }
    },
    {
      id: 'govparti7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Madison and Modern Politics**`,
      exercise: {
        questions: [
          {
            question: "An essay must evaluate whether Madison's plan for controlling faction still works. Which thesis and support is strongest?",
            options: [
              "It works in part, since many groups still compete, but huge independent spending gives a few factions an advantage",
              "It works perfectly, since Citizens United ended outside spending and forced all groups to compete on equal terms",
              "It has failed completely, since Federalist No. 10 banned political parties and the two parties formed anyway",
              "It cannot be judged, since Madison lived long ago and modern politics has nothing in common with his time"
            ],
            correctAnswer: 0,
            explanation: "The thesis that Madison's plan works in part takes a clear position, and it has evidence for both halves of the claim. Citizens United increased outside spending. Federalist No. 10 expected factions and did not ban parties. Saying that the question cannot be judged avoids taking a position."
          }
        ]
      }
    }
  ]
}
