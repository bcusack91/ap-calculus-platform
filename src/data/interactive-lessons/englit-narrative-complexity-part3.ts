export const englitNarrativeComplexityPart3Data = {
  topicSlug: 'englit-narrative-complexity',
  sections: [
    {
      id: 'englitna3-intro',
      type: 'text' as const,
      content: `
# 🧠 Narrative Complexity

**Part 3 of 7 — Frame Narratives in Depth**

---

| Section |
|---------|
| 📖 Layers of Telling |
| Heart of Darkness: A Tale Told on the Thames |
| The Listeners Interrupt |
| The Turn of the Screw: A Manuscript Within a Story |
| What Frames Do |

> 🔑 **Key Concept:** A **frame narrative** places one story inside another: an outer story shows someone telling, reading or finding the inner story. Longer Fiction I named the device with *Frankenstein*'s letters. This part asks the harder questions behind skills **3.C** (function of structure) and **4.A–4.B** (narrator and perspective): *Who hears the inner story? Who passes it on? What does each layer add or hide?*
`
    },
    {
      id: 'englitna3-layers',
      type: 'text' as const,
      content: `
## 📖 Layers of Telling

| Term | Meaning |
|---|---|
| **Frame (outer story)** | The situation in which a story is told, read or discovered |
| **Embedded (inner) story** | The tale told inside the frame; it is usually the longer part |
| **Frame narrator** | The voice that describes the telling, often a listener |
| **Embedded narrator** | The character who tells the inner tale |
| **Internal audience** | Listeners or readers inside the text, whose reactions model or contrast with ours |
| **Closed frame** | The outer story returns at the end |
| **Open (unclosed) frame** | The outer story never comes back |

A useful habit: draw the layers as nested boxes before you analyze. Each box is a person with a reason to tell, a reason to listen, and limits on what they know.
`
    },
    {
      id: 'englitna3-layers-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A novel opens with travelers at an inn listening to an old soldier's tale; the tale fills the rest of the book, which ends without returning to the inn. Which description is most accurate?`,
            options: [
              `The travelers are the embedded narrators, and the frame is closed.`,
              `The soldier is the frame narrator, and the frame is closed.`,
              `The travelers are the internal audience, and the frame is closed.`,
              `The soldier is the embedded narrator, and the frame is open.`
            ],
            correctAnswer: 3,
            explanation: `The soldier tells the inner tale, so he is the embedded narrator, and because the outer story never comes back, the frame is open. The travelers are indeed an internal audience, but the frame would be closed only if the inn scene returned at the end.`
          }
        ]
      }
    },
    {
      id: 'englitna3-conrad',
      type: 'text' as const,
      content: `
## Heart of Darkness: A Tale Told on the Thames

Joseph Conrad's *Heart of Darkness* (serialized 1899; in book form 1902) does not begin in Africa. It begins at dusk on a pleasure boat anchored in the Thames, with five men waiting for the tide:

> The Nellie, a cruising yawl, swung to her anchor without a flutter of the sails, and was at rest.

The speaker is an unnamed member of the group ("We four affectionately watched his back"). His companions are identified only by their jobs: the Director of Companies, the Lawyer, the Accountant, and Marlow. After a long passage praising the Thames as the river of English explorers and empire-builders, Marlow speaks for the first time:

> "And this also," said Marlow suddenly, "has been one of the dark places of the earth."
>
> — Joseph Conrad, *Heart of Darkness*, 1899

### The Nested Boxes

| Layer | Who | Notes |
|---|---|---|
| 1 | Conrad, the author | Not the same as either narrator |
| 2 | The unnamed frame narrator on the *Nellie* | Uses "we"; describes Marlow and the listeners |
| 3 | Marlow, telling his story aloud | Each paragraph of his tale opens with a quotation mark |
| 4 | People Marlow quotes: the brickmaker, the manager, Kurtz, Kurtz's Intended | Their words reach us in single quotation marks inside his double ones |
`
    },
    {
      id: 'englitna3-conrad-2',
      type: 'text' as const,
      content: `
### The Frame Narrator Teaches Us How to Read

Before Marlow's tale begins, the frame narrator explains how Marlow differs from ordinary sailors:

> The yarns of seamen have a direct simplicity, the whole meaning of which lies within the shell of a cracked nut. But Marlow was not typical (if his propensity to spin yarns be excepted), and to him the meaning of an episode was not inside like a kernel but outside, enveloping the tale which brought it out only as a glow brings out a haze...

This is a built-in reading instruction. Do not crack the story open for a single hidden "kernel" of meaning; look at the atmosphere around it. The frame narrator also warns that the group is about to hear "one of Marlow's inconclusive experiences." The novella announces its own lack of a neat conclusion.

**Why Marlow's first line matters.** The men have just praised the Thames as a river of glory. Marlow says London, too, was once a "dark place," when the Romans arrived. The frame sets up the comparison the whole tale explores: the "civilized" center and the "dark" edge of empire may be less different than his listeners assume.
`
    },
    {
      id: 'englitna3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The frame narrator's contrast between a "kernel" and a "haze" primarily serves to`,
            options: [
              `prepare readers for a tale whose meaning surrounds events instead of hiding inside them`,
              `suggest that Marlow's story is too simple to deserve the listeners' attention`,
              `introduce the river setting that Marlow will describe in his first adventure`,
              `show that the frame narrator distrusts sailors who tell stories about the sea`
            ],
            correctAnswer: 0,
            explanation: `The image says that for Marlow "the meaning of an episode was not inside like a kernel but outside, enveloping the tale," so readers are told to attend to atmosphere and suggestion. The narrator calls ordinary seamen's yarns simple, not Marlow's, and he does not reject storytelling.`
          },
          {
            question: `Marlow's opening remark that the Thames "has been one of the dark places of the earth" functions chiefly to`,
            options: [
              `praise the Roman soldiers who first sailed up the river`,
              `link the imperial center to the very darkness his tale explores`,
              `signal that the frame narrator will now take over the story`,
              `contrast England's modern safety with the dangers of Africa`
            ],
            correctAnswer: 1,
            explanation: `Coming right after the hymn to the Thames as a river of national glory, the line suggests that London itself was once a "dark" frontier. It complicates the contrast between England and Africa instead of confirming it, and Marlow, not the frame narrator, then takes over.`
          }
        ]
      }
    },
    {
      id: 'englitna3-interrupt',
      type: 'text' as const,
      content: `
## The Listeners Interrupt

Conrad keeps reminding us that Marlow's story is a performance in front of an audience. Again and again the frame breaks in:

> It had become so pitch dark that we listeners could hardly see one another. For a long time already he, sitting apart, had been no more to us than a voice.

> "Try to be civil, Marlow," growled a voice, and I knew there was at least one listener awake besides myself.

And Marlow himself turns to his hearers:

> "Do you see him? Do you see the story? Do you see anything? It seems to me I am trying to tell you a dream—making a vain attempt..."
>
> — Joseph Conrad, *Heart of Darkness*, 1899

### A Worked Reading of the Interruptions

| Moment | What it does |
|---|---|
| Marlow becomes "no more to us than a voice" | The teller fades into darkness, like the figures in his tale; the story seems to come from nowhere |
| "Try to be civil, Marlow" | Some listeners are bored or offended; the frame shows the tale being resisted |
| "Do you see the story?" | Marlow doubts that experience can be passed on, which makes his telling self-conscious |

**Why the audience matters.** Marlow's hearers are a company director, a lawyer and an accountant: men of business and empire. He tells a story about the trading company's brutality to the kind of men who profit from such trade. The frame turns the tale into a kind of test of its listeners, and of us. (Chinua Achebe's 1975 lecture "An Image of Africa," published in 1977, argued that the novella itself dehumanizes Africans. That critique is part of the broader context an essay can address.)
`
    },
    {
      id: 'englitna3-interrupt-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Given the lesson's point about who Marlow's hearers are, the growled "Try to be civil, Marlow" most likely reflects`,
            options: [
              `resistance from men who profit from the kind of trade the tale exposes`,
              `a listener's objection to Marlow's coarse words about his own crew`,
              `the frame narrator's own impatience with the slow pace of the story`,
              `a sign that most of the listeners have fallen asleep in the dark`
            ],
            correctAnswer: 0,
            explanation: `Marlow's hearers are a company director, a lawyer and an accountant, "the kind of men who profit from such trade," and the lesson reads the growl as the tale being resisted. The frame narrator separates himself from the speaker ("at least one listener awake besides myself"), so the growl is not his.`
          }
        ]
      }
    },
    {
      id: 'englitna3-james',
      type: 'text' as const,
      content: `
## The Turn of the Screw: A Manuscript Within a Story

Henry James's *The Turn of the Screw* (1898) opens with guests telling ghost stories around a fire on Christmas Eve. A guest named Douglas says he knows a worse one, but it is written down and locked in a drawer in London. He sends for it:

> "The story's written. It's in a locked drawer—it has not been out for years."

The manuscript was written by a woman, his sister's governess, who sent it to him before she died. When someone asks who she was in love with, Douglas refuses to explain:

> "The story *won't* tell," said Douglas; "not in any literal, vulgar way."

Then the unnamed frame narrator tells us where *our* text comes from:

> Let me say here distinctly, to have done with it, that this narrative, from an exact transcript of my own made much later, is what I shall presently give.
>
> — Henry James, *The Turn of the Screw*, 1898

### The Chain of Transmission

| Step | Who handles the story | What might change |
|---|---|---|
| 1 | The governess lives the events and, years later, writes them down | Her memory, her self-image, her feelings for her employer |
| 2 | She sends the pages to Douglas before she dies | Douglas has kept them for decades and admires her |
| 3 | Douglas reads them aloud to the fireside group | He adds "a few words of prologue" and shapes the listeners' expectations |
| 4 | The frame narrator, after Douglas's death, makes "an exact transcript" | We read a copy of a manuscript once read aloud |

**The frame never closes.** The novella ends inside the governess's narrative, at the moment the boy Miles dies in her arms. We never return to the fire, to Douglas, or to the listeners' reactions. The frame promised a ghost story and an audience's verdict; it delivers neither. That silence is one of the main sources of the book's famous ambiguity, which Part 5 examines.
`
    },
    {
      id: 'englitna3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Identify the Layer** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `In *Heart of Darkness*, the "we" who describes the *Nellie* at anchor is the ___`,
            options: ['frame narrator', 'embedded narrator', 'internal audience', 'implied author']
          },
          {
            label: `The bored listener who growls "Try to be civil, Marlow" belongs to the ___`,
            options: ['internal audience', 'frame narrator', 'embedded narrator', 'implied author']
          },
          {
            label: `Because *The Turn of the Screw* never returns to the fireside, its frame is ___`,
            options: ['open', 'closed', 'embedded', 'retrospective']
          }
        ],
        correctAnswers: ['frame narrator', 'internal audience', 'open'],
        hint1: 'This voice describes the scene of telling, not the journey up the river.',
        hint2: 'This person is one of the people hearing Marlow\'s story.',
        hint3: 'The outer story does not come back at the end.',
        explanation: 'The unnamed "we" narrates the frame; the growling listener is part of the audience inside the text; and a frame that never returns is open (unclosed).'
      }
    },
    {
      id: 'englitna3-functions',
      type: 'text' as const,
      content: `
## What Frames Do

| Function | How it works | Example |
|---|---|---|
| **Authentication** | A respectable witness vouches for the story | Douglas calls the governess "the most agreeable woman I've ever known in her position" |
| **Distance** | Each layer moves events further from direct experience | Marlow's story, retold by a listener; a manuscript copied from a manuscript |
| **Modeling a response** | Listeners react, and we compare our reactions with theirs | "Try to be civil, Marlow" |
| **Thematic linking** | The setting of the telling echoes the tale | The Thames at dusk mirrors the Congo River |
| **Irony between layers** | What the teller says and what the frame shows can differ | Marlow says he hates lies, yet his tale ends with one |
| **Withheld judgment** | An open frame denies us a final verdict | *The Turn of the Screw* never returns to the fire |

### Common Misconceptions

- **"The frame is just an introduction."** In both works the frame shapes how the inner story should be read, and Conrad's returns at the end to change its meaning.
- **"The frame narrator is a neutral camera."** Conrad's frame narrator begins by celebrating the Thames as a river of glory, and the tale he hears unsettles that view.
- **"Marlow speaks for Conrad."** Marlow is a character with his own blind spots. The frame lets Conrad place a second observer between Marlow and us.
`
    },
    {
      id: 'englitna3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Apply It** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Douglas's remark that "The story *won't* tell... not in any literal, vulgar way" most strongly prepares readers to`,
            options: [
              `find the governess's love plainly named in the novella's final chapter`,
              `doubt that the manuscript was written by the governess herself`,
              `expect that important matters will be implied rather than stated`,
              `assume the story is a comedy disguised as a ghost tale`
            ],
            correctAnswer: 2,
            explanation: `Douglas warns that the manuscript will not state plainly what it means, which prepares readers for implication and gaps. He never questions who wrote the pages, and the governess's feelings are never named outright.`
          },
          {
            question: `The chain from the governess to Douglas to the frame narrator's transcript most directly affects the reader by`,
            options: [
              `guaranteeing that the account is accurate because many people have checked it`,
              `placing several hands and memories between the events and the text we read`,
              `revealing that the frame narrator invented the governess and her story`,
              `making the governess's account a collaboration written by all the guests`
            ],
            correctAnswer: 1,
            explanation: `The governess writes years later, Douglas reads and introduces her pages, and the narrator copies them, so the events reach us at several removes. Passing a story along is not the same as checking it, and nothing suggests the narrator invented it.`
          },
          {
            question: `Which of the following best describes the effect of Conrad's choice to show Marlow fading into "a voice" in the dark?`,
            options: [
              `It proves that the listeners have fallen asleep and missed the story's climax.`,
              `It reveals that Marlow has finished his story and the frame has closed.`,
              `It shows that the frame narrator now distrusts everything Marlow says.`,
              `It makes the tale seem to come from the darkness it describes.`
            ],
            correctAnswer: 3,
            explanation: `As night falls on the Thames, Marlow becomes a disembodied voice, so the telling takes on the darkness of the told. The narrator says some listeners "might have been asleep," not that all were, and Marlow's tale is far from over at this point.`
          }
        ]
      }
    }
  ]
}
