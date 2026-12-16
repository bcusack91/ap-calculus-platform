export const lessonData = {
  topicSlug: 'act-science-experimental-design-thirty-plus-act',
  sections: [
    {
      id: 'sedt1-labels',
      type: 'text' as const,
      content: `# Experimental Design: 30+

**Part 1 of 3 — Variables, Claims and Controls**

Reminder: independent = values the researcher **set**, dependent = values **recorded**, controlled = kept the same.

### Label from the procedure, never the layout

The ACT flips layouts on purpose: depth on a vertical axis, the chosen variable in the right-hand column. Time is the usual twist. If a student **chose** the temperatures 40, 50 and 60°C and wrote down the time each was reached, temperature is independent and time is **dependent**, even with time on the x-axis.

### Claims about what a design shows

Stem: "A student claims the results show how X affects Y. Is the student correct?" Run two checks.
1. **Did X vary?** If X had one value in every trial, the experiment says nothing about X, however striking the data.
2. **Is "later" really time?** Trial number is not elapsed time. Rows lower in a table are not later moments unless time was the variable.

### Worked example

A technician measured the current through copper wires.

| Trial | Wire length (m) | Voltage (V) | Current (A) |
|---|---|---|---|
| 1 | 1 | 6 | 6.0 |
| 2 | 2 | 6 | 3.0 |
| 3 | 3 | 6 | 2.0 |

*A student claims the results show how current depends on voltage. Is the student correct?*

- Yes, because the current changed from trial to trial
- Yes, because current depends on voltage in every circuit
- No, because the voltage was 6 V in every trial
- No, because the current was held constant

Voltage never varied, so the third choice is right. The first choice cites a real pattern, but it is caused by the length. The second is true physics that these data cannot show, and the fourth misreads a column that changes in every row.

### The trap

> Hard Yes/No items are decided by the reason. Test each reason against the design, not against what you know.`,
    },
    {
      id: 'sedt1-q1',
      type: 'quiz' as const,
      question: `A student heated 300 mL of water on a hot plate and started a stopwatch. The student recorded the stopwatch reading at the moment the thermometer first showed 40°C, 50°C, 60°C and 70°C. In Figure 1, time (s) is plotted on the x-axis and water temperature (°C) on the y-axis.

Which was the dependent variable, and why?`,
      options: [
        `Temperature, because it is plotted on the y-axis`,
        `Time, because it was read at chosen temperatures`,
        `Temperature, because it rose steadily on heating`,
        `Time, because one stopwatch timed every reading`,
      ],
      correctAnswer: 1,
      explanation: `The student chose the temperatures in advance and recorded the time at which each was reached, so time is the dependent variable despite sitting on the x-axis. Picking temperature because of the y-axis labels by layout, not by procedure. Temperature rising is true but does not make it the recorded result, and using one stopwatch is a constant, not a reason for being dependent.`,
    },
    {
      id: 'sedt1-q2',
      type: 'quiz' as const,
      question: `A student added baking soda to 50 mL of vinegar in a flask and collected the gas produced.

| Trial | Baking soda (g) | Vinegar temperature (°C) | Gas collected (mL) |
|---|---|---|---|
| 1 | 1 | 22 | 120 |
| 2 | 2 | 22 | 235 |
| 3 | 3 | 22 | 350 |
| 4 | 4 | 22 | 360 |

A classmate claims the results show that warmer vinegar produces more gas. Is the classmate correct?`,
      options: [
        `Yes, because the gas volume rose from trial to trial`,
        `Yes, because the reaction warmed the vinegar as it ran`,
        `No, because the gas volume was the same in every trial`,
        `No, because the vinegar was at 22°C in every trial`,
      ],
      correctAnswer: 3,
      explanation: `The vinegar temperature was 22°C in every trial, so the experiment cannot show any effect of warmer vinegar. The rise in gas comes from the added baking soda, so "the gas volume rose" credits the wrong variable. "The reaction warmed the vinegar" states something the table never measured, and "the gas volume was the same" misreads the gas column, which changes in every row.`,
    },
    {
      id: 'sedt1-controls',
      type: 'text' as const,
      content: `### The control that matches

An untreated group is not always the right control. When the treatment comes bundled with something else (surgery, an injection, a solvent, extra handling), the best control gets **everything except the one ingredient** being tested.

- **Sham control:** the same surgery or procedure with the key step left out.
- **Vehicle control:** the solvent alone, when a drug is dissolved in it.

With three or more groups, list what differs for each pair. The pair that differs in **only** the factor the stem names is the answer.

### Worked example

> To test whether a compound dissolved in alcohol slows bacterial growth, a microbiologist set up Dish 1 (compound in alcohol), Dish 2 (alcohol only) and Dish 3 (nothing added).

*Which comparison shows the effect of the compound alone?*

- Dishes 1 and 2 differ in the compound only. **Answer.**
- Dishes 1 and 3 differ in the compound and the alcohol. Alcohol kills bacteria too, so this pair is confounded.
- Dishes 2 and 3 show the effect of the alcohol alone, the answer to a different stem.

### Hidden reasons for a step

"Why did the researchers use a new sample each time?" or "Why did they wait 10 minutes?" Ask what an **invisible** leftover could do. A reused part may be stretched, weakened, contaminated or warmed with no visible sign, and the next result would be blamed on the wrong variable. The right answer names that hidden change; wrong answers add a variable or claim a false side effect.

> A tester launched a foam dart with a fresh rubber band for every trial, even when the old band looked fine. Reason: a band stretched by one launch may be weaker on the next, so a shorter flight could be blamed on the dart design.

### The trap

> "No treatment" feels like the control, but the best control matches the treated group in every way but one.`,
    },
    {
      id: 'sedt1-q3',
      type: 'quiz' as const,
      question: `Researchers tested whether a hormone speeds wound healing in mice. The hormone was dissolved in salt water and given by injection. Group A received injections of the hormone in salt water, Group B received injections of salt water only, and Group C received no injections. All mice had identical small wounds, and the days until each wound closed were recorded.

Comparing which groups best shows the effect of receiving injections of salt water, apart from any effect of the hormone?`,
      options: [`Groups B and C`, `Groups A and B`, `Groups A and C`, `Group A before and after`],
      correctAnswer: 0,
      explanation: `Groups B and C differ only in whether salt water was injected, and neither got the hormone, so their difference is the effect of the injections themselves. Groups A and B isolate the hormone, which answers the usual stem rather than this one. Groups A and C differ in both the injection and the hormone, and Group A alone has no comparison group, since wounds close over time anyway.`,
    },
    {
      id: 'sedt1-q4',
      type: 'quiz' as const,
      question: `A student dropped a squash ball from 1 m onto four different floor surfaces and measured the height of its first bounce. Before every drop, the student placed the ball in a 20°C water bath for 5 minutes and then dried it.

What is the most likely reason for this step?`,
      options: [
        `To clean the ball so that it would bounce more evenly`,
        `To make temperature the independent variable of the test`,
        `To start each drop with the ball at the same temperature`,
        `To make the ball heavier by letting it absorb some water`,
      ],
      correctAnswer: 2,
      explanation: `A ball warmed by handling or by earlier bounces could bounce differently, and the change would be blamed on the floor, so the bath sets the same starting temperature each time. Temperature was kept the same, which makes it a controlled variable, not the independent variable. The ball was dried after the bath, and a rubber ball does not absorb water, so the step was not about cleaning or added mass.`,
    },
  ],
}
