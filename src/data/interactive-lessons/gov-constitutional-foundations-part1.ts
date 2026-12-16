export const govConstitutionalFoundationsPart1Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst1-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 1 of 7: Core Concepts**

---

| In this part |
|---|
| The ideas behind American government: natural rights, social contract, popular sovereignty, limited government |
| From the Declaration to the Articles to the Constitution |
| The Gettysburg Address |
| Federalists and Anti-Federalists |

> 🔑 Key idea: The founders were trying to solve one problem. Government must be strong enough to protect people's rights, yet limited enough that it does not threaten those rights itself. Every document in this part is an answer to that problem.
      `
    },
    {
      id: 'govconst1-content',
      type: 'text' as const,
      content: `
## The Ideas Behind American Government

The AP course names four democratic ideals. Each one shows up in the founding documents.

| Ideal | Meaning | Where you see it |
|---|---|---|
| **Natural rights** | All people have rights that cannot be taken away | The Declaration: "Life, Liberty and the pursuit of Happiness" |
| **Social contract** | People agree to give up some freedom in return for order and protection | The Constitution itself, an agreement that sets up a government |
| **Popular sovereignty** | All government power comes from the consent of the people | The Preamble: "We the People" |
| **Limited government** | Government power is never absolute | Separation of powers, checks and balances, federalism |

**Where the ideas came from.** You will not be tested on the philosophers themselves, but they make the ideals easier to remember.

