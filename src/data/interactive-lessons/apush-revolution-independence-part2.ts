export const apushRevolutionIndependencePart2Data = {
  topicSlug: 'apush-revolution-independence',
  sections: [
    {
      id: 'apushrev2-intro',
      type: 'text' as const,
      content: `
# 🇺🇸 Revolution & Independence

**Part 2 of 7 — From Imperial Victory to Imperial Crisis, 1754–1766**

---

| Section |
|---------|
| 📖 The Seven Years' War in North America |
| Winning the War, Losing the Peace: Debt, Pontiac and the Proclamation |
| Source Study: The Proclamation of 1763 |
| Grenville's Program and the Constitutional Argument |
| The Stamp Act Crisis and the Declaratory Act |

> 🔑 **Key Concept:** Key Concept 3.1 explains the Revolution as the result of a change in British policy after 1763. Part 1 listed the acts. This part explains the **mechanism**: why a war Britain won left it needing colonial revenue, and why colonists answered with a constitutional argument about representation rather than a simple complaint about cost.
      `
    },
    {
      id: 'apushrev2-war',
      type: 'text' as const,
      content: `
## 📖 The Seven Years' War in North America (1754–1763)

### How It Started

Britain and France both claimed the Ohio River Valley, where Native nations such as the Shawnee, Delaware and Mingo lived and traded with both empires. In 1754 Virginia sent a young militia officer, George Washington, to challenge the French at the forks of the Ohio. His force was defeated at Fort Necessity in July 1754. The fighting in North America began two years before Britain and France formally declared war in 1756, when the conflict became a global struggle fought in Europe, India, Africa and the Caribbean.

### The Albany Congress (1754)

While Washington fought in the Ohio country, delegates from seven colonies met at Albany, New York, to secure the alliance of the Haudenosaunee (Iroquois) and to plan a common defense. Benjamin Franklin proposed the **Albany Plan of Union**: a colonial "grand council" with power over defense, Native relations and western lands. Franklin had already printed his "Join, or Die" cartoon, a snake cut into pieces labeled with colonial names, in the *Pennsylvania Gazette* in May 1754.

Every colonial assembly that considered the plan **rejected** it, and the Crown never approved it. Assemblies guarded their own taxing power too closely to share it.

> 🔑 **AP Connection:** The Albany Plan is a favorite **continuity** example. Colonial jealousy of local power defeated union in 1754, and the same instinct later made the Articles of Confederation weak. What changed by 1774 was a shared enemy.
      `
    },
    {
      id: 'apushrev2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The rejection of the Albany Plan of Union by colonial assemblies in 1754 best illustrates which of the following?',
            options: [
              'Each colony wanted to keep firm control over its own taxes and defense',
              'Colonial leaders refused to fight France in the Ohio Valley',
              'Parliament had already created a single government for the colonies',
              'Haudenosaunee leaders demanded that the colonies stay divided'
            ],
            correctAnswer: 0,
            explanation: 'Assemblies refused to hand taxing and military power to a common council, showing strong local loyalties. Colonists did fight France, Parliament had created no union, and the Haudenosaunee did not demand colonial disunity.'
          }
        ]
      }
    },
    {
      id: 'apushrev2-war-2',
      type: 'text' as const,
      content: `
### How Britain Won

| Phase | Events | Explanation |
|---|---|---|
| **French advantage (1754–1757)** | Braddock's defeat near Fort Duquesne (1755); French victories with Native allies | France had stronger alliances with Native nations, built through trade and intermarriage |
| **Turning point (1757–1760)** | William Pitt pours British money and troops into America and reimburses colonial expenses; Louisbourg (1758), Quebec (1759), Montreal (1760) fall | British naval power and spending overwhelmed a thinly populated New France |
| **Peace (1763)** | **Treaty of Paris**: France gives Canada and its lands east of the Mississippi to Britain; Spain gives Florida to Britain; France had already passed Louisiana west of the Mississippi to Spain (1762) | France is removed from mainland North America |

### Effects on Colonial Attitudes

- Many colonists took pride in British victory, but some resented British officers' contempt for colonial troops.
- Colonial soldiers learned how differently British regulars were treated and disciplined.
- With France gone, colonists no longer needed British protection against a French threat on their border.
      `
    },
    {
      id: 'apushrev2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Concept Check** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following most directly helped Britain win the war in North America after 1757?',
            options: [
              'Heavy British spending on regular troops and ships under William Pitt',
              'A Haudenosaunee alliance with France that collapsed in 1756',
              'The arrival of Spanish troops to defend British forts in Ohio',
              'A colonial union created by the Albany Plan to raise armies'
            ],
            correctAnswer: 0,
            explanation: 'Pitt committed British money and regular troops on a massive scale and reimbursed colonial expenses, which turned the war. Spain fought against Britain late in the war, and the Albany Plan was never adopted.'
          }
        ]
      }
    },
    {
      id: 'apushrev2-peace',
      type: 'text' as const,
      content: `
## Winning the War, Losing the Peace

### Problem 1: Debt

Britain's national debt nearly doubled during the war, to roughly £130 million. British taxpayers already paid far more per person than colonists did. Keeping about 10,000 soldiers in North America after 1763 added a new annual cost. To ministers in London, asking colonists to pay part of the cost of their own defense seemed fair.

### Problem 2: Native Resistance

With France gone, British commander Jeffery Amherst cut back the diplomatic gifts of ammunition and goods that Native allies expected, and settlers pushed into the Ohio country. In 1763 a coalition of Native nations, often associated with the Odawa (Ottawa) leader **Pontiac** and inspired in part by the Delaware prophet Neolin's call to reject European ways, attacked British forts across the Great Lakes region and captured most of them. **Pontiac's War** (1763–1766) showed Britain that unregulated settlement meant expensive frontier wars.

### Problem 3: Governing a Larger Empire

Britain now ruled French Catholics in Quebec, Spanish Florida, and a vast interior. The era of **salutary neglect**, in which Britain loosely enforced trade laws, ended because the empire was now too large and too expensive to leave loosely managed.
      `
    },
    {
      id: 'apushrev2-peace-2',
      type: 'text' as const,
      content: `
## Source Study: The Proclamation of 1763

> "And whereas it is just and reasonable, and essential to our Interest, and the Security of our Colonies, that the several Nations or Tribes of Indians with whom We are connected, and who live under our Protection, should not be molested or disturbed in the Possession of such Parts of Our Dominions and Territories as, not having been ceded to or purchased by Us, are reserved to them, or any of them, as their Hunting Grounds..."
>
> — Royal Proclamation of October 7, 1763

| Element | Analysis |
|---|---|
| **Historical context** | Issued during Pontiac's War, months after the Treaty of Paris |
| **Purpose** | To prevent costly frontier wars by drawing a line along the Appalachian crest and reserving land west of it for Native nations |
| **Point of view** | The Crown's imperial view: Native nations are "under our Protection" and the land is part of "Our Dominions" |
| **Audience** | Colonial governors, land speculators and settlers, who were forbidden to grant or buy land beyond the line |

### Why Colonists Resented It

Land speculators (including George Washington) and would-be settlers had expected the war to **open** the West. The Proclamation seemed to close it. Settlers crossed the line anyway, and Britain could not enforce it, but the grievance remained.
      `
    },
    {
      id: 'apushrev2-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) Name the Odawa leader associated with the 1763 Native war against British forts in the Great Lakes region.

2) Name the 1754 proposal by Benjamin Franklin for a colonial grand council.

