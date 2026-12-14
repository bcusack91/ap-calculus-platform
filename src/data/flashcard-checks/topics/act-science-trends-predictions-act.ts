import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-trends-predictions-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A table gives y-values 50, 38, 29, 23 as x goes 1, 2, 3, 4. How do you decide whether the trend is direct or inverse?`]: {
    question: r`The amount of oxygen dissolved in samples of pond water was measured at five water temperatures.

| Water temperature (°C) | 5 | 10 | 15 | 20 | 25 |
|---|---|---|---|---|---|
| Dissolved oxygen (mg/L) | 12.8 | 11.3 | 10.1 | 9.1 | 8.3 |

Which statement describes the relationship shown in the table?`,
    options: [
      r`Direct: oxygen rises as temperature rises`,
      r`Inverse: oxygen falls as temperature rises`,
      r`Direct at first, then inverse when warm`,
      r`None: oxygen is the same at all temperatures`,
    ],
    correctAnswer: 1,
    explanation: r`Reading the temperatures from smallest to largest, every step in oxygen is down (12.8, 11.3, 10.1, 9.1, 8.3), so the relationship is inverse. A direct relationship would need every arrow up. No step turns upward, so "direct at first" fails, and a drop of 4.5 mg/L is not "the same at all temperatures."`,
  },
  [r`A table lists depth as 20, 15, 10, 5 m and light as 40, 90, 210, 480 lux. What trap does the column order set?`]: {
    question: r`A student counted tree species in plots along a mountain trail, starting at the summit and walking down.

| Elevation (m) | 3,000 | 2,000 | 1,000 | 0 |
|---|---|---|---|---|
| Tree species found | 4 | 11 | 19 | 26 |

Reading the table from left to right, the student wrote: "As elevation increases, the number of tree species increases." Which evaluation of this statement is correct?`,
    options: [
      r`Wrong: species decrease as elevation increases`,
      r`Right: species increase as elevation increases`,
      r`Wrong: species do not change with elevation`,
      r`Wrong: species rise, then fall with elevation`,
    ],
    correctAnswer: 0,
    explanation: r`The elevations are listed from largest to smallest. Read from 0 m up to 3,000 m, the counts are 26, 19, 11 and 4, so species decrease as elevation increases. Agreeing with the student repeats the left-to-right reading. The counts change a lot and never turn around, so "do not change" and "rise, then fall" are both wrong.`,
  },
  [r`Every choice says y increases. How do you choose between 'at a constant rate', 'then levels off' and 'faster and faster'?`]: {
    question: r`The thickness of the ice on a pond was measured each morning during a cold spell.

| Day | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Ice thickness (cm) | 2.0 | 3.5 | 5.0 | 6.5 | 8.0 |

Which statement best describes how the ice thickness changed over the five days?`,
    options: [
      r`It increased at a constant rate`,
      r`It increased, then leveled off`,
      r`It increased faster and faster`,
      r`It increased, then decreased`,
    ],
    correctAnswer: 0,
    explanation: r`The differences are 1.5, 1.5, 1.5 and 1.5 cm. Equal differences mean the ice thickened at a constant rate. Leveling off needs differences that shrink toward 0, and faster and faster needs differences that grow. No value falls, so "then decreased" is out.`,
  },
  [r`Plant height is 12, 20, 31, 34, 18 cm at fertilizer 0, 2, 4, 6, 8 g/L. What is the trend, and where is the peak?`]: {
    question: r`A solar panel was tested at noon at six tilt angles.

| Tilt angle (°) | 0 | 15 | 30 | 45 | 60 | 75 |
|---|---|---|---|---|---|---|
| Power output (W) | 140 | 175 | 196 | 205 | 190 | 150 |

