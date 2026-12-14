export const apushReformMovementsPart3Data = {
  topicSlug: 'apush-reform-movements',
  sections: [
    {
      id: 'apushref3-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Reform Movements

**Part 3 of 7 — Abolitionism, Read Closely (1829–1852)**

---

| Section |
|---------|
| 📖 From Gradual Emancipation to Immediatism |
| Source 1: David Walker, Appeal (1829) |
| Source 2: Angelina Grimké, Appeal to the Christian Women of the South (1836) |
| The Backlash, 1835–1838 |
| Source 3: John C. Calhoun, "Slavery a Positive Good" (1837) |
| Source 4: Frederick Douglass, Fifth of July Speech (1852) |

> 🔑 **Key Concept:** Abolitionism was the most controversial antebellum reform. In about twenty years it moved from a fringe demand to a force that shaped national politics, and it provoked a proslavery defense that hardened the South. Reading four sources in order shows **who** pushed the movement forward, **how** opponents answered, and **why** the debate became sectional.
      `
    },
    {
      id: 'apushref3-walker',
      type: 'text' as const,
      content: `
## 📖 From Gradual Emancipation to Immediatism

| Approach | Years | Core Idea | Examples |
|---|---|---|---|
| **Gradual emancipation** | 1780–1804 | Free the children of enslaved mothers at a set age; slavery dies out slowly | Pennsylvania (1780), New York (1799, final emancipation 1827), New Jersey (1804) |
| **Colonization** | from 1816–1817 | Free enslaved people slowly and send free Black Americans to Africa | American Colonization Society; the colony of **Liberia** (settled 1822) |
| **Immediatism** | from 1829–1833 | Slavery is a sin; end it at once, without compensation or removal | Walker's *Appeal* (1829), *The Liberator* (1831), American Anti-Slavery Society (1833) |

**Colonization** attracted prominent white supporters such as Henry Clay, who saw it as a way to end slavery without creating a large free Black population. Most free Black Americans rejected it. In January 1817 a mass meeting at Philadelphia's Bethel Church, led by James Forten and Richard Allen, denounced the plan: they were Americans and would not leave their country. Their opposition helped push white reformers such as Garrison away from colonization and toward immediatism.

### The Free Black North

By 1830 about 319,000 free African Americans lived in the United States, more than 40 percent of them in the North. Their freedom was limited:

- **New York (1821)** removed property requirements for white men but required Black men to own \\$250 in property to vote.
- **Pennsylvania (1838)** limited voting to white men.
- **Ohio's Black Laws** (1804, 1807) required free Black migrants to post a bond.

Free Black communities built their own institutions, including the **African Methodist Episcopal (AME) Church** (organized 1816 under Richard Allen), newspapers such as *Freedom's Journal* (1827), and a national **Colored Conventions** movement (from 1830).
      `
    },
    {
      id: 'apushref3-walker-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which example best shows that freedom for Black Northerners was limited before 1840?',
            options: [
              'Free Black leaders met at Philadelphia\'s Bethel Church in 1817',
              'Richard Allen organized the African Methodist Episcopal Church',
              'New York required Black men alone to own \\$250 in property to vote',
              'Freedom\'s Journal began publishing in New York City in 1827'
            ],
            correctAnswer: 2,
            explanation: 'In 1821 New York dropped property requirements for white men but kept a \\$250 requirement for Black voters, a clear legal limit on Black freedom. The Bethel Church meeting, the AME Church and Freedom\'s Journal show free Black communities organizing their own institutions, not limits placed on them.'
          }
        ]
      }
    },
    {
      id: 'apushref3-walker-2',
      type: 'text' as const,
      content: `
## Source 1: David Walker, *Appeal to the Coloured Citizens of the World* (1829)

Walker, a free Black clothing dealer in Boston who was born in North Carolina, addressed his pamphlet to Black readers. Sailors smuggled copies into Southern ports.

> "America is more our country, than it is the whites--we have enriched it with our blood and tears. The greatest riches in all America have arisen from our blood and tears:--and will they drive us from our property and homes, which we have earned with our blood?"
>
> — David Walker, *Appeal*, Article IV, 1829

### Close Reading

| Feature | What It Does |
|---|---|
| "America is more our country" | Rejects colonization: Black Americans are not foreigners to be sent away |
| "enriched it with our blood and tears" | Makes an economic argument: enslaved labor built American wealth |
| "will they drive us from our... homes" | Recasts colonization as expulsion, not benevolence |
| Audience | Black readers, free and enslaved; elsewhere Walker urged them to resist, by force if attacked |

Southern states responded with laws against distributing "seditious" writings and against teaching enslaved people to read. Georgia and North Carolina were among the first to act.
      `
    },
    {
      id: 'apushref3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Source Practice: Walker** 🎯

> "America is more our country, than it is the whites--we have enriched it with our blood and tears."
>
> — David Walker, *Appeal*, 1829
      `,
      exercise: {
        questions: [
          {
            question: 'Walker\'s argument in the excerpt was most directly a response to which of the following?',
            options: [
              'Proposals to send free African Americans to settle in Africa',
              'Federal laws that required free states to return escaped slaves',
              'Plans by Northern states to free enslaved children at age 28',
              'Southern demands to annex Texas as a new slave state'
            ],
            correctAnswer: 0,
            explanation: 'Walker rejected the American Colonization Society\'s plan by insisting that Black Americans had earned their place in the country. The Fugitive Slave Act came in 1850 and Texas annexation in the 1840s, and gradual emancipation laws were not what the passage attacks.'
          },
          {
            question: 'Which of the following developments most directly resulted from the circulation of Walker\'s Appeal and similar writings in the South?',
            options: [
              'Southern legislatures voted to fund schools for enslaved children',
              'Southern states passed stricter laws on literacy and printed material',
              'Congress banned the export of cotton to Northern textile mills',
              'Southern churches joined the American Anti-Slavery Society in large numbers'
            ],
            correctAnswer: 1,
            explanation: 'Fearing revolt, Southern states punished the circulation of antislavery writing and tightened bans on teaching enslaved people to read. No Southern state funded schools for enslaved children, Congress never banned the cotton trade, and Southern churches did not join abolitionist societies.'
          }
        ]
      }
    },
    {
      id: 'apushref3-grimke',
      type: 'text' as const,
      content: `
## Source 2: Angelina Grimké, *Appeal to the Christian Women of the South* (1836)

Angelina Grimké and her sister Sarah grew up in a slaveholding family in Charleston, South Carolina, became Quakers, and moved to Philadelphia. The American Anti-Slavery Society published Angelina's *Appeal* in 1836.

> "But perhaps you will be ready to query, why appeal to women on this subject? We do not make the laws which perpetuate slavery.... To this I reply, I know you do not make the laws, but I also know that you are the wives and mothers, the sisters and daughters of those who do; and if you really suppose you can do nothing to overthrow slavery, you are greatly mistaken."
>
> — Angelina Grimké, *Appeal to the Christian Women of the South*, 1836

### HIPP Walkthrough

| Element | Analysis |
|---|---|
| **Historical context** | The American Anti-Slavery Society (1833) was flooding the country with pamphlets and petitions; Southern states were suppressing antislavery mail |
| **Intended audience** | White Christian women in the slaveholding South |
| **Purpose** | To persuade them that they had moral influence over the men who made the laws, and to urge them to read, pray, speak and act against slavery |
| **Point of view** | A Southern-born woman who rejected her family's slaveholding; her insider status made the argument harder to dismiss |

Charleston officials reportedly warned that Grimké would be arrested if she returned to the city, and copies of the pamphlet were burned there.
      `
    },
    {
      id: 'apushref3-grimke-2',
      type: 'text' as const,
      content: `
## The Backlash, 1835–1838

| Event | Year | What Happened |
|---|---|---|
| **Postal campaign** | 1835 | The American Anti-Slavery Society mailed antislavery pamphlets south; a Charleston crowd broke into the post office and burned them |
| **Garrison mobbed** | 1835 | A Boston crowd dragged Garrison through the streets with a rope |
| **Gag rule** | 1836–1844 | The House of Representatives automatically tabled antislavery petitions without debate; John Quincy Adams fought it for eight years until repeal |
| **Elijah Lovejoy killed** | 1837 | A mob in Alton, Illinois, killed the abolitionist editor while he defended his press |
| **Pennsylvania Hall burned** | 1838 | A Philadelphia mob burned a new antislavery meeting hall days after it opened |

The backlash helped abolitionists. The gag rule and the mail censorship let them argue that slavery threatened the **civil liberties of white Northerners** (petition, press, speech), not just the freedom of enslaved people.
      `
    },
    {
      id: 'apushref3-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What House rule, in force from 1836 to 1844, tabled antislavery petitions without debate?

2) What West African colony did the American Colonization Society found for free Black emigrants?

3) What abolitionist editor was killed defending his press in Alton, Illinois, in 1837? (last name)

Use the standard term or last name.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['gag rule', 'Liberia', 'Lovejoy'],
        hint1: 'It "gagged" debate on petitions in the House.',
        hint2: 'Its name comes from the Latin word for liberty.',
        hint3: 'His first name was Elijah.',
        explanation: 'The gag rule (1836–1844) blocked debate on antislavery petitions; the American Colonization Society settled Liberia beginning in 1822; and Elijah Lovejoy\'s death in 1837 made him an abolitionist martyr.'
      }
    },
    {
      id: 'apushref3-calhoun',
      type: 'text' as const,
      content: `
## Source 3: John C. Calhoun, "Slavery a Positive Good" (1837)

On February 6, 1837, Senator John C. Calhoun of South Carolina spoke against receiving abolitionist petitions in the Senate.

> "I hold that in the present state of civilization, where two races of different origin, and distinguished by color, and other physical differences, as well as intellectual, are brought together, the relation now existing in the slaveholding States between the two, is, instead of an evil, a good--a positive good."
>
> — John C. Calhoun, speech in the U.S. Senate, February 6, 1837

### What Changed in Southern Argument

| Before about 1830 | After about 1830 |
|---|---|
| Many Southern leaders called slavery a "necessary evil" inherited from the past (Jefferson's generation) | Leaders defended slavery as a **positive good** for both races |
| Virginia's legislature openly debated gradual emancipation after Nat Turner's revolt (1831–1832) and rejected it | Open criticism of slavery became dangerous in the South |
| Southern churches included some antislavery voices | Ministers defended slavery from the Bible; Methodists (1844) and Baptists (1845) split along sectional lines |

> 🔑 **AP Connection:** Calhoun's speech is a **response** to abolitionist petitions. Pairing it with Grimké or Walker shows causation running both ways: immediatism provoked a sharper proslavery ideology, which in turn convinced more Northerners that a "Slave Power" threatened their liberties.
      `
    },
    {
      id: 'apushref3-calhoun-2',
      type: 'text' as const,
      content: `
## Source 4: Frederick Douglass, "What to the Slave Is the Fourth of July?" (1852)

Douglass gave this speech in Rochester, New York, on July 5, 1852, to the Rochester Ladies' Anti-Slavery Society, two years after the Fugitive Slave Act.

> "What to the American slave is your Fourth of July? I answer, a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license...."
>
> — Frederick Douglass, Rochester, New York, July 5, 1852

### How Douglass Had Changed

| Garrisonian Douglass (1840s) | Independent Douglass (by 1851–1852) |
|---|---|
| Lectured for Garrison's American Anti-Slavery Society | Edited his own paper, *The North Star* (1847), later *Frederick Douglass' Paper* |
| Accepted that the Constitution was a proslavery document | Argued the Constitution could be read as antislavery |
| Rejected voting and party politics | Supported antislavery parties (Liberty Party, Free Soil Party) |

### The 1840 Split in Abolitionism

At its 1840 meeting the American Anti-Slavery Society divided over two questions: whether women such as Abby Kelley could hold office in the society, and whether abolitionists should enter electoral politics. Garrison's side won control. Lewis Tappan and others left to form the American and Foreign Anti-Slavery Society, and political abolitionists founded the **Liberty Party** (1840), which nominated James G. Birney for president.
      `
    },
    {
      id: 'apushref3-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Comparing Sources** 🎯

> "...the relation now existing in the slaveholding States between the two, is, instead of an evil, a good--a positive good."
>
> — John C. Calhoun, U.S. Senate, February 6, 1837

> "What to the American slave is your Fourth of July? I answer, a day that reveals to him... the gross injustice and cruelty to which he is the constant victim."
>
> — Frederick Douglass, Rochester, New York, July 5, 1852
      `,
      exercise: {
        questions: [
          {
            question: 'Calhoun\'s argument in the first excerpt is best understood in the context of',
            options: [
              'abolitionist petition campaigns that pressed Congress to act against slavery',
              'the Missouri crisis over admitting a new slave state west of the Mississippi',
              'congressional debates over the Wilmot Proviso during the war with Mexico',
              'the Nullification Crisis over the federal tariff in South Carolina'
            ],
            correctAnswer: 0,
            explanation: 'Calhoun spoke against receiving abolitionist petitions, which the American Anti-Slavery Society was sending to Congress in large numbers. The Missouri crisis came in 1819–1821, the Wilmot Proviso in 1846, and the Nullification Crisis, though it also involved Calhoun, concerned the tariff.'
          },
          {
            question: 'Compared with Southern leaders of the 1780s and 1790s, Calhoun\'s position in 1837 differed most in that he',
            options: [
              'called slavery a benefit instead of an evil to be tolerated',
              'admitted that slavery could not be expanded into new territories',
              'proposed gradual emancipation with payment to slaveholders',
              'argued that Congress should abolish the slave trade in Washington'
            ],
            correctAnswer: 0,
            explanation: 'Many founders called slavery a necessary evil, while Calhoun defended it as a positive good. He never conceded limits on expansion, never proposed emancipation of any kind, and opposed ending the slave trade in the capital.'
          },
          {
            question: 'Douglass\'s speech most directly reflects which development in the abolitionist movement by the early 1850s?',
            options: [
              'The success of colonization in moving most free Black Northerners to Liberia',
              'Growing anger at a federal government that now helped recapture fugitives',
              'The decision of most abolitionists to abandon public speaking for petitions',
              'An agreement among Northern churches to stop discussing slavery from the pulpit'
            ],
            correctAnswer: 1,
            explanation: 'Speaking two years after the Fugitive Slave Act of 1850, Douglass attacked a nation that celebrated liberty while its government helped return people to slavery. Colonization never moved most free Black Americans, abolitionists kept speaking publicly, and Northern churches made no such agreement.'
          }
        ]
      }
    },
    {
      id: 'apushref3-wrap',
      type: 'text' as const,
      content: `
## Reading the Four Sources Together

| Source | Speaker's Position | What It Shows About Change Over Time |
|---|---|---|
| Walker (1829) | Free Black Northerner | Black activists rejected colonization before most white reformers did |
| Grimké (1836) | Southern-born white woman | Abolitionism opened public roles to women, a step toward women's rights |
| Calhoun (1837) | Southern senator | Immediatism provoked a "positive good" defense of slavery |
| Douglass (1852) | Formerly enslaved abolitionist | By the 1850s abolitionism had turned to politics and national institutions |

> 🔑 **AP Connection:** Part 6 sources Garrison's *Liberator*, Douglass's *Narrative*, Seneca Falls, Sojourner Truth and Finney. Add these four and you have evidence for almost any Period 4 abolition prompt, including the **perspective of opponents**, which many essays leave out.
      `
    }
  ]
}
