export const englitPoetry1Part4Data = {
  topicSlug: 'englit-poetry-1',
  sections: [
    {
      id: 'englitpo4-intro',
      type: 'text' as const,
      content: `
# 🌿 Poetry Analysis I

**Part 4 of 7 — Word Choice: Literal, Figurative and Loaded Words**

---

| Section |
|---------|
| 📖 Tools for Reading a Single Word |
| Close Reading: Blake's "London" |
| Close Reading: Frost's "The Road Not Taken" |
| Writing Word-Level Commentary |

> 🔑 **Key Concept:** Poems are compressed, so single words carry heavy loads. Skill **5.A** asks you to distinguish between the literal and figurative meanings of words and phrases; Skill **5.B** asks you to explain the function of specific words and phrases. The question is always: why **this** word and not a near-synonym?
`
    },
    {
      id: 'englitpo4-tools',
      type: 'text' as const,
      content: `
## 📖 Tools for Reading a Single Word

| Term | Meaning | Example |
|---|---|---|
| **Denotation** | The dictionary meaning | "chartered": granted rights or mapped by a legal document |
| **Connotation** | The associations and feelings a word carries | "chartered" suggests ownership, control, commerce |
| **Literal meaning** | What the words say on the surface | Two paths split in a forest |
| **Figurative meaning** | What the words suggest beyond the surface | A choice between two ways of living |
| **Diction** | The writer's overall pattern of word choice (formal, plain, archaic, clinical) | Hardy's "spectre-gray," "dregs," "corpse" build a deathly diction |
| **Ambiguity** | A word or phrase that supports more than one meaning at once | Frost's "sigh": regret? satisfaction? |
| **Oxymoron** | Two contradictory words joined | "marriage hearse" |

### Where to Look First

- **Repeated words:** repetition marks what a speaker cannot stop noticing.
- **Words at line ends or in titles:** position adds weight.
- **Surprising words:** a word that does not quite fit its context is usually a clue.
- **Words with two meanings:** poets often activate both.
`
    },
    {
      id: 'englitpo4-tools-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student writes that "chartered" in Blake's "London" means "granted rights or mapped by a legal document" and stops there. Based on the lesson, the commentary would improve most if the student added`,
            options: [
              `a second dictionary sense so that the denotation is fully complete`,
              `how the word's suggestion of ownership shapes the speaker's view`,
              `a note on where the word falls in the rhythm of the line it appears in`,
              `the poem's date and a short account of how Blake's city was governed`
            ],
            correctAnswer: 1,
            explanation: `The student has given only the denotation; the lesson's table notes that "chartered" suggests ownership, control and commerce, and Skill 5.B asks for the function of that meaning. Another dictionary sense would still describe the word without explaining what it does.`
          }
        ]
      }
    },
    {
      id: 'englitpo4-blake',
      type: 'text' as const,
      content: `
## Close Reading: Blake's "London"

> I wander through each chartered street,
> Near where the chartered Thames does flow,
> A mark in every face I meet,
> Marks of weakness, marks of woe.
>
> In every cry of every man,
> In every infant's cry of fear,
> In every voice, in every ban,
> The mind-forged manacles I hear:
>
> How the chimney-sweeper's cry
> Every blackening church appals,
> And the hapless soldier's sigh
> Runs in blood down palace-walls.
>
> But most, through midnight streets I hear
> How the youthful harlot's curse
> Blasts the new-born infant's tear,
> And blights with plagues the marriage hearse.
>
> — William Blake, "London," *Songs of Experience*, 1794

*Glossary:* a "ban" is an official prohibition or curse; "appals" means dismays (and comes from a word meaning "to make pale"); a harlot is a prostitute; "blights" means withers or ruins.

| Word or phrase | Literal meaning | Figurative or added meaning |
|---|---|---|
| "chartered" (twice) | Streets laid out and governed by legal charter | Even the river is owned; nothing in the city is free |
| "mark" / "marks" | To notice (verb); visible signs (noun) | The act of looking keeps finding damage: every glance becomes a wound |
| "every" (repeated) | Each one | Suffering is total, not occasional |
| "mind-forged manacles" | Chains made by minds | People are bound by habits, fears and ideas, not iron; the image is figurative |
| "blackening church" | A church darkened by soot | A church morally darkened by tolerating child labor |
| "marriage hearse" | (impossible literally) | An oxymoron: marriage, a beginning, is joined to death |

### Why "Chartered"?

Blake could have written "crowded street" or "busy street." "Chartered" names a legal, commercial fact, and applying it to a river, something that should be wild and free, shows how far control extends. The repetition of the word in two lines turns a technical term into an accusation.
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
            question: `In context, the phrase "mind-forged manacles" primarily suggests that the people of London are`,
            options: [
              `held in prisons that the city has recently built`,
              `constrained by ideas and fears, not by chains`,
              `forging iron goods in the city's busy factories`,
              `free in body and spirit despite their poverty`
            ],
            correctAnswer: 1,
            explanation: `"Mind-forged" makes the manacles figurative: the restraints are made by minds, through habit, fear and ideology. The poem mentions no new prisons or factories, and "manacles" rules out people who are "free in body and spirit."`
          },
          {
            question: `The repetition of "mark" as both verb and noun in lines 3–4 chiefly serves to`,
            options: [
              `show that the speaker is a painter who marks his canvases`,
              `suggest that the speaker himself caused the people's suffering`,
              `link the speaker's act of noticing to the damage he finds`,
              `indicate that the faces are scarred from a recent war`
            ],
            correctAnswer: 2,
            explanation: `The speaker "mark[s]" (notices) and finds "marks" (signs) of weakness and woe, so looking and finding damage become one action. He is not a painter, does not cause the suffering, and the marks are signs of misery, not literal war scars.`
          }
        ]
      }
    },
    {
      id: 'englitpo4-frost',
      type: 'text' as const,
      content: `
## Close Reading: Frost's "The Road Not Taken"

This is one of the most quoted and most misread poems in English. Read the second and third stanzas for what they say about the roads.

> Then took the other, as just as fair,
> And having perhaps the better claim,
> Because it was grassy and wanted wear;
> Though as for that the passing there
> Had worn them really about the same,
>
> And both that morning equally lay
> In leaves no step had trodden black.
>
> — Robert Frost, "The Road Not Taken," *Mountain Interval*, 1916

| Words | What they say about the two roads |
|---|---|
| "as just as fair" | The second road is equal to the first |
| "perhaps the better claim" | Only "perhaps," a hedge |
| "worn them really about the same" | The roads were practically identical |
| "both that morning equally lay" | Equal again |

Now the last stanza:

> I shall be telling this with a sigh
> Somewhere ages and ages hence:
> Two roads diverged in a wood, and I—
> I took the one less traveled by,
> And that has made all the difference.

### What the Word Choices Reveal

- **"I shall be telling":** the speaker imagines how he will tell the story in the future. The famous last lines are a story he expects to tell, not a description of what happened.
- **"less traveled by":** the earlier stanzas said the roads were worn "about the same." The future version of the story will be tidier than the truth.
- **"a sigh":** the word is ambiguous. A sigh can express regret, nostalgia or contentment, and the poem does not settle which.
- **"all the difference":** "difference" does not say whether the difference was good or bad.

The literal subject is a walk in a "yellow wood." The figurative subject is how people turn chance choices into stories about who they are. Reading the diction closely changes the poem from a slogan about nonconformity into a reflection on memory and self-narration.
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
            question: `The associations and feelings a word carries beyond its dictionary meaning`,
            answer: 'connotation',
            acceptableAnswers: ['connotations']
          },
          {
            question: `Two contradictory words joined, like Blake's "marriage hearse"`,
            answer: 'oxymoron',
            acceptableAnswers: ['an oxymoron']
          },
          {
            question: `A word or phrase that supports more than one meaning at once, like Frost's "sigh"`,
            answer: 'ambiguity',
            acceptableAnswers: ['ambiguous', 'double meaning']
          }
        ],
        hint1: 'The opposite of denotation.',
        hint2: 'From Greek words for "sharp" and "dull."',
        hint3: 'The noun form of "ambiguous."',
        explanation: 'Connotation is a word\'s associations; an oxymoron joins contradictory terms; and ambiguity lets a word hold several meanings at once.'
      }
    },
    {
      id: 'englitpo4-commentary',
      type: 'text' as const,
      content: `
## Writing Word-Level Commentary

Strong commentary on a single word moves through four steps.

| Step | Question | Example on Blake's "chartered" |
|---|---|---|
| 1. Literal | What does the word denote? | Granted rights or laid out by legal charter |
| 2. Connotation | What does it suggest? | Ownership, regulation, commerce |
| 3. Choice | Why this word rather than a near-synonym? | "Crowded" would describe; "chartered" accuses |
| 4. Function | How does it serve the poem's meaning? | Applied even to the Thames, it shows control reaching everything, preparing for the "manacles" of stanza 2 |

**Model sentence:** By calling even the Thames "chartered," Blake's speaker extends legal ownership to a river that should run free, so the word becomes the first sign of a city where control reaches everything, a control the poem will later locate inside people's minds as "mind-forged manacles."

> 🔑 **AP Connection:** Section I asks many questions in the form "In context, the word ___ most nearly means" or "The word ___ primarily serves to." The words "in context" are a warning: the most common dictionary meaning is often the wrong answer.

### Common Mistakes

- **Stopping at "has a negative connotation."** Say which associations, and why they matter here.
- **Treating ambiguity as a flaw.** Poets often build in two meanings; your job is to explain what each adds.
- **Reading only the famous lines.** The final stanza of "The Road Not Taken" means something different once you read the middle stanzas.
`
    },
    {
      id: 'englitpo4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In "The Road Not Taken," the phrases "as just as fair" and "really about the same" primarily serve to`,
            options: [
              `establish that the two roads were nearly equal`,
              `show that the speaker chose the more difficult road`,
              `prove that the speaker regrets his choice of path`,
              `explain that the wood had been recently cleared`
            ],
            correctAnswer: 0,
            explanation: `Both phrases stress how alike the roads were, which complicates the later claim of taking the one "less traveled by." The speaker does not call his road harder, the lines show no regret, and no clearing is described.`
          },
          {
            question: `In context, the speaker's claim that he will one day say he took the road "less traveled by" suggests that`,
            options: [
              `he has forgotten which road he actually took that day`,
              `the road he chose was truly the less popular path`,
              `memory will reshape a nearly equal choice into a story`,
              `other travelers had warned him away from the other road`
            ],
            correctAnswer: 2,
            explanation: `The middle stanzas say the roads were worn "about the same," so the future telling will make the choice sound more decisive than it was. He remembers the choice, the poem undercuts the idea of a truly less popular road, and no warnings are mentioned.`
          },
          {
            question: `In "London," the repetition of "every" in the second stanza most directly emphasizes`,
            options: [
              `the speaker's dislike of noise`,
              `how widespread the suffering is`,
              `the size of London's population`,
              `the variety of the city's music`
            ],
            correctAnswer: 1,
            explanation: `"Every cry of every man," "every infant's cry," "every voice": the repetition makes suffering universal in the city. The speaker hears "manacles," not mere noise or music, and the point is the extent of misery, not population size.`
          }
        ]
      }
    }
  ]
}
