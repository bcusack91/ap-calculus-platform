export const govPartiesInterestGroupsPart3Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti3-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 3 of 7: Patterns & Examples**

---

| Section |
|---|
| Who supports each party |
| Why some groups have more influence |
| Iron triangles and issue networks |
| Who really governs? Pluralism and elite theory |

> 🔑 Key idea: Parties are coalitions, so they change when groups of voters move. Interest groups are not equal. Members, money, and access to officials make some far more influential than others.
      `
    },
    {
      id: 'govparti3-content',
      type: 'text' as const,
      content: `
## Who Supports Each Party?

A party wins by building a **coalition**, a group of groups.

| Leans Republican | Leans Democratic |
|---|---|
| Voters without college degrees, especially white voters | College graduates |
| White evangelical Protestants | Voters with no religious affiliation |
| Rural voters | City voters |
| Men | Women |
| Many business owners | Black voters, most union members |

Parties adjust their message to hold these groups and win new ones. In 2024 Donald Trump made gains among Hispanic and Black men, partly by stressing prices and immigration. Polls from the 2026 midterms suggested that many of those voters moved back toward Democrats. Neither party can take its coalition for granted.
      `
    },
    {
      id: 'govparti3-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Building a Coalition**`,
      exercise: {
        questions: [
          {
            question: "A party that is losing young voters adds student loans and housing costs to its platform. Which idea does this best illustrate?",
            options: [
              "Parties must treat every group of voters in exactly the same way",
              "Parties may change their platforms only when the Supreme Court approves",
              "Parties adapt their policies and messages to appeal to groups of voters",
              "Parties gain voters only when the other major party breaks apart"
            ],
            correctAnswer: 2,
            explanation: "Parties change what they stress in order to attract and keep groups of voters. Nothing requires them to treat all groups alike, courts do not approve platforms, and parties often gain voters while the other party is still strong."
          }
        ]
      }
    },
    {
      id: 'govparti3-content-2',
      type: 'text' as const,
      content: `
## Why Some Groups Have More Influence

Interest groups compete, but they do not start even.

**AARP** has tens of millions of members over 50. Older Americans vote at high rates, so politicians listen. AARP also has money and a full-time staff in Washington.

**The U.S. Chamber of Commerce** represents businesses. Its strength is money. It is one of the largest spenders on lobbying every year.

**The National Rifle Association** became powerful because many of its members cared deeply about one issue and voted on it. In recent years it has had legal and financial trouble, and its spending has fallen.

Compare a group for people who are homeless. Its members have little money, may move often and vote at low rates. Its cause may be just as important, but it has fewer tools.

Three resources matter most:

1. **Members** who will act
2. **Money**
3. **Access**, meaning frequent contact with important people
      `
    },
    {
      id: 'govparti3-check-resources',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Resources and Influence**`,
      exercise: {
        questions: [
          {
            question: "Members of Congress rarely propose cuts to Social Security. Which fact about AARP helps explain this?",
            options: [
              "It has a huge membership in an age group that votes at very high rates",
              "It nominates its own candidates for Congress in almost every district",
              "It has the legal power to veto any change to the Social Security program",
              "It controls the federal agency that sends out Social Security payments"
            ],
            correctAnswer: 0,
            explanation: "Politicians know that many AARP members vote and watch this issue closely. AARP is an interest group, so it does not nominate candidates, has no veto and does not run a federal agency."
          }
        ]
      }
    },
    {
      id: 'govparti3-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A group's leaders meet with committee staff every week, while a rival group cannot get its calls returned. The first group has more ___ to policymakers.",
            answer: "access",
            acceptableAnswers: ["access", "Access"],
            hint: "It means the ability to reach someone."
          }
        ]
      }
    },
    {
      id: 'govparti3-content-3',
      type: 'text' as const,
      content: `
## Iron Triangles and Issue Networks

Some policy is made by a small circle of people who all benefit from it. An **iron triangle** is a lasting alliance of three parts: a congressional committee, a federal agency and an interest group.

Take farming.

- The **agriculture committees** in Congress want support from farm states.
- The **Department of Agriculture** wants funding and programs to run.
- **Farm groups** want favorable policies.

Each helps the others. The groups support lawmakers, the lawmakers fund the agency, and the agency runs programs that the groups like. The arrangement is stable and gets little attention.

An **issue network** is looser. It forms when many people with different views, such as interest groups, experts, reporters and lawmakers, become involved in one issue. It is open, and it often changes or breaks up when the issue fades. The debate over artificial intelligence is a good example.

Both help interest groups have influence that crosses party lines.
      `
    },
    {
      id: 'govparti3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Iron Triangles** 🎯`,
      exercise: {
        questions: [
          {
            question: "What is an iron triangle?",
            options: [
              "An alliance of an interest group, a congressional committee and an agency",
              "A temporary coalition of many groups that forms around one issue and then dissolves",
              "A three-way split in the Supreme Court in which no opinion wins a majority of justices",
              "A partnership of the president, the Speaker and the Senate majority leader on the budget"
            ],
            correctAnswer: 0,
            explanation: "An iron triangle joins a committee, an agency and an interest group that work together for years on one kind of policy. A temporary group of many participants is an issue network. The other choices describe a divided Court and a meeting of national leaders."
          }
        ]
      }
    },
    {
      id: 'govparti3-content-4',
      type: 'text' as const,
      content: `
## Who Really Governs?

People have argued for a long time about whether group politics is fair. The exam uses these ideas about democracy.

**Pluralist democracy** says that many groups compete and no single one wins every time. This follows Madison's argument in *Federalist No. 10*: in a large republic, so many factions exist that they check each other.

**Elite democracy** says that a small number of people, usually with wealth or education, have most of the influence. Some see this as a problem. Others argue that experienced leaders make better decisions. Supporters of elite theory point to studies finding that policy follows the preferences of wealthy citizens and business groups more closely than those of average voters.

**Participatory democracy** stresses broad, direct involvement by ordinary citizens, such as town meetings and ballot measures.

Some critics of pluralism worry about the opposite of elite control. With so many groups, each able to block change, government may be unable to act at all. This is called **hyperpluralism**.
      `
    },
    {
      id: 'govparti3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Models of Democracy**`,
      exercise: {
        questions: [
          {
            prompt: "A scholar shows that policy usually matches what the wealthiest citizens want. This evidence supports the theory of ___ democracy.",
            answer: "elite",
            acceptableAnswers: ["elite", "Elite", "elite democracy", "Elite democracy", "elitist", "elite theory"],
            hint: "A small group has most of the influence."
          },
          {
            prompt: "A scholar argues that business, labor, environmental and farm groups all win some battles and lose others. This supports the theory of ___ democracy.",
            answer: "pluralist",
            acceptableAnswers: ["pluralist", "Pluralist", "pluralist democracy", "pluralism", "Pluralism"],
            hint: "The word is related to \"plural,\" meaning more than one."
          }
        ]
      }
    },
    {
      id: 'govparti3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each claim to the idea.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"So many groups can block action that nothing gets done.\": ___.",
            options: ["hyperpluralism", "pluralist democracy", "elite democracy", "participatory democracy"]
          },
          {
            label: "\"Citizens should decide this question themselves with a ballot measure.\": ___.",
            options: ["hyperpluralism", "pluralist democracy", "elite democracy", "participatory democracy"]
          },
          {
            label: "\"A few powerful people at the top make the real decisions.\": ___.",
            options: ["hyperpluralism", "pluralist democracy", "elite democracy", "participatory democracy"]
          }
        ],
        correctAnswers: ["hyperpluralism", "participatory democracy", "elite democracy"],
        hint1: "The prefix means \"too much.\"",
        hint2: "Ordinary people take part directly.",
        hint3: "The word describes a small, powerful group.",
        explanation: "Hyperpluralism is the view that too many groups cause gridlock. Participatory democracy calls for direct involvement by citizens. Elite democracy sees a few people holding most of the influence. Pluralist democracy sees many groups competing and sharing power."
      }
    },
    {
      id: 'govparti3-content-5',
      type: 'text' as const,
      content: `
## Using These Ideas

The same fact can support different theories. Suppose that drug companies spend more on lobbying than any other industry.

- An elite theorist says: money buys influence that ordinary patients do not have.
- A pluralist says: AARP, doctors and hospitals lobby on the other side, and drug companies sometimes lose. In 2022 Congress allowed Medicare to negotiate the prices of some drugs, over the industry's strong objection.

A strong essay chooses one view, gives evidence and answers the other.
      `
    },
    {
      id: 'govparti3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Choosing Evidence**`,
      exercise: {
        questions: [
          {
            question: "A student's thesis is that interest groups make American government more democratic. Which evidence and reasoning supports it best?",
            options: [
              "Federalist No. 10 expects many factions to compete, so a wide range of groups keeps any one from dominating",
              "Federalist No. 10 was written by James Madison in 1787, the same year that the Constitution was written",
              "Wealthy industries can hire more lobbyists than other groups, so their views reach Congress more often",
              "Brutus No. 1 argued for more lobbying, so the Anti-Federalists would have supported interest groups today"
            ],
            correctAnswer: 0,
            explanation: "The answer about many competing factions uses a required document and explains how it supports the thesis. The date of the essay proves nothing. The point about wealthy industries supports the opposite thesis. Brutus No. 1 did not call for lobbying."
          }
        ]
      }
    }
  ]
}
