export const englitNarrativeComplexityPart7Data = {
  topicSlug: 'englit-narrative-complexity',
  sections: [
    {
      id: 'englitna7-intro',
      type: 'text' as const,
      content: `
# 🧠 Narrative Complexity

**Part 7 of 7 — Narrative Complexity Synthesis**

---

| Section |
|---------|
| 📖 The Toolkit in One Table |
| A Four-Question Workflow |
| New Passage: The Governess Arrives at Bly |
| A Worked Annotation |
| Mixed Review |

> 🔑 **Key Concept:** Complex narratives layer time, tellers and meanings. This part pulls the topic together and applies it to a passage you have not yet analyzed: the first page of the governess's own manuscript in *The Turn of the Screw*.
`
    },
    {
      id: 'englitna7-toolkit',
      type: 'text' as const,
      content: `
## 📖 The Toolkit in One Table

| Part | Idea | Central question | Key example |
|---|---|---|---|
| 1 | Ambiguity, contradiction, layered meaning | What readings does the text support? | (concepts) |
| 2 | Story order vs telling order | Why is this event told *here*? | *The Moonstone*'s 1799 prologue; Benjy's nail |
| 3 | Frame narratives | Who hears the story, and who passes it on? | The *Nellie* on the Thames; Douglas's manuscript |
| 4 | Multiple narrators and documents | Who chose these voices, and who is missing? | Miss Clack; *Dracula*'s notes; Caddy |
| 5 | Sustained ambiguity | What does the work gain by refusing to decide? | "dispossessed"; Marlow's lie |
| 6 | The exam | How does structure become a claim? | Betteredge at his desk; the Q3 model |

## A Four-Question Workflow

1. **Order.** When is the narrator telling this, and when did it happen? Mark every shift in time.
2. **Layers.** Who is speaking to whom? Is there a frame, a listener or a compiler?
3. **Voices.** What does this teller know, want and fail to see? Is anyone missing?
4. **Openness.** Where does the passage support two readings? What does that tension mean?

Then write one sentence that links the answers: *how* the telling shapes *what* the passage means.
`
    },
    {
      id: 'englitna7-toolkit-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Annotating a new passage, a student notes that the narrator is an old woman writing about her girlhood and that her letters are introduced by an unnamed editor. These notes answer which workflow questions?`,
            options: [
              `Voices, for what she fails to see, and Openness, for where two readings meet`,
              `Order, for when she tells the story, and Layers, for the editor who presents it`,
              `Layers, for when she tells the story, and Order, for the editor who presents it`,
              `Order, for when she tells the story, and Voices, for the editor who presents it`
            ],
            correctAnswer: 1,
            explanation: `The Order question asks when the narrator is telling the story and when it happened, and the Layers question asks whether there is "a frame, a listener or a compiler," which the editor is. The Voices question concerns what the teller knows and fails to see, not who passes the account on.`
          }
        ]
      }
    },
    {
      id: 'englitna7-passage',
      type: 'text' as const,
      content: `
## New Passage: The Governess Arrives at Bly

After Douglas's prologue, the governess's own manuscript begins. She has just accepted a post from a charming gentleman in London's Harley Street, who has told her never to trouble him about the children.

> I remember the whole beginning as a succession of flights and drops, a little seesaw of the right throbs and the wrong. After rising, in town, to meet his appeal, I had at all events a couple of very bad days—found myself doubtful again, felt indeed sure I had made a mistake. In this state of mind I spent the long hours of bumping, swinging coach that carried me to the stopping place at which I was to be met by a vehicle from the house... I suppose I had expected, or had dreaded, something so melancholy that what greeted me was a good surprise. I remember as a most pleasant impression the broad, clear front, its open windows and fresh curtains and the pair of maids looking out; I remember the lawn and the bright flowers and the crunch of my wheels on the gravel and the clustered treetops over which the rooks circled and cawed in the golden sky... I had received in Harley Street a narrower notion of the place, and that, as I recalled it, made me think the proprietor still more of a gentleman, suggested that what I was to enjoy might be something beyond his promise.
>
> I had no drop again till the next day...
>
> — Henry James, *The Turn of the Screw*, 1898
`
    },
    {
      id: 'englitna7-annotation',
      type: 'text' as const,
      content: `
## A Worked Annotation

| Question | Detail | Analysis |
|---|---|---|
| **Order** | "I remember the whole beginning" | Retrospective telling: the governess writes long afterward, knowing how it all ended |
| **Order** | "I had no drop again till the next day" | A small prolepsis: she tells us another fall is coming, which builds dread |
| **Layers** | The manuscript Douglas reads aloud | We read her through Douglas's admiration and the frame narrator's copy (Part 3) |
| **Voices** | "a succession of flights and drops, a little seesaw of the right throbs and the wrong" | She describes her own moods as violent swings, which a careful reader may weigh when judging what she later "sees" |
| **Voices** | "made me think the proprietor still more of a gentleman" | Her thoughts return to her employer, echoing the frame's hint that she was in love |
| **Openness** | The bright, welcoming house | The same eager imagination that turns an ordinary house into a "good surprise" may later turn shadows into ghosts, or may simply be accurate |

### A Possible Thesis

> In the opening of her manuscript, James lets the governess narrate her own instability ("flights and drops") with the confidence of hindsight, so readers receive both a reliable warning of horrors to come and a portrait of a mind already primed to find them.

Notice how the thesis keeps both readings in play: the warning may be true, and the mind may be primed.
`
    },
    {
      id: 'englitna7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Passage Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The phrase "a little seesaw of the right throbs and the wrong" primarily characterizes the governess as`,
            options: [
              `calm and detached about her new position`,
              `prone to rapid, unsettling swings of feeling`,
              `bitter toward the employer who had hired her`,
              `indifferent to the house and its grounds`
            ],
            correctAnswer: 1,
            explanation: `A seesaw rises and falls, and "throbs" are physical surges of feeling, so the image presents her emotions as unstable. She is excited and anxious, not calm, bitter or indifferent.`
          },
          {
            question: `The sentence "I had no drop again till the next day" most directly serves to`,
            options: [
              `confirm that her doubts about the post have ended for good`,
              `reveal that the narrator is writing on the day after she arrived`,
              `signal from hindsight that another low moment is on its way`,
              `show that Mrs. Grose has warned her about the children's past`
            ],
            correctAnswer: 2,
            explanation: `"Till the next day" tells us, from her retrospective position, that a new "drop" will come, which is a small flash-forward that builds unease. The sentence does not date the act of writing, and Mrs. Grose has given no warning at this point.`
          },
          {
            question: `The governess's remark that the house "made me think the proprietor still more of a gentleman" is most relevant to the novella's ambiguity because it`,
            options: [
              `shows that the employer secretly lives at Bly with the children`,
              `proves that the governess is lying about having met her employer`,
              `establishes that the house is haunted before she even arrives`,
              `links her perceptions to her feelings for the man who hired her`
            ],
            correctAnswer: 3,
            explanation: `Her admiration for the employer colors how she reads the house, which supports the view that her desires and hopes shape what she sees. The employer stays in London, and nothing here suggests a lie or a haunting.`
          }
        ]
      }
    },
    {
      id: 'englitna7-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Mixed Review: Name the Technique** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `*Heart of Darkness* sets Marlow's spoken tale inside an evening on the Thames: a ___`,
            options: ['frame narrative', 'epistolary novel', 'prolepsis', 'dramatic monologue']
          },
          {
            label: `*Dracula* assembles journals, letters, telegrams and newspaper cuttings: a ___ narrative`,
            options: ['documentary', 'retrospective', 'framed', 'linear']
          },
          {
            label: `Benjy's snag on a nail in 1928 opens onto a winter afternoon with Caddy: an ___`,
            options: ['analepsis', 'ellipsis', 'open frame', 'epilogue']
          },
          {
            label: `*The Turn of the Screw* never returns to Douglas and the fireside: an ___`,
            options: ['open frame', 'analepsis', 'epilogue', 'ellipsis']
          }
        ],
        correctAnswers: ['frame narrative', 'documentary', 'analepsis', 'open frame'],
        hint1: 'A story inside a story.',
        hint2: 'The novel is assembled from papers.',
        hint3: 'A move back into the past.',
        explanation: 'Conrad frames Marlow\'s tale; Stoker assembles documents; Faulkner moves back in time through Benjy\'s memory; and James leaves his frame open.'
      }
    },
    {
      id: 'englitna7-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which pairing correctly matches a work with the main source of its narrative complexity?`,
            options: [
              `*The Moonstone*: one narrator who addresses an unseen listener`,
              `*Dracula*: a single retrospective narrator writing decades later`,
              `*The Sound and the Fury*: four dated sections and a sister who never narrates`,
              `*Heart of Darkness*: a series of letters exchanged between two friends`
            ],
            correctAnswer: 2,
            explanation: `Faulkner's novel has four sections headed by dates and gives Caddy no section of her own. *The Moonstone* uses many narrators, *Dracula* many documents, and *Heart of Darkness* a spoken tale within a frame.`
          },
          {
            question: `A student claims, "Because Betteredge has the last word in *The Moonstone*'s narratives, his view must be the truth." The best response is that`,
            options: [
              `the last position is structural and does not guarantee accuracy`,
              `the claim is correct, since final narrators always resolve the plot`,
              `the claim is correct, because Betteredge is a servant and not a suspect`,
              `the claim is irrelevant, since structure has no effect on meaning`
            ],
            correctAnswer: 0,
            explanation: `Who speaks last is an arrangement chosen by the author and the compiler, not proof of truth. Final narrators do not always resolve a plot, and structure plainly shapes meaning.`
          },
          {
            question: `Which statement best describes how the parts of this topic work together?`,
            options: [
              `Time order matters in novels, but frames and narrators matter only in short stories.`,
              `Complex structures exist mainly to make novels harder to summarize for students.`,
              `Once a reader identifies the narrator, questions of order and ambiguity disappear.`,
              `Order, framing and voice each shape what readers know and leave room for ambiguity.`
            ],
            correctAnswer: 3,
            explanation: `Each choice controls access to knowledge: when we learn things, through whom, and with what gaps, and those gaps are where sustained ambiguity grows. The other statements separate or dismiss elements that work together.`
          }
        ]
      }
    },
    {
      id: 'englitna7-close',
      type: 'text' as const,
      content: `
## Bringing It Together

| If you notice... | Ask... | Possible claim |
|---|---|---|
| A shift in time | Why now? | The past is controlling the present, or the narrator's hindsight colors the account |
| A listener or compiler | What does this layer add or hide? | The frame tests the story, or vouches for it, or doubts it |
| Several voices | Who knows what, and who is silent? | Truth is assembled, contested or missing |
| Two strong readings | What does refusing to choose achieve? | The work is about perception, certainty or testimony |

> 🔑 **AP Connection:** On every essay, structure is evidence. A thesis that explains how the *telling* shapes the *meaning* is defensible, specific and already halfway to the sophistication point.
`
    }
  ]
}
