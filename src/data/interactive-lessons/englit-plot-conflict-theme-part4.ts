export const englitPlotConflictThemePart4Data = {
  topicSlug: 'englit-plot-conflict-theme',
  sections: [
    {
      id: 'englitpl4-intro',
      type: 'text' as const,
      content: `
# ⚔️ Plot, Conflict, and Theme

**Part 4 of 7 — From Conflict to Theme: What Resolution Says**

---

| Section |
|---------|
| 📖 The Outcome as an Argument |
| Worked Example: The Last Page of "The Diamond Necklace" |
| From Resolution to Theme in Four Steps |
| Testing a Theme Against the Whole Story |

> 🔑 **Key Concept:** Skill **3.F** asks you to explain the function of conflict, and skill **7.B** asks for a thesis that presents a defensible interpretation. The bridge between the two is the **resolution**: the way a story settles (or refuses to settle) its conflict tells you what it values. Longer Fiction II sorted novel endings into closed, open and ironic. This part asks a different question: **what does an outcome argue?**
`
    },
    {
      id: 'englitpl4-outcome',
      type: 'text' as const,
      content: `
## 📖 The Outcome as an Argument

A story's ending distributes rewards and losses, and that distribution amounts to a claim about the world. Four questions bring the claim to the surface:

| Question | What to look for | Why it points to theme |
|---|---|---|
| **Who wins?** | Who gets what they wanted, and who gets something they did not expect | Shows which values the story allows to succeed |
| **At what cost?** | What is spent: money, years, health, relationships, illusions | A victory that costs everything is a different argument from a cheap one |
| **What changes?** | A character's situation, behavior or understanding | Change (or its absence) shows what the conflict was really about |
| **What is recast?** | Earlier events that look different in the light of the ending | The ending can rewrite the meaning of the whole chain |

### Ironic Reversal

An **ironic reversal** is a turn in which an outcome proves to be the opposite of what the characters intended or expected, often because of their own efforts. The irony is thematic, not decorative. When effort produces its opposite, the story is commenting on the effort: on its motive, its blindness or its cost.
`
    },
    {
      id: 'englitpl4-outcome-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In a story, a man spends years building a high wall to protect his garden from a neighbor, and the wall's shade kills the garden. Which reading treats this ironic reversal as thematic?`,
            options: [
              `The ending is a clever twist meant chiefly to surprise the reader.`,
              `His fear of the neighbor destroyed the very thing he meant to save.`,
              `The story shows that a garden needs sunlight in order to grow well.`,
              `The story argues that a neighbor can never be trusted near a garden.`
            ],
            correctAnswer: 1,
            explanation: `The lesson says an ironic reversal comments on the effort itself, its motive or blindness, so the reading that blames the man's fear treats the outcome as a claim. Calling it a surprise twist is the decorative reading the lesson rejects.`
          }
        ]
      }
    },
    {
      id: 'englitpl4-ending',
      type: 'text' as const,
      content: `
## Worked Example: The Last Page of "The Diamond Necklace"

Part 2 traced the chain that leads the Loisels to replace the lost necklace for 36,000 francs. Ten years later the debt is paid. This is what the decade has made of Mathilde:

> Madame Loisel looked old now. She had become the woman of impoverished households—strong and hard and rough. With frowsy hair, skirts askew and red hands, she talked loud while washing the floor with great swishes of water.

On a Sunday walk she meets Madame Forestier, "still young, still beautiful, still charming," and tells her everything:

> "You say that you bought a necklace of diamonds to replace mine?"
>
> "Yes. You never noticed it, then! They were very similar."
>
> And she smiled with a joy that was at once proud and ingenuous.
>
> Madame Forestier, deeply moved, took her hands.
>
> "Oh, my poor Mathilde! Why, my necklace was paste! It was worth at most only five hundred francs!"
>
> — Guy de Maupassant, "The Diamond Necklace," 1884 (English translation by Albert M. C. McMaster, A. E. Henderson, Mme. Quesada and others, c. 1909)

### The Four Questions Applied

| Question | Answer from the text |
|---|---|
| **Who wins?** | Madame Forestier, without knowing it: she now owns a real diamond necklace and is "still young, still beautiful" |
| **At what cost?** | 36,000 francs for a necklace "worth at most only five hundred francs"; Loisel's inheritance of 18,000 francs; ten years; Mathilde's youth and looks |
| **What changes?** | Mathilde bore her part "with sudden heroism" and became "strong and hard and rough"; she can now smile with a pride she earned |
| **What is recast?** | Every sacrifice after the loss now looks unnecessary, and the borrowed glory of the ball looks like what it was: paste |

### Why the Timing of the Last Line Matters

The revelation comes at the one moment Mathilde has allowed herself to feel proud. The story does not show her reaction or tell us whether the necklace will be returned. It stops, leaving the reader to decide what the ten years were: a waste, or the only real thing in her life.
`
    },
    {
      id: 'englitpl4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Mathilde's smile "with a joy that was at once proud and ingenuous," just before the final line, primarily serves to`,
            options: [
              `show that she had guessed for years that the necklace was false`,
              `raise her to a moment of earned pride just before the revelation brings her down`,
              `reveal that she still values beauty and admiration above everything else`,
              `hint that Madame Forestier will now repay the whole debt with interest`
            ],
            correctAnswer: 1,
            explanation: `Her pride comes from having paid the debt, so the last line strikes at the moment she feels her sacrifice was worth something. She clearly did not know the truth, her pride is in her endurance rather than her looks, and the story says nothing about repayment.`
          },
          {
            question: `The description of Mathilde as "strong and hard and rough," with "red hands," suggests that ten years of labor have`,
            options: [
              `made her the kind of woman she once thought herself above`,
              `left her character exactly as it was at the opening`,
              `turned her against the husband she blames for her ruin`,
              `restored the beauty she had displayed at the Ministry ball`
            ],
            correctAnswer: 0,
            explanation: `At the start the sight of "the little Breton peasant who did her humble housework" stirred her "despairing regrets"; now she does that work herself, as "the woman of impoverished households." She has changed, nothing shows her blaming Loisel, and her looks have faded rather than returned.`
          },
          {
            question: `Which of the following best describes the irony of the outcome?`,
            options: [
              `Mathilde finally becomes rich but no longer wants the luxuries she once craved.`,
              `Madame Forestier loses her own necklace just as Mathilde once lost the borrowed one.`,
              `A decade was spent to protect an appearance, and the thing replaced was only an appearance.`,
              `Loisel, who never wanted the necklace, is the only person who profits from its loss.`
            ],
            correctAnswer: 2,
            explanation: `The Loisels sacrifice ten years to avoid looking dishonest, and the necklace itself was paste, so effort spent on appearances was spent on an imitation. Mathilde never becomes rich, Madame Forestier loses nothing, and Loisel loses his inheritance.`
          }
        ]
      }
    },
    {
      id: 'englitpl4-method',
      type: 'text' as const,
      content: `
## From Resolution to Theme in Four Steps

The Longer Fiction lesson showed how to turn a topic into a theme statement. Here is a way to reach the theme statement **through the plot**.

| Step | Do this | "The Diamond Necklace" |
|---|---|---|
| 1. State the conflict as a clash of values | Name what each side of the conflict cares about | Mathilde's longing to appear rich against the plain life of a clerk's household; later, the wish to appear honest against the cost of honesty |
| 2. Record the outcome and its cost | Answer the four questions | The appearance is kept; the cost is ten years and everything they owned |
| 3. Ask what the ending recasts | Reread the chain in light of the last line | The fear of looking poor made them poor in fact, and the object they feared to disgrace was itself false |
| 4. Write the theme as a claim with a condition | *The story suggests that X, even though / only when Y* | See below |

**A theme statement built this way:** *Maupassant's story suggests that the fear of seeming poor or dishonest can cost more than poverty itself, even though the hardship it brings also reveals a strength that luxury would never have tested.*

The first half comes from the reversal (what the effort cost). The second half comes from the change in Mathilde ("sudden heroism"). A theme that uses both the outcome and the change is harder to knock down than one that uses only the twist.
`
    },
    {
      id: 'englitpl4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Test the Theme** 🧪

Judge each proposed theme against the whole outcome of "The Diamond Necklace."
      `,
      exercise: {
        dropdowns: [
          {
            label: `Proposed theme: vanity is punished, since Mathilde wanted to shine and paid for it. This reading ___`,
            options: ['ignores part of the outcome', 'fits the whole outcome', 'is a summary, not a theme', 'is contradicted by the plot']
          },
          {
            label: `Proposed theme: honesty is rewarded in the end, however long it takes. This reading ___`,
            options: ['is contradicted by the plot', 'fits the whole outcome', 'ignores part of the outcome', 'is a summary, not a theme']
          },
          {
            label: `Proposed theme: the fear of seeming poor or dishonest can cost more than poverty itself. This reading ___`,
            options: ['fits the whole outcome', 'is a summary, not a theme', 'is contradicted by the plot', 'ignores part of the outcome']
          }
        ],
        correctAnswers: ['ignores part of the outcome', 'is contradicted by the plot', 'fits the whole outcome'],
        hint1: 'Loisel was never vain. What happens to him?',
        hint2: 'Does the last line reward the Loisels for paying the debt?',
        hint3: 'Which reading explains both the borrowing and the cover-up?',
        explanation: 'The vanity reading cannot account for Loisel, who suffers as much as his wife; the honesty reading is overturned by the last line, which rewards nothing; the fear-of-appearances reading explains both the borrowing and the secret replacement.'
      }
    },
    {
      id: 'englitpl4-testing',
      type: 'text' as const,
      content: `
## Testing a Theme Against the Whole Story

A theme drawn from the ending must survive contact with the rest of the plot. Check it against every major character and every turning point.

| Evidence | What it does to the vanity reading |
|---|---|
| Loisel gives up the 400 francs he had saved "to buy a gun" | Shows a generous man, not a vain one, sharing the loss |
| Loisel, not Mathilde, proposes the lie: "She wrote at his dictation." | Makes the concealment a shared choice |
| The fear behind the lie: "Would she not have taken Madame Loisel for a thief?" | Shows the motive is fear of disgrace, not love of display |
| Loisel "compromised all the rest of his life" and copied "manuscript for five sous a page" | He pays as heavily as she does |
| Madame Forestier's only comment on the late return: "You should have returned it sooner; I might have needed it." | The rich friend is chilly, not wise; the story does not set her up as a model |

**The result:** a simple moral about one woman's vanity fits the opening but not the middle or the end. A theme about the **fear of appearances**, shared by husband and wife and costly to both, fits all of it.

> 🔑 **AP Connection:** In a Q2 or Q3 essay, the ending is your strongest evidence for theme, but only if you explain what it **recasts**. A sentence such as *the twist shows that the necklace was fake* is plot summary. A sentence such as *the last line turns ten years of sacrifice into the price of an imitation* is commentary.
`
    },
    {
      id: 'englitpl4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Apply It** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A student argues that the story's theme is that vanity is punished. Which detail most weakens this reading?`,
            options: [
              `The minister himself notices Mathilde at the ball.`,
              `Madame Forestier lends the necklace without hesitation.`,
              `Loisel is never vain, yet he loses his savings and his evenings too.`,
              `The night cab that takes the couple home from the ball is old and shabby.`
            ],
            correctAnswer: 2,
            explanation: `If the punishment were for vanity, the man who wanted only a hunting gun and his soup would not share it equally. The other details are accurate but do not bear on whether the outcome punishes vanity.`
          },
          {
            question: `That Loisel dictates the letter about the broken clasp complicates the story's view of blame chiefly by`,
            options: [
              `proving that Loisel suspected all along that the necklace was paste`,
              `making the cover-up a choice the couple share`,
              `showing that Madame Forestier was deceived by Mathilde alone`,
              `suggesting that the couple secretly planned to keep the necklace`
            ],
            correctAnswer: 1,
            explanation: `"She wrote at his dictation" makes the concealment a joint decision, so blame cannot rest on Mathilde's character alone. Nothing suggests Loisel suspected paste or that the couple meant to keep the jewels, and the letter shows both of them deceiving Madame Forestier.`
          },
          {
            question: `Which theme statement best accounts for the whole outcome of "The Diamond Necklace"?`,
            options: [
              `People who dream of wealth will in the end be punished for wanting more than they have.`,
              `Friends should always be honest with one another about property that is lost or damaged.`,
              `Luck alone decides human lives, so effort and character make no difference to what happens.`,
              `The fear of seeming poor or dishonest can cost far more than the poverty it tries to hide.`
            ],
            correctAnswer: 3,
            explanation: `The fear-of-appearances statement explains both the borrowing and the secret replacement, and the reversal shows the cost. The dream-of-wealth and honesty statements are morals that ignore Loisel and the last line, and the luck statement ignores that a chosen cover-up, not the accident, caused the ten years of labor.`
          }
        ]
      }
    }
  ]
}
