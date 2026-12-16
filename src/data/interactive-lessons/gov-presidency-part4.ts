export const govPresidencyPart4Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres4-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 4 of 7: Connections and Interactions**

---

In this part you will learn how the president deals with:

- Congress
- the courts
- the federal bureaucracy
- the public and the media

> 🔑 Key idea: A president cannot simply give orders to the rest of the government. Congress controls the money, judges serve for life, and most federal workers keep their jobs when the White House changes hands. Presidents succeed by persuading the people they cannot command.
      `
    },
    {
      id: 'govpres4-content',
      type: 'text' as const,
      content: `
## The President and Congress

Congress holds the **power of the purse**: no federal money can be spent unless Congress appropriates it. The president proposes a budget, but Congress decides. The reverse is also a limit. Under the **Budget and Impoundment Control Act of 1974**, a president generally may not refuse to spend money that Congress has provided. Congress passed the law after President Nixon withheld billions of dollars from programs he disliked.

Congress also uses **oversight**. Committees hold hearings, demand documents and question officials to see whether laws are being carried out as intended.

The strongest check is **impeachment**. The House has impeached three presidents a total of four times: Andrew Johnson in 1868, Bill Clinton in 1998, and Donald Trump in 2019 and 2021. The Senate has never reached the two-thirds vote needed to convict and remove a president. Richard Nixon resigned in 1974 before the full House could vote.

## The President and the Courts

The president influences the courts mainly by choosing judges, who then serve for life. The administration also argues its side in the Supreme Court through the **solicitor general**, a Justice Department lawyer.

The **pardon** is another tool. A president can forgive federal crimes before or after conviction, and no other branch has to approve. There are two firm limits: a pardon covers only *federal* offenses, not state crimes, and it cannot stop an impeachment. In 1974 President Ford pardoned Nixon before any charges were filed.

