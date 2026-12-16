export const govVotingElectionsPart3Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin3-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 3 of 7: Patterns and Examples**

---

In this part you will learn:

- what a critical election and a realignment are
- how the two parties' coalitions have changed
- how to read election data by group

> 🔑 Key idea: A party is a **coalition**, a collection of groups that vote the same way for different reasons. When groups switch sides, the map changes.
      `
    },
    {
      id: 'govvotin3-content',
      type: 'text' as const,
      content: `
## Critical Elections and Realignment

Most elections change who is in charge but not who supports whom. Once in a while, large groups of voters switch parties and *stay* switched. That lasting change is a **realignment**. An election that brings it about is a **critical election**.

| Election | What changed |
|---|---|
| 1860 | The new Republican Party won in the North as the country split over slavery |
| 1932 | The Great Depression drove voters to the Democrats, who became the majority party |
| 1968 | White Southerners were leaving the Democrats, and Republicans began winning the South |

## The New Deal Coalition

After the crash of 1929, voters blamed President Hoover and the Republicans. Franklin Roosevelt won in 1932 and built the **New Deal coalition**: labor union members, immigrant and Catholic voters in big cities, white Southerners and, by 1936, most Black voters.

That last group is a striking change. Black voters had mostly supported the Republicans, the party of Lincoln, since the Civil War. The economic relief of the New Deal brought many of them to the Democrats.

