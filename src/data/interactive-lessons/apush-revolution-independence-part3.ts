export const apushRevolutionIndependencePart3Data = {
  topicSlug: 'apush-revolution-independence',
  sections: [
    {
      id: 'apushrev3-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Revolution & Independence

**Part 3 of 7 — The Case for Resistance, Read Closely (1767–1776)**

---

| Section |
|---------|
| 📖 How the Argument Changed: Rights of Englishmen to Natural Rights |
| Source 1: John Dickinson, Letters from a Farmer (1767–1768) |
| The Machinery of Resistance, 1767–1775 |
| Source 2: Thomas Paine and a Loyalist Reply (1776) |
| Source 3: The Grievances of the Declaration |

> 🔑 **Key Concept:** Colonial leaders did not begin by demanding independence. Between 1765 and 1776 their argument moved in three steps: Parliament cannot tax us; Parliament has no authority over us at all; the king himself has broken the bond. Reading the sources in order shows that shift, which is exactly the kind of **change over time in ideas** the exam rewards.
      `
    },
    {
      id: 'apushrev3-shift',
      type: 'text' as const,
      content: `
## 📖 How the Argument Changed

| Stage | Years | Core Claim | Representative Text |
|---|---|---|---|
| **1. No taxation for revenue** | 1765–1770 | Parliament may regulate trade but may not tax colonists to raise revenue | Stamp Act Congress (1765); Dickinson, *Letters from a Farmer* (1767–1768) |
| **2. No parliamentary authority** | 1770–1775 | The colonies are bound to Britain only through the king; their own assemblies are their legislatures | Thomas Jefferson, *A Summary View of the Rights of British America* (1774); resolutions of the First Continental Congress (1774) |
| **3. Independence on natural-rights grounds** | 1775–1776 | The king has violated the people's rights, so they may abolish his government | Paine, *Common Sense* (January 1776); Declaration of Independence (July 1776) |

Notice two shifts happening together:

- **The target moved** from Parliament to the king. In 1774 colonial leaders still appealed to George III against Parliament. When the king declared the colonies in rebellion (August 1775) and Parliament banned trade with them (Prohibitory Act, December 1775), that appeal collapsed.
- **The justification moved** from the **rights of Englishmen** under the British constitution to **natural rights** that belong to all people. Natural-rights language let colonists justify leaving the empire altogether.
      `
    },
    {
      id: 'apushrev3-shift-check',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Why did colonial appeals to George III against Parliament collapse in 1775?',
            options: [
              'The king approved the Olive Branch Petition and pardoned its signers',
              'The king declared them in rebellion, and Parliament banned their trade',
              'The First Continental Congress voted to declare independence from Britain',
              'Colonial assemblies agreed to pay for British troops kept in America'
            ],
            correctAnswer: 1,
            explanation: 'In August 1775 George III declared the colonies in rebellion, and the Prohibitory Act of December 1775 banned trade with them, so the hope that the king would protect colonists from Parliament collapsed. The other choices did not happen: Congress declared independence in July 1776, and the assemblies never agreed to fund the army.'
          }
        ]
      }
    },
    {
      id: 'apushrev3-shift-2',
      type: 'text' as const,
      content: `
## Source 1: John Dickinson, *Letters from a Farmer in Pennsylvania* (1767–1768)

Parliament passed the **Townshend Acts** in 1767, taxing glass, lead, paint, paper and tea imported into the colonies. Charles Townshend expected colonists to accept them because some colonial writers had objected only to "internal" taxes such as the Stamp Act. Dickinson, a Philadelphia lawyer, published twelve letters in colonial newspapers to explain why these "external" duties were just as unconstitutional.

> "I have looked over every statute relating to these colonies, from their first settlement to this time; and I find every one of them founded on this principle, till the Stamp Act administration. All before, are calculated to regulate trade, and preserve or promote a mutually beneficial intercourse between the several constituent parts of the empire.... Here then, my dear countrymen, ROUSE yourselves, and behold the ruin hanging over your heads."
>
> — John Dickinson, *Letters from a Farmer in Pennsylvania*, Letter II, 1767

### Close Reading

| Feature | What It Does |
|---|---|
| "every statute... founded on this principle" | Grants Parliament its traditional power to **regulate trade**, which makes Dickinson sound moderate |
| "till the Stamp Act administration" | Locates the break in 1765: the problem is a new kind of law, not the empire itself |
| The distinction underneath | Not **internal vs. external** taxes, but **regulation vs. revenue**: a duty meant to raise money is a tax, whatever form it takes |
| "ROUSE yourselves" | Shifts from legal reasoning to a call to action; nonimportation followed |
| Persona of a "farmer" | A wealthy lawyer presents himself as a modest, sensible farmer to reach ordinary readers |

> 🔑 **AP Connection:** Dickinson later refused to sign the Declaration of Independence because he still hoped for reconciliation. That fact is a perfect sourcing point: his **point of view** was resistance **within** the empire, not revolution.
      `
    },
    {
      id: 'apushrev3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Source Practice: Dickinson** 🎯

> "I have looked over every statute relating to these colonies, from their first settlement to this time; and I find every one of them founded on this principle, till the Stamp Act administration. All before, are calculated to regulate trade..."
>
> — John Dickinson, 1767
      `,
      exercise: {
        questions: [
          {
            question: 'Dickinson\'s argument in the excerpt was most directly a response to which of the following?',
            options: [
              'Townshend duties on imported goods that were designed to raise revenue',
              'Royal orders that closed Boston harbor after the destruction of tea',
              'A proclamation barring colonial settlement west of the Appalachians',
              'Laws that required colonists to serve in the British army in Canada'
            ],
            correctAnswer: 0,
            explanation: 'The Townshend Acts of 1767 used import duties to raise revenue, and Dickinson answered that any duty meant for revenue was a tax. The Boston Port Act came in 1774, the Proclamation concerned land, and colonists were not conscripted into the British army.'
          },
          {
            question: 'Which of the following best describes the position Dickinson takes in the excerpt?',
            options: [
              'Parliament had never had any lawful authority over the colonies',
              'Parliament could regulate trade but could not tax for revenue',
              'Lower duty rates would make parliamentary taxes acceptable',
              'Parliament should give the colonies elected seats in Commons'
            ],
            correctAnswer: 1,
            explanation: 'Dickinson accepts a long history of trade regulation and objects only to laws designed to raise revenue. He does not deny all authority, he rejects revenue duties whatever their rate, and he does not ask for seats in Parliament.'
          }
        ]
      }
    },
    {
      id: 'apushrev3-machinery',
      type: 'text' as const,
      content: `
## The Machinery of Resistance, 1767–1775

Arguments mattered because colonists built **organizations** that turned them into action.

| Organization or Tactic | Years | How It Worked |
|---|---|---|
| **Nonimportation agreements** | 1765–1766, 1768–1770, 1774–1775 | Merchants pledged not to import British goods; committees published the names of violators |
| **Daughters of Liberty and homespun** | 1768–1770 | Women spun and wore colonial cloth and gave up imported tea, making consumer choices a political act |
| **Committees of correspondence** | Boston 1772; intercolonial network from 1773 | Shared news and coordinated responses among towns and colonies |
| **Continental Association** | 1774 | The First Continental Congress adopted a boycott of British goods enforced by elected local committees in towns and counties |

### Key Turning Points

- **Boston Massacre (March 5, 1770):** Troops sent to Boston in 1768 to enforce the Townshend Acts fired into a crowd, killing five. John Adams defended the soldiers in court, and most were acquitted, which shows that Patriot leaders still valued the rule of law.
- **Partial repeal (1770):** Parliament repealed all the Townshend duties except the tax on tea, keeping the principle as it had with the Declaratory Act.
- **Tea Act (1773):** Lowered the price of East India Company tea, but the remaining tax still applied. Colonists saw cheap tea as a bribe to accept parliamentary taxation.
- **Coercive Acts (1774):** Closed Boston harbor, altered the Massachusetts charter, and allowed royal officials accused of crimes to be tried elsewhere. Other colonies concluded that any charter could be revoked.

> 🔑 **AP Connection:** These organizations explain **how** resistance spread beyond elites. Local committees enforcing the Continental Association became, in effect, local governments, so by 1775 royal authority had already collapsed in much of the countryside.
      `
    },
    {
      id: 'apushrev3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Development to Its Stage of Argument** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Dickinson\'s distinction between regulating trade and raising revenue (1767–1768) belongs to stage ___',
            options: ['1: no taxation for revenue', '2: no parliamentary authority', '3: independence on natural rights', '0: loyal acceptance of all laws']
          },
          {
            label: 'Jefferson\'s claim that colonists owed allegiance only to the king, not to Parliament (1774), belongs to stage ___',
            options: ['3: independence on natural rights', '1: no taxation for revenue', '2: no parliamentary authority', '0: loyal acceptance of all laws']
          },
          {
            label: 'The claim that people may abolish a government that violates their unalienable rights (1776) belongs to stage ___',
            options: ['2: no parliamentary authority', '0: loyal acceptance of all laws', '1: no taxation for revenue', '3: independence on natural rights']
          }
        ],
        correctAnswers: ['1: no taxation for revenue', '2: no parliamentary authority', '3: independence on natural rights'],
        hint1: 'Dickinson still accepted Parliament\'s power over trade.',
        hint2: 'A Summary View denied Parliament any authority over the colonies.',
        hint3: 'Unalienable rights belong to all people, not just Englishmen.',
        explanation: 'Dickinson objected only to revenue taxes; Jefferson\'s Summary View denied Parliament\'s authority while still appealing to the king; the Declaration grounded independence in natural rights.'
      }
    },
    {
      id: 'apushrev3-paine',
      type: 'text' as const,
      content: `
## Source 2: Thomas Paine and a Loyalist Reply (1776)

### Thomas Paine, *Common Sense* (January 1776)

Paine had arrived in Philadelphia from England in late 1774. Part 6 examines his attack on monarchy; here the focus is his argument about **geography and interest**:

> "Small islands not capable of protecting themselves, are the proper objects for kingdoms to take under their care; but there is something very absurd, in supposing a continent to be perpetually governed by an island."
>
> — Thomas Paine, *Common Sense*, 1776

Paine made independence sound like **common sense**: plain words, everyday analogies, and an appeal to self-interest (Britain drags America into European wars; independence would open trade with all nations).

### Charles Inglis, *The True Interest of America Impartially Stated* (1776)

Inglis, an Anglican minister in New York, published one of the main Loyalist answers to Paine. His argument, adapted:

> Reconciliation would end a ruinous war, restore the colonies' trade under the protection of the British navy, and preserve the liberty colonists already enjoy under the British constitution. Independence would leave the colonies divided, exposed to foreign powers, and likely to fall into disorder.
>
> — Adapted summary of Charles Inglis, 1776
      `
    },
    {
      id: 'apushrev3-paine-2',
      type: 'text' as const,
      content: `
### Comparing the Two

| Question | Paine | Inglis |
|---|---|---|
| Is the British connection natural? | No: "a continent" cannot be "governed by an island" | Yes: it has brought protection and prosperity |
| What does trade require? | Freedom to trade with all nations | The British navy's protection |
| What is the greater danger? | Continued dependence and endless European wars | Disunity, foreign conquest and internal disorder |
| Intended audience | Ordinary colonists still hoping for reconciliation | The same audience, urged to hold back |

> 🔑 **AP Connection:** Comparing a Patriot and a Loyalist source on the **same question** is a strong DBQ move. It shows that independence was a contested choice in early 1776, not an inevitable outcome.

## Source 3: The Grievances of the Declaration

Most students remember only the preamble. The longest section is a list of charges against the king, each tied to a real policy:

| Grievance (Declaration, 1776) | Policy Behind It |
|---|---|
| "He has kept among us, in times of peace, Standing Armies without the Consent of our legislatures." | British troops kept in America after 1763 and sent to Boston in 1768 |
| "For imposing Taxes on us without our Consent" | Stamp Act, Townshend Acts, tea tax |
| "For depriving us in many cases, of the benefits of Trial by Jury" | Vice-admiralty courts under the Sugar Act |
| "For cutting off our Trade with all parts of the world" | Prohibitory Act, 1775 |

The grievances are addressed to "He," the king, never to Parliament by name. That choice reflects stage 2 of the argument: colonists claimed Parliament had never had authority over them, so only the king could have broken the bond.
      `
    },
    {
      id: 'apushrev3-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: Comparing Sources** 🎯

> "...there is something very absurd, in supposing a continent to be perpetually governed by an island."
>
> — Thomas Paine, *Common Sense*, January 1776
      `,
      exercise: {
        questions: [
          {
            question: 'Paine\'s argument in the excerpt was most directly intended to persuade which group?',
            options: [
              'Colonists who still hoped for reconciliation with Britain',
              'Members of Parliament who supported the Coercive Acts',
              'French officials weighing an alliance with the colonies',
              'Loyalist refugees who had already fled to Nova Scotia'
            ],
            correctAnswer: 0,
            explanation: 'In January 1776 many colonists, including members of Congress, still hoped for reconciliation, and Paine wrote to convert them. Parliament was not his audience, the French alliance came later, and the Loyalist exodus mostly followed the war.'
          },
          {
            question: 'A Loyalist such as Charles Inglis would most likely have answered Paine by arguing that',
            options: [
              'the king had already let the colonies elect members of Parliament',
              'the British navy protected colonial trade that independence would leave exposed',
              'the colonies were too small and too poor to carry on any overseas trade at all',
              'the Continental Congress had no members from the colonies south of Virginia'
            ],
            correctAnswer: 1,
            explanation: 'Inglis stressed the protection the empire gave colonial trade and the dangers of disunity. The king granted no seats in Parliament, colonial trade was large and growing, and the southern colonies did send delegates to Congress.'
          },
          {
            question: 'The fact that the Declaration\'s grievances are addressed to the king rather than to Parliament best reflects which development?',
            options: [
              'The colonists\' belief that Parliament had always been their lawful legislature',
              'The colonial claim that Parliament had no rightful authority over the colonies',
              'An agreement with Parliament to share blame for colonial policies equally',
              'A royal decision to dissolve Parliament in 1775 and rule by decree alone'
            ],
            correctAnswer: 1,
            explanation: 'By 1774–1776 Patriot leaders argued that the colonies were tied to Britain only through the Crown, so the king alone could break that tie. Parliament was never dissolved, and no such blame-sharing agreement existed.'
          }
        ]
      }
    }
  ]
}
