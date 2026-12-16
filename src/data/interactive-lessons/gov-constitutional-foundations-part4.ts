export const govConstitutionalFoundationsPart4Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst4-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 4 of 7: Connections and Interactions**

---

| In this part |
|---|
| Who holds which powers: federalism |
| How the 14th Amendment applied the Bill of Rights to the states |
| Implied powers and *McCulloch v. Maryland* |
| Judicial review, *Marbury v. Madison*, and the limits on the courts |

> 🔑 Key idea: The text of the Constitution has changed only 27 times, but the balance of power has moved much more than that. Supreme Court interpretation of a few key clauses explains most of the movement.
      `
    },
    {
      id: 'govconst4-content',
      type: 'text' as const,
      content: `
## Federalism: Who Holds Which Powers?

**Federalism** means that power is shared between the national and state governments. Sort any power into one of these groups.

| Type | Meaning | Examples |
|---|---|---|
| **Enumerated** (national) | Written in the Constitution, mostly in Article I, Section 8 | Coin money, declare war, regulate interstate commerce, run post offices |
| **Implied** (national) | Not written, but needed to carry out an enumerated power. Comes from the **Necessary and Proper Clause** | Creating a national bank |
| **Reserved** (state) | Not given to the national government, so kept by the states under the **10th Amendment** | Public schools, family law, most criminal law, running elections |
| **Concurrent** (shared) | Held by both levels | Collect taxes, make and enforce laws, build roads |

Enumerated and implied powers are **exclusive** when only one level of government may use them. The Constitution also forbids some actions. Article I, Section 10 bars states from coining money or making treaties, for example.

**When state and federal law conflict,** the **Supremacy Clause** (Article VI) says that valid federal law wins. The word *valid* matters. If Congress acts outside its powers, there is no valid federal law to obey.
      `
    },
    {
      id: 'govconst4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Sort each group of powers.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Coining money, declaring war and running post offices: ___',
            options: ['Enumerated federal', 'Reserved state', 'Concurrent', 'Prohibited to states']
          },
          {
            label: 'Issuing marriage licenses, running public schools and punishing most crimes: ___',
            options: ['Enumerated federal', 'Reserved state', 'Concurrent', 'Prohibited to states']
          },
          {
            label: 'Collecting taxes, building roads and setting up courts: ___',
            options: ['Enumerated federal', 'Reserved state', 'Concurrent', 'Prohibited to states']
          }
        ],
        correctAnswers: ['Enumerated federal', 'Reserved state', 'Concurrent'],
        hint1: 'These are listed in Article I, Section 8.',
        hint2: 'The 10th Amendment leaves these to the states.',
        hint3: 'You pay taxes to both levels of government, and both build roads.',
        explanation: 'Enumerated powers are written in the Constitution, reserved powers are left to the states by the 10th Amendment, and concurrent powers are used by both levels.'
      }
    },
    {
      id: 'govconst4-content-2',
      type: 'text' as const,
      content: `
## The 14th Amendment and Selective Incorporation

At first the Bill of Rights limited only the national government. The Supreme Court said so in *Barron v. Baltimore* (1833). A state could, in theory, limit speech without violating the First Amendment.

The **14th Amendment** (1868) changed that. It says that no *state* may "deprive any person of life, liberty, or property, without due process of law." Starting in the 1920s, the Court used this **Due Process Clause** to apply protections in the Bill of Rights to the states, one at a time. This is **selective incorporation**.

- *Gitlow v. New York* (1925): freedom of speech
- *Gideon v. Wainwright* (1963, required): the right to a lawyer in felony cases
- *McDonald v. Chicago* (2010, required): the right to keep and bear arms

A few protections still do not bind the states, such as the 5th Amendment right to a grand jury.

## Implied Powers: *McCulloch v. Maryland* (1819, required)

**Facts.** Congress created the Second Bank of the United States. Maryland taxed the bank's Baltimore branch, and the cashier, James McCulloch, refused to pay.

**Could Congress create a bank?** Yes. The Constitution lists powers to tax, borrow and spend, and a bank is a reasonable way to carry them out. Under the Necessary and Proper Clause, Congress may choose means that are "plainly adapted" to a legitimate end.

**Could Maryland tax it?** No. Under the Supremacy Clause, states may not interfere with valid federal action.

