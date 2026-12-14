export const apushGildedAgePart3Data = {
  topicSlug: 'apush-gilded-age',
  sections: [
    {
      id: 'apushgil3-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Gilded Age

**Part 3 of 7 — Voices of the Gilded Age: Reading the Sources**

---

| Section |
|---------|
| 📖 Source 1: Henry George on Progress and Poverty (1879) |
| Source 2: Closing and Opening the Door (1882, 1883) |
| Source 3: Two Black Strategies in the 1890s |
| Source 4: Bryan and the Cross of Gold (1896) |
| 📌 Sourcing Checklist |

> 🔑 **Key Concept:** Gilded Age Americans argued about the same question from many directions: **who benefits from industrial growth, and who belongs in the nation?** Part 6 reads the defenders of wealth (Carnegie, Sumner) and the Populist platform. This part reads critics, immigrants' symbols, Black leaders and the 1896 campaign. For each source, practice the HIPP moves: **H**istorical situation, **I**ntended audience, **P**urpose, **P**oint of view.
      `
    },
    {
      id: 'apushgil3-george',
      type: 'text' as const,
      content: `
## 📖 Source 1: Henry George, *Progress and Poverty* (1879)

Henry George was a San Francisco journalist who watched land values soar as railroads arrived while poverty grew alongside them. His book became one of the best-selling works of economics of the century.

> "So long as all the increased wealth which modern progress brings goes but to build up great fortunes, to increase luxury and make sharper the contrast between the House of Have and the House of Want, progress is not real and cannot be permanent.... This association of poverty with progress is the great enigma of our times."
>
> — Henry George, *Progress and Poverty*, Introductory, 1879

### Close Reading

| Feature | What It Does |
|---|---|
| "increased wealth which modern progress brings" | George does not oppose industry; he accepts that it creates wealth |
| "House of Have and the House of Want" | A memorable image of a society splitting into two classes |
| "progress is not real" | Redefines progress as shared prosperity, not total output |
| "great enigma" | Frames inequality as a puzzle to solve, which sets up his remedy |

### Sourcing It

- **Historical situation:** Written during the long depression after the Panic of 1873 and two years after the Great Railroad Strike of 1877.
- **Purpose:** To persuade readers that rising land values, captured by owners who did nothing to create them, caused poverty. His remedy was a **single tax** on the value of land.
- **Point of view:** A self-taught reformer, not a socialist: he wanted to keep private enterprise and tax only unearned land wealth.
- **Significance:** George ran for mayor of New York in 1886 and finished second, ahead of Theodore Roosevelt. His critique fed later reform thought, from the Populists to Progressive tax reformers.

> 🔑 **AP Connection:** George is excellent evidence of **contemporary criticism** of the Gilded Age from inside the market system. Pair him with Carnegie (Part 6): both accepted industrial wealth, but they disagreed about whether its distribution was just.
      `
    },
    {
      id: 'apushgil3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Source Practice: Henry George** 🎯

> "So long as all the increased wealth which modern progress brings goes but to build up great fortunes... progress is not real and cannot be permanent."
>
> — Henry George, *Progress and Poverty*, 1879
      `,
      exercise: {
        questions: [
          {
            question: 'The excerpt is best understood in the context of which of the following?',
            options: [
              'Growing inequality amid rapid industrial and urban growth',
              'Debates over whether to annex overseas colonies',
              'Southern resistance to federal Reconstruction policy',
              'Fears that wartime inflation would ruin wage earners'
            ],
            correctAnswer: 0,
            explanation: 'George wrote in 1879, after years of depression, labor violence and visible concentrations of wealth. Overseas annexation was debated in the 1890s, Reconstruction was not his subject, and the period was one of falling prices rather than wartime inflation.'
          },
          {
            question: 'Which of the following groups would most likely have disagreed with George\'s argument?',
            options: [
              'Members of the Knights of Labor',
              'Organizers of the Farmers\' Alliance',
              'Settlement-house reformers in Chicago',
              'Followers of William Graham Sumner'
            ],
            correctAnswer: 3,
            explanation: 'Sumner\'s social Darwinists held that great fortunes reflected fitness and that inequality was natural, the opposite of George\'s claim. The Knights, the Alliances and settlement workers all criticized the concentration of wealth.'
          }
        ]
      }
    },
    {
      id: 'apushgil3-door',
      type: 'text' as const,
      content: `
## Source 2: Closing and Opening the Door (1882, 1883)

Two documents written a year apart show opposite American attitudes toward newcomers.

> "Whereas, in the opinion of the Government of the United States the coming of Chinese laborers to this country endangers the good order of certain localities within the territory thereof..."
>
> — Chinese Exclusion Act, preamble, May 6, 1882

> "Give me your tired, your poor,
> Your huddled masses yearning to breathe free,
> The wretched refuse of your teeming shore."
>
> — Emma Lazarus, "The New Colossus," 1883

### Comparing the Two

| Question | Chinese Exclusion Act (1882) | "The New Colossus" (1883) |
|---|---|---|
| Author and audience | Congress, writing law for officials and the public | A Jewish American poet, writing for a fundraiser for the Statue of Liberty's pedestal |
| Attitude toward immigrants | Newcomers as a threat to order and to white workers' wages | Newcomers as refugees the nation should welcome |
| What it did | Suspended the immigration of Chinese laborers for ten years and barred Chinese immigrants from naturalization | Had no legal force; it was engraved on a plaque inside the pedestal in 1903 |
| Later history | Renewed by the Geary Act (1892), made permanent in 1902, repealed in 1943 | Became the best-known statement of the welcoming ideal |

### Context for the Exclusion Act

- Chinese workers had built much of the Central Pacific and worked in mining and farming across the West.
- In the 1870s, Denis Kearney's Workingmen's Party of California blamed Chinese labor for low wages during the depression.
- Violence followed the law as well as preceding it: at **Rock Springs, Wyoming (1885)**, white miners killed 28 Chinese miners.

> 🔑 **AP Connection:** These two sources make a strong **comparison** pair for an SAQ on responses to immigration (CED Topic 6.9). The Exclusion Act shows nativism written into federal law; Lazarus shows the competing ideal that later immigrants and reformers invoked.
      `
    },
    {
      id: 'apushgil3-door-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which statement best compares the Chinese Exclusion Act (1882) with Emma Lazarus\'s "The New Colossus" (1883)?',
            options: [
              'Both were written by Congress to guide immigration officials',
              'The poem persuaded Congress to repeal the act within the next decade',
              'Both treated Chinese laborers as a threat to wages and order',
              'The act turned nativism into law, but the poem welcomed newcomers'
            ],
            correctAnswer: 3,
            explanation: 'The Exclusion Act suspended Chinese labor immigration and barred Chinese immigrants from naturalization, while Lazarus\'s poem, which had no legal force, cast newcomers as refugees to be welcomed. Only the act came from Congress, the act was renewed in 1892 and made permanent in 1902 (repealed in 1943), and the attitudes are reversed in the third choice.'
          }
        ]
      }
    },
    {
      id: 'apushgil3-door-2',
      type: 'text' as const,
      content: `
## Source 3: Two Black Strategies in the 1890s

As Southern states passed segregation and disfranchisement laws, Black leaders debated how to respond.

> "The lesson this teaches and which every Afro-American should ponder well, is that a Winchester rifle should have a place of honor in every black home, and it should be used for that protection which the law refuses to give."
>
> — Ida B. Wells, *Southern Horrors: Lynch Law in All Its Phases*, 1892

> "In all things that are purely social we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress."
>
> — Booker T. Washington, address at the Cotton States and International Exposition, Atlanta, September 18, 1895

### Sourcing Both

| HIPP | Ida B. Wells (1892) | Booker T. Washington (1895) |
|---|---|---|
| **Historical situation** | A white mob in Memphis lynched three Black grocers in March 1892; a mob later destroyed her newspaper, *Free Speech* | Southern states were rewriting constitutions to disfranchise Black voters; the speech came one year before *Plessy v. Ferguson* |
| **Intended audience** | Northern readers and Black Americans, reached through pamphlets and lectures | A largely white Southern audience of business leaders, plus Northern investors |
| **Purpose** | To expose the lie that lynching punished crime and to urge self-defense and economic boycott | To win white support for Black vocational education and economic progress |
| **Point of view** | A journalist forced into exile in the North | The head of Tuskegee Institute, dependent on white donors |

> 🔑 **AP Connection:** Do not treat Washington as simply "giving up." His strategy, often called **accommodation**, traded public acceptance of segregation for economic opportunity, and privately he funded legal challenges to disfranchisement. Wells represents **direct protest**. W.E.B. Du Bois's critique of Washington (1903) belongs to Period 7.
      `
    },
    {
      id: 'apushgil3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match Each Source to Its Purpose** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'The preamble of the Chinese Exclusion Act (1882) justified restriction by claiming that Chinese laborers ___',
            options: ['endangered the good order of some localities', 'refused to work for railroad companies', 'were needed to settle the Great Plains', 'had entered the country without passports']
          },
          {
            label: 'Ida B. Wells urged Black Americans facing lynch mobs to ___',
            options: ['leave the South for colonies in Africa', 'defend their homes and families with arms', 'accept segregation in return for jobs', 'rely on federal troops sent by Congress']
          },
          {
            label: 'Booker T. Washington\'s Atlanta address proposed that Black and white Southerners ___',
            options: ['vote together in a new biracial party', 'leave all decisions to Northern investors', 'stay socially separate but cooperate economically', 'demand immediate integration of public schools']
          }
        ],
        correctAnswers: ['endangered the good order of some localities', 'defend their homes and families with arms', 'stay socially separate but cooperate economically'],
        hint1: 'Look at the exact wording of the preamble: what did Congress say the laborers threatened?',
        hint2: 'Wells wrote that a Winchester rifle should have a place of honor in every black home.',
        hint3: 'Think of his image of the fingers and the hand.',
        explanation: 'The Exclusion Act cited a threat to "good order"; Wells called for armed self-defense because the law refused protection; Washington\'s fingers-and-hand image accepted social separation while asking for economic cooperation.'
      }
    },
    {
      id: 'apushgil3-bryan',
      type: 'text' as const,
      content: `
## Source 4: William Jennings Bryan, "Cross of Gold" (1896)

Bryan, a 36-year-old former congressman from Nebraska, spoke to the Democratic National Convention in Chicago on July 9, 1896, in support of a platform calling for the **free coinage of silver**. The speech won him the nomination.

> "Burn down your cities and leave our farms, and your cities will spring up again as if by magic; but destroy our farms and the grass will grow in the streets of every city in the country.... You shall not press down upon the brow of labor this crown of thorns, you shall not crucify mankind upon a cross of gold."
>
> — William Jennings Bryan, address to the Democratic National Convention, July 9, 1896

### Close Reading

| Feature | What It Does |
|---|---|
| "Burn down your cities... destroy our farms" | Claims farmers are the foundation of the economy, answering Eastern critics who treated them as backward |
| "brow of labor" | Reaches beyond farmers to wage workers, the coalition Populists had tried to build |
| "crown of thorns," "crucify" | Religious imagery turns a currency debate into a moral crusade |
| "cross of gold" | The gold standard itself is the villain: it kept money scarce and crop prices falling |
      `
    },
    {
      id: 'apushgil3-bryan-2',
      type: 'text' as const,
      content: `
### What Happened Next

- The Populists also nominated Bryan, which ended their independent party, a choice called **fusion**.
- Republican William McKinley, backed by campaign manager Mark Hanna and record business contributions, won about 51 percent of the popular vote and 271 electoral votes to Bryan's 176.
- Bryan carried the South and most of the West but lost the industrial Northeast and Midwest, where many workers feared that inflation would raise their living costs.
- The election began a long period of **Republican dominance** that lasted until 1932.

## 📌 Sourcing Checklist

For any Gilded Age source, ask:

1. **Where does the author sit in the economy?** Industrialist, worker, farmer, immigrant, reformer, Black Southerner?
2. **What crisis was happening?** A depression (1873, 1893), a strike, a lynching, an election?
3. **Who was supposed to hear it?** Fellow elites, voters, Congress, Northern allies?
4. **What does it leave out?** Bryan's speech says little about Black farmers; the Exclusion Act ignores Chinese contributions to the railroads.

> 🔑 **AP Connection:** The DBQ sourcing point requires you to explain **how or why** HIPP is relevant to your argument, for at least two documents. "Bryan was a Democrat" earns nothing; "Bryan's appeal to the 'brow of labor' reflects the Populist hope of uniting farmers with industrial workers, a coalition that failed in 1896" earns the point.
      `
    },
    {
      id: 'apushgil3-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: The 1890s** 🎯

> "You shall not press down upon the brow of labor this crown of thorns, you shall not crucify mankind upon a cross of gold."
>
> — William Jennings Bryan, July 9, 1896
      `,
      exercise: {
        questions: [
          {
            question: 'Bryan\'s argument in the excerpt most directly reflected the interests of which group?',
            options: [
              'Eastern bankers who held government bonds',
              'Indebted farmers across the South and the West',
              'Factory owners seeking higher tariffs on imports',
              'Urban reformers who sought to end machine politics'
            ],
            correctAnswer: 1,
            explanation: 'Free silver promised to expand the money supply and raise crop prices, which would ease the burden on indebted farmers. Bankers and bondholders favored gold, tariffs were not Bryan\'s subject here, and municipal reform was a separate cause.'
          },
          {
            question: 'Which of the following most directly resulted from the presidential election of 1896?',
            options: [
              'The adoption of free coinage of silver',
              'A long period of Republican dominance',
              'The rise of the Populists as a major party',
              'The repeal of the Sherman Antitrust Act'
            ],
            correctAnswer: 1,
            explanation: 'McKinley\'s victory began a Republican era that lasted, with the exception of Wilson\'s two terms, until 1932. Free silver was never adopted, fusion ended the Populists as an independent force, and the Sherman Act stayed on the books.'
          },
          {
            question: 'A historian comparing the strategies of Ida B. Wells and Booker T. Washington would most likely emphasize that',
            options: [
              'Washington, unlike Wells, rejected any role for Black-owned businesses',
              'Wells, unlike Washington, relied mainly on support from white Southern officials',
              'both leaders urged Black Southerners to leave the United States for Africa',
              'Wells publicly confronted lynching, but Washington stressed economic gains'
            ],
            correctAnswer: 3,
            explanation: 'Wells exposed lynching and urged self-defense, while Washington asked for economic opportunity and avoided public challenges to segregation. Washington promoted Black business, Wells was driven out of the South by white hostility, and neither led an emigration movement.'
          }
        ]
      }
    }
  ]
}
