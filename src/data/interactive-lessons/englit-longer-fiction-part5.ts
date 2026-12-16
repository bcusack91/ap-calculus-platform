export const englitLongerFictionPart5Data = {
  topicSlug: 'englit-longer-fiction',
  sections: [
    {
      id: 'englitlo5-intro',
      type: 'text' as const,
      content: `
# 📚 Longer Fiction

**Part 5 of 7 — Symbol, Motif and Theme Across a Novel**

---

| Section |
|---------|
| 🔁 How Symbols Grow in a Long Work |
| The Stopped Clocks of Satis House |
| Gatsby's Green Light |
| From Topic to Theme Statement |
| Common Misconceptions |

> 🔑 **Key Concept:** Short Fiction II taught the difference between an image, a symbol and a motif in a story. A novel gives a symbol hundreds of pages to **gather meaning and to change**. Skill **5.C** asks you to explain the function of a symbol; in a novel that function usually depends on *when* the symbol returns and *who* is looking at it. Skill **3.F** reminds you that symbols often carry a novel's conflicting values.
`
    },
    {
      id: 'englitlo5-grow',
      type: 'text' as const,
      content: `
## 🔁 How Symbols Grow in a Long Work

| Term | In a novel | Quick test |
|---|---|---|
| **Image** | A sensory detail in one passage | Does it appeal to the senses here? |
| **Symbol** | A concrete thing that stands for more than itself and is marked by repetition, emphasis or placement | Does the novel keep drawing attention to it at key moments? |
| **Motif** | A recurring pattern (images, words, situations) that develops an idea | Can you list five or more appearances across the book? |
| **Theme** | A complex idea the work develops about its subject, stated as a full sentence | Could a thoughtful reader disagree with it or qualify it? |

### Three ways a novel develops a symbol

1. **Accumulation:** each return adds a new meaning on top of the old ones.
2. **Shift in perspective:** the symbol means one thing to a character and another to the reader (or to the character later).
3. **Reversal:** the symbol loses its power, or turns into its opposite, at a turning point.

Tracking a symbol means making a **timeline**: where it appears, who notices it, and what it seems to mean each time.
`
    },
    {
      id: 'englitlo5-grow-check-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Reading** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `In an imagined novel, a girl treasures a locket as proof of her mother's love, while readers, told earlier that the mother bought it to hide a betrayal, see it as a mark of deceit. This development of the symbol is best described as`,
            options: [
              `accumulation, since each return of the locket adds a new meaning on top of the old ones`,
              `a shift in perspective, since the locket means one thing to her and another to readers`,
              `reversal, since the locket loses its power and turns into its opposite at a turning point`,
              `an image only, since the locket is a sensory detail confined to one passage of the book`
            ],
            correctAnswer: 1,
            explanation: `The lesson defines shift in perspective as a symbol meaning one thing to a character and another to the reader, which is the gap here between love and deceit. Nothing shows the locket losing its power at a turning point, so reversal does not fit.`
          }
        ]
      }
    },
    {
      id: 'englitlo5-clocks',
      type: 'text' as const,
      content: `
## The Stopped Clocks of Satis House

When Pip first enters Miss Havisham's room in Chapter 8, he notices:

> ...her watch had stopped at twenty minutes to nine, and that a clock in the room had stopped at twenty minutes to nine.
> 
> — Charles Dickens, *Great Expectations*, 1861

Everything around her has decayed in place: a shoe "once white, now yellow," a bridal dress that looks "so like grave-clothes." The clocks return again and again.

| Chapter | Appearance | What it adds |
|---|---|---|
| 8 | Watch and clock both stopped at twenty minutes to nine | A mystery: time arrested at a single moment |
| 11 | A table set "as if a feast had been in preparation when the house and the clocks all stopped together"; the rotting bride-cake | The stopped moment was a wedding that never happened |
| 17 | Pip feels "as if the stopping of the clocks had stopped Time in that mysterious place, and, while I and everything else outside it grew older, it stood still" | The house becomes a place outside time, and it keeps Pip "ashamed of home" |
| 22 | Herbert explains that Miss Havisham received the letter breaking off her marriage "at the hour and minute... at which she afterwards stopped all the clocks" | The clocks are her act of will: grief turned into a monument |
| 29 | Pip imagines Miss Havisham means him to "set the clocks a-going and the cold hearths a-blazing... do all the shining deeds of the young Knight of romance, and marry the Princess" | Pip writes himself into a fairy tale in which he restarts time |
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
            question: `Pip's sense that "the stopping of the clocks had stopped Time in that mysterious place, and, while I and everything else outside it grew older, it stood still" primarily suggests that`,
            options: [
              `Satis House feels sealed off from the ordinary passage of time`,
              `Miss Havisham cannot afford to have her clocks repaired`,
              `Pip has lost track of how long he has been apprenticed`,
              `the house is a refuge where Pip can escape his shame`
            ],
            correctAnswer: 0,
            explanation: `Pip contrasts the frozen house with a world that keeps aging, so Satis House seems outside time. The clocks are stopped on purpose, not from poverty, Pip is not confused about time, and the same passage says the house keeps him "ashamed of home."`
          },
          {
            question: `Pip's fantasy in Chapter 29 that he will "set the clocks a-going" and "marry the Princess" is best described as`,
            options: [
              `an accurate prediction of how the novel will end`,
              `Pip casting himself as a fairy-tale hero in error`,
              `Miss Havisham's stated plan for Pip and Estella`,
              `a sign that Pip has begun to see Miss Havisham as an enemy`
            ],
            correctAnswer: 1,
            explanation: `Pip borrows the language of romance ("Knight," "Princess") to imagine a plan that exists only in his mind, and the novel soon shows that Miss Havisham is not his patron. She never states such a plan, and he does not yet see her as an enemy.`
          }
        ]
      }
    },
    {
      id: 'englitlo5-clocks-2',
      type: 'text' as const,
      content: `
### Reading the motif

- **For Miss Havisham**, the stopped clocks are refusal: she freezes the moment of betrayal and lives inside it.
- **For Pip**, they become a romance. He imagines himself as the knight who will restart the clocks and win Estella. That fantasy is wrong: Miss Havisham is not his patron, and she has been raising Estella to break hearts.
- **For the reader**, the motif warns that Pip is at risk of the same arrested life: a person who builds himself around one disappointed hope.

**Theme statement built from the motif:** *Great Expectations* suggests that a life organized around a single fixed dream, whether revenge on men or marriage to Estella, stops a person's growth as surely as Miss Havisham's clocks stopped time.
`
    },
    {
      id: 'englitlo5-green',
      type: 'text' as const,
      content: `
## Gatsby's Green Light

*The Great Gatsby* (1925) is narrated by Nick Carraway. A green light at the end of Daisy Buchanan's dock, across the bay from Gatsby's mansion, appears at three key points.

**Chapter 1.** Nick sees Gatsby alone on his lawn at night:

> ...he stretched out his arms toward the dark water in a curious way, and, far as I was from him, I could have sworn he was trembling. Involuntarily I glanced seaward—and distinguished nothing except a single green light, minute and far away, that might have been the end of a dock.
> 
> — F. Scott Fitzgerald, *The Great Gatsby*, 1925

**Chapter 5.** After Gatsby and Daisy meet again, he tells her, "You always have a green light that burns all night at the end of your dock." Nick reflects:

> Possibly it had occurred to him that the colossal significance of that light had now vanished forever. Compared to the great distance that had separated him from Daisy it had seemed very near to her, almost touching her. It had seemed as close as a star to the moon. Now it was again a green light on a dock. His count of enchanted objects had diminished by one.

**Chapter 9.** In the final paragraphs Nick returns to the light and widens it: "Gatsby believed in the green light," a future that "year by year recedes before us," and the novel closes: "So we beat on, boats against the current, borne back ceaselessly into the past."

| Appearance | What the light seems to mean | How the novel develops it |
|---|---|---|
| Ch. 1 | Something Gatsby reaches for, "minute and far away" | Desire defined by distance; the reader does not yet know what it is |
| Ch. 5 | Its "colossal significance" vanishes once Daisy is beside him | **Reversal:** the symbol has power only while the goal is out of reach |
| Ch. 9 | A future that "recedes" for everyone ("us," "we") | **Expansion:** Gatsby's private longing becomes a pattern of human (and perhaps American) hope |

Notice how the meaning depends on **perspective**. To Gatsby the light is "enchanted." To Nick, looking back, it is first a mystery, then "again a green light on a dock," then an emblem of a hope that "eluded us."
`
    },
    {
      id: 'englitlo5-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Topic or Theme Statement?** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `Time ___`,
            options: ['topic', 'theme statement', 'symbol', 'motif']
          },
          {
            label: `A dream can keep its power only as long as it stays out of reach. ___`,
            options: ['theme statement', 'topic', 'symbol', 'motif']
          },
          {
            label: `The repeated stopped clocks, decayed dress and rotting cake at Satis House form a ___`,
            options: ['motif', 'topic', 'theme statement', 'frame narrative']
          }
        ],
        correctAnswers: ['topic', 'theme statement', 'motif'],
        hint1: 'A single word or phrase names a subject, not a claim.',
        hint2: 'A full sentence that says something arguable about a subject.',
        hint3: 'A pattern of related details that recurs across the novel.',
        explanation: 'A single word is only a topic; a full, arguable sentence is a theme statement; and the recurring images of arrested decay at Satis House make up a motif.'
      }
    },
    {
      id: 'englitlo5-theme',
      type: 'text' as const,
      content: `
## From Topic to Theme Statement

A **topic** is a subject: love, time, class, ambition. A **theme statement** says something about the topic that the novel develops and a reader could argue with.

| Topic | Weak theme (cliché or moral) | Strong theme statement |
|---|---|---|
| Time | Time heals all wounds. | *Great Expectations* suggests that refusing to let time move, as Miss Havisham does, turns grief into a slow self-destruction that can spread to those nearby. |
| Desire | Money can't buy happiness. | *The Great Gatsby* suggests that desire gains its power from distance, so fulfillment can feel like loss. |
| Knowledge | Science is dangerous. | *Frankenstein* suggests that the danger of knowledge lies less in discovery than in the creator's refusal of responsibility for what he makes. |
| Self-knowledge | Don't judge a book by its cover. | *Pride and Prejudice* suggests that the hardest judgment to make accurately is a judgment of oneself. |

### Making a theme statement complex

Strong statements often include a **tension** or a **condition**: *suggests that X, even though Y* or *suggests that X, but only when Y*. That built-in complexity is a step toward the sophistication point on the essays.

## Common Misconceptions

- **Myth: a symbol has one fixed meaning.** The green light means different things at different points. Track it.
- **Myth: every repeated object is a symbol.** A symbol is marked by emphasis, placement or a character's attention, not just by appearing twice.
- **Myth: the theme is the moral.** Novels rarely preach. *Frankenstein* does not simply say that science is bad; it asks what a creator owes his creation.
- **Myth: a theme is one word.** Love is a topic. A theme says something about love.

> 🔑 **AP Connection:** On Section I, a symbol question usually asks what an object *most likely represents* or *suggests* in context. Choose the answer that fits *this* passage, not the meaning the symbol has elsewhere in the book. On Q3, tracing a symbol across beginning, middle and end gives you a ready line of reasoning.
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
            question: `In context, the sentence "Now it was again a green light on a dock" primarily serves to`,
            options: [
              `describe the weather that hides Daisy's house`,
              `mark the end of its enchantment for Gatsby`,
              `suggest that Gatsby has stopped loving Daisy`,
              `reveal that Daisy has moved away from her house`
            ],
            correctAnswer: 1,
            explanation: `Once Daisy stands beside Gatsby, the light that stood for her is only an object again, so his "count of enchanted objects" drops by one. The sentence is not about weather, Gatsby still loves Daisy, and she has not moved.`
          },
          {
            question: `Which of the following is the most defensible theme statement about *Frankenstein*?`,
            options: [
              `Science`,
              `Scientists should never try to create life in a laboratory.`,
              `Shelley suggests that abandonment by its maker is what makes a monster.`,
              `Frankenstein is about a scientist who makes a creature that kills people.`
            ],
            correctAnswer: 2,
            explanation: `The strongest choice makes an arguable claim about the work that the creature's "misery made me a fiend" supports. A single word is a topic, the ban on creating life is a moral the novel does not state, and the sentence about a scientist whose creature kills people is plot summary.`
          },
          {
            question: `The final sentence of *The Great Gatsby*, "So we beat on, boats against the current, borne back ceaselessly into the past," extends the green light's meaning chiefly by`,
            options: [
              `applying Gatsby's struggle to everyone`,
              `predicting Nick's return to the Midwest`,
              `revealing Gatsby's true family history`,
              `celebrating the courage of the sailors`
            ],
            correctAnswer: 0,
            explanation: `The shift to "we" turns Gatsby's private longing into a human condition of striving forward while being pulled back. It does not predict Nick's travels, reveal family history, or praise literal sailors.`
          }
        ]
      }
    }
  ]
}
