export const govSeparationOfPowersPart5Data = {
  topicSlug: 'gov-separation-of-powers',
  sections: [
    {
      id: 'govsep5-intro',
      type: 'text' as const,
      content: `
# ⚖️ Separation of Powers

**Part 5 of 7: Change Over Time**

---

In this part you will follow the balance of power through four periods:

- the early republic
- the Civil War and Reconstruction
- the New Deal through the Cold War
- Watergate to today

> 🔑 Key idea: The words of Articles I, II and III have hardly changed. What has changed is how the branches use them. Crises usually help the president, and public anger at an abuse of power usually helps Congress and the courts.
      `
    },
    {
      id: 'govsep5-content',
      type: 'text' as const,
      content: `
## The Early Republic

Congress was the leading branch in most early years, but two developments strengthened the others.

**The courts gained a voice.** Under Chief Justice John Marshall, the Supreme Court established judicial review in *Marbury v. Madison* (1803). In *McCulloch v. Maryland* (1819), it upheld Congress's implied powers and ruled that states cannot tax the national government.

**The veto gained force.** Andrew Jackson, president from 1829 to 1837, vetoed more bills than all six presidents before him combined. He vetoed bills because he disagreed with the policy, not only because he thought they were unconstitutional. After Jackson, Congress had to consider the president's wishes while it wrote laws.

## The Civil War and Reconstruction

Abraham Lincoln expanded presidential power more than anyone before him. He blockaded Southern ports and suspended *habeas corpus* before Congress had acted. Later he issued the Emancipation Proclamation as a war measure.

After Lincoln's death, the balance swung to Congress. The Republican majority wanted strong protection for formerly enslaved people, and President Andrew Johnson did not. Congress overrode his vetoes, sent the 14th Amendment to the states, and passed a law limiting his power to fire officials. When he fired his secretary of war anyway, the House impeached him in 1868. The Senate fell one vote short of removing him.

Notice the pattern: a president gained power in a crisis, and then Congress took some of it back.
      `
    },
    {
      id: 'govsep5-input',
      type: 'input-boxes' as const,
      content: `**Check: early changes**`,
      exercise: {
        questions: [
          {
            prompt: "Congress learned to ask what the president wanted *before* passing a bill, because Andrew Jackson used one power so often. What was it?",
            answer: "veto",
            acceptableAnswers: ["veto", "the veto", "vetoes", "veto power"],
            hint: "He used it 12 times."
          }
        ]
      }
    },
    {
      id: 'govsep5-content-2',
      type: 'text' as const,
      content: `
## The New Deal Through the Cold War

During the Great Depression, Congress passed sweeping laws to regulate business, labor and farming, and it gave new agencies the job of carrying them out. The Supreme Court resisted at first and struck down several programs. In 1937 President Franklin Roosevelt proposed adding up to six justices. The plan failed. But that same spring, one justice who had often voted against such laws began voting to uphold them. People called it "the switch in time that saved nine." From then on, the Court allowed much broader federal regulation of the economy.

Roosevelt also won four presidential elections. In response, the **22nd Amendment** (1951) limited presidents to two.

World War II and the Cold War pushed more power to the White House. Presidents commanded a large permanent military and new intelligence agencies, and they fought in Korea and Vietnam without declarations of war.

## Watergate to Today

In 1973 and 1974, anger over Vietnam and the Watergate scandal led Congress to act. The **War Powers Resolution (1973)**, passed over Nixon's veto, says a president must notify Congress within 48 hours of sending forces into hostilities and must withdraw them within 60 to 90 days without approval. The **Budget and Impoundment Control Act (1974)** limits a president's ability to withhold money.

Presidential power grew again after September 11, 2001, when Congress approved broad authority to fight terrorism. Since then, gridlock in Congress has pushed presidents of both parties toward executive orders.

The courts remain active referees. In 2023 the Supreme Court struck down President Biden's plan to cancel student loans. In 2026 it ruled that President Trump could not use an emergency powers law to impose tariffs. In both cases the question was the one from the steel mills in 1952: did Congress authorize this?

> 🔑 Key takeaway: Expect a pendulum. Crisis pushes power toward the president, and backlash pulls part of it back.
      `
    },
    {
      id: 'govsep5-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: turning points**`,
      exercise: {
        questions: [
          {
            question: "What changed in 1937 after President Roosevelt proposed adding justices?",
            options: [
              "The Court grew to 15 justices, and the new members upheld the New Deal laws",
              "The Court struck down the New Deal completely, and Congress repealed its programs",
              "The Court lost the power of judicial review, and Congress took over that role",
              "The Court began upholding New Deal laws, although Congress rejected his plan"
            ],
            correctAnswer: 3,
            explanation: "The plan failed, and the Court stayed at nine. But a shift in votes meant that economic regulation was now upheld. The Court kept judicial review."
          },
          {
            question: "Which sequence shows the \"pendulum\" between the branches?",
            options: [
              "Presidents expand war powers in Vietnam, and Congress passes the War Powers Resolution",
              "Jackson vetoes the bank bill, and Lincoln later issues the Emancipation Proclamation",
              "Marshall establishes judicial review, and the Court later upholds implied powers",
              "Congress passes New Deal laws, and Congress later passes the Civil Rights Act"
            ],
            correctAnswer: 0,
            explanation: "A pendulum swings one way and then back. Presidents gained power in Vietnam, and Congress tried to take some back. The other pairs show power moving in the same direction or involve only one branch."
          }
        ]
      }
    },
    {
      id: 'govsep5-input-2',
      type: 'input-boxes' as const,
      content: `**Check: the War Powers Resolution**`,
      exercise: {
        questions: [
          {
            prompt: "A president sends troops into combat on Monday morning. Within how many hours must he notify Congress?",
            answer: "48",
            acceptableAnswers: ["48", "48 hours", "forty-eight"],
            hint: "It is two days."
          },
          {
            prompt: "Which amendment, ratified in 1951, shows concern about presidents holding power too long? Give its number.",
            answer: "22nd",
            acceptableAnswers: ["22nd", "22", "Twenty-Second", "twenty second", "22nd Amendment"],
            hint: "It followed Franklin Roosevelt's four election victories and limits presidents to two."
          }
        ]
      }
    },
    {
      id: 'govsep5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which branch gained power in each period?**`,
      exercise: {
        dropdowns: [
          {
            label: "The Marshall Court establishes judicial review (1803): ___",
            options: ["The courts", "Congress", "The president"]
          },
          {
            label: "The House impeaches Andrew Johnson, and his vetoes are overridden (1866 to 1868): ___",
            options: ["The courts", "Congress", "The president"]
          },
          {
            label: "After the attacks of September 11, broad authority to fight terrorism is approved (2001): ___",
            options: ["The courts", "Congress", "The president"]
          }
        ],
        correctAnswers: ["The courts", "Congress", "The president"],
        hint1: "Think about who may now strike down laws.",
        hint2: "The legislature was setting Reconstruction policy.",
        hint3: "Congress handed authority to the commander in chief.",
        explanation: "Marshall strengthened the courts, Reconstruction strengthened Congress, and the response to September 11 strengthened the president."
      }
    },
    {
      id: 'govsep5-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: causes of change**`,
      exercise: {
        questions: [
          {
            question: "Why does the Supreme Court decide more disputes over government power today than it did in 1800?",
            options: [
              "National laws and agencies now affect far more of daily life, so more people challenge them",
              "The justices now face reelection, so they accept more cases to please the voters",
              "An amendment in 1937 gave the Court the power to settle disputes between branches",
              "Congress now refers every major bill to the Court before it takes a final vote"
            ],
            correctAnswer: 0,
            explanation: "As government grew, so did the number of rules that someone might challenge. Justices are not elected, no such amendment exists, and the Court decides real cases instead of advising Congress."
          },
          {
            question: "How can polarization lead presidents to rely more on executive orders?",
            options: [
              "When Congress is gridlocked, the Constitution transfers lawmaking to the president",
              "When Congress is gridlocked, presidents act alone because new laws are unlikely to pass",
              "When voters are polarized, courts stop reviewing the president's executive orders",
              "When voters are polarized, Congress passes more laws and needs help enforcing them"
            ],
            correctAnswer: 1,
            explanation: "Gridlock makes legislation hard to pass, so presidents turn to tools that need no vote. The Constitution does not transfer lawmaking power, and courts still review orders."
          }
        ]
      }
    }
  ]
}
