export const govIdeologiesPart1Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol1-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 1 of 7: Core Concepts**

---

| Section |
|---|
| What an ideology is, and the left-right spectrum |
| Liberal, conservative and libertarian views |
| A two-dimensional map: the Nolan chart |
| Core American values and *The Wealth of Nations* |
| Where ideology comes from: political socialization |

> 🔑 Key idea: A political ideology is a connected set of beliefs about what government should do. Americans share many basic values. They disagree about how to apply them.
      `
    },
    {
      id: 'govideol1-content',
      type: 'text' as const,
      content: `
## What Is an Ideology?

Suppose you learn that a voter wants higher taxes on the wealthy and stronger environmental rules. You could probably guess her view on the minimum wage. That is because political beliefs tend to travel in groups. An **ideology** is a connected set of beliefs about the role of government.

The most common way to sort ideologies is a line from left to right.

| Position | Typical view of change and government |
|---|---|
| **Radical** (far left) | Wants fast, fundamental change to the existing system |
| **Liberal** (left) | Wants reform, with government working to reduce inequality |
| **Moderate** (center) | Mixes positions and avoids the extremes |
| **Conservative** (right) | Values tradition, free markets and a limited government role in the economy |
| **Reactionary** (far right) | Wants to return to an earlier social or political order |

