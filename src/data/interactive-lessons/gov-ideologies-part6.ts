export const govIdeologiesPart6Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol6-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 6 of 7: Problem-Solving Workshop**

---

| Section |
|---|
| Three questions for any ideology problem |
| Worked example: reading data on education and voting |
| Worked example: the debate over school vouchers |
| Foundational documents as evidence |

> 🔑 Key idea: Ideology questions ask you to do three things: name the view, connect it to a core belief about government, and support the connection with data or a document.
      `
    },
    {
      id: 'govideol6-content',
      type: 'text' as const,
      content: `
## Three Questions for Any Ideology Problem

When a question describes a person, a policy or a chart, ask:

1. **What should government do, according to this view?** More or less? National or state? In the economy or in private life?
2. **Which ideology generally holds that view?** Liberal, conservative or libertarian.
3. **Which value or interest explains it?** Equality of opportunity, individualism, free enterprise, rule of law, or the balance between liberty and order.

**A short example.** "The city should repeal its rule on how late barbershops may stay open."

- The speaker wants less regulation of business.
- That fits conservatives and libertarians.
- The value is free enterprise: let shops compete and let customers decide.

Can you tell whether the speaker is a conservative or a libertarian? Not from this alone. You would need an opinion on a social issue. Saying what the evidence cannot show is a skill the exam rewards.
      `
    },
    {
      id: 'govideol6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Using the Three Questions**`,
      exercise: {
        questions: [
          {
            question: "A student reads, \"Every child deserves a real chance, so the national government should pay for preschool in low-income towns.\" Which answer completes all three steps?",
            options: [
              "More national spending; generally liberal; equality of opportunity",
              "More national spending; generally libertarian; free enterprise",
              "Less national spending; generally conservative; rule of law",
              "Less national spending; generally liberal; individualism"
            ],
            correctAnswer: 0,
            explanation: "The speaker wants the national government to spend more on education, which liberals generally favor. \"A real chance\" points to equality of opportunity. Libertarians oppose most government spending on social programs, and conservatives generally prefer to leave education to the states."
          }
        ]
      }
    },
    {
      id: 'govideol6-content-2',
      type: 'text' as const,
      content: `
## Worked Example 1: Reading Data

The table shows the margin among college graduates and among voters without a college degree in a Pew Research Center study of the 2024 presidential election.

| Voters | Result |
|---|---|
| With a four-year degree or more | Harris by 16 points |
| Without a four-year degree | Trump by 14 points |

**Step 1: Identify the data point.** College graduates favored Harris by 16 points.

**Step 2: Describe a pattern.** The two groups favored different candidates by large margins. This gap is often called the **diploma divide**.

**Step 3: Draw a conclusion and explain it.** Education is now closely connected to party choice. One likely reason is that social issues have become more important in campaigns, and college graduates tend to be more liberal on those issues.

**Step 4: Name a limit of the data.** The table shows a connection, not a cause. Graduates also differ from other voters in age, income and where they live. And it covers one election, so it cannot show change over time.
      `
    },
    {
      id: 'govideol6-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick Check: What the Data Cannot Show**`,
      exercise: {
        questions: [
          {
            question: "A student looks at the table and writes, \"Going to college makes people vote for Democrats.\" What is the best criticism of this claim?",
            options: [
              "The table shows that two things go together, not that one of them causes the other",
              "The table shows that graduates favored Trump, so the claim reverses the numbers",
              "The table covers only people who did not vote, so it cannot describe an election",
              "The table is based on a vote count, and vote counts are always less accurate than polls"
            ],
            correctAnswer: 0,
            explanation: "Correlation is not causation. Graduates may differ from other voters in many ways that affect how they vote. The claim has the direction right, since graduates favored Harris. The study covered people confirmed to have voted."
          }
        ]
      }
    },
    {
      id: 'govideol6-content-3',
      type: 'text' as const,
      content: `
## Worked Example 2: School Vouchers

**The issue.** A voucher gives parents public money to help pay for a private school. Should states offer them?

**The conservative case.** Parents, not government, should choose. Competition will push all schools to improve. This is the logic of Adam Smith's *The Wealth of Nations*: when people are free to choose, sellers must serve them well. Education should also be controlled by states and families, not by Washington.

**The liberal case.** Public schools serve everyone, and vouchers take money away from them. Equality of opportunity is better served by funding the schools that most children attend.

**The libertarian view.** Choice is better than no choice, so many libertarians support vouchers. Some object that public money will bring public rules to private schools.

Notice that all three sides can claim to support opportunity. They disagree about whether markets or public programs deliver it. In 2002 the Supreme Court allowed a voucher program in Cleveland that included religious schools, so the debate is now fought mostly in state legislatures.
      `
    },
    {
      id: 'govideol6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Same Value, Different Policy** 🎯`,
      exercise: {
        questions: [
          {
            question: "Two lawmakers both say they support equality of opportunity. One wants vouchers, and the other wants more money for public schools. What does this show?",
            options: [
              "People can share a core value and still disagree about government's role in achieving it",
              "People who share a core value will always support the same policies in the end",
              "One of the two must be using the term incorrectly, since a value has only one meaning",
              "Core values have no connection to the positions that lawmakers take on policy"
            ],
            correctAnswer: 0,
            explanation: "Americans interpret shared values differently. For one lawmaker, opportunity means choice and competition. For the other, it means strong public schools. Neither is using the word wrongly, and the values do shape their positions."
          }
        ]
      }
    },
    {
      id: 'govideol6-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "The voucher argument that competition among schools will improve them all rests most directly on the core value of free ___.",
            answer: "enterprise",
            acceptableAnswers: ["enterprise", "Enterprise", "free enterprise"],
            hint: "It is the value Adam Smith defended."
          }
        ]
      }
    },
    {
      id: 'govideol6-content-7',
      type: 'text' as const,
      content: `
## Foundational Documents as Evidence

The argument essay gives you a list of documents and asks you to use at least one. These are the ones that fit ideology best.

| Document | Core idea | Useful for arguing |
|---|---|---|
| **Declaration of Independence** | People have natural rights, and government exists to protect them | Rights come before government |
| **Federalist No. 10** | A large republic controls faction | Diverse parties and groups are healthy |
| **Federalist No. 51** | "Ambition must be made to counteract ambition" | Divided government prevents abuse |
| **Federalist No. 70** | A single, energetic president can act quickly and be held responsible | Strong executive action |
| **Brutus No. 1** | A large national government will swallow the states | Limited national power, a source of small-government conservatism |
| ***The Wealth of Nations*** | Self-interest and competition serve society | Light regulation of markets |
| ***Letter from a Birmingham Jail*** (Martin Luther King Jr., 1963) | People have a duty to resist unjust laws, and waiting too long denies justice | Protest and national action for civil rights |

Choose the document that fits your thesis. Then spend a sentence explaining *how* it fits.
      `
    },
    {
      id: 'govideol6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "An essay argues that peaceful protest against unjust laws strengthens democracy. The best required document is a 1963 letter. Who wrote it?",
            answer: "Martin Luther King Jr.",
            acceptableAnswers: ["Martin Luther King Jr.", "Martin Luther King", "MLK", "King", "Dr. King", "Martin Luther King Jr", "Dr. Martin Luther King Jr."],
            hint: "He wrote it while jailed in Birmingham, Alabama."
          },
          {
            prompt: "In Federalist No. 10, Madison argues that a large republic is the best way to control the effects of ___.",
            answer: "faction",
            acceptableAnswers: ["faction", "Faction", "factions"],
            hint: "It is his word for a group that pursues its own interest against the rights of others."
          }
        ]
      }
    },
    {
      id: 'govideol6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each thesis to the document that supports it best.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"Congress should leave more decisions to the states.\": ___.",
            options: ["Brutus No. 1", "Federalist No. 70", "The Wealth of Nations", "Federalist No. 51"]
          },
          {
            label: "\"Government should stop setting prices for goods.\": ___.",
            options: ["Brutus No. 1", "Federalist No. 70", "The Wealth of Nations", "Federalist No. 51"]
          },
          {
            label: "\"In a crisis, one leader must be able to act quickly.\": ___.",
            options: ["Brutus No. 1", "Federalist No. 70", "The Wealth of Nations", "Federalist No. 51"]
          }
        ],
        correctAnswers: ["Brutus No. 1", "The Wealth of Nations", "Federalist No. 70"],
        hint1: "Which author feared that national power would absorb the states?",
        hint2: "Which author wrote about the butcher, the brewer and the baker?",
        hint3: "Which essay calls for energy in the executive?",
        explanation: "Brutus No. 1 supports limits on national power. The Wealth of Nations supports competition with light regulation. Federalist No. 70 defends a single, energetic executive. Federalist No. 51 would fit a thesis about checks between the branches."
      }
    },
    {
      id: 'govideol6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "A student's thesis is that two parties cannot represent a country as varied as the United States. Which use of Federalist No. 10 makes the strongest evidence?",
            options: [
              "Madison expected a large republic to contain many interests, so squeezing them into two parties may leave some unheard",
              "Madison wrote Federalist No. 10 in 1787, which shows that people have been debating politics for a long time",
              "Madison argued that all factions should be banned, so political parties should not be allowed to compete",
              "Madison designed the two-party system, so the thesis is wrong and the student should choose another position"
            ],
            correctAnswer: 0,
            explanation: "Good evidence is accurate and tied to the thesis. The statement about many interests in a large republic does both. The date alone proves nothing. Madison said that removing the causes of faction would destroy liberty, so he did not want to ban factions, and the Constitution did not create parties."
          }
        ]
      }
    }
  ]
}
