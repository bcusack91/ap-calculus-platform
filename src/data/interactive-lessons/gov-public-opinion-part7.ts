export const govPublicOpinionPart7Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli7-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 7 of 7: AP Review**

---

In this part you will review:

- polls, socialization and party loyalty
- media effects and models of representation
- documents and cases to connect
- how to write a strong answer

> 🔑 Key idea: Most questions on this topic ask one of three things. Where did this opinion come from? Can we trust this measurement? And what will officials do about it?
      `
    },
    {
      id: 'govpubli7-content',
      type: 'text' as const,
      content: `
## Polls

- **Random sample:** everyone has an equal chance of being chosen.
- **Margin of error:** covers chance in sampling only. It is about 3 points for 1,000 people and about 4.4 for 500.
- **Not covered:** biased samples, nonresponse and loaded wording.
- **Types:** opinion, benchmark, tracking and exit polls. A push poll is campaigning in disguise.
- **House effect:** one pollster's results lean the same way again and again.

## Opinions

- **Salience** is importance, **intensity** is strength, and **stability** is how long a view lasts.
- An intense minority can beat a majority that does not care much.

## Socialization

- Agents: family (usually the strongest), schools, peers, media, and religious or civic groups.
- **Generational effects** come from shared events. **Life cycle effects** come from stages of life.

## Party Loyalty

