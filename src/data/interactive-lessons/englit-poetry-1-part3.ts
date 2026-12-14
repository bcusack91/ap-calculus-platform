export const englitPoetry1Part3Data = {
  topicSlug: 'englit-poetry-1',
  sections: [
    {
      id: 'englitpo3-intro',
      type: 'text' as const,
      content: `
# 🌿 Poetry Analysis I

**Part 3 of 7 — Contrast and Shift**

---

| Section |
|---------|
| 📖 Kinds of Contrast in Poems |
| Close Reading: Sonnet 130 Against the Love-Poem Tradition |
| Close Reading: Hardy's "The Darkling Thrush" |
| Explaining a Contrast |

> 🔑 **Key Concept:** Poems often mean most where something changes or collides. Skill **3.D** asks you to explain the function of contrasts within a text: what two sides are set against each other, and what the collision reveals.
`
    },
    {
      id: 'englitpo3-kinds',
      type: 'text' as const,
      content: `
## 📖 Kinds of Contrast in Poems

| Kind | Definition | Example |
|---|---|---|
| **Juxtaposition** | Placing two things side by side so the reader compares them | Hardy sets a "full-hearted evensong" against "bleak twigs" |
| **Antithesis** | Opposites set in balanced, parallel phrasing | Hardy's "whereof he knew / And I was unaware" sets the bird's knowledge against the speaker's ignorance |
| **Shift** | A change in tone, speaker's attitude, time or focus | Sonnet 73's couplet turns from the speaker to the listener |
| **Expectation vs. reality** | A gap between what a tradition or situation leads us to expect and what the poem gives | A love sonnet that refuses to praise |

### Words That Often Mark a Shift

**but, yet, and yet, still, though, then, now, till, at once, so.** These small words are often the hinge of a poem. When you see one, ask what was true before it and what is true after.
`
    },
    {
      id: 'englitpo3-kinds-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the lines "All summer the swallows wheeled above the barn; / Now the rafters hold only dust and wind," the word "Now" chiefly marks a shift in which`,
            options: [
              `the barn moves from remembered summer life to present emptiness`,
              `the season turns and the ruined barn is slowly put back in repair`,
              `the speaker moves from fear of the old barn to fondness for it`,
              `the swallows move from the barn's rafters out to the open fields`
            ],
            correctAnswer: 0,
            explanation: `Before "Now," the barn is full of wheeling swallows; after it, only "dust and wind," a shift in time that sets lost life against emptiness. Reading it as repair reverses the order of the two lines.`
          }
        ]
      }
    },
    {
      id: 'englitpo3-130',
      type: 'text' as const,
      content: `
## Close Reading: Sonnet 130 Against the Love-Poem Tradition

Love poets of Shakespeare's era, following the Italian poet Petrarch, often praised a beloved feature by feature with dazzling comparisons: eyes like the sun, lips like coral, cheeks like roses. Sonnet 130 sets itself against that tradition.

> My mistress' eyes are nothing like the sun;
> Coral is far more red, than her lips red:
> If snow be white, why then her breasts are dun;
> If hairs be wires, black wires grow on her head.
> I have seen roses damask'd, red and white,
> But no such roses see I in her cheeks;
> And in some perfumes is there more delight
> Than in the breath that from my mistress reeks.
> I love to hear her speak, yet well I know
> That music hath a far more pleasing sound:
> I grant I never saw a goddess go;
> My mistress, when she walks, treads on the ground:
> And yet by heaven, I think my love as rare,
> As any she belied with false compare.
>
> — William Shakespeare, Sonnet 130, 1609

*Glossary:* "dun" means dull grayish-brown; "damask'd" means mingled red and white; "reeks" meant simply "is breathed out," without today's sense of a bad smell; "she" in the last line means "woman"; "belied" means misrepresented.

| Lines | Conventional comparison | What the speaker says instead |
|---|---|---|
| 1–4 | Eyes like the sun, lips like coral, skin like snow, hair like golden wire | Her eyes are "nothing like the sun"; her hair is "black wires" |
| 5–8 | Cheeks like roses, breath like perfume | "no such roses"; perfume has "more delight" |
| 9–12 | Voice like music, walk like a goddess | "music hath a far more pleasing sound"; she "treads on the ground" |
| 13–14 | (the turn) | "And yet": his love is as "rare" as any woman flattered "with false compare" |

### What the Contrast Does

For twelve lines the poem seems to insult the woman. The couplet's "And yet" reveals the real target: the **"false compare"** of conventional love poetry. Set against exaggerated praise, the speaker's plain honesty becomes the proof of real love. The contrast is not between a beautiful woman and a plain one but between **flattery** and **truth**.
`
    },
    {
      id: 'englitpo3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In Sonnet 130, the couplet beginning "And yet" primarily serves to`,
            options: [
              `apologize to the mistress for the unkind descriptions in the quatrains`,
              `reveal that the target is poetic flattery, not the woman`,
              `introduce a second woman whom the speaker prefers to his mistress`,
              `confirm that the speaker finds his mistress less beautiful than others`
            ],
            correctAnswer: 1,
            explanation: `"And yet" turns the poem: the speaker's love is as rare as that of any woman praised "with false compare," so the earlier denials mock exaggerated comparisons. The couplet does not apologize, introduce a rival or rank her below others.`
          },
          {
            question: `The speaker's attitude toward conventional love poetry is best described as`,
            options: [
              `reverent`,
              `wryly skeptical`,
              `openly envious`,
              `indifferent`
            ],
            correctAnswer: 1,
            explanation: `The speaker calls such comparisons "false compare" and spends twelve lines deflating them, with humor rather than bitterness. That is skepticism, not reverence, envy or indifference.`
          }
        ]
      }
    },
    {
      id: 'englitpo3-hardy',
      type: 'text' as const,
      content: `
## Close Reading: Hardy's "The Darkling Thrush"

Thomas Hardy dated this poem December 1900, at the close of the nineteenth century. "Darkling" means "in the dark."

> I leant upon a coppice gate
> When Frost was spectre-gray,
> And Winter's dregs made desolate
> The weakening eye of day.
> The tangled bine-stems scored the sky
> Like strings from broken lyres,
> And all mankind that haunted nigh
> Had sought their household fires.
>
> The land's sharp features seemed to be
> The Century's corpse outleant,
> His crypt the cloudy canopy,
> The wind his death-lament.
> The ancient pulse of germ and birth
> Was shrunken hard and dry,
> And every spirit upon earth
> Seemed fervourless as I.
>
> At once a voice outburst among
> The bleak twigs overhead
> In a full-hearted evensong
> Of joy illimited;
> An aged thrush, frail, gaunt, and small,
> In blast-beruffled plume,
> Had chosen thus to fling his soul
> Upon the growing gloom.
>
> So little cause for carollings
> Of such ecstatic sound
> Was written on terrestrial things
> Afar or nigh around,
> That I could think there trembled through
> His happy good-night air
> Some blessed Hope, whereof he knew
> And I was unaware.
>
> — Thomas Hardy, "The Darkling Thrush," 1900

*Glossary:* a coppice is a thicket of small trees; bine-stems are climbing plant stems; "outleant" means stretched out; "evensong" is an evening song or service.
`
    },
    {
      id: 'englitpo3-hardy-2',
      type: 'text' as const,
      content: `
### The Structure of the Contrast

| Stanzas | Focus | Key language |
|---|---|---|
| 1–2 | A dead winter landscape and a spiritless speaker | "spectre-gray," "desolate," "The Century's corpse," "fervourless as I" |
| 3 | The thrush's sudden song | "At once," "full-hearted evensong," "joy illimited" |
| 4 | The speaker's response | "I could think," "Some blessed Hope, whereof he knew / And I was unaware" |

The poem divides evenly: two stanzas of death, two of song. "At once" is the hinge.

### Contrasts Within the Contrast

- **The singer is not young.** The thrush is "aged," "frail, gaunt, and small," its feathers ruffled by the wind. Joy comes from a creature as worn as the landscape, which makes the song more surprising and more moving.
- **The speaker does not share the joy.** The last lines set "he knew" against "I was unaware." Hardy's speaker can only "think" there might be hope; he cannot feel it himself.

The poem therefore ends with a tension, not a conversion: hope is present in the world, but the speaker sees it only from outside.
`
    },
    {
      id: 'englitpo3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Find the Hinge** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `In "The Darkling Thrush," the words that mark the shift from desolation to song are ___`,
            options: ['"At once"', '"So little"', '"I leant"', '"The wind"']
          },
          {
            label: `In Sonnet 130, the turn from denial to declaration comes with ___`,
            options: ['"And yet"', '"If snow"', '"I grant"', '"But no"']
          },
          {
            label: `Setting a "full-hearted evensong" against "bleak twigs" is an example of ___`,
            options: ['juxtaposition', 'personification', 'enjambment', 'a refrain']
          }
        ],
        correctAnswers: ['"At once"', '"And yet"', 'juxtaposition'],
        hint1: 'The first words of the third stanza.',
        hint2: 'The first words of the couplet.',
        hint3: 'Two things placed side by side for comparison.',
        explanation: '"At once" opens the thrush stanza; "And yet" opens Sonnet 130\'s couplet; and placing joyful song beside bleak twigs is juxtaposition.'
      }
    },
    {
      id: 'englitpo3-explain',
      type: 'text' as const,
      content: `
## Explaining a Contrast

Identifying "there is a contrast" earns little. A full explanation has three steps.

| Step | Sonnet 130 | "The Darkling Thrush" |
|---|---|---|
| 1. Name both sides precisely | Conventional "false compare" vs. plain description | A dead century's landscape vs. an old bird's ecstatic song |
| 2. Say what the contrast reveals | Honest love needs no exaggeration | Hope can appear where nothing in the world justifies it |
| 3. Note any complication | The "insults" are affectionate, not cruel | The speaker cannot share the hope he perceives |

> 🔑 **AP Connection:** Section I questions often ask about "the shift" in a poem or "the contrast between" two parts. The best answer usually describes both sides and the relationship between them, not just one side.

### Common Mistakes

- **Reading only half the contrast.** Sonnet 130 read without its couplet looks like an insult poem.
- **Calling every change a volta.** A volta is a significant turn in thought or direction, not every new image.
- **Resolving tension too neatly.** Writing that Hardy's speaker "becomes hopeful" ignores "I was unaware."
`
    },
    {
      id: 'englitpo3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice: "The Darkling Thrush"** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In context, the description of the thrush as "aged" and "frail, gaunt, and small" primarily serves to`,
            options: [
              `make its joyful song more surprising in a bleak scene`,
              `suggest that the bird will soon die in the winter cold`,
              `show that the speaker pities the bird more than himself`,
              `explain why the bird's song is weak and hard to hear`
            ],
            correctAnswer: 0,
            explanation: `A worn, ruffled bird singing "joy illimited" heightens the contrast with the dead landscape. The poem does not predict its death, the speaker's focus is the song's meaning rather than pity, and the song is "full-hearted," not weak.`
          },
          {
            question: `The speaker's attitude toward the thrush's song in the final stanza is best described as`,
            options: [
              `confident joy`,
              `tentative wonder`,
              `scornful disbelief`,
              `quiet resentment`
            ],
            correctAnswer: 1,
            explanation: `He "could think" the song carries "Some blessed Hope," but admits he is "unaware" of it, so he is moved but uncertain. He does not share the joy confidently, and nothing in his language is scornful or resentful.`
          },
          {
            question: `The phrase "The Century's corpse outleant" contributes to the poem chiefly by`,
            options: [
              `turning a winter landscape into the death of an era`,
              `describing the burial of a person the speaker once knew`,
              `predicting the events of the century that is to come`,
              `contrasting the countryside with a crowded city cemetery`
            ],
            correctAnswer: 0,
            explanation: `The land's "sharp features" become the corpse of the century, so the season's deadness becomes the end of an age. No actual person is buried, the image looks back rather than forward, and no city appears.`
          }
        ]
      }
    }
  ]
}
