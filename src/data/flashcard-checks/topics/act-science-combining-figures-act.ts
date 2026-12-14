import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-combining-figures-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Table 1 gives the salinity of the water at four sites. Table 2 gives the percent of brine shrimp eggs that hatch at different salinities. How do you find the hatching rate at Site 3?`]: {
    question: r`Table 1 gives the mass of salt dissolved in each of four solutions. Table 2 gives the electrical conductivity of salt solutions of different strengths.

Table 1

| Solution | Salt dissolved (g/L) |
|---|---|
| A | 5 |
| B | 10 |
| C | 20 |
| D | 40 |

Table 2

| Salt dissolved (g/L) | Conductivity (mS/cm) |
|---|---|
| 40 | 58 |
| 20 | 32 |
| 10 | 17 |
| 5 | 9 |

Based on Tables 1 and 2, the conductivity of Solution C is:`,
    options: [r`9 mS/cm`, r`17 mS/cm`, r`32 mS/cm`, r`58 mS/cm`],
    correctAnswer: 2,
    explanation: r`The bridge is the mass of salt dissolved. Table 1 gives Solution C 20 g/L, and Table 2 gives 32 mS/cm at 20 g/L. The value 17 mS/cm matches by position: C is the third row of Table 1, but the third row of Table 2 is 10 g/L. The values 58 and 9 mS/cm belong to Solutions D and A.`,
  },
  [r`Going from Table 1 (month to water temperature) to Table 2 (water temperature to dissolved oxygen), you read 18°C for June. One answer choice is 18. Why is it there?`]: {
    question: r`Table 1 gives the air temperature in a greenhouse at four times of day. Table 2 gives the rate at which a leaf loses water at different air temperatures.

Table 1

| Time | Air temperature (°C) |
|---|---|
| 8 a.m. | 16 |
| 11 a.m. | 22 |
| 2 p.m. | 28 |
| 5 p.m. | 24 |

Table 2

| Air temperature (°C) | Water loss (mg per hour) |
|---|---|
| 16 | 12 |
| 22 | 20 |
| 24 | 24 |
| 28 | 34 |

Based on Tables 1 and 2, at 2 p.m. a leaf lost water at a rate of about:`,
    options: [r`34 mg per hour`, r`28 mg per hour`, r`24 mg per hour`, r`20 mg per hour`],
    correctAnswer: 0,
    explanation: r`Table 1 gives 28°C at 2 p.m., and Table 2 gives a water loss of 34 mg per hour at 28°C. Answering 28 stops at the bridge value, which is a temperature, not a water loss. The value 24 matches by position, since 2 p.m. is the third row of Table 1 and the third row of Table 2 is 24°C; it is also the 5 p.m. rate. The value 20 belongs to 11 a.m.`,
  },
  [r`Table 1 lists altitudes from lowest to highest, so its pressures fall. Table 2 lists pressures from lowest to highest. Your altitude is in the third row of Table 1. Can you read the third row of Table 2?`]: {
    question: r`A pondweed was placed at different distances from a lamp. Table 1 gives the light intensity at each distance. Table 2 gives the number of oxygen bubbles the pondweed released per minute at different light intensities.

Table 1

| Distance from lamp (cm) | Light intensity (units) |
|---|---|
| 10 | 400 |
| 20 | 100 |
| 30 | 45 |
| 40 | 25 |

Table 2

| Light intensity (units) | Bubbles per minute |
|---|---|
| 25 | 6 |
| 45 | 11 |
| 100 | 23 |
| 400 | 40 |

Based on Tables 1 and 2, with the pondweed 20 cm from the lamp, the number of bubbles per minute would be:`,
    options: [r`6`, r`11`, r`40`, r`23`],
    correctAnswer: 3,
    explanation: r`Table 1 gives a light intensity of 100 units at 20 cm, and Table 2 gives 23 bubbles per minute at 100 units. The value 11 matches by position: 20 cm is the second row of Table 1, but the second row of Table 2 is 45 units, because the tables run in opposite orders. The values 40 and 6 belong to 10 cm and 40 cm.`,
  },
  [r`A question gives the result (water boiled at 97°C) and asks for the altitude. Table 1 links altitude to air pressure, and Table 2 links air pressure to boiling point. Where do you start?`]: {
    question: r`Table 1 gives the mean wind speed at a wind farm in four months. Table 2 gives the power output of one turbine at different wind speeds.

Table 1

| Month | Mean wind speed (m/s) |
|---|---|
| January | 9 |
| February | 8 |
| March | 11 |
| April | 6 |

Table 2

| Wind speed (m/s) | Power output (MW) |
|---|---|
| 6 | 0.4 |
| 8 | 0.9 |
| 9 | 1.2 |
| 11 | 1.8 |

