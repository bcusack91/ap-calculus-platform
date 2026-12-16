export const govConstitutionalFoundationsPart5Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst5-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 5 of 7: Change Over Time**

---

| In this part |
|---|
| The Reconstruction Amendments |
| Amendments that widened the vote |
| Other amendments worth knowing |
| How the Constitution changes without an amendment |

> 🔑 Key idea: The Constitution has been amended only 27 times, and ten of those came together in the Bill of Rights. Most of the later amendments do one of two things: protect people from their state governments, or let more people vote.
      `
    },
    {
      id: 'govconst5-content',
      type: 'text' as const,
      content: `
## The Reconstruction Amendments

After the Civil War, three amendments remade the relationship between citizens, states and the national government.

| Amendment | What it says | Why it matters for the exam |
|---|---|---|
| **13th** (1865) | Ends slavery, except as punishment for a crime | Made abolition permanent and nationwide after the Emancipation Proclamation |
| **14th** (1868) | Makes everyone born or naturalized in the United States a citizen. Bars states from denying **due process** or **equal protection** | The basis of selective incorporation and of *Brown v. Board of Education* (1954) |
| **15th** (1870) | Bars denying the vote "on account of race, color, or previous condition of servitude" | Southern states evaded it for decades with poll taxes, literacy tests and violence. Congress passed the Voting Rights Act of 1965 to enforce it |

Look closely at the 14th Amendment. The Bill of Rights says what *Congress* or the national government may not do. The 14th Amendment says "No *State* shall." That is why it appears in so many required cases.

## Amendments of the Progressive Era

