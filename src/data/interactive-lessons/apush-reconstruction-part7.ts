export const apushReconstructionPart7Data = {
  topicSlug: 'apush-reconstruction',
  sections: [
    {
      id: 'apushrec7-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Reconstruction

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1865–1896 |
| Comparison: Presidential vs. Congressional Reconstruction |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: Reconstruction (1865–1877) was a constitutional revolution (13th, 14th, 15th Amendments and federal civil-rights enforcement) that was politically dismantled within a generation but whose constitutional framework would later anchor the 20th-century Civil Rights Movement.
      `
    },
    {
      id: 'apushrec7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1865–1896

| Year | Event | AP Significance |
|---|---|---|
| 1865 | 13th Amendment ratified; Lincoln assassinated; Andrew Johnson begins Presidential Reconstruction; Freedmen's Bureau established; Black Codes passed | Constitutional abolition; presidential leniency vs. Black Codes |
| 1866 | Civil Rights Act of 1866 (over Johnson veto); Memphis & New Orleans race massacres; Republicans win midterms decisively | Federal civil-rights statute; massacres delegitimize Johnson |
| 1867 | Reconstruction Acts (March); military rule of South; Tenure of Office Act | Congressional Reconstruction begins |
| 1868 | 14th Amendment ratified; Andrew Johnson impeached (acquitted by 1 vote); Grant elected | Birthright citizenship + equal protection |
| 1869 | Transcontinental Railroad completed | Plains Wars intensify |
| 1870 | 15th Amendment ratified (race not basis for denying male suffrage); first Enforcement Act | Constitutional voting protection (later evaded) |
| 1871 | Ku Klux Klan Act (third Enforcement Act) | Federal prosecution of KKK |
| 1872 | Freedmen's Bureau largely shut down | Federal retreat begins |
| 1873 | Slaughterhouse Cases narrow 14th Amendment | Court restricts federal civil-rights authority |
| 1873 | Panic of 1873 → 5-year depression | Northern attention shifts from Reconstruction |
| 1875 | Civil Rights Act of 1875 (public accommodations) | Last major Reconstruction statute |
| 1876–77 | Disputed Hayes-Tilden election → Compromise of 1877 | Federal troops withdraw; Redeemer governments take over |
| 1883 | *Civil Rights Cases* | Court strikes down 1875 Civil Rights Act's public-accommodations provision |
| 1887 | Dawes Severalty Act | Allotment of Indigenous reservation lands |
| 1890 | Mississippi's new constitution (poll tax, literacy and "understanding" test, long residency requirements) | Systematic Black disfranchisement spreads; Louisiana adds the first grandfather clause in 1898 |
| 1890 | Wounded Knee Massacre | Final major Plains military violence |
| 1896 | *Plessy v. Ferguson* | "Separate but equal" upheld for state-imposed segregation |
      `
    },
    {
      id: 'apushrec7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            question: 'Year the 14th Amendment was ratified.',
            answer: '1868',
            acceptableAnswers: ['1868'],
            hint: 'Same year Andrew Johnson was impeached.'
          },
          {
            question: 'Year the Compromise of 1877 resolved the Hayes-Tilden disputed election.',
            answer: '1877',
            acceptableAnswers: ['1877'],
            hint: 'Federal troops withdrawn from the South.'
          },
          {
            question: 'Year of *Plessy v. Ferguson*.',
            answer: '1896',
            acceptableAnswers: ['1896'],
            hint: '"Separate but equal" upheld; Justice Harlan dissented.'
          }
        ]
      }
    },
    {
      id: 'apushrec7-content-2',
      type: 'text' as const,
      content: `
## Presidential vs. Congressional Reconstruction

| Issue | Presidential Reconstruction (Johnson, 1865–67) | Congressional/Radical Reconstruction (1867–77) |
|---|---|---|
| Authority | President | Congress (Republican supermajority post-1866) |
| Conditions for state readmission | Minimal: ratify 13th Amendment, repudiate secession | Ratify 14th Amendment, accept Black male suffrage, draft new state constitutions |
| Black political rights | None protected | Black male suffrage protected; Black officeholders elected |
| Federal enforcement | Minimal | Military districts (1867 Acts), Enforcement Acts (1870–71), KKK Act |
| Land redistribution | None (Johnson reversed Sherman's Special Field Order 15) | Generally none (40 acres and a mule was not policy) |
| Outcome | Black Codes; mass anti-Black violence (Memphis, New Orleans 1866) | 14th & 15th Amendments; brief Black political incorporation |
      `
    },
    {
      id: 'apushrec7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Date & Comparison Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which statement best contrasts Presidential Reconstruction (1865–1867) with Congressional Reconstruction (1867–1877)?',
            options: [
              'Johnson set minimal terms, while Congress required Black male suffrage',
              'Johnson imposed military rule, while Congress let the states rejoin freely',
              'Johnson required the 14th Amendment, while Congress asked only for oaths',
              'Johnson gave land to freedpeople, while Congress returned it to planters'
            ],
            correctAnswer: 0,
            explanation: 'Johnson asked only that states abolish slavery, void secession and repudiate Confederate debts, while the Reconstruction Acts required new constitutions with Black male suffrage and ratification of the 14th Amendment. The other options reverse the two programs.'
          }
        ]
      }
    },
    {
      id: 'apushrec7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **13th Amendment (1865)** | Abolished slavery (except as criminal punishment) |
| **Andrew Johnson** | President 1865–69; Tennessee Democrat; lenient Reconstruction; impeached 1868 (acquitted by 1 vote) |
| **Freedmen's Bureau (1865)** | Federal agency for food, schools, labor contracts; underfunded; mostly shut by 1872 |
| **Black Codes (1865)** | Southern laws reproducing slavery via vagrancy/labor contracts |
| **Civil Rights Act of 1866** | First federal civil-rights law; over Johnson veto |
| **Reconstruction Acts (1867)** | Military districts; conditions for state readmission |
| **Tenure of Office Act (1867)** | Restricted presidential firing of officials; Johnson violation triggered impeachment |
| **14th Amendment (1868)** | Birthright citizenship + due process + equal protection + Sec. 5 enforcement |
| **15th Amendment (1870)** | Race cannot be basis for denying male suffrage |
| **Enforcement Acts (1870–71)** | Federal prosecution of KKK |
| **KKK Act (1871)** | Authorized military force against KKK |
| **Slaughterhouse Cases (1873)** | Narrowed 14th Amendment privileges-or-immunities clause |
| **Civil Rights Act of 1875** | Public accommodations (struck down 1883) |
| **Compromise of 1877** | Hayes presidency in exchange for federal troop withdrawal |
| **Redeemers** | Southern Democrats who took back state governments |
| **Sharecropping** | Tenant farming arrangement that locked Black farmers in debt |
| **Civil Rights Cases (1883)** | Struck down 1875 Civil Rights Act's public-accommodations provision |
| **Mississippi constitution of 1890** | Poll tax, literacy and "understanding" test, residency rules → Black disfranchisement (the grandfather clause came later, from Louisiana in 1898; "Mississippi Plan" first meant the violent 1875 election campaign) |
| **Plessy v. Ferguson (1896)** | "Separate but equal" — state-imposed segregation upheld |
| **Booker T. Washington** | Atlanta Compromise (1895): vocational education + economic uplift over political agitation |
| **W.E.B. Du Bois** | Demanded full civil and political rights; co-founded the NAACP (1909) |
| **Ida B. Wells** | Anti-lynching journalist and activist |
| **Dawes Severalty Act (1887)** | Broke up reservations into individual allotments |
| **Wounded Knee (1890)** | U.S. Army massacre of Lakota; ended major Plains military violence |
      `
    },
    {
      id: 'apushrec7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Date & Comparison Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which sequence correctly links the end of Reconstruction to later disfranchisement?',
            options: [
              'Plessy v. Ferguson ordered troops out of the South, and the Compromise of 1877 then upheld segregation',
              'After troops left in 1877, Redeemer governments took power and later rewrote voting laws to exclude Black men',
              'The 15th Amendment created poll taxes in 1870, and the Compromise of 1877 later abolished all of them',
              'Mississippi\'s 1890 constitution restored Black voting, and Plessy v. Ferguson then extended it in 1896'
            ],
            correctAnswer: 1,
            explanation: 'After Hayes withdrew the troops in 1877, Democratic "Redeemer" governments consolidated power, and from 1890 states such as Mississippi used poll taxes, literacy tests and residency rules to disfranchise Black voters. Plessy (1896) concerned segregation, not troops, and the other sequences reverse cause and effect.'
          }
        ]
      }
    },
    {
      id: 'apushrec7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each event to its category.**`,
      exercise: {
        dropdowns: [
          {
            label: "13th Amendment (1865), 14th Amendment (1868), and 15th Amendment (1870) are best categorized as: ___",
            options: ['Reconstruction Amendments', 'Reconstruction enforcement statutes', 'Court cases narrowing Reconstruction', 'Indigenous-policy laws']
          },
          {
            label: "Civil Rights Act (1866), Enforcement Acts (1870–71), KKK Act (1871), and Civil Rights Act (1875) are best categorized as: ___",
            options: ['Reconstruction Amendments', 'Reconstruction enforcement statutes', 'Court cases narrowing Reconstruction', 'Indigenous-policy laws']
          },
          {
            label: "Slaughterhouse (1873), Civil Rights Cases (1883), and Plessy v. Ferguson (1896) are best categorized as: ___",
            options: ['Reconstruction Amendments', 'Reconstruction enforcement statutes', 'Court cases narrowing Reconstruction', 'Indigenous-policy laws']
          }
        ],
        correctAnswers: ['Reconstruction Amendments', 'Reconstruction enforcement statutes', 'Court cases narrowing Reconstruction'],
        hint1: 'The three Reconstruction Amendments are constitutional changes.',
        hint2: 'Civil Rights Acts and Enforcement Acts are statutory enforcement.',
        hint3: 'Slaughterhouse, Civil Rights Cases, and Plessy are the Court\'s narrowing line.',
        explanation: 'Reconstruction broke into three streams: amendments (constitutional), enforcement statutes (legislative), and Court decisions that progressively narrowed both. The same period saw Indigenous-policy laws (Dawes Act 1887) on a separate track.'
      }
    },
    {
      id: 'apushrec7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy for Reconstruction

> ⚡ Sample DBQ-style prompt:
> *"Evaluate the extent to which Reconstruction (1865–1877) succeeded in transforming American citizenship and civil rights."*

**Approach:**

1. **Thesis (defensible claim):** Reconstruction produced enduring constitutional change (the 13th, 14th, and 15th Amendments) but failed to translate that constitutional change into lasting political rights for Black Americans before federal Reconstruction was politically dismantled in 1877 and judicially undermined by 1896.
2. **Contextualization:** Connect to Lincoln's assassination (April 1865), Andrew Johnson's lenient Presidential Reconstruction (1865–67), the Black Codes, and the resulting Republican Congressional takeover (1867).
3. **Evidence (specific):** 13th, 14th, 15th Amendments; Civil Rights Acts (1866, 1875); Freedmen's Bureau; military districts; ~2,000 Black officeholders elected during Reconstruction; Slaughterhouse (1873); Compromise of 1877; Civil Rights Cases (1883); Mississippi's disfranchising constitution (1890); Plessy (1896).
4. **Analysis (sourcing for documents in DBQ):** Use HIPP on at least 3 documents.
5. **Complexity (the elusive 7th point):** Argue that Reconstruction's constitutional legacy lay dormant under Plessy but was eventually revived to support Brown v. Board (1954) and the Civil Rights Act of 1964; the period also produced enduring Black institutional infrastructure (AME Church, Black colleges, mutual-aid societies, Black political organizing) that survived Redeemer rule and provided the organizational base for the 20th-century Civil Rights Movement.

> 📝 **May 2027 format:** The DBQ (60 minutes, including a 15-minute reading period) uses this same thesis-contextualization-evidence-sourcing-complexity structure. The LEQ is now one required prompt with no choice, so practice a CCOT or causation essay on Reconstruction without documents, and expect all three SAQs to come with a source, one of them a non-text source such as a cartoon.

> 🔑 Key takeaway: Reconstruction was both a constitutional revolution and a political defeat. The 14th Amendment is one of the most consequential documents in U.S. history; its dormancy from 1877 to the 1950s shaped American race politics for nearly a century.
      `
    },
    {
      id: 'apushrec7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — DBQ thesis & complexity**`,
      exercise: {
        questions: [
          {
            question: 'DBQ prompt: "Evaluate the extent to which Reconstruction (1865–1877) succeeded in transforming American citizenship and civil rights." Which thesis is most defensible?',
            options: [
              'Reconstruction changed nothing, since every gain it made had disappeared within a year of the war\'s end',
              'Reconstruction rewrote citizenship in the Constitution, but its political gains were undone after federal enforcement ended',
              'Reconstruction fully secured equal rights, which Black Southerners then enjoyed without interruption into the 1900s',
              'Reconstruction was mainly about Western expansion, so it had little bearing on citizenship or civil rights'
            ],
            correctAnswer: 1,
            explanation: 'A defensible thesis makes a claim and qualifies it: the 14th and 15th Amendments transformed citizenship on paper, while Redemption, court rulings and disfranchisement undid most practical gains. The other options are too absolute or misread the period.'
          },
          {
            question: 'Which example would best serve as outside evidence that the Supreme Court narrowed the 14th Amendment?',
            options: [
              'The Slaughterhouse Cases, which limited the privileges or immunities clause',
              'The Reconstruction Acts, which required states to ratify the amendment',
              'The Civil Rights Act of 1866, which first defined national citizenship',
              'The Enforcement Acts, which made interference with voting a federal crime'
            ],
            correctAnswer: 0,
            explanation: 'In the Slaughterhouse Cases (1873) the Court read the privileges or immunities clause to cover only a few rights of national citizenship, leaving most civil rights to the states. The other three are acts of Congress that expanded, rather than narrowed, federal protection.'
          }
        ]
      }
    }
  ]
}
