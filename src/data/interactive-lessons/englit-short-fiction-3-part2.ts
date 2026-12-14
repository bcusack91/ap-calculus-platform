export const englitShortFiction3Part2Data = {
  topicSlug: 'englit-short-fiction-3',
  sections: [
    {
      id: 'englitsh2-intro',
      type: 'text' as const,
      content: `
# 🧭 Short Fiction III

**Part 2 of 7 — Complex Characters: Contradiction in Choice, Action and Speech**

---

| Section |
|---------|
| 🧩 What Makes a Character Complex |
| Close Reading 1: Miss Brill in the Jardins Publiques |
| Close Reading 2: Gabriel Conroy at the Christmas Party |
| Why Complexity Matters to an Interpretation |

> 🔑 **Key Concept:** A **complex character** holds desires, beliefs or habits that pull against each other. You find the complexity in the character's **own choices, actions and speech**, especially where what the character says does not match what the character does or thinks. AP readers want you to name the tension *and* explain what it contributes to the story's meaning (skill 1.E).
`
    },
    {
      id: 'englitsh2-concept',
      type: 'text' as const,
      content: `
## 🧩 What Makes a Character Complex

By Unit 7 you already know how to describe a character from details (Unit 1) and how a character changes or stays the same (Unit 4). Unit 7 asks a harder question: **where does a character contradict herself, and why does the story need that contradiction?**

| Term | Meaning | Quick test |
|---|---|---|
| **Flat character** | Built around one trait; we can sum the character up in a phrase | Does the character ever surprise you? |
| **Round character** | Has several traits, some in tension | Could two careful readers describe the character differently? |
| **Complexity** | A specific, explainable tension inside a character | Can you state it as "X, yet Y"? |
| **Inconsistency** | A trait that changes with no motive or pattern | A weakness in writing, not a feature to analyze |

### Three places complexity shows

1. **Speech vs. action.** A character says one thing and does another.
2. **Thought vs. speech.** The narration lets us hear what a character thinks but does not say.
3. **Self-image vs. what the reader sees.** A character judges others for a trait the reader recognizes in the character.

The third kind is the most common in short fiction because the form is so compressed. A story has no room for a long explanation, so the gap between how a character sees herself and how we see her does the work.
`
    },
    {
      id: 'englitsh2-concept-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A character is generous in one scene and stingy in the next, with no motive or pattern given. A student calls this complexity. The best response is that`,
            options: [
              `any change in a trait makes a character round and therefore complex`,
              `with no motive or pattern, it is inconsistency rather than complexity`,
              `the character is flat, since each scene can be summed up in a phrase`,
              `it is a thought-versus-speech tension, since we hear what she thinks`
            ],
            correctAnswer: 1,
            explanation: `The lesson defines inconsistency as "a trait that changes with no motive or pattern," a weakness rather than a tension to analyze; complexity can be stated as "X, yet Y." Treating any change as complexity ignores that the tension must be specific and explainable.`
          }
        ]
      }
    },
    {
      id: 'englitsh2-brill',
      type: 'text' as const,
      content: `
## Close Reading 1: Miss Brill in the Jardins Publiques

Miss Brill, an English teacher living alone in a French seaside town, spends every Sunday afternoon on a park bench listening to the band and watching the crowd.

> Other people sat on the benches and green chairs, but they were nearly always the same, Sunday after Sunday, and—Miss Brill had often noticed—there was something funny about nearly all of them. They were odd, silent, nearly all old, and from the way they stared they looked as though they'd just come from dark little rooms or even—even cupboards!
>
> — Katherine Mansfield, "Miss Brill," 1920

At the end of the story she goes home to "the little dark room—her room like a cupboard." The detail she uses to mock the other benchers is the detail of her own life.

| Her own choice, action or speech | What it seems to show | The tension underneath |
|---|---|---|
| She is "really quite expert... at listening as though she didn't listen, at sitting in other people's lives just for a minute" | A cheerful hobby | Eavesdropping is the only way she shares in other lives |
| Of the woman who refused spectacles: "Miss Brill had wanted to shake her." | Impatience with a silly stranger | She is irritated by someone who will not see clearly, which is her own habit |
| She tells the old invalid man, "Yes, I have been an actress for a long time." | A playful fantasy | Unknowingly true: she has long performed a contentment she does not feel |
| She "passed the baker's by" and puts the fur away "quickly, without looking" | A change of routine | Her actions grieve for her while her thoughts refuse to |

The last line moves her pain onto an object: "But when she put the lid on she thought she heard something crying." Miss Brill never says she is hurt. Her **actions** say it for her.
`
    },
    {
      id: 'englitsh2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Miss Brill\'s description of the other benchers as looking "as though they\'d just come from dark little rooms or even—even cupboards!" primarily serves to',
            options: [
              'foreshadow that she shares the very isolation she mocks in them',
              'establish that the park is unsafe for elderly people',
              'show that she pities the old people and wants to help',
              'suggest that the town has too little housing for its poor'
            ],
            correctAnswer: 0,
            explanation: 'The story ends with her own "room like a cupboard," so her judgment of the benchers describes herself. She shows no pity or concern for their safety or housing; she finds them "funny."'
          },
          {
            question: 'Miss Brill\'s reply to the old man, "Yes, I have been an actress for a long time," is best understood as',
            options: [
              'a confession that she once earned a living on the stage',
              'a statement truer than she herself realizes',
              'a joke she makes to raise the old man\'s low spirits',
              'a lie she tells in order to win the old man\'s respect'
            ],
            correctAnswer: 1,
            explanation: 'Within her daydream she means it sincerely, but the reader sees a deeper truth: she has been performing contentment for years. Nothing suggests a real stage career, a joke or a calculated lie.'
          },
          {
            question: 'Which of the following best describes the function of Miss Brill putting the fur away "quickly, without looking"?',
            options: [
              'It shows that she has resolved never to go back to the park',
              'It shows her refusing to face a hurt she cannot name',
              'It shows her anger at the young couple who mocked her',
              'It shows that she has calmly accepted her loneliness'
            ],
            correctAnswer: 1,
            explanation: 'Her hurried, averted action expresses a pain her thoughts never state, and the "crying" she hears is that pain displaced onto the fur. The story gives no resolution about the park, no open anger and no calm acceptance.'
          }
        ]
      }
    },
    {
      id: 'englitsh2-gabriel',
      type: 'text' as const,
      content: `
## Close Reading 2: Gabriel Conroy at the Christmas Party

Gabriel Conroy, a teacher and book reviewer, arrives at his aunts' annual dance in Dublin, where he is expected to carve the goose and give the after-dinner speech. Joyce reveals him almost entirely through small choices.

**Choice 1: the coin.** Gabriel jokes with Lily, the caretaker's daughter, about her "young man." She answers "with great bitterness," and Gabriel "coloured as if he felt he had made a mistake." He then presses a coin on her:

> "O Lily," he said, thrusting it into her hands, "it's Christmas-time, isn't it? Just ... here's a little...."
>
> — James Joyce, "The Dead," *Dubliners*, 1914

The gift looks generous, but its timing makes it a way to end an uncomfortable moment. He leaves "almost trotting to the stairs."

**Choice 2: the speech.** Gabriel worries that lines from Browning "would be above the heads of his hearers." After Miss Ivors teases him as a "West Briton," he plans to praise the older generation's "qualities of hospitality, of humour, of humanity," and thinks: "Very good: that was one for Miss Ivors. What did he care that his aunts were only two ignorant old women?"

| Gabriel's... | What he presents | What the narration exposes |
|---|---|---|
| Gift to Lily | Kindness | Embarrassment he wants to escape |
| Worry about Browning | Care for his audience | A sense that "their grade of culture differed from his" |
| Toast to his aunts | Affection and praise | A move in a quarrel, plus private contempt |
| "I'm sick of my own country, sick of it!" | Cosmopolitan confidence | A retort that "heated him" because he has no answer |

At the end of the night, after Gretta tells him about Michael Furey, Gabriel finally sees himself as the reader has:

> He saw himself as a ludicrous figure, acting as a pennyboy for his aunts, a nervous, well-meaning sentimentalist, orating to vulgarians and idealising his own clownish lusts, the pitiable fatuous fellow he had caught a glimpse of in the mirror.

Notice "well-meaning." Gabriel is not a hypocrite or a villain. His kindness and his condescension are both real, and the story depends on our holding both.
`
    },
    {
      id: 'englitsh2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Identify the Evidence** 🔍

Skill 1.E looks at a character's own choices, actions and speech. Which kind of evidence is each detail?
      `,
      exercise: {
        dropdowns: [
          {
            label: 'Miss Brill tells the old man she has "been an actress for a long time." This is the character\'s ___',
            options: ['speech', 'action', 'private thought', 'description by others']
          },
          {
            label: 'On the way home Miss Brill "passed the baker\'s by." This is the character\'s ___',
            options: ['speech', 'action', 'private thought', 'description by others']
          },
          {
            label: 'Gabriel thinks the Browning lines "would be above the heads of his hearers." This is the character\'s ___',
            options: ['speech', 'action', 'private thought', 'description by others']
          }
        ],
        correctAnswers: ['speech', 'action', 'private thought'],
        hint1: 'Is the detail something said aloud, something done, or something only the narration lets us hear?',
        hint2: 'Skipping a weekly treat is a choice carried out, not a word spoken.',
        hint3: 'Gabriel never says this aloud; the narrator reports what is in his mind.',
        explanation: 'The actress line is spoken aloud, skipping the baker\'s is an action, and Gabriel\'s worry about Browning is thought reported by the narrator. Strong analysis notices when these channels disagree.'
      }
    },
    {
      id: 'englitsh2-function',
      type: 'text' as const,
      content: `
## Why Complexity Matters to an Interpretation

Naming a contradiction is only half the skill. The other half is the **function**: what does the story gain because the character is divided?

| Character | The tension | Its function in the story |
|---|---|---|
| Miss Brill | Lively, observant and warm, yet blind to her own loneliness | The young couple's insult lands on someone we have come to like, so the ending feels like a loss of illusion rather than a cruel joke |
| Gabriel Conroy | Generous and anxious to please, yet condescending and self-regarding | His final self-recognition is believable because the reader has watched him miss it all evening |

### A frame that works

> Although [character] [presents or believes X], [her or his own choice, action or speech] reveals [Y], a tension that [function in the work].

**Model sentence:** Although Miss Brill thinks of herself as an expert observer of other people's lives, her mockery of the "odd, silent" benchers who seem to come from "cupboards" describes her own isolation exactly, a tension that turns the young couple's insult into the moment she is forced to see what she has spent every Sunday not seeing.

> 🔑 **AP Connection:** Literary argument prompts (Q3) often ask about a character torn between competing desires or duties. The strongest essays treat the tension as the source of meaning. "Gabriel is condescending" is a description; "Gabriel's condescension and his genuine kindness collide in the final scene, so his epiphany humbles rather than destroys him" is an interpretation.
`
    },
    {
      id: 'englitsh2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Gabriel\'s private thought "What did he care that his aunts were only two ignorant old women?" set beside his planned toast to their "hospitality" and "humanity" reveals',
            options: [
              'a gap between the praise he offers and the contempt he hides',
              'his decision to insult his aunts openly during the speech',
              'that his aunts have treated him coldly all through the evening',
              'that Miss Ivors has persuaded him to rewrite his speech'
            ],
            correctAnswer: 0,
            explanation: 'The toast praises the aunts in public while his thought dismisses them, and the praise is really aimed at Miss Ivors. He never insults them aloud, they are warm to him, and Miss Ivors did not ask him to change the speech.'
          },
          {
            question: 'In context, Gabriel\'s gift of a coin to Lily primarily serves to',
            options: [
              'reward Lily for the care she had taken with his overcoat',
              'cover his embarrassment after a remark that misfired',
              'show that Gabriel is the wealthiest guest at the party',
              'apologize openly for an insult he meant to give her'
            ],
            correctAnswer: 1,
            explanation: 'The coin comes right after Lily\'s bitter retort makes him color, and he hurries away "almost trotting." The overcoat is a pretext, his wealth is not the point, and he never intended an insult or apologizes.'
          },
          {
            question: 'The function of Gabriel\'s complexity in "The Dead" is best described as',
            options: [
              'making him a villain whose punishment the ending delivers',
              'making his final self-recognition painful and believable',
              'allowing Joyce to leave the story\'s setting unclear',
              'proving that he cannot change in any way by the end'
            ],
            correctAnswer: 1,
            explanation: 'Because the reader has seen both his kindness and his vanity, his late view of himself as "a ludicrous figure" feels earned and painful. He is "well-meaning," not a villain, the Dublin setting is precise, and the ending leaves open how much he changes.'
          }
        ]
      }
    }
  ]
}
