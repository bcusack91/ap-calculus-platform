export const apushColonialAmericaPart5Data = {
  topicSlug: 'apush-colonial-america',
  sections: [
    {
      id: 'apushcol5-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Colonial America

**Part 5 of 7 — Empire and Autonomy: Change Over Time and Common Misconceptions**

---

| Section |
|---------|
| 📖 The Crown Tightens Its Grip (1660–1688) |
| The Dominion of New England |
| The Glorious Revolution in America (1689) |
| 📌 Salutary Neglect and the Rise of the Assemblies |
| Comparing Empires and Avoiding Misconceptions |

> 🔑 **Key Concept:** Between 1660 and 1754, Britain swung from trying to **centralize** colonial government to letting colonial **assemblies** run most local affairs. CED KC 2.2.II says this produced colonists who were more **British in culture** yet more **self-governing in practice**. Tracing that swing is a classic continuity-and-change (CCOT) skill.
      `
    },
    {
      id: 'apushcol5-restoration',
      type: 'text' as const,
      content: `
## 📖 The Crown Tightens Its Grip (1660–1688)

When **Charles II** returned to the throne in **1660** (the Restoration), the Crown took a closer interest in its colonies.

| Step | Year | What changed |
|---|---|---|
| New proprietary colonies granted to royal favorites | 1663–1681 | Carolina (1663), New York (1664), New Jersey (1664), Pennsylvania (1681) |
| Trade laws tightened | 1660–1673 | Navigation Act, Staple Act and Plantation Duty Act (Part 4) |
| **Lords of Trade** created | 1675 | A committee of the king's Privy Council to supervise the colonies |
| Massachusetts charter revoked | 1684 | Punishment for ignoring trade laws and acting like an independent commonwealth |

Massachusetts was the main target. It had defied orders to allow Anglican worship, ignored the Navigation Acts, minted its own coins, and limited voting to church members.
      `
    },
    {
      id: 'apushcol5-dominion',
      type: 'text' as const,
      content: `
## The Dominion of New England (1686–1689)

**James II**, a Catholic who favored strong royal authority, combined the New England colonies into one **Dominion of New England** in **1686**, and added New York and New Jersey in 1688. He appointed **Sir Edmund Andros** as governor.

What Andros did:
- **Abolished elected assemblies.** Andros and an appointed council made laws and levied taxes.
- **Restricted town meetings** to one per year.
- **Enforced the Navigation Acts** strictly.
- **Questioned land titles** granted under the old charter, forcing owners to pay fees for new royal patents.
- **Promoted Anglican worship**, using a Boston Puritan meetinghouse for Church of England services.

Colonists objected that they were being taxed without their consent, a claim rooted in their understanding of the **rights of Englishmen**. When the town of Ipswich refused to collect a tax in 1687, its leaders were arrested and fined.

---
      `
    },
    {
      id: 'apushcol5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check: 1660–1691** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which action of the Dominion of New England did colonists most directly resent as a violation of their rights as Englishmen?',
            options: [
              'Granting new land to Native nations along the frontier',
              'Requiring every adult man to join a Puritan congregation',
              'Levying taxes without the consent of an elected assembly',
              'Ending the Navigation Acts that had protected their trade'
            ],
            correctAnswer: 2,
            explanation: 'Andros and his appointed council taxed colonists after abolishing their assemblies, which colonists saw as taxation without consent. The Dominion enforced the Navigation Acts rather than ending them and promoted Anglican, not Puritan, worship.'
          }
        ]
      }
    },
    {
      id: 'apushcol5-dominion-2',
      type: 'text' as const,
      content: `
## The Glorious Revolution in America (1689)

In **1688–89**, Parliament and leading English nobles replaced James II with his Protestant daughter **Mary** and her husband **William of Orange**. The English Bill of Rights (1689) limited royal power, and John Locke's *Two Treatises of Government* (published 1689, with 1690 on the title page) defended government by consent. News of the revolution set off uprisings in three colonies:

| Colony | Event (1689) | Outcome |
|---|---|---|
| **Massachusetts** | Bostonians jailed Andros in April 1689; the Dominion collapsed | New charter (**1691**): a **royal governor**, an elected assembly, and voting based on **property** instead of church membership; Plymouth merged into Massachusetts |
| **New York** | **Jacob Leisler** seized power in the name of William and Mary | Leisler was executed for treason in **1691** after a new royal governor arrived; New York gained a permanent elected assembly (1691) |
| **Maryland** | Protestant Associators overthrew the Catholic proprietor's government | Maryland became a **royal colony** (1691); the Church of England was later established; the Calverts regained control in 1715 after converting to Anglicanism |

### Why 1689 is a turning point

- Colonists treated the Glorious Revolution as **their** revolution too: a victory of Protestantism, Parliament and representative government over a Catholic king.
- The Crown did not try another Dominion. It kept royal governors but accepted **elected assemblies** in every colony.
      `
    },
    {
      id: 'apushcol5-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Concept Check: 1660–1691** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The Massachusetts charter of 1691 changed the colony\'s government most significantly by doing which of the following?',
            options: [
              'Abolishing the elected assembly and giving all lawmaking to the governor',
              'Basing the vote on property ownership rather than church membership',
              'Separating Plymouth from Massachusetts and making it a royal colony',
              'Restoring the original 1629 charter with no royal governor at all'
            ],
            correctAnswer: 1,
            explanation: 'The 1691 charter replaced the church-membership requirement with a property qualification and imposed a royal governor while keeping an elected assembly. It merged Plymouth into Massachusetts rather than separating it, and it did not restore the old charter.'
          }
        ]
      }
    },
    {
      id: 'apushcol5-neglect',
      type: 'text' as const,
      content: `
## 📌 Salutary Neglect and the Rise of the Assemblies

After 1689, and especially under **Sir Robert Walpole**, Britain's leading minister from **1721 to 1742**, the government enforced trade laws loosely and rarely interfered in colonial politics. Walpole's priority was peace and trade, and a quiet, profitable empire suited him. The phrase **"salutary neglect"** was coined later, by Edmund Burke in **1775**, to describe this period.

### How the assemblies gained power
- **The power of the purse.** Assemblies voted taxes and paid officials' salaries, including, in many colonies, the royal governor's. Assemblies used that leverage to win concessions. Massachusetts, for example, refused for years to grant its governor a permanent salary.
- **Governors were weak.** They served at the king's pleasure, often briefly, and depended on local leaders.
- **Assemblies copied the House of Commons.** They claimed the same rights over taxation and their own procedures that Parliament claimed in England.
- **Many voters, but elite leaders.** Because land was cheap, a much larger share of white men could meet property requirements than in England, often half or more. But voters usually chose wealthy gentlemen to lead them; women, enslaved people and most poor men could not vote.

### Anglicization: more British, not less
At the same time, colonial elites became **more** British in culture. They read London newspapers and books, built Georgian-style houses, drank tea from English ceramics, and celebrated British victories. A Virginia planter or Boston merchant of 1750 saw himself as a free **British subject**, which is why he would later protest so strongly when Parliament seemed to treat him as less than that.

### CCOT summary: 1660 to 1754

| Continuity | Change |
|---|---|
| Colonies remained under the Crown and Parliament | Royal governors replaced company and proprietary rule in most colonies |
| Mercantilist trade laws stayed on the books | Enforcement swung from strict (1680s) to loose (1720s–1750s) |
| Colonial elites governed local affairs | Assemblies grew from local councils into powerful mini-parliaments |
| Colonists identified as English Protestants | That identity deepened into a shared British identity after 1689 |
      `
    },
    {
      id: 'apushcol5-input',
      type: 'input-boxes' as const,
      content: `
**Recall Check** ✍️

1) What was the last name of the royal governor of the Dominion of New England?

2) In what year did colonists in Boston overthrow the Dominion of New England?

3) What was the last name of the New York merchant who seized power in 1689 and was executed in 1691?

