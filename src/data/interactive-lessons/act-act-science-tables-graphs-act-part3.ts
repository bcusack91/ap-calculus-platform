export const actSciTablesPart3Data = {
  topicSlug: 'act-science-tables-graphs-act',
  sections: [
    {
      id: 'stg3-match',
      type: 'text' as const,
      content: `# Reading Tables & Graphs

**Part 3 of 3 — The Right Figure and Unfamiliar Figures**

### Which figure?

1. If the stem names it ("According to Figure 2"), go there.
2. If it does not, take the **quantity and its units** from the stem and find the axis label or column header that matches.
3. Check the **conditions** in each title or caption: "at 20°C", "Site 2", "after 24 h". Two figures can have the same axes and differ only there.

### Matching a description

Some stems describe a result and ask which sample, line or figure it fits. Split the description into separate facts and test each fact against one value. One failed fact removes a choice.

### Worked example

Figure 1 (enzyme activity at pH 5) and Figure 2 (enzyme activity at pH 8) are both line graphs of temperature (°C) against activity (units/mL). The plotted values are:

| | 20°C | 40°C | 60°C |
|---|---|---|---|
| Figure 1 (pH 5) | 10 | 30 | 5 |
| Figure 2 (pH 8) | 25 | 45 | 20 |

*What was the enzyme activity at 60°C and pH 8?*

The condition pH 8 points to Figure 2. At 60°C it reads **20 units/mL**. The wrong choice 5 is Figure 1 at the right temperature.

*In which figure was the enzyme more active at 20°C than at 60°C and never above 40 units/mL?*

- Fact 1, more active at 20°C than at 60°C: Figure 1 (10 against 5) passes, and so does Figure 2 (25 against 20).
- Fact 2, never above 40: Figure 1 peaks at 30 and passes. Figure 2 reaches 45 and fails.

**Figure 1.**

### The trap

> The first figure on the page is not always the one the question is about. Check the caption for the condition every time.`
    },
    {
      id: 'stg3-q1',
      type: 'quiz' as const,
      question: `Students stirred salt into water and measured the mass that had dissolved. Figure 1 shows the results in water at 20°C, and Figure 2 shows the results in water at 60°C. Both are line graphs of stirring time (s) against mass of salt dissolved (g).

- Figure 1: 8 g at 30 s, 14 g at 60 s, 18 g at 90 s.
- Figure 2: 15 g at 30 s, 24 g at 60 s, 27 g at 90 s.

Based on the figures, what mass of salt had dissolved after 60 s of stirring in water at 60°C?`,
      options: [`27 g`, `24 g`, `15 g`, `14 g`],
      correctAnswer: 1,
      explanation: `Water at 60°C is Figure 2, and at 60 s Figure 2 reads 24 g. Answering 14 g reads the right time in Figure 1, the 20°C water. The number 60 is both a time and a temperature here, so 15 g and 27 g come from reading Figure 2 at 30 s or at 90 s.`
    },
    {
      id: 'stg3-q2',
      type: 'quiz' as const,
      question: `Figure 1 is a line graph of hours of use against voltage (V) for three brands of battery.

- Brand X: 1.6 V at 0 h, 1.4 V at 5 h, 0.6 V at 10 h.
- Brand Y: 1.5 V at 0 h, 1.0 V at 5 h, 0.9 V at 10 h.
- Brand Z: 1.5 V at 0 h, 1.3 V at 5 h, 1.2 V at 10 h.

A report states that one brand "began at 1.5 V and was still above 1.1 V after 10 hours of use." Based on Figure 1, the report describes:`,
      options: [`Brand X only.`, `Brand Y only.`, `Brand Z only.`, `Brands Y and Z.`],
      correctAnswer: 2,
      explanation: `Test each fact. Began at 1.5 V: Brands Y and Z pass, and Brand X (1.6 V) fails. Above 1.1 V at 10 h: Brand Z (1.2 V) passes and Brand Y (0.9 V) fails. Choosing Brands Y and Z stops after the first fact, and choosing Brand X goes by its high reading at 5 h.`
    },
    {
      id: 'stg3-new',
      type: 'text' as const,
      content: `### A figure you have never seen

The ACT often prints a kind of figure no class has shown you. Read it like any other:

1. **Title and axes:** what is plotted against what, and in what units?
2. **Key and labels:** what do the regions, shadings or symbols stand for?
3. **Test one point** you understand before you answer.

### Four types worth knowing

- **Region diagram.** The axes are two conditions, and each labeled region tells what you get under those conditions. Place the point from its two coordinates and read the region's label.
- **Reversed axis.** Depth graphs often put 0 at the top, with depth increasing downward. Lower on the page means deeper.
- **Log scale.** Gridlines labeled 1, 10, 100, 1,000: each step up multiplies by 10.
- **Stacked bar.** One bar is split into segments. A segment's value is its top minus its bottom.

### Worked example: region diagram

Figure 3 has temperature (°C) on the x-axis and pressure (atm) on the y-axis. A curve rises from lower left to upper right through (100°C, 1 atm) and (200°C, 15 atm). The region above the curve is labeled "liquid" and the region below it is labeled "gas".

*According to Figure 3, at 200°C and 50 atm the substance is a:*

Go to 200°C. The curve there is at 15 atm, and 50 atm is above the curve: **liquid**. At 200°C and 5 atm the point is below the curve: gas. You need both coordinates.

### Worked example: stacked bar

A bar for one soil is split into three segments: sand from 0% to 40%, silt from 40% to 70%, and clay from 70% to 100%.

*What percent of the soil is silt?* Top minus bottom: 70 − 40 = **30%**. The wrong choice is 70%, the top of the silt segment.

### The trap

> An unfamiliar figure tempts you to guess from its shape. Read the axis labels and place one point first.`
    },
    {
      id: 'stg3-q3',
      type: 'quiz' as const,
      question: `Figure 1 shows the number of bacteria per mL in water from four rivers. The y-axis is a log scale with evenly spaced gridlines: the bottom gridline is labeled 1, and each gridline above it is 10 times the one below. The point for River A lies on the fourth gridline from the bottom.

According to Figure 1, the number of bacteria per mL in River A was:`,
      options: [`4`, `40`, `400`, `1,000`],
      correctAnswer: 3,
      explanation: `Count up the gridlines, multiplying by 10 each time: 1, 10, 100, 1,000. The fourth gridline is 1,000. Answering 4 counts the gridlines as if each were worth 1, and 40 multiplies the number of gridlines by 10 once. Answering 400 treats each gridline as worth 100.`
    },
    {
      id: 'stg3-q4',
      type: 'quiz' as const,
      question: `Figure 1 shows water temperature in a lake. Depth below the surface (m) is on the vertical axis, with 0 m at the top of the axis and 30 m at the bottom. Temperature (°C) is on the horizontal axis, from 0 on the left to 25 on the right. The curve is a single line running from the top of the graph to the bottom. At its highest point on the page the curve is at 22°C, and at its lowest point on the page it is at 6°C.

Based on Figure 1, the water temperature at the surface of the lake was closest to:`,
      options: [`22°C`, `14°C`, `6°C`, `0°C`],
      correctAnswer: 0,
      explanation: `The depth axis is reversed: 0 m, the surface, is at the top of the page. The curve's highest point on the page is at 22°C, so that is the surface temperature. Answering 6°C assumes the bottom of the page is the surface, as on an ordinary axis. Answering 0°C reads the left end of the temperature axis, and 14°C is the middle of the two readings.`
    }
  ]
}
