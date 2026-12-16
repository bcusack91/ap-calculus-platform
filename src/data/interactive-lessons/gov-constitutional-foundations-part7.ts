export const govConstitutionalFoundationsPart7Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst7-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 7 of 7: AP Review**

---

| In this part |
|---|
| The story of Unit 1 in order |
| The 14 required cases |
| Key terms |
| A sample argument essay |

> 🔑 Key idea: Unit 1 is 15 to 22 percent of the multiple-choice section, and its documents can appear in any argument essay. Review it as a chain of causes: weak Articles led to a stronger Constitution, which led to a demand for rights, which led to centuries of argument about national power.
      `
    },
    {
      id: 'govconst7-content',
      type: 'text' as const,
      content: `
## The Story of Unit 1

| Years | What happened | What it led to |
|---|---|---|
| 1776 | Declaration of Independence | The ideals: natural rights and consent |
| 1781 to 1787 | Articles of Confederation, then Shays' Rebellion | Proof that the national government was too weak |
| 1787 to 1788 | Constitution written, debated and ratified | The Great Compromise, the Electoral College, *Federalist* and *Brutus* |
| 1789 | The new government begins | Washington becomes the first president |
| 1791 | Bill of Rights ratified | The promise to Anti-Federalists kept |
| 1803 | *Marbury v. Madison* | Judicial review |
| 1819 | *McCulloch v. Maryland* | Implied powers and federal supremacy |
| 1863 | Emancipation Proclamation and Gettysburg Address | Freedom in the rebelling states, and a new emphasis on equality |
| 1865, 1868, 1870 | 13th, 14th and 15th Amendments, in that order | Limits on what *states* may do |
| 1925 onward | Selective incorporation | Most of the Bill of Rights applied to the states |
| 1995 | *United States v. Lopez* | A limit on the Commerce Clause |

The AP exam rarely asks for an exact date. It asks what caused something or what followed from it. Use the dates to keep the order straight.
      `
    },
    {
      id: 'govconst7-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "The Constitution was written in 1787 and ratified in 1788. It replaced an earlier plan of government that gave Congress no power to tax. Name that earlier plan.",
            answer: "Articles of Confederation",
            acceptableAnswers: ["Articles of Confederation", "the Articles of Confederation", "Articles", "the Articles"],
            hint: "The second half of its name means a loose union of states."
          },
          {
            prompt: "Selective incorporation depends on an amendment ratified in 1868. It says, \"No State shall ... deprive any person of life, liberty, or property, without due process of law.\" Which amendment is it? (number)",
            answer: "14th",
            acceptableAnswers: ["14th", "14", "fourteenth", "Fourteenth", "14th Amendment", "Fourteenth Amendment", "the 14th Amendment"],
            hint: "It is the second of the three Reconstruction Amendments."
          }
        ]
      }
    },
    {
      id: 'govconst7-content-2',
      type: 'text' as const,
      content: `
## The 14 Required Cases

You must know the facts, holding and reasoning of these cases. Grouping them helps.

**Power of the national government**

| Case | What the Court decided |
|---|---|
| *Marbury v. Madison* (1803) | Courts may strike down unconstitutional laws |
| *McCulloch v. Maryland* (1819) | Congress has implied powers, and states may not tax federal institutions |
| *United States v. Lopez* (1995) | Congress went too far under the Commerce Clause when it banned guns near schools |

**First Amendment**

| Case | What the Court decided |
|---|---|
| *Schenck v. United States* (1919) | Speech that creates a "clear and present danger" may be limited |
| *Engel v. Vitale* (1962) | Public schools may not sponsor prayer |
| *Tinker v. Des Moines* (1969) | Students' armbands were protected speech |
| *New York Times v. United States* (1971) | Heavy presumption against stopping publication in advance |
| *Wisconsin v. Yoder* (1972) | Amish families could not be forced to send children to school past eighth grade |
| *Citizens United v. FEC* (2010) | Independent political spending by corporations and unions is protected speech |

**The 14th Amendment and the states**

