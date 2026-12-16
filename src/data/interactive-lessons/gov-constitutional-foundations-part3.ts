export const govConstitutionalFoundationsPart3Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst3-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 3 of 7: Patterns and Examples**

---

| In this part |
|---|
| Federalist No. 10: factions and the large republic |
| Federalist No. 51 and Brutus No. 1 |
| Federalist No. 39: partly national, partly federal |
| The compromises that made the Constitution possible |

> 🔑 Key idea: These documents disagree about one question. Will a large national republic protect liberty or destroy it? If you can state each author's answer and reason in one sentence, you can use the documents in an argument essay.
      `
    },
    {
      id: 'govconst3-content',
      type: 'text' as const,
      content: `
## Federalist No. 10 (James Madison, 1787)

**The problem.** Madison defines a **faction** as a group of citizens, whether a majority or a minority, "united and actuated by some common impulse of passion, or of interest," that works against the rights of others or the good of the whole community. Today we might think of interest groups, parties or regional blocs.

**Why not just ban factions?** There are two ways to remove them, and Madison rejects both. Taking away liberty would be a cure worse than the disease. Giving everyone the same opinions is impossible, because people have different abilities, beliefs and amounts of property. The causes of faction are "sown in the nature of man."

**So control their effects.** A small faction can be outvoted. The real danger is a majority faction. Madison offers two protections:

1. **A republic, not a pure democracy.** Elected representatives "refine and enlarge the public views" instead of acting on every sudden passion.
2. **A large republic.** "Extend the sphere, and you take in a greater variety of parties and interests; you make it less probable that a majority of the whole will have a common motive to invade the rights of other citizens."

That second point surprised readers, because most people then believed republics had to be small. It is also the basis of **pluralist democracy**, the idea that many groups compete and none wins all the time.
      `
    },
    {
      id: 'govconst3-input',
      type: 'input-boxes' as const,
      content: `**Name the document**`,
      exercise: {
        questions: [
          {
            prompt: 'A student writes: "In a country this big, farmers, bankers, city workers and religious groups all want different things, so no one group can easily take over." Which numbered Federalist Paper is the student using?',
            answer: 'Federalist No. 10',
            acceptableAnswers: ['Federalist No. 10', 'Federalist 10', 'Federalist No 10', 'Federalist Number 10', 'No. 10', '10'],
            hint: 'Madison wrote it about the "mischiefs of faction."'
          }
        ]
      }
    },
    {
      id: 'govconst3-content-2',
      type: 'text' as const,
      content: `
## Federalist No. 51 (James Madison, 1788)

Federalist No. 10 is about groups in society. Federalist No. 51 is about the government itself. Madison's starting point is human nature: "If men were angels, no government would be necessary." Since leaders are not angels, you must "enable the government to control the governed; and in the next place oblige it to control itself."

- **Separate the branches** and give each one the means and the motive to resist the others. "Ambition must be made to counteract ambition."
- **Divide the legislature.** Madison thought the lawmaking branch "necessarily predominates" in a republic, so he split it into two chambers.
- **Divide power between nation and states.** With separate branches and two levels of government, the people get a "double security."

## Brutus No. 1 (1787)

Brutus, probably Robert Yates of New York, thought Madison's large republic was the danger, not the cure.

- **Representation fails.** "In a republic, the manners, sentiments, and interests of the people should be similar." In a vast country, a few distant representatives cannot know or speak for everyone.
- **The states will fade away.** The Necessary and Proper Clause and the Supremacy Clause give Congress nearly unlimited power, and the power to tax will drain the states.
- **Liberty is at risk.** He feared a permanent army and warned that power once given to government is rarely given back.

