export const govPresidencyPart2Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres2-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 2 of 7: Key Processes**

---

In this part you will learn how presidents use:

- the veto and the pocket veto
- treaties and executive agreements
- appointments
- executive orders and signing statements

> 🔑 Key idea: Some presidential tools need Congress, and some do not. A treaty needs the Senate, but an executive agreement does not. A law needs Congress, but an executive order does not. Acting alone is faster, but whatever one president does alone, the next president can undo alone.
      `
    },
    {
      id: 'govpres2-content',
      type: 'text' as const,
      content: `
## The Veto

When both chambers pass the same bill, it goes to the president, who has **10 days** (not counting Sundays) to act.

| What the president does | What happens |
|---|---|
| Signs the bill | It becomes law |
| Vetoes it and returns it to Congress | It dies unless two-thirds of *each* chamber votes to override |
| Does nothing while Congress stays in session | It becomes law without a signature |
| Does nothing, and Congress adjourns before the 10 days end | It dies. This is a **pocket veto**, and Congress cannot override it |

The president must accept or reject the whole bill. A 1996 law tried to create a line-item veto, which would have let presidents cancel single spending items, but the Supreme Court struck it down in 1998.

Overrides are rare. Of about 2,600 vetoes in American history, Congress has overridden only 112. Because leaders know how hard an override is, the *threat* of a veto is often enough. If the president announces that a certain provision will trigger a veto, Congress may remove it before the bill ever reaches the White House.
      `
    },
    {
      id: 'govpres2-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: the veto**`,
      exercise: {
        questions: [
          {
            question: "The House votes 300 to 135 to override a veto. The Senate votes 64 to 36 to override it. What happens to the bill?",
            options: [
              "The bill becomes law, because both chambers voted to override",
              "The veto stands, because the Senate fell short of two-thirds",
              "The bill becomes law, because the House passed two-thirds",
              "The veto stands, because an override needs three-fourths of each chamber"
            ],
            correctAnswer: 1,
            explanation: "An override needs two-thirds of each chamber. The House cleared that bar (290 of 435), but 64 of 100 senators is below the 67 needed. One chamber alone cannot override a veto."
          }
        ]
      }
    },
    {
      id: 'govpres2-input',
      type: 'input-boxes' as const,
      content: `**Check: the 10-day clock**`,
      exercise: {
        questions: [
          {
            prompt: "Congress passes a bill and stays in session. The president neither signs nor vetoes it. After how many days, not counting Sundays, does it become law?",
            answer: "10",
            acceptableAnswers: ["10", "ten", "10 days"],
            hint: "It is the same clock that matters for a pocket veto."
          },
          {
            prompt: "Congress passes a bill and adjourns three days later. The president never signs it. What is this kind of veto called? A ___ veto.",
            answer: "pocket",
            acceptableAnswers: ["pocket", "pocket veto"],
            hint: "Picture the president slipping the bill into a coat and leaving it there."
          }
        ]
      }
    },
    {
      id: 'govpres2-content-2',
      type: 'text' as const,
      content: `
## Agreements With Other Countries

There are three ways to commit the United States to a deal.

- A **treaty** is negotiated by the president and needs the approval of two-thirds of the Senate. The North Atlantic Treaty that created NATO in 1949 is an example.
- An **executive agreement** is made by the president alone. The Paris climate accord of 2015 is an example. President Obama joined it, President Trump withdrew, President Biden rejoined, and President Trump withdrew again. None of them needed a Senate vote.
- A **congressional-executive agreement** is approved by a simple majority of both chambers, as an ordinary law would be. The U.S.-Mexico-Canada trade agreement (2020) worked this way.

Presidents now make far more executive agreements than treaties, because finding 67 votes in the Senate is so difficult. The price is stability. A treaty is harder to undo.

## Appointments

The president nominates Cabinet secretaries, ambassadors and federal judges, and the Senate must confirm them by majority vote. White House staff, such as the chief of staff, do not need confirmation.

Confirmation is a real check. In 1987 the Senate rejected Robert Bork for the Supreme Court. In 2016 the Republican Senate refused even to hold a hearing for Merrick Garland, President Obama's nominee, for the rest of Obama's term. The Constitution requires "Advice and Consent" but sets no deadline for giving it.

Judges deserve special attention. They serve for life, so the College Board calls judicial appointments a president's longest-lasting influence.
      `
    },
    {
      id: 'govpres2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each deal to the approval it needs.**`,
      exercise: {
        dropdowns: [
          {
            label: "A defense treaty with a new ally: ___",
            options: ["Two-thirds of the Senate", "No vote in Congress", "A simple majority of both chambers"]
          },
          {
            label: "An executive agreement to share weather data with Canada: ___",
            options: ["Two-thirds of the Senate", "No vote in Congress", "A simple majority of both chambers"]
          },
          {
            label: "A trade deal submitted to Congress as an ordinary bill: ___",
            options: ["Two-thirds of the Senate", "No vote in Congress", "A simple majority of both chambers"]
          }
        ],
        correctAnswers: ["Two-thirds of the Senate", "No vote in Congress", "A simple majority of both chambers"],
        hint1: "Article II, Section 2 sets this rule for treaties.",
        hint2: "The president makes these alone, which is why they are common.",
        hint3: "It is passed the same way a regular law is passed."
      }
    },
    {
      id: 'govpres2-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: a stalled nomination**`,
      exercise: {
        questions: [
          {
            question: "The president belongs to one party, and the other party controls the Senate. The president nominates a Supreme Court justice, and the Senate holds no hearing for 10 months. Which conclusion is best supported?",
            options: [
              "The Senate can block a nominee by refusing to act, because the Constitution sets no deadline",
              "The Senate has broken the Constitution, because a hearing must be held within 90 days",
              "The nominee takes the seat automatically, because the Senate failed to vote the nominee down",
              "The House may confirm the nominee instead, because the Senate gave up its role"
            ],
            correctAnswer: 0,
            explanation: "The Senate must consent before a justice can serve, and nothing in the Constitution forces it to vote. Divided government makes this kind of conflict more likely. The House has no role in confirmations."
          }
        ]
      }
    },
    {
      id: 'govpres2-content-3',
      type: 'text' as const,
      content: `
## Executive Orders

An **executive order** directs the executive branch. Its authority comes from the Vesting and Take Care Clauses or from a law in which Congress gave the president some discretion.

Some orders changed the country. Executive Order 9066 (Franklin Roosevelt, 1942) led to the imprisonment of Japanese Americans. Executive Order 9981 (Harry Truman, 1948) desegregated the armed forces.

An executive order can be stopped in three ways:

1. **A court can strike it down.** In 1952 the Supreme Court ruled that President Truman could not seize the nation's steel mills, because neither the Constitution nor any law authorized it.
2. **Congress can pass a law** that reverses it, or refuse to fund it.
3. **A later president can revoke it.** This is the most common ending. New presidents often cancel some of their predecessor's orders on their first day.

## Signing Statements

A **signing statement** is a message the president issues while signing a bill. It may simply praise the bill. It may also say that the president reads one section narrowly or believes a section is unconstitutional. Critics say this lets presidents ignore parts of laws they sign. Defenders say it openly tells Congress and the public how the law will be carried out. Either way, the whole bill still becomes law.
      `
    },
    {
      id: 'govpres2-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: limits on executive orders**`,
      exercise: {
        questions: [
          {
            question: "A president issues an executive order creating a new national sales tax. No law authorizes it. Why would a court probably strike it down?",
            options: [
              "An order takes effect only after the Senate approves it by a two-thirds vote",
              "An order may be used only during a war that Congress has declared",
              "An order must rest on the Constitution or a law, and the power to tax belongs to Congress",
              "An order can direct state governments but cannot apply to federal agencies"
            ],
            correctAnswer: 2,
            explanation: "Executive orders need a legal basis. Article I gives Congress the power to tax, so without a law delegating that power the order has none. This is the same problem that doomed the steel mill seizure in 1952. Orders do not need Senate approval or a declared war."
          }
        ]
      }
    },
    {
      id: 'govpres2-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the tool**`,
      exercise: {
        questions: [
          {
            prompt: "While signing a defense bill, the president publishes a message saying that he will interpret one section narrowly because it intrudes on his power as commander in chief. This message is a signing ___.",
            answer: "statement",
            acceptableAnswers: ["statement", "statements", "signing statement"],
            hint: "It explains the president's interpretation, but it does not change the text of the law."
          }
        ]
      }
    },
    {
      id: 'govpres2-applied-2',
      type: 'multiple-choice' as const,
      content: `**Apply it: policy that swings**`,
      exercise: {
        questions: [
          {
            question: "President A orders agencies to weigh climate effects when they approve construction projects. President B cancels the order on her first day. What does this show about executive orders?",
            options: [
              "They become permanent law once issued, so President B needed an act of Congress",
              "They need Senate approval, so President B must have won a confirmation vote",
              "They expire when a president leaves office, so President B had nothing to cancel",
              "They let presidents act without Congress, but a successor can reverse them just as quickly"
            ],
            correctAnswer: 3,
            explanation: "Acting alone is fast, but it does not last unless the next president agrees. Orders stay in effect until they are revoked, struck down or overridden by law. They do not expire on their own and do not need the Senate."
          }
        ]
      }
    }
  ]
}
