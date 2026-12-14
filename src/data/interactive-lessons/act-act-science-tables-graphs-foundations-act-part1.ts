export const lessonData = {
  topicSlug: 'act-science-tables-graphs-foundations-act',
  sections: [
    {
      id: 'stgf1-teach',
      type: 'text' as const,
      content: `# Reading Tables & Graphs: Foundations

**Part 1 of 2 — Reading a Table and a Scale**

ACT Science is an optional section: 40 questions in 40 minutes. Many of its questions ask you to find one number in a table or a graph. This part shows you how, one step at a time.

### What a table is

A **table** is a grid of numbers.
- A **row** runs across, from left to right.
- A **column** runs down, from top to bottom.
- The **header** is the label at the top of a column. It says what the numbers are, and it gives the **units** in brackets, such as (cm) or (s).

### Finding a number

Match the words in the question to a column header. Then find the right row. The answer is the number where the row and the column meet.

**Worked example 1.** Table 1 shows four dogs.

| Dog | Mass (kg) | Daily food (g) |
|---|---|---|
| Ace | 8 | 200 |
| Bo | 15 | 350 |
| Cy | 22 | 450 |
| Di | 30 | 600 |

*How much food does Cy eat each day?*

- Step 1. The question says "food", so use the "Daily food (g)" column.
- Step 2. Find the row for Cy.
- Step 3. Read where they meet: **450 g**.

A **reverse look-up** goes the other way. *Which dog has a mass of 15 kg?* Find 15 in the mass column, then read left along that row: **Bo**.

To find the **greatest** value, run your finger down one column only. The greatest daily food is 600 g, so Di eats the most.

### Running totals

A header with the word **total** means a running total: each number includes everything counted so far. To find what happened in one step, subtract.

**Worked example 2.** A jar collected rain. Its "Total rain (mm)" column reads 4 for Day 1, 10 for Day 2 and 13 for Day 3. *How much rain fell on Day 2 alone?*

- Step 1. The total after Day 2 is 10 mm.
- Step 2. The total after Day 1 is 4 mm.
- Step 3. Subtract: 10 − 4 = **6 mm**.

### Reading the scale on a graph

The numbers along an axis are its **scale**. First work out what each gridline is worth. If the gridlines are labeled 0, 20, 40, 60, each gridline is 20 more than the one below. A bar that ends **halfway** between the 40 and 60 gridlines shows 50, not 45.

On a **line graph**, go up from the x-value to the line, then across to the y-axis. To go the other way, go across from the y-value to the line, then down.

### The beginner's trap

> Every wrong answer is a real number from the table or graph. Check that your number sits in the right column **and** the right row.`
    },
    {
      id: 'stgf1-q1',
      type: 'quiz' as const,
      question: `A class tested four brands of paper towel.

**Table 1**

| Brand | Mass of one sheet (g) | Water soaked up (mL) | Time to dry (min) |
|---|---|---|---|
| P | 2.0 | 30 | 45 |
| Q | 2.5 | 42 | 60 |
| R | 3.0 | 38 | 75 |
| S | 1.5 | 25 | 40 |

According to Table 1, how much water did one sheet of Brand R soak up?`,
      options: [`75 mL`, `42 mL`, `38 mL`, `30 mL`],
      correctAnswer: 2,
      explanation: `The Brand R row and the "Water soaked up (mL)" column meet at 38 mL. Choosing 42 mL reads the row above, Brand Q. Choosing 75 mL reads the right row but the wrong column: 75 is the time to dry, in minutes.`
    },
    {
      id: 'stgf1-q2',
      type: 'quiz' as const,
      question: `Students counted frogs at four ponds.

**Table 1**

| Pond | Depth (m) | Water temperature (°C) | Number of frogs |
|---|---|---|---|
| A | 2 | 18 | 12 |
| B | 4 | 15 | 18 |
| C | 1 | 21 | 9 |
| D | 3 | 16 | 15 |

According to Table 1, which pond had 15 frogs?`,
      options: [`Pond A`, `Pond B`, `Pond C`, `Pond D`],
      correctAnswer: 3,
      explanation: `Find 15 in the "Number of frogs" column: it is in the Pond D row. Choosing Pond B finds 15 in the temperature column, the right number in the wrong column. Choosing Pond C reads the row just above the right one.`
    },
    {
      id: 'stgf1-q3',
      type: 'quiz' as const,
      question: `A bucket was placed under a leaking tap. The bucket was not emptied during the test.

**Table 1**

| Minute | Total water in bucket (mL) |
|---|---|
| 1 | 40 |
| 2 | 90 |
| 3 | 150 |
| 4 | 190 |

According to Table 1, how much water dripped into the bucket during Minute 3 alone?`,
      options: [`40 mL`, `60 mL`, `150 mL`, `240 mL`],
      correctAnswer: 1,
      explanation: `The column is a running total, so subtract: 150 − 90 = 60 mL fell during Minute 3. Choosing 150 mL reads the total, which includes Minutes 1 and 2 as well. Choosing 240 mL adds the two totals instead of subtracting them, and 40 mL is the amount for Minute 4.`
    },
    {
      id: 'stgf1-q4',
      type: 'quiz' as const,
      question: `Figure 1 is a bar graph of the number of bees that visited flowers of four colors in one hour. The y-axis has gridlines every 20 bees, labeled 0, 20, 40, 60, 80 and 100. The bar for yellow flowers ends at the 60 gridline. The bar for blue flowers ends halfway between the 80 and 100 gridlines. The bar for red flowers ends at the 20 gridline, and the bar for white flowers ends at the 40 gridline.

According to Figure 1, how many bees visited the blue flowers?`,
      options: [`90`, `85`, `80`, `60`],
      correctAnswer: 0,
      explanation: `The gridlines are 20 apart, so halfway between 80 and 100 is 90. Choosing 85 treats the gridlines as if they were 10 apart. Choosing 80 rounds down to the nearest labeled gridline, and 60 is the bar for yellow flowers.`
    }
  ]
}
