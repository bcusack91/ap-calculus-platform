export const apushConstitutionEarlyRepublicPart6Data = {
  topicSlug: 'apush-constitution-early-republic',
  sections: [
    {
      id: 'apushcon6-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Constitution & Early Republic

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| HIPP for early-republic documents |
| Document bank: Federalist 10, Federalist 51, Brutus 1, Washington's Farewell Address, Jefferson's First Inaugural |
| AP SAQ structure for 1787–1800 prompts |
| Common AP traps to avoid |

> 🔑 Key idea: Early-republic documents are the founding canon — Federalist Papers, Anti-Federalist essays, Washington's Farewell, Jefferson's Inaugural. Each was produced in a specific political moment by a specific author with a specific audience. HIPP recovers what each document was actually trying to accomplish.
      `
    },
    {
      id: 'apushcon6-content',
      type: 'text' as const,
      content: `
## HIPP for Early-Republic Documents

| Letter | Question | Early-Republic Application |
|---|---|---|
| **H**istorical context | What stage of the founding? | Pre/post Constitution drafting (1787)? Pre/post Bill of Rights (1791)? Pre/post Whiskey Rebellion (1794)? Pre/post Election of 1800? |
| **I**ntended audience | Who needed to be persuaded? | Ratifying conventions? State legislatures? Federalist or Republican partisans? Foreign powers? |
| **P**urpose | What was the document trying to do? | Defend ratification? Block ratification? Define presidential precedent? Calm partisan division? |
| **P**oint of view | What position? | Federalist? Anti-Federalist? Hamiltonian? Jeffersonian? |

## Document Bank

> **1. James Madison, *Federalist No. 10* (1787)**
> "The latent causes of faction are thus sown in the nature of man... A republic, by which I mean a government in which the scheme of representation takes place... promises the cure for which we are seeking."

- **HIPP:** Essay published in New York newspapers in 1787 as part of the campaign to ratify the proposed Constitution; intended audience is New York voters and ratifying conventions; purpose is to refute the Anti-Federalist objection that a large republic cannot survive by arguing that an extended republic actually controls factionalism better than a small one; POV is Madison writing under the pseudonym "Publius" alongside Hamilton and Jay.
      `
    },
    {
      id: 'apushcon6-content-2',
      type: 'text' as const,
      content: `
> **2. James Madison, *Federalist No. 51* (1788)**
> "Ambition must be made to counteract ambition... If men were angels, no government would be necessary."

- **HIPP:** Companion essay in the Federalist Papers ratification campaign; intended audience is the same New York audience and other ratifiers; purpose is to defend the constitutional structure of separation of powers and checks and balances as the institutional remedy for human ambition; POV is Madison ("Publius") arguing for institutional design as a substitute for civic virtue.

> **3. "Brutus" (likely Robert Yates), *Brutus No. 1* (1787)**
> "In a republic, the manners, sentiments, and interests of the people should be similar... In so extensive a republic, the great officers of government would soon become above the controul of the people."

- **HIPP:** Anti-Federalist essay published in New York newspapers in 1787 in direct response to the Federalist case for ratification; intended audience is the same New York voters and ratifiers; purpose is to argue that the proposed Constitution would create a consolidated national government too distant from the people to be controlled, drawing on classical republican theory that republics must remain small; POV is an Anti-Federalist drawing on the Whig and classical republican tradition that the Federalists were attacking.
      `
    },
    {
      id: 'apushcon6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best identifies the point of view of *Brutus No. 1* (1787)?",
            options: [
              "A Federalist who believed an extended republic would best control faction",
              "A southern planter who objected mainly to the slave-trade compromise",
              "A former Loyalist who wanted the states to rejoin the British Empire",
              "An Anti-Federalist who believed a free republic had to be small"
            ],
            correctAnswer: 3,
            explanation: 'Brutus drew on classical republican theory: a republic works only when its people share "manners, sentiments, and interests," so a vast consolidated republic would escape popular control. That is the opposite of Madison\'s extended-republic argument.'
          }
        ]
      }
    },
    {
      id: 'apushcon6-content-3',
      type: 'text' as const,
      content: `
> **4. George Washington, *Farewell Address* (1796)**
> "The name of American, which belongs to you in your national capacity, must always exalt the just pride of patriotism more than any appellation derived from local discriminations... Let me now take a more comprehensive view, and warn you in the most solemn manner against the baneful effects of the spirit of party generally."

- **HIPP:** Open published letter announcing Washington's decision not to seek a third term; intended audience is the American public, future political leaders, and especially partisans on both sides of the emerging Federalist-Republican divide; purpose is to set presidential precedent (no third term) and to warn against political parties and "permanent alliances" with foreign nations; POV is the outgoing Federalist-leaning president attempting to claim a non-partisan stance even as the Federalist-Republican division was hardening.

> **5. Thomas Jefferson, *First Inaugural Address* (1801)**
> "We are all republicans — we are all federalists. If there be any among us who would wish to dissolve this Union or to change its republican form, let them stand undisturbed, as monuments of the safety with which error of opinion may be tolerated, where reason is left free to combat it."

- **HIPP:** Inaugural address delivered after Jefferson's narrow 1800 victory over Adams (resolved by the House of Representatives in 1801); intended audience is the American public, the defeated Federalists, and foreign governments watching the first peaceful interparty transfer of power; purpose is to lower partisan tensions, reassure Federalists that their basic institutions were safe, and articulate Republican principles; POV is the incoming Democratic-Republican president framing the "Revolution of 1800" as continuity rather than rupture.
      `
    },
    {
      id: 'apushcon6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each document to the HIPP element it most directly tests.**`,
      exercise: {
        dropdowns: [
          {
            label: "Knowing Washington's 1796 Farewell Address appeared just as the Federalist-Republican division was hardening is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing Jefferson's 1801 Inaugural Address followed the contested 1800 election (decided in the House) is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          },
          {
            label: "Knowing *Brutus* and the Federalist Papers were both targeted at New York voters and ratifiers is most useful for: ___",
            options: ['historical context', 'intended audience', 'purpose', 'point of view']
          }
        ],
        correctAnswers: ['historical context', 'historical context', 'intended audience'],
        hint1: 'Hardening partisan division situates the moment — that is context.',
        hint2: 'Following a contested election decided in the House situates the moment — that is context.',
        hint3: 'New York voters and ratifiers names the rhetorical target — that is audience.',
        explanation: 'Two situational facts (partisan moment, post-election moment) are context; the named target audience is audience.'
      }
    },
    {
      id: 'apushcon6-content-4',
      type: 'text' as const,
      content: `
## AP SAQ Structure

From May 2027 all three SAQs are required and all three are sourced: Q1 gives a secondary text, Q2 a primary text, and Q3 a primary or secondary non-text source, each from a different period. A typical three-part question on a 1787–1800 source asks you to:

- **A. Identify** one specific debate, decision, or document from the early republic
- **B. Explain** how it shaped the development of American political institutions
- **C. Compare** to a different debate or document, OR explain a perspective (Anti-Federalist, enslaved African, Indigenous, women) that complicates the standard founders narrative

## Common AP Traps

| Trap | Why It Costs Points |
|---|---|
| Treating "the Founders" as one voice | Hamilton vs. Jefferson, Federalists vs. Anti-Federalists were live political conflicts |
| Ignoring Anti-Federalists | Their critique of consolidated power led directly to the Bill of Rights |
| Ignoring slavery in the Constitution | Three-Fifths Compromise, Fugitive Slave Clause, 1808 slave-trade clause |
| Treating Washington's Farewell as universally applicable wisdom | It was a specific intervention in a specific 1796 partisan moment |
| Quoting Federalist Papers without HIPP | Required for the complexity point |

> 🔑 Key takeaway: The founding generation wrote in the middle of unresolved political conflicts. Federalist 10 was Madison arguing against Brutus 1; Washington's Farewell was a Federalist-leaning intervention in 1796 partisanship; Jefferson's Inaugural was a victor's olive branch. Treat each document as the political move it was.
      `
    },
    {
      id: 'apushcon6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Document Sourcing** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which historical situation is most essential for sourcing Madison's *Federalist No. 10* (1787)?",
            options: [
              "It was delivered as a speech to the delegates at the Philadelphia Convention.",
              "It appeared in New York papers during the fight to ratify the new Constitution.",
              "It was written to defend the Bill of Rights in the first session of Congress.",
              "It was printed to rally support for Washington during the Whiskey Rebellion."
            ],
            correctAnswer: 1,
            explanation: 'Madison wrote as "Publius" in New York newspapers in late 1787, answering Anti-Federalists such as Brutus during the ratification campaign. The convention met in secret and published no speeches, and the Bill of Rights and the Whiskey Rebellion came later.'
          }
        ]
      }
    },
    {
      id: 'apushcon6-input',
      type: 'input-boxes' as const,
      content: `**Term Sprint — match the document to its author/event**`,
      exercise: {
        questions: [
          {
            question: 'The pseudonym used by Hamilton, Madison, and Jay in the Federalist Papers.',
            answer: 'Publius',
            acceptableAnswers: ['Publius'],
            hint: 'Roman name evoking the founder of the Roman Republic, Publius Valerius Publicola.'
          },
          {
            question: 'The 1796 published farewell letter by Washington warning against political parties and permanent foreign alliances.',
            answer: 'Farewell Address',
            acceptableAnswers: ['Farewell Address', "Washington's Farewell Address", "Washingtons Farewell Address"],
            hint: 'Set the precedent against a third presidential term until FDR in 1940.'
          },
          {
            question: 'The 1798 Federalist laws, passed during the war scare with France, that the Virginia and Kentucky Resolutions condemned.',
            answer: 'Alien and Sedition Acts',
            acceptableAnswers: ['Alien and Sedition Acts', 'Alien & Sedition Acts'],
            hint: 'Four laws: three on immigrants and non-citizens, one on criticism of the government.'
          }
        ]
      }
    },
    {
      id: 'apushcon6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — SAQ format**`,
      exercise: {
        questions: [
          {
            question: 'An SAQ asks: "Identify ONE feature of the Constitution that reflected a compromise, and explain ONE consequence of that feature before 1860." Which response would earn both points?',
            options: [
              "The Constitution contained many compromises among the states, and these compromises had important effects on the nation for decades.",
              "The Great Compromise created a two-house Congress, so every state received the same number of seats in the House of Representatives.",
              "The Three-Fifths Compromise added southern House seats and electoral votes and so strengthened slaveholding states in national politics.",
              "The Electoral College was a compromise among the delegates, and it later became controversial after the disputed election of 2000."
            ],
            correctAnswer: 2,
            explanation: 'This response names a specific compromise and explains a specific consequence within the time frame. The other responses are vague, misstate the Great Compromise (House seats follow population), or describe a consequence after 1860.'
          },
          {
            question: 'Which statement best complicates the claim that the Anti-Federalists simply lost the ratification debate?',
            options: [
              "Their objections forced the convention to remove the three-fifths clause.",
              "Their candidates won most of the seats in the First Congress in 1789.",
              "Their demand for protections of liberty produced the Bill of Rights in 1791.",
              "Their votes kept Rhode Island out of the Union until after the War of 1812."
            ],
            correctAnswer: 2,
            explanation: 'The Federalists won ratification, but several state conventions ratified only with recommended amendments, and Madison guided the Bill of Rights through Congress to answer Anti-Federalist fears. Federalists dominated the First Congress, and Rhode Island ratified in 1790.'
          }
        ]
      }
    }
  ]
}
