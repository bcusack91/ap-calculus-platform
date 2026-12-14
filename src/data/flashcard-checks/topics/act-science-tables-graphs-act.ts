import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-tables-graphs-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Table 1 has columns for height at Day 10 (cm), height at Day 20 (cm) and leaves at Day 20. A question asks for the Day 20 height at a dose of 15 g. What are the three steps of the look-up?`]: {
    question: r`Students wrapped a hot-water pipe in four kinds of insulation.

| Insulation | Thickness (mm) | Heat lost in 1 h (kJ) | Outer surface temperature (°C) |
|---|---|---|---|
| Foam | 10 | 85 | 31 |
| Felt | 15 | 62 | 28 |
| Cork | 20 | 47 | 26 |
| Wool | 25 | 33 | 24 |

According to the table, how much heat was lost in 1 h through the felt insulation?`,
    options: [r`28 kJ`, r`47 kJ`, r`62 kJ`, r`85 kJ`],
    correctAnswer: 2,
    explanation: r`The felt row and the "Heat lost in 1 h (kJ)" column meet at 62 kJ. The value 28 is in the felt row but in the temperature column. The values 85 and 47 are the heat losses in the rows above and below felt.`,
  },
  [r`A question gives a result ('the eggs took 14 days to hatch') and asks for the condition that produced it. How do you read the table?`]: {
    question: r`Weed seeds were soaked in four salt solutions and then planted.

| Salt concentration (g/L) | Seeds sprouted (out of 50) | Days to first sprout |
|---|---|---|
| 0 | 46 | 3 |
| 5 | 38 | 4 |
| 10 | 21 | 6 |
| 15 | 9 | 10 |

According to the table, the first sprout appeared after 10 days at a salt concentration of:`,
    options: [r`15 g/L`, r`0 g/L`, r`5 g/L`, r`10 g/L`],
    correctAnswer: 0,
    explanation: r`Find 10 in the "Days to first sprout" column: it is in the last row, and reading left gives 15 g/L. Answering 10 g/L takes the number 10 from the concentration column, the right number in the wrong column. Answering 0 g/L or 5 g/L picks a row where the first sprout came much sooner, after 3 or 4 days.`,
  },
  [r`A column is headed 'Total mass of sediment in trap (g)' and reads 12, 33, 40 for Weeks 1 to 3. How much sediment entered during Week 3, and how do you know?`]: {
    question: r`A data logger recorded the total energy a solar panel had produced since sunrise.

| Hours after sunrise | Total energy produced (Wh) |
|---|---|
| 2 | 40 |
| 4 | 150 |
| 6 | 310 |
| 8 | 440 |
| 10 | 520 |

How much energy did the panel produce from hour 6 to hour 8?`,
    options: [r`440 Wh`, r`310 Wh`, r`160 Wh`, r`130 Wh`],
    correctAnswer: 3,
    explanation: r`The column is a running total, so subtract: 440 − 310 = 130 Wh. Answering 440 Wh gives everything since sunrise, and 310 Wh is the total at hour 6. Answering 160 Wh is the energy from hour 4 to hour 6, one interval too early.`,
  },
  [r`A table cell reads 'ND' and another value carries an asterisk (*). What must you do before you answer?`]: {
    question: r`Students measured carbon monoxide (CO) at seven spots around a school.

| Spot | CO (ppm) |
|---|---|
| Parking lot | 9 |
| Bus stop | 14* |
| Field | ND |
| Gym door | 4 |
| Kitchen vent | 11* |
| Library | ND |
| Loading dock | 16* |

ND = not detected (below 1 ppm). *Measured during a fire drill, while buses idled nearby.

Leaving out the readings taken during the drill, at how many spots was CO detected?`,
    options: [r`5`, r`2`, r`4`, r`3`],
    correctAnswer: 1,
    explanation: r`Cross out the three starred drill readings, which leaves the parking lot, field, gym door and library. ND means not detected, so only the parking lot (9) and gym door (4) count: 2 spots. Answering 4 counts the ND rows as readings, and 5 ignores the asterisk note and counts every number. Answering 3 counts the starred rows.`,
  },
  [r`'Of the wells deeper than 30 m, which had the highest nitrate level?' In what order do you work, and does a well exactly 30 m deep count?`]: {
    question: r`Five soil samples were taken from different depths in a field.

