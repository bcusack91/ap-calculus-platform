export const govMediaTechnologyPart5Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia5-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 5 of 7: Change Over Time**

---

| Section |
|---|
| The partisan press and the penny press |
| Muckrakers |
| The broadcast age |
| Cable, the internet and today |

> 🔑 Key idea: American news began as openly partisan, became more neutral in the twentieth century, and has become partisan again. New technology drove each change.
      `
    },
    {
      id: 'govmedia5-content',
      type: 'text' as const,
      content: `
## The Partisan Press (1790s to about 1850)

Early newspapers did not pretend to be neutral. Political parties supported them with money and printing jobs. Alexander Hamilton's allies backed one national paper, and Thomas Jefferson's allies backed another. Each attacked the other side without apology.

The government even tried to punish critics. The **Sedition Act of 1798** made it a crime to publish "false, scandalous and malicious" statements about the government. Several newspaper editors who supported Jefferson were convicted. The law expired in 1801.

## The Penny Press (from 1833)

In 1833 the *New York Sun* began to sell for one cent, when most papers cost six. It could do that because it earned money from advertising and from selling a huge number of copies. A paper that wants every reader in the city has a reason not to insult half of them. Over time, large newspapers moved toward reporting that claimed to be **objective**, meaning neutral and based on facts.

## The Muckrakers (about 1890 to 1915)