- **Party identification** is one of the best predictors of the vote.
- **Motivated reasoning** means accepting facts that help your side and doubting the rest.
- **Polarization** means that views move toward the extremes. It can lead to gridlock.
      `
    },
    {
      id: 'govpubli7-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: size is not everything**`,
      exercise: {
        questions: [
          {
            question: "A pollster asks, \"Do you favor the wasteful stadium plan?\" She then doubles her random sample from 1,000 to 2,000 people. What improves, and what does not?",
            options: [
              "The bias from the wording disappears, but the margin of error remains",
              "Both improve, because larger samples correct every kind of error",
              "Neither improves, because a random sample has no margin of error",
              "The margin of error shrinks, but the bias from the wording remains"
            ],
            correctAnswer: 3,
            explanation: "A larger sample reduces random error only. \"Wasteful\" is a loaded word, and asking more people a loaded question still gives a loaded result."
          }
        ]
      }
    },
    {
      id: 'govpubli7-content-2',
      type: 'text' as const,
      content: `
## Media Effects

- **Agenda setting:** which issues seem important.
- **Framing:** how an issue is presented.
- **Priming:** which standard people use to judge leaders.
- **Horse race coverage:** who is ahead, not what they would do.

## Models of Representation

- A **delegate** follows constituents.
- A **trustee** follows her own judgment.
- A **politico** switches between the two, depending on the issue.

## From Opinion to Policy

- **Presidents** gain influence in Congress when their approval is high.
- **Congress** responds to voters back home, especially primary voters in safe seats.
- **Courts** are insulated by life tenure, but they depend on public respect.
- **Filters** slow opinion down: two chambers, the 60-vote rule in the Senate, the veto and judicial review.
      `
    },
    {
      id: 'govpubli7-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: opinion meets institutions**`,
      exercise: {
        questions: [
          {
            question: "A popular president asks Congress to pass a bill that 65 percent of the public supports. Which fact best explains why it might still fail?",
            options: [
              "Public support must reach 67 percent before the Senate may vote on a president's bill",
              "Popular presidents lose influence in Congress, because members resent their approval",
              "The Supreme Court must approve a bill before either chamber may hold a vote on it",
              "Senators who oppose it can prevent a final vote unless 60 senators agree to end debate"
            ],
            correctAnswer: 3,
            explanation: "The 60-vote rule lets a minority of senators block most bills. Institutions filter opinion. No support level is required, and the Court reviews laws only after they pass and are challenged."
          }
        ]
      }
    },
    {
      id: 'govpubli7-content-3',
      type: 'text' as const,
      content: `
## Documents to Connect

Any of the 13 required documents can support an argument essay. These connect best to public opinion:

| Document | Connection |
|---|---|
| Declaration of Independence | Government needs "the consent of the governed" |
| Gettysburg Address | "Government of the people, by the people, for the people" |
| Federalist No. 10 | Representatives refine public views, and a large republic controls factions |
| Federalist No. 51 | Divided power controls abuses by majorities |
| Federalist No. 78 | Judges need independence from public opinion |
| Brutus No. 1 | In a large republic, leaders lose touch with the people |
| Letter from Birmingham Jail | Protest can force the public to face an injustice that it would rather ignore |

Two more are useful for questions about values. *The Wealth of Nations* explains **free enterprise**: self-interest and competition, with limited regulation by government. The Constitution shows **limited government** and the rule of law.
      `
    },
    {
      id: 'govpubli7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which document supports each claim?**`,
      exercise: {
        dropdowns: [
          {
            label: "Elected representatives make better decisions than the public would make directly: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 78", "Brutus No. 1"]
          },
          {
            label: "A majority should have to win over several branches before it can act: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 78", "Brutus No. 1"]
          }
        ],
        correctAnswers: ["Federalist No. 10", "Federalist No. 51"],
        hint1: "Look for \"refine and enlarge.\"",
        hint2: "Look for checks and balances."
      }
    },
    {
      id: 'govpubli7-content-4',
      type: 'text' as const,
      content: `
## Cases to Connect

- ***Brown v. Board of Education* (1954):** the Court acted on school segregation before much of the public, especially in the South, was ready to accept it.
- ***Engel v. Vitale* (1962):** the Court ended official school prayer, although many Americans wanted to keep it.
- ***New York Times Co. v. United States* (1971):** the Court let newspapers print secret papers about Vietnam. The press could inform the public, and the papers added to distrust of the government.
- ***Citizens United v. FEC* (2010):** the Court protected political spending that is used to influence voters.

*Brown* and *Engel* show courts acting against popular opinion. Legal scholars call this the **counter-majoritarian difficulty**: unelected judges can overrule the choices of elected majorities. Supporters answer that protecting rights is exactly the job of an independent court.
      `
    },
    {
      id: 'govpubli7-input',
      type: 'input-boxes' as const,
      content: `**Check: courts and majorities**`,
      exercise: {
        questions: [
          {
            prompt: "Nine unelected justices strike down a law that 70 percent of voters support. Scholars call this the counter-___ difficulty.",
            answer: "majoritarian",
            acceptableAnswers: ["majoritarian", "Majoritarian", "counter-majoritarian"],
            hint: "The word contains \"majority.\""
          }
        ]
      }
    },
    {
      id: 'govpubli7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**One more document to match.**`,
      exercise: {
        dropdowns: [
          {
            label: "Officials who never face voters can protect the Constitution from a passing mood: ___",
            options: ["Federalist No. 10", "Federalist No. 51", "Federalist No. 78", "Brutus No. 1"]
          }
        ],
        correctAnswers: ["Federalist No. 78"],
        hint1: "It is about the judiciary."
      }
    },
    {
      id: 'govpubli7-content-5',
      type: 'text' as const,
      content: `
## Writing With SCAR

- **S: State a claim** that answers the question.
- **C: Cite evidence** from a document, a case or data.
- **A: Apply it** by explaining how it supports the claim.
- **R: Respond** to an opposing view.

*Should members of Congress act as delegates?*

- **S:** "Members should usually act as trustees, because many issues are too complex to settle by poll."
- **C:** "In *Federalist No. 10*, Madison wanted representatives to 'refine and enlarge the public views.'"
- **A:** "Refining means improving, which is possible only if members use their own judgment."
- **R:** "Brutus No. 1 warns that leaders who are far from the people stop serving them. But elections every two years let voters remove House members who ignore them."
      `
    },
    {
      id: 'govpubli7-input-2',
      type: 'input-boxes' as const,
      content: `**Check: find the step**`,
      exercise: {
        questions: [
          {
            prompt: "\"Critics would point out that leaders can lose touch with voters. However, frequent elections solve that problem.\" Which step of SCAR is this? Write the word.",
            answer: "Respond",
            acceptableAnswers: ["Respond", "R", "respond", "response", "responding"],
            hint: "The writer brings up the other side and answers it."
          }
        ]
      }
    },
    {
      id: 'govpubli7-content-6',
      type: 'text' as const,
      content: `
## Terms Students Mix Up

- **Salience and intensity:** an issue can be important to many people who do not feel strongly about one side.
- **Agenda setting and framing:** agenda setting is *whether* an issue gets attention. Framing is *how* it is presented.
- **Benchmark and tracking polls:** a benchmark poll comes first. Tracking polls follow the changes.
- **Generational and life cycle effects:** one depends on *when* you were born, and the other on *how old* you are.
- **Delegate and trustee:** a delegate follows orders, and a trustee is trusted to decide.

Presidents can also shape opinion instead of following it. Theodore Roosevelt called the office a **bully pulpit**, because it gives one person the attention of the whole nation.
      `
    },
    {
      id: 'govpubli7-content-7',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Opinions begin with family and experience, polls measure them imperfectly, and institutions filter them. Intensity often matters more than numbers.
      `
    },
    {
      id: 'govpubli7-input-3',
      type: 'input-boxes' as const,
      content: `**Check: leading opinion**`,
      exercise: {
        questions: [
          {
            prompt: "In a televised speech, a president persuades many Americans that space exploration should be a national goal. Which nickname for the presidency's power to reach the public fits? The bully ___.",
            answer: "pulpit",
            acceptableAnswers: ["pulpit", "bully pulpit", "Pulpit"],
            hint: "A preacher speaks from one."
          }
        ]
      }
    },
    {
      id: 'govpubli7-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: document and design**`,
      exercise: {
        questions: [
          {
            question: "Which answer best uses a required document to show how the framers viewed public opinion?",
            options: [
              "Federalist No. 10 calls for direct votes by the people on every law, so public opinion always becomes policy",
              "Brutus No. 1 praises a large republic, because leaders who are far from the people make calmer decisions",
              "Federalist No. 10 trusts elected representatives to filter public views, so sudden passions do not become law",
              "Federalist No. 78 says judges should run for office, because courts must follow the views of the majority"
            ],
            correctAnswer: 2,
            explanation: "Madison preferred a republic to direct democracy because representatives could refine public opinion. Brutus wanted a *small* republic, and Hamilton defended life tenure for judges."
          }
        ]
      }
    }
  ]
}
