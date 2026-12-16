export const govFederalismPart6Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed6-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 6 of 7: Problem-Solving Workshop**

---

| Section |
|---|
| Four questions for any federalism scenario |
| Worked example: a national marijuana law |
| Which documents to cite |
| Building an argument essay |

> 🔑 Key idea: Federalism questions look different on the surface but ask the same things underneath. Who has the power? Do the two levels conflict? Who wins, and why?
      `
    },
    {
      id: 'govfed6-content',
      type: 'text' as const,
      content: `
## Four Questions for Any Federalism Scenario

Use these when a free-response question describes a fight between Washington and the states.

1. **Where does the national government get its power?** Look for a listed power such as taxing, spending or regulating interstate commerce, an implied power tied to a listed one, or the power to enforce the Fourteenth Amendment.
2. **Where does the state get its power?** Usually the Tenth Amendment. States have the **police power**, which is the general authority to protect health, safety and welfare.
3. **Do the two conflict?** They do if a person cannot obey both laws, or if the state law blocks what the federal law is trying to do.
4. **Who prevails?** If the federal law is within national power, it wins under the Supremacy Clause, and the state law is **preempted**, or displaced. If the federal law goes beyond national power, as in *United States v. Lopez*, it falls and the state law stands.

There is one more thing to check. Sometimes Congress is not commanding anyone. It is offering money with a condition. Then no state law is displaced, and a state may turn the money down.
      `
    },
    {
      id: 'govfed6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Using the Four Questions** 🎯`,
      exercise: {
        questions: [
          {
            question: "Congress requires all airlines to follow one national rule on pilot rest. A state passes a law that allows shorter rest. Which analysis applies the four questions correctly?",
            options: [
              "Air travel is interstate commerce, the two laws conflict, and the federal rule therefore prevails",
              "Safety is part of the police power, so the state law prevails over the federal rule",
              "The state law was debated by local voters, so it prevails over any national rule",
              "Both laws are valid uses of concurrent power, so each airline may choose which one to obey"
            ],
            correctAnswer: 0,
            explanation: "Congress has power over interstate commerce, so the federal rule is valid. An airline that used the shorter rest period would break the federal rule, so the laws conflict, and the Supremacy Clause settles it. The police power is real, but it does not let a state override a valid federal law. Concurrent power does not give companies a choice between conflicting laws."
          }
        ]
      }
    },
    {
      id: 'govfed6-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Federalism Vocabulary**`,
      exercise: {
        questions: [
          {
            prompt: "When a valid federal law displaces a conflicting state law, the effect is called ___.",
            answer: "preemption",
            acceptableAnswers: ["preemption", "Preemption", "pre-emption", "preempted", "preempt"],
            hint: "It rests on the Supremacy Clause."
          }
        ]
      }
    },
    {
      id: 'govfed6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: A National Marijuana Law

**Scenario (invented).** Congress passes a law that (1) bans all recreational marijuana sales and (2) withholds 5 percent of highway funds from any state that licenses sellers. Colorado, where sales have been legal under state law for years, sues.

**National power.** Selling marijuana is economic activity, so the ban fits the commerce power. In 2005 the Supreme Court even let Congress ban marijuana grown at home for personal medical use. The highway condition uses the spending power.

**State power.** Colorado's own laws on sales rest on its police power, a reserved power.

**Conflict?** Yes. A shop cannot follow the federal ban and also sell under its state license.

**Who prevails?** The ban wins under the Supremacy Clause, so a state license would not protect a seller from federal prosecution. The funding condition is different. It resembles the National Minimum Drinking Age Act, which the Court upheld in 1987. Colorado may refuse to change its law, but it would lose some money.

**What happens in practice?** Being supreme on paper is not the same as being enforced. The national government has limited numbers of agents, and it cannot simply order state police to do its work. That is why state marijuana markets have grown even though recreational sales remain illegal under federal law.
      `
    },
    {
      id: 'govfed6-grants',
      type: 'text' as const,
      content: `
## Categorical or Block?

The highway money in the example carries a condition. How tightly Congress controls a grant depends on its type. **Categorical grants** pay for a specific purpose under detailed rules, so the national government prefers them. **Block grants** cover a broad area with few rules, so states prefer them.
      `
    },
    {
      id: 'govfed6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Grants**`,
      exercise: {
        questions: [
          {
            prompt: "Governors ask Congress to replace ten narrow health grants with one broad fund that has few rules. They are asking for a ___ grant.",
            answer: "block",
            acceptableAnswers: ["block", "Block", "block grants", "block grant"],
            hint: "It is the type of grant that states prefer."
          }
        ]
      }
    },
    {
      id: 'govfed6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the clause or amendment that answers it.**`,
      exercise: {
        dropdowns: [
          {
            label: "Congress sets safety standards for toys sold across the country. Its power comes from the ___.",
            options: ["Commerce Clause", "Tenth Amendment", "Supremacy Clause", "Establishment Clause"]
          },
          {
            label: "A state writes its own law on burglary. Its power is protected by the ___.",
            options: ["Commerce Clause", "Tenth Amendment", "Supremacy Clause", "Establishment Clause"]
          },
          {
            label: "A state law conflicts with a valid federal law, and the federal law wins. The reason is the ___.",
            options: ["Commerce Clause", "Tenth Amendment", "Supremacy Clause", "Establishment Clause"]
          }
        ],
        correctAnswers: ["Commerce Clause", "Tenth Amendment", "Supremacy Clause"],
        hint1: "The toys are traded among the states.",
        hint2: "Ordinary crime is a reserved matter.",
        hint3: "This clause is in Article VI.",
        explanation: "Selling toys nationwide is interstate commerce. Ordinary crimes such as burglary are left to the states by the Tenth Amendment. The Supremacy Clause decides conflicts in favor of valid federal law. The Establishment Clause is about religion and government, so it does not fit any of these."
      }
    },
    {
      id: 'govfed6-content-3',
      type: 'text' as const,
      content: `
## Which Documents to Cite

Some required documents are far more useful than others when the topic is federalism.

| Document | What it gives you |
|---|---|
| **Federalist No. 39** | The Constitution is "a composition of both" national and federal features, and the states keep their own area of authority |
| **Federalist No. 51** | The two levels of government "will control each other, at the same time that each will be controlled by itself." Divided power is a double protection for rights |
| **Brutus No. 1** | The Anti-Federalist warning that the Necessary and Proper Clause and the Supremacy Clause would let the national government swallow the states |
| **Federalist No. 10** | A large republic controls factions better than a small state can |
| **Articles of Confederation** | What happens when the center is too weak |
| **Constitution and amendments** | The Commerce, Necessary and Proper and Supremacy Clauses, and the Tenth and Fourteenth Amendments |

*Letter from a Birmingham Jail* can also help. King wrote it after being jailed for protesting segregation that was backed by city and state law. It is strong evidence that state and local power can be used to deny rights.
      `
    },
    {
      id: 'govfed6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Choosing a Document** 🎯`,
      exercise: {
        questions: [
          {
            question: "A student's thesis is that the national government has grown into what its first critics feared. Which document is the best evidence, and why?",
            options: [
              "Brutus No. 1, because it warned that two clauses would let the national government absorb the states",
              "Federalist No. 51, because it argued that state governments should be controlled by Congress",
              "Federalist No. 39, because it argued that the new government would be completely national",
              "The Articles of Confederation, because they gave Congress too much power over the states"
            ],
            correctAnswer: 0,
            explanation: "Brutus was an Anti-Federalist who feared the Necessary and Proper and Supremacy Clauses, so the document matches the thesis. Federalist No. 51 says the two levels check each other. Federalist No. 39 says the design is mixed, not completely national. The Articles gave Congress too little power, not too much."
          }
        ]
      }
    },
    {
      id: 'govfed6-content-4',
      type: 'text' as const,
      content: `
## Building an Argument Essay

**Practice prompt:** *Develop an argument about whether the national government has too much power over the states today.*

**Step 1: Take a position and give a reason.** "The national government has too much power over the states, because it uses grant money to control policies the Constitution reserves to them." The word *because* matters. It sets up your line of reasoning.

**Step 2: Use a required document.** Brutus No. 1 fits this thesis. Say what Brutus argued, then connect it: he feared the clauses that now support a large national role.

**Step 3: Add a second piece of evidence.** The drinking age works well. Setting it is a reserved power, yet Congress got every state to choose 21 by holding back highway money.

**Step 4: Explain the link.** Do not stop at the fact. Write the sentence that says why it proves your point: "When a state cannot afford to refuse, its reserved power exists mostly on paper."

**Step 5: Answer the other side.** Name an opposing view, then respond. "Some argue that *Lopez* shows the Court protects the states. But *Lopez* limited only the commerce power, and it did not touch conditions on federal money."
      `
    },
    {
      id: 'govfed6-input-3-check',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Evidence and Reasoning**`,
      exercise: {
        questions: [
          {
            question: "A student writes, \"In 1984 Congress tied highway money to a drinking age of 21.\" What should the next sentence do to earn credit for reasoning?",
            options: [
              "Explain how the condition shows national influence over a reserved power",
              "Add another date, such as the year the Court decided McCulloch v. Maryland",
              "Restate the thesis in new words so that readers remember the position",
              "Describe the highway system and how much money it costs to repair roads"
            ],
            correctAnswer: 0,
            explanation: "Evidence earns reasoning credit only when the writer explains why it supports the thesis. The drinking-age example matters because the drinking age is a reserved power and Congress still shaped it. Extra facts, a repeated thesis or background about roads do not explain the connection."
          }
        ]
      }
    },
    {
      id: 'govfed6-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Required Documents**`,
      exercise: {
        questions: [
          {
            prompt: "Madison describes the Constitution as a mix of national and federal features in Federalist No. ___.",
            answer: "39",
            acceptableAnswers: ["39", "No. 39", "Federalist No. 39", "Federalist 39"],
            hint: "It is one of four documents added to the required list for the May 2027 exam."
          }
        ]
      }
    },
    {
      id: 'govfed6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Federalism Arguments**`,
      exercise: {
        questions: [
          {
            question: "Argument essay prompt: \"Develop an argument about whether federalism protects or undermines individual liberty.\" Which thesis is most defensible?",
            options: [
              "Federalism both protects and undermines liberty, since divided power checks tyranny but has also let states deny rights until federal action intervened",
              "Federalism always protects liberty, since states have never denied individual rights that the national government recognized",
              "Federalism always undermines liberty, since the Bill of Rights has never applied to state governments in any form",
              "Federalism neither protects nor undermines liberty, since the Tenth Amendment removed individual rights questions from both state and national politics entirely"
            ],
            correctAnswer: 0,
            explanation: "A defensible thesis takes a position that evidence can support. Divided power gives citizens two governments that check each other, yet states also used their power to segregate and to deny the vote. The other choices make absolute claims that are easy to disprove: states have denied rights, and the Bill of Rights has been applied to them through the Fourteenth Amendment."
          },
          {
            question: "A classmate argues that federalism protects liberty in some ways and undermines it in others. Which reply is the strongest opposing view?",
            options: [
              "The protective effect now dominates, since incorporation binds states to federal rights while divided power still checks national overreach",
              "The undermining effect now dominates, since incorporation has been reversed and states are again free to ignore the Bill of Rights",
              "Federalism has no effect on liberty, since only elections and not institutional design can protect individual rights",
              "States now protect liberty best, since the Tenth Amendment lets them overrule any Supreme Court decision they believe threatens their residents' freedom"
            ],
            correctAnswer: 0,
            explanation: "A strong reply uses accurate facts to reach a different conclusion. Most of the Bill of Rights now binds the states, so the main danger of state power has been reduced, while the two levels still check each other. The other replies rest on false claims: incorporation has not been reversed, institutional design does matter, and the Tenth Amendment does not let states overrule the Supreme Court."
          }
        ]
      }
    }
  ]
}
