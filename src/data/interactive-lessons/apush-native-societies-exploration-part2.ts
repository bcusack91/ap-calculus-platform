export const apushNativeSocietiesExplorationPart2Data = {
  topicSlug: 'apush-native-societies-exploration',
  sections: [
    {
      id: 'apushnat2-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Native Societies & European Exploration

**Part 2 of 7 — Environment, Maize and Native Societies**

---

| Section |
|---------|
| 📖 The CED Logic: Environment Shapes Economy, Economy Shapes Society |
| The Spread of Maize North from Mexico |
| Five Regional Patterns Explained |
| Land, Labor and Gender: Native and European Assumptions Compared |
| Comparison Skill: Similarity, Difference and the Reason Why |

> 🔑 **Key Concept:** Part 1 surveyed **who** lived in North America before 1492. This part explains **why** those societies looked so different. The CED (Key Concept 1.1) frames Native diversity as a chain: the natural environment shaped how people got food, the food system shaped whether they settled in one place, and settlement shaped how large and how unequal their societies became.
      `
    },
    {
      id: 'apushnat2-chain',
      type: 'text' as const,
      content: `
## 📖 The CED Logic: A Four-Link Chain

APUSH questions about pre-contact societies almost always test the same chain of reasoning. Learn it as four links:

| Link | Question to Ask | Example (Ancestral Puebloans, Southwest) |
|---|---|---|
| **1. Environment** | What resources did the land and climate offer? | Dry plateau, little rain, rivers and seasonal runoff |
| **2. Economy** | How did people get food from that environment? | Maize, beans and squash grown with irrigation and water-catching techniques |
| **3. Settlement** | Did the food system let people stay put? | Yes: permanent multistory adobe and stone villages (pueblos) |
| **4. Society** | What did settlement make possible? | Larger populations, specialized crafts, trade networks, religious centers such as the great houses of Chaco Canyon (about 850–1150 CE) |

The chain runs in both directions on the exam. A question may give you a society's food system and ask what kind of settlement followed, or describe a settlement and ask which environment supported it.

### The Spread of Maize

Maize was domesticated in southern Mexico roughly 9,000 years ago from a wild grass called teosinte. Over thousands of years it spread north:

| Region | Approximate arrival / importance | Effect |
|---|---|---|
| American Southwest | By about 4,000 years ago | Irrigation farming, permanent villages, social diversification |
| Mississippi River Valley | A staple by about 800–1000 CE | Supported large towns and chiefdoms such as Cahokia |
| Northeast and Atlantic seaboard | Widespread by about 1000–1300 CE | Mixed farming and hunting; permanent or semi-permanent villages |

The CED wording is worth knowing almost word for word: the spread of maize cultivation northward from present-day Mexico "supported economic development, settlement, advanced irrigation, and social diversification." Notice what that sentence does. It names one **cause** (maize) and four **effects**. That is causation, the most heavily tested skill in Period 1.

> 🔑 **AP Connection:** "Social diversification" means societies became more internally varied: some people specialized as priests, traders or artisans, and some families or lineages gained more status than others. A society that must move constantly to find food rarely develops these divisions, because it cannot store large surpluses.
      `
    },
    {
      id: 'apushnat2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following best explains why the spread of maize cultivation into the American Southwest led to the growth of permanent villages?',
            options: [
              'Stored maize harvests freed families from following game and wild plants each season',
              'Maize grew only along the Pacific coast, so farming families gathered in a few coastal towns',
              'Maize required horses for plowing, so villages formed around the herds that Spanish traders sold',
              'Maize replaced trade with Mexico, so villages formed to defend fields from rival long-distance merchants'
            ],
            correctAnswer: 0,
            explanation: 'A storable surplus is what lets a population stay in one place year-round. Horses arrived only after Spanish colonization, and maize spread through trade contact with Mexico rather than replacing it.'
          },
          {
            question: 'The phrase "social diversification" in the CED most nearly refers to which development?',
            options: [
              'The adoption of European crops by Native farmers',
              'The rise of specialized roles and status ranks',
              'The movement of farming peoples onto the Great Plains',
              'The decline of trade between distant Native societies'
            ],
            correctAnswer: 1,
            explanation: 'Settled farming produced surpluses that allowed some people to work as priests, traders or artisans and allowed some lineages to gain status. European crops arrived only after 1492, and long-distance trade generally grew rather than declined.'
          }
        ]
      }
    },
    {
      id: 'apushnat2-regions',
      type: 'text' as const,
      content: `
## Five Regional Patterns Explained

The CED groups North American societies into regional patterns. For each one, learn the **environmental reason** behind the way of life, because that reason is what the exam asks you to explain.

| Region | Environment | Economy | Settlement and Society | Example Peoples |
|---|---|---|---|---|
| **Southwest** | Arid; river valleys | Irrigated maize, beans, squash | Permanent pueblos; Hohokam built hundreds of miles of canals in the Salt and Gila valleys | Ancestral Puebloans, Hohokam, later Pueblo peoples |
| **Great Basin and western Great Plains** | Dry; scarce plant foods; bison herds on the Plains | Hunting and gathering; bison hunting on foot (dogs pulled travois before horses) | Largely **mobile** small bands that followed seasonal resources | Shoshone, Paiute (Basin); ancestors of later Plains nations |
| **Northwest coast and California** | Rich in salmon, shellfish, acorns, cedar | Fishing, hunting, gathering; little or no farming | **Settled** villages without agriculture; ranked societies; potlatch gift-giving | Chinook, Tlingit, Kwakwaka'wakw; Chumash and Pomo in California |
| **Mississippi River Valley** | Fertile floodplain | Intensive maize farming plus hunting and fishing | Large towns, earthen mounds, chiefdoms; Cahokia at its height about 1050–1200 CE | Mississippian societies |
| **Northeast and Atlantic seaboard** | Forests, rivers, coasts | **Mixed** agriculture (Three Sisters) and hunting and gathering | Permanent or seasonal villages; confederacies | Haudenosaunee (Iroquois), Algonquian-speaking peoples, Powhatan |
      `
    },
    {
      id: 'apushnat2-regions-2',
      type: 'text' as const,
      content: `
### Two Patterns That Break the Stereotype

1. **Settled without farming.** Northwest coast and California peoples show that agriculture is not the only route to permanent villages. Salmon runs and acorn harvests (leached of bitter tannins and stored) gave them a reliable, storable food supply. Their societies developed hereditary rank, elaborate art, and the potlatch, a ceremonial distribution of goods that displayed and confirmed a family's status.

2. **Mobile because of scarcity, not "backwardness."** The CED says societies in the Great Basin and the western Great Plains answered a shortage of natural resources by developing mobile lifestyles. Mobility was a rational adaptation: in a dry landscape, staying in one place meant exhausting the food within walking distance.

### The Mississippian Example in Detail

Cahokia, near present-day St. Louis, is the largest pre-Columbian settlement north of Mexico. At its height (about 1050–1200 CE) it held perhaps 10,000–20,000 people. Its central earthwork, **Monks Mound**, covers roughly 14 acres at its base. Maize surpluses supported a ruling elite, craft specialists, and long-distance trade in copper, shell and stone. Cahokia declined and was largely abandoned by about 1350, but Mississippian chiefdoms still existed in the Southeast when Hernando de Soto's expedition marched through in 1539–1543.

> 🔑 **AP Connection:** On a multiple-choice question, the right answer about a region almost always links a **resource** to a **way of life**. Wrong answers usually attach the right way of life to the wrong environment (for example, "settled farming villages in the Great Basin").
      `
    },
    {
      id: 'apushnat2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Environment to the Way of Life** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Scarce plant foods and little water in the Great Basin encouraged ___',
            options: ['mobile hunting and gathering', 'irrigated maize farming', 'large mound-building towns', 'salmon-fishing villages']
          },
          {
            label: 'Abundant salmon and cedar on the Northwest coast supported ___',
            options: ['salmon-fishing villages', 'mobile hunting and gathering', 'irrigated maize farming', 'large mound-building towns']
          },
          {
            label: 'Fertile floodplain soil in the Mississippi River Valley supported ___',
            options: ['irrigated maize farming', 'salmon-fishing villages', 'large mound-building towns', 'mobile hunting and gathering']
          }
        ],
        correctAnswers: ['mobile hunting and gathering', 'salmon-fishing villages', 'large mound-building towns'],
        hint1: 'In a dry land with few resources, staying put means running out of food nearby.',
        hint2: 'The ocean and rivers supplied a storable food source without farming.',
        hint3: 'Think of Cahokia and Monks Mound.',
        explanation: 'Great Basin peoples moved with the seasons because resources were scarce. Northwest coast peoples built permanent villages on salmon and cedar without farming. Mississippian societies used floodplain maize surpluses to build mound towns such as Cahokia. Irrigated maize farming belongs to the Southwest.'
      }
    },
    {
      id: 'apushnat2-gender-land',
      type: 'text' as const,
      content: `
## Land, Labor and Gender: Native and European Assumptions Compared

Contact after 1492 was shaped by two different sets of assumptions about land and work. Many Period 2 conflicts grow directly out of this contrast.

| Question | Many Eastern Woodlands Societies | Most Western Europeans in 1500 |
|---|---|---|
| **Who owns land?** | Communities held rights to use land (to farm, hunt, fish); land itself was not usually bought and sold outright | Land was property that individuals, lords or the Crown could own, sell, inherit and fence |
| **Who farms?** | Women typically farmed and controlled the harvest; men hunted, fished, traded and made war | Men did most field labor; women's work centered on the household |
| **How is descent traced?** | Often **matrilineal** (through the mother), as among the Haudenosaunee, where clan mothers helped choose leaders | Usually **patrilineal** (through the father) |
| **What makes land "used"?** | Seasonal farming, hunting grounds and fallow fields all counted as use | Continuous cultivation, fences and permanent buildings |

### Why This Contrast Matters for Causation

- English colonists later argued that land not fenced and continuously farmed was "unimproved" and therefore open for taking. That argument depended on European assumptions, not on how Native people actually used the land.
- Europeans who saw Native men hunting while women farmed often described the men as idle. AP readers reward students who recognize this as a **point of view** shaped by European gender norms.
- When Native nations "sold" land in early treaties, they often understood the deal as granting shared use rights, while colonists understood it as a permanent transfer. Repeated misunderstandings of this kind fed later wars.

> ⚠️ **Avoid the overgeneralization:** Not every Native society was matrilineal, and not every society held land in common in the same way. Mississippian chiefdoms had powerful hereditary elites; Northwest coast societies had ranked lineages and held captives as slaves. The AP exam rewards **specific** examples, not a single "Native American" model.
      `
    },
    {
      id: 'apushnat2-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) What crop, domesticated in Mexico, spread north and supported settlement and irrigation in the Southwest?

2) What term describes tracing family descent through the mother, as among the Haudenosaunee?

3) Name the ceremonial gift-giving feast that displayed status among Northwest coast peoples.

Use the standard historical term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['maize', 'matrilineal', 'potlatch'],
        hint1: 'Also called corn; one of the Three Sisters.',
        hint2: 'Matri- means mother; the word ends in -lineal.',
        hint3: 'Starts with P; hosts gave away goods to confirm rank.',
        explanation: 'Maize cultivation spread north from Mexico and supported settlement and irrigation. Haudenosaunee clans were matrilineal, and clan mothers helped choose leaders. The potlatch was a Northwest coast ceremony in which hosts distributed goods to display and confirm status.'
      }
    },
    {
      id: 'apushnat2-comparison',
      type: 'text' as const,
      content: `
## Comparison Skill: Similarity, Difference and the Reason Why

The CED comparison skill has three levels. Most students stop at the first.

| Level | What It Sounds Like | Credit? |
|---|---|---|
| **Describe** | "Pueblo peoples farmed; Great Basin peoples did not." | Rarely enough on its own |
| **Explain a similarity or difference** | "Both Pueblo and Northwest coast peoples lived in permanent villages." | Partial |
| **Explain the reason** | "Both lived in permanent villages because each had a storable food source: irrigated maize in the Pueblo case, salmon and acorns on the Northwest coast." | Full analytical credit |

### Worked Example

**Prompt:** Compare the ways of life of the Haudenosaunee and the Shoshone before 1492.

1. **Identify the axis of comparison.** Settlement and economy.
2. **State the difference.** The Haudenosaunee lived in permanent longhouse villages; the Shoshone lived in mobile family bands.
3. **Explain the reason.** Haudenosaunee women raised maize, beans and squash in a well-watered forest environment, which produced a storable surplus. The Great Basin offered too little water and plant food to support farming, so the Shoshone followed a seasonal round of gathering pine nuts, seeds and roots and hunting small game.
4. **Add a similarity for complexity.** Both societies were organized around kinship and both adapted skillfully to their environments; neither was "simpler" in a moral sense.

> 🔑 **AP Connection:** Under the 2027 exam format, every SAQ is sourced. SAQ 1 uses a secondary source, often a historian's argument about a period. If a historian claims that "environment, not culture, explains Native diversity," you can support the claim with the regional chain above or challenge it by pointing to culturally different societies in similar environments.
      `
    },
    {
      id: 'apushnat2-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Secondary Source** 🎯

> "Long before Europeans arrived, the peoples of North America had developed ways of life fitted to remarkably different landscapes. In the arid Southwest, farmers channeled scarce water to fields of maize and built towns of stone and adobe. On the northern Pacific coast, where rivers ran thick with salmon, people built large plank houses and ranked societies without planting a single field. In the Great Basin, small bands moved from one food source to the next as the seasons changed."
>
> — Passage written for this lesson in the style of a secondary source
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following claims is most directly supported by the passage?',
            options: [
              'Native societies adapted their economies and settlements to local environments',
              'Native societies all relied on maize farming to support large populations',
              'Native societies on the Pacific coast traded salmon for maize grown in the Southwest',
              'Native societies became more alike as trade spread maize across the continent'
            ],
            correctAnswer: 0,
            explanation: 'Each example in the passage pairs a landscape with a matching way of life, which is the adaptation argument. The passage explicitly describes a coastal society with no fields, so the claims that all societies farmed or became alike contradict it, and it mentions no salmon-for-maize trade.'
          },
          {
            question: 'Which piece of evidence would best support the passage\'s description of the Pacific coast?',
            options: [
              'Spanish missions later introduced wheat to California',
              'Chinook villages relied on salmon runs and stored fish',
              'Cahokia traded copper and shell across the Mississippi Valley',
              'Pueblo farmers used canals to water their maize fields'
            ],
            correctAnswer: 1,
            explanation: 'Chinook reliance on stored salmon shows a settled coastal society built without farming, exactly as the passage describes. Cahokia and the Pueblo canals are accurate but describe other regions, and Spanish missions came after contact.'
          }
        ]
      }
    }
  ]
}
