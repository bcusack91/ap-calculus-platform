export const govVotingElectionsPart6Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin6-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 6 of 7: Problem-Solving Workshop**

---

In this part you will practice:

- sorting a question by type before you answer
- explaining the result of an election
- showing continuity and change in voting rights
- arguing about the Electoral College

> 🔑 Key idea: Knowing facts is half the job. The other half is doing exactly what the question asks: *explain a cause*, *compare*, or *take a side*.
      `
    },
    {
      id: 'govvotin6-content',
      type: 'text' as const,
      content: `
## First, What Kind of Question Is It?

| The question asks... | So you should... |
|---|---|
| Why did it happen? (cause) | Give two or more causes and link each to the result |
| What stayed the same, and what changed? (comparison over time) | Name one of each and explain both |
| Should we do it? (evaluation) | Take a side, give evidence, answer the other side |
| What do the data show? (data) | State the trend, and then explain it with a course concept |

## Then, Four Steps

1. **Identify** the question type.
2. **Choose** the concept that fits, such as retrospective voting or structural barriers.
3. **Apply** a specific fact: a law, a case, a result or a number from the prompt.
4. **Explain** the link with words such as *because* and *as a result*.

Watch the difference step 4 makes.

- *Weak:* "Turnout is lower in midterms. There is less media coverage."
- *Strong:* "Turnout is lower in midterms **because** there is less media coverage, so fewer people know that an election is taking place or feel that it matters."
      `
    },
    {
      id: 'govvotin6-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: name the question type**`,
      exercise: {
        questions: [
          {
            question: "\"Should states join the National Popular Vote Interstate Compact?\" What does this question call for?",
            options: [
              "Two causes linked to one historical result",
              "One thing that stayed the same and one that changed",
              "A claim with evidence and an answer to the other side",
              "A description of the trend in a set of numbers"
            ],
            correctAnswer: 2,
            explanation: "The word \"should\" signals evaluation. You need to take a position, support it and respond to an opposing view."
          }
        ]
      }
    },
    {
      id: 'govvotin6-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: a required case**`,
      exercise: {
        questions: [
          {
            question: "A question asks you to explain how *Citizens United v. FEC* (2010) affected elections. Which answer is strongest?",
            options: [
              "It was decided by a vote of 5 to 4 in January 2010, and Justice Anthony Kennedy wrote the opinion",
              "It let corporations give unlimited amounts directly to candidates, so candidates rely on them",
              "It protected independent spending as speech, so corporations, unions and super PACs could spend far more",
              "It banned corporations and unions from buying ads, so candidates must raise more from voters"
            ],
            correctAnswer: 2,
            explanation: "The strong answer states the holding and links it to an effect with \"so.\" Facts about the vote do not explain an effect. Direct corporate gifts to federal candidates are still illegal, and the case removed limits instead of adding a ban."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-2',
      type: 'text' as const,
      content: `
## Example 1: Explaining a Result

*Why did Donald Trump win in 2024, although his campaign raised less money than Kamala Harris's?*

**Identify:** This is a cause question, so one reason is not enough.

**Choose:** Retrospective voting, shifts in coalitions, and the limits of money.

**Apply:**

- Inflation had peaked at about 9 percent in June 2022. It then slowed, but prices stayed high, and many voters named the economy as a top issue. President Biden's approval rating was about 40 percent.
- Republicans gained among Latino voters and young men compared with 2020.
- Biden left the race in July, so Harris had only about 15 weeks to campaign as the nominee.
      `
    },
    {
      id: 'govvotin6-content-3',
      type: 'text' as const,
      content: `
**Explain:** "Trump won mainly because many voters judged the party in power by the rise in prices, which is retrospective voting. Harris was the sitting vice president, so voters connected her with that record. Her money paid for more ads, but ads rarely change the minds of voters who already have a strong opinion."

Notice two things about this answer. It names the concept *and* explains it. It also deals with the puzzle in the question, which is why more money did not bring victory.

Finally, think about how sure you can be. The evidence supports several causes, and experts still argue about how much each one mattered. Avoid writing that one factor "proves" the result.
      `
    },
    {
      id: 'govvotin6-input',
      type: 'input-boxes' as const,
      content: `**Check: choose the concept**`,
      exercise: {
        questions: [
          {
            prompt: "In the example, voters blamed the party in power for rising prices over the past few years. Which model of voting is this? ___ voting.",
            answer: "retrospective",
            acceptableAnswers: ["retrospective", "Retrospective", "retrospective voting"],
            hint: "The prefix means backward."
          }
        ]
      }
    },
    {
      id: 'govvotin6-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: strong causal reasoning**`,
      exercise: {
        questions: [
          {
            question: "Which sentence explains a cause, instead of only listing a fact?",
            options: [
              "Harris was the vice president, and inflation had peaked at about 9 percent in June 2022",
              "Trump won 312 electoral votes, and Harris won 226, with seven swing states in play",
              "Because Harris was vice president, voters unhappy about prices held her partly responsible",
              "Republicans gained among Latino voters, and Democrats held on to most Black voters"
            ],
            correctAnswer: 2,
            explanation: "The correct sentence uses \"because\" to link a fact to voters' behavior. The others are accurate, but each one places two facts side by side without connecting them to the result."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-4',
      type: 'text' as const,
      content: `
## Example 2: Continuity and Change

*Explain one continuity and one change in voting rights from 1870 to today.*

**Identify:** A comparison over time. You need one of each.

**Choose and apply:**

- *Change:* In 1870 the 15th Amendment barred denying the vote because of race, but for decades Southern states were not forced to obey it. After 1965 the Voting Rights Act gave the national government real tools to enforce it.
- *Continuity:* States have controlled how elections are run the whole time. They used that power for literacy tests in the past. Today they decide on voter ID, registration and early voting.

**Explain:** "The right to vote has become far better protected, because Congress passed laws to enforce the 15th Amendment. But states still set the rules, so access to voting still depends partly on where a person lives."

**Go one step further.** Change can also run backward. The Supreme Court ended preclearance in practice in *Shelby County v. Holder* (2013), so one of the strongest tools from 1965 is no longer in use.
      `
    },
    {
      id: 'govvotin6-check-2',
      type: 'multiple-choice' as const,
      content: `**Check: continuity**`,
      exercise: {
        questions: [
          {
            question: "Which statement describes a *continuity* in American voting since 1870?",
            options: [
              "The national government must approve new voting rules in some states",
              "Literacy tests are used to decide who is able to register",
              "Citizens who are 18, 19 or 20 years old have the right to vote",
              "States decide many of the rules for how elections are run"
            ],
            correctAnswer: 3,
            explanation: "States controlled election rules in 1870 and still do. Preclearance lasted only from 1965 to 2013, literacy tests were ended by the Voting Rights Act, and the voting age changed in 1971."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-5',
      type: 'text' as const,
      content: `
## Example 3: Taking a Side

*Should the Electoral College be replaced by a national popular vote?*

| For replacing it | For keeping it |
|---|---|
| The popular vote winner has lost five times | Candidates must win support across many states |
| Campaigns ignore most states | States keep an important role, which fits federalism |
| A vote in Wyoming counts almost four times as much as a vote in California | A close result means a recount in a few states, not the whole country |

How does the Wyoming comparison work? Wyoming has about 590,000 people and 3 electors, or one for every 196,000 people. California has about 39 million people and 54 electors, or one for every 730,000.

**Use a required document.** In *Federalist No. 10*, Madison hoped that passing the public's views through a chosen body of citizens would "refine and enlarge" them. A defender can use that idea to support indirect elections. A critic can use the Declaration of Independence, which says that governments get their power from "the consent of the governed."
      `
    },
    {
      id: 'govvotin6-check-3',
      type: 'multiple-choice' as const,
      content: `**Check: match evidence to a side**`,
      exercise: {
        questions: [
          {
            question: "Which piece of evidence best supports *keeping* the Electoral College?",
            options: [
              "In 2024 the campaigns spent most of their time and money in seven states",
              "In 2016 the winner received nearly 3 million fewer votes than the loser",
              "Voters in small states have more electoral weight per person than others",
              "A candidate cannot win by running up huge margins in only a few large cities"
            ],
            correctAnswer: 3,
            explanation: "Needing support from many states is the classic defense. The other facts are usually cited by critics: most states are ignored, the popular vote winner can lose, and votes have unequal weight."
          }
        ]
      }
    },
    {
      id: 'govvotin6-content-6',
      type: 'text' as const,
      content: `
## Answering the Other Side

A response to an opposing view has two parts. First state the other side's best argument fairly. Then explain why your claim still holds.

> "Defenders say the Electoral College protects small states. But campaigns rarely visit Wyoming or Vermont, because the winner there is never in doubt. The system protects *swing* states, not small ones."

Be accurate about how change could happen. An amendment needs two-thirds of both chambers of Congress and three-fourths of the states. The National Popular Vote Interstate Compact tries another path, in which states use their own power under Article II to choose their electors.
      `
    },
    {
      id: 'govvotin6-content-7',
      type: 'text' as const,
      content: `
## Documents and Cases for This Topic

| Source | How to use it |
|---|---|
| 15th, 19th, 24th and 26th Amendments | Expansion of the right to vote |
| 17th Amendment | Senators chosen by voters, not legislatures |
| Federalist No. 10 | Representation, factions and the large republic |
| Federalist No. 51 | Limits on majorities through divided power |
| Brutus No. 1 | Fear that distant representatives will lose touch with the people |
| *Baker v. Carr* (1962) | Courts may hear challenges to unfair districts |
| *Shaw v. Reno* (1993) | Voters may challenge districts that can be explained only by race |
| *Citizens United v. FEC* (2010) | Independent spending is protected speech |
      `
    },
    {
      id: 'govvotin6-input-2',
      type: 'input-boxes' as const,
      content: `**Check: apply the rules**`,
      exercise: {
        questions: [
          {
            prompt: "Three candidates win 250, 200 and 88 electoral votes. How many more votes does the leader need for a majority?",
            answer: "20",
            acceptableAnswers: ["20", "twenty", "20 votes"],
            hint: "A majority of 538 is 270."
          },
          {
            prompt: "Before one amendment, state legislatures chose U.S. senators. Which amendment gave that choice to voters? Give its number.",
            answer: "17th",
            acceptableAnswers: ["17th", "17", "Seventeenth", "seventeenth amendment", "17th Amendment"],
            hint: "It was ratified in 1913."
          }
        ]
      }
    },
    {
      id: 'govvotin6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which document would best support each claim?**`,
      exercise: {
        dropdowns: [
          {
            label: "Even a large majority should have to get past several institutions before it can act: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1"]
          },
          {
            label: "Elected representatives can improve on the raw opinions of the public: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1"]
          }
        ],
        correctAnswers: ["Federalist No. 51", "Federalist No. 10"],
        hint1: "Think of divided power and checks.",
        hint2: "Madison hoped they would \"refine and enlarge\" public views."
      }
    },
    {
      id: 'govvotin6-content-8',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Name the question type, choose the concept, apply a specific fact, and explain the link. For an argument, always answer the other side.
      `
    },
    {
      id: 'govvotin6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**One more claim to match.**`,
      exercise: {
        dropdowns: [
          {
            label: "One representative for hundreds of thousands of people cannot know what they want: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1"]
          }
        ],
        correctAnswers: ["Brutus No. 1"],
        hint1: "The author wanted government to stay small and close to the people."
      }
    }
  ]
}
