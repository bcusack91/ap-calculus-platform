export const actSciPacingPart3Data = {
  topicSlug: 'act-science-pacing-strategy-act',
  sections: [
    {
      id: 'sps3-pace',
      type: 'text' as const,
      content: `# Science Strategy & Pacing

**Part 3 of 3 — Pace, Eliminate, Guess**

### A minute a question

Count the questions in a set: that number is your budget in minutes for the passage.

- Check the clock when you finish a passage, not after every question.
- Inside a set, answer the quick lookups first and come back to the slow question.
- Over budget? Choose your best answer, mark the question and move on. An easy question later is worth the same point.

### Test one piece at a time

Many choices join two claims: "the time fell, and it was shorter in stirred water". Do not check four whole sentences. Test **one half**, cross out every choice that fails it, then test the other half on what is left. A choice that lists an order works the same way: find the first item, cross out, then find the last.

### Worked example

Time for a sugar cube to dissolve:

| Water temperature (°C) | Still water (s) | Stirred water (s) |
|---|---|---|
| 20 | 180 | 70 |
| 40 | 110 | 45 |
| 60 | 60 | 25 |

Which statement is supported by the table?

- As temperature rose, the time rose, and it was shorter in still water.
- As temperature rose, the time rose, and it was shorter in stirred water.
- As temperature rose, the time fell, and it was shorter in still water.
- As temperature rose, the time fell, and it was shorter in stirred water.

**Half one:** read down either column: 180, 110, 60. The time fell. The first two choices are out.

**Half two:** read across one row: 70 is less than 180. Stirred water was faster, so the last choice is correct.

### The trap

Accepting a choice because its first half is true. Both halves must hold, and the wrong choices are built to be half right.`
    },
    {
      id: 'sps3-q1',
      type: 'quiz' as const,
      question: `Two tomato varieties were grown with different amounts of fertilizer.

| Fertilizer per plant (g) | Variety A yield (kg) | Variety B yield (kg) |
|---|---|---|
| 0 | 2.0 | 2.6 |
| 10 | 3.1 | 3.5 |
| 20 | 4.0 | 4.6 |
| 30 | 4.4 | 5.2 |

Which statement is supported by the table?`,
      options: [
        `As fertilizer increased, yield rose for both varieties, and Variety A yielded more.`,
        `As fertilizer increased, yield rose for both varieties, and Variety B yielded more.`,
        `As fertilizer increased, yield fell for both varieties, and Variety A yielded more.`,
        `As fertilizer increased, yield fell for both varieties, and Variety B yielded more.`
      ],
      correctAnswer: 1,
      explanation: `Test the first half: both yield columns climb going down the table, so the two "yield fell" choices are out. Test the second half on one row: at 0 g, Variety B gave 2.6 kg against 2.0 kg for Variety A, and B is ahead in every other row too. The choice that names Variety A has a true first half and a false second half.`
    },
    {
      id: 'sps3-q2',
      type: 'quiz' as const,
      question: `A student measured two properties of four liquids.

| Liquid | Density (g/mL) | Boiling point (°C) |
|---|---|---|
| P | 0.79 | 78 |
| Q | 1.00 | 100 |
| R | 0.66 | 69 |
| S | 0.87 | 111 |

Which list orders the liquids from lowest boiling point to highest boiling point?`,
      options: [`R, P, Q, S`, `R, P, S, Q`, `P, R, Q, S`, `S, Q, P, R`],
      correctAnswer: 0,
      explanation: `Test one piece at a time. The lowest boiling point is 69°C, Liquid R, so any list that does not start with R is out. The highest is 111°C, Liquid S, so the list must end with S: R, P, Q, S. The list R, P, S, Q is the order by density, the wrong column, and S, Q, P, R runs from highest to lowest.`
    },
    {
      id: 'sps3-guess',
      type: 'text' as const,
      content: `### Cut choices before you calculate

Two or three choices can often be removed with no arithmetic.

- **Range:** when a trend is steady, a condition between two tested ones gives a result between their results.
- **Direction:** if the values are rising, cross out every choice that goes the other way.
- **Unit and size:** a choice in the wrong unit, or ten times too large, is out.

### Worked example

A cart was released from different heights on a ramp.

| Release height (cm) | Speed at the bottom (m/s) |
|---|---|
| 10 | 1.4 |
| 20 | 2.0 |
| 40 | 2.8 |
| 80 | 4.0 |

If the cart had been released from 60 cm, its speed at the bottom would most likely have been closest to:

- 2.4 m/s
- 2.8 m/s
- 3.4 m/s
- 4.2 m/s

60 cm lies between 40 cm and 80 cm, so the speed lies between 2.8 and 4.0. Only **3.4 m/s** does. 2.4 is slower than the 40 cm run, 2.8 repeats it, and 4.2 is faster than the 80 cm run.

### Yes or No choices

When the choices are "Yes, because..." and "No, because...", check the **reason** against the data first. A reason that misstates the table sinks its choice, whichever word starts it. Then ask whether the reason left standing settles the claim.

### Guessing

A wrong answer costs nothing on the ACT, and a blank can never score.

- Stuck after a minute: cross out what you can, pick from what is left, move on. A guess between two choices is right half the time.
- In the last minute, fill in an answer for every question that is still blank.

### The trap

Spending three minutes on one hard question while quick lookups in the next passage go unread.`
    },
    {
      id: 'sps3-q3',
      type: 'quiz' as const,
      question: `A student dissolved table salt in water and measured the freezing point of each solution.

| Salt added (g per 100 mL of water) | Freezing point (°C) |
|---|---|
| 0 | 0.0 |
| 5 | −3.2 |
| 10 | −6.4 |
| 20 | −12.8 |

If a solution had been made with 15 g of salt per 100 mL of water, its freezing point would most likely have been closest to:`,
      options: [`3.0°C`, `−5.0°C`, `−9.6°C`, `−13.5°C`],
      correctAnswer: 2,
      explanation: `15 g lies between 10 g and 20 g, so the freezing point lies between −6.4°C and −12.8°C, and only −9.6°C does. 3.0°C goes the wrong way, since every added gram lowered the freezing point. −5.0°C is not as cold as the 10 g solution, and −13.5°C is colder than the 20 g solution.`
    },
    {
      id: 'sps3-q4',
      type: 'quiz' as const,
      question: `Four identical cups were each filled with water at 70°C and wrapped in a different thickness of foam. The water temperature was measured after 30 minutes.

| Foam thickness (mm) | Water temperature after 30 min (°C) |
|---|---|
| 0 | 41 |
| 5 | 52 |
| 10 | 58 |
| 20 | 61 |

A student claims that thicker foam reduced the heat lost by the water. Do the data support this claim?`,
      options: [
        `No, because the final temperature was the same at every thickness.`,
        `No, because the final temperature was higher with thicker foam.`,
        `Yes, because the final temperature was lower with thicker foam.`,
        `Yes, because the final temperature was higher with thicker foam.`
      ],
      correctAnswer: 3,
      explanation: `Check the reasons first. The final temperatures go 41, 52, 58, 61, so "the same" and "lower with thicker foam" misstate the table, and both of those choices are out. The two choices left give the same true reason. Water that stays warmer has lost less heat, so the true reason supports the claim: Yes.`
    },
    {
      id: 'sps3-recap',
      type: 'text' as const,
      content: `### The whole plan

- **Data passages:** go to the questions. The stem names the figure, the row and the column.
- **Several figures:** match the stem's quantity and unit to a header, an axis or the key.
- **Strange words:** treat them as labels and answer from the numbers.
- **Conflicting viewpoints:** read everything and note each view's cause and prediction.
- **Every set:** a minute a question, one piece of a choice at a time, and never a blank.`
    }
  ]
}