Use the exact historical term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['Andros', '1689', 'Leisler'],
        hint1: 'Sir Edmund ___ was jailed by Bostonians.',
        hint2: 'The same year William and Mary accepted the English Bill of Rights.',
        hint3: 'The rebellion in New York carries his name.',
        explanation: 'Sir Edmund Andros governed the Dominion until Bostonians jailed him in April 1689, after news of the Glorious Revolution arrived. Jacob Leisler held power in New York in the name of William and Mary until he was executed in 1691.'
      }
    },
    {
      id: 'apushcol5-compare',
      type: 'text' as const,
      content: `
## Comparing Empires and Avoiding Misconceptions

### How the British system differed from its rivals (CED Topic 2.8, comparison)

| Feature | British colonies | New Spain | New France |
|---|---|---|---|
| Who governed | Royal or proprietary governor **plus an elected assembly** | Viceroy appointed by the king; Council of the Indies in Spain | Royal governor and intendant (after 1663); no elected assembly |
| Settler numbers by 1750 | Over a million | Large, but mostly Indigenous and mixed-ancestry people ruled by a small Spanish elite | Under 100,000 colonists |
| Religion | Protestant majority; several denominations; some toleration | Catholic only; missions | Catholic only; Jesuit missions |
| Relations with Native peoples | Mostly displacement for farmland | Forced labor and conversion, later accommodation | Trade alliances and intermarriage |

### Common misconceptions

| Misconception | What the evidence shows |
|---|---|
| "The Puritans came for religious freedom." | They sought freedom to practice **their own** faith and punished dissenters such as Roger Williams, Anne Hutchinson and, in the 1650s, Quakers. |
| "Colonial assemblies were democracies." | Voting was wider than in England but limited to property-owning white men, who usually elected the wealthy. |
| "Slavery existed only in the South." | Slavery was legal in **every** British colony by the 1700s; New York City had one of the largest enslaved populations of any colonial town. |
| "Salutary neglect was an official policy." | It was a pattern of loose enforcement, named by Burke in 1775, not a law or declared program. |
| "Britain ignored the colonies until 1763." | Britain passed and revised trade laws repeatedly, created the Lords of Trade and the Board of Trade, and imposed the Dominion. Neglect was a choice that varied by decade. |

### 2027 exam note
From May 2027, the APUSH **LEQ has one required prompt** with no choice, and all **three SAQs are required and sourced**. Period 2 comparison questions, such as comparing the Chesapeake with New England or the British empire with New Spain, are prime candidates for both. Practice writing **one specific similarity and one specific difference** with evidence for each.
      `
    },
    {
      id: 'apushcol5-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯

> "...when I know that the Colonies in general owe little or nothing to any care of ours, and that they are not squeezed into this happy form by the constraints of watchful and suspicious government, but that, through a wise and salutary neglect, a generous nature has been suffered to take her own way to perfection... I feel all the pride of power sink..."
>
> — Edmund Burke, member of Parliament, speech to the House of Commons on conciliation with America, March 22, 1775
      `,
      exercise: {
        questions: [
          {
            question: 'The pattern Burke describes as "salutary neglect" most directly contributed to which of the following before 1763?',
            options: [
              'The growth of colonial assemblies that held power over taxes and officials\' pay',
              'The creation of a single elected parliament for all of British North America',
              'The decline of Atlantic trade between the colonies and the British Isles',
              'The replacement of royal governors with officials chosen by colonial voters'
            ],
            correctAnswer: 0,
            explanation: 'Loose oversight let colonial assemblies build power over taxes and salaries, which became the basis of colonial self-government. There was no single colonial parliament, trade with Britain grew, and royal governors remained in place.'
          },
          {
            question: 'Which of the following best explains Burke\'s purpose in describing the colonies this way in 1775?',
            options: [
              'He urged Parliament to restore the Dominion of New England in every colony',
              'He urged Parliament to expand the Navigation Acts to cover all colonial goods',
              'He urged Parliament to grant the colonies independence as separate nations',
              'He urged Parliament to seek peace by respecting the colonies\' self-government'
            ],
            correctAnswer: 3,
            explanation: 'Burke spoke for conciliation on the eve of war, arguing that the colonies had thrived when left largely alone and should not be coerced. He did not propose new controls, and he sought reconciliation within the empire, not independence.'
          }
        ]
      }
    }
  ]
}