| Sample | Depth (cm) | Water content (%) | Organic matter (%) |
|---|---|---|---|
| 1 | 5 | 18 | 7.2 |
| 2 | 15 | 29 | 5.1 |
| 3 | 20 | 21 | 4.6 |
| 4 | 30 | 27 | 2.9 |
| 5 | 40 | 22 | 1.8 |

Of the samples taken deeper than 15 cm, which had the greatest water content?`,
    options: [r`Sample 2`, r`Sample 4`, r`Sample 5`, r`Sample 1`],
    correctAnswer: 1,
    explanation: r`Cross out Samples 1 and 2 first: Sample 2 was taken at exactly 15 cm, which is not deeper than 15 cm. Of Samples 3, 4 and 5 (21%, 27% and 22%), Sample 4 has the most water. Sample 2 has the most water in the whole table but fails the depth condition, Sample 5 is simply the deepest, and Sample 1 has the most organic matter, the wrong column.`,
  },
  [r`An axis is labeled 0, 20, 40, 60 with one unlabeled gridline between each pair of labels. What is one gridline worth, and what does a point halfway between the 40 and 50 gridlines read?`]: {
    question: r`A line graph has time (s) on the x-axis and the pressure inside a sealed syringe (kPa) on the y-axis. The y-axis is labeled 0, 50, 100, 150 and 200, with four evenly spaced unlabeled gridlines between each pair of labels. At 8 s, the line is on the second unlabeled gridline above the 100 label.

According to the graph, the pressure at 8 s was:`,
    options: [r`102 kPa`, r`110 kPa`, r`120 kPa`, r`125 kPa`],
    correctAnswer: 2,
    explanation: r`Four unlabeled gridlines split each 50 kPa into five steps, so each gridline is worth 10 kPa, and two gridlines above 100 is 120 kPa. Answering 125 kPa divides 50 by 4, the number of unlabeled lines, instead of by the 5 spaces. Answering 102 kPa counts each gridline as 1, and 110 kPa counts only one gridline.`,
  },
  [r`A bar graph shows two bars for each soil: the key says dark bars are plants watered daily and light bars are plants watered weekly. A question asks about weekly watering. What do you check first?`]: {
    question: r`Figure 1 is a bar graph of the mean number of eggs laid per hen each week on three farms. The y-axis has gridlines every 1 egg from 0 to 8. Each farm has two bars: the key shows that striped bars are hens fed Diet P and plain bars are hens fed Diet Q.

- Farm 1: the striped bar ends at 5; the plain bar ends at 6.
- Farm 2: the striped bar ends at 4; the plain bar ends halfway between 6 and 7.
- Farm 3: the striped bar ends halfway between 3 and 4; the plain bar ends at 7.

According to Figure 1, the mean number of eggs per week for Farm 2 hens fed Diet P was:`,
    options: [r`4 eggs`, r`6.5 eggs`, r`5 eggs`, r`3.5 eggs`],
    correctAnswer: 0,
    explanation: r`The key says Diet P is the striped bar, and the striped Farm 2 bar ends at 4. Answering 6.5 eggs reads the plain bar (Diet Q) on the right farm. Answering 5 eggs and 3.5 eggs read the striped bars for Farm 1 and Farm 3.`,
  },
  [r`On a scatterplot of body mass (x-axis) against heart rate (y-axis), what does one dot stand for, and how do you answer 'How many animals heavier than 10 kg had a rate above 72?'`]: {
    question: r`Figure 1 is a scatterplot of wingspan (cm) on the x-axis against top flight speed (km/h) on the y-axis for seven bird species. The seven dots are at (20, 30), (35, 45), (50, 40), (65, 55), (80, 50), (95, 70) and (110, 75).

According to Figure 1, how many species with a wingspan greater than 40 cm had a top speed of less than 55 km/h?`,
    options: [r`5`, r`3`, r`4`, r`2`],
    correctAnswer: 3,
    explanation: r`Each dot is one species. Five dots have a wingspan above 40 cm, and of those only (50, 40) and (80, 50) have a speed below 55 km/h, so the answer is 2. Answering 3 counts the dot at exactly 55 km/h, and 5 stops after the wingspan condition. Answering 4 counts every speed below 55 km/h whatever the wingspan.`,
  },
  [r`One graph has a solid, a dashed and a dotted line for three groups, all read on the same axes. How do you compare the groups at one time, and what does a point where two lines cross tell you?`]: {
    question: r`Figure 1 is a line graph of time (min) against the volume of gas (mL) released by three yeast mixtures, all read on the same axes. The key shows a solid line for 5% sugar, a dashed line for 10% sugar and a dotted line for 20% sugar.

