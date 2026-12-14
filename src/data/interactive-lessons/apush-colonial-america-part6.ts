export const apushColonialAmericaPart6Data = {
  topicSlug: 'apush-colonial-america',
  sections: [
    {
      id: 'apushcol6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Colonial America

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for colonial-era documents |
| Document bank: Mayflower Compact, Winthrop's "City upon a Hill," Bacon's "Declaration," Penn's "Frame of Government," Phillis Wheatley |
| AP SAQ structure for 1607–1754 prompts |
| Common AP traps to avoid |

> 🔑 Key idea: Colonial-era documents must be sourced like any other historical source. Apply HIPP carefully — every Puritan sermon, royal charter, and indentured-servant petition reflects a specific religious, economic, and political position within the seventeenth- and eighteenth-century Atlantic world.
      `
    },
    {
      id: 'apushcol6-content',
      type: 'text' as const,
      content: `
## HIPP for Colonial-Era Documents

| Letter | Question | Colonial Application |
|---|---|---|
| **H**istorical context | What was happening when this was produced? | Pre/post Bacon's Rebellion 1676? Pre/post Glorious Revolution 1688? Pre/post Great Awakening 1730s–40s? |
| **I**ntended audience | Who was this for? | The Crown? Other settlers? English Parliament? Future generations? |
| **P**urpose | What was the author trying to do? | Justify settlement? Recruit migrants? Defend an uprising? Articulate religious purpose? |
| **P**oint of view | What position is the author writing from? | Puritan minister? Backcountry farmer? Quaker proprietor? Enslaved poet writing in Boston? |

## Document Bank

> **1. The Mayflower Compact (1620)**
> "We... do by these presents solemnly and mutually... covenant and combine ourselves together into a civil body politic."

- **HIPP:** Drafted aboard the Mayflower off the coast of Cape Cod after the ship blew off course from its Virginia patent; intended audience is the Pilgrim and "Stranger" passengers who needed a basis for self-governance outside any chartered jurisdiction; purpose is to establish lawful civil authority based on consent in the absence of royal charter; POV is Separatist Pilgrim leaders and other passengers needing legal cover for landing.

> **2. John Winthrop, *A Model of Christian Charity* ("City upon a Hill," 1630)**
> "We shall be as a city upon a hill, the eyes of all people are upon us."

- **HIPP:** Lay sermon delivered in 1630 as the Winthrop fleet sailed for Massachusetts Bay (traditionally placed aboard the *Arbella*; some historians think it was given in England just before departure), at the start of the Puritan Great Migration; intended audience is fellow Puritan colonists about to found a new commonwealth; purpose is to articulate the religious and communal purpose of the colony as a visible model to England and the world; POV is Puritan layman and incoming governor with a covenantal theology.
      `
    },
    {
      id: 'apushcol6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which historical context is most essential for sourcing John Winthrop's 1630 'City upon a Hill' sermon?",
            options: [
              "Pilgrim Separatists were preparing to sign the Mayflower Compact off Cape Cod",
              "Revival preachers were drawing huge crowds during the First Great Awakening",
              "Puritan families were sailing to found a covenanted colony at Massachusetts Bay",
              "Patriot leaders were debating whether to declare independence from Britain"
            ],
            correctAnswer: 2,
            explanation: "Winthrop spoke as the Great Migration began, to settlers about to found Massachusetts Bay, and he defined the colony's covenant with God and its duty to be an example. The Mayflower Compact came ten years earlier, and the Awakening and independence debates came over a century later."
          }
        ]
      }
    },
    {
      id: 'apushcol6-content-2',
      type: 'text' as const,
      content: `
> **3. Nathaniel Bacon, "Declaration in the Name of the People" (July 30, 1676)**
> "For haveing wronged his Majesties prerogative and interest, by assumeing Monopoly of the Beaver trade, and for haveing in that unjust gaine betrayed and sold his Majesties Country and the lives of his loyall subjects, to the barbarous heathen."
> (One of the charges the Declaration lists against Governor Sir William Berkeley; original spelling.)

- **HIPP:** Published manifesto issued during Bacon's Rebellion against Virginia Governor William Berkeley; intended audience is Virginia colonists, Berkeley's faction, and the Crown; purpose is to justify the armed uprising against the colonial elite by appealing to royal prerogative and frontier grievances; POV is upcountry planter leading a coalition of frontier settlers, indentured servants, and enslaved people against tidewater elites.

> **4. William Penn, "Frame of Government of Pennsylvania" (1682)**
> "Any government is free to the people under it... where the laws rule, and the people are a party to those laws."

- **HIPP:** Constitutional document for the new Quaker proprietary colony; intended audience is prospective European settlers (especially Quakers and German Pietists) and the English Crown; purpose is to recruit migrants by promising religious toleration, representative government, and orderly land distribution; POV is Quaker proprietor implementing the religious and political ideals of his sect.

> **5. Phillis Wheatley, "On Being Brought from Africa to America" (1773)**
> "Some view our sable race with scornful eye, / 'Their colour is a diabolic die.' / Remember, Christians, Negroes, black as Cain, / May be refin'd, and join th' angelic train."

- **HIPP:** Poem published in London in *Poems on Various Subjects, Religious and Moral* (1773), one of the earliest books published by an African American author; intended audience is white Anglo-American readers in Boston and London; purpose is to demonstrate Black literary and spiritual capacity to white skeptics while critiquing racial hierarchy through ironic Christian framing; POV is enslaved African woman in Boston writing under the patronage of the Wheatley family.
      `
    },
    {
      id: 'apushcol6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best identifies the point of view of Nathaniel Bacon's 1676 'Declaration in the Name of the People'?",
            options: [
              "A royal official defending the governor against complaints from the frontier",
              "A frontier planter attacking the governor and the elite favorites around him",
              "An enslaved rebel demanding freedom for everyone who joined the uprising",
              "A Puritan minister warning Virginia colonists against the sin of rebellion"
            ],
            correctAnswer: 1,
            explanation: "Bacon wrote as a newly arrived but well-connected planter leading frontier settlers against Governor Berkeley, whom he accused of favoritism, unjust taxes and protecting Native peoples. The Declaration attacks the governor rather than defending him, and it is not the voice of an enslaved person or a minister."
          }
        ]
      }
    },
    {
      id: 'apushcol6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — match the document to its author**`,
      exercise: {
        questions: [
          {
            question: 'The Puritan layman whose 1630 lay sermon to the departing Massachusetts Bay colonists articulated the "City upon a Hill" vision of Massachusetts Bay.',
            answer: 'John Winthrop',
            acceptableAnswers: ['John Winthrop', 'Winthrop', 'Governor Winthrop'],
            hint: 'Served as governor of Massachusetts Bay Colony.'
          },
          {
            question: 'The Quaker proprietor whose 1682 Frame of Government promised religious toleration in his proprietary colony.',
            answer: 'William Penn',
            acceptableAnswers: ['William Penn', 'Penn'],
            hint: 'Charles II granted him the charter in 1681 to settle a debt owed to his father, for whom the colony was named.'
          },
          {
            question: 'The enslaved African woman whose 1773 *Poems on Various Subjects, Religious and Moral*, published in London, made her a famous poet on both sides of the Atlantic.',
            answer: 'Phillis Wheatley',
            acceptableAnswers: ['Phillis Wheatley', 'Wheatley'],
            hint: 'Wrote under the patronage of the Wheatley family in Boston.'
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
            label: "Knowing the Mayflower Compact was drafted aboard ship after the Mayflower blew off course from its Virginia patent is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing William Penn was a Quaker proprietor implementing his sect's religious and political ideals is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Penn's Frame of Government was written to be read by prospective European settlers (especially Quakers and German Pietists) is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'point of view', 'intended audience'],
        hint1: 'Off-course landing without a chartered jurisdiction situates the moment — that is context.',
        hint2: 'Quaker proprietor implementing his sect\'s ideals identifies the position — that is POV.',
        hint3: 'Targeting prospective settlers identifies the rhetorical target — that is audience.',
        explanation: 'Each HIPP element does different work: situation → context; identity → POV; rhetorical target → audience.'
      }
    },
    {
      id: 'apushcol6-content-3',
      type: 'text' as const,
      content: `
## AP SAQ Structure

From May 2027, all three SAQs are **required** and all are **sourced**: Q1 uses a secondary text (a historian's argument), Q2 a primary text, and Q3 a primary or secondary non-text source such as a map, image or chart, each from a different period between 1491 and 2001. A colonial document like the ones above could anchor Q2. Each SAQ has three tasks, for example:

- **A. Identify or describe** something in the source, such as the author's point of view or purpose
- **B. Explain** how a specific development (a colony, conflict or institution) relates to the source
- **C. Explain** a further piece of evidence that supports, or a development that complicates, the source's claim

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating "the colonies" as one entity | New England, Middle, Chesapeake, and Lower South colonies had distinct economies, demographies, and religions |
| Ignoring slavery's seventeenth-century origins | The shift from indentured servitude to racial slavery (esp. after Bacon's Rebellion 1676) is central |
| Forgetting Indigenous nations | Powhatan, Wampanoag, and Iroquois Confederacy were active players, not passive backdrops |
| Treating the Great Awakening as purely religious | It also democratized authority, split denominations, and prefigured Revolutionary rhetoric |
| Quoting documents without HIPP | The complexity point requires sourcing |

> 🔑 Key takeaway: Treat every colonial document as evidence about its specific moment and its specific author's position within the colonial Atlantic world. Winthrop's "City upon a Hill" tells you what one Puritan layman wanted Massachusetts Bay to become — not what Massachusetts Bay actually was.
      `
    },
    {
      id: 'apushcol6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Explain how ONE seventeenth-century colonial conflict affected the development of slavery in British North America." Which response would earn the point?',
            options: [
              "Bacon's Rebellion (1676) showed planters the danger of armed landless freedmen, so they turned to enslaved Africans who could never become free.",
              "Bacon's Rebellion (1676) was led by Nathaniel Bacon against Governor William Berkeley, and it collapsed after Bacon died of dysentery that October.",
              "Bacon's Rebellion (1676) shows that colonial conflicts in the seventeenth century had important effects on the way slavery developed over time.",
              "Bacon's Rebellion (1676) led Virginia to abolish indentured servitude by law, so planters had to replace all their servants with enslaved Africans."
            ],
            correctAnswer: 0,
            explanation: "The winning response links a specific conflict to a specific mechanism and result: fear of landless freedmen pushed planters toward lifelong racial slavery. One alternative only describes the rebellion, one is too vague to explain anything, and one invents a law that never existed."
          },
          {
            question: 'Which response best adds complexity to the claim that Bacon\'s Rebellion caused the rise of racial slavery in the Chesapeake?',
            options: [
              "Bacon's Rebellion mattered most, because it was the only colonial uprising in which servants and enslaved people ever fought side by side.",
              "Bacon's Rebellion mattered less than tobacco prices, which collapsed in the 1660s and ended planters' demand for bound labor of any kind.",
              "Bacon's Rebellion mattered, and it led every other colony from New England to Georgia to adopt plantation slavery within a few years.",
              "Bacon's Rebellion mattered, but falling English migration and the Royal African Company's growing slave trade also pushed planters toward slavery."
            ],
            correctAnswer: 3,
            explanation: "Complexity means showing multiple causes: fewer English servants as wages rose at home and more enslaved Africans available after the Royal African Company's 1672 charter worked alongside planters' fears after 1676. The other responses overstate a single factor, rest on false claims about tobacco, or overgeneralize across regions."
          }
        ]
      }
    }
  ]
}
