export const lessonData = {
  topicSlug: 'act-science-tables-graphs-thirty-plus-act',
  sections: [
    {
      id: 'stgt2-axes',
      type: 'text' as const,
      content: `# Reading Tables & Graphs: 30+

**Part 2 of 3 — Axes, Thresholds and Reference Lines**

### Two y-axes: a crossing is not a tie

When two lines use different axes, the point where they cross only means they are drawn at the same **height**. Read each line on its own axis, and count from where that axis **starts**, not from 0:

value = bottom label + (fraction of the way up) × (top label − bottom label)

### Worked example

In a greenhouse graph, the solid line is carbon dioxide, read on the left axis from 300 ppm at the bottom to 700 ppm at the top. The dashed line is light, read on the right axis from 0% at the bottom to 100% at the top. At 9 a.m. the two lines cross one-quarter of the way up.

- Carbon dioxide: 300 + one-quarter of 400 = **400 ppm**.
- Light: one-quarter of 100 = **25%**.

Trap answers: "both 25" (a crossing read as equal values) and "175 ppm" (one-quarter of 700, ignoring the start at 300).

### Axes that do not start at 0

A bar graph whose axis starts well above 0 exaggerates differences. If the axis runs from 50 to 60 and the bars end at 52 and 58, the second bar is drawn 3 times as tall, yet the values differ by only 6, about a tenth of the smaller value. **Read the value at the top of each bar from the labels**, then compare the values.

### The trap

> "Times as much" choices built from drawn heights are the trap whenever an axis starts above 0, and "equal values" is the trap whenever two lines on different axes cross. Compare readings, never lengths on the page.`
    },
    {
      id: 'stgt2-q1',
      type: 'quiz' as const,
      question: `Figure 1 shows a river during a storm. The solid line is water depth, read on the left axis, which runs from 1 m at the bottom to 5 m at the top. The dashed line is water speed, read on the right axis, which runs from 0 m/s at the bottom to 2.0 m/s at the top. At 6 h after the storm began, the two lines cross at a point three-quarters of the way up the graph.

According to Figure 1, which of the following gives the water depth and the water speed at 6 h?`,
      options: [
        `Depth 4 m and speed 1.5 m/s`,
        `Depth 3 m and speed 1.5 m/s`,
        `Depth 3.75 m and speed 1.5 m/s`,
        `Depth 4 m and speed 4 m/s`,
      ],
      correctAnswer: 0,
      explanation: `The left axis spans 4 m starting at 1 m, so three-quarters of the way up is 1 + 3 = 4 m, and the right axis gives three-quarters of 2.0, which is 1.5 m/s. A depth of 3.75 m takes three-quarters of 5 and ignores that the axis starts at 1. A depth of 3 m forgets to add the starting 1 m, and a speed of 4 m/s assumes that lines that cross have equal values.`
    },
    {
      id: 'stgt2-q2',
      type: 'quiz' as const,
      question: `Figure 1 is a bar graph of the temperature (°C) at which water boils at three heights above sea level. The vertical axis starts at 88°C at the bottom and ends at 100°C at the top, with a gridline every 1°C. The bar for sea level ends at the 100 gridline, the bar for 1,500 m ends at the 95 gridline, and the bar for 3,000 m ends at the 90 gridline, so the 3,000 m bar is drawn one-sixth as tall as the sea-level bar.

Which statement is supported by Figure 1?`,
      options: [
        `The boiling point at 3,000 m was 10°C below that at sea level.`,
        `The boiling point at 3,000 m was 2°C below that at sea level.`,
        `The boiling point at 3,000 m was 12°C below that at sea level.`,
        `The boiling point at 3,000 m was one-sixth of that at sea level.`,
      ],
      correctAnswer: 0,
      explanation: `Read the labels: sea level is 100°C and 3,000 m is 90°C, a difference of 10°C. "One-sixth" compares the drawn heights, which is valid only when the axis starts at 0. A difference of 2°C counts the gridlines inside the 3,000 m bar, and 12°C counts the gridlines inside the sea-level bar.`
    },
    {
      id: 'stgt2-thresholds',
      type: 'text' as const,
      content: `### Time above a threshold

"For how long was X at or above Y?" Find **every** crossing of the threshold. Each stretch above it runs from an upward crossing to the next downward crossing, or to the edge of the graph. Add the stretches.

**Worked example.** A graph shows soil temperature over 24 hours, and seeds grow only at or above 15°C. The curve starts at 12°C at hour 0, rises through 15°C at hour 8, falls through 15°C at hour 18, dips, rises through 15°C again at hour 22 and ends at 16°C at hour 24.

Stretches: 8 to 18 is 10 h, and 22 to 24 is 2 h. Total: **12 h**. Traps: 10 h (first stretch only), 14 h (first crossing to last crossing) and 18 h (from hour 0 to the first downward crossing).

### Reference lines on scatterplots

A dashed diagonal line where y = x splits the dots: **above** means y is greater than x, **below** means y is less, and **on** means equal. Before you count, say which axis is "before" and which is "after", and decide whether dots on the line belong in your count.

**Worked example.** A scatterplot shows the body mass (g) of five birds in August (x-axis) and in October (y-axis), with a dashed line where the two masses are equal. The dots are at (10, 12), (14, 14), (16, 13), (20, 25) and (22, 22).

*How many of the birds did not gain mass?* "Did not gain" means y is less than or equal to x: (14, 14), (16, 13) and (22, 22). **Three birds.** Counting only the dot below the line gives 1, and counting the dots above it gives 2, the birds that did gain.

### The trap

> "Not more" includes "equal". Dots on the reference line are the deciding cases, and so are crossings where the curve only touches the threshold.`
    },
    {
      id: 'stgt2-q3',
      type: 'quiz' as const,
      question: `Figure 1 is a line graph of the hour of the day (0 to 24) against the water level of a river (m), with gridlines every 0.5 m. A ferry can run only while the water level is at or above 3.0 m. The curve starts at 2.5 m at hour 0, rises through 3.0 m at hour 2, peaks at 4.0 m at hour 6, falls through 3.0 m at hour 9, reaches a low of 2.0 m at hour 14, rises through 3.0 m again at hour 18, and is at 3.5 m at hour 24.

Based on Figure 1, for how many hours of the day could the ferry run?`,
      options: [`6 h`, `7 h`, `13 h`, `16 h`],
      correctAnswer: 2,
      explanation: `The level is at or above 3.0 m from hour 2 to hour 9 (7 h) and from hour 18 to hour 24 (6 h), for 13 h in all. Answering 7 h counts only the first stretch, and 6 h counts only the second. Answering 16 h runs from the first crossing to the last one and includes the low water in between.`
    },
    {
      id: 'stgt2-q4',
      type: 'quiz' as const,
      question: `Water clarity is measured as the depth (m) at which a white disk lowered into a lake can still be seen; a greater depth means clearer water. Figure 1 is a scatterplot for seven lakes, with clarity before a cleanup on the x-axis and clarity after the cleanup on the y-axis, both from 0 to 10 m. A dashed diagonal line marks the points where the two values are equal. The seven dots are at (1, 3), (3, 3), (4, 7), (5, 2), (6, 8), (8, 8) and (9, 6).

According to Figure 1, for how many of the lakes was the water no clearer after the cleanup than before it?`,
      options: [`5`, `4`, `3`, `2`],
      correctAnswer: 1,
      explanation: `"No clearer" means the after value (y) is less than or equal to the before value (x): the dots on the line, (3, 3) and (8, 8), and the dots below it, (5, 2) and (9, 6), for 4 lakes. Answering 2 counts only the dots below the line and drops the equal cases. Answering 3 counts the lakes that did get clearer, and 5 swaps the axes, counting the dots on or above the line.`
    }
  ]
}
