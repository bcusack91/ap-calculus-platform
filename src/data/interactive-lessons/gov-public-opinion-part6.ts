export const govPublicOpinionPart6Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli6-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 6 of 7: Problem-Solving Workshop**

---

In this part you will practice:

- answering a data question step by step
- judging whether a poll deserves your trust
- linking public opinion to required documents

> 🔑 Key idea: On a data question, stay close to the numbers. Say what they show, then explain it with a course concept, and do not claim more than the data can prove.
      `
    },
    {
      id: 'govpubli6-content',
      type: 'text' as const,
      content: `
## Four Steps for a Data Question

The free-response section includes a question based on a table, graph, map or other visual. Use these steps.

1. **Identify:** read the title, the labels and the units. Is it a percentage or a number of people?
2. **Describe:** state a pattern *with numbers*. "Support rose from 35 to 60 percent."
3. **Explain:** connect the pattern to a course concept, using "because."
4. **Connect:** link it to an institution, a policy or an election.

Try it. *A survey finds that 48 percent of people aged 18 to 24 voted, compared with 75 percent of people aged 65 and older.*

- **Describe:** "Turnout was 27 points higher among the oldest group."
- **Explain:** "Older people have more settled lives and stronger voting habits, because they have had many years to build them."
- **Connect:** "Candidates therefore have a strong reason to protect Social Security, which matters a great deal to older voters."

