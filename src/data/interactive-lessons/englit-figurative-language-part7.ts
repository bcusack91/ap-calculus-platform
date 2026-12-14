export const englitFigurativeLanguagePart7Data = {
  topicSlug: 'englit-figurative-language',
  sections: [
    {
      id: 'englitfi7-intro',
      type: 'text' as const,
      content: `
# 🪞 Figurative Language

**Part 7 of 7 — Synthesis: Dickinson's "There's a certain slant of light"**

---

| Section |
|---------|
| 📖 The Poem |
| A Five-Pass Annotation |
| Stanza by Stanza |
| From Annotation to Thesis |
| Topic Review and Mixed Practice |

> 🔑 **Key Concept:** This part puts the whole topic to work on one short poem. Dickinson's sixteen lines use imagery and synesthesia (Part 2), oxymoron and paradox (Part 3), personification, simile and metaphor, and a pattern of images that grows heavier as the poem goes on. The goal is not to find every figure but to see how they combine into one argument about an experience.
`
    },
    {
      id: 'englitfi7-poem',
      type: 'text' as const,
      content: `
## 📖 The Poem

> There's a certain slant of light,
> On winter afternoons,
> That oppresses, like the weight
> Of cathedral tunes.
>
> Heavenly hurt it gives us;
> We can find no scar,
> But internal difference
> Where the meanings are.
>
> None may teach it anything,
> 'T is the seal, despair,—
> An imperial affliction
> Sent us of the air.
>
> When it comes, the landscape listens,
> Shadows hold their breath;
> When it goes, 't is like the distance
> On the look of death.
>
> — Emily Dickinson, "There's a certain slant of light," *Poems*, 1890

This is the text as Dickinson's first editors printed it in 1890. Modern editions based on her manuscript differ slightly in punctuation and capitals (the manuscript reads "Heft" for "weight"). The figures are the same.

## A Five-Pass Annotation

| Pass | Ask | From |
|---|---|---|
| **1. Senses** | Which senses does each image use? Do any cross? | Part 2 |
| **2. Comparisons** | What is compared to what? Simile, metaphor, personification? | Parts 1 and 5 |
| **3. Size and contradiction** | Any exaggeration, understatement, oxymoron or paradox? | Part 3 |
| **4. References** | Any word that points outside the poem (religion, royalty, myth)? | Part 4 |
| **5. Pattern and claim** | How do the figures change from start to end, and what does the change argue? | Parts 2 and 6 |
`
    },
    {
      id: 'englitfi7-poem-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The personification in "the landscape listens, / Shadows hold their breath" chiefly serves to`,
            options: [
              `suggest that nature welcomes the light as a relief from the winter cold`,
              `shift the poem from inner experience to a calm and cheerful landscape`,
              `show that the speaker alone has noticed the light's arrival that day`,
              `extend the light's oppressive power from the speaker to the whole scene`
            ],
            correctAnswer: 3,
            explanation: `The light "oppresses" and is called "despair" and "An imperial affliction," and in the last stanza the landscape itself goes still before it, so the weight now presses on the whole scene. Listening and held breath suggest tension and dread, not welcome.`
          }
        ]
      }
    },
    {
      id: 'englitfi7-reading',
      type: 'text' as const,
      content: `
## Stanza by Stanza

| Lines | Figures | Reading |
|---|---|---|
| "a certain slant of light, / On winter afternoons" | Visual image, precise and plain | A real, recognizable moment: low winter sunlight late in the day. "Certain" means both *particular* and *sure*. |
| "That oppresses, like the weight / Of cathedral tunes" | Simile and synesthesia: light (sight) is a weight (touch) like music (sound) | The light presses down like solemn church music. Three senses fuse, so the feeling is felt in the whole body. |
| "Heavenly hurt it gives us" | Oxymoron | The pain is "Heavenly" in two senses: it comes from the sky, and it is somehow sacred or exalted. |
| "We can find no scar, / But internal difference, / Where the meanings are" | Paradox and organic imagery | A wound that leaves no mark. The damage is inside, in the place where we make meaning: the light changes how we understand things. |
| "None may teach it anything" | Personification; ambiguity | "It" may be the light or the despair: no one can instruct or alter it. |
| "'T is the seal, despair" | Metaphor | A seal is the stamp that makes a royal document official, or the stamp that closes it. Despair is final and authorized. |
| "An imperial affliction / Sent us of the air" | Metaphor with an implied reference to royal or divine decree | The suffering arrives like an emperor's decree from above. No one can appeal it. |
| "the landscape listens, / Shadows hold their breath" | Personification; auditory and organic imagery | The whole world freezes in suspense, as if waiting for a verdict. |
| "When it goes, 't is like the distance / On the look of death" | Simile | Its departure is not relief: it resembles the far-off stare of a dead person's eyes. |

### The Pattern

Track the images from start to end: a **slant** of light becomes a **weight**, then a **hurt**, then a **seal**, then an **affliction** sent from on high, and finally the **look of death**. The poem begins with ordinary winter light and ends with mortality. Each figure is heavier and more final than the last, so the pattern enacts the slide from a passing mood into despair.
`
    },
    {
      id: 'englitfi7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The simile comparing the light to "the weight / Of cathedral tunes" is best described as`,
            options: [
              `a literal description of the organ music heard in a village church on winter afternoons`,
              `a hyperbole exaggerating how bright the winter light is`,
              `a crossing of sight, touch and sound that makes the light felt as solemn pressure`,
              `an allusion to a specific hymn that the speaker remembers from childhood`
            ],
            correctAnswer: 2,
            explanation: `Light is seen, weight is felt and tunes are heard, so the simile fuses three senses to convey a heavy, solemn oppression. No music is actually playing, the light is slanted and dim rather than bright, and no particular hymn is named.`
          },
          {
            question: `The paradox in "We can find no scar, / But internal difference, / Where the meanings are" suggests that the light`,
            options: [
              `causes a real but invisible change in how the speaker understands the world`,
              `has no lasting effect on the people who see it`,
              `physically injures those who stand in it too long`,
              `teaches the speaker a lesson that she can learn once and then safely forget again`
            ],
            correctAnswer: 0,
            explanation: `The "hurt" leaves no visible "scar" but makes a difference inside, "Where the meanings are," so the wound is real but internal. The effect is lasting rather than absent, the injury is not physical, and the next stanza insists that no one can teach the light anything.`
          },
          {
            question: `The final simile, "'t is like the distance / On the look of death," primarily serves to`,
            options: [
              `bring relief as the oppressive light finally departs`,
              `end the poem's darkening image pattern with mortality itself`,
              `suggest that the speaker is a doctor who has seen many deaths`,
              `contrast the cold winter landscape with the warmth of spring`
            ],
            correctAnswer: 1,
            explanation: `Even the light's departure resembles the far-off stare of the dead, so the pattern of increasingly heavy images ends with death. Its leaving brings no relief, nothing suggests the speaker's profession, and spring is never mentioned.`
          }
        ]
      }
    },
    {
      id: 'englitfi7-thesis',
      type: 'text' as const,
      content: `
## From Annotation to Thesis

| Level | Thesis | Comment |
|---|---|---|
| Summary | *Dickinson describes the winter light and how it makes her feel sad.* | No interpretation; "sad" is too vague for the poem |
| Device list | *Dickinson uses simile, oxymoron, paradox and personification to describe the light.* | Names devices but makes no claim |
| Defensible | *Dickinson's images of weight and wounding show that an ordinary winter light can produce a despair that feels sent from above.* | Earns Row A; suggests a line of reasoning (weight, wound, decree) |
| Complex | *Dickinson's figures make the winter light both "Heavenly" and a "hurt," so that a moment of nearly religious solemnity becomes indistinguishable from despair; the poem's images grow heavier until the light's departure resembles death itself.* | Holds a tension (sacred and painful) and traces a pattern; built to sustain a Row C argument |

### A Line of Reasoning for the Complex Thesis

1. **Weight:** the synesthetic simile of "cathedral tunes" makes the light a solemn, almost sacred pressure.
2. **Wound:** the oxymoron "Heavenly hurt" and the paradox of the scarless wound place the damage "Where the meanings are."
3. **Decree and death:** "seal," "imperial affliction" and the closing simile turn the mood into a sentence passed from above, ending in "the look of death."

Each paragraph follows one stage of the image pattern, and each stage is heavier than the last. That structure lets the essay argue a change rather than list figures.
`
    },
    {
      id: 'englitfi7-input',
      type: 'input-boxes' as const,
      content: `
**Name the Figure** ✍️

Type one standard term for each example from Dickinson's poem.
      `,
      exercise: {
        questions: [
          {
            question: `"Heavenly hurt": two contradictory words placed side by side`,
            answer: 'oxymoron',
            acceptableAnswers: ['an oxymoron', 'oxymoronic']
          },
          {
            question: `"the landscape listens, / Shadows hold their breath": human actions given to things not human`,
            answer: 'personification',
            acceptableAnswers: ['personify', 'personified']
          },
          {
            question: `Light described as a "weight" like music: one sense described in terms of others`,
            answer: 'synesthesia',
            acceptableAnswers: ['synaesthesia', 'synesthetic imagery']
          }
        ],
        hint1: 'Greek for "sharp-dull": the word is itself an example of what it names.',
        hint2: 'The word contains "person."',
        hint3: 'Part 2 used this term for Keats\'s wine "Tasting of" song and dance.',
        explanation: '"Heavenly hurt" is an oxymoron, the listening landscape is personification, and light that weighs like music is synesthesia.'
      }
    },
    {
      id: 'englitfi7-review',
      type: 'text' as const,
      content: `
## Topic Review

| Part | Key idea | Anchor texts |
|---|---|---|
| 1 | Metaphor, imagery and symbolism matter only when linked to an interpretation | — |
| 2 | Seven kinds of imagery; synesthesia; image clusters and patterns that change | Keats, "Ode to a Nightingale" and "The Eve of St. Agnes" |
| 3 | Hyperbole, understatement and litotes, paradox and oxymoron: say what truth the "untrue" statement tells | Donne, "The Sunne Rising" and "Batter my heart"; Mercutio; Dickinson; Romeo |
| 4 | Allusion: source, fit, straight or ironic; mock-heroic deflation | Keats's Ruth; Eliot's "Prufrock" |
| 5 | Figures in prose belong to someone and can return transformed; figure vs symbol; dead metaphors | Chopin, *The Awakening*; Wharton, *The House of Mirth* |
| 6 | Section I traps; the four-step method from figure to claim; an annotated Q1 paragraph | "Prufrock" |
| 7 | Five-pass annotation; a pattern of figures as a line of reasoning | Dickinson, "There's a certain slant of light" |

> 🔑 **AP Connection:** Whatever the passage, the same question unlocks a figure: *what does this comparison let the reader feel or understand that a plain statement could not?* Answer it in terms of the prompt, and you have commentary.
`
    },
    {
      id: 'englitfi7-mixed',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review** 🔁
      `,
      exercise: {
        questions: [
          {
            question: `In "The Sunne Rising," the speaker's boast that he "could eclipse and cloud" the sun's beams "with a winke" chiefly functions as`,
            options: [
              `a sincere belief that the speaker has magical powers`,
              `an understatement of the sun's real power over time`,
              `a hyperbole that becomes praise of the beloved`,
              `an allusion to a myth about a god who darkened the sky`
            ],
            correctAnswer: 2,
            explanation: `The impossible boast is followed by "But that I would not lose her sight so long," so the exaggeration becomes praise. The speaker knows the claim is impossible, it inflates rather than shrinks, and it refers to no myth.`
          },
          {
            question: `In The House of Mirth, Selden's comparison of Lily to "a fine glaze of beauty and fastidiousness" over "vulgar clay" reveals chiefly`,
            options: [
              `his habit of appraising Lily like a collector judging a crafted object`,
              `the narrator's certainty that Lily is cheap and coarse beneath the surface`,
              `Lily's own view of herself as a skilled artist and potter`,
              `that Lily works in a pottery to support herself`
            ],
            correctAnswer: 0,
            explanation: `The vehicle comes from Selden's connoisseur's eye, and he immediately tests and revises it, so the figure reveals his way of seeing. He doubts the coarse-clay version, the comparison is not Lily's, and the pottery exists only in the comparison.`
          },
          {
            question: `A student argues that the cold in "The Eve of St. Agnes" matters because it appears at the start, disappears during the feast and returns in the last line. The student is analyzing`,
            options: [
              `an allusion to a famous historical winter`,
              `an image pattern that frames the poem's central episode`,
              `a dead metaphor that readers should ignore`,
              `the poem's rhyme scheme and stanza form`
            ],
            correctAnswer: 1,
            explanation: `Related images recurring and changing across a whole poem form an image pattern, and here the cold encloses the lovers' warm night. The cold refers to no historical event, it is vivid rather than worn out, and the argument is about imagery, not rhyme.`
          }
        ]
      }
    }
  ]
}
