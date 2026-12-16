export const govConstitutionalFoundationsPart6Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst6-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 6 of 7: Problem-Solving Workshop**

---

| In this part |
|---|
| How to use a founding document as evidence |
| What each Unit 1 document is good for |
| How the argument essay is scored |
| Mistakes that cost points |

> 🔑 Key idea: The exam does not ask you to recite documents. It asks you to use them. A document counts as evidence only when you say what it argues and connect that argument to your claim.
      `
    },
    {
      id: 'govconst6-content',
      type: 'text' as const,
      content: `
## Using a Document in Three Steps

1. **Name the argument.** Say what the author claims, not only what the document is about.
2. **Connect it.** Explain how that claim applies to the situation in the question.
3. **Test it.** Ask which other document would disagree. That gives you the opposing view for your essay.

**Example.** *Should Congress set a national standard for what public schools teach?*

| Step | Weak version | Strong version |
|---|---|---|
| Name | "Brutus No. 1 was an Anti-Federalist document." | "Brutus No. 1 argues that a distant national government cannot represent local people and will absorb the states' powers." |
| Connect | "This relates to schools." | "A national standard would move a decision that states have always made to lawmakers far from the classroom." |
| Test | (nothing) | "Federalist No. 10 answers that a large republic hears more voices, so one local majority cannot control what is taught." |
      `
    },
    {
      id: 'govconst6-check-steps',
      type: 'multiple-choice' as const,
      content: `**Quick check: strong or weak evidence?**`,
      exercise: {
        questions: [
          {
            question: 'An essay argues that the President should not start a trade war without Congress. Which sentence uses a founding document most effectively?',
            options: [
              'Federalist No. 51 says each branch must be able to resist the others, so one person should not control trade policy alone',
              'Federalist No. 51 was written by James Madison in 1788 and is one of the most important documents in American history',
              'Federalist No. 51 agrees with me that trade wars are harmful, because Madison believed strongly in free trade',
              'Federalist No. 51 is about the branches of government, and trade policy also involves the branches of government'
            ],
            correctAnswer: 0,
            explanation: "The strong sentence states the document's argument and ties it to the claim. Giving the author and date is only background. Madison says nothing about trade wars in Federalist No. 51, so that sentence misuses the document. Saying that two things are both about the branches names a topic, not an argument."
          }
        ]
      }
    },
    {
      id: 'govconst6-content-2',
      type: 'text' as const,
      content: `
## What Each Unit 1 Document Is Good For

| Document | Core argument | Use it when the question is about... |
|---|---|---|
| **Declaration of Independence** (1776) | People have natural rights, and government rests on consent | Equality, protest, popular sovereignty |
| **Articles of Confederation** (1781) | A league of states with a weak center | Why a national government needs the power to tax, enforce laws and regulate trade |
| **Constitution** (1787) | Divided and limited powers | Almost anything. Name a specific clause |
| **Federalist No. 10** (1787) | A large republic controls factions | Interest groups, parties, majority rule |
| **Brutus No. 1** (1787) | A large republic cannot represent its people | Limits on federal power, states' rights |
| **Federalist No. 39** (1788) | The new government is partly national and partly federal | Federalism |
| **Federalist No. 51** (1788) | Divided power protects liberty | Vetoes, oversight, impeachment, two-chamber Congress |
| **Gettysburg Address** (1863) | The nation is dedicated to equality and popular sovereignty | Civil rights, democratic ideals |

The other five required documents come up in later units: *Federalist No. 70* (a strong single executive), *Federalist No. 78* (independent courts), the Emancipation Proclamation, "Letter from a Birmingham Jail," and the core principles of Adam Smith's *The Wealth of Nations* (free enterprise).

