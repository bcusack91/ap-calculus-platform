export const englitCharacterSettingPart3Data = {
  topicSlug: 'englit-character-setting',
  sections: [
    {
      id: 'englitch3-intro',
      type: 'text' as const,
      content: `
# 🏛️ Character and Setting

**Part 3 of 7 — Setting as a Social World**

---

| Section |
|---------|
| 📖 Setting as a Set of Rules |
| Close Reading: The Fog and the Court in *Bleak House* |
| Close Reading: Raveloe's Unwritten Laws |
| Close Reading: Starkfield's Arithmetic |
| Writing About a Social Setting |

> 🔑 **Key Concept:** Short Fiction I (Part 3) showed that setting includes a story's values as well as its time and place. This part goes further. In a novel, a setting is often a **system**: an economy, a legal institution, a class order and a set of community norms. Skills **2.A** and **2.B** ask you to identify the details that build that system and explain its **function**: what it permits, what it punishes and what it costs the characters who live inside it.
`
    },
    {
      id: 'englitch3-rules',
      type: 'text' as const,
      content: `
## 📖 Setting as a Set of Rules

Every fictional world has rules, stated or unstated. A useful question for any passage is: **what would happen to a character who broke them?**

| Pressure | Includes | Questions to ask |
|---|---|---|
| **Economic** | Money, debt, work, property, who can afford to leave | Who owns what? What does a choice cost? |
| **Legal and institutional** | Courts, churches, schools, inheritance | Which institution has power over people's lives, and does it use it well? |
| **Class and rank** | Birth, title, manners, the gap between gentry and workers | Who is looked up to, and on what grounds? |
| **Community norms** | Custom, gossip, suspicion of outsiders, religious habit | What does the community talk about? Whom does it exclude? |

### From rule to choice

Social setting matters to an interpretation when you can trace a chain:

**rule of the place → pressure on a character → choice the character makes → what the choice reveals**

A list of setting details is only the first link. The essay point lies in the last two.

> 💡 The rules of a fictional world come from the text, not from a history lecture. You do not need to know Victorian law to read *Bleak House*. The novel tells you everything it wants you to know about its court.
`
    },
    {
      id: 'englitch3-rules-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student writes, "In the village, everyone attends church, gossip spreads fast, and outsiders are distrusted." According to the lesson, the most useful next step is to`,
            options: [
              `add more details about the village's customs so the list is complete`,
              `show how one of these norms pressures a character into a revealing choice`,
              `research the real laws of the period in which the novel happens to be set`,
              `sort each detail into the economic, legal, class or community category`
            ],
            correctAnswer: 1,
            explanation: `The lesson's chain runs from rule to pressure to choice to what the choice reveals, and it says a list of setting details is only the first link. More details or neater categories still stop at that first link, and the tip says the rules come from the text, not from outside history.`
          }
        ]
      }
    },
    {
      id: 'englitch3-chancery',
      type: 'text' as const,
      content: `
## Close Reading: The Fog and the Court in *Bleak House*

Charles Dickens opens *Bleak House* on a November afternoon in London. The first paragraphs read like a weather report, until the weather arrives at an institution.

> Fog everywhere. Fog up the river, where it flows among green aits and meadows; fog down the river, where it rolls defiled among the tiers of shipping and the waterside pollutions of a great (and dirty) city. Fog on the Essex marshes, fog on the Kentish heights. ... Fog in the eyes and throats of ancient Greenwich pensioners, wheezing by the firesides of their wards; fog in the stem and bowl of the afternoon pipe of the wrathful skipper, down in his close cabin; fog cruelly pinching the toes and fingers of his shivering little 'prentice boy on deck.
>
> The raw afternoon is rawest, and the dense fog is densest, and the muddy streets are muddiest near that leaden-headed old obstruction, appropriate ornament for the threshold of a leaden-headed old corporation, Temple Bar. And hard by Temple Bar, in Lincoln's Inn Hall, at the very heart of the fog, sits the Lord High Chancellor in his High Court of Chancery.
>
> — Charles Dickens, *Bleak House*, 1852–53

| Detail | What it does |
|---|---|
| "Fog everywhere" and the repeated "Fog ... fog ..." | The fog reaches river and marsh, old pensioners and an apprentice boy: no place or person escapes |
| "rawest ... densest ... muddiest near ... Temple Bar" | Three superlatives steer the reader toward one spot, as if the fog had a source |
| "leaden-headed old obstruction" | Temple Bar, an old gateway, is mocked as dull and in the way, like the "corporation" it guards |
| "at the very heart of the fog, sits the Lord High Chancellor" | The weather turns out to be a picture of an institution: the court is the center of the confusion |
`
    },
    {
      id: 'englitch3-chancery-2',
      type: 'text' as const,
      content: `
The Court of Chancery handled disputes over wills, trusts and property. Dickens's narrator describes its lawyers "groping knee-deep in technicalities, running their goat-hair and horsehair warded heads against walls of words." Then he names the case at the center of the novel:

> Jarndyce and Jarndyce drones on. This scarecrow of a suit has, in course of time, become so complicated that no man alive knows what it means. ... Innumerable children have been born into the cause; innumerable young people have married into it; innumerable old people have died out of it.

Here the setting is not a place at all but a lawsuit, and people are born, married and buried inside it. The narrator reports the warning honest lawyers give: "Suffer any wrong that can be done you rather than come here!" When characters in this novel are drawn into the suit, the setting has already decided much of what will happen to them.
`
    },
    {
      id: 'englitch3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The repetition of "fog" in the paragraph beginning "Fog everywhere" primarily serves to`,
            options: [
              `establish the exact season in which the novel's action begins`,
              `present a condition that reaches all places and all sorts of people`,
              `contrast the clean countryside with the polluted streets of the city`,
              `suggest that the narrator has lost his way somewhere in London`
            ],
            correctAnswer: 1,
            explanation: `The fog covers the river, the marshes and the heights, and it reaches pensioners, a skipper and a boy, so the repetition builds a condition no one escapes. The season is given elsewhere, the marshes and heights are fogged too, and the narrator is never lost.`
          },
          {
            question: `By placing the Lord High Chancellor "at the very heart of the fog," the narrator suggests that`,
            options: [
              `the court is the center of the confusion the weather pictures`,
              `the Chancellor suffers from London's weather like everyone else`,
              `Londoners find their only shelter from the fog in the court`,
              `the Chancellor works on bravely despite very harsh conditions`
            ],
            correctAnswer: 0,
            explanation: `The superlatives lead to Chancery, and the fog that clogs the city becomes an image of a court lost in "technicalities." The narrator does not pity the Chancellor, offers no shelter in the court, and does not praise his diligence.`
          },
          {
            question: `The sentence "Innumerable children have been born into the cause; innumerable young people have married into it; innumerable old people have died out of it" chiefly emphasizes`,
            options: [
              `the large size of the Jarndyce family`,
              `the court's tender care for its wards`,
              `a suit that has become a whole lifetime's world`,
              `the speed with which the case nears its verdict`
            ],
            correctAnswer: 2,
            explanation: `The parallel clauses run from birth through marriage to death, so the lawsuit becomes the setting of entire lives. The sentence is about the suit rather than family size, it shows no care for wards, and the case "drones on" with no verdict in sight.`
          }
        ]
      }
    },
    {
      id: 'englitch3-raveloe',
      type: 'text' as const,
      content: `
## Close Reading: Raveloe's Unwritten Laws

*Silas Marner* is set "in the early years of this century," that is, the early 1800s, and George Eliot's narrator writes from decades later. Before Silas appears, she describes the kind of community he will live in.

> No one knew where wandering men had their homes or their origin; and how was a man to be explained unless you at least knew somebody who knew his father and mother? ... All cleverness, whether in the rapid use of that difficult instrument the tongue, or in some other art unfamiliar to villagers, was in itself suspicious ... In this way it came to pass that those scattered linen-weavers—emigrants from the town into the country—were to the last regarded as aliens by their rustic neighbours, and usually contracted the eccentric habits which belong to a state of loneliness.
>
> — George Eliot, *Silas Marner*, 1861

Raveloe itself lies "in a snug well-wooded hollow, quite an hour's journey on horseback from any turnpike, where it was never reached by the vibrations of the coach-horn, or of public opinion."

| Unwritten rule | Evidence | Effect on Silas |
|---|---|---|
| A man is known by his family | "somebody who knew his father and mother" | Silas, who came from "an unknown region called 'North'ard'," cannot be placed at all |
| Skill is suspect | "All cleverness ... was in itself suspicious" | His trade itself marks him as strange |
| Outsiders stay outsiders | weavers "were to the last regarded as aliens" | No length of good behavior will make him a neighbor |
| The village is sealed off | "never reached by ... the coach-horn, or of public opinion" | Old customs and superstitions survive untouched |

Notice the causal chain in the last sentence of the excerpt: the villagers' distrust comes first, and the weavers then "contracted the eccentric habits which belong to a state of loneliness." The community helps produce the strangeness it fears. That is a claim about setting **and** character at once.

The narrator's irony also shapes this social world. Raveloe's leading farmers are "several chiefs in Raveloe who could farm badly quite at their ease," who draw enough from "their bad farming, in those war times, to live in a rollicking fashion." The rank order of the village is real, but the narrator does not pretend it rests on merit.
`
    },
    {
      id: 'englitch3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Pressure** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `"Farm and mill were mortgaged to the limit of their value" (*Ethan Frome*) shows ___`,
            options: ['economic pressure', 'a legal institution', 'a community norm', 'class rank']
          },
          {
            label: `Jarndyce and Jarndyce "has, in course of time, become so complicated that no man alive knows what it means" (*Bleak House*) shows ___`,
            options: ['a legal institution', 'economic pressure', 'a community norm', 'class rank']
          },
          {
            label: `"How was a man to be explained unless you at least knew somebody who knew his father and mother?" (*Silas Marner*) shows ___`,
            options: ['a community norm', 'a legal institution', 'economic pressure', 'class rank']
          }
        ],
        correctAnswers: ['economic pressure', 'a legal institution', 'a community norm'],
        hint1: 'A mortgage is a debt on property.',
        hint2: 'A lawsuit belongs to a court.',
        hint3: 'An unwritten village habit of judging strangers.',
        explanation: 'Ethan\'s mortgage is an economic trap, Jarndyce and Jarndyce belongs to the legal institution of Chancery, and Raveloe\'s need to know a man\'s parents is an unwritten community norm.'
      }
    },
    {
      id: 'englitch3-starkfield',
      type: 'text' as const,
      content: `
## Close Reading: Starkfield's Arithmetic

In Part 2, Harmon Gow said, "Most of the smart ones get away." *Ethan Frome* shows exactly why Ethan cannot. The narrator first describes the village after a hard winter:

> I began to understand why Starkfield emerged from its six months' siege like a starved garrison capitulating without quarter.
>
> — Edith Wharton, *Ethan Frome*, 1911

Years earlier, Ethan, in love with his wife's young cousin Mattie, sits down to write a farewell note to his wife Zeena and do the sums of escape. Wharton gives us his reasoning:

> Farm and mill were mortgaged to the limit of their value, and even if she found a purchaser—in itself an unlikely chance—it was doubtful if she could clear a thousand dollars on the sale. ... Borrowing was out of the question: six months before he had given his only security to raise funds for necessary repairs to the mill, and he knew that without security no one at Starkfield would lend him ten dollars. The inexorable facts closed in on him like prison-warders handcuffing a convict. There was no way out—none. He was a prisoner for life, and now his one ray of light was to be extinguished.

| Rule of the place | Pressure on Ethan | Result |
|---|---|---|
| Long winters and isolation | After his mother's death he dreads being alone on the farm | He asks Zeena to stay and marries her; he later thinks it "would not have happened if his mother had died in spring instead of winter" |
| Mortgaged land and a poor market | The farm cannot be sold for enough to provide for Zeena | Leaving would abandon her "destitute" |
| No credit "without security" | He cannot borrow even the fare West | Escape with Mattie is impossible on money alone |
| Duty: "Somebody had to stay" | He is the only one left to care for the family | Staying feels like the only decent choice |
`
    },
    {
      id: 'englitch3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯

Use the *Ethan Frome* passages above.
      `,
      exercise: {
        questions: [
          {
            question: `The simile "like prison-warders handcuffing a convict" presents Ethan's situation as`,
            options: [
              `a punishment he has earned through some wrong done to Zeena`,
              `a temporary hardship that steady work will soon relieve`,
              `a trap that Zeena has deliberately set to keep him home`,
              `a confinement imposed by facts rather than by any person`
            ],
            correctAnswer: 3,
            explanation: `The warders are "the inexorable facts" of mortgage, credit and cost, so the prison is made of circumstance. Ethan has committed no crime, the sentence is "for life" rather than temporary, and the facts, not Zeena, close in on him.`
          },
          {
            question: `The image of Starkfield emerging from winter "like a starved garrison capitulating without quarter" primarily characterizes the village as`,
            options: [
              `proud of its history of resistance`,
              `eager to welcome spring's visitors`,
              `worn down by a long, losing struggle with its climate`,
              `unaware of how harsh its own winters are`
            ],
            correctAnswer: 2,
            explanation: `A garrison that surrenders "starved" and "without quarter" has fought and lost, so winter is an enemy that defeats the village every year. The image is military but not proud, it says nothing of visitors, and the villagers know their winters well.`
          }
        ]
      }
    },
    {
      id: 'englitch3-starkfield-2',
      type: 'text' as const,
      content: `
### The rules narrow choices; they do not make them

Ethan does set off to borrow money from the kindly Hales. Then he stops: "He was planning to take advantage of the Hales' sympathy to obtain money from them on false pretences." He "turned and walked slowly back to the farm."

The place has made escape hard, but the decisive refusal is his own conscience. A strong reading holds both: Starkfield builds the prison, and Ethan's decency locks the door from inside.
`
    },
    {
      id: 'englitch3-quiz2-2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯

Use the *Ethan Frome* passages above.
      `,
      exercise: {
        questions: [
          {
            question: `Ethan's decision to turn back rather than borrow from the Hales "on false pretences" suggests that`,
            options: [
              `his own conscience helps to hold him on the farm`,
              `he has stopped caring for Mattie and what will become of her`,
              `the Hales have already refused to lend him the money he needs`,
              `he fears that Zeena would discover the loan and punish him`
            ],
            correctAnswer: 0,
            explanation: `He stops because he sees he would be deceiving "two kindly people who had pitied him," so a moral choice works alongside the economic trap. His feeling for Mattie has not changed, he never asks the Hales, and Zeena's reaction plays no part in his reasoning.`
          }
        ]
      }
    },
    {
      id: 'englitch3-writing',
      type: 'text' as const,
      content: `
## Writing About a Social Setting

| Setting as background | Setting as system |
|---|---|
| "The novel is set in a poor New England village." | "Starkfield's debts and winters turn every route out into a calculation Ethan cannot win." |
| "*Bleak House* begins in a foggy London." | "Dickens's fog thickens toward Chancery until weather and institution are one, so the court seems to cloud the whole city." |
| "Raveloe is a small village." | "Raveloe's distrust of anyone whose parents it cannot name helps make Silas the recluse it suspects him of being." |

A model thesis built on the chain from rule to choice:

> In *Ethan Frome*, Starkfield is less a backdrop than a set of terms, debt, distance and duty, under which every choice Ethan makes is priced, so that his tragedy belongs as much to the place as to the man, though the novel never lets the place make his final choice for him.

### Common Misconceptions

- **"Social setting means historical background."** Use the rules the text supplies. Outside history can situate an argument (one route to Row C), but it cannot replace evidence from the passage.
- **"Setting determines everything."** Settings press; characters still choose. Ethan's turn back from the Hales is a choice.
- **"Social setting is only about class."** Law, debt, religion, gossip and custom are all part of a social world.
- **"Fog is just fog."** When a physical detail is placed at the center of an institution, ask what it says about that institution.

> 🔑 **AP Connection:** Prose passages often open by describing a community before introducing a character. Ask what rules that opening sets up; the character who follows will usually test, obey or break them.
`
    }
  ]
}
