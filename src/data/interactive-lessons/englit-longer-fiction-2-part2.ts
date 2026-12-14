export const englitLongerFiction2Part2Data = {
  topicSlug: 'englit-longer-fiction-2',
  sections: [
    {
      id: 'englitlo2-intro',
      type: 'text' as const,
      content: `
# 📖 Longer Fiction II

**Part 2 of 7 — Subplots and the Multiplot Novel**

---

| Section |
|---------|
| 🕸️ What a Subplot Is For |
| *Anna Karenina*: Two Novels in One |
| *Middlemarch*: "This Particular Web" |
| Where Plots Meet |
| Writing About a Subplot |

> 🔑 **Key Concept:** Skill **3.C** asks you to explain the function of structure, and **1.C** the function of contrasting characters. In a long novel, a subplot is a structural choice that sets characters side by side across hundreds of pages. Your job is not to summarize the second story but to say what the novel argues by placing it beside the first.

In the Unit 3 lesson on longer fiction you met **parallel plots** in Austen and Dickens. This part goes further: the five jobs a subplot can do, and the great **multiplot** novels in which no single story is the "main" one.
`
    },
    {
      id: 'englitlo2-functions',
      type: 'text' as const,
      content: `
## 🕸️ What a Subplot Is For

A **subplot** is a secondary line of action with its own characters and conflict. A **multiplot novel** braids several lines of nearly equal weight. Either way, ask what the second line **does** to the first.

| Function | How it works | Example |
|---|---|---|
| **Mirror** | A second story repeats the first in a different key, so the theme appears twice | In *King Lear* (c. 1606), Gloucester, like Lear, trusts the wrong child and is cruelly betrayed; two fathers make the misjudgment look like a pattern, not an accident |
| **Contrast** | A second story takes the opposite path | In *Anna Karenina* (1878; trans. Constance Garnett, 1901), Levin's slow courtship and marriage stand against Anna's passion and ruin |
| **Catalyst** | Events in one line set off a crisis in another | In *Middlemarch* (1871-72), the banker Bulstrode's hidden past drags the doctor Lydgate into scandal |
| **Counterweight** | A quieter story balances a darker one, changing the novel's final mood | *Anna Karenina* ends with Levin, not Anna |
| **Commentary** | A minor line shows the cost of a choice the main characters only consider | The Oblonskys' unhappy marriage opens *Anna Karenina* and shows what a marriage that survives infidelity can look like |

### Three questions for any subplot

1. **What do the two lines share?** A situation, a choice, a temptation, a value.
2. **Where do they differ?** The difference is usually the argument.
3. **Where do they touch?** A meeting, a shared event, or a character who moves between them.
`
    },
    {
      id: 'englitlo2-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In *King Lear*, the Gloucester subplot, in which another father trusts the wrong child, chiefly functions as a`,
            options: [
              `comic relief that lightens the main plot`,
              `mirror that turns Lear's error into a pattern`,
              `flashback that explains Lear's early life`,
              `distraction that delays the main climax`
            ],
            correctAnswer: 1,
            explanation: `Gloucester's misjudgment repeats Lear's in a second family, so the error looks like part of a larger pattern. The subplot is anything but comic, it does not show Lear's past, and it intensifies rather than delays the tragedy.`
          }
        ]
      }
    },
    {
      id: 'englitlo2-anna',
      type: 'text' as const,
      content: `
## *Anna Karenina*: Two Novels in One

Tolstoy's novel opens with a famous generalization:

> Happy families are all alike; every unhappy family is unhappy in its own way.
>
> — Leo Tolstoy, *Anna Karenina*, Part 1, Chapter 1 (trans. Constance Garnett, 1901)

The sentence announces a book about families, and the novel then follows three of them.

| Line of action | Central figures | Course of the plot |
|---|---|---|
| **Anna's plot** | Anna, her husband Karenin, the officer Vronsky | Anna leaves a loveless marriage for a passionate love affair, loses her place in society and her son, and ends her life under a train |
| **Levin's plot** | Konstantin Levin, Kitty Shtcherbatsky | Kitty first refuses Levin, hoping for Vronsky; after Vronsky abandons her, they meet again and marry; Levin struggles with farm work, faith and the meaning of life |
| **The Oblonskys** | Stiva (Anna's brother), Dolly (Kitty's sister) | Stiva's affair opens the book; the marriage limps on, unhappy and unbroken |

Anna and Levin meet only once, late in the novel. Yet the book is built so that each plot comments on the other.

| Anna | Levin |
|---|---|
| City, society, drawing rooms, railway stations | Country estate, fields, mowing with peasants |
| Love pursued against marriage | Love that leads into marriage and work |
| A search for happiness in passion | A search for meaning that passion cannot supply |
| Ends in despair and death | Ends in a modest, hard-won faith |

The contrast is not simply "bad Anna, good Levin." Levin is irritable, jealous and often lost; Anna is generous, brave and trapped by a society that forgives men like her brother. The subplot sharpens questions rather than answering them: **what does a life need in order to mean something?**
`
    },
    {
      id: 'englitlo2-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Tolstoy's choice to end *Anna Karenina* with Levin rather than with Anna most likely serves to`,
            options: [
              `suggest that Anna's story was unimportant to the novel's design`,
              `show that Levin has forgotten the events of the main plot entirely`,
              `prove that country life always leads to happiness and good health`,
              `set a search for meaning against despair as a counterweight`
            ],
            correctAnswer: 3,
            explanation: `After Anna's death, Levin's hard-won sense of purpose balances her despair, so the ending sets the two searches side by side. Anna's story remains central, Levin's plot does not erase it, and the novel shows Levin's country life as troubled, not simply happy.`
          }
        ]
      }
    },
    {
      id: 'englitlo2-middlemarch',
      type: 'text' as const,
      content: `
## *Middlemarch*: "This Particular Web"

George Eliot's *Middlemarch* follows a whole provincial town. Its narrator explains the method directly:

> I at least have so much to do in unraveling certain human lots, and seeing how they were woven and interwoven, that all the light I can command must be concentrated on this particular web, and not dispersed over that tempting range of relevancies called the universe.
>
> — George Eliot, *Middlemarch*, Chapter 15 (1871-72)

The **web** is the novel's model of structure: no thread moves without tugging the others.

| Thread | Central figures | The question it asks |
|---|---|---|
| Dorothea's marriage | Dorothea Brooke, the scholar Casaubon, his cousin Will Ladislaw | Can an ardent idealist find a worthy life? |
| Lydgate's career | The young doctor Lydgate, his wife Rosamond Vincy | Can a reformer survive the pull of money and marriage? |
| Fred and Mary | Fred Vincy, Mary Garth | Can a careless young man earn a steady love? |
| Bulstrode's secret | The banker Bulstrode and a man from his past, Raffles | Can respectability bury an old wrong? |
`
    },
    {
      id: 'englitlo2-middlemarch-2',
      type: 'text' as const,
      content: `
### The narrator predicts the crossing

Early on, Lydgate and Dorothea barely notice each other. The narrator comments:

> But any one watching keenly the stealthy convergence of human lots, sees a slow preparation of effects from one life on another, which tells like a calculated irony on the indifference or the frozen stare with which we look at our unintroduced neighbor. Destiny stands by sarcastic with our dramatis personae folded in her hand.
>
> — *Middlemarch*, Chapter 11

| Phrase | What it teaches about multiplot structure |
|---|---|
| "stealthy convergence of human lots" | Separate stories are moving toward each other before the characters know it |
| "a slow preparation of effects from one life on another" | Causes in one plot will have effects in another |
| "a calculated irony" | The reader, seeing the web, knows more than the characters do |
| "dramatis personae folded in her hand" | A theater image: Destiny holds the cast list, as the novelist does |

The prediction comes true. Bulstrode's buried past returns with Raffles; Raffles dies under Lydgate's care; and the scandal stains Lydgate, whose debts had made him take Bulstrode's money. Dorothea, from a different thread, is the one who stands by him.
`
    },
    {
      id: 'englitlo2-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Name the Function** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `Bulstrode's hidden past drags Lydgate into scandal. Here one plot acts as a ___ for another`,
            options: ['catalyst', 'mirror', 'counterweight', 'frame']
          },
          {
            label: `Gloucester's betrayal by his son repeats Lear's betrayal by his daughters. The subplot is a ___`,
            options: ['mirror', 'catalyst', 'flashback', 'frame']
          },
          {
            label: `Levin's modest hope at the end of *Anna Karenina* balances Anna's despair. His plot serves as a ___`,
            options: ['counterweight', 'catalyst', 'mirror', 'flashback']
          }
        ],
        correctAnswers: ['catalyst', 'mirror', 'counterweight'],
        hint1: 'One line sets off a crisis in another.',
        hint2: 'The same situation repeated in a second family.',
        hint3: 'A different mood that balances the darker story.',
        explanation: 'Bulstrode\'s secret sets off Lydgate\'s crisis (catalyst); Gloucester repeats Lear\'s error (mirror); and Levin\'s ending balances Anna\'s (counterweight).'
      }
    },
    {
      id: 'englitlo2-writing',
      type: 'text' as const,
      content: `
## Where Plots Meet

Convergence points are the best evidence for an argument about structure. Look for:

| Kind of meeting | What to ask | Example |
|---|---|---|
| A **shared event** | How do characters from two plots react to the same thing? | Lydgate's scandal: the town condemns him; Dorothea defends him |
| A **go-between** character | Who carries news, money or influence from one plot to another? | Stiva Oblonsky moves between Anna's world and Levin's |
| A **single meeting** | Why do the plots touch only here? | Levin's one visit to Anna: the man of the fields meets the woman of the drawing rooms, and is moved by her |
| A **shared object or place** | What links the lines physically? | The railway runs through Anna's plot from first meeting to last act |

## Writing About a Subplot

| Weak | Strong |
|---|---|
| "*Anna Karenina* also has a subplot about Levin." | "By setting Levin's search for meaning beside Anna's search for love, Tolstoy asks whether passion can do the work that faith and labor do, and the novel's final pages answer through Levin, not Anna." |
| "*Middlemarch* has many characters." | "Eliot's web of plots makes private choices public: Lydgate's debts, a banker's secret and Dorothea's loyalty collide in one scandal, showing that no life in Middlemarch is lived alone." |

### Common Misconceptions

- **"The subplot is less important."** In a multiplot novel, the second line often carries the ending or the theme.
- **"A subplot must involve different characters."** Many subplots share characters; what makes them separate is a separate conflict.
- **"Parallel means identical."** Parallel plots matter most where they **differ**.

> 🔑 **AP Connection:** A Q3 prompt about a "secondary character" or a "subplot" invites this kind of essay. Choose a novel whose second line truly changes the meaning of the first, and build your argument on the points where they meet.
`
    },
    {
      id: 'englitlo2-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In the *Middlemarch* passage about "the stealthy convergence of human lots," the narrator chiefly suggests that`,
            options: [
              `the town's residents secretly plot against one another`,
              `lives that seem unrelated are already shaping each other`,
              `destiny punishes characters who ignore their neighbors`,
              `the novel will soon shift to a single main character`
            ],
            correctAnswer: 1,
            explanation: `The "slow preparation of effects from one life on another" means separate stories are already linked, though the characters cannot see it. "Stealthy" describes the convergence, not a conspiracy; Destiny is "sarcastic," not punishing; and the novel keeps several lines going.`
          },
          {
            question: `The image of "this particular web" best describes *Middlemarch*'s structure because the novel`,
            options: [
              `links its plots so a choice in one pulls on the rest`,
              `traps its heroine in a marriage she is unable to leave`,
              `tells its story through a series of letters and diaries`,
              `follows a single family over several generations`
            ],
            correctAnswer: 0,
            explanation: `A web is a set of connected threads, and Eliot's plots are "woven and interwoven," so a choice in one affects the others. Dorothea's marriage is one thread, not the structure; the novel is not epistolary; and it follows a town, not one family across generations.`
          },
          {
            question: `A student writes, "The Levin chapters are a break from the real story of Anna." The best response is that`,
            options: [
              `Levin's chapters are there mainly to add realistic farm details`,
              `the student is right, and essays should ignore the Levin plot`,
              `the Levin plot is the true main plot and Anna's is the subplot`,
              `the two plots are built to comment on each other's questions`
            ],
            correctAnswer: 3,
            explanation: `Tolstoy sets the two lines in contrast so that each sharpens the other's question about love, marriage and meaning. Farm detail is not their main purpose, ignoring Levin misses the design, and the novel does not simply demote Anna.`
          }
        ]
      }
    }
  ]
}
