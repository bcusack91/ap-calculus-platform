export const govMediaTechnologyPart6Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia6-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 6 of 7: Problem-Solving Workshop**

---

| Section |
|---|
| Three steps for a media question |
| Worked example: false videos in elections |
| Worked example: the TikTok law |
| Using documents and required cases |

> 🔑 Key idea: The technology in the question may be new, but the principles are old: free speech, national security, honest elections and limits on government power.
      `
    },
    {
      id: 'govmedia6-content',
      type: 'text' as const,
      content: `
## Three Steps for a Media Question

**Step 1: Name the media concept.** Is the question about agenda setting, horse-race coverage, the watchdog role, gatekeeping, ownership, bias or credibility?

**Step 2: Find the constitutional issue, if there is one.** Ask who is limiting speech. The First Amendment stops *government*. It does not stop a private company from removing a post.

Then ask what kind of rule the government is using. A rule about the **content** of speech, such as "no criticism of the mayor," is very hard to defend. A rule that has nothing to do with content, such as "no loudspeakers after 10 p.m.," is easier to defend.

**Step 3: Explain the effect on politics.** Who gains influence? What happens to voters, elections or policy?

**A short example.** *A state bans anyone from posting poll results within 30 days of an election.*

1. The concept is horse-race coverage. The state wants less of it.
2. Government is limiting speech because of its content, so the law is very hard to defend.
3. If it stood, voters might hear more about policy, but they would also lose information that they have a right to share.
      `
    },
    {
      id: 'govmedia6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Which Rule Is Hardest to Defend?**`,
      exercise: {
        questions: [
          {
            question: "Which kind of speech rule is hardest for the government to defend under the First Amendment?",
            options: [
              "A rule aimed at the content or viewpoint of speech",
              "A content-neutral rule on when speech may occur",
              "A rule that treats every speaker and topic alike",
              "A rule limiting the volume of amplified sound"
            ],
            correctAnswer: 0,
            explanation: "Courts are most suspicious when government picks out speech because of what it says. Rules that apply to everyone, whatever the topic, such as limits on time or volume, have nothing to do with content, so they are easier to defend."
          }
        ]
      }
    },
    {
      id: 'govmedia6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the concept.**`,
      exercise: {
        dropdowns: [
          {
            label: "Reporters reveal that an agency hid a safety report: ___.",
            options: ["watchdog role", "horse-race coverage", "agenda setting", "prior restraint"]
          },
          {
            label: "Every newscast opens with the latest poll: ___.",
            options: ["watchdog role", "horse-race coverage", "agenda setting", "prior restraint"]
          },
          {
            label: "A mayor asks a court to stop a newspaper from printing a story: ___.",
            options: ["watchdog role", "horse-race coverage", "agenda setting", "prior restraint"]
          }
        ],
        correctAnswers: ["watchdog role", "horse-race coverage", "prior restraint"],
        hint1: "The press is exposing misconduct.",
        hint2: "The focus is on who is ahead.",
        hint3: "Government wants to block publication in advance.",
        explanation: "Exposing hidden misconduct is the watchdog role. Leading with polls is horse-race coverage. Asking a court to block a story before it runs is prior restraint. Agenda setting would mean that coverage changed which issues people care about."
      }
    },
    {
      id: 'govmedia6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Choice and Debate**`,
      exercise: {
        questions: [
          {
            question: "A question asks how increased media choice affects political knowledge. Which response is strongest?",
            options: [
              "Interested people can learn more than ever, but others can avoid news entirely, so the gap between them grows",
              "Everyone now sees the same basic facts each night, so differences in political knowledge have nearly disappeared",
              "Choice has no effect, because the FCC requires every website to present both sides of each public issue",
              "Choice matters only to advertisers, because political news has always had exactly the same audience"
            ],
            correctAnswer: 0,
            explanation: "The strongest response describes an effect and explains it. When only a few channels existed, many people saw some news by accident. Now it is easy to avoid. People do not all see the same facts, the Fairness Doctrine ended in 1987 and never covered websites, and the audience for news has broken into many smaller ones."
          }
        ]
      }
    },
    {
      id: 'govmedia6-content-2',
      type: 'text' as const,
      content: `
## Worked Example 1: False Videos in Elections

**Scenario (based on real events).** In January 2024, thousands of New Hampshire voters got a phone call in what sounded like President Biden's voice. It told them not to vote in the primary. The voice was made with artificial intelligence. Since then many states have passed laws on **deepfakes**, which are realistic fake recordings or videos.

**Step 1: Concept.** Uncertainty about the credibility of information.

**Step 2: Constitutional issue.** These laws limit speech because of its content, so courts look at them closely. Supporters answer that government has a strong interest in honest elections, and that lying about how to vote is a kind of fraud. Opponents worry that a broad law would also punish jokes and parody. A narrow rule, such as requiring a label that says "made with AI," is easier to defend than a complete ban.

**Step 3: Effect.** A fake can mislead voters quickly, before fact-checkers respond. Over time there is a second effect. A politician caught on a *real* recording can claim that it is fake.
      `
    },
    {
      id: 'govmedia6-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A narrow law requires campaign videos made with AI to carry a label. Which amendment would a court use to judge it?",
            answer: "First",
            acceptableAnswers: ["First", "first", "1st", "1", "one", "First Amendment", "1st Amendment"],
            hint: "It protects speech and the press."
          },
          {
            prompt: "A false story spreads and voters stop believing even true reports. This shows uncertainty about the ___ of news sources.",
            answer: "credibility",
            acceptableAnswers: ["credibility", "Credibility", "reliability", "trustworthiness"],
            hint: "The word describes whether something can be believed."
          }
        ]
      }
    },
    {
      id: 'govmedia6-content-3',
      type: 'text' as const,
      content: `
## Worked Example 2: The TikTok Law

**Background.** In 2024 Congress passed a law saying that TikTok would be banned in the United States unless its Chinese parent company sold it. Congress said that a foreign rival could collect Americans' data and influence what they see. TikTok and some of its users sued, saying that the law violated the First Amendment.

**The decision.** In January 2025 the Supreme Court unanimously upheld the law. It said that the law was aimed at foreign control and data collection, not at what users say.

**What happened next.** President Trump delayed enforcement several times while a sale was arranged. In January 2026 TikTok's American operations moved to a new company controlled mainly by non-Chinese investors.

**Step 1: Concept.** Who owns the media, and why it matters.

**Step 2: Constitutional issue.** Free speech against national security. Compare the required case *New York Times Co. v. United States*. There the government wanted to stop newspapers from printing specific material. Here the law was about ownership.

**Step 3: Effect.** The episode shows all three branches at work. Congress wrote the law, the Court reviewed it, and the President decided how and when to enforce it.
      `
    },
    {
      id: 'govmedia6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Comparing Two Cases** 🎯`,
      exercise: {
        questions: [
          {
            question: "The government lost *New York Times Co. v. United States* (1971) but won the TikTok case (2025). Which difference best explains the two results?",
            options: [
              "In 1971 it tried to block specific reporting, while in 2025 the law was aimed at foreign ownership",
              "In 1971 the country was at peace, while in 2025 Congress had formally declared war on China",
              "In 1971 the First Amendment did not cover newspapers, while in 2025 it covered social media",
              "In 1971 the justices were elected by voters, while in 2025 they were appointed for life terms"
            ],
            correctAnswer: 0,
            explanation: "Stopping particular stories before they appear is prior restraint, which is rarely allowed. The Court found that the 2024 law was about who controls the app and its data. Congress did not declare war on China, the First Amendment has always covered newspapers, and justices have always been appointed."
          }
        ]
      }
    },
    {
      id: 'govmedia6-content-4',
      type: 'text' as const,
      content: `
## Using Documents and Required Cases

**Federalist No. 10.** Madison believed that a large republic would force many factions to deal with one another, so no single one could take over. A student could argue that the internet weakens this protection. In a filter bubble, members of a faction may never meet an opposing view. The other side could argue that the internet lets thousands of new groups form, which is just what Madison wanted.

**Brutus No. 1.** Brutus feared a powerful national government. Use him in an argument against giving federal agencies more control over online speech.

**Required cases.** *New York Times Co. v. United States* fits questions about censorship. *Citizens United v. FEC* fits questions about money and political ads.

**A sample paragraph.** *"Algorithms weaken the protection Madison described. In Federalist No. 10 he argued that a large republic contains so many interests that no faction can easily dominate. But that depends on factions meeting each other. When an app shows users only what they like, a faction can grow without ever hearing an answer."*

The paragraph states a claim, cites the document and explains the connection.
      `
    },
    {
      id: 'govmedia6-input-cases',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A question describes a court order that stops a TV station from airing a report. The best required case to compare is New York Times Co. v. ___.",
            answer: "United States",
            acceptableAnswers: ["United States", "united states", "US", "U.S."],
            hint: "The case was about the Pentagon Papers."
          }
        ]
      }
    },
    {
      id: 'govmedia6-check-doc',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Documents and Media**`,
      exercise: {
        questions: [
          {
            question: "A student argues that the federal government should not decide which online posts are true. Which document supports this best?",
            options: [
              "Brutus No. 1, because it warned about giving broad powers to a national government",
              "Federalist No. 70, because it argued that a single president can act with energy",
              "Articles of Confederation, because they created an agency to regulate newspapers",
              "Federalist No. 78, because it argued that judges should be elected by the people"
            ],
            correctAnswer: 0,
            explanation: "Brutus distrusted broad national power, which fits an argument against federal control of speech. Federalist No. 70 supports a strong executive. The Articles created no such agency, and Federalist No. 78 defends judges appointed for life."
          }
        ]
      }
    }
  ]
}
