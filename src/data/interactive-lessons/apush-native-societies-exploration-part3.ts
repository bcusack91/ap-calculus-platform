export const apushNativeSocietiesExplorationPart3Data = {
  topicSlug: 'apush-native-societies-exploration',
  sections: [
    {
      id: 'apushnat3-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Native Societies & European Exploration

**Part 3 of 7 — Conquest and the Spanish Colonial System**

---

| Section |
|---------|
| 📖 How a Few Hundred Spaniards Toppled Two Empires |
| Source Study: The Requerimiento (1513) |
| The Labor System: Encomienda, New Laws, Repartimiento |
| Silver, Sugar and Enslaved Africans |
| The Casta System and the Northern Frontier |

> 🔑 **Key Concept:** Key Concept 1.2 says Spanish colonization built an empire on **Native and African labor**, **precious metals** and **plantation agriculture**, and organized its mixed population into a carefully defined **racial hierarchy**. This part explains how each piece worked and how they fit together.
      `
    },
    {
      id: 'apushnat3-conquest',
      type: 'text' as const,
      content: `
## 📖 How a Few Hundred Spaniards Toppled Two Empires

Hernán Cortés landed on the Gulf coast of Mexico in 1519 with roughly 500 soldiers. By August 1521 the Mexica (Aztec) capital of Tenochtitlán had fallen. Francisco Pizarro captured the Inca ruler Atahualpa at Cajamarca in 1532 with fewer than 200 men. Older textbooks credited "guns and steel." Historians now explain the conquests with **several interacting causes**:

| Cause | Mexico (1519–1521) | Peru (1532–1530s) |
|---|---|---|
| **Native allies** | Tens of thousands of Tlaxcalans and other peoples who resented Mexica tribute joined Cortés | Factions hostile to Atahualpa cooperated with the Spanish at first |
| **Epidemic disease** | Smallpox struck Tenochtitlán in 1520, killing many residents, including the ruler Cuitláhuac | Smallpox spread ahead of the Spanish in the 1520s and killed the Inca ruler Huayna Capac |
| **Political division** | Subject peoples saw a chance to throw off Mexica rule | Huayna Capac's death set off a civil war between his sons Atahualpa and Huáscar |
| **Interpreters and intelligence** | Malintzin (La Malinche), a Nahua woman given to Cortés, translated and advised | Spanish exploited the succession crisis |
| **Military technology** | Steel swords and armor, horses, crossbows, some firearms and cannon | Same advantages, decisive in open battle |

### Reading the Table as Causation

- Technology mattered in battle, but a few hundred soldiers could not hold a city of perhaps 200,000 without **allies**.
- Disease was not a deliberate weapon in the 1520s; it was an **unintended consequence** of contact that weakened defenders at the decisive moment.
- The conquests were also **contingent**: they depended on specific timing (an epidemic during a siege, a civil war during an invasion).

> 🔑 **AP Connection:** If an MCQ asks for the factor that "most directly" explains the speed of the conquest of the Mexica, look for answers involving **Native allies** or **disease**. An answer that credits European technology alone is the classic trap.
      `
    },
    {
      id: 'apushnat3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: "Which of the following most directly helped Cortés's small force defeat the Mexica in 1521?",
            options: [
              'Alliances with Tlaxcalans and other peoples who resented Mexica rule',
              'A treaty in which the Mexica ruler handed his capital to the Spanish Crown',
              'Shipments of English muskets that outgunned every Mexica weapon',
              'Support from Inca armies that marched north to attack Tenochtitlán'
            ],
            correctAnswer: 0,
            explanation: 'Tens of thousands of Native allies, many of them peoples who paid tribute to the Mexica, supplied most of the fighting force. There was no peaceful handover, the Spanish did not use English arms, and the Inca were far to the south and unaware of events in Mexico.'
          },
          {
            question: 'The smallpox epidemic in Tenochtitlán in 1520 is best described as which kind of cause of the Spanish conquest?',
            options: [
              'A deliberate Spanish military strategy',
              'An unintended consequence of contact',
              'A long-term result of Inca expansion',
              'A direct product of the encomienda'
            ],
            correctAnswer: 1,
            explanation: 'The epidemic came from contact with Europeans who carried a disease to which Native people had no prior exposure; it was not a planned weapon. The encomienda and Inca expansion had nothing to do with its arrival in Mexico in 1520.'
          }
        ]
      }
    },
    {
      id: 'apushnat3-requerimiento',
      type: 'text' as const,
      content: `
## Source Study: The Requerimiento (1513)

The Spanish Crown ordered conquistadors to read a legal declaration, the **Requerimiento** ("requirement"), before making war on Native peoples. Written by the jurist Juan López de Palacios Rubios, it summarized Christian history, asserted that the Pope had granted the Americas to the monarchs of Castile, and demanded submission. Its closing threat reads, in a nineteenth-century English translation:

> "But, if you do not do this, and maliciously make delay in it, I certify to you that, with the help of God, we shall powerfully enter into your country, and shall make war against you in all ways and manners that we can, and shall subject you to the yoke and obedience of the Church and of their Highnesses."
>
> — The Requerimiento, 1513 (English translation by Arthur Helps, *The Spanish Conquest in America*, 1855)

### HIPP Walkthrough

| Element | Analysis |
|---|---|
| **Historical context** | Written as the Spanish conquest of the Caribbean expanded and critics such as the Dominican friar Antonio de Montesinos (1511) had challenged the treatment of Native people. Crown lawyers wanted a legal basis for war. |
| **Intended audience** | Formally, Native peoples. In practice, Spanish officials and the Crown, because it was read in Spanish, sometimes from ships or to empty villages. |
| **Purpose** | To make conquest legally "just" under Spanish law: if Native people refused, the war and any enslavement could be blamed on them. |
| **Point of view** | Royal and Catholic: the author assumed papal authority to grant land and the duty to spread Christianity. |

### What the Source Shows (and Does Not)

- It shows how Spanish authorities **justified** conquest through religion and law. It is strong evidence for the "God" motive working together with the "gold" motive.
- It is **not** good evidence of how Native peoples understood the encounter. Most listeners could not understand the language it was read in.

> 🔑 **AP Connection:** A strong sourcing sentence explains how the purpose affects the document's use: "Because the Requerimiento was designed to make war legal under Spanish law, it reveals Spanish justifications more than the actual conduct of conquest."
      `
    },
    {
      id: 'apushnat3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Source Practice** 🎯

> "...we shall powerfully enter into your country, and shall make war against you in all ways and manners that we can, and shall subject you to the yoke and obedience of the Church and of their Highnesses."
>
> — The Requerimiento, 1513 (English translation by Arthur Helps, 1855)
      `,
      exercise: {
        questions: [
          {
            question: 'The excerpt most directly reflects which of the following?',
            options: [
              'Spanish efforts to make conquest legal by joining it to a religious mission',
              'Spanish efforts to win Native trading partners through gifts and alliances',
              'Spanish efforts to limit the power of the Pope over the American colonies',
              'Spanish efforts to recruit Native farmers as paid plantation workers'
            ],
            correctAnswer: 0,
            explanation: 'The document threatens war in the name of "the Church and of their Highnesses," tying conquest to Christian conversion and royal authority. It assumes rather than limits papal authority, and it threatens rather than offers trade or wages.'
          },
          {
            question: 'A historian would most likely use this excerpt as evidence of which of the following?',
            options: [
              'How Native peoples responded when the Spanish first arrived',
              'How the Spanish Crown justified wars against Native peoples',
              'How French missionaries converted Native peoples in Canada',
              'How Native rulers negotiated treaties with Spanish officials'
            ],
            correctAnswer: 1,
            explanation: 'The Requerimiento is a royal legal text, so it shows Spanish justifications for war. It records nothing of Native responses or negotiations, and it has nothing to do with New France.'
          }
        ]
      }
    },
    {
      id: 'apushnat3-labor',
      type: 'text' as const,
      content: `
## The Labor System: Encomienda, New Laws, Repartimiento

Spanish colonists wanted wealth; wealth required labor; and the Crown wanted Native people both as Christian subjects and as taxpayers. The labor system changed as those goals collided.

| Stage | Dates | How It Worked | Problem It Created |
|---|---|---|---|
| **Encomienda** | Hispaniola from the 1490s–1500s; spread to Mexico and Peru after conquest | The Crown "entrusted" a group of Native people to a Spanish colonist (encomendero), who could demand their labor and tribute in return for protection and Christian instruction | Brutal overwork; collapse of Caribbean populations; encomenderos became a powerful, hereditary class the Crown could not control |
| **Laws of Burgos** | 1512 | First royal code regulating the treatment of Native laborers | Widely ignored |
| **New Laws** | 1542 | Banned the enslavement of Native people, barred new encomiendas, and ordered existing grants to end at the holder's death | Colonists revolted in Peru; the Crown repealed the inheritance ban in 1545, so encomiendas faded slowly rather than ending at once |
| **Repartimiento** (and the Andean **mita**) | Mid-1500s onward | Native communities supplied a quota of workers in rotation for mines, farms and public works, nominally for wages | Still coerced; the mita sent thousands of Andean workers to the silver mines of Potosí |

### Why the Crown Changed the System

Two motives worked together. Reformers such as Bartolomé de Las Casas argued on **moral and religious** grounds that the encomienda was destroying the people Spain was supposed to convert. The Crown also had a **political** motive: encomenderos were becoming a New World aristocracy. Replacing their private grants with a labor draft run by royal officials moved control back to the Crown.

> ⚠️ **Common error:** The New Laws did not free Native labor. They shifted coercion from private encomenderos to a state-managed draft.
      `
    },
    {
      id: 'apushnat3-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What Spanish labor system granted a colonist the labor and tribute of a group of Native people in return for protection and Christian instruction?

2) In what year did the New Laws ban the enslavement of Native people and bar new encomiendas?

3) Name the rotating Andean labor draft that sent workers to the silver mines of Potosí.

Use the standard term or year.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['encomienda', '1542', 'mita'],
        hint1: 'From the Spanish verb meaning "to entrust."',
        hint2: 'The same year Las Casas presented his Short Account to the Crown.',
        hint3: 'A four-letter Quechua word; the Spanish adapted an Inca institution.',
        explanation: 'The encomienda entrusted Native people to Spanish colonists. The New Laws of 1542 banned Native enslavement and new encomiendas. The mita, adapted from an Inca labor system, supplied rotating workers to Potosí.'
      }
    },
    {
      id: 'apushnat3-economy',
      type: 'text' as const,
      content: `
## Silver, Sugar and Enslaved Africans

### Silver

- **Potosí** (in present-day Bolivia), discovered in 1545, and **Zacatecas** in Mexico (1546) became the richest silver mines in the world.
- Spanish American silver flowed to Spain, paid for Spanish wars in Europe, and fueled inflation across Europe.
- After 1565, Manila galleons carried silver across the Pacific to the Philippines, where it bought Chinese silk and porcelain. American silver helped make the first truly global trade network.

### Sugar and the Turn to African Labor

- Sugar was grown on Atlantic islands by Portuguese and Spanish planters before 1492, using enslaved Africans. Columbus carried sugarcane to Hispaniola on his second voyage (1493).
- As Native populations in the Caribbean collapsed, planters turned to imported African labor. Enslaved Africans were in Hispaniola by the early 1500s, and in 1518 the Crown began licensing the direct shipment of Africans to the Americas.
- The CED stresses that European traders **partnered with some West African groups who practiced slavery** to obtain captives. Do not describe the trade as Europeans simply raiding the African coast.
- Portuguese Brazil became the largest sugar producer and the largest destination of enslaved Africans in the 1500s and 1600s.

| Labor Source | Where Most Used (1500s) | Main Products |
|---|---|---|
| Native labor (encomienda, repartimiento, mita) | Mexico, Peru, Caribbean early on | Silver, tribute crops, construction |
| Enslaved African labor | Caribbean, Brazil, coastal plantations | Sugar; later mining as well |
      `
    },
    {
      id: 'apushnat3-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Application** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following best explains why Spanish colonists in the Caribbean increasingly turned to enslaved African labor in the early 1500s?',
            options: [
              'Native populations collapsed from disease and overwork under the encomienda',
              'The New Laws had already freed all Native workers from colonial demands',
              'African rulers had demanded that Spain buy captives as the price of peace',
              'English competitors had seized the Caribbean islands with Native laborers'
            ],
            correctAnswer: 0,
            explanation: 'The demographic collapse of Caribbean Native peoples left planters short of workers, and they turned to the Atlantic slave trade. The New Laws came later (1542) and did not free Native labor, and English colonization of the Caribbean began only in the 1600s.'
          }
        ]
      }
    },
    {
      id: 'apushnat3-economy-2',
      type: 'text' as const,
      content: `
## The Casta System and the Northern Frontier

### A Hierarchy Defined by Ancestry

Spanish law and custom ranked people by ancestry. The CED calls it a caste system "that incorporated, and carefully defined the status of," Europeans, Africans and Native Americans.

| Category | Meaning | Typical Status |
|---|---|---|
| **Peninsulares** | Born in Spain | Highest offices in church and government |
| **Criollos** | Spanish ancestry, born in the Americas | Wealthy landowners, but often barred from top posts |
| **Mestizos** | Mixed Spanish and Native ancestry | Artisans, small farmers, laborers |
| **Mulattos and others** | Mixed Spanish and African ancestry, and many other named mixtures | Lower status; some free, some enslaved |
| **Indios** | Native peoples | Owed tribute and labor; legally the Crown's protected subjects |
| **Enslaved Africans** | African ancestry | Lowest legal status |

The large number of named categories reflects how much **intermarriage** there was in Spanish America. Few Spanish women migrated in the 1500s, which helps explain the large mestizo population. Compare this with English colonies in Period 2, where families migrated together and intermarriage was rare.

### The Northern Frontier

Spain's reach into what is now the United States came late and stayed thin:

- **St. Augustine, Florida (1565):** founded by Pedro Menéndez de Avilés to guard the treasure fleets' route and push out French Protestants.
- **Coronado (1540–1542):** searched the Southwest and southern Plains for the rumored golden cities of Cíbola and found none.
- **Juan de Oñate (1598):** led colonists into New Mexico. After fighting at Acoma Pueblo in 1599, he ordered harsh punishments, including cutting off one foot of men over 25 and sentencing many survivors to servitude.

These frontier missions and garrisons were costly and lightly settled, which is why Pueblo resentment of forced labor and religious suppression would explode in the **Pueblo Revolt of 1680** (a Period 2 event).
      `
    },
    {
      id: 'apushnat3-applied-2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Application** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The casta system in Spanish America is best understood as evidence of which development?',
            options: [
              'The near absence of contact among Europeans, Africans and Native peoples',
              'Widespread mixing of peoples, ranked by ancestry in a legal hierarchy',
              'A policy of moving all Native peoples to separate reserved territories',
              'The equal legal standing granted to all baptized subjects of the Crown'
            ],
            correctAnswer: 1,
            explanation: 'The many named categories existed because Europeans, Africans and Native peoples mixed extensively, and Spanish authorities ranked the results by ancestry. The system was built on inequality, not equal standing, and it presumed contact rather than separation.'
          },
          {
            question: 'The founding of St. Augustine in 1565 most directly reflected which Spanish goal?',
            options: [
              'Opening new silver mines in the Appalachian Mountains',
              'Protecting treasure fleets and driving out French rivals',
              'Settling large numbers of Spanish families on farmland',
              'Establishing a trading post for the northern fur trade'
            ],
            correctAnswer: 1,
            explanation: 'St. Augustine guarded the sea route used by treasure fleets returning to Spain and was founded after Menéndez destroyed a nearby French Huguenot settlement. Spanish Florida had no silver mines and attracted few farming families, and the fur trade was a French and Dutch pursuit.'
          }
        ]
      }
    }
  ]
}
