export const englitDramaticStructurePart7Data = {
  topicSlug: 'englit-dramatic-structure',
  sections: [
    {
      id: 'englitdr7-intro',
      type: 'text' as const,
      content: `
# 🎭 Dramatic Structure

**Part 7 of 7 — Dramatic Structure Synthesis: The Prayer Scene in *Hamlet***

---

| Section |
|---------|
| 🧰 The Toolkit in One Table |
| The Passage: *Hamlet*, Act 3, Scene 3 |
| Reading the Scene Through Five Lenses |
| Mixed Review |

> 🔑 **Key Concept:** Every tool from this topic (the five-act shape, stage speech, tragic terms, dramatic irony and staging) can be applied to a single scene. The prayer scene in *Hamlet* is short, but it holds the play's turning point, two soliloquies, a cruel irony and a stage picture worth analyzing.
`
    },
    {
      id: 'englitdr7-toolkit',
      type: 'text' as const,
      content: `
## 🧰 The Toolkit in One Table

| Lens | Questions to ask | Part |
|---|---|---|
| **Structure** | Where does this scene sit in the play's rise and fall? What comes just before and after it? | Part 2 |
| **Stage speech** | Is this dialogue, monologue, soliloquy or aside? Who hears it? | Part 3 |
| **Tragic pattern** | Is there an error, a reversal, a recognition? What arouses pity or fear? | Part 4 |
| **Irony** | What does the audience know that a character does not? | Part 5 |
| **Staging** | What do entrances, gestures, props and positions show? | Part 5 |

The scene so far: Hamlet has just staged "The Mousetrap," a play that reenacts his father's murder, and Claudius has fled the performance. Hamlet now has the proof he wanted. Claudius, alone, tries to pray.
`
    },
    {
      id: 'englitdr7-toolkit-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Claudius, alone, tries to pray just after fleeing "The Mousetrap." Which lens from the toolkit most directly tells the audience how far to trust what he says?`,
            options: [
              `the structure lens, which asks where the scene falls in the play's rise and fall`,
              `the tragic pattern lens, which asks whether there is an error or a reversal`,
              `the staging lens, which asks what entrances, gestures and props are showing`,
              `the stage speech lens, which asks what kind of speech it is and who hears it`
            ],
            correctAnswer: 3,
            explanation: `Because Claudius is alone, his words are a soliloquy, which by convention gives the audience his real thought; the stage speech lens identifies that. Structure explains the scene's place as a turning point, but not how much to trust the words.`
          }
        ]
      }
    },
    {
      id: 'englitdr7-passage',
      type: 'text' as const,
      content: `
## The Passage: *Hamlet*, Act 3, Scene 3

> KING. O, my offence is rank, it smells to heaven;
> It hath the primal eldest curse upon't,—
> A brother's murder! Pray can I not,
> Though inclination be as sharp as will:
> My stronger guilt defeats my strong intent,
> ...
> Forgive me my foul murder!
> That cannot be; since I am still possess'd
> Of those effects for which I did the murder,—
> My crown, mine own ambition, and my queen.
> May one be pardon'd and retain th'offence?
> ...
> [Retires and kneels.]
>
> Enter Hamlet.
>
> HAMLET. Now might I do it pat, now he is praying.
> And now I'll do't. And so he goes to heaven;
> And so am I reveng'd. That would be scann'd:
> A villain kills my father, and for that
> I, his sole son, do this same villain send
> To heaven.
> ...
> Up, sword, and know thou a more horrid hent:
> When he is drunk asleep; or in his rage,
> Or in th'incestuous pleasure of his bed,
> ...
> Then trip him, that his heels may kick at heaven,
> And that his soul may be as damn'd and black
> As hell, whereto it goes.
> ...
>
> [Exit.]
>
> The King rises and advances.
>
> KING. My words fly up, my thoughts remain below.
> Words without thoughts never to heaven go.
>
> — William Shakespeare, *Hamlet*, Act 3, scene 3 (c. 1600)
`
    },
    {
      id: 'englitdr7-lenses',
      type: 'text' as const,
      content: `
## Reading the Scene Through Five Lenses

### 1. Structure: the hinge of the play

The scene falls in the middle of Act 3, between the proof (the Mousetrap) and the catastrophe in motion (in the next scene, Hamlet stabs Polonius through a curtain). It is the one moment in the play when Hamlet has proof, opportunity and his enemy alone and unguarded. He walks away, and the action never offers him such a chance again.

### 2. Stage speech: two soliloquies that never meet

| Speaker | What the soliloquy reveals |
|---|---|
| Claudius | Real guilt ("my offence is rank"), and the reason he cannot repent: he still holds "My crown, mine own ambition, and my queen" |
| Hamlet | His reason for not killing Claudius: a man killed at prayer would go "To heaven," which would be "hire and salary, not revenge" |

Each speaks as if alone. Hamlet does not hear Claudius's confession; Claudius does not hear the threat behind him. Only the audience hears both.

### 3. Dramatic irony: the reason that is not true

Hamlet spares Claudius because he believes the King is praying successfully. Then Claudius rises and speaks a rhyming couplet: "My words fly up, my thoughts remain below. / Words without thoughts never to heaven go." His prayer failed. Hamlet's whole reason for waiting rested on something false, and only the audience knows it.
`
    },
    {
      id: 'englitdr7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review: The Prayer Scene** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Claudius's closing couplet, "My words fly up, my thoughts remain below. / Words without thoughts never to heaven go," primarily serves to`,
            options: [
              `show that the King has at last found forgiveness`,
              `reveal that Hamlet's reason for waiting was false`,
              `suggest that the King overheard Hamlet's threat`,
              `announce the King's plan to send Hamlet abroad`
            ],
            correctAnswer: 1,
            explanation: `The couplet shows the prayer failed, so Hamlet's belief that Claudius would go "To heaven" was mistaken, and only the audience knows it. The King admits failure, not forgiveness, gives no sign of having heard Hamlet, and says nothing here about England.`
          },
          {
            question: `Claudius's question "May one be pardon'd and retain th'offence?" reveals that he`,
            options: [
              `believes he can escape punishment if Hamlet stays silent`,
              `knows true repentance would mean giving up his gains`,
              `is willing to give the crown back to Hamlet that night`,
              `doubts whether his brother's death was truly a murder`
            ],
            correctAnswer: 1,
            explanation: `He sees that he cannot be forgiven while keeping the crown, ambition and queen the murder won him. He fears divine judgment, not Hamlet's silence; he makes no move to give up the crown; and he calls his deed "A brother's murder."`
          }
        ]
      }
    },
    {
      id: 'englitdr7-lenses-2',
      type: 'text' as const,
      content: `
### 4. Tragic pattern: the error before the reversal

| Term | In this scene |
|---|---|
| **Hamartia** | Readers debate it. Is it delay, an overthinking mind ("That would be scann'd")? Or is it a terrible wish to damn as well as kill? The scene supports both readings, which makes it rich ground for an argument |
| **Peripeteia** | It follows at once: his next stroke, aimed at a figure he guesses is the King, kills Polonius instead, and that killing sets in motion Laertes's revenge and the final catastrophe |
| **Pity and fear** | Both men understand themselves sharply and still cannot act rightly: Claudius cannot repent, and Hamlet cannot strike |

### 5. Staging: a picture of the whole play

The stage direction "Retires and kneels" gives the scene its image: a murderer on his knees, and his victim's son standing over him with a drawn sword ("Up, sword"). The audience sees the revenge that should happen and watches it not happen. The rhymed couplet after Hamlet's exit acts like a door closing on the chance.

### A thesis that uses all five lenses

> In the prayer scene, Shakespeare sets two sincere soliloquies side by side and lets neither speaker hear the other, so Hamlet's decision to wait rests on a false belief that only the audience can see; the play's turning point is not an action but a refusal to act, and its irony makes the delay both understandable and tragic.

> 🔑 **AP Connection:** For a drama passage in Section I, work through the same lenses in order: where, who hears, what is known, what turns, what is shown. For Q3, a single scene like this one can anchor an argument about the whole play.
`
    },
    {
      id: 'englitdr7-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review: The Prayer Scene** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The stage direction "Retires and kneels," followed by "Enter Hamlet," creates which of the following effects?`,
            options: [
              `It removes Claudius from the scene so Hamlet can speak alone.`,
              `It shows Claudius pretending to pray in order to trap Hamlet.`,
              `It reverses roles so that Hamlet now kneels before the King.`,
              `It sets a kneeling murderer before his armed avenger.`
            ],
            correctAnswer: 3,
            explanation: `The staging creates a stage picture of the revenge that could happen at that instant. Claudius stays on stage, he is genuinely trying to pray rather than setting a trap, and it is Claudius, not Hamlet, who kneels.`
          }
        ]
      }
    },
    {
      id: 'englitdr7-input',
      type: 'input-boxes' as const,
      content: `
**Name the Term** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `A speech in which a character alone on stage thinks aloud, as Claudius does in this scene`,
            answer: 'soliloquy',
            acceptableAnswers: ['a soliloquy', 'soliloquies']
          },
          {
            question: `The audience knows the prayer has failed while Hamlet does not: this is ___ irony`,
            answer: 'dramatic',
            acceptableAnswers: ['dramatic irony', 'tragic', 'tragic irony']
          },
          {
            question: `The emotional purging or clarifying that Aristotle says tragedy produces in its audience`,
            answer: 'catharsis',
            acceptableAnswers: ['katharsis', 'purgation']
          }
        ],
        hint1: 'Not an aside: no one else is on stage.',
        hint2: 'It depends on a gap between the audience and a character.',
        hint3: 'Butcher translates it as "purgation."',
        explanation: 'Claudius speaks a soliloquy; the audience\'s knowledge that his prayer failed creates dramatic irony; and catharsis is the release of pity and fear that tragedy aims at.'
      }
    },
    {
      id: 'englitdr7-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review: The Whole Topic** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which of the following is the best example of an aside?`,
            options: [
              `Iago, alone on stage, explains his plot against Othello`,
              `Hamlet mutters "A little more than kin" at court`,
              `Othello tells the senators how he won his wife`,
              `The Chorus speaks the Prologue of a tragedy`
            ],
            correctAnswer: 1,
            explanation: `Hamlet's line is a brief remark that the court onstage does not hear. Iago alone delivers a soliloquy, Othello's speech to the senators is a monologue, and the Chorus's Prologue addresses the audience before the action.`
          },
          {
            question: `In Freytag's model of a five-act tragedy, the climax is best defined as the`,
            options: [
              `scene with the most deaths and the most violence`,
              `opening scene in which the main conflict is set up`,
              `turning point after which the action moves toward ruin`,
              `final scene in which order is restored by a new ruler`
            ],
            correctAnswer: 2,
            explanation: `The climax is the turn, after which events move toward the catastrophe. Violence often comes later, the opening is exposition, and the arrival of a new ruler belongs to the resolution.`
          },
          {
            question: `A student argues that Hamlet's hamartia is simply "pride." Based on Aristotle's wording, the most accurate response is that hamartia`,
            options: [
              `means only a mistake of fact, never a trait of character at all`,
              `includes errors of judgment and frailties of many kinds`,
              `refers to the villain's crime, not to anything the hero himself does`,
              `is the audience's feeling of pity, so it cannot describe a character`
            ],
            correctAnswer: 1,
            explanation: `Aristotle speaks of "some error or frailty," which covers mistaken judgment and weaknesses of character, so pride is possible but not required. Hamartia belongs to the hero, and the audience's feelings are pity, fear and catharsis.`
          }
        ]
      }
    }
  ]
}