Which statement best describes the data?`,
    options: [
      r`Output rises at every step from 0° to 75°`,
      r`Output rises to a peak at 15°, then falls`,
      r`Output rises to a peak at 45°, then falls`,
      r`Output falls to a low at 45°, then rises`,
    ],
    correctAnswer: 2,
    explanation: r`The steps are +35, +21, +9, then −15 and −40, so output rises and then falls, and the peak is the largest value, 205 W at 45°. A peak at 15° picks the biggest jump (0° to 15°) instead of the biggest value. "Rises at every step" ignores the last two steps, and a low at 45° turns the shape upside down.`,
  },
  [r`As concentration goes 1, 2, 4, 8, 16 g/L, reaction time reads 31, 29, 32, 30, 31 s. What does that say about the relationship?`]: {
    question: r`Copper samples of different sizes were measured and weighed, and the density of each sample was calculated.

| Sample volume (cm³) | 2 | 5 | 10 | 20 | 40 |
|---|---|---|---|---|---|
| Density (g/cm³) | 8.9 | 9.0 | 8.9 | 8.8 | 9.0 |

Which statement is best supported by the table?`,
    options: [
      r`Density rises as the sample volume rises`,
      r`Density falls as the sample volume rises`,
      r`Density rises, then falls as volume rises`,
      r`Density does not depend on sample volume`,
    ],
    correctAnswer: 3,
    explanation: r`The volume changes twentyfold, but the density only wobbles between 8.8 and 9.0 g/cm³ with no direction, so density does not depend on sample volume. Rising, falling, or rising then falling would each need a steady pattern in the steps, and these steps go up and down by a tenth at random.`,
  },
  [r`A table varies string length in some trials and bob mass in others. Which trials show the effect of mass on swing time?`]: {
    question: r`Pondweed was placed in water under different conditions, and the oxygen bubbles it released were counted.

| Trial | Light intensity (lux) | CO₂ level (ppm) | Oxygen bubbles per minute |
|---|---|---|---|
| 1 | 500 | 400 | 12 |
| 2 | 1,000 | 400 | 21 |
| 3 | 1,500 | 400 | 29 |
| 4 | 1,500 | 800 | 38 |
| 5 | 1,500 | 1,200 | 45 |

Which trials should be compared to find how the CO₂ level affects the bubble rate?`,
    options: [r`Trials 1 and 5`, r`Trials 3, 4 and 5`, r`Trials 1, 2 and 3`, r`Trials 2 and 4`],
    correctAnswer: 1,
    explanation: r`In Trials 3, 4 and 5 the light stays at 1,500 lux while the CO₂ level changes, so only CO₂ can cause the change in bubbles. Trials 1, 2 and 3 hold CO₂ fixed and show the effect of light instead. Trials 1 and 5, and Trials 2 and 4, differ in both light and CO₂, so they cannot separate the two effects.`,
  },
  [r`Salt dissolved is 30 g at 40°C and 54 g at 80°C. How do you interpolate the mass at 60°C?`]: {
    question: r`A volunteer's blood glucose was measured at four times after a meal.

| Time after the meal (min) | 0 | 30 | 60 | 120 |
|---|---|---|---|---|
| Blood glucose (mg/dL) | 90 | 150 | 130 | 100 |

Assuming the glucose level changes linearly between measurements, the level at 90 min is closest to which of the following?`,
    options: [r`140 mg/dL`, r`130 mg/dL`, r`115 mg/dL`, r`100 mg/dL`],
    correctAnswer: 2,
    explanation: r`The true neighbors of 90 min are 60 min and 120 min, because the times are unevenly spaced. 90 is halfway between them, so the level is halfway from 130 to 100: 115 mg/dL. 130 and 100 copy a neighbor, and 140 is halfway between the readings at 30 and 60 min, which are not the neighbors of 90 min.`,
  },
  [r`Salt dissolved is 22 g at 20°C and 30 g at 40°C. At about what temperature would 26 g dissolve, and what is the trap?`]: {
    question: r`Different masses were hung from a rubber band, and its length was measured.

| Mass hung (g) | 0 | 50 | 100 | 150 |
|---|---|---|---|---|
| Length of rubber band (cm) | 10 | 13 | 17 | 22 |

