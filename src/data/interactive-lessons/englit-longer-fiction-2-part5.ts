export const englitLongerFiction2Part5Data = {
  topicSlug: 'englit-longer-fiction-2',
  sections: [
    {
      id: 'englitlo5-intro',
      type: 'text' as const,
      content: `
# 📖 Longer Fiction II

**Part 5 of 7 — Endings: Resolution, Irony and Open Questions**

---

| Section |
|---------|
| 🏁 Kinds of Endings |
| *Tess*: An Ending in Quotation Marks |
| *Middlemarch*: A Finale That Answers the Prelude |
| *Anna Karenina*: An Ending That Belongs to Someone Else |
| How an Ending Rereads a Novel |

> 🔑 **Key Concept:** The ending is the last structural choice a novelist makes, and it changes the meaning of everything before it. Skills **3.B** and **3.C** ask what a sequence and a structure **do**. For an ending, ask: what is resolved, what is left open, and what does the final arrangement suggest the whole work has been about?
`
    },
    {
      id: 'englitlo5-kinds',
      type: 'text' as const,
      content: `
## 🏁 Kinds of Endings

| Kind | What it does | Question to ask |
|---|---|---|
| **Closed (resolved)** | Settles the main conflicts: marriages, deaths, discoveries | What order is restored, and at what cost? |
| **Open** | Leaves a central question unanswered | Why might the writer refuse to answer? |
| **Ironic** | The outcome undercuts what characters (or readers) expected or valued | Whose expectations are overturned? |
| **Circular** | Returns to an image, place or idea from the opening | What has changed between the two appearances? |
| **Finale or epilogue** | Jumps forward to show what became of the characters | What does the long view add? |
| **Displaced** | Ends on a character or plot other than the one we expected | What does the shift of focus suggest? |

**Denouement** (French for "untying") names the final unknotting of a plot's complications. Many endings combine kinds: a closed plot can carry an ironic tone, and an epilogue can be circular.
`
    },
    {
      id: 'englitlo5-kinds-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `A novel opens with a boy watching ships leave a harbor and ends forty years later with the same man on the same pier. Which question from the lesson's table best fits this ending?`,
            options: [
              `Whose expectations are overturned by the way things turn out?`,
              `What has changed between the two appearances of the harbor?`,
              `Why might the writer refuse to answer the central question?`,
              `What does the long view of the characters' later lives add?`
            ],
            correctAnswer: 1,
            explanation: `Returning to the opening's image and place makes this a circular ending, and the table's question for that kind is what has changed between the two appearances. The long-view question belongs to a finale or epilogue, which jumps forward to show what became of characters.`
          }
        ]
      }
    },
    {
      id: 'englitlo5-tess',
      type: 'text' as const,
      content: `
## *Tess*: An Ending in Quotation Marks

At the end of Hardy's novel, Tess has been condemned to death for killing Alec d'Urberville. Angel Clare and Tess's younger sister, 'Liza-Lu, watch the prison from a hill above Wintoncester as the hour of execution strikes:

> Upon the cornice of the tower a tall staff was fixed. Their eyes were riveted on it. A few minutes after the hour had struck something moved slowly up the staff, and extended itself upon the breeze. It was a black flag.
>
> "Justice" was done, and the President of the Immortals, in Æschylean phrase, had ended his sport with Tess. And the d'Urberville knights and dames slept on in their tombs unknowing.
>
> — Thomas Hardy, *Tess of the d'Urbervilles*, Chapter 59 (1891)

| Detail | What it does |
|---|---|
| The death shown only as "a black flag" | The execution happens offstage, seen from a distance. Restraint makes it more terrible |
| "Justice" in quotation marks | The narrator refuses to endorse the word: the law has acted, but the novel does not call it just |
| "the President of the Immortals... had ended his sport" | An allusion to the Greek tragedian Aeschylus: the gods treat a human life as a game |
| "the d'Urberville knights and dames slept on... unknowing" | **Circular:** the novel began when a parson told Tess's father he descended from the d'Urbervilles. The noble name that set the story going did nothing to save her |

Hardy's "sport" echoes a famous line from *King Lear*, spoken by the blinded Gloucester: "As flies to wanton boys are we to the gods, / They kill us for their sport." Both works end by asking whether the universe cares about human suffering.

This is a **closed** ending (the plot is fully resolved) with an **ironic** tone. The final sentence of the chapter adds a quiet open note: Angel and 'Liza-Lu "arose, joined hands again, and went on." Life continues, but the novel does not say how.
`
    },
    {
      id: 'englitlo5-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The quotation marks around "Justice" in the final chapter of *Tess* primarily suggest that the narrator`,
            options: [
              `is quoting the exact words of the judge who sentenced Tess`,
              `doubts that the execution deserves that name`,
              `believes that Angel is the one responsible for Tess's death`,
              `wishes to correct an error in the court's official record`
            ],
            correctAnswer: 1,
            explanation: `The marks hold the word at arm's length: the law calls the execution justice, and the narrator will not. No judge is quoted, Angel is not blamed here, and the novel does not concern a clerical error.`
          },
          {
            question: `The final reference to the d'Urberville ancestors "slept on in their tombs unknowing" connects the ending to the novel's opening by`,
            options: [
              `showing that Tess's noble descent at last brings her honor`,
              `revealing that the ancestors have arranged Tess's punishment`,
              `recalling the lineage that began the plot and could not help her`,
              `suggesting that Angel will now claim the d'Urberville estates`
            ],
            correctAnswer: 2,
            explanation: `The novel began with the discovery of the family's ancient name, which led Tess to Alec; the sleeping ancestors now mark how useless that lineage was. It brings her no honor, the dead arrange nothing, and Angel claims no estate.`
          }
        ]
      }
    },
    {
      id: 'englitlo5-middlemarch',
      type: 'text' as const,
      content: `
## *Middlemarch*: A Finale That Answers the Prelude

*Middlemarch* opens with a **Prelude** about Saint Theresa of Avila, a woman whose "passionate, ideal nature demanded an epic life" and who found one in reforming a religious order. The Prelude worries about later women of the same nature born into a world that offers no such outlet: "Here and there is born a Saint Theresa, foundress of nothing."

The novel's heroine, Dorothea Brooke, is one of those later Theresas. She does not reform an order or found anything famous. In the **Finale**, Eliot follows the characters into later life and then gives this judgment of Dorothea:

> But the effect of her being on those around her was incalculably diffusive: for the growing good of the world is partly dependent on unhistoric acts; and that things are not so ill with you and me as they might have been, is half owing to the number who lived faithfully a hidden life, and rest in unvisited tombs.
>
> — George Eliot, *Middlemarch*, Finale (1871-72)

| Feature | Effect |
|---|---|
| **Circular structure** | Prelude and Finale frame the novel; the "foundress of nothing" becomes a source of "unhistoric acts" |
| "incalculably diffusive" | Her influence spreads like light or water, too widely to measure |
| "the growing good of the world" | Redefines heroism: not one great deed but many small ones |
| "you and me" | The narrator turns to the reader, including us among those who benefit |
| "unvisited tombs" | A quiet, final image: honor without fame |

The ending is both a **finale** (it reports what became of the characters) and an **argument**. Readers can debate its tone: is it consolation for a life narrowed by its time, or a sincere celebration of ordinary goodness? A strong essay can hold both readings at once.
`
    },
    {
      id: 'englitlo5-middlemarch-2',
      type: 'text' as const,
      content: `
## *Anna Karenina*: An Ending That Belongs to Someone Else

Anna dies at the end of Part 7. Part 8 continues for many chapters and closes with Levin, alone, reflecting on the faith he has found:

> "...but my life now, my whole life apart from anything that can happen to me, every minute of it is no more meaningless, as it was before, but it has the positive meaning of goodness, which I have the power to put into it."
>
> — Leo Tolstoy, *Anna Karenina*, Part 8 (trans. Constance Garnett, 1901)

This is a **displaced** ending. The title character's story is over; the novel's last word goes to the counterweight plot from Part 2 of this lesson. Levin admits that he will still lose his temper and still quarrel, yet his life now has "the positive meaning of goodness." Ending here sets a modest, inward hope against the despair of Anna's last scene. It does not cancel Anna's tragedy; it answers it.
`
    },
    {
      id: 'englitlo5-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Classify the Ending** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `*Middlemarch*'s Finale returns to the Saint Theresa idea of its Prelude. This makes the structure ___`,
            options: ['circular', 'displaced', 'open', 'in medias res']
          },
          {
            label: `*Anna Karenina* closes with Levin's reflections rather than with Anna. This is a ___ ending`,
            options: ['displaced', 'circular', 'surprise', 'frame']
          },
          {
            label: `"'Justice' was done" presents a resolved plot in a tone that undercuts the word. The tone is ___`,
            options: ['ironic', 'sentimental', 'neutral', 'comic']
          }
        ],
        correctAnswers: ['circular', 'displaced', 'ironic'],
        hint1: 'The ending returns to an idea from the opening.',
        hint2: 'The last word goes to a different plot.',
        hint3: 'The narrator does not mean the word at face value.',
        explanation: 'Eliot\'s Finale circles back to the Prelude; Tolstoy displaces his ending onto Levin; and Hardy\'s quotation marks make his resolved ending ironic.'
      }
    },
    {
      id: 'englitlo5-reread',
      type: 'text' as const,
      content: `
## How an Ending Rereads a Novel

An ending sends the reader back through the book. After you know how it ends:

| Earlier element | Before the ending | After the ending |
|---|---|---|
| Anna's "omen of evil" (Part 1) | A nervous woman's superstition | The first link in a chain the novel closes |
| Prince's death on the road (*Tess*, Chapter 4) | A rural accident | The first of many blows that fall on Tess, each one partly by chance |
| Dorothea's ardent wish to do great things (*Middlemarch*, early chapters) | A naive girl's dream | A real nature that her world gave only small channels |

### Common Misconceptions

- **"The ending tells you the moral."** An ending may complicate a theme instead of stating it, as Levin's hope complicates Anna's despair.
- **"An open ending means the writer didn't finish."** Openness is a choice that keeps a question alive for the reader.
- **"A happy ending is the same as a closed one."** Tess's ending is closed but not happy; many happy endings leave questions open.
- **"Only the last sentence matters."** The final chapter, the epilogue and their echoes of the opening all count.

> 🔑 **AP Connection:** Q3 prompts often ask how an element "contributes to an interpretation of the work as a whole." The ending is your strongest evidence for "the work as a whole," because it shows where the novel's lines of action finally arrive.
`
    },
    {
      id: 'englitlo5-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the *Middlemarch* Finale, the phrase "unhistoric acts" chiefly serves to`,
            options: [
              `criticize Dorothea for failing to achieve anything at all`,
              `honor small, unrecorded goodness as a force in the world`,
              `predict that Dorothea will one day become a famous reformer`,
              `contrast the town's history with the history of nations`
            ],
            correctAnswer: 1,
            explanation: `Eliot says the world's good depends "partly" on such acts, so the phrase honors quiet goodness. The passage praises rather than criticizes Dorothea, denies her fame rather than predicting it, and compares great and small deeds, not towns and nations.`
          },
          {
            question: `Tolstoy's decision to end *Anna Karenina* with Levin's reflections rather than Anna's death most likely suggests that`,
            options: [
              `Anna's tragedy matters less than the novel's farming chapters`,
              `Levin has solved every problem that troubled him in the novel`,
              `the novel sets an inward, modest hope against Anna's despair`,
              `Tolstoy left the book unfinished at the time of his death`
            ],
            correctAnswer: 2,
            explanation: `Levin's closing faith answers Anna's despair without erasing it. Her tragedy remains central, Levin admits his faults will continue, and the novel was completed and published in Tolstoy's lifetime.`
          },
          {
            question: `A student argues that because *Tess* ends with the heroine's execution, the novel shows that Tess deserved her fate. Which evidence most directly challenges this reading?`,
            options: [
              `Angel and 'Liza-Lu join hands and walk on`,
              `The execution is shown through a black flag`,
              `The narrator places "Justice" in quotation marks`,
              `The prison stands near the city of Wintoncester`
            ],
            correctAnswer: 2,
            explanation: `The quotation marks signal that the narrator does not accept the law's verdict as true justice, which directly contradicts the student's claim. The other details describe the scene's setting, staging or aftermath without judging the verdict.`
          }
        ]
      }
    }
  ]
}
