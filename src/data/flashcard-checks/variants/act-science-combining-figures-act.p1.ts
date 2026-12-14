import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-combining-figures-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Table 1 gives the salinity of the water at four sites. Table 2 gives the percent of brine shrimp eggs that hatch at different salinities. How do you find the hatching rate at Site 3?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Table 1 gives, for each month, the mean temperature (°C) and the total rainfall (mm) at a marsh. Figure 1 is a line graph with total rainfall (mm) on the x-axis and the number of mosquito larvae per liter of water on the y-axis. A question asks, based on Table 1 and Figure 1, for the larva count in April. Which quantity links the two figures?`,
        options: [r`Month of the year`, r`Mean temperature (°C)`, r`Total rainfall (mm)`, r`Larvae per liter`],
        correctAnswer: 2,
        explanation: r`The bridge is the variable that appears in both figures, and only total rainfall does. Read April's rainfall in Table 1, then find it on Figure 1's x-axis. The month and the mean temperature appear in Table 1 only, and the larva count is the quantity the question asks for, found only in Figure 1.`,
      },
      {
        question: r`Table 1 gives the dye concentration in four test tubes.

| Tube | Dye concentration (mg/L) |
|---|---|
| 1 | 4 |
| 2 | 8 |
| 3 | 6 |
| 4 | 2 |

Figure 1 is a line graph with light absorbance on the x-axis and dye concentration (mg/L) on the y-axis. The line passes through the points (0.15, 2), (0.35, 4), (0.50, 6) and (0.62, 8).

Based on Table 1 and Figure 1, the light absorbance of Tube 3 is about:`,
        options: [r`0.35`, r`0.62`, r`6.00`, r`0.50`],
        correctAnswer: 3,
        explanation: r`Here the bridge, dye concentration, is on the y-axis. Tube 3 has 6 mg/L, and the point with a y-value of 6 has an x-value of 0.50. Answering 6.00 stops at the bridge value, which is a concentration. The values 0.35 and 0.62 belong to Tubes 1 and 2.`,
      },
    ],
  },
  [r`Going from Table 1 (month to water temperature) to Table 2 (water temperature to dissolved oxygen), you read 18°C for June. One answer choice is 18. Why is it there?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Table 1 gives the depth of snow on a field on four days. Table 2 gives the temperature of the soil under the snow for different snow depths.

Table 1

| Day | Snow depth (cm) |
|---|---|
| 1 | 10 |
| 2 | 25 |
| 3 | 30 |
| 4 | 45 |

Table 2

| Snow depth (cm) | Soil temperature (°C) |
|---|---|
| 45 | −1 |
| 30 | −2 |
| 25 | −3 |
| 10 | −6 |

