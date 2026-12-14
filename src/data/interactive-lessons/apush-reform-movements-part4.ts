export const apushReformMovementsPart4Data = {
  topicSlug: 'apush-reform-movements',
  sections: [
    {
      id: 'apushref4-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Reform Movements

**Part 4 of 7 — Remaking Institutions: Schools, Asylums, Prisons and Utopias**

---

| Section |
|---------|
| 📖 Common Schools: Horace Mann's Crusade |
| Asylums: Dorothea Dix's Memorial (1843) |
| Prisons: The Auburn and Pennsylvania Systems |
| Utopian Communities Compared |
| Skill Focus: Writing a Comparison |

> 🔑 **Key Concept:** Not every reformer tried to change hearts one at a time. Many built **institutions** (public schools, asylums, penitentiaries) meant to shape character on a large scale, while others withdrew to build model **communities**. Comparing these approaches is a classic AP **comparison** task: what did reformers share, and where did they part ways?
      `
    },
    {
      id: 'apushref4-schools',
      type: 'text' as const,
      content: `
## 📖 Common Schools: Horace Mann's Crusade

Before the 1830s, schooling depended on where a child lived and what the family could pay. **Horace Mann** became secretary of the new Massachusetts Board of Education in 1837 and held the post until 1848. He used twelve annual reports to argue for free, tax-supported **common schools** open to all children.

| Feature | Before Mann | Mann's Program |
|---|---|---|
| **Funding** | Fees, charity and scattered local taxes | Public taxation for free schools |
| **School year** | A few months, fitted around farm work | A longer, regular school year |
| **Teachers** | Often untrained, frequently young men between jobs | Trained in state **normal schools** (the first opened in Lexington, Massachusetts, in 1839) |
| **Curriculum** | Whatever the local teacher chose | Common subjects and nonsectarian Protestant moral lessons |
| **Attendance** | Voluntary | Massachusetts required attendance by law in 1852 |

In his final report (1848), Mann called education "the great equalizer" of social conditions: schooling would let a poor child rise and would protect the republic from the gap between rich and poor that he saw growing in industrial towns.
      `
    },
    {
      id: 'apushref4-schools-2',
      type: 'text' as const,
      content: `
### Why Supporters Backed Common Schools

| Argument | Who Found It Persuasive |
|---|---|
| A republic needs literate, virtuous voters | Whigs and many Democrats as more white men gained the vote |
| Schools teach punctuality and discipline | Manufacturers who wanted reliable workers |
| Schools turn immigrant children into "Americans" | Native-born Protestants alarmed by immigration |
| Education offers a ladder of opportunity | Working-class parents and labor groups |

### Who Resisted

- **Taxpayers** who did not want to pay for other people's children.
- **Farm families** who needed children's labor.
- **Catholics**, who objected that "nonsectarian" schools used the Protestant King James Bible. In New York, Bishop John Hughes led a fight over public funds (1840–1842); Catholics then built their own **parochial schools**.
- **The South**, where planters saw little need for taxes to educate poor whites, and where teaching enslaved people to read was illegal. Public schooling there lagged well behind the North.

Teaching became a job for young women. By the 1850s most common-school teachers in New England were women, partly because districts could pay them less, and partly because teaching fit the ideal of women as moral guardians of children. **McGuffey's Readers** (from 1836), which combined reading lessons with moral tales, eventually sold more than 100 million copies.
      `
    },
    {
      id: 'apushref4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check: Common Schools** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which group was most likely to oppose the common-school movement in the 1840s?',
            options: [
              'Factory owners seeking a disciplined, punctual workforce',
              'Catholic parents objecting to the Protestant Bible in class',
              'Whig politicians who wanted an educated electorate',
              'Normal-school graduates looking for teaching positions'
            ],
            correctAnswer: 1,
            explanation: 'Catholics objected that common schools taught Protestant Christianity under the label "nonsectarian," and many built parochial schools instead. Manufacturers, Whigs and newly trained teachers all had reasons to support public schools.'
          },
          {
            question: 'Supporters of common schools most often justified them by arguing that public education would',
            options: [
              'prepare citizens for self-government and reduce class divisions',
              'replace churches as the main source of moral instruction',
              'end the need for apprenticeships in skilled trades',
              'prepare most students for admission to college'
            ],
            correctAnswer: 0,
            explanation: 'Mann and his allies said schools would produce informed voters and give poor children a chance to rise. Common schools taught Protestant morality alongside churches rather than replacing them, and they did not aim to end apprenticeships or send most students to college.'
          }
        ]
      }
    },
    {
      id: 'apushref4-asylums',
      type: 'text' as const,
      content: `
## Asylums: Dorothea Dix's Memorial (1843)

**Dorothea Dix**, a Boston schoolteacher, began teaching a Sunday school class in the East Cambridge jail in 1841 and found mentally ill people held with criminals in unheated cells. She spent about two years visiting jails and almshouses across Massachusetts, then presented a **memorial** (a formal petition) to the state legislature in January 1843.

> "I proceed, gentlemen, briefly to call your attention to the present state of insane persons confined within this Commonwealth, in cages, closets, cellars, stalls, pens! Chained, naked, beaten with rods, and lashed into obedience."
>
> — Dorothea Dix, *Memorial to the Legislature of Massachusetts*, 1843

### Close Reading

| Feature | What It Does |
|---|---|
| "gentlemen" | Dix could not vote or sit in the legislature; a male ally read the memorial for her |
| "cages, closets, cellars, stalls, pens!" | A list of places for animals and storage, which makes the reader see people treated as livestock |
| "within this Commonwealth" | Makes the abuse a public responsibility of the state, not a private family matter |
| Evidence | The memorial named specific towns and conditions, giving legislators facts they could check |

**Results:** Massachusetts expanded its state hospital at Worcester. Dix went on to campaign in many other states and helped found or expand dozens of state hospitals. In 1854 Congress passed her bill to grant federal land for asylums, but **President Franklin Pierce vetoed it**, arguing that welfare belonged to the states, not the federal government.
      `
    },
    {
      id: 'apushref4-asylums-2',
      type: 'text' as const,
      content: `
## Prisons: The Auburn and Pennsylvania Systems

Reformers renamed jails **penitentiaries**: places where criminals would become penitent and be rehabilitated, not just punished. Two models competed.

| Feature | Auburn System (New York, 1820s) | Pennsylvania System (Eastern State Penitentiary, 1829) |
|---|---|---|
| **Daytime** | Prisoners worked together in workshops in total silence | Prisoners lived and worked alone in their cells |
| **Night** | Solitary cells | Solitary cells |
| **Theory** | Discipline and productive labor reform the criminal | Isolation and reflection lead to repentance |
| **Cost** | Cheaper; workshop labor offset expenses | Expensive to build and run |
| **Influence** | Copied by most American states | Copied by many European prisons |

Foreign observers came to study these experiments. Alexis de Tocqueville and Gustave de Beaumont arrived in 1831 to report on American prisons for the French government, and Charles Dickens attacked solitary confinement at Eastern State after his 1842 visit.

> 🔑 **AP Connection:** Asylums, penitentiaries and common schools shared a belief that a carefully designed **environment** could reform character. That is the perfectionism of Part 2 applied through institutions.
      `
    },
    {
      id: 'apushref4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Reform to Its Feature** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Prisoners worked together in silence by day and slept in solitary cells by night under the ___',
            options: ['Pennsylvania system', 'Auburn system', 'Oneida system', 'Lowell system']
          },
          {
            label: 'President Pierce vetoed Dorothea Dix\'s 1854 bill granting federal land for ___',
            options: ['common schools', 'penitentiaries', 'mental asylums', 'normal schools']
          },
          {
            label: 'State-funded schools that trained teachers, beginning in Massachusetts in 1839, were called ___',
            options: ['normal schools', 'parochial schools', 'academies', 'Sunday schools']
          }
        ],
        correctAnswers: ['Auburn system', 'mental asylums', 'normal schools'],
        hint1: 'This model was named for a prison town in New York.',
        hint2: 'Dix\'s main cause was the treatment of the mentally ill.',
        hint3: 'The name comes from the idea of teaching the "norms" of good teaching.',
        explanation: 'The Auburn system combined silent group labor with solitary nights; Dix\'s land-grant bill would have funded asylums for the mentally ill; and normal schools trained the teachers that Mann\'s common schools needed.'
      }
    },
    {
      id: 'apushref4-utopias',
      type: 'text' as const,
      content: `
## Utopian Communities Compared

Some reformers decided society could not be fixed from inside. They withdrew to build model communities.

| Community | Founded | Leader | Basis | Distinctive Practice | Outcome |
|---|---|---|---|---|---|
| **Shakers** | in America from 1774 | Mother Ann Lee | Religious | Celibacy; equal leadership roles for women and men; communal property | Grew to several thousand members by the 1840s, then declined because members had no children |
| **New Harmony** (Indiana) | 1825 | Robert Owen | Secular socialist | Common ownership and free education | Collapsed by 1827 amid quarrels over work and property |
| **Brook Farm** (Massachusetts) | 1841 | George Ripley | Transcendentalist | Shared farm labor so members had time for intellectual life | Lost money; ended in 1847 after a fire |
| **Oneida** (New York) | 1848 | John Humphrey Noyes | Religious perfectionist | "Complex marriage" and communal child rearing | Prospered by manufacturing; became a business in 1881 |
| **Latter-day Saints (Mormons)** | 1830 | Joseph Smith, then Brigham Young | Religious | Cooperative economics; plural marriage (announced publicly in 1852) | Driven out of Ohio, Missouri and Illinois; Smith killed in 1844; migrated to the Great Salt Lake valley in 1847 |
      `
    },
    {
      id: 'apushref4-utopias-2',
      type: 'text' as const,
      content: `
## Skill Focus: Writing a Comparison

The AP rubric rewards comparison that explains **both a similarity and a difference** and accounts for **why**.

### Worked Example

**Prompt:** Compare the goals of utopian communities with the goals of institutional reformers such as Mann and Dix.

| Step | Example |
|---|---|
| **Similarity** | Both believed people could be improved by changing their surroundings, an idea rooted in perfectionism and Romantic faith in human potential. |
| **Difference** | Institutional reformers worked **through** the state, using taxes and laws to reach millions of people; utopians **withdrew** from society to build small models of a better order. |
| **Explain why** | Mann and Dix saw government as a tool for moral progress, while utopians believed competitive market society was itself the problem and could not be fixed from within. |
| **Significance** | Institutional reforms lasted (public schools and state hospitals still exist), while most utopias dissolved within a generation. |

> 🔑 **AP Connection:** A comparison earns the most credit when it does more than list traits. Use a word such as "whereas" or "while" to set the two sides against each other, and finish by explaining the **cause** of the difference.
      `
    },
    {
      id: 'apushref4-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Dix and Institutional Reform** 🎯

> "I proceed, gentlemen, briefly to call your attention to the present state of insane persons confined within this Commonwealth, in cages, closets, cellars, stalls, pens! Chained, naked, beaten with rods, and lashed into obedience."
>
> — Dorothea Dix, *Memorial to the Legislature of Massachusetts*, 1843
      `,
      exercise: {
        questions: [
          {
            question: 'Dix\'s memorial most directly reflects which broader development of the period?',
            options: [
              'A belief that public institutions could reform people by improving their environment',
              'A rejection of state government in favor of private charity run by churches',
              'A movement to remove decisions about the mentally ill from doctors to families',
              'An effort to cut public spending on jails, almshouses and state hospitals'
            ],
            correctAnswer: 0,
            explanation: 'Dix asked the state to build better asylums because she believed proper care could restore the mentally ill, the same faith in designed environments that drove penitentiaries and common schools. She sought more public action and spending, not less, and favored medical treatment over family confinement.'
          },
          {
            question: 'The fate of Dix\'s 1854 federal land-grant bill best illustrates which feature of antebellum politics?',
            options: [
              'Southern votes defeated it after the House adopted the gag rule',
              'Welfare was left to the states under a narrow view of national power',
              'The Supreme Court ruled that Congress could not give land to the states',
              'Northern Whigs opposed using public land for any social reform purpose'
            ],
            correctAnswer: 1,
            explanation: 'Congress passed the bill, but President Pierce vetoed it on the ground that care for the poor and ill belonged to the states. The gag rule had ended in 1844, no court case was involved, and Whigs generally favored federal support for improvements.'
          },
          {
            question: 'Which of the following best explains why most utopian communities of the period were short-lived?',
            options: [
              'Federal troops broke up most of them after Congress declared them illegal',
              'Their members could not agree on sharing work, property and authority',
              'The Panic of 1837 forced every one of them to sell its land to railroads',
              'State laws required their children to attend public common schools'
            ],
            correctAnswer: 1,
            explanation: 'Communities such as New Harmony and Brook Farm broke apart over who did the work, who controlled property, and who made decisions. No federal law banned utopian communities, the Panic of 1837 did not force all of them to sell, and school laws were not the cause of their decline.'
          }
        ]
      }
    }
  ]
}
