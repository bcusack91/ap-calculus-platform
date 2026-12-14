export const actReadPacingPart3Data = {
  topicSlug: 'act-reading-pacing-strategy-act',
  sections: [
    {
      id: 'rps3-word',
      type: 'text' as const,
      content: `# Reading Strategy & Pacing

**Part 3 of 3 — Eliminate, Then Finish**

### One wrong word sinks a choice

A right answer is right in **every word**. A wrong answer is often nine-tenths right, with one word the passage does not support. Hunt for that word.

| Kind of word | Test these first |
|------|------|
| Extreme | all, every, never, only, proves, best |
| Amount | most, half, few, doubled, sharply |
| Order and cause | before, after, because, led to |
| Feeling | angry, delighted, ashamed |

### Worked example

> In a trial at four schools, students who were given ten minutes of quiet reading at the start of each day scored slightly higher on a spring reading test than students who were not. The gain was small, and it showed up in the younger grades only. The researchers, led by Dana Okoye, plan a larger trial next year.

Which statement is supported by the passage?

- Quiet reading sharply raised scores in the younger grades.
- Quiet reading raised reading scores in every grade tested.
- Quiet reading proved to be the best way to raise scores.
- Quiet reading slightly raised scores in the younger grades.

### Testing the words

Every choice starts the same way, so test the words that change.

- **"sharply"** fails: the gain was "small".
- **"every grade"** fails: "the younger grades only".
- **"proved"** and **"best"** fail: one small trial.
- **"slightly"** and **"younger grades"** both match. The last choice is correct.

All three wrong choices use **extreme wording**.

### The trap

Keeping a choice because its first half is right. Read every choice to its last word.`
    },
    {
      id: 'rps3-q1',
      type: 'quiz' as const,
      question: `The village of Aske has rung its church bell by hand every evening since 1702. Until last year, the ringers were all retired farmers. When two of them grew too frail to climb the tower, the village school asked for volunteers, and eleven students signed up. Four of them now ring on weekday evenings, and the older ringers still take the weekends.

Which statement is supported by the passage?`,
      options: [
        `Students have replaced the older ringers in the tower.`,
        `Eleven students now ring the bell on weekday evenings.`,
        `Students now ring the bell on some evenings of the week.`,
        `Students have rung the bell in Aske since the year 1702.`
      ],
      correctAnswer: 2,
      explanation: `Test one word in each choice. "Replaced" fails, because the older ringers "still take the weekends." "Eleven" fails: eleven signed up, but four ring. "Since 1702" fails, because the ringers were farmers until last year. Each of those is contradicted by a single word, which leaves "some evenings", matching weekday ringing by students.`
    },
    {
      id: 'rps3-q2',
      type: 'quiz' as const,
      question: `When the new concert hall opened, I expected to dislike it. From the street it looks like a stack of shipping crates. Inside, though, the sound is warm and clear even in the cheapest seats, and the wooden walls glow under the lights. I still wish the architects had given the outside half the care they gave the inside.

The author's opinion of the concert hall is best described as:`,
      options: [
        `wholly admiring of its look and its sound.`,
        `disappointed by the sound in cheap seats.`,
        `unchanged from what the author expected.`,
        `pleased by the inside but not the outside.`
      ],
      correctAnswer: 3,
      explanation: `"Wholly" fails on the shipping crates and on the closing wish about the outside (extreme wording). "Disappointed by the sound" is contradicted: the sound is "warm and clear even in the cheapest seats." "Unchanged" is contradicted by "though", which marks the turn from the dislike the author expected. What survives is praise for the inside and criticism of the outside.`
    },
    {
      id: 'rps3-time',
      type: 'text' as const,
      content: `### Stuck between two choices

Go back and **put your finger on the words** that support each one. One choice will have its support on the page. The other will need a small leap. If you still cannot decide, take the choice that **claims less**, mark the question, and move on. About a minute on one question is the limit.

### When the clock is short

With five minutes left and a passage unread, do not try to read all of it.

1. Answer the questions that name a place or carry a **searchable keyword**: a name, a number, a word in italics. Scan for the keyword and read that sentence and its neighbors.
2. Leave the whole-passage questions for last.
3. In the final minute, fill in every blank. A wrong answer costs nothing, and a blank can never score.

### Worked example

> The first lighthouse at Point Hale, a wooden tower built in 1851, burned within ten years. Its stone replacement was finished in 1867 and stood 90 feet tall. The keeper, Ansel Rowe, trimmed the lamp by hand each night until the light was wired for electricity in 1921. Rowe's daughter Edith kept the log for another thirty years.

According to the passage, the stone lighthouse was finished in:

- 1851
- 1861
- 1867
- 1921

### Scanning for it

The stem's keyword is "stone". Scan for it: "Its stone replacement was finished in 1867." One sentence answers the question, with no full read.

1851 belongs to the wooden tower, the first year a rushed eye meets. 1861 is roughly when that tower burned, and 1921 is the year of the wiring. All three are **true but not asked**.

### The trap

Taking the first number or name you see. Check that its sentence is about what the stem asks.`
    },
    {
      id: 'rps3-q3',
      type: 'quiz' as const,
      question: `Rosa had kept the shop's accounts for thirty years in green ledgers, one a year, lined up on a shelf behind the till. When her nephew installed a computer, she thanked him and learned to use it within a week. But each evening, after the screen went dark, she still opened that year's ledger and copied the day's figures in by hand.

It can reasonably be inferred that Rosa:`,
      options: [
        `is not ready to give up her paper records.`,
        `believes the computer will lose her records.`,
        `cannot understand how the computer works.`,
        `resents her nephew for changing the shop.`
      ],
      correctAnswer: 0,
      explanation: `Two choices tempt: she is not ready to give up paper, or she fears the computer will lose her records. Put a finger on the support. Copying figures by hand each evening shows she keeps the ledgers; no words say why, so the fear of lost records needs a leap (unsupported). Take the choice that claims less. The other two are contradicted: she learned the computer in a week and thanked her nephew.`
    },
    {
      id: 'rps3-q4',
      type: 'quiz' as const,
      question: `The Tolland Canal opened in 1826 and at first carried mostly coal. A second set of locks, added in 1840, let two boats pass at once and cut the trip to the coast from five days to three. Traffic peaked in 1855, when more than 4,000 boats used the canal. The railway arrived in 1861, and within twenty years the canal carried almost nothing.

According to the passage, after the second set of locks was added, the trip to the coast took:`,
      options: [
        `two days.`,
        `three days.`,
        `five days.`,
        `twenty days.`
      ],
      correctAnswer: 1,
      explanation: `Scan for "second set of locks" and read that whole sentence: the locks "cut the trip to the coast from five days to three." Five days is the time before the locks, the first number of days a rushed reader meets. Two is the number of boats that could pass at once, and twenty is the count of years in the last sentence; both are true but not asked.`
    },
    {
      id: 'rps3-recap',
      type: 'text' as const,
      content: `### The whole plan

- **10 minutes a passage.** Best passage type first.
- **Map** each paragraph's job. Do not memorize.
- **Located questions first.** Read a sentence before and after.
- **Go back** for every answer. Say it in your own words first.
- **EXCEPT:** label each choice yes or no.
- **One wrong word** removes a choice.
- **Short on time:** keyword questions first, and never leave a blank.`
    }
  ]
}
