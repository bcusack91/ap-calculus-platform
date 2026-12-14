export const englangClaimsEvidenceWritingPart3Data = {
  topicSlug: 'englang-claims-evidence-writing',
  sections: [
    {
      id: 'englangc3-intro',
      type: 'text' as const,
      content: `
# 🛠️ Claims and Evidence in Writing

**Part 3 of 7 — Building the Body Paragraph: Choosing and Placing Evidence**

---

| Section |
|---------|
| 📖 The Prompt: Roosevelt's "Man in the Arena" |
| Choosing Evidence You Can Use |
| Building One Paragraph, Step by Step |
| Integrating Quotations Cleanly |

> 🔑 **Key Concept:** Skill 4.A asks you to develop a paragraph that includes a **claim** and **evidence supporting the claim**. On the argument essay the evidence comes from your own knowledge, so the hardest decisions happen before you write: which example, how specific, and in what order. On the synthesis and rhetorical analysis essays the evidence is quoted, so the skill becomes integration.
`
    },
    {
      id: 'englangc3-prompt',
      type: 'text' as const,
      content: `
## 📖 The Prompt: Roosevelt's "Man in the Arena"

> It is not the critic who counts; not the man who points out how the strong man stumbles, or where the doer of deeds could have done them better. The credit belongs to the man who is actually in the arena, whose face is marred by dust and sweat and blood; who strives valiantly; who errs, who comes short again and again, because there is no effort without error and shortcoming; but who does actually strive to do the deeds; who knows great enthusiasms, the great devotions; who spends himself in a worthy cause; who at the best knows in the end the triumph of high achievement, and who at the worst, if he fails, at least fails while daring greatly, so that his place shall never be with those cold and timid souls who neither know victory nor defeat.
>
> — Theodore Roosevelt, "Citizenship in a Republic," speech at the Sorbonne, Paris, April 23, 1910

**Prompt:** Write an essay that argues your position on the extent to which Roosevelt's claim about critics and doers is valid.

**Thesis we will develop (from Part 2):** *Roosevelt is right to honor those who risk failure, because action exposes a person to costs that commentary never does, but he undervalues critics, whose standards tell the doer what is worth attempting.*

That thesis has two halves, so the essay needs at least two body paragraphs: one supporting Roosevelt and one limiting him. This part builds the first.
`
    },
    {
      id: 'englangc3-prompt-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the Roosevelt passage, the clause "because there is no effort without error and shortcoming" primarily serves to`,
            options: [
              `concede that critics are right to point out the mistakes that doers make`,
              `warn the audience that most efforts in a worthy cause will end in defeat`,
              `show that the cold and timid souls also fail, though less often than doers`,
              `treat error as a necessary cost of action rather than a mark against the doer`
            ],
            correctAnswer: 3,
            explanation: `The clause explains why the man in the arena "comes short again and again": shortcoming is built into any effort, so it does not discredit him. It does not side with the critics, whom the passage dismisses as the ones who do not count.`
          }
        ]
      }
    },
    {
      id: 'englangc3-choosing',
      type: 'text' as const,
      content: `
## Choosing Evidence You Can Use

### Where Argument Evidence Comes From

| Source of evidence | Strength | Risk |
|---|---|---|
| **History** | Concrete, checkable, shows consequences over time | Misremembered dates or details |
| **Current events** | Shows relevance now | Thin if you know only a headline |
| **Literature and the arts** | Shows human motives and choices in depth | Plot summary in place of argument |
| **Science and invention** | Clear stakes, clear success or failure | Technical claims you cannot explain |
| **Personal experience or observation** | Vivid, uniquely yours | Too small to carry a broad claim alone |
| **Hypothetical** | Tests the logic of a claim | Proves only what is possible, not what is true |

### The Specificity Ladder

Row B separates evidence that is "mostly general" from evidence that is **specific**. Climb the ladder before you write.

| Rung | Example |
|---|---|
| General | "Many inventors fail before they succeed." |
| Named | "The Wright brothers failed before they flew." |
| Specific | "In 1903 the Smithsonian's Samuel Langley launched his aircraft from a houseboat on the Potomac twice, and twice it plunged into the river while newspapers mocked him; days after the second crash, the Wright brothers flew at Kitty Hawk." |

The third rung is evidence a reader can picture and an argument can use. It also includes the **critics** (the newspapers) inside the example, which is exactly what this prompt is about.

### Three Tests Before You Commit

1. **Relevance:** Does the example involve both action and criticism, the two terms of the prompt?
2. **Accuracy:** Are you sure of the facts? Use only details you know. A vague true example is safer than a precise invented one, and invented statistics damage credibility.
3. **Range:** Across the essay, do your examples come from different areas, so that the claim looks general rather than lucky?
`
    },
    {
      id: 'englangc3-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which piece of evidence is most specific and most relevant to the Roosevelt prompt?',
            options: [
              'Many successful people have been criticized at some point in their lives.',
              'Langley\'s aircraft crashed twice in 1903, and newspapers mocked him.',
              'Thomas Edison became famous for patenting over a thousand inventions.',
              'My cousin Sam says critics should mind their own business most days.'
            ],
            correctAnswer: 1,
            explanation: 'The Langley example names a person, a year and a result, and it includes both the doer and the critics the prompt asks about. The other choices are general, leave out the critics entirely, or rest on an unexplained opinion.'
          },
          {
            question: 'A student is unsure of the exact year and figures in an example. The best course is to',
            options: [
              'invent precise numbers so the example looks authoritative',
              'state the details you know without inventing the rest',
              'drop the example and replace it with a hypothetical case',
              'attribute the uncertain numbers to an unnamed expert'
            ],
            correctAnswer: 1,
            explanation: 'Readers reward specific, accurate evidence, and a true example told with the details you know is still specific. Invented numbers or fake experts damage credibility, and a hypothetical proves only what is possible.'
          }
        ]
      }
    },
    {
      id: 'englangc3-build',
      type: 'text' as const,
      content: `
## Building One Paragraph, Step by Step

### Step 1: The Claim (Topic Sentence)

The topic sentence is a **mini-thesis**: it states the paragraph's claim and connects to the essay's thesis.

> Weak: "The Wright brothers are a good example of Roosevelt's point."
>
> Strong: "Roosevelt is right that the doer pays costs the critic never does, because only the doer can fail in public."

### Step 2: The Evidence

Place the evidence immediately after the claim, with only the detail the claim needs.

### Step 3: The Commentary

Explain what the evidence shows and why it supports the claim. (Part 4 develops commentary in depth.)

### Step 4: The Link

Close by tying the paragraph back to the thesis or forward to the next step.
`
    },
    {
      id: 'englangc3-build-2',
      type: 'text' as const,
      content: `
### The Finished Paragraph

> **(1)** Roosevelt is right that the doer pays costs the critic never does, because only the doer can fail in public. **(2)** In 1903 Samuel Langley, head of the Smithsonian Institution, twice launched his aircraft from a houseboat on the Potomac, and twice it dropped into the river while newspapers mocked him. **(3)** The writers who laughed risked nothing: had Langley succeeded, they would simply have written a different story the next day. **(4)** Langley, by contrast, staked his reputation and years of work on each launch, and he never attempted to fly again. **(5)** Days after the second crash, two bicycle makers from Ohio flew at Kitty Hawk, and history remembers them, not the critics, as the authors of flight. **(6)** The arena is defined by this lopsided exposure: the doer can lose everything, while the critic, as Roosevelt says, will "neither know victory nor defeat."

| Sentence | Role | Note |
|---|---|---|
| 1 | Claim | States the paragraph's reason and echoes the thesis ("costs that commentary never does") |
| 2 | Evidence | Specific: who, when, where, what happened |
| 3 | Commentary | Explains the critics' position: no risk |
| 4 | Commentary with evidence | Explains the doer's position: everything at risk |
| 5 | Evidence | Extends the example: the Wrights succeeded in the same arena |
| 6 | Link | Generalizes and returns to Roosevelt's own words |

Notice the ratio. Two sentences are evidence; four explain or connect. That proportion is typical of paragraphs that score well in Row B.
`
    },
    {
      id: 'englangc3-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Label the Paragraph** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Sentence 3 ("The writers who laughed risked nothing...") is ___',
            options: ['commentary', 'evidence', 'the claim', 'a concession']
          },
          {
            label: 'Sentence 2 (Langley\'s two launches from the houseboat) is ___',
            options: ['evidence', 'commentary', 'the claim', 'a concession']
          },
          {
            label: 'Sentence 6 quotes Roosevelt in order to ___',
            options: ['link back to the prompt', 'introduce a new claim', 'concede a weakness', 'supply a statistic']
          }
        ],
        correctAnswers: ['commentary', 'evidence', 'link back to the prompt'],
        hint1: 'It explains what the critics\' situation shows.',
        hint2: 'It reports what happened.',
        hint3: 'The closing sentence returns to the source of the essay\'s question.',
        explanation: 'Sentence 3 interprets the evidence, sentence 2 supplies it, and sentence 6 ties the paragraph back to Roosevelt\'s claim.'
      }
    },
    {
      id: 'englangc3-integrate',
      type: 'text' as const,
      content: `
## Integrating Quotations Cleanly

On the synthesis and rhetorical analysis essays, your evidence is quoted. Readers notice whether quotations are **integrated** into your sentences or simply dropped in.

| Integration | Example | Verdict |
|---|---|---|
| **Dropped quotation** | Roosevelt talks about critics. "It is not the critic who counts." | Weak: the quotation floats, unconnected to your claim |
| **Signal phrase** | As Roosevelt insists, "It is not the critic who counts." | Better: the reader knows who speaks and in what spirit |
| **Embedded phrase** | Roosevelt dismisses the critic as one who merely "points out how the strong man stumbles." | Best for analysis: the quoted words become part of your claim |
| **Trimmed with ellipsis** | The doer, Roosevelt writes, "errs... because there is no effort without error." | Good: keeps only what you need, and the ellipsis marks the omission |
| **Synthesis citation** | Public subsidies pay for most transit costs already (Source C). | Required: cite each source by letter or author |

### Three Habits

1. **Quote short.** A phrase of three to eight words is usually enough; a long block leaves less room for commentary.
2. **Make the grammar fit.** The sentence should read correctly with the quotation inside it. Use brackets for a changed word: "[he] knows great enthusiasms."
3. **Never end a paragraph on a quotation.** The last word belongs to your commentary.

> 🔑 **AP Connection:** In rhetorical analysis, embedded phrases are especially valuable because they let you analyze specific words. "Roosevelt calls critics 'cold and timid souls'" invites a sentence about diction; a three-line block quotation usually invites summary.
`
    },
    {
      id: 'englangc3-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Which sentence integrates Roosevelt\'s words most effectively for a rhetorical analysis essay?',
            options: [
              'Roosevelt writes about critics. "It is not the critic who counts."',
              'Roosevelt dismisses critics as "cold and timid souls" who never risk loss.',
              'Roosevelt has a quote: "The credit belongs to the man who is actually in the arena."',
              'In the speech there is the line "who strives valiantly," which is about doers.'
            ],
            correctAnswer: 1,
            explanation: 'The quoted phrase sits inside the student\'s own claim, which sets up analysis of Roosevelt\'s diction. The other choices drop the quotation in or announce it without making a claim about it.'
          },
          {
            question: 'In the finished Langley paragraph, why does sentence 4 ("Langley, by contrast, staked his reputation...") strengthen the paragraph?',
            options: [
              'It adds a second and unrelated example of a failure.',
              'It sets the doer\'s risk against critics\' safety.',
              'It concedes that Roosevelt\'s claim has clear limits.',
              'It restates the claim of sentence 1 almost word for word.'
            ],
            correctAnswer: 1,
            explanation: 'Sentence 3 shows the critics risked nothing and sentence 4 shows Langley risked everything; the contrast is the paragraph\'s argument. It is the same example, it concedes nothing, and it does not repeat sentence 1.'
          },
          {
            question: 'A student\'s paragraph for the Roosevelt prompt uses only the example "my soccer team lost a close game but we tried hard." What is the most useful revision?',
            options: [
              'Remove the example, since personal experience is never acceptable.',
              'Add a specific public example where doers faced named critics.',
              'Expand the soccer story with more description of the game.',
              'Replace the example with a famous quotation about effort.'
            ],
            correctAnswer: 1,
            explanation: 'Personal experience is allowed, but this one lacks critics and is too small to carry the claim alone, so a specific example involving critics adds relevance and range. More game description or a quotation about effort would not supply the missing term.'
          }
        ]
      }
    }
  ]
};