In one of the months, the turbine's mean power output was 1.2 MW. Based on Tables 1 and 2, that month was:`,
    options: [r`March`, r`January`, r`April`, r`February`],
    correctAnswer: 1,
    explanation: r`Work backward from the table that holds the result. Table 2: an output of 1.2 MW means a wind speed of 9 m/s. Table 1: 9 m/s is January. March matches by position, since 1.2 MW is the third row of Table 2 and the third row of Table 1 is March. February gives 0.9 MW and April gives 0.4 MW.`,
  },
  [r`Figure 1's curve rises to a peak and then falls. A question gives a y-value on that curve and asks, through Table 1, for the matching condition. What should you expect?`]: {
    question: r`Table 1 gives the soil pH of five fields.

Table 1

| Field | Soil pH |
|---|---|
| 1 | 5.0 |
| 2 | 5.5 |
| 3 | 6.5 |
| 4 | 7.5 |
| 5 | 8.0 |

Figure 1 is a line graph with soil pH on the x-axis and bean yield (tons per hectare) on the y-axis. The curve passes through the points (5.0, 2), (5.5, 4), (6.0, 5), (6.5, 6), (7.0, 5), (7.5, 4) and (8.0, 2).

Based on Table 1 and Figure 1, which field or fields had a bean yield of 4 tons per hectare?`,
    options: [r`Field 2 only`, r`Field 4 only`, r`Fields 2 and 4`, r`Fields 1 and 5`],
    correctAnswer: 2,
    explanation: r`The curve rises to a peak at pH 6.5 and then falls, so it reaches 4 tons per hectare twice: at pH 5.5 and at pH 7.5. Table 1 matches those to Fields 2 and 4. Each "only" choice finds one of the two points and stops. Fields 1 and 5 are at pH 5.0 and 8.0, where the yield is 2 tons per hectare.`,
  },
  [r`Table 1 lists Samples W, X, Y, Z with their sand content. Figure 1's bars, left to right, are X, Z, W, Y. A question asks how drainage time changes as sand content increases. What do you do?`]: {
    question: r`Table 1 gives the distance of four ponds from a farm field.

Table 1

| Pond | Distance from field (m) |
|---|---|
| P | 300 |
| Q | 50 |
| R | 800 |
| S | 150 |

Figure 1 is a bar graph of the nitrate concentration in each pond. From left to right, the bars are R: 4 mg/L, P: 9 mg/L, S: 15 mg/L, Q: 22 mg/L.

Based on Table 1 and Figure 1, as the distance from the field increases, the nitrate concentration:`,
    options: [r`decreases only`, r`increases only`, r`increases, then decreases`, r`decreases, then increases`],
    correctAnswer: 0,
    explanation: r`Pair each bar with its pond by label and sort by distance: Q (50 m) 22, S (150 m) 15, P (300 m) 9, and R (800 m) 4 mg/L. The concentration falls at every step. "Increases only" reads the bars from left to right, which is the graph's order, not the order of distance. Neither mixed pattern appears once the pairs are sorted.`,
  },
  [r`Species 1's growth rises from Week 1 to Week 4. Species 2's growth rises from Week 1 to Week 3 and then falls. Over which weeks did both rise, and what is the trap?`]: {
    question: r`The table shows the number of finches and sparrows counted at a bird feeder each spring.

| Year | Finches | Sparrows |
|---|---|---|
| 2019 | 30 | 52 |
| 2020 | 38 | 47 |
| 2021 | 45 | 41 |
| 2022 | 41 | 36 |
| 2023 | 35 | 39 |

Between which two consecutive years did the counts of both species decrease?`,
    options: [r`2019 to 2020`, r`2020 to 2021`, r`2022 to 2023`, r`2021 to 2022`],
    correctAnswer: 3,
    explanation: r`Test each species over each interval. Finches fall only from 2021 to 2022 and from 2022 to 2023. Sparrows fall from 2019 through 2022 and then rise. Both fall only from 2021 to 2022. In 2019 to 2020 and 2020 to 2021 the sparrows fall but the finches rise, and in 2022 to 2023 the finches fall but the sparrows rise.`,
  },
  [r`Enzyme P's activity at 10, 20, 30, 40 and 50°C is 12, 25, 40, 34 and 10 units; Enzyme Q's is 5, 14, 27, 41 and 38. At which temperature do the two activities differ most?`]: {
    question: r`A student counted the bee visits per hour to two kinds of flowers at different times of day.

| Time | Clover (visits per hour) | Lavender (visits per hour) |
|---|---|---|
| 8 a.m. | 18 | 22 |
| 10 a.m. | 40 | 25 |
| Noon | 64 | 34 |
| 2 p.m. | 10 | 52 |
| 4 p.m. | 14 | 27 |

At which time was the difference between the two visit rates greatest?`,
    options: [r`Noon`, r`2 p.m.`, r`10 a.m.`, r`4 p.m.`],
    correctAnswer: 1,
    explanation: r`Subtract in every row: the gaps are 4, 15, 30, 42 and 13 visits per hour, so the greatest is at 2 p.m., where lavender is ahead. Noon holds the highest single value (64) and the largest gap with clover ahead, but a gap counts in either direction. The gaps at 10 a.m. (15) and 4 p.m. (13) are smaller still.`,
  },
  [r`From Week 2 to Week 4, Plant A grew from 20 cm to 30 cm and Plant B grew from 8 cm to 24 cm. Which plant was taller at Week 4, and which increased more?`]: {
    question: r`Two crystals were grown in separate jars, and each was weighed every 3 days.

| Day | Crystal A mass (g) | Crystal B mass (g) |
|---|---|---|
| 0 | 2.0 | 0.5 |
| 3 | 4.0 | 1.5 |
| 6 | 5.0 | 4.5 |
| 9 | 5.5 | 5.0 |

A student claims that Crystal B grew more slowly than Crystal A throughout, because Crystal A was heavier on every day. Is the claim supported by the table?`,
    options: [
      r`No; B gained more from Day 3 to Day 6.`,
      r`Yes; A was heavier on every listed day.`,
      r`No; B was heavier on Day 6 and Day 9.`,
      r`Yes; A gained more in every interval.`,
    ],
    correctAnswer: 0,
    explanation: r`Being heavier is not the same as growing faster. From Day 3 to Day 6, Crystal A gained 1.0 g and Crystal B gained 3.0 g, so B grew faster in that interval and the claim fails. A was indeed heavier on every day, but that compares values, not changes. B was never heavier, and A did not gain more from Day 3 to Day 6.`,
  },
  [r`A question asks for the solutions 'from highest to lowest freezing point,' and the table's first column is salt content. Before sorting, what two things do you fix, and what shortcut cuts the choices?`]: {
    question: r`The table gives the density and the melting point of four metals.

| Metal | Density (g/cm³) | Melting point (°C) |
|---|---|---|
| Lead | 11.3 | 327 |
| Aluminum | 2.7 | 660 |
| Copper | 9.0 | 1,085 |
| Tin | 7.3 | 232 |

Which of the following lists the metals from highest melting point to lowest?`,
    options: [
      r`Lead, copper, tin, aluminum`,
      r`Tin, lead, aluminum, copper`,
      r`Copper, aluminum, lead, tin`,
      r`Lead, aluminum, copper, tin`,
    ],
    correctAnswer: 2,
    explanation: r`The variable is melting point and the direction is highest first. The highest is copper at 1,085°C and the lowest is tin at 232°C, and only one list starts with copper and ends with tin: copper, aluminum, lead, tin. "Lead, copper, tin, aluminum" ranks by density, the first data column. "Tin, lead, aluminum, copper" is the right order reversed, and the last list is only the order of the rows.`,
  },
  [r`Four freezing points are −2.4, −1.8, −1.2 and −0.6°C. Which is the lowest, and what happens if you rank by the size of the digits?`]: {
    question: r`The table gives the mean January temperature of four cities.

| City | Mean January temperature (°C) |
|---|---|
| P | −14 |
| Q | −3 |
| R | −21 |
| S | −8 |

Which of the following lists the cities from coldest to warmest?`,
    options: [r`Q, S, P, R`, r`P, Q, R, S`, r`R, S, P, Q`, r`R, P, S, Q`],
    correctAnswer: 3,
    explanation: r`The coldest is the most negative temperature, R at −21°C, then P (−14), S (−8) and Q (−3). The list Q, S, P, R ranks by the size of the digits and is the right order reversed. The list P, Q, R, S is only the order of the labels, and R, S, P, Q gets the two ends right but swaps the middle cities.`,
  },
  [r`Samples are to be ranked by density (mass divided by volume). Table 1 gives each sample's mass and Table 2 gives its volume, with the samples in a different order. What do you do first?`]: {
    question: r`Speed equals distance divided by time. Table 1 gives the distance each of four toy cars traveled, and Table 2 gives the time each car took.

Table 1

| Car | Distance (m) |
|---|---|
| A | 12 |
| B | 20 |
| C | 15 |
| D | 16 |

Table 2

| Car | Time (s) |
|---|---|
| D | 2 |
| A | 4 |
| B | 10 |
| C | 3 |

Based on Tables 1 and 2, which of the following lists the cars from fastest to slowest?`,
    options: [r`B, D, C, A`, r`D, C, A, B`, r`A, D, B, C`, r`B, A, C, D`],
    correctAnswer: 1,
    explanation: r`Match by label, then divide: A is 12 ÷ 4 = 3, B is 20 ÷ 10 = 2, C is 15 ÷ 3 = 5, and D is 16 ÷ 2 = 8 m/s, so the order is D, C, A, B. The list B, D, C, A ranks by distance alone. The list A, D, B, C pairs the tables row by row instead of by label, and B, A, C, D is the correct order reversed.`,
  },
  [r`The passage says water is called hard when its calcium is 'above 120 mg/L.' One well has exactly 120 mg/L. Is its water hard, and what wording would change the answer?`]: {
    question: r`A nursery classes a plant as drought-tolerant if it needs no more than 200 mL of water per week to survive. The table gives the least water per week that each of five plants needed.

| Plant | Water needed (mL per week) |
|---|---|
| 1 | 150 |
| 2 | 200 |
| 3 | 260 |
| 4 | 90 |
| 5 | 210 |

Based on the passage and the table, how many of the five plants are drought-tolerant?`,
    options: [r`2`, r`4`, r`1`, r`3`],
    correctAnswer: 3,
    explanation: r`"No more than 200" includes 200, so Plants 1 (150), 2 (200) and 4 (90) qualify: 3 plants. Answering 2 leaves out Plant 2, reading the cutoff as "less than 200." Answering 4 also counts Plant 5, which needs 210 mL and is just over the cutoff. Answering 1 counts only the plant that needs the least water.`,
  },
  [r`'Of the wells with hard water, which had the lowest sodium?' Well 2 has the lowest sodium of all five wells, but its calcium is below the hardness cutoff. How do you work, and is Well 2 the answer?`]: {
    question: r`A nutrition guide calls a food low-fat when one serving has 3 g of fat or less. The table gives the fat and sugar in one serving of five snacks.

| Snack | Fat (g) | Sugar (g) |
|---|---|---|
| Crackers | 2 | 4 |
| Yogurt | 3 | 15 |
| Granola bar | 7 | 18 |
| Pretzels | 1 | 2 |
| Fruit bar | 4 | 12 |

Based on the passage and the table, which low-fat snack has the most sugar per serving?`,
    options: [r`Yogurt`, r`Granola bar`, r`Fruit bar`, r`Pretzels`],
    correctAnswer: 0,
    explanation: r`Apply the definition first: crackers (2 g), yogurt (3 g) and pretzels (1 g) are low-fat. Of those three, yogurt has the most sugar, 15 g. The granola bar has the most sugar overall, but with 7 g of fat it is not low-fat, and the fruit bar (4 g) is just over the cutoff. Pretzels have the least fat, which tests the wrong column.`,
  },
  [r`Each dish started with 40 seeds. At 25°C, 34 seeds of grass 1 and 28 seeds of grass 2 germinated. How many grass seeds at 25°C had not germinated?`]: {
    question: r`A student placed 30 g of crushed chalk in each of four beakers of vinegar of different strengths. After 10 minutes, the student filtered out and weighed the chalk that had not dissolved.

| Vinegar strength (%) | Chalk remaining (g) |
|---|---|
| 2 | 24 |
| 4 | 19 |
| 6 | 13 |
| 8 | 8 |

Based on the passage and the table, what mass of chalk dissolved in the 6% vinegar?`,
    options: [r`13 g`, r`11 g`, r`17 g`, r`22 g`],
    correctAnswer: 2,
    explanation: r`The table gives the chalk that remained, and the text gives the starting mass of 30 g. In the 6% vinegar, 30 − 13 = 17 g dissolved. Answering 13 g reports the chalk remaining, which is what the table counts. The values 11 g and 22 g are the masses that dissolved in the 4% and 8% vinegar.`,
  },
  [r`A question says 'Based on the passage and Table 1' and asks about 'the grasses,' but the table's rows are only Species 1, 2 and 3. What does the wording promise, and what do you do?`]: {
    question: r`A student tested four light bulbs. Bulbs 1 and 3 were LED bulbs, and Bulbs 2 and 4 were incandescent bulbs.

| Bulb | Power used (W) | Light output (lumens) |
|---|---|---|
| 1 | 9 | 800 |
| 2 | 60 | 840 |
| 3 | 14 | 1,100 |
| 4 | 40 | 450 |

Based on the passage and the table, the incandescent bulb with the greater light output used how much power?`,
    options: [r`9 W`, r`60 W`, r`14 W`, r`40 W`],
    correctAnswer: 1,
    explanation: r`The table never says which bulbs are incandescent; the text does: Bulbs 2 and 4. Of those, Bulb 2 has the greater output (840 lumens) and used 60 W. The value 14 W belongs to Bulb 3, the brightest bulb overall, but it is an LED. The value 40 W is the dimmer incandescent bulb, and 9 W is an LED.`,
  },
}