A question asks for the soil temperature on Day 4, and a student answers 45. Which describes the student's error?`,
        options: [
          r`The student matched the rows by position.`,
          r`The student stopped at the bridge value.`,
          r`The student read the wrong row of Table 1.`,
          r`The student used the wrong table first.`,
        ],
        correctAnswer: 1,
        explanation: r`45 cm is Day 4's snow depth, the bridge value, so the student did the first step and stopped. Carrying 45 cm into Table 2 gives the answer, −1°C. Matching rows by position would have given −6°C, and the wrong row of Table 1 would have given a different depth, not 45. Starting in Table 1 was the right first step.`,
      },
      {
        question: r`Table 1 gives the air temperature in a desert at four times of day. Table 2 gives a lizard's body temperature at different air temperatures.

Table 1

| Time | Air temperature (°C) |
|---|---|
| 6 a.m. | 15 |
| 10 a.m. | 25 |
| 2 p.m. | 33 |
| 6 p.m. | 22 |

Table 2

| Air temperature (°C) | Lizard body temperature (°C) |
|---|---|
| 15 | 20 |
| 22 | 29 |
| 25 | 31 |
| 33 | 37 |

Based on Tables 1 and 2, the lizard's body temperature at 10 a.m. was:`,
        options: [r`31°C`, r`25°C`, r`29°C`, r`37°C`],
        correctAnswer: 0,
        explanation: r`Table 1 gives an air temperature of 25°C at 10 a.m., and Table 2 gives a body temperature of 31°C at that air temperature. Answering 25°C stops at the bridge, which is dangerous here because both tables use °C. The value 29°C matches by position (10 a.m. is the second row of Table 1), and 37°C belongs to 2 p.m.`,
      },
    ],
  },
  [r`Table 1 lists altitudes from lowest to highest, so its pressures fall. Table 2 lists pressures from lowest to highest. Your altitude is in the third row of Table 1. Can you read the third row of Table 2?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Table 1 gives the wind speed at the top of a tower in each hour of a storm. Table 2 gives how far the top of the tower swayed at different wind speeds.

Table 1

| Hour | Wind speed (m/s) |
|---|---|
| 1 | 4 |
| 2 | 7 |
| 3 | 10 |
| 4 | 14 |

Table 2

| Wind speed (m/s) | Sway (mm) |
|---|---|
| 14 | 30 |
| 10 | 18 |
| 7 | 9 |
| 4 | 3 |

Which line of working correctly finds the sway in Hour 2?`,
        options: [
          r`Hour 2 is row 2, and row 2 of Table 2 is 18 mm.`,
          r`Hour 2 gives 10 m/s, and 10 m/s gives 18 mm.`,
          r`Hour 2 gives 7 m/s, and 7 m/s gives 9 mm.`,
          r`Hour 2 gives 7 m/s, and row 2 of Table 2 is 18 mm.`,
        ],
        correctAnswer: 2,
        explanation: r`Hour 2 has a wind speed of 7 m/s, and finding the value 7 m/s in Table 2 gives a sway of 9 mm. Both lines that use "row 2 of Table 2" match by position, but Table 2 runs from high speed to low, so its second row is 10 m/s. The line that starts with 10 m/s misreads Table 1.`,
      },
      {
        question: r`Table 1 gives the temperature of an oven at each of its settings. Table 2 gives the time a cake took to bake at different oven temperatures.

Table 1

| Setting | Oven temperature (°C) |
|---|---|
| 1 | 150 |
| 2 | 175 |
| 3 | 200 |
| 4 | 225 |

Table 2

| Oven temperature (°C) | Baking time (min) |
|---|---|
| 125 | 70 |
| 150 | 55 |
| 175 | 45 |
| 200 | 38 |
| 225 | 33 |
| 250 | 30 |

Based on Tables 1 and 2, at Setting 3 the cake would bake in:`,
        options: [r`45 min`, r`55 min`, r`33 min`, r`38 min`],
        correctAnswer: 3,
        explanation: r`Setting 3 is 200°C, and Table 2 gives 38 min at 200°C. The tables run in the same direction, but Table 2 starts with an extra row, so its third row is 175°C and gives the trap 45 min. The values 55 min and 33 min belong to Settings 1 and 4. Match the value, not the row number.`,
      },
    ],
  },
  [r`A question gives the result (water boiled at 97°C) and asks for the altitude. Table 1 links altitude to air pressure, and Table 2 links air pressure to boiling point. Where do you start?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Table 1 gives the mean water temperature at four reef sites.

| Site | Water temperature (°C) |
|---|---|
| A | 26 |
| B | 28 |
| C | 30 |
| D | 24 |

Figure 1 is a line graph with water temperature (°C) on the x-axis and the mean growth of sea urchins (mm per year) on the y-axis. The line rises through the points (24, 4), (26, 6), (28, 8) and (30, 10).

The sea urchins at one site grew 8 mm per year. Based on Table 1 and Figure 1, that site was most likely:`,
        options: [r`Site B`, r`Site A`, r`Site C`, r`Site D`],
        correctAnswer: 0,
        explanation: r`Start with the figure that holds the given result. On the graph, 8 mm per year matches 28°C, and Table 1 gives 28°C at Site B. Site C comes from matching position: (28, 8) is the third point, and the third row of Table 1 is Site C, at 30°C. Sites A and D give 6 and 4 mm per year.`,
      },
      {
        question: r`Table 1 gives a runner's body temperature after different times of exercise. Table 2 gives the runner's heart rate at different body temperatures. A question says the runner's heart rate was 110 beats per minute and asks how long the runner had been exercising. Which method is correct?`,
        options: [
          r`Read 110 in Table 1, then carry its temperature into Table 2.`,
          r`Read 110 in Table 2, then carry its temperature into Table 1.`,
          r`Find the row of 110 in Table 2 and read that row of Table 1.`,
          r`Read 110 in Table 2 and give its temperature as the time.`,
        ],
        correctAnswer: 1,
        explanation: r`The heart rate is the given result, and it lives in Table 2, so the chain starts there and runs backward: 110 gives a body temperature, and that temperature in Table 1 gives the time. Table 1 has no heart rates to read. Reading "that row" of Table 1 matches by position, and reporting the temperature stops at the bridge.`,
      },
    ],
  },
  [r`Figure 1's curve rises to a peak and then falls. A question gives a y-value on that curve and asks, through Table 1, for the matching condition. What should you expect?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a line graph with air temperature (°C) on the x-axis and the growth of tomato plants (cm per week) on the y-axis. The curve rises to a peak at 25°C and then falls. Table 1 gives the air temperature in each of five greenhouses. Which of the following questions about these figures could have two greenhouses as correct answers?`,
        options: [
          r`What was the temperature in Greenhouse 4?`,
          r`Which greenhouse was the warmest?`,
          r`Which greenhouse grew plants at 3 cm per week?`,
          r`What growth rate did Greenhouse 2 produce?`,
        ],
        correctAnswer: 2,
        explanation: r`Working backward from a growth rate starts on the y-axis of a curve that rises and falls, and that height can be reached at two temperatures, one on each side of 25°C. Two greenhouses can then match. Going forward from one greenhouse gives one temperature and one growth rate, and "the warmest" or "the temperature in Greenhouse 4" is a single reading of Table 1.`,
      },
      {
        question: r`Table 1 gives a frog's body temperature at five times of day.

| Time | Body temperature (°C) |
|---|---|
| 7 a.m. | 14 |
| 9 a.m. | 18 |
| 11 a.m. | 24 |
| 1 p.m. | 30 |
| 3 p.m. | 27 |

Figure 1 is a line graph with body temperature (°C) on the x-axis and the frog's jump distance (cm) on the y-axis. The curve passes through the points (14, 40), (18, 60), (24, 80), (27, 70) and (30, 60).

Based on Table 1 and Figure 1, at which times did the frog jump 60 cm?`,
        options: [r`9 a.m. only`, r`1 p.m. only`, r`11 a.m. and 3 p.m.`, r`9 a.m. and 1 p.m.`],
        correctAnswer: 3,
        explanation: r`The curve rises to 80 cm at 24°C and then falls, so it reaches 60 cm twice: at 18°C and at 30°C. Table 1 matches those to 9 a.m. and 1 p.m. Each "only" choice finds one of the two points and stops. At 11 a.m. and 3 p.m. the frog jumped 80 cm and 70 cm.`,
      },
    ],
  },
  [r`Table 1 lists Samples W, X, Y, Z with their sand content. Figure 1's bars, left to right, are X, Z, W, Y. A question asks how drainage time changes as sand content increases. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Table 1 gives the water temperature of four aquariums. Table 2 gives the mean number of eggs laid per week by the fish in each aquarium.

Table 1

| Aquarium | Water temperature (°C) |
|---|---|
| J | 18 |
| K | 26 |
| L | 22 |
| M | 30 |

Table 2

| Aquarium | Eggs per week |
|---|---|
| K | 38 |
| M | 12 |
| J | 20 |
| L | 45 |

Based on Tables 1 and 2, as water temperature increases, the number of eggs laid per week:`,
        options: [r`increases only`, r`decreases only`, r`increases, then decreases`, r`decreases, then increases`],
        correctAnswer: 2,
        explanation: r`Pair by label and sort by temperature: J at 18°C laid 20, L at 22°C laid 45, K at 26°C laid 38, and M at 30°C laid 12 eggs. The count rises and then falls. "Decreases, then increases" reads Table 2 from top to bottom (38, 12, 20, 45), which is not in order of temperature. Neither one-way trend fits the sorted pairs.`,
      },
      {
        question: r`Table 1 gives the thickness of four brands of paper towel: P, 0.8 mm; Q, 1.4 mm; R, 0.5 mm; S, 1.1 mm. Figure 1 is a bar graph of the water each towel absorbed. From left to right, the bars are S: 32 mL, R: 12 mL, Q: 40 mL, P: 21 mL. A student read the bars as 32, 12, 40, 21 and concluded that thickness has no relationship to absorption. What should the student have done?`,
        options: [
          r`Paired bars and rows by label, then sorted by the variable.`,
          r`Read the bars from right to left instead of left to right.`,
          r`Matched the first bar to the first row of the table.`,
          r`Averaged the bar heights and compared with the table.`,
        ],
        correctAnswer: 0,
        explanation: r`The bars are in the graph's order, not in order of thickness. Paired by label and sorted, R (0.5 mm) 12, P (0.8 mm) 21, S (1.1 mm) 32 and Q (1.4 mm) 40 mL show absorption rising at every step. Reading right to left gives 21, 40, 12, 32, still in no useful order, and matching the first bar to the first row pairs S's bar with Brand P.`,
      },
    ],
  },
  [r`Species 1's growth rises from Week 1 to Week 4. Species 2's growth rises from Week 1 to Week 3 and then falls. Over which weeks did both rise, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a line graph of the populations of two insect species in a field from April to August. The curve for Species 1 passes through April 200, May 350, June 500, July 450 and August 300. The curve for Species 2 passes through April 100, May 150, June 120, July 300 and August 260.

Based on Figure 1, from which month to the next did both populations increase?`,
        options: [r`April to June`, r`April to May`, r`June to July`, r`May to June`],
        correctAnswer: 1,
        explanation: r`Test each species over each one-month step. Species 1 rises from April to June, and Species 2 rises from April to May, falls in June, and rises again in July. Both rise only from April to May. "April to June" and "May to June" are true of Species 1 alone, and "June to July" is true of Species 2 alone.`,
      },
      {
        question: r`The table shows the mean height and the mean number of leaves of bean plants given different amounts of fertilizer.

| Fertilizer (g) | Height (cm) | Number of leaves |
|---|---|---|
| 0 | 12 | 6 |
| 10 | 18 | 9 |
| 20 | 23 | 11 |
| 30 | 25 | 10 |
| 40 | 24 | 12 |

A student claims that both the height and the number of leaves increased at every step from 0 g to 40 g, because both are greater at 40 g than at 0 g. Is the claim supported?`,
        options: [
          r`Yes; both are higher at 40 g than at 0 g.`,
          r`No; the leaf count fell from 0 to 10 g.`,
          r`Yes; each rose in most of the steps.`,
          r`No; height fell from 30 g to 40 g.`,
        ],
        correctAnswer: 3,
        explanation: r`"Both increased at every step" must hold for each measure over every interval. Height falls from 25 to 24 cm between 30 g and 40 g, so the claim fails (the leaf count also falls, from 11 to 10, between 20 g and 30 g). Comparing only the two ends hides those drops, and "most of the steps" is not every step. The leaf count rose from 0 to 10 g.`,
      },
    ],
  },
  [r`Enzyme P's activity at 10, 20, 30, 40 and 50°C is 12, 25, 40, 34 and 10 units; Enzyme Q's is 5, 14, 27, 41 and 38. At which temperature do the two activities differ most?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Figure 1 is a line graph of a car's stopping distance (m) against its speed (km/h), with one curve for a dry road and one for a wet road. The dry-road curve passes through (20, 6), (40, 16), (60, 30) and (80, 50). The wet-road curve passes through (20, 8), (40, 24), (60, 48) and (80, 82).

At 60 km/h, the stopping distance on the wet road was greater than on the dry road by:`,
        options: [r`8 m`, r`14 m`, r`18 m`, r`32 m`],
        correctAnswer: 2,
        explanation: r`Subtract at the same x-value: at 60 km/h, 48 − 30 = 18 m. The values 8 m and 32 m are the differences at 40 km/h and at 80 km/h. The value 14 m is the change in the dry-road distance from 40 to 60 km/h, which compares one curve with itself.`,
      },
      {
        question: r`A student measured the temperature of dry sand and of nearby pond water at several times after sunset.

| Time after sunset (hours) | Sand (°C) | Water (°C) |
|---|---|---|
| 0 | 38 | 26 |
| 2 | 31 | 25 |
| 4 | 27 | 24 |
| 6 | 22 | 23 |
| 8 | 19 | 22 |

At which time were the two temperatures closest to each other?`,
        options: [r`8 hours`, r`6 hours`, r`4 hours`, r`2 hours`],
        correctAnswer: 1,
        explanation: r`Subtract in every row: the gaps are 12, 6, 3, 1 and 3°C, so the temperatures are closest at 6 hours. Choosing 8 hours takes sand minus water as −3, the smallest number, but a gap counts in either direction and is 3°C there. The gaps at 4 and 2 hours are 3°C and 6°C.`,
      },
      {
        question: r`The table gives the mean winter temperature on the north and south slopes of a mountain at three altitudes.

| Altitude (m) | North slope (°C) | South slope (°C) |
|---|---|---|
| 1,000 | 4 | 9 |
| 2,000 | −4 | 2 |
| 3,000 | −12 | −5 |

At 3,000 m, the north slope was colder than the south slope by:`,
        options: [r`5°C`, r`6°C`, r`17°C`, r`7°C`],
        correctAnswer: 3,
        explanation: r`Subtract in the 3,000 m row: −5 − (−12) = 7°C. Adding 12 and 5 to get 17°C ignores that both values are negative. The values 5°C and 6°C are the differences at 1,000 m and at 2,000 m.`,
      },
      {
        question: r`The table gives the percent of the ground covered by willow and by sagebrush at several distances from a stream.

| Distance from stream (m) | Willow cover (%) | Sagebrush cover (%) |
|---|---|---|
| 0 | 60 | 5 |
| 10 | 45 | 15 |
| 20 | 25 | 30 |
| 30 | 10 | 50 |
| 40 | 4 | 62 |

At which distance was the difference between the two covers greatest?`,
        options: [r`40 m`, r`0 m`, r`10 m`, r`30 m`],
        correctAnswer: 0,
        explanation: r`Subtract in every row: the gaps are 55, 30, 5, 40 and 58 percentage points, so the greatest is at 40 m, where sagebrush is ahead. Choosing 0 m counts only the rows where willow is ahead, or picks willow's highest value. The gaps at 10 m and 30 m are 30 and 40.`,
      },
      {
        question: r`Two runners wore heart-rate monitors during the same 30-minute run.

| Time (min) | Runner A (beats per minute) | Runner B (beats per minute) |
|---|---|---|
| 0 | 70 | 72 |
| 10 | 130 | 118 |
| 20 | 150 | 134 |
| 30 | 158 | 150 |

At 20 minutes, Runner A's heart rate was higher than Runner B's by how many beats per minute?`,
        options: [r`16`, r`8`, r`12`, r`20`],
        correctAnswer: 0,
        explanation: r`Subtract in the 20-minute row: 150 − 134 = 16 beats per minute. The values 12 and 8 are the differences at 10 and at 30 minutes. The value 20 is Runner A's own rise from 10 to 20 minutes, which compares one runner with themself.`,
      },
      {
        question: r`Two batches of bread dough were left to rise, and the volume of each was measured every hour.

| Time (hours) | Dough A (mL) | Dough B (mL) |
|---|---|---|
| 0 | 500 | 500 |
| 1 | 620 | 560 |
| 2 | 780 | 640 |
| 3 | 900 | 790 |
| 4 | 950 | 880 |

At which time was the difference between the two volumes greatest, and what was that difference?`,
        options: [r`3 hours, 110 mL`, r`2 hours, 140 mL`, r`4 hours, 70 mL`, r`1 hour, 60 mL`],
        correctAnswer: 1,
        explanation: r`Subtract in every row: the gaps are 0, 60, 140, 110 and 70 mL, so the greatest is 140 mL at 2 hours. Choosing 4 hours picks the row with the largest volumes, but the gap there is only 70 mL. The pairs for 3 hours and 1 hour are correct gaps that are smaller than 140 mL.`,
      },
    ],
  },
  [r`From Week 2 to Week 4, Plant A grew from 20 cm to 30 cm and Plant B grew from 8 cm to 24 cm. Which plant was taller at Week 4, and which increased more?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Figure 1 is a line graph of the water level (cm) in two tanks being filled. The line for Tank 1 passes through (0 min, 10), (2 min, 20), (4 min, 30) and (6 min, 40). The line for Tank 2 passes through (0 min, 0), (2 min, 6), (4 min, 18) and (6 min, 36).

In which 2-minute interval did Tank 2's level first rise by more than Tank 1's level did?`,
        options: [r`0 to 2 min`, r`In no interval`, r`4 to 6 min`, r`2 to 4 min`],
        correctAnswer: 3,
        explanation: r`Compare changes, not levels. Tank 1 rises 10 cm in every interval; Tank 2 rises 6, 12 and 18 cm. Tank 2 first rises more from 2 to 4 min. "In no interval" compares the levels, where Tank 1 is always higher. From 0 to 2 min Tank 1 rose more, and 4 to 6 min is a later interval.`,
      },
      {
        question: r`The table shows the deer population in two forests.

| Year | Forest 1 | Forest 2 |
|---|---|---|
| 2010 | 400 | 150 |
| 2015 | 470 | 240 |
| 2020 | 520 | 330 |

Which forest's deer population increased more from 2010 to 2020, and by how much did it increase?`,
        options: [r`Forest 1, by 120 deer`, r`Forest 1, by 190 deer`, r`Forest 2, by 180 deer`, r`Forest 2, by 60 deer`],
        correctAnswer: 2,
        explanation: r`Forest 1 grew from 400 to 520, an increase of 120, and Forest 2 from 150 to 330, an increase of 180, so Forest 2 increased more. Choosing Forest 1 because it always had more deer compares values instead of changes; 190 is the gap between the forests in 2020. The value 60 is the difference between the two increases.`,
      },
    ],
  },
  [r`A question asks for the solutions 'from highest to lowest freezing point,' and the table's first column is salt content. Before sorting, what two things do you fix, and what shortcut cuts the choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The table gives the pitch and the loudness of four sounds.

| Sound | Frequency (Hz) | Loudness (dB) |
|---|---|---|
| Whistle | 2,000 | 80 |
| Drum | 100 | 95 |
| Violin | 440 | 70 |
| Bell | 900 | 85 |

Which of the following lists the sounds from quietest to loudest?`,
        options: [
          r`Drum, violin, bell, whistle`,
          r`Violin, whistle, bell, drum`,
          r`Drum, bell, whistle, violin`,
          r`Whistle, drum, violin, bell`,
        ],
        correctAnswer: 1,
        explanation: r`The variable is loudness and the direction is quietest first. The quietest is the violin at 70 dB and the loudest is the drum at 95 dB, and only one list starts with the violin and ends with the drum. "Drum, violin, bell, whistle" ranks by frequency, the first data column. "Drum, bell, whistle, violin" is the right order reversed, and the last list is the order of the rows.`,
      },
      {
        question: r`The table gives the mass and the porosity (percent of the volume that is open space) of five rock samples.

| Rock | Mass (g) | Porosity (%) |
|---|---|---|
| Shale | 250 | 8 |
| Granite | 400 | 1 |
| Pumice | 120 | 60 |
| Limestone | 300 | 12 |
| Sandstone | 180 | 20 |

In a list of the rocks from greatest porosity to least, which rock is second?`,
        options: [r`Shale`, r`Granite`, r`Limestone`, r`Sandstone`],
        correctAnswer: 3,
        explanation: r`Ranked by porosity from greatest to least, the rocks are pumice (60%), sandstone (20%), limestone, shale and granite, so sandstone is second. Limestone is second by mass, the wrong variable. Shale is second in the reversed order, least porosity first, and granite is simply the second row of the table.`,
      },
    ],
  },
  [r`Four freezing points are −2.4, −1.8, −1.2 and −0.6°C. Which is the lowest, and what happens if you rank by the size of the digits?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An antifreeze mixture stays liquid as long as the air temperature is above its freezing point. The table gives the freezing points of four mixtures.

| Mixture | Freezing point (°C) |
|---|---|
| 1 | −12 |
| 2 | −37 |
| 3 | −25 |
| 4 | −8 |

Based on the passage and the table, which mixture or mixtures would stay liquid on a night when the air falls to −30°C?`,
        options: [r`Mixture 2 only`, r`Mixtures 1 and 4`, r`Mixtures 2 and 3`, r`Mixture 4 only`],
        correctAnswer: 0,
        explanation: r`A mixture stays liquid at −30°C only if its freezing point is lower than −30°C, and only −37°C is. Including Mixture 3 treats −25 as lower than −30, but −25 is warmer. "Mixtures 1 and 4" and "Mixture 4 only" rank by the size of the digits, which makes −8 and −12 look lowest when they are the highest.`,
      },
      {
        question: r`The table gives the elevation of the lowest point of four places, measured relative to sea level.

| Place | Lowest elevation (m) |
|---|---|
| Death Valley | −86 |
| Dead Sea shore | −430 |
| New Orleans | −2 |
| Lake Eyre | −15 |

Which of the following lists the places from lowest elevation to highest?`,
        options: [
          r`New Orleans, Lake Eyre, Death Valley, Dead Sea`,
          r`Death Valley, Dead Sea, New Orleans, Lake Eyre`,
          r`Dead Sea, Death Valley, Lake Eyre, New Orleans`,
          r`Dead Sea, Death Valley, New Orleans, Lake Eyre`,
        ],
        correctAnswer: 2,
        explanation: r`The lowest elevation is the most negative, the Dead Sea shore at −430 m, followed by Death Valley (−86), Lake Eyre (−15) and New Orleans (−2). The list that starts with New Orleans ranks by the size of the digits and is the correct order reversed. The list starting with Death Valley is the order of the rows, and the last list swaps Lake Eyre and New Orleans.`,
      },
    ],
  },
  [r`Samples are to be ranked by density (mass divided by volume). Table 1 gives each sample's mass and Table 2 gives its volume, with the samples in a different order. What do you do first?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Four balloons were measured at room temperature and again after an hour in a freezer.

| Balloon | Volume at room temperature (L) | Volume in freezer (L) |
|---|---|---|
| P | 5.0 | 4.5 |
| Q | 6.0 | 5.0 |
| R | 4.0 | 3.4 |
| S | 7.0 | 6.2 |

Which of the following lists the balloons from greatest decrease in volume to least?`,
        options: [r`S, Q, P, R`, r`Q, S, R, P`, r`R, P, Q, S`, r`P, R, S, Q`],
        correctAnswer: 1,
        explanation: r`The ranking is by a change, so subtract for every balloon first: P 0.5, Q 1.0, R 0.6 and S 0.8 L. From greatest decrease to least, that is Q, S, R, P. The list S, Q, P, R ranks by the starting volume, R, P, Q, S ranks by the final volume, and P, R, S, Q is the correct order reversed.`,
      },
      {
        question: r`Table 1 gives the number of seedlings planted in each of four groups. Table 2 gives the number of seedlings in each group still alive after a frost.

Table 1

| Group | Seedlings planted |
|---|---|
| A | 40 |
| B | 80 |
| C | 20 |
| D | 50 |

Table 2

| Group | Seedlings alive |
|---|---|
| D | 40 |
| C | 18 |
| A | 30 |
| B | 48 |

Based on Tables 1 and 2, which group had the greatest fraction of its seedlings survive?`,
        options: [r`Group A`, r`Group B`, r`Group D`, r`Group C`],
        correctAnswer: 3,
        explanation: r`Match by label, then divide: A is 30 of 40 (75%), B is 48 of 80 (60%), C is 18 of 20 (90%), and D is 40 of 50 (80%), so Group C is greatest. Group B has the most survivors but the smallest fraction. Group A comes from pairing the tables row by row (40 of 40), and Group D is second.`,
      },
      {
        question: r`An object floats in water if its density (mass divided by volume) is less than 1.0 g/cm³. The table gives the mass and volume of four blocks.

| Block | Mass (g) | Volume (cm³) |
|---|---|---|
| 1 | 30 | 40 |
| 2 | 90 | 60 |
| 3 | 45 | 50 |
| 4 | 24 | 20 |

Based on the passage and the table, which blocks would float in water?`,
        options: [r`Blocks 1 and 3`, r`Blocks 1 and 4`, r`Blocks 2 and 4`, r`Blocks 2 and 3`],
        correctAnswer: 0,
        explanation: r`Work out each density: Block 1 is 0.75, Block 2 is 1.5, Block 3 is 0.9 and Block 4 is 1.2 g/cm³, so Blocks 1 and 3 float. "Blocks 1 and 4" picks the two lightest blocks by mass alone. "Blocks 2 and 4" are the two that sink, and "Blocks 2 and 3" picks the two largest volumes.`,
      },
      {
        question: r`The table gives the distance each of four snails crawled and the time each one took.

| Snail | Distance (cm) | Time (min) |
|---|---|---|
| A | 12 | 4 |
| B | 24 | 12 |
| C | 18 | 3 |
| D | 20 | 4 |

Which snail had the second-fastest speed, in cm per minute?`,
        options: [r`Snail C`, r`Snail B`, r`Snail D`, r`Snail A`],
        correctAnswer: 2,
        explanation: r`Divide distance by time: A 3, B 2, C 6 and D 5 cm per minute, so the order from fastest is C, D, A, B and Snail D is second. Snail C is the fastest, not the second. Snail B crawled the farthest but took the longest, so ranking by distance alone picks it. Snail A is third.`,
      },
      {
        question: r`Table 1 gives the number of trout counted at four sites in 2015. Table 2 gives the number counted at the same sites in 2020.

Table 1

| Site | Trout in 2015 |
|---|---|
| J | 40 |
| K | 25 |
| L | 60 |
| M | 10 |

Table 2

| Site | Trout in 2020 |
|---|---|
| L | 66 |
| M | 30 |
| J | 52 |
| K | 28 |

Based on Tables 1 and 2, which of the following lists the sites from the smallest increase in trout to the largest?`,
        options: [r`K, M, J, L`, r`L, K, M, J`, r`M, J, L, K`, r`K, L, J, M`],
        correctAnswer: 3,
        explanation: r`Match by label and subtract: J rose by 12, K by 3, L by 6 and M by 20, so the order is K, L, J, M. The list K, M, J, L ranks by the 2020 counts alone. The list L, K, M, J pairs the tables row by row instead of by label, and M, J, L, K is the correct order reversed.`,
      },
      {
        question: r`The efficiency of a motor is the useful work it does divided by the energy it uses. The table gives the energy used and the useful work done by four motors.

| Motor | Energy used (J) | Useful work (J) |
|---|---|---|
| W | 400 | 100 |
| X | 500 | 200 |
| Y | 200 | 60 |
| Z | 120 | 72 |

Based on the passage and the table, which motor had the lowest efficiency?`,
        options: [r`Motor X`, r`Motor W`, r`Motor Y`, r`Motor Z`],
        correctAnswer: 1,
        explanation: r`Divide for every motor: W is 100 ÷ 400 = 25%, X is 40%, Y is 30% and Z is 60%, so Motor W is lowest. Motor Y did the least useful work, but it also used little energy. Motor Z has the highest efficiency, and Motor X used the most energy, which is not the same as being least efficient.`,
      },
    ],
  },
  [r`The passage says water is called hard when its calcium is 'above 120 mg/L.' One well has exactly 120 mg/L. Is its water hard, and what wording would change the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two studies of the same river used different definitions. Study 1 called the river flooded when its level was above 6.0 m. Study 2 called it flooded when its level was 6.0 m or more. On one day the river's level was exactly 6.0 m. How would each study classify that day?`,
        options: [r`Flooded in Study 1 only`, r`Flooded in Study 2 only`, r`Flooded in both studies`, r`Flooded in neither study`],
        correctAnswer: 1,
        explanation: r`"Above 6.0" leaves out 6.0 itself, so Study 1 does not count the day. "6.0 or more" includes it, so Study 2 does. Saying both or neither treats the two definitions as the same, and "Study 1 only" swaps which wording includes the edge value.`,
      },
      {
        question: r`A soil is classed as acidic when its pH is below 6.5. The table gives the pH of seven soil samples.

| Sample | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Soil pH | 6.5 | 6.2 | 7.0 | 5.8 | 6.4 | 6.6 | 6.0 |

Based on the passage and the table, how many of the samples are acidic?`,
        options: [r`3`, r`5`, r`4`, r`6`],
        correctAnswer: 2,
        explanation: r`"Below 6.5" leaves out 6.5, so the acidic samples are 6.2, 5.8, 6.4 and 6.0: 4 samples. Answering 5 also counts Sample 1, which is exactly 6.5. Answering 6 uses pH 7 as the cutoff instead of the passage's 6.5, and answering 3 misses the 6.4 sample, which is just under the cutoff.`,
      },
    ],
  },
  [r`'Of the wells with hard water, which had the lowest sodium?' Well 2 has the lowest sodium of all five wells, but its calcium is below the hardness cutoff. How do you work, and is Well 2 the answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a survey, a stream is called healthy when its water has more than 8.0 mg/L of dissolved oxygen. The table gives data for five streams.

| Stream | Dissolved oxygen (mg/L) | Mayfly larvae per sample |
|---|---|---|
| A | 9.5 | 40 |
| B | 7.0 | 65 |
| C | 8.0 | 30 |
| D | 10.2 | 22 |
| E | 8.6 | 51 |

Based on the passage and the table, which healthy stream had the most mayfly larvae?`,
        options: [r`Stream B`, r`Stream D`, r`Stream A`, r`Stream E`],
        correctAnswer: 3,
        explanation: r`Filter first: Streams A, D and E have more than 8.0 mg/L, and Stream C, at exactly 8.0, does not. Of the three healthy streams, E has the most larvae, 51. Stream B has the most larvae of all but is not healthy. Stream D has the most oxygen, which answers a different question, and Stream A has fewer larvae than E.`,
      },
      {
        question: r`A pond is called eutrophic when its phosphorus concentration is above 30 µg/L. The table gives data for five ponds.

| Pond | Phosphorus (µg/L) | Nitrogen (µg/L) |
|---|---|---|
| 1 | 45 | 20 |
| 2 | 12 | 50 |
| 3 | 33 | 35 |
| 4 | 28 | 60 |
| 5 | 18 | 25 |

Based on the passage and the table, which ponds are eutrophic?`,
        options: [r`Ponds 1 and 3`, r`Ponds 2, 3 and 4`, r`Ponds 1, 3 and 4`, r`Pond 1 only`],
        correctAnswer: 0,
        explanation: r`The cutoff is for phosphorus, and only Ponds 1 (45) and 3 (33) are above 30. "Ponds 2, 3 and 4" tests the nitrogen column, the wrong row of data. "Ponds 1, 3 and 4" adds Pond 4, whose 28 is close to the cutoff but below it, and "Pond 1 only" misses Pond 3.`,
      },
    ],
  },
  [r`Each dish started with 40 seeds. At 25°C, 34 seeds of grass 1 and 28 seeds of grass 2 germinated. How many grass seeds at 25°C had not germinated?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Four pans held the same mass of water at the start and were left in the sun for 1 hour. Pan 1 lost 40 g of water. The table shows the water left in each pan.

| Pan | Water left (g) |
|---|---|
| 1 | 460 |
| 2 | 430 |
| 3 | 395 |
| 4 | 470 |

Based on the passage and the table, how much water did Pan 3 lose?`,
        options: [r`65 g`, r`105 g`, r`70 g`, r`395 g`],
        correctAnswer: 1,
        explanation: r`Pan 1 had 460 g left after losing 40 g, so every pan started with 500 g. Pan 3 lost 500 − 395 = 105 g. The value 65 g compares Pan 3 with Pan 1 instead of with the start, 70 g is Pan 2's loss, and 395 g is the water left, which is what the table counts.`,
      },
      {
        question: r`A gardener planted 50 bulbs in each of four beds. Beds 1 and 2 were mulched, and Beds 3 and 4 were not. The table shows how many bulbs flowered.

| Bed | Bulbs that flowered |
|---|---|
| 1 | 44 |
| 2 | 41 |
| 3 | 32 |
| 4 | 29 |

Based on the passage and the table, how many bulbs in the unmulched beds did not flower?`,
        options: [r`15`, r`21`, r`61`, r`39`],
        correctAnswer: 3,
        explanation: r`The text gives the starting number and names the unmulched beds. Bed 3 had 50 − 32 = 18 bulbs that did not flower and Bed 4 had 50 − 29 = 21, a total of 39. The value 61 is the number that did flower in those beds, 21 is Bed 4 alone, and 15 is the total for the mulched beds.`,
      },
      {
        question: r`A farmer set 80 chicken eggs in each of four incubators. The table shows how many eggs in each incubator hatched.

| Incubator | Eggs hatched |
|---|---|
| A | 60 |
| B | 72 |
| C | 52 |
| D | 68 |

Based on the passage and the table, what percent of the eggs in Incubator A did not hatch?`,
        options: [r`25%`, r`20%`, r`33%`, r`75%`],
        correctAnswer: 0,
        explanation: r`Incubator A started with 80 eggs and 60 hatched, so 20 did not, and 20 ÷ 80 = 25%. The value 75% is the percent that did hatch. The value 20% writes the count of 20 eggs as a percent, and 33% divides 20 by the 60 that hatched instead of by the 80 at the start.`,
      },
      {
        question: r`A technician filled each of four machines with 2.0 L of coolant and ran the machines for one day. The table shows the coolant left in each machine.

| Machine | Coolant left (mL) |
|---|---|
| 1 | 1,820 |
| 2 | 1,650 |
| 3 | 1,410 |
| 4 | 1,200 |

Based on the passage and the table, how much coolant did Machine 2 use up?`,
        options: [r`1,650 mL`, r`3,650 mL`, r`350 mL`, r`1,648 mL`],
        correctAnswer: 2,
        explanation: r`Convert the starting volume first: 2.0 L is 2,000 mL, and 2,000 − 1,650 = 350 mL was used up. The value 1,650 mL is the coolant left, which is what the table counts. The value 3,650 mL adds instead of subtracting, and 1,648 mL subtracts 2 without converting liters to milliliters.`,
      },
      {
        question: r`A biologist started each of four ant colonies with 120 ants. The table shows the number of ants in each colony after one month.

| Colony | Ants after one month |
|---|---|
| 1 | 95 |
| 2 | 78 |
| 3 | 102 |
| 4 | 42 |

Based on the passage and the table, which colony lost 42 ants?`,
        options: [r`Colony 4`, r`Colony 2`, r`Colony 3`, r`Colony 1`],
        correctAnswer: 1,
        explanation: r`A loss of 42 ants from a start of 120 leaves 120 − 42 = 78 ants, which is Colony 2. Colony 4 has 42 ants left, which mistakes the number remaining for the number lost; it lost 78. Colonies 1 and 3 lost 25 and 18 ants.`,
      },
      {
        question: r`A student put 200 g of food into each of three jars of mealworms. The table shows the food remaining on Day 3 and on Day 6.

| Jar | Food remaining on Day 3 (g) | Food remaining on Day 6 (g) |
|---|---|---|
| A | 170 | 130 |
| B | 150 | 88 |
| C | 182 | 160 |

Based on the passage and the table, how much food had the mealworms in Jar B eaten by Day 6?`,
        options: [r`112 g`, r`50 g`, r`62 g`, r`88 g`],
        correctAnswer: 0,
        explanation: r`By Day 6, Jar B had 88 g left of the 200 g it started with, so 200 − 88 = 112 g had been eaten. The value 88 g is the food remaining, which is what the table counts. The value 62 g counts only Days 3 to 6, and 50 g is what was eaten by Day 3.`,
      },
    ],
  },
  [r`A question says 'Based on the passage and Table 1' and asks about 'the grasses,' but the table's rows are only Species 1, 2 and 3. What does the wording promise, and what do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Planets W and X are rocky planets, and Planets Y and Z are gas giants. Figure 1 is a bar graph of the mean density of each planet. From left to right, the bars are Z: 0.7 g/cm³, W: 5.5 g/cm³, Y: 1.3 g/cm³, X: 3.9 g/cm³.

Based on the passage and Figure 1, the mean density of the less dense rocky planet is:`,
        options: [r`3.9 g/cm³`, r`0.7 g/cm³`, r`5.5 g/cm³`, r`1.3 g/cm³`],
        correctAnswer: 0,
        explanation: r`The figure never says which planets are rocky; the text does: W and X. Of those two, X is less dense, at 3.9 g/cm³. The value 0.7 g/cm³ is the least dense planet overall, but Z is a gas giant. The value 5.5 g/cm³ is the denser rocky planet, and 1.3 g/cm³ belongs to Y, a gas giant.`,
      },
      {
        question: r`Table 1 lists each bird in a study by ID number, with its hatch year and its wing length. A question asks: "Based on the passage and Table 1, how many of the female birds that hatched in 2022 were banded?" What must come from the passage rather than from Table 1?`,
        options: [
          r`The hatch year of each bird in the table`,
          r`The wing length of each bird in the table`,
          r`Which birds are female and which were banded`,
          r`The number of birds listed in the table`,
        ],
        correctAnswer: 2,
        explanation: r`"Female" and "banded" appear nowhere in Table 1, so the passage must supply which birds fit those words. The hatch year, the wing length and the number of birds are all in the table itself. "Based on the passage and Table 1" promises that the table alone is not enough.`,
      },
    ],
  },
}
