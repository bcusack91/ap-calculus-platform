export const englitFigurativeLanguagePart5Data = {
  topicSlug: 'englit-figurative-language',
  sections: [
    {
      id: 'englitfi5-intro',
      type: 'text' as const,
      content: `
# 🪞 Figurative Language

**Part 5 of 7 — Figurative Language in Prose Fiction**

---

| Section |
|---------|
| 📖 How Prose Uses Figures Differently |
| Whose Comparison Is It? Chopin's *The Awakening* |
| Figures That Return: The Sea and the Birds |
| A Pattern of Comparisons: Wharton's Lily Bart |
| Misconceptions About Figurative Language |

> 🔑 **Key Concept:** Skills **6.A** and **6.B** (simile and metaphor) and **5.B** (the function of specific words and phrases) apply to novels and stories as much as to poems. But prose handles figures differently. A comparison in a novel belongs to someone, the narrator or a character, so it reveals a **perspective**. And because novels are long, figures can **recur** chapters apart and change meaning when they return.
`
    },
    {
      id: 'englitfi5-prose',
      type: 'text' as const,
      content: `
## 📖 How Prose Uses Figures Differently

| In a lyric poem | In prose fiction |
|---|---|
| Figures are dense, often several per line | Figures are spaced out, so a single striking one stands out against plain narration |
| The figure usually belongs to the speaker | The figure may belong to the narrator, to a character, or to a narrator echoing a character's way of seeing |
| A pattern develops over a few stanzas | A pattern can develop over hundreds of pages |
| The reader sees the whole poem at once | A figure may first appear early and only make sense when it returns near the end |

### Two Questions to Add for Prose

1. **Whose comparison is this?** Who would think of this vehicle (the thing the subject is compared to)? A businessman? A frightened girl? An ironic narrator?
2. **Has this figure appeared before?** If a comparison, an image or a whole sentence returns, compare its two appearances. The difference between them is usually the point.
`
    },
    {
      id: 'englitfi5-prose-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In a novel, a banker's daughter thinks of a stranger's coat as "cheap as a cut-rate loan." The lesson's first question for prose suggests that this simile chiefly reveals`,
            options: [
              `the daughter's way of seeing, shaped by her family's world of money`,
              `the narrator's settled judgment of the stranger's character and worth`,
              `a pattern that cannot mean anything until it recurs later in the book`,
              `the author's own opinion of the social class to which the stranger belongs`
            ],
            correctAnswer: 0,
            explanation: `The first question asks whose comparison it is, and a vehicle drawn from lending is one a banker's daughter would think of, so it reveals her perspective. Treating it as the narrator's or the author's verdict ignores that a figure in prose may belong to a character.`
          }
        ]
      }
    },
    {
      id: 'englitfi5-chopin',
      type: 'text' as const,
      content: `
## Whose Comparison Is It? Chopin's *The Awakening*

Kate Chopin's novel (1899) follows Edna Pontellier, a wife and mother on summer holiday on Grand Isle, off the Louisiana coast, as she awakens to desires her society does not allow her. In the first chapter her husband, Léonce, watches her come up from the beach after a swim in the midday heat:

> "You are burnt beyond recognition," he added, looking at his wife as one looks at a valuable piece of personal property which has suffered some damage.
>
> — Kate Chopin, *The Awakening*, 1899, Chapter I

**Whose comparison?** The narrator makes the simile, but the vehicle comes from Léonce's mind. He is a businessman, and his glance is an owner's inspection. The simile tells us, in the first pages, how he sees his wife: as an asset whose value has been reduced by sunburn. The comparison is ironic. The narrator does not share his view; she exposes it by stating it plainly.

A few chapters later, Edna talks openly about herself to her friend Adèle Ratignolle for the first time:

> She was flushed and felt intoxicated with the sound of her own voice and the unaccustomed taste of candor. It muddled her like wine, or like a first breath of freedom.

**A doubled simile.** The first vehicle, wine, suggests intoxication and loss of control; the second, "a first breath of freedom," suggests release and life. Chopin offers both and lets them sit side by side, so the reader cannot yet tell whether Edna's awakening is liberation or a kind of drunkenness. That uncertainty runs through the whole novel.

| Figure | Kind | Whose perspective | What it reveals |
|---|---|---|---|
| "as one looks at a valuable piece of personal property" | Simile | Léonce's, reported by an ironic narrator | Marriage as ownership |
| "intoxicated with the sound of her own voice" | Metaphor | Edna's feeling, in the narrator's words | Self-expression is new and heady for her |
| "like wine, or like a first breath of freedom" | Two similes | The narrator, weighing Edna's experience | Her awakening may be release or loss of control |
`
    },
    {
      id: 'englitfi5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The simile in which Léonce looks at his wife "as one looks at a valuable piece of personal property which has suffered some damage" primarily serves to`,
            options: [
              `show that Léonce is worried about his wife's health`,
              `reveal that Léonce regards his wife as a possession`,
              `suggest that Edna has been injured while swimming`,
              `establish the narrator's admiration for Léonce's care`
            ],
            correctAnswer: 1,
            explanation: `The vehicle is an owner's inspection of damaged property, so the simile exposes how Léonce values his wife. His concern is for her appearance, not her health; a sunburn is not an injury from swimming; and the narrator exposes his view rather than admiring it.`
          },
          {
            question: `The pairing of "like wine" with "like a first breath of freedom" most likely suggests that Edna's new candor is`,
            options: [
              `simply a passing effect of the hot summer weather`,
              `a sign that she has begun drinking far too much`,
              `a release that may also be a loss of control`,
              `a habit that she has learned from her own husband`
            ],
            correctAnswer: 2,
            explanation: `Wine suggests intoxication and muddled judgment, while "freedom" suggests release, so the doubled simile holds both readings open. The passage does not blame the heat, the wine is only a comparison, and Léonce is the opposite of candid with her.`
          },
          {
            question: `The narrator's description of Edna as "intoxicated with the sound of her own voice" is best described as`,
            options: [
              `a metaphor for how new self-expression feels to her`,
              `a literal account of Edna's drunkenness`,
              `an allusion to a famous political speech`,
              `a hyperbole mocking Edna's vanity and pride`
            ],
            correctAnswer: 0,
            explanation: `She has drunk nothing; speaking candidly simply feels like intoxication, so the phrase is a metaphor for the novelty of expressing herself. It refers to no outside text, and the tone is sympathetic rather than mocking.`
          }
        ]
      }
    },
    {
      id: 'englitfi5-sea-birds',
      type: 'text' as const,
      content: `
## Figures That Return: The Sea and the Birds

### The Voice of the Sea

Early in the novel, as Edna begins to stir, the narrator pauses over the sea:

> The voice of the sea is seductive; never ceasing, whispering, clamoring, murmuring, inviting the soul to wander for a spell in abysses of solitude; to lose itself in mazes of inward contemplation.
>
> — *The Awakening*, Chapter VI

The sea is **personified**: it has a voice, it whispers and clamors, and it "invites." The verbs are those of a lover or tempter ("seductive"), and the invitation is to solitude and inward thought. In the final chapter, when Edna returns alone to the beach, the sentence comes back almost word for word: "The voice of the sea is seductive, never ceasing, whispering, clamoring, murmuring, inviting the soul to wander in abysses of solitude." The repetition turns a description into a pattern, and the second time the invitation into the "abysses of solitude" sounds far more dangerous.
`
    },
    {
      id: 'englitfi5-sea-birds-2',
      type: 'text' as const,
      content: `
### The Bird That Would Soar

The pianist Mademoiselle Reisz, an independent artist, feels Edna's shoulder blades "to see if my wings were strong" and tells her:

> "The bird that would soar above the level plain of tradition and prejudice must have strong wings. It is a sad spectacle to see the weaklings bruised, exhausted, fluttering back to earth."
>
> — *The Awakening*, Chapter XXVII

This is an extended **metaphor**: the artist or free woman is a bird; society's conventions are "the level plain"; failure is falling back "bruised." In the last chapter the metaphor reappears as a literal sight on the empty beach:

> A bird with a broken wing was beating the air above, reeling, fluttering, circling disabled down, down to the water.
>
> — *The Awakening*, Chapter XXXIX

| First appearance | Return | What the return adds |
|---|---|---|
| The sea's "seductive" voice inviting the soul into solitude (Ch. VI) | The same sentence as Edna stands alone at the water (Ch. XXXIX) | The early invitation is fulfilled; its romance now carries the threat of death |
| Reisz's metaphor of the bird that must have "strong wings" (Ch. XXVII) | A real bird "with a broken wing" falling to the water (Ch. XXXIX) | The figure becomes literal, and it shows the failure Reisz warned against |

**Reading with care.** The broken-winged bird invites us to recall Reisz's warning, but it does not settle the ending's meaning. Readers still argue whether Edna's final swim is defeat or a last act of freedom. A strong essay uses the bird as evidence for a reading and acknowledges that the novel holds both possibilities.
`
    },
    {
      id: 'englitfi5-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Classify the Figure** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `"The voice of the sea is seductive ... inviting the soul to wander": ___`,
            options: ['personification', 'simile', 'hyperbole', 'allusion']
          },
          {
            label: `"The bird that would soar above the level plain of tradition and prejudice must have strong wings": ___`,
            options: ['metaphor', 'simile', 'personification', 'oxymoron']
          },
          {
            label: `"She was like a water-plant in the flux of the tides" (Wharton): ___`,
            options: ['simile', 'metaphor', 'synecdoche', 'understatement']
          }
        ],
        correctAnswers: ['personification', 'metaphor', 'simile'],
        hint1: 'The sea is given a voice and human intentions.',
        hint2: 'The free woman is called a bird outright, with no "like" or "as."',
        hint3: 'Look for the comparing word.',
        explanation: 'The sea is personified as a seductive voice, Reisz speaks of the free woman as a bird in a metaphor, and Wharton compares Lily to a water-plant with "like," a simile.'
      }
    },
    {
      id: 'englitfi5-wharton',
      type: 'text' as const,
      content: `
## A Pattern of Comparisons: Wharton's Lily Bart

Edith Wharton's *The House of Mirth* (1905) follows Lily Bart, a beautiful, unmarried woman in New York high society who must marry money to survive. Wharton builds Lily's character through a pattern of comparisons. In the first chapter Lawrence Selden, a lawyer who admires her, watches her walk beside him:

> He had a confused sense that she must have cost a great deal to make, that a great many dull and ugly people must, in some mysterious way, have been sacrificed to produce her. He was aware that the qualities distinguishing her from the herd of her sex were chiefly external: as though a fine glaze of beauty and fastidiousness had been applied to vulgar clay. Yet the analogy left him unsatisfied, for a coarse texture will not take a high finish; and was it not possible that the material was fine, but that circumstance had fashioned it into a futile shape?
>
> — Edith Wharton, *The House of Mirth*, 1905, Book I, Chapter I

**A comparison the character revises.** Selden thinks of Lily as a manufactured object ("cost a great deal to make") and then as pottery: a "fine glaze" over "vulgar clay." But he tests his own figure and rejects it, because a coarse clay "will not take a high finish." His revised version is sadder: fine material "fashioned" into "a futile shape." The figure tells us about Selden (a connoisseur who appraises her like a collector) and about Lily (perhaps fine underneath, but shaped by her world for no good use).
`
    },
    {
      id: 'englitfi5-wharton-2',
      type: 'text' as const,
      content: `
### The Pattern Across the Novel

| Comparison | Where | What it suggests |
|---|---|---|
| "cost a great deal to make" | Selden, Book I, Ch. I | Lily as a luxury product |
| "inwardly as malleable as wax" | Narrator, Book I | She is shaped by whoever is near her |
| "like a water-plant in the flux of the tides" | Narrator, Book I | She drifts with every current of mood |
| "as helpless out of its narrow range as the sea-anemone torn from the rock" | Narrator, Book II | Removed from wealth, she cannot survive |
| "like some rare flower grown for exhibition, a flower from which every bud had been nipped except the crowning blossom of her beauty" | Narrator, Book II | She was cultivated for display alone, and everything else in her was cut away |

**The argument of the pattern.** The comparisons move between two families: things made (glaze, clay, wax, an exhibition flower) and fragile living things (the water-plant, the sea-anemone). Both argue the same thing from different sides: Lily is not simply vain or weak; she is the product of a society that "fashioned" her "to adorn and delight," as the narrator later puts it, and then left her no way to live.
`
    },
    {
      id: 'englitfi5-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Apply It: The House of Mirth** 🔍
      `,
      exercise: {
        questions: [
          {
            question: `Selden's revision of his "fine glaze" analogy, concluding that "the material was fine, but that circumstance had fashioned it into a futile shape," suggests that he`,
            options: [
              `has decided Lily is shallow and not worth his attention`,
              `suspects that Lily's world rather than her nature has limited her`,
              `believes that Lily is deliberately hiding her real intelligence from him`,
              `admires Lily mainly for the cost of her clothes`
            ],
            correctAnswer: 1,
            explanation: `He rejects the idea of cheap clay under a glaze and decides the material may be fine but shaped by "circumstance," so he blames her world. He does not dismiss her, nothing suggests deliberate concealment, and his interest goes beyond her clothes.`
          },
          {
            question: `The comparison of Lily to "the sea-anemone torn from the rock" primarily emphasizes`,
            options: [
              `her cruelty toward the people who depend on her`,
              `her love of the fashionable seaside resorts of the rich`,
              `her helplessness once she is removed from her narrow social world`,
              `the beauty that she keeps even after she falls into poverty`
            ],
            correctAnswer: 2,
            explanation: `A sea-anemone clings to one rock and cannot live when torn from it, just as Lily is "helpless out of its narrow range." The figure is about dependence, not cruelty, holidays or surviving beauty.`
          }
        ]
      }
    },
    {
      id: 'englitfi5-misconceptions',
      type: 'text' as const,
      content: `
## Misconceptions About Figurative Language

- **"Every 'like' is a simile."** A simile compares things of different kinds. "She looks like her sister" is a literal comparison of two similar things. "She was like a water-plant" is a simile, because a woman is not a plant.
- **"Every metaphor needs analysis."** Language is full of **dead metaphors**, comparisons so worn that no one notices them any more: the foot of a bed, the heart of the matter, to grasp an idea. Leave them alone unless the author revives one, as Selden revives the potter's idea of a "high finish" by testing whether clay can take it.
- **"Spotting devices is analysis."** A paragraph that lists "simile, personification, metaphor" has only labeled. Choose the figure that best supports your claim and explain whose perspective it shows and what it argues.
- **"A figure and a symbol are the same thing."** A simile or metaphor exists only in the language: there is no water-plant in Lily's drawing room. A symbol is something that exists in the story's world (the sea Edna swims in, the caged parrot on the first page, repeating "Go away!" in French) and gathers meaning. A quick test: could a character touch it? Symbols are treated in depth elsewhere in the course; here, simply keep the two apart.
- **"The narrator's figures are the author's opinions."** A figure may belong to a character's way of seeing (Léonce's property, Selden's pottery). Ask whose mind produced the comparison before deciding what it means.

> 🔑 **AP Connection:** Q2 prompts often ask how an author uses literary elements and techniques to portray a character or a relationship. A figure that reveals one character's view of another (Léonce's property, Selden's glaze) is ideal evidence: it lets you analyze both characters at once, and noticing whose figure it is moves your commentary from labeling to interpretation.
`
    }
  ]
}
