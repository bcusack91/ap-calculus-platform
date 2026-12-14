export const englitSymbolMotifFictionPart2Data = {
  topicSlug: 'englit-symbol-motif-fiction',
  sections: [
    {
      id: 'englitsy2-intro',
      type: 'text' as const,
      content: `
# 🧩 Symbol and Motif in Fiction

**Part 2 of 7 — Kinds of Symbols and How a Story Signals Them**

---

| Section |
|---------|
| 📖 Two Kinds of Symbol |
| Seven Signals That Something Is a Symbol |
| Worked Reading: Hawthorne's "The Birth-Mark" |
| The Ending: What Happens When the Symbol Is Removed |
| From Spotting to Explaining |

> 🔑 **Key Concept:** Skill **5.C** asks you to identify a symbol *and* explain its function. Earlier units defined image, symbol and motif and warned against one-to-one decoding. This part answers two harder questions: what kind of symbol are you looking at, and what in the text tells you it is a symbol at all?
`
    },
    {
      id: 'englitsy2-kinds',
      type: 'text' as const,
      content: `
## 📖 Two Kinds of Symbol

Every symbol keeps its literal job in the story while it points beyond it. Symbols differ in *where their meaning comes from*.

| Kind | Where the meaning comes from | Examples | What to do with it |
|---|---|---|---|
| **Conventional (archetypal) symbol** | Shared by a culture or by many literary works before this one | Light and dark (knowledge and ignorance, good and evil); a journey (a life); winter (age or death); a rose (love, beauty, brevity); a crossroads (a choice) | Name the shared meaning, then ask how *this* text bends it |
| **Contextual (authorial) symbol** | Built up inside this one work by repetition, placement and the characters' attention | A birthmark shaped like a hand; a wall outside an office window; an embroidered letter | Trace how the text loads meaning onto it, scene by scene |

Most powerful symbols are both. A red rose already means love before you open the book. When Hawthorne sets "a wild rose-bush" beside a prison door at the start of *The Scarlet Letter* (1850), he borrows that shared meaning and then gives it a local one: beauty and pity growing on the threshold of punishment.

### Bending a Conventional Symbol

A conventional symbol is a starting point, not an answer. Ask what the text does to it:

- **Confirms it:** the expected meaning holds (dawn as hope at the end of a hard night).
- **Complicates it:** the symbol carries two opposed meanings at once (a red letter that marks both shame and artistry).
- **Inverts it:** the symbol means the opposite of what we expect (sunlight that *flees* a character instead of blessing her).

> 💡 **Tip:** On the exam, "the light symbolizes hope" is rarely enough. The stronger move is "the text sets up light as the conventional sign of grace, then withholds it from Hester."
`
    },
    {
      id: 'englitsy2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student writes that the rose-bush outside the prison door "means love, because roses always mean love." The best revision would`,
            options: [
              `drop the rose, since a conventional symbol cannot also carry a meaning specific to this novel`,
              `start from the shared meaning, then explain what its setting in the story adds to it`,
              `replace the rose with a symbol the narrator never comments on, so the reading feels original`,
              `argue that the rose means hate instead, since the novel is about public punishment`
            ],
            correctAnswer: 1,
            explanation: `A conventional symbol is a starting point; the analysis comes from how this text bends it, here by setting beauty and pity on the threshold of punishment. Inverting the meaning without evidence, or discarding the symbol, ignores what the text actually does.`
          }
        ]
      }
    },
    {
      id: 'englitsy2-signals',
      type: 'text' as const,
      content: `
## Seven Signals That Something Is a Symbol

Not every object is a symbol. A text marks its symbols, and you can point to the marks.

| Signal | What it looks like | Question to ask |
|---|---|---|
| **1. The title** | The object or image names the story | Why does the story ask us to look here first? |
| **2. The narrator interprets it** | The narrator says what the thing "seemed" to mean, or calls it a "symbol" or "token" | Is the narrator's reading trustworthy, or partial? |
| **3. Characters fixate on it** | A character stares at it, fears it, argues over it | What does the character's reading reveal about the character? |
| **4. Repetition** | It returns at key moments | What is different each time it returns? |
| **5. Placement** | It appears at the opening, a turning point or the last line | What does the position emphasize? |
| **6. Disproportion** | It gets far more description than the plot needs | What is the extra attention doing? |
| **7. Transformation** | It changes as the conflict changes | Does its meaning grow, shift or reverse? |

One signal is a hint. Three or four together are a strong case. When you write, *name the signals*: they are your evidence that the symbol is the text's design and not your invention.
`
    },
    {
      id: 'englitsy2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Which detail would most strongly signal that an object in a story is meant to be read as a symbol?`,
            options: [
              `It is described once, in passing, in a list of furniture`,
              `It returns at the climax, changed, and a character reacts`,
              `It is a common object that most readers would recognize`,
              `It is mentioned in the author's letters about the story`
            ],
            correctAnswer: 1,
            explanation: `Repetition at a turning point, transformation and a character's attention are three signals at once. A passing mention carries little weight, familiarity alone proves nothing, and an author's letters are outside the text the exam asks you to read.`
          },
          {
            question: `A contextual symbol differs from a conventional symbol chiefly in that its meaning`,
            options: [
              `is shared by most readers before they begin the book`,
              `is built up within the particular work that uses it`,
              `must be stated directly by the narrator at least once`,
              `cannot change from the beginning to the end of a story`
            ],
            correctAnswer: 1,
            explanation: `A contextual symbol earns its meaning inside one work through repetition, placement and attention. Prior shared meaning describes a conventional symbol, and neither kind requires the narrator to explain it or forbids change.`
          }
        ]
      }
    },
    {
      id: 'englitsy2-birthmark',
      type: 'text' as const,
      content: `
## Worked Reading: Hawthorne's "The Birth-Mark"

In Hawthorne's story, a scientist named Aylmer marries the beautiful Georgiana and becomes obsessed with the small mark on her cheek. The title already points at it (signal 1). Then the narrator gives it far more description than the plot needs (signal 6):

> In the usual state of her complexion—a healthy though delicate bloom—the mark wore a tint of deeper crimson, which imperfectly defined its shape amid the surrounding rosiness. When she blushed it gradually became more indistinct, and finally vanished amid the triumphant rush of blood that bathed the whole cheek with its brilliant glow. But if any shifting motion caused her to turn pale there was the mark again, a crimson stain upon the snow, in what Aylmer sometimes deemed an almost fearful distinctness. Its shape bore not a little similarity to the human hand, though of the smallest pygmy size.
>
> — Nathaniel Hawthorne, "The Birth-Mark," 1843 (collected in *Mosses from an Old Manse*, 1846)

Notice the logic of the description. The mark vanishes when Georgiana blushes, that is, when she is most alive and feeling. It stands out when she turns pale. It belongs to her blood.

### Different Viewers, Different Symbols

The story then shows that the meaning of the mark depends on who is looking (signal 3):

| Viewer | How they read the mark | What the reading reveals |
|---|---|---|
| Georgiana's admirers | A fairy laid "her tiny hand upon the infant's cheek," a token of "magic endowments" | They see charm and power |
| Some "fastidious persons" | "the bloody hand," which made her face "even hideous" | They see a flaw to condemn |
| Aylmer, after marriage | "selecting it as the symbol of his wife's liability to sin, sorrow, decay, and death" | He sees mortality itself, and cannot bear it |

The key word is **"selecting."** The narrator tells us that Aylmer *chooses* to make the mark a symbol. Hawthorne's story is partly about symbol-making: a man turns a small, living detail into an emblem of everything imperfect, and then sets out to erase it.
`
    },
    {
      id: 'englitsy2-birthmark-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The detail that the mark vanishes when Georgiana blushes but returns as "a crimson stain upon the snow" when she turns pale most directly suggests that`,
            options: [
              `the mark is a sign of hidden guilt that appears whenever she feels shame`,
              `Aylmer is imagining a flaw that no one else has ever been able to see`,
              `the mark is bound up with her living blood and cannot be parted from it`,
              `the mark grows sharper as her love for her husband grows stronger`
            ],
            correctAnswer: 2,
            explanation: `The lesson notes that the mark disappears when she is "most alive and feeling" and that it "belongs to her blood," so it is tied to her life itself. A blush can signal shame, but here the mark vanishes during the blush, the reverse of what a guilt reading predicts.`
          }
        ]
      }
    },
    {
      id: 'englitsy2-ending',
      type: 'text' as const,
      content: `
## The Ending: What Happens When the Symbol Is Removed

Aylmer gives Georgiana a potion. The mark fades, and so does she (signals 5 and 7: the symbol transforms at the climax, in the last paragraph):

> Alas! it was too true! The fatal hand had grappled with the mystery of life, and was the bond by which an angelic spirit kept itself in union with a mortal frame. As the last crimson tint of the birthmark—that sole token of human imperfection—faded from her cheek, the parting breath of the now perfect woman passed into the atmosphere, and her soul, lingering a moment near her husband, took its heavenward flight.
>
> — Hawthorne, "The Birth-Mark"

### What the Transformation Does

| Stage | The mark is... | Function |
|---|---|---|
| Opening | A small hand, read as charm or flaw by different viewers | Sets up the mark as a test of the viewer |
| Middle | Aylmer's chosen "symbol of imperfection," which he stares at constantly | Shows obsession turning a detail into a doctrine |
| Ending | "the bond" holding spirit and body together | Reveals that imperfection and life are the same thing; to remove one is to remove the other |

**The conventional layer:** a hand is a familiar image of grasp and possession, and crimson suggests blood and life. **The contextual layer:** across this story, the hand becomes the grip of mortality that also keeps Georgiana alive. The symbol's full meaning arrives only when it disappears.

> 🔑 **AP Connection:** A Section I question may ask what a detail "suggests" at its *first* appearance and then what it means at the end. The answers differ on purpose. Track the symbol's stages, and choose the answer that fits the passage's current stage.
`
    },
    {
      id: 'englitsy2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Signal** 🔍

Each detail comes from "The Birth-Mark." Choose the signal it best shows.
      `,
      exercise: {
        dropdowns: [
          {
            label: `The story is named after the mark on Georgiana's cheek: ___`,
            options: ['the title', 'disproportion', 'repetition', 'transformation']
          },
          {
            label: `The mark's color, shape and changes with her blushes get a long paragraph of description: ___`,
            options: ['disproportion', 'the title', 'placement', 'repetition']
          },
          {
            label: `In the last paragraph the mark fades as Georgiana dies: ___`,
            options: ['transformation', 'disproportion', 'the title', 'characters fixate on it']
          }
        ],
        correctAnswers: ['the title', 'disproportion', 'transformation'],
        hint1: 'What does the reader see before the first sentence?',
        hint2: 'Ask whether the plot needs that much detail.',
        hint3: 'The mark is not just repeated here; it changes.',
        explanation: 'The title points at the mark before the story begins; the long description gives it more attention than the plot requires; and its fading at the climax is a transformation that completes its meaning.'
      }
    },
    {
      id: 'englitsy2-writing',
      type: 'text' as const,
      content: `
## From Spotting to Explaining

| Weak (spotting) | Strong (explaining function) |
|---|---|
| *The birthmark symbolizes imperfection.* | *Hawthorne lets Aylmer "select" the birthmark as a symbol of mortality, so the story exposes how an obsession with perfection turns a living detail into an enemy.* |
| *The hand is a symbol because it is mentioned many times.* | *Because the mark fades only as Georgiana dies, the story reveals that the "fatal hand" was also the bond holding her life together.* |

### Three Writing Moves

1. **Name the kind.** Is the meaning shared (conventional) or built here (contextual), or both?
2. **Cite the signal.** Title, narrator's comment, a character's fixation, placement, transformation.
3. **State the function.** What does the symbol do for character, conflict or theme *at this point* in the text?

> 💡 **Tip:** Words like *suggests*, *comes to represent* and *for Aylmer* keep your claim honest. A symbol's meaning is often a meaning *for someone*.
`
    },
    {
      id: 'englitsy2-input',
      type: 'input-boxes' as const,
      content: `
**Name the Term** ✍️

Type one standard term for each description.
      `,
      exercise: {
        questions: [
          {
            question: `A symbol whose meaning is widely shared across cultures and texts, like light for knowledge`,
            answer: 'conventional',
            acceptableAnswers: ['conventional symbol', 'archetypal', 'archetypal symbol', 'universal', 'universal symbol', 'archetype']
          },
          {
            question: `A symbol whose meaning is built up inside one particular work, like Georgiana's mark`,
            answer: 'contextual',
            acceptableAnswers: ['contextual symbol', 'authorial', 'authorial symbol']
          },
          {
            question: `The comparison in "a crimson stain upon the snow," which describes the mark on a pale cheek without "like" or "as"`,
            answer: 'metaphor',
            acceptableAnswers: ['a metaphor', 'metaphors']
          }
        ],
        hint1: 'The meaning follows a convention most readers already know.',
        hint2: 'The meaning depends on the context of this one story.',
        hint3: 'A simile would use "like" or "as"; this figure does not.',
        explanation: 'Conventional symbols carry shared meanings, contextual symbols earn theirs inside one work, and "a crimson stain upon the snow" is a metaphor for the mark against Georgiana\'s pale skin.'
      }
    },
    {
      id: 'englitsy2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 📝
      `,
      exercise: {
        questions: [
          {
            question: `The narrator's statement that Aylmer was "selecting it as the symbol of his wife's liability to sin, sorrow, decay, and death" primarily serves to`,
            options: [
              `show that the mark's meaning is imposed by Aylmer's own imagination`,
              `confirm that the mark is a punishment for a sin Georgiana committed`,
              `suggest that every observer in the story reads the mark the same way`,
              `prove that the narrator shares Aylmer's horror at any imperfection`
            ],
            correctAnswer: 0,
            explanation: `"Selecting" makes the symbolism Aylmer's choice, which is why the story contrasts his reading with the admirers' charm. No sin of Georgiana's is ever named, other viewers disagree, and the ending's judgment falls on Aylmer's lack of "profounder wisdom."`
          },
          {
            question: `In context, the description of the mark as "the bond by which an angelic spirit kept itself in union with a mortal frame" most directly suggests that`,
            options: [
              `Georgiana's spirit was eager to escape a body it found imperfect`,
              `the flaw Aylmer hated was inseparable from Georgiana's being alive`,
              `Aylmer's science failed because his potion had been mixed wrongly`,
              `the mark was magic, as Georgiana's admirers had always believed`
            ],
            correctAnswer: 1,
            explanation: `The mark is the "bond" holding spirit and body together, so removing the imperfection removes life itself. Nothing suggests a faulty mixture, the admirers' fairy story is only one reading, and Georgiana loved her husband rather than longing to escape.`
          }
        ]
      }
    }
  ]
}
