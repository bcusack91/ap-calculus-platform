export const govIdeologiesPart3Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol3-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 3 of 7: Patterns & Examples**

---

| Section |
|---|
| Which groups lean which way |
| How coalitions change: realignment |
| Polarization and sorting |
| Issue ownership |

> 🔑 Key idea: Group patterns help predict how people vote, but they are averages and not rules about any one person. The patterns also change. When large groups move from one party to the other and stay there, the parties themselves change.
      `
    },
    {
      id: 'govideol3-content',
      type: 'text' as const,
      content: `
## Which Groups Lean Which Way

Campaigns study voting by group. The table uses a Pew Research Center study of people confirmed to have voted in the 2024 presidential election.

| Group | Result in 2024 |
|---|---|
| Women | Harris by 7 points |
| Men | Trump by 12 |
| College graduates | Harris by 16 |
| Voters without a college degree | Trump by 14 |
| City voters | Harris by 32 |
| Rural voters | Trump by 40 |
| Black voters | Harris by 68 |
| Hispanic voters | Harris by 3 |

Some of these patterns have names.

- **The gender gap.** Women have voted more Democratic than men in every presidential election since 1980.
- **The education gap.** Voters with college degrees now lean Democratic, and voters without them lean Republican. A generation ago the pattern was weaker and often ran the other way.

Religion matters too. White evangelical Protestants have been among the most Republican groups, and voters with no religious affiliation lean strongly Democratic.

Patterns can move quickly. Hispanic voters favored the Democrat by a wide margin in 2020 and by only 3 points in 2024, and polls suggested that many moved back toward Democrats in the 2026 midterms. Be careful about calling any one election permanent.
      `
    },
    {
      id: 'govideol3-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "In the 2024 table, women and men voted differently. The persistent difference between them since 1980 is called the ___.",
            answer: "gender gap",
            acceptableAnswers: ["gender gap", "Gender gap", "Gender Gap", "the gender gap"],
            hint: "Two words. The first names the characteristic that is being compared."
          }
        ]
      }
    },
    {
      id: 'govideol3-content-2',
      type: 'text' as const,
      content: `
## How Coalitions Change: Realignment

A **realignment** is a lasting shift in which groups support which party. The election that reveals it is often called a **critical election**. Two examples matter most.

**The New Deal coalition (1932).** After the Great Depression began, Franklin Roosevelt brought together union members, city Catholics and Jews, Black voters in the North and white Southerners. Democrats won most national elections for the next thirty years.

**The South shifts (1960s to the 1990s).** When a Democratic president signed the Civil Rights Act of 1964 and the Voting Rights Act of 1965, the coalition began to split. Over the next few decades, most white Southerners moved to the Republican Party. Black voters became the most loyal Democratic group.

