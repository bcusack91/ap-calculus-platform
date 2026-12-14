export const apushCivilWarPart7Data = {
  topicSlug: 'apush-civil-war',
  sections: [
    {
      id: 'apushciv7-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Civil War

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1850–1865 |
| Comparison: Union vs. Confederate strategies & advantages |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: The Civil War (1861–65) was the constitutional and military resolution of decades of sectional crisis over slavery's expansion; its outcome — Union preserved, slavery abolished, federal supremacy reaffirmed, Reconstruction begun — restructured the American republic.
      `
    },
    {
      id: 'apushciv7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1850–1865

| Year | Event | AP Significance |
|---|---|---|
| 1850 | Compromise of 1850 (Clay/Douglas); Fugitive Slave Act | Postpones crisis but radicalizes Northern opinion |
| 1851 | Stowe begins *Uncle Tom's Cabin* (book published 1852) | Mass antislavery sentiment in the North |
| 1854 | Kansas-Nebraska Act; Republican Party founded | 36°30' repealed; popular sovereignty; Whig collapse |
| 1856 | "Bleeding Kansas"; Sumner caning by Brooks | Sectional violence in territories and Senate |
| 1857 | *Dred Scott v. Sandford* | Court rules Black Americans cannot be citizens; Missouri Compromise unconstitutional |
| 1858 | Lincoln-Douglas debates | Freeport Doctrine; Lincoln gains national reputation |
| 1859 | John Brown's raid on Harpers Ferry | Armed abolitionism; Southern panic |
| 1860 | Lincoln elected | Republicans win without a single Southern state |
| 1860–61 | Lower South secession (SC Dec 1860 → 6 more by Feb 1861) | Confederate States of America formed Feb 1861 |
| 1861 | Fort Sumter (April); Upper South secession; First Bull Run | War begins |
| 1862 | Antietam (Sept); Confiscation Acts; preliminary Emancipation Proclamation (Sept 22) | Bloodiest single day; war aims expand |
| 1863 | Emancipation Proclamation (Jan 1); Gettysburg & Vicksburg (July); NYC Draft Riots; Gettysburg Address (Nov) | Strategic turning point; war aims redefined |
| 1864 | Sherman's March to the Sea; Lincoln reelected | Confederate collapse begins |
| 1865 | Lee surrenders at Appomattox (April 9); Lincoln assassinated (April 14); 13th Amendment ratified (Dec) | War ends; slavery abolished |
      `
    },
    {
      id: 'apushciv7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            question: 'Year of the Kansas-Nebraska Act AND the founding of the Republican Party.',
            answer: '1854',
            acceptableAnswers: ['1854'],
            hint: 'Same year, two huge events.'
          },
          {
            question: 'Year of *Dred Scott v. Sandford*.',
            answer: '1857',
            acceptableAnswers: ['1857'],
            hint: 'A year before the Lincoln-Douglas debates.'
          },
          {
            question: 'Year of Antietam AND the preliminary Emancipation Proclamation.',
            answer: '1862',
            acceptableAnswers: ['1862'],
            hint: 'Antietam: September; preliminary Proclamation: 5 days later.'
          }
        ]
      }
    },
    {
      id: 'apushciv7-content-2',
      type: 'text' as const,
      content: `
## Union vs. Confederate Comparison

| Factor | Union | Confederacy |
|---|---|---|
| Population | ~22 million (incl. about 430,000 enslaved people in the loyal border states) | ~9 million (incl. ~3.5 million enslaved) |
| Industry | ~90% of national industrial output | ~10% of national industrial output |
| Railroads | ~70% of national mileage | ~30% of national mileage |
| Naval power | Existing U.S. Navy + new construction | Almost none; depended on commerce raiders & blockade runners |
| Strategy | Anaconda Plan: blockade Southern coasts, control Mississippi, pressure Richmond | Defensive war + appeal for European recognition + invasions of North (Antietam 1862, Gettysburg 1863) |
| Foreign policy goal | Block European recognition of Confederacy | Win European (esp. British, French) recognition |
| Diplomatic situation | Strong: Trent Affair 1861 resolved without war; Emancipation 1862 made recognition politically toxic | Weak after Antietam/Emancipation; cotton-diplomacy failed because Britain had Egyptian/Indian cotton |
| Government | Two-party system (Republicans + War Democrats); Lincoln expanded executive power, suspended habeas corpus | One-party (no parties officially); Davis fought governors over conscription, taxation, supply |
| Black soldiers | ~180,000 in U.S. Colored Troops by 1865 | Refused (until brief, ineffective March 1865 authorization) |
      `
    },
    {
      id: 'apushciv7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Date & Comparison Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which of the following best explains why Confederate "King Cotton" diplomacy failed?',
            options: [
              'Britain drew on stored cotton and new supplies from Egypt and India',
              'France joined the Union blockade of Southern ports in early 1862',
              'The Confederacy refused to sell cotton to any European buyers at all',
              'Congress banned all trade between Britain and the United States'
            ],
            correctAnswer: 0,
            explanation: 'British mills had large stocks from the 1860 crop and turned to Egyptian and Indian cotton, and after the Emancipation Proclamation recognizing a slaveholding Confederacy became politically difficult. France never joined the blockade, and Congress did not cut off trade with Britain.'
          }
        ]
      }
    },
    {
      id: 'apushciv7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Compromise of 1850** | CA free; New Mexico/Utah popular sovereignty; stricter Fugitive Slave Act |
| **Fugitive Slave Act (1850)** | Federal officers required to assist; northern resistance via personal-liberty laws |
| **Uncle Tom's Cabin (1852)** | Stowe's antislavery novel; mass northern audience |
| **Kansas-Nebraska Act (1854)** | Repealed 36°30'; popular sovereignty; triggered Bleeding Kansas |
| **Republican Party (1854)** | Free Soil + ex-Whigs + antislavery Democrats |
| **Bleeding Kansas (1856)** | Sectional violence over slavery in Kansas |
| **Sumner-Brooks Caning (1856)** | South Carolina's Brooks beat MA Sen. Sumner over abolitionist speech |
| **Dred Scott (1857)** | Black Americans not citizens; Missouri Compromise unconstitutional |
| **Lincoln-Douglas Debates (1858)** | Senate race in IL; Freeport Doctrine |
| **John Brown's Raid (1859)** | Harpers Ferry armory raid; Brown executed; Southern alarm |
| **Election of 1860** | Lincoln wins without single Southern state; 4-way race |
| **Confederate States of America (Feb 1861)** | Lower South secedes; Davis president; Stephens "Cornerstone Speech" |
| **Fort Sumter (April 1861)** | Confederate attack starts war |
| **Anaconda Plan** | Union strategy: blockade + Mississippi + Richmond |
| **Trent Affair (1861)** | Diplomatic crisis; resolved without war |
| **First Bull Run (July 1861)** | Confederate victory; war's length becomes clear |
| **Antietam (Sept 1862)** | Bloodiest single day; strategic Union victory |
| **Emancipation Proclamation (Jan 1, 1863)** | Freed enslaved in rebellious areas; authorized USCT |
| **U.S. Colored Troops (USCT)** | ~180,000 Black soldiers in Union army |
| **Gettysburg (July 1–3, 1863)** | Lee's invasion repulsed; turning point East |
| **Vicksburg (July 4, 1863)** | Grant takes Mississippi River; turning point West |
| **NYC Draft Riots (July 1863)** | Anti-draft, anti-Black violence; ~120 killed |
| **Gettysburg Address (Nov 1863)** | "New birth of freedom" |
| **Sherman's March to the Sea (Nov–Dec 1864)** | Total war; broke Confederate will |
| **Election of 1864** | Lincoln defeats McClellan; war Democrats split |
| **Appomattox (April 9, 1865)** | Lee surrenders to Grant |
| **Lincoln Assassinated (April 14, 1865)** | Booth at Ford's Theatre; Andrew Johnson succeeds |
| **13th Amendment (Dec 1865)** | Abolishes slavery |
      `
    },
    {
      id: 'apushciv7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Date & Comparison Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which sequence correctly connects Antietam, emancipation and Black military service?',
            options: [
              'Black regiments won Antietam, which then led Congress to pass the 13th Amendment',
              'Antietam allowed a proclamation that opened the Union army to Black enlistment',
              'The Proclamation came first, and it led Lee to invade Maryland at Antietam',
              'Black enlistment began in 1861, and Antietam ended it until the war was over'
            ],
            correctAnswer: 1,
            explanation: 'Antietam (September 17, 1862) gave Lincoln the success he wanted, the preliminary Proclamation followed on September 22, and the final Proclamation of January 1, 1863 opened the army to Black men. Black regiments did not fight at Antietam, and the Proclamation came after the battle.'
          }
        ]
      }
    },
    {
      id: 'apushciv7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — DBQ thesis & complexity**`,
      exercise: {
        questions: [
          {
            question: 'Which example would best serve as outside evidence of opposition to the war within the Union?',
            options: [
              'The Richmond bread riot, in which women in the Confederate capital demanded food',
              'The New York City draft riots, in which mobs attacked draft offices and Black residents',
              'The Sand Creek Massacre, in which Colorado volunteers attacked a peaceful Cheyenne camp',
              'The assault on Fort Wagner, in which the 54th Massachusetts lost nearly half its men'
            ],
            correctAnswer: 1,
            explanation: 'The July 1863 draft riots in New York, fueled by anger at conscription and the \\$300 commutation fee, show class and racial opposition to the war in the North. The bread riot happened in the Confederacy, and Sand Creek and Fort Wagner are not examples of Northern opposition to the war.'
          }
        ]
      }
    },
    {
      id: 'apushciv7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy for the Civil War

> ⚡ Sample DBQ-style prompt:
> *"Evaluate the extent to which the Emancipation Proclamation (1863) transformed the Civil War."*

**Approach:**

1. **Thesis (defensible claim):** The Emancipation Proclamation transformed the Civil War from a war for the Union into a war for the Union and emancipation, but its effect depended on Union military success and the actions of self-emancipating Black Americans.
2. **Contextualization:** Connect to two years of war pressure, the Confiscation Acts (1861, 1862), and the strategic Union victory at Antietam (Sept 17, 1862) that gave Lincoln the political capital to issue the Proclamation.
3. **Evidence (specific):** Border-state exemption (MD, KY, MO, DE) showed the war-powers basis; ~180,000 Black men in the USCT; blocked European recognition (Britain & France); 13th Amendment (Dec 1865) constitutionalized abolition.
4. **Analysis (sourcing for documents in DBQ):** Use HIPP on at least 3 documents.
5. **Complexity (the elusive 7th point):** Argue that the Proclamation depended on factors outside Lincoln's control: Union military success (without Antietam, no Proclamation; without Vicksburg/Gettysburg, the Proclamation might have been undone), self-emancipating enslaved people (whose flight to Union lines made emancipation a fact before it was a policy), and Congressional action via the 13th Amendment (which was constitutionally necessary because the Proclamation was a war-powers measure).

> 📝 **May 2027 format:** The DBQ (60 minutes, including a 15-minute reading period) uses this same thesis-contextualization-evidence-sourcing-complexity structure. The LEQ is now one required prompt with no choice, so practice a causation or CCOT essay on this period without documents, and remember that all three SAQs now come with a source.

> 🔑 Key takeaway: The Civil War destroyed slavery, preserved the Union, and reshaped federal-state relations. The Reconstruction Amendments (13, 14, 15) constitutionalized those gains — but their enforcement remained politically contested.
      `
    },
    {
      id: 'apushciv7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each event to its category.**`,
      exercise: {
        dropdowns: [
          {
            label: "Compromise of 1850, Kansas-Nebraska Act (1854), and Dred Scott (1857) are best categorized as: ___",
            options: ['constitutional/political flashpoints over slavery\'s expansion', 'major Union military victories', 'Confederate diplomatic initiatives', 'Reconstruction Amendments']
          },
          {
            label: "Antietam (Sept 1862), Gettysburg (July 1863), and Vicksburg (July 1863) are best categorized as: ___",
            options: ['constitutional/political flashpoints over slavery\'s expansion', 'major Union military victories', 'Confederate diplomatic initiatives', 'Reconstruction Amendments']
          },
          {
            label: "13th, 14th, and 15th Amendments are best categorized as: ___",
            options: ['constitutional/political flashpoints over slavery\'s expansion', 'major Union military victories', 'Confederate diplomatic initiatives', 'Reconstruction Amendments']
          }
        ],
        correctAnswers: ['constitutional/political flashpoints over slavery\'s expansion', 'major Union military victories', 'Reconstruction Amendments'],
        hint1: '1850/1854/1857 are constitutional and political clashes over slavery in territories.',
        hint2: 'Antietam, Gettysburg, and Vicksburg are the three turning-point Union victories.',
        hint3: 'The 13th, 14th, and 15th are the Reconstruction Amendments.',
        explanation: 'Civil War topics break into three streams: pre-war constitutional flashpoints, military turning points, and the Reconstruction Amendments that constitutionalized the war\'s outcome.'
      }
    },
    {
      id: 'apushciv7-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — DBQ thesis & complexity**`,
      exercise: {
        questions: [
          {
            question: 'DBQ prompt: "Evaluate the extent to which the Emancipation Proclamation (1863) transformed the Civil War." Which thesis is most defensible?',
            options: [
              'The Proclamation turned the war into a fight against slavery, though its effect relied on Union victories and on enslaved people who fled',
              'The Proclamation changed nothing, because it freed no one and was ignored by the Union army for the rest of the war',
              'The Proclamation ended slavery throughout the United States at once and made a later constitutional amendment unnecessary',
              'The Proclamation was issued in 1861 to keep the border states loyal, and it had little to do with the war\'s purpose'
            ],
            correctAnswer: 0,
            explanation: 'A defensible thesis makes a claim and sets limits on it: the Proclamation changed the war\'s purpose and opened the army to Black soldiers, but it depended on military success and self-emancipation. The other options are either factually wrong or too absolute to defend.'
          }
        ]
      }
    }
  ]
}
