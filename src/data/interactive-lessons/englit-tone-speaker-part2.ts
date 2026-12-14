export const englitToneSpeakerPart2Data = {
  topicSlug: 'englit-tone-speaker',
  sections: [
    {
      id: 'englitto2-intro',
      type: 'text' as const,
      content: `
# 🗣️ Tone and Speaker

**Part 2 of 7 — A Precise Vocabulary for Tone**

---

| Section |
|---------|
| 📖 Tone, Mood and Subject |
| Tone Words in Families |
| Where Tone Comes From |
| Close Reading: Housman's "To an Athlete Dying Young" |
| Writing a Precise Tone Claim |

> 🔑 **Key Concept:** Skills **5.A** and **5.B** ask you to read words for both their literal and figurative meanings and to explain what specific words and phrases do. Tone is one of the main things word choice does. Part 1 defined tone as an attitude; this part gives you the vocabulary to name that attitude exactly and the method to prove it from the words on the page.
`
    },
    {
      id: 'englitto2-terms',
      type: 'text' as const,
      content: `
## 📖 Tone, Mood and Subject

Three terms are often blurred together. Keep them apart.

| Term | Question it answers | Belongs to | Example |
|---|---|---|---|
| **Subject** | What is the text about? | The text | A young runner's death |
| **Tone** | What attitude does the speaker or narrator take toward the subject (or the listener)? | The speaker or narrator | Wry, almost congratulatory |
| **Mood** | What feeling does the text create in the reader? | The reader's experience | Uneasy sorrow |

Tone and mood can match, but they often do not. A speaker who describes a funeral in calm, even cheerful words may leave a reader more disturbed than open lamentation would. That gap is itself something to analyze.

### What the Exam Calls Tone

Section I rarely uses the word "tone" alone. Watch for these phrasings, which all ask the same thing:

- *The speaker's attitude toward ... is best described as*
- *The narrator regards ... with*
- *The tone of lines 5-8 can best be described as*
- *The speaker's description of ... conveys a sense of*

Because the question asks about the speaker or narrator, the answer must be an attitude a person can hold. "Rhyming," "descriptive" or "long" are not attitudes.
`
    },
    {
      id: 'englitto2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A narrator describes a family quarrel in calm, precise, almost scientific language, while readers finish the passage feeling shaken. Which statement best describes this situation?`,
            options: [
              `The tone is clinical, while the mood created is distressing.`,
              `The tone is distressing, because readers are left shaken.`,
              `The mood is clinical, since the narrator never shows emotion.`,
              `The tone and mood are the same, since both come from the quarrel.`
            ],
            correctAnswer: 0,
            explanation: `Tone belongs to the narrator's attitude, here cool and exact; mood is what the reader feels. Reading the reader's distress back into the narrator, or calling the narrator's detachment the mood, confuses the two terms.`
          }
        ]
      }
    },
    {
      id: 'englitto2-families',
      type: 'text' as const,
      content: `
## Tone Words in Families

"Sad" and "happy" are too blunt to earn credit. Learn tone words in families, ordered from mild to intense, so you can pick the exact strength the text supports.

| Family | Mild | Moderate | Intense |
|---|---|---|---|
| **Approving** | appreciative | admiring | reverent, worshipful |
| **Disapproving** | skeptical | critical, disdainful | contemptuous, scornful |
| **Sorrowful** | wistful | melancholy, mournful | anguished, despairing |
| **Looking back** | reminiscent | nostalgic | elegiac (formally mourning what is lost) |
| **Accepting** | patient | resigned | fatalistic |
| **Amused** | playful | wry, gently ironic | sardonic, sarcastic |
| **Detached** | objective | matter-of-fact | clinical, cold |
| **Warm** | kindly | affectionate, tender | adoring |
| **Urgent** | earnest | insistent | impassioned, frantic |

### Near-Synonyms That Are Not Interchangeable

| Pair | The difference |
|---|---|
| **wistful / nostalgic** | Wistful longs for something absent or unattainable; nostalgic longs specifically for the past |
| **wry / sardonic** | Both are dry humor; wry is mild and often self-aware, sardonic is mocking and bitter |
| **resigned / despairing** | Resignation accepts what cannot change; despair has given up hope altogether |
| **ironic / sarcastic** | Irony says one thing and means another; sarcasm is irony aimed to wound a target |
| **solemn / somber** | Solemn is dignified and serious; somber is dark and gloomy |

### Complex Tone: the *X but Y* Formula

Most passages chosen for the exam do not have a single, simple tone. A precise answer often pairs two attitudes held together:

- *affectionate but mocking*
- *grieving yet consoled*
- *admiring though uneasy*

The second word should qualify the first, not repeat it. *Sad and sorrowful* names one attitude twice; *sorrowful but resigned* names a tension.
`
    },
    {
      id: 'englitto2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A speaker remembers a childhood home with fondness and regret, and concludes that she can never return to it. Her attitude is best described as`,
            options: [
              `sardonic and dismissive`,
              `bitter and contemptuous`,
              `nostalgic and resigned`,
              `reverent and serene`
            ],
            correctAnswer: 2,
            explanation: `Fond longing for the past is nostalgia, and accepting that she cannot return is resignation. Sardonic, dismissive, bitter or contemptuous attitudes would mock or scorn the home, and reverent serenity implies worship and calm rather than loss.`
          },
          {
            question: `Which pair of tone words names a genuine tension rather than one attitude repeated?`,
            options: [
              `bitter and resentful`,
              `admiring and reverent`,
              `affectionate but critical`,
              `gloomy and despondent`
            ],
            correctAnswer: 2,
            explanation: `Affection and criticism pull in different directions, so the pair describes a complex attitude. Each of the other pairs joins two near-synonyms from the same family.`
          }
        ]
      }
    },
    {
      id: 'englitto2-sources',
      type: 'text' as const,
      content: `
## Where Tone Comes From

You cannot hear a writer's voice on the page, so tone has to be built from choices you can point to. Four sources do most of the work.

| Source | What to look at | Questions to ask |
|---|---|---|
| **Diction** | Connotation, register (formal or colloquial), concrete vs abstract words | Does this word flatter, mock, soften or sharpen? |
| **Imagery** | What sensory pictures are chosen, and what feelings cling to them | Is the image fresh, decaying, bright, cold? |
| **Detail** | What is included and what is left out | What does the speaker dwell on, and what does she pass over? |
| **Syntax** | Sentence length, questions, exclamations, fragments, word order | Is the speaker calm and balanced, or broken and hurried? |

Two further tools are worth naming because they produce tone by holding back:

- **Understatement** says less than the situation deserves, so the reader feels the gap.
- **Selection of detail** can create attitude without any evaluative word at all. A narrator who lists a rich man's twelve carriages and nothing else about him has judged him.

> 💡 **Method:** Never name a tone without naming at least one word or detail that creates it. *The tone is bitter* is a guess; *the speaker's bitterness surfaces in the word "withers"* is a claim.
`
    },
    {
      id: 'englitto2-sources-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A narrator describes a mayor's long speech only by noting that he checked his watch eleven times. The narrator's attitude toward the mayor arises chiefly from`,
            options: [
              `syntax, since broken and hurried sentences reveal the narrator's impatience`,
              `selection of detail, which passes judgment without any evaluative word`,
              `imagery, since a vivid sensory picture of the watch creates disgust`,
              `understatement, since the narrator presents a disaster as a small matter`
            ],
            correctAnswer: 1,
            explanation: `The lesson's example of the rich man's twelve carriages shows that choosing one detail and leaving out the rest can create attitude with no evaluative word, which is what the eleven glances at the watch do. Nothing in the description is broken or hurried, so syntax is not the source.`
          }
        ]
      }
    },
    {
      id: 'englitto2-housman',
      type: 'text' as const,
      content: `
## Close Reading: Housman's "To an Athlete Dying Young"

The speaker, a townsman, addresses a young runner who has died and is being carried to his grave.

> The time you won your town the race
> We chaired you through the market-place;
> Man and boy stood cheering by,
> And home we brought you shoulder-high.
>
> To-day, the road all runners come,
> Shoulder-high we bring you home,
> And set you at your threshold down,
> Townsman of a stiller town.
>
> Smart lad, to slip betimes away
> From fields where glory does not stay
> And early though the laurel grows
> It withers quicker than the rose.
>
> Eyes the shady night has shut
> Cannot see the record cut,
> And silence sounds no worse than cheers
> After earth has stopped the ears:
>
> Now you will not swell the rout
> Of lads that wore their honours out,
> Runners whom renown outran
> And the name died before the man.
>
> So set, before its echoes fade,
> The fleet foot on the sill of shade,
> And hold to the low lintel up
> The still-defended challenge-cup.
>
> And round that early-laurelled head
> Will flock to gaze the strengthless dead,
> And find unwithered on its curls
> The garland briefer than a girl's.
>
> — A. E. Housman, "To an Athlete Dying Young," *A Shropshire Lad*, 1896

**Glossary:** *chaired* = carried aloft in triumph; *betimes* = early; *laurel* = the victor's wreath; *rout* = crowd; *lintel* = the beam over a doorway.
`
    },
    {
      id: 'englitto2-housman-2',
      type: 'text' as const,
      content: `
### Tracing the Tone, Source by Source

| Source | Evidence | What it contributes |
|---|---|---|
| Structure of detail | Stanzas 1 and 2 repeat the triumphal procession: "home we brought you shoulder-high" becomes "Shoulder-high we bring you home" | The funeral is staged as a second victory parade, which is both tender and grimly ironic |
| Diction (euphemism) | "Townsman of a stiller town"; "the shady night"; "the sill of shade" | Death is never named; the softened words keep the tone calm and controlled |
| Diction (register) | "Smart lad" | Colloquial praise, as if the boy made a clever move by dying; the speaker congratulates where we expect lament |
| Imagery | The laurel that "withers quicker than the rose" | Fame is a plant that fades fast; the image carries the poem's bitterness about glory |
| Understatement | "silence sounds no worse than cheers" | Refusing to call death terrible makes the reader feel how terrible it is |
| Syntax | Short end-stopped couplets; the imperative "So set ... The fleet foot" | Steady, ceremonial rhythm, like a measured funeral march |

### Naming the Tone Precisely

| Too vague | Better | Best, with tension |
|---|---|---|
| sad | elegiac | **wryly consoling**: the speaker praises the boy's timing in order to bear the loss |
| negative about fame | cynical about fame | **bitter toward glory but tender toward the boy** |

Notice the gap between tone and mood here. The speaker's tone is composed, even congratulatory. The reader's mood is more unsettled, because consolation that depends on a young man's death is hard to accept.
`
    },
    {
      id: 'englitto2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Tone to the Evidence** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `"Smart lad, to slip betimes away" conveys a tone that is ___`,
            options: ['wryly congratulatory', 'openly despairing', 'coldly indifferent', 'fiercely angry']
          },
          {
            label: `"silence sounds no worse than cheers" is an example of ___ shaping tone`,
            options: ['understatement', 'exaggeration', 'sarcasm', 'onomatopoeia']
          },
          {
            label: `The laurel that "withers quicker than the rose" reveals an attitude toward fame that is ___`,
            options: ['disillusioned', 'reverent', 'envious', 'nostalgic']
          }
        ],
        correctAnswers: ['wryly congratulatory', 'understatement', 'disillusioned'],
        hint1: 'The speaker praises the timing of the death as a clever move.',
        hint2: 'The line says less than the situation deserves.',
        hint3: 'The speaker no longer believes glory lasts.',
        explanation: '"Smart lad" praises the dead boy with dry irony; claiming silence is "no worse" than cheers deliberately understates death; and the quickly withering laurel shows a speaker disillusioned about how long fame lasts.'
      }
    },
    {
      id: 'englitto2-writing',
      type: 'text' as const,
      content: `
## Writing a Precise Tone Claim

A good tone claim has three parts: the **attitude**, the **object** of the attitude, and the **evidence** that builds it.

| Weak | Strong |
|---|---|
| *The tone of the poem is sad.* | *Housman's speaker mourns the athlete through congratulation: calling the dead boy a "Smart lad" turns grief into dry praise for escaping a world where fame fades.* |
| *Housman uses imagery to create tone.* | *The withering laurel lets the speaker express his disillusionment with glory without ever condemning the crowd that cheered.* |

### Upgrade the Word

| If you wrote | Ask yourself | Possible upgrade |
|---|---|---|
| sad | Mourning a loss, longing for the past, or without hope? | elegiac, nostalgic, despairing |
| happy | Excited, peaceful, proud, relieved? | exuberant, serene, triumphant, relieved |
| angry | Hot or cold? Open or contained? | indignant, bitter, contemptuous |
| funny | Gentle or wounding? | playful, wry, sardonic |
| serious | Dignified, grim, or urgent? | solemn, somber, earnest |

> 🔑 **AP Connection:** Section I answer choices often pair two adjectives. Both must fit. A choice that is half right (for example, *consoling and indifferent* for Housman) is wrong, because this speaker is clearly not indifferent.
`
    },
    {
      id: 'englitto2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The speaker's attitude toward the dead athlete is best described as`,
            options: [
              `envious of his early fame and quietly relieved that he is gone`,
              `tender to him, while ironic about the fame he escaped`,
              `indifferent to him, since he is only one of many runners`,
              `angry at him for wasting his talent through recklessness`
            ],
            correctAnswer: 1,
            explanation: `The poem honors the boy with a procession and a garland "unwithered," while its irony targets fame that "withers quicker than the rose." Nothing suggests envy, indifference or blame for recklessness.`
          },
          {
            question: `In context, the repetition of "shoulder-high" in the first two stanzas primarily serves to`,
            options: [
              `show that the town has forgotten his victory`,
              `recast the funeral as a second triumphal procession`,
              `suggest the speaker carried the boy alone`,
              `mark a change from a formal to a casual register`
            ],
            correctAnswer: 1,
            explanation: `The same lift that celebrated the race now carries the body, so the burial echoes the victory. The town clearly remembers the race, "we" shows a group, and the register stays the same across both stanzas.`
          },
          {
            question: `The phrase "Townsman of a stiller town" is best described as`,
            options: [
              `a euphemism`,
              `a sarcastic insult to the boy's home`,
              `a literal description of a quiet village`,
              `an angry protest against the boy's fate`
            ],
            correctAnswer: 0,
            explanation: `The "stiller town" is the graveyard, so the phrase names death gently without stating it. It is not literal, it does not mock the boy's home, and its calm diction carries no protest.`
          }
        ]
      }
    },
    {
      id: 'englitto2-input',
      type: 'input-boxes' as const,
      content: `
**Name the Term** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `The feeling a text creates in the reader, as opposed to the speaker's attitude`,
            answer: 'mood',
            acceptableAnswers: ['the mood', 'atmosphere']
          },
          {
            question: `Word choice, considered for its connotation and register`,
            answer: 'diction',
            acceptableAnswers: ['word choice']
          },
          {
            question: `A mild or indirect word substituted for a harsh one, like "a stiller town" for the grave`,
            answer: 'euphemism',
            acceptableAnswers: ['a euphemism', 'euphemisms']
          }
        ],
        hint1: 'Tone belongs to the speaker; this belongs to the reader.',
        hint2: 'The first source of tone in the table.',
        hint3: 'From Greek for "speaking well."',
        explanation: 'Mood is the reader\'s emotional experience, diction is the writer\'s choice of words, and a euphemism softens something painful, as Housman does with death.'
      }
    }
  ]
}
