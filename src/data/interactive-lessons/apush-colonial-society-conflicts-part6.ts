export const apushColonialSocietyConflictsPart6Data = {
  topicSlug: 'apush-colonial-society-conflicts',
  sections: [
    {
      id: 'apushcol6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Colonial Society & Conflicts

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for conflict-era documents |
| Document bank: Pueblo Revolt account, Increase Mather on King Philip's War, Cotton Mather on Salem, Stono Rebellion account, Jonathan Edwards |
| AP SAQ structure for 1607–1754 conflict prompts |
| Common AP traps to avoid |

> 🔑 Key idea: Colonial-era conflict documents are almost always written by colonial elites or imperial officials. Apply HIPP to recover the position of the writer — and remember that the absence of voices (Indigenous, enslaved, women) is itself a sourcing fact you can name.
      `
    },
    {
      id: 'apushcol6-content',
      type: 'text' as const,
      content: `
## HIPP for Conflict-Era Documents

| Letter | Question | Conflict Application |
|---|---|---|
| **H**istorical context | What conflict and what year? | Pueblo Revolt 1680? King Philip's War 1675–76? Salem 1692? Stono 1739? |
| **I**ntended audience | Who needed to be persuaded? | The Crown? Colonial assemblies? Other ministers? European investors? |
| **P**urpose | What was the author trying to accomplish? | Justify retaliation? Recruit settlers? Defend witch trials? Warn against rebellion? |
| **P**oint of view | What position? | Spanish governor? Puritan minister? Anglican planter? |

## Document Bank

> **1. Antonio de Otermín, letters and reports on the Pueblo Revolt (1680–1681)**
> Summary: Otermín and the witnesses he questioned under oath report that a Pueblo man named Popé convinced the other Pueblo peoples to rise together against the Spaniards. (Our summary of Otermín's reports and the sworn declarations he collected.)

- **HIPP:** Spanish governor's account of the 1680 Pueblo Revolt in New Mexico, in which Pueblo nations led by Popé expelled Spanish colonists for over a decade; intended audience is the viceroy of New Spain and the Spanish Crown; purpose is to explain the colonial defeat and request resources to reconquer the province; POV is Spanish colonial governor seeking to attribute the revolt to a single charismatic leader rather than systematic missionary abuses, suppression of Pueblo religion, and forced labor.

> **2. Increase Mather, *A Brief History of the Warr with the Indians in New-England* (1676)**
> Summary: Mather argues that God has allowed the Native peoples to rise against New England as a judgment for the colonists' sins, so that the colonists will repent and return to Him. (Our summary of Mather's argument, not his exact words.)

- **HIPP:** Puritan minister's published narrative of King Philip's War (1675–76) between New England colonists and the Wampanoag-Narragansett alliance led by Metacom (King Philip); intended audience is the New England Puritan community and the Crown; purpose is to interpret the war as a divine providential test of the Puritan covenant and justify the brutal suppression of Indigenous nations; POV is Puritan minister writing within the providential interpretive framework of New England covenantal theology.
      `
    },
    {
      id: 'apushcol6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the point of view of Antonio de Otermín's reports on the Pueblo Revolt?",
            options: [
              "A Pueblo leader explaining to his followers why they should rise against the missions",
              "A Spanish governor explaining how Pueblo peoples drove out his colonists",
              "A Puritan minister interpreting a Native war in New England as a judgment from God",
              "A French Jesuit describing Iroquois raids on the Native missions of New France"
            ],
            correctAnswer: 1,
            explanation: "Otermín was the Spanish governor who fled Santa Fe in 1680, and his reports to Spanish authorities tended to blame a few leaders such as Popé rather than mission and labor abuses. The other options describe Pueblo, Puritan and French perspectives on different events."
          }
        ]
      }
    },
    {
      id: 'apushcol6-content-2',
      type: 'text' as const,
      content: `
> **3. Cotton Mather, *The Wonders of the Invisible World* (Boston, 1693 imprint; written in 1692)**
> "The New-Englanders are a People of God settled in those, which were once the Devil's Territories; and it may easily be supposed that the Devil was exceedingly disturbed, when he perceived such a People here..."

- **HIPP:** Puritan minister's defense of the Salem Witch Trials, written in fall 1692 at the request of Governor William Phips as the trials were ending; intended audience is Puritan readers in New England and skeptical readers in England; purpose is to defend the legitimacy of the court that sent 19 people to the gallows, while Mather privately urged caution about spectral evidence; POV is leading Puritan minister with a personal and family stake in defending judicial decisions made by Puritan magistrates.

> **4. Anonymous, "An Account of the Negroe Insurrection in South Carolina" (1739)**
> "Some Angola Negroes assembled, to the number of Twenty; and one who was called Jemmy was their Captain... Several Negroes joyned them, they calling out Liberty, marched on with Colours displayed, and two Drums beating..."

- **HIPP:** Anonymous report on the largest slave uprising in the British mainland colonies, probably written in Georgia in October 1739 and sent to the colony's Trustees in London (sometimes attributed to James Oglethorpe); intended audience is the Georgia Trustees and imperial officials; purpose is to report the danger and blame Spanish Florida, whose offer of freedom to runaways drew the rebels south; POV is a white colonial official allied with South Carolina's planters; the absence of any first-person Stono rebel voice is itself a sourcing fact about whose perspective survives.
      `
    },
    {
      id: 'apushcol6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the point of view of the 1739 account of the Stono Rebellion?",
            options: [
              "A colonial official alarmed by the revolt who blamed Spanish Florida for inviting it",
              "An enslaved rebel explaining the grievances that led him to take up arms that day",
              "A Spanish officer at St. Augustine celebrating the rebels' attempt to reach freedom",
              "A London journalist relying only on rumors that reached the city from distant ports"
            ],
            correctAnswer: 0,
            explanation: "The anonymous author wrote from the colonists' side, likely from Georgia for the Trustees, and stressed Spain's offer of freedom to runaways. No rebel's own account survives, which is itself an important sourcing fact."
          }
        ]
      }
    },
    {
      id: 'apushcol6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing Cotton Mather wrote *The Wonders of the Invisible World* in 1692 as the Salem trials were ending is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Increase Mather wrote about King Philip's War as a Puritan minister within a providential covenantal framework is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing the anonymous 1739 Stono account was written for the Georgia Trustees and officials in London is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'point of view', 'intended audience'],
        hint1: 'As the trials were ending situates the moment — that is context.',
        hint2: "Puritan minister within providential covenantal framework names the writer's position — that is POV.",
        hint3: 'Writing for the Trustees in London names the readers — that is audience.',
        explanation: 'Each HIPP element does different work: situation → context; identity/framework → POV; rhetorical target → audience.'
      }
    },
    {
      id: 'apushcol6-content-3',
      type: 'text' as const,
      content: `
> **5. Jonathan Edwards, *Sinners in the Hands of an Angry God* (1741)**
> "The God that holds you over the pit of hell, much as one holds a spider, or some loathsome insect, over the fire... is dreadfully provoked."

- **HIPP:** Sermon preached at Enfield, Connecticut at the height of the First Great Awakening; intended audience is congregants and a wider New England Protestant readership; purpose is to provoke a personal conversion experience by emphasizing the immediacy of divine judgment; POV is Congregationalist "New Light" minister attempting to revive what he saw as a spiritually declining New England church.

## AP SAQ Structure

From May 2027, all three SAQs are **required** and all are **sourced**: Q1 uses a secondary text, Q2 a primary text, and Q3 a primary or secondary non-text source (map, image or chart), each from a different period between 1491 and 2001. A conflict document like those above could anchor Q2. Typical tasks:

- **A. Identify or describe** the author's point of view, purpose or argument
- **B. Explain** how a specific conflict (Pueblo Revolt, King Philip's War, Bacon's Rebellion, Salem, Stono) shaped later colonial policy or society
- **C. Explain** how an Indigenous, enslaved or dissenting perspective supports or complicates the source's account

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating Indigenous nations as monolithic | Wampanoag, Narragansett, Pueblo, Iroquois had distinct interests and alliances |
| Treating the Salem Witch Trials as just superstition | They reflect specific gender, generational, and economic tensions in 1692 Massachusetts |
| Forgetting the Stono Rebellion | It was the largest pre-Revolutionary slave uprising; led to Negro Act of 1740 |
| Treating the Pueblo Revolt as a footnote | It is often called the most successful Native expulsion of European colonists in early American history: the Spanish stayed out of New Mexico for twelve years |
| Quoting documents without HIPP | Required for the complexity point |

> 🔑 Key takeaway: Every conflict-era document was written by someone with a stake in the outcome. The Spanish governor, the Puritan minister, the South Carolina elite — they each had reasons to frame the conflict the way they did. HIPP recovers those positions; complexity points require naming them.
      `
    },
    {
      id: 'apushcol6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — name each conflict**`,
      exercise: {
        questions: [
          {
            question: 'The 1680 Indigenous uprising in New Mexico led by Popé that expelled the Spanish for over a decade.',
            answer: 'Pueblo Revolt',
            acceptableAnswers: ['Pueblo Revolt', "Popé's Rebellion", "Pope's Rebellion", 'Pueblo Rebellion'],
            hint: 'Pueblo peoples held Santa Fe until the Spanish returned under Diego de Vargas in 1692.'
          },
          {
            question: "The 1675–76 New England conflict between colonists and the Wampanoag-Narragansett alliance led by Metacom.",
            answer: "King Philip's War",
            acceptableAnswers: ["King Philip's War", "King Philips War", "Metacom's War", "Metacoms War", 'Metacom War'],
            hint: 'English colonists called Metacom "King Philip"; one of the deadliest per-capita wars in American history.'
          },
          {
            question: 'The 1739 South Carolina slave uprising that led to the Negro Act of 1740.',
            answer: 'Stono Rebellion',
            acceptableAnswers: ['Stono Rebellion', 'Stono Uprising', 'Stono', 'Stono Revolt'],
            hint: 'Largest slave rebellion in British North America before the American Revolution.'
          }
        ]
      }
    },
    {
      id: 'apushcol6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Explain how ONE seventeenth-century colonial conflict affected later colonial policy." Which response would earn the point?',
            options: [
              "The Pueblo Revolt (1680) was led by Popé, a Tewa religious leader from Ohkay Owingeh, and began in August with coordinated attacks across the province.",
              "The Pueblo Revolt (1680) shows that conflicts between Native peoples and Europeans often had important effects on the colonial policies that followed.",
              "The Pueblo Revolt (1680) convinced Spain to abandon New Mexico for good, so the region remained under Pueblo control until the United States arrived.",
              "The Pueblo Revolt (1680) drove the Spanish from New Mexico, and after returning in 1692 they eased forced labor and tolerated some Pueblo rituals."
            ],
            correctAnswer: 3,
            explanation: "The winning response links the conflict to a specific later policy: Spanish accommodation after the reconquest. One alternative only describes the revolt, one is too vague to explain anything, and one is false because Spain returned in 1692."
          },
          {
            question: "Which response best adds complexity to colonial accounts that called the Pueblo Revolt, King Philip's War and the Stono Rebellion unprovoked uprisings?",
            options: [
              "Colonial accounts called these conflicts unprovoked revolts, and the evidence confirms that Native and enslaved rebels attacked without any clear grievances.",
              "Colonial accounts called these conflicts religious wars, and the evidence shows that each one was fought mainly over differences in Christian doctrine.",
              "Colonial accounts called these conflicts unprovoked revolts, but the rebels in each case acted against specific abuses such as religious suppression and land loss.",
              "Colonial accounts called these conflicts minor disturbances, but the evidence shows that each one ended colonial rule in the region where it occurred."
            ],
            correctAnswer: 2,
            explanation: "Complexity means reading against the colonial sources: Pueblo, Wampanoag and enslaved rebels responded to concrete grievances such as suppression of Pueblo religion, the loss of Wampanoag land and the brutality of slavery. The other responses accept the sources uncritically or make false claims about the conflicts' causes and results."
          }
        ]
      }
    }
  ]
}
