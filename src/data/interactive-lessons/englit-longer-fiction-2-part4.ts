export const englitLongerFiction2Part4Data = {
  topicSlug: 'englit-longer-fiction-2',
  sections: [
    {
      id: 'englitlo4-intro',
      type: 'text' as const,
      content: `
# 📖 Longer Fiction II

**Part 4 of 7 — Reading Tension in a Passage**

---

| Section |
|---------|
| ⏳ The Tools of Tension |
| Close Reading: The Letter Under the Carpet |
| Conflicting Values: Where Tension Comes From |
| Annotating Tension on the Exam |

> 🔑 **Key Concept:** Part 1 named **narrative tension** as sustained uncertainty and stakes. This part shows how a writer builds it inside a single passage, sentence by sentence, and where it comes from: skill **3.E** (significant events) and skill **3.F** (conflict, including conflicting values within a character).
`
    },
    {
      id: 'englitlo4-tools',
      type: 'text' as const,
      content: `
## ⏳ The Tools of Tension

| Tool | How it works | What to look for in a passage |
|---|---|---|
| **Withholding** | A key fact is kept from a character, the reader, or both | Unanswered questions; a document no one reads; a name not spoken |
| **Delay** | The expected moment is postponed | Interruptions, errands, other characters arriving, "not now" |
| **Dramatic irony** | The reader knows what a character does not | A character acting confidently on a false belief |
| **Deadline** | A fixed moment approaches | A wedding, a train, a trial, a date named in advance |
| **Stakes** | We know what will be lost | Reputation, love, home, life |
| **Divided mind** | A character wants two things that cannot both be had | Questions, self-correction, "but," "yet" |

Tension is strongest when several tools work at once. A wedding morning (deadline) on which a confession is still unmade (withholding), while the bride is kept from speaking (delay) and the reader knows what she does not (dramatic irony), is almost unbearable. That is exactly what Thomas Hardy builds in Chapter 33 of *Tess of the d'Urbervilles*.
`
    },
    {
      id: 'englitlo4-tools-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In a passage, a man rehearses a confession to his fiancée three times, stopping each time with "Not tonight," while he asks himself whether honesty is worth the risk of losing her. Which tool of tension does the passage NOT clearly use?`,
            options: [
              `delay`,
              `a divided mind`,
              `a deadline`,
              `stakes`
            ],
            correctAnswer: 2,
            explanation: `No fixed moment, such as a wedding date or a departing train, is named, so there is no deadline. "Not tonight" is delay, his question about honesty is a divided mind, and the risk of losing her supplies the stakes.`
          }
        ]
      }
    },
    {
      id: 'englitlo4-tess',
      type: 'text' as const,
      content: `
## Close Reading: The Letter Under the Carpet

*Context:* Tess, a dairymaid, is about to marry Angel Clare, who believes she is innocent and untouched by the world. Years before, she was seduced by (or, in many readers' view, assaulted by) Alec d'Urberville, and she bore a child who died. Unable to say this aloud, she writes a confession and slips it under Angel's door a few days before the wedding.

**Passage A: the next day**

> He looked a little disturbed and worn, she thought. But he said not a word to her about her revelation, even when they were alone. Could he have had it? Unless he began the subject she felt that she could say nothing. So the day passed, and it was evident that whatever he thought he meant to keep to himself. Yet he was frank and affectionate as before. Could it be that her doubts were childish? that he forgave her; that he loved her for what she was, just as she was, and smiled at her disquiet as at a foolish nightmare? Had he really received her note?

**Passage B: the wedding morning**

> The carpet reached close to the sill, and under the edge of the carpet she discerned the faint white margin of the envelope containing her letter to him, which he obviously had never seen, owing to her having in her haste thrust it beneath the carpet as well as beneath the door.
>
> With a feeling of faintness she withdrew the letter. There it was—sealed up, just as it had left her hands. The mountain had not yet been removed.

**Passage C: on the landing**

> "I am so anxious to talk to you—I want to confess all my faults and blunders!" she said with attempted lightness.
>
> "No, no—we can't have faults talked of—you must be deemed perfect to-day at least, my Sweet!" he cried. "We shall have plenty of time, hereafter, I hope, to talk over our failings. I will confess mine at the same time."
>
> — Thomas Hardy, *Tess of the d'Urbervilles*, Chapter 33 (1891)
`
    },
    {
      id: 'englitlo4-analysis',
      type: 'text' as const,
      content: `
### How the tension is built

| Passage | Tool | Evidence | Effect |
|---|---|---|---|
| A | **Divided mind** | Four questions in a few lines: "Could he have had it?... Had he really received her note?" | The narration slips into Tess's own anxious voice; her hope and fear take turns |
| A | **Withholding** | "he said not a word" | Silence can mean forgiveness or ignorance; she, and the first-time reader, cannot tell which |
| B | **Revelation to Tess, not to Angel** | "which he obviously had never seen" | The uncertainty ends for Tess, but the danger grows: the confession is still unmade |
| B | **Image** | "The mountain had not yet been removed" | The secret is a weight that cannot simply be slipped under a door |
| C | **Delay** | "No, no—we can't have faults talked of" | Angel blocks the confession, lovingly, at the last possible moment |
| C | **Dramatic irony** | "I will confess mine at the same time" | His promise sounds light. Readers learn on the wedding night that he too has a past, and that he cannot forgive in her what he expects her to forgive in him |

Notice how the chapter structure itself delays. The letter could have settled everything; Hardy has it slide under a carpet. Chance becomes a structural device for postponing the crisis until the moment when the stakes are highest: after the wedding, when nothing can be undone.

> 🔑 **AP Connection:** In Section I, expect questions such as "The series of questions in lines ... primarily serves to" (answer: convey the character's uncertainty or divided mind) and "The narrator's description of ... emphasizes" (answer: the weight or stakes of the moment). Name the tool, then name its effect.
`
    },
    {
      id: 'englitlo4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Practice Set: *Tess*, Chapter 33** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The series of questions in Passage A ("Could he have had it?... Had he really received her note?") primarily serves to`,
            options: [
              `convey Tess's wavering between hope and fear`,
              `suggest that Angel is deliberately deceiving Tess`,
              `show that the narrator doubts Tess's own honesty`,
              `reveal that Tess regrets having written the letter`
            ],
            correctAnswer: 0,
            explanation: `The questions follow Tess's mind as it swings between hoping she is forgiven and fearing he never read the note. Angel is not deceiving her, the narrator does not question her honesty, and she does not regret the confession itself.`
          },
          {
            question: `The sentence "The mountain had not yet been removed" most nearly suggests that`,
            options: [
              `the wedding cannot take place until the weather improves`,
              `Tess feels her secret as a burden that remains in place`,
              `Angel has deliberately hidden the letter from Tess`,
              `the dairy where Tess works is set in steep country`
            ],
            correctAnswer: 1,
            explanation: `The mountain is a metaphor for the weight of the unconfessed past, which the letter had seemed to lift. The line has nothing to do with weather or landscape, and the letter was hidden by Tess's own haste, not by Angel.`
          },
          {
            question: `Angel's promise in Passage C, "I will confess mine at the same time," is ironic chiefly because`,
            options: [
              `Angel never intends to marry Tess and is only teasing her`,
              `Angel has already read Tess's letter and is testing her`,
              `he treats faults lightly yet cannot forgive hers`,
              `the dairyman overhears the promise and reveals it to all`
            ],
            correctAnswer: 2,
            explanation: `He treats confession as a pleasant future pastime, but when both confess on the wedding night he cannot forgive her, though she forgives him. He does marry her, he never saw the letter, and no one overhears the exchange.`
          }
        ]
      }
    },
    {
      id: 'englitlo4-values',
      type: 'text' as const,
      content: `
## Conflicting Values: Where Tension Comes From

Devices create tension, but the **source** of tension is conflict. Skill 3.F asks you to explain conflict, including **conflicting values** inside one character or between characters.

| Conflict | Values in tension | Where the passage shows it |
|---|---|---|
| Within Tess | Honesty vs. the fear of losing love | She writes the letter, but "Unless he began the subject she felt that she could say nothing" |
| Between Tess and Angel | Her wish to confess vs. his wish to keep the day "perfect" | "you must be deemed perfect to-day at least" |
| Within Angel (revealed later) | His ideal of purity vs. his own past | He asks forgiveness and refuses it |
| Between Tess and her mother (Chapter 12) | Moral innocence vs. worldly prudence | Tess cries, "Why didn't you tell me there was danger in men-folk? Why didn't you warn me?" |

The Chapter 12 exchange shows how dialogue can stage a clash of values. Her mother thinks Tess should have been "more careful" to make Alec marry her; Tess thinks she should have been warned. Each is consistent within her own values, which is why the scene hurts.

### From device to interpretation

| Level | Example statement |
|---|---|
| Device | "Hardy uses a series of questions." |
| Effect | "The questions convey Tess's anxious uncertainty." |
| Conflict | "Her uncertainty dramatizes a conflict between her honesty and her fear of losing Angel." |
| Interpretation | "By letting chance silence Tess's confession, Hardy suggests that her ruin comes less from her own failures than from a world, and a husband, whose ideals of purity leave no room for the truth." |
`
    },
    {
      id: 'englitlo4-input',
      type: 'input-boxes' as const,
      content: `
**Name the Tool** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `The reader knows what a character does not, as when we learn the letter was never read`,
            answer: 'dramatic irony',
            acceptableAnswers: ['irony', 'dramatic']
          },
          {
            question: `The anxious anticipation a reader feels when fearing a particular outcome`,
            answer: 'suspense',
            acceptableAnswers: ['tension']
          },
          {
            question: `A struggle between opposing forces or values, which skill 3.F asks you to explain`,
            answer: 'conflict',
            acceptableAnswers: ['conflicts', 'internal conflict']
          }
        ],
        hint1: 'A two-word term; the first word comes from the theater.',
        hint2: 'Not surprise: the reader sees the danger coming.',
        hint3: 'It can be internal or external.',
        explanation: 'Dramatic irony is the gap between the reader\'s knowledge and a character\'s; suspense is anticipation of a feared outcome; and conflict is the clash of forces or values that drives tension.'
      }
    },
    {
      id: 'englitlo4-annotate',
      type: 'text' as const,
      content: `
## Annotating Tension on the Exam

Use a quick three-mark system in the margin of a prose passage:

| Mark | Meaning | Example from Chapter 33 |
|---|---|---|
| **?** | A question the passage raises and does not answer | "Had he really received her note?" |
| **→** | A delay or interruption | "not now" on the landing |
| **!** | A moment when the reader knows more than a character | "which he obviously had never seen" (Tess now knows; Angel never will) |

Then ask: **what value is at stake?** The answer to that question is usually your thesis.

### Common Misconceptions

- **"Tension means action."** Some of the most tense passages in fiction, like this one, contain almost no physical action.
- **"Chance in a plot is a weakness."** A chance event, like a letter under a carpet, can be a deliberate device that serves the novel's view of the world. Hardy's chances repeatedly work against Tess.
- **"Conflict means two characters arguing."** Internal conflicts of value are often the deepest source of tension.
`
    },
    {
      id: 'englitlo4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which of the following best describes the main source of tension across the three passages from Chapter 33?`,
            options: [
              `Tess's fear that the dairyman will reveal her past to the wedding guests`,
              `A conflict between Tess's need to tell the truth and her fear of loss`,
              `Angel's growing suspicion that Tess has been unfaithful to him`,
              `A dispute between the two families about the costs of the wedding`
            ],
            correctAnswer: 1,
            explanation: `Tess wants to confess and dreads what confession may cost her; every device in the chapter presses on that divided wish. The dairyman knows nothing, Angel suspects nothing, and the families do not quarrel over costs.`
          },
          {
            question: `The exchange in Chapter 12 in which Tess asks, "Why didn't you tell me there was danger in men-folk?" chiefly dramatizes`,
            options: [
              `a clash between worldly prudence and Tess's sense of betrayed innocence`,
              `Tess's plan to return to Alec and marry him for her family's sake`,
              `her mother's guilty admission that she had warned Tess about Alec`,
              `the narrator's view that Tess was entirely to blame for her troubles`
            ],
            correctAnswer: 0,
            explanation: `Her mother thinks Tess should have been "more careful" to secure a marriage; Tess thinks she should have been warned. Tess has no plan to marry Alec, her mother never warned her, and the narrator does not blame Tess.`
          }
        ]
      }
    }
  ]
}
