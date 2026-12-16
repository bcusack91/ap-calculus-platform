export const govSeparationOfPowersPart3Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep3-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 3 of 7: Patterns and Examples**

---

In this part you will learn:

- what famous conflicts between the branches teach
- how impeachment works in practice
- why dividing power gives citizens many ways to influence policy

> 🔑 Key idea: Conflict between the branches is not a sign that the system has broken. It is how the system was designed to work.
      `
    },
    {
      id: 'govsep3-content',
      type: 'text' as const,
      content: `
## Five Conflicts and What They Show

**1. Jackson and the Cherokee (1832).** In *Worcester v. Georgia*, the Supreme Court ruled that Georgia's laws had no force on Cherokee land. Georgia ignored the ruling, and President Andrew Jackson did nothing to make it obey. A famous line is often attributed to Jackson: "John Marshall has made his decision; now let him enforce it." Historians doubt that he said it, but it captures the point. *Lesson: courts depend on others to carry out their rulings.*

**2. FDR and the Court (1937).** The Supreme Court struck down several New Deal laws. President Roosevelt asked Congress to let him add up to six justices. Congress refused. Meanwhile the Court began upholding New Deal laws. *Lesson: pressure can influence the Court, but Congress can also protect it.*

**3. Truman and the steel mills (1952).** To prevent a strike during the Korean War, President Truman seized the nation's steel mills. The Court ruled that he had no authority to do so, because neither the Constitution nor Congress had given it to him. *Lesson: even in wartime, a president needs a legal source of power.*

**4. Nixon and the tapes (1974).** President Nixon claimed that **executive privilege** let him keep White House recordings secret. The Court unanimously ordered him to hand them over to the Watergate prosecutor. *Lesson: the president is not above the law.*

