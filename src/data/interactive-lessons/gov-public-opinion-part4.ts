export const govPublicOpinionPart4Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli4-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 4 of 7: Connections and Interactions**

---

In this part you will connect public opinion to:

- political parties
- interest groups
- the media
- the branches of government and elections

> 🔑 Key idea: People do not form opinions like judges weighing evidence. Party loyalty, organized groups and the media all shape what they notice and what they believe.
      `
    },
    {
      id: 'govpubli4-content',
      type: 'text' as const,
      content: `
## Parties: A Filter on Facts

**Party identification** means feeling that you belong to a party. It is one of the best predictors of how a person will vote, and it usually begins in the family. More than 90 percent of people who identify with a party now vote for its candidate for president. Even most people who call themselves independents lean toward one party. Only about 1 in 10 Americans has no lean at all.

Party loyalty works like a pair of tinted glasses. When one party takes the White House from the other, its supporters quickly say that the economy is better, and the other side says that it is worse, even if the numbers have not changed. This is **motivated reasoning**: accepting facts that help your side and doubting facts that hurt it.

It creates a problem for democracy. Elections are supposed to hold leaders accountable. If voters excuse their own side's failures, leaders feel less pressure to do well.

Some voters are driven more by dislike of the other party than by love of their own. That is **negative partisanship**.
      `
    },
    {
      id: 'govpubli4-input',
      type: 'input-boxes' as const,
      content: `**Check: name the effect**`,
      exercise: {
        questions: [
          {
            prompt: "Unemployment stays the same, but after an election the winners' supporters say the economy is improving and the losers' supporters say it is collapsing. Both groups show motivated ___.",
            answer: "reasoning",
            acceptableAnswers: ["reasoning", "Reasoning", "motivated reasoning"],
            hint: "They are thinking in a way that protects their side."
          },
          {
            prompt: "\"I don't care much for my party's candidate, but I would do anything to stop the other one.\" This voter shows negative ___.",
            answer: "partisanship",
            acceptableAnswers: ["partisanship", "Partisanship", "negative partisanship"],
            hint: "It describes loyalty built on dislike."
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-2',
      type: 'text' as const,
      content: `
## Interest Groups: Intensity Wins

Background checks for gun buyers show how a smaller group can beat a larger one. The National Rifle Association's members have been organized, focused on one issue and ready to vote on it. Most supporters of background checks have other priorities.

The same thing happens with other issues. Suppose a tariff raises the price of sugar by a few dollars a year for each family. Most families never notice. But the tariff is worth millions to sugar growers, so *they* hire lobbyists.