- Solid line: 4 at 10 min, 9 at 20 min, 12 at 30 min.
- Dashed line: 2 at 10 min, 9 at 20 min, 18 at 30 min.
- Dotted line: 7 at 10 min, 13 at 20 min, 18 at 30 min.

According to Figure 1, at what time had the 5% and 10% sugar mixtures released the same volume of gas?`,
    options: [r`9 min`, r`18 min`, r`20 min`, r`30 min`],
    correctAnswer: 2,
    explanation: r`The 5% mixture is the solid line and the 10% mixture is the dashed line; they cross at 20 min, where both read 9 mL. Answering 30 min takes the crossing of the dashed and dotted lines, the 10% and 20% mixtures. Answering 9 min or 18 min copies a volume from the y-axis as if it were a time.`,
  },
  [r`A graph has a left y-axis in °C for the solid line and a right y-axis in mg/L for the dashed line. How do you read a value on the dashed line?`]: {
    question: r`Figure 1 tracks a patient with a fever for 12 hours. The solid line is body temperature, read on the left axis, which runs from 36°C at the bottom to 40°C at the top. The dashed line is heart rate, read on the right axis, which runs from 60 beats per min at the bottom to 120 at the top. At 4 h, the dashed line is at the very top of the graph and the solid line is three quarters of the way up.

