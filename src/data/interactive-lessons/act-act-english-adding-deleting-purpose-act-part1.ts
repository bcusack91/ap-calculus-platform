export const actEngAddDelPart1Data = {
  topicSlug: 'act-english-adding-deleting-purpose-act',
  sections: [
    {
      id: 'ead1-add',
      type: 'text' as const,
      content: `# Adding, Deleting & Writer's Purpose

**Part 1 of 3 — Should the Writer Add or Delete It?**

Many ACT English questions ask whether a sentence belongs. The choices give the type away: **two begin with Yes and two with No**, each with a reason.

### The two-step method

1. **Decide Yes or No first.** Say the paragraph's focus in a few words. A sentence belongs only if it supports **that** focus. True and interesting but about something else means No.
2. **Then test the reason.** Of the two choices left, one gives a reason that is **false about the sentence**. Check each reason against the page.

### Worked example

> Beekeepers in the city of Arden keep hives on office rooftops. The bees fly up to three miles to find flowers. Rooftop honey sells out within hours at the Saturday market.

The writer is considering adding this sentence at the end:

*Honey was used as a medicine in the ancient world.*

Should the writer make this addition?

- Yes, because it explains why the rooftop honey sells so quickly.
- Yes, because it tells where the bees find flowers.
- No, because it turns from Arden's rooftop hives to ancient history.
- No, because it repeats a point made earlier about the market.

**Step 1.** Focus: rooftop beekeeping in Arden today. Ancient medicine is a different subject, so No.

**Step 2.** Nothing about medicine was said earlier, so "repeats" is false. The answer is **No, because it turns from Arden's rooftop hives to ancient history.**

### The trap

A reason can sound sensible and still describe a sentence that is not there: this one never explains why the honey sells quickly.`
    },
    {
      id: 'ead1-q1',
      type: 'quiz' as const,
      question: `The Tolland Seed Library lets gardeners borrow seeds in spring and return seeds from their own harvest in fall. Because the returned seeds come from plants that did well locally, the collection grows better suited to the valley each year.

The writer is considering adding the following sentence:

One bean variety in the collection now ripens two weeks earlier than it did when it was donated.

Should the writer make this addition?`,
      options: [
        `Yes, because it gives a specific case of the collection adapting to the valley.`,
        `Yes, because it explains the steps gardeners follow to return seeds in the fall.`,
        `No, because it repeats the rules for borrowing seeds that were already stated.`,
        `No, because it shifts the paragraph's focus from seeds to the valley's weather.`
      ],
      correctAnswer: 0,
      explanation: `The paragraph claims that the collection becomes better suited to the valley, and a bean that now ripens earlier is a concrete case of that, so the sentence should be added. It says nothing about how seeds are returned, so that Yes reason is false. It repeats no borrowing rule, and it is about a seed variety, not about weather.`
    },
    {
      id: 'ead1-q2',
      type: 'quiz' as const,
      question: `Stone walls cross the hills of Dunmore County for hundreds of miles. Farmers built them in the 1800s from the rocks they cleared out of their fields, stacking the stones without mortar. Many of the walls still stand, though the farms they marked are now forest.

The writer is considering adding the following sentence:

Dunmore County is also home to a popular minor-league baseball team.

Should the writer make this addition?`,
      options: [
        `Yes, because it shows that the county offers more to see than its walls.`,
        `Yes, because it explains why the old farms have turned into forest.`,
        `No, because it contradicts the claim that many of the walls still stand.`,
        `No, because it has nothing to do with the paragraph's subject, the walls.`
      ],
      correctAnswer: 3,
      explanation: `Every sentence in the paragraph is about the stone walls: who built them, how, and what remains. A baseball team is a different subject, so the answer is No. Choosing Yes because the county has other attractions mistakes "true and interesting" for "relevant." The sentence does not contradict anything about the walls; it simply ignores them.`
    },
    {
      id: 'ead1-delete',
      type: 'text' as const,
      content: `### Deleting a sentence

A delete question brackets a sentence and asks: **"Should the sentence be kept or deleted?"** The test is the same: does it serve the paragraph's focus?

| Delete it when it... | Keep it when it... |
|------|------|
| leaves the focus (**off-topic**) | gives an example or evidence for the main point |
| says again what was already said (**redundant**) | explains something the next sentence depends on |

### The deletion test

Read the paragraph **without** the sentence. If nothing is missing, delete it. If the next sentence now mentions something never introduced, or a claim has lost its support, keep it.

### Worked example

> Marta Ilves repairs accordions in a shop behind her house. [Each instrument has hundreds of thin metal reeds, and a single bent one can spoil a note.] She spends most mornings testing reeds one at a time with a tuning meter.

Should the bracketed sentence be kept or deleted?

- Kept, because it explains why her work means testing reeds one by one.
- Kept, because it describes how Ilves learned her trade.
- Deleted, because it repeats information given in the first sentence.
- Deleted, because it shifts the focus to how accordions are sold.

**Step 1.** Without the sentence, "testing reeds one at a time" arrives with no idea what a reed is or why one matters. Kept.

**Step 2.** The sentence says nothing about how Ilves learned her trade. The answer is **Kept, because it explains why her work means testing reeds one by one.**

### The trap

Some stems ask "Should the sentence be **deleted**?" with Yes and No choices. There, **Yes means it goes**, the reverse of an add question.`
    },
    {
      id: 'ead1-q3',
      type: 'quiz' as const,
      question: `The Halvorsen Clock has stood in the town square since 1911. Every hour, a brass figure of a baker steps out and strikes a bell. [The clock is located in the square, where it has been for many years.] Visitors gather at noon to watch the baker strike twelve times.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
      options: [
        `Kept, because it tells the reader where the clock can be found.`,
        `Kept, because it explains why visitors gather in the square at noon.`,
        `Deleted, because it restates what the first sentence already said.`,
        `Deleted, because it introduces a topic unrelated to the clock.`
      ],
      correctAnswer: 2,
      explanation: `The first sentence already says the clock has stood in the square since 1911, so the bracketed sentence adds nothing new and should be deleted as redundant. Keeping it "because it tells where the clock is" overlooks that the reader has been told. It is about the clock, so it is not off-topic; the right reason for deleting it is repetition.`
    },
    {
      id: 'ead1-q4',
      type: 'quiz' as const,
      question: `Glassblower Ruth Adeyemi starts each piece by gathering molten glass on the end of a steel pipe. [The glass must stay above 1,000 degrees to remain soft enough to shape.] She returns the piece to the furnace every minute or so as she works.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
      options: [
        `Kept, because it describes the finished pieces that Adeyemi sells.`,
        `Kept, because it explains why she keeps reheating the piece.`,
        `Deleted, because it repeats a detail from the first sentence.`,
        `Deleted, because it interrupts the paragraph with an unrelated fact.`
      ],
      correctAnswer: 1,
      explanation: `Run the deletion test: without the sentence, the reader does not know why Adeyemi goes back to the furnace every minute. The sentence supplies the reason (the glass must stay hot to stay soft), so it is kept. It says nothing about finished pieces, the first sentence gives no temperature, and a fact that explains the next step is not unrelated.`
    }
  ]
}
