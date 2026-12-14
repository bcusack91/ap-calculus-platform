export const lessonData = {
  topicSlug: 'act-science-tables-graphs-thirty-plus-act',
  sections: [
    {
      id: 'stgt3-regions',
      type: 'text' as const,
      content: `# Reading Tables & Graphs: 30+

**Part 3 of 3 — Regions, Ranges, Log Scales and Stacks**

### Region diagrams with a path

Hard region items move a sample: one condition changes while the other is held fixed, sometimes in two steps. Place **every** point of the path, each against **its own** boundaries. A boundary that slopes sits at a different value at each x, so the boundary you read at the start is not the one at the end.

### Worked example

A diagram for an alloy has temperature (°C) on the x-axis and pressure (kbar) on the y-axis, with regions labeled "Form A" and "Form B". The boundary between them rises: at 200°C, Form A lies below 4 kbar and Form B above it; at 400°C, Form A lies below 9 kbar and Form B above it.

*A sample at 200°C and 6 kbar is heated to 400°C at constant pressure. What happens to it?*

- Start: at 200°C, 6 kbar is above 4 kbar, so it is **Form B**.
- End: at 400°C, 6 kbar is below 9 kbar, so it is **Form A**.

It changes from Form B to Form A. Using the 200°C boundary for both points gives "stays Form B", the trap.

### Range bars

Some figures draw one horizontal bar per item, from the lowest value at which something happens to the highest. Two hard stems:

- **How many at one value?** Picture a vertical line at that value and count the bars it touches, edges included.
- **A range shared by several items?** The overlap runs from the **latest start** to the **earliest end**.

**Worked example.** Bars: W from 10 to 40, X from 25 to 60, Y from 30 to 50. The range shared by all three runs from 30, the latest start, to 40, the earliest end.

### The trap

> For a shared range, the classic wrong choice is the union, from the earliest start to the latest end. The other is the overlap of only two of the bars.`
    },
    {
      id: 'stgt3-q1',
      type: 'quiz' as const,
      question: `Figure 1 is a diagram for the eggs of a brine shrimp, with salt content of the water (g/L) on the x-axis and water temperature (°C) on the y-axis. Three regions are labeled "dormant", "hatch" and "die". At 20 g/L, the dormant region covers temperatures below 10°C, the hatch region covers 10°C to 30°C, and the die region covers temperatures above 30°C. At 60 g/L, the dormant region covers temperatures below 18°C, the hatch region covers 18°C to 22°C, and the die region covers temperatures above 22°C.

A tank of eggs starts at 20 g/L and 24°C. First, salt is added until the water is at 60 g/L, with the temperature held at 24°C. Then the water is warmed to 28°C, with the salt held at 60 g/L. According to Figure 1, the tank's conditions first left the hatch region:`,
      options: [
        `when the salt was added.`,
        `when the water was warmed.`,
        `at neither of the two steps.`,
        `before either step began.`,
      ],
      correctAnswer: 0,
      explanation: `At 20 g/L, 24°C is inside 10°C to 30°C, so the tank starts in the hatch region. At 60 g/L, 24°C is above 22°C, so adding the salt moves it into the die region. "When the water was warmed" judges the second point with the 20 g/L boundaries, and "at neither step" uses the 20 g/L boundaries for every point. "Before either step began" judges the starting point with the 60 g/L boundaries.`
    },
    {
      id: 'stgt3-q2',
      type: 'quiz' as const,
      question: `Figure 1 shows the pH values at which four species of fish can live. The x-axis is pH, from 3 to 10. Each species has one horizontal bar from the lowest pH at which it can live to the highest. The bar for Species A runs from 5.0 to 7.5, the bar for Species B from 6.5 to 9.0, the bar for Species C from 4.0 to 6.0, and the bar for Species D from 7.0 to 8.5.

According to Figure 1, over which range of pH could Species A, B and D all live?`,
      options: [`pH 5.0 to 9.0`, `pH 6.5 to 7.5`, `pH 7.0 to 8.5`, `pH 7.0 to 7.5`],
      correctAnswer: 3,
      explanation: `The shared range runs from the latest start, 7.0 (Species D), to the earliest end, 7.5 (Species A). The range 5.0 to 9.0 is the union of the three bars, from the earliest start to the latest end. The range 6.5 to 7.5 is the overlap of A and B only, and 7.0 to 8.5 is the overlap of B and D only.`
    },
    {
      id: 'stgt3-logs',
      type: 'text' as const,
      content: `### Log scales across many gridlines

On a log scale each gridline step multiplies by the same factor, usually 10. For a ratio, **count the steps between the two points**, then multiply: 3 steps is 10 × 10 × 10 = 1,000. Below the gridline labeled 1 the labels run 0.1, 0.01, 0.001, and each step still counts as a factor of 10.

**Worked example.** The gridlines are labeled 0.001, 0.01, 0.1, 1, 10 and 100 (mg). Point P is on the second gridline from the bottom and Point Q is on the fifth. *Q is how many times P?*

P is 0.01 mg and Q is 10 mg: 3 steps apart, so Q is **1,000 times** P. Traps: 3 times (steps counted as single units), 30 times (the number of steps times 10) and 10 times (Q's label read as the ratio, as if P were 1).

### Stacked bars across two bars

A segment's size is **top minus bottom**. To compare one category across two stacked bars, find its size in each bar first. The tops are running totals, so a segment can grow while its top falls.

**Worked example.** Two stacked bars show a town's trash (tons). In 2000: landfill from 0 to 70, recycling from 70 to 85, compost from 85 to 90. In 2020: landfill from 0 to 40, recycling from 40 to 70, compost from 70 to 80.

*How did the recycled amount change?* In 2000 it was 85 − 70 = 15 tons, and in 2020 it was 70 − 40 = 30 tons. It **doubled**, even though the top of its segment fell from 85 to 70. Reading the tops gives "fell by 15 tons", the trap, and reading the bottoms gives "fell by 30 tons", which is the landfill's change.

### The trap

> On a stacked bar only the bottom segment can be read straight off the axis. Every other segment needs a subtraction, in each bar, before any comparison.`
    },
    {
      id: 'stgt3-q3',
      type: 'quiz' as const,
      question: `Figure 1 shows the body mass (g) of six animals. The vertical axis is a log scale with six evenly spaced gridlines labeled, from the bottom, 0.01, 0.1, 1, 10, 100 and 1,000. The point for a beetle lies on the second gridline from the bottom, and the point for a rabbit lies on the sixth gridline from the bottom.

Based on Figure 1, the rabbit's mass was how many times the beetle's mass?`,
      options: [`4 times`, `1,000 times`, `10,000 times`, `100,000 times`],
      correctAnswer: 2,
      explanation: `The beetle is at 0.1 g and the rabbit at 1,000 g, which is 4 gridline steps, so the ratio is 10 × 10 × 10 × 10 = 10,000. Answering 4 times counts the steps as single units, and 100,000 times counts 5 steps from the bottom gridline instead of from the beetle. Answering 1,000 times reads the rabbit's label as the ratio, as if the beetle's mass were 1 g.`
    },
    {
      id: 'stgt3-q4',
      type: 'quiz' as const,
      question: `Figure 1 is a stacked bar graph of land use (km²) in a river basin in 1990 and 2020. In the 1990 bar, forest runs from 0 to 60, farmland from 60 to 90, and towns from 90 to 100. In the 2020 bar, forest runs from 0 to 45, farmland from 45 to 80, and towns from 80 to 100.

According to Figure 1, how did the area of farmland change from 1990 to 2020?`,
      options: [`It fell by 15 km².`, `It fell by 10 km².`, `It rose by 10 km².`, `It rose by 5 km².`],
      correctAnswer: 3,
      explanation: `Farmland was 90 − 60 = 30 km² in 1990 and 80 − 45 = 35 km² in 2020, a rise of 5 km². "Fell by 10" compares the tops of the farmland segments, 90 and 80, which are running totals. "Fell by 15" compares the bottoms, which is the change in forest, and "rose by 10" is the change in towns.`
    }
  ]
}
