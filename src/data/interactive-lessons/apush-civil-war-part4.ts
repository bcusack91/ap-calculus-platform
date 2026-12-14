export const apushCivilWarPart4Data = {
  topicSlug: 'apush-civil-war',
  sections: [
    {
      id: 'apushciv4-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Civil War

**Part 4 of 7 — Two Home Fronts and the Union Victory**

---

| Section |
|---------|
| 📖 Paying for the War |
| The Republican Program: Laws Passed Without the South |
| Raising Armies: Conscription in Both Sections |
| Dissent and Civil Liberties |
| Women and the War Effort |
| Causation Skill: Why the Union Won |

> 🔑 **Key Concept:** The CED (Key Concept 5.3.I) says both sides **mobilized their economies and societies** while facing serious opposition at home, and that the Union won through improved military leadership, more effective strategy, key victories, **greater resources**, and the destruction of the South's infrastructure. This part compares the two home fronts with numbers, then builds a multi-causal explanation of the outcome.
      `
    },
    {
      id: 'apushciv4-money',
      type: 'text' as const,
      content: `
## 📖 Paying for the War

A war on this scale cost far more than either government had ever spent. How each side paid for it shaped the outcome.

| Method | Union | Confederacy |
|---|---|---|
| **Taxes** | Morrill Tariff (1861) and later increases; the **first federal income tax** (Revenue Act of 1861), made graduated in 1862; excise taxes collected by a new Bureau of Internal Revenue | Weak taxes that states resisted; a 1863 "tax in kind" took one-tenth of farm produce |
| **Borrowing** | Bond drives marketed to ordinary citizens by banker Jay Cooke | Bonds sold poorly after early hopes faded; a loan backed by cotton in Europe raised little |
| **Paper money** | Legal Tender Act (1862): about \\$450 million in **greenbacks**, paper money not backed by gold | Printed huge sums of paper money; states and cities printed their own |
| **Banking** | **National Banking Acts** (1863, 1864) created federally chartered banks and a uniform national currency | No national banking system |

### The Result in Numbers

| Measure | Union | Confederacy |
|---|---|---|
| Approximate share of war costs paid by taxes | about 21 percent | about 5 percent |
| Approximate price increase over the war | about 80 percent | about 9,000 percent |

### Reading the Data

Union prices rose but stayed manageable because taxes and bond sales soaked up money. Confederate prices exploded because the government paid its bills mostly with new paper money. Wages and soldiers' pay could not keep up, and hunger reached the cities. In the **Richmond bread riot (April 2, 1863)**, hundreds of women broke into shops demanding food in the Confederate capital itself.

> 🔑 **AP Connection:** Inflation is evidence for a **home-front** cause of Confederate defeat. It weakened morale, encouraged desertion, and set yeoman families against planters, so it connects economics to the CED's point about opposition at home.
      `
    },
    {
      id: 'apushciv4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following best explains why Confederate inflation was far worse than Union inflation?',
            options: [
              'The Confederacy relied mainly on printing paper money to pay its costs',
              'Confederate officials tied their currency to the price of gold in London',
              'The Union blockade forced the Confederacy to stop printing paper money',
              'European banks refused to lend to the Union until the war had ended'
            ],
            correctAnswer: 0,
            explanation: 'The Confederacy raised little through taxes or bonds and covered most of its costs with new paper money, so prices rose about 9,000 percent. Its currency was not gold-backed, the blockade did not stop printing, and the Union financed itself mostly at home.'
          }
        ]
      }
    },
    {
      id: 'apushciv4-program',
      type: 'text' as const,
      content: `
## The Republican Program: Laws Passed Without the South

With Southern members gone from Congress, Republicans passed measures that Southern votes had blocked for years. These laws outlasted the war and shaped the economy of the late 1800s.

| Law | Year | What It Did |
|---|---|---|
| **Homestead Act** | 1862 | 160 acres of public land free to settlers who lived on and improved it for five years |
| **Pacific Railway Act** | 1862 | Land grants and loans to the Union Pacific and Central Pacific to build a transcontinental railroad |
| **Morrill Land-Grant College Act** | 1862 | Federal land to the states to fund colleges teaching agriculture and engineering |
| **Higher protective tariffs** | 1861–1864 | Raised duties on imports to protect Northern industry and raise revenue |
| **National Banking Acts** | 1863–1864 | National banks and a uniform paper currency |

These laws put the **free-labor vision** from Part 2 into practice: land for small farmers, railroads to link them to markets, education, and federal support for industry. The war greatly expanded the **power of the federal government**, which is a theme you will need again for Reconstruction and the Gilded Age.
      `
    },
    {
      id: 'apushciv4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The Homestead Act and the Pacific Railway Act (1862) were most directly made possible by',
            options: [
              'Lincoln\'s use of war powers to issue executive orders on land',
              'the absence of Southern members from Congress during the war',
              'a Supreme Court ruling that expanded federal power over states',
              'pressure from Britain to open the West to foreign investment'
            ],
            correctAnswer: 1,
            explanation: 'Southern members had blocked free homesteads and a northern railroad route for years, and secession removed their votes. Both measures were acts of Congress, not executive orders, court rulings or responses to Britain.'
          }
        ]
      }
    },
    {
      id: 'apushciv4-draft',
      type: 'text' as const,
      content: `
## Raising Armies: Conscription in Both Sections

Volunteers filled both armies in 1861. When enlistments ran out, both governments turned to a draft, and both drafts were attacked as unfair to the poor.

| Feature | Confederacy | Union |
|---|---|---|
| **Draft law** | Conscription Act, **April 1862** | Enrollment Act, **March 1863** |
| **Ways out** | Hiring a substitute (until late 1863); exemptions for many occupations | Hiring a substitute or paying a **\\$300 commutation fee** |
| **Most resented provision** | The **"twenty-slave law" (October 1862)** exempted one white man for every plantation with twenty or more enslaved people | The \\$300 fee, close to a year's wages for a laborer |
| **Popular slogan** | "A rich man's war and a poor man's fight" | The same complaint, especially among Irish immigrant workers |
| **Worst reaction** | Desertion and resistance in upcountry regions such as western North Carolina | **New York City draft riots (July 1863)**, in which mobs attacked Black New Yorkers |

In the Union army, draftees and paid substitutes together made up less than a tenth of the men who served. The larger effect of conscription in both sections was to **push men to volunteer** before they were drafted, often for a bonus.
      `
    },
    {
      id: 'apushciv4-draft-2',
      type: 'text' as const,
      content: `
## Dissent and Civil Liberties

| Issue | Union | Confederacy |
|---|---|---|
| **Habeas corpus** | Lincoln suspended it in parts of Maryland in **April 1861**; Chief Justice Taney protested in *Ex parte Merryman* (1861); Congress authorized suspension in 1863 | Congress let Davis suspend it at times; governors and newspapers denounced him as a despot |
| **Opposition party** | **Copperheads** (Peace Democrats) demanded a negotiated peace; Clement Vallandigham of Ohio was arrested in 1863 and banished to Confederate lines | No parties, but governors such as Joseph Brown (Georgia) and Zebulon Vance (North Carolina) fought Richmond over the draft and supplies |
| **After the war** | *Ex parte Milligan* (1866): military courts could not try civilians where civilian courts were open | — |

The comparison cuts both ways: the Union **restricted** civil liberties more openly, yet its two-party system gave dissent a legal outlet and held a presidential election in the middle of the war. The Confederacy's ideology of **states' rights** made it hard to centralize the war effort.

## Women and the War Effort

- The **United States Sanitary Commission** (1861) organized hundreds of local aid societies, raised millions of dollars, and inspected army camps and hospitals.
- **Dorothea Dix** became superintendent of Army nurses; **Clara Barton** carried supplies to battlefields and later founded the American Red Cross (1881).
- In both sections women ran farms and businesses and took government jobs, and in the South many managed plantations as enslaved people fled or resisted.
      `
    },
    {
      id: 'apushciv4-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What was the paper money issued by the Union under the Legal Tender Act of 1862 commonly called?

2) What 1862 law gave settlers 160 acres of public land if they lived on and improved it for five years?

3) What name was given to Northern Peace Democrats who demanded a negotiated end to the war?

Use the exact historical term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['greenbacks', 'Homestead Act', 'Copperheads'],
        hint1: 'Named for the color printed on the back of the bills.',
        hint2: 'A "home" on a "stead" of land.',
        hint3: 'Named after a poisonous snake by their Republican critics.',
        explanation: 'Greenbacks were paper money not backed by gold. The Homestead Act put the free-labor ideal into law. Copperheads, or Peace Democrats, were the main Northern opposition to the war.'
      }
    },
    {
      id: 'apushciv4-why',
      type: 'text' as const,
      content: `
## Causation Skill: Why the Union Won

A strong answer names several causes, explains **how** each worked, and judges which mattered most.

| Cause | Evidence | How It Worked |
|---|---|---|
| **Resources** | More than twice the population; about 90 percent of manufacturing; most of the railroads | Let the Union replace losses the Confederacy could not, and supply armies far from home |
| **Leadership and strategy** | Grant became general-in-chief in **March 1864** and pressed all Confederate armies at once; Sherman and Sheridan destroyed crops, railroads and supplies | Turned superior numbers into constant pressure instead of a series of separate campaigns |
| **Key victories** | Vicksburg and Gettysburg (July 1863); the fall of **Atlanta (September 1864)** | Atlanta came two months before the 1864 election and ensured Lincoln's reelection |
| **Emancipation and Black soldiers** | About 180,000 Black men in the Union army; enslaved people fled to Union lines | Added soldiers to the Union and drained labor from the Confederacy |
| **Diplomacy** | Britain and France never recognized the Confederacy; "King Cotton" diplomacy failed | Kept the Confederacy without foreign allies or loans |
| **Confederate weaknesses** | Inflation, desertion, conflict between states and Richmond, opposition from yeomen | Weakened the will and capacity to keep fighting |
      `
    },
    {
      id: 'apushciv4-why-2',
      type: 'text' as const,
      content: `
### Worked Example: Weighing the Causes

**Claim:** "The Union's greater resources made victory possible, but the strategy Grant and Sherman adopted in 1864 made it happen."

**Reasoning:** Resources alone did not win in 1861–1863, when the Union had the same advantages and still lost major battles in the East. What changed in 1864 was a strategy designed to use those resources: coordinated pressure, the capture of Atlanta, and the destruction of the South's ability to feed and supply its armies. The capture of Atlanta also decided the **1864 election**, in which Lincoln won 212 electoral votes to 21 for George McClellan, whose party platform had called for an end to hostilities. Had Lincoln lost, a negotiated peace was possible.

**Why this earns the analysis point:** It ranks causes and shows how they interacted, instead of listing advantages.

> 🔑 **AP Connection:** The 1864 election is a strong **contingency** example: military events on one front decided a political outcome that shaped the end of the war and the future of emancipation.
      `
    },
    {
      id: 'apushciv4-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Comparison** 🎯

> **Stimulus (summary):** The Confederate Exemption Act of October 1862 excused from the draft one owner or overseer on each plantation with twenty or more enslaved people. Soldiers' letters and upcountry newspapers complained that the law made the conflict "a rich man's war and a poor man's fight."
>
> — Summary of the Confederate Exemption Act, October 1862, and reactions to it
      `,
      exercise: {
        questions: [
          {
            question: 'The complaint described in the excerpt most directly reflects which of the following developments?',
            options: [
              'Tension between planters and poorer white Southerners over the draft',
              'The Confederate decision to recruit enslaved men as soldiers in 1862',
              'Opposition to Union rule in areas of the South under federal control',
              'Resentment of European nations that refused to recognize the Confederacy'
            ],
            correctAnswer: 0,
            explanation: 'The twenty-slave exemption let planter families avoid service while poorer white men were drafted, feeding class resentment. The Confederacy did not authorize Black enlistment until 1865, and the excerpt concerns Confederate law, not Union occupation or diplomacy.'
          },
          {
            question: 'Which of the following Union developments was most similar to the complaint in the excerpt?',
            options: [
              'Lincoln\'s suspension of habeas corpus in Maryland in 1861',
              'The anger in Northern cities over the \\$300 commutation fee',
              'The passage of the Homestead Act for western settlers in 1862',
              'The creation of the Sanitary Commission by volunteers in 1861'
            ],
            correctAnswer: 1,
            explanation: 'Like the twenty-slave law, the Union\'s commutation fee let wealthier men escape the draft, and it helped spark the New York City draft riots. The other choices concern civil liberties, land policy and medical relief, not class resentment over conscription.'
          }
        ]
      }
    }
  ]
}
