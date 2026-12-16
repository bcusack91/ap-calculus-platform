export const govIdeologiesPart2Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol2-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 2 of 7: Key Processes**

---

| Section |
|---|
| How ideology changes over a lifetime |
| How polls measure opinion |
| Ideology and economic policy |
| Ideology, the courts and federalism |

> 🔑 Key idea: This part follows ideology from its formation, to its measurement in polls, to the policies it produces.
      `
    },
    {
      id: 'govideol2-content',
      type: 'text' as const,
      content: `
## How Ideology Changes over a Lifetime

Two ideas explain why people of different ages often disagree. Students mix them up, so learn the difference.

A **generational effect** comes from living through the same events at the same age. People who came of age during the Great Depression saw the New Deal as a rescue, and many stayed loyal Democrats for decades. The effect stays with the group as it gets older.

A **life-cycle effect** comes from the stage of life a person has reached. Someone may start to care about property taxes after buying a home, or about Social Security when nearing retirement. The effect comes to each generation in turn.

Here is a test. Ask, "Will today's young people think this way when they are old?" If the answer is yes, because their shared experience stays with them, the effect is generational. If they will change as they reach new stages of life, it is a life-cycle effect.

Young adulthood is when major events tend to leave the deepest mark, because people are forming their own opinions for the first time.
      `
    },
    {
      id: 'govideol2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Two Kinds of Effects**`,
      exercise: {
        questions: [
          {
            question: "In 1990, retired voters ranked Medicare as a top issue. In 2020, a completely different group of retired voters did the same. Which explanation fits best?",
            options: [
              "A life-cycle effect, because people care more about health coverage as they get older",
              "A generational effect, because the two groups lived through the same events in youth",
              "A generational effect, because Medicare was created when both groups were children",
              "A sampling error, because opinions on an issue should change over thirty years"
            ],
            correctAnswer: 0,
            explanation: "The two groups belong to different generations but share a stage of life, so the life cycle explains the pattern. A generational effect would stay with one group as it aged. Nothing in the example suggests that the polls were done badly."
          }
        ]
      }
    },
    {
      id: 'govideol2-content-2',
      type: 'text' as const,
      content: `
## How Polls Measure Opinion

A **poll** asks a small group of people, called a **sample**, in order to estimate what everyone thinks. Four things make a poll trustworthy.

- **A random sample.** Everyone in the population has an equal chance of being chosen. In 1936 the *Literary Digest* magazine collected more than 2 million responses and still predicted the wrong president, because its lists came largely from telephone and car owners, who were richer than most voters. How people are chosen matters more than how many there are.
- **A reported margin of error.** A random sample of about 1,000 people has a margin of error of about plus or minus 3 points. If a candidate polls at 48 percent, the true figure is probably between 45 and 51. When two candidates are within the margin, the poll does not show a clear leader.
- **Neutral questions.** Asking about "aid to the poor" gets more support than asking about "welfare." Wording can push people toward an answer.
- **Clear reporting.** The results should say who was asked, when and how.

Know the types of polls, too.

| Type | What it does |
|---|---|
| **Opinion poll** | Measures views on issues |
| **Benchmark poll** | Sets a starting point for a candidate early in a campaign |
| **Tracking poll** | Repeats over time to follow changes |
| **Exit poll** | Asks people leaving the polls how and why they voted |
      `
    },
    {
      id: 'govideol2-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Reading a Poll**`,
      exercise: {
        questions: [
          {
            prompt: "A poll shows 47 percent for one candidate and 46 percent for the other, \"plus or minus 3 points.\" The \"plus or minus 3\" is called the ___.",
            answer: "margin of error",
            acceptableAnswers: ["margin of error", "Margin of error", "Margin of Error", "sampling error"],
            hint: "It tells you how far the result may be from the true figure."
          },
          {
            prompt: "A campaign polls the same state every week to see whether its ads are working. This is a ___ poll.",
            answer: "tracking",
            acceptableAnswers: ["tracking", "Tracking", "tracking poll"],
            hint: "It follows changes over time."
          }
        ]
      }
    },
    {
      id: 'govideol2-content-3',
      type: 'text' as const,
      content: `
## Ideology and Economic Policy

Two different tools are used to influence the economy. **Fiscal policy** is taxing and spending, and it is set by Congress and the President. **Monetary policy** is control of interest rates and the money supply, and it is set by the **Federal Reserve** ("the Fed"), an independent agency that seeks maximum employment and stable prices.

Liberals and conservatives often disagree on fiscal policy.

| | Keynesian | Supply-side |
|---|---|---|
| **What drives growth** | Demand, meaning people buying things | Production, meaning businesses investing and people working |
| **What to do in a slump** | Spend more or cut taxes for consumers, even if the deficit grows | Cut taxes, especially on high earners and businesses, and reduce regulation |
| **Who tends to favor it** | Liberals | Conservatives |
| **Example** | The 2009 stimulus law after the financial crisis | The 1981 Reagan tax cuts |

The Fed uses a different lever. Raising interest rates makes borrowing more expensive, which slows spending and helps bring down inflation. Cutting rates does the opposite.

## Ideology and the Courts

Presidents usually nominate judges who share their general outlook, so elections shape the courts for decades. Two terms describe how judges use their power.

- **Judicial restraint** says courts should stick to existing precedent and leave most decisions to elected branches.
- **Judicial activism** says courts may overturn precedent or strike down laws when the Constitution requires it.

Neither term belongs to one party. *Brown v. Board of Education* (1954), praised by liberals, rejected the old "separate but equal" precedent. *Dobbs* (2022), praised by conservatives, overruled *Roe v. Wade*.
      `
    },
    {
      id: 'govideol2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Courts and Ideology** 🎯`,
      exercise: {
        questions: [
          {
            question: "A judge believes that a gun law is foolish. She upholds it anyway because elected lawmakers passed it and earlier cases allow laws like it. Which approach is she using?",
            options: [
              "Judicial restraint, because she follows precedent and defers to the elected branch",
              "Judicial activism, because she puts aside her own opinion of the policy",
              "Judicial activism, because upholding a gun law is a liberal policy outcome",
              "Judicial restraint, because a judge must never strike down a law for any reason"
            ],
            correctAnswer: 0,
            explanation: "Restraint means following precedent and leaving policy choices to elected officials, which is what she did. Activism describes a willingness to overturn laws or precedent, and it is not defined by whether the result pleases liberals or conservatives. Restraint does not mean that courts can never strike down a law."
          }
        ]
      }
    },
    {
      id: 'govideol2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A senator says, \"Courts should respect precedent and leave policy to elected lawmakers.\" He is describing judicial ___.",
            answer: "judicial restraint",
            acceptableAnswers: ["judicial restraint", "Judicial restraint", "Judicial Restraint", "restraint"],
            hint: "The word means holding back."
          }
        ]
      }
    },
    {
      id: 'govideol2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each action to the approach.**`,
      exercise: {
        dropdowns: [
          {
            label: "During a recession, Congress spends more on roads and unemployment benefits to boost buying: ___.",
            options: ["Keynesian fiscal policy", "supply-side fiscal policy", "monetary policy"]
          },
          {
            label: "Congress cuts the top income tax rate so that people will invest more: ___.",
            options: ["Keynesian fiscal policy", "supply-side fiscal policy", "monetary policy"]
          },
          {
            label: "The Federal Reserve raises interest rates to slow inflation: ___.",
            options: ["Keynesian fiscal policy", "supply-side fiscal policy", "monetary policy"]
          }
        ],
        correctAnswers: ["Keynesian fiscal policy", "supply-side fiscal policy", "monetary policy"],
        hint1: "The goal is to raise demand.",
        hint2: "The goal is to encourage production and investment.",
        hint3: "Which policy is set by the Fed and not by Congress?",
        explanation: "Spending to raise demand is Keynesian. Cutting top tax rates to encourage investment is supply-side. Both are fiscal policy because Congress and the President control taxes and spending. Interest rates are monetary policy, which belongs to the Federal Reserve."
      }
    },
    {
      id: 'govideol2-content-4',
      type: 'text' as const,
      content: `
## Ideology and Federalism

Who should handle social issues such as education and public health? Liberals generally want a larger national role, so that people in every state get the same basic protection. Conservatives generally want more left to the states, which are closer to the people. Libertarians want little involvement from either level, except to protect property and individual liberty.

The 1996 welfare reform law shows the conservative preference. It gave states block grants and let them design their own programs. The Affordable Care Act of 2010 shows the liberal preference. It set national rules for health insurance and offered states money to cover more people.

Both sides bend when it suits them. Members of each party have used state power to resist a president from the other party, and have supported national rules when their own party was in charge.
      `
    },
    {
      id: 'govideol2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "A governor says, \"Washington should send us the money with no strings and let our state decide how to run its own schools.\" Which ideology does this view generally match, and why?",
            options: [
              "Conservative, because it favors less national involvement and more state control over education",
              "Liberal, because it favors less national involvement and more state control over education",
              "Libertarian, because it favors a large state program in place of a large national program",
              "Liberal, because it favors national standards so that each state provides the same schools"
            ],
            correctAnswer: 0,
            explanation: "Conservatives generally prefer that states handle issues such as education with few national rules. Liberals generally favor more national involvement. The governor is not asking for national standards. A libertarian would want little involvement from either level, not a large state program."
          }
        ]
      }
    }
  ]
}
