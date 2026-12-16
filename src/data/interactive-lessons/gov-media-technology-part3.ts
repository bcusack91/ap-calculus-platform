export const govMediaTechnologyPart3Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia3-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 3 of 7: Patterns & Examples**

---

| Section |
|---|
| More choices, smaller audiences |
| Echo chambers and filter bubbles |
| Falling trust in the news |
| What it means for democracy |

> 🔑 Key idea: Americans once shared a few news sources. Now they have thousands. More choice gives people more freedom, and it also means that they may not share the same facts.
      `
    },
    {
      id: 'govmedia3-content',
      type: 'text' as const,
      content: `
## More Choices, Smaller Audiences

In the 1970s three television networks, ABC, CBS and NBC, reached most of the country every evening. Their audiences were too broad for them to take sides, so they aimed for the middle.

Cable changed the business. With dozens of channels, a network could succeed with a smaller, loyal audience. Fox News built a conservative following, and MSNBC (now MS NOW) built a liberal one. Programs made for people with one political outlook are called **ideologically oriented programming**. Talk radio and podcasts often work the same way.

Many people respond by choosing news they already agree with. Researchers call this **selective exposure**. It can happen on the left and on the right.

## Echo Chambers and Filter Bubbles

The two terms are close, but the cause is different.

- In an **echo chamber**, *people* choose sources that agree with them. They follow friends with the same views and hear those views repeated.
- In a **filter bubble**, an *algorithm* does the choosing. The app notices what you click and shows you more of it, without telling you what it left out.

Either way, existing beliefs are reinforced.