Brutus favored **participatory** ideas: small republics in which citizens stay close to their government.
      `
    },
    {
      id: 'govconst3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: Brutus No. 1**`,
      exercise: {
        questions: [
          {
            question: 'A modern writer opposes a new federal education law, saying that Washington is too far away to understand local schools and that Congress keeps using vague clauses to take over state duties. How does this argument relate to Brutus No. 1?',
            options: [
              'It echoes Brutus, who said a distant government could not represent the people and would absorb the states',
              'It contradicts Brutus, who said a large republic would protect liberty better than the states could',
              'It echoes Brutus, who said a stronger national government was needed to tax and regulate commerce',
              'It contradicts Brutus, who said Congress should set national standards for all of the states'
            ],
            correctAnswer: 0,
            explanation: 'Both writers make the same two points: a distant government cannot represent local people, and broad clauses let Congress take over state powers. Praise for large republics and for national taxing and commerce powers came from the Federalists. Brutus did not call for national standards.'
          }
        ]
      }
    },
    {
      id: 'govconst3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each idea to the document it comes from.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Many competing interests keep a majority faction from forming: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1', 'Declaration of Independence']
          },
          {
            label: 'Each branch needs the means and the motive to resist the others: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1', 'Declaration of Independence']
          },
          {
            label: 'Representatives of a vast country cannot know or share the views of its people: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1', 'Declaration of Independence']
          }
        ],
        correctAnswers: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1'],
        hint1: 'This document is about factions in society.',
        hint2: 'This document includes "Ambition must be made to counteract ambition."',
        hint3: 'This is the required Anti-Federalist document.',
        explanation: 'Federalist No. 10 relies on the size of the republic, Federalist No. 51 relies on the structure of government, and Brutus No. 1 rejects the large republic altogether. The Declaration of Independence states ideals and grievances rather than a plan of government.'
      }
    },
    {
      id: 'govconst3-fed39',
      type: 'text' as const,
      content: `
## Federalist No. 39 (James Madison, 1788)

Critics said the Constitution would merge the states into one consolidated nation. Madison answered that the plan was "neither a national nor a federal Constitution, but a composition of both."

| Feature | National or federal? |
|---|---|
| House of Representatives | **National:** members represent the people directly |
| Senate (as first designed) | **Federal:** states have equal votes |
| Scope of power | **Federal:** the national government has only listed powers, and the states keep the rest |
| Operation of power | **National:** federal law acts directly on individuals, not only on state governments |

This document was added to the required list for the May 2027 exam. Use it for questions about **federalism**: dividing power this way limits how much any one part of government can control, and it gives citizens more than one level of government to turn to.
      `
    },
    {
      id: 'govconst3-check-fed39',
      type: 'multiple-choice' as const,
      content: `**Quick check: Federalist No. 39**`,
      exercise: {
        questions: [
          {
            question: 'Which feature of the Constitution would Madison use as evidence that the new government was partly federal, meaning based on the states, and not completely national?',
            options: [
              'Each state has the same number of votes in the Senate, whatever its population',
              'Members of the House are elected by the people in districts of equal population',
              'Federal laws apply directly to individual citizens as well as to states',
              'The President commands the armed forces of the whole nation'
            ],
            correctAnswer: 0,
            explanation: 'Equal votes for each state treat the states as political units, which is the federal side of the mixture. House districts represent people directly, and laws that act directly on individuals are the national side. Command of the armed forces belongs to one national officer.'
          }
        ]
      }
    },
    {
      id: 'govconst3-content-3',
      type: 'text' as const,
      content: `
## The Compromises

| Compromise | The dispute | The deal |
|---|---|---|
| **Great (Connecticut) Compromise** | Large states wanted seats based on population (Virginia Plan). Small states wanted equal votes (New Jersey Plan) | Two chambers: a House based on population and a Senate with two members per state |
| **Electoral College** | Should Congress or the voters choose the President? | Electors from each state, equal to its number of representatives plus senators |
| **Three-Fifths Compromise** | Should enslaved people count when House seats and direct taxes are divided among the states? | Five enslaved people would count as three. This gave slaveholding states extra seats in the House, while enslaved people had no rights |
| **Slave trade** | Should Congress be able to end the importation of enslaved people? | Not before 1808. Congress banned it starting that year |
| **Bill of Rights** | Should rights be written down? | Amendments promised after ratification |

The 13th Amendment (1865) ended slavery, and the 14th Amendment (1868) required counting "the whole number of persons in each State," which replaced the three-fifths formula.

The compromises settled enough to win ratification. They also left arguments open that continue today, such as how much power the national government should have over schools or surveillance.

> 🔑 Key takeaway: Federalist No. 10 trusts a large republic, Federalist No. 51 trusts divided power, Federalist No. 39 describes a mix of national and state power, and Brutus No. 1 distrusts all of it. The final Constitution is a political bargain among people who disagreed.
      `
    },
    {
      id: 'govconst3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: the Three-Fifths Compromise**`,
      exercise: {
        questions: [
          {
            question: 'How did the Three-Fifths Compromise affect political power in the new government?',
            options: [
              'It gave slaveholding states more House seats and electoral votes than their free populations would have earned',
              'It gave free states more House seats and electoral votes, since enslaved people were left out of the count',
              'It gave enslaved people partial voting rights in elections for the House and for presidential electors',
              'It gave every state equal power in the House, whatever the size of its enslaved population'
            ],
            correctAnswer: 0,
            explanation: 'Counting three-fifths of the enslaved population raised the population totals of slaveholding states, which gave them extra House seats. Since electoral votes depend partly on House seats, they gained there too. Enslaved people could not vote and gained nothing from the rule.'
          }
        ]
      }
    },
    {
      id: 'govconst3-input-2',
      type: 'input-boxes' as const,
      content: `**Name the compromise and the document**`,
      exercise: {
        questions: [
          {
            prompt: 'Wyoming and California have very different numbers of House members but the same number of senators. Which Convention compromise produced this arrangement?',
            answer: 'Connecticut Compromise',
            acceptableAnswers: ['Connecticut Compromise', 'Great Compromise', 'Connecticut/Great Compromise'],
            hint: 'It blended the Virginia Plan and the New Jersey Plan.'
          },
          {
            prompt: 'A state court strikes down a governor\'s order while Congress investigates the same governor\'s use of federal money. Madison called this kind of protection, from separate branches and two levels of government, a "double security." In which numbered Federalist Paper?',
            answer: 'Federalist No. 51',
            acceptableAnswers: ['Federalist No. 51', 'Federalist 51', 'Federalist No 51', 'Federalist Number 51', 'No. 51', '51'],
            hint: 'The same essay says, "If men were angels, no government would be necessary."'
          }
        ]
      }
    },
    {
      id: 'govconst3-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: building an argument**`,
      exercise: {
        questions: [
          {
            question: 'AP argument essay prompt: "Develop an argument that explains whether the U.S. constitutional design successfully protects against majority tyranny." Which response best uses required foundational documents as evidence?',
            options: [
              'Federalist No. 10 and No. 51 explain how size and separated powers check majorities, as when the Court decided Brown v. Board',
              'Brutus No. 1 shows that the design fails, since Brutus praised the Bill of Rights as the main check on majorities',
              'The Declaration of Independence proves that the design works, since it set up the separate branches and the federal courts',
              'Federalist No. 10 shows that the design fails, since Madison argued that a large republic would let one majority faction rule the nation'
            ],
            correctAnswer: 0,
            explanation: 'This response uses two required documents accurately and adds a specific example. In Brown v. Board the Court, a separate branch, protected a minority when elected majorities in many states would not. Brutus No. 1 was written before the Bill of Rights existed, the Declaration did not create the branches or courts, and Madison argued that a large republic makes a single ruling faction less likely.'
          },
          {
            question: 'Which claim best evaluates how the debate between Federalists and Anti-Federalists has turned out?',
            options: [
              "Each side was right in part, since a stronger union enabled national growth yet federal power did expand at the states' expense as Brutus predicted",
              'The Federalists were fully vindicated, since federal power has remained confined to the enumerated powers just as Madison promised',
              'The Anti-Federalists were fully vindicated, since the Constitution failed and had to be replaced by a new national charter in 1868',
              'Neither side was vindicated, since the Bill of Rights settled their dispute by restoring most powers to the states and ending the debate over federal authority'
            ],
            correctAnswer: 0,
            explanation: 'Federal power did grow, as Brutus predicted, through broad readings of the Commerce Clause and the Necessary and Proper Clause. The stronger union also made national defense and a national economy possible, as the Federalists promised. Federal power has not stayed confined to a narrow reading of the enumerated powers, the Constitution was never replaced, and the Bill of Rights did not end the debate.'
          }
        ]
      }
    }
  ]
}