Based on the table, about what mass would stretch the rubber band to a length of 15 cm?`,
    options: [r`15 g`, r`50 g`, r`75 g`, r`100 g`],
    correctAnswer: 2,
    explanation: r`15 cm lies halfway between 13 cm (50 g) and 17 cm (100 g), so the mass is halfway between 50 g and 100 g: 75 g. 15 g repeats the length as if it were a mass, which answers in the wrong variable. 50 g and 100 g copy a neighbor instead of going between them.`,
  },
  [r`A candle is 24, 21, 18, 15 cm tall at 0, 10, 20, 30 min. How do you extrapolate its height at 50 min?`]: {
    question: r`The length of a mountain glacier was measured every 5 years.

| Year | 2000 | 2005 | 2010 | 2015 |
|---|---|---|---|---|
| Glacier length (km) | 8.0 | 7.7 | 7.4 | 7.1 |

If the trend continues, the length of the glacier in 2030 will be closest to which of the following?`,
    options: [r`6.8 km`, r`6.5 km`, r`5.9 km`, r`6.2 km`],
    correctAnswer: 3,
    explanation: r`The glacier shrinks 0.3 km every 5 years. From 2015 to 2030 is three more steps, so $7.1 - 0.3 - 0.3 - 0.3 = 6.2$ km. 6.8 km stops after one step (2020) and 6.5 km after two (2025). 5.9 km takes four steps, as if counting from 2010.`,
  },
  [r`Bacteria counts are 5, 10, 20, 40 thousand at hours 0, 1, 2, 3. What is the count at hour 5, and what is the trap?`]: {
    question: r`Algae cells in a flask of pond water were counted every hour.

| Hour | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Algae cells (thousands per mL) | 3 | 9 | 27 | 81 |

If the pattern continues, the number of algae cells at hour 5 will be closest to which of the following?`,
    options: [r`189 thousand per mL`, r`243 thousand per mL`, r`729 thousand per mL`, r`2,187 thousand per mL`],
    correctAnswer: 2,
    explanation: r`Each count is 3 times the one before, so keep multiplying: 243 at hour 4 and 729 at hour 5. 189 adds the last gain of 54 twice, which treats a constant ratio as a constant difference. 243 stops one hour short, and 2,187 goes one hour too far.`,
  },
  [r`The gains in a table are shrinking (40, 20, 10), or the quantity is a percent, a mass or a cooling temperature. What limits your extrapolation?`]: {
    question: r`A sugar cube was stirred in a glass of water, and the mass of the cube left undissolved was measured each minute.

| Time (min) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Mass of cube left (g) | 8.0 | 6.0 | 4.0 | 2.0 |

If the trend continues, the mass of the cube left at 5 min will be:`,
    options: [r`0.0 g`, r`−2.0 g`, r`1.0 g`, r`2.0 g`],
    correctAnswer: 0,
    explanation: r`The mass drops 2.0 g each minute, so it reaches 0 at 4 min, and a mass cannot go below 0, so it is still 0.0 g at 5 min. −2.0 g keeps subtracting past the physical limit. 1.0 g treats the pattern as halving, and 2.0 g assumes the cube stopped dissolving.`,
  },
  [r`The x-values in a table are unevenly spaced (0, 5, 15, 30 or 1, 2, 4, 8). What must you do before extending or judging the trend?`]: {
    question: r`Zinc was placed in acid, and the total volume of hydrogen gas collected was recorded.

| Time (min) | 0 | 2 | 6 | 12 |
|---|---|---|---|---|
| Gas collected (mL) | 0 | 8 | 24 | 48 |