**5. The Senate and Robert Bork (1987).** President Reagan nominated Bork to the Supreme Court. After televised hearings about his views, the Senate rejected him, 42 to 58. *Lesson: "advice and consent" is a real check.*
      `
    },
    {
      id: 'govsep3-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: what each conflict shows**`,
      exercise: {
        questions: [
          {
            question: "During a war, a president takes control of all the nation's railroads to keep workers from striking. Congress has passed no law allowing it. Which earlier conflict gives the best precedent for challenging him?",
            options: [
              "The 1974 tapes ruling, because that case was also about keeping secrets",
              "The 1952 steel mills ruling, because that seizure also had no law behind it",
              "The 1832 Cherokee ruling, because that case was also about state power",
              "The 1937 court-packing plan, because that plan also took place in wartime"
            ],
            correctAnswer: 1,
            explanation: "Truman argued that a wartime strike justified seizing the mills, and the Court said he needed authority from the Constitution or from Congress. The other conflicts involved different questions, and the 1937 plan came before the war."
          },
          {
            question: "Georgia ignored the Supreme Court in 1832, and the president did not step in. Which limit on the judicial branch does this show?",
            options: [
              "Courts may hear only the cases that Congress or the president refers to them",
              "Courts may review laws passed by Congress but not by a state",
              "Courts rely on the executive branch and others to enforce their rulings",
              "Courts must ask the president before they announce a ruling"
            ],
            correctAnswer: 2,
            explanation: "Courts have neither an army nor a budget of their own, so a ruling works only if other officials carry it out. Courts can review state laws, and they do not need permission from Congress or the president to rule."
          }
        ]
      }
    },
    {
      id: 'govsep3-input',
      type: 'input-boxes' as const,
      content: `**Check: key terms**`,
      exercise: {
        questions: [
          {
            prompt: "A president says some conversations with advisers may be kept from courts and Congress. Name this claim: executive ___.",
            answer: "privilege",
            acceptableAnswers: ["privilege", "executive privilege"],
            hint: "The Court said in 1974 that it is not absolute."
          },
          {
            prompt: "The Senate must give \"Advice and ___\" before a nominee can take office.",
            answer: "Consent",
            acceptableAnswers: ["Consent", "consent", "advice and consent"],
            hint: "It means approval."
          }
        ]
      }
    },
    {
      id: 'govsep3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which check does each example show?**`,
      exercise: {
        dropdowns: [
          {
            label: "A court blocks a president from taking over private businesses: ___",
            options: ["Judicial review", "Senate confirmation", "Power of the purse", "Veto"]
          },
          {
            label: "Senators question a nominee and then vote no: ___",
            options: ["Judicial review", "Senate confirmation", "Power of the purse", "Veto"]
          },
          {
            label: "Congress refuses to fund a new immigration program: ___",
            options: ["Judicial review", "Senate confirmation", "Power of the purse", "Veto"]
          }
        ],
        correctAnswers: ["Judicial review", "Senate confirmation", "Power of the purse"],
        hint1: "A court is deciding whether an action fits the Constitution.",
        hint2: "This is what happened to Robert Bork.",
        hint3: "No money means no program.",
        explanation: "Courts review actions, the Senate confirms nominees, and Congress controls spending."
      }
    },
    {
      id: 'govsep3-content-2',
      type: 'text' as const,
      content: `
## Impeachment and Removal

Impeachment is the Constitution's answer to an official who abuses power. It has two steps:

1. **The House impeaches.** A majority vote formally charges the official, much like an indictment.
2. **The Senate holds a trial.** It takes two-thirds to convict and remove.

Three presidents have been impeached: Andrew Johnson (1868), Bill Clinton (1998) and Donald Trump (2019 and 2021). All were acquitted by the Senate. Johnson survived by a single vote. Richard Nixon was never impeached. He resigned in 1974 after a House committee approved charges against him.

The high bar for conviction is deliberate. A simple majority could remove a president just for belonging to the other party.

## Who Gains Power, and When?

Look at the long run and a pattern appears. **Crises move power toward the president:** the Civil War, the Great Depression, World War II and the attacks of September 11, 2001. **Scandals and unpopular wars move some of it back:** after Vietnam and Watergate, Congress passed the War Powers Resolution (1973) and the Budget and Impoundment Control Act (1974).

## Multiple Access Points

Dividing power has another effect that the exam asks about often. It gives people many places to influence policy, called **multiple access points**. Imagine an environmental group that loses a vote in Congress. It can still ask an agency for a stronger rule, sue in federal court, or work with state governments.

The same feature makes change slow. Opponents have many places to block a policy too.

> 🔑 Key takeaway: Use conflicts as evidence. Name the check, say which branch used it, and explain the result.
      `
    },
    {
      id: 'govsep3-input-2',
      type: 'input-boxes' as const,
      content: `**Check: the first step**`,
      exercise: {
        questions: [
          {
            prompt: "The House votes 220 to 210 to charge a federal judge with taking bribes. The judge has not been removed, but he has been ___.",
            answer: "impeached",
            acceptableAnswers: ["impeached", "Impeached", "impeach"],
            hint: "This is the first of two steps. A Senate trial comes next."
          }
        ]
      }
    },
    {
      id: 'govsep3-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: patterns of power**`,
      exercise: {
        questions: [
          {
            question: "A teachers' group cannot get Congress to pass an education bill. It then persuades the Department of Education to change a rule and files a lawsuit against a related state policy. What does this show?",
            options: [
              "Divided power lets interest groups vote inside each branch of government",
              "Divided power creates several access points where groups can influence policy",
              "Divided power keeps interest groups from influencing any branch but Congress",
              "Divided power requires every branch to approve a policy before it takes effect"
            ],
            correctAnswer: 1,
            explanation: "The group lost in one place and moved to others: an agency and the courts. Groups have influence, not votes. And policies do not need approval from every branch."
          },
          {
            question: "Which development would most likely shift power from the president *back* to Congress?",
            options: [
              "A foreign enemy launches a surprise attack on the United States",
              "A banking collapse leaves millions of people without jobs",
              "A scandal reveals that the president secretly broke the law",
              "A pandemic requires quick decisions about public health"
            ],
            correctAnswer: 2,
            explanation: "Crises that need quick action tend to strengthen the president, as in 1861, 1933 and 2001. Scandals have the opposite effect. Watergate led Congress to pass laws limiting presidential power."
          }
        ]
      }
    }
  ]
}
