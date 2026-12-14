export const actSciCombinePart1Data = {
  topicSlug: 'act-science-combining-figures-act',
  sections: [
    {
      id: 'scf1-chain',
      type: 'text' as const,
      content: `# Combining Data from Several Figures

**Part 1 of 3 — Bridging Two Figures**

Some Science questions begin "Based on Tables 1 and 2" or "According to Table 1 and Figure 2." No single figure holds the answer: you carry a value from one figure to the other. (Science is an optional section of the ACT, and these questions appear in nearly every passage of it.)

### The bridge method

Two figures can be used together when they share a variable. That shared variable is the **bridge**.

1. **Find the bridge:** the variable that appears in both figures.
2. **Go in:** use the value in the question to read the bridge value from the first figure.
3. **Go out:** find that bridge value in the second figure and read the answer.
4. **Check** that your answer is the variable the question asks for.

### Worked example

**Table 1**

| Altitude (m) | 0 | 1,000 | 2,000 | 3,000 |
|---|---|---|---|---|
| Air pressure (kPa) | 101 | 90 | 80 | 70 |

**Table 2**

| Air pressure (kPa) | 70 | 80 | 90 | 101 |
|---|---|---|---|---|
| Boiling point of water (°C) | 90 | 93 | 97 | 100 |

*Based on Tables 1 and 2, at what temperature does water boil at an altitude of 2,000 m?*

The bridge is **air pressure**. In: 2,000 m gives 80 kPa. Out: 80 kPa gives **93°C**.

The chain also runs backward. *Water boils at 97°C at what altitude?* Table 2: 97°C means 90 kPa. Table 1: 90 kPa means **1,000 m**.

### The traps

- **Stopping at the bridge.** "80" is a pressure, not a boiling point. The bridge value is often among the choices.
- **Matching by position.** Table 1 runs from high pressure to low, Table 2 from low to high. The third column of one is not the third column of the other. Match the **value**, never the position.`
    },
    {
      id: 'scf1-q1',
      type: 'quiz' as const,
      question: `Table 1 gives the wind speed produced by a fan at each of its settings. Table 2 gives the time a thin film of water took to evaporate from a glass plate at different wind speeds.

Table 1

| Fan setting | Wind speed (m/s) |
|---|---|
| Low | 2 |
| Medium | 5 |
| High | 8 |
| Maximum | 11 |

Table 2

| Wind speed (m/s) | Evaporation time (s) |
|---|---|
| 11 | 30 |
| 8 | 42 |
| 5 | 60 |
| 2 | 90 |

Based on Tables 1 and 2, with the fan on its High setting, the film of water would evaporate in:`,
      options: [`30 s`, `42 s`, `60 s`, `90 s`],
      correctAnswer: 1,
      explanation: `The bridge is wind speed. Table 1 gives 8 m/s for the High setting, and Table 2 gives 42 s at 8 m/s. The value 60 s comes from matching by position: High is the third row of Table 1, but the third row of Table 2 is 5 m/s. The value 30 s belongs to the Maximum setting and 90 s to the Low setting.`
    },
    {
      id: 'scf1-q2',
      type: 'quiz' as const,
      question: `Table 1 gives the density of sugar solutions of different concentrations. Table 2 gives the height of a floating glass tube's stem above the surface in liquids of different densities.

Table 1

| Sugar concentration (%) | Density (g/mL) |
|---|---|
| 0 | 1.00 |
| 10 | 1.04 |
| 20 | 1.08 |
| 30 | 1.13 |

Table 2

| Density (g/mL) | Stem height above surface (cm) |
|---|---|
| 1.00 | 2.0 |
| 1.04 | 3.5 |
| 1.08 | 5.0 |
| 1.13 | 6.8 |

In one sugar solution, the stem stood 5.0 cm above the surface. Based on Tables 1 and 2, the sugar concentration of that solution was:`,
      options: [`1.08%`, `10%`, `20%`, `30%`],
      correctAnswer: 2,
      explanation: `Work backward. Table 2: a stem height of 5.0 cm means a density of 1.08 g/mL. Table 1: a density of 1.08 g/mL means a 20% solution. Answering 1.08% stops at the bridge value, which is a density. The values 10% and 30% come from the rows above and below the correct one.`
    },
    {
      id: 'scf1-label',
      type: 'text' as const,
      content: `### When one figure is a graph

The method does not change. Read the bridge value from the table, find it on the graph's axis, and read across to the other axis. Check the axis labels first: the bridge may sit on the x-axis or on the y-axis.

A curve that rises and then falls can reach the same height twice. If a question works backward from such a graph, expect **two** bridge values and carry both.

### When the label is the bridge

Often two figures describe the **same samples** (Sample A, B, C or Site 1, 2, 3). Then the sample name is the bridge, and the two figures may list the samples in different orders.

### Worked example

**Table 1**

| Soil sample | W | X | Y | Z |
|---|---|---|---|---|
| Sand content (%) | 20 | 45 | 70 | 85 |

**Figure 1** is a bar graph of the time 100 mL of water took to drain through each sample. From left to right, the bars are X: 60 s, Z: 15 s, W: 95 s, Y: 30 s.

*Based on Table 1 and Figure 1, as sand content increases, drainage time:*

Write each sample's pair, in order of sand content:

| Sample | W | X | Y | Z |
|---|---|---|---|---|
| Sand (%) | 20 | 45 | 70 | 85 |
| Time (s) | 95 | 60 | 30 | 15 |

Drainage time **decreases** at every step.

### The trap

Reading the bars from left to right gives 60, 15, 95, 30, which looks like no pattern at all. The bars are in the graph's order, not in order of sand content. **Re-pair by label and sort by the variable the question names** before you describe any trend. It takes ten seconds.`
    },
    {
      id: 'scf1-q3',
      type: 'quiz' as const,
      question: `Table 1 gives the moisture content of the soil in a plant pot on four days after watering stopped.

Table 1

| Day | Soil moisture (%) |
|---|---|
| 1 | 40 |
| 3 | 30 |
| 5 | 20 |
| 7 | 10 |

Figure 1 is a line graph with soil moisture (%) on the x-axis and the percent of the plant's leaf pores that were open on the y-axis. The line rises through the points (10, 15), (20, 35), (30, 60) and (40, 80).

Based on Table 1 and Figure 1, on Day 3 about what percent of the leaf pores were open?`,
      options: [`15%`, `30%`, `35%`, `60%`],
      correctAnswer: 3,
      explanation: `Table 1 gives a soil moisture of 30% on Day 3. On the graph, a soil moisture of 30% on the x-axis matches 60% of pores open on the y-axis. Answering 30% stops at the bridge value, which is a soil moisture. The value 35% belongs to Day 5 and 15% to Day 7.`
    },
    {
      id: 'scf1-q4',
      type: 'quiz' as const,
      question: `Table 1 gives the water temperature of four hot springs.

Table 1

| Spring | Water temperature (°C) |
|---|---|
| P | 62 |
| Q | 35 |
| R | 48 |
| S | 80 |

Figure 1 is a bar graph of the number of bacterial species found in each spring. From left to right, the bars are R: 14, S: 3, Q: 22, P: 8.

Based on Table 1 and Figure 1, the spring with the greatest number of bacterial species had a water temperature of:`,
      options: [`35°C`, `48°C`, `62°C`, `80°C`],
      correctAnswer: 0,
      explanation: `In Figure 1 the tallest bar is Spring Q, with 22 species. Matching by label, Table 1 gives Spring Q a temperature of 35°C. The value 48°C comes from matching by position: Q is the third bar, but the third row of Table 1 is Spring R. The value 80°C is the hottest spring, which had the fewest species.`
    }
  ]
}