In the 1890s some papers chased readers with wild and exaggerated stories, a style called **yellow journalism**. Other writers used the new mass audience to push for reform. President Theodore Roosevelt called them **muckrakers**. Upton Sinclair's *The Jungle* (1906) described filthy conditions in Chicago's meatpacking plants. Within months Congress passed the Pure Food and Drug Act and the Meat Inspection Act. This was the watchdog role in action.
      `
    },
    {
      id: 'govmedia5-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Naming the Era**`,
      exercise: {
        questions: [
          {
            question: "Upton Sinclair's *The Jungle* exposed filthy conditions in meatpacking plants and helped lead to new food safety laws. Which era does this illustrate?",
            options: [
              "The partisan press era",
              "The penny press era",
              "The muckraking era",
              "The broadcast era"
            ],
            correctAnswer: 2,
            explanation: "Muckrakers investigated business and government and pushed for reform in the early 1900s. The partisan press was supported by parties, the penny press was known for low prices and advertising, and the broadcast era began with radio in the 1920s."
          }
        ]
      }
    },
    {
      id: 'govmedia5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each description to the era.**`,
      exercise: {
        dropdowns: [
          {
            label: "A newspaper is supported by a political party and openly attacks its opponents: ___.",
            options: ["partisan press", "penny press", "muckrakers"]
          },
          {
            label: "A newspaper sells for one cent and makes its money from advertising: ___.",
            options: ["partisan press", "penny press", "muckrakers"]
          },
          {
            label: "A magazine writer exposes corruption and pushes for new laws: ___.",
            options: ["partisan press", "penny press", "muckrakers"]
          }
        ],
        correctAnswers: ["partisan press", "penny press", "muckrakers"],
        hint1: "Parties paid the bills.",
        hint2: "The name refers to the price.",
        hint3: "Theodore Roosevelt gave these reporters their name.",
        explanation: "Parties supported early newspapers. The penny press replaced party money with advertising and mass sales. Muckrakers investigated business and government in the early 1900s."
      }
    },
    {
      id: 'govmedia5-content-2',
      type: 'text' as const,
      content: `
## The Broadcast Age (1920s to 1980s)

Radio let a president speak to people in their living rooms. Franklin Roosevelt used his **fireside chats** during the Depression and World War II to explain his plans in plain language.

Television added pictures. In 1960 John F. Kennedy and Richard Nixon held the first televised presidential debate. Kennedy looked calm and healthy, and Nixon, who had been ill, looked tired. Appearance had become part of politics.

Broadcasting was also regulated in a way that print was not. There were only so many radio and TV frequencies, so stations needed a license from the **Federal Communications Commission (FCC)**. From 1949 the FCC enforced the **Fairness Doctrine**, which required stations to present contrasting views on public issues.

With only three major networks and a rule that favored balance, national news stayed close to the middle. Most Americans trusted it.
      `
    },
    {
      id: 'govmedia5-check-broadcast',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Why the Middle?**`,
      exercise: {
        questions: [
          {
            question: "Which combination best explains why network news avoided taking sides in the 1960s?",
            options: [
              "Networks needed a broad national audience, and a federal rule required contrasting views",
              "Networks were owned by the two political parties, and each party checked the other",
              "Networks were covered by the Sedition Act, and critics of government could be jailed",
              "Networks had no advertisers, and viewers paid a monthly fee for neutral reporting"
            ],
            correctAnswer: 0,
            explanation: "With three networks sharing the whole country, each wanted to please as many people as possible, and the Fairness Doctrine required contrasting views on public issues. Parties did not own the networks. The Sedition Act expired in 1801. The networks did depend on advertising."
          }
        ]
      }
    },
    {
      id: 'govmedia5-content-3',
      type: 'text' as const,
      content: `
## Cable and Talk Radio (1980s and 1990s)

Two changes ended the age of the middle.

- **Regulation changed.** In 1987 the FCC repealed the Fairness Doctrine. Radio stations could now fill the day with hosts from one side. Conservative talk radio, led by Rush Limbaugh, grew quickly.
- **Technology changed.** Cable offered dozens of channels. CNN began 24-hour news in 1980. Fox News and MSNBC, both launched in 1996, came to serve audiences with different political views.

The Fairness Doctrine was written for radio and TV stations. It never covered newspapers, and cable news channels such as CNN did not need a broadcast license. Even so, its end marked a new attitude: balance was now a choice and not a rule.
      `
    },
    {
      id: 'govmedia5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The End of a Rule** 🎯`,
      exercise: {
        questions: [
          {
            question: "Why did one-sided political talk radio grow so quickly after 1987?",
            options: [
              "The FCC had repealed the rule that stations must present contrasting views",
              "The FCC had started to require that each station support one political party",
              "Congress had passed a law that stopped newspapers from covering elections",
              "Congress had ended the license system, so anyone could start a radio station"
            ],
            correctAnswer: 0,
            explanation: "The Fairness Doctrine had required contrasting views on public issues. Once the FCC repealed it, stations could fill the day with hosts from one side. No rule made stations support a party, newspapers were not restricted, and stations still need licenses."
          }
        ]
      }
    },
    {
      id: 'govmedia5-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Which federal agency licenses radio and TV stations and once enforced the Fairness Doctrine? (An abbreviation is fine.)",
            answer: "FCC",
            acceptableAnswers: ["FCC", "fcc", "Federal Communications Commission"],
            hint: "The first word is Federal, and the last is Commission."
          },
          {
            prompt: "Franklin Roosevelt explained his plans to the country in \"fireside chats.\" Which technology did he use?",
            answer: "radio",
            acceptableAnswers: ["radio", "Radio", "the radio"],
            hint: "People listened but could not see him."
          }
        ]
      }
    },
    {
      id: 'govmedia5-content-4',
      type: 'text' as const,
      content: `
## The Digital Age (2000s to Today)

The internet removed the last gatekeeper. Anyone with a phone can publish. Facebook (2004), YouTube (2005) and Twitter (2006, now X) turned readers into sharers. The first iPhone, in 2007, put all of it in people's pockets.

Local newspapers suffered most. Advertisers moved online, thousands of papers closed or shrank, and many towns now have no reporter at a city council meeting. That means less watchdog journalism close to home.

Online outlets and shows compete for loyal audiences, just as the party papers did 200 years ago. Viewers choose outlets they agree with, and those outlets reinforce what they already believe.

## The Long Pattern

| Period | Who paid for it | Typical tone |
|---|---|---|
| Partisan press | Parties | Openly partisan |
| Penny press to the networks | Advertisers who wanted everyone | More and more neutral |
| Cable and internet | Advertisers and subscribers who want a loyal group | Partisan again |

When the way to make money changes, the tone of the news changes.
      `
    },
    {
      id: 'govmedia5-check-pattern',
      type: 'multiple-choice' as const,
      content: `**Quick Check: The Long Pattern**`,
      exercise: {
        questions: [
          {
            question: "Which modern outlet is most like a newspaper of the 1790s?",
            options: [
              "A website that relies on supporters of one party and openly argues for its side",
              "A network newscast that aims at the whole country and avoids taking sides",
              "A wire service that sells the same factual reports to hundreds of outlets",
              "A weather channel that depends on advertising and covers no political news"
            ],
            correctAnswer: 0,
            explanation: "Papers in the 1790s were supported by a party and spoke for it. The website does the same for a modern audience. The newscast and the wire service aim for neutral reporting because they serve customers of every view, and the weather channel is not political."
          }
        ]
      }
    },
    {
      id: 'govmedia5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "In the 1960s a viewer could pick from three national newscasts. Today the number of sources is almost unlimited. This change is an increase in media ___.",
            answer: "choices",
            acceptableAnswers: ["choices", "choice", "Choices", "options"],
            hint: "It is what people have when there are many options."
          }
        ]
      }
    },
    {
      id: 'govmedia5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each development to its effect.**`,
      exercise: {
        dropdowns: [
          {
            label: "The FCC repeals the Fairness Doctrine: ___.",
            options: ["more one-sided political radio", "fewer local reporters", "a president speaks directly to families at home"]
          },
          {
            label: "Advertisers leave newspapers for the internet: ___.",
            options: ["more one-sided political radio", "fewer local reporters", "a president speaks directly to families at home"]
          },
          {
            label: "Radio spreads to most homes in the 1930s: ___.",
            options: ["more one-sided political radio", "fewer local reporters", "a president speaks directly to families at home"]
          }
        ],
        correctAnswers: ["more one-sided political radio", "fewer local reporters", "a president speaks directly to families at home"],
        hint1: "Stations no longer had to present contrasting views.",
        hint2: "Newspapers lost their main source of money.",
        hint3: "Think of the fireside chats.",
        explanation: "Ending the Fairness Doctrine allowed one-sided programming. The loss of advertising forced many local papers to close or cut staff. Radio made Roosevelt's fireside chats possible."
      }
    },
    {
      id: 'govmedia5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Explaining Change**`,
      exercise: {
        questions: [
          {
            question: "Which thesis about American news media is the most defensible?",
            options: [
              "News moved from partisan to more neutral and back to partisan as technology and business models changed",
              "News has become steadily more partisan with every new technology since the founding of the country",
              "News was always neutral until the 1990s, when the First Amendment first allowed partisan reporting",
              "News has not changed in any important way, because Americans have always had the same few sources"
            ],
            correctAnswer: 0,
            explanation: "The party papers of the 1790s, the neutral networks of the 1960s and today's partisan outlets show a swing, not a straight line. The First Amendment has protected partisan papers since 1791, and the number of sources has changed enormously."
          }
        ]
      }
    }
  ]
}
