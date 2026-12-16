export const govSeparationOfPowersPart4Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep4-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 4 of 7: Connections and Interactions**

---

In this part you will connect separation of powers to:

- life tenure and unpopular court decisions
- political parties and divided government
- federal agencies

> 🔑 Key idea: Madison expected officials to be loyal to their *branch*. Today many are more loyal to their *party*. That one change explains a great deal about how checks and balances work now.
      `
    },
    {
      id: 'govsep4-content',
      type: 'text' as const,
      content: `
## Courts and Majority Rule

Members of Congress and the president answer to voters. Federal judges do not. They are appointed, and they serve for life. So when judges strike down a law, unelected officials are overruling elected ones. Scholars call this the **counter-majoritarian** problem.

Hamilton defended life tenure in ***Federalist No. 78***, a required document. He called the judiciary the "least dangerous" branch, because it controls neither the army nor the money. It has "neither FORCE nor WILL, but merely judgment." Judges need permanent jobs, he argued, so that they can protect the Constitution even when the public and the other branches are angry.

Two required cases show why this matters. In *Brown v. Board of Education* (1954), the Court struck down school segregation, although many white voters and officials in the South supported it. In *Engel v. Vitale* (1962), the Court ended official prayers in public schools, a decision that many Americans disliked. Independence let the Court protect a minority's rights. Critics answer that the same independence lets judges put their own views in place of the voters' choices.

The other branches can still influence the Court over time. Presidents nominate new justices, and the Senate confirms them. Congress can pass new laws or propose amendments.

## Two Kinds of Division