Many political scientists see a third shift under way. Since about 2016, the education gap has widened sharply, which some call the **diploma divide**. Whether it lasts will decide whether it counts as a realignment.
      `
    },
    {
      id: 'govideol3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Read the table. Match each group to the description.**`,
      exercise: {
        dropdowns: [
          {
            label: "The group in the table with the largest margin for Trump: ___.",
            options: ["rural voters", "city voters", "Hispanic voters", "men"]
          },
          {
            label: "The group in the table that was closest to evenly split: ___.",
            options: ["rural voters", "city voters", "Hispanic voters", "men"]
          },
          {
            label: "The group that voted strongly for Harris and is defined by where people live: ___.",
            options: ["rural voters", "city voters", "Hispanic voters", "men"]
          }
        ],
        correctAnswers: ["rural voters", "Hispanic voters", "city voters"],
        hint1: "Compare the margins of 12, 14 and 40.",
        hint2: "Look for the smallest number.",
        hint3: "Two groups are defined by place.",
        explanation: "Rural voters favored Trump by 40 points, the largest margin for him in the table. Hispanic voters were closest to even, at 3 points. City voters favored Harris by 32. Men favored Trump, but by a smaller margin than rural voters did."
      }
    },
    {
      id: 'govideol3-content-3',
      type: 'text' as const,
      content: `
## Polarization and Sorting

**Polarization** means the two sides move farther apart. Several things are happening at once, and it helps to keep them separate.

- **Partisan sorting.** Conservatives have gathered in the Republican Party and liberals in the Democratic Party. Fifty years ago each party had many of both.
- **Elite polarization.** Members of Congress vote with their own party far more often than they used to. Politicians moved apart earlier and farther than most voters.
- **Affective polarization.** This is about feelings. People increasingly dislike and distrust the other party. In 1960 about 5 percent of Americans said they would be upset if their child married someone from the other party. In recent surveys the share is several times larger.

The third kind can grow even when people do not disagree much more about policy.
      `
    },
    {
      id: 'govideol3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Realignment** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which sequence correctly describes three shifts in the parties' coalitions since 1932?",
            options: [
              "Labor and Black voters join the Democrats, white Southerners become Republicans, college graduates move toward Democrats",
              "Labor and Black voters join the Republicans, white Southerners become Democrats, college graduates move toward Republicans",
              "Farmers and business owners join the Democrats, Black voters become Republicans, voters without degrees move toward Democrats",
              "White Southerners join the Republicans in 1932, return to the Democrats in 1964, and leave both of the parties after 2016"
            ],
            correctAnswer: 0,
            explanation: "Roosevelt's New Deal coalition was Democratic and included labor, city voters and Black voters. After the civil rights laws of 1964 and 1965, white Southerners gradually became Republican. Since about 2016, college graduates have moved toward Democrats and voters without degrees toward Republicans. The other choices reverse one or more of these shifts."
          }
        ]
      }
    },
    {
      id: 'govideol3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "In 1932, groups such as union members and city voters joined the Democratic Party and stayed for decades. A lasting shift like this is called a ___.",
            answer: "realignment",
            acceptableAnswers: ["realignment", "Realignment", "party realignment", "critical election"],
            hint: "The party \"lines\" are redrawn."
          },
          {
            prompt: "A survey finds that members of each party see the other side as dishonest, even though their policy views have barely moved. This is ___ polarization.",
            answer: "affective",
            acceptableAnswers: ["affective", "Affective", "affective polarization"],
            hint: "The word has to do with feelings."
          }
        ]
      }
    },
    {
      id: 'govideol3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "In 1970, Congress included many liberal Republicans and conservative Democrats. Today it has very few of either. Which term best describes this change?",
            options: [
              "Partisan sorting, because ideology and party now line up more closely",
              "Dealignment, because members of Congress no longer belong to a party",
              "Socialization, because members of Congress learned politics from their parents",
              "A gender gap, because men and women in Congress now vote differently"
            ],
            correctAnswer: 0,
            explanation: "Sorting means that liberals end up in one party and conservatives in the other. Dealignment is a weakening of party ties, and party ties in Congress have grown stronger. Socialization explains how individuals form beliefs, not how the two parties became more uniform. Nothing in the question compares men and women."
          }
        ]
      }
    },
    {
      id: 'govideol3-content-4',
      type: 'text' as const,
      content: `
## Issue Ownership

Voters trust each party more on certain issues. Political scientists call this **issue ownership**. Democrats have usually been trusted more on health care, education and the environment. Republicans have usually been trusted more on national defense, crime and taxes.

This affects strategy. A Democratic candidate wants the campaign to be about health care, and a Republican wants it to be about crime. Each side is trying to change the subject as much as to win the argument.
      `
    },
    {
      id: 'govideol3-check-owner',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Issue Ownership**`,
      exercise: {
        questions: [
          {
            question: "A week before an election, voters trust Party A on schools and Party B on border security. A crisis at the border fills the news. Why does this help Party B?",
            options: [
              "Voters are now focused on an issue on which they already trust Party B more",
              "Voters now believe that Party A caused the border crisis on purpose",
              "Voters now change their party registration to match the top news story",
              "Voters now care about every issue equally, which favors the smaller party"
            ],
            correctAnswer: 0,
            explanation: "Issue ownership matters most when the issue is on people's minds. The crisis does not change which party is trusted. It changes which issue seems most important. Nothing suggests that voters blame Party A, switch registration or weigh all issues equally."
          }
        ]
      }
    }
  ]
}
