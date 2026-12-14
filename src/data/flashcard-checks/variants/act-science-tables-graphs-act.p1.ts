import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-tables-graphs-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Table 1 has columns for height at Day 10 (cm), height at Day 20 (cm) and leaves at Day 20. A question asks for the Day 20 height at a dose of 15 g. What are the three steps of the look-up?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students hung a 100 g mass from each of four springs.

| Spring | Stretch (cm) | Time for 10 bounces (s) |
|---|---|---|
| P | 2.0 | 4.1 |
| Q | 3.5 | 5.4 |
| R | 4.5 | 6.2 |
| S | 6.0 | 7.0 |

According to the table, how far did Spring R stretch, in millimeters?`,
        options: [r`4.5 mm`, r`45 mm`, r`6.2 mm`, r`60 mm`],
        correctAnswer: 1,
        explanation: r`The Spring R row and the stretch column meet at 4.5 cm, and the header's unit is cm, so the stretch is 4.5 × 10 = 45 mm. Answering 4.5 mm copies the number without checking the unit. Answering 6.2 mm reads the bounce-time column, and 60 mm converts the Spring S row.`,
      },
      {
        question: r`Four lamps were tested.

| Lamp | Power (W) | Light output (lumens) | Surface temperature (°C) |
|---|---|---|---|
| Incandescent | 60 | 800 | 120 |
| Halogen | 43 | 750 | 95 |
| Fluorescent | 14 | 800 | 45 |
| LED | 9 | 800 | 32 |

Asked for the surface temperature of the halogen lamp, a student answers 43°C. What did the student do?`,
        options: [
          r`Read the right column in the wrong row`,
          r`Read the correct cell of the table`,
          r`Read a number that is not in the table`,
          r`Read the right row in the wrong column`,
        ],
        correctAnswer: 3,
        explanation: r`The value 43 is in the halogen row but in the power column, so the student had the right row and the wrong column; the right cell reads 95°C. It is not the correct cell, and 43 does appear in the table. A wrong-row mistake would give another temperature, such as 120°C or 45°C.`,
      },
    ],
  },
  [r`A question gives a result ('the eggs took 14 days to hatch') and asks for the condition that produced it. How do you read the table?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students raised one end of a ramp to four heights and let a cart roll down it.

| Ramp height (cm) | Time to reach bottom (s) | Speed at bottom (m/s) |
|---|---|---|
| 10 | 2.8 | 1.4 |
| 20 | 2.4 | 2.0 |
| 30 | 1.6 | 2.4 |
| 40 | 1.4 | 2.8 |

According to the table, the cart reached a speed of 2.4 m/s at the bottom when the ramp height was:`,
        options: [r`10 cm`, r`20 cm`, r`30 cm`, r`40 cm`],
        correctAnswer: 2,
        explanation: r`Find 2.4 in the speed column: it is in the third row, and reading left gives a ramp height of 30 cm. Answering 20 cm finds 2.4 in the time column, the right number in the wrong column. Answering 40 cm or 10 cm takes the row where 2.8 sits in the speed column or the time column.`,
      },
      {
        question: r`A table lists the pH of a solution in its first column and the activity of an enzyme (units) in its second column. A question asks, "At what pH did the enzyme's activity reach 40 units?" Which method answers it?`,
        options: [
          r`Find 40 in the activity column, then read left to the pH.`,
          r`Find 40 in the pH column, then read across to the activity.`,
          r`Find the largest activity, then read left to the pH.`,
          r`Find pH 4.0, then read across to the activity column.`,
        ],
        correctAnswer: 0,
        explanation: r`The stem gives a result (40 units of activity) and asks for the condition, so this is a reverse look-up: find the number in its own column and read back to the condition. Looking for 40 in the pH column searches the wrong column, and reading across from pH 4.0 answers a different question. The largest activity is not 40 unless the table says so.`,
      },
    ],
  },
  [r`A column is headed 'Total mass of sediment in trap (g)' and reads 12, 33, 40 for Weeks 1 to 3. How much sediment entered during Week 3, and how do you know?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Gas from a reaction was collected in an upside-down cylinder.

| Time (min) | Total volume of gas collected (mL) |
|---|---|
| 0 | 0 |
| 1 | 18 |
| 2 | 30 |
| 3 | 38 |
| 4 | 42 |

How much gas was collected from 2 min to 3 min?`,
        options: [r`38 mL`, r`30 mL`, r`12 mL`, r`8 mL`],
        correctAnswer: 3,
        explanation: r`The column is a running total, so subtract: 38 − 30 = 8 mL. Answering 38 mL gives everything collected since the start, and 30 mL is the total at 2 min. Answering 12 mL is the gas collected from 1 min to 2 min, one interval too early.`,
      },
      {
        question: r`A sticky slide on a rooftop caught pollen grains. The slide was not cleaned during the day.

| Time | Total pollen grains caught |
|---|---|
| 8 a.m. | 120 |
| 10 a.m. | 340 |
| Noon | 610 |
| 2 p.m. | 790 |
| 4 p.m. | 860 |

How many pollen grains were caught from 10 a.m. to 2 p.m.?`,
        options: [r`450`, r`790`, r`270`, r`1,130`],
        correctAnswer: 0,
        explanation: r`Subtract the earlier total from the later one: 790 − 340 = 450 grains. Answering 790 gives every grain since the start of the day, and 1,130 adds the two totals. Answering 270 is only the 10 a.m. to noon interval.`,
      },
      {
        question: r`Salt crystals formed in a dish of evaporating seawater.

| Day | Total mass of crystals (g) |
|---|---|
| 1 | 4 |
| 2 | 10 |
| 3 | 22 |
| 4 | 28 |

The mass of crystals that formed during Day 3 was how many times the mass that formed during Day 2?`,
        options: [r`2.2 times`, r`2 times`, r`5.5 times`, r`1.2 times`],
        correctAnswer: 1,
        explanation: r`Subtract to get each day's amount: Day 2 added 10 − 4 = 6 g and Day 3 added 22 − 10 = 12 g, and 12 ÷ 6 = 2. Answering 2.2 times divides the totals, 22 ÷ 10. Answering 5.5 times divides 22 by 4, and 1.2 times divides the Day 3 amount by the Day 2 total.`,
      },
      {
        question: r`A compost bin's output was weighed each week, and the table gives the running total.

| Week | Total compost produced (g) |
|---|---|
| 1 | 800 |
| 2 | 2,300 |
| 3 | 3,500 |
| 4 | 4,100 |

How many kilograms of compost were produced during Week 2?`,
        options: [r`2.3 kg`, r`15 kg`, r`1.5 kg`, r`1.2 kg`],
        correctAnswer: 2,
        explanation: r`Week 2 added 2,300 − 800 = 1,500 g, and 1,500 g ÷ 1,000 = 1.5 kg. Answering 2.3 kg converts the running total instead of the week's amount. Answering 15 kg divides by 100 instead of 1,000, and 1.2 kg is the Week 3 amount.`,
      },
      {
        question: r`A counter at a fish ladder recorded the total number of salmon that had passed since June 1.

| Date | Total salmon passed |
|---|---|
| June 5 | 1,200 |
| June 10 | 2,900 |
| June 15 | 3,600 |

From June 15 to June 20, another 1,500 salmon passed. What total should the table show for June 20?`,
        options: [r`5,100`, r`1,500`, r`2,100`, r`2,200`],
        correctAnswer: 0,
        explanation: r`A running total adds each new amount to the last total: 3,600 + 1,500 = 5,100. Answering 1,500 writes the interval amount where a total belongs, and 2,100 subtracts it instead of adding. Answering 2,200 adds 1,500 to the June 10 to June 15 amount (700), not to the total.`,
      },
      {
        question: r`A gauge measured the total snowfall since 6 p.m.

| Time | Total snowfall (cm) |
|---|---|
| 8 p.m. | 4 |
| 10 p.m. | 13 |
| Midnight | 19 |
| 2 a.m. | 30 |
| 4 a.m. | 33 |

During which 2-hour interval did the most snow fall?`,
        options: [r`6 p.m. to 8 p.m.`, r`8 p.m. to 10 p.m.`, r`Midnight to 2 a.m.`, r`2 a.m. to 4 a.m.`],
        correctAnswer: 2,
        explanation: r`Subtract each total from the next: 4, 9, 6, 11 and 3 cm. The most, 11 cm, fell from midnight to 2 a.m. The 2 a.m. to 4 a.m. interval ends with the largest total but added only 3 cm. The 8 p.m. to 10 p.m. interval added 9 cm, the second most.`,
      },
    ],
  },
  [r`A table cell reads 'ND' and another value carries an asterisk (*). What must you do before you answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Four trees were tapped for sap.

| Tree | Sap collected (L) | Sugar in sap (%) |
|---|---|---|
| Maple 1 | 12 | 2.5 |
| Maple 2 | 9 | 3.1 |
| Birch 1 | 15* | 0.9 |
| Birch 2 | 11 | 1.2 |

*Collected over 2 days. All other trees were tapped for 1 day.

Based on the table, which tree gave the most sap in one day?`,
        options: [r`Maple 1`, r`Maple 2`, r`Birch 1`, r`Birch 2`],
        correctAnswer: 0,
        explanation: r`The note says Birch 1's 15 L took 2 days, which is 7.5 L per day. The other trees were tapped for 1 day, so Maple 1, with 12 L, gave the most in a day. Birch 1 is the answer only if the asterisk is ignored. Maple 2 has the sweetest sap, the wrong column, and Birch 2 gave 11 L.`,
      },
      {
        question: r`Tap water from four homes was tested for lead.

| Home | Lead (µg/L) |
|---|---|
| A | 3.2 |
| B | 1.4 |
| C | ND |
| D | 0.8 |

ND = not detected (less than 0.5 µg/L).

Which statement about the water from Home C is supported by the table?`,
        options: [
          r`It had exactly 0 µg/L of lead.`,
          r`Its water was never tested for lead.`,
          r`It had less than 0.5 µg/L of lead.`,
          r`It had the most lead of the four homes.`,
        ],
        correctAnswer: 2,
        explanation: r`The note defines ND as not detected, less than 0.5 µg/L, so the level was below that limit. "Exactly 0" claims more than the note says, since a small amount could be present. ND does not mean the water was untested, and a level below 0.5 µg/L is the least, not the most.`,
      },
    ],
  },
  [r`'Of the wells deeper than 30 m, which had the highest nitrate level?' In what order do you work, and does a well exactly 30 m deep count?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The table gives data for eight towns.

| Town | Elevation (m) | Mean July temperature (°C) |
|---|---|---|
| Q | 1,000 | 18 |
| R | 1,500 | 17 |
| S | 2,200 | 14 |
| T | 1,200 | 23 |
| U | 800 | 16 |
| V | 1,400 | 21 |
| W | 1,100 | 24 |
| X | 600 | 26 |

Of the towns higher than 1,000 m, how many had a mean July temperature below 20°C?`,
        options: [r`2`, r`3`, r`4`, r`5`],
        correctAnswer: 0,
        explanation: r`Cross out the towns at 1,000 m or lower first: Q (exactly 1,000 m is not higher), U and X. Of R, S, T, V and W, only R at 17°C and S at 14°C are below 20°C, so the answer is 2. Answering 3 keeps Town Q, 4 counts every town below 20°C whatever its elevation, and 5 stops after the elevation condition.`,
      },
      {
        question: r`A question asks, "Of the trials run at 30°C or warmer, which had the shortest reaction time?" A student scans the whole reaction-time column, finds the shortest time, and gives that trial. Why might the answer be wrong?`,
        options: [
          r`Trials at exactly 30°C must be crossed out first.`,
          r`The shortest time may be in a trial below 30°C.`,
          r`The column should be scanned from the bottom up.`,
          r`The shortest time is always in the warmest trial.`,
        ],
        correctAnswer: 1,
        explanation: r`The student never applied the condition, so the shortest time in the whole column may belong to a trial run below 30°C, which the question excludes. Crossing out trials at exactly 30°C is wrong, because "30°C or warmer" includes them. The direction of the scan does not matter, and the warmest trial need not have the shortest time.`,
      },
    ],
  },
  [r`An axis is labeled 0, 20, 40, 60 with one unlabeled gridline between each pair of labels. What is one gridline worth, and what does a point halfway between the 40 and 50 gridlines read?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A line graph shows the pH of a pond over one day. The y-axis is labeled 4.0, 5.0, 6.0 and 7.0, with one unlabeled gridline between each pair of labels. At 9 a.m., the line is halfway between the 5.0 label and the unlabeled gridline just above it.

According to the graph, the pH at 9 a.m. was:`,
        options: [r`5.05`, r`5.1`, r`5.25`, r`5.5`],
        correctAnswer: 2,
        explanation: r`One unlabeled gridline splits each 1.0 step in two, so each gridline is worth 0.5 and the gridline above 5.0 is 5.5. Halfway between 5.0 and 5.5 is 5.25. Answering 5.5 reads the gridline itself, and 5.05 and 5.1 treat the gridlines as 0.1 or 0.2 apart.`,
      },
      {
        question: r`A line graph shows a car engine warming up. The x-axis is time (min), labeled 0, 30, 60 and 90, with two evenly spaced unlabeled gridlines between each pair of labels. The engine reached 90°C where the line crosses the first unlabeled gridline after the 60 label.

According to the graph, when did the engine reach 90°C?`,
        options: [r`61 min`, r`70 min`, r`75 min`, r`90 min`],
        correctAnswer: 1,
        explanation: r`Two unlabeled gridlines split each 30 min into three steps of 10 min, so the first gridline after 60 is 70 min. Answering 75 min splits the 30 min into halves of 15, and 61 min counts each gridline as 1 min. Answering 90 min copies the temperature onto the time axis.`,
      },
      {
        question: r`A line graph shows the height of a weather balloon. The y-axis is height (m), labeled 0, 1,000, 2,000 and 3,000, with three evenly spaced unlabeled gridlines between each pair of labels. At 12 min, the line is on the third unlabeled gridline above the 2,000 label.

According to the graph, the balloon's height at 12 min was:`,
        options: [r`2,750 m`, r`2,003 m`, r`2,300 m`, r`3,000 m`],
        correctAnswer: 0,
        explanation: r`Three unlabeled gridlines split each 1,000 m into four steps of 250 m, so the third gridline above 2,000 is 2,750 m. Answering 3,000 m divides by the 3 lines instead of the 4 spaces (about 333 m each). Answering 2,300 m counts each gridline as 100 m, and 2,003 m counts each as 1 m.`,
      },
      {
        question: r`A line graph shows a culture of yeast. The y-axis is titled "Cells (thousands per mL)" and is labeled 0, 4, 8 and 12, with one unlabeled gridline between each pair of labels. At 6 h, the point lies halfway between the 8 label and the unlabeled gridline just above it.

According to the graph, the number of cells at 6 h was:`,
        options: [r`9 cells per mL`, r`900 cells per mL`, r`9,000 cells per mL`, r`10,000 cells per mL`],
        correctAnswer: 2,
        explanation: r`Each gridline is worth 2, so the gridline above 8 is 10 and halfway between is 9. The axis title says thousands, so the reading is 9,000 cells per mL. Answering 9 ignores "thousands" in the title, 900 uses hundreds, and 10,000 reads the gridline instead of the halfway point.`,
      },
      {
        question: r`A line graph shows the sound level near a speaker. The y-axis is sound level (dB), labeled 0, 40, 80 and 120, with three evenly spaced unlabeled gridlines between each pair of labels. At 2 m, the point is halfway between the first and second unlabeled gridlines above the 40 label.

According to the graph, the sound level at 2 m was:`,
        options: [r`41.5 dB`, r`55 dB`, r`60 dB`, r`65 dB`],
        correctAnswer: 1,
        explanation: r`Three unlabeled gridlines split each 40 dB into four steps of 10 dB, so the first and second gridlines above 40 are 50 and 60, and halfway between is 55 dB. Answering 60 dB divides 40 by the 3 lines (about 13.3 dB each). Answering 65 dB reads between the second and third gridlines, and 41.5 dB counts each gridline as 1.`,
      },
      {
        question: r`Figure 1 is a bar graph of the mean mass of seeds eaten by a finch each hour. The y-axis has gridlines every 0.2 g, labeled 0, 0.2, 0.4 and so on up to 2.0. The bar for one finch ends halfway between the 1.4 and 1.6 gridlines.

According to Figure 1, that finch ate a mean mass per hour of:`,
        options: [r`1.6 g`, r`1.45 g`, r`1.4 g`, r`1.5 g`],
        correctAnswer: 3,
        explanation: r`The gridlines are 0.2 g apart, and halfway between 1.4 and 1.6 is 1.5 g. Answering 1.45 g treats the gridlines as 0.1 g apart. Answering 1.4 g rounds down to the lower gridline, and 1.6 g rounds up to the higher one.`,
      },
    ],
  },
  [r`A bar graph shows two bars for each soil: the key says dark bars are plants watered daily and light bars are plants watered weekly. A question asks about weekly watering. What do you check first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a bar graph of the mean height (cm) of corn plants on three farms. Each farm has two bars: the key shows that black bars are fields with irrigation and white bars are fields without irrigation.

- Farm 1: the black bar ends at 180; the white bar ends at 150.
- Farm 2: the black bar ends at 160; the white bar ends at 170.
- Farm 3: the black bar ends at 200; the white bar ends at 120.

According to Figure 1, on which farm were the plants without irrigation taller than the plants with irrigation?`,
        options: [r`Farm 1 only`, r`Farm 2 only`, r`Farm 3 only`, r`Farms 1 and 3`],
        correctAnswer: 1,
        explanation: r`The key says white bars are fields without irrigation. Only on Farm 2 is the white bar (170) taller than the black bar (160). Answering Farms 1 and 3 swaps the key, since on those farms the black bars are the taller ones. Farm 1 only and Farm 3 only are each half of that swapped answer.`,
      },
      {
        question: r`Figure 1 is a bar graph of the number of frogs heard calling at two lakes in three months. Each month has two bars: the key shows that gray bars are Lake North and white bars are Lake South. In April the gray bar ends at 6 and the white bar at 11. In May the gray bar ends at 9 and the white bar at 14. In June the gray bar ends at 12 and the white bar at 8.

A student reports that 14 frogs were heard at Lake North in May. What did the student do?`,
        options: [
          r`Read the other lake's bar in the right month`,
          r`Read the right lake's bar in the wrong month`,
          r`Read the right bar but misjudged the scale`,
          r`Read the correct bar for Lake North in May`,
        ],
        correctAnswer: 0,
        explanation: r`Lake North is the gray bar, which reads 9 in May; the 14 is the white May bar, Lake South. So the student read the right month but the other lake's bar. No gray bar in any month reads 14, so it is not a wrong-month reading, and no scale was misjudged since every bar ends on a whole value.`,
      },
    ],
  },
  [r`On a scatterplot of body mass (x-axis) against heart rate (y-axis), what does one dot stand for, and how do you answer 'How many animals heavier than 10 kg had a rate above 72?'`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a scatterplot of latitude (°N) on the x-axis against mean yearly temperature (°C) on the y-axis for six weather stations. The dots are at (10, 27), (20, 25), (30, 19), (40, 13), (50, 6) and (60, −1).

According to Figure 1, what does the dot at (30, 19) stand for?`,
        options: [
          r`Thirty stations with a mean of 19°C`,
          r`One station at 19°N with a mean of 30°C`,
          r`The mean of all the stations at 30°N`,
          r`One station at 30°N with a mean of 19°C`,
        ],
        correctAnswer: 3,
        explanation: r`Each dot is one station: read down for x (latitude, 30°N) and across for y, a temperature of 19°C. "One station at 19°N with a mean of 30°C" swaps the axes. A dot is not a count of stations, and it is not an average of a group of stations either.`,
      },
      {
        question: r`Figure 1 is a scatterplot of body mass (kg) on the x-axis against daily food eaten (g) on the y-axis for eight dogs. The dots are at (5, 150), (8, 220), (12, 260), (15, 380), (20, 420), (25, 390), (30, 560) and (35, 500).

According to Figure 1, how many dogs with a mass of at most 20 kg ate more than 250 g of food per day?`,
        options: [r`2`, r`3`, r`5`, r`6`],
        correctAnswer: 1,
        explanation: r`"At most 20 kg" keeps the dots at 5, 8, 12, 15 and 20 kg. Of those, the dogs eating 260, 380 and 420 g are above 250 g, so the answer is 3. Answering 2 leaves out the 20 kg dog, 5 stops after the mass condition, and 6 counts every dog above 250 g whatever its mass.`,
      },
    ],
  },
  [r`One graph has a solid, a dashed and a dotted line for three groups, all read on the same axes. How do you compare the groups at one time, and what does a point where two lines cross tell you?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a line graph of time (years) against the number of fish of three species in a lake, all read on the same axes. The key shows a solid line for trout, a dashed line for perch and a dotted line for bass.

- Solid line: 300 in Year 2, 250 in Year 4, 180 in Year 6.
- Dashed line: 150 in Year 2, 230 in Year 4, 400 in Year 6.
- Dotted line: 200 in Year 2, 260 in Year 4, 210 in Year 6.

According to Figure 1, which species had the most fish in Year 4, and how many?`,
        options: [r`Trout, 250`, r`Perch, 400`, r`Bass, 260`, r`Trout, 300`],
        correctAnswer: 2,
        explanation: r`Stay at Year 4 and move straight up: trout 250, perch 230 and bass 260, so bass had the most. Trout, 300 is the leader in Year 2, and Perch, 400 is the leader in Year 6, both at the wrong time. Trout, 250 is the right year but the second-highest line.`,
      },
      {
        question: r`Two metal blocks were heated and then left to cool. Figure 1 is a line graph of time (min) against temperature (°C) for both blocks, read on the same axes. The solid line (copper block) and the dashed line (iron block) cross at 15 min, at 40°C.

Which statement is supported by the crossing point?`,
        options: [
          r`At 15 min, both blocks were at 40°C.`,
          r`Both blocks stayed at 40°C for 15 min.`,
          r`At 15 min, both blocks stopped cooling.`,
          r`At 15 min, one block was 40°C warmer.`,
        ],
        correctAnswer: 0,
        explanation: r`Where two lines on the same axes cross, the two values are equal at that x-value, so both blocks were at 40°C at 15 min. A crossing is a single moment, not a period of 15 min. It says nothing about the blocks stopping cooling, and a 40°C gap is the opposite of equal values.`,
      },
    ],
  },
  [r`A graph has a left y-axis in °C for the solid line and a right y-axis in mg/L for the dashed line. How do you read a value on the dashed line?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 shows a plant in a greenhouse. The solid line is carbon dioxide level, read on the left axis (ppm, from 300 to 500). The dashed line is growth rate, read on the right axis (mm/day, from 0 to 10). At noon, the dashed line is level with the 400 mark on the left axis and the 5 mark on the right axis. The solid line is level with the 450 mark on the left axis and the 7.5 mark on the right axis.

According to Figure 1, the plant's growth rate at noon was:`,
        options: [r`7.5 mm/day`, r`400 mm/day`, r`450 mm/day`, r`5 mm/day`],
        correctAnswer: 3,
        explanation: r`Growth rate is the dashed line, and it belongs to the right axis, where it reads 5 mm/day. Answering 400 reads the dashed line against the left axis. Answering 7.5 reads the solid line on the right axis, and 450 reads the solid line on the left axis, which is the carbon dioxide level.`,
      },
      {
        question: r`Figure 1 shows one afternoon at a weather station. The solid line is temperature, read on the left axis, which has gridlines every 5°C. The dashed line is relative humidity, read on the right axis, which has gridlines every 10%. From 1 p.m. to 5 p.m., the solid line rises by 2 gridlines and the dashed line also rises by 2 gridlines.

Which statement is supported by Figure 1?`,
        options: [
          r`Both rose by 10 units from 1 p.m. to 5 p.m.`,
          r`Temperature rose 10°C and humidity rose 20%.`,
          r`Both rose by 20 units from 1 p.m. to 5 p.m.`,
          r`Temperature rose 20°C and humidity rose 10%.`,
        ],
        correctAnswer: 1,
        explanation: r`Each line is read on its own axis: 2 gridlines of 5°C is 10°C, and 2 gridlines of 10% is 20%. "Both rose by 10" and "both rose by 20" assume the same distance on the page means the same number on both axes. The last statement reads each line against the other line's axis.`,
      },
    ],
  },
  [r`A passage has two graphs with the same axes, and the stem does not say which figure to use. How do you pick the right one?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A study of a pond has four line graphs, each with time of day on the x-axis. Figure 1 shows water temperature (°C) at the surface, Figure 2 shows water temperature (°C) 3 m below the surface, Figure 3 shows dissolved oxygen (mg/L) at the surface, and Figure 4 shows dissolved oxygen (mg/L) 3 m below the surface.

To find the oxygen level 3 m below the surface at noon, a student should read:`,
        options: [r`Figure 1`, r`Figure 2`, r`Figure 3`, r`Figure 4`],
        correctAnswer: 3,
        explanation: r`Match the quantity and units first: oxygen in mg/L is plotted in Figures 3 and 4. Then check the condition, 3 m below the surface, which is Figure 4. Figure 3 is oxygen at the surface, and Figures 1 and 2 plot temperature in °C, the wrong quantity.`,
      },
      {
        question: r`Bacteria were spread on plates containing different amounts of an antibiotic, and the colonies were counted twice. Figure 1 (counted after 48 h) and Figure 2 (counted after 24 h) are both bar graphs of antibiotic concentration (mg/L) against number of colonies.

- Figure 1: 90 colonies at 0 mg/L, 41 at 2 mg/L, 6 at 4 mg/L.
- Figure 2: 52 colonies at 0 mg/L, 17 at 2 mg/L, 2 at 4 mg/L.

Based on the figures, how many colonies were counted on the 2 mg/L plate after 24 h?`,
        options: [r`17 colonies`, r`41 colonies`, r`52 colonies`, r`2 colonies`],
        correctAnswer: 0,
        explanation: r`The condition "after 24 h" is in the caption of Figure 2, the second figure on the page, and at 2 mg/L it reads 17 colonies. Answering 41 reads the right bar in Figure 1, the 48 h count. Answering 52 reads Figure 2 at 0 mg/L, and 2 reads Figure 2 at 4 mg/L.`,
      },
    ],
  },
  [r`A stem describes a result ('began at 1.5 V and was still above 1.1 V after 10 h') and asks which brand it fits. How do you test the choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Students tested four materials for blocking sound.

| Material | Thickness (cm) | Sound blocked (dB) | Mass per m² (kg) |
|---|---|---|---|
| Foam | 5 | 18 | 1.2 |
| Cork | 3 | 22 | 3.0 |
| Rubber | 2 | 25 | 6.5 |
| Felt | 4 | 15 | 2.1 |

A builder wants a material "less than 4 cm thick that blocks more than 20 dB and has a mass under 5 kg per m²." Based on the table, which material fits?`,
        options: [r`Foam`, r`Cork`, r`Rubber`, r`Felt`],
        correctAnswer: 1,
        explanation: r`Test each fact. Less than 4 cm: cork and rubber pass, while foam (5 cm) and felt (exactly 4 cm) fail. More than 20 dB: cork and rubber pass. Under 5 kg per m²: cork (3.0) passes and rubber (6.5) fails. Rubber passes the first two facts and fails the last one.`,
      },
      {
        question: r`Figure 1 is a line graph of the number of deer in a herd: 120 in 2015, 180 in 2017, 240 in 2019 and 200 in 2021.

Which description of the herd is fully supported by Figure 1?`,
        options: [
          r`It doubled from 2015 to 2017 and then fell.`,
          r`It tripled from 2015 to 2019 and then fell.`,
          r`It doubled from 2015 to 2019 and then fell.`,
          r`It rose in every year shown, ending at 200.`,
        ],
        correctAnswer: 2,
        explanation: r`Test each fact: 120 to 240 is a doubling from 2015 to 2019, and the herd then fell to 200 in 2021, so both facts hold. From 2015 to 2017 it went from 120 to 180, which is not a doubling. Tripling would need 360, and the herd did not rise in every year, since it fell after 2019.`,
      },
    ],
  },
  [r`A diagram has temperature on the x-axis and pressure on the y-axis, with regions labeled 'liquid' and 'gas'. How do you find the state at 200°C and 50 atm?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a diagram for a metal alloy with percent tin on the x-axis and temperature (°C) on the y-axis. Labeled regions show "solid", "partly melted" and "liquid". At 20% tin, the solid region covers temperatures below 180°C, partly melted covers 180°C to 260°C, and liquid covers temperatures above 260°C. At 60% tin, solid covers temperatures below 180°C, partly melted covers 180°C to 190°C, and liquid covers temperatures above 190°C.

According to Figure 1, which of the following samples is fully liquid?`,
        options: [r`20% tin at 220°C`, r`60% tin at 170°C`, r`60% tin at 220°C`, r`20% tin at 170°C`],
        correctAnswer: 2,
        explanation: r`Place each point from both coordinates. At 60% tin, 220°C is above 190°C, so it is in the liquid region. At 20% tin, 220°C is between 180°C and 260°C, which is only partly melted; calling it liquid uses the 60% boundary. Both samples at 170°C are below 180°C, in the solid region.`,
      },
      {
        question: r`Figure 1 is a diagram with temperature (°C) on the x-axis and salt in the water (%) on the y-axis. Labeled regions tell whether a kind of bacteria "grows", "survives but does not grow" or "dies". At 30°C, "grows" covers 0% to 6% salt, "survives" covers 6% to 12%, and "dies" covers values above 12%. At 50°C, "survives" covers 0% to 3% salt and "dies" covers values above 3%.

A sample at 30°C with 5% salt is warmed to 50°C, and its salt stays at 5%. According to Figure 1, the bacteria:`,
        options: [
          r`grow at first, then die.`,
          r`grow the whole time.`,
          r`survive at first, then die.`,
          r`grow at first, then only survive.`,
        ],
        correctAnswer: 0,
        explanation: r`Place both points. At 30°C, 5% salt is in the "grows" region; at 50°C, 5% is above 3%, in the "dies" region. "Grow the whole time" uses the 30°C boundaries for both points. "Then only survive" places 5% in the 0% to 3% band, and "survive at first" misplaces the starting point.`,
      },
    ],
  },
  [r`A graph of lake temperature puts depth (m) on the vertical axis, with 0 m at the top. Where on the page is the surface, and where is the deepest water?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 shows the salt content of seawater at different depths. Depth (m) is on the vertical axis, with 0 m at the top of the axis and 1,000 m at the bottom, and gridlines every 200 m. The curve reaches its lowest salt content two gridlines above the bottom of the axis.

According to Figure 1, the lowest salt content was found at a depth of:`,
        options: [r`400 m`, r`600 m`, r`800 m`, r`200 m`],
        correctAnswer: 1,
        explanation: r`The axis is reversed: the bottom is 1,000 m, and each gridline up is 200 m shallower, so two gridlines above the bottom is 600 m. Answering 400 m reads it like an ordinary axis, counting up from 0 at the bottom. Answering 800 m counts only one gridline, and 200 m counts two gridlines down from the top.`,
      },
      {
        question: r`Figure 1 shows the age of the ice in a core drilled from a glacier. Depth (m) is on the vertical axis, with 0 m at the top of the axis and 300 m at the bottom. Age (years) is on the horizontal axis. The curve passes through 2,000 years at a depth of 100 m and 9,000 years at a depth of 250 m.

Where on the graph is the point for the oldest ice shown?`,
        options: [
          r`Near the top of the graph`,
          r`Near the left edge of the graph`,
          r`Exactly in the middle of the graph`,
          r`Near the bottom of the graph`,
        ],
        correctAnswer: 3,
        explanation: r`The oldest ice shown, 9,000 years, is at 250 m, and on a reversed depth axis greater depth is lower on the page, so the point is near the bottom. "Near the top" treats the axis as ordinary, with depth increasing upward. The oldest ice has the largest age, so it is toward the right, not the left edge, and 250 m is not the middle of the axis.`,
      },
    ],
  },
  [r`A log-scale axis has evenly spaced gridlines labeled 1, 10, 100, 1,000. What does each step up one gridline do to the value, and how many times larger is the fourth gridline than the second?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Figure 1 is a bar graph of the number of seeds made by one plant of each of five species. The y-axis is a log scale with evenly spaced gridlines labeled 1, 10, 100, 1,000 and 10,000. The bar for the poppy plant ends two gridlines above the gridline labeled 10.

According to Figure 1, how many seeds did the poppy plant make?`,
        options: [r`12`, r`20`, r`100`, r`1,000`],
        correctAnswer: 3,
        explanation: r`Each step up multiplies by 10: one gridline above 10 is 100, and two gridlines above is 1,000. Answering 12 adds 1 per gridline, and 20 adds 10 once. Answering 100 counts only one step.`,
      },
      {
        question: r`Figure 1 shows the concentration of a medicine in the blood over 12 hours. The y-axis is a log scale with evenly spaced gridlines labeled 0.1, 1, 10 and 100 (mg/L). The curve starts on the 100 gridline and ends on the 1 gridline.

By what factor did the concentration fall?`,
        options: [r`100 times`, r`2 times`, r`20 times`, r`99 times`],
        correctAnswer: 0,
        explanation: r`The curve fell two gridline steps, and each step is a factor of 10, so the concentration fell by 10 × 10 = 100 times, from 100 mg/L to 1 mg/L. Answering 2 times counts the steps as single units, and 20 times multiplies the number of steps by 10. Answering 99 times subtracts the two values instead of dividing.`,
      },
      {
        question: r`Figure 1 is a bar graph of the mass of one seed from each of five plants. The y-axis is a log scale with evenly spaced gridlines labeled 0.001, 0.01, 0.1 and 1 (g). The bar for the sunflower seed ends two gridlines above the 0.001 gridline.

According to Figure 1, what is the mass of the sunflower seed in milligrams?`,
        options: [r`0.1 mg`, r`3 mg`, r`100 mg`, r`10 mg`],
        correctAnswer: 2,
        explanation: r`Two steps up from 0.001 g is 0.001 × 10 × 10 = 0.1 g, and 0.1 g × 1,000 = 100 mg. Answering 0.1 mg skips the unit conversion, and 10 mg counts only one step (0.01 g). Answering 3 mg adds 0.001 g per gridline, as if the scale were even.`,
      },
      {
        question: r`A log-scale axis has evenly spaced gridlines labeled 1, 10, 100, 1,000 and so on. A value of 1,000,000 lies how many gridlines above the gridline labeled 100?`,
        options: [r`3 gridlines`, r`4 gridlines`, r`6 gridlines`, r`10,000 gridlines`],
        correctAnswer: 1,
        explanation: r`Each gridline up multiplies by 10: 100 to 1,000 to 10,000 to 100,000 to 1,000,000 is 4 steps. Answering 6 gridlines counts the zeros in 1,000,000, which measures from the gridline labeled 1. Answering 3 is one step short, and 10,000 is the factor between the values, not the number of steps.`,
      },
      {
        question: r`Figure 1 compares the intensity of everyday sounds, in relative units. The y-axis is a log scale with evenly spaced gridlines labeled 1, 10, 100 and so on up to 10,000,000. The bar for a whisper ends on the 100 gridline, and the bar for a jet engine ends 5 gridlines higher.

The jet engine's sound is how many times as intense as the whisper's?`,
        options: [r`5 times`, r`50 times`, r`10,000 times`, r`100,000 times`],
        correctAnswer: 3,
        explanation: r`Five steps up multiply by 10 five times: 10 × 10 × 10 × 10 × 10 = 100,000. Answering 5 times counts the gridlines as single units, and 50 times multiplies the number of steps by 10. Answering 10,000 times counts only four steps.`,
      },
      {
        question: r`Algae cells were counted in water from two ponds and plotted on a log scale whose evenly spaced gridlines are labeled 10, 100, 1,000, 10,000, 100,000 and 1,000,000 (cells per liter). Pond 1 plots on the 1,000 gridline. Pond 2 held 100 times as many algae cells per liter as Pond 1.

Pond 2 plots on the gridline labeled:`,
        options: [r`1,100 per liter`, r`10,000 per liter`, r`1,000,000 per liter`, r`100,000 per liter`],
        correctAnswer: 3,
        explanation: r`100 times is 10 × 10, two steps up from 1,000: 1,000 × 100 = 100,000 per liter. Answering 1,100 adds 100 instead of multiplying, and that value is not even a gridline. Answering 10,000 goes up one step, and 1,000,000 goes up three.`,
      },
    ],
  },
  [r`A stacked bar runs from 0% to 100%: sand from 0% to 40%, silt from 40% to 70%, clay from 70% to 100%. What percent of the soil is silt?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A single stacked bar shows the elements in the human body by mass, from 0% to 100%. From the bottom, oxygen runs from 0% to 65%, carbon from 65% to 83%, hydrogen from 83% to 93%, and all other elements from 93% to 100%.

According to the bar, what percent of the body's mass is carbon?`,
        options: [r`18%`, r`83%`, r`65%`, r`10%`],
        correctAnswer: 0,
        explanation: r`A segment's value is its top minus its bottom: 83 − 65 = 18%. Answering 83% reads the top edge of the carbon segment, which includes the oxygen below it. Answering 65% reads the bottom edge, the oxygen value, and 10% is the hydrogen segment.`,
      },
      {
        question: r`A stacked bar shows the makeup of 100 g of a breakfast food. From the bottom, water runs from 0 to 60 g, carbohydrate from 60 to 85 g, protein from 85 to 95 g, and fat from 95 to 100 g.

Based on the bar, how much protein is in 300 g of the food?`,
        options: [r`10 g`, r`30 g`, r`95 g`, r`285 g`],
        correctAnswer: 1,
        explanation: r`Protein is 95 − 85 = 10 g in each 100 g, so 300 g holds 3 × 10 = 30 g. Answering 10 g forgets to scale up to 300 g. Answering 95 g reads the top edge of the protein segment, and 285 g scales that top edge by 3.`,
      },
      {
        question: r`A 60 mL tube of muddy water was left to settle, and a stacked bar shows the layers. From the bottom, sand runs from 0 to 12 mL, silt from 12 to 30 mL, clay from 30 to 38 mL, and clear water from 38 to 60 mL.

According to the bar, what volume of the tube is silt and clay together?`,
        options: [r`38 mL`, r`18 mL`, r`26 mL`, r`8 mL`],
        correctAnswer: 2,
        explanation: r`Silt and clay together run from the bottom of the silt (12 mL) to the top of the clay (38 mL): 38 − 12 = 26 mL. Answering 38 mL reads the top edge and includes the sand below. Answering 18 mL is silt alone, and 8 mL is clay alone.`,
      },
      {
        question: r`A stacked bar shows the trash a city threw away, by percent of mass. Paper is the bottom segment, from 0% to 28%. Food waste is the next segment up and makes up 22% of the trash.

At what value does the top of the food waste segment lie?`,
        options: [r`22%`, r`6%`, r`72%`, r`50%`],
        correctAnswer: 3,
        explanation: r`Each segment starts where the one below it ends, so food waste runs from 28% to 28 + 22 = 50%. Answering 22% takes the segment's size as its top edge, and 6% subtracts the two percents. Answering 72% is everything above the paper segment.`,
      },
      {
        question: r`A stacked bar shows the energy a house used in one year (kWh). From the bottom, heating runs from 0 to 6,000, water heating from 6,000 to 9,000, appliances from 9,000 to 11,000, and lighting from 11,000 to 12,000.

According to the bar, how much more energy went to heating than to appliances?`,
        options: [r`5,000 kWh`, r`4,000 kWh`, r`3,000 kWh`, r`2,000 kWh`],
        correctAnswer: 1,
        explanation: r`Heating is 6,000 − 0 = 6,000 kWh and appliances are 11,000 − 9,000 = 2,000 kWh, a difference of 4,000 kWh. Answering 5,000 kWh uses the top edge of the appliance segment (11,000 − 6,000). Answering 3,000 kWh compares heating with water heating, and 2,000 kWh is the appliance segment itself.`,
      },
      {
        question: r`A stacked bar shows the 200 trees in a forest plot by species. From the bottom, oak runs from 0 to 90 trees, maple from 90 to 140, and pine from 140 to 200.

According to the bar, what percent of the trees are maple?`,
        options: [r`70%`, r`45%`, r`25%`, r`50%`],
        correctAnswer: 2,
        explanation: r`Maple is 140 − 90 = 50 trees, and 50 out of 200 is 25%. Answering 70% uses the top edge, 140 out of 200. Answering 45% is the oak share, 90 out of 200, and 50% writes the count of maple trees as a percent.`,
      },
    ],
  },
}
