export const govMediaTechnologyPart7Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia7-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 7 of 7: AP Review**

---

| Section |
|---|
| The terms that matter most |
| Required cases for this topic |
| How the pieces connect |
| Free-response strategy |

> 🔑 Key idea: You do not need the names of researchers or companies for the exam. You need to recognize a media concept in a new situation and explain its effect.
      `
    },
    {
      id: 'govmedia7-content',
      type: 'text' as const,
      content: `
## The Terms That Matter Most

| Term | Meaning |
|---|---|
| **Linkage institution** | A channel that connects people to government |
| **Gatekeeping** | Deciding which stories get through |
| **Agenda setting** | Influencing which issues people think about |
| **Framing** | How a story is presented |
| **Watchdog role** | Exposing misconduct and holding officials responsible |
| **Horse-race coverage** | Focusing on who is ahead more than on policy |
| **Selective exposure** | Choosing news you already agree with |
| **Echo chamber** | A group of like-minded sources that people choose |
| **Filter bubble** | A narrow feed that an algorithm chooses |

In 1963 the political scientist Bernard Cohen made a famous observation. The press, he wrote, may not be successful much of the time in telling people what to think, but it is very good at telling them what to think *about*. That is agenda setting in one sentence.

**Pairs that students mix up**

- *Gatekeeping* decides whether a story appears. *Agenda setting* is the effect on the public's priorities.
- *Agenda setting* is about which issue matters. *Framing* is about how the issue looks.
      `
    },
    {
      id: 'govmedia7-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "On election eve, every story is about polls and strategy, and none explains the candidates' tax plans. This is ___-race coverage.",
            answer: "horse",
            acceptableAnswers: ["horse", "Horse", "horse race", "horse-race"],
            hint: "The name comes from a sport in which the only question is who is ahead."
          }
        ]
      }
    },
    {
      id: 'govmedia7-content-2',
      type: 'text' as const,
      content: `
## Required Cases for This Topic

**New York Times Co. v. United States (1971).** The government may not block publication in advance except in extreme circumstances. Use it for censorship and prior restraint.

**Citizens United v. FEC (2010).** Corporations, associations and unions may spend unlimited amounts on political messages as long as they act independently of candidates. Use it for political advertising.

**Schenck v. United States (1919).** Speech that creates a "clear and present danger" may be limited. Schenck had mailed leaflets urging men to resist the draft in World War I. Later cases protect far more speech than this one did.

**Tinker v. Des Moines (1969).** Students may express political views at school unless they substantially disrupt it.

## Limits on the Press

