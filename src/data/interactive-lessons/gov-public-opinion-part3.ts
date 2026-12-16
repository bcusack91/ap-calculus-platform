export const govPublicOpinionPart3Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli3-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 3 of 7: Patterns and Examples**

---

In this part you will learn:

- how opinions and votes differ among groups
- how to describe data without claiming too much
- what polarization does to Congress

> 🔑 Key idea: Group patterns are *averages*. They tell you what is likely for a large group, not what any one person thinks.
      `
    },
    {
      id: 'govpubli3-content',
      type: 'text' as const,
      content: `
## Reading a Table of Groups

The exam often gives you data like this. These figures come from national exit polls in 2024, so they are estimates.

| Group | Harris (D) | Trump (R) |
|---|---|---|
| Women | 53% | 45% |
| Men | 43% | 55% |
| White voters | 42% | 57% |
| Black voters | about 86% | about 13% |
| Latino voters | about 51% | about 46% |
| Asian American voters | about 55% | about 40% |

First, *describe* the data. "Women were 10 points more likely than men to vote for Harris." That difference is the **gender gap**. In every presidential election since 1980, women have voted more Democratic than men.

Next, *compare*. Black voters were the most Democratic group in the table. They have supported Democrats strongly since the 1960s, when Democratic presidents backed the Civil Rights Act and the Voting Rights Act.

Last, look for *change*. Trump's share of the Latino vote was the highest for a Republican in modern exit polls. Remember that "Latino voters" includes people with roots in many countries, and their views differ by place and by generation.
      `
    },
    {
      id: 'govpubli3-input',
      type: 'input-boxes' as const,
      content: `**Check: use the table**`,
      exercise: {
        questions: [
          {
            prompt: "How many percentage points higher was Trump's support among men than among women?",
            answer: "10",
            acceptableAnswers: ["10", "ten", "10 points", "10 percentage points"],
            hint: "Subtract the two numbers in the Republican column."
          },
          {
            prompt: "What is the name for the difference between women's votes and men's votes? The ___ gap.",
            answer: "gender",
            acceptableAnswers: ["gender", "Gender", "gender gap"],
            hint: "It has appeared in every presidential election since 1980."
          }
        ]
      }
    },
    {
      id: 'govpubli3-content-2',
      type: 'text' as const,
      content: `
## Education, Religion and Age

**Education.** Among white voters, education is now one of the strongest dividing lines. In 2024, white college graduates favored Harris 53 to 45, and white voters without degrees favored Trump 66 to 32. This is often called the **diploma divide**. In 1992 the two groups had voted almost alike.

**Religion.** White evangelical Protestants are among the most Republican groups, at about 80 percent. Black Protestants and Jewish voters are mostly Democratic. People with no religious affiliation, now more than a quarter of adults, lean Democratic. Catholics have often been closely divided, though a majority voted for Trump in 2024.

