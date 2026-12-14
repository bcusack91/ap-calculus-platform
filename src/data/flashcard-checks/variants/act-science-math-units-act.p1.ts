import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-math-units-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A table column reads 'Length (cm)' and the question asks about a wire 'longer than 2 m'. What do you do before you compare, and which way does the number move?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Scientists measured how far four glaciers had retreated since 1990.

| Glacier | Retreat since 1990 (m) |
|---|---|
| A | 450 |
| B | 1,250 |
| C | 2,800 |
| D | 90 |

Which glacier retreated more than 1 km but less than 2 km?`,
        options: [r`Glacier B`, r`Glacier A`, r`Glacier C`, r`Glacier D`],
        correctAnswer: 0,
        explanation: r`The table is in meters, the smaller unit, so multiply the limits: 1 km = 1,000 m and 2 km = 2,000 m. Only Glacier B (1,250 m) falls between them. Glacier C, at 2.8 km, is past the upper limit, and Glaciers A and D are both under 1 km.`,
      },
      {
        question: r`The table gives the mass of four fish caught in a lake survey.

| Fish | Mass (kg) |
|---|---|
| Trout | 1.8 |
| Bass | 0.9 |
| Pike | 3.5 |
| Perch | 0.35 |

Which of the following correctly gives one fish's mass in grams?`,
        options: [r`Pike, 350 g`, r`Trout, 180 g`, r`Perch, 3,500 g`, r`Bass, 900 g`],
        correctAnswer: 3,
        explanation: r`A gram is the smaller unit, so multiply kilograms by 1,000: the bass is 0.9 × 1,000 = 900 g. The pike is 3,500 g and the trout 1,800 g, so 350 g and 180 g multiply by only 100. The perch is 350 g, so 3,500 g multiplies by 10,000.`,
      },
      {
        question: r`A biology class looked up the typical diameter of four kinds of human cell.

| Cell | Diameter (μm) |
|---|---|
| Platelet | 3 |
| Red blood cell | 8 |
| Skin cell | 30 |
| Fat cell | 300 |

Which cell has a typical diameter of 0.03 mm?`,
        options: [r`Platelet`, r`Skin cell`, r`Red blood cell`, r`Fat cell`],
        correctAnswer: 1,
        explanation: r`There are 1,000 μm in 1 mm, and the micrometer is the smaller unit, so multiply: 0.03 × 1,000 = 30 μm, the skin cell. The platelet, 3 μm, comes from multiplying by only 100, and the fat cell, 300 μm, from multiplying by 10,000. The red blood cell is 0.008 mm, far below the target.`,
      },
      {
        question: r`A procedure calls for 0.35 L of a buffer solution. The lab has four graduated cylinders.

| Cylinder | Capacity (mL) |
|---|---|
| 1 | 10 |
| 2 | 50 |
| 3 | 250 |
| 4 | 500 |

What is the smallest cylinder that can hold all of the buffer at once?`,
        options: [r`The 10 mL cylinder`, r`The 50 mL cylinder`, r`The 250 mL cylinder`, r`The 500 mL cylinder`],
        correctAnswer: 3,
        explanation: r`Convert the question's amount into the table's unit: 0.35 L × 1,000 = 350 mL, which needs the 500 mL cylinder. The 250 mL cylinder is the closest size but is too small. The 50 mL and 10 mL cylinders come from multiplying by 100 or by 10 instead of by 1,000.`,
      },
      {
        question: r`Engineers measured how far four steel cables stretched under a test load.

| Cable | Stretch (mm) |
|---|---|
| A | 1.5 |
| B | 12 |
| C | 25 |
| D | 60 |

Any cable that stretched more than 0.02 m fails the test. Which cables failed?`,
        options: [r`All four cables`, r`Cables B, C and D`, r`Cables C and D`, r`None of the cables`],
        correctAnswer: 2,
        explanation: r`Convert the limit into millimeters: 0.02 m × 1,000 = 20 mm, so only Cables C (25 mm) and D (60 mm) failed. Choosing Cables B, C and D multiplies by 100, as if a meter held 100 mm, which makes the limit 2 mm. Failing all four converts the wrong way, and failing none slips one more place and uses 200 mm.`,
      },
      {
        question: r`Four batteries were each run in the same flashlight until they went dead.

| Battery | Running time (min) |
|---|---|
| A | 45 |
| B | 90 |
| C | 150 |
| D | 200 |

Which battery ran for longer than 2 h but less than 3 h?`,
        options: [r`Battery C`, r`Battery D`, r`Battery B`, r`Battery A`],
        correctAnswer: 0,
        explanation: r`An hour is 60 min, so the limits are 2 × 60 = 120 min and 3 × 60 = 180 min, and only Battery C (150 min) is between them. Battery D fits only if an hour is taken as 100 min, making the limits 200 min and 300 min. Battery B ran for 1.5 h and Battery A for under 1 h.`,
      },
    ],
  },
  [r`A table lists $3 \times 10^{-4}$ m, $8 \times 10^{-6}$ m and $1 \times 10^{-7}$ m. Which value is largest, and what do you compare first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The table gives the lethal dose of two toxins for a laboratory mouse.

| Toxin | Lethal dose (g) |
|---|---|
| A | $7 \times 10^{-9}$ |
| B | $2 \times 10^{-6}$ |

Which toxin has the larger lethal dose, and why?`,
        options: [r`Toxin A, since 7 is more than 2`, r`Toxin A, since 9 is more than 6`, r`Toxin B, since -6 is more than -9`, r`Neither; they cannot be compared`],
        correctAnswer: 2,
        explanation: r`Compare exponents first: -6 is greater than -9, so $10^{-6}$ is 1,000 times $10^{-9}$ and Toxin B's dose is larger. Comparing 7 with 2 looks at front numbers, which matters only when the exponents match. Comparing 9 with 6 ignores the minus signs, which reverse the order.`,
      },
      {
        question: r`Bacteria in a culture were counted every hour, and the count rose during every hour of the study.

| Time (h) | Bacteria per mL |
|---|---|
| 0 | $3 \times 10^{2}$ |
| 1 | $9 \times 10^{2}$ |
| 2 | $2 \times 10^{3}$ |
| 3 | $6 \times 10^{2}$ |
| 4 | $1 \times 10^{4}$ |

Which reading must have been recorded incorrectly?`,
        options: [r`the 1 h reading`, r`the 3 h reading`, r`the 2 h reading`, r`the 4 h reading`],
        correctAnswer: 1,
        explanation: r`Read the exponents first: the 2 h reading is 2,000, and the 3 h reading, with the lower exponent 2, is only 600, a drop the study rules out. The 2 h reading looks like a drop only if 2 is compared with the 9 above it, ignoring that its exponent rose. The 1 h and 4 h readings fit the rise once exponents are compared first.`,
      },
    ],
  },
  [r`An egg cell is $1 \times 10^{-4}$ m wide and a bacterium is $2 \times 10^{-6}$ m wide. How do you find how many times as wide the egg cell is?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The table gives the intensity of four everyday sounds.

| Sound | Intensity (W/m²) |
|---|---|
| Whisper | $1 \times 10^{-10}$ |
| Conversation | $1 \times 10^{-6}$ |
| Lawn mower | $1 \times 10^{-2}$ |
| Jet engine | $1 \times 10^{2}$ |

The intensity of conversation is how many times the intensity of a whisper?`,
        options: [r`$4$`, r`$0.0001$`, r`$10{,}000$`, r`$10^{16}$`],
        correctAnswer: 2,
        explanation: r`The front numbers are both 1, so subtract the exponents: -6 - (-10) = 4, giving $10^{4}$, or 10,000 times. The answer 4 is the exponent difference without the power of ten. The value 0.0001 divides a whisper by conversation, and $10^{16}$ adds 6 and 10 instead of subtracting.`,
      },
      {
        question: r`The table gives the concentration of hydrogen ions in three drinks.

| Drink | Hydrogen ions (mol/L) |
|---|---|
| Lemon juice | $8 \times 10^{-3}$ |
| Coffee | $2 \times 10^{-5}$ |
| Milk | $3 \times 10^{-7}$ |

The hydrogen ion concentration of lemon juice is how many times that of coffee?`,
        options: [r`400`, r`4`, r`100`, r`0.0025`],
        correctAnswer: 0,
        explanation: r`Divide the front numbers, 8 ÷ 2 = 4, and subtract the exponents, -3 - (-5) = 2, so the ratio is 4 × 100 = 400. Answering 4 uses only the front numbers, and 100 uses only the powers of ten. The value 0.0025 divides coffee by lemon juice, the reverse question.`,
      },
      {
        question: r`Algae cells were counted in water from three lakes.

| Lake | Algae cells per L |
|---|---|
| A | $9 \times 10^{6}$ |
| B | $3 \times 10^{4}$ |
| C | $1.5 \times 10^{5}$ |

Based on the table, the number of algae cells per L in Lake A is how many times the number in Lake B?`,
        options: [r`3`, r`100`, r`30,000`, r`300`],
        correctAnswer: 3,
        explanation: r`Divide the front numbers, 9 ÷ 3 = 3, and subtract the exponents, 6 - 4 = 2, so the ratio is 3 × 100 = 300. Answering 3 ignores the powers of ten, and 100 ignores the front numbers. The value 30,000 divides the front numbers but keeps Lake B's power of ten instead of subtracting the exponents.`,
      },
      {
        question: r`The table gives a typical grain diameter for four kinds of sediment.

| Sediment | Grain diameter (m) |
|---|---|
| Clay | $2 \times 10^{-6}$ |
| Silt | $4 \times 10^{-5}$ |
| Sand | $6 \times 10^{-4}$ |
| Gravel | $8 \times 10^{-3}$ |

A silt grain is how many times as wide as a clay grain?`,
        options: [r`2`, r`20`, r`10`, r`0.05`],
        correctAnswer: 1,
        explanation: r`Divide the front numbers, 4 ÷ 2 = 2, and subtract the exponents, -5 - (-6) = 1, so the ratio is 2 × 10 = 20. Answering 2 uses only the front numbers, and 10 uses only the powers of ten. The value 0.05 divides clay by silt, the reverse question.`,
      },
      {
        question: r`The table gives the average flow of two rivers, recorded in different units. One cubic meter (m³) equals 1,000 L.

| River | Average flow |
|---|---|
| North | $6 \times 10^{5}$ L/s |
| South | $3 \times 10^{3}$ m³/s |

The flow of the South River is how many times the flow of the North River?`,
        options: [r`0.005`, r`0.5`, r`5`, r`20`],
        correctAnswer: 2,
        explanation: r`Put both in liters first: $3 \times 10^{3}$ m³/s × 1,000 = $3 \times 10^{6}$ L/s. Then 3 ÷ 6 = 0.5 and 6 - 5 = 1, so the ratio is 0.5 × 10 = 5. The value 0.005 skips the unit conversion, 0.5 ignores the powers of ten, and 20 divides the front numbers the wrong way round (6 ÷ 3).`,
      },
      {
        question: r`The activity of a radioactive sample was measured three times.

| Day | Activity (counts per min) |
|---|---|
| 0 | $8 \times 10^{6}$ |
| 15 | $2 \times 10^{5}$ |
| 30 | $4 \times 10^{3}$ |

The activity on Day 0 was how many times the activity on Day 30?`,
        options: [r`2`, r`2,000`, r`1,000`, r`0.0005`],
        correctAnswer: 1,
        explanation: r`Divide the front numbers, 8 ÷ 4 = 2, and subtract the exponents, 6 - 3 = 3, so the ratio is 2 × 1,000 = 2,000. Answering 2 ignores the powers of ten, and 1,000 ignores the front numbers. The value 0.0005 divides Day 30 by Day 0, the reverse question.`,
      },
    ],
  },
  [r`A stem asks what 412 ÷ 7.9 is 'closest to', and the answer choices are far apart. What is the fastest move, and what rounding mistake do you avoid?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two test cars were driven on a track, and the fuel each used was measured.

| Car | Distance driven (km) | Fuel used (L) |
|---|---|---|
| 1 | 398 | 19.7 |
| 2 | 612 | 40.3 |

The distance Car 1 traveled per liter of fuel is closest to which of the following?`,
        options: [r`2 km/L`, r`200 km/L`, r`8,000 km/L`, r`20 km/L`],
        correctAnswer: 3,
        explanation: r`Round to easy numbers: 400 km ÷ 20 L = 20 km/L. The values 2 km/L and 200 km/L slip the decimal point by one place in each direction. The value 8,000 km/L multiplies the distance by the fuel instead of dividing.`,
      },
      {
        question: r`Ecologists marked out two rectangular plots to study grass growth.

| Plot | Length (m) | Width (m) |
|---|---|---|
| A | 49.2 | 20.3 |
| B | 30.1 | 9.8 |

The area of Plot A (length × width) is closest to which of the following?`,
        options: [r`1,000 m²`, r`70 m²`, r`100 m²`, r`10,000 m²`],
        correctAnswer: 0,
        explanation: r`Round each side to the nearest easy number: 50 m × 20 m = 1,000 m². The value 70 m² adds the two sides instead of multiplying. The values 100 m² and 10,000 m² are off by a factor of ten in each direction.`,
      },
      {
        question: r`A chemistry class placed the same mass of copper sulfate in each of many beakers.

| Substance | Mass per beaker (g) | Number of beakers |
|---|---|---|
| Copper sulfate | 2.9 | 61 |

The total mass of copper sulfate in all the beakers is closest to which of the following?`,
        options: [r`120 g`, r`64 g`, r`180 g`, r`1,800 g`],
        correctAnswer: 2,
        explanation: r`Round each number to the nearest easy number: 3 × 60 = 180 g. The value 120 g rounds 2.9 down to 2, which is not the nearest whole number and cuts the product by a third. The value 64 g adds the numbers, and 1,800 g slips the decimal point.`,
      },
      {
        question: r`A barrel of rainwater leaks at a steady rate.

| Container | Water held (L) | Leak rate (L/h) |
|---|---|---|
| Barrel | 25 | 0.48 |

About how long will it take the barrel to lose all of its water?`,
        options: [r`12 h`, r`50 h`, r`5 h`, r`500 h`],
        correctAnswer: 1,
        explanation: r`Time = amount ÷ rate, and 0.48 rounds to 0.5, so 25 ÷ 0.5 = 50 h. The value 12 h multiplies 25 by 0.48 instead of dividing. The values 5 h and 500 h slip the decimal point by one place.`,
      },
      {
        question: r`The table gives the time light takes to reach Earth from three bodies. Light travels at $3.0 \times 10^{8}$ m/s, and distance equals speed multiplied by time.

| Body | Light travel time to Earth (s) |
|---|---|
| Moon | 1.3 |
| Mars (at its closest) | 182 |
| Sun | 499 |

The distance from the Sun to Earth is closest to which of the following?`,
        options: [r`$1.5 \times 10^{9}$ m`, r`$1.5 \times 10^{10}$ m`, r`$6.0 \times 10^{5}$ m`, r`$1.5 \times 10^{11}$ m`],
        correctAnswer: 3,
        explanation: r`Round 499 s to 500 s: $3 \times 10^{8}$ × 500 = 1,500 × $10^{8}$ = $1.5 \times 10^{11}$ m. The values with $10^{9}$ and $10^{10}$ lose one or two powers of ten when the 500 is folded in. The value $6.0 \times 10^{5}$ m divides the speed by the time instead of multiplying.`,
      },
      {
        question: r`Two pumps were tested by timing how long each took to move a large volume of water.

| Pump | Volume moved (L) | Time (min) |
|---|---|---|
| 1 | 2,980 | 49.5 |
| 2 | 1,210 | 39.8 |

The average rate of Pump 1 is closest to which of the following?`,
        options: [r`60 L/min`, r`6 L/min`, r`600 L/min`, r`150,000 L/min`],
        correctAnswer: 0,
        explanation: r`Round to easy numbers: 3,000 L ÷ 50 min = 60 L/min. The values 6 and 600 slip the decimal point by one place. The value 150,000 multiplies the volume by the time instead of dividing.`,
      },
    ],
  },
  [r`A unit reads 'g/mL', and a question asks for the ratio of 12 to 6. What does 'per' tell you to do, and does the order of a ratio matter?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Biologists checked three bird nests at the end of the breeding season.

| Nest | Eggs laid | Eggs hatched |
|---|---|---|
| 1 | 8 | 6 |
| 2 | 10 | 4 |
| 3 | 6 | 6 |

For Nest 2, what is the ratio of eggs laid to eggs hatched?`,
        options: [r`2 to 5`, r`5 to 2`, r`5 to 3`, r`3 to 2`],
        correctAnswer: 1,
        explanation: r`Laid to hatched is 10 to 4, which simplifies to 5 to 2. The ratio 2 to 5 is hatched to laid, the reverse order. The ratio 5 to 3 compares eggs laid with the 6 that did not hatch, and 3 to 2 compares the eggs that did not hatch with those that did.`,
      },
      {
        question: r`Two students counted their steps while walking measured distances.

| Walker | Steps taken | Distance walked (m) |
|---|---|---|
| A | 1,200 | 900 |
| B | 1,000 | 800 |

What was Walker A's distance per step?`,
        options: [r`1.33 m`, r`300 m`, r`2,100 m`, r`0.75 m`],
        correctAnswer: 3,
        explanation: r`Distance per step means distance ÷ steps: 900 ÷ 1,200 = 3 ÷ 4 = 0.75 m. The value 1.33 divides steps by distance, which is steps per meter. The value 300 m subtracts the two numbers, and 2,100 m adds them.`,
      },
      {
        question: r`A student counted heartbeats for a short time to find heart rates.

| Subject | Heartbeats counted | Time counted (s) |
|---|---|---|
| Student at rest | 18 | 15 |
| Dog at rest | 25 | 15 |

What was the resting student's heart rate, in beats per minute?`,
        options: [r`72`, r`1.2`, r`0.83`, r`270`],
        correctAnswer: 0,
        explanation: r`Per means divide: 18 beats ÷ 15 s = 1.2 beats per second, and 1.2 × 60 = 72 beats per minute. The value 1.2 is the rate per second, not per minute. The value 0.83 divides time by beats, and 270 multiplies the two numbers.`,
      },
      {
        question: r`Pea plants from four crosses were grown and sorted as tall or short.

| Cross | Tall offspring | Short offspring |
|---|---|---|
| 1 | 90 | 30 |
| 2 | 30 | 90 |
| 3 | 60 | 40 |
| 4 | 40 | 60 |

In which cross was the ratio of short offspring to tall offspring 3 to 2?`,
        options: [r`Cross 1`, r`Cross 3`, r`Cross 4`, r`Cross 2`],
        correctAnswer: 2,
        explanation: r`Short to tall means short ÷ tall: Cross 4 gives 60 to 40, which is 3 to 2. Cross 3 has tall to short of 3 to 2, the reverse order. Cross 1 has tall to short of 3 to 1, and Cross 2 has short to tall of 3 to 1.`,
      },
      {
        question: r`Seabirds were counted on two islands during the nesting season.

| Island | Area (km²) | Nesting birds |
|---|---|---|
| A | 40 | 1,000 |
| B | 25 | 750 |

How many nesting birds per km² were on Island A?`,
        options: [r`0.04`, r`960`, r`40,000`, r`25`],
        correctAnswer: 3,
        explanation: r`Birds per km² means birds ÷ area: 1,000 ÷ 40 = 25. The value 0.04 divides area by birds, which is km² per bird. The value 960 subtracts the numbers, and 40,000 multiplies them.`,
      },
      {
        question: r`Two burettes were opened, and the drops each delivered were counted.

| Burette | Drops delivered | Time (s) |
|---|---|---|
| 1 | 50 | 40 |
| 2 | 30 | 45 |

For Burette 1, what was the time per drop?`,
        options: [r`1.25 s`, r`0.8 s`, r`10 s`, r`2,000 s`],
        correctAnswer: 1,
        explanation: r`Time per drop means time ÷ drops: 40 s ÷ 50 = 0.8 s. The value 1.25 divides drops by time, which is drops per second. The value 10 s subtracts the numbers, and 2,000 s multiplies them.`,
      },
    ],
  },
  [r`Four solutions list salt (g) and water (mL), each with a different amount of water. What is the fast way to find the greatest concentration, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The vitamin C in samples of four juices was measured.

| Juice | Vitamin C (mg) | Volume of sample (mL) |
|---|---|---|
| Orange | 45 | 150 |
| Grape | 6 | 200 |
| Grapefruit | 70 | 250 |
| Lemon | 32 | 100 |

Which juice has the greatest concentration of vitamin C, in mg per mL?`,
        options: [r`Orange`, r`Grape`, r`Grapefruit`, r`Lemon`],
        correctAnswer: 3,
        explanation: r`Scale each sample to 100 mL: orange is 45 ÷ 1.5 = 30 mg, grape is 3 mg, grapefruit is 70 ÷ 2.5 = 28 mg, and lemon is 32 mg, so lemon is the most concentrated. Grapefruit has the most vitamin C in its sample, but its sample is also the largest. Orange is close at 30 mg but still below lemon, and grape is far lower.`,
      },
      {
        question: r`Water from four ponds was sampled, and the algae cells in each sample were counted.

| Pond | Algae cells counted | Water sampled (mL) |
|---|---|---|
| A | 300 | 50 |
| B | 480 | 120 |
| C | 150 | 30 |
| D | 200 | 25 |

Which pond had the lowest concentration of algae cells, in cells per mL?`,
        options: [r`Pond A`, r`Pond B`, r`Pond C`, r`Pond D`],
        correctAnswer: 1,
        explanation: r`Divide cells by milliliters: A has 6, B has 4, C has 5, and D has 8 cells per mL, so Pond B is lowest. Pond C has the fewest cells counted, but its sample was also small. Pond B has the most cells counted only because its sample was the largest.`,
      },
      {
        question: r`Two sugar solutions were prepared for a taste test.

| Solution | Sugar (g) | Volume of solution (mL) |
|---|---|---|
| X | 18 | 600 |
| Y | 10 | 250 |

What is the concentration of Solution X, in grams per liter?`,
        options: [r`30 g/L`, r`0.03 g/L`, r`3 g/L`, r`10.8 g/L`],
        correctAnswer: 0,
        explanation: r`Scale to a common basis: 18 g in 600 mL is 3 g in 100 mL, and a liter is 1,000 mL, so 3 × 10 = 30 g/L. The value 0.03 is the grams per mL written with the wrong unit, and 3 g/L is the amount per 100 mL. The value 10.8 multiplies 18 by 0.6 L instead of dividing.`,
      },
      {
        question: r`Soil samples of different masses were tested for nitrate.

| Sample | Nitrate (mg) | Mass of soil (g) |
|---|---|---|
| 1 | 12 | 40 |
| 2 | 9 | 20 |
| 3 | 20 | 80 |
| 4 | 15 | 50 |

Which sample has the highest concentration of nitrate, in mg per g of soil?`,
        options: [r`Sample 1`, r`Sample 3`, r`Sample 2`, r`Sample 4`],
        correctAnswer: 2,
        explanation: r`Scale each sample to 100 g of soil: Sample 1 has 30 mg, Sample 2 has 45 mg, Sample 3 has 25 mg, and Sample 4 has 30 mg, so Sample 2 is highest. Sample 3 has the most nitrate but also the most soil, which gives it the lowest concentration. Samples 1 and 4 tie at 30 mg, below Sample 2.`,
      },
      {
        question: r`The caffeine in four cups of tea was measured.

| Tea | Caffeine (mg) | Volume (mL) |
|---|---|---|
| Black | 40 | 250 |
| Green | 30 | 150 |
| White | 12 | 120 |
| Oolong | 36 | 300 |

Which list orders the teas from the highest caffeine concentration to the lowest?`,
        options: [r`Green, black, oolong, white`, r`Black, oolong, green, white`, r`White, oolong, black, green`, r`Green, oolong, black, white`],
        correctAnswer: 0,
        explanation: r`Scale each cup to 100 mL: green has 20 mg, black 16 mg, oolong 12 mg, and white 10 mg. Black, oolong, green, white ranks the raw caffeine amounts and ignores the volumes, and white, oolong, black, green runs from lowest to highest. Putting oolong ahead of black misses that 40 ÷ 2.5 = 16 is more than 36 ÷ 3 = 12.`,
      },
      {
        question: r`Four bacterial cultures were grown, and the glucose each used was measured.

| Culture | Glucose used (mg) | Time (h) |
|---|---|---|
| 1 | 18 | 6 |
| 2 | 20 | 4 |
| 3 | 30 | 10 |
| 4 | 24 | 6 |

Which culture used glucose at the fastest rate?`,
        options: [r`Culture 1`, r`Culture 2`, r`Culture 3`, r`Culture 4`],
        correctAnswer: 1,
        explanation: r`A rate needs two columns: 18 ÷ 6 = 3, 20 ÷ 4 = 5, 30 ÷ 10 = 3, and 24 ÷ 6 = 4 mg per hour, so Culture 2 is fastest. Culture 3 used the most glucose, but over the longest time. Culture 4 is second at 4 mg per hour, and Culture 1 ties with Culture 3 at 3.`,
      },
    ],
  },
  [r`A solution has 3 g of salt per 100 mL of water. How much salt is needed for 500 mL of water, and why is adding the wrong method?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The table gives the nitrogen content of two lawn fertilizers.

| Brand | Nitrogen (g per kg of fertilizer) |
|---|---|
| A | 120 |
| B | 90 |

How much nitrogen is in 250 g of Brand A?`,
        options: [r`480 g`, r`370 g`, r`30 g`, r`30,000 g`],
        correctAnswer: 2,
        explanation: r`The basis is 1 kg = 1,000 g, and 250 g is one fourth of it, so the nitrogen is 120 ÷ 4 = 30 g. The value 480 g multiplies by 4 when the amount is getting smaller. The value 370 g adds 250 to 120, and 30,000 g multiplies 120 by 250 and forgets the "per kg" basis.`,
      },
      {
        question: r`The table gives the recipes for two buffer solutions.

| Buffer | Salt (g per 250 mL of solution) |
|---|---|
| Phosphate | 4 |
| Citrate | 6 |

How much salt is needed to make 1.5 L of the phosphate buffer?`,
        options: [r`6 g`, r`1,254 g`, r`6,000 g`, r`24 g`],
        correctAnswer: 3,
        explanation: r`1.5 L is 1,500 mL, which holds 250 mL six times, so the salt is 6 × 4 = 24 g. The value 6 g stops at the number of times the basis fits. The value 1,254 g adds the extra 1,250 mL to the 4 g, and 6,000 g multiplies 4 by 1,500 and forgets the "per 250 mL" basis.`,
      },
      {
        question: r`The table gives the water absorbed by two young plants.

| Plant | Water absorbed (mL per 24 h) |
|---|---|
| Bean | 60 |
| Corn | 90 |

At the same steady rate, how much water does the bean plant absorb in 6 h?`,
        options: [r`42 mL`, r`15 mL`, r`240 mL`, r`10 mL`],
        correctAnswer: 1,
        explanation: r`6 h is one fourth of 24 h, so the plant absorbs 60 ÷ 4 = 15 mL. The value 42 mL subtracts the 18 h difference from 60, which scales by subtracting. The value 240 mL multiplies by 4 when the time is shorter, and 10 mL divides 60 by 6 and ignores the 24 h basis.`,
      },
      {
        question: r`The table gives the carbon dioxide emitted by three test cars.

| Car | CO₂ emitted (g per km) |
|---|---|
| A | 180 |
| B | 120 |
| C | 240 |

How much CO₂ does Car A emit on a 2.5 km trip?`,
        options: [r`450 g`, r`182.5 g`, r`72 g`, r`4,500 g`],
        correctAnswer: 0,
        explanation: r`The basis is 1 km, and the trip is 2.5 times that, so the car emits 2.5 × 180 = 450 g. The value 182.5 g adds 2.5 to 180 instead of multiplying. The value 72 g divides 180 by 2.5, and 4,500 g slips the decimal point.`,
      },
      {
        question: r`A geologist measured one sample of each of two minerals.

| Mineral | Volume of sample (cm³) | Mass of sample (g) |
|---|---|---|
| Quartz | 20 | 54 |
| Pyrite | 10 | 50 |

Based on the table, what is the mass of a 50 cm³ piece of quartz?`,
        options: [r`84 g`, r`21.6 g`, r`2,700 g`, r`135 g`],
        correctAnswer: 3,
        explanation: r`50 cm³ is 50 ÷ 20 = 2.5 times the sample, so the mass is 2.5 × 54 = 135 g. The value 84 g adds the extra 30 cm³ to 54 g, which scales by adding. The value 21.6 g scales by 20 ÷ 50 instead of 50 ÷ 20, and 2,700 g multiplies 54 by 50.`,
      },
      {
        question: r`A pondweed released oxygen bubbles under two light levels.

| Light level | Bubbles released per 30 s |
|---|---|
| Low | 4 |
| High | 9 |

At the same rate, how many bubbles would the pondweed release in 5 min of low light?`,
        options: [r`20`, r`274`, r`40`, r`1,200`],
        correctAnswer: 2,
        explanation: r`5 min is 300 s, which holds 30 s ten times, so the count is 10 × 4 = 40 bubbles. The value 20 multiplies 4 by 5 as if the rate were per minute. The value 274 adds the extra 270 s to the count, and 1,200 multiplies 4 by 300 and forgets the "per 30 s" basis.`,
      },
    ],
  },
  [r`20 g of salt is stirred into 80 g of water. What percent of the mixture is salt, and what counts as the whole?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 150 g sample of apple was separated into its main components.

| Component | Mass (g) |
|---|---|
| Water | 105 |
| Sugar | 30 |
| Fiber | 15 |

What percent of the sample's mass was fiber?`,
        options: [r`15%`, r`10%`, r`11%`, r`14%`],
        correctAnswer: 1,
        explanation: r`The whole is the full 150 g sample, so 15 ÷ 150 = 10%. The value 15% reads the grams as a percent. The value 11% compares fiber with only the other 135 g, and 14% compares it with the water alone.`,
      },
      {
        question: r`Two sugar solutions were made by dissolving sugar in water.

| Solution | Sugar (g) | Water (g) |
|---|---|---|
| 1 | 15 | 45 |
| 2 | 10 | 90 |

What percent of the mass of Solution 1 is sugar?`,
        options: [r`25%`, r`33%`, r`15%`, r`75%`],
        correctAnswer: 0,
        explanation: r`The whole is sugar plus water: 15 + 45 = 60 g, and 15 ÷ 60 = 25%. The value 33% divides by the water alone. The value 15% reads the grams of sugar as a percent, and 75% is the water's share of the solution.`,
      },
      {
        question: r`Two soil cores were weighed, and the sand in each was measured as a percent of the core's total mass.

| Core | Total mass (g) | Sand (% by mass) |
|---|---|---|
| A | 250 | 30 |
| B | 400 | 15 |

What mass of sand is in Core A?`,
        options: [r`30 g`, r`83 g`, r`175 g`, r`75 g`],
        correctAnswer: 3,
        explanation: r`Part = percent × whole: 0.30 × 250 = 75 g. The value 30 g reads the percent as grams, and 83 g treats 30% as one third. The value 175 g is the mass of everything in the core except the sand.`,
      },
      {
        question: r`Students recorded the birds that visited a feeder during one hour.

| Species | Visits |
|---|---|
| Sparrow | 18 |
| Finch | 12 |
| Jay | 6 |
| Cardinal | 4 |

What percent of all the visits were made by finches?`,
        options: [r`12%`, r`43%`, r`30%`, r`67%`],
        correctAnswer: 2,
        explanation: r`The whole is all 40 visits, so 12 ÷ 40 = 30%. The value 12% reads the count as a percent. The value 43% compares finches with only the 28 visits by other species, and 67% compares them with the sparrows alone.`,
      },
      {
        question: r`A student started with the salt solution in the table and then stirred in 50 g of pure water.

| Solution | Total mass (g) | Salt (% by mass) |
|---|---|---|
| Starting solution | 200 | 10 |

What percent of the new solution's mass is salt?`,
        options: [r`10%`, r`8%`, r`20%`, r`40%`],
        correctAnswer: 1,
        explanation: r`The salt is 10% of 200 g = 20 g, and the new whole is 200 + 50 = 250 g, so 20 ÷ 250 = 8%. The value 10% ignores the added water, which is part of the new whole. The value 20% reads the 20 g of salt as a percent, and 40% compares the salt with only the added water.`,
      },
      {
        question: r`The label of a breakfast cereal lists the contents of one 50 g serving.

| Component | Mass (g) |
|---|---|
| Protein | 6 |
| Carbohydrate | 35 |
| Fat and water | 9 |

What percent of a serving's mass is protein?`,
        options: [r`6%`, r`15%`, r`17%`, r`12%`],
        correctAnswer: 3,
        explanation: r`The whole is the 50 g serving, so 6 ÷ 50 = 12 ÷ 100 = 12%. The value 6% reads the grams as a percent. The value 15% compares protein with only the protein and carbohydrate (41 g), and 17% compares it with the carbohydrate alone.`,
      },
    ],
  },
  [r`The number of seeds that sprouted rose from 30 to 42. What is the percent change, and which value goes on the bottom?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The area of a mountain glacier was measured in three years.

| Year | Glacier area (km²) |
|---|---|
| 1980 | 40 |
| 2000 | 32 |
| 2020 | 20 |

By what percent did the glacier's area change from 1980 to 2000?`,
        options: [r`20% decrease`, r`25% decrease`, r`8% decrease`, r`50% decrease`],
        correctAnswer: 0,
        explanation: r`The change is 40 - 32 = 8 km², and the starting value is 40, so 8 ÷ 40 = 20% down. Dividing by the ending value, 32, gives 25%. The value 8% reads the change in km² as a percent, and 50% is the change over the whole period from 1980 to 2020.`,
      },
      {
        question: r`Bacterial colonies on a plate were counted each week.

| Week | Colonies |
|---|---|
| 1 | 15 |
| 2 | 45 |
| 3 | 60 |

By what percent did the number of colonies increase from Week 1 to Week 2?`,
        options: [r`300%`, r`67%`, r`200%`, r`30%`],
        correctAnswer: 2,
        explanation: r`The change is 45 - 15 = 30, and the starting value is 15, so 30 ÷ 15 = 2, a 200% increase. The value 300% gives the new count as a percent of the old one, not the increase. Dividing by the ending value, 45, gives 67%, and 30% reads the change in colonies as a percent.`,
      },
      {
        question: r`The table gives two populations in 2010 and their percent change by 2020.

| Species | Population in 2010 | Percent change by 2020 |
|---|---|---|
| Elk | 240 | 25% increase |
| Moose | 80 | 10% decrease |

What was the elk population in 2020?`,
        options: [r`265`, r`300`, r`320`, r`60`],
        correctAnswer: 1,
        explanation: r`A percent change is a percent of the starting value: 25% of 240 is 60, so the population became 240 + 60 = 300. The value 265 adds 25 animals instead of 25%. The value 320 divides 240 by 0.75, and 60 is the increase alone.`,
      },
      {
        question: r`A clay brick lost water as it dried. The table gives its mass after drying and the mass lost as a percent of its starting mass.

| Object | Mass after drying (g) | Mass lost (% of starting mass) |
|---|---|---|
| Clay brick | 160 | 20 |

What was the brick's mass before drying?`,
        options: [r`192 g`, r`180 g`, r`128 g`, r`200 g`],
        correctAnswer: 3,
        explanation: r`The 20% is of the starting mass, so 160 g is the 80% that is left: 160 ÷ 0.8 = 200 g. The value 192 g takes 20% of the ending mass and adds it back. The value 180 g adds 20 grams, and 128 g takes another 20% away instead of undoing the loss.`,
      },
      {
        question: r`Four plants were measured at the start and end of a two-week study.

| Plant | Height in Week 1 (cm) | Height in Week 3 (cm) |
|---|---|---|
| A | 10 | 15 |
| B | 20 | 26 |
| C | 4 | 8 |
| D | 30 | 39 |

Which plant had the greatest percent increase in height?`,
        options: [r`Plant C`, r`Plant D`, r`Plant A`, r`Plant B`],
        correctAnswer: 0,
        explanation: r`Divide each change by its own starting height: A is 5 ÷ 10 = 50%, B is 6 ÷ 20 = 30%, C is 4 ÷ 4 = 100%, and D is 9 ÷ 30 = 30%, so Plant C wins. Plant D grew the most centimeters, but from the tallest start. Plant A is second at 50%.`,
      },
      {
        question: r`The voltage of a battery was measured as it powered a small motor.

| Time (h) | Voltage (V) |
|---|---|
| 0 | 1.6 |
| 10 | 1.2 |

By what percent did the voltage decrease over the 10 h?`,
        options: [r`33%`, r`40%`, r`25%`, r`75%`],
        correctAnswer: 2,
        explanation: r`The change is 1.6 - 1.2 = 0.4 V, and the starting value is 1.6 V, so 0.4 ÷ 1.6 = 25%. Dividing by the ending value, 1.2, gives 33%. The value 40% reads the 0.4 V change as a percent, and 75% is the new voltage as a percent of the old.`,
      },
    ],
  },
  [r`Three trials total 108 seeds sprouted, and a fourth trial brings the average to 38. How do you find the number in the fourth trial?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A student timed how long a solution took to change color in five trials.

| Trial | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Time (s) | 8 | 15 | 9 | 14 | 14 |

What was the mean time for the five trials?`,
        options: [r`14 s`, r`15 s`, r`60 s`, r`12 s`],
        correctAnswer: 3,
        explanation: r`Add and divide by the number of trials: 8 + 15 + 9 + 14 + 14 = 60, and 60 ÷ 5 = 12 s. The value 14 s is the most common reading and the middle reading, not the mean. The value 15 s divides by 4 instead of 5, and 60 s is the sum with no division.`,
      },
      {
        question: r`A runner's lap times were summarized in a table.

| Laps | Mean lap time (s) |
|---|---|
| First 4 laps | 70 |
| All 5 laps | 72 |

How long did the fifth lap take?`,
        options: [r`74 s`, r`80 s`, r`72 s`, r`71 s`],
        correctAnswer: 1,
        explanation: r`Work backward to the sums: all 5 laps total 5 × 72 = 360 s, and the first 4 total 4 × 70 = 280 s, so the fifth lap took 360 - 280 = 80 s. The value 74 s adds the 2 s rise in the mean to 72, and 72 s assumes the last lap equals the new mean. The value 71 s averages the two means.`,
      },
      {
        question: r`A rain gauge recorded the daily rainfall for five days.

| Days recorded | Mean daily rainfall (mm) |
|---|---|
| 5 | 18 |

Later, one day's reading of 26 mm was found to be a gauge error and was removed. What is the mean daily rainfall for the other 4 days?`,
        options: [r`12.8 mm`, r`18 mm`, r`16 mm`, r`64 mm`],
        correctAnswer: 2,
        explanation: r`Work backward: the five days total 5 × 18 = 90 mm, so the other four total 90 - 26 = 64 mm, and 64 ÷ 4 = 16 mm. The value 12.8 mm still divides by 5 after removing a day. The value 18 mm keeps the old mean, and 64 mm is the new total with no division.`,
      },
      {
        question: r`Biologists counted the eggs in 10 robin nests.

| Eggs in nest | Number of nests |
|---|---|
| 2 | 2 |
| 3 | 3 |
| 5 | 5 |

What was the mean number of eggs per nest?`,
        options: [r`3.8`, r`3.3`, r`5.0`, r`12.7`],
        correctAnswer: 0,
        explanation: r`The total number of eggs is 2 × 2 + 3 × 3 + 5 × 5 = 4 + 9 + 25 = 38, and 38 ÷ 10 nests = 3.8. The value 3.3 averages the three egg counts and ignores how many nests had each. The value 5.0 is the most common count, and 12.7 divides 38 by 3 rows instead of 10 nests.`,
      },
      {
        question: r`A beekeeper recorded the honey harvested from two apiaries.

| Apiary | Number of hives | Mean honey per hive (kg) |
|---|---|---|
| North | 8 | 12.5 |
| South | 5 | 14 |

What was the total mass of honey from the North apiary?`,
        options: [r`1.6 kg`, r`20.5 kg`, r`12.5 kg`, r`100 kg`],
        correctAnswer: 3,
        explanation: r`Sum = mean × number of values: 12.5 × 8 = 100 kg. The value 1.6 kg divides the mean by the number of hives. The value 20.5 kg adds the two numbers, and 12.5 kg takes the mean per hive as the total.`,
      },
      {
        question: r`Four seedlings were measured on Day 0 and Day 10.

| Plant | Height on Day 0 (cm) | Height on Day 10 (cm) |
|---|---|---|
| A | 4 | 10 |
| B | 5 | 13 |
| C | 3 | 7 |
| D | 6 | 12 |

What was the mean growth per plant from Day 0 to Day 10?`,
        options: [r`10.5 cm`, r`6 cm`, r`4.5 cm`, r`24 cm`],
        correctAnswer: 1,
        explanation: r`The growths are 6, 8, 4 and 6 cm, which total 24 cm, and 24 ÷ 4 = 6 cm. The value 10.5 cm is the mean final height, and 4.5 cm is the mean starting height. The value 24 cm is the total growth with no division.`,
      },
    ],
  },
  [r`In Group A, 30 of 40 seeds sprouted; in Group B, 42 of 60 sprouted. Which group had the higher sprouting rate, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ecologists checked beetles for mites in two fields. Each pair below gives a possible result for Field 1 and Field 2.

| Pair | Field 1 | Field 2 |
|---|---|---|
| W | 12 of 40 beetles | 18 of 60 beetles |
| X | 12 of 40 beetles | 18 of 50 beetles |
| Y | 12 of 30 beetles | 18 of 60 beetles |
| Z | 12 of 40 beetles | 12 of 60 beetles |

In which pair do the two fields have the same rate of beetles with mites?`,
        options: [r`Pair W`, r`Pair X`, r`Pair Y`, r`Pair Z`],
        correctAnswer: 0,
        explanation: r`Compare percents, not counts: in Pair W, 12 ÷ 40 = 30% and 18 ÷ 60 = 30%. Pair Z has equal counts of 12, but 30% against 20%. Pair X gives 30% against 36%, and Pair Y gives 40% against 30%.`,
      },
      {
        question: r`A student soaked seeds and kept one group in light and one in the dark.

| Treatment | Seeds that germinated |
|---|---|
| Light | 45 |
| Dark | 30 |

The student concludes that seeds germinate at a higher rate in light. What information is needed to test this conclusion?`,
        options: [r`nothing more, since 45 is more than 30`, r`the mass of each seed that germinated`, r`the number of seeds planted in each group`, r`the day on which each seed germinated`],
        correctAnswer: 2,
        explanation: r`A rate is germinated ÷ planted, so the group sizes are needed: 45 of 100 would be a lower rate than 30 of 50. Saying nothing more is needed compares counts, which is the trap when the groups may differ in size. Seed mass and germination day do not give a rate.`,
      },
    ],
  },
  [r`A distance (m) against time (s) graph is a straight line from (6, 20) to (10, 50). How do you find the speed, and what is its unit?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A graph shows the mass of a growing salt crystal (g, y-axis) against time (days, x-axis). The graph is a straight line from the point (2, 5) to the point (8, 23).

Based on the graph, at what rate did the crystal gain mass?`,
        options: [r`2.5 g/day`, r`3 g/day`, r`2.9 g/day`, r`18 g/day`],
        correctAnswer: 1,
        explanation: r`Slope is change in y ÷ change in x: (23 - 5) ÷ (8 - 2) = 18 ÷ 6 = 3 g/day. The values 2.5 and 2.9 divide a single point's mass by its time (5 ÷ 2 and 23 ÷ 8), which works only for a line through (0, 0). The value 18 is the change in mass with no division by time.`,
      },
      {
        question: r`A graph shows water pressure (kPa, y-axis) against depth below the surface of a lake (m, x-axis). The graph is a straight line from the point (0, 100) to the point (20, 300).

What is the slope of the line, with its unit?`,
        options: [r`0.1 m/kPa`, r`15 kPa/m`, r`10 m/kPa`, r`10 kPa/m`],
        correctAnswer: 3,
        explanation: r`Slope is change in y ÷ change in x: (300 - 100) ÷ (20 - 0) = 200 ÷ 20 = 10, and its unit is the y-axis unit per x-axis unit, kPa/m. The value 0.1 m/kPa divides x by y. The value 10 m/kPa has the right number but the unit upside down, and 15 kPa/m divides the end point, 300, by 20 and ignores the starting 100 kPa.`,
      },
      {
        question: r`A graph shows the depth of snow on a flat roof (cm, y-axis) against time since a storm began (h, x-axis). It is a straight line from (0, 0) to (3, 12), then a flat line from (3, 12) to (7, 12), then a straight line from (7, 12) to (9, 20).

Based on the graph, at what rate did the snow depth change between 4 h and 6 h?`,
        options: [r`0 cm/h`, r`2 cm/h`, r`3 cm/h`, r`4 cm/h`],
        correctAnswer: 0,
        explanation: r`From 3 h to 7 h the line is flat, so the depth does not change and the rate is 0 cm/h. The value 4 cm/h is the slope of the first or last segment, not this one. The values 3 and 2 divide the reading of 12 cm by 4 h or 6 h, using a single point instead of a change.`,
      },
      {
        question: r`A graph shows the total rainfall during a storm (mm, y-axis) against time since the storm began (h, x-axis). The graph is a straight line from (0, 0) to (3, 12).

If the rain continues at the same rate, what will the total rainfall be 8 h after the storm began?`,
        options: [r`36 mm`, r`96 mm`, r`32 mm`, r`2 mm`],
        correctAnswer: 2,
        explanation: r`The slope is 12 ÷ 3 = 4 mm/h, and amount = rate × time, so 4 × 8 = 32 mm. The value 36 mm multiplies 12 by 3, and 96 mm multiplies 12 by 8, so neither finds the rate first. The value 2 mm divides the time by the rate.`,
      },
      {
        question: r`A graph shows the stretch of a spring (cm, y-axis) against the mass hung from it (g, x-axis). The graph is a straight line that passes through the points (100, 5) and (300, 9).

What is the slope of the line?`,
        options: [r`0.05 cm/g`, r`0.02 cm/g`, r`0.03 cm/g`, r`50 g/cm`],
        correctAnswer: 1,
        explanation: r`Slope is change in y ÷ change in x: (9 - 5) ÷ (300 - 100) = 4 ÷ 200 = 0.02 cm/g. The values 0.05 and 0.03 divide a single point's coordinates (5 ÷ 100 and 9 ÷ 300). The value 50 g/cm divides x by y, which flips the slope and its unit.`,
      },
      {
        question: r`A graph shows the horizontal distance of a weather balloon from its launch site (km, y-axis) against time (min, x-axis). The graph is a straight line from the point (10, 2) to the point (40, 11).

What was the balloon's horizontal speed, in km/h?`,
        options: [r`0.3 km/h`, r`22 km/h`, r`540 km/h`, r`18 km/h`],
        correctAnswer: 3,
        explanation: r`Slope: (11 - 2) ÷ (40 - 10) = 9 ÷ 30 = 0.3 km/min, and an hour is 60 min, so 0.3 × 60 = 18 km/h. The value 0.3 km/h skips the change from minutes to hours. The value 22 km/h uses a single point (11 ÷ 30 × 60), and 540 km/h multiplies the 9 km change by 60 without dividing by the 30 min.`,
      },
    ],
  },
  [r`A cyclist rides at 5 m/s for 4 s, stops for 2 s, then rides at 7.5 m/s for 4 s. What is the average speed for the whole trip, and why is the mean of the three rates wrong?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A field team drove to a research site in two legs.

| Leg | Distance (km) | Time (h) |
|---|---|---|
| 1 | 60 | 1 |
| 2 | 90 | 2 |

What was the team's average speed for the whole drive?`,
        options: [r`52.5 km/h`, r`45 km/h`, r`50 km/h`, r`75 km/h`],
        correctAnswer: 2,
        explanation: r`Average speed is total distance ÷ total time: 150 km ÷ 3 h = 50 km/h. The legs have speeds of 60 and 45 km/h, and their mean, 52.5 km/h, is wrong because the second leg lasts twice as long. The value 45 km/h is the second leg alone, and 75 averages the two distances.`,
      },
      {
        question: r`A tank was filled in two stages at different rates.

| Stage | Water added (L) | Time (min) |
|---|---|---|
| 1 | 20 | 5 |
| 2 | 40 | 15 |

What was the average rate of filling for the whole 20 min?`,
        options: [r`3.0 L/min`, r`3.3 L/min`, r`4.0 L/min`, r`2.7 L/min`],
        correctAnswer: 0,
        explanation: r`Use the total change over the total time: 60 L ÷ 20 min = 3.0 L/min. The stage rates are 4.0 and about 2.7 L/min, and their mean, about 3.3, is wrong because Stage 2 lasts three times as long. The values 4.0 and 2.7 are the single stages.`,
      },
      {
        question: r`A graph shows the height of a plant (cm, y-axis) against time (days, x-axis). It is a straight line from (0, 4) to (4, 10), then a flat line from (4, 10) to (10, 10), then a straight line from (10, 10) to (12, 16).

What was the plant's average growth rate over the whole 12 days?`,
        options: [r`1.5 cm/day`, r`1.3 cm/day`, r`2.3 cm/day`, r`1.0 cm/day`],
        correctAnswer: 3,
        explanation: r`Use the total change over the total time: (16 - 4) ÷ 12 = 1.0 cm/day. The three segments grow at 1.5, 0 and 3 cm/day, and their mean, 1.5, ignores that they last different lengths of time. The value 1.3 divides the final height by 12 days without subtracting the starting 4 cm, and 2.3 averages only the two growing segments.`,
      },
      {
        question: r`A sea turtle carrying a GPS tag was tracked over four intervals.

| Interval | Distance swum (m) | Time (s) |
|---|---|---|
| A | 60 | 20 |
| B | 100 | 50 |
| C | 45 | 9 |
| D | 80 | 40 |

During which interval was the turtle's average speed greatest?`,
        options: [r`Interval A`, r`Interval C`, r`Interval B`, r`Interval D`],
        correctAnswer: 1,
        explanation: r`Divide each distance by its own time: A is 3 m/s, B is 2 m/s, C is 5 m/s, and D is 2 m/s, so Interval C is fastest. Interval B has the biggest distance, but it took the longest, and the biggest change is not always the biggest rate. Interval A is second at 3 m/s.`,
      },
      {
        question: r`A researcher drove to a field station and back on the same road.

| Leg | Distance (km) | Average speed (km/h) |
|---|---|---|
| Out | 30 | 60 |
| Back | 30 | 30 |

What was the average speed for the whole round trip?`,
        options: [r`45 km/h`, r`30 km/h`, r`40 km/h`, r`60 km/h`],
        correctAnswer: 2,
        explanation: r`Find each time first: 30 ÷ 60 = 0.5 h out and 30 ÷ 30 = 1 h back. Then 60 km ÷ 1.5 h = 40 km/h. The mean of the two speeds, 45 km/h, is wrong because the slower leg lasts twice as long, and 30 and 60 are the single legs.`,
      },
      {
        question: r`The gas produced by a reaction was collected in three stages.

| Stage | Gas produced (mL) | Time (min) |
|---|---|---|
| 1 | 12 | 2 |
| 2 | 0 | 4 |
| 3 | 18 | 2 |

What was the average rate of gas production over the whole 8 min?`,
        options: [r`3.75 mL/min`, r`5.0 mL/min`, r`7.5 mL/min`, r`9.0 mL/min`],
        correctAnswer: 0,
        explanation: r`Use the total change over the total time: 30 mL ÷ 8 min = 3.75 mL/min. The stage rates are 6, 0 and 9 mL/min, and their mean, 5.0, ignores that Stage 2 lasts twice as long. The value 7.5 averages only the two active stages, and 9.0 is the fastest stage.`,
      },
    ],
  },
  [r`A passage gives $KE = \frac{1}{2}mv^{2}$, with $m$ in kg and $v$ in m/s. What is the energy of a 4 kg cart at 3 m/s, and what are the three common slips?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A passage states that kinetic energy is $KE = \frac{1}{2}mv^{2}$, with $m$ in kg, $v$ in m/s, and $KE$ in joules (J).

| Ball | Mass (kg) | Speed (m/s) |
|---|---|---|
| Bowling ball | 6 | 2 |
| Soccer ball | 0.4 | 10 |

What is the kinetic energy of the bowling ball?`,
        options: [r`6 J`, r`72 J`, r`24 J`, r`12 J`],
        correctAnswer: 3,
        explanation: r`Square the speed first: $2^{2}$ = 4, then ½ × 6 × 4 = 12 J. The value 6 J skips the exponent, and 72 J squares the whole product 6 × 2 before halving. The value 24 J leaves out the ½.`,
      },
      {
        question: r`A passage states that kinetic energy is $KE = \frac{1}{2}mv^{2}$, with $m$ in kg, $v$ in m/s, and $KE$ in joules (J).

| Ball | Mass (g) | Speed (m/s) |
|---|---|---|
| Rubber ball | 500 | 4 |

What is the kinetic energy of the rubber ball?`,
        options: [r`4,000 J`, r`4 J`, r`1 J`, r`2 J`],
        correctAnswer: 1,
        explanation: r`Convert first: 500 g = 0.5 kg. Then ½ × 0.5 × $4^{2}$ = ½ × 0.5 × 16 = 4 J. The value 4,000 J uses the mass in grams, and 1 J skips the exponent. The value 2 J squares the whole product 0.5 × 4 instead of only the speed.`,
      },
      {
        question: r`A passage states that the energy gained by lifting an object is $PE = mgh$, where $m$ is the mass in kg, $g$ = 10 m/s², $h$ is the height in meters, and $PE$ is in joules (J).

| Object | Mass (g) | Height lifted (m) |
|---|---|---|
| Book | 200 | 1.5 |
| Backpack | 4,000 | 1.0 |

How much energy does the book gain when it is lifted?`,
        options: [r`3,000 J`, r`30 J`, r`3 J`, r`0.3 J`],
        correctAnswer: 2,
        explanation: r`Convert the mass first: 200 g = 0.2 kg, so PE = 0.2 × 10 × 1.5 = 3 J. The value 3,000 J uses 200 in grams. The values 30 J and 0.3 J convert grams to kilograms by dividing by 100 or by 10,000 instead of 1,000.`,
      },
      {
        question: r`A passage states that the force needed to keep an object moving in a circle is $F = \frac{mv^{2}}{r}$, where $m$ is the mass in kg, $v$ is the speed in m/s, $r$ is the radius in meters, and $F$ is in newtons (N).

| Object | Mass (kg) | Speed (m/s) | Radius (m) |
|---|---|---|---|
| Toy car | 2 | 3 | 0.5 |

What force keeps the toy car on its circular track?`,
        options: [r`36 N`, r`12 N`, r`18 N`, r`72 N`],
        correctAnswer: 0,
        explanation: r`Square the speed first: $3^{2}$ = 9, so F = 2 × 9 ÷ 0.5 = 18 ÷ 0.5 = 36 N. The value 12 N skips the exponent, and 72 N squares the whole product 2 × 3. The value 18 N leaves out the division by the radius.`,
      },
      {
        question: r`A passage states that the distance an object falls from rest is $d = \frac{1}{2}gt^{2}$, where $g$ = 10 m/s², $t$ is the time in seconds, and $d$ is in meters.

| Drop | Fall time (s) |
|---|---|
| 1 | 2 |
| 2 | 3 |

How far did the object fall in Drop 2?`,
        options: [r`15 m`, r`90 m`, r`450 m`, r`45 m`],
        correctAnswer: 3,
        explanation: r`Square the time first: $3^{2}$ = 9, then ½ × 10 × 9 = 45 m. The value 15 m skips the exponent, and 450 m squares the whole product 10 × 3. The value 90 m leaves out the ½.`,
      },
      {
        question: r`A passage states that the water pressure at a depth $h$ is $P = \rho gh$, where $\rho$ = 1,000 kg/m³, $g$ = 10 m/s², $h$ is the depth in meters, and $P$ is in pascals (Pa).

| Sensor | Depth (cm) |
|---|---|
| A | 30 |
| B | 80 |

Based on the formula, what is the water pressure at Sensor A?`,
        options: [r`300,000 Pa`, r`3,000 Pa`, r`300 Pa`, r`30,000 Pa`],
        correctAnswer: 1,
        explanation: r`Convert the depth first: 30 cm = 0.3 m, so P = 1,000 × 10 × 0.3 = 3,000 Pa. The value 300,000 Pa uses 30 in centimeters. The values 300 Pa and 30,000 Pa convert by dividing by 1,000 or by 10 instead of by 100.`,
      },
    ],
  },
  [r`A passage gives $V = IR$. A 12 V battery drives a current of 0.5 A. How do you find the resistance $R$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A passage states that density is $D = \frac{m}{V}$, where $m$ is the mass in grams and $V$ is the volume in cm³.

| Liquid | Density (g/cm³) |
|---|---|
| Vegetable oil | 0.8 |
| Glycerin | 1.26 |

What is the mass of 50 cm³ of vegetable oil?`,
        options: [r`40 g`, r`62.5 g`, r`0.016 g`, r`50.8 g`],
        correctAnswer: 0,
        explanation: r`Put in what you know: 0.8 = m ÷ 50, so m = 0.8 × 50 = 40 g. The value 62.5 g divides 50 by 0.8, and 0.016 g divides 0.8 by 50. The value 50.8 g adds the two numbers.`,
      },
      {
        question: r`A passage states that density is $D = \frac{m}{V}$, where $m$ is the mass in grams and $V$ is the volume in cm³.

| Metal | Density (g/cm³) |
|---|---|
| Aluminum | 2.7 |
| Iron | 7.9 |

A block of aluminum has a mass of 54 g. What is its volume?`,
        options: [r`145.8 cm³`, r`0.05 cm³`, r`20 cm³`, r`51.3 cm³`],
        correctAnswer: 2,
        explanation: r`Put in what you know: 2.7 = 54 ÷ V, so V = 54 ÷ 2.7 = 20 cm³. The value 145.8 cm³ multiplies 54 by 2.7, and 0.05 cm³ divides 2.7 by 54. The value 51.3 cm³ subtracts the two numbers.`,
      },
      {
        question: r`A passage states that power is $P = \frac{W}{t}$, where $W$ is the work done in joules, $t$ is the time in seconds, and $P$ is in watts (W).

| Motor | Power (W) | Work done (J) |
|---|---|---|
| A | 150 | 600 |
| B | 200 | 1,000 |

How long did Motor A take to do its work?`,
        options: [r`0.25 s`, r`4 s`, r`450 s`, r`90,000 s`],
        correctAnswer: 1,
        explanation: r`Put in what you know: 150 = 600 ÷ t, so t = 600 ÷ 150 = 4 s. The value 0.25 s divides 150 by 600, the reverse order. The value 450 s subtracts, and 90,000 s multiplies the two numbers.`,
      },
      {
        question: r`A passage states that momentum is $p = mv$, where $m$ is the mass in kg, $v$ is the speed in m/s, and $p$ is in kg·m/s.

| Object | Momentum (kg·m/s) | Mass (kg) |
|---|---|---|
| Cart | 24 | 8 |
| Sled | 15 | 5 |

What is the speed of the cart?`,
        options: [r`0.33 m/s`, r`16 m/s`, r`192 m/s`, r`3 m/s`],
        correctAnswer: 3,
        explanation: r`Put in what you know: 24 = 8 × v, so v = 24 ÷ 8 = 3 m/s. The value 0.33 m/s divides 8 by 24, the reverse order. The value 16 m/s subtracts, and 192 m/s multiplies the two numbers.`,
      },
      {
        question: r`A passage states that speed is $v = \frac{d}{t}$, where $d$ is the distance in meters, $t$ is the time in seconds, and $v$ is in m/s.

| Animal | Running speed (m/s) |
|---|---|
| Deer | 12 |
| Fox | 9 |

At this speed, how far does the deer run in 2 min?`,
        options: [r`1,440 m`, r`24 m`, r`720 m`, r`6 m`],
        correctAnswer: 0,
        explanation: r`Rearrange to d = v × t, and convert the time: 2 min = 120 s, so d = 12 × 120 = 1,440 m. The value 24 m uses 2 without converting minutes to seconds, and 720 m uses only 60 s. The value 6 m divides 12 by 2.`,
      },
      {
        question: r`A passage states that pressure is $P = \frac{F}{A}$, where $F$ is the force in newtons (N), $A$ is the contact area in m², and $P$ is in pascals (Pa). A hiker tested two kinds of footwear on snow.

| Footwear | Pressure on snow (Pa) | Contact area (m²) |
|---|---|---|
| Snowshoe | 2,500 | 0.2 |
| Boot | 20,000 | 0.025 |

Based on the snowshoe row, what force does the hiker push down with?`,
        options: [r`12,500 N`, r`0.00008 N`, r`500 N`, r`2,500.2 N`],
        correctAnswer: 2,
        explanation: r`Put in what you know: 2,500 = F ÷ 0.2, so F = 2,500 × 0.2 = 500 N. The value 12,500 N divides 2,500 by 0.2 instead of multiplying, and 0.00008 N divides 0.2 by 2,500. The value 2,500.2 N adds the two numbers.`,
      },
    ],
  },
  [r`In $KE = \frac{1}{2}mv^{2}$, the mass doubles in one trial and the speed doubles in another. By what factor does the energy change each time?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A passage states that kinetic energy is $KE = \frac{1}{2}mv^{2}$, where $m$ is mass and $v$ is speed.

| Trial | Cart mass (kg) | Cart speed (m/s) |
|---|---|---|
| 1 | 2 | 1 |
| 2 | 2 | 3 |

Compared with the kinetic energy in Trial 1, the kinetic energy in Trial 2 is:`,
        options: [r`3 times as great`, r`6 times as great`, r`9 times as great`, r`27 times as great`],
        correctAnswer: 2,
        explanation: r`The mass is the same and the speed triples. Speed is squared, so the energy is multiplied by $3^{2}$ = 9. Answering 3 times forgets the square, 6 times doubles the 3, and 27 times cubes it.`,
      },
      {
        question: r`A passage states that density is $D = \frac{m}{V}$, where $m$ is mass and $V$ is volume. A sealed sample of gas was squeezed into a smaller container.

| Condition | Mass (g) | Volume (cm³) |
|---|---|---|
| Before | 40 | 20 |
| After | 40 | 10 |

Compared with its density before, the density of the gas after squeezing is:`,
        options: [r`2 times as great`, r`half as great`, r`4 times as great`, r`the same`],
        correctAnswer: 0,
        explanation: r`Volume is on the bottom of the fraction, so halving it doubles the density: 40 ÷ 10 = 4 g/cm³ against 40 ÷ 20 = 2 g/cm³. Answering half as great treats the volume as if it were on the top. Answering 4 times squares a quantity that is not squared, and "the same" looks only at the unchanged mass.`,
      },
      {
        question: r`A passage states that kinetic energy is $KE = \frac{1}{2}mv^{2}$, where $m$ is mass and $v$ is speed.

| Ball | Mass (kg) | Speed (m/s) |
|---|---|---|
| X | 1 | 4 |
| Y | 3 | 2 |

Compared with the kinetic energy of Ball X, the kinetic energy of Ball Y is:`,
        options: [r`the same`, r`three halves as great`, r`3 times as great`, r`three fourths as great`],
        correctAnswer: 3,
        explanation: r`Tripling the mass multiplies the energy by 3, and halving the speed multiplies it by $(\frac{1}{2})^{2}$ = one fourth, so the total factor is 3 × one fourth = three fourths (8 J for X against 6 J for Y). Three halves forgets to square the half. Three times ignores the speed, and "the same" lets the changes cancel.`,
      },
      {
        question: r`A passage states that the gravitational force between two objects is $F = \frac{Gm_{1}m_{2}}{d^{2}}$, where $d$ is the distance between their centers and $G$ is a constant.

| Orbit | Satellite's distance from Earth's center (km) |
|---|---|
| Low | 7,000 |
| High | 14,000 |

Compared with the force on the satellite in the low orbit, the force in the high orbit is:`,
        options: [r`half as great`, r`one fourth as great`, r`2 times as great`, r`4 times as great`],
        correctAnswer: 1,
        explanation: r`The distance doubles, and it is squared on the bottom of the fraction, so the force is divided by $2^{2}$ = 4: one fourth as great. Half as great forgets the square. Answering 2 or 4 times as great treats the distance as if it were on the top.`,
      },
      {
        question: r`A passage states that pressure is $P = \frac{F}{A}$, where $F$ is the force and $A$ is the area it pushes on.

| Setup | Force (N) | Area (m²) |
|---|---|---|
| 1 | 100 | 0.5 |
| 2 | 200 | 2.0 |

Compared with the pressure in Setup 1, the pressure in Setup 2 is:`,
        options: [r`2 times as great`, r`8 times as great`, r`half as great`, r`the same`],
        correctAnswer: 2,
        explanation: r`The force doubles, which doubles the pressure, but the area is 4 times as large and sits on the bottom, which divides it by 4: 2 ÷ 4 = one half (100 Pa against 200 Pa). Answering 2 times ignores the area, and 8 times multiplies by the area instead of dividing. Answering "the same" assumes the two changes cancel.`,
      },
      {
        question: r`A passage states that kinetic energy is $KE = \frac{1}{2}mv^{2}$, where $m$ is mass and $v$ is speed.

| Trial | Cart mass (kg) | Kinetic energy (J) |
|---|---|---|
| 1 | 3 | 6 |
| 2 | 3 | 24 |

The cart's speed in Trial 2 was its speed in Trial 1 multiplied by:`,
        options: [r`2`, r`4`, r`8`, r`16`],
        correctAnswer: 0,
        explanation: r`The mass is the same and the energy is 4 times as great. Because energy depends on speed squared, the speed was multiplied by 2, since $2^{2}$ = 4. Answering 4 forgets the square, 16 squares the factor instead of undoing the square, and 8 doubles the 4.`,
      },
    ],
  },
}
