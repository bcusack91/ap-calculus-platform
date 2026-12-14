export const apushGildedAgePart6Data = {
  topicSlug: 'apush-gilded-age',
  sections: [
    {
      id: 'apushgil6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Gilded Age

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for Gilded Age documents |
| Document bank: Carnegie, Rockefeller, Sumner, Populist platform, Plessy |
| AP SAQ structure |
| Common AP traps |

> 🔑 Key idea: Gilded Age documents reflect a struggle over the meaning of industrial wealth: business consolidation (Carnegie, Rockefeller) defended by social Darwinism (Sumner) and the Court (Wabash, E.C. Knight), challenged by labor (Knights, AFL, Pullman) and farmers (Grange, Populists), and racialized by Jim Crow (Plessy 1896).
      `
    },
    {
      id: 'apushgil6-content',
      type: 'text' as const,
      content: `
## HIPP for Gilded Age Documents

| Letter | Question | 1865–1898 Application |
|---|---|---|
| **H**istorical context | What economic moment? | Pre/post Crédit Mobilier (1872)? Pre/post Panic of 1873? Pre/post Pullman Strike (1894)? Pre/post Plessy (1896)? |
| **I**ntended audience | Who needed to be persuaded? | Wealthy industrialists? Working-class urban readers? Farmers? Federal courts? Reform-minded middle class? |
| **P**urpose | What was the document trying to do? | Justify concentrated wealth? Demand antitrust action? Organize labor? Mobilize farmers? Constitutionalize segregation? |
| **P**oint of view | What position? | Industrialist (Carnegie, Rockefeller)? Social Darwinist (Sumner)? Populist? Labor leader? Justice Brown / Justice Harlan? |

## Document Bank

> **1. Andrew Carnegie, "Wealth" (1889) — later "The Gospel of Wealth"**
> "This, then, is held to be the duty of the man of Wealth: ... to consider all surplus revenues which come to him simply as trust funds, which he is called upon to administer.... Of such as these the public verdict will then be: 'The man who dies thus rich dies disgraced.'"

- **HIPP:** Essay published in 1889 in the *North American Review* by the founder of Carnegie Steel (which J.P. Morgan would buy in 1901 to form U.S. Steel); intended audience is the late-19th-century wealthy industrial class and the broader reading public; purpose is to defend concentrated industrial wealth as the natural and beneficial outcome of competition while urging the wealthy to use their fortunes for public benefit (libraries, universities, peace endowments) during their lifetimes; POV is the era's most prominent steel industrialist articulating a stewardship justification for industrial capitalism in an era of growing labor unrest (the Homestead Strike of 1892 broke out three years later at a Carnegie plant).
      `
    },
    {
      id: 'apushgil6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which of the following best describes the historical situation in which Carnegie published "Wealth" in 1889?',
            options: [
              'Congress had just broken up the largest industrial trusts',
              'A long depression had wiped out most large American fortunes',
              'Industrial fortunes were growing as labor conflict intensified',
              'Unions had won the eight-hour day across most heavy industries'
            ],
            correctAnswer: 2,
            explanation: 'Carnegie wrote three years after the Haymarket affair and three years before the Homestead Strike at his own plant, when industrial wealth and labor conflict were both rising. The Sherman Act came in 1890 and broke up no trusts at first, the next depression began in 1893, and the eight-hour day was not won in heavy industry.'
          }
        ]
      }
    },
    {
      id: 'apushgil6-content-2',
      type: 'text' as const,
      content: `
> **2. Standard Oil's methods (a summary for sourcing practice, not a quotation)**
> Standard Oil (founded 1870) used horizontal integration, the trust device (1882), railroad rebates, and predatory pricing to control ~90% of U.S. oil refining by the 1880s.

- **HIPP:** Standard Oil's business practices, defended by Rockefeller and his allies; intended audience is investors, courts, and Congress; purpose is to justify horizontal integration and the trust as efficient organization of a chaotic industry; POV is the dominant oil industrialist of the era; context includes the Sherman Antitrust Act (1890), *United States v. E.C. Knight* (1895, weakening Sherman by exempting "manufacturing"), and the eventual breakup of Standard Oil in *Standard Oil Co. v. United States* (1911).

> **3. William Graham Sumner, "What Social Classes Owe to Each Other" (1883)**
> "A drunkard in the gutter is just where he ought to be... Nature has set up on him the process of decline and dissolution by which she removes things which have survived their usefulness."

- **HIPP:** Treatise published in 1883 by the Yale sociologist who was the leading American exponent of social Darwinism; intended audience is the educated middle and upper class plus reform-minded readers contemplating government aid for the poor; purpose is to argue that government intervention to redistribute wealth or aid "weak" individuals interferes with the natural process of social progress and harms the productive "forgotten man"; POV is academic social Darwinism applying Spencer's "survival of the fittest" framework to American class structure during the rise of industrial capitalism, providing intellectual cover for opposing labor regulation and welfare measures.
      `
    },
    {
      id: 'apushgil6-content-2-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Sumner\'s argument in "What Social Classes Owe to Each Other" (1883) gave the most support to which group?',
            options: [
              'Populists seeking government ownership of the railroads',
              'Reformers pressing for a graduated federal income tax',
              'Opponents of labor laws and of aid to the poor',
              'Unions campaigning for an eight-hour workday by law'
            ],
            correctAnswer: 2,
            explanation: 'Sumner applied social Darwinism to argue that government aid to "weak" individuals interfered with natural progress, which gave intellectual cover to opponents of labor regulation and welfare measures. Railroad ownership, the income tax and the eight-hour day were demands of Populists and labor that Sumner\'s logic opposed.'
          }
        ]
      }
    },
    {
      id: 'apushgil6-content-3',
      type: 'text' as const,
      content: `
> **4. Populist (People's) Party, Omaha Platform (July 1892)**
> "The fruits of the toil of millions are boldly stolen to build up colossal fortunes for a few... Corruption dominates the ballot-box, the Legislatures, the Congress, and touches even the ermine of the bench."

- **HIPP:** Founding platform of the People's Party adopted at the Omaha convention in July 1892; intended audience is small farmers (especially in the South and Plains), debt-burdened by deflation and high railroad rates, plus urban workers and reform-minded voters; purpose is to demand sweeping economic reform: free coinage of silver (16:1 silver-to-gold ratio), a graduated income tax, government ownership of railroads/telegraphs/telephones, direct election of senators, the secret ballot, and the eight-hour workday; POV is the agrarian-led producer-class coalition that would peak with William Jennings Bryan's 1896 "Cross of Gold" speech and 1896 Democratic-Populist fusion candidacy, defeated by William McKinley but partly vindicated when Progressive-era reforms adopted the income tax and direct election of senators.

> **5. Justice Henry Billings Brown, *Plessy v. Ferguson* (1896, majority); Justice John Marshall Harlan dissent**
> Brown: "Legislation is powerless to eradicate racial instincts."  
> Harlan: "Our Constitution is color-blind, and neither knows nor tolerates classes among citizens."

- **HIPP:** Supreme Court decision (1896) upholding Louisiana's law requiring "separate but equal" railway cars; intended audience is state legislatures, federal courts, and the post-Reconstruction political order; purpose of the majority is to ratify state-imposed racial segregation under a narrow reading of the 14th Amendment's equal-protection clause; purpose of Harlan's dissent is to insist that the Constitution is "color-blind" and to reject segregation as a violation of equal protection; POV of majority is post-Reconstruction Court accommodating Southern white-supremacist politics; POV of Harlan is a former slaveholder turned reluctant defender of constitutional equality whose dissent foreshadowed *Brown v. Board* (1954).
      `
    },
    {
      id: 'apushgil6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which of the following best describes the purpose of the Populist Omaha Platform of 1892?',
            options: [
              'To demand federal action against the power of banks and railroads',
              'To defend the gold standard against inflationary currency plans',
              'To call for federal troops to return to the former Confederate states',
              'To seek lower tariffs that would help American factories sell abroad'
            ],
            correctAnswer: 0,
            explanation: 'The platform demanded free silver, a graduated income tax and government ownership of railroads and telegraphs to curb the power of bankers and railroad corporations over farmers and workers. Populists opposed the gold standard, did not call for Reconstruction-style occupation, and the tariff was not their central demand.'
          }
        ]
      }
    },
    {
      id: 'apushgil6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing Carnegie's 'Gospel of Wealth' was published in 1889 — three years before the Homestead Strike (1892) at his own plant — is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing the Omaha Platform was written to demand free silver, graduated income tax, government ownership of railroads, and direct election of senators is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing William Graham Sumner was a Yale sociologist applying Spencer's 'survival of the fittest' framework is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'purpose', 'point of view'],
        hint1: 'Pre-Homestead-Strike timing situates Carnegie — that is context.',
        hint2: 'The Populist demands name what the platform was for — that is purpose.',
        hint3: 'Yale sociologist applying Spencer names Sumner\'s position — that is POV.',
        explanation: 'HIPP elements: economic timing → context; specific demands → purpose; intellectual identity → POV.'
      }
    },
    {
      id: 'apushgil6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'Which of the following would best complicate the claim that the federal government followed a laissez-faire policy in the Gilded Age?',
            options: [
              'Congress passed no laws at all regulating railroad rates',
              'Congress raised tariffs and granted land to railroads',
              'Presidents refused to send troops into any labor dispute',
              'Federal courts struck down most state antitrust statutes'
            ],
            correctAnswer: 1,
            explanation: 'High tariffs and railroad land grants were active government support for business, which complicates the laissez-faire label. Congress did regulate railroads in 1887, presidents sent troops in 1877 and 1894, and rulings against state antitrust laws would not show government aid to business in any case.'
          }
        ]
      }
    },
    {
      id: 'apushgil6-content-4',
      type: 'text' as const,
      content: `
## AP SAQ Structure (May 2027 Exam)

From May 2027 all **three SAQs are required** (40 minutes, 20 percent of the score), and **every SAQ is built on a source**: Question 1 on a secondary text (a historian), Question 2 on a primary text, and Question 3 on a primary or secondary non-text source such as a cartoon, photograph, map or chart. Each comes from a different period between 1491 and 2001. Each SAQ has three parts (a, b, c), typically asking you to:

- **Describe** the source's claim or a development it shows (for example, Sumner's view of the poor, or a Thomas Nast cartoon of Tammany Hall)
- **Explain** a specific piece of historical evidence that supports or challenges the source
- **Explain** a cause, effect, or comparison connected to it (industrialist, worker, farmer, immigrant, Black Southerner, Native nation)

The other sections: 55 multiple-choice questions in 55 minutes (40 percent), one DBQ in 60 minutes including a 15-minute reading period (25 percent), and one required LEQ prompt in 40 minutes (15 percent).

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating "robber barons" and "captains of industry" as opposites | They are competing interpretations of the same figures (Carnegie, Rockefeller, Vanderbilt, Morgan) |
| Treating labor as monolithic | Knights of Labor (1869, broad inclusive), AFL (1886, skilled craft, Gompers), Pullman/ARU (1894, Debs) had very different strategies |
| Ignoring immigration | "New Immigration" (1880s+ from Southern/Eastern Europe) shaped urbanization, labor markets, and nativism |
| Treating Populism as a Southern movement only | Populism was strongest in the South AND the Plains; Bryan's 1896 fusion campaign won about 47 percent of the popular vote |
| Ignoring Indigenous dispossession | Dawes Severalty Act (1887) and Wounded Knee Massacre (1890) overlap with industrialization |
| Quoting documents without HIPP | The DBQ sourcing point requires explaining HIPP for at least two documents |

> 🔑 Key takeaway: Gilded Age documents stage a battle between concentrated industrial wealth and its critics. HIPP forces you to identify whose voice you\'re reading and what economic moment they\'re writing in.
      `
    },
    {
      id: 'apushgil6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — match the document/event to its identifier**`,
      exercise: {
        questions: [
          {
            prompt: 'The 1890 federal antitrust law that was largely defanged by *United States v. E.C. Knight* (1895).',
            answer: 'Sherman Antitrust Act',
            acceptableAnswers: ['Sherman Antitrust Act', 'Sherman Anti-Trust Act', 'Sherman Act'],
            hint: 'Used more often against labor unions in the 1890s than against trusts.'
          },
          {
            prompt: 'The 1894 strike against the Pullman Palace Car Company that was broken when President Cleveland sent federal troops, citing interference with the U.S. mail.',
            answer: 'Pullman Strike',
            acceptableAnswers: ['Pullman Strike', 'Pullman Railroad Strike'],
            hint: 'Eugene V. Debs led the American Railway Union; the strike\'s defeat made Debs a socialist.'
          },
          {
            prompt: 'The 1887 federal law that broke up Indigenous reservation lands into individual allotments and sold "surplus" land to white settlers.',
            answer: 'Dawes Severalty Act',
            acceptableAnswers: ['Dawes Severalty Act', 'Dawes Act', 'General Allotment Act'],
            hint: 'Reduced Indigenous land base from ~138 million to ~48 million acres by 1934.'
          }
        ]
      }
    },
    {
      id: 'apushgil6-applied-2',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Explain how ONE Gilded Age labor conflict affected labor organizing." Which response would best earn the point?',
            options: [
              'The Pullman Strike succeeded, so the American Railway Union grew into the AFL',
              'The Homestead Strike led Congress to guarantee the right to bargain collectively',
              'The Haymarket bombing made the Knights of Labor the largest union of the 1890s',
              'Troops and an injunction broke the Pullman Strike, and Debs turned to socialism'
            ],
            correctAnswer: 3,
            explanation: 'Federal troops and a court injunction crushed the American Railway Union in 1894, and Debs left prison a socialist, a clear effect on labor organizing. The strike failed, collective bargaining was not guaranteed until the Wagner Act of 1935, and Haymarket hastened the decline of the Knights.'
          }
        ]
      }
    }
  ]
}