**Pairs that argue with each other:** Federalist No. 10 and Brutus No. 1 disagree about a large republic. Federalist No. 70 praises an energetic president, while Federalist No. 51 explains why every branch must be checked.
      `
    },
    {
      id: 'govconst6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: choosing a document**`,
      exercise: {
        questions: [
          {
            question: 'A president commits the country to a major international agreement and says the Senate does not need to vote on it. Which required document gives critics the strongest argument against this claim?',
            options: [
              'Federalist No. 51, which argues that each branch must be able to check the ambition of the others',
              'Federalist No. 70, which argues that a single energetic executive can act quickly and take responsibility',
              'Federalist No. 10, which argues that a large republic limits the harm that factions can do',
              'Brutus No. 1, which argues that executive agreements are binding on every state'
            ],
            correctAnswer: 0,
            explanation: 'Article II gives the Senate a vote on treaties, and Federalist No. 51 explains why such checks matter: each branch needs tools to resist the others. Federalist No. 70 defends an energetic executive, which would help the President. Federalist No. 10 is about factions and does not give treaty decisions to the House, and Brutus No. 1 does not discuss executive agreements.'
          },
          {
            question: 'A federal law requires state and local governments to make all public buildings accessible to people with disabilities and provides no money to pay for the changes. Which required document gives opponents their strongest argument?',
            options: [
              "Brutus No. 1, which warns that the Necessary and Proper and Supremacy Clauses would let the national government absorb the states' own powers",
              'Federalist No. 78, which argues that courts must defer to Congress whenever a federal statute imposes duties on the states',
              'Federalist No. 51, which argues that federalism lets the national government require the states to carry out its policies',
              "The Articles of Confederation, which let Congress order state officials to carry out national laws and so offer a precedent for the statute's requirements"
            ],
            correctAnswer: 0,
            explanation: 'Brutus No. 1 warned that broad national powers would let Congress take over decisions that belong to the states. A requirement placed on the states without money to pay for it, called an unfunded mandate, fits that warning. Federalist No. 78 defends independent courts, not deference to Congress. Federalist No. 51 treats two levels of government as a protection for the people, and under the Articles Congress could not compel the states.'
          }
        ]
      }
    },
    {
      id: 'govconst6-input',
      type: 'input-boxes' as const,
      content: `**Name the document**`,
      exercise: {
        questions: [
          {
            prompt: 'You are writing about a Senate committee that investigates the President. Which numbered Federalist Paper argues that "ambition must be made to counteract ambition"?',
            answer: 'Federalist No. 51',
            acceptableAnswers: ['Federalist No. 51', 'Federalist 51', 'Federalist No 51'],
            hint: 'Madison wrote it in 1788 about the structure of the government.'
          },
          {
            prompt: 'You are writing about how thousands of competing interest groups keep any one group from controlling Congress. Which numbered Federalist Paper supports you?',
            answer: 'Federalist No. 10',
            acceptableAnswers: ['Federalist No. 10', 'Federalist 10', 'Federalist No 10'],
            hint: 'Madison wrote it in 1787 about factions.'
          },
          {
            prompt: 'You are writing that a national law ignores the different needs of fifty states. Which required Anti-Federalist document supports you?',
            answer: 'Brutus No. 1',
            acceptableAnswers: ['Brutus No. 1', 'Brutus 1', 'Brutus No 1'],
            hint: 'Its author was probably Robert Yates of New York.'
          }
        ]
      }
    },
    {
      id: 'govconst6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each situation to the document you would use first.**`,
      exercise: {
        dropdowns: [
          {
            label: 'A regional group wants a policy that other regions oppose, and it cannot win a national majority: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1', 'Declaration of Independence']
          },
          {
            label: 'The President refuses to spend money that Congress approved, and Congress goes to court: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1', 'Declaration of Independence']
          },
          {
            label: 'Congress uses a broad clause to regulate something that states have always controlled, and states object: ___',
            options: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1', 'Declaration of Independence']
          }
        ],
        correctAnswers: ['Federalist No. 10', 'Federalist No. 51', 'Brutus No. 1'],
        hint1: 'Think about factions in a large republic.',
        hint2: 'Think about branches resisting one another.',
        hint3: 'Think about the warning against the Necessary and Proper Clause.',
        explanation: 'Federalist No. 10 explains why one faction rarely controls a large republic. Federalist No. 51 explains conflicts between branches. Brutus No. 1 predicts that broad clauses will let the national government absorb state powers.'
      }
    },
    {
      id: 'govconst6-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: answering the other side**`,
      exercise: {
        questions: [
          {
            question: 'An essay argues that the national government has grown too powerful. Which passage best earns the point for responding to an opposing view?',
            options: [
              'Some say a strong national government is needed to protect rights, as Federalist No. 51 suggests, but checks between branches do not stop all of them from growing at the expense of the states',
              'Some people may disagree with my view, which shows that the size of government is a controversial question that Americans have argued about since the founding of the country',
              'Federalist No. 10, Federalist No. 51, Brutus No. 1 and the Constitution all discuss the power of government, so there is a great deal of evidence on both sides of the question',
              'In conclusion, as I have shown above, the national government has grown too powerful, and it should return some of its powers to the states as the founders intended'
            ],
            correctAnswer: 0,
            explanation: 'To earn the point you must describe an opposing view and then rebut it. The strong passage states what the other side believes and why, then explains the weakness in it. Saying that some people disagree, listing documents, or repeating your own claim does not answer an opposing argument.'
          }
        ]
      }
    },
    {
      id: 'govconst6-content-3',
      type: 'text' as const,
      content: `
## How the Argument Essay Is Scored (6 points)

| Row | What earns the points |
|---|---|
| **Claim or thesis** (1) | Takes a position that responds to the prompt and sets up a line of reasoning. Restating the prompt earns nothing |
| **Evidence** (3) | Two pieces of specific, relevant evidence that support the claim. At least one must come from a founding document *listed in the prompt*. The other may be another founding document or course knowledge, such as a required case |
| **Reasoning** (1) | Explains *how or why* the evidence supports the claim |
| **Opposing view** (1) | Describes a different perspective **and** rebuts or refutes it |

You cannot earn the third evidence point without a thesis.

## Mistakes That Cost Points

- **Summarizing.** "Federalist No. 51 is about checks and balances" is a label. Say what it argues and apply it.
- **Sitting on the fence.** "Both sides have good points" is not a claim.
- **Ignoring the list.** The prompt names the documents that count. Use at least one of them.
- **Dropping the opposing view.** Mentioning that critics exist is not enough. Explain why they are wrong, or why your argument still holds.
- **Being vague.** "The government passed laws" is weak. "Congress passed the Voting Rights Act of 1965" is specific.

> 🔑 Key takeaway: Claim, evidence, reasoning, rebuttal. If you can point to the sentence in your essay that does each job, you have covered the rubric.
      `
    },
    {
      id: 'govconst6-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: choosing a thesis**`,
      exercise: {
        questions: [
          {
            question: 'Prompt: "Develop an argument that explains whether the design of the national government is more democratic or less democratic." Which thesis is defensible and sets up a line of reasoning?',
            options: [
              'The design is only partly democratic, because the elected House is checked by a Senate with equal votes for every state and by judges who are never elected',
              'The design is fully democratic, because the Constitution has required the direct popular election of the President and senators ever since it took effect in 1789',
              'The design is not democratic at all, because the Constitution still gives voters no direct role in choosing any member of the national government today',
              'The design of the national government can be seen as more democratic or less democratic, because people have different opinions about what democracy means'
            ],
            correctAnswer: 0,
            explanation: 'This thesis takes a position and gives reasons the essay can develop. Senators were chosen by state legislatures until the 17th Amendment (1913), and presidents are still chosen by the Electoral College, so calling the design fully democratic since 1789 is wrong. Voters directly elect the House and, since 1913, the Senate. Saying that opinions differ takes no position.'
          }
        ]
      }
    }
  ]
}