**Why it matters.** The case is the foundation for broad national power, but later cases set limits. In *United States v. Lopez* (1995, required), the Court struck down a federal ban on guns near schools because carrying a gun there is not commercial activity among the states.
      `
    },
    {
      id: 'govconst4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: incorporation and implied powers**`,
      exercise: {
        questions: [
          {
            question: 'In 1963 the Supreme Court required Florida to provide a lawyer to a man charged with a felony, even though the 6th Amendment was written to limit only the national government. What made this possible?',
            options: [
              'The Court applied the right to the states through the Due Process Clause of the 14th Amendment',
              'The 14th Amendment applied every right in the Bill of Rights to the states as soon as it was ratified',
              'Congress passed a statute applying the 6th Amendment to the states under the Commerce Clause',
              'Florida chose to adopt the 6th Amendment under its powers reserved by the 10th Amendment'
            ],
            correctAnswer: 0,
            explanation: "This is selective incorporation, and the case is Gideon v. Wainwright. The Court used the 14th Amendment's Due Process Clause to apply one right, the right to counsel, to the states. The amendment did not apply the whole Bill of Rights at once, Congress did not do it by statute, and Florida did not volunteer."
          },
          {
            question: 'Congress passes a law creating a federal program that the Constitution never mentions. Supporters say the program helps Congress carry out its power to regulate interstate commerce. Which argument from McCulloch v. Maryland would they use?',
            options: [
              'Congress may choose reasonable means to carry out its listed powers, even if those means are not listed',
              'Congress may pass any law it considers wise, as long as both chambers approve it by a majority vote',
              'Congress may use any power that the Constitution does not clearly deny to the national government',
              'Congress may act whenever the states have failed to solve a problem that crosses state lines'
            ],
            correctAnswer: 0,
            explanation: 'McCulloch held that the Necessary and Proper Clause lets Congress choose means that are plainly adapted to its enumerated powers. The case did not give Congress unlimited power. A law must still be connected to a listed power, so good policy, silence in the Constitution, or failure by the states is not enough.'
          }
        ]
      }
    },
    {
      id: 'govconst4-input',
      type: 'input-boxes' as const,
      content: `**Name the clause**`,
      exercise: {
        questions: [
          {
            prompt: 'Congress has the listed power to raise armies. It creates a military academy, which the Constitution never mentions. Which clause in Article I, Section 8 lets Congress do this?',
            answer: 'Necessary and Proper Clause',
            acceptableAnswers: ['Necessary and Proper Clause', 'Elastic Clause', 'Necessary and Proper'],
            hint: 'Its nickname is the Elastic Clause, because it stretches the listed powers.'
          },
          {
            prompt: 'A state law allows something that a valid federal law forbids. Which clause in Article VI settles which law controls?',
            answer: 'Supremacy Clause',
            acceptableAnswers: ['Supremacy Clause'],
            hint: 'It calls the Constitution and federal laws "the supreme Law of the Land."'
          },
          {
            prompt: 'A city bans handguns, and the Supreme Court rules that the 2nd Amendment applies to cities and states. Which clause of the 14th Amendment carried the 2nd Amendment to the states?',
            answer: 'Due Process Clause',
            acceptableAnswers: ['Due Process Clause', '14th Amendment Due Process Clause', 'Fourteenth Amendment Due Process Clause'],
            hint: 'It protects "life, liberty, or property."'
          }
        ]
      }
    },
    {
      id: 'govconst4-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: comparing cases on federal power**`,
      exercise: {
        questions: [
          {
            question: 'In NFIB v. Sebelius (2012), a majority of justices concluded that the Commerce Clause does not let Congress require people to buy health insurance, because choosing not to buy something is not commercial activity. Which required case offers the most useful comparison?',
            options: [
              'United States v. Lopez, which also found that a federal law reached beyond commercial activity',
              'McDonald v. Chicago, which also decided whether Congress may regulate a product sold across state lines',
              'Baker v. Carr, which also decided whether Congress may regulate a matter left to the states',
              'Schenck v. United States, which also limited the reach of Congress in a time of crisis'
            ],
            correctAnswer: 0,
            explanation: 'Lopez (1995) struck down a federal ban on guns near schools because possessing a gun there was not economic activity. Both cases place limits on the Commerce Clause. McDonald applied the 2nd Amendment to the states, Baker was about redistricting and equal protection, and Schenck upheld a conviction for speech.'
          },
          {
            question: 'Which statement best describes how Supreme Court decisions have changed the balance between the national and state governments?',
            options: [
              'Incorporation and broad readings of federal power have strengthened the national government, although cases like Lopez set limits',
              'Incorporation has strengthened the states, since the Bill of Rights now limits only the national government and leaves state laws alone',
              'The 10th Amendment has kept the balance the same since 1791, since the Court may not change how power is divided',
              'Every major ruling since McCulloch has moved power back to the states, although Congress has tried to resist them'
            ],
            correctAnswer: 0,
            explanation: 'Incorporation limits what states may do, and broad readings of the Necessary and Proper Clause and Commerce Clause expand what Congress may do. Lopez shows that the Court sometimes pushes back. Incorporation added limits on the states, and the balance has changed a great deal since 1791.'
          }
        ]
      }
    },
    {
      id: 'govconst4-content-3',
      type: 'text' as const,
      content: `
## Judicial Review: *Marbury v. Madison* (1803, required)

**Facts.** In his last days in office, President John Adams appointed several judges. William Marbury's paperwork was never delivered, and the new Secretary of State, James Madison, refused to hand it over. Marbury asked the Supreme Court to order him to do so, using a section of the Judiciary Act of 1789.

**Holding.** Chief Justice Marshall agreed that Marbury had a right to the job. But the law that let him start his case in the Supreme Court conflicted with Article III, so that part of the law was void.

**Why it matters.** The Court gave up a small power and claimed a much larger one: "It is emphatically the province and duty of the judicial department to say what the law is."

## Limits on the Court

The Court cannot enforce its own rulings. In *Federalist No. 78*, Hamilton wrote that the judiciary has "neither FORCE nor WILL, but merely judgment." The other branches can push back in five ways:

1. Congress can **pass a new law** that changes the effect of a ruling.
2. Congress and the states can **amend the Constitution**.
3. The President and Senate can **appoint new justices** who see issues differently.
4. The President or the states can **delay carrying out** a decision.
5. Congress can **limit the appeals** the Court may hear.

> 🔑 Key takeaway: Clauses do the work in this unit. The Necessary and Proper Clause expands national power, the Supremacy Clause protects it, the 10th Amendment limits it, and the 14th Amendment lets courts enforce rights against the states.
      `
    },
    {
      id: 'govconst4-check-limits',
      type: 'multiple-choice' as const,
      content: `**Quick check: limits on the Court**`,
      exercise: {
        questions: [
          {
            question: 'In 2007 the Supreme Court read a federal law to mean that a worker had sued too late over unequal pay. In 2009 Congress passed a new statute giving workers more time to sue. Which limit on the Court does this show?',
            options: [
              'Congress can pass legislation that changes the effect of an earlier decision',
              'Congress can overturn any decision by a two-thirds vote of both chambers',
              'Congress can ask the President to veto a decision that it opposes',
              'Congress can order the Court to hear the same case a second time'
            ],
            correctAnswer: 0,
            explanation: 'The Court had interpreted a statute, so Congress could simply rewrite the statute. It did so in the Lilly Ledbetter Fair Pay Act of 2009. There is no vote to overturn a decision, presidents cannot veto rulings, and Congress cannot order a case to be reheard. If the Court had ruled on the Constitution itself, an amendment or a later change by the Court would be needed.'
          },
          {
            question: 'In Marbury v. Madison, why did Marbury lose even though the Court said he had a right to his job?',
            options: [
              'The law he used to bring his case straight to the Supreme Court conflicted with Article III',
              'The Court ruled that presidents may cancel any appointment made by an earlier president',
              'The Court ruled that only Congress has the power to say what the Constitution means',
              'The Senate had refused to confirm him, so he never had a right to the position'
            ],
            correctAnswer: 0,
            explanation: 'Marshall found that Congress had tried to give the Supreme Court a kind of case Article III does not allow, so that section of the law was void. This is what established judicial review. The Court claimed the power to interpret the Constitution rather than leaving it to Congress, and the Senate had in fact confirmed Marbury.'
          }
        ]
      }
    }
  ]
}