Be careful not to overstate this. Some studies have found that people's own choices matter more than algorithms do, and that most people still see some views they disagree with.
      `
    },
    {
      id: 'govmedia3-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Bubble or Chamber?**`,
      exercise: {
        questions: [
          {
            question: "Ana never changed any settings. Her video app noticed that she watched one conservative clip, and it now shows her almost nothing else. Which term fits best?",
            options: [
              "An echo chamber, because she selected the sources herself",
              "Agenda setting, because she now ranks issues differently",
              "Horse-race coverage, because the clips are about polls",
              "A filter bubble, because an algorithm narrowed what she sees"
            ],
            correctAnswer: 3,
            explanation: "The app's algorithm did the narrowing, so this is a filter bubble. It would be an echo chamber if she had chosen only conservative sources. The example does not say that her list of important issues changed or that the clips are about polls."
          }
        ]
      }
    },
    {
      id: 'govmedia3-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A liberal voter watches only liberal hosts, and a conservative voter watches only conservative ones. Choosing news that matches your views is called selective ___.",
            answer: "exposure",
            acceptableAnswers: ["exposure", "Exposure", "selective exposure"],
            hint: "The voter decides what to be exposed to."
          }
        ]
      }
    },
    {
      id: 'govmedia3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the change in the media.**`,
      exercise: {
        dropdowns: [
          {
            label: "A cable show is designed for viewers of one political outlook: ___.",
            options: ["ideologically oriented programming", "technology that reinforces beliefs", "doubt about credibility", "more media choices"]
          },
          {
            label: "A feed keeps showing a user posts like the ones she liked before: ___.",
            options: ["ideologically oriented programming", "technology that reinforces beliefs", "doubt about credibility", "more media choices"]
          },
          {
            label: "After several fake videos, voters no longer know which clips are real: ___.",
            options: ["ideologically oriented programming", "technology that reinforces beliefs", "doubt about credibility", "more media choices"]
          }
        ],
        correctAnswers: ["ideologically oriented programming", "technology that reinforces beliefs", "doubt about credibility"],
        hint1: "The program is aimed at one side.",
        hint2: "The app learns from past clicks.",
        hint3: "People are not sure what they can trust.",
        explanation: "These are factors that the AP course says affect democratic debate and political knowledge. Programs aimed at one side and technology that repeats what users like can both strengthen existing beliefs. Fake material creates doubt about which sources are credible."
      }
    },
    {
      id: 'govmedia3-content-2',
      type: 'text' as const,
      content: `
## Falling Trust in the News

Gallup has asked Americans for decades whether they trust newspapers, television and radio to report the news fully, accurately and fairly. The table shows the share who say they trust the media "a great deal" or "a fair amount."

| Year | All adults |
|---|---|
| 1976 | 72% |
| 2016 | 32% |
| 2024 | 31% |
| 2025 | 28% |
| 2026 | 33% |

Party matters a great deal. In 2024, 54 percent of Democrats trusted the media, but only 12 percent of Republicans did. In 2026 trust among Republicans rose to 22 percent, which was still far below the level among Democrats.

Why did trust fall? Likely reasons include political leaders who attack the press, **partisan** outlets that openly favor one party, and an internet full of false stories. Low trust then feeds the next step: people who distrust the mainstream look for alternatives that match their views.
      `
    },
    {
      id: 'govmedia3-check-trust',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Reading the Trend**`,
      exercise: {
        questions: [
          {
            question: "Which conclusion does the Gallup table support?",
            options: [
              "Trust in 2026 was less than half of what it was in 1976",
              "Trust has gone down in every single year since 1976",
              "Trust fell because people started to use social media",
              "Trust in 2026 was the lowest in the history of the poll"
            ],
            correctAnswer: 0,
            explanation: "Half of 72 is 36, and 33 is below that. The table shows a rise from 2025 to 2026, so trust did not fall every year and 2026 was not the lowest point shown. The table gives numbers, not causes, so it cannot prove that social media was responsible."
          }
        ]
      }
    },
    {
      id: 'govmedia3-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A website presents every story in a way that favors one political party. It is a ___ news site.",
            answer: "partisan",
            acceptableAnswers: ["partisan", "Partisan", "partisan news", "biased"],
            hint: "The word describes strong loyalty to a party."
          }
        ]
      }
    },
    {
      id: 'govmedia3-content-3',
      type: 'text' as const,
      content: `
## What It Means for Democracy

More choice has real benefits. People can find news in their own language, follow a school board meeting online or hear views that the old networks left out. People who follow political media they enjoy are often more likely to vote and volunteer.

The costs are just as real.

- **Fewer shared facts.** It is hard to debate a solution when the two sides disagree about the problem.
- **More dislike of the other side.** Partisan programs often show the worst examples from the other party.
- **Uneven knowledge.** People who love politics can learn more than ever. People who do not can avoid the news completely.
      `
    },
    {
      id: 'govmedia3-content-4',
      type: 'text' as const,
      content: `
## Putting It Together

The AP course names four changes that affect democratic debate and political knowledge:

1. more media choices
2. ideologically oriented programming
3. outlets and technology that reinforce existing beliefs
4. uncertainty about which sources are credible

In a free-response answer, do not just name one. Explain the chain. For example: *more choices let a voter pick only outlets she agrees with, so she rarely hears the other side's best arguments, so compromise looks less reasonable to her.*
      `
    },
    {
      id: 'govmedia3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Completing the Chain** 🎯`,
      exercise: {
        questions: [
          {
            question: "A student writes, \"News apps learn what users like and show them more of it.\" Which sentence best explains the effect on democratic debate?",
            options: [
              "As a result, users' beliefs are reinforced, and they are less prepared to understand opponents",
              "As a result, users' phones hold more apps, and companies sell more advertising space",
              "As a result, users see every point of view equally, and political differences disappear",
              "As a result, users must register with a party, and turnout in primary elections goes up"
            ],
            correctAnswer: 0,
            explanation: "The sentence about reinforced beliefs connects the technology to beliefs and then to debate, which is the full chain. The sentence about advertising is about business. The app does not show every view equally, and it has nothing to do with party registration."
          }
        ]
      }
    },
    {
      id: 'govmedia3-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "In 2024, 54 percent of Democrats trusted the mass media. Did a larger or smaller share of Republicans trust it?",
            answer: "smaller",
            acceptableAnswers: ["smaller", "Smaller", "a smaller share", "less", "lower"],
            hint: "Look at the paragraph below the table."
          }
        ]
      }
    },
    {
      id: 'govmedia3-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Explaining a Trend**`,
      exercise: {
        questions: [
          {
            question: "Which response best explains both a likely cause and a likely effect of low trust in the news among one party's voters?",
            options: [
              "Leaders attacked the press and new partisan outlets appeared, so the parties now share fewer facts",
              "The price of newspapers went down, so both parties now read and believe the same reporting",
              "Gallup changed the wording of its question each year, so the two parties cannot be compared",
              "Trust dropped from 72 to 33 percent, so about two-thirds of adults do not trust the media"
            ],
            correctAnswer: 0,
            explanation: "The answer about attacks on the press gives a cause (attacks and partisan outlets) and an effect (fewer shared facts). Newspaper prices do not explain a gap between parties. The claim about Gallup's wording is false and would not explain the trend. Saying trust dropped from 72 to 33 percent describes numbers without giving a cause or a political effect."
          }
        ]
      }
    }
  ]
}