In *Federalist No. 10*, Madison was worried mostly about a **majority faction** that would trample everyone else. He thought that a minority faction could simply be outvoted. Modern critics reply that well-organized minorities often win, because the majority is not paying attention.
      `
    },
    {
      id: 'govpubli4-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: party loyalty and accountability**`,
      exercise: {
        questions: [
          {
            question: "Why can strong party identification weaken democratic accountability?",
            options: [
              "Voters may switch parties so often that leaders cannot tell what the public wants",
              "Voters may know so much about policy that they reject every candidate who runs",
              "Voters may excuse poor results by their own party's leaders instead of voting them out",
              "Voters may be prevented by law from voting against the party they registered with"
            ],
            correctAnswer: 2,
            explanation: "Accountability works when voters punish poor performance. Motivated reasoning gives leaders a pass from their own side. Strong partisans rarely switch, and people may vote for anyone in a general election."
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-3',
      type: 'text' as const,
      content: `
## The Media: Three Effects

- **Agenda setting:** coverage tells people what to think *about*. After weeks of stories on a bridge collapse, more people name roads and bridges as a top problem.
- **Framing:** the angle of a story shapes how people understand it. A protest can be shown as "citizens demanding change" or as "crowds blocking traffic."
- **Priming:** coverage affects the standard that people use to judge leaders. If the news is full of stories about prices, voters judge the president on prices.

None of these usually turns a Democrat into a Republican. Many studies find **minimal effects**: media and campaigns mostly strengthen views that people already hold.

## A Divided Audience

Fifty years ago, most people saw the same evening news on one of three networks. Now they choose among cable channels, news sites, podcasts and social media. Many pick sources that agree with them. Then they hear their own views repeated, and trust in other sources falls.
      `
    },
    {
      id: 'govpubli4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which media effect does each example show?**`,
      exercise: {
        dropdowns: [
          {
            label: "After heavy coverage of wildfires, more people say that fires are the nation's top problem: ___",
            options: ["Agenda setting", "Framing", "Priming"]
          },
          {
            label: "One outlet calls a law \"tax relief,\" and another calls it \"a giveaway to the rich\": ___",
            options: ["Agenda setting", "Framing", "Priming"]
          },
          {
            label: "During a month of stories about crime, voters rate the mayor mainly on crime: ___",
            options: ["Agenda setting", "Framing", "Priming"]
          }
        ],
        correctAnswers: ["Agenda setting", "Framing", "Priming"],
        hint1: "The *importance* of the issue changed.",
        hint2: "The *angle* is different.",
        hint3: "The *standard* for judging a leader changed."
      }
    },
    {
      id: 'govpubli4-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: reaching voters**`,
      exercise: {
        questions: [
          {
            question: "In 2024 both presidential candidates gave long interviews on podcasts. What does this choice suggest about the media today?",
            options: [
              "Candidates must go to many outlets, because audiences no longer share the same few sources",
              "Candidates must appear on podcasts, because federal law gives each one equal time on them",
              "Candidates no longer need television, because nearly every voter now listens to podcasts",
              "Candidates can change most people's party loyalty, because podcast interviews last longer"
            ],
            correctAnswer: 0,
            explanation: "The audience is split across many outlets, so campaigns go where particular groups are. The equal-time rule covers broadcast stations, not podcasts. Many voters still watch television, and party loyalty rarely changes because of an interview."
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-4',
      type: 'text' as const,
      content: `
## How Each Branch Responds

**The president** follows approval ratings closely. High approval helps a president win votes in Congress. Presidents also try to *lead* opinion through speeches and social media.

**Members of Congress** watch opinion in their own state or district more than national polls. A bill with 60 percent support nationwide may be unpopular in a member's district. Members in safe seats worry most about voters in their own party's primary.

**Federal judges** serve for life, so they can ignore polls. In 2022 the Supreme Court overturned *Roe v. Wade*, although about 6 in 10 Americans wanted to keep it. But the Court depends on public respect, because it cannot enforce its own rulings. In 2026 its approval in Gallup polls fell to about one-third, the lowest on record.

**Agencies** are led by appointees but staffed mostly by career employees. They must invite public comments on most new rules.
      `
    },
    {
      id: 'govpubli4-input-2',
      type: 'input-boxes' as const,
      content: `**Check: insulated from opinion**`,
      exercise: {
        questions: [
          {
            prompt: "Which branch did the framers protect most from public opinion by giving its members jobs for life?",
            answer: "judicial",
            acceptableAnswers: ["judicial", "Judicial", "the judicial branch", "judiciary", "the courts"],
            hint: "Its members are never on a ballot at the national level."
          }
        ]
      }
    },
    {
      id: 'govpubli4-content-5',
      type: 'text' as const,
      content: `
## Opinion and Elections

Because most voters already have a party, campaigns have two choices. **Persuasion** tries to win over undecided voters. **Mobilization** tries to get supporters to the polls. As the number of undecided voters has fallen, mobilization has become more important.

Media coverage can distract from the issues. **Horse race** coverage uses polls to report who is ahead instead of explaining what the candidates would do.

> 🔑 Key takeaway: Party loyalty filters facts, intense groups beat casual majorities, and the media set the agenda. Opinion matters most when people care enough to act on it.
      `
    }
  ]
}