If the trend continues, the volume collected at 15 min will be closest to which of the following?`,
    options: [r`56 mL`, r`60 mL`, r`64 mL`, r`72 mL`],
    correctAnswer: 1,
    explanation: r`Per minute the gains are $8 \div 2$, $16 \div 4$ and $24 \div 6$, all 4 mL per minute. Three more minutes add 12 mL, giving 60 mL. 72 mL adds the last column's gain of 24 mL, as if the columns were equal steps, and 64 mL and 56 mL add the middle and first column gains.`,
  },
  [r`A tank drains 3 L/min and holds 30 L at minute 10. When is it empty, and what is the trap?`]: {
    question: r`The fuel left in a generator's tank was checked every 2 hours while it ran.

| Time (h) | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| Fuel left (L) | 44 | 36 | 28 | 20 |

If fuel use continues at the same rate, at what time will the tank be empty?`,
    options: [r`5 h`, r`8.5 h`, r`26 h`, r`11 h`],
    correctAnswer: 3,
    explanation: r`The tank loses 8 L every 2 h, which is 4 L per hour, so the last 20 L lasts 5 more hours: $6 + 5 = 11$ h. 5 h reports only the extra time. 8.5 h treats the 8 L drop per 2-hour step as a drop per hour, and 26 h adds 20 to 6 as if 1 L were used each hour.`,
  },
  [r`'If a seventh trial had been run with...' The table has trials on two floors at several ramp heights. Which rows do you use?`]: {
    question: r`Drops of two liquids were released from different heights onto paper, and the diameter of each splash was measured.

| Trial | Liquid | Drop height (cm) | Splash diameter (cm) |
|---|---|---|---|
| 1 | water | 20 | 4 |
| 2 | water | 40 | 7 |
| 3 | water | 60 | 10 |
| 4 | cooking oil | 20 | 2 |
| 5 | cooking oil | 40 | 3 |
| 6 | cooking oil | 60 | 5 |

A drop of cooking oil is released from a height of 50 cm. Its splash diameter would most likely be:`,
    options: [r`between 2 cm and 3 cm`, r`between 3 cm and 5 cm`, r`between 7 cm and 10 cm`, r`greater than 10 cm`],
    correctAnswer: 1,
    explanation: r`The new drop is cooking oil, so use only Trials 4 to 6. 50 cm lies between 40 cm (3 cm) and 60 cm (5 cm), so the splash is between 3 cm and 5 cm. "Between 7 cm and 10 cm" uses the right heights from the water rows. "Between 2 cm and 3 cm" places 50 cm between 20 and 40 cm, and "greater than 10 cm" treats 50 cm as beyond the tested heights.`,
  },
  [r`A new trial changes two conditions at once, beyond anything tested. How do you predict its result?`]: {
    question: r`Bath-salt tablets were dropped into water, and the time each took to dissolve was measured.

| Trial | Water temperature (°C) | Stirring speed (rpm) | Dissolving time (s) |
|---|---|---|---|
| 1 | 20 | 0 | 120 |
| 2 | 40 | 0 | 80 |
| 3 | 60 | 0 | 50 |
| 4 | 60 | 100 | 30 |
| 5 | 60 | 200 | 20 |

If a tablet were dissolved in water at 80°C stirred at 300 rpm, the dissolving time would most likely be:`,
    options: [r`shorter than 20 s`, r`between 20 s and 30 s`, r`between 30 s and 50 s`, r`longer than 120 s`],
    correctAnswer: 0,
    explanation: r`Start from the closest trial, Trial 5 (60°C, 200 rpm, 20 s), and change one thing at a time. Warmer water shortened the time, and faster stirring shortened it too, so both changes push the time below 20 s. The two middle ranges place the new trial among the tested ones although both of its conditions lie beyond them, and "longer than 120 s" reads the trends backward.`,
  },
  [r`A question gives a table and four graphs. What four checks pick the matching graph?`]: {
    question: r`A pot of soup was taken off the stove and left on a counter.

| Time (h) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Soup temperature (°C) | 90 | 60 | 45 | 38 | 35 |

Which graph, with time on the x-axis and temperature on the y-axis, best represents the data?`,
    options: [
      r`A straight line falling from 90°C to 35°C`,
      r`A curve falling slowly at first, then steeply`,
      r`A curve falling steeply, then flattening near 0°C`,
      r`A curve falling steeply, then flattening near 35°C`,
    ],
    correctAnswer: 3,
    explanation: r`Direction: the values fall. Shape: the drops are 30, 15, 7 and 3, which shrink, so the curve is steep at first and then flattens. One point: the last reading is 35°C, so it flattens near 35°C, not 0°C. A straight line would need equal drops, and falling slowly then steeply would need growing drops.`,
  },
}