Watch your language in step 3. The survey shows a difference in turnout. It does not *prove* the reason.
      `
    },
    {
      id: 'govpubli6-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: describe first**`,
      exercise: {
        questions: [
          {
            question: "A table shows that 30 percent of adults trusted Congress in 2000 and 12 percent did in 2020. Which sentence *describes* the pattern best?",
            options: [
              "Trust in Congress fell because members became more polarized after 2000",
              "Trust in Congress is too low, and lawmakers should work harder to restore it",
              "Trust in Congress fell by 18 percentage points between 2000 and 2020",
              "Trust in Congress fell by 18 people between the years 2000 and 2020"
            ],
            correctAnswer: 2,
            explanation: "A description states the pattern with correct numbers and units. Giving a reason is explanation, and saying what should happen is opinion. The change is in percentage points, not people."
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-2',
      type: 'text' as const,
      content: `
## Example 1: Why Did Polls Miss in 2016 and 2020?

**Describe.** In 2020 national polls showed Joe Biden ahead by about 8 points, and he won by about 4.5. State polls in 2016 missed Trump's narrow wins in three key states.

**Explain.** Two ideas from this unit fit:

- *Nonresponse:* some of Trump's supporters were less willing to answer pollsters, so the samples were missing part of his support.
- *Weighting:* in 2016 many state polls did not adjust for education. College graduates answer polls more often, and they were less likely to support Trump.

**Connect.** When polls miss, people may lose trust in polls and in the news organizations that report them. Wrong expectations can also affect turnout if supporters think that the race is already decided.

Why didn't the margin of error cover these misses? Because it measures only the luck of random sampling. It does not know who refused to answer.
      `
    },
    {
      id: 'govpubli6-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: missing people**`,
      exercise: {
        questions: [
          {
            question: "A poll weights by age and race but not by education. Its sample has too many college graduates, who favor Candidate X. What will probably happen?",
            options: [
              "The poll will understate support for Candidate X",
              "The margin of error will correct for the problem",
              "The poll will overstate support for Candidate X",
              "The poll will be accurate if it is large enough"
            ],
            correctAnswer: 2,
            explanation: "Too many of X's supporters are in the sample, so X looks stronger than he is. The margin of error covers only random sampling, and a larger sample with the same problem would be wrong in the same way."
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-3',
      type: 'text' as const,
      content: `
## Example 2: Is This Poll Any Good?

Ask these questions:

| Question | Good sign | Warning sign |
|---|---|---|
| Who was asked? | Random sample of adults or likely voters | People who chose to take part online |
| How many? | About 1,000, with a margin of error given | A tiny sample, or no margin given |
| What were the words? | Neutral, and published in full | Loaded, or not shown |
| Who paid? | A university or news organization | A campaign or group with something to gain |
| When? | Recent | Months old |

Now use the list. *A campaign announces that its candidate leads by 12 points. The poll was done online among people who clicked on an ad, and the campaign will not release its questions.*

The sample is self-selected, the sponsor benefits, and the wording is hidden. Any of those would be a reason for caution. Together they mean that the poll tells us almost nothing.

Even a good poll can be off, so compare it with an **average** of other polls.
      `
    },
    {
      id: 'govpubli6-check-2',
      type: 'multiple-choice' as const,
      content: `**Check: choose the best poll**`,
      exercise: {
        questions: [
          {
            question: "Which poll of a Senate race deserves the most trust?",
            options: [
              "A university poll of 900 randomly chosen likely voters, with its questions published",
              "A news site poll of 50,000 readers who clicked a link to answer two quick questions",
              "A campaign poll of 900 voters, with its questions kept secret and good news announced",
              "A radio show poll of 5,000 callers, taken the week before the election by the host"
            ],
            correctAnswer: 0,
            explanation: "Random selection matters most. The larger polls let people choose to take part, so their size does not help. The campaign poll hides its wording and has a reason to look good."
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-4',
      type: 'text' as const,
      content: `
## Example 3: A Partisan Gap

*In a 2023 Pew survey, 78 percent of Democrats and 23 percent of Republicans called climate change a major threat.*

**Describe.** "Democrats were 55 points more likely than Republicans to see a major threat."

**Explain.** Voters often follow the leaders and media sources of their own party, so they hear different messages. **Motivated reasoning** then helps them accept information that fits their side and doubt the rest.

**Connect.** With voters so divided, members of Congress have little reason to compromise, which leads to gridlock. Presidents then act alone. The United States joined the Paris climate agreement under President Obama, left under President Trump, rejoined under President Biden, and left again under President Trump. Policy swings with each election.
      `
    },
    {
      id: 'govpubli6-input',
      type: 'input-boxes' as const,
      content: `**Check: name the concept**`,
      exercise: {
        questions: [
          {
            prompt: "Two voters read the same report. Each one remembers only the parts that support his own party. They are showing motivated ___.",
            answer: "reasoning",
            acceptableAnswers: ["reasoning", "Reasoning", "motivated reasoning"],
            hint: "It is thinking that starts with the answer you want."
          }
        ]
      }
    },
    {
      id: 'govpubli6-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: opinion and policy**`,
      exercise: {
        questions: [
          {
            question: "A policy has had 80 percent support for 10 years but has never passed. A question asks you to explain why. Which answer is strongest?",
            options: [
              "The public has not been paying attention, and people should contact their representatives more often",
              "Opponents care more and vote on the issue, so senators use the 60-vote rule to block the bill",
              "The policy has 80 percent support, which is a large majority and has stayed high for 10 years",
              "Congress is not allowed to pass a law unless at least 90 percent of the public supports it"
            ],
            correctAnswer: 1,
            explanation: "The strong answer names a concept (intensity), an institution (the Senate and its 60-vote rule) and a link (\"so\"). The others give advice, repeat the data or state a rule that does not exist."
          }
        ]
      }
    },
    {
      id: 'govpubli6-content-5',
      type: 'text' as const,
      content: `
## Documents: How Much Should Opinion Rule?

**Federalist No. 10.** Madison feared a majority faction acting on sudden passion. His answer was a large republic with elected representatives who would "refine and enlarge the public views."

**Federalist No. 51.** Even after the people choose leaders, divided branches slow things down. A majority must win over several institutions before it gets its way.

**Federalist No. 78.** Hamilton wanted judges to serve for life so that they could resist a temporary majority that ignored the Constitution.

Hamilton made a similar point about the president in *Federalist No. 71*, which is not a required document. The people "commonly *intend* the public good," he wrote, but do not always "*reason right* about the *means* of promoting it." So leaders need terms long enough to resist a sudden mood and wait for "cool and sedate reflection."
      `
    },
    {
      id: 'govpubli6-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the document**`,
      exercise: {
        questions: [
          {
            prompt: "\"A large republic with elected representatives will keep a passionate majority from taking over.\" Which Federalist Paper makes this argument? Give its number.",
            answer: "10",
            acceptableAnswers: ["10", "No. 10", "Federalist 10", "Federalist No. 10"],
            hint: "It is Madison's essay about factions."
          },
          {
            prompt: "\"Dividing power among branches makes it hard for any majority to act in haste.\" Which Federalist Paper supports this? Give its number.",
            answer: "51",
            acceptableAnswers: ["51", "No. 51", "Federalist 51", "Federalist No. 51"],
            hint: "It is also the essay about ambition."
          }
        ]
      }
    },
    {
      id: 'govpubli6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to its view of public opinion.**`,
      exercise: {
        dropdowns: [
          {
            label: "Federalist No. 10: ___",
            options: ["Representatives should refine it", "Judges should be protected from it", "Government should stay small and close to it"]
          },
          {
            label: "Federalist No. 78: ___",
            options: ["Representatives should refine it", "Judges should be protected from it", "Government should stay small and close to it"]
          }
        ],
        correctAnswers: ["Representatives should refine it", "Judges should be protected from it"],
        hint1: "Think of \"refine and enlarge.\"",
        hint2: "Think of life tenure."
      }
    },
    {
      id: 'govpubli6-content-6',
      type: 'text' as const,
      content: `
**Brutus No. 1** took the other side. A free republic must be *small*, the author argued, so that representatives know the people and share their views. In a huge country, leaders would be strangers to those they govern.

> 🔑 Key takeaway: Describe with numbers, explain with a concept, and connect to an institution. For documents, ask whether the author wants to *follow* public opinion or to *filter* it.
      `
    },
    {
      id: 'govpubli6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**One more document to match.**`,
      exercise: {
        dropdowns: [
          {
            label: "Brutus No. 1: ___",
            options: ["Representatives should refine it", "Judges should be protected from it", "Government should stay small and close to it"]
          }
        ],
        correctAnswers: ["Government should stay small and close to it"],
        hint1: "This author opposed the Constitution."
      }
    }
  ]
}
