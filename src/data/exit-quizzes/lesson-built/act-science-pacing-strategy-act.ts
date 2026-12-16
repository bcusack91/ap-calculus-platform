/**
 * Exit-quiz pool for the ACT Science Strategy & Pacing lesson (questions first on data
 * passages, finding the right figure, unfamiliar words as labels, reading conflicting
 * viewpoints in full, testing choices one piece at a time, cutting choices by range and
 * direction), written from the 3-part lesson and tagged by exam-yield tier
 * (see ../lesson-built.ts). Every item is a real science question carrying its own data.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

const WIRE = `A student measured the electrical resistance of wires made of one metal.

Table 1: wires of diameter 0.5 mm

| Length (m) | Resistance (ohms) |
|---|---|
| 1 | 0.9 |
| 2 | 1.8 |
| 4 | 3.6 |

Table 2: wires of length 2 m

| Diameter (mm) | Resistance (ohms) |
|---|---|
| 0.25 | 7.2 |
| 0.5 | 1.8 |
| 1.0 | 0.45 |`

const LID = `A metal lid that is stuck on a glass jar often loosens after the jar is held under hot water.

Student 1: Metal expands more than glass when both are heated by the same amount. Under hot water the lid grows wider than the rim of the jar, so its grip loosens. The air inside the jar plays no part.

Student 2: Hot water warms the air trapped in the jar. The pressure of the warm air rises and pushes outward on the lid, breaking the seal. The lid and the glass expand by amounts too small to matter.`

const BOULDERS = `Large granite boulders lie scattered across a flat plain whose bedrock is limestone.

Scientist 1: A glacier moving south from the Varn Hills, 200 km to the north, carried the boulders here and dropped them when the ice melted. Rock carried inside ice is not tumbled, so the boulders kept their sharp edges, and boulders of every size were dropped together.

Scientist 2: A lake in the Varn Hills, 200 km to the north, burst through its ice dam, and the flood rolled the boulders south. Rolling in water rounds the edges of a rock. As a flood slows, it drops its largest boulders first, so the boulders get smaller with distance from the source.`

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1: Questions First on Data Passages ─────────────────────────
  {
    question: `A student grew radish seedlings under different amounts of daily light and measured them after 3 weeks.

| Light (hours per day) | Leaves per plant | Height (cm) |
|---|---|---|
| 6 | 4 | 3.2 |
| 9 | 6 | 5.0 |
| 12 | 8 | 6.4 |
| 15 | 9 | 6.9 |

According to the table, the seedlings that reached a height of 6.4 cm received how much light per day?`,
    options: [`6.4 hours`, `8 hours`, `12 hours`, `15 hours`],
    correctAnswer: 2,
    explanation: `Find 6.4 in the height column and read left: that row lists 12 hours of light. The 8 comes from the leaves column in the same row, and 6.4 hours copies the height into the light column. Fifteen hours goes with the 6.9 cm row.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Table 1 describes four model rockets.

| Rocket | Mass (g) | Engine burn time (s) | Maximum height (m) |
|---|---|---|---|
| W | 80 | 1.2 | 95 |
| X | 110 | 1.8 | 140 |
| Y | 95 | 1.2 | 110 |
| Z | 140 | 1.8 | 120 |

According to Table 1, what was the maximum height reached by Rocket Y?`,
    options: [`95 m`, `110 m`, `120 m`, `140 m`],
    correctAnswer: 1,
    explanation: `Take the Rocket Y row and the maximum height column: 110 m. 95 is in the Rocket Y row, but it is the mass in grams, and it is also the height of Rocket W. 120 m and 140 m are in the right column but belong to Rockets Z and X.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student tested three solutions.

Table 1

| Solution | pH |
|---|---|
| A | 3 |
| B | 7 |
| C | 9 |

Table 2

| Solution | Conductivity (mS/cm) |
|---|---|
| A | 9 |
| B | 2 |
| C | 12 |

What was the conductivity of Solution C?`,
    options: [`2 mS/cm`, `3 mS/cm`, `9 mS/cm`, `12 mS/cm`],
    correctAnswer: 3,
    explanation: `Conductivity is listed only in Table 2, where the Solution C row reads 12 mS/cm. The 9 is the pH of Solution C from Table 1, the right row of the wrong table, and it is also the conductivity of Solution A. 2 mS/cm belongs to Solution B, and 3 is the pH of Solution A.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Figure 1 is a line graph of time (days) on the x-axis against average plant height (cm) on the y-axis. According to the key, circles mark plants grown in full sun and squares mark plants grown in shade. The line through the circles passes through 2 cm on Day 0, 8 cm on Day 10 and 15 cm on Day 20. The line through the squares passes through 2 cm on Day 0, 5 cm on Day 10 and 9 cm on Day 20.

Based on Figure 1, what was the average height of the shade plants on Day 10?`,
    options: [`5 cm`, `8 cm`, `9 cm`, `15 cm`],
    correctAnswer: 0,
    explanation: `The key says the shade plants are the squares, and the line through the squares is at 5 cm on Day 10. 8 cm is the Day 10 value on the line through the circles, the full-sun plants. 9 cm is the shade value on Day 20, the right line at the wrong day, and 15 cm is the full-sun value on Day 20.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student stirred sugar into water and measured how much had dissolved.

Table 1: water at 20°C

| Stirring time (s) | Sugar dissolved (g) |
|---|---|
| 30 | 4 |
| 60 | 7 |
| 90 | 9 |

Table 2: water at 40°C

| Stirring time (s) | Sugar dissolved (g) |
|---|---|
| 30 | 7 |
| 60 | 12 |
| 90 | 15 |

In water at 40°C, how much sugar had dissolved after 60 s of stirring?`,
    options: [`7 g`, `9 g`, `12 g`, `15 g`],
    correctAnswer: 2,
    explanation: `The two tables have the same columns, so the titles decide: 40°C is Table 2, and its 60 s row reads 12 g. 7 g is the 60 s row of Table 1, the 20°C water, and it is also the 30 s row of Table 2. 15 g is the 90 s row of Table 2, and 9 g is the 90 s row of Table 1.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Figure 1 shows measurements made at one spot in an estuary. Time of day is on the x-axis. The left y-axis is tide height (m), plotted as a solid line. The right y-axis is salinity (parts per thousand), plotted as a dashed line. The solid line passes through 0.4 at 6:00, 1.6 at 9:00, 2.2 at 12:00 and 1.0 at 15:00. The dashed line passes through 8 at 6:00, 19 at 9:00, 27 at 12:00 and 14 at 15:00.

Based on Figure 1, when the salinity was 19 parts per thousand, the tide height was:`,
    options: [`0.4 m`, `1.6 m`, `2.2 m`, `19 m`],
    correctAnswer: 1,
    explanation: `Salinity is the dashed line, read on the right axis: it is 19 at 9:00. Tide height is the solid line, read on the left axis: at 9:00 it is 1.6 m. 19 m reads the salinity value as a height. 2.2 m is the highest tide, at 12:00, and 0.4 m is the tide at 6:00.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${WIRE}

What was the resistance of the wire that was 2 m long and 1.0 mm in diameter?`,
    options: [`0.45 ohms`, `0.9 ohms`, `1.8 ohms`, `3.6 ohms`],
    correctAnswer: 0,
    explanation: `Every wire in Table 1 has a diameter of 0.5 mm, so a 1.0 mm wire can only be in Table 2, whose wires are all 2 m long. Its 1.0 mm row reads 0.45 ohms. 1.8 ohms is the 2 m row of Table 1, which is a 0.5 mm wire. 0.9 ohms matches the "1" in the length column of Table 1, the wrong variable.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Figure 1 describes a lake in July. Depth (m) is on the y-axis, with 0 at the top and 40 at the bottom. Water temperature (°C) is on the x-axis. The curve passes through these points: 0 m, 20°C; 10 m, 20°C; 20 m, 8°C; 30 m, 7°C; 40 m, 6°C.

Based on Figure 1, at what depth was the water temperature 8°C?`,
    options: [`8 m`, `10 m`, `20 m`, `40 m`],
    correctAnswer: 2,
    explanation: `The stem gives a temperature, so start on the x-axis at 8°C and read across to the depth axis: 20 m. 8 m places the temperature on the depth axis, which this graph draws vertically. At 10 m the water was still 20°C, and at 40 m it was 6°C.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Bean plants were grown in three chambers: Group 1 at 400 ppm of carbon dioxide, Group 2 at 800 ppm and Group 3 at 200 ppm. Figure 1 is a line graph of light intensity (units) on the x-axis against rate of photosynthesis (units) on the y-axis, with one curve for each carbon dioxide level. The key labels the curves in ppm only. Points on the curves:

| Light intensity | 200 ppm curve | 400 ppm curve | 800 ppm curve |
|---|---|---|---|
| 200 | 4 | 5 | 6 |
| 600 | 6 | 10 | 14 |
| 1,000 | 6 | 11 | 17 |

Based on Figure 1, what was the rate of photosynthesis for Group 2 at a light intensity of 1,000?`,
    options: [`6`, `11`, `14`, `17`],
    correctAnswer: 3,
    explanation: `The key uses ppm, not group numbers, so translate first: Group 2 was grown at 800 ppm. The 800 ppm curve at a light intensity of 1,000 is at 17. 11 is the 400 ppm curve, which is the second curve listed but is Group 1. 14 is the right curve read at 600, and 6 is the 200 ppm curve.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Students reacted magnesium ribbon with hydrochloric acid in four trials.

Table 1

| Trial | Magnesium (g) | Hydrogen gas collected (mL) | Time to finish (s) |
|---|---|---|---|
| 1 | 0.10 | 100 | 80 |
| 2 | 0.20 | 200 | 85 |
| 3 | 0.10 | 100 | 35 |
| 4 | 0.20 | 200 | 20 |

Table 2

| Trial | Acid concentration (mol/L) | Temperature rise (°C) |
|---|---|---|
| 1 | 0.5 | 4 |
| 2 | 0.5 | 8 |
| 3 | 1.0 | 4 |
| 4 | 2.0 | 8 |

Of the two trials that used 0.10 g of magnesium, the one that finished faster used acid of what concentration?`,
    options: [`0.5 mol/L`, `1.0 mol/L`, `2.0 mol/L`, `4.0 mol/L`],
    correctAnswer: 1,
    explanation: `Table 1 shows that Trials 1 and 3 used 0.10 g, and Trial 3 finished faster (35 s against 80 s). Carry "Trial 3" to Table 2: its acid was 1.0 mol/L. 2.0 mol/L belongs to Trial 4, the fastest trial overall, which used 0.20 g. 0.5 mol/L is the slower trial, Trial 1, and 4.0 copies the temperature rise of Trial 3.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 shows when two kinds of earthquake waves reached four recording stations. Arrival times are measured from the moment of the earthquake.

| Station | Distance from earthquake (km) | P wave arrival (s) | S wave arrival (s) |
|---|---|---|---|
| A | 120 | 20 | 30 |
| B | 240 | 40 | 60 |
| C | 360 | 60 | 90 |
| D | 480 | 80 | 120 |

At the station where the S wave arrived 40 s after the P wave, the distance from the earthquake was:`,
    options: [`120 km`, `240 km`, `360 km`, `480 km`],
    correctAnswer: 3,
    explanation: `The stem asks for the gap between the two arrivals, which is no column of the table, so subtract in each row: 10 s, 20 s, 30 s and 40 s. The 40 s gap is Station D, at 480 km. 240 km is the station where the P wave arrived 40 s after the earthquake, a match of the number and not of the stem. 360 km has a gap of only 30 s.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `${WIRE}

Based on Tables 1 and 2, a wire of the same metal that is 4 m long and 1.0 mm in diameter would most likely have a resistance of:`,
    options: [`0.45 ohms`, `0.90 ohms`, `1.8 ohms`, `3.6 ohms`],
    correctAnswer: 1,
    explanation: `Neither table lists this wire, so find the nearest one: Table 2 gives 0.45 ohms for a 1.0 mm wire that is 2 m long. Table 1 shows that doubling the length doubles the resistance (1.8 to 3.6 ohms), so 4 m gives 0.90 ohms. 3.6 ohms is the 4 m row of Table 1, which is a 0.5 mm wire. 0.45 ohms ignores the change in length.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2: Strange Words and Opposing Views ─────────────────────────
  {
    question: `A spectrophotometer was used to measure the absorbance of crystal violet solutions at a wavelength of 590 nm.

| Crystal violet concentration (µM) | Absorbance |
|---|---|
| 2 | 0.18 |
| 4 | 0.36 |
| 6 | 0.54 |
| 8 | 0.72 |

According to the table, what was the absorbance of the 2 µM solution?`,
    options: [`0.18`, `0.36`, `0.54`, `0.72`],
    correctAnswer: 0,
    explanation: `The instrument and the dye are only labels. The stem names the 2 µM row and the absorbance column, and that cell reads 0.18. 0.36 belongs to 4 µM, which is twice the concentration asked for. 0.54 and 0.72 belong to the 6 µM and 8 µM rows.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The copepod Calanus carries out diel vertical migration. Researchers recorded the average depth of a Calanus population at four times of day.

| Time of day | Average depth (m) |
|---|---|
| 00:00 | 10 |
| 06:00 | 60 |
| 12:00 | 150 |
| 18:00 | 70 |

According to the table, at which time was the population deepest?`,
    options: [`00:00`, `06:00`, `12:00`, `18:00`],
    correctAnswer: 2,
    explanation: `"Diel vertical migration" does not need to be understood: the table gives a depth for each time. The largest depth, 150 m, is in the 12:00 row. 00:00 has the smallest depth, 10 m, so it is when the population was nearest the surface. 06:00 and 18:00 are in between.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Seedlings of the plant Arabidopsis were treated with different doses of the hormone gibberellin, and the hypocotyl of each seedling was measured after 5 days.

| Gibberellin dose (µg) | Average hypocotyl length (mm) |
|---|---|
| 0 | 3 |
| 1 | 5 |
| 2 | 8 |
| 4 | 12 |

Based on the table, as the gibberellin dose increased, the average hypocotyl length:`,
    options: [
      `increased at every dose.`,
      `decreased at every dose.`,
      `increased and then leveled off.`,
      `decreased and then increased.`
    ],
    correctAnswer: 0,
    explanation: `Call the hypocotyl "the part measured". Its length goes 3, 5, 8, 12 as the dose goes up, a rise at every step. Nothing in the column falls, which rules out both choices with a decrease. The last step, from 8 to 12, is the largest of all, so the length did not level off.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${LID}

According to Student 1, the lid loosens because the lid:`,
    options: [
      `is pushed outward by the warm air.`,
      `expands more than the glass rim.`,
      `expands less than the glass rim.`,
      `is softened by the hot water.`
    ],
    correctAnswer: 1,
    explanation: `Student 1's cause is that metal expands more than glass, so the lid grows wider than the rim. Warm air pushing on the lid is Student 2's cause, and Student 1 says the air plays no part. "Expands less" reverses Student 1's claim, and neither student says the lid softens.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Researchers tested a newly discovered compound, lunarin, by adding it to cultures of Bacterium F and counting the cells still alive after 1 hour.

| Lunarin (mg/L) | 0 | 5 | 10 | 20 |
|---|---|---|---|---|
| Surviving cells (thousands) | 480 | 310 | 150 | 40 |

Which statement can NOT be concluded from the table?`,
    options: [
      `Fewer cells survived as the lunarin concentration rose`,
      `Lunarin is safe for humans to take as a medicine`,
      `About 150 thousand cells survived at 10 mg/L lunarin`,
      `The culture with no lunarin had the most surviving cells`
    ],
    correctAnswer: 1,
    explanation: `The table reports only how Bacterium F responds to lunarin, so nothing in it addresses safety in humans; that claim needs outside information. Survival falling from 480 to 40 thousand as concentration rose, about 150 thousand cells at 10 mg/L, and the most survivors at 0 mg/L can all be read directly from the table.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${LID}

A small hole is punched in the lid of a stuck jar, so that air can pass freely in and out. When the jar is held under hot water, the lid still loosens. This finding weakens the explanation of:`,
    options: [`Student 1 only.`, `Student 2 only.`, `both students.`, `neither student.`],
    correctAnswer: 1,
    explanation: `With a hole in the lid, the pressure of the air inside cannot build up, yet the lid still loosened. Student 2 needs that pressure, so Student 2's explanation is weakened. Student 1 says the air plays no part and the lid simply expands more than the glass, which the hole does not change, so Student 1's explanation is not weakened.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${BOULDERS}

Scientist 1 and Scientist 2 would most likely agree that the boulders:`,
    options: [
      `were rounded as they rolled in water.`,
      `broke off the limestone under the plain.`,
      `were dropped together when ice melted.`,
      `were carried to the plain from the north.`
    ],
    correctAnswer: 3,
    explanation: `Both views start in the Varn Hills, 200 km to the north, and both say the boulders were moved south to the plain. Rounding in water is Scientist 2's claim only, and dropping from melting ice is Scientist 1's claim only. Neither scientist says the granite boulders came from the limestone bedrock.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The marine bacterium Vibrio fischeri produces light by means of an enzyme called luciferase. Researchers measured the light produced per cell in cultures of different densities.

| Cell density (million cells per mL) | Light per cell (relative units) |
|---|---|
| 1 | 0 |
| 10 | 0 |
| 50 | 8 |
| 100 | 9 |

Which statement is supported by the table?`,
    options: [
      `Cells produced light at the two highest densities only.`,
      `Cells produced light in direct proportion to density.`,
      `Cells produced the most light at 10 million per mL.`,
      `Cells produce light in order to attract their prey.`
    ],
    correctAnswer: 0,
    explanation: `Ignore the names and read the light column: 0, 0, 8, 9. Light appears only in the 50 and 100 million rows, the two highest densities. It is not proportional to density, since density rose tenfold from 1 to 10 with no light and doubled from 50 to 100 with almost no change. The purpose of the light is never tested, so that choice needs an outside fact.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `${BOULDERS}

If Scientist 2 is correct, then compared with the boulders at the northern end of the plain, the boulders at the southern end should be:`,
    options: [
      `larger, with rounded edges.`,
      `smaller, with sharp edges.`,
      `smaller, with rounded edges.`,
      `the same size, with sharp edges.`
    ],
    correctAnswer: 2,
    explanation: `Scientist 2 says the flood came from the north, rounded the rocks as it rolled them, and dropped its largest boulders first. The southern end is farther from the source, so its boulders should be smaller, and all of them should be rounded. Sharp edges and boulders of every size together are what Scientist 1 expects from a glacier. "Larger" reverses the order in which a slowing flood drops its load.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${BOULDERS}

A survey finds that nearly all of the boulders have rounded edges and that boulders of every size are mixed together at both the northern and the southern ends of the plain. These findings weaken the explanation of:`,
    options: [`Scientist 1 only.`, `Scientist 2 only.`, `both scientists.`, `neither scientist.`],
    correctAnswer: 2,
    explanation: `Test each finding against each view. Rounded edges contradict Scientist 1, who says the boulders kept their sharp edges. Sizes mixed together at both ends contradict Scientist 2, who says the boulders get smaller with distance from the source. Each view is contradicted by one of the two findings, so both are weakened.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${BOULDERS}

Which finding would weaken the explanations of both scientists?`,
    options: [
      `The boulders are largest at the northern end of the plain.`,
      `Most of the boulders have sharp, unworn edges.`,
      `Most of the boulders have smooth, rounded edges.`,
      `The boulders match granite found only far to the south.`
    ],
    correctAnswer: 3,
    explanation: `To weaken both views, a finding must contradict something they share, and both say the boulders came from the Varn Hills to the north. Granite that exists only to the south contradicts that. Sharp edges weaken Scientist 2 only, and rounded edges weaken Scientist 1 only. Larger boulders at the northern end are what Scientist 2 predicts.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Albedo is the fraction of incoming sunlight that a surface reflects. The sunlight that is not reflected is absorbed.

| Surface | Albedo | Midday surface temperature (°C) |
|---|---|---|
| Fresh snow | 0.85 | −2 |
| Dry sand | 0.40 | 38 |
| Grass | 0.25 | 30 |
| Asphalt | 0.10 | 52 |

Which surface absorbed the greatest fraction of the incoming sunlight, and what fraction did it absorb?`,
    options: [`Fresh snow, 0.85`, `Fresh snow, 0.15`, `Asphalt, 0.10`, `Asphalt, 0.90`],
    correctAnswer: 3,
    explanation: `Use the definition the passage gives: albedo is the fraction reflected, so the fraction absorbed is 1 minus the albedo. The lowest albedo, 0.10 for asphalt, means the most absorbed: 1 − 0.10 = 0.90. Fresh snow has the largest number in the column, but that number is what it reflects. "Asphalt, 0.10" names the right surface and gives the fraction it reflected.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `${LID}

A sealed container has a lid and a body made of the same metal, with air trapped inside. The container is held under hot water. Which of the students would predict that the lid loosens?`,
    options: [`Student 1 only`, `Student 2 only`, `Both students`, `Neither student`],
    correctAnswer: 1,
    explanation: `Student 1 needs the lid to expand more than the rim. Here both are the same metal and expand equally, so Student 1 would not predict loosening. Student 2 needs only trapped air that warms and pushes outward, and the sealed container has that, so Student 2 would predict that the lid loosens.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3: Pace, Eliminate, Guess ─────────────────────────
  {
    question: `A student counted the oxygen bubbles released by a water plant under a lamp, first in plain water and then in water with baking soda added.

| Light intensity (lux) | Bubbles per minute, plain water | Bubbles per minute, baking soda added |
|---|---|---|
| 100 | 4 | 7 |
| 200 | 9 | 15 |
| 400 | 16 | 28 |

Which statement is supported by the table?`,
    options: [
      `As light intensity rose, the bubble rate fell, and it was greater in plain water.`,
      `As light intensity rose, the bubble rate fell, and it was greater with baking soda.`,
      `As light intensity rose, the bubble rate rose, and it was greater with baking soda.`,
      `As light intensity rose, the bubble rate rose, and it was greater in plain water.`
    ],
    correctAnswer: 2,
    explanation: `Test the first half: both columns rise going down (4, 9, 16 and 7, 15, 28), so the two "fell" choices are out. Test the second half on one row: 7 with baking soda against 4 in plain water. The choice that names plain water has a true first half and a false second half.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A student measured how much of a salt dissolved in 100 mL of water at four temperatures.

| Temperature (°C) | Salt dissolved (g) |
|---|---|
| 10 | 21 |
| 20 | 32 |
| 30 | 46 |
| 40 | 64 |

At 25°C, the mass of salt that would dissolve in 100 mL of water would most likely be closest to:`,
    options: [`30 g`, `38 g`, `47 g`, `55 g`],
    correctAnswer: 1,
    explanation: `25°C lies between 20°C and 30°C, so the mass lies between 32 g and 46 g, and only 38 g does. 30 g is less than the amount that dissolved at 20°C. 47 g and 55 g are both more than the amount at 30°C, a warmer temperature than the one asked about.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A weather balloon recorded air pressure as it rose.

| Altitude (km) | Air pressure (kPa) |
|---|---|
| 0 | 101 |
| 2 | 80 |
| 4 | 62 |
| 6 | 47 |

If the balloon had also recorded the air pressure at 8 km, the reading would most likely have been closest to:`,
    options: [`36 kPa`, `47 kPa`, `62 kPa`, `80 kPa`],
    correctAnswer: 0,
    explanation: `Pressure falls at every step up, so the reading at 8 km must be below the 6 km value of 47 kPa. Only 36 kPa is. 47 kPa repeats the 6 km reading as if the fall had stopped, and 62 kPa and 80 kPa are the readings at lower altitudes, which would mean the pressure rose.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A student timed a pendulum with bobs of different masses on a string of fixed length.

| Mass of bob (g) | Time for one swing (s) |
|---|---|
| 50 | 1.4 |
| 100 | 1.4 |
| 200 | 1.4 |

A classmate claims that a heavier bob takes longer to complete one swing. Do the data support this claim?`,
    options: [
      `Yes, because the time for one swing rose as the mass rose.`,
      `Yes, because the time for one swing was 1.4 s in each trial.`,
      `No, because the time for one swing fell as the mass rose.`,
      `No, because the time for one swing was 1.4 s in each trial.`
    ],
    correctAnswer: 3,
    explanation: `Check the reasons first. The time column reads 1.4, 1.4, 1.4, so the reasons that say the time rose or fell misstate the table. The true reason is that the time was the same in every trial, and an unchanged time means mass made no difference, so the claim is not supported. "Yes" with that same reason draws the wrong conclusion from it.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The table summarizes the heights of two bean varieties grown with different amounts of water.

| Water per day (mL) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Variety R height (cm) | 8 | 14 | 19 | 22 | 23 |
| Variety S height (cm) | 11 | 15 | 18 | 20 | 21 |

Which statement is supported by the data?`,
    options: [
      `Variety R was taller than Variety S at every watering level from 10 to 50 mL`,
      `Variety S was taller at 10 and 20 mL, and Variety R at 30 mL and above`,
      `Variety R was taller at 10 and 20 mL, and Variety S at 30 mL and above`,
      `Variety S was taller at 10 through 30 mL, and Variety R at 40 mL and above`
    ],
    correctAnswer: 1,
    explanation: `Checking each column shows Variety S taller at 10 mL (11 vs. 8) and 20 mL (15 vs. 14), and Variety R taller from 30 mL on (19 vs. 18, 22 vs. 20, 23 vs. 21). Variety R being taller "at every watering level" fails the 10 mL and 20 mL columns. Swapping the two varieties reverses every comparison, and placing the switch after 30 mL is wrong because Variety R was already taller at 30 mL (19 vs. 18).`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Algae biomass was measured at three river sites over 10 days.

| Day | Site P (g per square meter) | Site Q (g per square meter) | Site R (g per square meter) |
|---|---|---|---|
| 0 | 2.0 | 11.5 | 6.0 |
| 5 | 5.5 | 12.0 | 7.0 |
| 10 | 9.0 | 12.4 | 8.1 |

Which site had the greatest increase in biomass from Day 0 to Day 10, and which site had the greatest biomass on Day 10?`,
    options: [
      `Greatest increase: Site Q; greatest biomass: Site Q`,
      `Greatest increase: Site P; greatest biomass: Site Q`,
      `Greatest increase: Site P; greatest biomass: Site P`,
      `Greatest increase: Site R; greatest biomass: Site Q`
    ],
    correctAnswer: 1,
    explanation: `Site P rose by 7.0, far more than Site Q (0.9) or Site R (2.1), so P had the greatest increase. On Day 10, though, Site Q's 12.4 is the largest value in that row, so Q had the greatest biomass. Picking P for both confuses the steepest growth with the highest value, and picking Q for both does the reverse; Site R leads neither column.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `One end of each of four metal rods was placed in boiling water, and a student timed how long the heat took to reach the far end.

| Metal | Density (g/cm³) | Time for heat to reach the far end (s) |
|---|---|---|
| Aluminum | 2.7 | 18 |
| Brass | 8.5 | 39 |
| Copper | 8.9 | 11 |
| Iron | 7.9 | 52 |

Which list orders the metals from the shortest time to the longest time?`,
    options: [
      `Copper, aluminum, brass, iron`,
      `Copper, brass, aluminum, iron`,
      `Aluminum, iron, brass, copper`,
      `Iron, brass, aluminum, copper`
    ],
    correctAnswer: 0,
    explanation: `Test one piece at a time. The shortest time is 11 s, copper, so the two lists that do not start with copper are out. The next shortest is 18 s, aluminum, which settles it: copper, aluminum, brass, iron. The list that starts with aluminum is the order by density, the wrong column, and the list that starts with iron runs from longest to shortest.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A powdered catalyst was added to a solution, and a student timed how long the reaction took to produce 50 mL of gas.

| Mass of catalyst (g) | Time to produce 50 mL of gas (s) |
|---|---|
| 1 | 120 |
| 2 | 60 |
| 4 | 30 |

A student claims that each doubling of the catalyst mass cut the time in half. Do the data support this claim?`,
    options: [
      `No, because the time fell by 60 s at each step.`,
      `No, because the time doubled when the mass doubled.`,
      `Yes, because the time went from 120 s to 60 s to 30 s.`,
      `Yes, because the time fell by 60 s at each step.`
    ],
    correctAnswer: 2,
    explanation: `Check the reasons first. The time fell by 60 s and then by 30 s, so "fell by 60 s at each step" misstates the table, and both choices that use it are out. The time never rose, so "doubled" is out too. The reason left is true, and 120 to 60 to 30 is a halving each time the mass doubled, so the answer is Yes.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `The activity of two enzymes was measured at four temperatures.

| Temperature (°C) | Enzyme A activity (units) | Enzyme B activity (units) |
|---|---|---|
| 10 | 12 | 8 |
| 20 | 25 | 15 |
| 30 | 41 | 24 |
| 40 | 18 | 36 |

Which statement is supported by the table?`,
    options: [
      `Both enzymes were most active at 30°C, and Enzyme A was more active than Enzyme B there.`,
      `Both enzymes lost activity from 30°C to 40°C, and Enzyme B was more active at 40°C.`,
      `Both enzymes gained activity from 10°C to 30°C, and Enzyme A led at every temperature.`,
      `Both enzymes gained activity from 10°C to 30°C, and only Enzyme B gained from 30°C to 40°C.`
    ],
    correctAnswer: 3,
    explanation: `Test the first half of each choice. Enzyme B was most active at 40°C (36), not 30°C, and it gained from 30°C to 40°C, so the choice that names 30°C as the peak and the choice that says both lost activity are out. Both remaining choices start with a true half, so test the second: at 40°C Enzyme A had 18 and Enzyme B had 36, so A did not lead at every temperature. Only Enzyme B rose from 30°C to 40°C (24 to 36), while Enzyme A fell (41 to 18).`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A light meter was placed at three distances from a lamp.

| Distance from lamp (cm) | Light intensity (lux) |
|---|---|
| 10 | 1,600 |
| 20 | 400 |
| 40 | 100 |

If the light meter had been placed 30 cm from the lamp, the reading would most likely have been closest to:`,
    options: [`450 lux`, `250 lux`, `180 lux`, `60 lux`],
    correctAnswer: 2,
    explanation: `30 cm lies between 20 cm and 40 cm, so the reading lies between 400 and 100 lux, which removes 450 and 60. To choose between 250 and 180, use the pattern: each doubling of distance divides the intensity by 4, so the drop is steep at first and then flattens, and the reading at 30 cm is below the halfway value of 250. Tripling the distance from 10 cm divides 1,600 by 9, about 180 lux.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Wheat was grown on five plots that received different amounts of nitrogen fertilizer.

| Nitrogen applied (kg per hectare) | Grain yield (tonnes per hectare) |
|---|---|
| 0 | 3.0 |
| 50 | 4.6 |
| 100 | 5.8 |
| 150 | 6.1 |
| 200 | 5.5 |

A student concludes that adding more nitrogen always increases the grain yield. Do the data support this conclusion?`,
    options: [
      `No, because the yield at 200 kg was lower than the yield at 150 kg.`,
      `No, because the yield at 100 kg was lower than the yield at 50 kg.`,
      `Yes, because the yield at 200 kg was higher than the yield at 0 kg.`,
      `Yes, because the yield rose at every step from 0 kg to 200 kg.`
    ],
    correctAnswer: 0,
    explanation: `Check the reasons first. The yield at 100 kg (5.8) was higher than at 50 kg (4.6), and the yield did not rise at every step, so those two reasons misstate the table. Two true reasons remain. The yield at 200 kg does beat the yield at 0 kg, but "always" needs every step to rise, and the fall from 6.1 to 5.5 breaks it, so the answer is No.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A student pulled two carts along a level track with a measured force and recorded the acceleration of each cart.

Table 1: cart of mass 1.0 kg

| Force (N) | Acceleration (m/s²) |
|---|---|
| 2 | 2.0 |
| 4 | 4.0 |
| 6 | 6.0 |

Table 2: cart of mass 2.0 kg

| Force (N) | Acceleration (m/s²) |
|---|---|
| 2 | 1.0 |
| 4 | 2.0 |
| 6 | 3.0 |

If a cart of mass 4.0 kg were pulled with a force of 6 N on the same track, its acceleration would most likely be closest to:`,
    options: [`0.75 m/s²`, `1.5 m/s²`, `3.0 m/s²`, `12 m/s²`],
    correctAnswer: 1,
    explanation: `Use direction first. At 6 N the heavier cart accelerated less (3.0 against 6.0), so a cart heavier still must come in below 3.0, which removes 3.0 and 12. Then use the pattern: doubling the mass from 1.0 kg to 2.0 kg halved the acceleration, so doubling again to 4.0 kg halves 3.0 to 1.5. 0.75 halves twice, and 12 doubles the acceleration of the light cart.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `Table 1 gives the spectral class, distance and brightness of five stars. Table 2 gives the surface temperatures of stars in each class.

Table 1

| Star | Class | Distance (light-years) | Luminosity (Sun = 1) |
|---|---|---|---|
| V | A | 26 | 50 |
| W | G | 12 | 0.9 |
| X | F | 40 | 4 |
| Y | B | 140 | 300 |
| Z | F | 18 | 6 |

Table 2

| Class | Surface temperature (K) |
|---|---|
| B | 10,000 to 30,000 |
| A | 7,500 to 10,000 |
| F | 6,000 to 7,500 |
| G | 5,000 to 6,000 |

Of the stars in Table 1 that must have surface temperatures of at least 7,500 K, the one closest to Earth has a luminosity of:`,
    options: [`0.9`, `6`, `50`, `300`],
    correctAnswer: 2,
    explanation: `Start with the filter. Only Classes A and B are entirely at or above 7,500 K, so Table 2 leaves Stars V and Y. Star V is closer, 26 light-years against 140, and its luminosity is 50. The answer 6 belongs to Star Z, whose class can be as cool as 6,000 K. The answer 0.9 belongs to the nearest star of all, which is too cool, and 300 is the other hot star, which is farther away.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A fluid is *thixotropic* if its viscosity (resistance to flow) falls the longer it is stirred at one speed. It is *shear-thinning* if its viscosity is lower at higher stirring speeds, however long it is stirred.

A technician stirred a fresh sample of Fluid N slowly and measured a viscosity of 50 units after 1 min. The technician then stirred the same sample fast for 9 min more and measured 20 units. The technician concluded that Fluid N is shear-thinning.

Which additional test, on a fresh sample, would best show whether the technician is right?`,
    options: [`Stirring it slowly for 1 min again to see if the viscosity is 50`, `Stirring it fast for 1 min to see if the viscosity is below 50`, `Stirring it fast for 10 min to see if the viscosity is near 20`, `Stirring it slowly for 1 min, then fast for 9 min, to see if it is 20`],
    correctAnswer: 1,
    explanation: `The second measurement differed from the first in both speed and time, so the drop to 20 could come from either one. Fast stirring for 1 min changes only the speed from the first measurement: a value below 50 would mean that speed matters, and 50 would point to time. Ten minutes of fast stirring again mixes both causes. Repeating the slow minute, or the whole original procedure, shows only that the numbers can be reproduced.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two students explain why a metal spoon can feel colder than a wooden spoon.

Student 1: Metal stays several degrees cooler than the wood around it, in any room.

Student 2: Objects in a room all reach room temperature. What a hand feels depends on how fast heat flows into or out of it. Heat flows from warmer to cooler, and it flows faster through steel than through glass.

Skin has a temperature of about 33°C. A person touches four objects: steel at 45°C, glass at 45°C, steel at 20°C and glass at 20°C. According to Student 2, which list ranks the objects from the one that feels hottest to the one that feels coldest?`,
    options: [`Steel at 45°C, glass at 45°C, steel at 20°C, glass at 20°C`, `Glass at 45°C, steel at 45°C, glass at 20°C, steel at 20°C`, `Steel at 45°C, glass at 45°C, glass at 20°C, steel at 20°C`, `Glass at 45°C, steel at 45°C, steel at 20°C, glass at 20°C`],
    correctAnswer: 2,
    explanation: `Use 33°C as the dividing line. At 45°C heat flows into the hand, and it flows faster from steel, so the steel feels hotter than the glass. At 20°C heat flows out of the hand, and it flows out faster into steel, so the steel feels colder than the glass. The order of the materials therefore reverses. Keeping steel first at both temperatures misses the change in direction, and keeping steel second at both uses Student 1's idea that metal is always cooler.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The total distance a car travels after its driver sees a hazard has two parts. During the first second the driver reacts, and the car keeps its speed. Then the car brakes. The table gives braking distances on a dry road. On a wet road, braking distances are twice as long.

| Speed (m/s) | Braking distance on a dry road (m) |
|---|---|
| 10 | 5 |
| 20 | 20 |
| 30 | 45 |
| 40 | 80 |

On a wet road, a car traveled 60 m from the moment its driver saw a hazard until it stopped. The car's speed was closest to:`,
    options: [`20 m/s`, `24 m/s`, `26 m/s`, `35 m/s`],
    correctAnswer: 0,
    explanation: `Test a choice against both parts. At 20 m/s the car covers 20 m while the driver reacts and 2 × 20 = 40 m while braking on a wet road, for 60 m in all. Treating all 60 m as wet braking means 30 m on a dry road, or about 24 m/s. Including the reaction but forgetting the wet road gives about 26 m/s. Looking up 60 m in the table without either correction gives about 35 m/s.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `When batteries are connected in a chain (in series), their voltages add. The capacity of the chain equals the capacity of the battery in it that has the LEAST capacity. The time a battery or chain can run a device, in hours, is its capacity divided by the current that the device uses.

| Battery | Voltage (V) | Capacity (mAh) |
|---|---|---|
| A | 1.5 | 2,400 |
| B | 3.0 | 1,000 |
| C | 3.7 | 2,000 |
| D | 9.0 | 600 |

A radio needs at least 5.0 V and uses a current of 200 mA. Which of the following would run the radio for the longest time?`,
    options: [`One Battery C`, `One Battery D`, `Batteries B and C in a chain`, `Batteries A and C in a chain`],
    correctAnswer: 3,
    explanation: `Apply the voltage rule first. Battery C alone gives only 3.7 V, so it cannot run the radio, although it would seem to last 10 h. Batteries A and C together give 5.2 V with a capacity of 2,000 mAh, the smaller of the two: 10 h. Batteries B and C give 6.7 V, but the chain is limited to 1,000 mAh, or 5 h. Battery D has plenty of voltage but lasts only 3 h. Choosing by voltage alone, or by adding the capacities in a chain, picks the wrong setup.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Every clear material has an *index of refraction*. Light that passes into a material with a higher index bends *toward the normal*. Light that passes into a material with a lower index bends *away from the normal*.

| Material | Index of refraction |
|---|---|
| Water | 1.33 |
| Ethanol | 1.36 |
| Glycerin | 1.47 |

A student tested two unknown liquids, X and Y.

| Light passes from | into | Light bends |
|---|---|---|
| X | ethanol | away from the normal |
| glycerin | X | away from the normal |
| Y | X | toward the normal |
| Y | water | away from the normal |

Which values could be the indexes of X and Y?`,
    options: [`X = 1.35 and Y = 1.42`, `X = 1.42 and Y = 1.35`, `X = 1.42 and Y = 1.30`, `X = 1.50 and Y = 1.40`],
    correctAnswer: 1,
    explanation: `Translate each row. Bending away on going from X into ethanol puts X above 1.36, and bending away on going from glycerin into X puts X below 1.47. Bending toward the normal from Y into X puts Y below X, and bending away from Y into water puts Y above 1.33. Only X = 1.42 with Y = 1.35 passes all four. Switching the two values fails the first and third rows, Y = 1.30 fails the last row, and X = 1.50 fails the glycerin row.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Geese on long flights often form a V.

Scientist 1: Each goose rides on air pushed up by the wings of the bird ahead, so geese in a V work less than geese flying alone. The lead bird gets no such help and works harder than the birds behind it.

Scientist 2: The V only lets each goose see the others and avoid collisions. It saves no effort.

A team recorded each bird's mean heart rate over a 3-hour flight in a V. The mean rates of all the birds, including the one that led at takeoff, were the same, and they were lower than the rates of geese flying alone. Which additional fact would best allow Scientist 1 to explain ALL of these results?`,
    options: [`The bird that led at takeoff was the largest bird in the flock.`, `The geese took turns flying in the lead position during the flight.`, `The geese flying alone flew at the same speed as the geese in the V.`, `The geese kept the V even when fog kept them from seeing one another.`],
    correctAnswer: 1,
    explanation: `The low rates already fit Scientist 1; the difficulty is that the lead bird did not show a higher rate. If the birds traded places, each one led for part of the 3 hours, so their averages would match even though leading is harder. The size of the first leader does not explain a match. Equal flying speeds make the comparison with lone geese fair, but they do not address the leader. Keeping the V in fog weakens Scientist 2 without solving Scientist 1's problem.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The number of bacteria in a dish was counted every 20 minutes.

| Time (min) | 0 | 20 | 40 | 60 |
|---|---|---|---|---|
| Bacteria | 500 | 1,000 | 2,000 | 4,000 |

At 60 min a drug was added. Every 10 minutes the drug kills half of the bacteria that are present, while the bacteria that are still alive keep dividing as before. The number of bacteria at 100 min was closest to:`,
    options: [`250`, `1,000`, `4,000`, `16,000`],
    correctAnswer: 1,
    explanation: `Two processes act at once, so combine them over one 20-minute period. Dividing doubles the number, and the drug halves it twice, so the net result is 2 × ½ × ½ = ½. From 60 to 100 min there are two such periods: 4,000 to 2,000 to 1,000. Counting only the drug gives four halvings and 250, and counting only the growth gives 16,000. Letting one doubling cancel one halving in each period forgets that the drug acts twice as often, which would hold the number at 4,000.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `An earthquake sends out fast P waves and slower S waves. The time between their arrivals at a station depends on the station's distance from the earthquake. An earthquake has a single magnitude, no matter where it is recorded.

Table 1

| Time between P and S waves (s) | Distance (km) |
|---|---|
| 10 | 80 |
| 20 | 160 |
| 40 | 320 |

Table 2: height of the largest wave recorded (mm)

| Distance (km) | Magnitude 4 | Magnitude 5 | Magnitude 6 |
|---|---|---|---|
| 80 | 10 | 100 | 1,000 |
| 160 | 2 | 20 | 200 |
| 320 | 0.4 | 4 | 40 |

For one earthquake, Station J recorded 20 s between the P and S waves and a largest wave of 20 mm. Station K recorded 40 s between the waves. The largest wave recorded at Station K was most likely:`,
    options: [`4 mm`, `10 mm`, `20 mm`, `40 mm`],
    correctAnswer: 0,
    explanation: `Station J is 160 km away, and a 20 mm wave there means magnitude 5. Station K is 320 km away, and the magnitude is still 5, so Table 2 gives 4 mm. The value 10 mm assumes that twice the distance means half the height. The value 20 mm keeps the height, rather than the magnitude, the same at both stations, and 40 mm pairs the longer time with a larger magnitude.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Blood picks up oxygen in the lungs and gives some of it up in the muscles. The table shows the percent of a species' blood that is loaded with oxygen at different oxygen pressures.

| Oxygen pressure (units) | Species A (% loaded) | Species B (% loaded) |
|---|---|---|
| 30 | 60 | 35 |
| 60 | 90 | 60 |
| 100 | 98 | 95 |

In both species, the oxygen pressure in the muscles is 30 units. In the lungs it is 100 units at sea level and 60 units high in the mountains. Which species' blood delivers more oxygen to the muscles at each place?`,
    options: [`Species A at sea level and Species B in the mountains`, `Species B at sea level and Species A in the mountains`, `Species A at both places`, `Species B at both places`],
    correctAnswer: 1,
    explanation: `The oxygen delivered is the percent loaded in the lungs minus the percent still loaded when the blood leaves the muscles. At sea level, A delivers 98 − 60 = 38 and B delivers 95 − 35 = 60. In the mountains, A delivers 90 − 60 = 30 and B delivers 60 − 35 = 25. Species A has the higher percent in every row, but its blood also keeps more of its oxygen in the muscles.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A glacier gains ice from snow and loses ice by melting. The front of the glacier moves forward or back in response to a gain or loss of ice, but only about 10 years after it happens.

| Years | Ice gained from snow (units) | Ice lost by melting (units) |
|---|---|---|
| 1950 to 1960 | 30 | 20 |
| 1960 to 1970 | 28 | 24 |
| 1970 to 1980 | 25 | 27 |
| 1980 to 1990 | 22 | 30 |

Based on the passage and the table, the front of the glacier was farthest forward in about:`,
    options: [`1960`, `1970`, `1980`, `1990`],
    correctAnswer: 2,
    explanation: `The glacier gained more ice than it lost until 1970, so its mass was greatest in 1970. The front responds about 10 years later, so it went on moving forward until about 1980. The year 1970 is right for the mass but leaves out the delay. The net gain was largest from 1950 to 1960, but the glacier kept growing, more slowly, for another 10 years. By 1990 the front had been moving back for years.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A radioactive isotope can be used to find the age of a sample only if between 1 and 5 half-lives have passed since the sample formed.

| Isotope | Half-life (years) | Found in |
|---|---|---|
| J | 5,000 | bone |
| K | 100,000 | cave stone |
| L | 2 million | volcanic ash |

| Site | Sample | Likely age (years) |
|---|---|---|
| 1 | bone | 40,000 |
| 2 | cave stone | 60,000 |
| 3 | volcanic ash | 1 million |
| 4 | cave stone | 400,000 |

At which site could the sample be dated with one of these isotopes?`,
    options: [`Site 2`, `Site 1`, `Site 3`, `Site 4`],
    correctAnswer: 3,
    explanation: `Divide each age by the half-life of the isotope found in that kind of sample. Site 1 is 40,000 ÷ 5,000 = 8 half-lives, which is too many. Site 2 is 0.6 of a half-life and Site 3 is 0.5, which are too few. Site 4 is 400,000 ÷ 100,000 = 4, which is in the range. An age smaller than the half-life may look safe, but too little of the isotope has changed by then.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The *apparent magnitude* of a star tells how bright it looks from Earth. Its *absolute magnitude* tells how bright it would look from a distance of 10 parsecs. On both scales, a lower number means a brighter star.

| Star | Apparent magnitude | Absolute magnitude |
|---|---|---|
| P | 1.0 | −4.0 |
| R | −1.0 | 1.5 |
| S | 8.0 | 11.0 |
| T | 6.0 | 3.0 |

Which star is farthest from Earth?`,
    options: [`Star R`, `Star P`, `Star T`, `Star S`],
    correctAnswer: 1,
    explanation: `A star that looks much dimmer from Earth than it would from 10 parsecs must be much farther away than 10 parsecs. Dimmer means a higher number, so look for the apparent magnitude that is the most above the absolute one. For P it is 5 higher, and for T it is 3 higher. For R and S it is lower, so those two are closer than 10 parsecs. Star S looks the dimmest from Earth, but only because it gives off very little light. Star P is so bright that it looks bright even from far away.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A crab is called a *conformer* at salt levels where its body fluid matches the water around it, and a *regulator* at salt levels where its body fluid stays nearly steady as the water changes. The table gives the salt level in the body fluid (units) of three kinds of crab.

| Salt level of water (units) | Crab J | Crab K | Crab L |
|---|---|---|---|
| 15 | 15 | 30 | 26 |
| 25 | 25 | 30 | 27 |
| 35 | 35 | 30 | 35 |
| 45 | 45 | 30 | 45 |

A scientist has a crab of one of these kinds. Its body fluid was at 35 units in water at 35 units, and at 45 units in water at 45 units. Which kinds could it be, and which test would tell for certain?`,
    options: [`J only; no other test is needed`, `J or L; test it in water at 40 units`, `K or L; test it in water at 25 units`, `J or L; test it in water at 15 units`],
    correctAnswer: 3,
    explanation: `In water at 35 and 45 units, both J and L match the water, so the results fit either one. At 15 units they differ widely: J would be at 15 and L at about 26. At 40 units both would most likely be at 40, so that test tells nothing. K stays at 30 in all water, so it is already ruled out. Crab L is a regulator only in less salty water, which is why a test in salty water cannot separate it from J.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `After a nerve cell fires, it cannot fire at all for the next 2 ms (the *absolute refractory period*). For the 3 ms after that (the *relative refractory period*), it fires only if a stimulus is at least 20 mV. At any other time, a stimulus of at least 10 mV makes it fire. A stimulus that does not make the cell fire has no effect on these periods.

A cell that had been at rest was given six stimuli.

| Time (ms) | 0 | 1 | 4 | 6 | 7 | 9 |
|---|---|---|---|---|---|---|
| Stimulus (mV) | 10 | 30 | 15 | 10 | 25 | 25 |

How many times did the cell fire?`,
    options: [`2`, `3`, `4`, `6`],
    correctAnswer: 1,
    explanation: `The cell fires at 0 ms. At 1 ms it cannot fire at all, and at 4 ms it needs 20 mV but gets 15. At 6 ms more than 5 ms have passed, so 10 mV is enough, and it fires. That starts the periods again: at 7 ms it cannot fire, but at 9 ms, 3 ms after firing, 25 mV is enough. It fires 3 times, at 0, 6 and 9 ms. Counting 4 forgets that the periods start over at 6 ms. Counting 6 looks only for stimuli of at least 10 mV.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two students explain why dry sand looks darker when it is wet.

Student 1: Water absorbs some of the light that passes through it. A film of water on any surface makes the surface look darker.

Student 2: Water itself absorbs almost no light. When water fills the gaps between grains, light goes deeper into the sand and bounces among more grains before it comes out. The grains absorb a little more light at every bounce.

Which result would go against Student 1's explanation and be expected from Student 2's?`,
    options: [`Wet sand becomes lighter in color as the water in it dries up.`, `A smooth white tile looks no darker when a film of water covers it.`, `Wet sand looks darker when a deeper layer of water covers it.`, `Dry sand with large grains looks darker than dry sand with fine grains.`],
    correctAnswer: 1,
    explanation: `Student 1 says that a film of water darkens any surface, so a wet tile should look darker. Student 2 says that the darkening comes from bounces among grains, and a smooth tile has no gaps for water to fill, so no change is expected. Wet sand growing lighter as it dries fits both views. A deeper layer darkening the sand more is what Student 1 would expect. Neither student says anything about the grain size of dry sand.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The *fundamental range* of a species is where it can live when it is alone. Its *realized range* is where it actually lives when other species are present. Two kinds of barnacle grow on shore rocks. The lowest height at which each can live is the same in any climate, and the highest is set by how dry the rocks get.

| Barnacle | Fundamental range (m above low tide) | Realized range (m above low tide) |
|---|---|---|
| P | 0 to 6 | 0 to 6 |
| Q | 2 to 8 | 6 to 8 |

If the climate became drier and lowered the highest point at which each barnacle can live by 2 m, the realized range of Barnacle Q would most likely be:`,
    options: [`2 m to 6 m`, `4 m to 8 m`, `4 m to 6 m`, `6 m to 8 m`],
    correctAnswer: 2,
    explanation: `Barnacle P lives everywhere it can, and Q is missing from the 2 m to 6 m zone that P fills, so P keeps Q out wherever the two overlap. In the drier climate P would reach only 4 m, and Q could live no higher than 6 m. Q would therefore hold 4 m to 6 m. The range from 2 m to 6 m is Q's new fundamental range, which ignores P. The range from 4 m to 8 m lowers the limit for P but not for Q.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Water in an open pot at sea level was heated on a burner, and its temperature was recorded every 2 minutes.

| Time (min) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Temperature (°C) | 20 | 38 | 54 | 68 | 80 |

If the heating continued and some water remained in the pot, the temperature at 14 minutes was most likely closest to:`,
    options: [`92°C`, `100°C`, `104°C`, `116°C`],
    correctAnswer: 1,
    explanation: `The gains are 18, 16, 14 and 12 degrees, so the next ones would be 10, 8 and 6, giving 90°C, 98°C and then 104°C. But water in an open pot at sea level cannot get hotter than its boiling point, so the reading stays at 100°C. The value 116°C adds 12 degrees for each of the three steps and also passes the boiling point. The value 92°C adds just one more step of 12 degrees.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A 100 g block of metal at 100°C was dropped into different masses of water at 20°C. No heat escaped, and the final temperature was recorded.

| Mass of water (g) | 100 | 200 |
|---|---|---|
| Final temperature (°C) | 28 | 24 |

If the block had been dropped into 400 g of water at 20°C, the final temperature would have been closest to:`,
    options: [`12°C`, `16°C`, `20°C`, `22°C`],
    correctAnswer: 3,
    explanation: `The final temperature must be above the water's starting temperature of 20°C, since the water can only gain heat from the hotter metal. That removes 12°C (half of 24) and 16°C (4 degrees less for each 100 g). What depends on the mass of water is the rise: 8 degrees for 100 g and 4 degrees for 200 g, so 2 degrees for 400 g. The final temperature is 22°C. A reading of 20°C would mean that the metal gave up no heat.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A cart of adjustable mass was rolled at a set speed into a soft barrier, and the distance it took to stop was recorded. One of the six distances was written down incorrectly.

| Trial | Mass (kg) | Speed (m/s) | Stopping distance (cm) |
|---|---|---|---|
| 1 | 1 | 10 | 5 |
| 2 | 2 | 10 | 10 |
| 3 | 1 | 20 | 20 |
| 4 | 2 | 20 | 30 |
| 5 | 1 | 30 | 45 |
| 6 | 3 | 10 | 15 |

Which trial's distance was most likely written down incorrectly?`,
    options: [`Trial 5`, `Trial 4`, `Trial 6`, `Trial 3`],
    correctAnswer: 1,
    explanation: `At 10 m/s, the distance is proportional to the mass: 5, 10 and 15 cm. For 1 kg, the distance grows with the square of the speed: 5, 20 and 45 cm for speeds of 10, 20 and 30 m/s. Both patterns predict 40 cm for 2 kg at 20 m/s, but Trial 4 says 30. Trials 3 and 5 look like big jumps, but they agree with each other. Trial 4 looks reasonable only because 30 falls between 20 and 45.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The table gives the time that the bacteria in a certain food need to double in number.

| Temperature (°C) | Doubling time (h) |
|---|---|
| 10 | 8 |
| 20 | 2 |
| 30 | 0.5 |

Food that held 1,000 bacteria per gram was left at 20°C for 6 hours and then moved to 10°C. The food is unsafe once it holds 64,000 bacteria per gram. How many hours after it was moved did the food become unsafe?`,
    options: [`6 h`, `18 h`, `24 h`, `48 h`],
    correctAnswer: 2,
    explanation: `Six hours at 20°C is three doublings, so the food held 8,000 bacteria per gram when it was moved. Going from 8,000 to 64,000 takes three more doublings, and at 10°C each takes 8 hours: 24 hours. The value 6 h is the time needed if the food had stayed at 20°C. The value 48 h counts all six doublings at 10°C. The value 18 h takes the first 6 hours away from 24, but the question counts from the move.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-pacing-strategy-act')
