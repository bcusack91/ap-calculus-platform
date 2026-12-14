export const apushReconstructionPart6Data = {
  topicSlug: 'apush-reconstruction',
  sections: [
    {
      id: 'apushrec6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Reconstruction

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for Reconstruction documents |
| Document bank: Black Codes, Johnson veto, 14th Amendment, Douglass on suffrage, Plessy/Harlan |
| AP SAQ structure for Reconstruction prompts |
| Common AP traps to avoid |

> 🔑 Key idea: Reconstruction documents reflect a constitutional revolution (13th, 14th, 15th Amendments) being undone in real time by presidential leniency, Southern resistance (Black Codes, KKK), Northern fatigue, and ultimately Supreme Court retreat (Plessy 1896).
      `
    },
    {
      id: 'apushrec6-content',
      type: 'text' as const,
      content: `
## HIPP for Reconstruction Documents

| Letter | Question | 1865–1896 Application |
|---|---|---|
| **H**istorical context | What political moment? | Pre/post 13th Amendment 1865? Pre/post 14th 1868? Pre/post Compromise of 1877? Pre/post Plessy 1896? |
| **I**ntended audience | Who needed to be persuaded? | Congress? Northern voters? Southern white planters? Southern Black freedpeople? Federal courts? |
| **P**urpose | What was the document trying to do? | Restore antebellum order? Constitutionalize equality? Disenfranchise? Justify segregation? Demand suffrage? |
| **P**oint of view | What position? | Andrew Johnson? Radical Republican? Mississippi planter legislature? Frederick Douglass? Justice Brown? Justice Harlan? |

## Document Bank

> **1. Mississippi Black Code (1865)**
> "All freedmen, free negroes and mulattoes... over the age of eighteen years... with no lawful employment or business... shall be deemed vagrants."

- **HIPP:** Set of laws passed by the Mississippi legislature (and similar codes in other former Confederate states) in late 1865, after Lincoln's assassination and during Andrew Johnson's "Presidential Reconstruction"; intended audience is white planters needing labor and Black freedpeople needing to be subordinated; purpose is to reproduce slavery in everything but name through vagrancy laws (criminalizing unemployment), apprenticeship laws (forcing Black children into white labor), labor contracts, and restrictions on landownership and movement; POV is white-supremacist Mississippi planter legislature exploiting the lenient Johnson Reconstruction window.
      `
    },
    {
      id: 'apushrec6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which piece of historical context matters most when sourcing the Mississippi Black Code of 1865?',
            options: [
              'It was passed under Johnson\'s lenient plan, before Congress took charge',
              'It was passed after the 15th Amendment gave Black men the right to vote',
              'It was passed by a Republican legislature elected under military rule',
              'It was passed after the Supreme Court had upheld segregation in Plessy'
            ],
            correctAnswer: 0,
            explanation: 'Mississippi passed its code in late 1865, when Johnson\'s terms let white Southerners write their own laws, and the codes pushed Congress to take over Reconstruction. The 15th Amendment, military Reconstruction and Plessy all came later.'
          }
        ]
      }
    },
    {
      id: 'apushrec6-content-2',
      type: 'text' as const,
      content: `
> **2. President Andrew Johnson, Veto of the Civil Rights Act of 1866 (March 27, 1866), on the bill's provisions**
> "They establish for the security of the colored race safeguards which go infinitely beyond any that the General Government has ever provided for the white race."

- **HIPP:** Veto message issued by President Andrew Johnson in March 1866 against the Civil Rights Act of 1866 (the first federal civil-rights law, declaring all persons born in the U.S. citizens with equal civil rights); intended audience is Congress, Northern Democratic voters, and white Southerners; purpose is to block federal protection of Black civil rights, reassert state authority over civil status, and signal Johnson's alliance with Southern white interests; POV is a southern Democrat from Tennessee elevated to the presidency by Lincoln's assassination, hostile to Black equality and to congressional Reconstruction; the veto was overridden by Congress and motivated the Fourteenth Amendment's drafting.

> **3. Fourteenth Amendment (ratified July 1868)**
> "All persons born or naturalized in the United States... are citizens of the United States and of the State wherein they reside. No State shall... deny to any person within its jurisdiction the equal protection of the laws."

- **HIPP:** Constitutional amendment drafted by Republican Congress in 1866, ratified in 1868 (with ratification by former Confederate states required for their congressional readmission); intended audience is the federal courts, future Congresses, state governments, and Black Americans; purpose is to constitutionalize the Civil Rights Act of 1866 (whose statutory protections Johnson had tried to block), establish birthright citizenship, prohibit state denials of due process and equal protection, reduce congressional representation of states denying Black male voting (Section 2), and empower Congress to enforce the amendment's provisions (Section 5); POV is Radical and moderate Republican congressional majority creating the constitutional foundation for federal civil-rights enforcement that lay largely dormant from 1877 to the 1950s.
      `
    },
    {
      id: 'apushrec6-content-2-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Johnson\'s claim that the Civil Rights Act of 1866 went "infinitely beyond" any protection for white Americans is best explained by his',
            options: [
              'alliance with Radical Republicans who wanted land redistribution',
              'standing as a Tennessee Democrat hostile to Black equality',
              'belief that only an amendment could protect the freedpeople',
              'hope of winning Black votes in the presidential race of 1868'
            ],
            correctAnswer: 1,
            explanation: 'Johnson was a Southern Democrat from Tennessee who opposed Black equality and congressional Reconstruction, and his veto aimed to keep civil status under state control. He was the Radicals\' enemy, did not call for an amendment (Republicans wrote the 14th Amendment in response to his veto), and was not seeking Black votes.'
          }
        ]
      }
    },
    {
      id: 'apushrec6-content-3',
      type: 'text' as const,
      content: `
> **4. Frederick Douglass, "What the Black Man Wants" (January 26, 1865, Boston speech)**
> "I am for the 'immediate, unconditional and universal' enfranchisement of the black man, in every State of the Union. Without this, his liberty is a mockery; without this, you might as well almost retain the old name of slavery for his condition."

- **HIPP:** Speech delivered at the annual meeting of the Massachusetts Anti-Slavery Society in Boston on January 26, 1865, as the war neared its end and five days before the House passed the 13th Amendment; intended audience is white Northern abolitionists (some of whom thought their work was finished) and the broader Republican political class; purpose is to argue that emancipation without political rights (especially male suffrage) leaves Black Americans defenseless against Southern white retaliation, and to demand the franchise as the indispensable next step; POV is the leading Black abolitionist of the era, anticipating both the post-emancipation struggle for citizenship and the eventual constitutional recognition in the 14th and 15th Amendments.

> **5. Justice Henry Billings Brown, *Plessy v. Ferguson* (1896, majority opinion); Justice John Marshall Harlan dissent**
> Brown: "Legislation is powerless to eradicate racial instincts."  
> Harlan: "Our Constitution is color-blind, and neither knows nor tolerates classes among citizens."

- **HIPP:** Supreme Court decision (1896) upholding the constitutionality of Louisiana's Separate Car Act (1890), which required "equal but separate" railway accommodations; intended audience is state legislatures, federal courts, and the post-Reconstruction political order; purpose of the majority is to ratify the South's racial-segregation regime by reinterpreting the 14th Amendment's equal-protection clause to permit state-imposed racial separation; purpose of Harlan's dissent is to insist that the Constitution is "color-blind" and to reject segregation as a violation of equal protection; POV of the majority is post-Reconstruction Court accommodating Southern white-supremacist politics; POV of Harlan is a former slaveholder turned reluctant defender of constitutional equality.
      `
    },
    {
      id: 'apushrec6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best identifies the point of view of Justice Harlan\'s dissent in Plessy v. Ferguson (1896)?',
            options: [
              'A Radical Republican from Massachusetts who had never owned slaves',
              'A Confederate veteran who saw segregation as required by the Constitution',
              'A Southern Democrat who wanted segregation left to each state legislature',
              'A former Kentucky slaveholder who came to defend equality under the law'
            ],
            correctAnswer: 3,
            explanation: 'Harlan had owned slaves in Kentucky and fought for the Union, and as a justice he argued that "our Constitution is color-blind." That background makes his dissent striking. He was not a Massachusetts Radical, a Confederate veteran or a defender of segregation.'
          }
        ]
      }
    },
    {
      id: 'apushrec6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing the Mississippi Black Code was passed in late 1865 during Andrew Johnson's lenient 'Presidential Reconstruction' is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing the 14th Amendment was framed to constitutionalize the Civil Rights Act of 1866 and prevent another Johnson-style veto from blocking civil rights is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Justice Harlan was a former Kentucky slaveholder turned defender of constitutional equality is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'purpose', 'point of view'],
        hint1: 'The Johnson Presidential Reconstruction window situates the Code — that is context.',
        hint2: 'Constitutionalizing the 1866 statute names what the amendment was for — that is purpose.',
        hint3: 'Former-slaveholder identity names Harlan\'s position — that is POV.',
        explanation: 'Each HIPP element does different work: timing/situation → context; rhetorical-political goal → purpose; identity → POV.'
      }
    },
    {
      id: 'apushrec6-content-4',
      type: 'text' as const,
      content: `
## AP SAQ Structure

From May 2027 all three SAQs are required and all three are sourced: SAQ 1 uses a secondary text, SAQ 2 a primary text, and SAQ 3 a primary or secondary non-text source (a cartoon, map or chart), each from a different period between 1491 and 2001. A Reconstruction SAQ built on a source like these typically asks you to:

- **A. Identify** or describe one specific Reconstruction-era law, amendment, or event (often one the source refers to)
- **B. Explain** how it shaped citizenship, civil rights, or federal-state power
- **C. Compare** to a different law/amendment, OR explain a perspective (Black freedpeople, Southern white planters, white Northern voters, Indigenous nations during the same period)

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating Reconstruction as a failure tout court | Federal Reconstruction was dismantled — but the constitutional framework (13/14/15) survived to be revived in the 1950s–60s |
| Treating Black freedpeople as passive | Freedpeople actively reorganized families, founded churches, schools, and political organizations, voted in massive numbers, and held office |
| Ignoring the Indigenous Plains wars | The same federal government that withdrew from Southern Reconstruction (1877) waged the Sioux, Apache, and Nez Percé wars and passed the Dawes Act (1887) |
| Treating the 14th Amendment as immediately effective | Its civil-rights potential was read narrowly by the Supreme Court (Slaughterhouse 1873, Civil Rights Cases 1883, Plessy 1896) and lay largely dormant for ~70 years |
| Quoting documents without HIPP | Required for the complexity point |

> 🔑 Key takeaway: Each Reconstruction document is a move in a constitutional struggle. Black Codes try to reproduce slavery; Johnson tries to block federal civil rights; the 14th Amendment tries to constitutionalize them; Douglass demands suffrage; Plessy ratifies retreat — and Harlan\'s dissent foreshadows Brown v. Board (1954).
      `
    },
    {
      id: 'apushrec6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — match the document/event to its identifier**`,
      exercise: {
        questions: [
          {
            question: 'The amendment ratified in 1868 that established birthright citizenship and required equal protection.',
            answer: 'Fourteenth Amendment',
            acceptableAnswers: ['Fourteenth Amendment', '14th Amendment'],
            hint: 'Drafted to constitutionalize the Civil Rights Act of 1866.'
          },
          {
            question: 'The 1896 Supreme Court case that upheld "separate but equal" railway cars.',
            answer: 'Plessy v. Ferguson',
            acceptableAnswers: ['Plessy v. Ferguson', 'Plessy v Ferguson', 'Plessy vs Ferguson', 'Plessy vs. Ferguson'],
            hint: 'Justice Harlan dissented; Brown v. Board (1954) eventually overturned it.'
          },
          {
            question: 'The 1865 federal agency created to assist freedpeople with food, schools, and labor contracts.',
            answer: "Freedmen's Bureau",
            acceptableAnswers: ["Freedmen's Bureau", "Freedmens Bureau", 'Bureau of Refugees, Freedmen, and Abandoned Lands'],
            hint: 'Underfunded and largely shut down by 1872.'
          }
        ]
      }
    },
    {
      id: 'apushrec6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Briefly explain ONE way an event between 1865 and 1877 contributed to the end of Reconstruction." Which response would earn the point?',
            options: [
              'The Compromise of 1877 was a deal made after the election of 1876, and it was one of the most famous agreements of the Gilded Age',
              'The Compromise of 1877 sent more federal troops to the South, which let Republican governments survive into the 1880s',
              'The Compromise of 1877 gave Hayes the presidency and led to the removal of federal troops, so the last Republican governments fell',
              'The Compromise of 1877 ended the Civil War, which allowed Johnson to restore Southern governments under his lenient plan'
            ],
            correctAnswer: 2,
            explanation: 'The strongest response names the event and explains how it ended Reconstruction: withdrawing the troops let Democrats take over South Carolina and Louisiana. The "most famous agreements" answer only identifies the compromise, the answer about sending more troops reverses its effect, and the Johnson answer confuses it with 1865.'
          },
          {
            question: 'Which short answer best shows AP "complexity" about the claim that "Reconstruction failed"?',
            options: [
              'Reconstruction failed completely and left no lasting change of any kind',
              'Reconstruction succeeded fully, and Black rights were secure after 1877',
              'Its political gains were reversed, yet its amendments later aided civil rights',
              'Its main achievement was the Dawes Act, which protected Native land claims'
            ],
            correctAnswer: 2,
            explanation: 'The strongest answer weighs both sides: Black political power was destroyed after 1877, but the 14th and 15th Amendments and institutions such as Black colleges later supported the civil rights movement. The "failed completely" and "succeeded fully" answers are too absolute, and the Dawes Act (1887) broke up Native land.'
          }
        ]
      }
    }
  ]
}
