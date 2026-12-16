export const govJudiciaryPart5Data = {
  topicSlug: 'gov-judiciary',
  sections: [
    {
      id: 'govjudic5-intro',
      type: 'text' as const,
      content: `
# ⚖️ The Federal Judiciary

**Part 5 of 7: Change Over Time**

---

| Section |
|---|
| Building the Court's power |
| From *Dred Scott* to 1937 |
| The rights revolution |
| The Court today |

> 🔑 Key idea: Over two centuries the Court's main subject has changed from national power, to property and business, to individual rights.
      `
    },
    {
      id: 'govjudic5-content',
      type: 'text' as const,
      content: `
## Building the Court's Power (1789 to 1835)

At first the Supreme Court had little to do and little prestige. Its first chief justice, John Jay, later turned down a chance to return because he thought the Court lacked weight.

John Marshall, chief justice from 1801 to 1835, changed that. *Marbury v. Madison* (1803) gave the Court the power of judicial review. *McCulloch v. Maryland* (1819) read the powers of Congress broadly and told the states that they could not tax a national bank.

## Slavery and Reconstruction (1836 to 1896)

In *Dred Scott v. Sandford* (1857), the Court held that Black Americans could not be citizens and that Congress could not ban slavery in the territories. The ruling deepened the crisis that led to the Civil War.

After the war, three amendments answered it. The Thirteenth ended slavery. The **Fourteenth Amendment's Citizenship Clause** made everyone born in the country and subject to its laws a citizen, which directly rejected *Dred Scott*. The Fifteenth barred denying the vote because of race.

The Court then weakened those gains. In *Plessy v. Ferguson* (1896), it accepted segregation under the phrase "separate but equal."
      `
    },
    {
      id: 'govjudic5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Marshall Court** 🎯`,
      exercise: {
        questions: [
          {
            question: "In 1801 the Supreme Court was the weakest of the three branches. How had John Marshall's Court changed that by 1835?",
            options: [
              "It had claimed the power to strike down laws and had backed national power against the states",
              "It had won the power to enforce its own rulings without any help from the executive branch",
              "It had persuaded Congress to let the voters elect each new justice to a ten-year term",
              "It had avoided every conflict with the other branches by refusing to review federal laws"
            ],
            correctAnswer: 0,
            explanation: "Marbury gave courts the power of judicial review, and McCulloch strengthened the national government against the states. The Court still depends on the executive branch to enforce its rulings, justices are still appointed, and Marshall's Court did review a federal law in Marbury."
          }
        ]
      }
    },
    {
      id: 'govjudic5-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Ruling and Response**`,
      exercise: {
        questions: [
          {
            prompt: "Dred Scott said Black Americans could not be citizens. Which amendment reversed that holding?",
            answer: "14th",
            acceptableAnswers: ["14th", "Fourteenth", "fourteenth", "14", "Fourteenth Amendment", "14th Amendment", "XIV"],
            hint: "It was ratified in 1868 and begins with citizenship."
          },
          {
            prompt: "In 1896 the Court accepted segregation under the phrase \"separate but ___.\"",
            answer: "equal",
            acceptableAnswers: ["equal", "Equal"],
            hint: "Brown v. Board of Education later rejected this idea for schools."
          }
        ]
      }
    },
    {
      id: 'govjudic5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each ruling to its effect.**`,
      exercise: {
        dropdowns: [
          {
            label: "*Marbury v. Madison*: ___.",
            options: ["gave courts the power to strike down laws", "denied citizenship to Black Americans", "allowed segregation by law"]
          },
          {
            label: "*Dred Scott v. Sandford*: ___.",
            options: ["gave courts the power to strike down laws", "denied citizenship to Black Americans", "allowed segregation by law"]
          },
          {
            label: "*Plessy v. Ferguson*: ___.",
            options: ["gave courts the power to strike down laws", "denied citizenship to Black Americans", "allowed segregation by law"]
          }
        ],
        correctAnswers: ["gave courts the power to strike down laws", "denied citizenship to Black Americans", "allowed segregation by law"],
        hint1: "This case began with an undelivered commission.",
        hint2: "The Fourteenth Amendment reversed this one.",
        hint3: "\"Separate but equal\" comes from this case.",
        explanation: "Marbury established judicial review. Dred Scott said that Black Americans could not be citizens, and the Fourteenth Amendment reversed it. Plessy accepted \"separate but equal\" until Brown rejected it in 1954."
      }
    },
    {
      id: 'govjudic5-content-2',
      type: 'text' as const,
      content: `
## Business and the New Deal (1897 to 1937)

For about forty years the Court protected the "freedom of contract" of employers and workers. It threw out many laws on wages, hours and child labor.

This became a national crisis during the Great Depression. The Court struck down several New Deal programs in 1935 and 1936. President Roosevelt, who had just won reelection by a landslide, proposed adding up to six justices in 1937.

Congress rejected the idea, but the Court was already changing course. That spring it upheld a state minimum wage and a national labor law. A joke of the time called it "the switch in time that saved nine." From then on, Congress had wide power to regulate the economy.
      `
    },
    {
      id: 'govjudic5-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Change of 1937** 🎯`,
      exercise: {
        questions: [
          {
            question: "What was the lasting effect of the Supreme Court's change in direction in 1937?",
            options: [
              "The Court let Congress regulate wages, unions and other parts of the economy",
              "The Court struck down the rest of the New Deal and ended national labor laws",
              "The Court gained six new justices and kept that larger size in later decades",
              "The Court gave states the sole power to regulate business and working hours"
            ],
            correctAnswer: 0,
            explanation: "After 1937 the Court stopped using freedom of contract to strike down economic laws, so Congress could regulate wages, unions and business. Roosevelt's plan to add justices was never approved. National power grew; it did not pass to the states."
          }
        ]
      }
    },
    {
      id: 'govjudic5-content-3',
      type: 'text' as const,
      content: `
## The Rights Revolution (1953 to 1969)

The Warren Court turned to individual rights.

- *Brown v. Board of Education* (1954) ended legal school segregation.
- *Gideon v. Wainwright* (1963) gave poor defendants facing felony charges the right to a lawyer in state courts.
- *Tinker v. Des Moines* (1969) protected students' speech.

Many of these cases used **selective incorporation**. The Bill of Rights originally limited only the national government. Through the Fourteenth Amendment's Due Process Clause, the Court applied its protections to the states, one right at a time. *Gideon* applied part of the Sixth Amendment, and in 2010 *McDonald v. Chicago* applied the Second.

## The Court Today (1986 on)

Since the 1980s, most new justices have been appointed by Republican presidents, and the Court has moved to the right.

*United States v. Lopez* (1995) limited the commerce power. *Citizens United v. FEC* (2010) protected independent political spending by corporations and unions. With three more conservative justices by 2020, the Court overruled *Roe v. Wade* in *Dobbs* (2022) and ended race-conscious college admissions in 2023.

Not every ruling fits the pattern. In *Obergefell v. Hodges* (2015), the Court held that states must allow same-sex marriage.
      `
    },
    {
      id: 'govjudic5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz: Rights and the States**`,
      exercise: {
        questions: [
          {
            prompt: "The Court applied the Bill of Rights to the states one protection at a time. This process is called selective ___.",
            answer: "incorporation",
            acceptableAnswers: ["incorporation", "Incorporation", "selective incorporation"],
            hint: "The rights are made part of, or incorporated into, the Fourteenth Amendment."
          }
        ]
      }
    },
    {
      id: 'govjudic5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each case to the period.**`,
      exercise: {
        dropdowns: [
          {
            label: "*Gideon v. Wainwright*, which requires lawyers for poor defendants: ___.",
            options: ["Marshall Court", "Lochner era", "Warren Court", "Roberts Court"]
          },
          {
            label: "*Citizens United v. FEC*, which protects political spending: ___.",
            options: ["Marshall Court", "Lochner era", "Warren Court", "Roberts Court"]
          },
          {
            label: "A ruling that strikes down a limit on bakers' working hours: ___.",
            options: ["Marshall Court", "Lochner era", "Warren Court", "Roberts Court"]
          }
        ],
        correctAnswers: ["Warren Court", "Roberts Court", "Lochner era"],
        hint1: "This period is known for expanding individual rights.",
        hint2: "This case was decided in 2010.",
        hint3: "This period protected freedom of contract.",
        explanation: "Gideon was part of the rights revolution of the 1950s and 1960s. Citizens United belongs to the current Court under Chief Justice Roberts. Lochner v. New York gave its name to the years when the Court struck down many labor laws."
      }
    },
    {
      id: 'govjudic5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: Precedent and Incorporation**`,
      exercise: {
        questions: [
          {
            question: "How did the Roberts Court's overruling of its 1973 abortion precedent in Dobbs (2022) compare with the Warren Court's rejection of Plessy's 'separate but equal' doctrine in Brown (1954)?",
            options: [
              "Both overturned long-standing precedent, but Brown expanded a constitutional right while Dobbs held one did not exist",
              "Both were decided unanimously, showing that overruling a precedent rarely divides the justices along ideological lines",
              "Only Brown overturned precedent, since Dobbs merely clarified the abortion standard already in place",
              "Both expanded federal power by requiring every state to adopt one uniform national policy"
            ],
            correctAnswer: 0,
            explanation: "Both cases rejected old precedents. \"Separate but equal\" had stood for 58 years and Roe for 49. Brown expanded equal protection, while Dobbs held that the Constitution does not give a right to abortion and left the question to elected officials. Brown was unanimous, but the decision to overrule Roe was 5 to 4. Dobbs did not set one national policy."
          },
          {
            question: "Which best explains the historical development of the incorporation doctrine through the 14th Amendment?",
            options: [
              "The Court applied Bill of Rights protections to the states one by one through the 14th Amendment's Due Process Clause",
              "The 14th Amendment applied the entire Bill of Rights to the states at once in 1868, so no later cases were needed",
              "The Court applied the Bill of Rights to the states through the 10th Amendment, beginning with Barron v. Baltimore in 1833",
              "The Court applied only the First Amendment to the states, leaving criminal procedure rights to state constitutions"
            ],
            correctAnswer: 0,
            explanation: "The Court moved case by case through the Fourteenth Amendment's Due Process Clause, which is why the process is called selective. It did not happen all at once in 1868. Barron v. Baltimore (1833) said that the Bill of Rights did not apply to the states. Gideon and McDonald show that incorporation goes beyond the First Amendment."
          }
        ]
      }
    }
  ]
}
