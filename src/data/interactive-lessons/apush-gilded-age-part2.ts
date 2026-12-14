export const apushGildedAgePart2Data = {
  topicSlug: 'apush-gilded-age',
  sections: [
    {
      id: 'apushgil2-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Gilded Age

**Part 2 of 7 — How Industrial Capitalism Was Built (1865–1898)**

---

| Section |
|---------|
| 📖 The Railroad as the First Big Business |
| Technology and the National Market |
| How Corporations Grew: Pools, Trusts and Holding Companies |
| Boom, Bust and the Power of Finance |
| 📌 A New Middle Class |

> 🔑 **Key Concept:** Industrialization was not an accident of genius inventors. It came from a **combination of causes** working together: government aid to railroads, new technology, abundant natural resources and immigrant labor, and new forms of business organization that let a few firms control whole industries. The AP exam rewards students who can explain **how** these causes reinforced one another (CED Key Concept 6.1).
      `
    },
    {
      id: 'apushgil2-rail',
      type: 'text' as const,
      content: `
## 📖 The Railroad as the First Big Business

Railroads were the hinge of the whole economy. They were the first companies large enough to need professional managers, they consumed huge amounts of iron, steel and coal, and they turned local markets into one national market.

### How Government Helped

| Policy | What It Did |
|---|---|
| **Pacific Railway Act** (1862, expanded 1864) | Gave the Union Pacific and Central Pacific land on each side of the track for every mile built, plus federal loans |
| **Federal land grants** overall | Roughly 130 million acres of federal land went to railroad companies, which sold it to settlers to raise money |
| **Protective tariffs** | High duties on imported iron and steel shielded American mills from British competition |

The first transcontinental line was completed at **Promontory Summit, Utah, on May 10, 1869**. The Central Pacific built east from California largely with **Chinese laborers**; the Union Pacific built west with many Irish immigrants and Civil War veterans.

### Railroad Growth

| Year | Approximate Miles of Track |
|---|---|
| 1870 | 53,000 |
| 1880 | 93,000 |
| 1890 | 164,000 |
| 1900 | 193,000 |

### Why Railroads Mattered

- **Scale of management:** Railroads created the first large corporate bureaucracies, with divisions, accountants and middle managers.
- **Standard time:** In November 1883 the railroads divided the country into standard time zones so that schedules could work across hundreds of miles.
- **Demand for steel and coal:** Rails, locomotives and bridges created the market that made steel mills profitable.
- **Speculation and scandal:** Railroad finance attracted fraud. The **Crédit Mobilier** scandal (exposed 1872) showed Union Pacific insiders bribing members of Congress with stock.

> 🔑 **AP Connection:** Railroads are the best single example that Gilded Age growth depended on **government action**, not just private enterprise. That point complicates the claim that the era was purely laissez-faire.
      `
    },
    {
      id: 'apushgil2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check: Railroads and Government** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following best explains how the federal government promoted railroad construction after the Civil War?',
            options: [
              'It bought the main lines and ran them as a public agency',
              'It granted public land and loans to railroad companies',
              'It required each state to build its own section of track',
              'It barred foreign investors from buying railroad bonds'
            ],
            correctAnswer: 1,
            explanation: 'Under the Pacific Railway Acts and later grants, companies received land and loans that they used to raise capital. The government did not own the lines or assign construction to the states, and European investors bought large amounts of railroad bonds.'
          },
          {
            question: 'The adoption of standard time zones by railroads in 1883 most directly illustrates which development?',
            options: [
              'Farmers forcing railroads to lower their freight rates',
              'Labor unions winning limits on the length of the workday',
              'Congress taking control of interstate railroad schedules',
              'The integration of local markets into a national economy'
            ],
            correctAnswer: 3,
            explanation: 'Railroads needed uniform time to run trains across long distances, a sign that local economies were being tied into one national market. The railroads set the zones themselves; Congress did not make them law until 1918, and the change had nothing to do with rates or work hours.'
          }
        ]
      }
    },
    {
      id: 'apushgil2-tech',
      type: 'text' as const,
      content: `
## Technology and the National Market

| Innovation | Date | Economic Effect |
|---|---|---|
| **Bessemer process** (and open-hearth method) | spread in the U.S. from the 1870s | Made cheap steel in bulk; U.S. output rose from under 100,000 tons in 1870 to more than 10 million tons by 1900 |
| **Telephone** (Alexander Graham Bell) | 1876 | Let managers run distant offices and plants |
| **Electric power** (Edison's Pearl Street Station, New York) | 1882 | Lit cities and later powered factory machinery |
| **Refrigerated rail car** (Gustavus Swift) | late 1870s–1880s | Let Chicago packers ship dressed beef nationwide, centralizing meatpacking |
| **Mail-order catalogs** (Montgomery Ward 1872; Sears, Roebuck in the 1890s) | 1870s–1890s | Brought factory goods to rural families and undercut small-town merchants |

### The Ingredients of Growth

Think of industrialization as a recipe with five ingredients. Remove any one and growth slows:

1. **Natural resources:** iron ore in Minnesota's Mesabi Range, coal in Pennsylvania, oil in western Pennsylvania and later Texas.
2. **Labor:** millions of immigrants and rural migrants willing to work long hours, often ten hours a day, six days a week.
3. **Capital:** European and American investors, organized by banks and stock exchanges.
4. **Technology:** inventions that lowered costs and created new products.
5. **Government policy:** land grants, high tariffs, a stable gold-backed currency after 1879, and courts that protected property and contracts.

> 🔑 **AP Connection:** When a prompt asks you to explain the causes of industrial growth, name at least two ingredients and show how they **interacted**. For example, railroads created demand for steel, and cheap steel made railroads cheaper to build.
      `
    },
    {
      id: 'apushgil2-tech-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which example best shows two "ingredients" of industrial growth reinforcing each other?',
            options: [
              'Mail-order catalogs reached farms, and immigrants worked six-day weeks',
              'Railroads needed steel, and cheap steel made railroads cheaper to build',
              'The telephone linked offices, and the Mesabi Range held rich iron ore',
              'Edison lit city streets, and investors bought shares on stock exchanges'
            ],
            correctAnswer: 1,
            explanation: 'Railroad building created demand for steel, and Bessemer steel lowered the cost of rails, so technology and transportation fed each other. The other pairs list two real developments but show no causal link between them.'
          }
        ]
      }
    },
    {
      id: 'apushgil2-corp',
      type: 'text' as const,
      content: `
## How Corporations Grew: Pools, Trusts and Holding Companies

Competition in railroads, oil and steel was brutal. Firms had high fixed costs, so they cut prices to keep their plants running, which drove prices and profits down. Business leaders looked for ways to **end ruinous competition**.

| Device | How It Worked | Example | Weakness or Response |
|---|---|---|---|
| **Pool** | Competitors agreed informally to divide markets or fix rates | Railroad rate pools of the 1870s | Members cheated; the Interstate Commerce Act (1887) banned railroad pools |
| **Trust** | Stockholders of many firms gave their shares to a board of trustees in exchange for trust certificates | Standard Oil Trust (1882) | Attacked by state courts and the Sherman Antitrust Act (1890) |
| **Holding company** | One corporation owned a controlling share of stock in others | Standard Oil of New Jersey (1899); U.S. Steel (1901) | Made legal by New Jersey's 1889 incorporation law |

### Worked Example: Two Strategies Compared

**Carnegie Steel (vertical integration).** Andrew Carnegie bought iron ore mines, coke ovens, ore ships and railroads so that he controlled every stage from raw material to finished steel. Result: he cut costs at every stage and no supplier could squeeze him.

**Standard Oil (horizontal integration).** John D. Rockefeller bought or drove out rival refiners. He won secret **rebates** from railroads because he shipped so much oil, then used low prices to pressure competitors to sell. Result: by about 1880 Standard Oil refined roughly 90 percent of American oil.

| Question | Vertical | Horizontal |
|---|---|---|
| What does the firm buy? | Its suppliers and distributors | Its competitors |
| Main goal | Lower costs and secure supply | Control prices in one market |
| Main danger to the public | Hard for new firms to enter | Monopoly pricing |

### The Merger Wave

Between 1895 and 1904 more than 1,800 firms disappeared into consolidations. The most famous was **U.S. Steel** (1901), which J.P. Morgan assembled by buying out Carnegie.

> 🔑 **AP Connection:** Consolidation is a **cause** for later Progressive reform. If a question asks why antitrust laws grew stronger after 1900, start with these devices and the merger wave.
      `
    },
    {
      id: 'apushgil2-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What 1862 law gave land grants and loans to the companies building the first transcontinental railroad?

2) What one-word name describes an informal agreement among competing railroads to divide traffic or fix rates?

3) What type of corporation controls other companies by owning a majority of their stock?

Use the standard name or term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['Pacific Railway Act', 'pool', 'holding company'],
        hint1: 'It is named after the ocean the line was built to reach.',
        hint2: 'The Interstate Commerce Act of 1887 banned these among railroads.',
        hint3: 'Two words; New Jersey law made this form legal in 1889.',
        explanation: 'The Pacific Railway Act (1862) financed the Union Pacific and Central Pacific. Pools were informal rate and traffic agreements that members often broke. A holding company owns controlling stock in other firms, the form used by Standard Oil of New Jersey and U.S. Steel.'
      }
    },
    {
      id: 'apushgil2-finance',
      type: 'text' as const,
      content: `
## Boom, Bust and the Power of Finance

Industrial growth was fast but unstable. Two major depressions bracket the era.

| Crisis | Trigger | Effects |
|---|---|---|
| **Panic of 1873** | Failure of Jay Cooke and Company, a bank overextended in railroad bonds | Long depression; wage cuts led to the **Great Railroad Strike of 1877**; Northern attention turned away from Reconstruction |
| **Panic of 1893** | Collapse of the Philadelphia and Reading Railroad and a run on gold | Unemployment above 10 percent; Coxey's Army marched on Washington (1894); the Pullman Strike (1894) |

### Why Prices Fell

The late nineteenth century was an era of **deflation**: prices for crops and many manufactured goods fell for most of the period. Productivity explains part of it, but so does money policy. The government retired Civil War greenbacks, stopped coining silver dollars in 1873, and in 1879 resumed redeeming paper money in gold, putting the country on a de facto **gold standard** (made official in 1900). Falling prices helped wage earners who kept their jobs, but they hurt **debtors**, especially farmers who borrowed in dollars and repaid in dollars that were worth more.
      `
    },
    {
      id: 'apushgil2-finance-2',
      type: 'text' as const,
      content: `
### J.P. Morgan and Finance Capitalism

Investment bankers became the new power brokers. After the Panic of 1893, J.P. Morgan reorganized bankrupt railroads, placing his partners on their boards; critics called it "Morganization." In 1895 a Morgan-led syndicate sold gold to the Treasury to rescue the dollar, which showed that private bankers could rival the government in financial power.

## 📌 A New Middle Class

Industrial growth did not only create rich owners and poor workers. Corporations needed **managers, clerks, accountants, salespeople and engineers**.

- **White-collar work:** The number of clerical and managerial jobs rose sharply. Typewriters (1870s) and telephones opened office jobs to young, unmarried women.
- **Consumer culture:** Department stores such as Macy's (New York) and Marshall Field's (Chicago) displayed mass-produced goods.
- **Leisure:** Professional baseball, vaudeville and amusement parks gave the urban middle class and workers new ways to spend free time.
- **Education:** Public high schools expanded, and land-grant colleges (Morrill Act, 1862) trained engineers and agricultural scientists.

> 🔑 **AP Connection:** The growth of the middle class (CED Topic 6.10) matters because middle-class professionals became the core of **Progressive reform** after 1900. That is a strong continuity bridge between Period 6 and Period 7.
      `
    },
    {
      id: 'apushgil2-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Reading the Data** 🎯

| Year | Miles of Railroad Track | U.S. Steel Output |
|---|---|---|
| 1870 | about 53,000 | under 100,000 tons |
| 1900 | about 193,000 | over 10 million tons |

Source: compiled from U.S. Census Bureau historical statistics.
      `,
      exercise: {
        questions: [
          {
            question: 'The trends shown in the table most directly contributed to which of the following?',
            options: [
              'The creation of a national market for manufactured goods',
              'A shift of most Americans out of farming by 1880',
              'The decline of the South as a cotton-producing region',
              'A steady rise in crop prices paid to Western farmers'
            ],
            correctAnswer: 0,
            explanation: 'Expanding rail networks and cheap steel let factories ship goods across the country, tying local economies into a national market. Most Americans still lived on farms in 1880, cotton output kept growing, and crop prices generally fell.'
          },
          {
            question: 'Which of the following best explains the relationship between the two trends in the table?',
            options: [
              'Steel firms built most railroads to carry their own products to coastal ports',
              'Both trends resulted mainly from federal ownership of mines and rail lines',
              'Railroad expansion created demand that made mass steel production profitable',
              'Tariff cuts on imported steel made rails cheap enough to build new lines'
            ],
            correctAnswer: 2,
            explanation: 'Rails, bridges and locomotives were the first great market for Bessemer steel, so each industry fed the other. Railroads were privately owned, mostly built by railroad companies, and protected by high tariffs rather than tariff cuts.'
          },
          {
            question: 'A historian arguing that Gilded Age growth depended on government support would most likely cite which of the following?',
            options: [
              'Laws that set a federal minimum wage for factory work',
              'Federal ownership of the largest steel corporations',
              'Federal land grants and loans to transcontinental lines',
              'Government limits on the size of private bank loans'
            ],
            correctAnswer: 2,
            explanation: 'Land grants and loans financed the transcontinental railroads. There was no federal minimum wage until 1938, the government never owned steel corporations, and banking was lightly regulated.'
          }
        ]
      }
    }
  ]
}
