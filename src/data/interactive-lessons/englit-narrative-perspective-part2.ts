export const englitNarrativePerspectivePart2Data = {
  topicSlug: 'englit-narrative-perspective',
  sections: [
    {
      id: 'englitna2-intro',
      type: 'text' as const,
      content: `
# 🔍 Narrative Perspective

**Part 2 of 7 — Focalization: Who Sees and Who Speaks**

---

| Section |
|---------|
| 📖 Two Questions, Not One |
| Types of Focalization |
| A Child's Eyes in a Narrator's Sentence |
| The Narrating Self and the Experiencing Self |
| Writing About Focalization |

> 🔑 **Key Concept:** Part 1 defined **focalization** as the consciousness through which events are filtered. Point of view tells you the grammatical person (first, second, third) and how much the narrator can know. Focalization asks something more precise: *in this sentence, whose perceptions are we given?* Skills **4.A** (identify and describe the narrator or speaker) and **4.B** (identify and explain the function of point of view in a narrative) both depend on it.
`
    },
    {
      id: 'englitna2-twoq',
      type: 'text' as const,
      content: `
## 📖 Two Questions, Not One

The French critic Gérard Genette (in *Narrative Discourse*, 1972) pointed out that two questions are often confused:

| Question | Name | Example answer |
|---|---|---|
| **Who speaks?** | The narrator: the voice that tells | A third-person narrator using "he" |
| **Who sees?** | The focalizer: the mind whose perceptions shape what is told | A small boy whose words and impressions fill the sentences |

The two can belong to the same person (a first-person narrator describing what she sees now) or to different people (a third-person narrator who limits us to one character's view). A third-person story can therefore be focalized through a child, a snail or a murderer, even though the narrator is none of these.

## Types of Focalization

| Type | Whose perceptions | Effect | Example |
|---|---|---|---|
| **Zero (unfocalized)** | No single mind; the narrator knows more than any character | Wide knowledge, room for judgment | A narrator who reveals what every guest at a dinner secretly thinks |
| **Internal, fixed** | One character throughout | Close sympathy and a limited view | Joyce's *A Portrait of the Artist as a Young Man* (1916) stays with Stephen Dedalus |
| **Internal, variable** | Shifts from one character to another | A mosaic of minds | Woolf's *Mrs. Dalloway* (1925) |
| **Internal, multiple** | The same event seen by several characters in turn | Comparison of views | Several Londoners reading the same skywriting in *Mrs. Dalloway* |
| **External** | Only what an observer could see and hear; no thoughts | Reticence and implication | Ernest Hemingway's "Hills Like White Elephants" (1927), told almost entirely through dialogue |
`
    },
    {
      id: 'englitna2-twoq-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A third-person narrator writes of a four-year-old girl: "Her father loomed above the table, huge as the wardrobe, and his words were all too long." The best description is that`,
            options: [
              `the girl both speaks and sees, so the passage is really in the first person`,
              `the narrator both speaks and sees, so the sentence is not focalized at all`,
              `the father is the focalizer, since the sentence is mainly a description of him`,
              `the narrator speaks, but the girl's perceptions shape what the sentence tells`
            ],
            correctAnswer: 3,
            explanation: `The voice is a third-person narrator, yet the size comparison and "all too long" reflect a small child's impressions, so she is the focalizer. The sentence uses "her," not "I," so the girl is not the one who speaks.`
          }
        ]
      }
    },
    {
      id: 'englitna2-joyce',
      type: 'text' as const,
      content: `
## A Child's Eyes in a Narrator's Sentence

*A Portrait of the Artist as a Young Man* opens like this:

> Once upon a time and a very good time it was there was a moocow coming down along the road and this moocow that was coming down along the road met a nicens little boy named baby tuckoo....
>
> His father told him that story: his father looked at him through a glass: he had a hairy face.
>
> He was baby tuckoo.

and a few lines later:

> When you wet the bed, first it is warm then it gets cold. His mother put on the oilsheet. That had the queer smell.
>
> — James Joyce, *A Portrait of the Artist as a Young Man*, 1916

### A Worked Reading

| Detail | Who speaks | Who sees |
|---|---|---|
| "moocow," "nicens," "baby tuckoo" | The narrator, quoting a father's baby-talk story | The child, for whom the story *is* the world |
| "his father looked at him through a glass: he had a hairy face" | A third-person narrator ("he," "him") | The child: a monocle is just "a glass," a beard just "a hairy face" |
| "He was baby tuckoo." | The narrator | The child, who takes the story's hero to be himself |
| "When you wet the bed, first it is warm then it gets cold." | The narrator, in a general "you" | The child's sensations, in the order he feels them |

The narrator never steps in to explain. The sentences are as short, sensory and unconnected as a small child's awareness.

### The Style Grows Up With the Focalizer

In Chapter IV, a teenage Stephen sees a girl wading at the shore:

> A girl stood before him in midstream, alone and still, gazing out to sea. She seemed like one whom magic had changed into the likeness of a strange and beautiful seabird.

The narrator is still third person, but the focalizer is now a young man with literary ambitions, so the language becomes rhythmic, ornate and full of simile. In this novel, the style itself registers whose mind we are in.
`
    },
    {
      id: 'englitna2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In "his father looked at him through a glass: he had a hairy face," the details are best explained as`,
            options: [
              `the narrator's mocking judgment of the father's appearance`,
              `the father's own description of himself, quoted directly`,
              `a small child's perception rendered by a third-person narrator`,
              `an adult narrator correcting what a child misremembers`
            ],
            correctAnswer: 2,
            explanation: `The narrator uses "he" and "him," but the simple, literal terms ("a glass," "a hairy face") are how a small child would perceive a monocle and a beard. Nothing mocks or corrects the child, and the father is not speaking.`
          },
          {
            question: `The shift from "moocow" and "nicens" in Chapter I to the seabird simile in Chapter IV primarily suggests that`,
            options: [
              `Joyce has replaced the third-person narrator with Stephen`,
              `the novel's language matures as Stephen's mind does`,
              `the girl at the shore is a figure from the father's story`,
              `the later chapters are focalized through a different boy`
            ],
            correctAnswer: 1,
            explanation: `Both passages are in the third person and focused on Stephen, but the language matures as he does. The narrator does not become Stephen, and the girl has no link to the moocow story.`
          }
        ]
      }
    },
    {
      id: 'englitna2-dickens',
      type: 'text' as const,
      content: `
## The Narrating Self and the Experiencing Self

In a retrospective first-person narrative, the narrator and the focalizer are the same person at two ages. The **experiencing self** is the younger person living the events; the **narrating self** is the older person telling them. Dickens's *David Copperfield* (1850) moves between the two inside one sentence:

> The first objects that assume a distinct presence before me, as I look far back, into the blank of my infancy, are my mother with her pretty hair and youthful shape, and Peggotty with no shape at all, and eyes so dark that they seemed to darken their whole neighbourhood in her face, and cheeks and arms so hard and red that I wondered the birds didn't peck her in preference to apples.

Then the older narrator steps back to comment:

> This may be fancy, though I think the memory of most of us can go farther back into such times than many of us suppose...
>
> — Charles Dickens, *David Copperfield*, 1850

| Detail | Whose perspective | Clue |
|---|---|---|
| "as I look far back, into the blank of my infancy" | Narrating self | Present tense, adult reflection on memory |
| "Peggotty with no shape at all" | Experiencing self | A toddler's sense of a large, comfortable body |
| "I wondered the birds didn't peck her in preference to apples" | Experiencing self, recalled by the narrating self | A child's logic: red cheeks look like apples |
| "This may be fancy, though I think..." | Narrating self | The adult weighs whether the memory is reliable |

**What the double perspective does.** We get the child's vivid, comic perceptions and the adult's tender distance at once. Much of the warmth of the novel comes from this doubled view.
`
    },
    {
      id: 'englitna2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Classify the Focalization** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `A story told almost entirely through what two characters say and do, with no access to their thoughts: ___ focalization`,
            options: ['external', 'zero', 'internal fixed', 'internal variable']
          },
          {
            label: `A novel that moves from Clarissa's mind to a neighbor's and then to a stranger's in Regent's Park: ___ focalization`,
            options: ['internal variable', 'internal fixed', 'external', 'zero']
          },
          {
            label: `"This may be fancy, though I think the memory of most of us can go farther back..." comes from the ___`,
            options: ['narrating self', 'experiencing self', 'internal audience', 'implied reader']
          }
        ],
        correctAnswers: ['external', 'internal variable', 'narrating self'],
        hint1: 'We see and hear but never enter a mind.',
        hint2: 'The filtering consciousness changes from character to character.',
        hint3: 'An older voice reflects on whether a memory can be trusted.',
        explanation: 'Dialogue without thoughts is external focalization; shifting among several minds is internal variable focalization; and the adult\'s reflection on memory belongs to the narrating self.'
      }
    },
    {
      id: 'englitna2-writing',
      type: 'text' as const,
      content: `
## Writing About Focalization

| Weak | Strong |
|---|---|
| "The story is in third person." | "Although the narrator uses 'he,' Joyce filters every detail through a toddler's senses, so readers experience Stephen's world before they can judge it." |
| "David remembers his childhood." | "Dickens lets the adult narrator lend words to the child's perceptions, so Peggotty's apple-red cheeks are both a child's wonder and a grown man's affectionate joke." |

### Common Misconceptions

- **"Third person means the narrator's view."** A third-person narrator can give us only one character's perceptions, word for word.
- **"The focalizer must be the narrator."** The child in *Portrait* is not telling the story. He is the lens.
- **"Focalization is the same as point of view."** Point of view is mainly grammatical person and range of knowledge. Focalization is a sentence-by-sentence question about perception, and it can change while the point of view stays the same.

> 🔑 **AP Connection:** When a Section I question asks what a detail "suggests about" a character, check whether the detail is *the character's perception*. Odd or naive descriptions usually tell you about the perceiver, not the thing perceived.
`
    },
    {
      id: 'englitna2-input',
      type: 'input-boxes' as const,
      content: `
**Name the Term** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `The character whose perceptions filter what is told (as opposed to the voice that tells)`,
            answer: 'focalizer',
            acceptableAnswers: ['focaliser', 'the focalizer', 'reflector', 'focal character']
          },
          {
            question: `Focalization that stays with one character throughout a work: internal ___`,
            answer: 'fixed',
            acceptableAnswers: ['fixed focalization']
          },
          {
            question: `In a retrospective first-person narrative, the younger self who lives through the events: the ___ self`,
            answer: 'experiencing',
            acceptableAnswers: ['experiencing self']
          }
        ],
        hint1: 'The word comes from "focus": this character is the lens.',
        hint2: 'The opposite of "variable."',
        hint3: 'The opposite of the "narrating" self.',
        explanation: 'The focalizer is the perceiving mind, fixed focalization stays with one character, and the experiencing self is the younger person living the events.'
      }
    }
  ]
}