3) What term describes Britain's earlier policy of loosely enforcing trade laws in the colonies?

Use the standard name or term.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['Pontiac', 'Albany Plan', 'salutary neglect'],
        acceptableAnswers: [['Chief Pontiac'], ['Albany Plan of Union', 'Albany Plan of Union of 1754', 'Plan of Union'], []],
        hint1: 'The war is named after him; he led attacks near Detroit.',
        hint2: 'Named after the New York town where delegates met.',
        hint3: 'Two words; the first means "beneficial."',
        explanation: 'Pontiac led one of the Native coalitions in the 1763 war named for him. The Albany Plan of Union (1754) proposed a grand council for defense and western affairs. Salutary neglect described loose enforcement of trade laws before 1763.'
      }
    },
    {
      id: 'apushrev2-grenville',
      type: 'text' as const,
      content: `
## Grenville's Program and the Constitutional Argument

Prime Minister George Grenville's ministry (1763–1765) set out to raise revenue and enforce the rules:

| Measure | Year | What It Did | Why It Mattered |
|---|---|---|---|
| **Sugar Act** | 1764 | **Cut** the duty on foreign molasses from 6 to 3 pence per gallon, but enforced it, and sent smugglers to vice-admiralty courts without juries | Its stated purpose was to raise revenue, not just regulate trade |
| **Currency Act** | 1764 | Barred colonies from issuing paper money as legal tender | Deepened a postwar recession |
| **Quartering Act** | 1765 | Required colonial assemblies to supply British troops with barracks and provisions | Seemed to tax colonists through their own legislatures |
| **Stamp Act** | 1765 | Required stamps on newspapers, legal documents, licenses, pamphlets and playing cards | Taxed almost every literate colonist directly |
      `
    },
    {
      id: 'apushrev2-grenville-2',
      type: 'text' as const,
      content: `
### Two Theories of Representation

| | British View: Virtual Representation | Colonial View: Actual Representation |
|---|---|---|
| **Core idea** | Every member of Parliament represents the whole empire, so colonists are represented even though they elect no members | Only representatives the people actually elect can consent to taxes |
| **Evidence offered** | Most Englishmen could not vote either, yet they were represented | Colonial assemblies had taxed colonists for over a century |
| **Key text** | Thomas Whately, a Treasury official, argued in 1765 (adapted) that colonists were in the same position as the many Englishmen who elected no members | Stamp Act Congress resolutions, October 1765 |

The colonial position, in the Stamp Act Congress's own words:

> "That it is inseparably essential to the freedom of a people, and the undoubted right of Englishmen, that no taxes be imposed on them, but with their own consent, given personally, or by their representatives. That the people of these colonies are not, and from their local circumstances cannot be, represented in the House of Commons in Great-Britain."
>
> — Declaration of Rights and Grievances, Stamp Act Congress, October 19, 1765

### Read the Argument Carefully

- The colonists claimed the **"rights of Englishmen,"** not universal natural rights. In 1765 the argument was about the British constitution.
- They did **not** ask for seats in Parliament. "From their local circumstances cannot be" represented means distance made real representation impossible, so only colonial assemblies could tax them.
- They accepted Parliament's authority over trade. The dispute was over **taxation for revenue**.
      `
    },
    {
      id: 'apushrev2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Source Practice** 🎯

> "That the people of these colonies are not, and from their local circumstances cannot be, represented in the House of Commons in Great-Britain."
>
> — Stamp Act Congress, October 19, 1765
      `,
      exercise: {
        questions: [
          {
            question: 'The resolution was most directly a response to which British argument?',
            options: [
              'Virtual representation of colonists in Parliament',
              'Royal ownership of all lands west of the Appalachians',
              'Parliamentary regulation of colonial trade in molasses',
              'Military rule over Quebec and the former French lands'
            ],
            correctAnswer: 0,
            explanation: 'The resolution denies that colonists were or could be represented in the Commons, which directly rejects the claim that every member represented the whole empire. The Congress did not dispute trade regulation, and western lands and Quebec were separate issues.'
          },
          {
            question: 'Which of the following best describes the goal of the delegates who approved the resolution?',
            options: [
              'To gain elected seats for colonists in the House of Commons',
              'To win repeal and remain loyal subjects of the Crown',
              'To declare the colonies independent of Great Britain',
              'To end Parliament\'s power to regulate colonial trade'
            ],
            correctAnswer: 1,
            explanation: 'The delegates professed loyalty to the king and sought repeal of the Stamp Act on constitutional grounds. They said colonists could not be represented in the Commons, so they did not seek seats, and independence was not on the agenda in 1765.'
          }
        ]
      }
    },
    {
      id: 'apushrev2-crisis',
      type: 'text' as const,
      content: `
## The Stamp Act Crisis and the Declaratory Act

### Three Kinds of Resistance

| Type | Example | Effect |
|---|---|---|
| **Institutional** | Virginia Resolves (May 1765); Stamp Act Congress in New York (October 1765, nine colonies) | First coordinated intercolonial protest |
| **Economic** | Merchants in New York, Philadelphia and Boston signed **nonimportation** agreements | British exports to the colonies fell; British merchants lobbied for repeal |
| **Popular and crowd action** | Boston crowds hanged an effigy of stamp distributor Andrew Oliver and wrecked his office (August 14, 1765); Sons of Liberty groups formed | Every stamp distributor resigned or was forced out before the act took effect on November 1, 1765 |

### The Outcome, March 1766

A new ministry under Lord Rockingham **repealed** the Stamp Act. On the same day, Parliament passed the **Declaratory Act**, which stated that Parliament had

> "full power and authority to make laws and statutes of sufficient force and validity to bind the colonies and people of America, subjects of the crown of Great Britain, in all cases whatsoever."
>
> — Declaratory Act, March 18, 1766

### Causation Chain to Memorize

**War debt and frontier costs** → **Grenville's revenue program** → **Stamp Act (1765)** → **constitutional objection plus economic and crowd pressure** → **repeal with the Declaratory Act (1766)** → the core question is unresolved: can Parliament tax the colonies or not?

> 🔑 **AP Connection:** The Declaratory Act explains why the crisis returned with the Townshend Acts in 1767. Repeal settled the **policy**; the Declaratory Act kept the **principle**. An LEQ on the causes of the Revolution earns more credit for tracing this unresolved principle than for listing acts in order.
      `
    },
    {
      id: 'apushrev2-applied',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Causation Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which of the following most directly led Parliament to seek new revenue from the colonies after 1763?',
            options: [
              'Colonial demands that Britain withdraw its troops from Boston',
              'War debt and the cost of a standing army in North America',
              'The loss of Caribbean sugar islands to France in the peace treaty',
              'A collapse in tobacco prices that ruined Virginia planters'
            ],
            correctAnswer: 1,
            explanation: 'The war roughly doubled Britain\'s debt, and garrisoning North America after 1763 added new costs, so ministers looked to the colonies for revenue. Troops were not stationed in Boston until 1768, and Britain did not lose its sugar islands.'
          },
          {
            question: 'The passage of the Declaratory Act alongside the repeal of the Stamp Act in 1766 is best understood as evidence that Parliament',
            options: [
              'accepted the colonial argument that only colonial assemblies could tax colonists',
              'gave up the unpopular policy but kept its claim to supreme authority over the colonies',
              'planned to grant the colonies seats in the House of Commons within a decade',
              'intended to hand control of colonial trade to the Stamp Act Congress delegates'
            ],
            correctAnswer: 1,
            explanation: 'Parliament repealed the unpopular tax but declared its power to bind the colonies "in all cases whatsoever." That is the opposite of accepting the colonial argument, and Parliament offered neither seats nor control of trade.'
          }
        ]
      }
    }
  ]
}
