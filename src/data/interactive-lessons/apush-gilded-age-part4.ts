export const apushGildedAgePart4Data = {
  topicSlug: 'apush-gilded-age',
  sections: [
    {
      id: 'apushgil4-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Gilded Age

**Part 4 of 7 — The West and the New South Compared**

---

| Section |
|---------|
| 📖 The Economic West: Mines, Cattle and Farms |
| Native Nations and Federal Policy |
| The Frontier as an Idea |
| The New South: Promise and Reality |
| 📌 Comparison Skill: Two Regions, One Pattern? |

> 🔑 **Key Concept:** Industrial capitalism did not stay in Northern cities. It reached the trans-Mississippi West through railroads, mines and commercial farms, and it reached the South through mills and new railroads. Both regions were reshaped by **outside capital**, and both saw a dominant group use law and violence to control land and labor: Native nations lost most of their land, and Black Southerners lost the vote (CED Topics 6.2–6.4).
      `
    },
    {
      id: 'apushgil4-west',
      type: 'text' as const,
      content: `
## 📖 The Economic West: Mines, Cattle and Farms

| Economy | Key Facts | Who Gained, Who Lost |
|---|---|---|
| **Mining** | Comstock Lode, Nevada (1859); Black Hills gold (1874) | Early prospectors gave way to corporate mining with hired wage labor; boom towns rose and emptied fast |
| **Cattle** | Long drives from Texas to Kansas railheads such as Abilene (late 1860s–1880s) | Ended by barbed wire (patented 1874), overgrazing and the brutal winter of 1886–1887 |
| **Commercial farming** | Homestead Act (1862): 160 acres for five years of residence and improvement | Many claims failed in the dry climate; railroads and speculators held much of the best land |

### The Farmer's Squeeze

Farmers on the Great Plains bought steel plows, reapers and windmills on credit. Then three forces squeezed them:

1. **Falling crop prices** as production grew worldwide and the money supply stayed tight.
2. **Railroad rates** that were often higher on short local hauls, where farmers had no competing line, than on long hauls between cities.
3. **Debt** owed to banks and merchants at high interest, payable in dollars that were rising in value.

That squeeze explains why the **Grange**, the **Farmers' Alliances** and the **Populists** (Part 5) grew strongest in the Plains and the South.

### Diverse Westerners

- **Chinese immigrants** worked in mining, railroad building and farming until exclusion (1882).
- **Mexican Americans** in the Southwest often lost land despite the property guarantees of the Treaty of Guadalupe Hidalgo (1848). In New Mexico, Las Gorras Blancas (1889–1891) cut the fences of Anglo ranchers who enclosed common grazing land.
- **Exodusters:** In 1879 several thousand Black Southerners migrated to Kansas to escape violence and debt after Reconstruction.
      `
    },
    {
      id: 'apushgil4-west-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'The fence-cutting campaign of Las Gorras Blancas in New Mexico (1889–1891) is best understood as a response to',
            options: [
              'Anglo ranchers enclosing land that villages had grazed in common',
              'the Chinese Exclusion Act\'s ban on new laborers in the Southwest',
              'railroad rates that charged more for short hauls than for long ones',
              'the army\'s pursuit of the Nez Perce toward the Canadian border'
            ],
            correctAnswer: 0,
            explanation: 'Many Mexican Americans lost land despite the guarantees of the Treaty of Guadalupe Hidalgo, and Las Gorras Blancas cut the fences of Anglo ranchers who enclosed common grazing land. Exclusion, railroad rates and the Nez Perce war were real Western issues but not the target of this campaign.'
          }
        ]
      }
    },
    {
      id: 'apushgil4-native',
      type: 'text' as const,
      content: `
## Native Nations and Federal Policy

The buffalo were the base of Plains life. Commercial hunters, railroad crews and the army killed them in enormous numbers. Herds that numbered in the tens of millions early in the century were nearly gone by the late 1880s; one 1889 count found only about 1,000 left in all of North America.

### From War to Assimilation

| Year | Event | Significance |
|---|---|---|
| 1868 | Treaty of Fort Laramie | Guaranteed the Black Hills to the Lakota as part of the Great Sioux Reservation |
| 1874 | Custer's expedition finds gold in the Black Hills | Miners poured in, violating the treaty |
| 1876 | Battle of the Little Bighorn | Lakota and Northern Cheyenne forces destroyed Custer's command; the army then forced most bands onto reservations |
| 1877 | Nez Perce war | Chief Joseph's band fled about 1,100 miles before surrendering near the Canadian border |
| 1879 | Carlisle Indian Industrial School founded | Boarding schools separated children from families to erase Native languages and religions |
| 1887 | Dawes Severalty Act | Divided reservations into individual allotments (160 acres to a family head) and sold "surplus" land |
| 1890 | Wounded Knee | The army killed roughly 250 or more Lakota men, women and children after suppressing the Ghost Dance movement |

### Reformers and Their Contradiction

> "There is not among these three hundred bands of Indians one which has not suffered cruelly at the hands either of the Government or of white settlers."
>
> — Helen Hunt Jackson, *A Century of Dishonor*, 1881

Jackson's book documented broken treaties and moved Eastern reformers. But many of those same reformers backed the **Dawes Act**, believing that private farms, Christianity and English would "civilize" Native people. Native land holdings fell from about 138 million acres in 1887 to about 48 million by 1934.

> 🔑 **AP Connection:** The shift from **removal and war** to **forced assimilation** is a classic change-over-time point. Both policies aimed to open land and end Native sovereignty; what changed was the method.
      `
    },
    {
      id: 'apushgil4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Source Practice: Federal Indian Policy** 🎯

> "There is not among these three hundred bands of Indians one which has not suffered cruelly at the hands either of the Government or of white settlers."
>
> — Helen Hunt Jackson, *A Century of Dishonor*, 1881
      `,
      exercise: {
        questions: [
          {
            question: 'Reform sentiment like that in the excerpt most directly contributed to which of the following?',
            options: [
              'Passage of the Dawes Severalty Act in 1887',
              'The return of the Black Hills to the Lakota',
              'An end to federal boarding schools for Native children',
              'Full citizenship for all Native Americans in 1890'
            ],
            correctAnswer: 0,
            explanation: 'Eastern reformers moved by accounts like Jackson\'s supported allotment as a way to assimilate Native people. The Black Hills were never returned, boarding schools expanded, and citizenship for all Native Americans came only in 1924.'
          },
          {
            question: 'Which of the following best describes a goal shared by the boarding schools and the Dawes Act?',
            options: [
              'Moving Native nations to Indian Territory',
              'Preserving tribal governments under federal law',
              'Replacing communal tribal life with individual farming',
              'Training Native soldiers for service in the army'
            ],
            correctAnswer: 2,
            explanation: 'Both policies tried to assimilate Native people by breaking tribal bonds: schools targeted language and culture, and allotment targeted communal landholding. They undermined rather than preserved tribal governments, and removal to Indian Territory belonged mainly to the 1830s.'
          }
        ]
      }
    },
    {
      id: 'apushgil4-frontier',
      type: 'text' as const,
      content: `
## The Frontier as an Idea

A bulletin of the Superintendent of the Census for 1890, issued in 1891, announced:

> "Up to and including 1880 the country had a frontier of settlement, but at present the unsettled area has been so broken into by isolated bodies of settlement that there can hardly be said to be a frontier line."
>
> — Superintendent of the Census for 1890, as quoted by Frederick Jackson Turner, 1893

Two years later, historian **Frederick Jackson Turner** gave a paper in Chicago, "The Significance of the Frontier in American History," that began:

> "The existence of an area of free land, its continuous recession, and the advance of American settlement westward, explain American development."
>
> — Frederick Jackson Turner, 1893

### Reading Turner Critically

| Turner Claimed | Historians Since Have Answered |
|---|---|
| The frontier produced individualism and democracy | Federal power (the army, land grants, railroads) built the West as much as individuals did |
| The land was "free" | It was taken from Native nations and Mexican landholders |
| The frontier "closed" in 1890 | More land was homesteaded after 1890 than before |

> 🔑 **AP Connection:** Turner is a **secondary source with a point of view**, and the 2027 SAQ Question 1 is built on a secondary text. Practice describing a historian's claim and then giving one piece of evidence that supports it and one that challenges it. Turner's fear of a closed frontier also helps explain the push for **overseas expansion** in the 1890s (Period 7).
      `
    },
    {
      id: 'apushgil4-frontier-2',
      type: 'text' as const,
      content: `
## The New South: Promise and Reality

Atlanta editor **Henry Grady** became the voice of a "New South" built on industry. Speaking to the New England Society in New York in December 1886, he told Northern businessmen:

> "The old South rested everything on slavery and agriculture, unconscious that these could neither give nor maintain healthy growth. The new South presents a perfect democracy, the oligarchs leading in the popular movement..."
>
> — Henry W. Grady, "The New South," December 21, 1886

### What Changed and What Did Not

| Promise | Reality |
|---|---|
| Industry | Textile mills in the Carolina Piedmont, steel in Birmingham, tobacco (American Tobacco Company, 1890); but much of the capital and profit belonged to Northern investors |
| "A hundred farms for every plantation" | Most Black and many white farmers became **sharecroppers** or tenants; nearly half of Southern farms were worked by tenants by 1900 |
| Prosperity | The **crop-lien system** tied farmers to merchants who advanced supplies against the next cotton crop at high interest; the South remained the poorest region |
| "A perfect democracy" | **Disfranchisement** through poll taxes and literacy tests (Mississippi, 1890) and the grandfather clause (Louisiana, 1898); Black registration in Louisiana fell from about 130,000 in 1896 to about 5,000 by 1900 |
| Racial peace | Segregation laws, upheld in *Plessy v. Ferguson* (1896), and lynching, which killed more than 100 people a year in the early 1890s |
      `
    },
    {
      id: 'apushgil4-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What labor system let a landless farmer work a plot in exchange for a share of the crop?

2) Name the South Dakota creek where the army killed hundreds of Lakota in December 1890.

3) What is the last name of the historian who argued in 1893 that the frontier explained American development?

Use the standard name or term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['sharecropping', 'Wounded Knee', 'Turner'],
        hint1: 'The landowner and the farmer each took a "share."',
        hint2: 'Two words; the site is on the Pine Ridge Reservation.',
        hint3: 'His first names were Frederick Jackson.',
        explanation: 'Sharecropping tied landless Black and white farmers to landowners. The Wounded Knee massacre (1890) followed the army\'s suppression of the Ghost Dance. Frederick Jackson Turner\'s frontier thesis (1893) shaped how Americans understood the West for decades.'
      }
    },
    {
      id: 'apushgil4-compare',
      type: 'text' as const,
      content: `
## 📌 Comparison Skill: Two Regions, One Pattern?

An AP comparison needs three moves: a **similarity**, a **difference**, and an **explanation** of why.

### Worked Example

**Prompt:** Compare the economic development of the trans-Mississippi West and the South between 1865 and 1898.

| Move | Example Sentence |
|---|---|
| **Similarity** | Both regions depended on Northern and European capital and on railroads they did not control, so their farmers sold raw materials at prices set elsewhere. |
| **Difference** | The West's main labor conflict was over land taken from Native nations and Mexican Americans, while the South's was over the labor of Black farmers bound by sharecropping and crop liens. |
| **Explanation** | The difference grew from each region's past: the South's economy had rested on enslaved labor, so former enslavers sought new ways to control Black workers, while the West's economy rested on seizing and selling land. |

### Data to Use

| Measure | West | South |
|---|---|---|
| Main exports | Grain, cattle, minerals | Cotton, tobacco, timber |
| Key federal role | Land grants, the army, the Dawes Act | Little after 1877; federal courts allowed segregation and disfranchisement |
| Main farmer protest | Grange, Northern Alliance, Populists | Southern Alliance, Colored Farmers' Alliance, Populists |

> 🔑 **AP Connection:** Historians sometimes describe both regions as **"colonial economies"** of the industrial Northeast. Using that idea (and showing where it fits less well, such as the South's Birmingham steel industry) can earn the complexity point on an LEQ.
      `
    },
    {
      id: 'apushgil4-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Comparison** 🎯

> "The old South rested everything on slavery and agriculture, unconscious that these could neither give nor maintain healthy growth. The new South presents a perfect democracy..."
>
> — Henry W. Grady, New York, December 21, 1886
      `,
      exercise: {
        questions: [
          {
            question: 'Grady\'s speech was most likely intended to',
            options: [
              'demand federal troops to protect Black voters',
              'call for the return of plantation agriculture',
              'attract Northern investment to Southern industry',
              'urge Southern farmers to join the Populist Party'
            ],
            correctAnswer: 2,
            explanation: 'Grady spoke to Northern businessmen to promote investment in a modern, industrial South. He did not seek federal protection for Black voting, he criticized dependence on plantation agriculture, and the Populist Party did not yet exist.'
          },
          {
            question: 'Which of the following most directly challenges Grady\'s claim that the New South was "a perfect democracy"?',
            options: [
              'Southern states adopted poll taxes and literacy tests',
              'Textile mills spread across the Piedmont',
              'Birmingham became a center of iron and steel',
              'Railroad mileage in the South increased after 1880'
            ],
            correctAnswer: 0,
            explanation: 'Poll taxes and literacy tests stripped most Black and many poor white men of the vote, contradicting any claim of democracy. Mills, steel and railroads support Grady\'s picture of industrial growth rather than challenge his claim about democracy.'
          },
          {
            question: 'Which of the following was a similarity between the experiences of Plains farmers and Southern farmers in the 1880s?',
            options: [
              'Both depended on the labor of enslaved workers',
              'Both received free land under the Dawes Act',
              'Both were barred from forming any cooperatives',
              'Both owed heavy debts as crop prices fell'
            ],
            correctAnswer: 3,
            explanation: 'Plains and Southern farmers alike borrowed to plant and faced falling prices, which drove both into the Farmers\' Alliances. Slavery had ended, Dawes allotments went to Native families, and the Alliances themselves organized cooperatives.'
          }
        ]
      }
    }
  ]
}
