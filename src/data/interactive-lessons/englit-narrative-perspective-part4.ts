export const englitNarrativePerspectivePart4Data = {
  topicSlug: 'englit-narrative-perspective',
  sections: [
    {
      id: 'englitna4-intro',
      type: 'text' as const,
      content: `
# 🔍 Narrative Perspective

**Part 4 of 7 — Stream of Consciousness and Interior Monologue**

---

| Section |
|---------|
| 📖 Where the Term Comes From |
| Mrs. Dalloway: One Morning, Thirty Years |
| "The Mark on the Wall": A Mind at Work |
| Molly Bloom: The Last Rung of the Scale |
| Reading Stream-of-Consciousness Prose |

> 🔑 **Key Concept:** Part 3 ended with the closest rung of the distance scale. Early twentieth-century writers tried to put the reader *inside* the flow of a mind: its associations, memories and interruptions. This part separates the **stream of consciousness** (the goal and the mode) from **interior monologue** (one technique for reaching it), and shows how to analyze the structure of a mind on the page (skills **4.C** and **3.C**).
`
    },
    {
      id: 'englitna4-james',
      type: 'text' as const,
      content: `
## 📖 Where the Term Comes From

The psychologist William James argued that consciousness is not a chain of separate thoughts but a continuous flow:

> In talking of it hereafter, let us call it the stream of thought, of consciousness, or of subjective life.
>
> — William James, *The Principles of Psychology*, 1890

In 1918 the novelist May Sinclair borrowed the phrase to describe Dorothy Richardson's fiction, and it became the name for a whole way of writing.

| Term | What it is | Typical signals |
|---|---|---|
| **Stream of consciousness** | The attempt to render the continuous, associative flow of a mind; a broad mode that can use several techniques | Associations, memories breaking into the present, sensory triggers, fragments |
| **Interior monologue** | A character's thoughts given directly, in the first person, without a narrator's tags | "I," present tense, no quotation marks, loose or missing punctuation |
| **Free indirect discourse** | Part 3's technique, often the vehicle for stream of consciousness in third-person novels | Third person, past tense, the character's idiom |
| **Association** | One thought leading to the next by likeness, memory or sound rather than logic | A squeaking hinge recalls a window opened thirty years ago |
`
    },
    {
      id: 'englitna4-james-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which sentence is the clearest example of interior monologue as the lesson defines it?`,
            options: [
              `She must buy the gloves first; the shop would shut at four, and then there was the letter.`,
              `Gloves first the shop shuts at four and then that letter oh I must not forget the letter`,
              `"I must buy the gloves first," she thought, worried that the shop would soon be closing.`,
              `She remembered that she had to buy the gloves before the shop closed at four o'clock.`
            ],
            correctAnswer: 1,
            explanation: `Interior monologue gives thoughts directly in the first person and present tense, with no narrator's tags and loose punctuation, as in the unpunctuated sentence about the letter. The version with "She must" in the past tense is free indirect discourse, third person in the character's idiom.`
          }
        ]
      }
    },
    {
      id: 'englitna4-dalloway',
      type: 'text' as const,
      content: `
## Mrs. Dalloway: One Morning, Thirty Years

Virginia Woolf's *Mrs. Dalloway* (1925) covers a single June day in London in 1923. Clarissa Dalloway, a politician's wife in her fifties, goes out to buy flowers for her party:

> Mrs. Dalloway said she would buy the flowers herself.
>
> For Lucy had her work cut out for her. The doors would be taken off their hinges; Rumpelmayer's men were coming. And then, thought Clarissa Dalloway, what a morning—fresh as if issued to children on a beach.
>
> What a lark! What a plunge! For so it had always seemed to her, when, with a little squeak of the hinges, which she could hear now, she had burst open the French windows and plunged at Bourton into the open air. How fresh, how calm, stiller than this of course, the air was in the early morning; like the flap of a wave; the kiss of a wave; chill and sharp and yet (for a girl of eighteen as she then was) solemn, feeling as she did, standing there at the open window, that something awful was about to happen...
>
> — Virginia Woolf, *Mrs. Dalloway*, 1925
`
    },
    {
      id: 'englitna4-dalloway-2',
      type: 'text' as const,
      content: `
### Tracing the Associations

| Step | Text | How the mind moves |
|---|---|---|
| 1 | "The doors would be taken off their hinges" | Practical thoughts about the party, in FID |
| 2 | "what a morning—fresh as if issued to children on a beach" | The fresh air triggers a feeling |
| 3 | "What a lark! What a plunge!" | Exclamations in her own idiom; the plunge outdoors |
| 4 | "with a little squeak of the hinges, which she could hear now" | A sound links the present to the past: the hinges of the party doors recall the French windows at Bourton |
| 5 | "a girl of eighteen as she then was" | More than thirty years collapse into one sentence |
| 6 | "that something awful was about to happen" | A darker undertow inside the joy, which the novel will develop |

**What the technique does.** The past is not told as a flashback with a date; it arrives *inside* the present moment, as memory does. Woolf called her method "tunnelling": digging caves behind characters so that their pasts connect with the present.
`
    },
    {
      id: 'englitna4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the passage, the move from Clarissa's London morning to Bourton is triggered chiefly by`,
            options: [
              `a letter she receives from an old friend`,
              `the narrator's announcement of a flashback`,
              `the sound of hinges, linking present and past`,
              `a conversation with Lucy about the party`
            ],
            correctAnswer: 2,
            explanation: `"With a little squeak of the hinges, which she could hear now" connects the doors being taken off for the party with the French windows at Bourton. There is no letter, no conversation with Lucy and no narrator's announcement; the shift happens by association.`
          },
          {
            question: `The phrase "that something awful was about to happen" most directly contributes to the passage by`,
            options: [
              `revealing that Clarissa witnessed an accident at Bourton`,
              `introducing dread within her happy memory`,
              `showing that the narrator disapproves of Clarissa's party`,
              `predicting that her guests will not arrive in time`
            ],
            correctAnswer: 1,
            explanation: `In the middle of an exhilarating memory, the eighteen-year-old's sense that "something awful" is coming adds a shadow to the joy. Nothing awful is reported, and the line concerns her feeling, not the narrator's view or the party schedule.`
          }
        ]
      }
    },
    {
      id: 'englitna4-mark',
      type: 'text' as const,
      content: `
## "The Mark on the Wall": A Mind at Work

In this short story (1917; collected in *Monday or Tuesday*, 1921), Woolf's first-person narrator sees a small dark mark on the wall and never gets up to look at it. Instead, the mark sets off a chain of speculation:

> How readily our thoughts swarm upon a new object, lifting it a little way, as ants carry a blade of straw so feverishly, and then leave it.... If that mark was made by a nail, it can't have been for a picture, it must have been for a miniature—the miniature of a lady with white powdered curls, powder-dusted cheeks, and lips like red carnations.

The thoughts wander through the house's former owners, the losses of a lifetime, and the nature of knowledge. Then a second voice breaks in, someone going out for a newspaper:

> "Though it's no good buying newspapers.... Nothing ever happens. Curse this war; God damn this war!... All the same, I don't see why we should have a snail on our wall."
>
> Ah, the mark on the wall! It was a snail.
>
> — Virginia Woolf, "The Mark on the Wall," 1917

### A Worked Reading

| Feature | Effect |
|---|---|
| The narrator describes her own thinking: "our thoughts swarm upon a new object" | The story is *about* the stream of consciousness as well as an example of it |
| Each guess about the mark launches a new train of thought | Structure by association rather than by plot |
| The outside voice and "Curse this war" | The real world (the First World War) intrudes on the private mind |
| "It was a snail." | A flat, factual answer deflates pages of speculation, and suggests that the mind's wandering was the real subject all along |
`
    },
    {
      id: 'englitna4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Technique** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `William James's 1890 phrase for the continuous flow of mental life became the name of the ___ mode`,
            options: ['stream of consciousness', 'free indirect', 'epistolary', 'omniscient']
          },
          {
            label: `A character's thoughts in the first person, with no narrator's tags or quotation marks: ___`,
            options: ['interior monologue', 'psychonarration', 'indirect thought', 'narrative report']
          },
          {
            label: `The squeak of the party hinges recalls the French windows at Bourton. The link is ___`,
            options: ['association', 'foreshadowing', 'dramatic irony', 'chronology']
          }
        ],
        correctAnswers: ['stream of consciousness', 'interior monologue', 'association'],
        hint1: 'James compared thought to flowing water.',
        hint2: 'The closest rung of the distance scale.',
        hint3: 'One thing reminds the mind of another.',
        explanation: 'James\'s phrase named the stream-of-consciousness mode; unmarked first-person thought is interior monologue; and a sound that recalls a past scene is association.'
      }
    },
    {
      id: 'englitna4-molly',
      type: 'text' as const,
      content: `
## Molly Bloom: The Last Rung of the Scale

James Joyce's *Ulysses* (1922) ends with about forty pages of Molly Bloom's thoughts as she lies awake, written in eight huge unpunctuated passages. Here are its final lines, as she remembers accepting her husband's proposal years before:

> ...and then I asked him with my eyes to ask again yes and then he asked me would I yes to say yes my mountain flower and first I put my arms around him yes... and yes I said yes I will Yes.
>
> — James Joyce, *Ulysses*, 1922

| Feature | Effect |
|---|---|
| No punctuation, no tags | No narrator stands between Molly's mind and the reader |
| The repeated "yes" | A rhythm of assent that builds to the capitalized final "Yes" |
| Past tense inside present thought | A memory relived, not reported |
| The final word | A novel full of frustrations ends on affirmation |

**Interior monologue in prose versus speech on stage.** Unlike a soliloquy, an interior monologue is not addressed to an audience. It imitates thought that no one hears.
`
    },
    {
      id: 'englitna4-reading',
      type: 'text' as const,
      content: `
## Reading Stream-of-Consciousness Prose

1. **Find the present moment.** Where is the character physically? (Clarissa on the kerb; the narrator by the fire; Molly in bed.)
2. **Mark the triggers.** A sound, an object or a word that sends the mind elsewhere.
3. **Track the time.** Note each jump into memory and each return.
4. **Listen for the idiom.** Exclamations, repetitions and favorite words reveal personality.
5. **Ask what keeps returning.** The thoughts a mind cannot leave alone (Peter Walsh, death, the war) are usually the heart of the passage.

### Common Misconceptions

- **"Stream of consciousness has no structure."** It is structured by association, and the associations are chosen.
- **"Every stream-of-consciousness novel is in the first person."** *Mrs. Dalloway* is in the third person; Woolf works through free indirect discourse.
- **"Interior monologue and stream of consciousness are the same."** Interior monologue is one technique; stream of consciousness is the larger aim and can use several techniques.

> 🔑 **AP Connection:** For a passage like Woolf's, a strong Q2 line of reasoning often follows the *movement* of the mind: what triggers a memory, what the memory reveals, and how the return to the present changes our view of the character.
`
    },
    {
      id: 'englitna4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Apply It** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The ending of "The Mark on the Wall" ("It was a snail.") primarily serves to`,
            options: [
              `deflate the narrator's long speculation with a plain outside fact`,
              `prove that the narrator's earlier guesses about a nail were right`,
              `reveal that the whole story has been the narrator's nightmare`,
              `show that the second speaker shares the narrator's daydreams`
            ],
            correctAnswer: 0,
            explanation: `After pages of wandering thought, a blunt fact supplied by another person punctures the speculation. The narrator had already doubted the nail theory, nothing suggests a dream, and the second speaker is preoccupied with newspapers and the war.`
          },
          {
            question: `Which statement best distinguishes Molly Bloom's monologue from Clarissa Dalloway's opening?`,
            options: [
              `Molly's passage uses third-person free indirect discourse from start to finish.`,
              `Clarissa's passage has no memories, while Molly's has many.`,
              `Molly's passage is unpunctuated first-person thought, but Clarissa's is mostly FID.`,
              `Clarissa's passage is a soliloquy addressed to the people of London.`
            ],
            correctAnswer: 2,
            explanation: `Molly thinks in the first person with no punctuation or tags, while Woolf renders Clarissa in the third person with tags such as "thought Clarissa Dalloway." Clarissa's passage is full of memory, and neither passage addresses an audience.`
          }
        ]
      }
    }
  ]
}
