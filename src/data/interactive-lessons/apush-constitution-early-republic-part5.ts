export const apushConstitutionEarlyRepublicPart5Data = {
  topicSlug: 'apush-constitution-early-republic',
  sections: [
    {
      id: 'apushcon5-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 The Constitution & Early Republic

**Part 5 of 7 — The West, Slavery, and the Limits of the Founding**

---

| Section |
|---------|
| 📖 Organizing the West: The Land and Northwest Ordinances |
| Native Nations and the Struggle for the Ohio Country |
| 📌 Slavery in the New Republic: Reading the Numbers |
| Historians Disagree, and Common Misconceptions |

> 🔑 **Key Concept:** The new government had to decide who would control the land west of the Appalachians and on what terms, and whether slavery would grow or shrink. Its answers, a planned path to statehood, war with Native nations, and a sectional split over slavery, set patterns that lasted until the Civil War. (CED Topic 3.12; Key Concepts 3.2.II, 3.3.I–II)
      `
    },
    {
      id: 'apushcon5-west',
      type: 'text' as const,
      content: `
## 📖 Organizing the West: The Land and Northwest Ordinances

The Confederation Congress was weak at taxing and trade, but its western land laws were its lasting success. States such as Virginia and New York had ceded their western claims to the national government, and Congress had to decide how to sell and govern that land.

| Law | Key Provisions | Long-Term Effect |
|---|---|---|
| **Land Ordinance of 1785** | Surveyed land into **townships** six miles square, each divided into 36 sections of 640 acres; one section in every township reserved to support public schools; land sold at auction to raise revenue | The rectangular grid still shapes the map of the Midwest; land sales became a major source of federal revenue |
| **Northwest Ordinance of 1787** | Created the Northwest Territory (north of the Ohio River); set three stages from appointed governor to elected legislature to statehood at **60,000 free inhabitants**, on equal footing with the original states; guaranteed trial by jury and religious freedom; banned slavery | Three to five new states (eventually Ohio, Indiana, Illinois, Michigan, Wisconsin and part of Minnesota) joined as equals, not colonies; the Ohio River became a boundary between free and slave territory |
      `
    },
    {
      id: 'apushcon5-west-2',
      type: 'text' as const,
      content: `
### Read the Text Closely

> **Northwest Ordinance, July 13, 1787**
>
> **Article 3:** "The utmost good faith shall always be observed towards the Indians; their lands and property shall never be taken from them without their consent; and, in their property, rights, and liberty, they shall never be invaded or disturbed, unless in just and lawful wars authorized by Congress..."
>
> **Article 6:** "There shall be neither slavery nor involuntary servitude in the said territory, otherwise than in the punishment of crimes whereof the party shall have been duly convicted: Provided, always, That any person escaping into the same, from whom labor or service is lawfully claimed in any one of the original States, such fugitive may be lawfully reclaimed..."

**Two tensions to notice:**
1. Article 3 promises "utmost good faith," yet the whole ordinance assumes the land will become American states. The phrase "unless in just and lawful wars" left the door open, and war followed within three years.
2. Article 6 bans slavery but also requires the return of people escaping slavery, the same compromise found in the Constitution's Fugitive Slave Clause written that summer. In practice, some enslaved and indentured people were held in Indiana and Illinois for decades.
      `
    },
    {
      id: 'apushcon5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Article 3 of the Northwest Ordinance is best understood as evidence that the Confederation Congress',
            options: [
              'gave up any national claim to land north of the Ohio River',
              'expected Native nations to become states of the Union',
              'promised fair dealing yet planned for American settlement',
              'turned Indian affairs over to the individual state governments'
            ],
            correctAnswer: 2,
            explanation: 'The article pledges "utmost good faith," yet the rest of the ordinance lays out how American settlers would form new states on the same land, and it allowed "just and lawful wars." Congress kept national control of Indian affairs rather than handing it to the states.'
          }
        ]
      }
    },
    {
      id: 'apushcon5-west-3',
      type: 'text' as const,
      content: `
## Native Nations and the Struggle for the Ohio Country

Native nations had not been parties to the 1783 Treaty of Paris and did not accept that Britain could give their land away. A **Western Confederacy** led by the Miami war leader **Little Turtle** and the Shawnee leader **Blue Jacket**, supplied by British traders from forts the British still held, resisted settlement north of the Ohio.

| Year | Event | Outcome |
|---|---|---|
| 1790 | Harmar's expedition | U.S. force defeated near present-day Fort Wayne, Indiana |
| 1791 | **St. Clair's defeat** | Over 600 U.S. soldiers killed on the Wabash, the worst defeat of the U.S. Army by Native forces |
| 1794 | **Battle of Fallen Timbers** | General Anthony Wayne's trained "Legion" won; the British at nearby Fort Miami closed their gates to the retreating warriors |
| 1794–96 | Jay Treaty | Britain agreed to leave its Northwest forts, cutting off support for the Confederacy |
| 1795 | **Treaty of Greenville** | Twelve nations ceded most of present-day Ohio for goods and yearly payments |

In the Southwest the story differed: Spain held Florida and Louisiana, and the Creek leader Alexander McGillivray played Spain against the United States until the Treaty of New York (1790). Pinckney's Treaty (1795) then weakened Spain's hold on the region.

> 💡 **Causation link:** Fallen Timbers, the Jay Treaty and Greenville are one story. Military defeat and the loss of British support together forced the Confederacy to cede land, opening Ohio to rapid settlement (statehood in 1803).
      `
    },
    {
      id: 'apushcon5-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which development most directly led Native nations to sign the Treaty of Greenville in 1795?',
            options: [
              'The defeat of Arthur St. Clair\'s army on the Wabash River',
              'The Spanish decision to open the Mississippi to American trade',
              'Wayne\'s victory at Fallen Timbers and the loss of British support',
              'The settlement of New England veterans at Marietta in 1788'
            ],
            correctAnswer: 2,
            explanation: 'Wayne\'s victory at Fallen Timbers, followed by the Jay Treaty\'s promise that the British would leave their forts, left the Western Confederacy without a military path forward. St. Clair\'s defeat in 1791 had been a Native victory.'
          }
        ]
      }
    },
    {
      id: 'apushcon5-slavery',
      type: 'text' as const,
      content: `
## 📌 Slavery in the New Republic: Reading the Numbers

The Revolution's language of liberty and the new Constitution pulled slavery in two directions at once.

### Data: The First Two Censuses

| | 1790 | 1800 |
|---|---|---|
| Total U.S. population | about 3.9 million | about 5.3 million |
| Enslaved people | about 698,000 | about 894,000 |
| Free Black people | about 59,000 | about 108,000 |
| Cotton grown (bales, approximate) | about 3,000 | about 73,000 |

**Worked reading:**
1. The enslaved population grew by about **28%** in ten years ((894 − 698) ÷ 698 ≈ 0.28), only a little slower than the population as a whole (about 35%). Slavery was not withering away.
2. The free Black population nearly **doubled**, reflecting gradual emancipation laws in the North and private manumissions in the Upper South after the Revolution.
3. Cotton output rose about **twenty-four times** after Eli Whitney's **cotton gin** (1793) made short-staple cotton profitable to clean. That boom pulled slavery into new lands in the Southwest.
      `
    },
    {
      id: 'apushcon5-slavery-2',
      type: 'text' as const,
      content: `
### Two Directions at Once

| Toward Freedom | Toward Entrenchment |
|---|---|
| Northern states adopted gradual emancipation (Pennsylvania 1780, Connecticut and Rhode Island 1784, New York 1799, New Jersey 1804) | The Constitution counted three-fifths of enslaved people for representation and protected the slave trade until 1808 |
| The Northwest Ordinance banned slavery north of the Ohio | Kentucky (1792) and Tennessee (1796) entered the Union as slave states |
| Free Black communities built churches and societies, such as Richard Allen's Bethel Church in Philadelphia (1794) | The **Fugitive Slave Act of 1793** let slaveholders seize people in free states with little legal process |
| Some Upper South planters freed enslaved people in their wills | The cotton gin made slavery more profitable than ever in the Deep South |

### Fear of Revolt

The **Haitian Revolution** (begun 1791) showed enslaved people overthrowing a slave society. In 1800, an enslaved blacksmith named **Gabriel** planned an uprising near Richmond, Virginia; it was betrayed, and he and about 25 others were executed. Southern legislatures responded with tighter controls on enslaved and free Black people.

> 🔑 **AP Connection:** For CCOT on slavery from 1776 to 1800, the strongest thesis shows **both**: slavery ended or began to end in the North, while it grew and moved west in the South. That divergence is the root of the sectional conflict of the next sixty years.
      `
    },
    {
      id: 'apushcon5-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What population of free inhabitants did the Northwest Ordinance require before a territory could become a state? (Number.)

2) What 1795 treaty ended the Northwest Indian War?

3) Which 1793 invention made short-staple cotton profitable to grow in the Deep South?

Use the exact historical term or number.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['60000', 'Treaty of Greenville', 'cotton gin'],
        hint1: 'Sixty thousand; type it without commas.',
        hint2: 'Signed in western Ohio a year after Fallen Timbers.',
        hint3: 'Eli Whitney\'s machine separated seeds from fiber.',
        explanation: 'A territory could become a state at 60,000 free inhabitants. The Treaty of Greenville (1795) followed Fallen Timbers and the Jay Treaty. The cotton gin made short-staple cotton profitable and drove slavery\'s westward expansion.'
      }
    },
    {
      id: 'apushcon5-nuance',
      type: 'text' as const,
      content: `
## Historians Disagree: Why Was the Constitution Written?

The 2027 exam's first SAQ is built on a **secondary source**, so you should know how historians have argued about the founding.

| Historian | Interpretation | Evidence Stressed |
|---|---|---|
| **Charles Beard**, *An Economic Interpretation of the Constitution* (1913) | The framers acted largely to protect their own property, especially holdings of public securities, against debtor-friendly state legislatures | Delegates' investments; the Constitution's bans on state paper money and on laws impairing contracts |
| **Forrest McDonald** (1958) and other critics | Beard's evidence did not hold up; delegates' economic interests varied and did not predict their votes | Detailed records of delegates' property and votes |
| **Bernard Bailyn** (1967) and **Gordon Wood** (1969) | The founding was driven by ideas: fear of power and corruption, and a new theory of popular sovereignty | Pamphlets, debates and the *Federalist* |
| **Woody Holton**, *Unruly Americans* (2007) | Ordinary farmers' protests against taxes and debt, as in Shays' Rebellion, pushed elites to write a Constitution that restrained state democracy | Petitions, tax records and state legislation of the 1780s |

**How to use this on the exam:** identify the historian's claim, then bring one piece of evidence that **supports** it and one that **challenges** it. For Beard: the ban on state paper money (Article I, Section 10) supports him; delegates such as Elbridge Gerry and George Mason, wealthy men who refused to sign, challenge him.
      `
    },
    {
      id: 'apushcon5-nuance-2',
      type: 'text' as const,
      content: `
## Common Misconceptions

| Misconception | Correction |
|---|---|
| "The Constitution set up a democracy." | It created a republic with limits on popular power: senators were chosen by state legislatures, the president by electors, and states kept property requirements for voting. |
| "The Bill of Rights protected people from every government." | It restrained only the federal government; *Barron v. Baltimore* (1833) confirmed this. States were not bound until the Fourteenth Amendment was applied to them, mostly in the twentieth century. |
| "Judicial review is written into the Constitution." | The text never states it; the Court claimed the power in *Marbury v. Madison* (1803). |
| "Washington stayed above party." | After 1793 he relied mostly on Federalist advisers, and Republicans saw his Farewell Address as partisan. |
| "The Northwest Ordinance freed everyone in the territory at once." | It banned slavery on paper, but slaveholders in Indiana and Illinois kept people in bondage or long-term indenture for decades. |
| "The 1790s parties were the same as today's parties." | Neither the Federalists nor the Democratic-Republicans match a modern party; the Democratic Party traces itself to the Jeffersonians only through the realignment of the 1820s. |

> 🔑 **AP Connection (May 2027 format):** All three SAQs are now required and all are sourced: Q1 uses a secondary text, Q2 a primary text, and Q3 a non-text source such as a map, chart or image. Practice reading a historian's argument, like the ones above, and responding with specific evidence.
      `
    },
    {
      id: 'apushcon5-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Application** 🎯

> "The Constitution was essentially an economic document based upon the concept that the fundamental private rights of property are anterior to government and morally beyond the reach of popular majorities."
>
> — Adapted from Charles A. Beard, *An Economic Interpretation of the Constitution of the United States*, 1913
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following pieces of evidence would best support the historian\'s interpretation?',
            options: [
              'Article I\'s ban on state paper money and on laws impairing contracts',
              'The Constitution\'s requirement that revenue bills begin in the House',
              'The Bill of Rights\' protections for free speech and a free press',
              'The Northwest Ordinance\'s promise of statehood on equal terms'
            ],
            correctAnswer: 0,
            explanation: 'Article I, Section 10 stopped state legislatures from helping debtors with paper money or laws that canceled contracts, which fits Beard\'s claim that the framers protected property from popular majorities. Free-speech guarantees and western statehood do not speak to property rights.'
          },
          {
            question: 'Which of the following would a historian most likely use to challenge the interpretation in the excerpt?',
            options: [
              'Federalist essays that stressed the protection of creditors and contracts',
              'Wealthy delegates such as George Mason who refused to sign it',
              'The anger of merchants at state laws that delayed the collection of debts',
              'The Shays\' Rebellion protests against debts and taxes in Massachusetts'
            ],
            correctAnswer: 1,
            explanation: 'If property interests drove the founding, wealthy delegates should have backed the Constitution, yet Mason and others opposed it on grounds of liberty and states\' rights. Merchants\' anger at debtor laws and the fear raised by Shays\' Rebellion fit Beard\'s argument rather than challenging it.'
          }
        ]
      }
    }
  ]
}
