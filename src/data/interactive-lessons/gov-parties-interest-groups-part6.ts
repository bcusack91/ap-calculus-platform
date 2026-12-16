export const govPartiesInterestGroupsPart6Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti6-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 6 of 7: Problem-Solving Workshop**

---

| Section |
|---|
| Four steps for parties and interest groups questions |
| A required document: Federalist No. 10 |
| Worked example: *Citizens United v. FEC* |
| Worked example: outside money in a primary |
| Building an argument |

> 🔑 Key idea: Most questions in this unit come back to one worry that Madison wrote about in 1787. How can a free country let people organize without letting one group dominate?
      `
    },
    {
      id: 'govparti6-content',
      type: 'text' as const,
      content: `
## Four Steps for Parties and Interest Groups Questions

1. **Name the actor.** Is it a party, an interest group, a PAC, a super PAC or a candidate?
2. **Name the tactic or concept.** Is it lobbying, litigation, mobilization, realignment or free riding?
3. **Connect it to a principle.** Use a required document or case.
4. **Explain the effect.** Who gains influence over elections or policy?

**A short example.** *A dairy farmers' association asks its 20,000 members to email Congress about a trade bill.*

1. The actor is an economic interest group.
2. The tactic is grassroots lobbying.
3. *Federalist No. 10* expected groups like this, since people naturally organize around their economic interests.
4. Lawmakers from dairy states hear from voters who can affect their reelection, so they pay attention.

