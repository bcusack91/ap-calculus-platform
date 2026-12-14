export const englitPlotConflictThemePart6Data = {
  topicSlug: 'englit-plot-conflict-theme',
  sections: [
    {
      id: 'englitpl6-intro',
      type: 'text' as const,
      content: `
# ⚔️ Plot, Conflict, and Theme

**Part 6 of 7 — Plot, Conflict and Theme on the Exam**

---

| Section |
|---------|
| 📝 Section I: Turning-Point and Conflict Stems |
| A Section I Practice Passage |
| Q2: A Prompt Built on Conflict |
| An Annotated Body Paragraph on "The Open Boat" |
| Q3: Conflict Prompts and the Work as a Whole |

| Exam fact (May 2027) | Detail |
|---|---|
| Section I | 55 multiple-choice questions in 5 sets, 60 minutes, 45% of the score, 4 choices each |
| Section II | 3 essays (poetry analysis, prose fiction analysis, literary argument) in 2 hours, 55% of the score |
| Each essay | Scored 0-6: Row A thesis (0-1), Row B evidence and commentary (0-4), Row C sophistication (0-1) |

> 🔑 **Key Concept:** Plot, conflict and theme run through all three parts of the exam: Section I asks what events and conflicts **do**, Q2 asks you to analyze a passage's conflict, and Q3 often names a kind of conflict and asks how it shapes a whole work. Short Fiction II and III covered the Q2 and Q3 tasks in general; this part applies them to plot and conflict.
`
    },
    {
      id: 'englitpl6-stems',
      type: 'text' as const,
      content: `
## 📝 Section I: Turning-Point and Conflict Stems

| Stem | What it asks | The usual trap |
|---|---|---|
| *Which of the following best describes the function of [event] in the passage?* | How the event links to character, conflict or later events (3.B, 3.E) | An answer that describes the event accurately but gives it no function |
| *The conflict in the passage is best described as one between* | The two forces or values in tension (3.F) | The surface conflict, when the passage spends its attention on a deeper one |
| *The shift in the [nth] paragraph from X to Y primarily serves to* | How a turn changes the conflict | An answer that names the shift but misreads its direction |
| *In context, [character]'s response to [event] suggests that* | What the event reveals about the character (1.B) | An inference that goes beyond the passage |
| *The passage as a whole is best described as* | The movement or shape of the whole excerpt | An answer that fits only one paragraph |

**Elimination rule for conflict questions:** both sides of the conflict named in the answer must actually appear in the passage, and the passage must spend its attention on that opposition.
`
    },
    {
      id: 'englitpl6-stems-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `On a question about the function of an event, a student picks a choice that summarizes the event accurately. According to the lesson, this choice is likely wrong because it`,
            options: [
              `describes the event without explaining what it does in the passage`,
              `names the shift in the passage but misreads the direction of the turn`,
              `draws an inference about the character that goes beyond the passage`,
              `fits only one paragraph instead of the movement of the whole excerpt`
            ],
            correctAnswer: 0,
            explanation: `The lesson's usual trap for function stems is an answer that "describes the event accurately but gives it no function," since the question asks how the event links to character, conflict or later events. Misreading a shift's direction is the trap for shift questions, not function questions.`
          }
        ]
      }
    },
    {
      id: 'englitpl6-passage',
      type: 'text' as const,
      content: `
## A Section I Practice Passage

In this scene from "The Open Boat" (1897), the four men in the dinghy see people on the beach. The dialogue is given without speaker tags.

> "Look! There's a man on the shore!"
> "Where?"
> "There! See 'im? See 'im?"
> "Yes, sure! He's walking along."
> "Now he's stopped. Look! He's facing us!"
> "He's waving at us!"

Later, a man on the beach keeps waving his coat, and no boat comes:

> "Well, if he'd just signal us to try the surf again, or to go to sea and wait, or go north, or go south, or go to hell—there would be some reason in it. But look at him. He just stands there and keeps his coat revolving like a wheel. The ass!"

At dusk the figures fade from view:

> The shore grew dusky. The man waving a coat blended gradually into this gloom, and it swallowed in the same manner the omnibus and the group of people.
> "I'd like to catch the chump who waved the coat. I feel like soaking him one, just for luck."
> "Why? What did he do?"
> "Oh, nothing, but then he seemed so damned cheerful."
>
> — Stephen Crane, "The Open Boat," 1897

Earlier in the section the narrator has told the reader what the men do not know: "there was not a life-saving station within twenty miles in either direction."
`
    },
    {
      id: 'englitpl6-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Section I Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The dialogue in the passage is presented without speaker tags chiefly in order to`,
            options: [
              `show that the captain alone is giving orders to the crew`,
              `make the men's hopes and doubts sound like one shared, shifting voice`,
              `suggest that the men are now too weak to speak above a whisper`,
              `signal that the narrator doubts the accuracy of the men's report`
            ],
            correctAnswer: 1,
            explanation: `Untagged lines run together, so excitement, argument and disappointment seem to pass through the whole boat at once, in keeping with the brotherhood that "dwelt in the boat." The voices are several, not the captain's alone; the exclamations are not whispers; and the narrator does not dispute what they see.`
          },
          {
            question: `In the conflict of the story, the man revolving his coat "like a wheel" functions primarily as`,
            options: [
              `a rival who deliberately sends the crew in the wrong direction`,
              `proof that the people on shore are openly mocking the men`,
              `a would-be helper whose signals turn hope into frustration`,
              `a warning that the omnibus has come to collect the drowned`
            ],
            correctAnswer: 2,
            explanation: `He seems to see them and wants to help, but his gestures mean nothing the men can use, so the hope of rescue sours into anger. Nothing shows deliberate deception or mockery, and the omnibus is only a hotel vehicle.`
          },
          {
            question: `The final exchange ("Oh, nothing, but then he seemed so damned cheerful") suggests that the men's anger is chiefly directed at`,
            options: [
              `the gap between their danger and the watchers' ease`,
              `a specific wrong the man on the shore committed against them`,
              `the captain's decision to keep the boat out at sea for the night`,
              `their own failure to understand the signals from the beach`
            ],
            correctAnswer: 0,
            explanation: `"What did he do?" "Oh, nothing" admits there was no wrong; what galls them is cheerfulness on dry land while they shiver at sea. The captain is not blamed here, and the men blame the waver, not themselves.`
          }
        ]
      }
    },
    {
      id: 'englitpl6-q2',
      type: 'text' as const,
      content: `
## Q2: A Prompt Built on Conflict

Here is a practice prompt in the style of the exam. (A real Q2 passage would be one continuous excerpt of a page or more; this practice version focuses on two moments near the end of the story.)

**Practice prompt:** The following excerpt is from Stephen Crane's 1897 short story "The Open Boat." In this passage, four men who have survived a shipwreck try to bring their small boat through the surf. Read the passage carefully. Then, in a well-written essay, analyze how Crane uses literary elements and techniques to convey the complex relationship between the men and the natural world.

In your response you should do the following:
- Respond to the prompt with a thesis that presents a defensible interpretation.
- Select and use evidence to support your line of reasoning.
- Explain how the evidence supports your line of reasoning.
- Use appropriate grammar and punctuation in communicating your argument.

**Moment 1: the windmill.**

> This tower was a giant, standing with its back to the plight of the ants. It represented in a degree, to the correspondent, the serenity of nature amid the struggles of the individual—nature in the wind, and nature in the vision of men. She did not seem cruel to him then, nor beneficent, nor treacherous, nor wise. But she was indifferent, flatly indifferent.

**Moment 2: the shore.**

> In the shallows, face downward, lay the oiler. His forehead touched sand that was periodically, between each wave, clear of the sea.

A few paragraphs later:

> The welcome of the land to the men from the sea was warm and generous, but a still and dripping shape was carried slowly up the beach, and the land's welcome for it could only be the different and sinister hospitality of the grave.
>
> When it came night, the white waves paced to and fro in the moonlight, and the wind brought the sound of the great sea's voice to the men on shore, and they felt that they could then be interpreters.
>
> — Stephen Crane, "The Open Boat," 1897
`
    },
    {
      id: 'englitpl6-q2-2',
      type: 'text' as const,
      content: `
### From Weak to Strong Theses (Row A)

| Thesis | Row A | Why |
|---|---|---|
| *Crane uses literary elements and techniques to convey the complex relationship between the men and nature.* | 0 | Restates the prompt |
| *The men try to row through the surf, and the oiler drowns.* | 0 | Summary, not interpretation |
| *Crane shows that nature is dangerous.* | 1 | Defensible, but simple; it gives little direction for a line of reasoning |
| *Crane moves the men's conflict from the waves to their own expectations: by stripping nature of every motive, he leaves them a struggle that no one opposes and a meaning that only their comradeship can supply.* | 1 | Defensible and complex, with a line of reasoning: the stripping of motive, the cost, the meaning the survivors make |
`
    },
    {
      id: 'englitpl6-q2-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The phrase "the different and sinister hospitality of the grave" chiefly serves to`,
            options: [
              `suggest that the survivors are not truly welcome on the crowded shore`,
              `turn the land's warm welcome into an ironic image of the oiler's death`,
              `show that nature has finally become cruel toward the shipwrecked men`,
              `foreshadow a coming storm that will threaten the men who rescue them`
            ],
            correctAnswer: 1,
            explanation: `The sentence sets the land's "warm and generous" welcome for the survivors against the only welcome it can offer the drowned oiler, the grave, so "hospitality" becomes ironic. Reading it as nature turning cruel conflicts with the windmill passage, where nature is "flatly indifferent."`
          }
        ]
      }
    },
    {
      id: 'englitpl6-model',
      type: 'text' as const,
      content: `
## An Annotated Body Paragraph on "The Open Boat"

(1) Crane's windmill passage strips nature of every motive the men have given it, so the enemy they have cursed all night vanishes at the moment they must fight hardest. (2) The correspondent sees the tower as "a giant, standing with its back to the plight of the ants," an image that shrinks the men to insects not because the giant hates them but because it has turned away. (3) Crane then denies nature each human motive in turn ("She did not seem cruel to him then, nor beneficent, nor treacherous, nor wise") before settling on "indifferent, flatly indifferent," where the blunt "flatly" sounds like a man giving up an argument. (4) Through the night the men had raged at "the seven mad gods who rule the sea," as if drowning were a quarrel with someone; here the quarrel ends, because no one is on the other side. (5) The ending tests this discovery without softening it: the oiler, who had been "swimming strongly and rapidly" ahead of the others, lies "face downward" in the shallows, and the land can offer him only "the different and sinister hospitality of the grave." (6) Yet the survivors feel "that they could then be interpreters" of the sea's voice, as if the meaning nature refuses to give must be made by the men themselves, just as they made the brotherhood in the boat. (7) Crane's story thus rejects both the comfort of a caring universe and the drama of a hostile one, and asks instead what people owe one another in a world that owes them nothing.
`
    },
    {
      id: 'englitpl6-model-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In sentence 4 of the model paragraph, the reference to "the seven mad gods who rule the sea" chiefly helps the argument by`,
            options: [
              `showing that Crane himself believed the sea was ruled by angry divine powers`,
              `introducing a second conflict between the men and the captain of their boat`,
              `recalling the hostile enemy the men imagined, which the windmill passage removes`,
              `illustrating the brotherhood the men built while they rowed through the night`
            ],
            correctAnswer: 2,
            explanation: `The paragraph says the men had raged at the gods "as if drowning were a quarrel with someone," and the windmill ends the quarrel "because no one is on the other side." The gods are the men's projection, not Crane's belief, which is the point of stripping nature of motive.`
          }
        ]
      }
    },
    {
      id: 'englitpl6-model-2',
      type: 'text' as const,
      content: `
### How the Paragraph Earns Its Points

| Sentence | Move | Rubric |
|---|---|---|
| (1) | A claim about how the conflict changes, not a device label | Row A and Row B: advances the thesis's line of reasoning |
| (2)-(3) | Short quotations embedded in sentences, each followed by what the wording does (*turned away*, *giving up an argument*) | Row B: specific evidence with commentary |
| (4) | Connects the passage to an earlier stage of the conflict | Row B: shows how the conflict has migrated |
| (5) | Brings in the outcome and its cost | Row B: explains how the resolution tests the claim |
| (6) | Turns to a complication: meaning made, not given | Row B and Row C: explores a tension |
| (7) | Widens the claim to the work as a whole and a larger idea | Row C: situates the interpretation in a broader context |

Notice what the paragraph does **not** do: it never says *Crane uses personification* or *this is an example of conflict* without saying what the choice accomplishes.
`
    },
    {
      id: 'englitpl6-q3',
      type: 'text' as const,
      content: `
## Q3: Conflict Prompts and the Work as a Whole

Short Fiction III took apart the Q3 prompt. Conflict is one of its most common subjects. Here are three practice prompts in the exam's style, with the works from this topic that would fit:

| Practice prompt situation | Works from this topic that fit | A line of reasoning to build |
|---|---|---|
| A character struggles against a force that seems indifferent to his or her fate | "The Open Boat" | From fighting the sea, to raging at fate, to accepting indifference and leaning on comradeship |
| A character makes a sacrifice that proves costly | "The Gift of the Magi"; "The Diamond Necklace" | What the sacrifice costs, what it proves, and whether the ending calls it wise or wasted |
| A character tries to conceal a mistake | "The Diamond Necklace" | The concealment as a choice; the decade it costs; what the last line recasts |

Each Q3 prompt ends by asking how the element contributes to **an interpretation of the work as a whole**. For a conflict prompt, that usually means:

1. **Identify the conflict precisely** (which layer, between which values).
2. **Trace how it develops** at two or three turning points.
3. **Read the resolution** (who wins, at what cost, what changes).
4. **Say what the outcome suggests** about the work's larger concerns.

Any substantial work of fiction is acceptable for Q3, including a short story, but a novel or play usually gives you more turning points to choose from. Whatever you choose, prepare three or four specific moments you can recall accurately.
`
    },
    {
      id: 'englitpl6-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Score the Thesis (Row A)** 🧪

For a practice Q3 prompt asking how a character's attempt to conceal a mistake contributes to an interpretation of the work as a whole:
      `,
      exercise: {
        dropdowns: [
          {
            label: `In "The Diamond Necklace," Mathilde loses a borrowed necklace and works for ten years to pay for a new one. ___`,
            options: ['summarizes the plot', 'restates the prompt', 'defensible but simple', 'defensible and complex']
          },
          {
            label: `In "The Diamond Necklace," hiding a mistake leads to suffering. ___`,
            options: ['defensible but simple', 'summarizes the plot', 'restates the prompt', 'defensible and complex']
          },
          {
            label: `The Loisels hide a lost necklace so as not to seem dishonest, and the decade their secret costs them suggests that the fear of appearances can do more harm than the mistake it conceals. ___`,
            options: ['defensible and complex', 'defensible but simple', 'summarizes the plot', 'restates the prompt']
          }
        ],
        correctAnswers: ['summarizes the plot', 'defensible but simple', 'defensible and complex'],
        hint1: 'Does it say anything a reader could disagree with?',
        hint2: 'It is arguable, but does it give a direction for several paragraphs?',
        hint3: 'It names a motive, a cost and a meaning.',
        explanation: 'The first only retells events, the second is defensible but too general to organize an essay, and the third makes an arguable claim with a built-in line of reasoning (motive, cost, meaning).'
      }
    },
    {
      id: 'englitpl6-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Essay Choices** ✍️
      `,
      exercise: {
        questions: [
          {
            question: `Which sentence would best begin a body paragraph responding to the practice Q2 prompt on "The Open Boat"?`,
            options: [
              `In this passage Crane uses imagery, personification and irony to describe the sea.`,
              `The men try to reach the shore, and in the end one of them drowns in the shallows.`,
              `Crane strips nature of every motive, so the men's struggle becomes a test of what they owe each other.`,
              `The windmill on the dunes is a symbol of nature, which is very important in this story.`
            ],
            correctAnswer: 2,
            explanation: `This topic sentence makes an arguable claim about how the conflict changes and points toward what the passage means. The others list devices, summarize events, or label a symbol without a claim.`
          },
          {
            question: `A student quotes "flatly indifferent" and then writes, 'This shows that nature does not care.' The most useful revision would`,
            options: [
              `add a second quotation from the passage that makes the same point`,
              `explain how the change from cruelty to unconcern alters the conflict`,
              `replace the quotation with a brief summary of the shipwreck and the rescue`,
              `name the literary device the phrase uses and define it fully`
            ],
            correctAnswer: 1,
            explanation: `The student's sentence only restates the quotation; Row B rewards commentary that explains what the evidence does for the line of reasoning. More evidence, summary or a device label would not add explanation.`
          },
          {
            question: `Which move would most likely help an essay on "The Open Boat" earn the Row C point?`,
            options: [
              `Defining every literary term the essay uses`,
              `Opening with a full biography of Stephen Crane`,
              `Retelling each event of the long night at sea in order`,
              `Weighing the oiler's death against the survivors' bond`
            ],
            correctAnswer: 3,
            explanation: `Setting the cost of the ending against the brotherhood the story values explores a tension, one of the routes to sophistication. Definitions, biography and retelling add length but not complexity.`
          }
        ]
      }
    }
  ]
}
