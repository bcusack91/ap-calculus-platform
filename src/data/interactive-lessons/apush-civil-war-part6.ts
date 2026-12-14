export const apushCivilWarPart6Data = {
  topicSlug: 'apush-civil-war',
  sections: [
    {
      id: 'apushciv6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Civil War

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for sectional-crisis and Civil War documents |
| Document bank: Calhoun, Lincoln (House Divided + First Inaugural), Emancipation Proclamation, Gettysburg Address |
| AP SAQ structure for Civil War prompts |
| Common AP traps to avoid |

> 🔑 Key idea: Documents from 1850–1865 are political moves in an escalating sectional crisis: Calhoun warning the Union, Lincoln defining the political and constitutional terms, the Emancipation Proclamation transforming war aims, and the Gettysburg Address re-founding the republic on a new birth of freedom.
      `
    },
    {
      id: 'apushciv6-content',
      type: 'text' as const,
      content: `
## HIPP for Sectional-Crisis Documents

| Letter | Question | 1850–1865 Application |
|---|---|---|
| **H**istorical context | What sectional moment? | Pre/post Compromise of 1850? Pre/post Kansas-Nebraska 1854? Pre/post Dred Scott 1857? Pre/post Sumter 1861? Pre/post Antietam 1862? |
| **I**ntended audience | Who needed to be persuaded? | Senate colleagues? Northern Republican voters? Southern Unionists? Border states? European powers? Soldiers and families? |
| **P**urpose | What was the document trying to do? | Save the Union? Define a constitutional position? Justify secession? Reframe war aims? Sanctify the dead? |
| **P**oint of view | What position? | South Carolina senator? Republican president-elect? Wartime president? Confederate leader? Black Union soldier? |

## Document Bank

> **1. John C. Calhoun, Last Major Senate Speech (March 4, 1850, read by Senator Mason as Calhoun was dying)**
> "It is a great mistake to suppose that disunion can be effected by a single blow. The cords which bind these States together in one common Union are far too numerous and powerful for that. Disunion must be the work of time."

- **HIPP:** Calhoun's last major Senate speech, delivered as he was dying, during the Compromise of 1850 debate; intended audience is the U.S. Senate, the Southern political class, and the Northern political class; purpose is to warn that the Union will dissolve unless the North accepts equal Southern rights in the territories, ends antislavery agitation, returns fugitive slaves, and accepts a constitutional amendment restoring sectional balance; POV is the leading constitutional theorist of state rights and slavery defense, who had been refining nullification and minority-protection doctrine for two decades.
      `
    },
    {
      id: 'apushciv6-content-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best describes the purpose of Calhoun\'s March 1850 Senate speech?',
            options: [
              'To endorse Clay\'s omnibus bill as a final settlement of the crisis',
              'To announce that South Carolina would secede before the session ended',
              'To warn of disunion unless the North met the South\'s demands',
              'To propose that Congress end the slave trade in Washington, D.C.'
            ],
            correctAnswer: 2,
            explanation: 'Calhoun warned that the Union would come apart over time unless the North granted equal Southern rights in the territories, stopped antislavery agitation, returned fugitives and accepted a constitutional amendment restoring sectional balance. He opposed the compromise, announced no secession, and the D.C. slave-trade ban was a concession to the North.'
          }
        ]
      }
    },
    {
      id: 'apushciv6-content-2',
      type: 'text' as const,
      content: `
> **2. Abraham Lincoln, "House Divided" Speech (June 16, 1858, accepting Illinois Republican Senate nomination)**
> "A house divided against itself cannot stand. I believe this government cannot endure, permanently half slave and half free."

- **HIPP:** Speech accepting the Illinois Republican nomination for U.S. Senate against incumbent Stephen Douglas in June 1858, after the Dred Scott decision (1857) and the Kansas-Nebraska Act (1854); intended audience is Illinois Republicans, Northern voters more broadly, and Douglas (whose "popular sovereignty" doctrine Lincoln means to attack); purpose is to argue that the slavery crisis cannot be deferred indefinitely and that the country must commit either to slavery's expansion or to its eventual extinction; POV is moderate Republican lawyer who opposes slavery's expansion (not its existing presence) and rejects Douglas's evasion via "popular sovereignty."

> **3. Abraham Lincoln, First Inaugural Address (March 4, 1861)**
> "We are not enemies, but friends. We must not be enemies."

- **HIPP:** First Inaugural Address delivered after the secession of seven Lower South states (December 1860–February 1861) but before Fort Sumter (April 1861); intended audience is the seceded states, the still-Union Upper South, the Northern public, and European powers watching the crisis; purpose is to deny the legality of secession, pledge non-aggression unless attacked, defend federal authority over federal property (foreshadowing Sumter), reassure on noninterference with existing slavery, and appeal to "the better angels of our nature"; POV is newly inaugurated Republican president working to keep the Upper South in the Union.
      `
    },
    {
      id: 'apushciv6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best identifies the point of view of Lincoln\'s First Inaugural Address (March 4, 1861)?',
            options: [
              'A departing president defending his handling of the secession winter',
              'A Republican president hoping to keep the Upper South in the Union',
              'A Confederate leader explaining why the Lower South had seceded',
              'An abolitionist president promising to free all enslaved people'
            ],
            correctAnswer: 1,
            explanation: 'Lincoln spoke after seven states had seceded but before Fort Sumter, and he denied that secession was legal while promising not to interfere with slavery where it existed, an appeal aimed at the Upper South. He was the incoming, not departing, president, and he made no promise of general emancipation.'
          }
        ]
      }
    },
    {
      id: 'apushciv6-content-3',
      type: 'text' as const,
      content: `
> **4. Abraham Lincoln, Emancipation Proclamation (issued September 22, 1862; effective January 1, 1863)**
> "All persons held as slaves within any State... in rebellion against the United States, shall be then, thenceforward, and forever free."

- **HIPP:** Executive proclamation issued under Lincoln's war powers as commander-in-chief, after the strategic Union victory at Antietam (September 17, 1862); intended audience is the Confederate states (and their enslaved population), the U.S. military, the Northern public, the border slave states (Maryland, Kentucky, Missouri, Delaware — left out because they were not in rebellion), and especially European powers (Britain and France) considering recognition of the Confederacy; purpose is to redefine war aims to include emancipation, undermine the Confederate labor base, authorize Black military enlistment, and make European recognition politically toxic; POV is wartime president acting through military authority on the only legal basis available pre-13th Amendment.

> **5. Abraham Lincoln, Gettysburg Address (November 19, 1863)**
> "Government of the people, by the people, for the people, shall not perish from the earth."

- **HIPP:** Brief speech (272 words) delivered at the dedication of the Soldiers' National Cemetery at Gettysburg, four months after the July 1–3, 1863 battle; intended audience is the assembled mourners, the Northern public, soldiers and their families, and posterity; purpose is to reframe the war as a test of whether democratic government can survive, to consecrate the Union dead, and to call for a "new birth of freedom" — implicitly making emancipation and Black political inclusion part of the war's purpose; POV is wartime president recasting the founding (dating it to 1776 and the Declaration's "all men are created equal" rather than to the Constitution and its compromises with slavery).
      `
    },
    {
      id: 'apushciv6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which piece of historical context matters most when sourcing the Emancipation Proclamation?',
            options: [
              'It was announced after Antietam, using the president\'s war powers',
              'It was issued after Congress had passed the 13th Amendment in 1864',
              'It was drafted after Britain had recognized the Confederacy in 1862',
              'It was published after the border states ended slavery on their own'
            ],
            correctAnswer: 0,
            explanation: 'Lincoln announced the preliminary Proclamation five days after Antietam and justified it as a war measure, which explains why it covered only areas in rebellion. The 13th Amendment passed Congress in 1865, Britain never recognized the Confederacy, and the border states had not abolished slavery.'
          }
        ]
      }
    },
    {
      id: 'apushciv6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — name each speech or document**`,
      exercise: {
        questions: [
          {
            question: 'The 1858 speech in which Lincoln declared that a house divided against itself cannot stand.',
            answer: 'House Divided',
            acceptableAnswers: ['House Divided', 'House Divided Speech', 'A House Divided', 'A House Divided Speech'],
            hint: 'Delivered accepting the Illinois Republican Senate nomination.'
          },
          {
            question: 'The proclamation issued September 1862 that took effect January 1, 1863.',
            answer: 'Emancipation Proclamation',
            acceptableAnswers: ['Emancipation Proclamation'],
            hint: 'Issued under Lincoln\'s war powers after Antietam.'
          },
          {
            question: 'The November 1863 speech that recast the war as a test of whether democratic government can survive.',
            answer: 'Gettysburg Address',
            acceptableAnswers: ['Gettysburg Address'],
            hint: 'Delivered at the dedication of the Soldiers\' National Cemetery.'
          }
        ]
      }
    },
    {
      id: 'apushciv6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing the Emancipation Proclamation was issued only after the strategic Union victory at Antietam is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing the Gettysburg Address dated the founding to 1776 ('Four score and seven years ago') and the Declaration rather than to the Constitution and its slavery compromises is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Calhoun's 1850 speech was directed at U.S. Senate colleagues and the Southern and Northern political classes during the Compromise debate is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'purpose', 'intended audience'],
        hint1: 'Antietam timing situates the proclamation — that is context.',
        hint2: 'Dating the founding to 1776 not 1787 is a deliberate rhetorical move — that is purpose.',
        hint3: 'Speaking to the U.S. Senate during the 1850 debate names the rhetorical target — that is audience.',
        explanation: 'Each HIPP element does different work: timing situates → context; rhetorical move → purpose; rhetorical target → audience.'
      }
    },
    {
      id: 'apushciv6-content-4',
      type: 'text' as const,
      content: `
## AP SAQ Structure

From May 2027 all three SAQs are required and all three are sourced: SAQ 1 uses a secondary text, SAQ 2 a primary text, and SAQ 3 a primary or secondary non-text source (a map, chart or image), each from a different period between 1491 and 2001. An 1850–1865 SAQ built on a source like these typically asks you to:

- **A. Identify** or describe one specific event, document, or actor (often one the source refers to)
- **B. Explain** how it sharpened the sectional crisis or transformed the Union war effort
- **C. Compare** to a different event/document, OR explain the perspective of an excluded group (enslaved people, free Black northerners, women, Native nations during the war)

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating war causes as economic only | The proximate cause was a constitutional and moral crisis over slavery's expansion |
| Treating Lincoln as an immediate emancipator | Lincoln moved deliberately; the Proclamation came nearly two years into the war and was justified on military grounds |
| Treating emancipation as Lincoln's gift | Enslaved people self-emancipated by fleeing to Union lines; their actions forced the policy |
| Ignoring Black soldiers | ~180,000 Black men served in the U.S. Colored Troops; Black military service shaped Reconstruction politics |
| Quoting documents without HIPP | Required for the complexity point |

> 🔑 Key takeaway: Each Civil War-era document is a strategic move. Calhoun warns the Union; Lincoln defines the political-constitutional terms; the Proclamation transforms war aims; Gettysburg re-founds the republic. None of these moves was inevitable.
      `
    },
    {
      id: 'apushciv6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Briefly explain ONE way an event between 1850 and 1861 increased sectional tension." Which response would earn the point?',
            options: [
              'The Kansas-Nebraska Act let settlers vote on slavery north of 36°30\', which led to violence in Kansas and the founding of the Republican Party',
              'The Kansas-Nebraska Act was passed in 1854 and was written by Stephen Douglas, and it was one of the most famous laws of the decade',
              'The Kansas-Nebraska Act banned slavery in Kansas and Nebraska, which calmed sectional conflict until the Dred Scott decision of 1857',
              'The Kansas-Nebraska Act was passed after John Brown\'s raid, which convinced Southern leaders to demand popular sovereignty in the West'
            ],
            correctAnswer: 0,
            explanation: 'The strongest response names the event, states what it did, and explains how it raised tension. The "most famous laws" answer only identifies the act, the answer saying it banned slavery reverses what the act did, and the John Brown answer gets the order wrong, since Brown\'s raid came in 1859.'
          },
          {
            question: 'Which short answer best shows AP "complexity" about the claim that "Lincoln freed the slaves"?',
            options: [
              'Lincoln freed every enslaved person at once when he issued his proclamation',
              'Enslaved people who fled to Union lines pushed the Union toward emancipation',
              'Congress abolished slavery in 1861 over the objections of a reluctant Lincoln',
              'Slavery ended when Britain and France demanded it as the price of neutrality'
            ],
            correctAnswer: 1,
            explanation: 'The strongest answer complicates the claim by showing that people who fled to Union lines forced the issue before Lincoln acted, which led to the Confiscation Acts, Black enlistment and finally the Proclamation. The Proclamation did not free everyone, Congress did not abolish slavery in 1861, and European powers made no such demand.'
          }
        ]
      }
    }
  ]
}
