export const govMediaTechnologyPart2Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia2-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 2 of 7: Key Processes**

---

| Section |
|---|
| How campaign news is made |
| Horse-race coverage |
| How campaigns use new media |
| Algorithms and false information |

> 🔑 Key idea: News is the product of choices made under pressure. Reporters need stories that are fast and interesting, and campaigns have learned to supply them.
      `
    },
    {
      id: 'govmedia2-content',
      type: 'text' as const,
      content: `
## How Campaign News Is Made

Before 1980, most Americans got national news once or twice a day. That year CNN started the first 24-hour news channel. Fox News and MSNBC (now called MS NOW) followed in 1996. A channel that never stops needs something new to say all day long. The result is pressure for breaking news, for conflict and for commentary that fills the hours between facts.

## Horse-Race Coverage

Think about how a sports announcer describes a race: who is ahead, who is falling behind, who is making a move. Political reporters often cover elections the same way. This is **horse-race coverage**. It focuses on polls and strategy more than on candidates' qualifications and policies.

Why do reporters do it?

- Polls are new every few days. A tax plan is news only once.
- Polls give clear numbers.
- Audiences like a contest.

It has costs. Voters learn who is winning without learning what the winner would do. Coverage can also feed on itself. A candidate who is ahead gets more attention and donations, and one who is behind may be written off early.

