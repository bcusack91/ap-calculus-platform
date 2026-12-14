export const actSciTrendsPart3Data = {
  topicSlug: 'act-science-trends-predictions-act',
  sections: [
    {
      id: 'str3-newtrial',
      type: 'text' as const,
      content: `# Trends, Interpolation & Extrapolation

**Part 3 of 3 — New Trials and Matching Graphs**

### Predicting a new trial

The stem reads: "If a seventh trial had been run with..., the result would most likely have been..." The method:

1. **Find the matching trials.** Use only rows whose other conditions match the new trial.
2. **Place the new value.** Between two tested values, the result lies between their results. Beyond the last tested value, extend the trend.
3. **Predict first, then read the choices.**

### Worked example 1

A toy car rolled down a ramp and across a floor.

| Trial | Ramp height (cm) | Floor | Distance rolled (cm) |
|---|---|---|---|
| 1 | 10 | tile | 60 |
| 2 | 20 | tile | 118 |
| 3 | 30 | tile | 181 |
| 4 | 10 | carpet | 22 |
| 5 | 20 | carpet | 45 |
| 6 | 30 | carpet | 66 |

If a trial were run on carpet with a ramp height of 25 cm, the distance rolled would most likely be:

- less than 22 cm
- between 22 cm and 45 cm
- between 45 cm and 66 cm
- between 118 cm and 181 cm

The new trial is on **carpet**, so use Trials 4 to 6. A height of 25 cm lies between 20 cm and 30 cm, so the distance lies **between 45 cm and 66 cm**. The last choice uses the right heights on the wrong floor.

### Worked example 2: a trial that changes two things

What about a 40 cm ramp on carpet that is smoother than the carpet tested? Start from the closest tested trial, Trial 6 (30 cm, carpet, 66 cm), and change **one thing at a time**. A higher ramp gave a longer roll on both floors. A smoother floor also gave a longer roll. Both changes push the distance up, so the answer is **greater than 66 cm**.

### The trap

Grabbing the first rows that show the right number. Check every condition of the new trial against a row before you use it.`,
    },
    {
      id: 'str3-q1',
      type: 'quiz' as const,
      question: `Seedlings were grown for 3 weeks under different conditions.

| Trial | Light (hours per day) | Fertilizer (g) | Growth (cm) |
|---|---|---|---|
| 1 | 8 | 0 | 5 |
| 2 | 8 | 4 | 9 |
| 3 | 8 | 8 | 13 |
| 4 | 16 | 0 | 11 |
| 5 | 16 | 4 | 19 |
| 6 | 16 | 8 | 27 |

If a seventh trial had been run with 16 hours of light per day and 6 g of fertilizer, the growth would most likely have been:`,
      options: [`between 9 cm and 13 cm`, `between 11 cm and 19 cm`, `between 19 cm and 27 cm`, `greater than 27 cm`],
      correctAnswer: 2,
      explanation: `With 16 hours of light, use Trials 4 to 6. 6 g lies between 4 g (19 cm) and 8 g (27 cm), so the growth lies between 19 cm and 27 cm. "Between 9 cm and 13 cm" uses the right fertilizer amounts from the 8-hour trials. "Between 11 cm and 19 cm" places 6 g between 0 g and 4 g, and "greater than 27 cm" treats 6 g as more than any amount tested.`,
    },
    {
      id: 'str3-q2',
      type: 'quiz' as const,
      question: `A steel ball was dropped into four liquids, and the time it took to sink 50 cm was measured. Viscosity is a measure of how thick a liquid is.

| Liquid | Viscosity (mPa·s) | Sinking time (s) |
|---|---|---|
| A | 1 | 0.4 |
| B | 80 | 1.9 |
| C | 650 | 9.5 |
| D | 950 | 14.0 |

If the procedure were repeated with Liquid E, which has a viscosity of 1,400 mPa·s, the sinking time would most likely be:`,
      options: [`less than 0.4 s`, `between 1.9 s and 9.5 s`, `between 9.5 s and 14.0 s`, `greater than 14.0 s`],
      correctAnswer: 3,
      explanation: `Sinking time rises with viscosity in every row, and 1,400 mPa·s is above the largest viscosity tested, so the time is greater than 14.0 s. "Between 9.5 s and 14.0 s" would fit a viscosity between 650 and 950 mPa·s. "Less than 0.4 s" reads the trend backward, as if thicker liquids let the ball sink faster.`,
    },
    {
      id: 'str3-graph',
      type: 'text' as const,
      content: `### Choosing the graph that matches a table

Some questions give a table and four graphs. Do not plot anything. Run four checks and cross out graphs as they fail.

1. **Axes.** Which variable is on which axis?
2. **Direction.** Do the values rise or fall as x increases?
3. **Shape.**

| Differences in y | Shape of the graph |
|---|---|
| Equal | straight line |
| Shrinking | curve that flattens |
| Growing | curve that gets steeper |
| Up, then down | curve with a peak |
| All zero | horizontal line |

4. **One point.** Check the starting value or the largest value against the graph.

### Worked example

| Heating time (min) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Water temperature (°C) | 20 | 44 | 60 | 68 | 71 |

Which graph, with time on the x-axis and temperature on the y-axis, best represents the data?

- a straight line rising from 20°C to 71°C
- a curve rising steeply at first, then flattening near 71°C
- a curve rising slowly at first, then more steeply
- a curve starting at 0°C that rises, then flattens

Direction: all four rise. Shape: the differences are 24, 16, 8 and 3. They shrink, so the curve is steep first and then flattens, which leaves the second and fourth graphs. One point: the water starts at 20°C, not 0°C. The answer is the **second** graph.

### Bars and two lines

For a bar graph, check the tallest and shortest bars against the largest and smallest values. For two data columns on one graph, check which line is on top at the start and at the end; if that changes, the lines cross.

### The trap

If the x-values are unevenly spaced (1, 2, 4, 8), equal drops in y do not make a straight line. Compare the change per unit of x.`,
    },
    {
      id: 'str3-q3',
      type: 'quiz' as const,
      question: `A student measured the freezing point of water containing different amounts of salt.

| Salt (% by mass) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Freezing point (°C) | 0 | −0.6 | −1.2 | −1.8 | −2.4 |

Which graph, with salt (%) on the x-axis and freezing point (°C) on the y-axis, best represents the data?`,
      options: [
        `A straight line that starts at 0°C and slopes downward`,
        `A straight line that starts at 0°C and slopes upward`,
        `A curve that falls quickly at first, then flattens out`,
        `A horizontal line at a freezing point of exactly 0°C`,
      ],
      correctAnswer: 0,
      explanation: `The freezing point falls by 0.6°C for every 1% of salt, and equal differences make a straight line sloping downward from 0°C. The upward line ignores the negative signs. The flattening curve would need drops that shrink, and the horizontal line would mean salt has no effect.`,
    },
    {
      id: 'str3-q4',
      type: 'quiz' as const,
      question: `A light trap was set out on five nights, and the moths caught were counted.

| Night temperature (°C) | 5 | 10 | 15 | 20 | 25 |
|---|---|---|---|---|---|
| Moths caught | 4 | 18 | 35 | 21 | 7 |

Which graph, with night temperature on the x-axis and moths caught on the y-axis, best represents the data?`,
      options: [
        `A line that rises steadily from 4 moths to 35 moths`,
        `A curve that rises, then levels off at 35 moths`,
        `A curve that dips to a low point at 15°C, then rises`,
        `A curve that rises to a peak at 15°C, then falls`,
      ],
      correctAnswer: 3,
      explanation: `The counts go up to 35 at 15°C and then down to 21 and 7, so the graph rises to a peak at 15°C and falls. The steady line and the leveling curve both ignore the last two nights, where the count drops. The dip has the shape upside down: 35 is the largest value in the table, not the smallest.`,
    },
  ],
}
