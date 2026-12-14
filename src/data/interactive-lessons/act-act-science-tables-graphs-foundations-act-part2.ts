export const lessonData = {
  topicSlug: 'act-science-tables-graphs-foundations-act',
  sections: [
    {
      id: 'stgf2-teach',
      type: 'text' as const,
      content: `# Reading Tables & Graphs: Foundations

**Part 2 of 2 — Dots, Keys and Unusual Figures**

### Read the frame first

Before you read any graph, read its **frame**: the title, the label on each axis and the units. The **x-axis** runs across the bottom. The **y-axis** runs up the side.

### Scatterplots

A **scatterplot** is a graph made of dots. Each dot is one thing, such as one tree or one trial. A dot at (3, 12) has an x-value of 3 and a y-value of 12.

**Worked example 1.** Figure 1 is a scatterplot of tree age (years) on the x-axis against trunk width (cm) on the y-axis. The dots are at (5, 10), (10, 18), (15, 24) and (20, 30).

*How old was the tree with a trunk width of 24 cm?*

- Step 1. Trunk width is on the y-axis, so look for a y-value of 24.
- Step 2. The dot (15, 24) has a y-value of 24.
- Step 3. Read its x-value: the tree was **15 years** old.

Do not look for 24 on the x-axis. It is a width, and widths are on the y-axis.

### Several lines and a key

When a graph has more than one line, a **key** says which line is which: for example, a solid line for Plant A and a dashed line for Plant B. Read the key first. Then follow only the line you need.

### Which figure?

A passage can have two or three figures. Take the **units** from the question and find the figure whose axis has those units.

**Worked example 2.** Figure 1 is a bar graph of the daily high temperature (°C) for each day of one week. Figure 2 is a bar graph of the snowfall (cm) on the same days. For Monday, the Figure 1 bar ends at 2 and the Figure 2 bar ends at 8.

*How much snow fell on Monday?*

- Step 1. Snow is measured in cm. Figure 2 has cm on its axis.
- Step 2. Find the Monday bar in Figure 2.
- Step 3. Read it: **8 cm**. The 2 is a temperature from the wrong figure.

### Region diagrams

Some figures are split into areas called **regions**, each with a label. Find the point from **both** numbers in the question, then read the label of the region it is in. For example, if the region "ice" covers every temperature below 0°C, a point at −5°C is in the ice region.

### Upside-down axes

A depth axis often puts **0 at the top**, with bigger depths lower down. On such a graph, lower on the page means deeper. Always read the axis labels; never assume 0 is at the bottom.

### The beginner's trap

> The wrong line, the wrong figure or the wrong axis still gives a number that looks fine. Read the key, the units and the axis labels before every answer.`
    },
    {
      id: 'stgf2-q1',
      type: 'quiz' as const,
      question: `Figure 1 is a scatterplot of hours of sunlight per day (x-axis) against the mass of tomatoes picked (g, y-axis) for five tomato plants. The five dots are at (4, 60), (6, 90), (8, 120), (10, 140) and (12, 150).

According to Figure 1, what mass of tomatoes was picked from the plant that got 10 hours of sunlight per day?`,
      options: [`150 g`, `140 g`, `120 g`, `10 g`],
      correctAnswer: 1,
      explanation: `Find the dot with an x-value of 10: it is (10, 140), so the mass was 140 g. Choosing 10 g copies the x-value onto the y-axis. Choosing 120 g reads the dot one place to the left, and 150 g reads the dot one place to the right.`
    },
    {
      id: 'stgf2-q2',
      type: 'quiz' as const,
      question: `Two cups of water were left in the sun: one black cup and one white cup. Figure 1 is a line graph of time (min) against water temperature (°C). The key shows a solid line for the black cup and a dashed line for the white cup.

- At 0 min, both lines are at 20°C.
- At 30 min, the solid line is at 34°C and the dashed line is at 27°C.
- At 60 min, the solid line is at 41°C and the dashed line is at 31°C.

According to Figure 1, the temperature of the water in the white cup at 60 min was:`,
      options: [`20°C`, `27°C`, `31°C`, `41°C`],
      correctAnswer: 2,
      explanation: `The key says the white cup is the dashed line, and at 60 min the dashed line is at 31°C. Choosing 41°C reads the solid line, which is the black cup. Choosing 27°C reads the dashed line at 30 min instead of 60 min, and 20°C is where both lines start.`
    },
    {
      id: 'stgf2-q3',
      type: 'quiz' as const,
      question: `A study of a forest has two bar graphs. Figure 1 shows the number of mushrooms counted each month. Figure 2 shows the soil moisture (%) each month.

- June: the Figure 1 bar ends at 12 and the Figure 2 bar ends at 28.
- July: the Figure 1 bar ends at 20 and the Figure 2 bar ends at 35.

Based on the figures, what was the soil moisture in July?`,
      options: [`12%`, `20%`, `28%`, `35%`],
      correctAnswer: 3,
      explanation: `Soil moisture in percent is shown in Figure 2, and its July bar ends at 35, so the moisture was 35%. Choosing 20% reads the July bar in Figure 1, which is a count of mushrooms. Choosing 28% reads the right figure but the June bar.`
    },
    {
      id: 'stgf2-q4',
      type: 'quiz' as const,
      question: `Figure 1 shows how much sunlight reaches different depths in a sea. Depth (m) is on the vertical axis, with 0 m at the top of the axis and 100 m at the bottom. Light (% of the light at the surface) is on the horizontal axis. The curve is at 100% at the top of the graph, at 10% halfway down (50 m), and at 1% at the bottom of the graph.

According to Figure 1, the light at a depth of 100 m was:`,
      options: [`1%`, `10%`, `50%`, `100%`],
      correctAnswer: 0,
      explanation: `The depth axis has 0 m at the top, so 100 m is at the bottom of the graph, where the curve is at 1%. Choosing 100% assumes 0 is at the bottom, as on an ordinary axis, and reads the top of the page. Choosing 10% reads the curve at 50 m, and 50% copies the depth number.`
    }
  ]
}
