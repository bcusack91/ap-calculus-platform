export const lessonData = {
  topicSlug: 'act-science-combining-figures-foundations-act',
  sections: [
    {
      id: 'scff1-teach',
      type: 'text' as const,
      content: `# Combining Data from Several Figures: Foundations

**Part 1 of 2 — Comparing Two Data Sets**

Many ACT Science questions put two sets of data side by side: two cups, two plants, two studies. (Science is an optional ACT section: 40 questions in 40 minutes.) This part shows how to compare them, one step at a time.

### Two data sets in one table

A **data set** is one group of measurements. A table can hold two data sets in two columns. The first column, such as time, is shared by both.

| Time (min) | Tea A (°C) | Tea B (°C) |
|---|---|---|
| 0 | 90 | 90 |
| 5 | 80 | 72 |
| 10 | 71 | 60 |

### "How much greater?"

To compare the two sets at one time, stay in **one row** and subtract.

**Worked example 1.** *At 10 minutes, how much warmer was Tea A than Tea B?*
- Step 1. Find the 10-minute row.
- Step 2. Read both columns: 71 and 60.
- Step 3. Subtract: 71 − 60 = **11°C**.

### "Both"

"Both" means the statement must be true for each data set on its own. Check one column. Then check the other column.

### Where two curves meet

A line graph can show two curves, one for each data set. The two sets are **equal** where the curves meet: at that x-value, both curves have the same y-value.

### Ranking

A ranking question asks you to put the samples in order.
- Step 1. Find the variable the question names.
- Step 2. Find the direction: least to greatest, or greatest to least.
- Step 3. Pick the first item and the last item. Then fill in the middle.

**Worked example 2.** Four balls were dropped from the same height.

| Ball | Bounce height (cm) |
|---|---|
| Rubber | 70 |
| Golf | 55 |
| Clay | 2 |
| Tennis | 45 |

*List the balls from lowest bounce to highest.*
- Step 1. The variable is bounce height.
- Step 2. The direction is lowest first.
- Step 3. The lowest is clay (2 cm) and the highest is rubber (70 cm). In the middle, tennis (45 cm) comes before golf (55 cm).
- Answer: **clay, tennis, golf, rubber**.

### "Most" means more than half

A passage may define a word with "most." For example, an animal is **nocturnal** if most of its sightings were at night. Compare its night number with its day number in the same row. If the night number is bigger, the animal is nocturnal.

### The beginner's trap

> Wrong answers are real numbers from the wrong row. In worked example 1, 8°C is the gap at 5 minutes, not at 10. In a ranking, one wrong list is the right list reversed. Check the row, and check the direction.`,
    },
    {
      id: 'scff1-q1',
      type: 'quiz' as const,
      question: `A student grew one bean plant in sunlight and one in shade, and measured the height of each plant every 3 days.

| Day | Sun plant height (cm) | Shade plant height (cm) |
|---|---|---|
| 3 | 4 | 3 |
| 6 | 9 | 6 |
| 9 | 15 | 8 |
| 12 | 20 | 11 |

On Day 9, the sun plant was taller than the shade plant by:`,
      options: [`3 cm`, `6 cm`, `7 cm`, `9 cm`],
      correctAnswer: 2,
      explanation: `Stay in the Day 9 row and subtract: 15 − 8 = 7 cm. The value 3 cm is the gap on Day 6, and 9 cm is the gap on Day 12. The value 6 cm is how much the sun plant grew from Day 6 to Day 9, which compares one plant with itself.`,
    },
    {
      id: 'scff1-q2',
      type: 'quiz' as const,
      question: `A student timed how long a spoonful of each of four kinds of sugar took to dissolve in cold water.

| Sugar | Time to dissolve (s) |
|---|---|
| Cube | 140 |
| Powdered | 15 |
| Brown | 90 |
| Granulated | 60 |

Which of the following lists the sugars from the longest time to dissolve to the shortest?`,
      options: [
        `Cube, brown, granulated, powdered`,
        `Powdered, granulated, brown, cube`,
        `Cube, powdered, brown, granulated`,
        `Cube, granulated, brown, powdered`,
      ],
      correctAnswer: 0,
      explanation: `The longest time is the cube (140 s) and the shortest is powdered (15 s). In the middle, brown (90 s) comes before granulated (60 s). The list starting with powdered is the right order reversed, shortest first. The list "cube, powdered, brown, granulated" is only the order of the rows in the table.`,
    },
    {
      id: 'scff1-q3',
      type: 'quiz' as const,
      question: `Two kittens were weighed once a week.

| Week | Kitten A mass (g) | Kitten B mass (g) |
|---|---|---|
| 1 | 380 | 290 |
| 2 | 520 | 410 |
| 3 | 640 | 500 |
| 4 | 750 | 610 |

In which week did both kittens first have a mass of more than 500 g?`,
      options: [`Week 1`, `Week 2`, `Week 3`, `Week 4`],
      correctAnswer: 3,
      explanation: `Check each kitten on its own. Kitten A is over 500 g from Week 2 on, but Kitten B is 500 g in Week 3, and exactly 500 is not more than 500. Kitten B first passes 500 g in Week 4, so that is the first week for both. Week 2 is true for Kitten A alone, and Week 3 counts 500 g as more than 500 g.`,
    },
    {
      id: 'scff1-q4',
      type: 'quiz' as const,
      question: `Figure 1 is a line graph with time (days) on the x-axis and the number of fruit flies on the y-axis. It has one curve for each of two jars. The curve for Jar 1 passes through (0, 10), (5, 40), (10, 90) and (15, 140). The curve for Jar 2 passes through (0, 30), (5, 40), (10, 55) and (15, 65).

Based on Figure 1, on which day did the two jars hold the same number of fruit flies?`,
      options: [`Day 0`, `Day 5`, `Day 10`, `Day 15`],
      correctAnswer: 1,
      explanation: `The jars are equal where the curves meet: on Day 5, both curves are at 40 flies. Day 0 is where both curves begin, but at different values (10 and 30). Day 15 is where the curves are farthest apart (140 and 65), and on Day 10 they are 90 and 55.`,
    },
  ],
}