**Age.** Younger adults are, on average, more liberal than older adults on issues such as same-sex marriage and marijuana. Two explanations are possible. If the gap is a **generational effect**, today's young people will keep their views as they age, and the whole country will slowly change. This is called **generational replacement**. If it is a **life cycle effect**, they will become more conservative as they grow older. One survey cannot tell you which is true. You need data that follow the same generation over time.
      `
    },
    {
      id: 'govpubli3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which way did each group lean in 2024?**`,
      exercise: {
        dropdowns: [
          {
            label: "White evangelical Protestants: ___",
            options: ["Strongly Republican", "Leaned Democratic", "Strongly Democratic"]
          }
        ],
        correctAnswers: ["Strongly Republican"],
        hint1: "About 8 in 10 voted for Trump."
      }
    },
    {
      id: 'govpubli3-content-3',
      type: 'text' as const,
      content: `
**Place.** Large cities vote Democratic, rural areas vote Republican, and suburbs are divided. The Northeast and the Pacific Coast lean Democratic, and much of the South and the Great Plains leans Republican.

**Income.** For most of the last century, richer voters leaned Republican and poorer voters leaned Democratic. That pattern has weakened. In 2024, voters from lower-income households leaned slightly toward Trump, and the highest earners leaned slightly toward Harris.

**Marriage.** Married people vote more Republican than unmarried people. In 2024 the gap was widest between married men and unmarried women.
      `
    },
    {
      id: 'govpubli3-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the diploma divide**`,
      exercise: {
        questions: [
          {
            question: "Suppose white voters with college degrees keep moving toward one party, and white voters without degrees keep moving toward the other. Where would you expect each party to gain ground?",
            options: [
              "One in small towns where fewer people have degrees, and the other in rural farming areas",
              "Both in well-educated suburbs, because people there vote at the highest rates of all",
              "One in well-educated suburbs, and the other in small towns where fewer people have degrees",
              "Neither, because where people live has nothing to do with how much education they have"
            ],
            correctAnswer: 2,
            explanation: "College graduates are concentrated in cities and suburbs, so a divide by education becomes a divide by place. That is one reason the map of swing states has changed."
          }
        ]
      }
    },
    {
      id: 'govpubli3-content-4',
      type: 'text' as const,
      content: `
## Where the Parties Disagree

| Issue | Democrats generally favor | Republicans generally favor |
|---|---|---|
| Abortion | Legal protection for abortion | Limits, usually set by states |
| Guns | Stricter regulation | Strong protection of gun rights |
| Immigration | Paths to legal status | Stricter enforcement |
| Climate | Regulation and clean energy spending | Fewer rules and more energy production |
| Taxes | Higher taxes on high incomes | Lower taxes overall |

Not everyone in a party agrees with its platform. After the Supreme Court overturned *Roe v. Wade* in 2022, voters in several Republican states, including Kansas and Ohio, sided with abortion rights in statewide votes.
      `
    },
    {
      id: 'govpubli3-content-5',
      type: 'text' as const,
      content: `
## Different Kinds of "Conservative" and "Liberal"

The ideologies behind these positions answer two questions: how much should government do about the *economy*, and how much should it do about *social* issues?

- **Liberals** favor more government action on the economy and more personal choice on social issues.
- **Conservatives** favor less regulation of the economy and more support for traditional values.
- **Libertarians** want less government in both areas.
      `
    },
    {
      id: 'govpubli3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which ideology fits the statement?**`,
      exercise: {
        dropdowns: [
          {
            label: "\"Government should stay out of business *and* out of people's private lives.\": ___",
            options: ["Liberal", "Conservative", "Libertarian"]
          }
        ],
        correctAnswers: ["Libertarian"],
        hint1: "Look at both halves of the statement."
      }
    },
    {
      id: 'govpubli3-content-6',
      type: 'text' as const,
      content: `
## Polarization

**Polarization** means that political attitudes move toward the extremes and away from the middle. It can be seen in how far apart the parties are on the same question. In a 2023 Pew survey, 78 percent of Democrats called climate change a major threat, compared with 23 percent of Republicans. In 2008 both parties' candidates for president had supported limits on carbon emissions.

Trust has divided as well. In 2024, Gallup found that 54 percent of Democrats and 12 percent of Republicans trusted the mass media.

Why does this matter for government? Members of Congress answer to voters, and many face a greater threat from a primary challenger in their own party than from the other party. Compromise becomes risky. The result can be **partisan voting**, when members vote with their party, and **gridlock**, when nothing passes because there is no consensus.

> 🔑 Key takeaway: Describe group data precisely, use the words "more likely," and do not claim a cause that the data do not show. Polarization links public opinion to gridlock in Congress.
      `
    },
    {
      id: 'govpubli3-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the trend**`,
      exercise: {
        questions: [
          {
            prompt: "Over 20 years, fewer people call themselves moderate, and the two parties' voters move further apart. What is this trend called?",
            answer: "polarization",
            acceptableAnswers: ["polarization", "Polarization", "political polarization", "polarisation"],
            hint: "Think of the two ends of a magnet."
          }
        ]
      }
    },
    {
      id: 'govpubli3-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Which claim does this evidence support?**`,
      exercise: {
        dropdowns: [
          {
            label: "For 40 years, each generation's views on an issue stay the same, but the country's average moves toward the views of the young: ___",
            options: ["People change as they get older", "New generations replace older ones", "The survey question was biased"]
          }
        ],
        correctAnswers: ["New generations replace older ones"],
        hint1: "Nobody in this example changed their mind."
      }
    },
    {
      id: 'govpubli3-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: from voters to Congress**`,
      exercise: {
        questions: [
          {
            question: "Both parties' voters become more polarized. Which effect on Congress is most likely?",
            options: [
              "More bills pass, because members of both parties agree on the main issues",
              "Fewer bills pass, because the Constitution limits votes by party members",
              "More bills pass, because party leaders lose influence over their members",
              "Fewer bills pass, because members fear being punished for compromise"
            ],
            correctAnswer: 3,
            explanation: "Polarized voters reward loyalty to the party and punish compromise, so cross-party deals become rare and gridlock grows. The Constitution does not limit voting by party."
          }
        ]
      }
    }
  ]
}
