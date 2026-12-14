export const apushNativeSocietiesExplorationPart6Data = {
  topicSlug: 'apush-native-societies-exploration',
  sections: [
    {
      id: 'apushnat6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Native Societies & European Exploration

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for early-contact-era documents |
| Document bank: Columbus journal, Las Casas, Sepúlveda, Florentine Codex, John White Roanoke |
| AP SAQ structure for 1491–1607 prompts |
| Common AP traps to avoid |

> 🔑 Key idea: AP graders expect students to source pre-1607 documents like any other historical source. Apply HIPP carefully — every European explorer's account is filtered through European priorities, religious assumptions, and economic interests. Indigenous voices survive but are often filtered through Spanish missionary intermediaries.
      `
    },
    {
      id: 'apushnat6-content',
      type: 'text' as const,
      content: `
## HIPP for First-Contact-Era Documents

| Letter | Question | First-Contact Application |
|---|---|---|
| **H**istorical context | What was happening when this was produced? | Pre/post 1492 contact? Pre/post Cortés 1521? Pre/post the New Laws of 1542? |
| **I**ntended audience | Who was this for? | The Spanish Crown? Catholic clergy? Other colonists? Indigenous converts? |
| **P**urpose | What was the author trying to do? | Justify conquest? Defend Indigenous rights? Recruit settlers? Convert souls? |
| **P**oint of view | What position is the author writing from? | Royal-funded explorer? Dominican friar? Conquistador? Indigenous noble dictating to a friar? |

## Document Bank

> **1. Christopher Columbus, Journal of the First Voyage (entry for October 11–12, 1492; English translation by Clements R. Markham, 1893)**
> "They neither carry nor know anything of arms, for I showed them swords, and they took them by the blade and cut themselves through ignorance... They should be good servants and intelligent, for I observed that they quickly took in what was said to them, and I believe that they would easily be made Christians."

- **HIPP:** Written at the moment of first contact in the Bahamas, and surviving only in an abstract later made by Bartolomé de Las Casas, so some wording is his; intended audience is Ferdinand and Isabella who funded the voyage; purpose is to justify continued royal investment and to frame the Taíno as easily Christianized AND easily exploited; POV is a Genoese mariner in Spanish royal service who needs to demonstrate the voyage's commercial promise.
      `
    },
    {
      id: 'apushnat6-content-2',
      type: 'text' as const,
      content: `
> **2. Bartolomé de Las Casas, *A Short Account of the Destruction of the Indies* (written 1542, printed 1552; English translation by Francis A. MacNutt, 1909)**
> "The reason why the Christians have killed and destroyed such infinite numbers of souls, is solely because they have made gold their ultimate aim, seeking to load themselves with riches in the shortest time..."

- **HIPP:** Polemical report written by a former encomendero turned Dominican friar after about four decades in the Caribbean and Mexico; intended audience is Charles V and the Spanish royal court; purpose is to influence the Crown to enact protections for Indigenous peoples (the New Laws of 1542); POV is reformist Catholic clergy attacking the encomienda system.

> **3. Summary of Juan Ginés de Sepúlveda, *Democrates Alter* (about 1544–1547)**
> Sepúlveda argues that the Native peoples of the Americas are slaves by nature, and that such peoples are bound to obey and serve nations with more civilized customs. If they refuse, he holds, it is just to compel them by war.

- **HIPP:** Theological treatise written by a Spanish humanist scholar; intended audience is the Council of the Indies and Spanish elite; purpose is to defend the encomienda and Spanish sovereignty against Las Casas's critique; POV is conservative Aristotelian scholar applying the doctrine of "natural slavery" to Indigenous peoples.
      `
    },
    {
      id: 'apushnat6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which description of the historical situation is most essential for sourcing Bartolomé de Las Casas's *A Short Account of the Destruction of the Indies* (1542)?",
            options: [
              "A friar with decades in the Indies wrote to persuade Charles V to curb the encomienda",
              "A conquistador wrote to defend the encomienda as needed for converting Native peoples",
              "An English Protestant wrote to attack Spanish Catholicism and win support for Elizabeth I",
              "A royal official wrote to report silver revenues from Potosí to the Council of the Indies"
            ],
            correctAnswer: 0,
            explanation: 'Las Casas, a former encomendero turned Dominican friar, had spent about four decades in the Caribbean and Mexico and wrote to push Charles V toward the reforms of the New Laws. He attacked the encomienda rather than defending it, and he was a Spanish Catholic cleric, not an English Protestant or a treasury official.'
          }
        ]
      }
    },
    {
      id: 'apushnat6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing Columbus's October 1492 journal entries were written days after first contact, before any Spanish settlement existed, is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Sepúlveda was a conservative Aristotelian scholar applying 'natural slavery' doctrine to Indigenous peoples is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Las Casas wrote his 1542 treatise specifically to influence Charles V to enact the New Laws is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'point of view', 'purpose'],
        hint1: 'Days after first contact identifies the moment — that is context.',
        hint2: 'Aristotelian scholar applying "natural slavery" doctrine identifies the position — that is POV.',
        hint3: 'Writing specifically to influence the Crown to enact a particular law identifies what the author was trying to accomplish — that is purpose.',
        explanation: 'Each HIPP element does different work: timing situates the document (context); intellectual position reveals POV; specific desired outcome reveals purpose.'
      }
    },
    {
      id: 'apushnat6-content-3',
      type: 'text' as const,
      content: `
> **4. Summary of the Florentine Codex, Book 12 (compiled by Bernardino de Sahagún with Nahua informants, 1545–90)**
> The Nahua narrators describe the suffering the Spaniards brought on their city. Before the final siege, they say, a great epidemic broke out: sores covered people's bodies, many could not walk or even turn over in bed, and very many died of the disease or of hunger because no one was left to care for them.

- **HIPP:** Indigenous account of the conquest of Tenochtitlán dictated by elderly Nahua survivors to a Franciscan friar in Nahuatl; intended audience is future generations and the Catholic Church; purpose is to preserve Nahua memory of the conquest from the conquered's perspective; POV is Indigenous noble survivors mediated through a sympathetic Franciscan transcriber.

> **5. John White, account of his 1590 return voyage to Roanoke (sent to Richard Hakluyt in 1593), adapted**
> "...we found the houses taken down, and the place very strongly enclosed with a high palisado of great trees... and one of the chief trees or posts at the right side of the entrance had the bark taken off, and five foot from the ground in fair capital letters was graven CROATOAN without any cross or sign of distress."

- **HIPP:** Written by the governor of the 1587 Roanoke colony, who had sailed to England for supplies and could not return until 1590 because of the war with Spain (the Armada year was 1588); intended audience is the promoter Richard Hakluyt and English readers of his travel collections; purpose is to record the colony's disappearance while holding out hope that the colonists had moved to Croatoan Island; POV is a colonial leader whose own daughter and granddaughter, Virginia Dare, were among the missing.
      `
    },
    {
      id: 'apushnat6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best identifies the point of view of the Florentine Codex (Book 12) on the conquest of Tenochtitlán?',
            options: [
              'Nahua elders whose accounts a Franciscan friar recorded in Nahuatl',
              'Hernán Cortés reporting his own victories directly to Charles V',
              'An English Protestant writer collecting stories of Spanish cruelty',
              'A Spanish soldier recalling the march to Tenochtitlán in old age'
            ],
            correctAnswer: 0,
            explanation: 'Book 12 preserves Nahua memories of the conquest, recorded in Nahuatl under the direction of the Franciscan Bernardino de Sahagún, so it is an Indigenous perspective mediated by a Catholic compiler. Cortés\'s letters and Bernal Díaz\'s memoir are separate Spanish sources.'
          }
        ]
      }
    },
    {
      id: 'apushnat6-content-4',
      type: 'text' as const,
      content: `
## AP SAQ Structure

From May 2027 all three SAQs are required and all three are sourced: SAQ 1 uses a secondary text, SAQ 2 a primary text, and SAQ 3 a primary or secondary non-text source (an image, map or chart), each from a different period. A Period 1 SAQ built on one of these documents typically asks:

- **A. Identify** one specific Native society OR European colonial venture
- **B. Explain** how that society/venture produced a particular outcome (demographic, economic, cultural)
- **C. Compare** to a different society/venture OR explain a contrasting interpretation

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating "Native Americans" as a single homogeneous group | The AP exam rewards naming specific societies (Pueblo, Mississippian, Iroquois, etc.) |
| Crediting Columbus with "discovering" America | Indigenous societies had inhabited the Americas for at least 15,000 years |
| Ignoring the Columbian Exchange's biological dimension | Disease killed up to 90% of Indigenous populations — central to all 1500s history |
| Treating Spanish, French, and English colonization as identical | Each had distinct labor systems, settlement patterns, and Indigenous relationships |
| Quoting documents without HIPP | The complexity point requires sourcing |

> 🔑 Key takeaway: Treat every first-contact document as evidence about its specific moment AND about the perspective of its specific author. Columbus's 1492 journal tells you what one Genoese mariner saw and wanted his royal patrons to believe — not "what the New World was like."
      `
    },
    {
      id: 'apushnat6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — match the document to its author**`,
      exercise: {
        questions: [
          {
            question: 'The Genoese mariner whose 1492 journal entries about the Taíno mixed admiration with plans for exploitation.',
            answer: 'Christopher Columbus',
            acceptableAnswers: ['Christopher Columbus', 'Columbus', 'Cristoforo Colombo', 'Cristobal Colon'],
            hint: 'Sailed under Spanish royal sponsorship.'
          },
          {
            question: 'The Dominican friar whose 1542 polemic helped pass the New Laws restricting the encomienda system.',
            answer: 'Bartolomé de Las Casas',
            acceptableAnswers: ['Bartolomé de Las Casas', 'Bartolome de Las Casas', 'Las Casas', 'de Las Casas'],
            hint: 'A former encomendero who became a Dominican friar and spent decades defending Indigenous peoples.'
          },
          {
            question: 'The Franciscan friar who compiled the Florentine Codex with Nahua noble informants between 1545 and 1590.',
            answer: 'Bernardino de Sahagún',
            acceptableAnswers: ['Bernardino de Sahagún', 'Bernardino de Sahagun', 'Sahagún', 'Sahagun'],
            hint: 'His twelve-volume codex preserves Nahuatl-language accounts of the conquest.'
          }
        ]
      }
    },
    {
      id: 'apushnat6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Briefly explain ONE way a European colonial venture before 1607 shaped relations between Europeans and Indigenous peoples." Which response would earn the point?',
            options: [
              'Spanish encomiendas gave conquistadors Native labor and tribute, which drove population collapse and calls for reform',
              'The encomienda was a Spanish labor system, and it was one of the most important institutions in the early colonial Americas',
              'The French fur trade of the 1500s forced Native peoples onto encomiendas, which caused long wars with the Haudenosaunee',
              'Jamestown in 1607 depended on tobacco and indentured servants, which caused conflict with the Powhatan over farmland'
            ],
            correctAnswer: 0,
            explanation: 'The encomienda answer names a venture, explains how it worked, and links it to an effect on Native-European relations. The answer calling the encomienda "one of the most important institutions" only identifies a system without explaining an effect, the French answer is inaccurate, and the Jamestown answer falls outside the period the prompt names.'
          },
          {
            question: 'Which short answer best demonstrates AP "complexity" about the collapse of Indigenous populations?',
            options: [
              'Disease caused most deaths, but warfare and forced labor also blocked any recovery',
              'Smallpox and measles were spread on purpose by the Spanish to break Native resistance',
              'War caused most deaths, and disease mattered only after Spanish rule was firmly established',
              'Famine caused most deaths, since European livestock destroyed nearly every Native field'
            ],
            correctAnswer: 0,
            explanation: 'The strongest answer keeps disease as the main cause while showing how human actions compounded it, which is a multi-causal argument. Sixteenth-century epidemics were not deliberate, and war or famine alone cannot account for losses on the scale disease produced.'
          }
        ]
      }
    }
  ]
}
