export const englitSoundDevicesPart5Data = {
  topicSlug: 'englit-sound-devices',
  sections: [
    {
      id: 'englitso5-intro',
      type: 'text' as const,
      content: `
# 🎵 Sound Devices

**Part 5 of 7 — Repetition and Syntax as Sound**

---

| Section |
|---------|
| 🔁 The Repetition Toolkit |
| Blake's "London": Repetition as Accusation |
| Prose Has Sound Too: Dickens and Shakespeare |
| Hopkins's Crowded Lists |
| "Nevermore": How a Refrain Changes |
| Common Misconceptions |

> 🔑 **Key Concept:** Sound devices work on single sounds. Repetition and sentence shape work on whole **words, phrases and clauses**. Together they give a passage its rhythm and decide which words land hardest. The question is always the same: what does this pattern of repetition or sentence length do to the meaning here?

## 🔁 The Repetition Toolkit

| Device | Definition | Example |
|---|---|---|
| **Anaphora** | The same word or phrase **begins** successive lines or clauses | "In every cry ... In every infant's cry ... In every voice" (Blake) |
| **Epistrophe** | The same word or phrase **ends** successive lines or clauses | Two lines in a row ending "at my chamber door" (Poe) |
| **Refrain** | A line or phrase that **recurs at intervals**, usually closing stanzas | "Nevermore" (Poe) |
| **Immediate repetition** | A word repeated with nothing between | "Break, break, break" (Tennyson) |
| **Parallelism** | Clauses or phrases built in the **same grammatical shape** | "it was the age of wisdom, it was the age of foolishness" (Dickens) |
| **Polysyndeton** | **Many** conjunctions in a row | "Tomorrow, and tomorrow, and tomorrow" (Shakespeare) |
| **Asyndeton** | Conjunctions **left out** between items | "Fresh-firecoal chestnut-falls; finches' wings" (Hopkins) |
| **Sentence length** | Long sentences build or accumulate; short ones stop, stab or conclude | "She should have died hereafter." (Shakespeare) |

Parallelism with opposites in the paired slots is **antithesis**, which you met in Poetry I. Here the focus is what such patterns do to the **sound and rhythm** of a passage.
`
    },
    {
      id: 'englitso5-intro-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the sentence "I was born in this town, I married in this town, and I will be buried in this town," the repeated "in this town" is an example of`,
            options: [
              `anaphora, stressing the actions that open each of the clauses`,
              `epistrophe, making the place the phrase that lands hardest`,
              `a refrain, closing each stanza of a poem at regular intervals`,
              `polysyndeton, piling up conjunctions to slow the sentence down`
            ],
            correctAnswer: 1,
            explanation: `The same phrase ends each clause, which is epistrophe, so the place is what each clause comes to rest on. Anaphora would repeat words at the start of each clause, and here the openings ("born," "married," "buried") change.`
          }
        ]
      }
    },
    {
      id: 'englitso5-london',
      type: 'text' as const,
      content: `
## Blake's "London": Repetition as Accusation

> I wander through each chartered street,
> Near where the chartered Thames does flow,
>
> In every cry of every man,
> In every infant's cry of fear,
> In every voice, in every ban,
> The mind-forged manacles I hear:
>
> But most, through midnight streets I hear
> How the youthful harlot's curse
> Blasts the new-born infant's tear,
> And blights with plagues the marriage hearse.
>
> — William Blake, "London," *Songs of Experience*, 1794

### Model annotation

| Pattern | Where | What it does |
|---|---|---|
| Repeated "chartered" | Lines 1-2 | A charter grants legal rights and ownership. The streets and even the river have been claimed and controlled. Repeating the word makes control seem to cover everything |
| Repeated "marks" | Lines 3-4: he sees in every face "Marks of weakness, marks of woe" | Alliteration (*w*) and repetition stamp the same damage on every face |
| Anaphora, "In every" | Stanza 2 | Five uses of "every" in three lines: no one is exempt. The rhythm sounds like a list of charges read out in court |
| "mind-forged manacles" | Stanza 2 | *M* alliteration binds the phrase; the hard *g* of "forged" is the sound of metal. The chains are made in people's minds |
| Plosive *b* and *bl* | Final stanza: "Blasts," "blights" | The poem ends in violent sound: the curse damages life at its start (the infant) and at its center (marriage) |

The repetition is not decoration. It turns a walk through the city into an **indictment**: the same marks, the same cries, everywhere and in everyone.
`
    },
    {
      id: 'englitso5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In "London," the repetition of "every" in the second stanza primarily serves to`,
            options: [
              `suggest that the suffering the speaker hears has no exceptions`,
              `show that the speaker exaggerates in order to win the reader's pity`,
              `contrast the city's crowded streets with the empty countryside`,
              `list the different trades that make London so prosperous`
            ],
            correctAnswer: 0,
            explanation: `Five uses of "every" in three lines make the misery universal, from men to infants. The poem presents the suffering as real rather than overstated, mentions no countryside, and names no prosperous trades.`
          },
          {
            question: `The word "chartered," applied to both the streets and the Thames, most likely suggests that`,
            options: [
              `even the river has been claimed and controlled`,
              `the speaker admires London's orderly, well-planned streets`,
              `the Thames is the city's last remaining source of freedom`,
              `the speaker is a sailor who knows the river's routes well`
            ],
            correctAnswer: 0,
            explanation: `A charter grants legal rights and ownership, so calling even the flowing river "chartered" suggests that control reaches into nature itself. The poem's tone is critical, not admiring, the river is not free, and nothing makes the speaker a sailor.`
          }
        ]
      }
    },
    {
      id: 'englitso5-prose',
      type: 'text' as const,
      content: `
## Prose Has Sound Too: Dickens and Shakespeare

> It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us, we were all going direct to Heaven, we were all going direct the other way—in short, the period was so far like the present period ...
>
> — Charles Dickens, *A Tale of Two Cities*, 1859

| Pattern | What you hear | What it does |
|---|---|---|
| Anaphora: "it was the" | Ten clauses open the same way | A drumbeat; the reader is carried by rhythm before the story starts |
| Parallel pairs of opposites | best/worst, wisdom/foolishness, Light/Darkness, hope/despair | Every claim about the era is immediately contradicted: an age of extremes |
| Asyndeton | Clauses joined by commas, with no "and" | The pairs pile up quickly, too many to hold |
| Sentence length | The whole sentence runs 118 words | The breathless length matches an era too full of contradictions to sum up |
| "—in short" | A sudden break in the pattern | After all that, the narrator deflates it: that era was much like ours |

> Tomorrow, and tomorrow, and tomorrow,
> Creeps in this petty pace from day to day,
> To the last syllable of recorded time;
> And all our yesterdays have lighted fools
> The way to dusty death. Out, out, brief candle!
> Life's but a walking shadow; a poor player,
> That struts and frets his hour upon the stage,
> And then is heard no more: it is a tale
> Told by an idiot, full of sound and fury,
> Signifying nothing.
>
> — William Shakespeare, *Macbeth*, 5.5, first performed c. 1606, published 1623

| Pattern | What it does |
|---|---|
| Polysyndeton: "and tomorrow, and tomorrow" | Each "and" adds another identical day; time becomes an endless, dull chain |
| "Out, out, brief candle!" | Short, repeated, exclamatory: the weariness breaks into an outburst |
| *D* alliteration: "dusty death" | Heavy plosives give death a dull thud |
| "full of sound and fury, / Signifying nothing." | The long final sentence collapses into a two-word phrase on its own line, ending in "nothing" |

Macbeth's speech starts just after a blunt five-word sentence: "She should have died hereafter." In this speech, sentence shape follows feeling, from flat exhaustion through a cry to a final collapse.
`
    },
    {
      id: 'englitso5-prose-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the Dickens passage, the break at "in short, the period was so far like the present period" primarily serves to`,
            options: [
              `add one more pair of opposites to the list of the era's extremes`,
              `signal that the narrator will now describe the period in detail`,
              `admit that the narrator cannot recall that period very clearly`,
              `deflate the grand catalogue by saying that era resembled our own`
            ],
            correctAnswer: 3,
            explanation: `After ten clauses of soaring contrasts, "in short" breaks the pattern and brings the reader down to earth: that era was much like the present. It adds no new pair of opposites; it stops the series instead.`
          }
        ]
      }
    },
    {
      id: 'englitso5-prose-2',
      type: 'text' as const,
      content: `
## Hopkins's Crowded Lists

> Glory be to God for dappled things—
> For skies of couple-colour as a brinded cow;
> For rose-moles all in stipple upon trout that swim:
> Fresh-firecoal chestnut-falls; finches' wings;
>
> — Gerard Manley Hopkins, "Pied Beauty," written 1877, published 1918

"Pied" and "dappled" mean spotted or patchy in color. Hopkins piles up dappled things with anaphora ("For ... For") and then drops the conjunctions entirely: "Fresh-firecoal chestnut-falls; finches' wings." The **asyndeton** crowds the line with things, like a field of patches. Later he pairs opposites in tight, alliterating bursts: "With swift, slow; sweet, sour; adazzle, dim." The crowded sound is the poem's praise: the world's variety is too much to list in order.
`
    },
    {
      id: 'englitso5-input',
      type: 'input-boxes' as const,
      content: `
**Name the Pattern** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `The same phrase begins successive clauses, as in Dickens's "it was the ..."`,
            answer: 'anaphora',
            acceptableAnswers: ['anaphoras']
          },
          {
            question: `Many conjunctions used in a row, as in "Tomorrow, and tomorrow, and tomorrow"`,
            answer: 'polysyndeton',
            acceptableAnswers: ['polysyndetons']
          },
          {
            question: `Conjunctions left out between items, as in "Fresh-firecoal chestnut-falls; finches' wings"`,
            answer: 'asyndeton',
            acceptableAnswers: ['asyndetons', 'asyndetic']
          }
        ],
        hint1: 'From a Greek word meaning "carrying back": the opening repeats.',
        hint2: '"Poly-" means many.',
        hint3: '"A-" means without.',
        explanation: 'Anaphora repeats at the start of clauses; polysyndeton multiplies conjunctions; asyndeton removes them.'
      }
    },
    {
      id: 'englitso5-raven',
      type: 'text' as const,
      content: `
## "Nevermore": How a Refrain Changes

> Once upon a midnight dreary, while I pondered, weak and weary,
> Over many a quaint and curious volume of forgotten lore,
> While I nodded, nearly napping, suddenly there came a tapping,
> As of some one gently rapping, rapping at my chamber door.
>
> — Edgar Allan Poe, "The Raven," 1845

The first stanza already shows Poe's sound machine: internal rhyme ("dreary/weary," "napping/tapping/rapping"), *n* alliteration ("nodded, nearly napping"), and the long *-ore* sound ("lore," "door") that will end line after line for the whole poem, echoing the lost "Lenore."

A refrain is the same words, but its **meaning grows** each time it returns.

| Where | The refrain | What it means now |
|---|---|---|
| Early stanzas | "Only this, and nothing more." | The speaker reassures himself: it is only a visitor, only the wind |
| The raven speaks | Quoth the raven "Nevermore." | Almost comic: the bird seems to say its name |
| Middle stanzas | The speaker asks if he will find comfort, or meet Lenore in heaven: "Nevermore." | The word answers his deepest hopes, and he keeps asking questions he knows it will answer "no" |
| Final line | "Shall be lifted—nevermore!" | The speaker says the word himself, with no quotation marks: the bird's word has become his own sentence on his soul |

The sound of the refrain never changes. Its meaning darkens because the **context** around it changes. That is why exam questions ask about a refrain's "function" or "effect," not just its presence.
`
    },
    {
      id: 'englitso5-raven-2',
      type: 'text' as const,
      content: `
## Common Misconceptions

- **"Repetition just adds emphasis."** It can show obsession (the speaker of "The Raven"), exhaustion (Macbeth's "tomorrow"), ritual or accusation (Blake's "every").
- **"Any repeated word is anaphora."** Anaphora repeats at the **start** of successive units; epistrophe at the **end**; a refrain recurs at **intervals**.
- **"Sound and rhythm belong to poetry."** Dickens's opening sentence is prose, and it is built on rhythm.
- **"Long sentences are just wordy."** Length can enact accumulation, breathlessness or excess; a short sentence after a long one hits harder because of the contrast.

> 🔑 **AP Connection:** Prose passages (Q2 and many Section I sets) reward attention to sentence length and parallelism just as poetry passages do. "The narrator's long, balanced sentence of opposites suggests ..." is exactly the kind of observation that earns commentary points.
`
    },
    {
      id: 'englitso5-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which of the following best describes the function of the refrain in "The Raven"?`,
            options: [
              `It grows from a bird's odd reply into the speaker's own despair.`,
              `It reassures the speaker that Lenore will one day return to him.`,
              `It stays fixed in meaning, so it only marks the ends of stanzas.`,
              `It lightens the poem by repeating a playful nonsense word.`
            ],
            correctAnswer: 0,
            explanation: `"Nevermore" starts as an almost comic answer to a question about the bird's name and ends as the speaker's own verdict that his soul "Shall be lifted—nevermore!" It denies rather than promises Lenore's return, and its meaning darkens rather than staying fixed or playful.`
          },
          {
            question: `In the opening sentence of *A Tale of Two Cities*, the paired clauses ("the best of times ... the worst of times") chiefly suggest an era`,
            options: [
              `marked by opposite extremes existing side by side`,
              `slowly improving from bad times toward good ones`,
              `too dull and ordinary for the narrator to describe`,
              `remembered by the narrator with simple nostalgia`
            ],
            correctAnswer: 0,
            explanation: `Every claim is paired with its opposite in the same grammatical shape, so the age is at once best and worst, wise and foolish. The pairs do not move in one direction, the era is anything but dull, and the contradictions rule out simple nostalgia.`
          },
          {
            question: `In Macbeth's speech, the shift from "Tomorrow, and tomorrow, and tomorrow" to the abrupt "Out, out, brief candle!" chiefly marks a move from`,
            options: [
              `weary monotony to a sudden outburst against life's brevity`,
              `calm acceptance to joyful hope for the coming battle`,
              `public speech to a private prayer for his wife's soul`,
              `confusion about the future to a clear plan of action`
            ],
            correctAnswer: 0,
            explanation: `The polysyndeton drags day after identical day; the short, repeated exclamation then bursts out at how brief life is. Nothing in the speech is hopeful, prayerful or a plan.`
          }
        ]
      }
    }
  ]
}
