export const apushColonialSocietyConflictsPart3Data = {
  topicSlug: 'apush-colonial-society-conflicts',
  sections: [
    {
      id: 'apushcol3-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Colonial Society & Conflicts

**Part 3 of 7 — Building Slavery in Law: Reading the Sources**

---

| Section |
|---------|
| 📖 Before the Laws: A Fluid Early Chesapeake |
| Source 1: Virginia, 1662 — Status Follows the Mother |
| Source 2: Virginia, 1667 — Baptism Does Not Free |
| 📌 Source 3: Virginia, 1705 — Slavery Defined by Origin |
| Sources 4 and 5: Two Voices Against the System |

> 🔑 **Key Concept:** Racial slavery in British North America was **built step by step by colonial lawmakers**, mostly between the 1660s and 1705. CED Topic 2.6 asks you to explain how laws made slavery **lifelong, hereditary and race-based**, and how enslaved people and some colonists resisted. Reading the laws themselves shows the reasoning lawmakers used and the loopholes they closed.
      `
    },
    {
      id: 'apushcol3-before',
      type: 'text' as const,
      content: `
## 📖 Before the Laws: A Fluid Early Chesapeake

In the first decades after 1619, the legal status of Africans in Virginia was **not yet fixed**. Some were held for life, some served terms like English servants, and some became free.

| Example | What it shows |
|---|---|
| **Anthony Johnson**, an African who arrived in 1621, became free and by the 1650s owned land on Virginia's Eastern Shore and claimed a servant of his own | Free Black landowners existed in the early Chesapeake |
| **John Casor** (1655): a Virginia court ruled that Casor, an African, belonged to Johnson for life | Courts were beginning to recognize lifelong servitude for Africans |
| **Elizabeth Key** (1656): the daughter of an enslaved African woman and an English father won her freedom in court, arguing that her father was free and that she was a baptized Christian | English law said a child's status followed the **father**, and Christian baptism seemed to argue for freedom |

Key's case shows the two "loopholes" in the law that Virginia's planters soon closed: **paternity** and **baptism**.
      `
    },
    {
      id: 'apushcol3-1662-1667',
      type: 'text' as const,
      content: `
## Source 1: Virginia, 1662 — Status Follows the Mother

> "WHEREAS some doubts have arrisen whether children got by any Englishman upon a negro woman should be slave or ffree, Be it therefore enacted and declared by this present grand assembly, that all children borne in this country shalbe held bond or free only according to the condition of the mother..."
>
> — Virginia General Assembly, "Negro womens children to serve according to the condition of the mother," December 1662 (original spelling, from Hening's *Statutes at Large*)

**Historical situation.** Cases like Elizabeth Key's created "doubts" about the status of children with English fathers and enslaved mothers. Tobacco planters were starting to rely on enslaved Africans as English servant migration slowed.

**Purpose.** Remove the doubt in the planters' favor. By making status follow the **mother**, the law (1) made every child of an enslaved woman enslaved, so slavery reproduced itself, and (2) freed white men who fathered children with enslaved women from any legal claim by those children. It **reversed English common law**, which traced status through the father.

**Reading closely.** The phrase "children got by any Englishman upon a negro woman" acknowledges, in the law's own words, sexual relations between English men and enslaved women, often coerced. The law then makes those children's enslavement certain.

---
      `
    },
    {
      id: 'apushcol3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Source Check: The 1662 and 1667 Laws** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The Virginia law of 1662 departed from English legal tradition in which way?',
            options: [
              'It traced a child\'s status through the mother rather than the father',
              'It let enslaved people sue their owners in county courts for freedom',
              'It gave the Crown rather than the assembly power over enslaved people',
              'It required all enslaved children to be baptized as Anglicans at birth'
            ],
            correctAnswer: 0,
            explanation: 'English common law generally traced a child\'s status through the father, and the 1662 law reversed that rule so that the children of enslaved women were enslaved. It closed rather than opened paths to freedom and was passed by Virginia\'s own assembly.'
          }
        ]
      }
    },
    {
      id: 'apushcol3-1662-1667-2',
      type: 'text' as const,
      content: `
## Source 2: Virginia, 1667 — Baptism Does Not Free

> "WHEREAS some doubts have risen whether children that are slaves by birth, and by the charity and piety of their owners made pertakers of the blessed sacrament of baptisme, should be vertue of their baptisme be made ffree; It is enacted and declared by this grand assembly, and the authority thereof, that the conferring of baptisme doth not alter the condition of the person as to his bondage or ffreedome..."
>
> — Virginia General Assembly, "An act declaring that baptisme of slaves doth not exempt them from bondage," September 1667 (original spelling)

**Purpose.** Many English people believed Christians should not hold fellow Christians as slaves. The law closed that door, and the act itself claims a pious motive: with the doubt removed, masters "may more carefully endeavor the propagation of christianity" by allowing baptism.

**Point of view.** The law presents itself as encouraging Christianity, but its effect was to protect slaveholders' property. Sourcing means noticing that gap between a law's stated purpose and its practical effect.

### The pattern so far

| Law | Loophole closed | Effect |
|---|---|---|
| 1662 | Freedom through an English father | Slavery becomes **hereditary** through the mother |
| 1667 | Freedom through Christian baptism | Slavery no longer depends on religion |
      `
    },
    {
      id: 'apushcol3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Source Check: The 1662 and 1667 Laws** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The "doubts" mentioned in the 1667 law most likely arose from which belief?',
            options: [
              'That enslaved Africans could not legally be taught to read',
              'That the Church of England required masters to pay wages',
              'That Parliament had banned slavery in the English colonies',
              'That Christians should never enslave other Christians'
            ],
            correctAnswer: 3,
            explanation: 'Many English people associated slavery with non-Christians, so baptism seemed to raise a claim to freedom, as Elizabeth Key argued in 1656. Parliament never banned colonial slavery, and the church did not require wages.'
          }
        ]
      }
    },
    {
      id: 'apushcol3-1705',
      type: 'text' as const,
      content: `
## 📌 Source 3: Virginia, 1705 — Slavery Defined by Origin

> "...all servants imported and brought into this country, by sea or land, who were not christians in their native country, (except Turks and Moors in amity with her majesty, and others that can make due proof of their being free in England, or any other christian country, before they were shipped, in order to transportation hither) shall be accounted and be slaves, and such be here bought and sold notwithstanding a conversion to christianity afterward."
>
> — Virginia General Assembly, "An act concerning Servants and Slaves," October 1705, section IV (spelling as printed in Hening's *Statutes at Large*)

**Historical situation.** By 1705 enslaved Africans had replaced indentured servants as Virginia's main labor force. The assembly gathered scattered earlier laws into one **comprehensive slave code** with dozens of sections.

**What the excerpt does.** It defines who may be enslaved by **origin**: people who were not Christians in their native country. Combined with the 1667 rule, conversion after arrival changes nothing. In practice this meant Africans and some Native Americans, while Europeans were protected.

**What the rest of the code did.** Other sections of the 1705 act separated "servants" (mostly European, with limited rights and set terms) from "slaves," set harsh punishments for enslaved people who resisted, and protected masters who killed an enslaved person while "correcting" them. The code turned slavery into a **racial caste** written into law.

### The full arc
| Stage | Approximate years | Legal status of Africans in Virginia |
|---|---|---|
| Fluid | 1619–1650s | Varied: some free, some term servants, some held for life |
| Hardening | 1660s–1690s | Laws make slavery hereditary (1662), immune to baptism (1667) and harshly policed |
| Codified | 1705 | Comprehensive code defines slavery by origin and race |
      `
    },
    {
      id: 'apushcol3-input',
      type: 'input-boxes' as const,
      content: `
**Source Recall** ✍️

1) In what year did Virginia rule that a child's status followed the condition of the mother?

2) Which Christian sacrament did Virginia's 1667 law declare does not free an enslaved person? (one word)

3) The 1688 Germantown protest against slavery came from members of which religious group? (one word, plural)

Use the exact historical term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['1662', 'baptism', 'Quakers'],
        hint1: 'Six years after Elizabeth Key won her freedom suit.',
        hint2: 'The ceremony that brings a person into the Christian church with water.',
        hint3: 'The Society of Friends, the faith of William Penn.',
        explanation: 'Virginia tied slavery to the mother in 1662 and declared in 1667 that baptism did not free enslaved people. The Germantown protest of 1688 was written by German and Dutch Quakers in Pennsylvania.'
      }
    },
    {
      id: 'apushcol3-voices',
      type: 'text' as const,
      content: `
## Source 4: The Germantown Quaker Protest (1688)

> "There is a saying, that we shall doe to all men like as we will be done ourselves; making no difference of what generation, descent or colour they are... Here is liberty of conscience, which is right and reasonable; here ought to be likewise liberty of the body, except of evil-doers, which is another case."
>
> — Francis Daniel Pastorius and three other Quakers of Germantown, Pennsylvania, protest to their monthly meeting, April 1688

**Situation and audience.** Four German and Dutch immigrants addressed their Quaker meeting, asking it to condemn slaveholding, which some Pennsylvania Quakers practiced.

**Argument.** They used the **Golden Rule** and the colony's own promise of **liberty of conscience**: if Pennsylvania protected freedom of religion, it should protect freedom of the body. They also warned that slaveholding gave Quakers a bad reputation in Europe and discouraged immigrants.

**Significance and limits.** It is one of the earliest written protests against slavery in the English colonies, but the meetings that received it **took no action**. Quakers as a body did not move decisively against slaveholding until the 1750s–1770s, led by figures such as John Woolman and Anthony Benezet. Use it as evidence that **opposition existed**, not that it was widespread.

---
      `
    },
    {
      id: 'apushcol3-voices-2',
      type: 'text' as const,
      content: `
## Source 5: Olaudah Equiano on the Middle Passage

> "The closeness of the place, and the heat of the climate, added to the number in the ship, which was so crowded that each had scarcely room to turn himself, almost suffocated us. This produced copious perspirations, so that the air soon became unfit for respiration, from a variety of loathsome smells, and brought on a sickness among the slaves, of which many died..."
>
> — Olaudah Equiano, *The Interesting Narrative of the Life of Olaudah Equiano, or Gustavus Vassa, the African* (London, 1789), describing a voyage of the 1750s

**Situation and purpose.** Equiano published his autobiography in **1789**, after buying his freedom, as the British campaign to **abolish the slave trade** was gaining strength. The book was a bestseller and a powerful abolitionist argument.

**Point of view and reliability.** Equiano writes as a formerly enslaved man and a committed abolitionist. Some records (a baptismal entry and a ship's muster) list his birthplace as South Carolina, so historians debate whether his account of Africa and the crossing is personal memory or drawn from others' testimony. Either way, its description of the Middle Passage matches ships' records and other accounts.

**Use on the exam.** Strong evidence of **conditions on slave ships** and of the abolitionist arguments of the late 1700s. If you use it for Period 2, note that it was written decades later for a political purpose.
      `
    },
    {
      id: 'apushcol3-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯

> "...all servants imported and brought into this country, by sea or land, who were not christians in their native country... shall be accounted and be slaves, and such be here bought and sold notwithstanding a conversion to christianity afterward."
>
> — Virginia, "An act concerning Servants and Slaves," 1705
      `,
      exercise: {
        questions: [
          {
            question: 'The excerpt most directly reflects which development in the Chesapeake during the late 1600s?',
            options: [
              'A shift from tobacco to wheat as the main crop grown on large Chesapeake plantations',
              'A shift from royal government back to rule by the Virginia Company of London',
              'A shift from European servants to enslaved Africans as the main workforce',
              'A shift from the Church of England to Quaker meetings as the colony\'s main faith'
            ],
            correctAnswer: 2,
            explanation: 'The 1705 code was written after enslaved Africans replaced English servants as Virginia\'s main workers, and it fixed their status in law. Tobacco remained the main crop, Virginia stayed a royal colony, and the Church of England stayed established.'
          },
          {
            question: 'Which earlier Virginia law is most similar in purpose to the phrase "notwithstanding a conversion to christianity afterward"?',
            options: [
              'The 1619 meeting of the first House of Burgesses at Jamestown',
              'The 1667 act declaring that baptism did not alter a person\'s bondage',
              'The 1618 headright rule granting land for each person transported',
              'The 1646 treaty confining the Powhatans to lands set aside for them'
            ],
            correctAnswer: 1,
            explanation: 'Both the 1667 act and this clause made sure that becoming Christian could not free an enslaved person. The other measures concern representation, land grants and Native relations rather than the legal status of enslaved people.'
          },
          {
            question: 'Compared with the 1705 Virginia code, the 1688 Germantown protest differs most in which way?',
            options: [
              'It argued that liberty of conscience implied liberty of the body',
              'It argued that enslaved people should be defined by their place of birth',
              'It argued that baptism should free enslaved people born in the colonies',
              'It argued that slavery was justified when masters taught Christianity'
            ],
            correctAnswer: 0,
            explanation: 'The Germantown Quakers applied the Golden Rule and Pennsylvania\'s liberty of conscience to argue against slavery, while Virginia\'s code defined and protected it. They did not argue for defining slavery by birthplace or for justifying it through religious instruction.'
          }
        ]
      }
    }
  ]
}