| Amendment | What it did |
|---|---|
| **16th** (1913) | Allowed a federal income tax, reversing an 1895 Supreme Court decision |
| **17th** (1913) | Let voters, not state legislatures, elect senators |
| **18th** (1919) | Banned alcohol (Prohibition). Repealed by the 21st in 1933 |
| **19th** (1920) | Barred denying the vote on account of sex, after a campaign that reached back to the Seneca Falls Convention of 1848. Many Black women in the South were still kept from voting until the 1960s |
      `
    },
    {
      id: 'govconst5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: what each amendment did**`,
      exercise: {
        questions: [
          {
            question: 'A state passes a law that gives one racial group fewer legal rights than others. Which amendment, and which part of it, gives a person the strongest basis to challenge the law in court?',
            options: [
              'The 14th Amendment, because its Equal Protection Clause limits what states may do',
              'The 1st Amendment, because its first words limit what Congress may do to citizens',
              'The 13th Amendment, because it gives every citizen the right to vote in state elections',
              'The 10th Amendment, because it lets individuals challenge any state law they oppose'
            ],
            correctAnswer: 0,
            explanation: 'The 14th Amendment says no state may deny any person "the equal protection of the laws," so it fits a challenge to a state law that treats groups unequally. The 1st Amendment protects speech, religion, press, assembly and petition. The 13th ended slavery and says nothing about voting, and the 10th reserves powers to the states and the people.'
          },
          {
            question: 'A historian writes, "The 19th Amendment did not end the fight for women\'s voting rights." Which fact best supports this statement?',
            options: [
              'Poll taxes and literacy tests kept many Black women in the South from voting until the 1960s',
              'The 19th Amendment applied only to presidential elections, so women could not vote for senators',
              'The 19th Amendment was repealed in 1933, so women had to win the right to vote a second time',
              'The 19th Amendment let each state decide whether women could vote in state and local elections'
            ],
            correctAnswer: 0,
            explanation: 'The 19th Amendment barred denying the vote on account of sex, but it did not remove the racial barriers that Southern states used. The 24th Amendment (1964) and the Voting Rights Act (1965) attacked those barriers. The amendment covers all elections and has never been repealed.'
          }
        ]
      }
    },
    {
      id: 'govconst5-input',
      type: 'input-boxes' as const,
      content: `**Name the amendment**`,
      exercise: {
        questions: [
          {
            prompt: "Lincoln's wartime proclamation freed enslaved people only in the states in rebellion. Which amendment ended slavery everywhere in the country?",
            answer: '13th Amendment',
            acceptableAnswers: ['13th Amendment', '13', 'Thirteenth Amendment', '13th'],
            hint: 'It is the first of the three Reconstruction Amendments.'
          },
          {
            prompt: 'In 1895 the Supreme Court struck down a federal income tax. Which amendment allowed Congress to bring the tax back?',
            answer: '16th Amendment',
            acceptableAnswers: ['16th Amendment', '16', 'Sixteenth Amendment', '16th'],
            hint: 'It was ratified in 1913, the same year as the 17th Amendment.'
          }
        ]
      }
    },
    {
      id: 'govconst5-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: the 14th Amendment**`,
      exercise: {
        questions: [
          {
            question: 'Before 1925 a state could punish speech without violating the 1st Amendment. After 1925 it could not. The words of the 1st Amendment had not changed. What explains the difference?',
            options: [
              "The Court began using the 14th Amendment's Due Process Clause to apply the Bill of Rights to the states",
              'The states voted to add the 1st Amendment to their own constitutions so that their laws would match federal law',
              'Congress used the Commerce Clause to pass a law applying the 1st Amendment to every state',
              'The Court ruled in Barron v. Baltimore that the Bill of Rights had always applied to the states'
            ],
            correctAnswer: 0,
            explanation: 'In Gitlow v. New York (1925) the Court treated freedom of speech as part of the liberty that the 14th Amendment protects from state interference. This was the start of selective incorporation. States did not have to act for this to happen, Congress did not do it by statute, and Barron v. Baltimore (1833) held the opposite.'
          }
        ]
      }
    },
    {
      id: 'govconst5-content-2',
      type: 'text' as const,
      content: `
## Later Amendments Worth Knowing

You do not need to memorize all 27. These are the later ones that the AP course uses most.

**Voting**

| Amendment | What it did |
|---|---|
| **23rd** (1961) | Gave Washington, D.C., votes in the Electoral College |
| **24th** (1964) | Banned poll taxes in federal elections. The Court ended them in state elections in 1966, using the Equal Protection Clause |
| **26th** (1971) | Lowered the voting age to 18, during the Vietnam War |

The 18-year-old vote shows how fast an amendment can move when there is broad agreement. It was ratified in about 100 days. Supporters asked why someone old enough to be drafted was not old enough to vote.

**The presidency**

| Amendment | What it did |
|---|---|
| **20th** (1933) | Moved the start of the President's term from March to January 20, which shortened the "lame duck" period |
| **22nd** (1951) | Limited a person to being elected president twice. It followed Franklin Roosevelt's four election wins and shows concern about presidential power |
| **25th** (1967) | Set rules for filling a vacancy in the vice presidency and for a president who cannot serve |

**A slow one.** The 27th Amendment, on congressional pay, was proposed in 1789 and ratified in 1992.
      `
    },
    {
      id: 'govconst5-input-2',
      type: 'input-boxes' as const,
      content: `**Name the amendment**`,
      exercise: {
        questions: [
          {
            prompt: 'A 19-year-old is turned away at the polls because state law sets the voting age at 21. Which amendment does the state law violate?',
            answer: '26th Amendment',
            acceptableAnswers: ['26th Amendment', '26', 'Twenty-Sixth Amendment', '26th'],
            hint: 'It was ratified in 1971, when many 18-year-olds were being drafted.'
          }
        ]
      }
    },
    {
      id: 'govconst5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each group of changes to its era.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Ending slavery, defining citizenship, and barring racial discrimination in voting: ___',
            options: ['Founding (Bill of Rights)', 'Reconstruction Era', 'Progressive Era', 'Mid-20th Century']
          },
          {
            label: "An income tax, direct election of senators, Prohibition, and women's suffrage: ___",
            options: ['Founding (Bill of Rights)', 'Reconstruction Era', 'Progressive Era', 'Mid-20th Century']
          },
          {
            label: 'A two-term limit for presidents, an end to poll taxes in federal elections, and a voting age of 18: ___',
            options: ['Founding (Bill of Rights)', 'Reconstruction Era', 'Progressive Era', 'Mid-20th Century']
          }
        ],
        correctAnswers: ['Reconstruction Era', 'Progressive Era', 'Mid-20th Century'],
        hint1: 'These followed the Civil War.',
        hint2: 'These were ratified from 1913 to 1920.',
        hint3: 'These were ratified from 1951 to 1971.',
        explanation: 'The Bill of Rights dates from 1791, the Reconstruction Amendments from 1865 to 1870, the Progressive Era amendments from 1913 to 1920, and the term-limit and voting amendments from the middle of the 20th century.'
      }
    },
    {
      id: 'govconst5-content-3',
      type: 'text' as const,
      content: `
## Change Without an Amendment

Formal amendments are rare, yet government today looks very different from 1789. Three other forces explain why.

**The courts reinterpret the text.** The words "equal protection" did not change between *Plessy v. Ferguson* (1896), which allowed "separate but equal" segregation, and *Brown v. Board of Education* (1954), which struck down segregated schools. The Court's reading changed. It can also move in the other direction. *Dobbs v. Jackson Women's Health Organization* (2022) overruled *Roe v. Wade* (1973) and held that the Constitution does not protect a right to abortion.

**Congress fills in the outline.** Article III mentions "inferior Courts" and leaves the details to Congress, which set up the court system in the Judiciary Act of 1789. Congress also created every Cabinet department.

**Presidents set patterns.** George Washington stepped down after two terms, and presidents followed his example until Franklin Roosevelt won a third term in 1940. Today presidents make many international commitments through **executive agreements**, which do not need Senate approval, instead of treaties.

> 🔑 Key takeaway: When you are asked how the Constitution has changed, name the method: formal amendment, court interpretation, a law passed by Congress, or presidential practice.
      `
    },
    {
      id: 'govconst5-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: formal and informal change**`,
      exercise: {
        questions: [
          {
            question: 'Why has so much constitutional change come from court decisions instead of formal amendments?',
            options: [
              'Article V requires broad agreement at two separate stages, so most proposals fail',
              'Article V requires a national popular vote, so most proposals never reach the ballot',
              'Article V requires the Supreme Court to approve proposals, so most are struck down',
              'Article V allows only one amendment every ten years, so most proposals must wait'
            ],
            correctAnswer: 0,
            explanation: 'An amendment needs two-thirds of both houses of Congress to propose it and three-fourths of the states to ratify it. Only 27 have passed both stages. There is no national vote on amendments, the Court does not approve them, and there is no limit on how often they may be proposed.'
          }
        ]
      }
    }
  ]
}
