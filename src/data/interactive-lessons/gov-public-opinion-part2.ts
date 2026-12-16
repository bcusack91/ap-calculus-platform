export const govPublicOpinionPart2Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli2-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 2 of 7: Key Processes**

---

In this part you will learn:

- how political views develop over a lifetime
- how pollsters reach people, and why it has become harder
- how wording and methods change results
- how opinion reaches Congress

> 🔑 Key idea: Between a citizen's opinion and a government decision lie two steps where things can go wrong. The opinion must be *measured*, and then an official must decide whether to *follow* it.
      `
    },
    {
      id: 'govpubli2-content',
      type: 'text' as const,
      content: `
## Political Views Over a Lifetime

**Childhood.** Family comes first. Young children pick up loyalties, such as "we are Republicans," long before they understand issues. School adds civic knowledge.

**Adolescence.** Friends and media gain influence, and teenagers start to notice current events. Some begin to disagree with their parents.

**Early adulthood.** Moving out, going to college, working or joining the military brings new people and ideas. Since the **26th Amendment** (1971), citizens can vote at 18. Views are most open to change at this stage, and turnout is at its lowest.

**Middle and later adulthood.** Views usually settle. Older adults change their minds least and vote the most.

This pattern helps explain why generations differ. Big events hit hardest when people are young and still forming their views. The terrorist attacks of 2001 and the financial crisis of 2008 shaped people who were then in their teens and twenties more than they shaped retirees.
      `
    },
    {
      id: 'govpubli2-input',
      type: 'input-boxes' as const,
      content: `**Check: first votes**`,
      exercise: {
        questions: [
          {
            prompt: "An 18-year-old votes for the first time. Which amendment makes this possible? Give its number.",
            answer: "26th",
            acceptableAnswers: ["26th", "26", "Twenty-Sixth", "twenty sixth", "26th Amendment"],
            hint: "It was ratified in 1971."
          }
        ]
      }
    },
    {
      id: 'govpubli2-content-2',
      type: 'text' as const,
      content: `
## How Pollsters Reach People

In the 1930s, interviewers knocked on doors. Later, computers dialed random telephone numbers. That worked well when almost every home had a phone and most people answered it. Decades ago, a large share of the people who were called agreed to take part. Today, very few do.

Many pollsters have moved online. The best online polls still begin with a random sample: researchers mail invitations to randomly chosen addresses and sign people up for a **panel**. Weaker online polls use volunteers who choose to join.

