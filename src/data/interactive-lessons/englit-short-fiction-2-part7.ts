export const englitShortFiction2Part7Data = {
  topicSlug: 'englit-short-fiction-2',
  sections: [
    {
      id: 'englitsh7-intro',
      type: 'text' as const,
      content: `
# 🕯️ Short Fiction II

**Part 7 of 7 — Unit 4 Synthesis: Reading a Passage with Every Tool**

---

| Section |
|---------|
| 📖 The Unit in One Table |
| A New Passage: Poe's Confession Scene |
| Reading It Through Each Lens |
| From Annotation to Thesis |
| Four Stories Side by Side |

> 🔑 **Key Concept:** On the exam you will not be told which skill a passage tests. The tools from this unit work together: a narrator's perspective shapes how we see a character, a setting holds a conflict, an image becomes a symbol, and an essay explains how all of it creates meaning.
`
    },
    {
      id: 'englitsh7-recap',
      type: 'text' as const,
      content: `
## 📖 The Unit in One Table

| Part | Skill | Question to ask a passage |
|---|---|---|
| 1 | Irony, perspective, implication | Where is the gap between what is said and what is meant? |
| 2 | Narrator perspective and reliability (4.C, 4.D) | What does the narrator want me to believe, and what do the details show? |
| 3 | Character change and character–setting (1.B, 2.B, 2.C) | Does the character change? How does the place reflect, shape or confine them? |
| 4 | Significant events and conflict (3.E, 3.F) | Which values clash? What event forces them into the open? |
| 5 | Symbol and imagery (5.C, 5.D) | Which concrete details recur or change, and what do they gather? |
| 6 | The Q2 essay (7.B, 7.C, 7.D) | What is my defensible claim, and how does each piece of evidence support it? |

### A Reading Workflow for Any Prose Passage

1. **Read the prompt first.** Underline the "complex" thing it asks about.
2. **Read for the situation.** Who narrates? What has just happened?
3. **Mark shifts.** Changes in tone, setting, sentence length or the narrator's certainty.
4. **Mark patterns.** Repeated words, images or sounds.
5. **Ask what the gaps mean.** Where do the narrator's claims and the details disagree?
6. **Draft a thesis** that names a tension and a movement through the passage.
`
    },
    {
      id: 'englitsh7-recap-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which draft thesis best follows the workflow's final step, naming a tension and a movement through the passage?`,
            options: [
              `The narrator uses repetition, imagery and exclamation to describe one tense night in an old house.`,
              `As the narrator's confident claims give way to frantic repetition, the passage exposes his guilt.`,
              `The passage tells of a man who commits a crime and then confesses it to the visiting officers.`,
              `The narrator is clearly insane, and every detail in the passage proves he cannot be trusted.`
            ],
            correctAnswer: 1,
            explanation: `Step 6 asks for a thesis that names a tension and a movement, and only the thesis about confidence giving way to frantic repetition traces a change across the passage. A list of devices names tools but makes no interpretation, and the claim that he is "clearly insane" offers no movement.`
          }
        ]
      }
    },
    {
      id: 'englitsh7-passage',
      type: 'text' as const,
      content: `
## A New Passage: Poe's Confession Scene

Earlier in "The Tell-Tale Heart," the narrator killed the old man and hid the body under the floorboards. Police officers arrive at four in the morning because a neighbor heard a shriek. He invites them in and places his own chair "upon the very spot beneath which reposed the corpse of the victim."

> The officers were satisfied. My manner had convinced them. I was singularly at ease. They sat, and while I answered cheerily, they chatted of familiar things. But, ere long, I felt myself getting pale and wished them gone. My head ached, and I fancied a ringing in my ears: but still they sat and still chatted. The ringing became more distinct:—it continued and became more distinct: I talked more freely to get rid of the feeling: but it continued and gained definiteness—until, at length, I found that the noise was not within my ears.

> I talked more quickly—more vehemently; but the noise steadily increased. I arose and argued about trifles, in a high key and with violent gesticulations; but the noise steadily increased. Why would they not be gone?... It grew louder—louder—louder! And still the men chatted pleasantly, and smiled. Was it possible they heard not? Almighty God!—no, no! They heard!—they suspected!—they knew!—they were making a mockery of my horror!—this I thought, and this I think.

> "Villains!" I shrieked, "dissemble no more! I admit the deed!—tear up the planks!—here, here!—It is the beating of his hideous heart!"
>
> — Edgar Allan Poe, "The Tell-Tale Heart," 1843
`
    },
    {
      id: 'englitsh7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The narrator\'s claim "I was singularly at ease" is undermined chiefly by',
            options: [
              'the symptoms he reports in the sentences that follow',
              'the officers\' open suspicion from the moment they arrive',
              'his admission that he had always hated the old man',
              'his refusal to let the officers search the old man\'s room'
            ],
            correctAnswer: 0,
            explanation: 'Within a few sentences he grows pale, his head aches and he hears ringing. The officers are "satisfied," he earlier said he loved the old man, and he led the search himself.'
          },
          {
            question: 'The repeated clause "but the noise steadily increased" primarily serves to',
            options: [
              'mimic the sound\'s relentless rise',
              'show the officers growing suspicious',
              'mark the passing hours of the night',
              'suggest that he is slowly calming down'
            ],
            correctAnswer: 0,
            explanation: 'Each attempt to drown out the sound ends with the same clause, so the syntax itself keeps rising like the noise. The officers stay calm, no hours are counted, and he grows wilder, not calmer.'
          },
          {
            question: 'The narrator\'s cry "dissemble no more!" is ironic chiefly because',
            options: [
              'he is the one who has been hiding the truth',
              'the officers have accused him from the start',
              'he has not yet told the officers his name',
              'the old man had begged him never to lie'
            ],
            correctAnswer: 0,
            explanation: 'He accuses the officers of pretending when he has spent the whole visit concealing a murder. The officers were "satisfied," and the other details do not appear in the story.'
          }
        ]
      }
    },
    {
      id: 'englitsh7-lenses',
      type: 'text' as const,
      content: `
## Reading It Through Each Lens

| Lens | What the passage shows |
|---|---|
| **Reliability (Part 2)** | "I was singularly at ease" is contradicted by his pale face and aching head. The decisive unreliable step is "I found that the noise was not within my ears": he moves the sound from inside himself to the room. |
| **Narrating situation (Part 2)** | "this I thought, and this I think": the present tense shows that, even while telling the story, he still believes the officers heard. He has learned nothing. |
| **Character (Part 3)** | He is static. The pride of "the wild audacity of my perfect triumph" turns into rage, not remorse. He confesses to stop what he takes for mockery, not out of repentance. |
| **Event and conflict (Part 4)** | The police visit is the significant event that tests his self-control. An internal conflict (guilt against pride) plays out as an imagined external one (him against the "Villains"). |
| **Imagery and motif (Part 5)** | The heartbeat returns as the same "low, dull, quick sound" from the murder scene. The refrain "but the noise steadily increased" turns the motif into sentence structure. |
| **Irony (Part 1)** | He placed his chair over the corpse as a sign of triumph; that is exactly where the sound overwhelms him. He accuses the officers of dissembling, the very thing he has been doing. |

### Syntax Under Pressure

Look at how the sentences change across the three paragraphs:

| Paragraph | Sentence shape | Effect |
|---|---|---|
| First | Short, calm declaratives: "The officers were satisfied. My manner had convinced them." | The confident narrator of the earlier pages |
| Second | Clauses joined by dashes and semicolons, ending in a repeated refrain | Control slipping as the sound grows |
| Third | Exclamations broken by dashes | Total collapse into confession |

The **form** of the passage enacts its content: as the noise gets louder, the sentences fall apart.
`
    },
    {
      id: 'englitsh7-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Mixed Review** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'A narrator whose account the reader has good reason to doubt is ___',
            options: ['unreliable', 'omniscient', 'objective', 'static']
          },
          {
            label: 'Eveline, complex in her loyalties but unchanged at the end, is round and ___',
            options: ['static', 'dynamic', 'flat', 'unreliable']
          },
          {
            label: 'Laura\'s hat, whose meaning grows across "The Garden Party," functions as a ___',
            options: ['symbol', 'foil', 'flashback', 'frame']
          }
        ],
        correctAnswers: ['unreliable', 'static', 'symbol'],
        hint1: 'Think of the gap between the narrator\'s claims and the details.',
        hint2: 'She is complex but does not change.',
        hint3: 'A concrete object that gathers meaning.',
        explanation: 'The doubtful narrator is unreliable. Eveline is round but static. The hat is a symbol whose meaning develops from gift to burden.'
      }
    },
    {
      id: 'englitsh7-thesis',
      type: 'text' as const,
      content: `
## From Annotation to Thesis

Suppose a prompt asks how Poe conveys the narrator's complex state of mind in this passage.

| Draft | Problem or strength |
|---|---|
| "Poe uses repetition, imagery and irony in this passage." | A device list with no interpretation; no Row A point |
| "The narrator feels guilty and confesses." | Defensible but thin; it ignores the pride and the misreading of the officers |
| "Poe makes the narrator's collapse sound like his triumph: the same pride that set his chair over the corpse makes him believe the officers are mocking him, so that his confession comes not from remorse but from the unbearable thought of being laughed at." | Defensible and complex; it sets up a line of reasoning (pride, misreading, confession) |

### A Sample Line of Commentary

> The repeated clause "but the noise steadily increased" turns each of the narrator's efforts into a failure before he can finish describing it, so the sentence structure does to him what he believes the officers are doing: it refuses to let him win.

That sentence names a technique, quotes it briefly, explains its effect and ties it to the claim. It is the pattern for every body paragraph you will write on Q2.
`
    },
    {
      id: 'englitsh7-compare',
      type: 'text' as const,
      content: `
## Four Stories Side by Side

| Story | Narration | Central conflict | Key symbol or image | What the ending does |
|---|---|---|---|---|
| "The Tell-Tale Heart" (Poe, 1843) | First person, unreliable, defending himself to a listener | Pride against guilt | The vulture eye; the heartbeat | Confession that proves the madness he denied |
| "The Yellow Wallpaper" (Gilman, 1892) | First-person journal, increasingly unreliable | Her own judgment against her husband's authority | The wallpaper | She "escapes" into the pattern, and John faints |
| "Eveline" (Joyce, 1914) | Third person, close to her thoughts | Duty and fear against escape | The window and dust; the iron railing | Paralysis at the barrier |
| "The Garden Party" (Mansfield, 1922) | Third person, close to Laura, taking on the family's voice at times | Compassion against class convention | The hat; the lane | Recognition she cannot put into words |

### Patterns Across the Unit

- **Confinement** links three of the stories: a nailed-down bed, an iron railing and a family's garden gates.
- **Unreliable or limited perception** is central in all four: madness, illness, fear and privilege each filter what the character sees.
- **Endings withhold.** None of these stories states its meaning. Each closes on an image or a broken sentence and leaves the reader to infer.

> 🔑 **AP Connection:** These patterns are useful for Q3 as well as Q2. A story you know well, such as "The Garden Party" or "Eveline," can support a literary argument essay about privilege, duty, confinement or self-deception.
`
    },
    {
      id: 'englitsh7-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In both "The Tell-Tale Heart" and "The Yellow Wallpaper," the first-person narration primarily serves to',
            options: [
              'let readers see a mind more clearly than its owner can',
              'provide an objective record of the events described',
              'conceal the narrator\'s identity until the final scene',
              'establish the narrator as the reader\'s moral guide'
            ],
            correctAnswer: 0,
            explanation: 'Both narrators reveal more about their own minds than they intend, so readers understand what they cannot. Neither account is objective, neither hides an identity as a twist, and neither narrator is a moral guide.'
          },
          {
            question: 'A student\'s thesis on the Poe passage reads, "Poe uses repetition, imagery and irony in this passage." The most important revision would be to',
            options: [
              'add two more devices to the list of techniques',
              'state what those choices reveal about the narrator',
              'include a summary of the earlier events of the story',
              'open the thesis with a long quotation from the text'
            ],
            correctAnswer: 1,
            explanation: 'Row A requires a defensible interpretation, and a list of devices makes no claim. More devices, summary or a quotation would not supply the missing interpretation.'
          },
          {
            question: 'In "The Garden Party" and "Eveline," a young woman stands at the edge of a world beyond her home. Which statement best compares the two endings?',
            options: [
              'Both women leave home for good by the end of their stories',
              'Laura briefly enters the lane, but Eveline cannot cross the barrier',
              'Eveline sails with Frank, but Laura will not leave the garden',
              'Both women reject the men who offer to guide them onward'
            ],
            correctAnswer: 1,
            explanation: 'Laura goes down into the lane and returns changed, while Eveline grips the railing and stays. Neither leaves home for good, Eveline does not sail, and Laura does leave the garden.'
          }
        ]
      }
    }
  ]
}
