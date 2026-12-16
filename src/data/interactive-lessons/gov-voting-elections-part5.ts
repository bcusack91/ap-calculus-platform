export const govVotingElectionsPart5Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin5-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 5 of 7: Change Over Time**

---

In this part you will trace three long changes:

- who may vote
- how candidates reach voters
- how campaign money is regulated

> 🔑 Key idea: Voting rights have mostly expanded, but not in a straight line. Gains have been followed by backlash, and rules are still being fought over in legislatures and courts.
      `
    },
    {
      id: 'govvotin5-content',
      type: 'text' as const,
      content: `
## Voting Rights: Gains and Losses

**Before the Civil War.** States first limited voting to white men with property. By the 1850s most white men could vote, with or without property.

**Reconstruction.** The 15th Amendment (1870) barred denying the vote because of race. Black men voted in large numbers, and Hiram Revels of Mississippi became the first Black senator.

**Jim Crow.** When federal troops stopped protecting Black voters after 1877, Southern states found ways around the amendment:

- **Literacy tests**, graded unfairly by white officials
- **Poll taxes**, which poor citizens could not afford
- **Grandfather clauses**, which excused people whose grandfathers had voted, so they helped only white citizens
- **White primaries**, which shut Black voters out of the only contest that mattered in a one-party region
- **Violence** and threats

**Women.** The movement began in earnest at Seneca Falls, New York, in 1848. Western places led the way, starting with the Wyoming Territory in 1869. The 19th Amendment (1920) made it national.

Compare the two stories. In both, the Constitution was changed. But an amendment does not enforce itself. Black voters in the South waited almost a century for the national government to protect a right that was already on paper.
      `
    },
    {
      id: 'govvotin5-check-2',
      type: 'multiple-choice' as const,
      content: `**Check: the gap between law and practice**`,
      exercise: {
        questions: [
          {
            question: "The 15th Amendment was in force in 1910, yet few Black citizens in Mississippi could vote. Which explanation is best?",
            options: [
              "The amendment had been repealed after 1877, and it was not restored until the Voting Rights Act",
              "The amendment applied only to federal elections, and Mississippi held only state elections at that time",
              "State rules avoided mentioning race but kept Black citizens from voting, and the government did not stop them",
              "The Supreme Court had ruled that the amendment protected only citizens who were able to read and write"
            ],
            correctAnswer: 2,
            explanation: "Literacy tests and poll taxes did not mention race, but officials used them to exclude Black citizens. The amendment was never repealed, and it applies to state and federal elections."
          }
        ]
      }
    },
    {
      id: 'govvotin5-content-2',
      type: 'text' as const,
      content: `
## Enforcement, and a New Debate

The civil rights movement forced change. The **24th Amendment** (1964) banned poll taxes in federal elections. After marchers were attacked in Selma, Congress passed the **Voting Rights Act of 1965**. It suspended literacy tests and required places with a history of discrimination to get approval, called **preclearance**, before changing voting rules.

In 1971 the **26th Amendment** lowered the voting age to 18. "Old enough to fight, old enough to vote" was a powerful argument during the Vietnam War.

Congress later made registration easier. The **National Voter Registration Act** of 1993, often called the "motor voter" law, lets people register when they get a driver's license.

Since then the debate has moved to the courts and the states:

- ***Shelby County v. Holder* (2013):** the Supreme Court struck down the formula for preclearance, so it is no longer in use. States that had been covered could change their rules without asking first.
- ***Louisiana v. Callais* (2026):** the Court made it much harder to use the Voting Rights Act to challenge district maps.
- **State laws:** some states have added ID rules or limited mail voting. Others have expanded early voting or begun registering people automatically.

