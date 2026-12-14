export const actSciTablesPart2Data = {
  topicSlug: 'act-science-tables-graphs-act',
  sections: [
    {
      id: 'stg2-axes',
      type: 'text' as const,
      content: `# Reading Tables & Graphs

**Part 2 of 3 — Reading Graphs**

Read the **frame** before you read the line.

### Frame first

- **Axis labels and units.** They say what is plotted: x-axis across, y-axis up.
- **Scale.** Work out what one gridline is worth. Labels of 0, 20 and 40 with one unlabeled line between each pair mean 10 per line.
- **Key.** It tells you which line or bar is which.

### Reading a point

To find y for a given x, go **up** from the x-value to the line, then **across** to the y-axis. For a reverse reading, go across first, then down. A point halfway between two gridlines has the halfway value.

### Worked example: line graph

Figure 1 is a line graph of time (min) on the x-axis against water temperature (°C) on the y-axis, which has gridlines every 20°C from 0 to 100. The line crosses the 60 gridline at 4 min and lies halfway between the 60 and 80 gridlines at 6 min.

*According to Figure 1, the water temperature at 6 min was closest to:*

Up from 6 min to the line, then across. Halfway between 60 and 80 is **70°C**. The wrong choice 65°C treats the gridlines as 10 apart.

*When did the water reach 60°C?* Across from 60 to the line, then down: **4 min**.

### Worked example: bar graph

Figure 2 is a bar graph of the mean mass of tomatoes (g) from plants in three soils, with gridlines every 50 g. Each soil has two bars: the key shows dark bars for plants watered daily and light bars for plants watered weekly. For Soil C, the dark bar ends at the 200 gridline and the light bar ends halfway between 100 and 150.

*What was the mean mass for Soil C plants watered weekly?*

Key first: weekly is the light bar. From its top, read across: **125 g**. Reading the dark bar gives 200 g, the most common mistake.

### The trap

> Wrong-bar and wrong-scale readings are always among the choices. Check the key and one gridline first.`
    },
    {
      id: 'stg2-q1',
      type: 'quiz' as const,
      question: `Figure 1 is a line graph of distance from a lamp (cm) on the x-axis, labeled every 10 cm from 0 to 50, against light intensity (lux) on the y-axis, which has gridlines every 200 lux from 0 to 1,000. The curve falls from left to right. It lies halfway between the 800 and 1,000 gridlines at 10 cm, crosses the 400 gridline at 15 cm, and lies halfway between the 0 and 200 gridlines at 30 cm.

According to Figure 1, the light intensity 30 cm from the lamp was closest to:`,
      options: [`30 lux`, `100 lux`, `200 lux`, `400 lux`],
      correctAnswer: 1,
      explanation: `Up from 30 cm to the curve, then across: the point is halfway between the 0 and 200 gridlines, which is 100 lux. Answering 200 lux rounds up to the nearest labeled gridline, and 400 lux is the reading at 15 cm, not 30 cm. The value 30 is the distance on the x-axis, not an intensity.`
    },
    {
      id: 'stg2-q2',
      type: 'quiz' as const,
      question: `Figure 1 is a bar graph of the number of bird nests counted in three habitats. The y-axis has gridlines every 10 nests from 0 to 60. Each habitat has two bars: the key shows that gray bars are counts from 2022 and white bars are counts from 2023.

- Forest: the gray bar ends at 40; the white bar ends halfway between 40 and 50.
- Meadow: the gray bar ends halfway between 20 and 30; the white bar ends at 20.
- Marsh: the gray bar ends at 30; the white bar ends halfway between 50 and 60.

According to Figure 1, 25 nests were counted in which habitat and year?`,
      options: [`Meadow in 2022`, `Meadow in 2023`, `Marsh in 2022`, `Forest in 2023`],
      correctAnswer: 0,
      explanation: `Halfway between the 20 and 30 gridlines is 25, and the bar that ends there is the gray Meadow bar. The key says gray is 2022. Meadow in 2023 is the white bar, which reads 20: the right habitat with the wrong bar. Marsh in 2022 reads 30 and Forest in 2023 reads 45.`
    },
    {
      id: 'stg2-multi',
      type: 'text' as const,
      content: `### Scatterplots

Each dot is **one** object or trial with two values: read down for x and across for y. Stems ask for one dot's values or ask you to **count** dots that meet a condition.

*Figure 3 is a scatterplot of body mass (kg, x-axis) against resting heart rate (beats per min, y-axis) for five mammals, with dots at (2, 180), (5, 140), (20, 100), (60, 75) and (70, 70). How many mammals heavier than 10 kg had a heart rate above 72 beats per min?* Heavier than 10 kg leaves the last three dots. Of those, 100 and 75 are above 72: **two mammals**.

### Several lines on one graph

The key tells which line is which (solid, dashed, dotted). To compare lines, stay at the **same x-value** and move straight up. Where two lines **cross**, their values are equal at that x.

### Two y-axes

Some graphs have a left axis and a right axis with different units. Each line belongs to **one** axis, and the key or the axis label says which. The same height on the page means different numbers on the two axes.

### Worked example

Figure 4 shows a pond from 6 a.m. to 6 p.m. The solid line is water temperature, read on the left axis (°C). The dashed line is dissolved oxygen, read on the right axis (mg/L). At noon the solid line is at 22 and the dashed line is at 9. At 3 p.m. the solid line is at 26 and the dashed line is at 11.

*According to Figure 4, when the water temperature was 26°C, the dissolved oxygen was:*

1. Temperature is the **solid** line on the **left** axis. It reads 26 at **3 p.m.**
2. Stay at 3 p.m. and move to the **dashed** line. Read it on the **right** axis: **11 mg/L**.

### The trap

> A line read against the wrong axis still gives a number that looks reasonable. Say "this line, that axis" before each reading.`
    },
    {
      id: 'stg2-q3',
      type: 'quiz' as const,
      question: `Figure 1 is a line graph of time (days) against population (thousands of cells per mL) for two species of algae grown in the same tank. The key shows that the solid line is Species A and the dashed line is Species B.

- Solid line: 10 on Day 0, 30 on Day 4, 50 on Day 8, 55 on Day 12.
- Dashed line: 40 on Day 0, 30 on Day 4, 15 on Day 8, 5 on Day 12.

According to Figure 1, the population of Species B on Day 8, in thousands of cells per mL, was:`,
      options: [`50`, `30`, `15`, `5`],
      correctAnswer: 2,
      explanation: `The key says Species B is the dashed line, and at Day 8 the dashed line is at 15. Answering 50 reads the solid line (Species A) on the right day. Answering 30 reads the dashed line at Day 4, where the two lines cross, and 5 reads it at Day 12.`
    },
    {
      id: 'stg2-q4',
      type: 'quiz' as const,
      question: `Figure 1 shows a runner during a 30-minute run. The solid line is heart rate, read on the left axis (beats per min, from 60 to 180). The dashed line is running speed, read on the right axis (km/h, from 0 to 16).

- At 10 min, the solid line is at 150 and the dashed line is at 12.
- At 20 min, the solid line is at 165 and the dashed line is at 10.
- At 30 min, the solid line is at 120 and the dashed line is at 6.

According to Figure 1, when the runner's speed was 10 km/h, the runner's heart rate was:`,
      options: [`10 beats per min`, `120 beats per min`, `150 beats per min`, `165 beats per min`],
      correctAnswer: 3,
      explanation: `Speed is the dashed line on the right axis, and it reads 10 km/h at 20 min. At 20 min the solid line reads 165 beats per min on the left axis. Answering 150 treats the 10 as a time and reads the heart rate at 10 min. Answering 10 copies the speed onto the heart rate axis, which starts at 60.`
    }
  ]
}
