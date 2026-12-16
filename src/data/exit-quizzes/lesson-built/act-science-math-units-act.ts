/**
 * Exit-quiz pool for the ACT Science Math & Units lesson (units, metric
 * prefixes and scientific notation; ratios, percents and averages; rates,
 * slope and formulas), written from the lesson itself and tagged by exam-yield
 * tier (see ../lesson-built.ts). Every item carries its own data in the stem,
 * needs no calculator, and reuses no table or scenario from the lesson.
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ─────────────── Part 1: Units, prefixes and scientific notation ───────────────
  {
    question: `A geologist recorded the mass of four rock samples.

| Sample | Mass (kg) |
|---|---|
| A | 0.25 |
| B | 1.4 |
| C | 2.0 |
| D | 0.08 |

According to the table, what is the mass of Sample B, in grams?`,
    options: [`0.0014 g`, `14 g`, `140 g`, `1,400 g`],
    correctAnswer: 3,
    explanation: `There are 1,000 g in 1 kg, and a gram is the smaller unit, so multiply: 1.4 × 1,000 = 1,400 g. Dividing by 1,000 instead gives 0.0014 g, which converts in the wrong direction. The values 14 g and 140 g multiply by 10 or by 100 and not by the 1,000 that kilo stands for.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Yeast cells in a flask were counted at four times after the start of an experiment.

| Time (h) | Number of cells |
|---|---|
| 0.5 | 200 |
| 1.0 | 400 |
| 1.5 | 800 |
| 2.0 | 1,600 |

According to the table, how many cells were in the flask 90 minutes after the start of the experiment?`,
    options: [`200`, `400`, `800`, `1,600`],
    correctAnswer: 2,
    explanation: `The table is in hours, so convert: 90 min ÷ 60 = 1.5 h, and the count at 1.5 h is 800. Reading the 1.0 h row treats 90 minutes as about one hour, as if an hour had 100 minutes. Reading the 2.0 h row rounds 1.5 hours up to the next whole hour.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The table gives the average distance of four planets from the star they orbit.

| Planet | Distance from star (km) |
|---|---|
| W | $6 \\times 10^{7}$ |
| X | $1 \\times 10^{8}$ |
| Y | $9 \\times 10^{7}$ |
| Z | $2 \\times 10^{8}$ |

Based on the table, which planet is closest to the star?`,
    options: [`Planet W`, `Planet X`, `Planet Y`, `Planet Z`],
    correctAnswer: 0,
    explanation: `Compare exponents first: W and Y have the lower exponent, 7, so they are closer than X and Z. Between those two, 6 is less than 9, so Planet W is closest. Planet X has the smallest front number, 1, but its exponent of 8 makes it farther than both W and Y.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student measured the mass of five copper samples.

| Sample | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Mass (g) | 19.8 | 20.3 | 20.1 | 19.9 | 20.4 |

The total mass of the five samples is closest to which of the following?`,
    options: [`20 g`, `100 g`, `200 g`, `1,000 g`],
    correctAnswer: 1,
    explanation: `Each mass is about 20 g, so the total is about 5 × 20 = 100 g. The value 20 g is the size of one sample, not the total of five. The values 200 g and 1,000 g come from misplacing the decimal point or multiplying by too large a number.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Air samples were taken at four sites, and the pollen grains in each were counted.

| Site | Pollen grains per m³ of air |
|---|---|
| 1 | $4.2 \\times 10^{3}$ |
| 2 | $9.5 \\times 10^{2}$ |
| 3 | $1.1 \\times 10^{4}$ |
| 4 | $6.0 \\times 10^{3}$ |

Which of the following lists the sites in order from the fewest pollen grains per m³ to the most?`,
    options: [`2, 1, 4, 3`, `2, 4, 1, 3`, `3, 1, 4, 2`, `3, 4, 1, 2`],
    correctAnswer: 0,
    explanation: `Order by exponent first: Site 2 (10²) is lowest and Site 3 (10⁴) is highest. Sites 1 and 4 share 10³, and 4.2 is less than 6.0, so the order is 2, 1, 4, 3. The order 3, 1, 4, 2 ranks by front numbers alone and ignores the exponents. The order 3, 4, 1, 2 runs from most to fewest.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Four students each measured the length of a different metal rod and recorded it in a different unit.

| Rod | Recorded length |
|---|---|
| A | 0.45 m |
| B | 0.0005 km |
| C | 410 mm |
| D | 38 cm |

Based on the table, which rod is the longest?`,
    options: [`Rod A`, `Rod B`, `Rod C`, `Rod D`],
    correctAnswer: 1,
    explanation: `Put every length in one unit, such as centimeters: A is 45 cm, B is 0.0005 × 1,000 m = 0.5 m = 50 cm, C is 41 cm, and D is 38 cm. Rod B is longest even though its recorded number is the smallest. Rod C has the largest recorded number, but only because millimeters are the smallest unit used.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A student found the mass and the volume of four mineral samples. Density equals mass divided by volume.

| Sample | Mass (g) | Volume (cm³) |
|---|---|---|
| 1 | 61.2 | 19.8 |
| 2 | 39.7 | 20.1 |
| 3 | 24.6 | 4.9 |
| 4 | 88.9 | 11.2 |

Which sample has a density closest to 8 g/cm³?`,
    options: [`Sample 1`, `Sample 2`, `Sample 3`, `Sample 4`],
    correctAnswer: 3,
    explanation: `Round and divide: Sample 1 is about 60 ÷ 20 = 3, Sample 2 is about 40 ÷ 20 = 2, Sample 3 is about 25 ÷ 5 = 5, and Sample 4 is about 88 ÷ 11 = 8 g/cm³. Sample 4 is the match. Sample 1 comes from guessing by a large mass alone, and Sample 3 from guessing by a small volume alone, without dividing.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The number of bacteria in a culture was estimated every 2 hours.

| Time (h) | Bacteria per mL |
|---|---|
| 0 | $5 \\times 10^{3}$ |
| 2 | $2 \\times 10^{4}$ |
| 4 | $8 \\times 10^{4}$ |
| 6 | $3.2 \\times 10^{5}$ |

Based on the table, during each 2-hour interval the number of bacteria per mL was multiplied by:`,
    options: [`0.4`, `4`, `10`, `40`],
    correctAnswer: 1,
    explanation: `Write the values out: 5,000, then 20,000, then 80,000, then 320,000. Each is 4 times the one before. The value 0.4 divides the front numbers of the first two rows (2 ÷ 5) and ignores the change in exponent. The value 10 uses the change in exponent from 10³ to 10⁴ and ignores the front numbers.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table gives the mass of two kinds of particle found in a soil sample.

| Particle | Mass (kg) |
|---|---|
| Dust grain | $6 \\times 10^{-9}$ |
| Sand grain | $3 \\times 10^{-6}$ |

Based on the table, the mass of the sand grain is how many times the mass of the dust grain?`,
    options: [`0.002`, `50`, `500`, `2,000`],
    correctAnswer: 2,
    explanation: `Divide sand by dust: 3 ÷ 6 = 0.5, and the exponents give -6 - (-9) = 3, so the ratio is 0.5 × 1,000 = 500. The value 2,000 divides the front numbers the wrong way round (6 ÷ 3) while keeping 10³. The value 0.002 divides dust by sand, which answers the opposite question.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Three drip emitters in an irrigation study released water at the constant rates shown.

| Emitter | Flow rate (mL/s) |
|---|---|
| A | 2 |
| B | 5 |
| C | 8 |

Based on the table, how much water does Emitter B release in 1 hour?`,
    options: [`0.3 L`, `5 L`, `18 L`, `300 L`],
    correctAnswer: 2,
    explanation: `One hour is 60 × 60 = 3,600 s, so Emitter B releases 5 × 3,600 = 18,000 mL, and 18,000 mL ÷ 1,000 = 18 L. The value 0.3 L uses only 60 s, which is one minute and not one hour. The value 300 L multiplies 5 by 60 and calls the result liters with no conversion from milliliters.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `The table gives a typical wavelength for three colors of visible light. One nanometer (nm) equals $10^{-9}$ m.

| Color | Wavelength (m) |
|---|---|
| Violet | $4.0 \\times 10^{-7}$ |
| Green | $5.5 \\times 10^{-7}$ |
| Red | $7.0 \\times 10^{-7}$ |

A laser emits light with a wavelength of 550 nm. Based on the table, the laser's light is which color?`,
    options: [`Violet`, `Green`, `Red`, `None of the three`],
    correctAnswer: 1,
    explanation: `Convert: 550 nm = 550 × 10⁻⁹ m, and moving the decimal point two places gives 5.5 × 10⁻⁷ m, the value for green. Deciding that none of the colors match comes from comparing 550 with the front numbers 4.0, 5.5 and 7.0 without converting. Red comes from picking the largest table value to go with a large-looking number.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },

  // ─────────────── Part 2: Ratios, percents and averages ───────────────
  {
    question: `A 200 g soil sample was separated into its three components.

| Component | Mass (g) |
|---|---|
| Sand | 90 |
| Silt | 60 |
| Clay | 50 |

According to the table, what percent of the sample's mass was clay?`,
    options: [`4%`, `25%`, `33%`, `50%`],
    correctAnswer: 1,
    explanation: `Percent is part ÷ whole × 100: 50 ÷ 200 = 1 ÷ 4 = 25%. The value 50% reads the mass in grams as if it were already a percent. The value 33% compares the clay with the other 150 g and not with the whole sample, and 4% divides the whole by the part.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A rubber ball was dropped from the same height three times, and the height of its first bounce was recorded.

| Trial | 1 | 2 | 3 |
|---|---|---|---|
| Bounce height (cm) | 40 | 46 | 49 |

What was the average bounce height for the three trials?`,
    options: [`9 cm`, `44.5 cm`, `45 cm`, `46 cm`],
    correctAnswer: 2,
    explanation: `Add and divide by the number of trials: 40 + 46 + 49 = 135, and 135 ÷ 3 = 45 cm. The value 46 cm is the middle reading, which is not the mean here. The value 44.5 cm averages only the lowest and highest readings, and 9 cm is the gap between them.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The table gives the mass of sugar in 100 mL of each of four drinks.

| Drink | Sugar (g per 100 mL) |
|---|---|
| Juice | 12 |
| Soda | 11 |
| Tea | 8 |
| Milk | 5 |

Based on the table, what mass of sugar is in 250 mL of the tea?`,
    options: [`20 g`, `27.5 g`, `30 g`, `2,000 g`],
    correctAnswer: 0,
    explanation: `The table value is per 100 mL, and 250 mL is 2.5 times that amount, so the tea holds 8 × 2.5 = 20 g of sugar. The values 27.5 g and 30 g scale the soda row and the juice row instead of the tea row. The value 2,000 g multiplies 8 by 250 and forgets the "per 100 mL" basis.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A sealed balloon was moved from a cold room to a warm room.

| Room temperature (°C) | Balloon volume (L) |
|---|---|
| 10 | 2.0 |
| 40 | 2.5 |

Based on the table, by what percent did the volume of the balloon increase?`,
    options: [`20%`, `25%`, `50%`, `125%`],
    correctAnswer: 1,
    explanation: `The change is 2.5 - 2.0 = 0.5 L and the starting volume is 2.0 L, so 0.5 ÷ 2.0 = 25%. Dividing by the ending volume, 2.5 L, gives 20%. The value 50% reads the 0.5 L change as a percent, and 125% is the new volume as a percent of the old, not the increase.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A high-speed camera was used to count the wingbeats of four insect species.

| Species | Wingbeats counted | Time filmed (s) |
|---|---|---|
| 1 | 120 | 5 |
| 2 | 400 | 8 |
| 3 | 80 | 10 |
| 4 | 270 | 5 |

Which species had the greatest number of wingbeats per second?`,
    options: [`Species 1`, `Species 2`, `Species 3`, `Species 4`],
    correctAnswer: 3,
    explanation: `Divide wingbeats by seconds: 24, 50, 8 and 54 per second, so Species 4 is fastest. Species 2 has the largest count, 400, but it was filmed for 8 s, which gives only 50 per second. Species 3 was filmed longest, and a longer time lowers the rate; it does not raise it.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A block of ice was left on a balance in a warm room.

| Time (min) | Mass of ice (g) |
|---|---|
| 0 | 250 |
| 10 | 200 |
| 20 | 160 |

Based on the table, by what percent did the mass of the ice decrease from 10 min to 20 min?`,
    options: [`16%`, `20%`, `25%`, `40%`],
    correctAnswer: 1,
    explanation: `The change is 200 - 160 = 40 g, and the starting value for this interval is 200 g, so 40 ÷ 200 = 20%. Dividing by the ending mass, 160 g, gives 25%, and dividing by the mass at 0 min, 250 g, gives 16%. The value 40% reads the 40 g change as a percent.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Magnesium ribbon was burned in air, and the white magnesium oxide that formed was collected and weighed.

| Mass of magnesium burned (g) | Mass of magnesium oxide formed (g) |
|---|---|
| 1.2 | 2.0 |
| 2.4 | 4.0 |
| 3.6 | 6.0 |

If 6.0 g of magnesium had been burned in the same way, the mass of magnesium oxide formed would most likely have been:`,
    options: [`3.6 g`, `6.8 g`, `8.0 g`, `10.0 g`],
    correctAnswer: 3,
    explanation: `The two masses are proportional: 6.0 g is 5 times 1.2 g, so the oxide is 5 × 2.0 = 10.0 g. The value 6.8 g adds the 0.8 g gap from the first row, but a proportion scales by multiplying. The value 8.0 g is the oxide for the next row in the pattern (4.8 g of magnesium), and 3.6 g reads the table backward.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student timed how long a tablet took to dissolve in four trials. The average time for the four trials was 12 s.

| Trial | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Time to dissolve (s) | 10 | 11 | 14 | ? |

What was the time to dissolve in Trial 4?`,
    options: [`11.7 s`, `12 s`, `13 s`, `48 s`],
    correctAnswer: 2,
    explanation: `An average of 12 s over four trials means the times total 12 × 4 = 48 s. The first three total 35 s, so Trial 4 took 48 - 35 = 13 s. The value 12 s assumes the missing trial equals the average, and 11.7 s is the mean of the three known trials. The value 48 s is the total for all four trials.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Four groups of seeds were planted in different soils.

| Group | Seeds planted | Seeds germinated |
|---|---|---|
| A | 40 | 30 |
| B | 60 | 42 |
| C | 25 | 20 |
| D | 50 | 36 |

A student claims that Group B had the highest germination rate (the percent of planted seeds that germinated). Do the data support this claim?`,
    options: [
      `Yes, because Group B had the most seeds germinate (42)`,
      `Yes, because Group B's rate of 70% was the highest`,
      `No, because Group A's rate of 75% was the highest`,
      `No, because Group C's rate of 80% was the highest`,
    ],
    correctAnswer: 3,
    explanation: `The rates are 30 ÷ 40 = 75%, 42 ÷ 60 = 70%, 20 ÷ 25 = 80%, and 36 ÷ 50 = 72%, so Group C is highest. Group B has the largest count only because it had the most seeds planted; a count is not a rate. Group A's 75% does beat Group B, but it is not the highest of the four.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `The populations of two species in a forest reserve were estimated in two years.

| Species | Population in 2000 | Population in 2020 |
|---|---|---|
| Deer | 200 | 300 |
| Fox | 20 | 40 |

Which statement about the change from 2000 to 2020 is supported by the table?`,
    options: [
      `Deer had the greater increase in number; foxes had the greater percent increase.`,
      `Foxes had the greater increase in number; deer had the greater percent increase.`,
      `Deer had both the greater increase in number and the greater percent increase.`,
      `Foxes had both the greater increase in number and the greater percent increase.`,
    ],
    correctAnswer: 0,
    explanation: `Deer rose by 100 animals, which is 100 ÷ 200 = 50%. Foxes rose by only 20 animals, but 20 ÷ 20 = 100%. So deer lead in number and foxes lead in percent. Giving both to the deer assumes that the larger change in number must also be the larger percent change, which ignores the very different starting values.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Four salt solutions were prepared by dissolving salt in water.

| Solution | Salt (g) | Water (g) |
|---|---|---|
| 1 | 20 | 80 |
| 2 | 20 | 100 |
| 3 | 10 | 90 |
| 4 | 25 | 75 |

In which solution does salt make up 20% of the total mass of the solution?`,
    options: [`Solution 1`, `Solution 2`, `Solution 3`, `Solution 4`],
    correctAnswer: 0,
    explanation: `The whole is salt plus water. Solution 1 has 20 g of salt in 20 + 80 = 100 g of solution, which is 20%. Solution 2 is the usual wrong pick: 20 ÷ 100 looks like 20%, but its total mass is 120 g, so it is about 17% salt. Solutions 3 and 4 are 10% and 25% salt.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ─────────────── Part 3: Rates, slope and formulas ───────────────
  {
    question: `A tank was filled from a hose at a constant rate.

| Time (min) | Water in tank (L) |
|---|---|
| 0 | 10 |
| 5 | 40 |

Based on the table, at what rate did water enter the tank?`,
    options: [`2 L/min`, `6 L/min`, `8 L/min`, `30 L/min`],
    correctAnswer: 1,
    explanation: `Rate is change ÷ time: (40 - 10) ÷ 5 = 30 ÷ 5 = 6 L/min. The value 8 L/min divides the final reading, 40 L, by 5 and ignores the 10 L already in the tank. The value 30 is the change with no division by time, and 2 L/min divides the starting amount by 5.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A passage states that the work done on an object is $W = Fd$, where $F$ is the force in newtons (N), $d$ is the distance moved in meters, and $W$ is in joules (J).

A student pushes a box with a force of 20 N across a distance of 3 m. How much work does the student do on the box?`,
    options: [`6.7 J`, `17 J`, `23 J`, `60 J`],
    correctAnswer: 3,
    explanation: `Substitute into the formula: W = 20 × 3 = 60 J. The value 23 J adds the two numbers and 17 J subtracts them, but letters written side by side in a formula are multiplied. The value 6.7 J divides the force by the distance.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A graph shows the distance a toy cart has rolled (m, y-axis) against time (s, x-axis). The graph is a straight line that passes through the points (0, 0) and (4, 12).

Based on the graph, what is the speed of the cart?`,
    options: [`3 m/s`, `8 m/s`, `16 m/s`, `48 m/s`],
    correctAnswer: 0,
    explanation: `Speed is the slope of the line: change in distance ÷ change in time = 12 ÷ 4 = 3 m/s. The value 48 multiplies the two coordinates when a rate needs division. The values 8 and 16 subtract or add the coordinates of one point, which mixes meters with seconds.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A graph shows the temperature of a liquid (°C, y-axis) against heating time (min, x-axis). The graph is a straight line from the point (0, 20) to the point (8, 60).

Based on the graph, at what rate did the temperature of the liquid rise?`,
    options: [`2.5 °C/min`, `5 °C/min`, `7.5 °C/min`, `40 °C/min`],
    correctAnswer: 1,
    explanation: `Slope is change in y ÷ change in x: (60 - 20) ÷ (8 - 0) = 40 ÷ 8 = 5 °C/min. The value 7.5 divides the final temperature, 60, by 8, which ignores that the liquid started at 20°C. The value 2.5 divides the starting temperature by 8, and 40 is the change with no division.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A passage states that the voltage across a resistor is $V = IR$, where $I$ is the current in amperes (A), $R$ is the resistance in ohms (Ω), and $V$ is in volts (V).

A 9 V battery connected to a resistor produces a current of 0.3 A. What is the resistance of the resistor?`,
    options: [`0.03 Ω`, `2.7 Ω`, `8.7 Ω`, `30 Ω`],
    correctAnswer: 3,
    explanation: `Put in the known values: 9 = 0.3 × R, so R = 9 ÷ 0.3 = 90 ÷ 3 = 30 Ω. The value 2.7 Ω multiplies 9 by 0.3, which treats the resistance as if it were the voltage. The value 0.03 Ω divides the current by the voltage, and 8.7 Ω subtracts.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Water was pumped out of a barrel at a constant rate, and the depth of the water was recorded.

| Time (h) | Depth of water (cm) |
|---|---|
| 0 | 90 |
| 3 | 72 |
| 6 | 54 |

Based on the table, how long after the start will the barrel be empty?`,
    options: [`5 h`, `9 h`, `15 h`, `30 h`],
    correctAnswer: 2,
    explanation: `The depth falls 18 cm every 3 h, a rate of 6 cm/h, so emptying 90 cm takes 90 ÷ 6 = 15 h. The value 5 h treats the 18 cm drop as happening every hour. The value 9 h is the time still needed after the 6 h reading (54 ÷ 6), not the time from the start, and 30 h divides 90 by the 3 h row spacing.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A passage states that the heat absorbed by a sample is $Q = mc\\Delta T$, where $m$ is the mass in grams, $c$ is the specific heat in J/(g·°C), $\\Delta T$ is the change in temperature in °C, and $Q$ is in joules (J). The specific heat of water is about 4 J/(g·°C).

A 50 g sample of water is heated from 20°C to 30°C. About how much heat does the water absorb?`,
    options: [`200 J`, `500 J`, `2,000 J`, `6,000 J`],
    correctAnswer: 2,
    explanation: `The temperature change is 30 - 20 = 10°C, so Q = 50 × 4 × 10 = 2,000 J. The value 6,000 J uses the final temperature, 30, in place of the change. The value 500 J leaves out the specific heat, and 200 J leaves out the temperature change.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A graph shows the distance a runner has covered (m, y-axis) against time (s, x-axis). The graph is made of three straight segments: from (0, 0) to (10, 40), from (10, 40) to (30, 160), and from (30, 160) to (40, 180).

Based on the graph, what was the runner's average speed for the entire 40 s?`,
    options: [`4.0 m/s`, `4.5 m/s`, `6.0 m/s`, `12.0 m/s`],
    correctAnswer: 1,
    explanation: `Average speed for the whole run is total distance ÷ total time: 180 ÷ 40 = 4.5 m/s. The three segments have speeds of 4, 6 and 2 m/s; averaging those gives 4.0 m/s, which is wrong because the middle segment lasts twice as long as the others. The value 6.0 m/s is the fastest segment alone, and 12.0 adds the three speeds.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A passage states that the kinetic energy of a moving object is $KE = \\frac{1}{2}mv^{2}$, where $m$ is the object's mass and $v$ is its speed.

Ball A and Ball B roll across a table. Ball B has half the mass of Ball A and twice the speed of Ball A. Compared with the kinetic energy of Ball A, the kinetic energy of Ball B is:`,
    options: [`half as great`, `the same`, `2 times as great`, `4 times as great`],
    correctAnswer: 2,
    explanation: `Halving the mass multiplies the energy by one half. Doubling the speed multiplies it by 2² = 4, because the speed is squared. Together: one half × 4 = 2 times. Answering "the same" lets the half and the double cancel, which forgets the exponent. Answering 4 times uses the speed and ignores the smaller mass.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A graph shows mass (g, y-axis) against volume (cm³, x-axis) for samples of two liquids. Both graphs are straight lines through (0, 0). The line for Liquid X passes through (50, 40), and the line for Liquid Y passes through (20, 30). The slope of each line equals the density of that liquid.

On the same graph, the line for a third liquid with a density of 1.0 g/cm³ would be:`,
    options: [
      `between the lines for the two liquids`,
      `steeper than the lines for both liquids`,
      `less steep than the lines for both liquids`,
      `identical to the line for Liquid X`,
    ],
    correctAnswer: 0,
    explanation: `The slopes are 40 ÷ 50 = 0.8 g/cm³ for Liquid X and 30 ÷ 20 = 1.5 g/cm³ for Liquid Y. A slope of 1.0 lies between them, so the new line is steeper than X's and less steep than Y's. Calling it steeper than both compares 1.0 only with Liquid X's 0.8, and calling it less steep than both compares it only with Liquid Y's 1.5. Liquid X's point (50, 40) has the larger numbers, but its slope is the smaller one.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A passage states that the intensity of light on a surface is $I = \\frac{P}{A}$, where $P$ is the light power reaching the surface in watts (W), $A$ is the lit area in m², and $I$ is in W/m².

| Lamp | Power reaching surface (W) | Lit area (m²) |
|---|---|---|
| 1 | 200 | 0.5 |
| 2 | 300 | 1.0 |
| 3 | 450 | 1.5 |
| 4 | 100 | 0.2 |

Based on the formula and the table, which lamp produces the greatest light intensity on its surface?`,
    options: [`Lamp 1`, `Lamp 2`, `Lamp 3`, `Lamp 4`],
    correctAnswer: 3,
    explanation: `Divide power by area: Lamp 1 gives 200 ÷ 0.5 = 400, Lamp 2 gives 300, Lamp 3 gives 450 ÷ 1.5 = 300, and Lamp 4 gives 100 ÷ 0.2 = 500 W/m². Lamp 4 is greatest even though its power is the lowest, because its light falls on the smallest area. Lamp 3 comes from choosing the largest power without dividing, and Lamp 1 from stopping before Lamp 4 is worked out.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `Gold leaf is gold hammered into an extremely thin sheet.

| Quantity | Value |
|---|---|
| Density of gold | about 20 g/cm³ |
| Thickness of the leaf | $1 \\times 10^{-5}$ cm |

Based on the table, 2 g of gold can be hammered into gold leaf with an area of about how many square meters? (1 m = 100 cm)`,
    options: [`0.01 m²`, `1 m²`, `100 m²`, `10,000 m²`],
    correctAnswer: 1,
    explanation: `The volume is 2 ÷ 20 = 0.1 cm³. Area is volume divided by thickness: 0.1 ÷ 0.00001 = 10,000 cm². A square meter is 100 cm by 100 cm, or 10,000 cm², so the area is 1 m². Stopping before the unit change gives 10,000, and dividing by 100 only once gives 100. Dividing by 100 three times gives 0.01.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A pump delivers a drug solution to a patient with a mass of 60 kg.

| Quantity | Value |
|---|---|
| Concentration of the drug | 4 mg/mL |
| Rate of the pump | 0.5 mL/min |

Based on the table, how many micrograms (µg) of the drug does the patient receive per kilogram of body mass each hour? (1 mg = 1,000 µg)`,
    options: [`2`, `33`, `2,000`, `120,000`],
    correctAnswer: 2,
    explanation: `The pump gives 4 × 0.5 = 2 mg per minute, which is 120 mg per hour. Divided by 60 kg, that is 2 mg, or 2,000 µg, per kilogram each hour. Leaving the answer in milligrams gives 2. Using one minute instead of one hour gives 2,000 ÷ 60, or about 33. Leaving out the body mass gives 120,000.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Biologists estimated the number of deer per km² in the two habitats that make up a park.

| Year | Forest area (km²) | Deer per km² of forest | Meadow area (km²) | Deer per km² of meadow |
|---|---|---|---|---|
| 2000 | 40 | 10 | 60 | 5 |
| 2020 | 20 | 12 | 80 | 6 |

For the park as a whole, the number of deer per km² from 2000 to 2020:`,
    options: [`rose by about 3%`, `rose by 20%`, `rose by 40%`, `fell by about 3%`],
    correctAnswer: 0,
    explanation: `The share of each habitat changed, so find the totals. In 2000 there were 40 × 10 + 60 × 5 = 700 deer, or 7.0 per km². In 2020 there were 20 × 12 + 80 × 6 = 720 deer on the same 100 km², or 7.2 per km², a rise of about 3%. Each habitat's density rose by 20%, but the park now has less of the crowded habitat. Adding the two 20% rises gives 40%. Dividing the change the wrong way around, as 7.0 - 7.2, gives a fall.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When two samples of water are mixed and no heat escapes, the heat lost by the warmer sample equals the heat gained by the cooler one. For water, heat is proportional to mass times change in temperature.

| Sample | Mass (g) | Starting temperature (°C) |
|---|---|---|
| Cool water | 300 | 20 |
| Hot water | 100 | 80 |

After the samples are mixed, the temperature will be closest to:`,
    options: [`27°C`, `35°C`, `50°C`, `65°C`],
    correctAnswer: 1,
    explanation: `There is 3 times as much cool water, so it changes one-third as much as the hot water does. The 60°C gap splits 3 to 1: the hot water drops 45°C and the cool water rises 15°C, and both reach 35°C. Check: 300 × 15 = 100 × 45. A plain average of 20 and 80 gives 50°C and ignores the masses, and reversing the masses gives 65°C. Dividing 80 by 3 gives about 27°C.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The period of a pendulum, the time for one full swing, is $T = 2\\pi\\sqrt{\\frac{L}{g}}$, where $L$ is the length of the pendulum and $g$ is the acceleration due to gravity.

A pendulum has a period of 2 s on Earth. On a moon where $g$ is one-fourth of its value on Earth, a pendulum 4 times as long would have a period of:`,
    options: [`2 s`, `4 s`, `8 s`, `32 s`],
    correctAnswer: 2,
    explanation: `The fraction under the root has a top 4 times as large and a bottom one-fourth as large, so it becomes 16 times as large. The square root of 16 is 4, and 4 × 2 = 8 s. Skipping the square root gives 32 s. Letting the two changes cancel gives 2 s, but a smaller g makes the period longer, not shorter. Counting only one of the two changes gives 4 s.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A graph shows speed (m/s, y-axis) against time (s, x-axis) for two cyclists on the same road. At 0 s Cyclist 2 passes Cyclist 1, who is just starting to move, and both ride in the same direction. The line for Cyclist 1 rises straight from (0, 0) to (4, 8) and then stays level at 8 m/s. The line for Cyclist 2 is level at 6 m/s the whole time. The distance covered by a cyclist equals the area under that cyclist's line.

At about what time does Cyclist 1 catch up with Cyclist 2?`,
    options: [`2.7 s`, `3 s`, `4 s`, `8 s`],
    correctAnswer: 3,
    explanation: `Catching up means equal distances, which are equal areas. At 4 s Cyclist 1 has covered ½ × 4 × 8 = 16 m and Cyclist 2 has covered 24 m, so Cyclist 1 is 8 m behind. After that Cyclist 1 gains 8 - 6 = 2 m each second and needs 4 more seconds: 8 s. The lines cross at 3 s, but that is when the speeds are equal. At 4 s Cyclist 1 reaches top speed, and 2.7 s is how long Cyclist 2 takes to ride 16 m.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A patient's body contains 5 L of blood. The safe limit for lead is 5 micrograms (µg) per deciliter (dL) of blood. A 2 mL sample of the patient's blood contains 0.16 µg of lead. A treatment removes 60 µg of lead from the blood each day.

About how many days of treatment will bring the patient's blood down to the safe limit? (1 L = 10 dL; 1 dL = 100 mL)`,
    options: [`0.25`, `2.5`, `4.2`, `6.7`],
    correctAnswer: 1,
    explanation: `First put the sample in the units of the limit: 0.16 µg in 2 mL is 8 µg in 100 mL, or 8 µg/dL. That is 3 µg/dL over the limit. The patient has 50 dL of blood, so 150 µg must be removed, which takes 150 ÷ 60 = 2.5 days. Removing all of the lead, 400 µg, would take 6.7 days. Using the limit itself, 5 µg/dL, as the amount to remove gives 4.2, and using 5 in place of 50 dL gives 0.25.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Figure 1 is a graph of the percent of Salt K in a solution, by mass, on the x-axis against the freezing point of the solution (°C) on the y-axis. Its curve passes through (10, −6), (15, −10), (20, −16) and (30, −34).

A student mixes 300 g of a solution that is 10% Salt K with 100 g of a solution that is 30% Salt K. Based on Figure 1, the mixture will freeze at about:`,
    options: [`−10°C`, `−13°C`, `−16°C`, `−20°C`],
    correctAnswer: 0,
    explanation: `Find the percent in the mixture before using the graph. It holds 30 g + 30 g = 60 g of salt in 400 g of solution, which is 15%, and the curve gives −10°C there. Averaging 10% and 30% as if the masses were equal gives 20% and −16°C. Averaging the two freezing points gives −20°C, or −13°C if the masses are counted, but freezing point is not a straight-line function of the percent, so it cannot be averaged.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A passage states that the electric force between two charged objects is $F = k\\frac{q_1 q_2}{r^{2}}$, where $q_1$ and $q_2$ are the charges, $r$ is the distance between the objects, and $k$ is a constant.

Figure 1 is a graph of $r$ (cm) on the x-axis against $F$ (units) on the y-axis for Objects 1 and 2. The curve passes through (1, 144), (2, 36), (3, 16), (4, 9) and (6, 4). Objects 3 and 4 each have twice the charge of Objects 1 and 2.

Based on the passage and Figure 1, at what distance is the force between Objects 3 and 4 equal to 36 units?`,
    options: [`1 cm`, `2 cm`, `4 cm`, `6 cm`],
    correctAnswer: 2,
    explanation: `Doubling both charges makes the force 4 times as large at every distance. Objects 3 and 4 therefore have a force of 36 units where Objects 1 and 2 would have 36 ÷ 4 = 9 units, and the curve gives 9 at 4 cm. Reading 36 straight from the graph gives 2 cm, which ignores the larger charges. Multiplying 36 by 4 instead of dividing gives 144 and 1 cm. The distance 6 cm goes with 4 units, the factor and not a force for this pair.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A passage states that the drag force on a falling object is $F = CAv^{2}$, where $A$ is the area of the object in m², $v$ is its speed in m/s, and $F$ is the force in kg·m/s².

For the units to agree, the units of $C$ must be:`,
    options: [`kg/m`, `kg/m³`, `kg·m³`, `kg/(m²·s)`],
    correctAnswer: 1,
    explanation: `Solve for C: C = F ÷ (Av²). The units of Av² are m² × m²/s² = m⁴/s². Dividing kg·m/s² by m⁴/s² cancels the s² and leaves kg/m³. Leaving the area out of the division gives kg/m. Turning the powers of m over gives kg·m³, and forgetting to square the speed gives kg/(m²·s).`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `Cells of a certain kind are shaped like cubes that measure 10 micrometers (µm) along each edge. One milliliter (mL) is the volume of a cube that measures 1 cm along each edge.

| Unit | Equal to |
|---|---|
| 1 cm | $1 \\times 10^{-2}$ m |
| 1 µm | $1 \\times 10^{-6}$ m |

About how many of these cells, packed with no space between them, would fill 1 mL?`,
    options: [`$1 \\times 10^{3}$`, `$1 \\times 10^{6}$`, `$1 \\times 10^{9}$`, `$1 \\times 10^{12}$`],
    correctAnswer: 2,
    explanation: `Since 1 cm is $10^{4}$ µm, a row 1 cm long holds $10^{4} \\div 10 = 10^{3}$ cells. The cube is $10^{3}$ cells long, wide and high, so it holds $10^{9}$ cells. The value $10^{3}$ is one row, $10^{6}$ is one flat layer, and $10^{12}$ is the number of cubes only 1 µm along each edge.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A storm dropped rain to a depth of 5 mm over a town with an area of 2 km². The town's swimming pool holds 2,500 m³ of water.

The rain that fell on the town would fill the pool about how many times? (1 km = 1,000 m; 1 m = 1,000 mm)`,
    options: [`0.004`, `0.4`, `4`, `400`],
    correctAnswer: 2,
    explanation: `A square 1 km on each side is 1,000 m by 1,000 m, so 2 km² is 2,000,000 m². The depth is 0.005 m, so the volume is 2,000,000 × 0.005 = 10,000 m³, enough to fill the pool 4 times. The value 0.004 comes from using 1 km² = 1,000 m². The value 400 comes from using 0.5 m for the depth, and 0.4 comes from using 0.0005 m.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Fresh berries are 90% water by mass. They are dried until they are 80% water by mass. Only water is lost.

What is the mass of the dried berries made from 100 g of fresh berries?`,
    options: [`50 g`, `80 g`, `89 g`, `90 g`],
    correctAnswer: 0,
    explanation: `The solid part does not change: 10 g in the fresh berries and 10 g in the dried ones. After drying, the solid is 100% − 80% = 20% of the mass, so the total mass is 10 ÷ 0.20 = 50 g. The value 90 g takes away 10% of the mass because the water percent fell by 10. The value 80 g reads 80% as the part of the mass that is left, and 89 g divides 80 by 0.90.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The table gives the greatest mass of water vapor that air can hold. Relative humidity is the mass of water vapor in the air divided by this greatest mass, written as a percent.

| Temperature (°C) | Greatest mass of water vapor (g per m³ of air) |
|---|---|
| 10 | 9 |
| 20 | 17 |
| 30 | 30 |

Outdoor air at 10°C and 100% relative humidity fills a room with a volume of 50 m³ and is warmed to 30°C. What mass of water vapor must be added to the room to bring its relative humidity to 60%?`,
    options: [`270 g`, `450 g`, `900 g`, `1,050 g`],
    correctAnswer: 1,
    explanation: `Warming the air does not change the 9 g of vapor in each cubic meter. At 30°C, a relative humidity of 60% means 0.60 × 30 = 18 g per cubic meter, so 9 g must be added to each, or 450 g for 50 m³. The value 900 g forgets the vapor that is already there. The value 1,050 g would bring the air to 100%, and 270 g takes 60% of 9 g instead of 60% of 30 g.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The period T of a pendulum is the time for one full swing. Figure 1 is a graph of the length of a pendulum, L (m), on the x-axis against $T^{2}$ (s²) on the y-axis. The line is straight and passes through (0, 0) and (1, 4).

Based on Figure 1, how long would a pendulum with a length of 2.25 m take to make 10 full swings?`,
    options: [`20 s`, `30 s`, `45 s`, `90 s`],
    correctAnswer: 1,
    explanation: `The line shows $T^{2} = 4L$. For L = 2.25 m, $T^{2}$ = 9 s², so T = 3 s and 10 swings take 30 s. The value 90 s reads the y-axis as T instead of $T^{2}$. The value 45 s starts from the correct 2 s period at 1 m but then treats T as proportional to L. The value 20 s is the time for the 1 m pendulum.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Sound levels are given in decibels (dB). Each time the intensity of a sound is multiplied by 10, its level rises by 10 dB. Each time the intensity is multiplied by 2, its level rises by about 3 dB. The intensity of the sound from a machine is proportional to $\\frac{1}{d^{2}}$, where d is the distance from the machine.

One machine has a level of 80 dB at a distance of 10 m. About what level would 4 of these machines, all running together at the same spot, have at a distance of 20 m?`,
    options: [`74 dB`, `80 dB`, `86 dB`, `92 dB`],
    correctAnswer: 1,
    explanation: `Work with intensity. Four machines multiply it by 4, and doubling the distance divides it by 4, so the intensity and the level are the same as at first: 80 dB. The value 86 dB counts the four machines (two doublings, 3 + 3) but not the distance, and 74 dB counts the distance but not the extra machines. The value 92 dB adds both changes instead of letting them cancel.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A car can go around a flat curve without sliding as long as the force it needs, $F = \\frac{mv^{2}}{r}$, is no greater than the friction force on its tires. Here m is the mass of the car, v is its speed and r is the radius of the curve. The greatest friction force on a wet road is half of what it is on a dry road.

On a dry road, the greatest safe speed on a curve with a radius of 50 m is 20 m/s. On a wet road, the greatest safe speed for the same car on a curve with a radius of 200 m is closest to:`,
    options: [`14 m/s`, `20 m/s`, `28 m/s`, `40 m/s`],
    correctAnswer: 2,
    explanation: `Rearranged, $v^{2} = \\frac{Fr}{m}$. The force is half as large and the radius is 4 times as large, so $v^{2}$ is 2 times as large: 2 × 400 = 800, and v is about 28 m/s. The value 40 m/s doubles v itself, or leaves out the wet road. The value 14 m/s counts the wet road but not the larger radius. The value 20 m/s takes the square root of the radius change but not of the force change.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-math-units-act')