The exam does not require you to know those two cases. It does expect you to explain how state rules affect turnout.
      `
    },
    {
      id: 'govvotin5-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the Voting Rights Act then and now**`,
      exercise: {
        questions: [
          {
            question: "In 1970 Alabama wanted to move several polling places. In 2020 it wanted to do the same. What had changed?",
            options: [
              "In 1970 it needed federal approval first, but after 2013 it did not",
              "In 1970 it could act freely, but after 2013 it needed federal approval",
              "In both years it needed approval, but a different agency was in charge",
              "In both years it could act freely, because states run their own elections"
            ],
            correctAnswer: 0,
            explanation: "Alabama was covered by preclearance until the Supreme Court struck down the formula in 2013. Discriminatory rules can still be challenged in court, but only after they are made."
          }
        ]
      }
    },
    {
      id: 'govvotin5-input',
      type: 'input-boxes' as const,
      content: `**Check: name the barrier**`,
      exercise: {
        questions: [
          {
            prompt: "A registrar hands a Black applicant a difficult passage to explain and gives a white applicant an easy one. Which barrier is this? A literacy ___.",
            answer: "test",
            acceptableAnswers: ["test", "tests", "literacy test"],
            hint: "The Voting Rights Act of 1965 suspended these."
          }
        ]
      }
    },
    {
      id: 'govvotin5-content-3',
      type: 'text' as const,
      content: `
## Campaigns and Media

Each new technology gave candidates a more direct path to voters.

**Newspapers and trains.** In the 1800s, many candidates thought it was undignified to campaign. In 1896 William McKinley greeted crowds from his front porch in Ohio, while William Jennings Bryan crossed the country by train. Harry Truman's train tour in 1948 helped him win a race that the polls said he would lose.

**Radio.** Franklin Roosevelt spoke to families in their living rooms during the 1930s.

**Television.** In 1960, Kennedy and Nixon held the first televised debates between presidential candidates. Kennedy looked calm and healthy. Nixon, who had been ill, looked tired. Accounts at the time said that radio listeners thought Nixon had done well while TV viewers preferred Kennedy. The evidence for that is thin, but the lesson lasted: image matters. Television also made campaigns expensive, because ads cost money.
      `
    },
    {
      id: 'govvotin5-input-2',
      type: 'input-boxes' as const,
      content: `**Check: the media timeline**`,
      exercise: {
        questions: [
          {
            prompt: "The Kennedy and Nixon debates of 1960 showed that appearance could matter as much as words. Which medium made that possible?",
            answer: "television",
            acceptableAnswers: ["television", "Television", "TV", "tv"],
            hint: "Radio listeners could not see the candidates."
          },
          {
            prompt: "Polls predicted that Thomas Dewey would win in 1948. Which president proved them wrong after a long train tour?",
            answer: "Truman",
            acceptableAnswers: ["Truman", "Harry Truman", "truman", "Harry S. Truman"],
            hint: "He took office when Franklin Roosevelt died in 1945."
          }
        ]
      }
    },
    {
      id: 'govvotin5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which era does each example come from?**`,
      exercise: {
        dropdowns: [
          {
            label: "A candidate gives speeches from his front porch to visitors who arrive by train: ___",
            options: ["Before radio", "Radio", "Television", "Digital"]
          },
          {
            label: "A 30-second ad costs so much that the campaign must raise millions: ___",
            options: ["Before radio", "Radio", "Television", "Digital"]
          }
        ],
        correctAnswers: ["Before radio", "Television"],
        hint1: "William McKinley did this in 1896.",
        hint2: "This medium made campaigns expensive."
      }
    },
    {
      id: 'govvotin5-content-4',
      type: 'text' as const,
      content: `
**The internet and social media.** In 2008 Barack Obama's campaign raised huge sums online in small donations and organized volunteers through its website. Campaigns now use data to aim different messages at different voters, a practice called **microtargeting**. Social media lets a candidate answer an attack within minutes.

There are drawbacks. False claims spread quickly, and people may see only messages they already agree with. Artificial intelligence adds a new risk. In January 2024, some New Hampshire voters got calls with a fake copy of President Biden's voice telling them not to vote in the primary.

The College Board lists several features of modern campaigns: professional consultants, rising costs, long election seasons and reliance on social media.
      `
    },
    {
      id: 'govvotin5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which era does this example come from?**`,
      exercise: {
        dropdowns: [
          {
            label: "Young parents and retirees on the same street see different ads from the same campaign: ___",
            options: ["Before radio", "Radio", "Television", "Digital"]
          }
        ],
        correctAnswers: ["Digital"],
        hint1: "This is microtargeting."
      }
    },
    {
      id: 'govvotin5-content-5',
      type: 'text' as const,
      content: `
## Campaign Money

Follow the swing between limits and free speech.

| Year | Change | Direction |
|---|---|---|
| 1971 and 1974 | Federal Election Campaign Act: disclosure, limits on contributions and spending | More limits |
| 1976 | *Buckley v. Valeo*: limits on contributions stay, limits on spending fall | Mixed |
| 2002 | BCRA bans soft money to national parties | More limits |
| 2010 | *Citizens United v. FEC*: independent spending by corporations, associations and unions is protected speech | Fewer limits |
| 2014 | *McCutcheon v. FEC*: no cap on the *total* a person gives to all candidates | Fewer limits |
| 2026 | *NRSC v. FEC*: no cap on party spending coordinated with candidates | Fewer limits |

Since 2010, the trend has been clear. Supporters say the First Amendment protects political speech even when it costs money. Critics say wealthy donors gain too much influence.
      `
    },
    {
      id: 'govvotin5-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: direction of change**`,
      exercise: {
        questions: [
          {
            question: "Which pair of changes moved campaign finance in *opposite* directions?",
            options: [
              "BCRA in 2002 and *Citizens United* in 2010",
              "*Citizens United* in 2010 and *McCutcheon* in 2014",
              "The 1971 campaign act and its 1974 amendments",
              "*McCutcheon* in 2014 and *NRSC v. FEC* in 2026"
            ],
            correctAnswer: 0,
            explanation: "BCRA added limits by banning soft money, and *Citizens United* removed limits on independent spending. The other pairs moved in the same direction."
          }
        ]
      }
    },
    {
      id: 'govvotin5-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: two values in conflict**`,
      exercise: {
        questions: [
          {
            question: "Debates about campaign finance usually set which two goals against each other?",
            options: [
              "Protecting state power and preventing the growth of national agencies",
              "Protecting religious freedom and preventing an established church",
              "Protecting press freedom and preventing the release of military secrets",
              "Protecting political speech and preventing the influence of wealthy donors"
            ],
            correctAnswer: 3,
            explanation: "Those who oppose limits stress the First Amendment. Those who favor them stress fairness and corruption. The other pairs belong to debates about federalism, religion and the press."
          }
        ]
      }
    },
    {
      id: 'govvotin5-content-6',
      type: 'text' as const,
      content: `
## Why the Story Matters

Put the three changes together and you can write about **continuity and change**:

- *Change:* far more people may vote than in 1789, and candidates can reach them instantly.
- *Continuity:* states still run elections, and Americans still argue about which rules are fair.
      `
    },
    {
      id: 'govvotin5-content-7',
      type: 'text' as const,
      content: `
One more trend ties them together. Voters have become more loyal to their party since the 1970s. Ticket-splitting has become rare, and more than 90 percent of people who identify with a party now vote for its candidate for president.

> 🔑 Key takeaway: Rights on paper need enforcement. New media change how candidates speak. Campaign money shows a lasting tension between free speech and fair elections.
      `
    }
  ]
}