In the other direction, courts can strike down presidential actions. This is judicial review, the power described in *Marbury v. Madison* (1803).
      `
    },
    {
      id: 'govpres4-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: who can do what**`,
      exercise: {
        questions: [
          {
            question: "A governor is convicted of bribery in *state* court. The president, an old friend, announces a full pardon. Is it valid?",
            options: [
              "No, because a pardon may be issued only before a trial begins",
              "Yes, because the pardon power reaches every crime in the country",
              "Yes, but only if the Senate approves it by a majority vote",
              "No, because the pardon power covers only offenses against the United States"
            ],
            correctAnswer: 3,
            explanation: "Article II lets presidents pardon \"Offences against the United States,\" which means federal crimes. A state conviction is out of reach. Presidents may pardon before or after conviction, and no Senate vote is needed."
          }
        ]
      }
    },
    {
      id: 'govpres4-input',
      type: 'input-boxes' as const,
      content: `**Check: spending the money**`,
      exercise: {
        questions: [
          {
            prompt: "Congress appropriates \\$500 million for highways, and the president simply refuses to spend it. The law of 1974 that limits this is the Budget and ___ Control Act.",
            answer: "Impoundment",
            acceptableAnswers: ["Impoundment", "impoundment", "impoundment control act"],
            hint: "The word means refusing to release money that Congress has provided."
          }
        ]
      }
    },
    {
      id: 'govpres4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Which branch or group is the president mainly trying to influence?**`,
      exercise: {
        dropdowns: [
          {
            label: "Threatening to veto a farm bill unless one section is removed: ___",
            options: ["Congress", "The courts", "The public"]
          },
          {
            label: "Nominating appeals court judges who share the president's views: ___",
            options: ["Congress", "The courts", "The public"]
          }
        ],
        correctAnswers: ["Congress", "The courts"],
        hint1: "The president wants a bill changed before it passes.",
        hint2: "These choices can last for decades."
      }
    },
    {
      id: 'govpres4-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: an impeached president**`,
      exercise: {
        questions: [
          {
            question: "The House impeaches a president by a vote of 230 to 197. The Senate then votes 57 to 43 to convict. What happens?",
            options: [
              "The president leaves office, because both chambers voted against him",
              "The president leaves office, because impeachment itself removes him",
              "The president stays in office, because 57 votes is short of two-thirds",
              "The president stays in office until the Supreme Court reviews the vote"
            ],
            correctAnswer: 2,
            explanation: "Impeachment is only the formal charge. Removal takes a two-thirds vote in the Senate, or 67 votes if all senators are voting. This is close to what happened in the 2021 trial of Donald Trump, when 57 senators voted to convict."
          }
        ]
      }
    },
    {
      id: 'govpres4-content-2',
      type: 'text' as const,
      content: `
## The President and the Bureaucracy

The federal government employs roughly two million civilians. A president fills only about 4,000 of those jobs with political appointees, and more than 1,000 of them need Senate confirmation. Everyone else is hired through the **civil service**, which began with the **Pendleton Act of 1883**. Congress passed it after a disappointed job seeker killed President Garfield. Civil servants are hired for merit and are protected from being fired for political reasons.

So a new president inherits a workforce that he or she did not choose. Presidents try to steer it by appointing agency leaders, issuing executive orders, and using the Office of Management and Budget to review budgets and rules. Agencies may still move slowly, and **iron triangles** (an agency, a congressional committee and an interest group with shared goals) can protect their programs.

For decades some **independent agencies** were shielded further. Laws said that their commissioners could be fired only "for cause." In *Trump v. Slaughter* (2026), the Supreme Court struck down that protection for the Federal Trade Commission. The ruling gives presidents much more control over agencies of this kind. The Federal Reserve was discussed separately, and the College Board still describes it as independent.

## The President and the Public

Theodore Roosevelt called the presidency a **bully pulpit**, meaning an excellent platform for speaking to the nation. Presidents use it to set the agenda. The State of the Union address is broadcast nationally, and social media lets presidents respond to events within minutes.

Public approval matters in Congress too. A popular president usually gets more bills passed, because members fear opposing someone their voters like.
      `
    },
    {
      id: 'govpres4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Check: steering the bureaucracy**`,
      exercise: {
        questions: [
          {
            question: "A new president wants to replace thousands of career scientists at an agency with loyal supporters. What is the main obstacle?",
            options: [
              "The Senate must confirm every employee who works for an agency",
              "The Supreme Court must approve any change in agency staffing",
              "Civil service rules protect merit-based employees from political firing",
              "The agency's workers are elected to fixed terms by the public"
            ],
            correctAnswer: 2,
            explanation: "Most federal jobs are filled by merit, not politics. The president controls the top appointed jobs, only a few thousand out of about two million. Senate confirmation applies to senior posts, not to every worker."
          }
        ]
      }
    },
    {
      id: 'govpres4-input-2',
      type: 'input-boxes' as const,
      content: `**Check: merit, not politics**`,
      exercise: {
        questions: [
          {
            prompt: "Before 1883, presidents often gave government jobs to political supporters. Which act began hiring by merit? The ___ Act.",
            answer: "Pendleton",
            acceptableAnswers: ["Pendleton", "pendleton act", "pendleton civil service act"],
            hint: "It followed the assassination of President Garfield."
          },
          {
            prompt: "A president gives a televised speech urging Americans to care about school safety, and the topic soon leads the news. Theodore Roosevelt's nickname for this platform was the bully ___.",
            answer: "pulpit",
            acceptableAnswers: ["pulpit", "bully pulpit"],
            hint: "It is the raised stand from which a minister speaks."
          }
        ]
      }
    },
    {
      id: 'govpres4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Which tool of control over agencies does this example use?**`,
      exercise: {
        dropdowns: [
          {
            label: "The Office of Management and Budget sends a costly proposed rule back to an agency for changes: ___",
            options: ["Appointing agency leaders", "Issuing an executive order", "Reviewing budgets and rules"]
          }
        ],
        correctAnswers: ["Reviewing budgets and rules"],
        hint1: "OMB is the part of the Executive Office that does this work."
      }
    },
    {
      id: 'govpres4-applied-2',
      type: 'multiple-choice' as const,
      content: `**Apply it: reading data**`,
      exercise: {
        questions: [
          {
            question: "President A averaged 64 percent approval, and Congress passed 72 percent of the bills he backed. President B averaged 39 percent approval, and Congress passed 48 percent. Which conclusion do the data support?",
            options: [
              "Higher approval causes a president's party to win control of Congress",
              "Low approval forces Congress to impeach a president within two years",
              "Higher approval goes along with more success for a president in Congress",
              "Approval ratings have no connection with what happens in Congress"
            ],
            correctAnswer: 2,
            explanation: "The numbers show an association: the more popular president had more success. Two cases cannot prove what caused it, and they say nothing about party control or impeachment."
          }
        ]
      }
    }
  ]
}
