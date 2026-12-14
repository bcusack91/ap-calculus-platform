export const englitNarrativeComplexityPart4Data = {
  topicSlug: 'englit-narrative-complexity',
  sections: [
    {
      id: 'englitna4-intro',
      type: 'text' as const,
      content: `
# 🧠 Narrative Complexity

**Part 4 of 7 — Multiple Narrators and Assembled Documents**

---

| Section |
|---------|
| 📖 Novels Told by Many Hands |
| The Moonstone: A Relay of Witnesses |
| Dracula: A Novel Built From Papers |
| The Sound and the Fury: Four Sections, One Missing Voice |
| Reading Across Accounts |

> 🔑 **Key Concept:** Some narratives have no single narrator. They pass the telling from witness to witness, or assemble letters, diaries and clippings into a file. Skills **3.C** (function of structure), **4.B** (perspective) and **4.C** (how a narrator's perspective shapes the account) apply to every contributor, and to the *arrangement* of the whole.
`
    },
    {
      id: 'englitna4-terms',
      type: 'text' as const,
      content: `
## 📖 Novels Told by Many Hands

| Term | Meaning | Example |
|---|---|---|
| **Multiple narrators** | Different characters narrate different sections | *The Moonstone*; *The Sound and the Fury* |
| **Epistolary novel** | A novel told through letters (Greek *epistolē*, letter) | Much of *Dracula*; Samuel Richardson's *Pamela* (1740) |
| **Documentary (assembled) narrative** | Diaries, letters, telegrams, newspaper cuttings and reports collected into one book | *Dracula* |
| **Compiler or editor figure** | A character who gathers and orders the documents | Franklin Blake in *The Moonstone*; Mina Harker in *Dracula* |
| **Range of knowledge** | What a contributor could actually have seen or heard | Each Moonstone narrator writes only what they witnessed |

**The key question.** With one narrator you ask "Can I trust this voice?" With many you also ask: *Who chose these voices, in this order, and who was left out?*
`
    },
    {
      id: 'englitna4-moonstone',
      type: 'text' as const,
      content: `
## The Moonstone: A Relay of Witnesses

In Part 2 you saw *The Moonstone*'s three layers of time. Its narrators are just as carefully arranged. Franklin Blake explains the plan to the house-steward Betteredge:

> "...the idea is that we should all write the story of the Moonstone in turn—as far as our own personal experience extends, and no farther."

### The Relay

| Section | Narrator | Voice |
|---|---|---|
| Prologue (1799) | A cousin of John Herncastle, in a family paper | Formal, insists on his "word of honour" |
| First Period (1848) | Gabriel Betteredge, house-steward | Chatty, loyal, consults *Robinson Crusoe* like a prophet |
| Second Period, narratives 1–8 | Miss Clack, Mr. Bruff the solicitor, Franklin Blake, the journal of Ezra Jennings, Blake again, Sergeant Cuff, a letter from Mr. Candy, Betteredge again | Each in a distinct style: pious, legal, personal, medical, professional |
| Epilogue | Further short accounts | Brings the Diamond's story full circle |
`
    },
    {
      id: 'englitna4-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Franklin Blake's rule that each witness write "as far as our own personal experience extends, and no farther" primarily ensures that`,
            options: [
              `Betteredge will narrate the entire novel from start to finish`,
              `the solution emerges only as the separate accounts add up`,
              `the narrators will agree with one another on every important point`,
              `readers learn the solution in the first chapter and watch the rest`
            ],
            correctAnswer: 1,
            explanation: `Limiting every account to what its writer witnessed means no one can tell the whole story, so the solution emerges only as the accounts accumulate. The narrators differ sharply in style and judgment, and Betteredge hands the pen on after the First Period.`
          }
        ]
      }
    },
    {
      id: 'englitna4-moonstone-2',
      type: 'text' as const,
      content: `
### Miss Clack: A Narrator Who Exposes Herself

Miss Clack, a poor relation of the family, agrees to write for pay:

> Pecuniary remuneration is offered to me—with the want of feeling peculiar to the rich... It cost me a hard struggle, before Christian humility conquered sinful pride, and self-denial accepted the cheque.

A paragraph later she accuses Blake, in advance, of planning to censor her: "He has purchased my time, but not even *his* wealth can purchase my conscience too." Blake answers in a footnote:

> Nothing will be added, altered or removed, in her manuscript, or in any of the other manuscripts which pass through my hands.
>
> — Wilkie Collins, *The Moonstone*, 1868

### A Worked Reading

| Detail | What it reveals |
|---|---|
| "Christian humility conquered sinful pride" | She dresses up taking the money as a spiritual victory, which is comic **verbal irony** at her own expense |
| Her charge that Blake might "suppress" unflattering passages | She expects others to behave as she would |
| Blake's footnote | The compiler promises an unedited record, so her vanity stays on the page for us to judge |

**What the structure does.** Because each witness tells only what they saw, the mystery stays unsolved until the right pieces are in place, and the reader becomes a juror weighing testimony. Because each voice is so distinct, the novel also becomes a portrait gallery: the way a person tells the truth says as much about them as the facts they report.
`
    },
    {
      id: 'englitna4-quiz1-2',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `Miss Clack's claim that "Christian humility conquered sinful pride" when she accepted payment is best described as`,
            options: [
              `an allusion that compares her to a figure in scripture`,
              `a prolepsis that predicts what happens to the Diamond`,
              `pious self-justification whose irony she misses`,
              `the compiler's comment on the honesty of the other narrators`
            ],
            correctAnswer: 2,
            explanation: `She presents taking money as a triumph of virtue, and the gap between her pious words and her motives is irony she cannot see. The line looks back at her own decision rather than ahead to events, and she, not Blake, wrote it.`
          }
        ]
      }
    },
    {
      id: 'englitna4-dracula',
      type: 'text' as const,
      content: `
## Dracula: A Novel Built From Papers

Bram Stoker's *Dracula* (1897) opens with an unsigned note:

> How these papers have been placed in sequence will be made manifest in the reading of them. All needless matters have been eliminated, so that a history almost at variance with the possibilities of later-day belief may stand forth as simple fact. There is throughout no statement of past things wherein memory may err, for all the records chosen are exactly contemporary, given from the standpoints and within the range of knowledge of those who made them.

The papers include Jonathan Harker's journal (marked "Kept in shorthand"), Dr. Seward's diary (recorded on a phonograph), letters, telegrams and newspaper cuttings. Within the story, Mina Harker types and orders them; Seward reports that the Harkers "are knitting together in chronological order every scrap of evidence they have."
`
    },
    {
      id: 'englitna4-dracula-2',
      type: 'text' as const,
      content: `
### Juxtaposition: The Cut From Chapter IV to Chapter V

Chapter IV ends with Harker trapped in the Count's castle, planning to climb down the wall:

> At least God's mercy is better than that of these monsters, and the precipice is steep and high. At its foot a man may sleep—as a man. Good-bye, all! Mina!

That entry is dated 30 June. Chapter V opens with a letter from Mina, dated 9 May, back in England:

> "Forgive my long delay in writing, but I have been simply overwhelmed with work... I am longing to be with you, and by the sea, where we can talk together freely and build our castles in the air."
>
> — Bram Stoker, *Dracula*, 1897

| Choice | Effect |
|---|---|
| Ending a chapter on Harker's cliffhanger | Suspense: we do not learn whether he survives |
| Moving back from June to May | The documents are grouped by storyline, not strictly by date |
| Mina's cheerful letter right after his despair | **Dramatic irony**: we know the danger her fiancé faces; she does not |
| "castles in the air" | A harmless idiom turned ominous by the real castle we have just left |

### The Contradiction in the Notes

The novel ends with a note signed by Jonathan Harker, written years later:

> We were struck with the fact, that in all the mass of material of which the record is composed, there is hardly one authentic document; nothing but a mass of typewriting...

The opening note promised records that are "exactly contemporary." The closing note admits that almost nothing is original. Stoker builds doubt into the frame: the evidence that was supposed to make an incredible story "stand forth as simple fact" turns out to be copies.
`
    },
    {
      id: 'englitna4-dropdown',
      type: 'dropdown-select' as const,
      content: `
**Match the Choice to Its Effect** 🔍
      `,
      exercise: {
        dropdowns: [
          {
            label: `Mina's carefree letter placed right after Harker's farewell on the castle wall creates ___`,
            options: ['dramatic irony', 'verbal irony', 'an open frame', 'a prolepsis']
          },
          {
            label: `Franklin Blake and Mina Harker, who gather and order the documents, are each a ___`,
            options: ['compiler figure', 'frame narrator', 'internal audience', 'foil character']
          },
          {
            label: `A novel told entirely or mainly through letters is called ___`,
            options: ['epistolary', 'picaresque', 'retrospective', 'allegorical']
          }
        ],
        correctAnswers: ['dramatic irony', 'compiler figure', 'epistolary'],
        hint1: 'The reader knows something a character does not.',
        hint2: 'Inside the story, this person collects and arranges the papers.',
        hint3: 'From the Greek word for a letter.',
        explanation: 'Readers know Harker\'s danger while Mina does not (dramatic irony); Blake and Mina collect and arrange the documents (compilers); and a novel in letters is epistolary.'
      }
    },
    {
      id: 'englitna4-faulkner',
      type: 'text' as const,
      content: `
## The Sound and the Fury: Four Sections, One Missing Voice

Faulkner's novel is divided into four sections, each headed by a date:

| Section heading | Narration | Focus |
|---|---|---|
| APRIL SEVENTH, 1928 | First person: Benjy | Sensations and memories without chronology |
| JUNE SECOND, 1910 | First person: Quentin, at Harvard | A brooding, allusive mind obsessed with time and with his sister |
| APRIL SIXTH, 1928 | First person: Jason | Bitter, sarcastic, money-minded |
| APRIL EIGHTH, 1928 | Third person | Centers largely on Dilsey, the family's Black servant, on Easter Sunday |

Notice two things.

1. **The order is not chronological.** The sections run 1928, 1910, 1928 (one day earlier), 1928 (one day later). Readers meet the story's events as fragments and assemble them over four tellings.
2. **One voice is missing.** All three brothers circle around their sister Caddy, yet Caddy never narrates a section. The novel's center is an absence, seen only through what others remember or resent.

Quentin's section shows why each voice matters. It opens with a watch his father gave him, and with the father's words:

> I give it to you not that you may remember time, but that you might forget it now and then for a moment and not spend all your breath trying to conquer it.
>
> — William Faulkner, *The Sound and the Fury*, 1929

A section obsessed with clocks, narrated by a character tormented by time, sits inside a novel that refuses to tell time in order.
`
    },
    {
      id: 'englitna4-reading',
      type: 'text' as const,
      content: `
## Reading Across Accounts

| Question | Why ask it | Example |
|---|---|---|
| **What could this narrator know?** | Each account has a range | Betteredge cannot report what happened in London |
| **What does this narrator want?** | Motive bends testimony | Miss Clack wants to look virtuous |
| **Where do accounts overlap or clash?** | Discrepancies are clues | Dracula's opening and closing notes |
| **Whose voice is missing?** | Absence can be the point | Caddy in *The Sound and the Fury* |
| **Who arranged the accounts, and in what order?** | The compiler shapes judgment | Blake's footnote; Mina's typewriter |
| **Who has the last word?** | Endings tilt interpretation | Harker's closing note in *Dracula* |

### Common Misconceptions

- **"More narrators means more truth."** More witnesses can mean more bias, and the arrangement may still steer you.
- **"The last narrator has the final answer."** The last word is a structural position, not a guarantee of accuracy.
- **"Documents are neutral."** Diaries and letters are written by people with fears, hopes and audiences.

> 🔑 **AP Connection:** A Section I passage may include two speakers or two documents. Questions like "The second account differs from the first chiefly in" reward you for comparing *perspective and motive*, not just facts.
`
    },
    {
      id: 'englitna4-quiz2',
      type: 'multiple-choice' as const,
      content: `
**Apply It** 🎯
      `,
      exercise: {
        questions: [
          {
            question: `The contrast between *Dracula*'s opening note ("exactly contemporary") and Harker's closing admission ("hardly one authentic document") most directly`,
            options: [
              `confirms that every journal in the novel was written by Mina`,
              `shows that the compiler deliberately falsified the Count's letters`,
              `unsettles the claim that the papers prove the story true`,
              `reveals that the events took place long after the papers were typed`
            ],
            correctAnswer: 2,
            explanation: `The opening note offers the papers as proof, but the ending admits they are mostly typed copies, so the novel's evidence becomes less solid than it claimed. Nothing says the copies were falsified, and the journals have several authors.`
          },
          {
            question: `Caddy's lack of a narrative section in *The Sound and the Fury* is most significant because it`,
            options: [
              `makes her a figure known only through her brothers' obsessions`,
              `proves that the brothers' accounts of her are entirely false and unfair`,
              `shows that she plays only a minor part in the family's story`,
              `allows the third-person section to explain her thoughts fully`
            ],
            correctAnswer: 0,
            explanation: `Every image of Caddy reaches us through Benjy's longing, Quentin's anguish or Jason's resentment, so her absence as a narrator is part of the design. Her brothers' views are partial, not necessarily false, and she is central rather than minor.`
          },
          {
            question: `Which question would best help a reader analyze a novel told by several narrators?`,
            options: [
              `Which narrator uses the longest sentences and the most difficult vocabulary words?`,
              `Which narrator appears first, since the first account is the most reliable?`,
              `How many pages does each narrator contribute to the finished book?`,
              `What does each narrator know and want, and how does the order shape judgment?`
            ],
            correctAnswer: 3,
            explanation: `Range of knowledge, motive and arrangement are the forces that shape a multi-narrator text. Sentence length and page counts matter only when linked to meaning, and the first account has no special claim to reliability.`
          }
        ]
      }
    }
  ]
}
