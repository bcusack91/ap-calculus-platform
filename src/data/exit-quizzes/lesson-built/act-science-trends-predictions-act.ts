/**
 * Exit-quiz pool for the ACT Science lesson Trends, Interpolation & Extrapolation
 * (describing trends; interpolation and extrapolation; predicting new trials and
 * matching a graph to a table), written from the 3-part lesson and tagged by
 * exam-yield tier (see ../lesson-built.ts). Every item carries its own data in the
 * stem, and no item reuses a table the lesson uses as a teaching example.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1: Describing Trends ─────────────────────────
  {
    question: `A student measured the boiling point of water at four altitudes.

| Altitude (m) | Boiling point (°C) |
|---|---|
| 0 | 100.0 |
| 1,000 | 96.7 |
| 2,000 | 93.4 |
| 3,000 | 90.0 |

According to the table, as altitude increases, the boiling point of water:`,
    options: [`decreases at a steady rate`, `increases steadily`, `increases, then decreases`, `stays about the same`],
    correctAnswer: 0,
    explanation: `Each 1,000 m step lowers the boiling point by about 3.3°C, so the boiling point decreases steadily. No value in the table rises, so neither a steady increase nor a rise-then-fall fits. A drop of 10°C across the table is far too large to call the values about the same.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The table shows the activity of an enzyme at five temperatures.

| Temperature (°C) | Activity (units) |
|---|---|
| 20 | 10 |
| 30 | 30 |
| 40 | 41 |
| 50 | 35 |
| 60 | 12 |

Which statement best describes the data?`,
    options: [
      `Activity peaks at 30°C and then levels off`,
      `Activity rises across the entire tested range`,
      `Activity peaks at 40°C and then falls`,
      `Activity peaks at 50°C and then falls sharply`,
    ],
    correctAnswer: 2,
    explanation: `The largest activity, 41 units, occurs at 40°C, and activity then drops to 35 and 12 units, so it peaks and falls. The biggest single gain comes from 20°C to 30°C, but the peak is where the value is largest, and activity keeps rising after 30°C. Activity falls after 40°C, so it does not rise across the whole range, and the 50°C value is below the 40°C value.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A light meter was placed at four distances from a lamp.

| Distance from lamp (cm) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Light intensity (lux) | 800 | 200 | 90 | 50 |

According to the table, as the distance from the lamp increases, the light intensity:`,
    options: [`increases only`, `decreases only`, `decreases, then increases`, `remains constant`],
    correctAnswer: 1,
    explanation: `Each intensity is smaller than the one before it (800, 200, 90, 50), so the intensity decreases only. "Increases only" reads the trend backward. No value rises at the end, so there is no low point followed by an increase, and a change from 800 to 50 lux is not constant.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Marbles of the same size but different masses were rolled down the same ramp.

| Marble mass (g) | 5 | 10 | 20 | 40 |
|---|---|---|---|---|
| Time to reach the bottom (s) | 1.8 | 1.8 | 1.8 | 1.8 |

According to the table, as the mass of the marble increases, the time to reach the bottom:`,
    options: [`increases only`, `decreases only`, `increases, then decreases`, `remains constant`],
    correctAnswer: 3,
    explanation: `The time is 1.8 s for every mass, so it remains constant: in this experiment the time does not depend on mass. "Increases only" describes the mass row, not the time row. "Decreases only" comes from expecting a heavier marble to be faster instead of reading the values.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A scatterplot shows leaf area (cm²) on the x-axis from 0 to 70 and water lost per hour (mg) on the y-axis from 0 to 35 for 12 leaves of one plant. The points form a narrow band running from about (10, 4) at the lower left to about (60, 31) at the upper right.

Which statement is best supported by the scatterplot?`,
    options: [
      `Leaves with larger areas tended to lose more water`,
      `Leaves with larger areas tended to lose less water`,
      `Water loss was about the same for all 12 leaves`,
      `Water loss rose and then fell as leaf area increased`,
    ],
    correctAnswer: 0,
    explanation: `The band runs from lower left to upper right, so water loss rises as leaf area rises: a direct trend. "Less water" would need a band running from upper left to lower right. Water loss ranges from about 4 to about 31 mg, which is not "about the same," and the band never turns downward.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A weather balloon recorded the air temperature at five altitudes.

| Altitude (km) | 12 | 9 | 6 | 3 | 0 |
|---|---|---|---|---|---|
| Air temperature (°C) | −56 | −43 | −24 | −4 | 15 |

According to the table, as altitude increases, the air temperature:`,
    options: [`decreases only`, `increases only`, `decreases, then increases`, `remains constant`],
    correctAnswer: 0,
    explanation: `The altitudes are listed from largest to smallest. Read from 0 km up to 12 km, the temperatures are 15, −4, −24, −43 and −56°C, so the temperature decreases only. "Increases only" comes from reading the table left to right, where altitude is falling. Every step goes the same way, so there is no reversal.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Acid was added to a piece of chalk, and the total volume of gas collected was recorded every 2 minutes.

| Time (min) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Total gas collected (mL) | 0 | 30 | 48 | 57 | 60 |

Which statement best describes how the total volume of gas changes as time increases?`,
    options: [
      `It increases by the same amount in each interval`,
      `It increases by a larger amount in each interval`,
      `It increases by a smaller amount in each interval`,
      `It increases at first and then decreases`,
    ],
    correctAnswer: 2,
    explanation: `The gains are 30, 18, 9 and 3 mL, and they shrink, so the volume increases by a smaller amount in each interval and is leveling off. Equal amounts would need four equal gains. The total never falls, so "then decreases" confuses a slowing increase with a decrease.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A car was driven at five steady speeds, and its fuel use was measured.

| Speed (km/h) | 30 | 50 | 70 | 90 | 110 |
|---|---|---|---|---|---|
| Fuel used (L per 100 km) | 9.1 | 6.8 | 5.9 | 6.6 | 8.4 |

Which statement best describes the data?`,
    options: [
      `Fuel use decreases as speed increases over the whole range`,
      `Fuel use increases as speed increases over the whole range`,
      `Fuel use is lowest at 50 km/h and higher on either side`,
      `Fuel use is lowest at 70 km/h and higher on either side`,
    ],
    correctAnswer: 3,
    explanation: `The values fall to 5.9 at 70 km/h and then rise to 6.6 and 8.4, so fuel use is lowest at 70 km/h. "Decreases over the whole range" stops reading after the third column. Choosing 50 km/h picks the end of the biggest drop (9.1 to 6.8) instead of the smallest value.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student measured the electrical resistance of five wires made of the same metal.

| Trial | Wire length (cm) | Wire diameter (mm) | Resistance (ohms) |
|---|---|---|---|
| 1 | 50 | 0.2 | 8.0 |
| 2 | 100 | 0.2 | 16.0 |
| 3 | 150 | 0.2 | 24.0 |
| 4 | 150 | 0.4 | 6.0 |
| 5 | 150 | 0.8 | 1.5 |

Based on the table, for wires of the same length, as the diameter increases, the resistance:`,
    options: [`increases only`, `decreases only`, `remains constant`, `increases, then decreases`],
    correctAnswer: 1,
    explanation: `Diameter changes in Trials 3, 4 and 5 while the length stays at 150 cm, and the resistance goes 24.0, 6.0, 1.5 ohms, so it decreases only. "Increases only" reads Trials 1 to 3, where the length changes and the diameter does not. "Increases, then decreases" reads the whole resistance column without checking which variable changed.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Seeds were planted in three soil conditions at five temperatures. The table shows the percent of seeds that germinated.

| Temperature (°C) | Dry soil | Moist soil | Wet soil |
|---|---|---|---|
| 10 | 5 | 20 | 34 |
| 15 | 9 | 41 | 52 |
| 20 | 12 | 66 | 61 |
| 25 | 14 | 78 | 47 |
| 30 | 15 | 83 | 22 |

Which statement is supported by the table?`,
    options: [
      `Germination rose with temperature in all three soil conditions`,
      `Germination was highest in wet soil at every temperature`,
      `Germination rose with temperature in dry and moist soil only`,
      `Germination was highest in moist soil at every temperature`,
    ],
    correctAnswer: 2,
    explanation: `The dry and moist columns rise at every step, but the wet column goes 34, 52, 61, 47, 22: it rises and then falls. So "all three" fails on the wet column. Wet soil was highest only at 10°C and 15°C, and moist soil was highest only from 20°C up, so neither "at every temperature" statement holds.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The water temperature of a lake was measured at five depths in summer and in winter.

| Depth (m) | Summer temperature (°C) | Winter temperature (°C) |
|---|---|---|
| 0 | 24 | 2 |
| 5 | 22 | 3 |
| 10 | 15 | 4 |
| 15 | 9 | 4 |
| 20 | 6 | 4 |

Based on the table, as depth increases, the difference between the summer temperature and the winter temperature:`,
    options: [`increases only`, `remains constant`, `decreases, then increases`, `decreases only`],
    correctAnswer: 3,
    explanation: `Subtract in each row: 22, 19, 11, 5 and 2°C. The difference gets smaller at every step, so it decreases only. "Increases only" describes the winter column alone for the first three depths. "Remains constant" looks only at the winter values below 10 m, and no step in the list of differences turns back upward.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The rate of photosynthesis of a water plant was measured at four temperatures and two carbon dioxide (CO₂) levels.

| Temperature (°C) | Rate at low CO₂ (units) | Rate at high CO₂ (units) |
|---|---|---|
| 10 | 8 | 10 |
| 20 | 15 | 22 |
| 30 | 12 | 35 |
| 40 | 6 | 28 |

Compared with the plant at low CO₂, the plant at high CO₂ reached its greatest rate at:`,
    options: [
      `a higher temperature, and that rate was higher`,
      `a higher temperature, and that rate was lower`,
      `a lower temperature, and that rate was higher`,
      `a lower temperature, and that rate was lower`,
    ],
    correctAnswer: 0,
    explanation: `The low CO₂ column peaks at 15 units at 20°C. The high CO₂ column peaks at 35 units at 30°C. So the peak moved to a higher temperature and a higher rate. The "lower temperature" choices swap the two columns, and "that rate was lower" compares 15 with 35 the wrong way round.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Algae were grown in water with different concentrations of a nutrient.

| Nutrient concentration (mg/L) | 80 | 40 | 20 | 10 | 5 |
|---|---|---|---|---|---|
| Growth rate (doublings per day) | 0.92 | 0.90 | 0.80 | 0.55 | 0.30 |

According to the table, as the nutrient concentration increases, the growth rate:`,
    options: [
      `increases slowly at first, then quickly`,
      `increases quickly at first, then levels off`,
      `decreases quickly at first, then levels off`,
      `decreases slowly at first, then quickly`,
    ],
    correctAnswer: 1,
    explanation: `Read from the smallest concentration: at 5, 10, 20, 40 and 80 mg/L the rate is 0.30, 0.55, 0.80, 0.90 and 0.92. The gains are 0.25, 0.25, 0.10 and 0.02, even though each step in concentration is bigger than the last, so the rate climbs quickly and then levels off. "Decreases slowly at first, then quickly" reads the table left to right, where concentration is falling.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────── Part 2: Interpolation and Extrapolation ─────────────────────
  {
    question: `A student hung masses from a spring and measured how far it stretched.

| Mass (g) | Stretch (cm) |
|---|---|
| 100 | 4.0 |
| 200 | 8.0 |
| 300 | 12.0 |
| 400 | 16.0 |

Based on the table, the stretch for a 250 g mass would be closest to:`,
    options: [`8.0 cm`, `10.0 cm`, `12.0 cm`, `25.0 cm`],
    correctAnswer: 1,
    explanation: `250 g lies halfway between 200 g and 300 g, so linear interpolation puts the stretch halfway between 8.0 and 12.0 cm, at 10.0 cm. Choosing 8.0 or 12.0 cm copies a neighboring row instead of estimating between them. The value 25.0 cm treats the mass number as if it were the stretch.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The sound level from a speaker was measured at four distances.

| Distance (m) | 1 | 2 | 6 | 10 |
|---|---|---|---|---|
| Sound level (dB) | 90 | 84 | 74 | 70 |

Assuming the sound level changes linearly between measured distances, the sound level at 4 m was most likely:`,
    options: [`84 dB`, `74 dB`, `72 dB`, `79 dB`],
    correctAnswer: 3,
    explanation: `The distances are unevenly spaced, so the neighbors of 4 m are 2 m and 6 m; 4 m is halfway between them, giving (84 + 74) / 2 = 79 dB. The values 84 dB and 74 dB copy a neighboring column. The value 72 dB averages the 6 m and 10 m readings, which are not the neighbors of 4 m.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The table shows the melting point of an alloy made with different percentages of tin.

| Tin (%) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| Melting point (°C) | 327 | 307 | 287 | 267 | 247 |

Based on the table, an alloy that melts at 277°C most likely contains about how much tin?`,
    options: [`25%`, `20%`, `30%`, `50%`],
    correctAnswer: 0,
    explanation: `277°C is halfway between 287°C (20% tin) and 267°C (30% tin), so the tin content is about halfway between, at 25%. Choosing 20% or 30% picks a neighboring column instead of estimating between them. The value 50% reads the 50-degree drop from 327°C as a percentage of tin.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Seeds were planted in a tray, and the total percent of them that had sprouted was recorded every 3 days.

| Day | 0 | 3 | 6 | 9 |
|---|---|---|---|---|
| Seeds sprouted (% of seeds planted) | 0 | 32 | 64 | 88 |

Which is the most reasonable estimate of the percent sprouted by Day 15?`,
    options: [
      `About 136%, from the latest 3-day gain`,
      `About 152%, from the early 3-day gain`,
      `Between 88% and 100%`,
      `About 70%, since the gains are shrinking`,
    ],
    correctAnswer: 2,
    explanation: `The percent sprouted is a running total, so it cannot fall below 88%, and no more than 100% of the seeds can sprout; with the gains already shrinking from 32 to 24, the value will lie between those limits. Continuing the latest or the early gain gives 136% or 152%, which extrapolates straight past the 100% ceiling. Shrinking gains mean slower sprouting, not fewer sprouted seeds, so a total cannot drop to 70%.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student shone a lamp through stacks of identical tinted plastic sheets and measured the light that passed through.

| Number of sheets | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Light passing through (lux) | 960 | 480 | 240 | 120 |

If the pattern continues, how much light would pass through 5 sheets?`,
    options: [`60 lux`, `15 lux`, `0 lux`, `30 lux`],
    correctAnswer: 3,
    explanation: `Each sheet halves the light, a constant ratio, so 4 sheets pass 60 lux and 5 sheets pass 30 lux. The value 60 lux stops one sheet short, and 15 lux goes one sheet too far. Subtracting the last drop of 120 lux for each sheet treats the pattern as a constant difference and reaches 0 lux, but the drops themselves halve each time.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A block of ice was left in a cool room, and its mass was measured once a day.

| Day | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Mass of ice (kg) | 50 | 44 | 38 | 32 |

If the trend in the table continues, the mass of the ice on Day 6 will be closest to which of the following?`,
    options: [`32 kg`, `26 kg`, `20 kg`, `14 kg`],
    correctAnswer: 2,
    explanation: `The ice loses 6 kg each day. From Day 4 to Day 6 is two more steps: 32 − 6 − 6 = 20 kg. 26 kg stops one day short, and 14 kg goes one day too far. 32 kg is the Day 4 value with no further melting.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The chirping rate of a group of crickets was counted at four air temperatures.

| Air temperature (°C) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Chirps per minute | 40 | 80 | 124 | 160 |

Based on the table, at an air temperature of 35°C the number of chirps per minute would most likely be:`,
    options: [`greater than 160`, `between 124 and 160`, `between 80 and 124`, `less than 80`],
    correctAnswer: 1,
    explanation: `35°C lies between 30°C and 40°C, so the chirping rate lies between their values, 124 and 160. "Between 80 and 124" places 35°C between 20°C and 30°C. "Greater than 160" would need a temperature above 40°C, the highest one measured.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A line graph shows depth below the surface (m) on the x-axis and rock temperature (°C) on the y-axis. The data form a straight line through the points (100, 18), (200, 21), (300, 24) and (400, 27).

If the line were extended, the rock temperature at a depth of 600 m would be closest to which of the following?`,
    options: [`24°C`, `27°C`, `30°C`, `33°C`],
    correctAnswer: 3,
    explanation: `The temperature rises 3°C for every 100 m. From 400 m to 600 m is two more steps: 27 + 3 + 3 = 33°C. 30°C stops at 500 m, one step short. 27°C copies the last plotted point, and 24°C steps the wrong way along the line.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Sugar was stirred into 100 mL of water, and the total mass that had dissolved was recorded each minute.

| Time (min) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Sugar dissolved (g) | 0 | 20 | 30 | 35 | 37.5 |

Based on the trend in the table, the mass of sugar dissolved at 5 min would most likely be:`,
    options: [`less than 37.5 g`, `between 37.5 g and 40 g`, `between 40 g and 45 g`, `greater than 45 g`],
    correctAnswer: 1,
    explanation: `The gains are 20, 10, 5 and 2.5 g, shrinking each minute, so the next gain is smaller than 2.5 g and the total lies between 37.5 g and 40 g. "Between 40 g and 45 g" repeats an earlier, larger gain of 5 g. "Greater than 45 g" continues the early pace of 10 g or more per minute, and a running total cannot fall below 37.5 g.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Volunteers were given different doses of caffeine, and their average heart rate was measured 30 minutes later.

| Caffeine dose (mg) | 0 | 40 | 80 | 120 |
|---|---|---|---|---|
| Average heart rate (beats per minute) | 72 | 80 | 96 | 100 |

Assuming the heart rate changes linearly between tested doses, the average heart rate for a dose of 50 mg would be closest to:`,
    options: [`84 beats per minute`, `88 beats per minute`, `90 beats per minute`, `96 beats per minute`],
    correctAnswer: 0,
    explanation: `50 mg is one quarter of the way from 40 mg to 80 mg, so the heart rate is one quarter of the way from 80 to 96: 80 + 4 = 84. 88 is the halfway value, which belongs to a dose of 60 mg. 90 is halfway between the 40 mg and 120 mg values, and 96 copies the 80 mg column.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The charge left in a phone battery was recorded while the phone played a video.

| Time (h) | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| Charge remaining (%) | 100 | 88 | 76 | 64 |

If the trend in the table continues, the charge remaining will reach 40% at a time of about:`,
    options: [`4 h`, `8 h`, `10 h`, `17 h`],
    correctAnswer: 2,
    explanation: `The charge falls 12% every 2 hours, or 6% per hour. From 64% down to 40% is 24%, which takes 4 more hours, so the time is 6 + 4 = 10 h. 4 h reports only the extra time. 8 h counts the two 12% steps as one hour each, and 17 h is roughly when the battery would be empty.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The volume of a sample of gas in a sealed syringe was measured at four temperatures.

| Temperature (°C) | 20 | 30 | 40 | 50 |
|---|---|---|---|---|
| Volume (mL) | 293 | 303 | 313 | 323 |

If the trend in the table also holds at lower temperatures, the volume of the gas at 0°C would be closest to which of the following?`,
    options: [`283 mL`, `273 mL`, `263 mL`, `253 mL`],
    correctAnswer: 1,
    explanation: `The volume changes by 10 mL for every 10°C. Going down from 20°C to 0°C is two steps: 293 − 10 − 10 = 273 mL. 283 mL stops at 10°C, one step short, and 263 mL goes one step too far. 253 mL takes off 10 mL for each of the four columns in the table instead of counting the steps to 0°C.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The mass of a radioactive substance remaining in a sample was measured every 8 days.

| Time (days) | 0 | 8 | 16 | 24 |
|---|---|---|---|---|
| Mass remaining (mg) | 80 | 40 | 20 | 10 |

If the pattern in the table continues, the mass remaining will first fall below 1 mg:`,
    options: [`between 24 and 32 days`, `between 32 and 40 days`, `between 40 and 48 days`, `between 48 and 56 days`],
    correctAnswer: 3,
    explanation: `The mass halves every 8 days: 5 mg at 32 days, 2.5 mg at 40 days, 1.25 mg at 48 days and about 0.6 mg at 56 days. It first drops below 1 mg between 48 and 56 days. "Between 24 and 32 days" subtracts the last drop of 10 mg again, treating a halving pattern as a constant difference. "Between 40 and 48 days" stops at 1.25 mg, which is still above 1 mg.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The growth rate of a bacterial culture was measured at five temperatures.

| Temperature (°C) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Growth rate (units) | 4 | 12 | 20 | 14 | 2 |

Based on the table, a growth rate of 16 units would most likely be found at which temperature or temperatures?`,
    options: [
      `About 25°C and about 37°C`,
      `About 15°C and about 45°C`,
      `About 25°C only`,
      `About 37°C only`,
    ],
    correctAnswer: 0,
    explanation: `The rate rises and then falls, so 16 units is passed twice. On the way up it is halfway between 12 (20°C) and 20 (30°C), at about 25°C. On the way down it lies between 20 (30°C) and 14 (40°C), two thirds of the way, at about 37°C. The "only" choices each miss one side of the peak, and 15°C and 45°C would both give about 8 units.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Soil temperature was measured at four depths on a summer afternoon.

| Depth (cm) | 0 | 5 | 15 | 30 |
|---|---|---|---|---|
| Soil temperature (°C) | 28 | 26 | 22 | 16 |

If the trend in the table continues, the soil temperature at a depth of 40 cm would be closest to which of the following?`,
    options: [`8°C`, `10°C`, `12°C`, `14°C`],
    correctAnswer: 2,
    explanation: `The depths are unevenly spaced, so find the change per centimeter: 2°C over 5 cm, 4°C over 10 cm and 6°C over 15 cm are all 0.4°C per cm. Ten more centimeters lowers the temperature by 4°C, to 12°C. 10°C repeats the last drop of 6°C as if 40 cm were one more table step, and 8°C continues the list 2, 4, 6 with a drop of 8.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────── Part 3: New Trials and Matching Graphs ─────────────────────
  {
    question: `A block was released at the top of a ramp set at four angles, and the time it took to slide to the bottom was measured.

| Trial | Ramp angle (°) | Sliding time (s) |
|---|---|---|
| 1 | 10 | 4.2 |
| 2 | 20 | 3.0 |
| 3 | 30 | 2.4 |
| 4 | 40 | 2.1 |

If a fifth trial had been run with a ramp angle of 25°, the sliding time would most likely have been:`,
    options: [`less than 2.1 s`, `between 2.1 s and 2.4 s`, `between 2.4 s and 3.0 s`, `between 3.0 s and 4.2 s`],
    correctAnswer: 2,
    explanation: `25° lies between 20° (3.0 s) and 30° (2.4 s), so the time lies between 2.4 s and 3.0 s. "Between 3.0 s and 4.2 s" places 25° between 10° and 20°, and "between 2.1 s and 2.4 s" places it between 30° and 40°. "Less than 2.1 s" would need an angle steeper than any tested.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A student connected a resistor to a power supply and measured the current at four voltages.

| Trial | Voltage (V) | Current (mA) |
|---|---|---|
| 1 | 2 | 10 |
| 2 | 4 | 20 |
| 3 | 6 | 30 |
| 4 | 8 | 40 |

If a fifth trial had been run at 10 V, the current would most likely have been:`,
    options: [`40 mA`, `50 mA`, `60 mA`, `80 mA`],
    correctAnswer: 1,
    explanation: `The current rises 10 mA for every 2 V, so one more step from 8 V to 10 V gives 40 + 10 = 50 mA. 40 mA repeats Trial 4 with no change. 60 mA adds two steps instead of one, and 80 mA doubles the Trial 4 current although the voltage did not double.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Identical wet cloths were hung in a chamber, and the time each took to dry was measured.

| Trial | Air temperature (°C) | Fan | Drying time (min) |
|---|---|---|---|
| 1 | 20 | off | 90 |
| 2 | 30 | off | 70 |
| 3 | 40 | off | 54 |
| 4 | 20 | on | 40 |
| 5 | 30 | on | 31 |
| 6 | 40 | on | 24 |

If a seventh trial had been run at 35°C with the fan on, the drying time would most likely have been:`,
    options: [`less than 24 min`, `between 24 min and 31 min`, `between 31 min and 40 min`, `between 54 min and 70 min`],
    correctAnswer: 1,
    explanation: `With the fan on, use Trials 4 to 6. 35°C lies between 30°C (31 min) and 40°C (24 min), so the time lies between 24 min and 31 min. "Between 54 min and 70 min" uses the right temperatures from the trials with the fan off. "Between 31 min and 40 min" places 35°C between 20°C and 30°C.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `Water was poured onto four soil samples, and the time for 100 mL to drain through each was measured.

| Sample | Average particle size (mm) | Draining time (s) |
|---|---|---|
| 1 | 0.002 | 480 |
| 2 | 0.02 | 150 |
| 3 | 0.2 | 40 |
| 4 | 1.0 | 12 |

If a fifth sample with an average particle size of 0.008 mm had been tested, its draining time would most likely have been:`,
    options: [`less than 12 s`, `between 12 s and 40 s`, `between 40 s and 150 s`, `between 150 s and 480 s`],
    correctAnswer: 3,
    explanation: `0.008 mm lies between 0.002 mm (480 s) and 0.02 mm (150 s), so the draining time lies between 150 s and 480 s. "Between 40 s and 150 s" misreads 0.008 as larger than 0.02, placing it between Samples 2 and 3. "Less than 12 s" reads the trend backward, as if smaller particles drained faster.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student plucked a stretched string and measured the frequency of the sound it made.

| Trial | String length (cm) | Tension (N) | Frequency (Hz) |
|---|---|---|---|
| 1 | 40 | 20 | 150 |
| 2 | 60 | 20 | 100 |
| 3 | 80 | 20 | 75 |
| 4 | 80 | 40 | 106 |
| 5 | 80 | 80 | 150 |

If a sixth trial had been run with a string length of 60 cm and a tension of 80 N, the frequency would most likely have been:`,
    options: [`less than 100 Hz`, `between 100 Hz and 150 Hz`, `exactly 150 Hz`, `greater than 150 Hz`],
    correctAnswer: 3,
    explanation: `Start from Trial 5 (80 cm, 80 N, 150 Hz), which matches the new tension. Trials 1 to 3 show that a shorter string gives a higher frequency, so shortening it to 60 cm raises the frequency above 150 Hz. "Exactly 150 Hz" copies Trial 5 without changing the length. "Less than 100 Hz" starts from Trial 2 and reads the tension trend backward; Trials 3 to 5 show that more tension raises the frequency.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Different volumes of an enzyme solution were added to the same amount of starch, and the rate of the reaction was measured.

| Trial | Enzyme solution (mL) | Reaction rate (units per minute) |
|---|---|---|
| 1 | 1 | 12 |
| 2 | 2 | 24 |
| 3 | 3 | 36 |
| 4 | 4 | 40 |
| 5 | 5 | 40 |

If a sixth trial had been run with 6 mL of enzyme solution, the reaction rate would most likely have been about:`,
    options: [`40 units per minute`, `44 units per minute`, `52 units per minute`, `72 units per minute`],
    correctAnswer: 0,
    explanation: `The rate rose by 12 per mL up to 3 mL, then by 4, then by 0. It has leveled off at 40, so a sixth trial would most likely also give about 40. 52 adds the early gain of 12 to the last value, and 72 extends the early pattern of 12 units per mL all the way to 6 mL. 44 adds a gain of 4, but the gain had already fallen to 0 by Trial 5.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Potato slices were weighed, soaked for an hour in salt solutions, and weighed again.

| Trial | Salt concentration (%) | Change in mass of slice (%) |
|---|---|---|
| 1 | 0 | +12 |
| 2 | 1 | +5 |
| 3 | 2 | −2 |
| 4 | 3 | −9 |

Based on the table, a slice would most likely show no change in mass if it were soaked in a solution with a salt concentration:`,
    options: [`between 0% and 1%`, `between 1% and 2%`, `between 2% and 3%`, `greater than 3%`],
    correctAnswer: 1,
    explanation: `No change means a value of 0, and the change in mass passes from +5 to −2 between Trials 2 and 3, so the concentration is between 1% and 2%. "Between 0% and 1%" answers with the concentration 0 instead of looking for a mass change of 0. "Between 2% and 3%" and "greater than 3%" are ranges where the slice is already losing mass.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A toy train moved along a straight track, and its distance from the start was recorded each second.

| Time (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Distance (m) | 0 | 3 | 6 | 9 | 12 |

Which graph, with time on the x-axis and distance on the y-axis, best represents the data?`,
    options: [
      `A straight line that rises from 0 m to 12 m`,
      `A straight line that falls from 12 m to 0 m`,
      `A curve that rises, then flattens near 12 m`,
      `A horizontal line at a distance of 3 m`,
    ],
    correctAnswer: 0,
    explanation: `The distance grows by 3 m every second, and equal differences make a straight line rising from 0 m to 12 m. The falling line has the direction backward. A flattening curve would need gains that shrink, and the horizontal line graphs the gain per second (3 m) instead of the distance.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Tomato plants were grown with four fertilizers, and the average mass of the tomatoes was measured.

| Fertilizer | A | B | C | D |
|---|---|---|---|---|
| Average tomato mass (g) | 140 | 95 | 180 | 120 |

A bar graph of the data has one bar for each fertilizer. Which description matches the correct graph?`,
    options: [
      `The bar for A is tallest and the bar for B is shortest`,
      `The bar for C is tallest and the bar for D is shortest`,
      `The bar for C is tallest and the bar for B is shortest`,
      `The bar for B is tallest and the bar for C is shortest`,
    ],
    correctAnswer: 2,
    explanation: `The largest value is 180 g (C) and the smallest is 95 g (B), so the bar for C is tallest and the bar for B is shortest. Naming D as shortest picks 120 g, the second-smallest value. Naming B as tallest and C as shortest has the two bars reversed.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Yeast cells in a flask were counted every hour.

| Time (h) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Cells (thousands) | 2 | 4 | 8 | 16 | 32 |

Which graph, with time on the x-axis and number of cells on the y-axis, best represents the data?`,
    options: [
      `A straight line that rises at a constant slope`,
      `A curve that rises steeply at first, then flattens`,
      `A curve that rises to a peak at 2 h, then falls`,
      `A curve that rises slowly at first, then steeply`,
    ],
    correctAnswer: 3,
    explanation: `The gains are 2, 4, 8 and 16 thousand, and they grow, so the curve starts shallow and gets steeper. A straight line would need equal gains, which is the mistake of seeing a regular pattern and calling it linear. A flattening curve would need shrinking gains, and no count falls, so there is no peak.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A student poured different volumes of water into a beaker on a balance and recorded the total mass of the beaker and water.

| Volume of water (mL) | 0 | 50 | 100 | 150 |
|---|---|---|---|---|
| Total mass (g) | 80 | 130 | 180 | 230 |

Which graph, with volume of water on the x-axis and total mass on the y-axis, best represents the data?`,
    options: [
      `A straight line that starts at 80 g and rises`,
      `A straight line that starts at 0 g and rises`,
      `A curve that starts at 80 g, rises, then flattens`,
      `A horizontal line at a total mass of 80 g`,
    ],
    correctAnswer: 0,
    explanation: `The mass rises 50 g for every 50 mL, so the graph is a straight line, and at 0 mL the mass is 80 g (the empty beaker), so the line starts at 80 g. The line from 0 g has the right shape but fails the one-point check. A flattening curve would need shrinking gains, and a horizontal line would mean the water adds no mass.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The populations of two insect species in a field were counted each month.

| Month | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Species X | 50 | 70 | 90 | 110 | 130 |
| Species Y | 120 | 110 | 100 | 90 | 80 |

Which graph, with month on the x-axis and population on the y-axis, best represents the data?`,
    options: [
      `Line X rises, line Y falls, and they cross between Months 3 and 4`,
      `Line X rises, line Y falls, and they cross between Months 2 and 3`,
      `Line X falls, line Y rises, and they cross between Months 3 and 4`,
      `Line X rises, line Y falls, and the two lines never cross`,
    ],
    correctAnswer: 0,
    explanation: `X goes up (50 to 130) and Y goes down (120 to 80). In Month 3, X is still below Y (90 against 100), and in Month 4, X is above Y (110 against 90), so the lines cross between Months 3 and 4. A crossing between Months 2 and 3 would need X to be above Y by Month 3. "Never cross" checks only the first month, where Y is on top.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A sample of gas was squeezed in a cylinder, and its volume was measured at four pressures.

| Pressure (atm) | 1 | 2 | 4 | 8 |
|---|---|---|---|---|
| Volume (L) | 24 | 12 | 6 | 3 |

Which graph, with pressure on the x-axis from 0 to 8 atm and volume on the y-axis, best represents the data?`,
    options: [
      `A straight line that falls from 24 L to 3 L`,
      `A curve that falls slowly at first, then steeply`,
      `A curve that falls steeply at first, then flattens`,
      `A curve that rises steeply at first, then flattens`,
    ],
    correctAnswer: 2,
    explanation: `The volume drops 12 L over the first 1 atm, then 6 L over the next 2 atm, then 3 L over the next 4 atm: 12, then 3, then less than 1 L per atm. The fall is steep at first and then flattens. A straight line would need the same drop per atm throughout, and the pressures are not evenly spaced. The rising curve has the direction backward.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `Engineers measured the drag force on flat plates pulled through water.

| Trial | Speed (m/s) | Plate area (m²) | Water temperature (°C) | Drag force (N) |
|---|---|---|---|---|
| 1 | 2 | 1 | 10 | 3.0 |
| 2 | 4 | 1 | 10 | 12.0 |
| 3 | 6 | 1 | 10 | 27.0 |
| 4 | 2 | 1 | 30 | 2.5 |
| 5 | 2 | 2 | 30 | 5.0 |

Based on the table, a plate with an area of 3 m² pulled at 4 m/s through water at 30°C would most likely have a drag force of about:`,
    options: [`10 N`, `15 N`, `30 N`, `36 N`],
    correctAnswer: 2,
    explanation: `Start from a trial at 30°C, since temperature also changes the force. Trial 4 gives 2.5 N. Trials 4 and 5 show that the force grows in step with the area, so 3 m² gives 7.5 N. Trials 1 and 2 show that doubling the speed makes the force 4 times as large, so it becomes 30 N. Starting from Trial 2 and missing the change in temperature gives 36 N. Letting doubled speed only double the force gives 15 N, and leaving out the area gives 10 N.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A cup of hot liquid was left in a large room that was kept at a constant temperature.

| Time (min) | 0 | 5 | 10 | 15 |
|---|---|---|---|---|
| Temperature of the liquid (°C) | 84 | 52 | 36 | 28 |

Based on the trend in the table, the temperature of the room was closest to:`,
    options: [`0°C`, `20°C`, `24°C`, `28°C`],
    correctAnswer: 1,
    explanation: `The drops are 32, 16 and 8°C, each half of the one before. The drops still to come are 4, 2, 1 and so on, which add up to about 8°C more, so the liquid levels off near 28 - 8 = 20°C, the temperature of the room. Check: the liquid was 64, 32, 16 and 8°C above 20. The value 24°C is only the next reading, at 20 min, and 28°C is the last one measured. Expecting the drops to go on to 0°C ignores that they are shrinking.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The total volume of gas given off by two reactions was recorded every 10 s.

| Time (s) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| Reaction 1, total gas (mL) | 0 | 30 | 50 | 60 | 60 |
| Reaction 2, total gas (mL) | 0 | 10 | 28 | 50 | 60 |

During which interval did the two reactions give off gas at the most nearly equal rates?`,
    options: [`0 s to 10 s`, `10 s to 20 s`, `20 s to 30 s`, `30 s to 40 s`],
    correctAnswer: 1,
    explanation: `The table lists totals, so a rate is the change from one column to the next. Reaction 1 gave 30, 20, 10 and 0 mL in the four intervals, and Reaction 2 gave 10, 18, 22 and 10 mL. The closest pair is 20 and 18 mL, from 10 s to 20 s. The totals become equal at 40 s, but during the last interval one reaction had stopped and the other had not. The totals are 22 mL apart at 20 s, which makes the right interval look like a poor match.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The heights of two vines were measured each week.

| Week | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Vine A (cm) | 10 | 18 | 24 | 28 |
| Vine B (cm) | 8 | 13 | 18 | 23 |

If the pattern in each row continues, in which weekly measurement will Vine B first be taller than Vine A?`,
    options: [`Week 5`, `Week 6`, `Week 10`, `Vine B will never be taller than Vine A`],
    correctAnswer: 1,
    explanation: `Look at the gains, not just the heights. Vine B gains 5 cm every week, but Vine A gains 8, 6 and 4 cm, so its next gains are 2 and 0. At Week 5 the heights are 30 and 28 cm, and at Week 6 they are 30 and 33 cm, so B is first taller at Week 6. Keeping Vine A at its latest gain of 4 cm puts the change at Week 10. Using its average gain, 6 cm, makes it seem that B can never catch up.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The table describes four fish of the same species swimming steadily.

| Body length (cm) | Speed (cm/s) | Tail beats per second |
|---|---|---|
| 10 | 60 | 10 |
| 20 | 96 | 8 |
| 30 | 126 | 7 |
| 40 | 144 | 6 |

As body length increases, the distance that a fish swims with each tail beat, measured in body lengths:`,
    options: [`increases`, `decreases`, `stays the same`, `increases, then decreases`],
    correctAnswer: 2,
    explanation: `Two steps are hidden here. Speed divided by tail beats gives the distance per beat: 6, 12, 18 and 24 cm. Dividing by each fish's own length gives 0.6 body length every time, so the quantity does not change. Stopping at centimeters gives an increase. The tail beats per second decrease, and so does speed measured in body lengths per second (6.0, 4.8, 4.2 and 3.6), but neither of those is the distance for one beat.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table gives the rate at which water evaporates from a tray (g/h) at two temperatures and three wind speeds.

| Temperature (°C) | Wind 2 m/s | Wind 4 m/s | Wind 6 m/s |
|---|---|---|---|
| 10 | 4 | 8 | 12 |
| 30 | 10 | 20 | 30 |

Assume that the rate changes evenly between the values in the table. At 20°C and a wind speed of 5 m/s, the rate would be closest to:`,
    options: [`10 g/h`, `14 g/h`, `17.5 g/h`, `21 g/h`],
    correctAnswer: 2,
    explanation: `Two estimates are needed, one for each variable. At 5 m/s, halfway between 4 and 6, the rate is 10 at 10°C and 25 at 30°C. At 20°C, halfway between those, it is (10 + 25) ÷ 2 = 17.5. Adjusting only the temperature gives 14 at 4 m/s or 21 at 6 m/s. Adjusting only the wind speed in the 10°C row gives 10.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Different masses of Solids A and B were mixed and heated until no more product formed.

| Trial | Solid A (g) | Solid B (g) | Product (g) |
|---|---|---|---|
| 1 | 2 | 10 | 3 |
| 2 | 4 | 10 | 6 |
| 3 | 6 | 10 | 9 |
| 4 | 8 | 10 | 9 |
| 5 | 8 | 20 | 12 |
| 6 | 12 | 20 | 18 |

If 16 g of Solid A were heated with 20 g of Solid B, the mass of product would most likely be:`,
    options: [`9 g`, `18 g`, `24 g`, `36 g`],
    correctAnswer: 1,
    explanation: `While there is enough B, each gram of A gives 1.5 g of product. With 10 g of B the product stops at 9 g (Trials 3 and 4), because the B runs out. Twice as much B should allow twice as much product, 18 g, which Trial 6 reaches with 12 g of A. Extra A beyond that has no B to react with. Using 1.5 × 16 = 24 ignores the limit, 9 g is the limit for 10 g of B, and 36 g adds the two starting masses.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A cart started from rest, and the total distance it had rolled was recorded each second.

| Time (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Total distance (m) | 0 | 2 | 8 | 18 | 32 |

Which graph, with time on the x-axis and the cart's SPEED on the y-axis, best represents the motion?`,
    options: [`A straight line that rises from zero`, `A curve that rises more and more steeply`, `A level line above zero`, `A curve that rises and then levels off`],
    correctAnswer: 0,
    explanation: `Speed is the distance covered in each second: 2, 6, 10 and 14 m. These grow by the same amount, 4, every second, so the speed climbs along a straight line. A curve that gets steeper is the graph of the total distance, which is what the table lists. A level line would need equal distances each second, and leveling off would need the gains to shrink.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `The table gives the mean rate at which water entered and left a reservoir in each of four months.

| Month | Water entering (million L/day) | Water leaving (million L/day) |
|---|---|---|
| March | 20 | 30 |
| April | 22 | 28 |
| May | 24 | 25 |
| June | 27 | 22 |

Which statement describes the amount of water in the reservoir over the four months?`,
    options: [`It fell from March through May and then rose in June.`, `It rose from March through May and then fell in June.`, `It rose during all four months.`, `It fell during all four months.`],
    correctAnswer: 0,
    explanation: `The amount falls whenever more water leaves than enters. The changes are −10, −6, −1 and +5 million liters per day, so the reservoir lost water in March, April and May and gained water only in June. More water entered and less water left with each month, which makes it look as if the amount kept rising, but until June that only made the loss slower.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The rate of a certain reaction is directly proportional to the concentration of Compound M. A student ran four trials and changed both the temperature and the concentration.

| Trial | Temperature (°C) | Concentration of M (mol/L) | Rate (units) |
|---|---|---|---|
| 1 | 10 | 1 | 2 |
| 2 | 20 | 2 | 4 |
| 3 | 30 | 4 | 8 |
| 4 | 40 | 8 | 12 |

If the concentration were held constant, raising the temperature from 10°C to 40°C would most likely cause the rate to:`,
    options: [`increase throughout`, `stay about the same, then decrease`, `increase, then stay about the same`, `stay about the same throughout`],
    correctAnswer: 1,
    explanation: `Because the rate is proportional to the concentration, divide it out: 2 ÷ 1, 4 ÷ 2, 8 ÷ 4 and 12 ÷ 8 give 2, 2, 2 and 1.5 units for each mol/L. From 10°C to 30°C the rising concentration explains the whole increase, so temperature made no difference there. At 40°C the rate should have been 16, but it was only 12, so the higher temperature lowered it. The rates in the table rise in every trial only because the concentration does.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Students measured the oxygen dissolved in seawater and river water at five places.

| Place | Salt (g/L) | Temperature (°C) | Dissolved oxygen (mg/L) |
|---|---|---|---|
| 1 | 5 | 25 | 8.0 |
| 2 | 5 | 15 | 9.8 |
| 3 | 20 | 15 | 8.9 |
| 4 | 20 | 5 | 11.3 |
| 5 | 35 | 5 | 10.2 |

Based on the table, at a constant temperature, how does the dissolved oxygen change as the amount of salt increases?`,
    options: [`It increases, then decreases.`, `It stays the same.`, `It decreases.`, `It increases.`],
    correctAnswer: 2,
    explanation: `Compare only places with the same temperature. At 15°C, going from 5 to 20 g/L of salt lowers the oxygen from 9.8 to 8.9. At 5°C, going from 20 to 35 g/L lowers it from 11.3 to 10.2. Both pairs show a decrease. Reading down the whole table, the saltier places seem to hold more oxygen, but that is because they are also colder, and cold water holds more.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A pH that is 1 unit lower means a concentration of hydrogen ions that is 10 times as great. The growth rate of a kind of bacteria was measured at four pH values.

| pH | 3 | 4 | 5 | 6 |
|---|---|---|---|---|
| Growth rate (units) | 40 | 30 | 20 | 10 |

Which statement describes how the growth rate changed as the concentration of hydrogen ions increased?`,
    options: [`It became 10 times as great each time the concentration became 10 times as great.`, `It fell by 10 units each time the concentration became 10 times as great.`, `It rose by 10 units each time the concentration became 10 times as great.`, `It rose by 10 units each time the concentration rose by the same amount.`],
    correctAnswer: 2,
    explanation: `A higher concentration means a lower pH, so read the table from right to left: the growth rate rises from 10 to 40 as the ions increase. Each step of 1 pH unit multiplies the concentration by 10 and adds 10 units of growth. The growth falls only as the pH rises. The steps in concentration are equal factors, not equal amounts, and the growth rate adds 10 rather than being multiplied by 10.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The eggs of a certain insect do not develop at 10°C or below. Above 10°C, the time they take to hatch was measured at three temperatures.

| Temperature (°C) | 14 | 18 | 26 |
|---|---|---|---|
| Time to hatch (days) | 40 | 20 | 10 |

At a constant 12°C, the eggs would most likely hatch in about:`,
    options: [`45 days`, `47 days`, `50 days`, `80 days`],
    correctAnswer: 3,
    explanation: `Count degrees above 10°C, where development starts: 4, 8 and 16 degrees give 40, 20 and 10 days. Each time the degrees above 10 double, the time is cut in half. At 12°C there are only 2 degrees above 10, half of 4, so the time doubles to 80 days. Continuing the straight-line drop of 5 days per degree gives 50 days, but the times climb faster and faster as 10°C is approached. The value 47 days treats the time as inversely proportional to the temperature itself.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Light was measured at several depths in a lake. Each 10 m of water lets through half of the light that enters it.

| Depth (m) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Light (units) | 80 | 40 | 20 | 10 |

At what depth would the light most likely be 30 units?`,
    options: [`Between 10 m and 15 m`, `Exactly 15 m`, `Between 15 m and 20 m`, `Between 5 m and 10 m`],
    correctAnswer: 0,
    explanation: `A level of 30 units is halfway between 40 and 20, which suggests 15 m, but the light does not fall along a straight line. It falls faster at first and more slowly later, so from 10 m to 20 m it loses more than half of the 20 units in the first 5 m. It has therefore already dropped below 30 units by 15 m, and it reaches 30 a little before that. The light is 40 units at 10 m, so 30 units must be deeper than 10 m.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A dish holds 100 g of a solution made by dissolving 15 g of salt in 85 g of water. The dish was left in a warm, dry room, and the mass of the solution was recorded.

| Time (h) | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| Mass (g) | 100 | 80 | 60 | 40 |

If the pattern in the table continued for as long as it could, the mass of what was left in the dish after 10 hours would be closest to:`,
    options: [`0 g`, `5 g`, `15 g`, `20 g`],
    correctAnswer: 2,
    explanation: `The mass falls by 10 g each hour, which would reach 0 g at 10 hours. But only the water evaporates, and there were only 85 g of it. It is gone after about 8.5 hours, and the 15 g of solid salt stays in the dish from then on. The value 20 g is the mass at 8 hours, when 5 g of water is still left, and 5 g is that remaining water without the salt.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A ball was thrown straight up, and its height was recorded each second.

| Time (s) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Height (m) | 0 | 25 | 40 | 45 |

If the pattern in the table continued, the height of the ball at 5 s was closest to:`,
    options: [`25 m`, `45 m`, `50 m`, `55 m`],
    correctAnswer: 0,
    explanation: `The height changed by 25, then 15, then 5 m, so each change is 10 m less than the one before. The next changes are −5 m and −15 m, which give 40 m at 4 s and 25 m at 5 s: the ball is on its way down. The value 55 m adds 5 m for each of the next two seconds. The values 45 m and 50 m assume that the ball levels off near its highest point, but a ball thrown upward falls back.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Scientists measured the rate of photosynthesis of a plant at different levels of light and carbon dioxide. At any moment, the rate is limited by whichever of the two is in shorter supply.

| Trial | Light (units) | Carbon dioxide (units) | Rate (units) |
|---|---|---|---|
| 1 | 1 | 1 | 5 |
| 2 | 2 | 1 | 8 |
| 3 | 4 | 1 | 8 |
| 4 | 2 | 2 | 10 |
| 5 | 4 | 2 | 16 |
| 6 | 4 | 3 | 20 |

With light at 3 units and carbon dioxide at 3 units, the rate would most likely be closest to:`,
    options: [`10 units`, `15 units`, `20 units`, `24 units`],
    correctAnswer: 1,
    explanation: `Trials 1, 4 and 6 show the limit set by light: 5, 10 and 20 units for light of 1, 2 and 4, or 5 for each unit of light. Trials 2, 3 and 5 show the limit set by carbon dioxide: 8 units for each unit. With both at 3, light allows 15 and carbon dioxide allows 24, so the lower one, 15, sets the rate. The value 24 uses only the carbon dioxide limit, and 20 is the rate at 4 units of light.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The volume of a gas sample was measured at several pressures. The temperature did not change.

| Pressure (kPa) | 50 | 100 | 200 | 400 |
|---|---|---|---|---|
| Volume (L) | 8 | 4 | 2 | 1 |

A student plots a graph with PRESSURE on the x-axis and 1 ÷ VOLUME on the y-axis. Which describes the graph?`,
    options: [`A curve that rises and levels off`, `A curve that falls and levels off`, `A straight line that rises`, `A straight line that falls`],
    correctAnswer: 2,
    explanation: `Find the values that are plotted: 1 ÷ 8, 1 ÷ 4, 1 ÷ 2 and 1 ÷ 1 are 0.125, 0.25, 0.5 and 1. Each time the pressure doubles, 1 ÷ volume doubles too, so the two are directly proportional and the points lie on a straight line that rises. A curve that falls and levels off is the graph of volume itself. Turning the values upside down changes the direction of the trend and, here, the shape as well.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A hot piece of metal was dropped into cool water. The table gives both temperatures over time.

| Time (min) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Metal (°C) | 90 | 60 | 45 | 39 |
| Water (°C) | 10 | 20 | 25 | 27 |

Which describes a graph with the temperature of the metal on the x-axis and the temperature of the water on the y-axis?`,
    options: [`A curve that rises and levels off`, `A curve that falls and levels off`, `A straight line that falls`, `A straight line that rises`],
    correctAnswer: 2,
    explanation: `Compare the changes in the two temperatures. The metal fell by 30, 15 and 6 degrees while the water rose by 10, 5 and 2, so every 3-degree drop in the metal goes with a 1-degree rise in the water. That constant ratio makes a straight line, and it slopes down from left to right because the water is coolest when the metal is hottest. Plotted against TIME, each temperature gives a curve that levels off, but time is not on either axis here.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A light meter was placed in a dim room and pointed at a lamp. Sheets of tinted plastic were then placed right over the lamp. The light already in the room reached the meter in every trial.

| Trial | Lamp | Sheets over the lamp | Meter reading (units) |
|---|---|---|---|
| 1 | off | none | 4 |
| 2 | on | none | 104 |
| 3 | on | 1 blue | 54 |
| 4 | on | 2 blue | 29 |
| 5 | on | 1 gray | 24 |

With the lamp on and 1 blue sheet and 1 gray sheet over it, the reading would most likely be closest to:`,
    options: [`10 units`, `12 units`, `14 units`, `27 units`],
    correctAnswer: 2,
    explanation: `Trial 1 shows that 4 units come from the room in every reading. Take them away to get the light from the lamp: 100 with no sheets, 50 with one blue, 25 with two blue and 20 with one gray. A blue sheet lets through one-half and a gray sheet one-fifth, so together they let through 10 units, and the room adds 4: 14 units. The value 10 forgets to put the room light back. The value 12 takes half of 24 without removing the room light first, and 27 takes half of 54, which is two blue sheets.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-trends-predictions-act')
