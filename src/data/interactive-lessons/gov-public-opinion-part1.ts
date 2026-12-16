export const govPublicOpinionPart1Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli1-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 1 of 7: Core Concepts**

---

In this part you will learn:

- what public opinion is, and why majorities sometimes lose
- where political views come from
- what makes a poll trustworthy
- the kinds of polls the exam expects you to know

> 🔑 Key idea: **Public opinion** is the mix of views that people hold about politics. Polls try to measure it. A poll is only as good as its *sample* and its *questions*.
      `
    },
    {
      id: 'govpubli1-content',
      type: 'text' as const,
      content: `
## Three Features of an Opinion

Two people can give a pollster the same answer and mean very different things by it. Look for three features:

- **Salience:** how *important* the issue is to a person. Prices at the store are highly salient. Rules for trading with a small country are not.
- **Intensity:** how *strongly* a person holds the view.
- **Stability:** how *long* the view lasts. Party loyalty is usually stable. Approval of a president moves up and down.

## Why Majorities Sometimes Lose

For years, more than 80 percent of Americans have told pollsters that they support background checks for all gun buyers. Congress has not passed such a law. Two reasons explain most of the gap.

**Intensity.** Many supporters agree with the idea but rarely vote because of it. Some opponents vote on that issue alone, call their representatives and join organizations. Politicians notice who will punish them.

