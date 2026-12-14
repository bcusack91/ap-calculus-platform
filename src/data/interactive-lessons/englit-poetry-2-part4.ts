export const englitPoetry2Part4Data = {
  topicSlug: 'englit-poetry-2',
  sections: [
    {
      id: 'englitpo4-intro',
      type: 'text' as const,
      content: `
# 🌙 Poetry Analysis II

**Part 4 of 7 — Extended Metaphor, Conceit, Personification and Synecdoche**

---

| Section |
|---------|
| 📖 Beyond the Single Comparison |
| Donne's Compasses: A Metaphysical Conceit |
| Synecdoche and Metonymy |
| Dickinson's Courteous Death: Personification |
| Writing About Extended Figures |

> 🔑 **Key Concept:** Skill **6.B** asks you to explain the function of a metaphor, including one extended across many lines, and skill **6.C** asks you to explain the function of personification. Poetry Analysis I covered simile, metaphor, tenor and vehicle. This part follows comparisons that are sustained, surprising or built on a part of the thing itself.
`
    },
    {
      id: 'englitpo4-terms',
      type: 'text' as const,
      content: `
## 📖 Beyond the Single Comparison

| Figure | Definition | Example |
|---|---|---|
| **Extended metaphor** | A metaphor developed across several lines, a stanza or a whole poem | Death as a gentleman driving a carriage, through all of Dickinson's poem |
| **Conceit** | A striking, elaborate comparison between two things that seem very unlike | Two souls compared to the legs of a drawing compass |
| **Metaphysical conceit** | A conceit worked out through ingenious, step-by-step argument; associated with Donne and poets like him in the early 1600s | Donne's compasses, which he extends through three stanzas of logic |
| **Petrarchan conceit** | A conventional, exaggerated comparison praising a beloved (eyes like suns, lips like coral) | The very clichés Shakespeare's Sonnet 130 mocks |
| **Personification** | Giving human qualities, actions or feelings to something not human | "He kindly stopped for me," said of Death |
| **Synecdoche** | A part stands for the whole (or the whole for a part) | "eyes, lips, and hands" for physical presence |
| **Metonymy** | Something closely associated stands for the thing itself | "the crown" for the monarchy |

### How to Tell an Ordinary Metaphor From a Conceit

A metaphor like "my love is a rose" uses a familiar link: beauty. A conceit surprises you first ("how can lovers be a pair of compasses?") and then wins you over by working out the comparison point by point. The pleasure of a conceit is the pleasure of an argument that should not work but does.
`
    },
    {
      id: 'englitpo4-terms-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the sentence "The captain ordered all hands on deck," the word "hands" works as`,
            options: [
              `metonymy, since something associated with sailors stands for them`,
              `a conceit, since it compares sailors to something very unlike them`,
              `personification, since the hands are given human actions to perform`,
              `synecdoche, since a part of each sailor stands for the whole person`
            ],
            correctAnswer: 3,
            explanation: `Hands are a part of each sailor, so the part stands for the whole, which is synecdoche. Metonymy would use something merely associated with sailors, as "the crown" stands for the monarchy, not a part of the thing itself.`
          }
        ]
      }
    },
    {
      id: 'englitpo4-donne',
      type: 'text' as const,
      content: `
## Donne's Compasses: A Metaphysical Conceit

In "A Valediction: Forbidding Mourning" a speaker who must travel tells his beloved not to grieve. (Original spelling, from H. J. C. Grierson's 1912 edition.) First he dismisses ordinary lovers:

> Dull sublunary lovers love
> (Whose soule is sense) cannot admit
> Absence, because it doth remove
> Those things which elemented it.

"Sublunary" means beneath the moon, which in older astronomy was the realm of change and decay. Such lovers' love is made of the senses, so absence destroys it. The speaker's love is different:

> But we by a love, so much refin'd,
> That our selves know not what it is,
> Inter-assured of the mind,
> Care lesse, eyes, lips, and hands to misse.
>
> Our two soules therefore, which are one,
> Though I must goe, endure not yet
> A breach, but an expansion,
> Like gold to ayery thinnesse beate.

**First comparison: beaten gold.** Gold can be hammered into a sheet so thin it seems like air without ever breaking. So their parting is "not yet / A breach, but an expansion." The single soul stretches across the distance.

Then the famous conceit:

> If they be two, they are two so
> As stiffe twin compasses are two,
> Thy soule the fixt foot, makes no show
> To move, but doth, if the'other doe.
>
> And though it in the center sit,
> Yet when the other far doth rome,
> It leanes, and hearkens after it,
> And growes erect, as that comes home.
>
> Such wilt thou be to mee, who must
> Like th'other foot, obliquely runne;
> Thy firmnes makes my circle just,
> And makes me end, where I begunne.
>
> — John Donne, "A Valediction: Forbidding Mourning," published 1633
`
    },
    {
      id: 'englitpo4-donne-2',
      type: 'text' as const,
      content: `
### Mapping the Conceit

| Compass (vehicle) | Lovers (tenor) |
|---|---|
| Two legs joined at the top | Two souls that are really one |
| The fixed foot stays at the center | The beloved stays at home |
| The moving foot travels round the circle | The speaker travels abroad |
| The fixed foot leans toward the moving one | She yearns after him while he is gone |
| The fixed foot straightens as the other closes in | She rises to meet him when he returns |
| A steady center draws a true ("just") circle | Her faithfulness keeps his journey true |
| The circle ends where it began | He will come home to her |

**What the conceit does.** A compass is a precise, cold, mathematical tool, a surprising choice for a love poem. That is the point. The speaker is "forbidding mourning," and he argues with geometry rather than tears. The circle, a traditional image of perfection and eternity, turns separation into a shape that guarantees return.
`
    },
    {
      id: 'englitpo4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The simile "Like gold to ayery thinnesse beate" presents the lovers' separation as`,
            options: [
              `a stretching that does not break their bond`,
              `a costly sacrifice that will impoverish them`,
              `a gradual weakening of feeling into nothing`,
              `a punishment for valuing wealth over love`
            ],
            correctAnswer: 0,
            explanation: `Gold can be beaten almost as thin as air without breaking, so the souls are expanded rather than breached. The poem treats gold's malleability, not its price, and it denies that the love weakens.`
          },
          {
            question: `In the compass conceit, the "fixt foot" represents`,
            options: [
              `the speaker, who must travel abroad`,
              `the beloved, who remains at home`,
              `the city the speaker will visit`,
              `the lovers who cannot bear absence`
            ],
            correctAnswer: 1,
            explanation: `"Thy soule the fixt foot" assigns the stationary leg to the beloved, while the speaker is "th'other foot" that must "obliquely runne." No destination is named, and the lovers who cannot bear absence are the "sublunary" contrast, not part of the compass.`
          },
          {
            question: `The compass image is best described as a metaphysical conceit chiefly because it`,
            options: [
              `compares the lovers to something beautiful and conventional`,
              `links very unlike things and argues the link point by point`,
              `appears only once and is not developed after its first line`,
              `uses a natural image drawn from the changing seasons of the year`
            ],
            correctAnswer: 1,
            explanation: `A drafting tool seems an unlikely image for love, and Donne works out its legs, center and circle across three stanzas. It is neither conventional nor brief, and a compass is a man-made instrument, not a natural image.`
          }
        ]
      }
    },
    {
      id: 'englitpo4-synecdoche',
      type: 'text' as const,
      content: `
## Synecdoche and Metonymy

Look again at "Care lesse, eyes, lips, and hands to misse." The speaker does not say "we care less about missing each other's bodies." He names three parts, and each part stands for a kind of physical closeness: looking, kissing, touching. That is **synecdoche**, a part standing for the whole.

| Figure | How it works | Example | Effect |
|---|---|---|---|
| **Synecdoche** | Part for whole | "eyes, lips, and hands" | Physical love made concrete, then dismissed as less important than union of minds |
| **Synecdoche** | Part for whole | "hired hands" for workers | Reduces people to their labor |
| **Metonymy** | Associated thing for the thing | "the crown" for royal power | Makes an abstraction visible |
| **Metonymy** | Associated thing for the thing | "the pen is mightier than the sword" | Writing and warfare represented by their tools |

The distinction is narrow: synecdoche uses a *part* of the thing, metonymy something *connected* to it. On the exam you will rarely need to separate them. You will need to explain what the substitution emphasizes.
`
    },
    {
      id: 'englitpo4-dickinson',
      type: 'text' as const,
      content: `
## Dickinson's Courteous Death: Personification

> Because I could not stop for Death,
> He kindly stopped for me;
> The carriage held but just ourselves
> And Immortality.
>
> We slowly drove, he knew no haste,
> And I had put away
> My labor, and my leisure too,
> For his civility.
>
> We passed the school where children played,
> Their lessons scarcely done;
> We passed the fields of gazing grain,
> We passed the setting sun.
>
> We paused before a house that seemed
> A swelling of the ground;
> The roof was scarcely visible,
> The cornice but a mound.
>
> Since then 't is centuries; but each
> Feels shorter than the day
> I first surmised the horses' heads
> Were toward eternity.
>
> — Emily Dickinson, "Because I could not stop for Death," in *Poems* (1890), where her editors titled it "The Chariot"

The 1890 editors also left out one stanza found in Dickinson's manuscript, in which the speaker notices the evening chill and her thin clothing. Your exam text may include it.

### A Worked Reading of the Personification

| Detail | How Death is personified | Effect |
|---|---|---|
| "He kindly stopped for me" | A gentleman caller, perhaps a suitor, giving a lady a ride | Death is courteous, not terrifying |
| "he knew no haste" / "his civility" | Patient, polite manners | The calm is soothing and also unsettling: she has given up "My labor, and my leisure too" |
| "And Immortality" | A third passenger, like a chaperone | Hints at a life after death without promising one |
| The school, the "gazing grain," the "setting sun" | The ride passes stages of a life | Childhood, maturity and the end of the day, an extended metaphor for a lifetime |
| "a house that seemed / A swelling of the ground" | Death's destination | A grave, described gently as a home |

**Personification and tone.** By giving Death good manners, Dickinson makes dying feel like a social outing. The understatement is the source of the poem's chill: the speaker only "surmised," centuries later, where the horses' heads were pointed.
`
    },
    {
      id: 'englitpo4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Classify the Figure** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `Donne's lovers compared to the two legs of a drawing compass: a ___`,
            options: ['metaphysical conceit', 'Petrarchan conceit', 'synecdoche', 'personification']
          },
          {
            label: `"He kindly stopped for me," said of Death: ___`,
            options: ['personification', 'synecdoche', 'apostrophe', 'metonymy']
          },
          {
            label: `"eyes, lips, and hands" standing for physical presence: ___`,
            options: ['synecdoche', 'metonymy', 'conceit', 'allusion']
          }
        ],
        correctAnswers: ['metaphysical conceit', 'personification', 'synecdoche'],
        hint1: 'An unlikely comparison worked out like an argument.',
        hint2: 'A non-human thing given human manners.',
        hint3: 'Parts of the body stand for the whole person.',
        explanation: 'The compass is an elaborate, argued comparison between unlike things; Death acting kindly is personification; and body parts standing for bodily presence are synecdoche.'
      }
    },
    {
      id: 'englitpo4-writing',
      type: 'text' as const,
      content: `
## Writing About Extended Figures

| Weak | Strong |
|---|---|
| "Donne uses a conceit about a compass." | "By turning a drafting compass into an emblem of love, Donne replaces tears with geometry, so the speaker's argument against mourning seems as precise as a drawn circle." |
| "Death is personified in Dickinson's poem." | "Dickinson's courteous Death lulls both speaker and reader; the gentleness of the ride makes its destination, a 'swelling of the ground,' all the more chilling." |

### Common Misconceptions

- **"Any long metaphor is a conceit."** A conceit must be surprising or strained; a sustained rose metaphor is an extended metaphor, not a conceit.
- **"Personification and apostrophe are the same."** Personification gives a thing human traits. Apostrophe addresses it. Donne's "Death be not proud" does both; Dickinson's Death is personified but never addressed.
- **"Each detail must map to one meaning."** The school, grain and sunset suggest stages of life, but the poem leaves the mapping loose. Say what the details suggest, and avoid code-breaking.

> 🔑 **AP Connection:** For an extended figure, Section I questions often ask what a later detail "extends" or "develops." Trace how each new detail fits the comparison set up earlier, then ask what the whole figure argues.
`
    },
    {
      id: 'englitpo4-input',
      type: 'input-boxes' as const,
      content: `
**Name the Term** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `A surprising, elaborate comparison between very unlike things, like souls and compasses`,
            answer: 'conceit',
            acceptableAnswers: ['a conceit', 'metaphysical conceit']
          },
          {
            question: `A figure in which a part stands for the whole, like "hands" for workers`,
            answer: 'synecdoche',
            acceptableAnswers: ['synechdoche']
          },
          {
            question: `Giving human manners or feelings to something not human, like a "kindly" Death`,
            answer: 'personification',
            acceptableAnswers: ['personify']
          }
        ],
        hint1: 'Donne is the most famous writer of the "metaphysical" kind.',
        hint2: 'From a Greek word meaning "understanding together"; it starts with "syn."',
        hint3: 'The word contains "person."',
        explanation: 'A conceit argues an unlikely comparison, synecdoche substitutes a part for the whole, and personification gives human qualities to the non-human.'
      }
    }
  ]
}
