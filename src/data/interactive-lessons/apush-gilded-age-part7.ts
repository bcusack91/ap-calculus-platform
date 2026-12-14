export const apushGildedAgePart7Data = {
  topicSlug: 'apush-gilded-age',
  sections: [
    {
      id: 'apushgil7-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Gilded Age

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1865–1898 |
| Comparison: Knights of Labor vs. AFL vs. ARU/IWW |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: The Gilded Age (1865–1898) industrialized American life through railroads, steel, oil, finance, and "New Immigration," producing both unprecedented wealth and unprecedented inequality — and provoking labor, agrarian, and Progressive responses that would reshape 20th-century American political economy.
      `
    },
    {
      id: 'apushgil7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1865–1898

| Year | Event | AP Significance |
|---|---|---|
| 1865 | Civil War ends; industrialization accelerates | Transition to industrial economy |
| 1866 | National Labor Union founded | Early industrial union (collapsed by 1873) |
| 1869 | Knights of Labor founded; transcontinental railroad completed | Inclusive labor; transportation revolution |
| 1870 | Standard Oil Company founded | Horizontal integration begins |
| 1872 | Crédit Mobilier scandal | Republican corruption in railroad subsidies |
| 1873 | Panic of 1873 → 5-year depression | Northern attention shifts from Reconstruction |
| 1876 | Custer's defeat at Little Bighorn | Plains Wars peak |
| 1877 | Great Railroad Strike (federal troops); Compromise of 1877 | Nationwide railroad strike broken by federal troops; Reconstruction ends |
| 1879 | Henry George, *Progress and Poverty* (single-tax movement) | Reform critique of inequality |
| 1882 | Standard Oil Trust formed; Chinese Exclusion Act | Trust device; nativist immigration restriction |
| 1883 | Pendleton Civil Service Reform Act; *Civil Rights Cases* | Merit-based federal hiring; Court limits Reconstruction |
| 1886 | Haymarket Affair (Chicago); American Federation of Labor founded (Gompers) | Anarchism scare; craft-union strategy |
| 1887 | Dawes Severalty Act; Interstate Commerce Act | Indigenous allotment; first federal regulatory commission (ICC) |
| 1889 | Carnegie's "Wealth" / "Gospel of Wealth"; Hull House founded (Jane Addams) | Stewardship rhetoric; settlement-house movement |
| 1890 | Sherman Antitrust Act; McKinley Tariff; Mississippi Plan; Wounded Knee | Antitrust; tariff; disfranchisement; Plains massacre |
| 1892 | Homestead Strike (Carnegie Steel); Populist Omaha Platform | Labor defeated; agrarian platform |
| 1893 | Panic of 1893 → 4-year depression | Triggers Pullman Strike |
| 1894 | Pullman Strike (federal troops; Debs imprisoned) | Federal injunction against unions |
| 1895 | *United States v. E.C. Knight* (weakens Sherman Act) | "Manufacturing" exempt from federal commerce power |
| 1896 | Bryan "Cross of Gold" speech; McKinley defeats Bryan; *Plessy v. Ferguson* | Realigning election; Jim Crow constitutionalized |
| 1898 | Spanish-American War | U.S. emerges as overseas empire (covered in the Progressivism & World War I lesson) |
      `
    },
    {
      id: 'apushgil7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: 'Year of the Haymarket Affair in Chicago and the founding of the AFL.',
            answer: '1886',
            acceptableAnswers: ['1886'],
            hint: 'During the same May 1 movement for the 8-hour workday.'
          },
          {
            prompt: 'Year of the Sherman Antitrust Act, the McKinley Tariff, the Mississippi Plan, and the Wounded Knee Massacre.',
            answer: '1890',
            acceptableAnswers: ['1890'],
            hint: 'Same year a Republican-dominated Congress passed major legislation across regulation and tariffs.'
          },
          {
            prompt: 'Year of the Pullman Strike and Cleveland\'s use of federal troops to break it.',
            answer: '1894',
            acceptableAnswers: ['1894'],
            hint: 'Eugene V. Debs imprisoned; emerged a socialist.'
          }
        ]
      }
    },
    {
      id: 'apushgil7-content-2',
      type: 'text' as const,
      content: `
## Labor Organizations Compared

| Organization | Years | Membership | Strategy | Key Events |
|---|---|---|---|---|
| **National Labor Union** | 1866–73 | Skilled + unskilled | Political reform; 8-hour day | Collapsed in Panic of 1873 |
| **Knights of Labor** | 1869–c.1893 | Inclusive (skilled, unskilled, Black, women, but excluded Asian workers) | Producer cooperatives; political reform | Peak ~750,000 in 1886; collapse after Haymarket |
| **AFL (Gompers)** | 1886+ | Skilled craft workers (mostly white male) | "Bread and butter" — wages, hours, conditions; collective bargaining | Survived; basis of modern AFL-CIO |
| **American Railway Union (Debs)** | 1893–94 | Industrial union — all railway workers | Sympathy strikes | Pullman Strike 1894 → broken by federal troops |
| **IWW ("Wobblies")** | 1905+ | Inclusive industrial union | Direct action, general strikes | Beyond the Gilded Age; covered in the Progressivism & World War I lesson |
      `
    },
    {
      id: 'apushgil7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Comparison & Date Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which of the following best contrasts the Knights of Labor with the American Federation of Labor?',
            options: [
              'The Knights organized skilled crafts, but the AFL admitted unskilled workers',
              'The Knights admitted unskilled workers, but the AFL organized skilled crafts',
              'The Knights rejected all strikes, but the AFL refused to bargain with owners',
              'The Knights excluded women, but the AFL recruited women and Black workers'
            ],
            correctAnswer: 1,
            explanation: 'The Knights welcomed skilled and unskilled workers, women and Black workers (though not Chinese workers), while Gompers\'s AFL federated skilled craft unions and pursued wages and hours. The reversed pairing is the common error; the AFL relied on collective bargaining, and it was the Knights who admitted women.'
          }
        ]
      }
    },
    {
      id: 'apushgil7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Bessemer process** | Cheap mass production of steel; powered Carnegie's empire |
| **Vertical integration** | Control all stages of production (Carnegie Steel) |
| **Horizontal integration** | Control all firms in one stage (Standard Oil) |
| **Trust** | Legal device (1882) for combining firms under unified control |
| **Holding company** | Post-trust device (NJ 1889 law); enabled U.S. Steel (1901) |
| **Robber barons / Captains of industry** | Competing labels for Carnegie, Rockefeller, Vanderbilt, Morgan |
| **Crédit Mobilier (1872)** | Railroad-construction-company scandal in Republican Congress |
| **Pendleton Act (1883)** | Created merit-based civil service to replace spoils system |
| **Interstate Commerce Act (1887)** | Created ICC; first federal regulatory commission |
| **Sherman Antitrust Act (1890)** | Banned "combinations in restraint of trade"; weak until *Northern Securities* (1904) |
| **McKinley Tariff (1890); Dingley Tariff (1897)** | High protective tariffs |
| **Knights of Labor** | Inclusive industrial union; collapsed after Haymarket (1886) |
| **AFL (1886)** | Skilled craft federation; Samuel Gompers; "bread and butter" |
| **Haymarket Affair (1886)** | Chicago bombing during 8-hour-day protest; anarchism scare |
| **Homestead Strike (1892)** | Carnegie Steel + Pinkerton private security vs. union |
| **Pullman Strike (1894)** | Cleveland federal troops; Debs imprisoned; ARU broken |
| **Eugene V. Debs** | ARU leader → Socialist Party of America (1901) |
| **Samuel Gompers** | AFL founder; pragmatic craft-union strategy |
| **Jane Addams** | Hull House (1889); settlement house movement |
| **Henry George** | *Progress and Poverty* (1879); single-tax movement |
| **Edward Bellamy** | *Looking Backward* (1888); utopian socialism |
| **Social Darwinism** | Spencer + Sumner: "survival of the fittest" applied to society |
| **Gospel of Wealth** | Carnegie's stewardship justification for industrial wealth |
| **Populist (People's) Party** | 1892 Omaha Platform; Bryan 1896 fusion |
| **Free silver / Bimetallism** | 16:1 silver-to-gold; expansionary money to relieve farm debt |
| **William Jennings Bryan** | "Cross of Gold" 1896; Democratic-Populist fusion |
| **William McKinley** | Republican; gold standard; defeated Bryan 1896 |
| **New Immigration** | Post-1880 immigration from Southern/Eastern Europe |
| **Chinese Exclusion Act (1882)** | First major federal immigration restriction by nationality |
| **Dawes Severalty Act (1887)** | Broke up reservations; reduced Indigenous land base |
| **Wounded Knee (1890)** | U.S. Army massacre of Lakota |
| **Plessy v. Ferguson (1896)** | "Separate but equal" upheld |
      `
    },
    {
      id: 'apushgil7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each item to its category.**`,
      exercise: {
        dropdowns: [
          {
            label: "Carnegie Steel, Standard Oil Trust (1882), and J.P. Morgan's U.S. Steel (1901) are best categorized as: ___",
            options: ['Industrial consolidation', 'Labor organizations', 'Agrarian/political reform movements', 'Federal regulation']
          },
          {
            label: "Knights of Labor, AFL, and American Railway Union are best categorized as: ___",
            options: ['Industrial consolidation', 'Labor organizations', 'Agrarian/political reform movements', 'Federal regulation']
          },
          {
            label: "Interstate Commerce Act (1887) and Sherman Antitrust Act (1890) are best categorized as: ___",
            options: ['Industrial consolidation', 'Labor organizations', 'Agrarian/political reform movements', 'Federal regulation']
          }
        ],
        correctAnswers: ['Industrial consolidation', 'Labor organizations', 'Federal regulation'],
        hint1: 'Carnegie + Standard Oil + U.S. Steel = consolidation.',
        hint2: 'Knights, AFL, ARU = labor.',
        hint3: 'ICC + Sherman = federal regulatory response.',
        explanation: 'Gilded Age sorts into: industrial consolidation (Carnegie/Standard Oil/U.S. Steel), labor (Knights/AFL/ARU), agrarian-political reform (Grange/Populists), federal regulation (ICC/Sherman) — different actors responding to industrialization.'
      }
    },
    {
      id: 'apushgil7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy for the Gilded Age

> ⚡ Sample DBQ-style prompt:
> *"Evaluate the extent to which industrialization transformed American society between 1865 and 1898."*

**Approach:**

1. **Thesis (defensible claim):** Industrialization between 1865 and 1898 transformed the American economy (shift from agrarian to industrial), labor (rise of factory wage work and labor organizing), demography (urbanization and "New Immigration"), and politics (regulation, antitrust, agrarian populism), but its benefits were unequally distributed and its costs (worker exploitation, urban poverty, Indigenous dispossession, racial segregation) provoked durable reform movements that would reshape Progressive- and New Deal-era politics.
2. **Contextualization:** Connect to the post-Civil War expansion of railroads (transcontinental 1869), the Bessemer process, federal land grants and tariffs, and the end of Reconstruction (1877).
3. **Evidence (specific):** Carnegie Steel + vertical integration; Standard Oil + horizontal integration + trust (1882); Sherman Antitrust Act (1890); Knights of Labor; AFL (Gompers 1886); Haymarket (1886); Homestead (1892); Pullman (1894); Populist Omaha Platform (1892); Bryan "Cross of Gold" (1896); Chinese Exclusion Act (1882); Dawes Act (1887); Wounded Knee (1890); Plessy (1896).
4. **Analysis (sourcing):** Explain how or why HIPP matters to your argument for at least two documents (the rubric minimum; doing more is insurance).
5. **Complexity (the elusive 7th point):** Argue that Gilded Age "laissez-faire" rhetoric (Sumner, Lochner-style "liberty of contract," *E.C. Knight* 1895) coexisted with active federal intervention on the side of capital (tariffs, RR land grants, federal troops vs. labor, Sherman Act vs. unions, Dawes Act); the period\'s reform responses (Populism, settlement houses, civil-service reform, ICC) laid the groundwork for Progressive-era and New Deal regulation.

> 🔑 Key takeaway: The Gilded Age is the hinge between agrarian and industrial America — and the political-economic contests it staged (capital vs. labor, gold vs. silver, native-born vs. immigrant, white supremacy vs. Black citizenship) define the agenda of the next century.
      `
    },
    {
      id: 'apushgil7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Comparison & Date Recall** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which of the following best describes how the Sherman Antitrust Act was applied in the 1890s?',
            options: [
              'It broke up Standard Oil and the sugar trust within five years',
              'It was struck down as unconstitutional in the E.C. Knight case',
              'It let the ICC set the prices of most manufactured goods',
              'Courts used it against unions more than against trusts'
            ],
            correctAnswer: 3,
            explanation: 'Federal courts used the act to justify injunctions against strikes, as in the Pullman Strike, while the E.C. Knight decision (1895) held that manufacturing was not commerce. The act was narrowed, not struck down, Standard Oil was not broken up until 1911, and the ICC regulated railroads.'
          }
        ]
      }
    },
    {
      id: 'apushgil7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — DBQ thesis & complexity**`,
      exercise: {
        questions: [
          {
            question: 'DBQ prompt: "Evaluate the extent to which industrialization transformed American society between 1865 and 1898." Which of the following is the most defensible thesis?',
            options: [
              'Industrialization remade work and cities, but its gains were shared unequally',
              'Industrialization changed little, since most Americans still farmed in 1898',
              'Industrialization was planned and directed by the federal government',
              'Industrialization spread wealth evenly, so reformers found little support'
            ],
            correctAnswer: 0,
            explanation: 'This thesis makes a claim about the extent of change and sets up a line of reasoning that can use evidence on wages, cities, labor conflict and inequality. Farming remained important but was itself industrializing, private firms drove growth with government help, and rising inequality fueled reform.'
          },
          {
            question: 'Which of the following is accurate evidence a student could use, beyond the documents, in an essay on Gilded Age political reform?',
            options: [
              'The Pendleton Act made most federal jobs elective by popular vote',
              'Lincoln\'s assassination led Congress to abolish the spoils system',
              'Garfield\'s murder by an office seeker helped pass the Pendleton Act',
              'The Interstate Commerce Act ended the spoils system in the 1880s'
            ],
            correctAnswer: 2,
            explanation: 'Charles Guiteau shot Garfield in 1881, and public anger produced the Pendleton Civil Service Act (1883), which created merit examinations. The act did not make jobs elective, Lincoln\'s death was not linked to civil service reform, and the Interstate Commerce Act regulated railroads.'
          }
        ]
      }
    }
  ]
}
