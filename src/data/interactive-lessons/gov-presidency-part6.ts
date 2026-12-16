export const govPresidencyPart6Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres6-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 6 of 7: Problem-Solving Workshop**

---

In this part you will practice:

- four questions that work on any question about presidential power
- a full example: the 2011 airstrikes in Libya
- planning an argument essay with required documents

> 🔑 Key idea: When the exam describes something a president did, do not start with whether you approve. Start with *where the power came from* and *who could stop it*.
      `
    },
    {
      id: 'govpres6-content',
      type: 'text' as const,
      content: `
## Four Questions to Ask

**1. What is the source of the power?** Look for words in Article II, such as commander in chief or the Take Care Clause. If there are none, ask whether Congress passed a law that delegates the power. Executive orders need one or the other.

**2. What has Congress done?** This tells you how strong the president's position is.

- If Congress *authorized* the action, the president is on the strongest ground.
- If Congress has *said nothing*, the outcome is uncertain, and conflict is likely.
- If Congress has *forbidden* the action, the president is on the weakest ground.

**3. Is the power formal or informal?** Formal powers are in the Constitution: the veto, treaties, appointments, pardons and command of the military. Informal powers include executive orders, executive agreements, signing statements and persuasion.

**4. Who can check it?** Congress can use the power of the purse, oversight, an override or impeachment. Courts can strike the action down. The Senate can reject treaties and nominees. Voters can choose someone else.