Power in the United States is divided twice. **Separation of powers** divides it among branches. **Federalism** divides it between the nation and the states. One event can involve both. In *United States v. Lopez* (1995), another required case, the Supreme Court struck down a federal law that banned guns near schools. That was a judicial check on Congress (separation of powers), and it left the matter to the states (federalism).
      `
    },
    {
      id: 'govsep4-input',
      type: 'input-boxes' as const,
      content: `**Check: the courts and the voters**`,
      exercise: {
        questions: [
          {
            prompt: "Hamilton argued that judges need life tenure to stay independent. Which Federalist Paper makes this argument? Give its number.",
            answer: "78",
            acceptableAnswers: ["78", "No. 78", "Federalist 78", "Federalist No. 78"],
            hint: "It calls the judiciary the \"least dangerous\" branch."
          }
        ]
      }
    },
    {
      id: 'govsep4-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: an unpopular ruling**`,
      exercise: {
        questions: [
          {
            question: "The Supreme Court strikes down a popular state law because it violates the rights of a small religious group. Why might critics call the decision counter-majoritarian?",
            options: [
              "Elected judges changed their votes after learning what the majority of voters wanted",
              "Unelected judges let a popular law stand, even though it harmed a small religious group",
              "Elected lawmakers overturned a ruling that most judges and lawyers had supported",
              "Unelected judges overturned a law that most voters and their representatives supported"
            ],
            correctAnswer: 3,
            explanation: "Counter-majoritarian means going against the majority. Federal judges are appointed for life, so they can rule against popular opinion. Supporters see this as protection for minority rights."
          }
        ]
      }
    },
    {
      id: 'govsep4-content-2',
      type: 'text' as const,
      content: `
## Parties Change the System

The Constitution does not mention political parties, but they now shape how the branches treat one another.

- **Unified government:** one party holds the presidency, the House and the Senate. Major laws are more likely to pass, and oversight of the president is often gentler. The Affordable Care Act (2010) and the Tax Cuts and Jobs Act (2017) both passed this way.
- **Divided government:** one party holds the presidency, and the other controls at least one chamber. Expect more investigations, vetoes and blocked nominees. Democrats won both chambers in the November 2026 elections while a Republican was president, so divided government returns in January 2027.

**Polarization** means that political attitudes move toward the ideological extremes. It makes both situations sharper. When neither side will compromise, the result is **gridlock**: no action on legislation because there is no consensus. Senate rules add to it, since most bills need 60 votes to end debate.

## Agencies: All Three Powers in One Place?

Congress writes broad laws, such as "keep the air safe," and leaves the details to agencies. This is **delegated discretionary authority**. An agency can then *make* rules, *enforce* them, and hold hearings to *judge* who broke them. Madison warned in *Federalist No. 47* that the accumulation of all three powers in the same hands is "the very definition of tyranny," so critics see a danger here. Defenders reply that Congress lacks the time and expertise to write every rule, and that all three branches can hold agencies accountable:

- **Congress** holds oversight hearings and controls agency budgets.
- **The president** appoints agency leaders and issues executive orders.
- **Courts** can cancel a rule that goes beyond the law.

Recent rulings have changed the balance. *Loper Bright v. Raimondo* (2024) told judges to decide for themselves what an unclear law means, instead of deferring to the agency. *Trump v. Slaughter* (2026) struck down a law that let commissioners of the Federal Trade Commission be fired only for cause, so presidents have more control over such agencies.
      `
    },
    {
      id: 'govsep4-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: parties and agencies**`,
      exercise: {
        questions: [
          {
            question: "A president's party wins both chambers of Congress. Which change is most likely?",
            options: [
              "More vetoes by the president, and more of the president's nominees rejected",
              "Fewer hostile investigations of the president, and more of the president's bills passed",
              "Fewer laws passed, because the Constitution requires both parties to agree",
              "More overrides, because members defend their branch against their own party"
            ],
            correctAnswer: 1,
            explanation: "In unified government, party loyalty usually outweighs loyalty to the branch, so checks weaken and more of the president's agenda passes. Vetoes, rejected nominees and overrides are more common when power is divided."
          },
          {
            question: "Congress passes a law telling an agency to \"protect workers from unsafe heat,\" and the agency writes detailed rules. What is the agency using?",
            options: [
              "Judicial review, which the Court established in 1803",
              "An implied power that belongs only to the president",
              "Discretionary authority that Congress delegated to it",
              "A power reserved to the states by the Tenth Amendment"
            ],
            correctAnswer: 2,
            explanation: "Congress set the goal and left the details to experts. That is delegated discretionary authority. The agency's rules can still be challenged in court or changed by Congress."
          }
        ]
      }
    },
    {
      id: 'govsep4-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the situation**`,
      exercise: {
        questions: [
          {
            prompt: "A Democratic president faces a Republican Senate and a Democratic House. What is this called? ___ government.",
            answer: "divided",
            acceptableAnswers: ["divided", "Divided", "divided government"],
            hint: "It takes only one chamber held by the other party."
          },
          {
            prompt: "Neither party will compromise on immigration, so Congress passes nothing for years. What is the word for this?",
            answer: "gridlock",
            acceptableAnswers: ["gridlock", "Gridlock", "legislative gridlock"],
            hint: "It also describes traffic that cannot move in any direction."
          }
        ]
      }
    },
    {
      id: 'govsep4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which branch is holding the agency accountable?**`,
      exercise: {
        dropdowns: [
          {
            label: "A committee cuts an agency's budget after a wasteful project is revealed: ___",
            options: ["Congress", "The president", "The courts"]
          },
          {
            label: "A judge cancels a rule because the law never gave the agency that power: ___",
            options: ["Congress", "The president", "The courts"]
          },
          {
            label: "An agency head is replaced by someone who supports the administration's goals: ___",
            options: ["Congress", "The president", "The courts"]
          }
        ],
        correctAnswers: ["Congress", "The courts", "The president"],
        hint1: "This uses the power of the purse.",
        hint2: "Judges compare the rule with the law.",
        hint3: "This uses the appointment power.",
        explanation: "Each branch has its own tool, and each is also a place where interest groups can seek influence."
      }
    },
    {
      id: 'govsep4-applied-2',
      type: 'multiple-choice' as const,
      content: `**Apply it: too much power in one place?**`,
      exercise: {
        questions: [
          {
            question: "A critic says federal agencies violate the spirit of the Constitution. Which argument best uses a Federalist Paper to support this view?",
            options: [
              "Agencies act too slowly, which is the lack of energy that Federalist No. 70 warns about in executives",
              "Agencies are too small, which is the danger for republics that Federalist No. 10 describes",
              "Agencies are led by judges who serve for life, which Federalist No. 78 says must be avoided",
              "Agencies make, enforce and judge their own rules, the mix of powers that Federalist No. 47 calls tyranny"
            ],
            correctAnswer: 3,
            explanation: "Madison called the union of legislative, executive and judicial power the definition of tyranny. The other choices misuse the documents: No. 70 is about a single president, No. 10 favors a *large* republic, and No. 78 *supports* life tenure for judges."
          }
        ]
      }
    }
  ]
}