- **Thomas Hobbes** (*Leviathan*, 1651) imagined life without government, the "state of nature," as "solitary, poor, nasty, brutish, and short." People accept a government to escape that disorder.
- **John Locke** (*Two Treatises of Government*, published in 1689) argued that people have natural rights to life, liberty and property. Government rests on consent, and the people may replace a government that violates their rights. Jefferson built the Declaration on this argument.
- **Baron de Montesquieu** (*The Spirit of the Laws*, 1748) argued that liberty is safest when lawmaking, executive and judicial powers are in separate hands. Articles I, II and III of the Constitution follow that plan.
- **Jean-Jacques Rousseau** (*The Social Contract*, 1762) argued that legitimate authority comes from the will of the people as a whole.
      `
    },
    {
      id: 'govconst1-input',
      type: 'input-boxes' as const,
      content: `**Name the thinker**`,
      exercise: {
        questions: [
          {
            prompt: "A writer argues that a king who takes his subjects' property without their consent has broken the agreement that made him king, so the people may replace him. Which Enlightenment thinker, the main source for the Declaration of Independence, made this argument?",
            answer: 'John Locke',
            acceptableAnswers: ['John Locke', 'Locke'],
            hint: 'He named life, liberty and property as natural rights. Jefferson changed the list to "Life, Liberty and the pursuit of Happiness."'
          }
        ]
      }
    },
    {
      id: 'govconst1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each idea to the thinker it fits best. These are modern paraphrases, not quotations.**`,
      exercise: {
        dropdowns: [
          {
            label: '"Put the power to make laws and the power to enforce them in different hands, or liberty is lost": ___',
            options: ['Locke', 'Montesquieu', 'Hobbes', 'Rousseau']
          },
          {
            label: '"People are born with rights, and a government that violates them may be replaced": ___',
            options: ['Locke', 'Montesquieu', 'Hobbes', 'Rousseau']
          },
          {
            label: '"Without a government strong enough to keep order, life would be a war of everyone against everyone": ___',
            options: ['Locke', 'Montesquieu', 'Hobbes', 'Rousseau']
          }
        ],
        correctAnswers: ['Montesquieu', 'Locke', 'Hobbes'],
        hint1: 'Think of Articles I, II and III.',
        hint2: 'The Declaration of Independence makes the same argument.',
        hint3: 'He described the "state of nature" in Leviathan (1651).',
        explanation: 'Montesquieu gave the framers separation of powers, Locke gave them natural rights and the right to replace an abusive government, and Hobbes explained why people need a government at all. Rousseau is linked to popular sovereignty.'
      }
    },
    {
      id: 'govconst1-content-2',
      type: 'text' as const,
      content: `
## Three Documents, One Problem

**Declaration of Independence (1776).** Thomas Jefferson was the main author. It claims that all people have natural rights, that governments get "their just powers from the consent of the governed," and that the people have the right "to alter or to abolish" a government that violates their rights. It is a statement of ideals. It set up no government.

**Articles of Confederation (ratified 1781).** Having just escaped a powerful king, the states created a weak national government: a "league of friendship" among independent states. Its problems were built in.

| Weakness of the Articles | What went wrong |
|---|---|
| No power to tax | Congress could only ask states for money, and it could not pay its war debts |
| No power to regulate interstate commerce | States taxed and blocked each other's trade |
| No executive or national courts | No one could enforce national laws or settle disputes between states |
| No exclusive power to coin money | States issued competing currencies |
| No national military force to call on | Congress could not respond to **Shays' Rebellion** |

In **Shays' Rebellion** (1786 to 1787), indebted Massachusetts farmers shut down courts to stop the seizure of their farms. A privately funded state militia, not the nation, put the revolt down. Many leaders concluded that the Articles had to be replaced.

**U.S. Constitution (written 1787, ratified 1788, in effect 1789).** Delegates met in Philadelphia to revise the Articles and wrote a new plan instead. It gave the national government power to tax, regulate commerce and enforce its laws, and it divided that power among three branches so no one part could control the rest.

**Bill of Rights (ratified 1791).** The first ten amendments protect individual liberties. Promising to add them helped win ratification.
      `
    },
    {
      id: 'govconst1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: from the Articles to the Constitution**`,
      exercise: {
        questions: [
          {
            question: 'Under the Articles of Confederation, Congress asked the states for money to repay war debts, and several states simply refused. Which change in the Constitution most directly fixed this problem?',
            options: [
              'Congress received the power to lay and collect taxes itself, without depending on the states',
              'The states received equal representation in a Senate that had to approve every treaty',
              'The Supreme Court received the power to order states to pay their share of the debt',
              'The President received the power to spend money without the approval of Congress'
            ],
            correctAnswer: 0,
            explanation: 'The Articles let Congress request money but not collect it. Article I, Section 8 gives Congress its own power to "lay and collect Taxes." Equal representation in the Senate settled a dispute over representation, the Constitution gives courts no power to bill the states, and only Congress can approve spending.'
          }
        ]
      }
    },
    {
      id: 'govconst1-input-2',
      type: 'input-boxes' as const,
      content: `**Name the event**`,
      exercise: {
        questions: [
          {
            prompt: 'In 1786 and 1787 a national Congress with no army and no money had to watch while a state militia put down an uprising of indebted farmers. Name the uprising.',
            answer: "Shays' Rebellion",
            acceptableAnswers: ["Shays' Rebellion", 'Shays Rebellion', "Shays's Rebellion", "Shay's Rebellion", 'Shays'],
            hint: 'It took place in Massachusetts and was led by a Revolutionary War veteran, Daniel Shays.'
          }
        ]
      }
    },
    {
      id: 'govconst1-gettysburg',
      type: 'text' as const,
      content: `
## Ideals Restated: The Gettysburg Address (1863)

The Gettysburg Address is a required document that was added for the May 2027 exam. President Abraham Lincoln delivered it on November 19, 1863, at the dedication of a cemetery on a Civil War battlefield. In about 270 words he went back to the Declaration, describing a nation "conceived in Liberty, and dedicated to the proposition that all men are created equal." He closed by asking for "a new birth of freedom" so that "government of the people, by the people, for the people, shall not perish from the earth."

For the exam, connect the speech to two ideals:

- **Equality:** Lincoln treats the Declaration's "all men are created equal" as the nation's founding purpose.
- **Popular sovereignty:** "of the people, by the people, for the people" says that government belongs to the citizens.
      `
    },
    {
      id: 'govconst1-check-gettysburg',
      type: 'multiple-choice' as const,
      content: `**Quick check: the Gettysburg Address**`,
      exercise: {
        questions: [
          {
            question: 'A student argues that the Gettysburg Address belongs beside the Declaration of Independence as a statement of democratic ideals. Which feature of the speech best supports that claim?',
            options: [
              "It restates the Declaration's principle that all men are created equal and ties the nation's survival to government by the people",
              'It orders that enslaved people in the states in rebellion are free and invites them to serve in the armed forces of the Union',
              'It argues that a large republic controls the effects of faction better than a small one, as Madison had claimed in 1787',
              "It explains that the national government's powers are partly federal and partly national, dividing authority with the states"
            ],
            correctAnswer: 0,
            explanation: 'Lincoln opened with the Declaration\'s "proposition that all men are created equal" and closed with "government of the people, by the people, for the people," a statement of popular sovereignty. Freeing enslaved people in rebelling states was the work of the Emancipation Proclamation, the argument about faction is from Federalist No. 10, and the partly federal, partly national design is described in Federalist No. 39.'
          }
        ]
      }
    },
    {
      id: 'govconst1-content-3',
      type: 'text' as const,
      content: `
## Federalists and Anti-Federalists

Nine states had to ratify the Constitution before it took effect. The debate produced some of the documents you must know.

| Question | Federalists (for ratification) | Anti-Federalists (against) |
|---|---|---|
| How strong should the national government be? | Strong enough to tax, defend and regulate trade | Most power should stay with the states |
| Can a large republic protect liberty? | Yes. Many competing groups keep any one from taking over | No. Distant representatives will not know or share the people's interests |
| Is a bill of rights needed? | No. The government has only the powers it is given | Yes. Without one, individual rights are unprotected |
| Required documents | *Federalist No. 10, 39, 51, 70, 78* | *Brutus No. 1* |

**Federalist No. 10** (James Madison, 1787) answers the fear of *faction*, a group that pursues its own interest at the expense of other people's rights. Factions cannot be removed without destroying liberty, so their effects must be controlled. In a large republic there are so many interests that no single one is likely to become a lasting majority.

**Federalist No. 51** (Madison, 1788) explains how separate branches check one another: "Ambition must be made to counteract ambition."

**Brutus No. 1** (1787, probably by New York judge Robert Yates) warns that a republic spread over a huge territory cannot represent its people, and that the Necessary and Proper Clause and the Supremacy Clause will let the national government swallow the states.

**Outcome:** the Constitution was ratified in 1788, and the Anti-Federalists won the promise of a Bill of Rights.
      `
    },
    {
      id: 'govconst1-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: applying Federalist No. 10**`,
      exercise: {
        questions: [
          {
            question: 'A proposed law would help one industry and hurt everyone else. It fails in Congress because members from farm states, tech regions, port cities and union towns all oppose it for different reasons. Which argument does this outcome best support?',
            options: [
              "Madison's claim in Federalist No. 10 that the many interests of a large republic keep one faction from controlling policy",
              "Madison's claim in Federalist No. 51 that the courts should block laws that benefit a single group",
              "Brutus's claim in Brutus No. 1 that representatives in a large republic will share the interests of their voters",
              "Jefferson's claim in the Declaration of Independence that people may replace a government that harms them"
            ],
            correctAnswer: 0,
            explanation: "Federalist No. 10 argues that in a large republic there are so many competing interests that no single faction can easily build a majority. Federalist No. 51 is about branches checking each other, not courts policing special-interest laws. Brutus argued the opposite of the statement given here: he said representatives in a large republic would not share their voters' interests."
          }
        ]
      }
    },
    {
      id: 'govconst1-input-3',
      type: 'input-boxes' as const,
      content: `**Name the document**`,
      exercise: {
        questions: [
          {
            prompt: 'An author warns that a republic covering a vast territory cannot truly represent its people and that the Supremacy Clause will let Congress overpower the states. Name this required Anti-Federalist document.',
            answer: 'Brutus No. 1',
            acceptableAnswers: ['Brutus No. 1', 'Brutus 1', 'Brutus No 1', 'Brutus Number 1', 'Brutus'],
            hint: 'It was signed with the name of a Roman who opposed Julius Caesar.'
          }
        ]
      }
    },
    {
      id: 'govconst1-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: using documents as evidence**`,
      exercise: {
        questions: [
          {
            question: 'An AP argumentative essay asks: "Develop an argument that explains whether the Federalists or the Anti-Federalists were more correct about the dangers facing the new republic." Which response demonstrates the strongest use of foundational documents?',
            options: [
              'Brutus No. 1 warned that the Necessary and Proper and Supremacy Clauses would let national power swallow the states, and federal power has in fact grown far beyond its 1789 size',
              'Federalist No. 10 proves the Anti-Federalists right, since Madison admitted that a large republic would let one national faction dominate all of the states and their governments',
              'The Anti-Federalists were more correct because the federal government today is much larger and spends far more money than it did when the first Congress met in 1789',
              'Brutus No. 1 shows the Federalists were more correct, since Brutus argued that only a large and diverse republic could control factions and protect the rights of minorities'
            ],
            correctAnswer: 0,
            explanation: "This response takes a side, names a required document, states that document's actual argument and connects it to a real development. Federalist No. 10 argued that a large republic would keep one faction from dominating, so it does not support the Anti-Federalists. Pointing only to the size of today's government uses no document. Brutus rejected large republics rather than praising them."
          },
          {
            question: 'Which claim is best supported by the compromises made at the Constitutional Convention?',
            options: [
              'The Constitution resolved disputes over representation and slavery through bargains that strengthened the union while also embedding slavery and overrepresenting small states',
              'The Constitution reflected a single shared vision among the delegates, which is why the Convention adopted the Virginia Plan without major changes',
              "The Constitution's Great Compromise gave large states control of both chambers, while small states received the presidency in exchange for ratifying",
              'The framers compromised only on slavery, leaving every question about representation and the scope of federal power to be settled later by the First Congress in the Bill of Rights'
            ],
            correctAnswer: 0,
            explanation: 'The Constitution came out of bargaining. The Great Compromise balanced large and small states, the Three-Fifths Compromise counted enslaved people toward representation, and Congress was barred from ending the slave trade before 1808. These deals made union possible and also protected slavery. The Virginia Plan was changed a great deal, small states gained equal votes in the Senate, and representation was settled at the Convention rather than later.'
          }
        ]
      }
    }
  ]
}
