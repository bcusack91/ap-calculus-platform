export const govJudiciaryPart7Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic7-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 7 of 7: AP Review**

---

| Section |
|---|
| The Court in six ideas |
| Checks in both directions |
| Two documents that disagree |
| Free-response strategy |

> 🔑 Key idea: The big question of this unit is whether nine unelected people have the right amount of power. Hamilton and Brutus disagreed about that before the Court even existed.
      `
    },
    {
      id: 'govjudic7-content',
      type: 'text' as const,
      content: `
## The Court in Six Ideas

1. **Judicial review.** Courts can strike down laws and executive actions that violate the Constitution. *Marbury v. Madison* (1803) established this power.
2. **Life tenure.** Judges serve during "good Behaviour," so they can make unpopular decisions.
3. **Stare decisis.** Courts usually follow precedent. *Brown* and *Dobbs* show that they sometimes do not.
4. **Appointments.** Presidents choose and the Senate confirms. New justices can change how the Court sees old cases.
5. **Activism and restraint.** These are two views of how freely courts should overturn laws and precedent. Either one can serve liberals or conservatives.
6. **Limited power.** Courts cannot enforce their own rulings.

**How cases arrive.** Most come through a petition for a **writ of certiorari**, which takes four votes to grant. A few, such as lawsuits between states, begin in the Supreme Court under its **original jurisdiction**.