| Case | What the Court decided |
|---|---|
| *Brown v. Board of Education* (1954) | Segregated public schools violate equal protection |
| *Baker v. Carr* (1962) | Federal courts may hear challenges to unequal legislative districts |
| *Gideon v. Wainwright* (1963) | States must provide lawyers to felony defendants who cannot afford one |
| *Shaw v. Reno* (1993) | Districts that can be explained only by race can be challenged under equal protection |
| *McDonald v. Chicago* (2010) | The 2nd Amendment applies to the states |

*Griswold*, *Roe* and *Dobbs*, the privacy cases, are named in the course but are not on the required list.
      `
    },
    {
      id: 'govconst7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: the 14th Amendment in the required cases**`,
      exercise: {
        questions: [
          {
            question: 'Which statement correctly sorts required cases by the part of the 14th Amendment they rely on?',
            options: [
              'Its Equal Protection Clause underlies Brown v. Board and Shaw v. Reno, and its Due Process Clause carries Gideon v. Wainwright and McDonald v. Chicago',
              'Its Equal Protection Clause underlies Gideon v. Wainwright and McDonald v. Chicago, and its Due Process Clause carries Brown v. Board and Shaw v. Reno',
              'Its Equal Protection Clause underlies Marbury v. Madison and McCulloch v. Maryland, and its Due Process Clause carries Schenck',
              'Its Citizenship Clause underlies Engel v. Vitale and Wisconsin v. Yoder, which apply the 14th Amendment directly to religious practice in public life and in schools'
            ],
            correctAnswer: 0,
            explanation: 'Equal protection asks whether a state treats groups of people unequally, which fits school segregation in Brown and race-based districts in Shaw. Due process is the route for applying the Bill of Rights to the states, which fits the right to a lawyer in Gideon and the right to bear arms in McDonald. Marbury and McCulloch were decided long before the 14th Amendment existed.'
          }
        ]
      }
    },
    {
      id: 'govconst7-input-2',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "In 1803 John Marshall's Court struck down part of an act of Congress for the first time. What power of the courts did this case establish? (two words)",
            answer: "judicial review",
            acceptableAnswers: ["judicial review", "Judicial Review"],
            hint: "The Constitution does not mention it, but Federalist No. 78 argues for it."
          }
        ]
      }
    },
    {
      id: 'govconst7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each description to the required case.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A man never receives his appointment as a judge, and the Court uses his case to claim a new power: ___',
            options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Brown v. Board of Education', 'United States v. Lopez']
          },
          {
            label: 'A state taxes a bank that Congress created, and the Court sides with the bank: ___',
            options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Brown v. Board of Education', 'United States v. Lopez']
          },
          {
            label: 'A student carries a gun to school and is charged under a federal law, which the Court strikes down: ___',
            options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Brown v. Board of Education', 'United States v. Lopez']
          }
        ],
        correctAnswers: ['Marbury v. Madison', 'McCulloch v. Maryland', 'United States v. Lopez'],
        hint1: 'The case established judicial review.',
        hint2: 'The case is about implied powers and the Supremacy Clause.',
        hint3: 'The case set a limit on the Commerce Clause.',
        explanation: 'Marbury (1803) established judicial review, McCulloch (1819) established implied powers and federal supremacy, and Lopez (1995) limited the commerce power. Brown (1954) is about school segregation.'
      }
    },
    {
      id: 'govconst7-content-3',
      type: 'text' as const,
      content: `
## Key Terms

Cover the right column and test yourself.

| Term | Meaning |
|---|---|
| **Popular sovereignty** | Government power comes from the people |
| **Republicanism** | People govern through elected representatives |
| **Participatory, pluralist and elite democracy** | Broad direct participation; competition among groups; decisions made mostly by a small number of educated or powerful people |
| **Faction** | A group pursuing its own interest against the rights of others or the common good |
| **Separation of powers** | Different branches hold different powers |
| **Checks and balances** | Each branch can limit the others |
| **Federalism** | National and state governments share power |
| **Enumerated, implied, reserved, concurrent** | Written; inferred from the Necessary and Proper Clause; kept by the states; shared |
| **Commerce Clause** | Congress may regulate trade among the states |
| **Supremacy Clause** | Valid federal law overrides conflicting state law |
| **Selective incorporation** | Applying the Bill of Rights to the states through the 14th Amendment |
| **Categorical grant** | Federal money for a specific purpose, with strict conditions |
| **Block grant** | Federal money for a broad purpose, with few conditions |
| **Mandate** | A requirement the national government places on the states |
      `
    },
    {
      id: 'govconst7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: comparing the Marshall Court cases**`,
      exercise: {
        questions: [
          {
            question: 'Both Marbury v. Madison (1803) and McCulloch v. Maryland (1819) asked whether an act of Congress was constitutional. How did the outcomes differ?',
            options: [
              'In Marbury the Court struck down part of a federal law, and in McCulloch it upheld one',
              'In Marbury the Court upheld a federal law, and in McCulloch it struck down the national bank',
              'In Marbury the Court struck down a state tax, and in McCulloch it struck down a state bank',
              'In Marbury the Court refused to rule, and in McCulloch it claimed judicial review for the first time'
            ],
            correctAnswer: 0,
            explanation: "Marbury voided a section of the Judiciary Act of 1789, which established judicial review. McCulloch used the same power of review but upheld Congress's creation of the bank and struck down Maryland's tax on it. The two cases together strengthened both the Court and the national government."
          }
        ]
      }
    },
    {
      id: 'govconst7-content-4',
      type: 'text' as const,
      content: `
## A Sample Argument Essay

**Prompt.** Develop an argument that explains whether the structure of government or political parties are more to blame when Congress fails to pass major laws. Use at least one piece of evidence from one of these documents: the Constitution, *Federalist No. 10*, *Federalist No. 51*.

**Thesis.** "The structure of government is more to blame, because the framers built a system in which a bill can be stopped at several separate points even when a majority supports it."

**Evidence 1 (from the list).** *Federalist No. 51* says "ambition must be made to counteract ambition." Madison wanted each chamber and branch to be able to resist the others.

**Evidence 2 (course knowledge).** A bill must pass both the House and Senate and survive a possible veto. In the Senate a filibuster can require 60 votes to move forward.

**Reasoning.** "Because the House, the Senate and the President are chosen by different voters at different times, they often disagree. A bill must win in all three places, so delay is a normal result of the design."

**Opposing view and rebuttal.** "Some argue that polarized parties are the real cause. Parties do make compromise harder. However, the same parties could not block a bill so easily if the structure did not give them so many places to block it."

> 🔑 Key takeaway: Notice that each part of the essay does one job from the rubric. Build your own essays the same way.
      `
    },
    {
      id: 'govconst7-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: Article V essay**`,
      exercise: {
        questions: [
          {
            question: 'Prompt: "Develop an argument that explains whether Article V makes the Constitution too hard to amend." Which thesis is defensible and accurate?',
            options: [
              'Article V is too demanding, because two supermajority stages have left courts to make changes that voters should make',
              'Article V is too easy, because 27 amendments since 1789 show that small groups can change the Constitution when they wish',
              'Article V is well balanced, because the Constitution has not been amended since the Bill of Rights was ratified in 1791',
              'Article V is too demanding, because the President can veto any amendment that Congress has proposed by a two-thirds vote'
            ],
            correctAnswer: 0,
            explanation: 'This thesis takes a position and gives an accurate reason. Getting an amendment past two-thirds of Congress and three-fourths of the states requires broad support, so small groups cannot do it alone. Seventeen amendments have been added since 1791, and the President has no veto over amendments.'
          },
          {
            question: 'The essay argues that Article V is too demanding. Which sentence both states an opposing view and answers it?',
            options: [
              'Supporters say high barriers prevent rash changes, yet barriers this high also block changes that most Americans want',
              'Supporters say high barriers prevent rash changes, and they point to Prohibition, which had to be repealed in 1933',
              'Some people disagree, and the question of how to amend the Constitution remains controversial in American politics',
              'Article V is too demanding, and anyone who believes that it works well has not looked at the evidence closely'
            ],
            correctAnswer: 0,
            explanation: 'The opposing-view point needs two things: a fair statement of the other side and a rebuttal. The first half gives the other side\'s reason, and the second half, after "yet," answers it. The sentence about Prohibition only supports the other side. Saying that people disagree, or dismissing them, gives no reason at all.'
          }
        ]
      }
    }
  ]
}
