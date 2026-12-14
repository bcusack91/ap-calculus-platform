import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-trends-predictions-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A table gives y-values 50, 38, 29, 23 as x goes 1, 2, 3, 4. How do you decide whether the trend is direct or inverse?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A volunteer ran on a treadmill at four speeds, and two quantities were measured at each speed.

| Speed (km/h) | 4 | 6 | 8 | 10 |
|---|---|---|---|---|
| Heart rate (beats per minute) | 95 | 118 | 140 | 163 |
| Time until exhaustion (min) | 90 | 55 | 30 | 18 |

Which statement about the two relationships is supported by the table?`,
        options: [
          r`Heart rate is inverse with speed; exhaustion time is direct`,
          r`Both heart rate and exhaustion time are direct with speed`,
          r`Both heart rate and exhaustion time are inverse with speed`,
          r`Heart rate is direct with speed; exhaustion time is inverse`,
        ],
        correctAnswer: 3,
        explanation: r`As speed increases, every step in heart rate is up (95, 118, 140, 163), so that relationship is direct, and every step in exhaustion time is down (90, 55, 30, 18), so that one is inverse. The reversed pairing swaps the two rows. Calling both direct or both inverse marks the arrows of one row wrongly.`,
      },
      {
        question: r`Lichen species were counted on tree trunks at five distances from a busy highway.

| Distance from highway (m) | 0 | 50 | 100 | 150 | 200 |
|---|---|---|---|---|---|
| Lichen species found | 2 | 5 | 9 | 8 | 12 |

Which statement best describes the data?`,
        options: [
          r`Species mostly rise with distance but dip from 100 to 150 m`,
          r`Species rise at every step as the distance increases`,
          r`Species fall at every step as the distance increases`,
          r`Species mostly fall with distance but rise from 100 to 150 m`,
        ],
        correctAnswer: 0,
        explanation: r`Marking each step from 0 m outward gives up, up, down, up (2, 5, 9, 8, 12), so the count mostly rises with distance but dips between 100 and 150 m. "Rise at every step" skips the one down arrow. The two falling choices read the trend backward, as if the counts were taken from 200 m inward.`,
      },
    ],
  },
  [r`A table lists depth as 20, 15, 10, 5 m and light as 40, 90, 210, 480 lux. What trap does the column order set?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Soil temperature was measured under snow of different depths on the same winter morning.

| Snow depth (cm) | 120 | 90 | 60 | 30 |
|---|---|---|---|---|
| Soil temperature (°C) | −0.5 | −1.5 | −3.0 | −6.0 |

According to the table, as snow depth increases, the soil temperature:`,
        options: [r`decreases only`, r`increases, then decreases`, r`increases only`, r`remains constant`],
        correctAnswer: 2,
        explanation: r`The depths run from largest to smallest, so read the table right to left: at 30, 60, 90 and 120 cm the soil is −6.0, −3.0, −1.5 and −0.5°C, so it gets warmer (increases only). "Decreases only" comes from reading left to right, where the snow is getting shallower. No step reverses, and a change of 5.5°C is not constant.`,
      },
      {
        question: r`A graph has air pressure on the x-axis, but the axis is labeled with 1,000 hPa at its left end and 500 hPa at its right end. The plotted line for altitude rises from left to right across the whole graph. According to the graph, as air pressure increases, the altitude:`,
        options: [r`increases only`, r`decreases only`, r`increases, then decreases`, r`stays the same`],
        correctAnswer: 1,
        explanation: r`Pressure gets larger toward the LEFT of this axis, and the line is lower on the left, so as pressure increases the altitude decreases only. "Increases only" reads the axis as if values grew to the right, the usual order the graph does not follow. The line never turns or flattens, so the other two choices do not fit.`,
      },
    ],
  },
  [r`Every choice says y increases. How do you choose between 'at a constant rate', 'then levels off' and 'faster and faster'?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Satellite images were used to measure the area of an algae bloom on a lake each week.

| Week | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Area of bloom (km²) | 1 | 2 | 4 | 7 | 11 |

Which statement best describes how the area of the bloom changed?`,
        options: [
          r`It grew by the same amount each week`,
          r`It grew by a larger amount each week`,
          r`It grew by a smaller amount each week`,
          r`It grew at first, then shrank each week`,
        ],
        correctAnswer: 1,
        explanation: r`The differences are 1, 2, 3 and 4 km², and they grow, so the bloom grew by a larger amount each week, faster and faster. The same amount would need equal differences, and a smaller amount would need differences shrinking toward 0. Every value is larger than the one before, so the bloom never shrank.`,
      },
      {
        question: r`A dry sponge was placed in a dish of water, and the mass of water it had absorbed, in grams, was read every 10 seconds. Which set of readings shows a quantity that increases, then levels off?`,
        options: [r`10, 18, 26, 34, 42`, r`10, 12, 16, 24, 40`, r`10, 25, 34, 38, 39`, r`10, 30, 38, 30, 10`],
        correctAnswer: 2,
        explanation: r`For 10, 25, 34, 38, 39 the differences are 15, 9, 4 and 1, shrinking toward 0, which is leveling off. 10, 18, 26, 34, 42 has equal differences of 8, a constant rate. 10, 12, 16, 24, 40 has growing differences, faster and faster, and 10, 30, 38, 30, 10 rises and then falls.`,
      },
    ],
  },
  [r`Plant height is 12, 20, 31, 34, 18 cm at fertilizer 0, 2, 4, 6, 8 g/L. What is the trend, and where is the peak?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Seeds were planted in soils of different pH, and the average number of days each took to sprout was recorded.

| Soil pH | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|
| Days to sprout | 12 | 8 | 5 | 7 | 11 |

Which statement best describes how the time to sprout changes as soil pH increases from 4 to 8?`,
        options: [
          r`It decreases to a low at pH 6, then increases`,
          r`It increases to a peak at pH 6, then decreases`,
          r`It decreases at every step from pH 4 to pH 8`,
          r`It decreases to a low at pH 5, then increases`,
        ],
        correctAnswer: 0,
        explanation: r`The steps are −4, −3, +2 and +4, so the time falls and then rises, and the lowest point is the smallest value, 5 days at pH 6. A low at pH 5 picks the biggest drop (pH 4 to 5) instead of the smallest value. "Every step" ignores the last two rises, and a peak at pH 6 has the shape upside down.`,
      },
      {
        question: r`Hummingbird visits to feeders were counted for nectar with different amounts of sugar.