Most Americans are near the middle, and many hold a liberal view on one issue and a conservative view on another.
      `
    },
    {
      id: 'govideol1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: The Left-Right Spectrum**`,
      exercise: {
        questions: [
          {
            question: "A candidate says, \"The system basically works, but government must do more to close the gap between rich and poor.\" Where does she belong on the left-right line?",
            options: [
              "Radical, because she wants to change how the economy works",
              "Liberal, because she wants government-led reform within the system",
              "Moderate, because she says that the system basically works",
              "Reactionary, because she is unhappy with the present order"
            ],
            correctAnswer: 1,
            explanation: "She wants reform, not a new system, and she wants government to reduce inequality. That fits liberal. A radical would want to replace the system. A moderate would not call for government to do more on one side of the issue. A reactionary wants to go back to an earlier order."
          }
        ]
      }
    },
    {
      id: 'govideol1-content-2',
      type: 'text' as const,
      content: `
## Three Ideologies the Exam Uses

The exam focuses on how three groups view the role of government.

| | Economy | Social and personal issues |
|---|---|---|
| **Liberals** | Want more regulation and a stronger safety net, such as public health programs and a higher minimum wage | Generally want government to protect personal choices, such as access to abortion, and to protect civil rights |
| **Conservatives** | Want lower taxes, fewer regulations and more left to the market | More willing to use law to support traditional values, such as limits on abortion |
| **Libertarians** | Want little or no regulation beyond protecting property and voluntary trade | Want little government involvement in private life |

A quick way to remember libertarians: they tend to agree with conservatives on taxes and with liberals on personal freedom.

You will also meet two other labels. **Progressives** are on the left and want government to act more quickly and broadly against inequality than most liberals do. **Populism** is a style more than a fixed set of policies. A populist claims to speak for ordinary people against a corrupt elite. There are populists on the left, who usually attack big corporations, and on the right, who usually attack political and cultural elites.
      `
    },
    {
      id: 'govideol1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Applying the Labels** 🎯`,
      exercise: {
        questions: [
          {
            question: "Three senators discuss a bill to legalize and lightly tax marijuana. Senator A supports it because adults should run their own lives and taxes should be low. Senator B opposes it because it weakens traditional values. Senator C supports it but wants strict health rules and a higher tax to fund schools. How are they best labeled?",
            options: [
              "A is libertarian, B is conservative and C is liberal",
              "A is liberal, B is libertarian and C is conservative",
              "A is conservative, B is liberal and C is libertarian",
              "A is libertarian, B is liberal and C is conservative"
            ],
            correctAnswer: 0,
            explanation: "Senator A wants little government in private life and low taxes, which is libertarian. Senator B would use law to support traditional values, which is a conservative position on a social issue. Senator C accepts the personal freedom but wants regulation and public spending, which is liberal."
          }
        ]
      }
    },
    {
      id: 'govideol1-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A voter wants fewer business regulations, lower taxes and no laws about what adults do in private. The ideology that fits best is ___.",
            answer: "libertarianism",
            acceptableAnswers: ["libertarianism", "Libertarianism", "libertarian", "Libertarian"],
            hint: "It favors little government in both the economy and personal life."
          }
        ]
      }
    },
    {
      id: 'govideol1-content-3',
      type: 'text' as const,
      content: `
## A Second Dimension: The Nolan Chart

A single line has trouble with that last voter. Is she on the right because of taxes, or on the left because of personal freedom? The **Nolan chart** solves the problem by asking two questions. How much economic freedom do you want? How much personal freedom do you want?

| | Low economic freedom (more regulation) | High economic freedom (less regulation) |
|---|---|---|
| **High personal freedom** | Liberal | Libertarian |
| **Low personal freedom** | Populist or authoritarian | Conservative |

Read the chart by row and column. A liberal accepts more regulation of business but wants few limits on personal choices. A conservative is the reverse. A libertarian wants freedom on both. The last box fits people who want government to be active in both areas.
      `
    },
    {
      id: 'govideol1-core-values',
      type: 'text' as const,
      content: `
## Core American Values

Americans argue about policy, but most share four basic values:

- **Individualism:** people can shape their own lives through the choices they make.
- **Equality of opportunity:** everyone gets an equal chance to compete. This is not a promise of equal results.
- **Free enterprise:** people pursue their own interests, businesses compete, and government regulates the market only lightly.
- **Rule of law:** everyone, including those in power, must follow the same laws.

Two people can hold the same value and reach opposite conclusions. A liberal may say that equality of opportunity requires public spending on poor schools. A conservative may say it requires letting parents choose their child's school.

### A Required Document: *The Wealth of Nations* (1776)

Adam Smith, a Scottish economist, gave free enterprise its classic defense. Sellers serve us because it pays them to: "It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest." A person seeking only his own gain is "led by an invisible hand to promote an end which was no part of his intention." In other words, self-interest plus competition can benefit everyone, so government should regulate markets only lightly. Conservatives and libertarians often build on this idea.
      `
    },
    {
      id: 'govideol1-check-2',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Core Values**`,
      exercise: {
        questions: [
          {
            question: "A senator opposes a bill that would let the government set prices for prescription drugs. She argues that drug makers competing for profit will lower costs and develop new medicines more effectively than government control would. Which core value, as Adam Smith described it, does her argument rely on?",
            options: [
              "Rule of law: every official and every company must obey the same laws as everyone else",
              "Equality of opportunity: every drug maker deserves the same fair chance to compete for buyers",
              "Free enterprise: self-interest and competition allocate resources better than government control",
              "Individualism: each patient can shape their own life and health through the choices they make"
            ],
            correctAnswer: 2,
            explanation: "The senator says that companies seeking profit will serve patients better than government price-setting. That is free enterprise as Adam Smith described it. Rule of law is about everyone obeying the same laws. Equality of opportunity is about a fair chance to compete, not the good results of competition. Individualism is about personal choices."
          }
        ]
      }
    },
    {
      id: 'govideol1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "\"My success depends on my own choices and effort, not on the group I was born into.\" Which core value does this speaker express?",
            answer: "individualism",
            acceptableAnswers: ["individualism", "Individualism"],
            hint: "The root of the word refers to one person."
          }
        ]
      }
    },
    {
      id: 'govideol1-content-4',
      type: 'text' as const,
      content: `
## Where Ideology Comes From

No one is born a liberal or a conservative. **Political socialization** is the lifelong process of developing political beliefs and values. The main influences, called agents, are:

- **Family.** The strongest early influence. Many children grow up to share their parents' party.
- **Schools.** They teach civic knowledge and shared values. College graduates are also more likely to vote.
- **Peers.** Friends and coworkers can reinforce what you learned at home or pull you away from it.
- **Media.** News and social media shape which issues seem important. People often choose sources they already agree with.
- **Religious and civic groups.** Churches, scouts and volunteer groups pass on values and habits of participation.

Big events matter too. People who were young adults during the Great Depression or after the attacks of September 11, 2001, were shaped by them for years afterward. Part 2 looks at why.
      `
    },
    {
      id: 'govideol1-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A girl learns party loyalty from her parents, civic habits from her school and opinions from her friends. The whole process is called political ___.",
            answer: "political socialization",
            acceptableAnswers: ["political socialization", "Political socialization", "Political Socialization", "socialization"],
            hint: "It has the word \"social\" in it."
          }
        ]
      }
    },
    {
      id: 'govideol1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each story to the agent of socialization.**`,
      exercise: {
        dropdowns: [
          {
            label: "Maya calls herself a Republican at age 10 because both of her parents do: ___.",
            options: ["family", "school", "peers", "media"]
          },
          {
            label: "Luis changes his view on gun laws after months of talking with his college roommates: ___.",
            options: ["family", "school", "peers", "media"]
          },
          {
            label: "Jada starts to care about immigration after seeing it in her news feed every day: ___.",
            options: ["family", "school", "peers", "media"]
          }
        ],
        correctAnswers: ["family", "peers", "media"],
        hint1: "This is the strongest early influence.",
        hint2: "The influence comes from people close to his own age.",
        hint3: "What she sees affects which issues seem important.",
        explanation: "Family is usually the first and strongest influence on party loyalty. Friends and roommates are peers. News feeds are media, which affect the issues people think about. School is also an agent, but none of these stories is about lessons learned in class."
      }
    },
    {
      id: 'govideol1-content-5',
      type: 'text' as const,
      content: `
## From Ideology to Issues

| Issue | Liberal | Conservative | Libertarian |
|---|---|---|---|
| **Taxes** | Higher on top earners to fund programs | Lower for everyone | As low as possible |
| **Minimum wage** | Raise it | Leave it to the market or the states | Abolish it |
| **Health care** | Larger government role | More private competition | Little or no government role |
| **Guns** | More regulation | Protect gun rights | Protect gun rights |
| **Abortion** | Protect access | Restrict it | Divided |

These are tendencies, not rules. The exam asks about what each ideology *generally* favors, so use words such as "generally" and "tend to" in your answers.
      `
    },
    {
      id: 'govideol1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "A pollster places every voter on one left-right line. Why might a two-dimensional chart describe some of them better?",
            options: [
              "Many Americans mix economic and social views, so a 2-D chart separates libertarians and populists whom a single left-right line cannot place.",
              "Nearly all Americans hold consistent liberal or conservative views, so the Nolan Chart only confirms that a single left-right line already places every voter.",
              "The Nolan Chart measures party registration rather than ideology, so it shows how many voters joined the Libertarian or Green Party in each state.",
              "The Nolan Chart ranks voters by income and education, so it reveals class divisions that a left-right spectrum of social views cannot capture."
            ],
            correctAnswer: 0,
            explanation: "A voter can be conservative on taxes and liberal on personal freedom, or the reverse. One line forces that person toward a misleading middle. Two questions, one about the economy and one about personal life, show the difference. The chart measures beliefs. It does not measure party registration, income or education, and many Americans do not hold consistent views across issues."
          }
        ]
      }
    }
  ]
}
