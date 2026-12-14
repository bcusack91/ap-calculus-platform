export const englitNarrativeComplexityPart6Data = {
  topicSlug: 'englit-narrative-complexity',
  sections: [
    {
      id: 'englitna6-intro',
      type: 'text' as const,
      content: `
# 🧠 Narrative Complexity

**Part 6 of 7 — Narrative Complexity on the Exam**

---

| Section |
|---------|
| 📝 Where Complex Narration Shows Up |
| Section I Practice: Betteredge Begins |
| Q2: When the Passage Shifts |
| Q3: Arguing About a Work's Structure |
| An Annotated Model: *Heart of Darkness* |

> 🔑 **Key Concept:** The exam (May 2027) has 55 multiple-choice questions in 60 minutes (45% of the score) and three essays in 2 hours (55%): poetry analysis (Q1), prose fiction analysis (Q2) and the literary argument (Q3). Complex narration appears in all of them. Earlier units covered each essay's rubric; this part shows how the ideas from Parts 2–5 turn into points.
`
    },
    {
      id: 'englitna6-where',
      type: 'text' as const,
      content: `
## 📝 Where Complex Narration Shows Up

| Exam task | What it looks like | Your move |
|---|---|---|
| **Section I: structure questions** | "The shift in the third paragraph primarily serves to..." | Name the signal (date, tense, italics, speaker) and the function |
| **Section I: narrator questions** | "The narrator's comment in the final sentence suggests that..." | Separate the narrating present from the events |
| **Section I: two voices** | A passage with letters, a frame or a second speaker | Compare what each knows and wants |
| **Q2 prose passage** | An excerpt that moves between past and present, or between a teller and a listener | Make the movement part of your line of reasoning |
| **Q3 literary argument** | A prompt about a work's structure, a character who tells a story, or a contradiction | Choose a work whose structure you can explain from memory |

### Stems Worth Recognizing

- "The passage is narrated from the perspective of..."
- "The shift from the present to the past in lines... serves chiefly to..."
- "The narrator's account of... is complicated by..."
- "Which of the following best describes the relationship between the narrator's present situation and the events recounted?"
`
    },
    {
      id: 'englitna6-where-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A Section I passage is told by an old man recalling one summer of his youth, and a question asks what "the narrator's comment in the final sentence suggests." The lesson's recommended move is to`,
            options: [
              `name the signal, such as a date or tense, and the function of a shift`,
              `compare what each of two voices in the passage knows and wants`,
              `separate the narrating present from the events being recalled`,
              `choose a work whose structure can be explained from memory`
            ],
            correctAnswer: 2,
            explanation: `For narrator questions, the lesson says to "separate the narrating present from the events," since the old man's comment may judge his younger self. Naming a signal and its function is the move for shift questions, not for a narrator's comment.`
          }
        ]
      }
    },
    {
      id: 'englitna6-passage',
      type: 'text' as const,
      content: `
## Section I Practice: Betteredge Begins

Read this passage from the first narrative of *The Moonstone*. Gabriel Betteredge, an elderly house-steward, has just been asked to write the first part of the story of a lost diamond.

> In those terms I was informed of what my personal concern was with the matter of the Diamond. If you are curious to know what course I took under the circumstances, I beg to inform you that I did what you would probably have done in my place. I modestly declared myself to be quite unequal to the task imposed upon me—and I privately felt, all the time, that I was quite clever enough to perform it, if I only gave my own abilities a fair chance. Mr. Franklin, I imagine, must have seen my private sentiments in my face. He declined to believe in my modesty; and he insisted on giving my abilities a fair chance.
>
> Two hours have passed since Mr. Franklin left me. As soon as his back was turned, I went to my writing-desk to start the story. There I have sat helpless (in spite of my abilities) ever since; seeing what Robinson Crusoe saw, as quoted above—namely, the folly of beginning a work before we count the cost, and before we judge rightly of our own strength to go through with it.
>
> — Wilkie Collins, *The Moonstone*, 1868
`
    },
    {
      id: 'englitna6-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Section I Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The contrast between "I modestly declared myself to be quite unequal to the task" and "I privately felt... that I was quite clever enough" primarily serves to`,
            options: [
              `reveal Betteredge's vanity through his own good-humored confession`,
              `prove that Franklin Blake has misjudged the steward's abilities`,
              `establish that Betteredge is unable to read or write well`,
              `suggest that the task of writing has been forced on him unfairly`
            ],
            correctAnswer: 0,
            explanation: `Betteredge admits that his public modesty hid private confidence, so he exposes his own vanity with comic candor. He goes on to write the story, and Franklin actually "declined to believe in my modesty," which is the opposite of misjudging him.`
          },
          {
            question: `The shift to "Two hours have passed since Mr. Franklin left me" moves the passage from`,
            options: [
              `the narrator's childhood to the day the Diamond was lost`,
              `the conversation just recounted to the present moment of writing`,
              `Betteredge's account to an extract from another narrator's journal`,
              `a scene in India to a scene in an English country house`
            ],
            correctAnswer: 1,
            explanation: `The present-perfect "have passed" and "have sat" put us at the writing-desk, in the narrating present, after the conversation with Franklin. The passage never leaves Betteredge's voice or England.`
          },
          {
            question: `Betteredge's comment that he has sat "helpless (in spite of my abilities)" is best described as`,
            options: [
              `a sincere statement that his abilities are beyond question`,
              `an allusion to the novel *Robinson Crusoe*`,
              `self-mocking irony that undercuts his earlier boast`,
              `a flash-forward to the end of the Moonstone mystery`
            ],
            correctAnswer: 2,
            explanation: `The parenthesis turns his confidence against him: the man "clever enough" to write has been stuck for two hours. The Crusoe allusion comes in the next clause, and the comment looks at his present situation, not the end of the story.`
          }
        ]
      }
    },
    {
      id: 'englitna6-q2',
      type: 'text' as const,
      content: `
## Q2: When the Passage Shifts

Q2 gives you a prose passage and asks how the author uses literary elements and techniques to convey something, such as a character's complex attitude or a relationship. When the passage contains a shift in time or speaker, the shift is often the spine of a good line of reasoning.

### From Observation to Line of Reasoning

| Observation | Turned into a reason |
|---|---|
| "The passage moves from past to present." | "The move from the remembered conversation to the stalled writing-desk exposes the distance between the narrator's self-image and his performance." |
| "There are two time periods." | "Placing a childhood memory inside an adult's present shows how much the past still controls him." |
| "There is a frame." | "The listener's interruptions model the skepticism the narrator must overcome." |

**Tip.** Write your body paragraphs in the order of the *ideas*, not the order of the passage. If the shift is the key to the passage, one paragraph can analyze what comes before it and the next what comes after, with commentary on the turn between them.
`
    },
    {
      id: 'englitna6-q3',
      type: 'text' as const,
      content: `
## Q3: Arguing About a Work's Structure

**Practice prompt (in the style of Q3):**

> In many works of fiction, a story reaches the reader through more than one teller, or is set inside another story. Choose a work of fiction in which the way the story is told shapes its meaning. Then, in a well-written essay, analyze how the method of telling contributes to an interpretation of the work as a whole.

The Q3 instructions ask you to "Respond to the prompt with a thesis that presents a defensible interpretation," to provide evidence for your line of reasoning, and to "Explain how the evidence supports your line of reasoning." You will not have the book. Prepare a few compact, memorable details: a frame's first and last images, one key line, the order of narrators.
`
    },
    {
      id: 'englitna6-q3-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student's Q2 essay on a passage that shifts halfway from past to present has three body paragraphs covering lines 1 to 10, 11 to 20 and 21 to 30. Following the tip, a stronger plan would`,
            options: [
              `keep the line order, so a reader can follow the passage step by step`,
              `add a fourth paragraph that lists each device found in the passage`,
              `give one paragraph to each side of the shift and analyze the turn`,
              `save the shift for the conclusion, so the essay builds toward it`
            ],
            correctAnswer: 2,
            explanation: `The tip says to organize by ideas, not by the passage's order, and when the shift is key, one paragraph can treat what comes before it and the next what comes after, with commentary on the turn. Keeping the line order is exactly the habit the tip corrects.`
          }
        ]
      }
    },
    {
      id: 'englitna6-q3-2',
      type: 'text' as const,
      content: `
## An Annotated Model: *Heart of Darkness*

**Thesis:** In *Heart of Darkness*, Conrad sets Marlow's Congo story inside a frame on the Thames so that the darkness the tale uncovers cannot stay in Africa; the frame narrator's changing view of his own river shows that the listeners, like Marlow, are implicated in the empire they hear about.

**Body paragraph:**

> Conrad opens not in Africa but on a yacht in the Thames, where the unnamed narrator celebrates the river as the road of England's heroes, "knights-errant of the sea." Marlow's first words puncture that celebration: the Thames, he says, "has been one of the dark places of the earth." The interruption matters because of who is listening. The audience is a Director of Companies, a Lawyer and an Accountant, men whose business depends on the trade Marlow will describe, so his tale of a trading company's brutality is told to the people it indicts. The final paragraph completes the reversal. Where the narrator began with a "waterway leading to the uttermost ends of the earth," he ends with the same waterway seeming "to lead into the heart of an immense darkness." The frame narrator has caught Marlow's way of seeing, and the reader is invited to catch it too: the darkness is not out there but here, at the heart of the city that sends the ships. Yet the frame also limits Marlow, since we hear his story through a listener who admires him, and Chinua Achebe's critique of the novella reminds us that Africa itself remains a backdrop in a story about European consciences.
`
    },
    {
      id: 'englitna6-q3-3',
      type: 'text' as const,
      content: `
### How the Paragraph Earns Its Points

| Rubric row | What earns it here |
|---|---|
| **Row A: Thesis (0–1)** | A defensible claim about how the frame shapes meaning, with a direction (the darkness comes home) |
| **Row B: Evidence and commentary (0–4)** | Specific remembered details (the yacht, the listeners' jobs, Marlow's first words, the echoed waterway); every quotation is followed by an explanation of *why it matters* |
| **Row C: Sophistication (0–1)** | Accounts for a limitation of the frame and situates the work in a broader critical conversation (Achebe), rather than tacking on a vague "this is relevant today" |
`
    },
    {
      id: 'englitna6-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Map the Paragraph to the Rubric** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `"...so his tale of a trading company's brutality is told to the people it indicts." This sentence chiefly provides ___`,
            options: ['commentary', 'evidence', 'a thesis', 'plot summary']
          },
          {
            label: `"...the same waterway seeming 'to lead into the heart of an immense darkness.'" This detail chiefly provides ___`,
            options: ['evidence', 'commentary', 'a thesis', 'a counterargument']
          },
          {
            label: `The closing sentence about the frame's limits and Achebe's critique aims mainly at ___`,
            options: ['Row C sophistication', 'Row A thesis', 'Row B evidence', 'grammar and mechanics']
          }
        ],
        correctAnswers: ['commentary', 'evidence', 'Row C sophistication'],
        hint1: 'The sentence explains why a detail matters.',
        hint2: 'The sentence supplies a remembered quotation from the text.',
        hint3: 'It complicates the argument and places it in a wider conversation.',
        explanation: 'Explaining why the listeners matter is commentary; the echoed waterway is textual evidence; and acknowledging the frame\'s limits within a critical debate reaches for the sophistication point.'
      }
    },
    {
      id: 'englitna6-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Exam Judgment** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student writing Q3 on *The Moonstone* plans to "list each narrator in order and summarize what they say." The best advice is to`,
            options: [
              `keep the list but add the page numbers for every narrator`,
              `cut the narrators and write about the Diamond's history instead`,
              `argue what the relay of witnesses reveals about truth`,
              `choose a different book, because mystery novels are not allowed`
            ],
            correctAnswer: 2,
            explanation: `A Q3 essay needs a defensible interpretation, so the narrators should become evidence for a claim about the novel's meaning. Summary earns little, page numbers are unnecessary from memory, and detective fiction is acceptable when it supports a strong argument.`
          },
          {
            question: `Which revision best turns "The passage shifts from past to present" into commentary?`,
            options: [
              `"The passage shifts from the past to the present, and later it shifts back again."`,
              `"The shift to the stalled writing-desk undercuts the narrator's earlier boast."`,
              `"The author uses a time shift, which is a common literary technique."`,
              `"There are two time periods in the passage, the past and the present."`
            ],
            correctAnswer: 1,
            explanation: `This revision explains what the shift does to our view of the narrator. The others restate or label the shift without saying why it matters.`
          }
        ]
      }
    }
  ]
}