| Sugar in nectar (%) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Visits per hour | 3 | 14 | 22 | 25 | 17 |

A student says visits were greatest at 20% sugar, because that is where the number of visits jumped the most. At what concentration were visits actually greatest, and why?`,
        options: [
          r`20%, because the rise of 11 visits is the largest`,
          r`50%, because it is the highest sugar level tested`,
          r`30%, because it lies in the middle of the range`,
          r`40%, because 25 visits is the largest count`,
        ],
        correctAnswer: 3,
        explanation: r`The peak is the largest y-value, 25 visits at 40%, not the place with the biggest jump. The rise of 11 visits from 10% to 20% is the student's mistake. The highest sugar level tested got only 17 visits, and the middle of the range has nothing to do with where the peak lies.`,
      },
    ],
  },
  [r`As concentration goes 1, 2, 4, 8, 16 g/L, reaction time reads 31, 29, 32, 30, 31 s. What does that say about the relationship?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sounds of five frequencies were played through a speaker, and the wavelength and the speed of each sound in the air were measured.

| Frequency (Hz) | 200 | 400 | 600 | 800 | 1,000 |
|---|---|---|---|---|---|
| Wavelength (cm) | 172 | 86 | 57 | 43 | 34 |
| Speed (m/s) | 344 | 343 | 344 | 343 | 344 |

Which statement is supported by the table?`,
        options: [
          r`Speed depends on frequency; wavelength does not`,
          r`Both wavelength and speed depend on frequency`,
          r`Wavelength depends on frequency; speed does not`,
          r`Neither wavelength nor speed depends on frequency`,
        ],
        correctAnswer: 2,
        explanation: r`Wavelength falls at every step (172 down to 34 cm), a clear trend, while the speed only wobbles between 343 and 344 m/s with no direction, so speed does not depend on frequency. Swapping the two rows misreads which one changes. Saying both depend treats a 1 m/s wobble as a trend, and saying neither ignores the steady fall in wavelength.`,
      },
      {
        question: r`A researcher concludes that the rate of a reaction does not depend on how fast the mixture is stirred. Stirring speeds of 100, 200, 300, 400 and 500 rpm were tested. Which set of rates, in units per minute and listed in order of stirring speed, best supports that conclusion?`,
        options: [r`47, 52, 49, 51, 48`, r`47, 49, 51, 53, 55`, r`47, 40, 34, 29, 25`, r`47, 60, 70, 60, 47`],
        correctAnswer: 0,
        explanation: r`47, 52, 49, 51, 48 goes up and down with no direction, so the rate does not depend on stirring speed. 47, 49, 51, 53, 55 changes only a little each time, but it rises at every step, which is a steady trend. 47, 40, 34, 29, 25 falls at every step, and 47, 60, 70, 60, 47 rises to a peak and falls.`,
      },
    ],
  },
  [r`A table varies string length in some trials and bob mass in others. Which trials show the effect of mass on swing time?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Bean seedlings were grown under different conditions, and their heights were measured after 2 weeks.

| Trial | Soil temperature (°C) | Water per day (mL) | Seedling height (cm) |
|---|---|---|---|
| 1 | 15 | 50 | 6 |
| 2 | 20 | 50 | 9 |
| 3 | 25 | 50 | 12 |
| 4 | 25 | 100 | 12 |
| 5 | 25 | 150 | 11 |

A student compares Trial 1 with Trial 5 and concludes that giving more water makes seedlings grow taller. What is wrong with this conclusion?`,
        options: [
          r`Trial 5 used less water than Trial 1 did`,
          r`Water must be judged from Trials 1 to 3`,
          r`The heights in those two trials are equal`,
          r`Soil temperature also changed between them`,
        ],
        correctAnswer: 3,
        explanation: r`Between Trial 1 and Trial 5 both the water and the soil temperature changed, so the taller seedling cannot be credited to water. The fair comparison is Trials 3 to 5, where the temperature stays at 25°C and the height barely changes. Trials 1 to 3 hold water fixed, Trial 5 used more water, not less, and the heights are 6 cm and 11 cm, not equal.`,
      },
      {
        question: r`Paper helicopters were dropped from the same height, and the time each took to reach the floor was measured.

| Trial | Wing length (cm) | Paper clips added | Fall time (s) |
|---|---|---|---|
| 1 | 6 | 0 | 1.8 |
| 2 | 8 | 0 | 2.3 |
| 3 | 10 | 0 | 2.9 |
| 4 | 10 | 1 | 2.2 |
| 5 | 10 | 2 | 1.7 |

Based on the table, for helicopters with the same wing length, as the number of paper clips increases, the fall time:`,
        options: [r`stays about the same`, r`decreases only`, r`increases only`, r`increases, then decreases`],
        correctAnswer: 1,
        explanation: r`Only Trials 3, 4 and 5 keep the wing length at 10 cm while the clips change, and their times are 2.9, 2.2 and 1.7 s, so the fall time decreases only. "Stays about the same" compares Trial 1 (1.8 s) with Trial 5 (1.7 s), where the wing length changed too. "Increases only" describes the effect of wing length, from Trials 1 to 3.`,
      },
    ],
  },
  [r`Salt dissolved is 30 g at 40°C and 54 g at 80°C. How do you interpolate the mass at 60°C?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A research ship measured the ocean water temperature at four depths.

| Depth (m) | 0 | 100 | 200 | 400 |
|---|---|---|---|---|
| Water temperature (°C) | 22 | 18 | 14 | 10 |

Assuming the temperature changes linearly between measured depths, the temperature at 250 m is closest to which of the following?`,
        options: [r`12°C`, r`13°C`, r`14°C`, r`16°C`],
        correctAnswer: 1,
        explanation: r`The neighbors of 250 m are 200 m and 400 m. 250 m is a quarter of the way from 200 to 400, so go a quarter of the way from 14°C to 10°C: $14 - 1 = 13$°C. 12°C goes halfway, as if 250 m were the midpoint. 14°C copies a neighbor, and 16°C lies between the readings for 100 m and 200 m, which are not the neighbors of 250 m.`,
      },
      {
        question: r`A hydrologist plotted a river's flow (m³/s) against the day's rainfall (mm). The plot is made of straight segments through (0, 40), (10, 70), (20, 130) and (30, 220). About how much water would the river carry after 15 mm of rain?`,
        options: [r`70 m³/s`, r`130 m³/s`, r`175 m³/s`, r`100 m³/s`],
        correctAnswer: 3,
        explanation: r`15 mm is halfway between 10 mm and 20 mm, so the flow is halfway between 70 and 130 m³/s: $\frac{70 + 130}{2} = 100$ m³/s. 70 and 130 m³/s copy a neighboring point. 175 m³/s is halfway between the points at 20 and 30 mm, which belong to 25 mm of rain.`,
      },
      {
        question: r`A pumpkin on a vine was weighed every 4 weeks.

| Week | 2 | 6 | 10 | 14 |
|---|---|---|---|---|
| Pumpkin mass (kg) | 4 | 12 | 28 | 40 |

Assuming the mass changes linearly between weighings, the pumpkin's mass in Week 9 is closest to which of the following?`,
        options: [r`24 kg`, r`16 kg`, r`20 kg`, r`28 kg`],
        correctAnswer: 0,
        explanation: r`The neighbors of Week 9 are Weeks 6 and 10, and Week 9 is three quarters of the way from 6 to 10. Three quarters of the way from 12 kg to 28 kg is $12 + \frac{3}{4}(16) = 24$ kg. 20 kg goes only halfway and 16 kg only a quarter of the way. 28 kg copies the Week 10 neighbor.`,
      },
      {
        question: r`A weather balloon measured the density of the air at four altitudes.

| Altitude (km) | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| Air density (g/L) | 1.2 | 1.0 | 0.8 | 0.66 |

Based on the table, the air density at an altitude of 3,000 m is closest to which of the following?`,
        options: [r`1.0 g/L`, r`0.8 g/L`, r`0.9 g/L`, r`0.73 g/L`],
        correctAnswer: 2,
        explanation: r`3,000 m is 3 km, which is halfway between the neighbors 2 km and 4 km, so the density is halfway between 1.0 and 0.8 g/L: 0.9 g/L. 1.0 and 0.8 g/L copy a neighbor. 0.73 g/L is halfway between the readings at 4 km and 6 km, which are not the neighbors of 3 km.`,
      },
      {
        question: r`Water was left in a shallow pan outdoors at different wind speeds, and the water lost to evaporation was measured.

| Wind speed (m/s) | 0 | 4 | 8 | 16 |
|---|---|---|---|---|
| Evaporation (mm per day) | 2 | 5 | 7 | 11 |

Assuming evaporation changes linearly between tested wind speeds, the evaporation at a wind speed of 12 m/s is closest to:`,
        options: [r`9 mm per day`, r`6 mm per day`, r`7 mm per day`, r`11 mm per day`],
        correctAnswer: 0,
        explanation: r`The wind speeds are unevenly spaced, so the neighbors of 12 m/s are 8 and 16 m/s. 12 is halfway between them, so the evaporation is halfway from 7 to 11: 9 mm per day. 7 and 11 copy a neighbor. 6 mm per day is halfway between the readings at 4 and 8 m/s, which fit a wind speed of 6 m/s.`,
      },
      {
        question: r`A cyclist started from rest, and their speed was recorded at four times.

| Time since start (s) | 0 | 5 | 10 | 20 |
|---|---|---|---|---|
| Speed (m/s) | 0 | 9 | 11 | 12 |

Assuming the speed changes linearly between readings, the cyclist's speed at 15 s is closest to which of the following?`,
        options: [r`10 m/s`, r`11 m/s`, r`12 m/s`, r`11.5 m/s`],
        correctAnswer: 3,
        explanation: r`The neighbors of 15 s are 10 s and 20 s, and 15 s is halfway between them, so the speed is halfway from 11 to 12 m/s: 11.5 m/s. 11 and 12 m/s copy a neighbor instead of going between them. 10 m/s is halfway between the readings at 5 s and 10 s, the wrong pair of neighbors.`,
      },
    ],
  },
  [r`Salt dissolved is 22 g at 20°C and 30 g at 40°C. At about what temperature would 26 g dissolve, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The oxygen available to a climber, as a percent of the amount at sea level, was calculated for four altitudes.

| Altitude (m) | 0 | 1,000 | 2,000 | 3,000 |
|---|---|---|---|---|
| Oxygen available (% of sea level) | 100 | 88 | 78 | 69 |

Based on the table, at about what altitude is the oxygen available 83% of the sea-level amount?`,
        options: [r`1,000 m`, r`2,000 m`, r`1,500 m`, r`2,500 m`],
        correctAnswer: 2,
        explanation: r`83% is halfway between 88% (1,000 m) and 78% (2,000 m), so the altitude is halfway between them: 1,500 m. 1,000 m and 2,000 m copy a neighbor. 2,500 m is halfway between 2,000 and 3,000 m, where the oxygen is only 69% to 78%.`,
      },
      {
        question: r`A line graph shows days after planting on the x-axis and the height of a sunflower (cm) on the y-axis. Straight segments join the points (10, 20), (20, 50), (30, 110) and (40, 170). On about which day was the sunflower 80 cm tall?`,
        options: [r`Day 15`, r`Day 25`, r`Day 20`, r`Day 30`],
        correctAnswer: 1,
        explanation: r`80 cm is halfway between 50 cm (Day 20) and 110 cm (Day 30), so the day is halfway between 20 and 30: Day 25. Day 20 and Day 30 copy a neighboring point. Day 15 is halfway between Days 10 and 20, when the plant was only 20 to 50 cm tall.`,
      },
      {
        question: r`The rate of a reaction was measured at four enzyme concentrations.

| Enzyme concentration (mg/mL) | 1 | 2 | 4 | 8 |
|---|---|---|---|---|
| Reaction rate (units) | 10 | 18 | 30 | 42 |

Assuming the rate changes linearly between tested concentrations, what enzyme concentration would give a reaction rate of 33 units?`,
        options: [r`3 mg/mL`, r`6 mg/mL`, r`7 mg/mL`, r`5 mg/mL`],
        correctAnswer: 3,
        explanation: r`33 lies between 30 units (4 mg/mL) and 42 units (8 mg/mL), and it is $\frac{3}{12} = \frac{1}{4}$ of the way up. A quarter of the way from 4 to 8 mg/mL is 5 mg/mL. 6 mg/mL assumes halfway, and 7 mg/mL measures the quarter from the wrong end. 3 mg/mL is halfway between 2 and 4 mg/mL, where the rate is below 30 units.`,
      },
      {
        question: r`During a snowstorm, the depth of fresh snow was measured every hour.

| Time since snowfall began (h) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Snow depth (cm) | 0 | 6 | 10 | 12 |

Assuming the depth increased linearly between readings, about how many minutes after the snowfall began was the snow 8 cm deep?`,
        options: [r`90 min`, r`1.5 min`, r`60 min`, r`120 min`],
        correctAnswer: 0,
        explanation: r`8 cm is halfway between 6 cm (1 h) and 10 cm (2 h), so the time is 1.5 h, which is $1.5 \times 60 = 90$ min. 1.5 min keeps the number in hours but changes the unit. 60 min and 120 min copy a neighbor instead of going between them.`,
      },
      {
        question: r`Wall panels with different thicknesses of insulation were tested, and the heat lost through each was measured.

| Insulation thickness (cm) | 0 | 2 | 5 | 10 |
|---|---|---|---|---|
| Heat loss (W) | 400 | 250 | 160 | 100 |

Assuming heat loss changes linearly between tested thicknesses, what thickness would give a heat loss of 205 W?`,
        options: [r`2 cm`, r`5 cm`, r`3.5 cm`, r`7.5 cm`],
        correctAnswer: 2,
        explanation: r`205 W is halfway between 250 W (2 cm) and 160 W (5 cm), so the thickness is halfway between 2 and 5 cm: 3.5 cm. 2 cm and 5 cm copy a neighbor. 7.5 cm is halfway between 5 and 10 cm, where the heat loss is only 100 to 160 W.`,
      },
      {
        question: r`The stopping distance of a car on a dry road was measured at four speeds.

| Speed (km/h) | 20 | 40 | 60 | 80 |
|---|---|---|---|---|
| Stopping distance (m) | 8 | 22 | 40 | 64 |

Based on the table, at about what speed would the stopping distance be 31 m?`,
        options: [r`31 km/h`, r`50 km/h`, r`40 km/h`, r`60 km/h`],
        correctAnswer: 1,
        explanation: r`31 m is halfway between 22 m (40 km/h) and 40 m (60 km/h), so the speed is halfway between them: 50 km/h. 31 km/h repeats the distance as if it were a speed, answering in the wrong variable. 40 km/h and 60 km/h copy a neighbor.`,
      },
    ],
  },
  [r`A candle is 24, 21, 18, 15 cm tall at 0, 10, 20, 30 min. How do you extrapolate its height at 50 min?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Bags of sand were loaded onto a raft, and the depth of the raft below the waterline was measured.

| Mass added (kg) | 0 | 20 | 40 | 60 |
|---|---|---|---|---|
| Depth below waterline (cm) | 5 | 8 | 11 | 14 |

If the trend continues, the depth of the raft with 100 kg added will be closest to:`,
        options: [r`17 cm`, r`23 cm`, r`29 cm`, r`20 cm`],
        correctAnswer: 3,
        explanation: r`The depth rises 3 cm for every 20 kg. From 60 kg to 100 kg is two more steps, so $14 + 3 + 3 = 20$ cm. 17 cm stops after one step and 23 cm takes three. 29 cm adds five steps to the last value, counting all the steps from 0 kg again.`,
      },
      {
        question: r`An uncovered rain barrel lost water to evaporation during a dry spell.

| Day | 0 | 3 | 6 | 9 |
|---|---|---|---|---|
| Water depth (cm) | 40 | 34 | 28 | 22 |

If the water keeps evaporating at this rate, on which day will the depth reach 10 cm?`,
        options: [r`Day 15`, r`Day 6`, r`Day 11`, r`Day 18`],
        correctAnswer: 0,
        explanation: r`The depth drops 6 cm every 3 days. From 22 cm to 10 cm is two more steps of 6 cm, or 6 more days, so Day $9 + 6 = 15$. Day 6 reports only the extra days. Day 11 treats the 6 cm drop as happening each day, and Day 18 takes three steps, which goes down to 4 cm.`,
      },
      {
        question: r`A sailboat moved away from a dock at a steady speed, and its distance was recorded every 10 seconds.

| Time (s) | 0 | 10 | 20 | 30 |
|---|---|---|---|---|
| Distance from dock (m) | 0 | 45 | 90 | 135 |

If the boat keeps the same speed, its distance from the dock 1 minute after the start will be:`,
        options: [r`180 m`, r`270 m`, r`225 m`, r`315 m`],
        correctAnswer: 1,
        explanation: r`1 minute is 60 s, which is three steps of 10 s beyond 30 s. Each step adds 45 m, so $135 + 3(45) = 270$ m. 180 m stops after one step (40 s) and 225 m after two (50 s). 315 m takes one step too many (70 s).`,
      },
      {
        question: r`A line graph shows days on the x-axis and the water level of a reservoir (cm above a marker) on the y-axis. A straight line passes through the points (0, 300), (5, 280) and (10, 260). If the line were extended, the water level on Day 40 would be closest to which of the following?`,
        options: [r`160 cm`, r`180 cm`, r`140 cm`, r`200 cm`],
        correctAnswer: 2,
        explanation: r`The level drops 20 cm every 5 days. From Day 10 to Day 40 is 30 days, or six steps, so $260 - 6(20) = 140$ cm. 160 cm is the total drop from Day 0, reported as a level. 180 cm takes four steps (40 days counted in 10-day steps), and 200 cm takes three (30 days counted in 10-day steps).`,
      },
      {
        question: r`Identical books were stacked on a wooden board, and the total height of the board and books was measured.

| Number of books | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| Total height (cm) | 9 | 15 | 21 | 27 |

If the pattern continues, the total height with 14 books will be:`,
        options: [r`45 cm`, r`39 cm`, r`42 cm`, r`51 cm`],
        correctAnswer: 0,
        explanation: r`Each 2 books add 6 cm. From 8 books to 14 books is three more steps, so $27 + 3(6) = 45$ cm. 39 cm takes only two steps (12 books) and 51 cm takes four (16 books). 42 cm multiplies 14 books by 3 cm and leaves out the 3 cm board.`,
      },
      {
        question: r`A base was dripped slowly into an acid solution, and the pH was recorded every 4 minutes.

| Time (min) | 0 | 4 | 8 | 12 |
|---|---|---|---|---|
| pH | 3.0 | 3.4 | 3.8 | 4.2 |

If the trend continues, the pH at 20 min will be closest to which of the following?`,
        options: [r`4.6`, r`5.4`, r`6.2`, r`5.0`],
        correctAnswer: 3,
        explanation: r`The pH rises 0.4 every 4 minutes. From 12 to 20 min is two more steps, so $4.2 + 0.4 + 0.4 = 5.0$. 4.6 stops after one step and 5.4 takes three. 6.2 counts $20 \div 4 = 5$ steps but adds them to the last reading instead of to the start.`,
      },
    ],
  },
  [r`Bacteria counts are 5, 10, 20, 40 thousand at hours 0, 1, 2, 3. What is the count at hour 5, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Lead sheets were placed between a radiation source and a detector, and the counts were recorded.

| Lead thickness (cm) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Counts per minute | 3,200 | 1,600 | 800 | 400 |

If the pattern continues, the counts per minute with 6 cm of lead will be closest to:`,
        options: [r`0 counts per minute`, r`100 counts per minute`, r`50 counts per minute`, r`25 counts per minute`],
        correctAnswer: 2,
        explanation: r`The counts halve with each centimeter, so keep halving: 200 at 4 cm, 100 at 5 cm and 50 at 6 cm. 0 subtracts the last drop of 400 again, which treats a constant ratio as a constant difference. 100 stops one step short, and 25 goes one step too far.`,
      },
      {
        question: r`Bacteria in a culture were first counted 2 hours after the culture was started.

| Hour | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| Bacteria (millions) | 12 | 24 | 48 | 96 |

If the same pattern held before the first count, the number of bacteria at hour 0 was closest to which of the following?`,
        options: [r`6 million`, r`0 million`, r`3 million`, r`24 million`],
        correctAnswer: 0,
        explanation: r`The count doubles every 2 hours, so going back one step halves it: $12 \div 2 = 6$ million at hour 0. 0 million subtracts the first gain of 12, treating the doubling as a constant difference. 3 million goes back two steps, and 24 million doubles instead of halving.`,
      },
      {
        question: r`The number of virus particles in a cell culture was measured once a day.

| Day | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Virus particles per mL | $2 \times 10^{3}$ | $2 \times 10^{4}$ | $2 \times 10^{5}$ | $2 \times 10^{6}$ |

If the pattern continues, the number of virus particles per mL on Day 5 will be closest to:`,
        options: [r`$2 \times 10^{7}$`, r`$5.6 \times 10^{6}$`, r`$2 \times 10^{9}$`, r`$2 \times 10^{8}$`],
        correctAnswer: 3,
        explanation: r`The count is multiplied by 10 each day, so Day 4 is $2 \times 10^{7}$ and Day 5 is $2 \times 10^{8}$. $2 \times 10^{7}$ stops one day short, and $2 \times 10^{9}$ goes one day too far. $5.6 \times 10^{6}$ adds the last gain of $1.8 \times 10^{6}$ twice, treating a constant ratio as a constant difference.`,
      },
      {
        question: r`A population of moths on an island was counted each year.

| Year | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Moths counted | 64 | 96 | 144 | 216 |

If the pattern continues, the number of moths in Year 4 will be closest to:`,
        options: [r`288 moths`, r`324 moths`, r`432 moths`, r`486 moths`],
        correctAnswer: 1,
        explanation: r`Each count is 1.5 times the one before ($96 \div 64 = 1.5$), so Year 4 is $216 \times 1.5 = 324$ moths. 288 adds the last gain of 72, treating a constant ratio as a constant difference. 432 doubles instead of multiplying by 1.5, and 486 is the Year 5 count.`,
      },
      {
        question: r`Bacteria growing in a broth were counted every 20 minutes.

| Time (min) | 0 | 20 | 40 | 60 |
|---|---|---|---|---|
| Cells (thousands) | 100 | 200 | 400 | 800 |

If the pattern continues, by what factor will the count at 120 min be greater than the count at 60 min?`,
        options: [r`2 times`, r`3 times`, r`8 times`, r`6 times`],
        correctAnswer: 2,
        explanation: r`The count doubles every 20 min, and 60 to 120 min is three doublings, so the factor is $2 \times 2 \times 2 = 8$. 2 times counts only one doubling, and 3 times reports the number of doublings instead of their product. 6 times counts $120 \div 20$ steps from the start rather than from 60 min.`,
      },
      {
        question: r`A dye solution was exposed to bright light, and its concentration was measured every 3 minutes.

| Time (min) | 0 | 3 | 6 | 9 |
|---|---|---|---|---|
| Dye concentration (mg/L) | 64 | 32 | 16 | 8 |

If the pattern continues, at what time will the dye concentration reach 1 mg/L?`,
        options: [r`18 min`, r`9 min`, r`12 min`, r`21 min`],
        correctAnswer: 0,
        explanation: r`The concentration halves every 3 minutes: 4 mg/L at 12 min, 2 at 15 min and 1 at 18 min. 9 min is only the extra time after the last reading. 12 min subtracts the last drop of 8 again and reaches 0, treating a halving as a constant difference, and 21 min goes one step too far, to 0.5 mg/L.`,
      },
    ],
  },
  [r`The gains in a table are shrinking (40, 20, 10), or the quantity is a percent, a mass or a cooling temperature. What limits your extrapolation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Clover was planted in one corner of a field, and the percent of the field it covered was recorded each week.

| Week | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Field covered by clover (%) | 10 | 40 | 60 | 72 | 79 |

If the clover keeps spreading in the same way, the percent of the field covered in Week 6 will most likely be:`,
        options: [r`between 90% and 100%`, r`between 79% and 90%`, r`greater than 100%`, r`exactly 79%`],
        correctAnswer: 1,
        explanation: r`The weekly gains are 30, 20, 12 and 7, and they keep shrinking, so the next two gains are smaller still (about 4 and 2), giving about 85%. Between 90% and 100% repeats the last gain of 7 each week. Greater than 100% is impossible for a percent of a field, and exactly 79% assumes the spreading has stopped.`,
      },
      {
        question: r`A flask of water at 80°C was placed in an ice bath held at 0°C.

| Time (min) | 0 | 5 | 10 | 15 |
|---|---|---|---|---|
| Water temperature (°C) | 80 | 40 | 20 | 10 |

Based on the table, the water temperature at 20 min will most likely be:`,
        options: [
          r`About 0°C, repeating the last drop of 10°C`,
          r`About −10°C, repeating the drop of 20°C`,
          r`About 10°C, since the cooling has stopped`,
          r`About 5°C, still above the 0°C ice bath`,
        ],
        correctAnswer: 3,
        explanation: r`The drops are 40, 20 and 10°C, halving each time, so the next drop is about 5°C and the water reaches about 5°C, still warmer than the bath. −10°C is impossible, because water cooling in a 0°C bath cannot go below 0°C. Repeating the last drop of 10°C ignores the shrinking drops, and the water is still above the bath, so the cooling has not stopped.`,
      },
    ],
  },
  [r`The x-values in a table are unevenly spaced (0, 5, 15, 30 or 1, 2, 4, 8). What must you do before extending or judging the trend?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Water flowing from a hot spring was tested at several distances downstream.

| Distance downstream (m) | 0 | 10 | 30 | 60 |
|---|---|---|---|---|
| Water temperature (°C) | 90 | 85 | 75 | 60 |

If the trend continues, the water temperature 100 m downstream will be closest to:`,
        options: [r`45°C`, r`50°C`, r`40°C`, r`55°C`],
        correctAnswer: 2,
        explanation: r`Per meter, the drops are $5 \div 10$, $10 \div 20$ and $15 \div 30$, all 0.5°C. From 60 m to 100 m is 40 m, so the water cools $40 \times 0.5 = 20$°C more, to 40°C. 45°C subtracts only the last column's drop of 15°C, as if the columns were equal steps. 50°C and 55°C subtract the middle and first column drops.`,
      },
      {
        question: r`A toy boat drifted across a pond, and its distance from the starting point was recorded.

| Time (s) | 0 | 2 | 6 | 12 |
|---|---|---|---|---|
| Distance (m) | 0 | 3 | 9 | 18 |

If the boat keeps drifting the same way, its distance from the starting point at 16 s will be closest to:`,
        options: [r`6 m`, r`21 m`, r`27 m`, r`24 m`],
        correctAnswer: 3,
        explanation: r`Per second, the gains are $3 \div 2$, $6 \div 4$ and $9 \div 6$, all 1.5 m. Four more seconds add 6 m, so the distance is $18 + 6 = 24$ m. 6 m reports only the change, not the new distance. 27 m adds the last column's gain of 9 m, and 21 m adds the first column's gain of 3 m, both treating the columns as equal steps.`,
      },
      {
        question: r`Water dripping from a melting icicle was collected in a cup.

| Time (min) | 0 | 2 | 6 | 10 |
|---|---|---|---|---|
| Water collected (mL) | 0 | 10 | 30 | 50 |

At what rate was the water collected?`,
        options: [r`5 mL per minute`, r`10 mL per minute`, r`17 mL per minute`, r`20 mL per minute`],
        correctAnswer: 0,
        explanation: r`Divide each gain by its time step: $10 \div 2$, $20 \div 4$ and $20 \div 4$ all give 5 mL per minute. 10 mL per minute is the first column's gain and 20 mL per minute is a later column's gain, each read as if it took 1 minute. 17 mL per minute divides 50 mL by the 3 columns instead of by 10 minutes.`,
      },
      {
        question: r`A submersible measured the water pressure at four depths in the ocean.

| Depth (m) | 0 | 50 | 150 | 300 |
|---|---|---|---|---|
| Water pressure (kPa) | 100 | 600 | 1,600 | 3,100 |

If the trend continues, the water pressure at a depth of 0.5 km will be closest to which of the following?`,
        options: [r`3,600 kPa`, r`5,100 kPa`, r`4,600 kPa`, r`6,100 kPa`],
        correctAnswer: 1,
        explanation: r`Per meter, the gains are $500 \div 50$, $1{,}000 \div 100$ and $1{,}500 \div 150$, all 10 kPa. 0.5 km is 500 m, which is 200 m below the last reading, so the pressure is $3{,}100 + 200 \times 10 = 5{,}100$ kPa. 4,600 and 6,100 kPa add one or two of the last column's 1,500 kPa gains. 3,600 kPa adds only 500 kPa, as if 0.5 km were 50 m.`,
      },
      {
        question: r`A rain gauge was read several times during a long, steady rain.

| Time since rain began (h) | 0 | 1 | 3 | 6 |
|---|---|---|---|---|
| Rain collected (mm) | 0 | 4 | 12 | 24 |

If the rain continues at the same rate, how many hours after the rain began will the gauge hold 40 mm?`,
        options: [r`4 h`, r`8 h`, r`12 h`, r`10 h`],
        correctAnswer: 3,
        explanation: r`Per hour, the gains are $4 \div 1$, $8 \div 2$ and $12 \div 3$, all 4 mm. 40 mm needs $40 \div 4 = 10$ h. 4 h is the extra time after the last reading, not the time since the rain began. 8 h adds two more columns of 12 mm as if each took 1 hour, and 12 h adds two more 3-hour columns, which reaches 48 mm.`,
      },
      {
        question: r`A tadpole was weighed on four days.

| Day | 0 | 2 | 8 | 10 |
|---|---|---|---|---|
| Mass (mg) | 20 | 30 | 54 | 66 |

During which interval did the tadpole's mass increase fastest per day?`,
        options: [r`Day 0 to Day 2`, r`Day 2 to Day 8`, r`Day 8 to Day 10`, r`All three are equal`],
        correctAnswer: 2,
        explanation: r`Per day, the gains are $10 \div 2 = 5$, $24 \div 6 = 4$ and $12 \div 2 = 6$ mg, so Day 8 to Day 10 is fastest. Day 2 to Day 8 has the largest gain in the table, but it is spread over 6 days. Day 0 to Day 2 gains 5 mg per day, and the three rates are not equal.`,
      },
    ],
  },
  [r`A tank drains 3 L/min and holds 30 L at minute 10. When is it empty, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A swimming pool was being filled, and its depth was recorded every 10 minutes.

| Time (min) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Water depth (cm) | 30 | 45 | 60 | 75 |

If the pool keeps filling at the same rate, at what time will the depth reach 120 cm?`,
        options: [r`Minute 30`, r`Minute 70`, r`Minute 50`, r`Minute 80`],
        correctAnswer: 1,
        explanation: r`The depth rises 15 cm every 10 minutes, or 1.5 cm per minute. From 75 cm to 120 cm is 45 cm, which takes $45 \div 1.5 = 30$ more minutes, so the time is minute $40 + 30 = 70$. Minute 30 reports only the extra time, and minute 50 is one more step (90 cm). Minute 80 divides 120 by 1.5 and ignores the 15 cm already in the pool at minute 0.`,
      },
      {
        question: r`The level of a lake was measured every 4 years. A boat dock on the lake cannot be used once the level falls to 100 m.

| Year | 2010 | 2014 | 2018 | 2022 |
|---|---|---|---|---|
| Lake level (m above sea level) | 120 | 116 | 112 | 108 |

If the trend continues, in what year will the level reach 100 m?`,
        options: [r`2018`, r`2024`, r`2054`, r`2030`],
        correctAnswer: 3,
        explanation: r`The level falls 4 m every 4 years, or 1 m per year. From 108 m to 100 m is 8 m, which takes 8 more years, so the year is $2022 + 8 = 2030$. 2018 adds the 8 years to the first year measured instead of the last. 2024 treats the 4 m drop as happening each year, and 2054 counts 8 steps of 4 years.`,
      },
      {
        question: r`An air tank with a slow leak was checked every 30 seconds. An alarm sounds when the pressure falls to 100 kPa.

| Time (s) | 0 | 30 | 60 | 90 |
|---|---|---|---|---|
| Tank pressure (kPa) | 400 | 370 | 340 | 310 |

If the leak continues at the same rate, about how many minutes after the first reading will the alarm sound?`,
        options: [r`5 min`, r`3.5 min`, r`6.7 min`, r`300 min`],
        correctAnswer: 0,
        explanation: r`The pressure falls 30 kPa every 30 s, or 1 kPa per second. From 310 to 100 kPa takes 210 more seconds, so the alarm sounds at $90 + 210 = 300$ s, which is 5 min. 3.5 min reports only the extra 210 s. 6.7 min is 400 s, the time to reach 0 kPa instead of 100 kPa, and 300 min keeps the seconds but calls them minutes.`,
      },
      {
        question: r`The depth of a snowbank was measured every 2 days during a thaw.

| Day | 3 | 5 | 7 | 9 |
|---|---|---|---|---|
| Snowbank depth (cm) | 52 | 44 | 36 | 28 |

If the snow keeps melting at this rate, on what day will the snowbank be gone?`,
        options: [r`Day 7`, r`Day 13`, r`Day 16`, r`Day 12.5`],
        correctAnswer: 2,
        explanation: r`The depth drops 8 cm every 2 days, or 4 cm per day. The last 28 cm takes $28 \div 4 = 7$ more days, so the snow is gone on Day $9 + 7 = 16$. Day 7 reports only the extra days. Day 13 is $52 \div 4$ days, the right count from Day 3 but never added to Day 3. Day 12.5 treats the 8 cm drop per 2-day step as a drop per day.`,
      },
      {
        question: r`A leaking tap dripped into an empty bucket. A student started reading the volume some time after the dripping began.

| Time (min) | 25 | 30 | 35 | 40 |
|---|---|---|---|---|
| Water in bucket (mL) | 30 | 45 | 60 | 75 |

If the tap dripped at a steady rate, at what time did the dripping begin?`,
        options: [r`Minute 10`, r`Minute 15`, r`Minute 0`, r`Minute 20`],
        correctAnswer: 1,
        explanation: r`The bucket gains 15 mL every 5 minutes, or 3 mL per minute. The first 30 mL took $30 \div 3 = 10$ minutes, so the dripping began at minute $25 - 10 = 15$. Minute 10 reports the time span instead of subtracting it from minute 25. Minute 20 goes back only one 5-minute step, and minute 0 assumes the dripping began when the clock started.`,
      },
      {
        question: r`A laptop was charged, and its battery charge was recorded every 5 minutes.

| Time (min) | 0 | 5 | 10 | 15 |
|---|---|---|---|---|
| Battery charge (%) | 25 | 40 | 55 | 70 |

If it keeps charging at the same rate, how many MORE minutes after the last reading will it take to reach 100%?`,
        options: [r`25 min`, r`30 min`, r`2 min`, r`10 min`],
        correctAnswer: 3,
        explanation: r`The charge rises 15% every 5 minutes, or 3% per minute. From 70% to 100% is 30%, which takes $30 \div 3 = 10$ more minutes. 25 min is the clock time (minute 25), which answers a different question. 30 min reads the 30% as minutes, and 2 min counts the two 5-minute steps as minutes.`,
      },
    ],
  },
  [r`'If a seventh trial had been run with...' The table has trials on two floors at several ramp heights. Which rows do you use?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Seeds were germinated under different conditions.

| Trial | Seed type | Light | Temperature (°C) | Germination (%) |
|---|---|---|---|---|
| 1 | A | light | 20 | 60 |
| 2 | A | light | 30 | 80 |
| 3 | A | dark | 20 | 40 |
| 4 | A | dark | 30 | 55 |
| 5 | B | dark | 20 | 30 |
| 6 | B | dark | 30 | 50 |

A new trial will use Type B seeds in the dark at 25°C. Which trials should be used to predict its result?`,
        options: [r`Trials 5 and 6`, r`Trials 3 and 4`, r`Trials 1 and 2`, r`Trials 2 and 6`],
        correctAnswer: 0,
        explanation: r`Only Trials 5 and 6 match every condition of the new trial except temperature: Type B seeds, in the dark. Trials 3 and 4 are in the dark but use Type A seeds, and Trials 1 and 2 match neither condition. Trials 2 and 6 share a temperature of 30°C, which is the one condition that should vary.`,
      },
      {
        question: r`Wires of two metals and three diameters were each connected to the same battery, and the current was measured.

| Trial | Metal | Wire diameter (mm) | Current (A) |
|---|---|---|---|
| 1 | copper | 0.5 | 2.0 |
| 2 | aluminum | 0.5 | 1.2 |
| 3 | copper | 1.0 | 8.0 |
| 4 | aluminum | 1.0 | 4.8 |
| 5 | copper | 1.5 | 18.0 |
| 6 | aluminum | 1.5 | 10.8 |

If the test were repeated with an aluminum wire 1.2 mm in diameter, the current would most likely be:`,
        options: [r`between 1.2 A and 4.8 A`, r`between 10.8 A and 18.0 A`, r`between 4.8 A and 10.8 A`, r`between 8.0 A and 18.0 A`],
        correctAnswer: 2,
        explanation: r`Use only the aluminum rows, Trials 2, 4 and 6. 1.2 mm lies between 1.0 mm (4.8 A) and 1.5 mm (10.8 A), so the current is between 4.8 A and 10.8 A. "Between 8.0 A and 18.0 A" uses the copper rows, and "between 10.8 A and 18.0 A" pairs Trial 6 with the copper row printed just above it. "Between 1.2 A and 4.8 A" places 1.2 mm between 0.5 and 1.0 mm.`,
      },
    ],
  },
  [r`A new trial changes two conditions at once, beyond anything tested. How do you predict its result?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Balls were rolled down a ramp and across a floor, and the distance each rolled on the floor was measured.

| Trial | Ramp height (cm) | Ball mass (g) | Distance rolled (cm) |
|---|---|---|---|
| 1 | 10 | 50 | 40 |
| 2 | 20 | 50 | 80 |
| 3 | 30 | 50 | 120 |
| 4 | 30 | 100 | 120 |
| 5 | 30 | 200 | 120 |

If a 150 g ball were rolled from a ramp height of 40 cm, the distance rolled would most likely be:`,
        options: [r`between 80 cm and 120 cm`, r`greater than 120 cm`, r`exactly 120 cm`, r`less than 80 cm`],
        correctAnswer: 1,
        explanation: r`Start from the closest trials, 4 and 5 (30 cm ramp, 120 cm), and change one thing at a time. Raising the ramp increased the distance, and changing the mass had no effect, so a 40 cm ramp gives more than 120 cm. "Exactly 120 cm" looks only at the mass and forgets the higher ramp. The two lower ranges place 40 cm among the tested heights or read the trend backward.`,
      },
      {
        question: r`Paper gliders were launched with a rubber-band launcher, and the distance each flew was measured.

| Trial | Wing span (cm) | Launcher stretch (cm) | Flight distance (m) |
|---|---|---|---|
| 1 | 10 | 10 | 4 |
| 2 | 15 | 10 | 6 |
| 3 | 20 | 10 | 8 |
| 4 | 20 | 15 | 11 |
| 5 | 20 | 20 | 13 |

Which reasoning gives the best prediction for a glider with a 25 cm wing span launched with a 25 cm stretch?`,
        options: [
          r`Start from Trial 5; distance is greater than 13 m`,
          r`Start from Trial 3; distance is between 8 m and 11 m`,
          r`Start from Trial 1; distance is less than 4 m`,
          r`Start from Trial 5; distance is less than 13 m`,
        ],
        correctAnswer: 0,
        explanation: r`Trial 5 is the closest tested glider. A wider wing span gave a longer flight, and a bigger stretch did too, so both changes push the distance above 13 m. Starting from Trial 3 ignores the stretch, and starting from Trial 1 picks the trial least like the new one. "Less than 13 m" reads both trends backward.`,
      },
    ],
  },
  [r`A question gives a table and four graphs. What four checks pick the matching graph?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Different masses of salt were dissolved in equal amounts of water, and the time each sample took to freeze was recorded.

| Salt (g) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Time to freeze (min) | 12 | 16 | 20 | 24 |

Which graph, with time to freeze on the x-axis and mass of salt on the y-axis, best represents the data?`,
        options: [
          r`A straight line through (10, 12) and (40, 24)`,
          r`A straight line through (12, 10) and (24, 40)`,
          r`A straight line through (12, 40) and (24, 10)`,
          r`A curve through (12, 10) that flattens by (24, 40)`,
        ],
        correctAnswer: 1,
        explanation: r`Axes first: time to freeze is on the x-axis, so each point is written (time, salt), giving (12, 10) up to (24, 40). The time rises 4 min for each 10 g, so the points lie on a straight line. (10, 12) and (40, 24) put the variables on the wrong axes, (12, 40) to (24, 10) has the direction reversed, and a flattening curve would need shrinking differences.`,
      },
      {
        question: r`A graph shows a curve that starts at y = 0 when x = 0, rises to a single peak at x = 30, and then falls. Which table of values, for x = 0, 10, 20, 30 and 40, matches the graph?`,
        options: [r`y: 0, 8, 14, 16, 18`, r`y: 0, 12, 18, 10, 4`, r`y: 0, 8, 14, 16, 9`, r`y: 5, 8, 14, 16, 9`],
        correctAnswer: 2,
        explanation: r`0, 8, 14, 16, 9 starts at 0, rises to its largest value, 16, at x = 30, and then falls, which matches every check. 0, 8, 14, 16, 18 never falls, and 0, 12, 18, 10, 4 peaks at x = 20 instead of 30. 5, 8, 14, 16, 9 has the right shape but fails the one-point check, since it starts at 5, not 0.`,
      },
    ],
  },
}