**Institutions.** The Constitution does not turn opinion directly into law. A bill must pass two chambers, most bills need 60 votes to end debate in the Senate, and the president may veto the result. Madison *wanted* public opinion to be slowed and filtered.
      `
    },
    {
      id: 'govpubli1-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: majority support, no law**`,
      exercise: {
        questions: [
          {
            question: "A poll shows that 78 percent of people support a new rule and 22 percent oppose it. Few supporters call the issue important. Most opponents say they will vote on it. Which prediction is best?",
            options: [
              "The rule will pass, because lawmakers must follow any clear majority in a poll",
              "The rule may fail, because a poll needs 80 percent support before it counts",
              "The rule will pass, because people who feel strongly are usually ignored",
              "The rule may fail, because the opponents care more and are more likely to act"
            ],
            correctAnswer: 3,
            explanation: "The opponents' views are more intense and more salient, so they put more pressure on officials. Lawmakers are not required to follow polls, and no 80 percent rule exists."
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-2',
      type: 'text' as const,
      content: `
## Where Opinions Come From

**Political socialization** is the process by which people develop their political beliefs, values and habits. It starts in childhood and never completely stops. The main influences are called **agents of socialization**.

- **Family** is usually the strongest. Children hear their parents talk about politics, and many grow up to support the same party.
- **Schools** teach how government works and encourage civic habits such as voting.
- **Peers** matter more as people become teenagers and adults.
- **Media** shape which issues seem important.
- **Religious and civic groups** pass on values and connect people with shared concerns.

Experiences matter as well. Two terms are easy to confuse:

- A **generational effect** comes from events that a whole age group lived through while young. People who grew up during the Great Depression carried its lessons for life.
- A **life cycle effect** comes from a stage that most people pass through, such as paying taxes for the first time, raising children or retiring.
      `
    },
    {
      id: 'govpubli1-input',
      type: 'input-boxes' as const,
      content: `**Check: agents and effects**`,
      exercise: {
        questions: [
          {
            prompt: "A 10-year-old says she supports the same party as her parents and grandparents. Which agent of socialization is most likely at work?",
            answer: "family",
            acceptableAnswers: ["family", "Family", "the family", "parents"],
            hint: "It is usually the first and strongest agent."
          },
          {
            prompt: "A man begins to care about Medicare when he turns 65, as his father did at the same age. Is this a generational effect or a ___ effect?",
            answer: "life cycle",
            acceptableAnswers: ["life cycle", "life-cycle", "lifecycle", "life cycle effect"],
            hint: "It depends on the stage he has reached, not on when he was born."
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-3',
      type: 'text' as const,
      content: `
## What Makes a Poll Scientific?

A national poll may question only 1,000 people out of more than 260 million adults. How can that work?

**Random sampling.** Every person in the population must have an *equal chance* of being chosen. A spoonful of soup tells you how the whole pot tastes, but only if the pot was stirred.

**Margin of error.** A random sample will not match the population perfectly. The margin of error says how far off it is likely to be. For 1,000 people, it is about 3 points in either direction. For 500 people, it is about 4.4 points.

Suppose a poll with a 3-point margin finds Candidate A at 48 percent and Candidate B at 46 percent. A's true support could be between 45 and 51, and B's between 43 and 49. The ranges overlap, so the race is too close to call.

Larger samples shrink the margin of error, but slowly. Going from 1,000 people to 2,000 lowers it only from about 3 points to about 2.
      `
    },
    {
      id: 'govpubli1-input-2',
      type: 'input-boxes' as const,
      content: `**Check: read the margin**`,
      exercise: {
        questions: [
          {
            prompt: "A poll shows a candidate at 52 percent with a margin of error of 4 points. What is the *lowest* level of support that fits the poll?",
            answer: "48",
            acceptableAnswers: ["48", "48%", "48 percent", "forty-eight"],
            hint: "Subtract the margin from the result."
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-4',
      type: 'text' as const,
      content: `
## What the Margin of Error Leaves Out

The margin of error covers only the luck of the draw in a random sample. It does **not** cover these problems:

- **A biased sample.** Some groups had a better chance of being included.
- **Nonresponse.** The people who refuse to answer differ from those who agree.
- **Loaded questions.** "Do you support help for poor families?" gets a different answer from "Do you support welfare?" Good polls use **neutral framing**.
- **Social desirability.** People give the answer that they think sounds best.

The most famous failure came in 1936. The *Literary Digest* mailed ballots to about 10 million people and got back more than 2 million. It predicted that Alf Landon would beat President Franklin Roosevelt. But its lists came largely from telephone directories and car registrations, and in the Depression those owners were wealthier than average. Roosevelt won 46 of 48 states. George Gallup predicted the winner with a far smaller sample that was chosen to look like the electorate.

## Kinds of Polls

| Poll | What it does |
|---|---|
| Opinion poll | Measures views on issues |
| Benchmark poll | Creates a starting picture of a candidate early in the race |
| Tracking poll | Repeats the same questions to follow change |
| Exit poll | Asks voters leaving the polls how and why they voted |

A **push poll** is not a real poll. It spreads negative claims while pretending to ask questions.
      `
    },
    {
      id: 'govpubli1-input-3',
      type: 'input-boxes' as const,
      content: `**Check: wording**`,
      exercise: {
        questions: [
          {
            prompt: "A poll asks, \"Do you support the governor's reckless plan?\" A better poll would describe the plan with ___ wording, which favors neither side.",
            answer: "neutral",
            acceptableAnswers: ["neutral", "Neutral", "unbiased", "neutral framing"],
            hint: "The word describes someone who does not take sides."
          }
        ]
      }
    },
    {
      id: 'govpubli1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which kind of poll is each one?**`,
      exercise: {
        dropdowns: [
          {
            label: "Before announcing, a candidate asks voters whether they know her and what they care about: ___",
            options: ["Benchmark poll", "Tracking poll", "Exit poll", "Push poll"]
          },
          {
            label: "A network asks people outside polling places whom they chose: ___",
            options: ["Benchmark poll", "Tracking poll", "Exit poll", "Push poll"]
          },
          {
            label: "A caller asks, \"Would you still support Lee if you knew he cut veterans' benefits?\" and records no answers: ___",
            options: ["Benchmark poll", "Tracking poll", "Exit poll", "Push poll"]
          }
        ],
        correctAnswers: ["Benchmark poll", "Exit poll", "Push poll"],
        hint1: "It gives a starting point.",
        hint2: "It happens right after people vote.",
        hint3: "Its goal is to spread a claim."
      }
    },
    {
      id: 'govpubli1-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: size or quality?**`,
      exercise: {
        questions: [
          {
            question: "A website gets 500,000 people to click on its election survey. A university questions 1,000 voters chosen at random. Why should you trust the second poll more?",
            options: [
              "Its sample is smaller, and smaller samples always have a smaller margin of error than large ones",
              "Its sample gives every voter an equal chance, while the website counts only those who chose to click",
              "Its sample was chosen by professors, and only universities are allowed to conduct scientific polls",
              "Its sample includes voters of both parties, while a website may legally survey only one party"
            ],
            correctAnswer: 1,
            explanation: "People who choose to take an online survey may differ from everyone else. This is the mistake the Literary Digest made: a huge sample cannot fix a biased one. Smaller samples actually have *larger* margins of error."
          }
        ]
      }
    },
    {
      id: 'govpubli1-content-5',
      type: 'text' as const,
      content: `
## Looking Ahead

Opinions also differ among groups. Age, race, gender, religion, education and region are all connected with political views, because people in a group often share experiences. Part 3 looks at those patterns.

> 🔑 Key takeaway: Family and experience shape opinions, polls measure them, and institutions filter them. To judge a poll, ask who was sampled, how the question was worded, and how large the margin of error is.
      `
    }
  ]
}