According to Figure 1, the patient's heart rate at 4 h was:`,
    options: [r`120 beats per min`, r`105 beats per min`, r`40 beats per min`, r`39 beats per min`],
    correctAnswer: 0,
    explanation: r`Heart rate is the dashed line, read on the right axis, and the top of that axis is 120 beats per min. Answering 40 reads the dashed line against the left axis, and 39 reads the solid line on the left axis, which is the temperature. Answering 105 reads the solid line against the right axis.`,
  },
  [r`A passage has two graphs with the same axes, and the stem does not say which figure to use. How do you pick the right one?`]: {
    question: r`Figure 1 and Figure 2 are both bar graphs of the number of ladybugs counted on four kinds of plant in one garden. Figure 1 shows counts made in June, and Figure 2 shows counts made in August.

- Figure 1: beans 12, peppers 30, roses 18, squash 7.
- Figure 2: beans 22, peppers 15, roses 26, squash 9.

Based on the figures, how many ladybugs were counted on the roses in August?`,
    options: [r`18`, r`22`, r`30`, r`26`],
    correctAnswer: 3,
    explanation: r`The two figures have the same axes and differ only in the month in their captions. August is Figure 2, where the roses bar reads 26. Answering 18 reads the roses bar in Figure 1, the June counts. Answering 22 reads the beans bar in the right figure, and 30 is the June count on peppers.`,
  },
  [r`A stem describes a result ('began at 1.5 V and was still above 1.1 V after 10 h') and asks which brand it fits. How do you test the choices?`]: {
    question: r`Figure 1 is a line graph of drying time (days) against mass (g) for slices of four fruits.

- Apple: 100 g on Day 0, 70 g on Day 2, 45 g on Day 4.
- Banana: 100 g on Day 0, 82 g on Day 2, 60 g on Day 4.
- Grape: 100 g on Day 0, 85 g on Day 2, 72 g on Day 4.
- Pear: 100 g on Day 0, 75 g on Day 2, 55 g on Day 4.

A student writes that one fruit "lost less than 20 g in the first 2 days and was below 65 g by Day 4." Based on Figure 1, the student is describing:`,
    options: [r`Apple`, r`Banana`, r`Grape`, r`Pear`],
    correctAnswer: 1,
    explanation: r`Test each fact. Lost less than 20 g by Day 2: banana (18 g) and grape (15 g) pass, while apple (30 g) and pear (25 g) fail. Below 65 g on Day 4: banana (60 g) passes and grape (72 g) fails. Grape passes only the first fact, and apple and pear pass only the second.`,
  },
  [r`A diagram has temperature on the x-axis and pressure on the y-axis, with regions labeled 'liquid' and 'gas'. How do you find the state at 200°C and 50 atm?`]: {
    question: r`Figure 1 is a diagram with soil pH on the x-axis and aluminum in the soil (mg/kg) on the y-axis. Labeled regions give the flower color of a hydrangea grown under each pair of conditions. At pH 5, the region labeled "pink" covers 0 to 20 mg/kg, "purple" covers 20 to 50 mg/kg, "blue" covers 50 to 150 mg/kg, and "deep blue" covers values above 150 mg/kg. At pH 7, "pink" covers 0 to 80 mg/kg, "purple" covers 80 to 160 mg/kg, "blue" covers 160 to 300 mg/kg, and "deep blue" covers values above 300 mg/kg.

According to Figure 1, a hydrangea grown at pH 7 in soil with 120 mg/kg of aluminum has flowers that are:`,
    options: [r`purple`, r`pink`, r`blue`, r`deep blue`],
    correctAnswer: 0,
    explanation: r`Place the point from both coordinates: at pH 7, 120 mg/kg lies between 80 and 160, the purple region. Answering blue uses the boundaries at pH 5, where 120 mg/kg falls in the blue region. Answering pink goes by the high pH alone without placing the aluminum value, and deep blue guesses from the amount of aluminum alone.`,
  },
  [r`A graph of lake temperature puts depth (m) on the vertical axis, with 0 m at the top. Where on the page is the surface, and where is the deepest water?`]: {
    question: r`Figure 1 shows the temperature of the rock in a deep mine. Depth (m) is on the vertical axis, labeled 0 at the top of the axis and 2,000 at the bottom. Temperature (°C) is on the horizontal axis. The curve passes through three points: one near the top of the graph at 15°C, one in the middle at 35°C, and one near the bottom of the graph at 55°C.

Based on Figure 1, as depth increases, the temperature of the rock:`,
    options: [r`falls steadily.`, r`stays the same.`, r`rises, then falls.`, r`rises steadily.`],
    correctAnswer: 3,
    explanation: r`The depth axis is reversed, so deeper rock is lower on the page, and the lower points are warmer: 15°C, then 35°C, then 55°C. "Falls steadily" reads the axis as an ordinary one, with depth increasing up the page. "Stays the same" and "rises, then falls" do not match any reading of the three points.`,
  },
  [r`A log-scale axis has evenly spaced gridlines labeled 1, 10, 100, 1,000. What does each step up one gridline do to the value, and how many times larger is the fourth gridline than the second?`]: {
    question: r`Figure 1 is a bar graph of the brightness of four stars, measured as multiples of the Sun's brightness. The y-axis is a log scale with evenly spaced gridlines labeled 0.01, 0.1, 1, 10 and 100. The bar for Star P ends on the lowest gridline, and the bar for Star Q ends on the highest gridline.

According to Figure 1, Star Q is how many times as bright as Star P?`,
    options: [r`4 times`, r`40 times`, r`10,000 times`, r`1,000 times`],
    correctAnswer: 2,
    explanation: r`Star P is at 0.01 and Star Q is at 100, four gridline steps apart, and each step multiplies by 10: 10 × 10 × 10 × 10 = 10,000. Answering 4 times counts the steps as single units, and 40 times multiplies the number of steps by 10. Answering 1,000 times counts only three steps, one step too few.`,
  },
  [r`A stacked bar runs from 0% to 100%: sand from 0% to 40%, silt from 40% to 70%, clay from 70% to 100%. What percent of the soil is silt?`]: {
    question: r`In a zoo study, a single stacked bar shows how a sloth spent the 24 hours of one day. From the bottom, sleeping runs from 0 to 15 h, feeding from 15 to 18 h, moving from 18 to 20 h, and resting while awake from 20 to 24 h.

According to the bar, how many hours did the sloth spend feeding?`,
    options: [r`15 h`, r`3 h`, r`18 h`, r`4 h`],
    correctAnswer: 1,
    explanation: r`A segment's value is its top minus its bottom: 18 − 15 = 3 h. Answering 18 h reads the top edge of the feeding segment, which includes the sleeping below it. Answering 15 h reads the bottom edge, the sleeping time, and 4 h is the resting segment.`,
  },
}
