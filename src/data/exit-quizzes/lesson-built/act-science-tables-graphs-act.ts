/**
 * Exit-quiz pool for the ACT Science lesson Reading Tables & Graphs (table look-ups,
 * headers, notes and keys; line graphs, bar graphs, scatterplots, several lines and
 * two y-axes; choosing the right figure, matching a description, unfamiliar figure
 * types), written from the 3-part lesson and tagged by exam-yield tier (see
 * ../lesson-built.ts). Every item carries its own data in the stem.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1: Reading Tables ─────────────────────────
  {
    question: `A biologist recorded the total number of turtle eggs that had hatched in a nest by the end of each day.

| Day | Total eggs hatched |
|---|---|
| 1 | 3 |
| 2 | 11 |
| 3 | 24 |
| 4 | 38 |
| 5 | 45 |

How many eggs hatched from the end of Day 2 to the end of Day 4?`,
    options: [`38 eggs`, `14 eggs`, `27 eggs`, `49 eggs`],
    correctAnswer: 2,
    explanation: `The column is a running total, so the eggs that hatched in that span are 38 - 11 = 27. Reading 38 gives every egg hatched since the start, not just since Day 2. The value 14 is only the Day 3 to Day 4 change, and 49 adds the two totals instead of subtracting them.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table lists properties of four minerals.

| Mineral | Hardness (Mohs scale) | Density (g/cm³) |
|---|---|---|
| Calcite | 3.0 | 2.7 |
| Fluorite | 4.0 | 3.2 |
| Hematite | 6.0 | 5.3 |
| Quartz | 7.0 | 2.6 |

According to the table, what is the density of fluorite?`,
    options: [`2.7 g/cm³`, `3.2 g/cm³`, `4.0 g/cm³`, `5.3 g/cm³`],
    correctAnswer: 1,
    explanation: `The fluorite row and the density column meet at 3.2 g/cm³. The value 4.0 is fluorite's hardness, the right row but the wrong column. The values 2.7 and 5.3 are the densities of calcite and hematite, the rows above and below.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student timed pendulums of four lengths.

| Trial | Length of string (cm) | Time for 10 swings (s) |
|---|---|---|
| 1 | 25 | 10 |
| 2 | 50 | 14 |
| 3 | 75 | 17 |
| 4 | 100 | 20 |

According to the table, the pendulum that took 20 s to complete 10 swings had a string length of:`,
    options: [`25 cm`, `50 cm`, `75 cm`, `100 cm`],
    correctAnswer: 3,
    explanation: `Find 20 in the "Time for 10 swings" column: it is in the Trial 4 row, where the length is 100 cm. Choosing 25 cm matches the 10 in the stem ("10 swings") to the 10 s row. Choosing 75 cm reads the row above the correct one.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Young fish were added to four tanks and checked four weeks later.

| Tank | Fish added | Fish alive at Week 4 | Mean length at Week 4 (cm) |
|---|---|---|---|
| A | 30 | 24 | 5.2 |
| B | 25 | 15 | 7.4 |
| C | 35 | 19 | 6.1 |
| D | 20 | 12 | 6.8 |

According to the table, which tank had the greatest number of fish alive at Week 4?`,
    options: [`Tank A`, `Tank B`, `Tank C`, `Tank D`],
    correctAnswer: 0,
    explanation: `Scan the "Fish alive at Week 4" column only: 24, 15, 19 and 12. The greatest is 24, in Tank A. Tank C has the greatest number in the "Fish added" column, and Tank B has the greatest number in the length column; both scan the wrong column.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The table gives the speed of sound in five materials.

| Material | State | Density (kg/m³) | Speed of sound (m/s) |
|---|---|---|---|
| Air | gas | 1.2 | 340 |
| Water | liquid | 1,000 | 1,480 |
| Aluminum | solid | 2,700 | 6,300 |
| Lead | solid | 11,300 | 2,000 |
| Steel | solid | 7,800 | 5,900 |

According to the table, in which of the solids is the speed of sound lowest?`,
    options: [`Air`, `Aluminum`, `Lead`, `Steel`],
    correctAnswer: 2,
    explanation: `Keep only the rows marked solid: aluminum (6,300), lead (2,000) and steel (5,900). The lowest speed among them is lead's. Air has the lowest speed in the whole table, but it is a gas and fails the stem's condition. Aluminum has the lowest value in the density column among the solids, which is the wrong column.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Six seedlings were grown for 3 weeks under colored lamps.

| Pot | Light | Water per day (mL) | Mass after 3 weeks (g) |
|---|---|---|---|
| 1 | R | 20 | 3.1 |
| 2 | R | 40 | 4.0 |
| 3 | B | 20 | 3.6 |
| 4 | B | 40 | 5.2 |
| 5 | W | 20 | 4.4 |
| 6 | W | 40 | 6.3 |

Key: R = red light, B = blue light, W = white light.

According to the table, what was the mass after 3 weeks of the seedling grown under blue light with 20 mL of water per day?`,
    options: [`6.3 g`, `5.2 g`, `4.4 g`, `3.6 g`],
    correctAnswer: 3,
    explanation: `The key says B is blue light, and the B row with 20 mL per day is Pot 3: 3.6 g. Answering 5.2 g takes the other blue-light pot, which got 40 mL. Answering 4.4 g takes the 20 mL pot under white light, reading W as the color wanted.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Students timed a reaction in six trials.

| Trial | Mass of catalyst (g) | Temperature (°C) | Reaction time (s) |
|---|---|---|---|
| 1 | 0.5 | 20 | 92 |
| 2 | 1.0 | 20 | 61 |
| 3 | 1.5 | 20 | 44 |
| 4 | 0.5 | 40 | 47 |
| 5 | 1.0 | 40 | 30 |
| 6 | 1.5 | 40 | 22 |

According to the table, in how many of the trials run at 20°C was the reaction time less than 65 s?`,
    options: [`1`, `2`, `3`, `5`],
    correctAnswer: 1,
    explanation: `Keep the 20°C rows (Trials 1 to 3) and scan their times: 92, 61 and 44. Two of them, 61 and 44, are below 65 s. Answering 5 counts every trial under 65 s and ignores the temperature condition. Answering 3 counts all the 20°C trials without checking their times.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student placed 60 seeds on damp paper and recorded the total number that had germinated.

| Day | Total seeds germinated |
|---|---|
| 2 | 8 |
| 4 | 22 |
| 6 | 29 |
| 8 | 41 |
| 10 | 52 |

Based on the table, on which of the days listed had more than half of the 60 seeds first been recorded as germinated?`,
    options: [`Day 4`, `Day 6`, `Day 8`, `Day 10`],
    correctAnswer: 2,
    explanation: `Half of 60 is 30, and the total first passes 30 on Day 8 (41). On Day 6 the total is 29, one seed short. Day 6 is also the answer a student gets by taking half of 52, the last total, when the stem says 60 seeds. Day 10 is the largest total, not the first one above 30.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the volume, in liters, of a gas sample at three temperatures and three pressures.

| Temperature (K) | At 1 atm | At 2 atm | At 4 atm |
|---|---|---|---|
| 200 | 16 | 8 | 4 |
| 300 | 24 | 12 | 6 |
| 400 | 32 | 16 | 8 |

According to Table 1, the sample's volume at 400 K and 2 atm was the same as its volume at 200 K and a pressure of:`,
    options: [`1 atm`, `2 atm`, `4 atm`, `16 atm`],
    correctAnswer: 0,
    explanation: `The 400 K row and the 2 atm column meet at 16 L. In the 200 K row, 16 L is in the 1 atm column. Answering 2 atm keeps the same column, where the 200 K volume is only 8 L. Answering 16 atm copies the volume as if it were a pressure, and 4 atm reads the far column, 4 L.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table gives the conditions in which five species of freshwater snail can survive.

| Species | pH range | Temperature range (°C) | Minimum dissolved oxygen (mg/L) |
|---|---|---|---|
| V | 6.0 to 8.0 | 5 to 22 | 6 |
| W | 5.5 to 7.0 | 10 to 30 | 4 |
| X | 6.5 to 8.5 | 15 to 28 | 5 |
| Y | 5.0 to 6.5 | 12 to 26 | 3 |
| Z | 6.0 to 7.5 | 18 to 32 | 7 |

A pond has a pH of 6.8, a temperature of 24°C and a dissolved oxygen level of 5 mg/L. Based on the table, how many of the five species could survive in the pond?`,
    options: [`1`, `2`, `3`, `4`],
    correctAnswer: 1,
    explanation: `Test all three columns for each species. V fails on temperature (24 is above 22), Y fails on pH (6.8 is above 6.5), and Z fails on oxygen (it needs at least 7). W and X pass all three, so the answer is 2. Answering 3 skips the oxygen column and keeps Z, and 4 checks only the pH column.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Rain gauges at two stations recorded the total rainfall since midnight.

| Hours since midnight | Station 1 total (mm) | Station 2 total (mm) |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 3 | 0 |
| 2 | 9 | 5 |
| 3 | 14 | 5 |
| 4 | 14 | 11 |
| 5 | 17 | 11 |

Based on the table, during which hour did rain fall at Station 2 but not at Station 1?`,
    options: [`Hour 0 to hour 1`, `Hour 1 to hour 2`, `Hour 2 to hour 3`, `Hour 3 to hour 4`],
    correctAnswer: 3,
    explanation: `Both columns are running totals, so a total that does not change means no rain fell in that hour. From hour 3 to hour 4, Station 1 stays at 14 mm while Station 2 rises from 5 to 11 mm. Hour 0 to hour 1 and hour 2 to hour 3 are the reverse: rain at Station 1 and none at Station 2. From hour 1 to hour 2 both totals rise.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 shows the elements found in four rock samples. A filled circle (●) means the element makes up more than 10% of the sample's mass, an open circle (○) means 1% to 10%, and a blank cell means less than 1%.

| Sample | Silicon | Iron | Calcium | Magnesium |
|---|---|---|---|---|
| 1 | ○ | ● |  | ● |
| 2 | ● |  | ○ |  |
| 3 | ● | ○ | ● |  |
| 4 | ● | ○ |  | ○ |

A fifth rock is 6% silicon, 14% iron, 0.4% calcium and 22% magnesium by mass. If it were added to Table 1, its row would match the row for:`,
    options: [`Sample 1`, `Sample 2`, `Sample 3`, `Sample 4`],
    correctAnswer: 0,
    explanation: `Turn each percent into a symbol with the key: silicon 6% is ○, iron 14% is ●, calcium 0.4% is blank and magnesium 22% is ●. That pattern is the Sample 1 row. Sample 4 has the same three elements present and calcium blank, but its circles are the wrong kind for all three. Sample 3 shows calcium, which the fifth rock nearly lacks.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2: Reading Graphs ─────────────────────────
  {
    question: `Figure 1 shows a lake over one year. One curve is water temperature, read on the left vertical axis (°C); the other is dissolved oxygen, read on the right vertical axis (mg/L). The plotted points are:

| Month | Jan | Mar | May | Jul | Sep | Nov |
|---|---|---|---|---|---|---|
| Water temperature (°C) | 4 | 8 | 15 | 24 | 19 | 9 |
| Dissolved oxygen (mg/L) | 13 | 11 | 9 | 6 | 8 | 11 |

In the month when the dissolved oxygen was 8 mg/L, the water temperature was:`,
    options: [`8°C`, `24°C`, `15°C`, `19°C`],
    correctAnswer: 3,
    explanation: `Reading the oxygen curve against the right axis, 8 mg/L occurs in September, and the temperature curve against the left axis gives 19°C that month. Answering 8°C reads the oxygen value off the temperature axis, which is March's temperature. The value 24°C belongs to July, the month of lowest oxygen, and 15°C belongs to May, when the oxygen was 9 mg/L.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a line graph of burning time (h) on the x-axis against the mass of a candle (g) on the y-axis, which has gridlines every 10 g from 0 to 60. The line falls from left to right. It lies halfway between the 40 and 50 gridlines at 1 h, crosses the 40 gridline at 2 h, and crosses the 30 gridline at 4 h.

According to Figure 1, the candle's mass was 40 g after it had burned for:`,
    options: [`1 h`, `2 h`, `3 h`, `4 h`],
    correctAnswer: 1,
    explanation: `Go across from 40 g on the y-axis to the line, then down to the x-axis: 2 h. At 1 h the line is halfway between 40 and 50, which is 45 g, not 40 g. At 4 h the line is on the 30 gridline, one gridline too low.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a bar graph of the rainfall (mm) in a town during four months. The y-axis has gridlines every 20 mm from 0 to 120. The bar for April ends at the 60 gridline, the bar for May ends halfway between the 80 and 100 gridlines, the bar for June ends at the 40 gridline, and the bar for July ends halfway between the 20 and 40 gridlines.

According to Figure 1, the rainfall in May was closest to:`,
    options: [`60 mm`, `80 mm`, `85 mm`, `90 mm`],
    correctAnswer: 3,
    explanation: `Halfway between the 80 and 100 gridlines is 90 mm. Answering 85 mm treats the gridlines as 10 mm apart when they are 20 mm apart. Answering 80 mm rounds down to the labeled gridline, and 60 mm is the bar for April.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a scatterplot of age (years) on the x-axis against shell length (cm) on the y-axis for five turtles. The five points are at (2, 8), (4, 13), (5, 12), (8, 20) and (11, 24).

According to Figure 1, the turtle with a shell length of 8 cm had an age of:`,
    options: [`2 years`, `4 years`, `8 years`, `11 years`],
    correctAnswer: 0,
    explanation: `Shell length is on the y-axis, so look for the point with a y-value of 8: it is (2, 8), a 2-year-old turtle. Answering 8 years reads the 8 on the x-axis, which is the point (8, 20), a turtle with a 20 cm shell. Answering 4 years takes the next point to the right.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Three cans of hot water were wrapped in different fabrics and left to cool. Figure 1 is a line graph of time (min) against water temperature (°C). The key shows a solid line for Fabric A, a dashed line for Fabric B and a dotted line for Fabric C. All three lines start at 70°C at 0 min. At 20 min, the solid line is at 62°C, the dashed line is at 48°C and the dotted line is at 55°C.

According to Figure 1, at 20 min the temperature of the water in the can wrapped in Fabric B was:`,
    options: [`48°C`, `55°C`, `62°C`, `70°C`],
    correctAnswer: 0,
    explanation: `The key says Fabric B is the dashed line, and at 20 min the dashed line is at 48°C. Answering 55°C reads the dotted line (Fabric C), and 62°C reads the solid line (Fabric A). The value 70°C is where every line starts, at 0 min.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a bar graph of the percent of seeds that germinated for three kinds of seed. The y-axis has gridlines every 10% from 0 to 100. Each kind of seed has two bars: the key shows that black bars are seeds kept at 15°C and gray bars are seeds kept at 25°C.

- Bean: the black bar ends at 40; the gray bar ends halfway between 80 and 90.
- Corn: the black bar ends halfway between 20 and 30; the gray bar ends at 70.
- Pea: the black bar ends at 70; the gray bar ends halfway between 70 and 80.

According to Figure 1, 70% of the seeds germinated for which of the following?`,
    options: [`Bean seeds at 15°C`, `Corn seeds at 15°C`, `Pea seeds at 15°C`, `Pea seeds at 25°C`],
    correctAnswer: 2,
    explanation: `Two bars end at the 70 gridline: the gray corn bar (25°C) and the black pea bar (15°C). Only pea seeds at 15°C is among the choices. Pea seeds at 25°C is the gray pea bar, which reads 75%: the right seed with the wrong bar. Corn seeds at 15°C read 25%, the wrong bar of a seed that does reach 70%.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a scatterplot of lake area (km²) on the x-axis against the number of fish species on the y-axis for seven lakes. The seven points are at (1, 4), (2, 9), (3, 6), (5, 12), (6, 8), (8, 15) and (9, 11).

According to Figure 1, how many lakes with an area greater than 4 km² had fewer than 12 fish species?`,
    options: [`2`, `3`, `4`, `5`],
    correctAnswer: 0,
    explanation: `Four lakes have an area above 4 km²: (5, 12), (6, 8), (8, 15) and (9, 11). Of these, only the lakes with 8 and 11 species have fewer than 12, so the answer is 2. Answering 3 counts the lake with exactly 12 species. Answering 4 stops after the area condition, and 5 counts every lake with fewer than 12 species whatever its area.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 shows conditions in a greenhouse over one day. The solid line is air temperature, read on the left axis, which runs from 0°C at the bottom to 40°C at the top. The dashed line is relative humidity, read on the right axis, which runs from 20% at the bottom to 100% at the top. At 2 p.m. the two lines cross at a point exactly halfway up the graph.

Which statement about the greenhouse at 2 p.m. is supported by Figure 1?`,
    options: [
      `The temperature was 20°C and the humidity was 20%.`,
      `The temperature was 20°C and the humidity was 50%.`,
      `The temperature was 20°C and the humidity was 60%.`,
      `The temperature was 40°C and the humidity was 100%.`,
    ],
    correctAnswer: 2,
    explanation: `Each line is read on its own axis. Halfway up the left axis is 20°C, and halfway up the right axis, between 20% and 100%, is 60%. A humidity of 20% assumes that lines that cross have equal values, which is true only when they share an axis. A humidity of 50% takes half of 100 and forgets that the right axis starts at 20.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a bar graph of the percent of seeds that germinated in two soils. The vertical axis starts at 90% at the bottom and ends at 100% at the top, with a gridline every 2%. The bar for Soil X ends at the first gridline above the bottom of the axis. The bar for Soil Y ends at the third gridline above the bottom of the axis, so it is drawn 3 times as tall as the bar for Soil X.

Which statement is supported by Figure 1?`,
    options: [
      `The percent for Soil Y was 3 times that for Soil X.`,
      `The percent for Soil Y was 4 points above Soil X's.`,
      `The percent for Soil Y was 2 points above Soil X's.`,
      `The percent for Soil Y was 6 points above Soil X's.`,
    ],
    correctAnswer: 1,
    explanation: `The axis starts at 90, so Soil X reads 92% and Soil Y reads 96%, a gap of 4 points. "3 times" compares the heights of the drawn bars, which would be right only if the axis started at 0. A gap of 2 points counts each gridline as 1%, and 6 points is how far Soil Y's bar is above the bottom of the axis.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a line graph of time after a dose (h) on the x-axis, from 0 to 10, against the concentration of a medicine in the blood (mg/L) on the y-axis, which has gridlines every 10 mg/L from 0 to 60. The curve starts at 0 mg/L at 0 h, crosses the 40 gridline at 1 h, reaches its highest point, 55 mg/L, at 2 h, crosses the 40 gridline again at 8 h, and is at 25 mg/L at 10 h. The medicine works only while its concentration is at or above 40 mg/L.

Based on Figure 1, for about how long did the medicine work?`,
    options: [`1 h`, `2 h`, `7 h`, `8 h`],
    correctAnswer: 2,
    explanation: `The curve is at or above the 40 gridline from the first crossing, at 1 h, to the second, at 8 h: 8 − 1 = 7 h. Answering 8 h reads the time of the second crossing as if the medicine had worked from 0 h. Answering 2 h gives the time of the peak, and 1 h gives the time of the first crossing.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a scatterplot for eight streams that each flow past a farm. The x-axis is the nitrate level upstream of the farm (mg/L) and the y-axis is the nitrate level downstream of the farm (mg/L). Both axes run from 0 to 10. A dashed diagonal line marks the points where the downstream level equals the upstream level. The eight points are at (1, 3), (2, 2), (3, 6), (4, 3), (5, 8), (6, 5), (7, 9) and (8, 8).

According to Figure 1, for how many of the streams was the nitrate level higher downstream than upstream?`,
    options: [`2`, `4`, `6`, `8`],
    correctAnswer: 1,
    explanation: `Downstream is the y-value, so count the points above the dashed line, where y is greater than x: (1, 3), (3, 6), (5, 8) and (7, 9). That is 4 streams. Answering 6 also counts (2, 2) and (8, 8), which sit on the line, where the two levels are equal. Answering 2 counts the points below the line, where the upstream level is the higher one.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ─────────────── Part 3: The Right Figure and Unfamiliar Figures ───────────────
  {
    question: `A graph shows the number of bacteria in a culture versus time. The vertical axis is a log scale with evenly spaced gridlines labeled 10, 100, 1,000, 10,000, and 100,000. At 2 h the curve is on the 100 gridline, and at 6 h it is on the 10,000 gridline. By what factor did the number of bacteria increase from 2 h to 6 h?`,
    options: [`2 times`, `20 times`, `100 times`, `10 times`],
    correctAnswer: 2,
    explanation: `On a log scale each gridline step multiplies the value by 10, and the curve rose two steps, so the count grew by 10 × 10 = 100 times (from 100 to 10,000). Answering 2 times counts the gridlines as if each step were a single unit. The value 20 times multiplies the number of steps by 10 instead of multiplying by 10 once per step, and 10 times counts only one step.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a bar graph of the average temperature (°C) in a city for each month, and Figure 2 is a bar graph of the average rainfall (mm) in the same city for each month. In Figure 1, the bar for January ends at 4 and the bar for July ends at 28. In Figure 2, the bar for January ends at 90 and the bar for July ends at 15.

Based on the figures, the city's average rainfall in July was:`,
    options: [`4 mm`, `15 mm`, `28 mm`, `90 mm`],
    correctAnswer: 1,
    explanation: `Rainfall in mm is the y-axis of Figure 2, and its July bar ends at 15. Answering 28 reads the July bar in Figure 1, which is a temperature in °C. Answering 90 reads the right figure but the January bar, and 4 is January in the wrong figure.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a diagram with average air temperature (°C) on the x-axis and yearly rainfall (cm) on the y-axis. Labeled regions show the kind of plant community found under each pair of conditions. At an average temperature of 25°C, the region labeled "desert" covers rainfall below 50 cm, the region labeled "grassland" covers rainfall from 50 cm to 150 cm, and the region labeled "tropical forest" covers rainfall above 150 cm. At an average temperature of −10°C, every rainfall value shown lies in the region labeled "tundra".

According to Figure 1, a site with an average temperature of 25°C and a yearly rainfall of 30 cm lies in the region labeled:`,
    options: [`desert.`, `grassland.`, `tropical forest.`, `tundra.`],
    correctAnswer: 0,
    explanation: `Place the point from both coordinates: at 25°C, a rainfall of 30 cm is below 50 cm, which is the desert region. Grassland starts at 50 cm, so it takes the 30 as if it were above that boundary. Tropical forest goes by the warm temperature alone, and tundra is the region at −10°C, not at 25°C.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 shows the number of earthworms found at different depths in a field. Depth (cm) is on the vertical axis, with 0 cm at the top of the axis and 50 cm at the bottom. Five horizontal bars, each covering 10 cm of depth, extend to the right along an axis labeled "number of earthworms". From the top of the graph to the bottom, the bars end at 24, 31, 12, 5 and 2.

According to Figure 1, the bar that ends at 5 earthworms shows the earthworms found at depths of:`,
    options: [`0 to 10 cm`, `10 to 20 cm`, `20 to 30 cm`, `30 to 40 cm`],
    correctAnswer: 3,
    explanation: `The depth axis has 0 at the top, so the bars from top to bottom cover 0 to 10, 10 to 20, 20 to 30, 30 to 40 and 40 to 50 cm. The bar ending at 5 is fourth from the top: 30 to 40 cm. Answering 10 to 20 cm counts up from the bottom as if 0 were there, as on an ordinary axis. Answering 20 to 30 cm is off by one bar.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a stacked bar showing the gases in a sample of car exhaust. The single bar runs from 0% to 100% and is split into four segments. From the bottom, nitrogen runs from 0% to 72%, carbon dioxide from 72% to 86%, water vapor from 86% to 97%, and other gases from 97% to 100%.

According to Figure 1, what percent of the exhaust sample was carbon dioxide?`,
    options: [`11%`, `14%`, `72%`, `86%`],
    correctAnswer: 1,
    explanation: `A segment's value is its top minus its bottom: 86 − 72 = 14%. Answering 86% reads the top of the carbon dioxide segment, which is nitrogen and carbon dioxide together. Answering 72% reads its bottom edge, the nitrogen value, and 11% is the water vapor segment above it.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A passage about a river has three line graphs, each with distance downstream (km) on the x-axis. The y-axis of Figure 1 is water speed (m/s), the y-axis of Figure 2 is dissolved oxygen (mg/L), and the y-axis of Figure 3 is channel width (m). At 10 km downstream the plotted values are 0.8 in Figure 1, 7 in Figure 2 and 12 in Figure 3. At 20 km downstream they are 0.5 in Figure 1, 9 in Figure 2 and 30 in Figure 3.

Based on the figures, how wide was the river channel 20 km downstream?`,
    options: [`0.5 m`, `9 m`, `12 m`, `30 m`],
    correctAnswer: 3,
    explanation: `Width in meters is the y-axis of Figure 3, which reads 30 at 20 km. Answering 12 m reads the right figure at 10 km. Answering 0.5 m reads Figure 1, whose units are m/s, a speed and not a width, and 9 comes from Figure 2, the oxygen graph.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a line graph of time (min) against temperature (°C) for four liquids left to cool.

- Liquid A: 90°C at 0 min, 70°C at 10 min, 40°C at 20 min.
- Liquid B: 90°C at 0 min, 55°C at 10 min, 30°C at 20 min.
- Liquid C: 80°C at 0 min, 50°C at 10 min, 42°C at 20 min.
- Liquid D: 90°C at 0 min, 68°C at 10 min, 45°C at 20 min.

A student writes that one liquid "started at 90°C, was still above 65°C at 10 min, and had cooled below 45°C by 20 min." Based on Figure 1, the student is describing:`,
    options: [`Liquid A`, `Liquid B`, `Liquid C`, `Liquid D`],
    correctAnswer: 0,
    explanation: `Test the three facts in turn. Liquid C fails the first (it started at 80°C), and Liquid B fails the second (55°C at 10 min). Liquid D passes the first two but is at exactly 45°C at 20 min, which is not below 45°C. Only Liquid A (90, 70, 40) passes all three.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a diagram for a substance, with temperature (°C) on the x-axis and pressure (atm) on the y-axis. Two curves divide the diagram into three regions labeled "solid", "liquid" and "gas". At a pressure of 1 atm, the solid region covers temperatures below 35°C, the liquid region covers 35°C to 60°C, and the gas region covers temperatures above 60°C. At a pressure of 4 atm, the solid region covers temperatures below 40°C, the liquid region covers 40°C to 120°C, and the gas region covers temperatures above 120°C.

A sample at 100°C and 1 atm is squeezed until its pressure is 4 atm while its temperature is held at 100°C. According to Figure 1, the sample:`,
    options: [
      `changes from a liquid to a gas.`,
      `changes from a gas to a liquid.`,
      `remains a gas the whole time.`,
      `remains a liquid the whole time.`,
    ],
    correctAnswer: 1,
    explanation: `Place both points. At 1 atm, 100°C is above 60°C, so the sample starts in the gas region. At 4 atm, 100°C lies between 40°C and 120°C, the liquid region, so it changes from a gas to a liquid. "Remains a gas" uses the 1 atm boundaries for both points, and "remains a liquid" uses the 4 atm boundaries for both.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a bar graph of the concentration of arsenic (mg/L) in water from several wells. The y-axis is a log scale with evenly spaced gridlines labeled 0.01, 0.1, 1, 10 and 100. A dashed horizontal line along the gridline labeled 1 marks a safety limit. The bar for Well P ends two gridlines above the dashed line, and the bar for Well Q ends one gridline below the dashed line.

Based on Figure 1, the arsenic concentration in Well P was how many times the concentration in Well Q?`,
    options: [`3 times`, `30 times`, `100 times`, `1,000 times`],
    correctAnswer: 3,
    explanation: `Two gridlines above 1 is 100 mg/L, and one gridline below 1 is 0.1 mg/L. The bars are three gridlines apart, and each gridline is a factor of 10, so P is 10 × 10 × 10 = 1,000 times Q. Answering 3 times counts gridlines as single units, and 30 times multiplies the three steps by 10 once. Answering 100 times compares Well P with the limit, not with Well Q.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 shows the temperatures at which four species of bacteria can grow. Temperature (°C) is on the x-axis, from 0 to 80. Each species has one horizontal bar that starts at the lowest temperature at which it grows and ends at the highest. The bar for Species A runs from 5 to 30, the bar for Species B from 20 to 45, the bar for Species C from 40 to 75, and the bar for Species D from 0 to 20.

According to Figure 1, exactly two of the four species can grow at which of the following temperatures?`,
    options: [`10°C`, `35°C`, `50°C`, `70°C`],
    correctAnswer: 0,
    explanation: `A species grows at a temperature if its bar covers that temperature. At 10°C, the bars for A (5 to 30) and D (0 to 20) both cover it, and the other two do not. At 35°C only B's bar covers the value, since A's bar ends at 30 and C's starts at 40. At 50°C and at 70°C only C's bar covers the value.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a stacked bar graph of the energy (units) that a town used from three sources in two years. In the bar for 2010, the coal segment runs from 0 to 50, the gas segment from 50 to 70, and the solar segment from 70 to 80. In the bar for 2020, the coal segment runs from 0 to 40, the gas segment from 40 to 75, and the solar segment from 75 to 100.

Which statement is supported by Figure 1?`,
    options: [
      `Energy from gas rose from 70 units to 75 units.`,
      `Energy from solar rose from 80 units to 100 units.`,
      `Energy from gas rose from 20 units to 35 units.`,
      `Energy from coal rose from 40 units to 50 units.`,
    ],
    correctAnswer: 2,
    explanation: `Each segment is its top minus its bottom. Gas was 70 − 50 = 20 units in 2010 and 75 − 40 = 35 units in 2020. "From 70 to 75" and "from 80 to 100" read the tops of the gas and solar segments, which are running totals; solar was really 10 and then 25. Coal went from 50 down to 40, so the coal statement has the two years reversed.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `The table gives the greatest mass of Salt J that dissolves in 100 g of water at three temperatures. When a solution cools, any salt beyond this limit comes out as crystals.

| Temperature (°C) | Salt J (g per 100 g of water) |
|---|---|
| 20 | 15 |
| 40 | 27 |
| 60 | 46 |

A student dissolves 90 g of Salt J in 200 g of water at 60°C and then cools the solution to 20°C. Based on the table, what mass of crystals forms?`,
    options: [`31 g`, `60 g`, `62 g`, `75 g`],
    correctAnswer: 1,
    explanation: `The table is for 100 g of water, so 200 g of water at 20°C can hold 2 × 15 = 30 g. The solution contains 90 g, and 90 - 30 = 60 g comes out. Forgetting to double the limit gives 90 - 15 = 75 g. Assuming that the solution was full at 60°C gives 92 - 30 = 62 g, and 31 g is the difference between the two table values.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Figure 1 is a line graph for a water tank, with time (h) on the x-axis and rate of flow (L/min) on the y-axis. The solid line is the rate at which water enters the tank. It falls steadily from 10 L/min at 0 h to 2 L/min at 6 h. The dashed line is the rate at which water leaves the tank. It stays level at 6 L/min from 0 h to 6 h.

Based on Figure 1, at what time did the tank hold the most water?`,
    options: [`0 h`, `2 h`, `3 h`, `6 h`],
    correctAnswer: 2,
    explanation: `The graph shows rates, not the amount of water. The tank gains water as long as water enters faster than it leaves, so the amount peaks where the lines cross. The solid line drops 8 L/min in 6 h, so it reaches 6 L/min halfway, at 3 h. At 0 h water is entering fastest, but the tank has only started to gain. By 6 h the tank has been losing water for 3 hours, and at 2 h it is still filling.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a chart with wavelength of light (nm) on the x-axis, from 400 to 700. Each pigment has horizontal bars that cover the wavelengths it absorbs. Light of any other wavelength passes through it.

| Pigment | Wavelengths covered by its bars (nm) |
|---|---|
| P | 400 to 450 and 640 to 680 |
| Q | 430 to 500 and 600 to 650 |
| R | 480 to 560 |

A lamp gives off light of every wavelength from 460 nm to 620 nm and no other light. Its light passes through a solution of Pigment R and then strikes a solution of Pigment Q. Based on Figure 1, Pigment Q absorbs light of which wavelengths?`,
    options: [`480 nm to 500 nm only`, `460 nm to 500 nm and 600 nm to 620 nm`, `430 nm to 480 nm and 600 nm to 650 nm`, `460 nm to 480 nm and 600 nm to 620 nm`],
    correctAnswer: 3,
    explanation: `Work in order. The lamp supplies 460 to 620 nm, and Pigment R removes 480 to 560 nm, which leaves 460 to 480 nm and 560 to 620 nm. Of that light, Q absorbs 460 to 480 nm and 600 to 620 nm. Skipping Pigment R leaves 460 to 500 nm in the answer. Skipping the limits of the lamp stretches the ranges to 430 and 650 nm, and 480 to 500 nm is where the bars for Q and R overlap, light that never reaches Q.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A compound called a hydrate loses exactly 36% of its mass, all of it water, when it is heated until it is dry. Sand loses no mass. Samples that were mixtures of the hydrate and sand, each 50 g at the start, were heated and weighed.

| Sample | Mass at 10 min (g) | Mass at 20 min (g) | Mass at 30 min (g) |
|---|---|---|---|
| 1 | 44 | 41 | 41 |
| 2 | 47 | 45 | 44 |

Based on the passage and the table, what percent of Sample 1 was hydrate before heating?`,
    options: [`18%`, `25%`, `36%`, `50%`],
    correctAnswer: 3,
    explanation: `Sample 1 stopped losing mass at 41 g, so it was dry and had lost 9 g of water. That 9 g is 36% of the hydrate alone, not of the whole sample, so there were 9 ÷ 0.36 = 25 g of hydrate. In a 50 g sample that is 50%. Dividing the 9 g by 50 g gives 18%, the percent of the sample that was water. The 25 is a mass in grams, and 36% describes pure hydrate.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table shows whether a solid forms when each reagent is added to a solution that contains a certain ion.

| Ion | Reagent 1 | Reagent 2 | Reagent 3 |
|---|---|---|---|
| A | solid | no solid | no solid |
| B | solid | solid | no solid |
| C | no solid | solid | solid |
| D | no solid | no solid | solid |

A chemist adds Reagent 1 to an unknown solution until no more solid forms, filters out the solid, and keeps the liquid. Reagent 2 forms no solid in this liquid. Reagent 3 then does form a solid in it. Which ions must have been in the unknown solution?`,
    options: [`A and D, and no others`, `D, and at least one of A and B`, `B and D, and no others`, `D, and at least one of A and C`],
    correctAnswer: 1,
    explanation: `The order of the steps matters. Reagent 1 formed a solid that was filtered out, so A, B or both were present, and whichever was there is now gone from the liquid. No solid with Reagent 2 rules out only C, since any B had already been removed. The solid with Reagent 3 must then come from D. Concluding that B was absent from the start, which leaves exactly A and D, would be right only if Reagent 2 had been added to the original solution.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Figure 1 is a graph for two samples of sand. The x-axis is grain width (µm), and the y-axis is the percent of the grains in the sample that are narrower than that width. Both curves start at (0, 0) and pass through the points below.

| Width (µm) | Sample 1 (%) | Sample 2 (%) |
|---|---|---|
| 10 | 5 | 20 |
| 20 | 30 | 60 |
| 30 | 70 | 75 |
| 40 | 90 | 85 |
| 50 | 100 | 100 |

For which range of widths do the two samples have the most nearly equal percents of their grains?`,
    options: [`10 µm to 20 µm`, `20 µm to 30 µm`, `30 µm to 40 µm`, `40 µm to 50 µm`],
    correctAnswer: 3,
    explanation: `A curve like this gives running totals, so the share in a range is the rise across it. From 10 to 50 µm the rises are 25, 40, 20 and 10 for Sample 1 and 40, 15, 10 and 15 for Sample 2. The differences are 15, 25, 10 and 5, so 40 to 50 µm is the closest match. The two curves come closest together, and cross, between 30 and 40 µm, but that means that their totals are nearly equal there, not their shares.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a bar graph of the mean mass gained by four groups of fish, with 10 fish in each group. Each bar has an error bar that extends the same distance above and below the mean. Two means are clearly different only if their error bars do not overlap.

| Group | Mean gain (g) | Error bar covers (g) |
|---|---|---|
| W | 20 | 17 to 23 |
| X | 25 | 21 to 29 |
| Y | 32 | 30 to 34 |
| Z | 28 | 25 to 31 |

Measuring 4 times as many fish makes each error bar half as long. If the study were repeated with 40 fish in each group and the means did not change, how many of the 6 possible pairs of means would be clearly different?`,
    options: [`3`, `4`, `5`, `6`],
    correctAnswer: 2,
    explanation: `Shrink each bar toward its mean: W covers 18.5 to 21.5, X 23 to 27, Y 31 to 33, and Z 26.5 to 29.5. Now only X and Z overlap, from 26.5 to 27, so 5 of the 6 pairs are clearly different. With the original bars the count is 3. Assuming that smaller bars must separate every pair gives 6, which skips the check on X and Z. Dividing the bars by 4 in place of 2 also gives 6.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a contour map of a hill. Every point on a contour line has the same elevation, and a line is drawn for every 20 m of elevation. A straight path crosses the hill. The table lists every point at which the path crosses a contour line.

| Distance along path (km) | 0 | 1 | 1.5 | 3 | 4 | 5 | 7 |
|---|---|---|---|---|---|---|---|
| Elevation of contour line (m) | 100 | 120 | 140 | 160 | 160 | 140 | 120 |

Based on Figure 1, the highest point on the path is:`,
    options: [`exactly 160 m high, at 3 km or at 4 km`, `between 160 m and 180 m high, between 3 km and 4 km`, `between 140 m and 160 m high, between 1.5 km and 3 km`, `exactly 160 m high, at every point from 3 km to 4 km`],
    correctAnswer: 1,
    explanation: `The path climbs to the 160 m line at 3 km and crosses that same line again at 4 km before it goes down. Between those points it must keep rising past 160 m and then return. It never reaches 180 m, because it would have crossed that contour line. So the top is above 160 m and below 180 m. Choosing exactly 160 m takes the highest line that the path touches as the highest point, and a level stretch would have to run along the line instead of crossing it.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `Biologists marked 1,000 newly hatched birds and counted how many were still alive at each birthday.

| Age (years) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Number still alive | 1,000 | 400 | 300 | 270 | 90 |

During which year of life did a bird that was alive at the start of the year have the greatest chance of dying?`,
    options: [`The second year (age 1 to 2)`, `The first year (age 0 to 1)`, `The third year (age 2 to 3)`, `The fourth year (age 3 to 4)`],
    correctAnswer: 3,
    explanation: `The chance of dying is the number that died divided by the number alive at the start of that year. First year: 600 of 1,000, or 60%. Second: 100 of 400, or 25%. Third: 30 of 300, or 10%. Fourth: 180 of 270, or about 67%. The most deaths came in the first year, but there were far more birds then, so each bird's chance was a little lower than in the fourth year.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Stations A, B, C and D are on a straight road. The table gives the distance (km) between each pair of stations.

| | A | B | C | D |
|---|---|---|---|---|
| A | 0 | 5 | 3 | 9 |
| B | 5 | 0 | 8 | 4 |
| C | 3 | 8 | 0 | 12 |
| D | 9 | 4 | 12 | 0 |

Station E, on the same road, is 6 km from Station A and 1 km from Station B. How far is Station E from Station C?`,
    options: [`3 km`, `5 km`, `7 km`, `9 km`],
    correctAnswer: 3,
    explanation: `Work out the order first. C and D are the farthest apart (12 km), with A 3 km from C and B 8 km from C, so the order is C, A, B, D. Station E is 6 km from A and B is 5 km from A, so E lies 1 km past B, on the side toward D. Its distance from C is 3 + 6 = 9 km. The value 3 km places C on the same side of A as E (6 − 3), 7 km places E 1 km on the near side of B, and 5 km is only 6 − 1.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table gives the wind chill, the temperature that the air feels like to a person, for several air temperatures and wind speeds. The wind speed that matters is the speed of the air moving past the person.

| Wind speed past the person (km/h) | Air at 0°C | Air at −5°C | Air at −10°C |
|---|---|---|---|
| 10 | −3°C | −9°C | −15°C |
| 20 | −5°C | −12°C | −18°C |
| 30 | −6°C | −13°C | −20°C |
| 40 | −7°C | −14°C | −21°C |

The air is at −5°C, and the wind blows from the west at 30 km/h. A runner moves east at 10 km/h, turns around, and moves west at 10 km/h. When the runner turns around, the wind chill changes from:`,
    options: [`−9°C to −13°C`, `−12°C to −14°C`, `−13°C to −13°C`, `−14°C to −12°C`],
    correctAnswer: 1,
    explanation: `A wind from the west blows toward the east, the way the runner first moves, so the air passes the runner at only 30 − 10 = 20 km/h: −12°C. After the turn the runner moves into the wind, and the air passes at 30 + 10 = 40 km/h: −14°C. The answer −14°C to −12°C takes a wind from the west to be blowing toward the west. The answer −13°C to −13°C uses the 30 km/h wind and ignores the running.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Figure 1 is a graph of time (h) on the x-axis against the number of live bacteria in a sample on the y-axis. The y-axis is a log scale with evenly spaced gridlines labeled 1, 10, 100, 1,000 and 10,000. The graph is a straight line from the 10,000 gridline at 0 h to the 1 gridline at 8 h.

About how many times as many bacteria died from 0 h to 2 h as died from 2 h to 4 h?`,
    options: [`1`, `2`, `10`, `100`],
    correctAnswer: 2,
    explanation: `The line drops four gridlines in 8 hours, or one gridline, a factor of 10, every 2 hours. The number was 10,000 at 0 h, 1,000 at 2 h and 100 at 4 h. So 9,000 bacteria died in the first 2 hours and 900 in the next 2 hours, 10 times as many. A straight line looks like a steady loss, which leads to 1, but on a log scale equal drops mean equal factors, not equal amounts. The value 100 compares 10,000 with 100.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 describes a lake in summer. Depth (m) is on the y-axis, with 0 at the top and larger depths farther down. Temperature (°C) is on the x-axis. The curve passes through these points and is nearly straight between them.

| Temperature (°C) | Depth (m) |
|---|---|
| 20 | 0 |
| 19 | 10 |
| 9 | 15 |
| 7 | 40 |

At which depths does the temperature change fastest with depth, and what does the curve look like there?`,
    options: [`From 0 m to 10 m, where the curve is closest to vertical`, `From 15 m to 40 m, where the curve is closest to vertical`, `From 10 m to 15 m, where the curve is closest to horizontal`, `From 10 m to 15 m, where the curve is closest to vertical`],
    correctAnswer: 2,
    explanation: `From 10 m to 15 m the temperature falls 10 degrees in 5 m, far faster than anywhere else. Because depth is on the y-axis, a large change in temperature over a small change in depth moves the curve far sideways and only a little down, so it is nearly horizontal there. A nearly vertical part, as from 0 m to 10 m or from 15 m to 40 m, means that the temperature hardly changes. The usual rule that steeper means faster works only when the changing quantity is on the y-axis.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a box plot of the masses of 100 beetles. The box runs from 20 g to 26 g, with a line inside it at 24 g. Thin lines extend from the box to the smallest mass, 10 g, and to the largest mass, 40 g. In a box plot, the ends of the box and the line inside it divide the data into four groups with equal numbers of values.

In which range are the masses of the beetles packed most closely together?`,
    options: [`10 g to 20 g`, `20 g to 24 g`, `24 g to 26 g`, `26 g to 40 g`],
    correctAnswer: 2,
    explanation: `Each of the four parts holds 25 beetles, no matter how long it looks. The part from 24 g to 26 g fits its 25 beetles into only 2 g, so the masses are packed most closely there. The part from 26 g to 40 g is the longest, but it holds no more beetles than the others. Its length means that they are spread out.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a line graph of the time of day on the x-axis against the DIFFERENCE between the temperatures of two cities (City A minus City B) on the y-axis. The line passes through +6°C at 6 a.m., 0°C at 10 a.m., −4°C at 2 p.m., 0°C at 6 p.m. and +6°C at 10 p.m.

| Time | 6 a.m. | 10 a.m. | 2 p.m. | 6 p.m. | 10 p.m. |
|---|---|---|---|---|---|
| Temperature in City B (°C) | 4 | 12 | 18 | 15 | 7 |

At which of these times was City A warmest?`,
    options: [`6 a.m.`, `2 p.m.`, `6 p.m.`, `10 p.m.`],
    correctAnswer: 2,
    explanation: `Add each difference to the temperature in City B to get the temperature in City A: 10, 12, 14, 15 and 13°C. City A was warmest at 6 p.m. At 2 p.m. City B was at its warmest, but City A was 4 degrees cooler than City B. The high points of the line, at 6 a.m. and 10 p.m., show when City A was warmest compared with City B, not when it was warmest of all.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a graph of body mass on the x-axis against brain mass (g) on the y-axis for several kinds of mammals. The y-axis is a log scale with evenly spaced gridlines labeled 1, 10, 100 and 1,000. A dashed line shows the brain mass that is expected for each body mass.

Species P is on the gridline for 10 g, directly above a point where the dashed line is at 1 g. Species Q is halfway between the gridlines for 100 g and 1,000 g, directly above a point where the dashed line is at 100 g.

The brain mass of each species is about how many times its expected brain mass?`,
    options: [`Species P: 10 times; Species Q: 10 times`, `Species P: 5 times; Species Q: 10 times`, `Species P: 10 times; Species Q: 3 times`, `Species P: 10 times; Species Q: 5.5 times`],
    correctAnswer: 2,
    explanation: `On this axis, going up one full space multiplies the brain mass by 10. Species P is one full space above the line, so its brain is 10 times the expected mass. Species Q is half a space above, and two half spaces together must multiply by 10, so half a space multiplies by about 3 (3 × 3 is close to 10). That puts Q at about 300 g. The value 5.5 times reads halfway as 550 g, as if the axis were an ordinary one. Species Q is farther from the line in grams, but not in number of times.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a graph of the number of hares in a valley on the x-axis against the number of lynx, which eat the hares, on the y-axis. Each point shows both numbers in one year. Arrows join the points in order of time and form a closed loop that is traced again and again: Point 1, Point 2, Point 3, Point 4, and back to Point 1. Each arrow stands for 2 years.

| Point | Hares | Lynx |
|---|---|---|
| 1 | 200 | 10 |
| 2 | 700 | 20 |
| 3 | 450 | 45 |
| 4 | 150 | 30 |

Based on Figure 1, the number of lynx reaches its peak:`,
    options: [`about 2 years after the number of hares does`, `about 4 years after the number of hares does`, `in the same year as the number of hares does`, `about 6 years after the number of hares does`],
    correctAnswer: 0,
    explanation: `Hares are most numerous at Point 2, the point farthest to the right. Lynx are most numerous at Point 3, the highest point. One arrow joins Point 2 to Point 3, so the lynx peak comes about 2 years after the hare peak, when hares are already falling. The value 6 years counts the three arrows from Point 3 around to the next Point 2, which is the time from a lynx peak to the next hare peak. The value 4 years is the time from Point 1 to Point 3.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Figure 1 is a map of a level underground layer of sand and four wells that reach it. Water in the sand flows from places where the water surface has a high elevation toward places where it has a low elevation.

| Well | Elevation of the ground (m) | Depth from the ground to the water surface (m) |
|---|---|---|
| P | 50 | 10 |
| Q | 45 | 2 |
| R | 60 | 25 |
| S | 42 | 5 |

A chemical leaks into the water at Well P. Based on Figure 1, the chemical could be carried toward which of the other wells?`,
    options: [`Wells R and S only`, `Wells Q and S only`, `Well S only`, `Well R only`],
    correctAnswer: 0,
    explanation: `Subtract each depth from the elevation of the ground to find the elevation of the water surface: P 40 m, Q 43 m, R 35 m and S 37 m. Water flows from P toward lower water surfaces, at R and S. The ground at Q and S is lower than the ground at P, but the water at Q stands higher than at P, so water flows from Q toward P. The ground at R is the highest of all, yet its water surface is the lowest.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-tables-graphs-act')