Four short sentences are enough if each one does its job.
      `
    },
    {
      id: 'govparti6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Naming the Actor**`,
      exercise: {
        questions: [
          {
            question: "A committee funded by a billionaire spends \\$30 million on ads praising a Senate candidate. It never talks to the campaign. What kind of actor is this?",
            options: [
              "A political party, because it supports a candidate for the Senate",
              "A super PAC, because it spends unlimited sums independently",
              "An iron triangle, because money, media and Congress are involved",
              "A traditional PAC, because it gives limited sums to candidates"
            ],
            correctAnswer: 1,
            explanation: "Unlimited spending without coordination is the mark of a super PAC. A traditional PAC gives limited amounts to candidates directly. A party nominates candidates under its own name. An iron triangle joins a committee, an agency and an interest group."
          }
        ]
      }
    },
    {
      id: 'govparti6-content-2',
      type: 'text' as const,
      content: `
## A Required Document: Federalist No. 10 (1787)

James Madison worried about **factions**. He defined a faction as a group of citizens united by a shared passion or interest that goes against the rights of others or the good of the community. Today we might point to parties and interest groups.

He saw two possible cures.

**Cure 1: Remove the causes.** Government could take away liberty or make everyone think alike. Madison rejected both. "Liberty is to faction what air is to fire," he wrote. Fire needs air, and factions need freedom. But no one would get rid of air just to prevent fires, because people need it to live. In the same way, destroying liberty would be worse than the problem.

**Cure 2: Control the effects.** This was his choice. In a **large republic** there are so many interests that it is hard for any one to become a majority, or to act together if it does. Elected representatives also stand between the passions of the public and the law.

***Brutus No. 1*** disagreed. He thought that a large republic could not work, because its people would be too different from one another and its leaders too far away.
      `
    },
    {
      id: 'govparti6-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: The Documents**`,
      exercise: {
        questions: [
          {
            prompt: "\"Liberty is to faction what air is to fire.\" Madison is warning that the only way to remove the causes of faction would be to destroy ___.",
            answer: "liberty",
            acceptableAnswers: ["liberty", "Liberty", "freedom", "our liberty"],
            hint: "Which word in the quotation is compared to air?"
          },
          {
            prompt: "Madison believed that a ___ republic would contain so many interests that no single faction could easily take control.",
            answer: "large",
            acceptableAnswers: ["large", "Large", "extended", "big", "larger"],
            hint: "Brutus preferred the opposite."
          },
          {
            prompt: "Which Anti-Federalist document argued that leaders of a large republic would be too distant from the people?",
            answer: "Brutus No. 1",
            acceptableAnswers: ["Brutus No. 1", "Brutus 1", "Brutus I", "Brutus #1", "Brutus", "brutus 1"],
            hint: "The author used the name of a Roman who opposed Caesar."
          }
        ]
      }
    },
    {
      id: 'govparti6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each modern claim to the document it echoes.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"With so many interest groups, they balance one another.\": ___.",
            options: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1", "Federalist No. 78"]
          },
          {
            label: "\"Each branch must have the power and the motive to resist the others.\": ___.",
            options: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1", "Federalist No. 78"]
          },
          {
            label: "\"Washington is too far away to understand us.\": ___.",
            options: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1", "Federalist No. 78"]
          }
        ],
        correctAnswers: ["Federalist No. 10", "Federalist No. 51", "Brutus No. 1"],
        hint1: "This document is about factions.",
        hint2: "\"Ambition must be made to counteract ambition.\"",
        hint3: "This author wanted government close to the people.",
        explanation: "Federalist No. 10 says that many factions in a large republic keep one another in check. Federalist No. 51 explains checks between the branches. Brutus No. 1 distrusted a large and distant government. Federalist No. 78 is about the courts."
      }
    },
    {
      id: 'govparti6-content-3',
      type: 'text' as const,
      content: `
## Worked Example 1: *Citizens United v. FEC* (2010)

**Facts.** Citizens United, a conservative nonprofit corporation, wanted to show and advertise a film criticizing Hillary Clinton during the 2008 primaries. The Bipartisan Campaign Reform Act barred corporations and unions from paying for such messages close to an election.

**Issue.** Does the First Amendment protect political spending by corporations and unions?

**Holding.** Yes, when the spending is independent of candidates. The vote was 5 to 4.

**Reasoning.** Political speech is at the heart of the First Amendment, and the government may not restrict it because the speaker is a corporation. Independent spending, the majority said, does not lead to corruption the way that large gifts to candidates can.

**The other side.** The dissenters said that corporations are not citizens, and that their money can drown out ordinary voices and damage trust in elections.

**Effect.** Independent spending by corporations, unions and wealthy individuals grew enormously. The case did *not* allow corporations to give money directly to candidates.

Now connect it to Madison. Does more spending mean more factions competing, as he hoped? Or does it let a few rich factions dominate, as he feared? Either answer can earn full credit if you explain it.
      `
    },
    {
      id: 'govparti6-check-cu',
      type: 'multiple-choice' as const,
      content: `**Quick Check: What the Case Decided**`,
      exercise: {
        questions: [
          {
            question: "After *Citizens United*, which action by a large corporation is still illegal?",
            options: [
              "Giving \\$1 million directly to a candidate for the Senate",
              "Paying \\$1 million for its own ad that praises a candidate",
              "Paying for an ad that criticizes a senator a week before an election",
              "Publishing a statement that supports one side of a tax bill"
            ],
            correctAnswer: 0,
            explanation: "The case protects independent spending. Direct contributions from corporations to federal candidates are still banned. The corporation may run its own ads for or against candidates, even close to an election, and it has always been able to take positions on bills."
          }
        ]
      }
    },
    {
      id: 'govparti6-content-4',
      type: 'text' as const,
      content: `
## Worked Example 2: Outside Money in a Primary

**What happened.** In 2024 a super PAC connected to AIPAC, a pro-Israel group, spent more than \\$20 million in two Democratic primaries for the House, one in New York and one in Missouri. Both members it opposed lost. Much of its advertising was about subjects other than Israel.

**Step 1: Actor.** A super PAC tied to a single-issue interest group.

**Step 2: Tactic.** Independent spending in a primary election.

**Step 3: Principle.** *Citizens United* opened the way for this kind of spending. Supporters call it free speech. Critics ask whether a national group should have so much influence in a local race.

**Step 4: Effect.** Primaries have low turnout, so money may matter more there than in a general election. Other members may also become more careful about opposing the group.

**What we cannot say.** We do not know that the money *caused* the losses. Both members had other weaknesses, and their opponents were experienced officials. Being honest about the limits of evidence makes an answer stronger.
      `
    },
    {
      id: 'govparti6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Controlling Faction** 🎯`,
      exercise: {
        questions: [
          {
            question: "Suppose a super PAC is defeated because labor, business and environmental groups all oppose it. Which document predicted this kind of result?",
            options: [
              "Federalist No. 10, because many competing interests keep one faction from taking over",
              "Federalist No. 51, because each branch of government has ways to resist the others",
              "Brutus No. 1, because a large republic would be too distant from its own people",
              "Federalist No. 78, because judges need life tenure in order to be independent"
            ],
            correctAnswer: 0,
            explanation: "Madison argued in Federalist No. 10 that a large republic contains so many interests that they hold one another back. Federalist No. 51 is about checks among the branches and levels of government. Brutus No. 1 feared a large republic. Federalist No. 78 is about the courts."
          }
        ]
      }
    },
    {
      id: 'govparti6-content-5',
      type: 'text' as const,
      content: `
## Building an Argument

**Practice prompt:** *Develop an argument about whether interest groups help or harm representative democracy. Use at least one of these: Federalist No. 10, Brutus No. 1, the First Amendment.*

**Thesis.** "Interest groups harm representative democracy more than they help it, because the groups with the most money get the most attention."

**Evidence 1.** *Federalist No. 10* depends on many factions checking one another.

**Evidence 2.** After *Citizens United*, a small number of very wealthy donors began to supply much of the money that super PACs spend.

**Reasoning.** "Madison's cure works only if factions can really compete. When a few of them can outspend all the rest, they no longer check each other."

**Response to another view.** "Defenders say that groups such as AARP give ordinary people a voice. That is true for large groups that vote at high rates. But people who are poor or poorly organized rarely have such a group."

Notice the response. It admits what is true in the other view and then explains why the thesis still stands.
      `
    },
    {
      id: 'govparti6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Responding to Another View**`,
      exercise: {
        questions: [
          {
            question: "A student argues that interest groups strengthen democracy because they speak for many kinds of people. Which sentence best responds to an opposing view?",
            options: [
              "Critics say that rich groups win too often, but groups with many voters, such as AARP, can match money with numbers",
              "Critics say that rich groups win too often, and they are right, so interest groups do not strengthen democracy",
              "Critics of interest groups have not read Federalist No. 10, so their opinions on this subject can be ignored",
              "Interest groups also publish magazines, hold conferences and hire large staffs in Washington and the states"
            ],
            correctAnswer: 0,
            explanation: "A good response states the other view fairly and then answers it with a reason or an example. Agreeing completely gives up the thesis. Dismissing critics is not an argument. A list of things that interest groups do does not address any opposing view."
          }
        ]
      }
    }
  ]
}