The First Amendment does not protect **defamation**, a false statement that harms a person's reputation. **Libel** is written and **slander** is spoken. A public official who sues must show that the speaker knew the statement was false or recklessly ignored the truth.
      `
    },
    {
      id: 'govmedia7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Defamation** 🎯`,
      exercise: {
        questions: [
          {
            question: "The First Amendment does not protect defamation. Which statement correctly distinguishes libel from slander?",
            options: [
              "Libel is written defamation; slander is spoken",
              "Slander is written defamation; libel is spoken",
              "Libel harms public officials only; slander harms private citizens",
              "Both are fully protected political speech"
            ],
            correctAnswer: 0,
            explanation: "The difference is the form of the statement. Libel is written, and slander is spoken. Both are kinds of defamation, which the First Amendment does not protect. Either one can harm a public official or a private person, although officials have to prove more to win in court."
          }
        ]
      }
    },
    {
      id: 'govmedia7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the required case that fits best.**`,
      exercise: {
        dropdowns: [
          {
            label: "A court is asked to stop a website from publishing leaked government files: ___.",
            options: ["New York Times Co. v. United States", "Citizens United v. FEC", "Schenck v. United States", "Tinker v. Des Moines"]
          },
          {
            label: "A labor union wants to run ads supporting a candidate without coordinating with the campaign: ___.",
            options: ["New York Times Co. v. United States", "Citizens United v. FEC", "Schenck v. United States", "Tinker v. Des Moines"]
          },
          {
            label: "A student is suspended for wearing a button with a political slogan: ___.",
            options: ["New York Times Co. v. United States", "Citizens United v. FEC", "Schenck v. United States", "Tinker v. Des Moines"]
          }
        ],
        correctAnswers: ["New York Times Co. v. United States", "Citizens United v. FEC", "Tinker v. Des Moines"],
        hint1: "The issue is prior restraint.",
        hint2: "The issue is independent political spending.",
        hint3: "The issue is student speech.",
        explanation: "Blocking publication in advance is the issue in the Pentagon Papers case. Independent spending by unions and corporations is protected under Citizens United. Student political expression is protected under Tinker unless it substantially disrupts school. Schenck is about speech that creates a clear and present danger."
      }
    },
    {
      id: 'govmedia7-content-3',
      type: 'text' as const,
      content: `
## How the Pieces Connect

**Media and participation.** Social media makes it easy to organize a protest or give ten dollars. It also makes it easy to feel informed without voting.

**Media and polarization.** Viewers choose sources they like, and those sources **reinforce**, or strengthen, the beliefs they already have. Each side then sees the other as more extreme.

**Media and bias.** In surveys, Republicans and Democrats often name *different* networks as biased, even when the networks cover the same story. The viewer's own ideology shapes the judgment.

**Media and technology.** From party newspapers to radio, cable and apps, each new technology has changed who can speak and who is heard.

**Media and government.** Presidents use the bully pulpit. Agencies face FOIA requests. Congress holds hearings after news reports. Courts decide how far government can go in limiting speech.
      `
    },
    {
      id: 'govmedia7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A voter reads only sites that share her politics, and she becomes more certain that the other party is wrong. The sites are ___ her existing beliefs.",
            answer: "reinforcing",
            acceptableAnswers: ["reinforcing", "reinforce", "strengthening", "confirming", "Reinforcing"],
            hint: "The word means \"making stronger.\""
          },
          {
            prompt: "A viewer calls every report from one network unfair, while his neighbor with opposite views thinks the same network is fair. Their judgments depend on their own ___.",
            answer: "ideology",
            acceptableAnswers: ["ideology", "Ideology", "ideologies", "views", "political views", "beliefs"],
            hint: "It is a connected set of political beliefs."
          }
        ]
      }
    },
    {
      id: 'govmedia7-content-4',
      type: 'text' as const,
      content: `
## Free-Response Strategy

**Practice prompt (concept application).** *A cable network decides to lead every hour with the latest poll on the governor's race. A researcher finds that the network's viewers can name the leading candidate but cannot describe either candidate's plans.*

*(A) Describe the type of coverage in the scenario. (B) Explain how this coverage could affect the election. (C) Explain how the media's role as a linkage institution is weakened or strengthened by this coverage.*

**(A)** This is horse-race coverage, which focuses on who is ahead and not on policy.

**(B)** Voters may choose a candidate because she looks like a winner. Donors may stop giving to the one who trails. Either effect could change the result even though nothing about the candidates' plans has changed.

**(C)** A linkage institution connects people to government. If viewers do not know what the candidates would do, they cannot use their votes to send a clear message about policy, so the link is weaker.

Each part names a concept and explains *how* or *why*, using a detail from the scenario.
      `
    },
    {
      id: 'govmedia7-check-frq',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Scoring a Response**`,
      exercise: {
        questions: [
          {
            question: "For part (B), a student writes, \"Horse-race coverage is when the media focus on polls.\" Why would this earn no credit?",
            options: [
              "It defines the term but does not explain an effect on the election",
              "It uses the wrong term, because the scenario is about agenda setting",
              "It is too short, because each answer must be at least five sentences",
              "It leaves out the name of the scholar who first described the idea"
            ],
            correctAnswer: 0,
            explanation: "Part (B) asks for an effect. A definition alone does not explain how coverage could change donations, votes or turnout. The term is correct for this scenario, there is no rule about length, and the exam does not ask for names of scholars."
          }
        ]
      }
    },
    {
      id: 'govmedia7-content-5',
      type: 'text' as const,
      content: `
## Last Look

Three sentences worth remembering:

1. The media are strongest at telling people what to think *about*.
2. More choice means more freedom, smaller audiences and fewer shared facts.
3. Government may almost never block a story in advance, but false statements that harm someone can lead to a lawsuit afterward.
      `
    },
    {
      id: 'govmedia7-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each claim to the concept that supports it.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"Citizens know what issue is big this week but not what to do about it.\": ___.",
            options: ["agenda setting", "horse-race coverage", "selective exposure", "watchdog role"]
          },
          {
            label: "\"Both parties are sure that they are right, because neither hears the other.\": ___.",
            options: ["agenda setting", "horse-race coverage", "selective exposure", "watchdog role"]
          },
          {
            label: "\"Without reporters, we would never have learned about the cover-up.\": ___.",
            options: ["agenda setting", "horse-race coverage", "selective exposure", "watchdog role"]
          }
        ],
        correctAnswers: ["agenda setting", "selective exposure", "watchdog role"],
        hint1: "What are the media best at influencing?",
        hint2: "People pick news that they agree with.",
        hint3: "The press exposed misconduct.",
        explanation: "Agenda setting affects which issues seem important. Selective exposure means choosing sources that match your views. The watchdog role is exposing misconduct. Horse-race coverage would fit a claim about polls."
      }
    },
    {
      id: 'govmedia7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Argument Essay**`,
      exercise: {
        questions: [
          {
            question: "An essay argues that social media has weakened democracy. Which plan is strongest?",
            options: [
              "Use Federalist No. 10 on factions, explain how filter bubbles separate them, then answer the view that more people can now speak",
              "Use Federalist No. 10 on factions, quote two sentences from it, and then move on to the next paragraph without any comment",
              "List six social media companies with the year each was founded, then state that all of them have changed American politics",
              "State that social media has good and bad effects, describe both kinds in detail, and leave the final judgment to the reader"
            ],
            correctAnswer: 0,
            explanation: "The plan that explains how filter bubbles separate factions has a document, reasoning that connects it to the claim, and a response to another view. A quotation without explanation earns evidence at most. A list of companies is not an argument. A plan that never takes a side has no defensible thesis."
          }
        ]
      }
    }
  ]
}