Pollsters also use **weighting**. Suppose 40 percent of a state's adults have college degrees, but 60 percent of a poll's respondents do. The pollster counts each graduate's answers a little less and each other person's answers a little more, so that the sample matches the state.
      `
    },
    {
      id: 'govpubli2-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: change over a lifetime**`,
      exercise: {
        questions: [
          {
            question: "Which person's political views are most likely to change in the next five years?",
            options: [
              "A 20-year-old who has just moved away to start college",
              "A 45-year-old who has lived in the same town since birth",
              "A 68-year-old who has voted in every election since 1980",
              "A 55-year-old whose spouse and friends share her party"
            ],
            correctAnswer: 0,
            explanation: "Early adulthood brings new people and experiences, so views are more open to change. They usually settle by middle age, and older adults change their minds least."
          }
        ]
      }
    },
    {
      id: 'govpubli2-content-3',
      type: 'text' as const,
      content: `
## How the Question Changes the Answer

**Wording.** More people support spending on "assistance to the poor" than on "welfare," although both describe similar programs. People who oppose the tax on large inheritances call it the "death tax," because that phrase gets a stronger reaction than "estate tax."

**Framing.** The same fact can be presented as a gain or a loss. "This plan will save 200 of 600 people" sounds better than "Under this plan 400 of 600 people will die."

**Order.** If a poll first asks about crime and then asks for an opinion of the mayor, people will think about crime when they judge the mayor.

## House Effects

Two careful pollsters can get different results because they make different choices about weighting or about who is likely to vote. When one firm's results lean the same way again and again, it has a **house effect**. For example, a firm might run 3 points better for Republicans than the average of other polls all year.

The solution is to look at an **average of many polls** and not to react to any single one.
      `
    },
    {
      id: 'govpubli2-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: two polls disagree**`,
      exercise: {
        questions: [
          {
            question: "Two polls taken in the same week use similar random samples. Poll 1 asks about \"a tax on large inheritances\" and finds 55 percent support. Poll 2 asks about \"the death tax\" and finds 35 percent support. What is the best explanation?",
            options: [
              "The margin of error is large enough to explain a 20-point difference",
              "The public changed its mind about the tax during the week of the polls",
              "The second poll must have used a sample made up of volunteers",
              "The wording of the questions changed how people reacted to the same tax"
            ],
            correctAnswer: 3,
            explanation: "Both questions describe the same tax, but \"death tax\" is loaded. A margin of error of 3 or 4 points cannot explain 20 points, and nothing suggests a sudden change or a poor sample."
          }
        ]
      }
    },
    {
      id: 'govpubli2-content-4',
      type: 'text' as const,
      content: `
## How Campaigns Use Polls

A campaign usually starts with a **benchmark poll**. It asks how many people know the candidate and what voters care about. Later, **tracking polls** ask the same questions again and again. They are compared with the benchmark to show whether support is rising or falling.

News organizations also publish forecasts that turn polls into chances of winning. A forecast of "70 percent" does not mean that a candidate will get 70 percent of the vote. It means that she would be expected to win about 7 times out of 10. The other 3 times are real possibilities.
      `
    },
    {
      id: 'govpubli2-content-5',
      type: 'text' as const,
      content: `
## From Opinion to Congress

Should a representative do what constituents want or what she thinks is best? There are three models.

- A **delegate** votes the way constituents want, even if she disagrees.
- A **trustee** uses her own knowledge and judgment. The British politician Edmund Burke defended this view in 1774. He told voters that a representative owes them "not his industry only, but his judgment."
- A **politico** does both. On a highly visible issue, she follows the voters. On a technical issue that few people notice, she uses her own judgment.

Most members of Congress act as politicos.

> 🔑 Key takeaway: Judge a poll by its sample, its wording and its methods, and compare it with other polls. Then ask which role a representative is playing when she decides how to respond.
      `
    },
    {
      id: 'govpubli2-input-2',
      type: 'input-boxes' as const,
      content: `**Check: models and polls**`,
      exercise: {
        questions: [
          {
            prompt: "Most people in her district oppose a trade deal. After months of study, a representative votes for it because she believes it will help them. Which role is she playing?",
            answer: "trustee",
            acceptableAnswers: ["trustee", "Trustee", "trustee model"],
            hint: "She trusts her own judgment."
          },
          {
            prompt: "A campaign asks the same five questions every night for a month to see whether an ad is working. What kind of poll is this?",
            answer: "tracking",
            acceptableAnswers: ["tracking", "tracking poll", "Tracking", "Tracking poll"],
            hint: "It follows change over time."
          }
        ]
      }
    },
    {
      id: 'govpubli2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which role is each representative playing?**`,
      exercise: {
        dropdowns: [
          {
            label: "\"My district wants this bill, so I am voting yes, although I think it is a mistake.\": ___",
            options: ["Delegate", "Trustee", "Politico"]
          },
          {
            label: "\"I read the reports, and I must vote for what I believe is right.\": ___",
            options: ["Delegate", "Trustee", "Politico"]
          },
          {
            label: "\"On gun laws I follow my voters. On banking rules I rely on my own research.\": ___",
            options: ["Delegate", "Trustee", "Politico"]
          }
        ],
        correctAnswers: ["Delegate", "Trustee", "Politico"],
        hint1: "He follows his constituents.",
        hint2: "She follows her own judgment.",
        hint3: "He uses both approaches."
      }
    }
  ]
}
