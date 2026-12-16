export const govIdeologiesPart4Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol4-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 4 of 7: Connections & Interactions**

---

| Section |
|---|
| Ideology inside the parties |
| Interest groups and media |
| Ideology and gridlock: divided government and executive orders |
| Ideology and judicial appointments |

> 🔑 Key idea: Beliefs do not become policy by themselves. They work through parties, interest groups, the media and the branches of government.
      `
    },
    {
      id: 'govideol4-content',
      type: 'text' as const,
      content: `
## Ideology Inside the Parties

On the exam, treat the **Democratic Party** as generally liberal and the **Republican Party** as generally conservative. Their **platforms**, the official lists of party positions, follow that pattern.

Each party is also a coalition with disagreements inside it. Moderate and progressive Democrats argue over how far and how fast to expand government programs. Republicans include free-market conservatives, religious conservatives and populists who favor tariffs and tighter limits on immigration.

Movements can push a party from within, usually through primary elections.

- **The Tea Party** began in 2009. Its supporters opposed the bank bailout, the stimulus law and the Affordable Care Act. It backed challengers in Republican primaries, and Republicans gained 63 House seats in 2010.
- **Progressive challengers** have done something similar among Democrats. In 2018, Alexandria Ocasio-Cortez defeated a senior House Democrat in a New York primary.
- **Donald Trump** won the 2016 Republican nomination over candidates favored by party leaders. The party then moved toward tariffs and stricter immigration limits.
      `
    },
    {
      id: 'govideol4-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Change from Within**`,
      exercise: {
        questions: [
          {
            question: "Why do movements such as the Tea Party often focus on primary elections?",
            options: [
              "Primaries let them replace party candidates with people who share their views",
              "Primaries are the only elections in which independents are required to vote",
              "Primaries decide how many electoral votes each state receives in November",
              "Primaries let a movement appear on the ballot as a separate third party"
            ],
            correctAnswer: 0,
            explanation: "Winning a primary means choosing who carries the party's name, so a movement can change a party without leaving it. The rules on independents vary by state, and no one is required to vote. Electoral votes are based on seats in Congress. A movement that works through primaries is not acting as a separate party."
          }
        ]
      }
    },
    {
      id: 'govideol4-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A conservative movement that began in 2009 opposed bailouts and the Affordable Care Act and challenged Republican officeholders in primaries. It was called the ___.",
            answer: "Tea Party",
            acceptableAnswers: ["Tea Party", "tea party", "the Tea Party"],
            hint: "Its name recalls a 1773 protest in Boston Harbor."
          }
        ]
      }
    },
    {
      id: 'govideol4-content-2',
      type: 'text' as const,
      content: `
## Interest Groups and Ideology

Many interest groups lean toward one side. The AFL-CIO (labor unions), the Sierra Club (environment) and Planned Parenthood usually work with Democrats. The National Rifle Association (gun rights), the Club for Growth (lower taxes) and National Right to Life usually work with Republicans.

Others avoid taking a side in elections. **AARP**, which represents Americans over 50, lobbies members of both parties to protect Social Security and Medicare, and it does not endorse candidates.
      `
    },
    {
      id: 'govideol4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each group to its usual alignment.**`,
      exercise: {
        dropdowns: [
          {
            label: "An organization that lobbies both parties on Social Security and endorses no candidates, such as AARP: ___.",
            options: ["usually works with Republicans", "usually works with Democrats", "officially nonpartisan"]
          },
          {
            label: "An anti-tax group that supports strict conservatives in primaries, such as the Club for Growth: ___.",
            options: ["usually works with Republicans", "usually works with Democrats", "officially nonpartisan"]
          },
          {
            label: "A federation of labor unions that supports a higher minimum wage, such as the AFL-CIO: ___.",
            options: ["usually works with Republicans", "usually works with Democrats", "officially nonpartisan"]
          }
        ],
        correctAnswers: ["officially nonpartisan", "usually works with Republicans", "usually works with Democrats"],
        hint1: "This group wants influence no matter which party wins.",
        hint2: "Lower taxes are a conservative position.",
        hint3: "A higher minimum wage is a liberal position.",
        explanation: "Match the group's policy goal to the ideology that shares it. Lower taxes fit conservatives and Republicans. Higher wages set by law fit liberals and Democrats. AARP works with both parties and endorses no one, although its members care deeply about certain programs."
      }
    },
    {
      id: 'govideol4-content-3',
      type: 'text' as const,
      content: `
## Media and Ideology

From 1949 to 1987, a federal rule called the **Fairness Doctrine** required broadcasters to present contrasting views on public issues. The Federal Communications Commission ended it in 1987. Political talk radio with a single point of view, most of it conservative, grew quickly afterward.

Cable and the internet gave people still more choices. Fox News attracts a mostly conservative audience, and MS NOW (called MSNBC until 2025) attracts a mostly liberal one. Social media goes further by showing people more of what they already like. When viewers pick sources that match their ideology, those sources tend to strengthen it.
      `
    },
    {
      id: 'govideol4-check-media',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Media Choices**`,
      exercise: {
        questions: [
          {
            question: "Why did the end of the Fairness Doctrine make strongly one-sided radio programs easier to produce?",
            options: [
              "Stations no longer had to present contrasting views on public issues",
              "Stations were now required to support one of the two major parties",
              "Stations could no longer be sued for making false statements",
              "Stations had to give equal time to every caller who had an opinion"
            ],
            correctAnswer: 0,
            explanation: "The rule had required broadcasters to air contrasting views. Once it was gone, a station could fill its schedule with hosts from one side. No rule required stations to support a party, and the change did not affect lawsuits over false statements."
          }
        ]
      }
    },
    {
      id: 'govideol4-content-4',
      type: 'text' as const,
      content: `
## Ideology and Gridlock

**Divided government** exists when one party holds the presidency and the other controls at least one house of Congress. When the parties are far apart, divided government often produces **gridlock**, meaning that major bills do not pass.

Voters create it often, especially in midterm elections. Republicans won the House in 2010, two years into President Obama's first term. Democrats won it in 2018, two years into President Trump's first term. In the 2026 midterms, Democrats won both houses, so divided government returns in January 2027.

A president who cannot get a bill through Congress can act alone. An **executive order** directs the executive branch and has the force of law. Presidents of both parties have relied on these orders and on similar agency actions. They are fast, but they have three weaknesses:

1. The next president can cancel them.
2. Courts can strike them down. In 2023 the Supreme Court blocked President Biden's student loan forgiveness plan. In 2026 it ruled that an emergency powers law did not let President Trump impose broad tariffs.
3. They cannot spend money that Congress has not provided.
      `
    },
    {
      id: 'govideol4-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "The president is a Republican, and Democrats control the Senate. This situation is called ___ government.",
            answer: "divided government",
            acceptableAnswers: ["divided government", "Divided government", "Divided Government", "divided"],
            hint: "Power is split between the two parties."
          }
        ]
      }
    },
    {
      id: 'govideol4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "How does divided government help explain why presidents turn to executive orders, and what is the main risk of relying on them?",
            options: [
              "Divided control makes major bills and budgets hard to pass, so presidents turn to executive orders that act fast but can be reversed by successors or blocked by courts.",
              "Divided control speeds major bills, since each party must compromise, so presidents rarely issue executive orders except during wartime emergencies.",
              "Divided government means one party controls both chambers and the presidency, and executive orders then become permanent laws that successors cannot change or courts review.",
              "Divided control has no effect on lawmaking, and executive orders require approval from two-thirds of the Senate before they take effect."
            ],
            correctAnswer: 0,
            explanation: "When the two parties share control and disagree sharply, major bills stall, so presidents use orders that take effect quickly. Their weakness is that they are easier to undo than a law: a new president can cancel them, and courts can block them. They do not become permanent laws, and they do not need approval from the Senate."
          }
        ]
      }
    },
    {
      id: 'govideol4-content-5',
      type: 'text' as const,
      content: `
## Ideology and Judicial Appointments

Federal judges serve for life, so an appointment can carry a president's ideology forward for decades. That is why confirmation fights have become so intense.

In 2016 the Senate, led by Republicans, refused to hold a hearing for Merrick Garland, whom President Obama had nominated. President Trump then filled that seat. He went on to appoint two more justices, in 2018 and 2020, and the Court has had a 6 to 3 conservative majority since then. In 2022 that majority overruled *Roe v. Wade*. President Biden's appointee, Ketanji Brown Jackson, was confirmed the same year with only three Republican votes.

The chain is worth remembering for the exam: elections choose presidents and senators, they choose judges, and judges can keep or reject precedent.
      `
    },
    {
      id: 'govideol4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Ideology and the Court** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which statement best explains why interest groups spend heavily to influence Supreme Court confirmations?",
            options: [
              "A justice serves for life and may shape rulings long after the president leaves office",
              "A justice must follow the platform of the party that controlled the Senate at the time",
              "A justice can be removed by the next president if the two disagree about a ruling",
              "A justice decides which bills the House and Senate will be allowed to debate"
            ],
            correctAnswer: 0,
            explanation: "Life tenure makes each appointment last for decades. Justices are not bound by a party platform, and presidents cannot fire them. Congress sets its own agenda. The groups care because changes in the Court's membership can lead it to keep or overturn precedent."
          }
        ]
      }
    },
    {
      id: 'govideol4-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "The Senate votes on the president's choice for the Court. The Senate is checking the president's ___ power.",
            answer: "appointment",
            acceptableAnswers: ["appointment", "appointments", "appointment power", "Appointment", "nomination", "nominating"],
            hint: "It is the power to choose people for federal offices."
          }
        ]
      }
    }
  ]
}