**A quick test.** "Senator Diaz gained four points after her debate" is horse-race coverage. "Senator Diaz's plan would raise the retirement age" is policy coverage.
      `
    },
    {
      id: 'govmedia2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Spot the Horse Race**`,
      exercise: {
        questions: [
          {
            question: "Which headline is an example of horse-race coverage?",
            options: [
              "\"New poll puts Lee two points ahead with ten days to go\"",
              "\"Lee's health plan would cost \\$40 billion, report finds\"",
              "\"Lee took gifts from a contractor, records show\"",
              "\"Lee grew up on a farm and served in the Navy\""
            ],
            correctAnswer: 0,
            explanation: "The poll headline is about who is winning. The report on the health plan covers policy, the report on gifts is watchdog journalism, and the headline about the farm and the Navy is about the candidate's background and qualifications."
          }
        ]
      }
    },
    {
      id: 'govmedia2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Effects of Coverage** 🎯`,
      exercise: {
        questions: [
          {
            question: "A critic says that news about polls \"turns an election into a popularity contest.\" What is the critic's main concern?",
            options: [
              "Voters may hear little about candidates' qualifications and policies",
              "Voters may hear so much about policy that they lose interest in voting",
              "Polls are banned by law during the final weeks of most campaigns",
              "Polls always help the candidate who has the most experience in office"
            ],
            correctAnswer: 0,
            explanation: "Horse-race coverage takes time and attention away from what candidates have done and would do. The concern is too little policy coverage, not too much. Polls are legal up to Election Day, and they do not always favor experienced candidates."
          }
        ]
      }
    },
    {
      id: 'govmedia2-content-2',
      type: 'text' as const,
      content: `
## How Campaigns Use New Media

Campaigns adopt new technology quickly, because it helps them reach voters without depending on reporters.

| Election | What was new |
|---|---|
| **2008** | Barack Obama's campaign organized volunteers and raised money online on a scale no one had seen before |
| **2012** | Both campaigns used large voter databases to decide whom to contact and what to say |
| **2016** | Donald Trump used Twitter to make news almost every day. The free coverage he received was worth far more than the ads he bought |
| **2024** | Both major candidates gave long interviews to podcasts to reach people who skip the news |

Free coverage is called **earned media**. Advertising is **paid media**.

Social media helps campaigns raise money, answer attacks within minutes and send different messages to different groups. It also has drawbacks. Messages are short and often angry, false claims travel fast, and voters may see only what a campaign wants them to see. Many campaigns hire **professional consultants** to manage polling, ads and online strategy, which adds to rising costs.
      `
    },
    {
      id: 'govmedia2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the type of campaign communication.**`,
      exercise: {
        dropdowns: [
          {
            label: "A candidate buys a 30-second commercial during a football game: ___.",
            options: ["paid media", "earned media", "data-driven targeting"]
          },
          {
            label: "A candidate's surprising post leads every newscast, at no cost to the campaign: ___.",
            options: ["paid media", "earned media", "data-driven targeting"]
          },
          {
            label: "A campaign uses a database to send one message to parents and another to retirees: ___.",
            options: ["paid media", "earned media", "data-driven targeting"]
          }
        ],
        correctAnswers: ["paid media", "earned media", "data-driven targeting"],
        hint1: "The campaign pays for the airtime.",
        hint2: "The coverage is free.",
        hint3: "Different voters receive different messages.",
        explanation: "Advertising is paid media. News coverage that a campaign does not buy is earned media. Choosing messages with voter data is targeting, which grew quickly beginning with the 2012 campaigns."
      }
    },
    {
      id: 'govmedia2-content-3',
      type: 'text' as const,
      content: `
## Algorithms and False Information

Most people do not type in the address of a news site. They scroll through a feed. An **algorithm**, a set of computer rules, decides what comes next. It is usually designed to keep people on the app, so it favors posts that get strong reactions. In practice the algorithm has become a new gatekeeper.

False information spreads in this environment for two reasons.

- **Misinformation** is false, but the person sharing it may believe it.
- **Disinformation** is false on purpose. In 2016 a Russian organization created fake American accounts to influence the election. In January 2024 voters in New Hampshire received phone calls that used an artificial intelligence copy of President Biden's voice, telling them not to vote in the primary.

The damage goes beyond any one lie. When people have seen enough fakes, they begin to doubt true reports as well.
      `
    },
    {
      id: 'govmedia2-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Your app shows you an angry post because similar posts kept you scrolling. The set of computer rules that chose it is an ___.",
            answer: "algorithm",
            acceptableAnswers: ["algorithm", "Algorithm", "algorithms"],
            hint: "It now does part of the job that editors used to do."
          }
        ]
      }
    },
    {
      id: 'govmedia2-content-4',
      type: 'text' as const,
      content: `
## Moderation: Who Decides What Stays Up?

Platforms remove some posts and leave others. Because they are private companies, the First Amendment does not stop them from doing so. It limits government, not businesses.

Their choices are still political. In 2021 several platforms suspended President Trump after the attack on the Capitol, and they later restored his accounts. After Elon Musk bought Twitter in 2022 and renamed it X, it loosened its rules. Some people think platforms remove too much, and others think they remove too little.
      `
    },
    {
      id: 'govmedia2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A campaign reaches supporters, answers attacks and collects small donations on Instagram and YouTube. It is relying on ___ media.",
            answer: "social",
            acceptableAnswers: ["social", "Social", "social media"],
            hint: "Users create and share the content."
          },
          {
            prompt: "A candidate hires paid experts to run polling, ads and online strategy. They are professional ___.",
            answer: "consultants",
            acceptableAnswers: ["consultants", "consultant", "Consultants", "campaign consultants"],
            hint: "You consult them for advice."
          }
        ]
      }
    },
    {
      id: 'govmedia2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Campaigns and Technology**`,
      exercise: {
        questions: [
          {
            question: "Which statement best explains the pattern in how campaigns adopt new media, from online organizing in 2008 to podcasts in 2024?",
            options: [
              "Campaigns look for ways to reach voters directly, with less control by traditional journalists",
              "Campaigns look for ways to give traditional journalists more control over their messages",
              "Campaigns have returned to newspapers, because trust in printed news keeps rising",
              "Campaigns have stopped advertising, because all of the new methods are entirely free"
            ],
            correctAnswer: 0,
            explanation: "Email lists, social media and friendly podcasts all let candidates speak to voters without an editor in between. That reduces the gatekeeping power of traditional media. Trust in the news has fallen since the 1970s, and campaigns still spend enormous sums on advertising."
          }
        ]
      }
    }
  ]
}
