export const englitPoetry2Part2Data = {
  topicSlug: 'englit-poetry-2',
  sections: [
    {
      id: 'englitpo2-intro',
      type: 'text' as const,
      content: `
# 🌙 Poetry Analysis II

**Part 2 of 7 — The Speaker as Character: Dramatic Monologue and Persona**

---

| Section |
|---------|
| 📖 Poet, Speaker, Persona, Auditor |
| Reading the Duke: The Opening |
| What the Duke Reveals Without Meaning To |
| The Ending and the Listener |
| Writing About a Speaker |

> 🔑 **Key Concept:** Skills **4.A** and **4.C** ask you to identify and describe the speaker of a poem and to explain how details, diction and syntax reveal the speaker's perspective. In a dramatic monologue the speaker is a character, and the poem's most important meanings are often the ones the speaker does not intend.
`
    },
    {
      id: 'englitpo2-terms',
      type: 'text' as const,
      content: `
## 📖 Poet, Speaker, Persona, Auditor

| Term | Meaning | Why it matters |
|---|---|---|
| **Poet** | The real person who wrote the poem | You may mention the poet's choices ("Browning lets the Duke...") |
| **Speaker** | The voice that says the poem | Never assume the speaker's views are the poet's |
| **Persona** | A speaker who is clearly a created character, often from another time or place | The poem studies this character the way a story studies a character |
| **Auditor** | The listener the speaker addresses inside the poem | A silent auditor's reactions must be inferred from what the speaker says |
| **Dramatic monologue** | A poem spoken by one character to a silent listener at a specific moment, in which the speaker reveals more than he intends | Robert Browning made the form famous in the 1840s |

### Three Kinds of Irony You Will Need

| Kind | Definition | Example in this part |
|---|---|---|
| **Verbal irony** | A speaker says one thing and means another | The Duke calls his own speech unskilled while controlling every word |
| **Dramatic irony** | The reader understands something the speaker does not | We see a jealous, dangerous man; the Duke thinks he sounds reasonable |
| **Situational irony** | Events turn out opposite to what is expected | A man who prizes control ends up displaying his own cruelty to a stranger |

The lyric "I" in many poems is close to the poet's own voice. A dramatic monologue pushes the speaker far from the poet. That gap lets readers judge the speaker.
`
    },
    {
      id: 'englitpo2-terms-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In an original dramatic monologue, a miser tells a visitor, "I give to every beggar who asks," while describing how he bolts his gate each dawn so that no one can knock. The chief irony is best described as`,
            options: [
              `verbal, since the miser deliberately means the opposite of what he says`,
              `situational, since the beggars receive gifts that they did not expect`,
              `dramatic, since readers see a stinginess that the miser does not admit`,
              `verbal, since the poet openly mocks the miser through his own words`
            ],
            correctAnswer: 2,
            explanation: `The miser believes his boast, so he is not saying one thing and meaning another; only the reader sees that a bolted gate means no beggar ever gets to ask, which is dramatic irony. Verbal irony would require the miser to intend the gap himself.`
          }
        ]
      }
    },
    {
      id: 'englitpo2-opening',
      type: 'text' as const,
      content: `
## Reading the Duke: The Opening

The subtitle "Ferrara" sets the poem in a Renaissance Italian court. The Duke is showing a portrait of his late wife to a visitor.

> That's my last Duchess painted on the wall,
> Looking as if she were alive. I call
> That piece a wonder, now: Frà Pandolf's hands
> Worked busily a day, and there she stands.
> Will't please you sit and look at her? I said
> "Frà Pandolf" by design: for never read
> Strangers like you that pictured countenance,
> The depth and passion of its earnest glance,
> But to myself they turned (since none puts by
> The curtain I have drawn for you, but I)
>
> — Robert Browning, "My Last Duchess," 1842

### A Worked Reading, Detail by Detail

| Detail | What it shows about the speaker |
|---|---|
| "my **last** Duchess" | "Last" can mean previous or final. He speaks of wives as a series he owns |
| "Looking as if she were alive" | She is not alive, and he does not say how she died |
| "I call / That piece a wonder, **now**" | "Now" hints that he values her more as a painting than he did as a living woman |
| "Will't please you sit" | A polite question that is really an instruction; he directs the listener's body as he directs the conversation |
| "I said 'Frà Pandolf' **by design**" | He scripts even the painter's name. Nothing in his speech is accidental |
| "none puts by / The curtain I have drawn for you, but I" | Only he may uncover her. In death she is finally his to show or hide |

Notice the syntax. The poem is written in rhymed couplets (wall/call, hands/stands), but most sentences run past the line ends. The rhymes are there, yet the Duke's talk spills over them, so the poem sounds like a man speaking easily and at length. That ease is part of his power.
`
    },
    {
      id: 'englitpo2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The Duke's remark that "none puts by / The curtain I have drawn for you, but I" chiefly suggests that he`,
            options: [
              `wishes to protect the painting from damaging light`,
              `controls who may look at the Duchess, even now`,
              `is ashamed of the portrait and seldom shows it`,
              `doubts that the visitor can appreciate fine art`
            ],
            correctAnswer: 1,
            explanation: `Only the Duke may draw the curtain, so he decides who sees her face. The line says nothing about light damage, he shows the portrait proudly, and he never questions the visitor's taste.`
          },
          {
            question: `In the opening lines, the listener is best described as`,
            options: [
              `a painter hired to restore the fading portrait`,
              `a visitor whose questions the Duke anticipates`,
              `the Duchess's brother, who asks how his sister died`,
              `a servant the Duke is teaching to guard the gallery`
            ],
            correctAnswer: 1,
            explanation: `The Duke answers questions the stranger has not asked aloud ("not the first / Are you to turn and ask thus"), so the listener is a silent visitor. No painter, brother or servant appears.`
          },
          {
            question: `The phrase "my last Duchess" most likely implies that the Duke`,
            options: [
              `regards his wives as a series of possessions`,
              `has decided never to marry again after her death`,
              `remembers his first wife with great tenderness`,
              `is uncertain which duchess the painting shows`
            ],
            correctAnswer: 0,
            explanation: `"Last" means previous as well as final, and "my" makes her one item in a sequence he owns; the poem's ending confirms he is arranging the next marriage. Nothing suggests tenderness or confusion.`
          }
        ]
      }
    },
    {
      id: 'englitpo2-reveals',
      type: 'text' as const,
      content: `
## What the Duke Reveals Without Meaning To

The Duke means to explain the Duchess's "spot / Of joy," the blush in the painting. Instead he describes his jealousy.

> She had
> A heart—how shall I say?—too soon made glad,
> Too easily impressed; she liked whate'er
> She looked on, and her looks went everywhere.
> Sir, 'twas all one! My favour at her breast,
> The dropping of the daylight in the West,
> The bough of cherries some officious fool
> Broke in the orchard for her, the white mule
> She rode with round the terrace—all and each
> Would draw from her alike the approving speech,
> Or blush, at least.

| What the Duke says | What the reader hears |
|---|---|
| Her heart was "too soon made glad" | She was cheerful and grateful, and he resented it |
| His "favour" (a gift or token) drew the same response as a sunset, a gift of cherries, a mule | He wanted his gifts ranked above everything else. The list levels his "favour" with ordinary pleasures, exactly what he cannot bear |
| "how shall I say?" | He pretends to search for words, but every word is chosen |

He goes on to complain that she ranked "My gift of a nine-hundred-years-old name / With anybody's gift." Then comes the turn of the whole poem:

> Even had you skill
> In speech—(which I have not)—to make your will
> Quite clear to such an one ...
> —E'en then would be some stooping: and I choose
> Never to stoop. Oh, sir, she smiled, no doubt,
> Whene'er I passed her; but who passed without
> Much the same smile? This grew; I gave commands;
> Then all smiles stopped together. There she stands
> As if alive.

**Verbal irony.** The Duke claims he lacks "skill / In speech" in the middle of a flawless performance.

**Dramatic irony.** He believes he is explaining a wife's faults. The reader hears a confession: rather than speak to her ("stooping"), he "gave commands," and "all smiles stopped together." The poem never says what the commands were. The syntax tells you how to read them. Two short clauses are set side by side, with no explanation between them, and then he returns at once to the painting.
`
    },
    {
      id: 'englitpo2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Effect** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `The Duke says he lacks "skill / In speech" while speaking with complete control. This is ___`,
            options: ['verbal irony', 'dramatic irony', 'situational irony', 'understatement']
          },
          {
            label: `The reader grasps that the Duke's "commands" ended his wife's life, though he never says so. This is ___`,
            options: ['dramatic irony', 'verbal irony', 'hyperbole', 'apostrophe']
          },
          {
            label: `The visitor never speaks, yet the Duke responds to him. The visitor is the poem's ___`,
            options: ['auditor', 'persona', 'narrator', 'foil']
          }
        ],
        correctAnswers: ['verbal irony', 'dramatic irony', 'auditor'],
        hint1: 'He says one thing while doing the opposite.',
        hint2: 'The reader knows more than the speaker realizes he is revealing.',
        hint3: 'The listener addressed inside a poem.',
        explanation: 'The Duke\'s false modesty is verbal irony; the gap between his self-image and what readers infer is dramatic irony; and the silent listener he addresses is the auditor.'
      }
    },
    {
      id: 'englitpo2-ending',
      type: 'text' as const,
      content: `
## The Ending and the Listener

> Will't please you rise? We'll meet
> The company below, then. I repeat,
> The Count your master's known munificence
> Is ample warrant that no just pretence
> Of mine for dowry will be disallowed;
> Though his fair daughter's self, as I avowed
> At starting, is my object. Nay, we'll go
> Together down, sir. Notice Neptune, though,
> Taming a sea-horse, thought a rarity,
> Which Claus of Innsbruck cast in bronze for me!

Only now do we learn who the listener is: an agent of a Count, sent to arrange the Duke's next marriage. The situation recasts everything before it. The Duke has just told the man who will report back to the bride's family how he dealt with a wife who displeased him.

| Detail | Function |
|---|---|
| "his fair daughter's self ... is my object" | He insists he wants the daughter, not the dowry, right after naming the dowry. "Object" also fits a man who collects wives like art |
| "Nay, we'll go / Together down" | The envoy seems to step back to let the Duke lead; the Duke insists they walk together. Is it courtesy or a man keeping his witness close? |
| Neptune "Taming a sea-horse" | The last image is a god subduing an animal, a fit emblem for how the Duke sees marriage |
`
    },
    {
      id: 'englitpo2-ending-2',
      type: 'text' as const,
      content: `
### Is the Speech a Warning or a Blunder?

Readers disagree, and the poem supports both views. Perhaps the Duke deliberately sends a message to his next wife's family. Perhaps he is so sure of his own rightness that he does not see what he has revealed. Weighing both readings is exactly the kind of complexity that earns credit on the AP essay.

## Writing About a Speaker

| Weak | Strong |
|---|---|
| "The speaker is the Duke and he talks about his wife." | "Browning lets the Duke's own polished syntax indict him: the smooth couplets carry a confession he believes is a complaint." |
| "Browning thinks the Duke is evil." | "The gap between the Duke's courteous manner and his chilling 'I gave commands' exposes how power disguises cruelty as taste." |

### Common Misconceptions

- **"The speaker is the poet."** Browning was not a Renaissance duke. Write "the speaker" or "the Duke," and save "Browning" for choices about the poem.
- **"A silent auditor does not matter."** The listener's identity, revealed at the end, changes the meaning of the whole speech.
- **"Irony means the poem is funny."** Irony is a gap between statement and meaning. Here it is chilling.

> 🔑 **AP Connection:** Section I often asks what a detail "reveals about the speaker" or how the speaker "characterizes" someone else. When a speaker describes another person, ask what the description shows about the speaker too.
`
    },
    {
      id: 'englitpo2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The list "My favour at her breast, / The dropping of the daylight in the West, / The bough of cherries ... the white mule" primarily serves to`,
            options: [
              `celebrate the many gifts the Duke gave his wife`,
              `show how the Duke resented her equal delight in all of them`,
              `suggest that the Duchess preferred nature to court life`,
              `describe the estate that the next duchess will inherit`
            ],
            correctAnswer: 1,
            explanation: `The Duke complains that his "favour" drew the same "approving speech" as a sunset or a mule, so the list exposes his wounded pride. Only one item is his gift, the Duchess shows no preference for nature, and the estate is not the point.`
          },
          {
            question: `The sentence "This grew; I gave commands; / Then all smiles stopped together" is most notable for`,
            options: [
              `its blunt, unexplained clauses`,
              `its sincere expression of regret`,
              `its long and elaborate qualifications`,
              `its direct accusation of the painter`
            ],
            correctAnswer: 0,
            explanation: `Short clauses set side by side, with nothing explaining what the "commands" were, let the horror register through what is withheld. The Duke expresses no regret, the sentence is terse rather than elaborate, and the painter is not mentioned.`
          },
          {
            question: `The revelation that the listener represents "The Count your master" affects the poem chiefly by`,
            options: [
              `proving the Duke's account of his marriage is invented`,
              `placing the confession before the next bride's envoy`,
              `showing that the Duke is anxious to pay off old debts`,
              `suggesting the Duchess's family will avenge her death`
            ],
            correctAnswer: 1,
            explanation: `The Duke is describing a wife's fate to the agent arranging his next marriage, which turns the monologue into a possible warning or a revealing blunder. Nothing shows the story is invented, debts are not at issue, and no revenge is hinted.`
          }
        ]
      }
    }
  ]
}
