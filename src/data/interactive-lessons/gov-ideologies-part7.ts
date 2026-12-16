export const govIdeologiesPart7Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol7-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 7 of 7: AP Review**

---

| Section |
|---|
| Ideologies and values |
| Socialization and polling |
| Policy, courts and party change |
| Documents and free-response strategy |

> 🔑 Key idea: This review covers the skills the exam tests most: applying the ideologies to new situations, judging a poll, and using a document as evidence.
      `
    },
    {
      id: 'govideol7-content',
      type: 'text' as const,
      content: `
## Ideologies and Values

| | Economy | Social issues | Who should act |
|---|---|---|---|
| **Liberal** | More regulation and a stronger safety net | Protect personal choice and civil rights | National government |
| **Conservative** | Lower taxes and fewer regulations | Support traditional values | States and the private sector |
| **Libertarian** | As little regulation as possible | As little involvement as possible | Individuals |

Other labels you may meet: a **progressive** wants faster and broader reform than most liberals. A **populist** claims to speak for ordinary people against a corrupt elite. A **radical** wants fundamental change, and a **reactionary** wants to return to an earlier order.

The four core values are **individualism**, **equality of opportunity**, **free enterprise** and **rule of law**. Most Americans accept all four and disagree about what they require.
      `
    },
    {
      id: 'govideol7-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Applying the Labels**`,
      exercise: {
        questions: [
          {
            question: "A legislator votes to cut business taxes, to end a curfew for adults and to repeal a ban on fireworks. Which label fits the voting record best?",
            options: [
              "Progressive, because all three votes change existing law",
              "Libertarian, because all three votes reduce government control",
              "Conservative, because all three votes support traditional values",
              "Populist, because all three votes attack a wealthy elite"
            ],
            correctAnswer: 1,
            explanation: "Each vote reduces government, one in the economy and two in personal life. That combination is libertarian. A conservative would like the tax cut, but ending a curfew and legalizing fireworks are not about traditional values. Progressives usually want government to do more, and none of the votes targets an elite."
          }
        ]
      }
    },
    {
      id: 'govideol7-content-2',
      type: 'text' as const,
      content: `
## Socialization and Polling

**Socialization.** Family is the strongest early influence, followed by schools, peers, media, and religious and civic groups. A **generational effect** comes from events people share when they are young and stays with them. A **life-cycle effect** comes from the stage of life a person has reached.

**Polling checklist.** Before you trust a poll, ask:

1. Was the sample random? A huge sample that is not random can still be wrong, as the *Literary Digest* showed in 1936.
2. What is the margin of error? If the candidates are within it, neither has a clear lead.
3. Were the questions neutral?
4. Who was asked, and when? A poll of all adults may differ from a poll of likely voters.

**Types of polls.** Benchmark polls set a starting point, tracking polls follow change, exit polls ask voters as they leave, and opinion polls measure views on issues.
      `
    },
    {
      id: 'govideol7-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Twins grow up in a home where both parents talk about politics at dinner. They will most likely share their parents' party because of this agent of socialization: ___.",
            answer: "family",
            acceptableAnswers: ["family", "Family", "parents", "Parents"],
            hint: "It is usually the first and strongest influence."
          },
          {
            prompt: "In 1936 a magazine polled millions of people and still predicted the wrong winner, because its sample was not random. The magazine was the ___.",
            answer: "Literary Digest",
            acceptableAnswers: ["Literary Digest", "literary digest", "The Literary Digest", "Literary Digest 1936"],
            hint: "The first word of its name relates to literature."
          }
        ]
      }
    },
    {
      id: 'govideol7-content-3',
      type: 'text' as const,
      content: `
## Policy, Courts and Party Change

**Economic policy.** Congress and the President control taxing and spending, which is **fiscal policy**. **Keynesians** want more spending in a slump. **Supply-siders** want lower taxes and fewer rules. The **Federal Reserve** controls **monetary policy**, mainly through interest rates.

**Courts.** **Judicial restraint** means following precedent and deferring to elected branches. **Judicial activism** means being willing to overturn precedent or laws. Presidents influence the balance through appointments.

**Party change.** A **realignment** is a lasting shift in party coalitions.

- In 1932 the New Deal coalition formed around Franklin Roosevelt's Democrats.
- After the civil rights laws of the 1960s, the white South moved toward the Republicans.
- Since about 2016, education has divided voters more sharply, with graduates moving toward Democrats.

**Polarization.** **Sorting** means ideology and party now line up. **Affective polarization** means growing dislike of the other party.
      `
    },
    {
      id: 'govideol7-quiz',
      type: 'multiple-choice' as const,
      content: `**AP-Style Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "The economy is shrinking. One adviser wants Congress to send money to families. Another wants the Federal Reserve to cut interest rates. Which statement about the two ideas is accurate?",
            options: [
              "The first is Keynesian fiscal policy, and the second is monetary policy",
              "The first is monetary policy, and the second is supply-side fiscal policy",
              "The first is supply-side fiscal policy, and the second is Keynesian fiscal policy",
              "The first is judicial activism, and the second is an executive order"
            ],
            correctAnswer: 0,
            explanation: "Sending money to families raises demand, and Congress controls it, so it is Keynesian fiscal policy. The Federal Reserve sets interest rates, so that is monetary policy. Supply-side policy would cut taxes to encourage production and investment."
          }
        ]
      }
    },
    {
      id: 'govideol7-content-4',
      type: 'text' as const,
      content: `
## Documents That Fit This Unit

- **Federalist No. 10** (Madison): a large republic controls **faction**, so many competing groups are safer than a few.
- **Brutus No. 1** (an Anti-Federalist): a large national government will threaten liberty and the states.
- ***The Wealth of Nations*** (Adam Smith): competition and self-interest serve society, so regulation should be light. Its core principles are newly required for the May 2027 exam.
- ***Letter from a Birmingham Jail*** (Martin Luther King Jr.): nonviolent direct action against unjust laws is justified, and telling people to wait often means telling them never.
      `
    },
    {
      id: 'govideol7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each statement to the document it echoes.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"The national government is so large that it no longer listens to us.\": ___.",
            options: ["Brutus No. 1", "Letter from a Birmingham Jail", "Federalist No. 10", "The Wealth of Nations"]
          },
          {
            label: "\"We have been told to be patient for too long, so we will march.\": ___.",
            options: ["Brutus No. 1", "Letter from a Birmingham Jail", "Federalist No. 10", "The Wealth of Nations"]
          },
          {
            label: "\"With so many groups competing, no single one can control the country.\": ___.",
            options: ["Brutus No. 1", "Letter from a Birmingham Jail", "Federalist No. 10", "The Wealth of Nations"]
          }
        ],
        correctAnswers: ["Brutus No. 1", "Letter from a Birmingham Jail", "Federalist No. 10"],
        hint1: "Which author distrusted a large republic?",
        hint2: "Which author defended nonviolent direct action?",
        hint3: "Which author thought a large republic would control faction?",
        explanation: "Brutus feared that a large republic would be distant and powerful. King rejected calls to wait. Madison argued in Federalist No. 10 that many interests in a large republic keep one another in check. The Wealth of Nations is about markets and competition."
      }
    },
    {
      id: 'govideol7-content-5',
      type: 'text' as const,
      content: `
## Free-Response Strategy

The exam has four free-response questions: concept application, quantitative analysis, SCOTUS comparison and the argument essay. This unit appears most often in three of them.

**Concept application.** Read the scenario, name the concept, and tie it to a detail. "The governor's plan is conservative *because it lets each county decide*."

**Quantitative analysis.** Identify a number, describe a pattern or difference, draw a conclusion, and explain how it connects to a political principle. Do not claim that one thing causes another unless the data show it.

**Argument essay.** Think of **SCAR**:

- **S**tate a claim that someone could disagree with.
- **C**ite specific evidence, including a document from the list in the prompt.
- **A**pply it by explaining how the evidence supports the claim.
- **R**espond to an opposing view.
      `
    },
    {
      id: 'govideol7-check-frq',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Earning the Reasoning Point**`,
      exercise: {
        questions: [
          {
            question: "A scenario describes a senator who opposes a national curriculum. Which sentence best applies a concept to it?",
            options: [
              "Her position is generally conservative because it leaves decisions about education to the states",
              "Her position is an ideology, and an ideology is a connected set of beliefs about government",
              "Her position is popular, since many people have opinions about what schools should teach",
              "Her position is about education, which has been an important issue in many elections"
            ],
            correctAnswer: 0,
            explanation: "Applying a concept means naming it and tying it to a fact in the scenario. The sentence about leaving decisions to the states does both. A definition alone, a guess about popularity or a general remark about education does not connect a concept to the senator's position."
          }
        ]
      }
    },
    {
      id: 'govideol7-content-6',
      type: 'text' as const,
      content: `
## One More Comparison

The exam often asks why people who agree on values still disagree on policy. Here is a model answer.

*Liberals and conservatives both value equality of opportunity. Liberals generally believe that government must remove barriers, for example by funding schools in poor areas. Conservatives generally believe that people have the most opportunity when taxes are low and they can make their own choices. As a result, a proposal for national preschool draws support from liberals and opposition from many conservatives.*

Notice the steps: shared value, two interpretations, and the effect on a real policy debate.
      `
    },
    {
      id: 'govideol7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Union members, city voters, Black voters and white Southerners all supported Franklin Roosevelt. This group of supporters is called the ___ coalition.",
            answer: "New Deal",
            acceptableAnswers: ["New Deal", "New Deal Realignment", "new deal", "New Deal coalition", "1932 New Deal"],
            hint: "It takes its name from Roosevelt's program to fight the Depression."
          }
        ]
      }
    },
    {
      id: 'govideol7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Argument Essay**`,
      exercise: {
        questions: [
          {
            question: "Essay prompt: \"Develop an argument about whether political polarization has weakened American democracy. Use at least one of these documents: Federalist No. 10, Federalist No. 51, Brutus No. 1.\" Which plan would earn the most points?",
            options: [
              "A defensible thesis using Federalist 10 on faction, a second piece of evidence such as affective polarization data, reasoning, and a response to an opposing view.",
              "A thesis restating the prompt, evidence from Federalist 10 on the Electoral College, a list of polarization statistics without explanation, and no response to opposing views.",
              "A thesis that takes no position, two quotations from the Federalist Papers with no explanation, a summary of 2024 news coverage, and a personal call for more civility.",
              "A defensible thesis using only contemporary examples like January 6, no foundational document as a piece of evidence, sound reasoning, and a summary of the opposing view."
            ],
            correctAnswer: 0,
            explanation: "The rubric rewards a defensible claim, evidence that includes a listed document, reasoning that explains the evidence, and a response to another view. Federalist No. 10 fits because Madison hoped that many factions would keep one another in check, and two hostile parties may weaken that effect. The other plans leave out a position, a listed document, an explanation or a response."
          }
        ]
      }
    }
  ]
}
