export const englangClaimsEvidenceReadingPart4Data = {
  topicSlug: 'englang-claims-evidence-reading',
  sections: [
    {
      id: 'englangc4-intro',
      type: 'text' as const,
      content: `
# 📖 Claims and Evidence in Reading

**Part 4 of 7 — Reading Qualification: Roosevelt's "The Man with the Muck-Rake," 1906**

---

| Section |
|---------|
| 📖 The Situation: A President and the Press |
| Passage 1: The Image and Its Limits |
| Passage 2: Praise With Conditions |
| How the Exam Tests Qualification |

> 🔑 **Key Concept:** Skill 3.C asks you to explain how claims are **qualified** through modifiers, counterarguments and alternative perspectives. In reading, qualification is where careless readers lose points. A writer who says "X is good, **but only if**..." holds a different position from a writer who says "X is good" or "X is bad," and the exam's answer choices are built to test whether you noticed the difference.
`
    },
    {
      id: 'englangc4-situation',
      type: 'text' as const,
      content: `
## 📖 The Situation: A President and the Press

| Component | Details |
|---|---|
| **Writer** | President Theodore Roosevelt, a reformer whose administration had brought antitrust suits against powerful corporations |
| **Occasion** | A speech on April 14, 1906, in Washington, at the laying of the cornerstone of a new office building for the House of Representatives |
| **Exigence** | Magazines were publishing investigative exposés of corruption in business and politics; one series that spring, "The Treason of the Senate," attacked senators of Roosevelt's own party in sweeping terms |
| **Audience** | Members of Congress and officials at the ceremony, and the newspaper and magazine readers who would read the speech in print |
| **Purpose** | To support honest exposure of wrongdoing while rebuking writers who attacked indiscriminately or untruthfully |

The speech gave the language a word: investigative journalists have been called **muckrakers** ever since. Many people now use the word as praise. Roosevelt's use of the image was more complicated, and the complication lives in his qualifications.

### A Quick Reminder of the Tools

The Claims and Evidence topic introduced the three ways to qualify: **modifiers** (often, usually, only), **counterarguments** that a writer concedes, rebuts or refutes, and **alternative perspectives**. Here we practice reading them in a long, carefully balanced argument.
`
    },
    {
      id: 'englangc4-situation-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student summarizes the speech as "Roosevelt attacks the muckrakers." Based on the rhetorical situation, the best correction is that Roosevelt`,
            options: [
              `praised the investigative writers without reservation, as the word's modern use implies`,
              `defended the senators of his own party against all criticism printed by the magazines`,
              `backed honest exposure of wrongdoing while rebuking only sweeping or untrue attacks`,
              `spoke only to members of Congress, so the press and its readers were not his concern`
            ],
            correctAnswer: 2,
            explanation: `The situation table gives his purpose as supporting honest exposure while rebuking writers who attacked indiscriminately or untruthfully, a qualified position. Unreserved praise is the modern sense of "muckraker," which the lesson says is not what Roosevelt meant.`
          }
        ]
      }
    },
    {
      id: 'englangc4-passage1',
      type: 'text' as const,
      content: `
## Passage 1: The Image and Its Limits

Roosevelt begins with an allusion to John Bunyan's *The Pilgrim's Progress* (1678).

> In Bunyan's Pilgrim's Progress you may recall the description of the Man with the Muck-rake, the man who could look no way but downward, with the muck-rake in his hand; who was offered a celestial crown for his muck-rake, but who would neither look up nor regard the crown he was offered, but continued to rake to himself the filth of the floor.

Then he defines whom the image fits, and whom it does not.

> Now, it is very necessary that we should not flinch from seeing what is vile and debasing. There is filth on the floor, and it must be scraped up with the muck-rake; and there are times and places where this service is the most needed of all the services that can be performed. But the man who never does anything else, who never thinks or speaks or writes, save of his feats with the muck-rake, speedily becomes, not a help to society, not an incitement to good, but one of the most potent forces for evil.
>
> — Theodore Roosevelt, "The Man with the Muck-Rake," April 14, 1906
`
    },
    {
      id: 'englangc4-passage1-2',
      type: 'text' as const,
      content: `
### Taking the Qualification Apart

| Words | Kind of qualification | Effect on the claim |
|---|---|---|
| "it is very necessary that we should not flinch" | **Concession** to the reformers' view | Roosevelt grants that exposure is needed before he criticizes anyone |
| "there are times and places where this service is the most needed" | **Concession** at full strength | He calls raking the muck, at the right moment, the most needed service of all |
| "But the man who never does anything else" | **Scope limit** | The criticism falls only on writers who do nothing but expose |
| "speedily becomes, not a help... but one of the most potent forces for evil" | **Claim**, stated through contrast | The danger is not exposure itself but exposure as a person's only work |

Read only the Bunyan image and you might conclude that Roosevelt despises the muckraker. Read the qualification and the position changes: the muck-rake is a necessary tool, and the failure is in the man who will use nothing else and "look no way but downward."
`
    },
    {
      id: 'englangc4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In Passage 1, the phrase "the man who never does anything else" primarily serves to',
            options: [
              'limit the criticism to writers who do nothing but expose',
              'extend the criticism to every writer who has exposed wrongdoing',
              'concede that exposing wrongdoing is never harmful to society',
              'introduce an anecdote about one particular magazine journalist'
            ],
            correctAnswer: 0,
            explanation: 'The phrase narrows the target from everyone who uses the muck-rake to those who use nothing else. It limits rather than widens the criticism, it does not claim exposure is never harmful, and no particular journalist is named.'
          },
          {
            question: 'Roosevelt\'s statement that raking the muck can be "the most needed of all the services that can be performed" is best described as',
            options: [
              'a thesis',
              'a concession',
              'an allusion',
              'a statistic'
            ],
            correctAnswer: 1,
            explanation: 'Roosevelt grants the reformers\' strongest point before turning with "But" to his criticism. The statement is not his overall position, it does not refer to an outside text the way the Bunyan image does, and it contains no data.'
          }
        ]
      }
    },
    {
      id: 'englangc4-passage2',
      type: 'text' as const,
      content: `
## Passage 2: Praise With Conditions

> There are, in the body politic, economic and social, many and grave evils, and there is urgent necessity for the sternest war upon them. There should be relentless exposure of and attack upon every evil man, whether politician or business man, every evil practice, whether in politics, in business, or in social life. I hail as a benefactor every writer or speaker, every man who, on the platform, or in book, magazine, or newspaper, with merciless severity makes such attack, provided always that he in his turn remembers that the attack is of use only if it is absolutely truthful.

Near the end of the speech, Roosevelt returns to the image.

> The men with the muck-rakes are often indispensable to the well-being of society; but only if they know when to stop raking the muck, and to look upward to the celestial crown above them, to the crown of worthy endeavor.

### Three Layers of Qualification

| Device | Example | What it limits |
|---|---|---|
| **Condition** | "provided always that... the attack is of use only if it is absolutely truthful" | The praise applies only to truthful attack |
| **Degree** | "often indispensable" | The muckrakers are frequently, not always, essential |
| **Condition** | "but only if they know when to stop" | Their value depends on restraint and on seeing the good as well as the bad |
`
    },
    {
      id: 'englangc4-passage2-2',
      type: 'text' as const,
      content: `
### Reading the Strength of the Position

Notice how strong the praise is before the condition arrives: "urgent necessity," "sternest war," "relentless exposure," "merciless severity," "benefactor." Roosevelt goes out of his way to sound like an ally of reform. That is strategic. A president criticizing the press could easily be heard as defending the corrupt senators the articles attacked. By making his support for exposure emphatic, he makes the conditions, **truthfulness** and **proportion**, sound like the demands of a friend rather than the excuses of a target.

So the thesis is neither "muckrakers are dangerous" nor "muckrakers are heroes." It is closer to this: **exposure of wrongdoing is essential, but only when it is truthful and when it does not blind the writer and the public to what is good.**

> 🔑 **AP Connection:** When a writer piles up emphatic language and then adds "provided" or "only if," the condition usually carries the point the writer most needs the audience to hear. Questions about the writer's attitude reward answers that capture both halves, such as "conditional support" or "qualified approval."
`
    },
    {
      id: 'englangc4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Qualification** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: '"provided always that he in his turn remembers that the attack is of use only if it is absolutely truthful" sets a ___',
            options: ['condition', 'concession', 'comparison', 'definition']
          },
          {
            label: 'The word "often" in "often indispensable" qualifies the claim by ___',
            options: ['degree', 'condition', 'contrast', 'example']
          },
          {
            label: 'Roosevelt\'s overall attitude toward the muckrakers is best described as ___',
            options: ['conditional support', 'complete approval', 'open contempt', 'detached neutrality']
          }
        ],
        correctAnswers: ['condition', 'degree', 'conditional support'],
        hint1: 'The praise holds only when something else is true.',
        hint2: 'The word limits how frequently the claim holds.',
        hint3: 'He praises them strongly but attaches requirements.',
        explanation: 'The "provided" clause sets a condition, "often" limits the claim by degree, and the speech as a whole offers support with conditions attached.'
      }
    },
    {
      id: 'englangc4-exam',
      type: 'text' as const,
      content: `
## How the Exam Tests Qualification

### Common Stems

| Stem | What it is really asking |
|---|---|
| "The writer qualifies the claim in sentence X by..." | Find the limiting words: a condition, a scope limit or a degree modifier |
| "The phrase 'provided always...' primarily serves to..." | Explain what the condition excludes |
| "The writer's attitude toward X is best described as..." | Match the strength of the answer to the writer's actual position |
| "Which choice best describes the function of the 'But' clause?" | Identify the turn from concession to claim |

### Strength Ladder

Answer choices on attitude questions often form a ladder. Place the writer on it before you look at the options.

| Strength | Typical wording | Roosevelt? |
|---|---|---|
| Total rejection | "condemns," "dismisses" | No: he calls exposure necessary |
| Qualified criticism | "warns against excess in" | Close, but it omits his praise |
| **Qualified approval** | "supports, with conditions" | **Yes** |
| Unqualified praise | "celebrates," "champions without reservation" | No: the conditions are explicit |

### A Second Writer, a Second Pattern

Eisenhower's Farewell Address (Part 2) ends with a qualification built on the word **only**:

> Only an alert and knowledgeable citizenry can compel the proper meshing of the huge industrial and military machinery of defense with our peaceful methods and goals, so that security and liberty may prosper together.

"Only" turns a general hope into a requirement. Security and liberty **can** coexist, but the condition is citizens who pay attention. Roosevelt and Eisenhower both support something powerful, the press and the military, and both attach the condition that keeps it from doing harm.

> 🔑 **AP Connection:** In your own rhetorical analysis essay, a precise verb shows that you read the qualification: "Roosevelt **endorses** exposure **while insisting** that it be truthful" is more accurate, and earns more credit for understanding, than "Roosevelt criticizes muckrakers."
`
    },
    {
      id: 'englangc4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The series "urgent necessity," "sternest war," "relentless exposure" and "merciless severity" in Passage 2 primarily serves to',
            options: [
              'establish Roosevelt as an ally of reform before he states his conditions',
              'show that Roosevelt intends to lead the investigations himself',
              'mock the exaggerated language of the magazines he is criticizing',
              'list the specific abuses that the magazines had already exposed'
            ],
            correctAnswer: 0,
            explanation: 'The emphatic language signals strong support for exposure, so the conditions that follow sound like a friend\'s demands rather than a target\'s defense. Roosevelt does not claim to lead investigations, the words are not ironic, and they name no specific abuses.'
          },
          {
            question: 'Which statement best captures Roosevelt\'s position as qualified in both passages?',
            options: [
              'Writers who expose corruption do more harm than good.',
              'Exposure of wrongdoing should be left to elected officials.',
              'Exposure is vital if it is truthful and sees the good as well.',
              'Every attack on corruption benefits society, whatever its accuracy.'
            ],
            correctAnswer: 2,
            explanation: 'Roosevelt calls exposure necessary and hails its practitioners, but only when the attack is truthful and the writer can "look upward." The other choices drop either his praise, his conditions, or both, and he never assigns exposure to officials.'
          },
          {
            question: 'In the sentence "The men with the muck-rakes are often indispensable to the well-being of society; but only if they know when to stop raking the muck," the semicolon and "but only if" mark a shift from',
            options: [
              'evidence to anecdote',
              'praise to a condition',
              'narrative to allusion',
              'a claim to a statistic'
            ],
            correctAnswer: 1,
            explanation: 'The first clause praises the muckrakers, and "but only if" limits that praise to those who exercise restraint. Neither clause is anecdote, narrative or data.'
          }
        ]
      }
    }
  ]
};