Try the questions on the steel mills case. In 1952, during the Korean War, President Truman seized the nation's steel mills to prevent a strike. *Source:* he claimed executive and commander-in-chief power. *Congress:* no law authorized the seizure, and Congress had earlier rejected giving presidents that power. *Check:* the Supreme Court ruled against him, and he returned the mills.
      `
    },
    {
      id: 'govpres6-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: how strong is the president's position?**`,
      exercise: {
        questions: [
          {
            question: "Congress passes a law, over the president's veto, banning the sale of fighter jets to a certain country. The president orders the sale anyway and cites his foreign policy powers. How strong is his legal position?",
            options: [
              "Very strong, because foreign policy belongs to the president alone",
              "Very weak, because Congress has forbidden the exact action he took",
              "Uncertain, because Congress has not said anything about the sale",
              "Very strong, because a veto cancels a law even after it is overridden"
            ],
            correctAnswer: 1,
            explanation: "A president is on the weakest ground when acting against a law. Once two-thirds of each chamber overrides a veto, the bill is law. Congress also has powers over foreign trade, so foreign policy is shared."
          }
        ]
      }
    },
    {
      id: 'govpres6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: Libya, 2011

In March 2011, President Obama ordered airstrikes in Libya as part of a NATO operation to protect civilians. The United Nations Security Council had approved it. Congress had not. The War Powers Resolution limits unauthorized hostilities to 60 days, plus up to 30 more to withdraw. The operation lasted longer. The administration argued that the limit did not apply, because American forces were not in ground combat and faced little risk.

**1. Source of the power.** The president relied on his role as commander in chief. A UN vote does not replace a vote by Congress under the Constitution.

**2. What did Congress do?** It sent a mixed message. In June 2011 the House passed a resolution criticizing the president for not seeking approval. Later that month it voted down a measure to authorize the operation, and it also voted down a bill to limit the money for it.

**3. Formal or informal?** Ordering the strikes was a use of a formal power. Persuading allies, Congress and the public was informal.

**4. Who could check it?** Congress could have cut off funds but chose not to. Some House members sued, and a federal judge dismissed the case. Courts usually avoid disputes over war powers.

**What it shows:** The Constitution splits war powers. Congress declares war and pays for it, and the president commands. When Congress cannot agree on a response, the president usually gets to decide.
      `
    },
    {
      id: 'govpres6-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: checks on the Libya operation**`,
      exercise: {
        questions: [
          {
            question: "Which step would have been the strongest check Congress could use to end the Libya operation?",
            options: [
              "Asking the United Nations to withdraw its approval of the operation",
              "Passing a law that cut off money for it, even if the president vetoed the law",
              "Voting in one chamber to criticize the president for not asking",
              "Ordering the generals directly to bring the aircraft home"
            ],
            correctAnswer: 1,
            explanation: "The power of the purse is Congress's strongest tool, because operations cannot continue without money. A veto could be overridden by two-thirds of each chamber. A resolution of criticism has no legal force, and Congress does not command the troops."
          }
        ]
      }
    },
    {
      id: 'govpres6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Classify each action.**`,
      exercise: {
        dropdowns: [
          {
            label: "Ordering Navy ships to the coast of an ally under attack: ___",
            options: ["Formal power: commander in chief", "Formal power: appointment", "Informal power: executive agreement", "Informal power: persuasion"]
          },
          {
            label: "Calling undecided senators to win their votes for a bill: ___",
            options: ["Formal power: commander in chief", "Formal power: appointment", "Informal power: executive agreement", "Informal power: persuasion"]
          }
        ],
        correctAnswers: ["Formal power: commander in chief", "Informal power: persuasion"],
        hint1: "This uses the president's role as head of the armed forces.",
        hint2: "Nothing in the Constitution grants this power, but every president relies on it."
      }
    },
    {
      id: 'govpres6-content-3',
      type: 'text' as const,
      content: `
## Planning an Argument Essay

Here is a practice prompt: *"Develop an argument about whether presidents should be able to use military force without approval from Congress. Use at least one piece of evidence from a required document."*

First match the documents to the sides.

| Document | Side it helps | Why |
|---|---|---|
| Federalist No. 70 | Presidents should act | Energy in the executive is "essential to the protection of the community against foreign attacks" |
| Constitution, Article II | Presidents should act | The president is commander in chief |
| Constitution, Article I | Congress should decide | Congress has the power to declare war |
| Federalist No. 51 | Congress should decide | "Ambition must be made to counteract ambition" |
| Brutus No. 1 | Congress should decide | Warns that those given power tend to expand it |

Then write the pieces that earn points:

- **Claim:** take one side and say why. *"Presidents should need approval from Congress, because the framers divided war powers to keep one person from starting a war alone."*
- **Evidence:** use two pieces. At least one must come from a document listed in the prompt. The other can be another document or an example such as Libya.
- **Reasoning:** explain *how* each piece supports the claim. Do not just quote it.
- **Response to the other side:** name the best opposing argument and answer it. *"Hamilton was right that a crisis needs speed. But the War Powers Resolution already gives presidents 60 days."*
      `
    },
    {
      id: 'govpres6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: match the document to the claim**`,
      exercise: {
        questions: [
          {
            question: "A student argues that only one person can respond quickly enough to a sudden attack. Which quotation best supports the claim?",
            options: [
              "\"Ambition must be made to counteract ambition. The interest of the man must be connected with the constitutional rights of the place\"",
              "\"Energy in the Executive is a leading character in the definition of good government\"",
              "\"The Congress shall have Power . . . To declare War\"",
              "\"The judiciary . . . may truly be said to have neither FORCE nor WILL, but merely judgment\""
            ],
            correctAnswer: 1,
            explanation: "Hamilton's line from Federalist No. 70 supports quick action by a single executive. The line about ambition (Federalist No. 51) supports checks, Article I supports Congress, and the line about the judiciary comes from Federalist No. 78."
          }
        ]
      }
    },
    {
      id: 'govpres6-input',
      type: 'input-boxes' as const,
      content: `**Check: the tools you need**`,
      exercise: {
        questions: [
          {
            prompt: "A president joins a climate accord without asking the Senate to vote. What kind of deal is this? An executive ___.",
            answer: "agreement",
            acceptableAnswers: ["agreement", "executive agreement", "agreements"],
            hint: "It is informal, unlike a treaty."
          },
          {
            prompt: "A student needs a document that defends a single, energetic executive. Which Federalist Paper should she cite? Give its number.",
            answer: "70",
            acceptableAnswers: ["70", "No. 70", "Federalist 70", "Federalist No. 70"],
            hint: "Alexander Hamilton wrote it."
          },
          {
            prompt: "Congress opposes a president's plan and refuses to provide money for it. This check is called the power of the ___.",
            answer: "purse",
            acceptableAnswers: ["purse", "power of the purse"],
            hint: "It is something that holds money."
          }
        ]
      }
    },
    {
      id: 'govpres6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Classify one more action.**`,
      exercise: {
        dropdowns: [
          {
            label: "Choosing a new secretary of state and sending the name to the Senate: ___",
            options: ["Formal power: commander in chief", "Formal power: appointment", "Informal power: executive agreement", "Informal power: persuasion"]
          }
        ],
        correctAnswers: ["Formal power: appointment"],
        hint1: "Article II, Section 2 describes both the choice and the Senate's role."
      }
    },
    {
      id: 'govpres6-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: build the essay**`,
      exercise: {
        questions: [
          {
            question: "A student's thesis is: \"Presidents should be free to use force without Congress, because crises demand speed.\" Which sentence adds reasoning to the evidence from Federalist No. 70?",
            options: [
              "Federalist No. 70 was written by Alexander Hamilton in 1788 and first printed in a New York newspaper for voters",
              "Because one leader can decide in hours what 535 members would debate for weeks, Hamilton's energy protects the nation",
              "Hamilton uses the word \"energy\" several times and lists four ingredients that an executive ought to have",
              "Many presidents have used military force, including in Korea, Vietnam, Iraq, Kosovo, Libya and Syria since 1950"
            ],
            correctAnswer: 1,
            explanation: "Reasoning explains how evidence proves the claim. The correct sentence connects Hamilton's idea of energy to the need for speed. The others give background, a summary or a list, but no link to the thesis."
          },
          {
            question: "Which sentence best responds to an opposing view in that essay?",
            options: [
              "Some people agree with this view and some people disagree, so the question remains a matter of personal opinion for each voter",
              "Critics say Article I lets only Congress declare war, but a president must be able to repel an attack before Congress can meet",
              "In addition, Article II makes the president commander in chief, which is another reason that presidents should be free to act",
              "In conclusion, presidents should be free to use military force without Congress, because crises demand speed"
            ],
            correctAnswer: 1,
            explanation: "A strong response states the other side's best point and then answers it. Saying that opinions differ answers nothing, more support for your own side is not a response, and repeating the thesis adds nothing."
          }
        ]
      }
    }
  ]
}
