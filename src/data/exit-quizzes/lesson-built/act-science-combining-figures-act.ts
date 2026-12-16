/**
 * Exit-quiz pool for the ACT Science lesson "Combining Data from Several Figures"
 * (bridging two tables or a table and a graph through a shared variable or label;
 * comparing data sets and ranking; using the passage text together with a figure),
 * written from the 3-part lesson and tagged by exam-yield tier (see ../lesson-built.ts).
 * Every item carries its own data in the stem.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1: Bridging Two Figures ─────────────────────────
  {
    question: `Table 1 shows the soil nitrogen level in plots given different amounts of fertilizer. Table 2 shows the chlorophyll content of corn leaves at different soil nitrogen levels.

Table 1

| Fertilizer (kg per plot) | Soil nitrogen (ppm) |
|---|---|
| 0 | 12 |
| 2 | 20 |
| 4 | 31 |
| 6 | 39 |

Table 2

| Soil nitrogen (ppm) | Chlorophyll (mg/g of leaf) |
|---|---|
| 12 | 1.4 |
| 20 | 2.1 |
| 31 | 2.9 |
| 39 | 3.3 |

Based on both tables, the chlorophyll content of corn leaves in a plot given 4 kg of fertilizer would be about:`,
    options: [`31 mg/g`, `2.1 mg/g`, `3.3 mg/g`, `2.9 mg/g`],
    correctAnswer: 3,
    explanation: `Table 1 gives 31 ppm of nitrogen for 4 kg of fertilizer, and Table 2 gives 2.9 mg/g of chlorophyll at 31 ppm. Answering 31 stops at the bridge value, which is a nitrogen level, not a chlorophyll content. The value 2.1 mg/g belongs to the 2 kg plots and 3.3 mg/g to the 6 kg plots.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives soil lead levels at several distances from a smelter. Table 2 gives the percent of earthworms that survived 30 days in soil with different lead levels.

Table 1

| Distance (km) | Soil lead (ppm) |
|---|---|
| 1 | 900 |
| 2 | 600 |
| 4 | 300 |
| 8 | 150 |

Table 2

| Soil lead (ppm) | Survival (%) |
|---|---|
| 150 | 92 |
| 300 | 80 |
| 600 | 52 |
| 900 | 30 |

Assuming linear changes between listed values, the earthworm survival in soil 3 km from the smelter is closest to:`,
    options: [`80%`, `52%`, `66%`, `86%`],
    correctAnswer: 2,
    explanation: `In Table 1, 3 km is halfway between 2 km (600 ppm) and 4 km (300 ppm), so the lead level is about 450 ppm. In Table 2, 450 ppm is halfway between 300 ppm (80%) and 600 ppm (52%), giving about 66%. The values 80% and 52% copy a single row, and 86% interpolates between the 150 and 300 ppm rows, which are not the neighbors of 450 ppm.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the water pH of four ponds, and Table 2 gives the number of frog eggs per square meter found in the same ponds.

Table 1

| Pond | Water pH |
|---|---|
| J | 5.0 |
| K | 6.0 |
| L | 7.0 |
| M | 8.0 |

Table 2

| Pond | Frog eggs per square meter |
|---|---|
| L | 48 |
| J | 9 |
| M | 40 |
| K | 27 |

A new pond with a water pH of 6.5 would most likely have a frog egg count between:`,
    options: [`9 and 40`, `27 and 48`, `40 and 48`, `9 and 27`],
    correctAnswer: 1,
    explanation: `pH 6.5 lies between Pond K (pH 6.0) and Pond L (pH 7.0), and matching by label, Table 2 gives those ponds 27 and 48 eggs. The range 9 to 40 comes from matching rows by position instead of by pond. The range 40 to 48 belongs to pH 7.0 to 8.0, and 9 to 27 belongs to pH 5.0 to 6.0.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the water temperature at four depths in the ocean. Table 2 gives the speed of sound in seawater at different temperatures.

Table 1

| Depth (m) | Water temperature (°C) |
|---|---|
| 0 | 24 |
| 200 | 16 |
| 500 | 9 |
| 1,000 | 4 |

Table 2

| Water temperature (°C) | Speed of sound (m/s) |
|---|---|
| 4 | 1,468 |
| 9 | 1,487 |
| 16 | 1,510 |
| 24 | 1,532 |

Based on Tables 1 and 2, the speed of sound in the water at a depth of 1,000 m is:`,
    options: [`1,468 m/s`, `1,487 m/s`, `1,510 m/s`, `1,532 m/s`],
    correctAnswer: 0,
    explanation: `The bridge is water temperature. Table 1 gives 4°C at 1,000 m, and Table 2 gives 1,468 m/s at 4°C. The value 1,532 m/s comes from matching by position: 1,000 m is the last row of Table 1, but the last row of Table 2 is 24°C, the surface temperature. The value 1,487 m/s belongs to a depth of 500 m.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the resistance of 1 m lengths of wire of different diameters, all made of the same alloy. Table 2 gives the current in a circuit when wires of different resistance were connected to the same battery.

Table 1

| Wire diameter (mm) | Resistance (ohms) |
|---|---|
| 0.1 | 64 |
| 0.2 | 16 |
| 0.4 | 4 |
| 0.8 | 1 |

Table 2

| Resistance (ohms) | Current (A) |
|---|---|
| 1 | 8.0 |
| 4 | 2.0 |
| 16 | 0.5 |
| 64 | 0.125 |

A 1 m wire of this alloy carried a current of 0.5 A when connected to the battery. Based on Tables 1 and 2, the diameter of the wire was:`,
    options: [`0.1 mm`, `0.2 mm`, `0.4 mm`, `0.8 mm`],
    correctAnswer: 1,
    explanation: `Work backward. Table 2: a current of 0.5 A means a resistance of 16 ohms. Table 1: a resistance of 16 ohms means a diameter of 0.2 mm. The value 0.4 mm comes from matching by position: 0.5 A is in the third row of Table 2, but the third row of Table 1 is a 4-ohm wire. The value 0.1 mm belongs to a current of 0.125 A.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the mean beak depth of four species of seed-eating birds.

Table 1

| Species | Mean beak depth (mm) |
|---|---|
| A | 8.1 |
| B | 10.4 |
| C | 9.2 |
| D | 11.6 |

Figure 1 is a bar graph of the hardest seed each species was able to crack, measured as the force needed to crack it. From left to right, the bars are C: 40 N, A: 30 N, D: 70 N, B: 55 N.

Based on Table 1 and Figure 1, the species with the shallowest beak could crack seeds needing a force of up to:`,
    options: [`30 N`, `40 N`, `55 N`, `70 N`],
    correctAnswer: 0,
    explanation: `In Table 1 the smallest beak depth is 8.1 mm, Species A. Matching by label, the bar for Species A in Figure 1 is 30 N. The value 40 N is the first bar in the graph, which belongs to Species C, not to the first species in the table. The value 70 N belongs to Species D, which has the deepest beak.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the mean air temperature in a lizard's enclosure on four days.

Table 1

| Day | Mean air temperature (°C) |
|---|---|
| Monday | 12 |
| Tuesday | 18 |
| Wednesday | 24 |
| Thursday | 21 |

Figure 1 is a line graph with air temperature (°C) on the x-axis and the lizard's oxygen use (mL per hour) on the y-axis. The line rises through the points (12, 2), (15, 3), (18, 4), (21, 6) and (24, 8).

Based on Table 1 and Figure 1, compared with its oxygen use on Monday, the lizard's oxygen use on Thursday was:`,
    options: [`1.75 times as great`, `2 times as great`, `3 times as great`, `4 times as great`],
    correctAnswer: 2,
    explanation: `Monday was 12°C, which the graph matches to 2 mL per hour. Thursday was 21°C, which the graph matches to 6 mL per hour, and 6 is 3 times 2. The value 1.75 compares the two temperatures (21 and 12), which are the bridge values, not the oxygen use. "2 times" is Tuesday's result and "4 times" is Wednesday's.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the speed of the water at four sites along a stream. Table 2 gives the largest particles that moving water can carry along a streambed at different speeds.

Table 1

| Site | Water speed (cm/s) |
|---|---|
| 1 | 300 |
| 2 | 20 |
| 3 | 150 |
| 4 | 50 |

Table 2

| Water speed (m/s) | Largest particles moved |
|---|---|
| 0.2 | sand |
| 0.5 | fine gravel |
| 1.5 | pebbles |
| 3.0 | cobbles |

Based on Tables 1 and 2, the largest particles the stream can move at Site 4 are:`,
    options: [`sand`, `fine gravel`, `pebbles`, `cobbles`],
    correctAnswer: 1,
    explanation: `The bridge is water speed, but the two tables use different units. Site 4 has a speed of 50 cm/s, which is 0.5 m/s, and Table 2 gives fine gravel at 0.5 m/s. Answering cobbles matches the fourth row of one table to the fourth row of the other, or treats 50 as larger than every speed in Table 2. Sand belongs to Site 2 and pebbles to Site 3.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the elevation of four mountain lakes, and Table 2 gives the number of fish species found in the same lakes.

Table 1

| Lake | Elevation (m) |
|---|---|
| A | 400 |
| B | 1,900 |
| C | 1,100 |
| D | 2,600 |

Table 2

| Lake | Number of fish species |
|---|---|
| D | 4 |
| A | 21 |
| C | 13 |
| B | 8 |

Based on Tables 1 and 2, as the elevation of the lakes increases, the number of fish species:`,
    options: [`increases only`, `increases, then decreases`, `decreases, then increases`, `decreases only`],
    correctAnswer: 3,
    explanation: `Pair by label and sort by elevation: A (400 m) has 21 species, C (1,100 m) has 13, B (1,900 m) has 8, and D (2,600 m) has 4. The count falls at every step. "Increases, then decreases" comes from reading Table 2 from top to bottom (4, 21, 13, 8) as if its rows were in order of elevation. No pairing by label gives a count that rises throughout.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the pressure of oxygen in a person's lungs at different altitudes.

Table 1

| Altitude (m) | Oxygen pressure (mm Hg) |
|---|---|
| 0 | 100 |
| 1,500 | 80 |
| 3,000 | 60 |
| 4,500 | 50 |
| 6,000 | 40 |

Figure 1 is a line graph with oxygen pressure (mm Hg) on the x-axis and the percent of hemoglobin in the blood that is carrying oxygen on the y-axis. The curve rises through the points (40, 75), (50, 85), (60, 90), (80, 95) and (100, 97).

Based on Table 1 and Figure 1, the percent of hemoglobin carrying oxygen at 1,500 m is greater than the percent at 6,000 m by:`,
    options: [`40 percentage points`, `22 percentage points`, `20 percentage points`, `10 percentage points`],
    correctAnswer: 2,
    explanation: `At 1,500 m the oxygen pressure is 80 mm Hg, which the graph matches to 95%. At 6,000 m the pressure is 40 mm Hg, which the graph matches to 75%. The difference is 20 percentage points. The value 40 is the difference between the two pressures, which are the bridge values. The value 22 starts from sea level (97%) instead of from 1,500 m.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the water temperature at six depths in a lake.

Table 1

| Depth (m) | Water temperature (°C) |
|---|---|
| 0 | 26 |
| 5 | 23 |
| 10 | 20 |
| 15 | 17 |
| 20 | 14 |
| 25 | 11 |

Figure 1 is a line graph with water temperature (°C) on the x-axis and the growth rate of an alga (doublings per day) on the y-axis. The curve passes through the points (11, 0.3), (14, 0.9), (17, 1.6), (20, 2.0), (23, 1.6) and (26, 0.9).

Based on Table 1 and Figure 1, at which depth or depths in the lake does the alga grow at 1.6 doublings per day?`,
    options: [`5 m only`, `15 m only`, `5 m and 15 m`, `17 m and 23 m`],
    correctAnswer: 2,
    explanation: `The curve rises and then falls, so it reaches 1.6 doublings per day twice: at 17°C and at 23°C. Table 1 matches 17°C to 15 m and 23°C to 5 m, so both depths are correct. Each "only" choice finds one of the two points on the curve and stops. "17 m and 23 m" reports the two temperatures as if they were depths.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the light intensity at five depths in a pond. Table 2 gives the rate of photosynthesis of a water plant at different light intensities.

Table 1

| Depth (m) | Light intensity (units) |
|---|---|
| 0 | 900 |
| 5 | 650 |
| 10 | 420 |
| 15 | 200 |
| 20 | 80 |

Table 2

| Light intensity (units) | Rate of photosynthesis (units) |
|---|---|
| 80 | 3 |
| 200 | 8 |
| 420 | 12 |
| 650 | 12 |
| 900 | 12 |

Based on Tables 1 and 2, as depth increases from 0 m to 20 m, the plant's rate of photosynthesis:`,
    options: [`decreases only`, `increases, then remains constant`, `remains constant only`, `remains constant, then decreases`],
    correctAnswer: 3,
    explanation: `Carry each depth through the bridge: 0 m, 5 m and 10 m have light of 900, 650 and 420 units, which all give a rate of 12. Then 15 m (200 units) gives 8 and 20 m (80 units) gives 3. The rate stays constant and then decreases. "Increases, then remains constant" reads Table 2 from top to bottom without going through depth. "Decreases only" assumes the rate must fall whenever the light falls.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2: Comparing and Ranking ─────────────────────────
  {
    question: `Two studies measured the growth of young trout at different water temperatures: Study 1 in laboratory tanks and Study 2 in outdoor ponds.

| Water temperature (°C) | Study 1, tank growth (g/week) | Study 2, pond growth (g/week) |
|---|---|---|
| 8 | 2.2 | 1.8 |
| 12 | 3.5 | 2.9 |
| 16 | 4.1 | 3.4 |
| 20 | 3.6 | 3.7 |

Over which range of temperature do BOTH studies show growth increasing as temperature increases?`,
    options: [`From 8 to 16°C only`, `From 16 to 20°C only`, `From 8 to 20°C throughout`, `Over none of the range`],
    correctAnswer: 0,
    explanation: `From 8 to 12°C and from 12 to 16°C, growth rises in both studies. From 16 to 20°C, Study 2 keeps rising but Study 1 falls from 4.1 to 3.6 g/week, so the studies agree only from 8 to 16°C. That drop also rules out "8 to 20°C throughout" and "16 to 20°C only," and the shared rise below 16°C rules out "none of the range."`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student filled a foam cup and a paper cup with water at 80°C and recorded the temperature of the water in each cup every 10 minutes.

| Time (min) | Foam cup (°C) | Paper cup (°C) |
|---|---|---|
| 0 | 80 | 80 |
| 10 | 74 | 68 |
| 20 | 69 | 59 |
| 30 | 65 | 52 |

At 30 minutes, the water in the foam cup was warmer than the water in the paper cup by:`,
    options: [`6°C`, `7°C`, `10°C`, `13°C`],
    correctAnswer: 3,
    explanation: `Subtract in the 30-minute row: 65 − 52 = 13°C. The values 6°C and 10°C are the differences at 10 minutes and at 20 minutes. The value 7°C is how far the paper cup's water cooled between 20 and 30 minutes, which compares one cup with itself.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student wrapped identical ice cubes in different materials and recorded the time each cube took to melt completely.

| Wrapping | Time to melt (min) |
|---|---|
| Wool | 95 |
| Foil | 40 |
| Newspaper | 70 |
| No wrap | 25 |

Which of the following lists the wrappings from shortest melting time to longest?`,
    options: [
      `No wrap, foil, newspaper, wool`,
      `Wool, newspaper, foil, no wrap`,
      `Wool, foil, newspaper, no wrap`,
      `No wrap, newspaper, foil, wool`,
    ],
    correctAnswer: 0,
    explanation: `The times in increasing order are 25, 40, 70 and 95 minutes: no wrap, foil, newspaper, wool. "Wool, newspaper, foil, no wrap" is the same ranking reversed, longest first. "Wool, foil, newspaper, no wrap" is only the order of the rows in the table, and the last list swaps foil and newspaper.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The table shows the mean height of seedlings of two plant species over five weeks.

| Week | Species A height (cm) | Species B height (cm) |
|---|---|---|
| 1 | 4 | 2 |
| 2 | 9 | 4 |
| 3 | 13 | 7 |
| 4 | 18 | 9 |
| 5 | 22 | 13 |

In which week were the seedlings of both species first taller than 10 cm?`,
    options: [`Week 2`, `Week 3`, `Week 4`, `Week 5`],
    correctAnswer: 3,
    explanation: `"Both" must hold for each species. Species A passes 10 cm in Week 3, but Species B is still 7 cm then and 9 cm in Week 4. Species B first passes 10 cm in Week 5, when both are taller than 10 cm. Week 3 is correct for Species A alone, and Week 4 is the last week in which Species B is still under 10 cm.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a line graph with temperature (°C) on the x-axis and solubility (g per 100 mL of water) on the y-axis, with one curve for each of two salts. The curve for Salt X passes through (0, 10), (20, 32), (40, 50) and (60, 75). The curve for Salt Y passes through (0, 30), (20, 32), (40, 35) and (60, 37).

Based on Figure 1, at which temperature do the two salts have the same solubility?`,
    options: [`0°C`, `20°C`, `40°C`, `60°C`],
    correctAnswer: 1,
    explanation: `The salts have the same solubility where the curves share a point: at 20°C both are 32 g per 100 mL. At 0°C the solubilities are 10 and 30, and at 60°C they are 75 and 37, so those are the temperatures where the curves are farthest apart. At 40°C the values are 50 and 35.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The table shows the number of cells in two bacterial cultures over 6 hours.

| Time (hours) | Culture A (cells per mL) | Culture B (cells per mL) |
|---|---|---|
| 0 | 100 | 50 |
| 2 | 400 | 100 |
| 4 | 700 | 500 |
| 6 | 800 | 1,000 |

Which of the following statements about the period from 2 hours to 4 hours is supported by the table?`,
    options: [
      `Culture A had more cells at 4 hours, and its count rose by more.`,
      `Culture B had more cells at 4 hours, and its count rose by more.`,
      `Culture B had more cells at 4 hours, but Culture A's count rose by more.`,
      `Culture A had more cells at 4 hours, but Culture B's count rose by more.`,
    ],
    correctAnswer: 3,
    explanation: `At 4 hours Culture A has 700 cells per mL and Culture B has 500, so A has more. From 2 to 4 hours A rises by 300 (400 to 700) and B rises by 400 (100 to 500), so B's count rose by more. Saying A rose by more assumes that the higher curve is also the faster one. The statements that give B more cells at 4 hours read the 6-hour row.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Table 1 gives the viscosity (resistance to flow) of four liquids. Table 2 gives the time a steel ball took to fall 20 cm through each liquid.

Table 1

| Liquid | Viscosity (mPa·s) |
|---|---|
| J | 1.0 |
| K | 85 |
| L | 12 |
| M | 950 |

Table 2

| Liquid | Fall time (s) |
|---|---|
| M | 14.0 |
| J | 0.3 |
| L | 1.1 |
| K | 4.5 |

Based on Tables 1 and 2, the steel ball's fall time in the liquid with the second-highest viscosity was:`,
    options: [`0.3 s`, `1.1 s`, `4.5 s`, `14.0 s`],
    correctAnswer: 2,
    explanation: `Ranked by viscosity, the liquids are M (950), K (85), L (12) and J (1.0), so the second-highest is K. Matching by label, Table 2 gives K a fall time of 4.5 s. The value 14.0 s belongs to M, the highest viscosity. The value 0.3 s is the second row of Table 2, which is Liquid J, the lowest viscosity.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The table gives the boiling points of four substances.

| Substance | Boiling point (°C) |
|---|---|
| Nitrogen | −196 |
| Oxygen | −183 |
| Argon | −186 |
| Methane | −162 |

A mixture of the four substances, all liquid at −200°C, is slowly warmed. In which order do the substances reach their boiling points, from first to last?`,
    options: [
      `Nitrogen, argon, oxygen, methane`,
      `Methane, oxygen, argon, nitrogen`,
      `Nitrogen, oxygen, argon, methane`,
      `Methane, argon, oxygen, nitrogen`,
    ],
    correctAnswer: 0,
    explanation: `Warming from −200°C, the mixture reaches the lowest (most negative) boiling point first: nitrogen at −196°C, then argon at −186°C, oxygen at −183°C and methane at −162°C. "Methane, oxygen, argon, nitrogen" is this order reversed, as if −162 were the lowest value. "Nitrogen, oxygen, argon, methane" is only the order of the rows in the table.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two detergents were tested on identical stained cloths at four water temperatures. The table shows the percent of the stain each detergent removed.

| Water temperature (°C) | Detergent 1 (%) | Detergent 2 (%) |
|---|---|---|
| 20 | 40 | 35 |
| 30 | 55 | 60 |
| 40 | 70 | 66 |
| 50 | 72 | 80 |

A student claims that at every temperature above 20°C, Detergent 2 removed a greater percent of the stain than Detergent 1 did. Do the data support this claim?`,
    options: [
      `Yes; Detergent 2 removed more at 30°C, 40°C and 50°C.`,
      `Yes; Detergent 2 had the highest single value in the table.`,
      `No; at 30°C Detergent 1 removed more of the stain.`,
      `No; at 40°C Detergent 1 removed more of the stain.`,
    ],
    correctAnswer: 3,
    explanation: `Check each row above 20°C. Detergent 2 is ahead at 30°C (60 to 55) and at 50°C (80 to 72), but at 40°C Detergent 1 removed 70% and Detergent 2 removed 66%. One row that fails is enough to reject "at every temperature." Detergent 2 does have the highest single value, 80%, but that says nothing about the 40°C row, and at 30°C it is Detergent 2 that is ahead.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Density is mass divided by volume. Table 1 gives the mass of four mineral samples, and Table 2 gives the volume of the same samples.

Table 1

| Sample | Mass (g) |
|---|---|
| A | 60 |
| B | 90 |
| C | 40 |
| D | 120 |

Table 2

| Sample | Volume (cm³) |
|---|---|
| C | 20 |
| A | 20 |
| D | 30 |
| B | 60 |

Based on Tables 1 and 2, which of the following lists the samples from least dense to most dense?`,
    options: [`C, A, B, D`, `C, D, A, B`, `B, C, A, D`, `D, A, C, B`],
    correctAnswer: 2,
    explanation: `Match by label, then divide: A is 60 ÷ 20 = 3, B is 90 ÷ 60 = 1.5, C is 40 ÷ 20 = 2, and D is 120 ÷ 30 = 4 g/cm³. From least to most dense the order is B, C, A, D. The list C, A, B, D ranks by mass alone. The list C, D, A, B pairs the tables row by row instead of by label, and D, A, C, B is the correct order reversed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Four hot liquids were left to cool in identical open beakers. The table shows the temperature of each liquid at the start and after 10 minutes.

| Liquid | Temperature at start (°C) | Temperature after 10 min (°C) |
|---|---|---|
| 1 | 90 | 60 |
| 2 | 80 | 65 |
| 3 | 70 | 35 |
| 4 | 95 | 75 |

Which of the following lists the liquids from the one whose temperature fell the most in the 10 minutes to the one whose temperature fell the least?`,
    options: [`3, 1, 4, 2`, `3, 1, 2, 4`, `4, 1, 2, 3`, `2, 4, 1, 3`],
    correctAnswer: 0,
    explanation: `The ranking is by a change, so subtract for every liquid first: the drops are 30, 15, 35 and 20°C. From greatest drop to least, that is 3, 1, 4, 2. The list 3, 1, 2, 4 ranks by the final temperature, lowest first, and 4, 1, 2, 3 ranks by the starting temperature. The list 2, 4, 1, 3 is the correct order reversed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Table 1 gives the nitrate concentration of the water at four sites on a river. Table 2 gives the number of algae cells in the water at the same sites.

Table 1

| Site | Nitrate (mg/L) |
|---|---|
| 1 | 2.0 |
| 2 | 6.5 |
| 3 | 4.1 |
| 4 | 8.3 |

Table 2

| Site | Algae (thousands of cells per mL) |
|---|---|
| 3 | 30 |
| 1 | 12 |
| 4 | 44 |
| 2 | 52 |

Which of the following statements is supported by Tables 1 and 2?`,
    options: [
      `The site with the most nitrate also had the most algae.`,
      `The two sites with the least nitrate had the most algae.`,
      `The sites rank in the same order for nitrate and for algae.`,
      `The site with the least nitrate also had the least algae.`,
    ],
    correctAnswer: 3,
    explanation: `By nitrate, from most to least, the sites rank 4, 2, 3, 1. By algae, matched by label, they rank 2, 4, 3, 1. Site 1 is last in both, so the site with the least nitrate had the least algae. The site with the most nitrate is Site 4, but the most algae is at Site 2, so the two rankings are not the same and the "most nitrate" statement fails. The two low-nitrate sites, 1 and 3, had the least algae, not the most.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Two reactions were run in separate flasks. The table shows the total mass of product that had formed in each flask by the end of each minute.

| Time (min) | Reaction 1, total product (g) | Reaction 2, total product (g) |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 20 | 8 |
| 2 | 34 | 18 |
| 3 | 42 | 30 |
| 4 | 46 | 44 |

During which 1-minute interval did Reaction 2 first form more product than Reaction 1 formed in that same interval?`,
    options: [`1 to 2 minutes`, `2 to 3 minutes`, `3 to 4 minutes`, `In none of the intervals`],
    correctAnswer: 1,
    explanation: `The table gives running totals, so subtract to get the product formed in each interval. Reaction 1 formed 20, 14, 8 and 4 g, and Reaction 2 formed 8, 10, 12 and 14 g. Reaction 2 first forms more from 2 to 3 minutes (12 g against 8 g). "None of the intervals" compares the totals, where Reaction 1 is always ahead. From 1 to 2 minutes Reaction 1 still formed more (14 g against 10 g).`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3: Using the Passage Text with a Figure ─────────────────────────
  {
    question: `Rain is classified as acid rain when its pH is below 5.6. The table shows the pH of rain collected at five sites.

| Site | pH of rain |
|---|---|
| A | 5.9 |
| B | 4.8 |
| C | 5.6 |
| D | 5.2 |
| E | 6.3 |

Based on the passage and the table, at how many of the five sites was the rain acid rain?`,
    options: [`2`, `3`, `4`, `5`],
    correctAnswer: 0,
    explanation: `The cutoff is "below 5.6," so only Site B (4.8) and Site D (5.2) qualify: 2 sites. Answering 3 counts Site C, but a pH of exactly 5.6 is not below 5.6. Answering 5 uses pH 7 as the cutoff, which marks any acid but is not the definition of acid rain given in the passage.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student poured 200 mL of water into each of four open flasks and kept each flask at a different temperature. The table shows the volume of water left in each flask after 24 hours.

| Temperature (°C) | Water remaining (mL) |
|---|---|
| 10 | 188 |
| 20 | 176 |
| 30 | 158 |
| 40 | 131 |

Based on the passage and the table, what volume of water evaporated from the flask kept at 40°C?`,
    options: [`24 mL`, `42 mL`, `69 mL`, `131 mL`],
    correctAnswer: 2,
    explanation: `The table gives the water that remained, and the text gives the starting volume of 200 mL. At 40°C, 200 − 131 = 69 mL evaporated. Answering 131 mL reports the water remaining, which is what the table lists. The values 24 mL and 42 mL are the volumes that evaporated at 20°C and at 30°C.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student measured the dissolved oxygen in four tanks of water. Tanks 1 and 2 held fresh water, and Tanks 3 and 4 held salt water.

| Tank | Water temperature (°C) | Dissolved oxygen (mg/L) |
|---|---|---|
| 1 | 10 | 11.3 |
| 2 | 25 | 8.2 |
| 3 | 10 | 9.0 |
| 4 | 25 | 6.8 |

Based on the passage and the table, the dissolved oxygen in the salt water at 25°C was:`,
    options: [`6.8 mg/L`, `8.2 mg/L`, `9.0 mg/L`, `11.3 mg/L`],
    correctAnswer: 0,
    explanation: `The table does not say which tanks held salt water, but the text does: Tanks 3 and 4. Of those, Tank 4 is at 25°C, with 6.8 mg/L. The value 8.2 mg/L is at 25°C but in fresh water (Tank 2). The value 9.0 mg/L is salt water at the wrong temperature (Tank 3).`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A camera recorded animals passing a forest trail for one month. In this study, a species is called nocturnal if most of its sightings occurred between 6 p.m. and 6 a.m.

| Species | Sightings, 6 a.m. to 6 p.m. | Sightings, 6 p.m. to 6 a.m. |
|---|---|---|
| Fox | 12 | 41 |
| Deer | 30 | 26 |
| Hare | 8 | 35 |
| Squirrel | 44 | 2 |

Based on the passage and the table, which of the species are nocturnal?`,
    options: [`Deer and squirrel only`, `Fox only`, `Fox, deer and hare only`, `Fox and hare only`],
    correctAnswer: 3,
    explanation: `"Most" means more than half, so a species is nocturnal when its night column is larger than its day column. That is true for the fox (41 to 12) and the hare (35 to 8). The deer had many night sightings (26) but more by day (30), so including it applies the wrong test. "Deer and squirrel" names the two species seen mostly by day.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A soil is classed as sandy when more than half of its mass is sand. The table shows five soil samples and the volume of water each held after 100 mL of water was poured through it.

| Sample | Sand (% of mass) | Water held (mL) |
|---|---|---|
| 1 | 35 | 42 |
| 2 | 62 | 21 |
| 3 | 50 | 33 |
| 4 | 78 | 12 |
| 5 | 55 | 26 |

Based on the passage and the table, the greatest volume of water held by any of the sandy samples was:`,
    options: [`21 mL`, `26 mL`, `33 mL`, `42 mL`],
    correctAnswer: 1,
    explanation: `Apply the definition first: the samples with more than 50% sand are 2, 4 and 5. They held 21, 12 and 26 mL, so the greatest is 26 mL. The value 42 mL is the greatest in the whole table, but Sample 1 is not sandy. The value 33 mL belongs to Sample 3, which is exactly half sand, and "more than half" leaves it out.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A geologist studied five rock layers in a cliff. The layers are numbered from the top of the cliff down, and the layers have not been disturbed, so each layer is older than the layer above it.

| Layer | Fossils found | Thickness (m) |
|---|---|---|
| 1 | ferns | 2 |
| 2 | trilobites | 5 |
| 3 | none | 3 |
| 4 | trilobites | 8 |
| 5 | corals | 4 |

Based on the passage and the table, the thickness of the oldest layer that contains trilobite fossils is:`,
    options: [`2 m`, `4 m`, `5 m`, `8 m`],
    correctAnswer: 3,
    explanation: `The text says deeper layers are older, so of the two trilobite layers (2 and 4), Layer 4 is the older, and it is 8 m thick. The value 5 m is Layer 2, the first trilobite layer in the table but the younger one. The value 4 m is Layer 5, the oldest layer of all, which contains corals, not trilobites.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student heated samples of three liquids: water, ethanol and acetone. A liquid's temperature stops rising while it boils. Water boils at 100°C, ethanol at 78°C and acetone at 56°C.

Figure 1 is a line graph of temperature against time for the three samples over 12 minutes of heating. The curve for Liquid A rises and then stays level at 56°C from minute 3 on. The curve for Liquid B rises and then stays level at 78°C from minute 5 on. The curve for Liquid C rises and then stays level at 100°C from minute 8 on.

Based on the passage and Figure 1, the ethanol began to boil after about:`,
    options: [`3 minutes`, `5 minutes`, `8 minutes`, `12 minutes`],
    correctAnswer: 1,
    explanation: `The figure labels the curves only A, B and C, so use the text: ethanol boils at 78°C, and the curve that levels off at 78°C is Liquid B. It becomes level, and so begins to boil, at minute 5. The value 3 minutes is Liquid A (acetone, 56°C) and 8 minutes is Liquid C (water, 100°C). Twelve minutes is when heating ended, not when boiling began.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students measured dissolved oxygen at five stations along a river. The stations are numbered in order going downstream, and a wastewater pipe empties into the river between Stations 2 and 3.

| Station | Dissolved oxygen (mg/L) |
|---|---|
| 1 | 9.1 |
| 2 | 8.8 |
| 3 | 4.2 |
| 4 | 5.9 |
| 5 | 7.6 |

Based on the passage and the table, the dissolved oxygen at the first station downstream of the pipe was lower than at the last station upstream of the pipe by:`,
    options: [`0.3 mg/L`, `1.7 mg/L`, `4.6 mg/L`, `4.9 mg/L`],
    correctAnswer: 2,
    explanation: `The text places the pipe between Stations 2 and 3, so the last station upstream is Station 2 (8.8 mg/L) and the first downstream is Station 3 (4.2 mg/L). The difference is 8.8 − 4.2 = 4.6 mg/L. The value 4.9 mg/L starts from Station 1, which is upstream but not the last station before the pipe. The value 0.3 mg/L compares Stations 1 and 2, both upstream.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Students measured the temperature of a water bath in four trials, using a different thermometer in each trial. After the experiment they found that the thermometer used in Trial 3 read 2.0°C too high. The other three thermometers were accurate.

| Trial | Thermometer reading (°C) |
|---|---|
| 1 | 24.5 |
| 2 | 25.0 |
| 3 | 26.5 |
| 4 | 23.5 |

Based on the passage and the table, in which trial was the actual temperature of the water bath highest?`,
    options: [`Trial 1`, `Trial 2`, `Trial 3`, `Trial 4`],
    correctAnswer: 1,
    explanation: `The text says the Trial 3 reading is 2.0°C too high, so its actual temperature was 26.5 − 2.0 = 24.5°C. The actual temperatures are then 24.5, 25.0, 24.5 and 23.5°C, and the highest is Trial 2. Answering Trial 3 takes the table at face value and ignores the correction in the text. Trial 4 has the lowest temperature.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A biologist placed 60 tadpoles in each of four tanks. Tanks 1 and 2 also contained dragonfly larvae, which eat tadpoles. Tanks 3 and 4 contained no predators. The table shows the number of tadpoles alive in each tank at two times.

| Tank | Alive at Week 2 | Alive at Week 4 |
|---|---|---|
| 1 | 44 | 30 |
| 2 | 48 | 37 |
| 3 | 57 | 55 |
| 4 | 58 | 54 |

Based on the passage and the table, by Week 4 how many tadpoles in total had died in the tanks that contained predators?`,
    options: [`11`, `25`, `53`, `67`],
    correctAnswer: 2,
    explanation: `The text identifies the predator tanks as Tanks 1 and 2 and gives the starting count of 60 in each. By Week 4, 60 − 30 = 30 had died in Tank 1 and 60 − 37 = 23 in Tank 2, a total of 53. The value 67 is the number still alive in those tanks, which is what the table counts. The value 25 counts only deaths between Week 2 and Week 4, and 11 is the total for the tanks without predators.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Trout cannot survive in water whose dissolved oxygen is below 6.0 mg/L. Table 1 gives the mean water temperature of a pond in five months. Table 2 gives the dissolved oxygen in the pond's water at different temperatures.

Table 1

| Month | Water temperature (°C) |
|---|---|
| May | 14 |
| June | 19 |
| July | 26 |
| August | 28 |
| September | 21 |

Table 2

| Water temperature (°C) | Dissolved oxygen (mg/L) |
|---|---|
| 14 | 9.5 |
| 19 | 7.2 |
| 21 | 6.0 |
| 26 | 5.2 |
| 28 | 4.6 |

Based on the passage and Tables 1 and 2, in how many of the five months could trout not survive in the pond?`,
    options: [`1`, `2`, `3`, `4`],
    correctAnswer: 1,
    explanation: `Carry each month's temperature into Table 2: May 9.5, June 7.2, July 5.2, August 4.6 and September 6.0 mg/L. Only July and August are below 6.0, so the answer is 2. Answering 3 counts September, but exactly 6.0 is not below 6.0. Answering 4 counts every month except the one with the most oxygen, which ignores the cutoff in the text.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The half-life of a radioactive isotope is the time needed for half of a sample of the isotope to decay. The table shows the mass remaining in 80 g samples of two isotopes over 8 days.

| Time (days) | Isotope A remaining (g) | Isotope B remaining (g) |
|---|---|---|
| 0 | 80 | 80 |
| 2 | 57 | 40 |
| 4 | 40 | 20 |
| 6 | 28 | 10 |
| 8 | 20 | 5 |

Based on the passage and the table, compared with the half-life of Isotope B, the half-life of Isotope A is:`,
    options: [`one-half as long`, `the same length`, `2 times as long`, `4 times as long`],
    correctAnswer: 2,
    explanation: `Apply the definition to each column: half of 80 g is 40 g. Isotope A reaches 40 g at Day 4, and Isotope B reaches 40 g at Day 2, so A's half-life (4 days) is 2 times B's (2 days). "4 times" compares the masses left at Day 8 (20 g and 5 g), not the times. "One-half as long" reverses the two isotopes.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A mineral can scratch any mineral that has a lower hardness number, and it cannot scratch a mineral that has a higher hardness number. Table 1 gives the hardness numbers of four known minerals. Table 2 shows whether each of three unknown minerals scratched each known mineral.

Table 1

| Mineral | Gypsum | Calcite | Apatite | Quartz |
|---|---|---|---|---|
| Hardness number | 2 | 3 | 5 | 7 |

Table 2

| Unknown | Scratched gypsum? | Scratched calcite? | Scratched apatite? | Scratched quartz? |
|---|---|---|---|---|
| X | yes | yes | no | no |
| Y | yes | yes | yes | no |
| Z | yes | no | no | no |

Based on the passage and Tables 1 and 2, which of the following lists the unknown minerals from softest to hardest?`,
    options: [`Z, X, Y`, `Y, X, Z`, `X, Y, Z`, `Z, Y, X`],
    correctAnswer: 0,
    explanation: `Use the rule in the text with Table 1. Z scratched gypsum but not calcite, so its hardness is between 2 and 3. X scratched calcite but not apatite, so it is between 3 and 5. Y scratched apatite but not quartz, so it is between 5 and 7. From softest to hardest that is Z, X, Y. The list Y, X, Z is the same order reversed, hardest first, and X, Y, Z is only the order of the rows in Table 2.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `Table 1 gives the air pressure at several altitudes. Figure 1 is a line graph of air pressure (kPa) on the x-axis against the boiling point of water (°C) on the y-axis. Its line passes through (60, 86), (70, 90), (80, 93.5), (90, 97) and (100, 100). Table 2 gives the time needed to cook beans in boiling water at several temperatures.

Table 1

| Altitude (km) | Air pressure (kPa) |
|---|---|
| 0 | 100 |
| 1 | 90 |
| 2 | 80 |
| 3 | 70 |
| 4 | 60 |

Table 2

| Water temperature (°C) | Cooking time (min) |
|---|---|
| 86 | 55 |
| 90 | 40 |
| 93.5 | 32 |
| 97 | 25 |
| 100 | 20 |

A hiker's beans took 25 min to cook in boiling water at Camp 1 and 40 min at Camp 2. Based on the tables and Figure 1, Camp 2 was how much higher than Camp 1?`,
    options: [`1 km`, `2 km`, `3 km`, `4 km`],
    correctAnswer: 1,
    explanation: `Run the chain backward for each camp. A time of 25 min means 97°C, which is 90 kPa in Figure 1 and 1 km in Table 1. A time of 40 min means 90°C, then 70 kPa, then 3 km. The difference is 3 - 1 = 2 km. The answer 3 km is the altitude of Camp 2, and 1 km is the altitude of Camp 1. Reading 90°C as 90 kPa mixes up the two steps.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In a cell extract, Compound X is made at a rate that depends only on temperature (Table 1) and used up at a rate that depends only on how much X is present (Table 2).

Table 1

| Temperature (°C) | X made (units/min) |
|---|---|
| 10 | 2 |
| 20 | 4 |
| 30 | 8 |
| 40 | 6 |

Table 2

| Amount of X present (units) | X used (units/min) |
|---|---|
| 10 | 2 |
| 20 | 4 |
| 30 | 6 |
| 40 | 8 |

An extract is held at a constant temperature until the amount of X stops changing. If the final amount of X is 30 units, the temperature is:`,
    options: [`10°C`, `20°C`, `30°C`, `40°C`],
    correctAnswer: 3,
    explanation: `The amount stops changing when X is made exactly as fast as it is used. With 30 units present, Table 2 gives a use of 6 units/min, so X must also be made at 6 units/min. Table 1 shows that rate at 40°C. At 30°C X is made at 8 units/min, which would hold the amount at 40 units, so matching the 30 units with 30°C mixes up the two tables. At 10°C and 20°C the amount would settle at 10 and 20 units.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The absorbance of a dye solution depends on its concentration. Figure 1 is a graph of dye concentration (mg/L) on the x-axis against absorbance on the y-axis. Its line is straight and passes through (0, 0) and (10, 0.50).

Some samples were too dark to measure, so they were diluted with water first. A sample diluted 5 times has one-fifth of its original concentration.

| Sample | Times diluted | Absorbance after dilution |
|---|---|---|
| 1 | 1 (not diluted) | 0.40 |
| 2 | 2 | 0.30 |
| 3 | 3 | 0.25 |
| 4 | 10 | 0.10 |

Which sample had the greatest dye concentration before it was diluted?`,
    options: [`Sample 1`, `Sample 2`, `Sample 3`, `Sample 4`],
    correctAnswer: 3,
    explanation: `Use Figure 1 for the measured concentration, then undo the dilution. An absorbance of 0.50 means 10 mg/L, so each 0.05 is 1 mg/L. The samples measured 8, 6, 5 and 2 mg/L, and before dilution they were 8, 12, 15 and 20 mg/L. Sample 4 was the most concentrated. Sample 1 has the highest absorbance, but it was the only one not diluted.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The seeds of a wildflower sprout only after at least 8 weeks below 5°C. Seedlings come up 12 days after the soil warms to 10°C, and a frost after they come up kills them. On a certain mountain, soil at sea level warms to 10°C on day 100 of the year. The soil warms 4 days later for every 100 m of elevation.

| Site | Elevation (m) | Weeks below 5°C | Day of last frost |
|---|---|---|---|
| W | 0 | 6 | 105 |
| X | 250 | 8 | 121 |
| Y | 500 | 11 | 135 |
| Z | 750 | 14 | 141 |

Based on the passage and the table, at which sites would seedlings come up and survive?`,
    options: [`Sites W and X only`, `Sites X and Z only`, `Sites Y and Z only`, `Sites X, Y and Z`],
    correctAnswer: 1,
    explanation: `The warming day must be worked out first: day 100 at W, 110 at X, 120 at Y and 130 at Z. Adding 12 days, seedlings would come up on days 112, 122, 132 and 142. Compared with the last frosts, W, X and Z are late enough and Y is 3 days too early. Site W had only 6 weeks of cold, so its seeds never sprout, which leaves X and Z. Checking only the weeks of cold keeps Y, and checking only the frost keeps W.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A certain fish shows stress when the dissolved oxygen in its water falls to 3 mg/L. Table 1 gives the dissolved oxygen in fresh tank water at three temperatures. Table 2 gives the oxygen that one fish uses.

Table 1

| Temperature (°C) | Dissolved oxygen (mg/L) |
|---|---|
| 10 | 11 |
| 20 | 9 |
| 30 | 7.5 |

Table 2

| Temperature (°C) | Oxygen used (mg/h) |
|---|---|
| 10 | 4 |
| 20 | 8 |
| 30 | 15 |

One fish is sealed in a tank that holds 10 L of fresh water at 20°C and no air. After about how long will the fish show stress?`,
    options: [`0.75 h`, `3.75 h`, `7.5 h`, `11.25 h`],
    correctAnswer: 2,
    explanation: `At 20°C the water starts at 9 mg/L, and stress begins at 3 mg/L, so 6 mg/L can be used. In 10 L that is 60 mg, and 60 ÷ 8 = 7.5 h. Using all of the oxygen, 90 mg, gives 11.25 h. Forgetting to multiply by the 10 L gives 0.75 h, and using the 30 mg that is left in the water instead of the 60 mg that is used gives 3.75 h.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Table 1 gives the width of the ring that a tree added in each of four years. Figure 1 is a graph of yearly rainfall (mm) on the x-axis against ring width (mm) on the y-axis. Its line passes through (200, 0.8), (300, 1.2), (400, 1.6) and (500, 2.0). Table 2 gives the wheat harvest on nearby farms for different amounts of rainfall.

Table 1

| Year | Ring width (mm) |
|---|---|
| 1901 | 1.2 |
| 1902 | 2.0 |
| 1903 | 0.8 |
| 1904 | 1.6 |

Table 2

| Rainfall (mm) | Wheat harvest (tonnes per hectare) |
|---|---|
| 200 | 1.0 |
| 300 | 2.5 |
| 400 | 3.5 |
| 500 | 3.0 |

Based on the tables and Figure 1, in which year was the wheat harvest most likely greatest?`,
    options: [`1901`, `1902`, `1903`, `1904`],
    correctAnswer: 3,
    explanation: `Work back from the goal. The greatest harvest in Table 2, 3.5, comes with 400 mm of rain. In Figure 1, 400 mm goes with a ring 1.6 mm wide, and Table 1 shows that width in 1904. The widest ring, in 1902, marks the wettest year, but at 500 mm the harvest drops to 3.0. The rings of 1901 and 1903 point to 300 and 200 mm, which gave smaller harvests.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the pH of four ponds. Figure 1 is a graph of pH on the x-axis against the percent of young animals that survive on the y-axis, with one curve for mayflies and one for clams.

Table 1

| Pond | pH |
|---|---|
| 1 | 5 |
| 2 | 6 |
| 3 | 7 |
| 4 | 8 |

Points on the curves in Figure 1

| pH | Mayflies (%) | Clams (%) |
|---|---|---|
| 5 | 10 | 5 |
| 6 | 45 | 45 |
| 7 | 80 | 70 |
| 8 | 60 | 85 |

If 100 young mayflies and 200 young clams were placed in each pond, in which pond would the greatest total number of animals survive?`,
    options: [`Pond 1`, `Pond 2`, `Pond 3`, `Pond 4`],
    correctAnswer: 3,
    explanation: `Turn the percents into animals before adding. Pond 3 (pH 7) keeps 80 mayflies and 70% of 200, or 140, clams: 220. Pond 4 (pH 8) keeps 60 mayflies and 170 clams: 230, the most. Adding the percents instead favors Pond 3, 150 to 145, but there are twice as many clams as mayflies. Ponds 1 and 2 keep only 20 and 135 animals.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the energy used by each gram of four animals at 20°C, and their body masses. When the air warms from 20°C to 30°C, the energy used by a frog or a lizard doubles, and the energy used by a bird or a mouse falls by one-fourth.

Table 1

| Animal | Energy used at 20°C (kJ per gram per day) | Body mass (g) |
|---|---|---|
| Bird | 2.4 | 15 |
| Mouse | 1.6 | 20 |
| Frog | 0.5 | 50 |
| Lizard | 0.1 | 200 |

Which list ranks the animals from most to least total energy used in a day at 30°C?`,
    options: [`Bird, mouse, frog, lizard`, `Frog, lizard, bird, mouse`, `Frog, lizard, mouse, bird`, `Lizard, frog, mouse, bird`],
    correctAnswer: 1,
    explanation: `Find the totals at 20°C first: bird 36, mouse 32, frog 25 and lizard 20 kJ. Then apply the passage: at 30°C the bird uses 27, the mouse 24, the frog 50 and the lizard 40 kJ. The order is frog, lizard, bird, mouse. Stopping at 20°C puts the bird and the mouse first, which is also the order by energy per gram. Ranking by body mass alone puts the lizard first.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When a layer of volcanic ash forms, it contains atoms of Isotope P but none of Isotope D. Over time, P changes into D. Half of the P atoms present change every 10 million years.

| Ash layer | Position | P atoms in sample | D atoms in sample |
|---|---|---|---|
| 1 | top | 80 | 80 |
| 2 | middle | 30 | 90 |
| 3 | bottom | 10 | 70 |

A fossil was found in the rock between Layers 2 and 3. If lower layers are older, the age of the fossil is most likely:`,
    options: [`less than 10 million years`, `between 10 and 20 million years`, `between 20 and 30 million years`, `between 30 and 70 million years`],
    correctAnswer: 2,
    explanation: `Every D atom was once a P atom, so add the two to get the starting amount. Layer 2 began with 120 P and has 30 left, one-fourth, which takes two halvings: 20 million years. Layer 3 began with 80 and has 10 left, one-eighth, or three halvings: 30 million years. The fossil lies between them. The range from 10 to 20 fits the rock between Layers 1 and 2, and 70 is a count of D atoms, not an age.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `A clam's shell grows at its outer edge, so the outer edge is the newest part. Scientists measured the oxygen ratio at three places on the shell of a clam that had lived in the sea.

Table 1

| Distance in from the outer edge (mm) | Oxygen ratio (units) |
|---|---|
| 0 | +1 |
| 10 | 0 |
| 20 | −2 |

Figure 1 is a graph of the water temperature (°C) in which shell forms, on the x-axis, against the oxygen ratio of that shell, on the y-axis. Its line is straight and passes through (8, +2), (16, 0) and (24, −2).

Table 2

| Depth of water (m) | Temperature (°C) |
|---|---|
| 0 | 24 |
| 100 | 16 |
| 200 | 12 |
| 300 | 8 |

Based on the tables and Figure 1, how did the clam's depth change as it grew?`,
    options: [`From 200 m to 0 m`, `From 0 m to 200 m`, `From 0 m to 300 m`, `From 0 m to 100 m`],
    correctAnswer: 1,
    explanation: `The oldest shell is 20 mm in from the edge. Its ratio of −2 means 24°C, which is found at 0 m. The newest shell has a ratio of +1, halfway between 0 and +2, so the water was halfway between 16°C and 8°C, or 12°C, which is found at 200 m. Going from 200 m to 0 m reads Table 1 from top to bottom, which is newest to oldest. A depth of 100 m matches the ratio of 0, and 300 m matches +2.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Volunteers took one dose of a pain drug. Table 1 gives the average level of the drug in their blood. Figure 1 is a graph of drug level (units) on the x-axis with two curves: the percent of volunteers who got relief, and the percent who felt sick.

Table 1

| Time after dose (h) | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Drug level (units) | 4 | 10 | 8 | 6 | 4 | 2 |

Points on the curves in Figure 1

| Drug level (units) | Got relief (%) | Felt sick (%) |
|---|---|---|
| 2 | 40 | 0 |
| 4 | 80 | 2 |
| 6 | 88 | 8 |
| 8 | 89 | 15 |
| 10 | 90 | 30 |

At which of the times in Table 1 would at least 80% of volunteers be expected to have relief while fewer than 10% felt sick?`,
    options: [`1, 2, 3, 4 and 5 h`, `4 and 5 h only`, `1 and 5 h only`, `1, 4 and 5 h only`],
    correctAnswer: 3,
    explanation: `Relief of at least 80% needs a level of 4 units or more, and fewer than 10% sick needs a level of 6 units or less. The level is between 4 and 6 units at 1 h on the way up and at 4 h and 5 h on the way down. Counting 2 h and 3 h meets the relief goal only, since 15% to 30% feel sick then. Listing just 4 h and 5 h misses the rise, and just 1 h and 5 h misses the 6-unit level.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Figure 1 is a graph of the force pulling on a spring (N) on the x-axis against the stretch of the spring (cm) on the y-axis. Its line is straight and passes through (0, 0) and (4, 8). On Earth, a mass of 100 g pulls down with a force of 1 N.

A rock hung from the spring stretched it 12 cm in air. With the rock completely under water, the spring stretched only 8 cm, because water pushes up on an object.

Table 1

| Volume of object under water (cm³) | Upward push of water (N) |
|---|---|
| 100 | 1 |
| 200 | 2 |
| 300 | 3 |

Table 2

| Type of rock | Density (g/cm³) |
|---|---|
| J | 1.5 |
| K | 2.0 |
| L | 3.0 |
| M | 6.0 |

Based on the figure and the tables, the rock is most likely of which type?`,
    options: [`Type K`, `Type M`, `Type L`, `Type J`],
    correctAnswer: 2,
    explanation: `Figure 1 gives 2 cm of stretch for each newton, so the rock pulls with 6 N in air (600 g) and 4 N under water. The water pushes up with 2 N, so the volume is 200 cm³, and the density is 600 ÷ 200 = 3.0 g/cm³, Type L. Type K comes from using the 4 N reading for the mass. Type J is 6 N divided by 4 N, which is not a density. Type M divides the 12 cm stretch by 2.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Table 1 gives the power made by two wind turbines at three wind speeds. Table 2 gives the number of hours each day that the wind blows at each speed at two sites. (Energy = power × time.)

Table 1

| Wind speed (m/s) | Turbine 1 (kW) | Turbine 2 (kW) |
|---|---|---|
| 5 | 1 | 3 |
| 10 | 8 | 11 |
| 15 | 20 | 11 |

Table 2

| Wind speed (m/s) | Site X (h) | Site Y (h) |
|---|---|---|
| 5 | 12 | 4 |
| 10 | 8 | 8 |
| 15 | 4 | 12 |

Which turbine would make more energy each day at each site?`,
    options: [`Turbine 1 at both sites`, `Turbine 2 at both sites`, `Turbine 2 at Site X and Turbine 1 at Site Y`, `Turbine 1 at Site X and Turbine 2 at Site Y`],
    correctAnswer: 2,
    explanation: `Multiply each power by its hours and add. At Site X, Turbine 1 makes 12 + 64 + 80 = 156 kWh and Turbine 2 makes 36 + 88 + 44 = 168 kWh. At Site Y, Turbine 1 makes 4 + 64 + 240 = 308 kWh and Turbine 2 makes 12 + 88 + 132 = 232 kWh. Turbine 1 has the highest power in the table, and Turbine 2 wins at two of the three speeds, but neither fact settles both sites.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Three grasses grow beside a river. Where they grow together, the one that grows fastest crowds out the others.

Table 1

| Distance from river (m) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Soil moisture in a normal year (%) | 40 | 30 | 20 | 15 | 10 |

Table 2

| Soil moisture (%) | Grass P (cm/week) | Grass Q (cm/week) | Grass R (cm/week) |
|---|---|---|---|
| 10 | 1 | 3 | 6 |
| 15 | 2 | 5 | 6 |
| 20 | 4 | 7 | 5 |
| 25 | 6 | 8 | 3 |
| 30 | 9 | 7 | 2 |
| 40 | 10 | 4 | 1 |
| 50 | 8 | 2 | 0 |

In a wet year, the soil moisture is 10 percentage points higher at every distance. At which of the distances in Table 1 would Grass Q be found in a wet year?`,
    options: [`30 m only`, `40 m only`, `30 m, 40 m and 50 m`, `40 m and 50 m only`],
    correctAnswer: 3,
    explanation: `Add 10 to each moisture first: 50, 40, 30, 25 and 20. Grass Q is the fastest only at 25% (40 m) and 20% (50 m). At 30 m the moisture is 30%, where Q still grows 7 cm per week, but P grows 9 and crowds it out. The answer 30 m only describes a normal year, and 40 m only is where Q grows its very fastest.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Figure 1 is a graph of the surface temperature of a star (K) on the x-axis against its power output (units) on the y-axis. The curve passes through (4,500, 1.5), (6,000, 5), (8,000, 16) and (10,000, 50). Table 1 describes four stars that lie on this curve.

Table 1

| Star | Surface temperature (K) | Distance from Earth (units) |
|---|---|---|
| W | 8,000 | 4 |
| X | 6,000 | 1 |
| Y | 10,000 | 5 |
| Z | 4,500 | 0.5 |

When a star is moved twice as far away, it looks one-fourth as bright. Which list ranks the stars from the one that looks brightest from Earth to the one that looks dimmest?`,
    options: [`Y, W, X, Z`, `Z, X, Y, W`, `Z, X, W, Y`, `Y, X, W, Z`],
    correctAnswer: 1,
    explanation: `Twice the distance means one-fourth the brightness, so divide the power output by the distance squared: W is 16 ÷ 16 = 1, X is 5 ÷ 1 = 5, Y is 50 ÷ 25 = 2, and Z is 1.5 ÷ 0.25 = 6. The order is Z, X, Y, W. The order Y, W, X, Z ranks power output alone, and Z, X, W, Y ranks nearness alone. Dividing by the distance without squaring it gives Y, X, W, Z.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `In a set of ponds, the water fleas produce 10 young per 100 fleas each day. The only deaths are of fleas eaten by fish. Table 1 gives the number of fleas that one fish eats in a day when different numbers of fleas are present. Table 2 describes four ponds.

Table 1

| Fleas in the pond | Fleas eaten by one fish each day |
|---|---|
| 100 | 5 |
| 200 | 9 |
| 400 | 12 |
| 800 | 13 |

Table 2

| Pond | Fleas | Fish |
|---|---|---|
| 1 | 100 | 3 |
| 2 | 200 | 2 |
| 3 | 400 | 3 |
| 4 | 800 | 7 |

In which ponds will the number of fleas fall over the next day?`,
    options: [`Ponds 3 and 4 only`, `Pond 4 only`, `Ponds 1 and 4 only`, `Ponds 2 and 3 only`],
    correctAnswer: 2,
    explanation: `Compare young produced with fleas eaten in each pond. Pond 1: 10 produced, 15 eaten. Pond 2: 20 produced, 18 eaten. Pond 3: 40 produced, 36 eaten. Pond 4: 80 produced, 91 eaten. The numbers fall in Ponds 1 and 4. Ponds 3 and 4 lose the most fleas, but Pond 3 replaces all of them. Ponds 2 and 3 are the ones in which the fleas increase.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `In a pressure cooker, steam builds up until the pressure inside is 100 kPa greater than the pressure of the air outside. A valve then holds it there.

Table 1

| Altitude (km) | Pressure of the air outside (kPa) |
|---|---|
| 0 | 100 |
| 5.5 | 50 |

Figure 1 is a graph of the pressure on water (kPa) on the x-axis against the temperature at which the water boils (°C) on the y-axis. The curve passes through (50, 81), (100, 100), (150, 111) and (200, 120).

Table 2

| Temperature of boiling water (°C) | Time to cook beans (min) |
|---|---|
| 81 | 240 |
| 100 | 60 |
| 111 | 28 |
| 120 | 15 |

How long would it take to cook the beans in the boiling water of a pressure cooker at an altitude of 5.5 km?`,
    options: [`15 min`, `28 min`, `60 min`, `240 min`],
    correctAnswer: 1,
    explanation: `The passage says that the cooker adds 100 kPa to the outside pressure, so at 5.5 km the pressure inside is 50 + 100 = 150 kPa. Water then boils at 111°C, and the beans take 28 min. The time of 15 min is for a cooker at sea level, where the pressure inside is 200 kPa. The time of 60 min treats 100 kPa as the pressure inside, and 240 min is for an open pot at 5.5 km.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Enzymes X and Y each cut DNA wherever a certain sequence occurs. One cut in a circle of DNA turns it into one straight piece, and each further cut adds one more piece. In a gel, pieces of DNA spread out by length, and pieces of equal length form a single band. Figure 1 is a graph of the length of a piece (thousands of bases) on the x-axis against the distance it moves (mm) on the y-axis. The curve passes through (1, 40), (2, 30), (4, 20) and (8, 10).

Samples of a circle of DNA that is 8 thousand bases long were cut and run in the gel.

| Enzyme used | Distance moved by each band (mm) |
|---|---|
| X only | 10 |
| Y only | 20 |

If a sample were cut by X and Y together, which set of bands would be possible?`,
    options: [`10 mm and 20 mm`, `20 mm and 30 mm`, `30 mm only`, `20 mm, 30 mm and 40 mm`],
    correctAnswer: 1,
    explanation: `Enzyme X gives one piece of 8 thousand bases, so it cuts once. Enzyme Y gives a band at 4 thousand, and the pieces must add to 8, so Y cuts twice and makes two equal pieces. Together they make three cuts and three pieces: one piece of 4 stays whole and X cuts the other, for example into 2 and 2. That gives bands at 20 mm and 30 mm. Bands at 10 mm and 20 mm just combine the two rows, but no piece of 8 can remain. Pieces of 4, 2 and 1 add to only 7, and a single band of 2's would need four pieces.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `As air rises, it cools by 10°C for each kilometer. Its dew point, the temperature at which clouds form, falls by 2°C for each kilometer. Clouds form at the height where the two become equal.

| Station | Altitude of station (km) | Air temperature (°C) | Dew point (°C) |
|---|---|---|---|
| A | 0 | 30 | 14 |
| B | 1.0 | 24 | 18 |
| C | 0.2 | 28 | 20 |
| D | 0 | 20 | 8 |

If air rises from each station, over which station will clouds form at the lowest altitude above sea level?`,
    options: [`Station C`, `Station A`, `Station D`, `Station B`],
    correctAnswer: 0,
    explanation: `The gap between the two temperatures closes by 8°C for each kilometer of rise. The gaps of 16, 6, 8 and 12 degrees close after 2.0, 0.75, 1.0 and 1.5 km. Adding the altitude of each station gives 2.0, 1.75, 1.2 and 1.5 km above sea level, so the lowest clouds form over Station C. Station B has the smallest gap, but its air starts 1 km up. Station D starts at sea level with the coolest air, but its gap is larger.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-combining-figures-act')