**Choosing lower-court judges.** For district court seats, presidents usually consult the senators from the state where the judge will serve. If a home-state senator objects, the nomination may stall. This custom is called **senatorial courtesy**.
      `
    },
    {
      id: 'govjudic7-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Key Ideas**`,
      exercise: {
        questions: [
          {
            prompt: "A president checks with a state's two senators before naming a district judge there. This custom is called senatorial ___.",
            answer: "courtesy",
            acceptableAnswers: ["courtesy", "Courtesy", "senatorial courtesy"],
            hint: "It is another word for politeness."
          }
        ]
      }
    },
    {
      id: 'govjudic7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the idea.**`,
      exercise: {
        dropdowns: [
          {
            label: "A justice with no reelection to worry about votes for an unpopular result: ___.",
            options: ["life tenure", "stare decisis", "judicial review", "original jurisdiction"]
          },
          {
            label: "A judge follows a 40-year-old ruling because the facts are similar: ___.",
            options: ["life tenure", "stare decisis", "judicial review", "original jurisdiction"]
          },
          {
            label: "The Court declares part of an act of Congress unconstitutional: ___.",
            options: ["life tenure", "stare decisis", "judicial review", "original jurisdiction"]
          }
        ],
        correctAnswers: ["life tenure", "stare decisis", "judicial review"],
        hint1: "The judge cannot be voted out.",
        hint2: "The judge is respecting precedent.",
        hint3: "This power was established in 1803.",
        explanation: "Life tenure protects independence. Stare decisis means following precedent. Judicial review is the power to strike down acts that violate the Constitution. Original jurisdiction is about where a case starts, and none of the situations describes that."
      }
    },
    {
      id: 'govjudic7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Defending the Court**`,
      exercise: {
        questions: [
          {
            question: "An essay argues that the modern Supreme Court has been good for democracy. Which evidence supports this best?",
            options: [
              "Brown and Gideon protected people whom elected majorities had ignored, as Hamilton hoped independent judges would",
              "Plessy and Dred Scott followed the wishes of many voters, as Hamilton hoped independent judges would",
              "The Court has avoided every controversial issue, which leaves all questions about rights to Congress",
              "Justices are elected to fixed terms, which keeps their decisions close to public opinion"
            ],
            correctAnswer: 0,
            explanation: "Hamilton defended independent judges because they could protect individuals from a majority. Brown helped Black students, and Gideon helped poor defendants. Plessy and Dred Scott are examples of the Court failing to protect people. The Court often decides controversial cases, and justices are not elected."
          }
        ]
      }
    },
    {
      id: 'govjudic7-content-2',
      type: 'text' as const,
      content: `
## Checks in Both Directions

**The Court checks others.** It strikes down laws, as in *Lopez*, and executive actions, as in *United States v. Nixon*.

**Others check the Court** in five ways:

| Check | Example |
|---|---|
| Congress passes a law that changes the effect of a decision | Congress rewrote a pay discrimination law in 2009 after a 2007 ruling |
| The Constitution is amended | The Sixteenth Amendment allowed an income tax after the Court had struck one down |
| New justices are appointed and confirmed | Three appointments from 2017 to 2020 led to *Dobbs* |
| Presidents or states delay the **implementation** of a ruling, meaning they are slow to carry it out | Southern states resisted *Brown* for years |
| Congress removes jurisdiction | The Exceptions Clause of Article III allows it |
      `
    },
    {
      id: 'govjudic7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Checks**`,
      exercise: {
        questions: [
          {
            prompt: "States resisted school desegregation for years after Brown. They were delaying ___ of the Court's decision.",
            answer: "implementation",
            acceptableAnswers: ["implementation", "Implementation", "enforcement", "implementing"],
            hint: "It means putting something into effect."
          },
          {
            prompt: "The Court rules that the Constitution forbids a federal tax. To reverse the ruling, supporters of the tax would need a constitutional ___.",
            answer: "amendment",
            acceptableAnswers: ["amendment", "Amendment"],
            hint: "This is how the country got a national income tax in 1913."
          }
        ]
      }
    },
    {
      id: 'govjudic7-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each thesis to the best required case.**`,
      exercise: {
        dropdowns: [
          {
            label: "\"Courts can stop Congress when it goes beyond its powers over commerce.\": ___.",
            options: ["United States v. Lopez", "Brown v. Board of Education", "Gideon v. Wainwright", "McCulloch v. Maryland"]
          },
          {
            label: "\"Congress has powers that the Constitution does not list by name.\": ___.",
            options: ["United States v. Lopez", "Brown v. Board of Education", "Gideon v. Wainwright", "McCulloch v. Maryland"]
          },
          {
            label: "\"Independent judges can protect a minority from the majority.\": ___.",
            options: ["United States v. Lopez", "Brown v. Board of Education", "Gideon v. Wainwright", "McCulloch v. Maryland"]
          }
        ],
        correctAnswers: ["United States v. Lopez", "McCulloch v. Maryland", "Brown v. Board of Education"],
        hint1: "The case struck down a federal law on guns near schools.",
        hint2: "The case was about a national bank.",
        hint3: "The case was about segregated schools.",
        explanation: "Lopez limited the commerce power. McCulloch approved implied powers. Brown protected Black students against segregation laws that elected officials had passed. Gideon is about the right to a lawyer."
      }
    },
    {
      id: 'govjudic7-content-3',
      type: 'text' as const,
      content: `
## Two Documents That Disagree

| | Federalist No. 78 (Hamilton) | Brutus No. 1 (an Anti-Federalist) |
|---|---|---|
| **View of federal courts** | The "least dangerous" branch, with "merely judgment" | They will "swallow up" the powers of the state courts |
| **Main worry** | Judges who are weak and depend on politics | A distant national government that absorbs the states |
| **Use it to argue** | Judges need independence | National power, including judicial power, needs limits |

When modern critics say that unelected justices have too much power, they sound like Brutus. When defenders say that only independent judges will stand up to a majority, they sound like Hamilton.
      `
    },
    {
      id: 'govjudic7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Hamilton and Brutus** 🎯`,
      exercise: {
        questions: [
          {
            question: "A columnist writes, \"Nine judges whom nobody elected are taking over decisions that belong to our state.\" Which document does this echo, and what would the other author reply?",
            options: [
              "Brutus No. 1; Hamilton would reply that courts have only judgment, not force or will",
              "Federalist No. 78; Brutus would reply that courts need more independence from voters",
              "Brutus No. 1; Hamilton would reply that judges should be elected by the people in each state",
              "Federalist No. 78; Brutus would reply that a large republic is the best cure for faction"
            ],
            correctAnswer: 0,
            explanation: "Brutus feared that the federal courts would absorb the power of state courts. Hamilton answered fears like these by calling the judiciary the least dangerous branch, since it depends on others to act on its decisions. Hamilton opposed electing judges, and the argument about a large republic and faction is Madison's in Federalist No. 10."
          }
        ]
      }
    },
    {
      id: 'govjudic7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Two Required Cases** 🎯`,
      exercise: {
        questions: [
          {
            question: "How did *Marbury v. Madison* and *McCulloch v. Maryland* strengthen the national government in different ways?",
            options: [
              "Marbury gave courts power over acts of Congress, and McCulloch protected national power from the states",
              "Marbury protected national power from the states, and McCulloch gave courts power over acts of Congress",
              "Marbury let states ignore federal laws, and McCulloch let states tax federal institutions",
              "Marbury set the number of justices, and McCulloch set the rules for choosing cases"
            ],
            correctAnswer: 0,
            explanation: "Marbury is about the branches: courts can strike down laws made by Congress. McCulloch is about the levels of government: Congress has implied powers, and states may not tax a national bank. Congress sets the number of justices by law, and neither case gave states power over federal laws."
          }
        ]
      }
    },
    {
      id: 'govjudic7-content-4',
      type: 'text' as const,
      content: `
## Free-Response Strategy

**Practice prompt (concept application).** *In 2015 the Supreme Court ruled that states must allow same-sex couples to marry. A county clerk in Kentucky refused to issue the licenses, saying that the ruling conflicted with her religious beliefs. A federal judge ordered her to issue them and briefly jailed her when she refused.*

*(A) Describe the limit on judicial power shown by the clerk's action. (B) Explain how the judge's response relates to that limit. (C) Explain one way that people who disagreed with the 2015 ruling could try to change it.*

**(A)** Courts depend on other officials to carry out their rulings. The clerk showed this by refusing to act.

**(B)** The judge used a court order and jail to push a state official to comply, which shows that courts have some tools. But those tools worked because federal marshals carried out the order.

**(C)** Opponents could work for a constitutional amendment, since the ruling was based on the Constitution. They could also support presidents and senators who would appoint justices with a different view.

Each answer names a concept *and* uses a detail from the scenario.
      `
    },
    {
      id: 'govjudic7-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Criticizing the Court**`,
      exercise: {
        questions: [
          {
            question: "An essay argues that the Supreme Court has too much power. Which evidence supports this best?",
            options: [
              "Justices are unelected and serve for life, yet they can overturn laws passed by the people's representatives",
              "Justices are elected every six years, so their rulings follow the interests of campaign donors",
              "Justices can order the Army to enforce a decision whenever a governor refuses to obey it",
              "Justices can write new laws for Congress when the House and Senate fail to agree on a bill"
            ],
            correctAnswer: 0,
            explanation: "The critics' strongest point joins two true facts: no one elects the justices, and they can strike down laws made by elected officials. Justices do not face elections, do not command the Army and do not write statutes. A complete essay would answer that other branches still check the Court through appointments, amendments and jurisdiction."
          }
        ]
      }
    }
  ]
}
