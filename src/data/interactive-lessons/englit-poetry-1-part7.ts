export const englitPoetry1Part7Data = {
  topicSlug: 'englit-poetry-1',
  sections: [
    {
      id: 'englitpo7-intro',
      type: 'text' as const,
      content: `
# 🌿 Poetry Analysis I

**Part 7 of 7 — Unit 2 Synthesis: Reading a Whole Poem**

---

| Section |
|---------|
| 📖 The Unit 2 Toolkit |
| Practice Poem: Dickinson's "Hope" |
| Annotating Layer by Layer |
| From Annotation to Thesis |
| Mixed Review |

> 🔑 **Key Concept:** On the exam the tools do not arrive one at a time. A single poem asks you to read its speaker, structure, contrasts, word choice and comparisons together, and to turn what you see into one defensible claim about meaning.
`
    },
    {
      id: 'englitpo7-toolkit',
      type: 'text' as const,
      content: `
## 📖 The Unit 2 Toolkit

| Tool | Skill | Core question | Where this lesson taught it |
|---|---|---|---|
| Speaker, tone, imagery | (Part 1) | Who speaks, with what attitude, through which images? | Part 1 |
| Line, stanza, form | 3.C | How does the arrangement develop the ideas? | Part 2: Sonnet 73, Keats, Whitman |
| Contrast and shift | 3.D | What is set against what, and where does the poem turn? | Part 3: Sonnet 130, "The Darkling Thrush" |
| Word choice | 5.A, 5.B | What do specific words denote, connote and do here? | Part 4: "London," "The Road Not Taken" |
| Simile and metaphor | 6.A, 6.B | Which qualities transfer, and to what effect? | Part 5: Burns, Wordsworth, Sonnet 73, Keats |
| The essay | 7.A and the Q1 rubric | Can you build a line of reasoning from these observations? | Part 6 |

### A Reading Sequence for Any Poem

1. Read the title and the poem straight through once.
2. Identify the **speaker** and **situation**.
3. Mark the **structure**: stanzas, sentences, the turn.
4. Circle **repeated, surprising or loaded words**.
5. Name the **central comparison**, if there is one, and what transfers.
6. Ask what the poem says by the end that it did not say at the start.
`
    },
    {
      id: 'englitpo7-toolkit-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Reading a new poem, a student notices that its first eight lines describe a frozen garden and its last six imagine spring returning. This observation completes which step of the reading sequence, using which tool?`,
            options: [
              `Circling loaded words, using word choice and connotation`,
              `Naming the central comparison, using simile and metaphor`,
              `Identifying the speaker and situation, using speaker and tone`,
              `Marking the structure and the turn, using contrast and shift`
            ],
            correctAnswer: 3,
            explanation: `Step 3 asks the reader to mark stanzas, sentences and "the turn," and the contrast-and-shift tool asks "where does the poem turn?" The move from frozen garden to spring is a turn, not a comparison in which qualities transfer from one thing to another.`
          }
        ]
      }
    },
    {
      id: 'englitpo7-poem',
      type: 'text' as const,
      content: `
## Practice Poem: Dickinson's "Hope"

> Hope is the thing with feathers
> That perches in the soul,
> And sings the tune without the words,
> And never stops at all,
>
> And sweetest in the gale is heard;
> And sore must be the storm
> That could abash the little bird
> That kept so many warm.
>
> I've heard it in the chillest land,
> And on the strangest sea;
> Yet, never, in extremity,
> It asked a crumb of me.
>
> — Emily Dickinson, "Hope," text as first published in *Poems, Second Series*, 1891

*Note:* Dickinson's manuscripts use dashes and capitals that her first editors regularized; the wording above is the 1891 printed text. "Abash" means to make ashamed or disconcerted; "extremity" means the utmost danger or need.
`
    },
    {
      id: 'englitpo7-annotate',
      type: 'text' as const,
      content: `
## Annotating Layer by Layer

| Layer | What you notice | What it suggests |
|---|---|---|
| **Speaker** | An "I" appears only in stanza 3: "I've heard it" | The poem moves from a general definition to personal testimony |
| **Structure** | Three quatrains: what hope is; how it endures storms; what it asks | A definition, a test and a verdict |
| **Comparison** | An extended metaphor: hope is a bird that "perches," "sings," keeps others "warm" | Hope is small and fragile in body yet constant in song |
| **Word choice** | "thing with feathers" | Hope is not named as a bird at first; the vague "thing" makes it mysterious and modest |
| **Word choice** | "the tune without the words" | Hope does not argue or promise anything specific; it is a feeling, not a reason |
| **Contrast** | "sweetest in the gale," "sore must be the storm" vs. "the little bird" | The bird's song is strongest exactly when conditions are worst |
| **Shift** | "Yet, never, in extremity, / It asked a crumb of me." | The turn moves from what hope gives to what it never takes |
| **Word choice** | "crumb" | The smallest possible payment; hope asks nothing at all |

### The Pattern

Every stanza sets the bird's smallness against great forces: the soul it lives in, the gale, the chillest land, the strangest sea. The final turn makes the contrast moral as well as physical. Hope is tiny and fragile, yet it sustains people in the worst conditions and asks nothing in return.
`
    },
    {
      id: 'englitpo7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Practice Set: "Hope"** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In context, the phrase "the tune without the words" most likely suggests that hope`,
            options: [
              `is a feeling that persists with no need for reasons or promises`,
              `is so faint that most people never manage to hear it at all`,
              `has been forgotten by those who once knew how to express it`,
              `sounds sweet to the speaker but meaningless to everyone else`
            ],
            correctAnswer: 0,
            explanation: `A wordless tune continues without stating anything, so hope endures without explanations or guarantees. The poem says it "never stops" and is "sweetest in the gale," so it is not faint, forgotten or meaningless to others.`
          },
          {
            question: `The second stanza develops the poem's central metaphor chiefly by`,
            options: [
              `describing the bird's migration to a warmer climate`,
              `showing that the bird sings best in the harshest storm`,
              `revealing that the storm has finally silenced the bird`,
              `comparing the bird's song to the speaker's own poetry`
            ],
            correctAnswer: 1,
            explanation: `Hope is "sweetest in the gale," and only a very "sore" storm could "abash" it, so the metaphor stresses endurance under pressure. There is no migration, the bird is not silenced, and the stanza makes no comparison to the speaker's poetry.`
          },
          {
            question: `The final two lines ("Yet, never, in extremity, / It asked a crumb of me") primarily emphasize that hope`,
            options: [
              `demands sacrifice in return for its comfort`,
              `abandons the speaker in her worst moments`,
              `gives freely and asks nothing in return`,
              `must be fed carefully if it is to survive`
            ],
            correctAnswer: 2,
            explanation: `"Never" and "a crumb," the smallest possible gift, stress that hope asks for nothing even in "extremity." It demands no sacrifice, stays with the speaker, and does not need feeding.`
          }
        ]
      }
    },
    {
      id: 'englitpo7-thesis',
      type: 'text' as const,
      content: `
## From Annotation to Thesis

*Practice prompt in the style of Question 1:* In the following poem by Emily Dickinson, the speaker defines hope. Read the poem carefully. Then, in a well-written essay, analyze how Dickinson uses literary elements and techniques to convey a complex understanding of hope.

| Draft | Assessment |
|---|---|
| "Dickinson uses an extended metaphor of a bird." | Names a technique; no interpretation |
| "Dickinson says hope is important." | A claim, but too general to defend with specifics |
| "Through an extended metaphor that keeps setting a small bird against great storms, Dickinson presents hope as fragile in form yet unbreakable in function, a sustaining force that, by the final turn, asks nothing of the people it sustains." | Defensible, specific, and organized: it suggests three paragraphs (smallness, endurance, the gift) |

### A Possible Line of Reasoning

| ¶ | Claim | Key evidence |
|---|---|---|
| 1 | Dickinson defines hope modestly, as an unnamed "thing" with a wordless song | "thing with feathers," "the tune without the words" |
| 2 | The bird's smallness makes its endurance in storms more striking | "sweetest in the gale," "sore must be the storm," "the little bird" |
| 3 | The turn redefines hope as a gift, not a bargain | "Yet, never, in extremity, / It asked a crumb of me" |

> 🔑 **AP Connection:** For Row C, a writer might note a complication: the bird "perches," the verb for a light, temporary landing, yet it "never stops at all." Hope is presented as both fleeting in posture and permanent in song.
`
    },
    {
      id: 'englitpo7-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Unit 2 Vocabulary Review** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `A metaphor sustained across a whole poem, like Dickinson's hope-as-bird, is an ___`,
            options: ['extended metaphor', 'oxymoron', 'allusion', 'end-stopped line']
          },
          {
            label: `The turn in a sonnet, often at line 9 or in the couplet, is called the ___`,
            options: ['volta', 'caesura', 'refrain', 'stanza']
          },
          {
            label: `A comparison using "like" or "as," such as "lonely as a Cloud," is a ___`,
            options: ['simile', 'metaphor', 'pun', 'paradox']
          }
        ],
        correctAnswers: ['extended metaphor', 'volta', 'simile'],
        hint1: 'The comparison keeps going.',
        hint2: 'From the Italian for "turn."',
        hint3: 'Look for "as."',
        explanation: 'A metaphor developed over a poem is an extended metaphor; the sonnet\'s turn is the volta; and an explicit "like" or "as" comparison is a simile.'
      }
    },
    {
      id: 'englitpo7-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which pair of poems from this unit both place their main turn after a long description of decline or deadness?`,
            options: [
              `"London" and "I wandered lonely as a Cloud"`,
              `Sonnet 73 and "The Darkling Thrush"`,
              `"A Red, Red Rose" and "The Road Not Taken"`,
              `"When I Heard the Learn'd Astronomer" and "London"`
            ],
            correctAnswer: 1,
            explanation: `Sonnet 73 turns in its couplet after three images of decline, and Hardy's poem turns at "At once" after two stanzas of a dead landscape. "London" never turns from its catalog of suffering, and the other poems are not built on decline.`
          },
          {
            question: `A student's thesis reads: "In 'London,' Blake uses repetition and imagery." The most important missing element is`,
            options: [
              `a list of every repeated word in the poem`,
              `a claim about what the choices reveal about the city`,
              `a summary of the poem's four stanzas in order`,
              `the year in which the poem was first published`
            ],
            correctAnswer: 1,
            explanation: `A thesis must present a defensible interpretation, here a claim about what Blake's choices show about London. Lists, summaries and dates add information without interpretation.`
          },
          {
            question: `Which statement about free verse is most accurate?`,
            options: [
              `It has no structure, so line breaks are not worth analyzing`,
              `It must still rhyme, though not in a regular pattern`,
              `It lacks fixed meter and rhyme but still uses deliberate structure`,
              `It was invented in the twentieth century by modernist poets`
            ],
            correctAnswer: 2,
            explanation: `Free verse drops fixed meter and rhyme, but poets like Whitman shape it with repetition, line length and placement. It need not rhyme, its line breaks are choices worth analyzing, and Whitman was writing it in the nineteenth century.`
          }
        ]
      }
    }
  ]
}