The coalition contained a conflict that could not last. It included both Black voters who wanted civil rights and white Southerners who supported segregation.
      `
    },
    {
      id: 'govvotin3-input',
      type: 'input-boxes' as const,
      content: `**Check: name the change**`,
      exercise: {
        questions: [
          {
            prompt: "In one election, farm states leave Party A for Party B. They vote for Party B in the next eight elections too. What is this lasting change called?",
            answer: "realignment",
            acceptableAnswers: ["realignment", "Realignment", "party realignment", "political realignment", "a realignment"],
            hint: "An election that starts one is called a critical election."
          }
        ]
      }
    },
    {
      id: 'govvotin3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each election to the change it brought.**`,
      exercise: {
        dropdowns: [
          {
            label: "1860: ___",
            options: ["Voters turned to the Democrats during an economic collapse", "A new party won as the nation divided over slavery", "Republicans began gaining ground in the South"]
          },
          {
            label: "1968: ___",
            options: ["Voters turned to the Democrats during an economic collapse", "A new party won as the nation divided over slavery", "Republicans began gaining ground in the South"]
          }
        ],
        correctAnswers: ["A new party won as the nation divided over slavery", "Republicans began gaining ground in the South"],
        hint1: "Abraham Lincoln was the winner.",
        hint2: "It came a few years after the major civil rights laws."
      }
    },
    {
      id: 'govvotin3-content-2',
      type: 'text' as const,
      content: `
## The Coalition Breaks

President Lyndon Johnson, a Democrat, signed the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Black support for the Democrats grew even stronger, and many white Southerners began to leave. The war in Vietnam and worries about crime pulled away other voters.

Richard Nixon won in 1968, and his appeal to white Southern voters became known as the **Southern strategy**. Ronald Reagan built on it in 1980 by uniting Southerners, religious conservatives, business supporters and some working-class Democrats.

## Was 2024 a Realignment?

Compared with 2020, Republicans gained among Latino voters, young men and voters without a college degree. Donald Trump won all seven swing states.

There are reasons for doubt. His margin in the popular vote was only about 1.5 points. And the party in power lost ground in many countries after prices jumped. In November 2026, voters gave Democrats control of both chambers of Congress.

A realignment must *last*, so it cannot be proved by one election. Many political scientists think gradual change is more common than sudden breaks. In **partisan sorting**, liberals slowly move into one party and conservatives into the other.
      `
    },
    {
      id: 'govvotin3-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the New Deal coalition**`,
      exercise: {
        questions: [
          {
            question: "Why was the New Deal coalition likely to break apart over civil rights?",
            options: [
              "It included only Northern voters, who already agreed about civil rights",
              "It included business owners and farmers, who disagreed about tax rates",
              "It included both Black voters and white Southerners who supported segregation",
              "It included both political parties, which had agreed to share power"
            ],
            correctAnswer: 2,
            explanation: "A coalition can hold while its groups focus on a shared goal, such as economic relief. When civil rights became the main issue, two of its largest groups wanted opposite things."
          }
        ]
      }
    },
    {
      id: 'govvotin3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Realignment, or an ordinary election?**`,
      exercise: {
        dropdowns: [
          {
            label: "A party gains among young voters in one election, when prices are high: ___",
            options: ["Strong evidence of realignment", "Not enough evidence of realignment"]
          }
        ],
        correctAnswers: ["Not enough evidence of realignment"],
        hint1: "Ask whether the change has lasted."
      }
    },
    {
      id: 'govvotin3-content-3',
      type: 'text' as const,
      content: `
## Who Supports Each Party Now?

These are general patterns. Every group contains voters of both parties.

**Groups that lean Democratic:** Black voters (the most loyal group, at about 85 percent in 2024), voters with no religious affiliation, people in large cities, unmarried women, and white voters with college degrees.

**Groups that lean Republican:** white evangelical Protestants (about 80 percent), rural voters, married men, and white voters without college degrees.

**Groups in motion:** Latino voters have favored Democrats, but Republicans won about 46 percent of them in 2024, the highest share in modern exit polls. Asian American voters and young men moved in the same direction that year.

Two patterns deserve names:

- **Gender gap:** women vote more Democratic than men. It has appeared in every presidential election since 1980.
- **Diploma divide:** a split by education. In 2024 exit polls, white college graduates favored Harris 53 to 45, and white voters without degrees favored Trump 66 to 32. In 1992 the two groups had voted almost alike.

Why do groups differ? Group members often share experiences, interests and sources of information. But be careful with data: a table can show *that* groups vote differently. By itself it cannot show *why*.
      `
    },
    {
      id: 'govvotin3-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the gap**`,
      exercise: {
        questions: [
          {
            prompt: "In a Senate race, 54 percent of women and 45 percent of men vote for the Democrat. What is this pattern called? The ___ gap.",
            answer: "gender",
            acceptableAnswers: ["gender", "Gender", "gender gap"],
            hint: "It compares men and women."
          }
        ]
      }
    },
    {
      id: 'govvotin3-content-4',
      type: 'text' as const,
      content: `
## Swing States Change Too

When coalitions shift, so does the map. A **swing state** is one that either party could win.

Ohio and Florida were the most famous swing states in 2000 and 2004. Then white voters without degrees in Ohio and Latino voters in Florida moved toward Republicans, and Trump won both states by more than 10 points in 2024. Meanwhile, growing cities and suburbs made Arizona and Georgia competitive.

| Swing state in 2024 | Trump's margin | Electoral votes |
|---|---|---|
| Wisconsin | 0.9 | 10 |
| Michigan | 1.4 | 15 |
| Pennsylvania | 1.7 | 19 |
| Georgia | 2.2 | 16 |
| Nevada | 3.1 | 6 |
| North Carolina | 3.2 | 16 |
| Arizona | 5.5 | 11 |

Look at the top three rows. Trump won 312 electoral votes. If Wisconsin, Michigan and Pennsylvania had gone the other way, he would have had 268, two short of a majority. Under winner-take-all rules, a small number of voters in a few states can decide the result.
      `
    },
    {
      id: 'govvotin3-input-3',
      type: 'input-boxes' as const,
      content: `**Check: use the table**`,
      exercise: {
        questions: [
          {
            prompt: "Of the seven swing states in the table, which had the closest result?",
            answer: "Wisconsin",
            acceptableAnswers: ["Wisconsin", "wisconsin", "WI"],
            hint: "Look for the smallest margin."
          }
        ]
      }
    },
    {
      id: 'govvotin3-content-5',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Realignment means a *lasting* change in which groups support which party. Use 1932 as your clearest example. For recent elections, describe the trend in the data and say that its future is uncertain.
      `
    },
    {
      id: 'govvotin3-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: continuity and change**`,
      exercise: {
        questions: [
          {
            question: "A question asks for one *continuity* and one *change* in voting coalitions in 2024. Which answer does both?",
            options: [
              "Latino voters moved toward Republicans, while young men also moved toward Republicans",
              "Black voters stayed strongly Democratic, while rural voters stayed strongly Republican",
              "Black voters stayed strongly Democratic, while Latino voters moved toward Republicans",
              "Rural voters moved toward Democrats, while Black voters moved toward Republicans"
            ],
            correctAnswer: 2,
            explanation: "Continuity means something stayed the same, and change means something shifted. The correct answer has one of each. An answer with two changes or two continuities does only half the job, and rural and Black voters did not trade places as one answer claims."
          }
        ]
      }
    }
  ]
}
