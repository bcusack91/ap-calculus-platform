export const govBureaucracyPart1Data = {
  topicSlug: 'gov-bureaucracy',
  sections: [
    {
      id: 'govburea1-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Federal Bureaucracy

**Part 1 of 7: Core Concepts**

---

| In this part |
|---|
| What the bureaucracy is and where it comes from |
| Four kinds of agencies |
| Who works in the bureaucracy, and how they are hired |
| Iron triangles and issue networks |

> 🔑 Key idea: Congress writes laws in broad terms, and the bureaucracy turns them into action. The people who inspect airplanes, mail benefit checks and set pollution limits are not elected, but their decisions shape daily life. That is why the exam keeps asking who controls them.
      `
    },
    {
      id: 'govburea1-content',
      type: 'text' as const,
      content: `
## What Is the Bureaucracy?

The **federal bureaucracy** is the set of departments, agencies, commissions and government corporations in the executive branch that carry out federal law. It employs about two million civilians.

**Where does it come from?** The Constitution barely mentions it. Article II refers to "executive Departments" and says the President appoints top officers with Senate approval. It does not list any departments. **Congress creates agencies by passing laws**, and each law says what the agency may do.

**What does it do?** Agencies carry out, or **implement**, policy in several ways:

- They write and enforce **regulations**, detailed rules that have the force of law.
- They issue **fines** to those who break the rules.
- They **testify** before Congress about their work.
- They work with interest groups and committees on policy.

## Four Kinds of Agencies

| Type | How it is led | Examples |
|---|---|---|
| **Cabinet departments** (15) | A secretary (the Attorney General at Justice) who serves at the President's pleasure | State, Defense, Education, Homeland Security, Transportation, Veterans Affairs |
| **Independent executive agencies** | Usually one administrator, outside the Cabinet, who answers to the President | EPA, NASA |
| **Independent regulatory commissions** | A board of several members from both parties, with fixed terms that end in different years | SEC, FEC, FCC, Federal Reserve |
| **Government corporations** | Run more like a business, charging for a service | Postal Service, Amtrak |

**How independent are the commissions?** For about 90 years, a president could fire most commissioners only for a good cause such as neglect of duty. In ***Trump v. Slaughter* (June 2026)** the Supreme Court ruled that this protection was unconstitutional at the Federal Trade Commission, because officials who use executive power must be removable by the President. The ruling weakens the independence of similar commissions. The Court said the Federal Reserve may be a special case.
      `
    },
    {
      id: 'govburea1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: the structure of the bureaucracy**`,
      exercise: {
        questions: [
          {
            question: 'A new president wants to create a Department of Technology with its own secretary and budget. What has to happen?',
            options: [
              'Congress must pass a law, because departments are created by statute',
              'The President must sign an executive order, because Article II lists the departments',
              'The Supreme Court must approve, because departments are created under Article III',
              'The states must ratify an amendment, because the Constitution sets the number of departments'
            ],
            correctAnswer: 0,
            explanation: 'The Constitution mentions executive departments but does not create or list them. Congress sets them up by statute, decides their powers and funds them. An executive order can reorganize some work, but it cannot create a new department with its own legal authority and money. Neither the Court nor the states take part.'
          },
          {
            question: 'Congress wants to regulate a new industry but does not want one person, or one party, to make all the decisions. Which kind of agency fits best?',
            options: [
              'An independent regulatory commission, led by a board drawn from both parties',
              "A Cabinet department, led by a secretary chosen from the President's own party",
              'An independent executive agency, led by one administrator who reports to the President',
              'A government corporation, led by managers who sell a service to the public'
            ],
            correctAnswer: 0,
            explanation: 'Commissions such as the SEC and FEC have several members, limits on how many may come from one party, and fixed terms. The other three types are run by a single leader or a management team. Keep in mind that Trump v. Slaughter (2026) gave presidents more power to remove commissioners, so these bodies are less independent than they used to be.'
          }
        ]
      }
    },
    {
      id: 'govburea1-dropdown',
      type: 'dropdown-select' as const,
      content: `**What type of agency is it?**`,
      exercise: {
        dropdowns: [
          {
            label: 'A five-member board with limits on how many may come from one party writes rules for stock trading: ___',
            options: ['Cabinet department', 'Independent executive agency', 'Independent regulatory commission', 'Government corporation']
          },
          {
            label: "The Secretary of Veterans Affairs, who sits with the President's top advisers, runs hospitals for former service members: ___",
            options: ['Cabinet department', 'Independent executive agency', 'Independent regulatory commission', 'Government corporation']
          },
          {
            label: 'Amtrak charges passengers for train tickets: ___',
            options: ['Cabinet department', 'Independent executive agency', 'Independent regulatory commission', 'Government corporation']
          }
        ],
        correctAnswers: ['Independent regulatory commission', 'Cabinet department', 'Government corporation'],
        hint1: 'Look for a board instead of a single leader.',
        hint2: 'There are 15 of these, and most are led by a secretary.',
        hint3: 'It sells a service, as a business does.',
        explanation: 'Commissions are led by boards, Cabinet departments by secretaries, and government corporations charge for services. An independent executive agency such as the EPA has a single administrator and sits outside the Cabinet.'
      }
    },
    {
      id: 'govburea1-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: why agencies make policy**`,
      exercise: {
        questions: [
          {
            question: 'Article I gives lawmaking power to Congress. Why, then, do businesses have to obey thousands of detailed rules written by agencies?',
            options: [
              'Congress sets broad goals in its laws and gives agencies the authority to write the details',
              'Article II gives agencies a lawmaking power of their own that is separate from any statute',
              'The President may turn any agency proposal into a law by signing an executive order',
              'The Supreme Court assigns policy areas to agencies whenever Congress fails to pass a law'
            ],
            correctAnswer: 0,
            explanation: 'A law may say "protect public health" and leave the exact limits to experts. This is delegated discretionary authority. An agency\'s rules are valid only because a statute allows them. Agencies have no lawmaking power of their own, executive orders cannot replace statutes, and courts review rules but do not assign them.'
          }
        ]
      }
    },
    {
      id: 'govburea1-content-2',
      type: 'text' as const,
      content: `
## Who Works There?

**Political appointees.** About 4,000 people at the top, including department secretaries and agency heads, are chosen by the President. More than 1,000 of these posts need Senate confirmation. Appointees usually leave when the President does.

**Civil servants.** Almost everyone else is hired through the **merit system**, which is based on professionalism, specialization and neutrality. A food inspector keeps her job no matter who wins the election.

It was not always this way. In the 1800s presidents filled jobs with supporters. This was called **patronage**, or the spoils system. In 1881 a man who believed he was owed a government job shot President James Garfield. Two years later Congress passed the **Pendleton Act** (1883), which began hiring by competitive exam.

## Who Influences Agencies?

**Iron triangle.** Three groups form a long-lasting alliance in one policy area:

- a **congressional committee**, which gives the agency money and authority
- the **agency**, which runs the program
- an **interest group**, which gives the committee information and campaign support

For example, a farm group, the agriculture committees and the Department of Agriculture all benefit when farm programs grow.

**Issue network.** This is a looser and more temporary group that forms around one issue. It can include experts, journalists, advocates and officials, and its members may disagree with each other.

> 🔑 Key takeaway: Congress creates agencies and gives them discretion. Most employees are hired on merit, a small number of appointees carry the President's agenda, and interest groups work to influence both.
      `
    },
    {
      id: 'govburea1-input',
      type: 'input-boxes' as const,
      content: `**Name the term**`,
      exercise: {
        questions: [
          {
            prompt: "A president's supporter expects a government job as a reward and is furious when he does not get one. After a man like this shot President Garfield, Congress passed a law requiring many workers to be hired by merit. Name the law.",
            answer: "Pendleton Act",
            acceptableAnswers: ["Pendleton", "Pendleton Act", "the Pendleton Act", "Pendleton Civil Service Reform Act", "Pendleton Civil Service Act", "Pendleton Civil Service Reform Act of 1883", "Pendleton Act of 1883"],
            hint: "It is named for a senator from Ohio and passed in 1883."
          },
          {
            prompt: 'An agency hires the applicant with the best qualifications and exam score, without asking about her politics. What is this system called? (two words)',
            answer: 'merit system',
            acceptableAnswers: ['merit system', 'the merit system', 'merit', 'merit-based system', 'merit based system'],
            hint: 'It replaced patronage.'
          },
          {
            prompt: "Weapons makers, the Armed Services committees and the Defense Department support one another's goals year after year. What is this three-sided relationship called? (two words)",
            answer: 'iron triangle',
            acceptableAnswers: ['iron triangle', 'an iron triangle', 'iron triangles'],
            hint: 'It is named for a shape and a strong metal.'
          }
        ]
      }
    },
    {
      id: 'govburea1-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: appointees and civil servants**`,
      exercise: {
        questions: [
          {
            question: 'A newly elected president wants to reward campaign volunteers with mid-level jobs at an agency but finds that almost none of those jobs can be filled that way. Which best explains why?',
            options: [
              'Most civil service jobs are filled by competitive, merit-based hiring instead of patronage',
              'Article II requires the Senate to confirm every federal employee, including clerks',
              'Federal judges choose career employees so that agencies stay independent of politics',
              'Congress elects agency staff by majority vote at the beginning of every new term'
            ],
            correctAnswer: 0,
            explanation: 'Most federal jobs are filled through the merit system, which the Pendleton Act (1883) began. Only a few thousand top positions are political appointments. The Senate confirms senior officials, not every employee, and neither judges nor members of Congress hire agency staff.'
          }
        ]
      }
    }
  ]
}
