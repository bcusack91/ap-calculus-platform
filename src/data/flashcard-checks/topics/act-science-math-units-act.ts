import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-math-units-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A table column reads 'Length (cm)' and the question asks about a wire 'longer than 2 m'. What do you do before you compare, and which way does the number move?`]: {
    question: r`Four tissue samples were weighed on a balance.

| Sample | Mass (mg) |
|---|---|
| P | 250 |
| Q | 1,800 |
| R | 2,600 |
| S | 3,400 |

Which sample had a mass greater than 2 g and less than 3 g?`,
    options: [r`Sample P`, r`Sample Q`, r`Sample R`, r`Sample S`],
    correctAnswer: 2,
    explanation: r`Convert the question's limits into the table's unit: a gram is the bigger unit, so 2 g × 1,000 = 2,000 mg and 3 g × 1,000 = 3,000 mg. Only Sample R (2,600 mg) falls between them. Sample Q is 1.8 g, just under the limit, and Sample S is 3.4 g, just over it. Sample P comes from multiplying by 100 instead of 1,000, which makes the limits 200 mg and 300 mg.`,
  },
  [r`A table lists $3 \times 10^{-4}$ m, $8 \times 10^{-6}$ m and $1 \times 10^{-7}$ m. Which value is largest, and what do you compare first?`]: {
    question: r`The table gives the typical diameter of four kinds of particle found in air.

| Particle | Diameter (m) |
|---|---|
| Pollen | $2.5 \times 10^{-5}$ |
| Smoke | $5 \times 10^{-7}$ |
| Sea salt | $8 \times 10^{-6}$ |
| Soot | $9 \times 10^{-8}$ |

Which particle has a diameter greater than $1 \times 10^{-6}$ m and less than $1 \times 10^{-5}$ m?`,
    options: [r`Sea salt`, r`Pollen`, r`Smoke`, r`Soot`],
    correctAnswer: 0,
    explanation: r`Compare exponents first. Sea salt, $8 \times 10^{-6}$ m, has the exponent -6, so it is above $1 \times 10^{-6}$ and below $1 \times 10^{-5}$. Pollen shares the upper limit's exponent, but 2.5 is larger than 1, so it is too big. Smoke ($10^{-7}$) is below the lower limit, and soot has the largest front number, 9, but its exponent of -8 makes it the smallest particle.`,
  },
  [r`An egg cell is $1 \times 10^{-4}$ m wide and a bacterium is $2 \times 10^{-6}$ m wide. How do you find how many times as wide the egg cell is?`]: {
    question: r`The table gives the typical mass of four animals.

| Animal | Mass (g) |
|---|---|
| Ant | $4 \times 10^{-3}$ |
| Bee | $1 \times 10^{-1}$ |
| Mouse | $2 \times 10^{1}$ |
| Rabbit | $2 \times 10^{3}$ |

Based on the table, the mass of the mouse is how many times the mass of the ant?`,
    options: [r`0.5`, r`10,000`, r`20,000`, r`5,000`],
    correctAnswer: 3,
    explanation: r`Divide the front numbers, 2 ÷ 4 = 0.5, and subtract the exponents, 1 - (-3) = 4, so the ratio is 0.5 × 10,000 = 5,000. Answering 0.5 uses only the front numbers, and 10,000 uses only the powers of ten. Answering 20,000 divides the front numbers the wrong way round (4 ÷ 2).`,
  },
  [r`A stem asks what 412 ÷ 7.9 is 'closest to', and the answer choices are far apart. What is the fastest move, and what rounding mistake do you avoid?`]: {
    question: r`Three heaters were each switched on for a short time. The energy a heater uses equals its power multiplied by the time it is on.

| Heater | Power (W) | Time on (s) |
|---|---|---|
| 1 | 49.6 | 20 |
| 2 | 98.7 | 31 |
| 3 | 151 | 9.8 |

The energy used by Heater 2 is closest to which of the following?`,
    options: [r`1,500 J`, r`3,000 J`, r`130 J`, r`30,000 J`],
    correctAnswer: 1,
    explanation: r`Round each number to the nearest easy number: about 100 W × 30 s = 3,000 J. The value 1,500 J is Heater 3's energy (about 150 × 10), the wrong row. The value 130 J adds the power and the time, and 30,000 J slips a power of ten.`,
  },
  [r`A unit reads 'g/mL', and a question asks for the ratio of 12 to 6. What does 'per' tell you to do, and does the order of a ratio matter?`]: {
    question: r`Ecologists counted insect larvae in a stream at three sites.

| Site | Mayfly larvae | Stonefly larvae |
|---|---|---|
| 1 | 20 | 10 |
| 2 | 18 | 6 |
| 3 | 12 | 12 |

At Site 2, what was the ratio of stonefly larvae to mayfly larvae?`,
    options: [r`3 to 1`, r`1 to 3`, r`1 to 4`, r`3 to 4`],
    correctAnswer: 1,
    explanation: r`A ratio of A to B is A ÷ B in that order: stoneflies to mayflies is 6 to 18, which is 1 to 3. Answering 3 to 1 gives mayflies to stoneflies, the reverse order. The values 1 to 4 and 3 to 4 compare one kind with the total of 24 larvae instead of with the other kind.`,
  },
  [r`Four solutions list salt (g) and water (mL), each with a different amount of water. What is the fast way to find the greatest concentration, and what is the trap?`]: {
    question: r`A gardener mixed four batches of liquid plant food.

| Batch | Plant food (g) | Water (mL) |
|---|---|---|
| A | 4 | 200 |
| B | 9 | 300 |
| C | 6 | 300 |
| D | 6 | 250 |

Which two batches have the same concentration of plant food, in grams per mL of water?`,
    options: [r`Batches B and C`, r`Batches C and D`, r`Batches B and D`, r`Batches A and C`],
    correctAnswer: 3,
    explanation: r`Scale each batch to 100 mL of water: A is 4 ÷ 2 = 2 g, B is 9 ÷ 3 = 3 g, C is 6 ÷ 3 = 2 g, and D is 6 ÷ 2.5 = 2.4 g, so A and C match. Batches B and C share the same amount of water, and C and D share the same amount of plant food, but one column alone cannot give a concentration. Batches B and D are the two strongest mixes, at 3 g and 2.4 g, and they are not equal.`,
  },
  [r`A solution has 3 g of salt per 100 mL of water. How much salt is needed for 500 mL of water, and why is adding the wrong method?`]: {
    question: r`Students counted the earthworms in soil samples taken from three fields.

| Soil | Earthworms per 0.5 m² |
|---|---|
| Clay | 6 |
| Loam | 14 |
| Sand | 3 |

Based on the table, how many earthworms would be expected in 4 m² of the loam field?`,
    options: [r`112`, r`56`, r`28`, r`17.5`],
    correctAnswer: 0,
    explanation: r`The basis is 0.5 m², and 4 m² holds it 4 ÷ 0.5 = 8 times, so expect 8 × 14 = 112 earthworms. The value 56 multiplies 14 by 4 and forgets that the count is per 0.5 m². The value 28 is the count for only 1 m², and 17.5 adds the extra 3.5 m² to the count instead of multiplying.`,
  },
  [r`20 g of salt is stirred into 80 g of water. What percent of the mixture is salt, and what counts as the whole?`]: {
    question: r`A sealed jar of air was separated into its gases, and the volume of each was measured.

| Gas | Volume (mL) |
|---|---|
| Nitrogen | 380 |
| Oxygen | 100 |
| Other gases | 20 |

What percent of the air in the jar was oxygen?`,
    options: [r`25%`, r`5%`, r`20%`, r`26%`],
    correctAnswer: 2,
    explanation: r`The whole is every gas together: 380 + 100 + 20 = 500 mL, and 100 ÷ 500 = 20%. The value 25% compares oxygen with only the other 400 mL, and 26% compares it with the nitrogen alone. The value 5% divides the whole by the part.`,
  },
  [r`The number of seeds that sprouted rose from 30 to 42. What is the percent change, and which value goes on the bottom?`]: {
    question: r`A student's heart rate was measured during four activities.

| Activity | Heart rate (beats/min) |
|---|---|
| Resting | 60 |
| Walking | 80 |
| Jogging | 120 |
| Sprinting | 150 |

By what percent did the heart rate increase from walking to jogging?`,
    options: [r`33%`, r`40%`, r`67%`, r`50%`],
    correctAnswer: 3,
    explanation: r`The change is 120 - 80 = 40 beats/min, and the starting value for this change is 80, so 40 ÷ 80 = 50%. Dividing by the ending value, 120, gives 33%, and dividing by the resting value, 60, gives 67%. The value 40% reads the change in beats as if it were a percent.`,
  },
  [r`Three trials total 108 seeds sprouted, and a fourth trial brings the average to 38. How do you find the number in the fourth trial?`]: {
    question: r`Two lab groups weighed the acorns they collected.

| Group | Number of acorns | Mean mass (g) |
|---|---|---|
| 1 | 4 | 3.0 |
| 2 | 6 | 4.0 |

What is the mean mass of all 10 acorns together?`,
    options: [r`3.4 g`, r`3.5 g`, r`3.6 g`, r`36 g`],
    correctAnswer: 2,
    explanation: r`Work backward to the sums: Group 1's acorns total 4 × 3.0 = 12 g and Group 2's total 6 × 4.0 = 24 g, so the mean is 36 ÷ 10 = 3.6 g. The value 3.5 g averages the two means, which ignores that the groups have different numbers of acorns. The value 3.4 g swaps the group sizes, and 36 g is the total with no division.`,
  },
  [r`In Group A, 30 of 40 seeds sprouted; in Group B, 42 of 60 sprouted. Which group had the higher sprouting rate, and what is the trap?`]: {
    question: r`Plant scientists surveyed two orchards for a leaf disease.

| Orchard | Trees surveyed | Trees with the disease |
|---|---|---|
| X | 200 | 30 |
| Y | 50 | 10 |

Which orchard had the lower rate of disease, and why?`,
    options: [
      r`Orchard Y, since only 10 of its trees had the disease`,
      r`Orchard X, since 15% of its trees had it, against 20%`,
      r`Orchard Y, since 20% of its trees had it, against 15%`,
      r`Neither, since the two orchards had equal disease rates`,
    ],
    correctAnswer: 1,
    explanation: r`The orchards are different sizes, so compare percents: 30 ÷ 200 = 15% for X and 10 ÷ 50 = 20% for Y, so X has the lower rate. Choosing Orchard Y for its count of 10 compares counts, not rates. Choosing Y for its 20% picks the higher rate, and calling the rates equal skips the division.`,
  },
  [r`A distance (m) against time (s) graph is a straight line from (6, 20) to (10, 50). How do you find the speed, and what is its unit?`]: {
    question: r`A graph shows the depth of water in a draining tank (cm, y-axis) against time (min, x-axis). The graph is a straight line from the point (5, 70) to the point (15, 30).

Based on the graph, at what rate did the depth of the water decrease?`,
    options: [r`4 cm/min`, r`2 cm/min`, r`14 cm/min`, r`40 cm/min`],
    correctAnswer: 0,
    explanation: r`The slope is the change in y over the change in x: (30 - 70) ÷ (15 - 5) = -40 ÷ 10 = -4, so the depth falls 4 cm/min. The values 2 and 14 divide a single point's coordinates (30 ÷ 15 and 70 ÷ 5) instead of using the change between the points. The value 40 is the change in depth with no division by time.`,
  },
  [r`A cyclist rides at 5 m/s for 4 s, stops for 2 s, then rides at 7.5 m/s for 4 s. What is the average speed for the whole trip, and why is the mean of the three rates wrong?`]: {
    question: r`A drone flew a test route in three legs.

| Leg | Distance flown (m) | Time (s) |
|---|---|---|
| 1 | 80 | 20 |
| 2 | 0 (hovering) | 10 |
| 3 | 120 | 20 |

What was the drone's average speed for the whole route?`,
    options: [r`4.0 m/s`, r`3.3 m/s`, r`5.0 m/s`, r`6.0 m/s`],
    correctAnswer: 0,
    explanation: r`Average speed is total distance ÷ total time: 200 m ÷ 50 s = 4.0 m/s. The legs have speeds of 4, 0 and 6 m/s, and their mean, about 3.3 m/s, is wrong because the legs last different lengths of time. The value 5.0 m/s averages only the two moving legs, and 6.0 m/s is the fastest leg alone.`,
  },
  [r`A passage gives $KE = \frac{1}{2}mv^{2}$, with $m$ in kg and $v$ in m/s. What is the energy of a 4 kg cart at 3 m/s, and what are the three common slips?`]: {
    question: r`A passage states that the energy stored in a stretched spring is $E = \frac{1}{2}kx^{2}$, where $k$ is the spring constant in N/m, $x$ is the stretch in meters, and $E$ is in joules (J).

| Spring | $k$ (N/m) | Stretch (cm) |
|---|---|---|
| 1 | 100 | 20 |
| 2 | 200 | 10 |
| 3 | 400 | 5 |

Based on the formula and the table, how much energy does Spring 2 store?`,
    options: [r`10 J`, r`1 J`, r`200 J`, r`10,000 J`],
    correctAnswer: 1,
    explanation: r`Convert first: 10 cm = 0.1 m. Then square the stretch, $0.1^{2}$ = 0.01, so E = ½ × 200 × 0.01 = 1 J. The value 10,000 J uses the stretch of 10 in centimeters, and 10 J skips the exponent (½ × 200 × 0.1). The value 200 J squares the whole product 200 × 0.1 instead of only the stretch.`,
  },
  [r`A passage gives $V = IR$. A 12 V battery drives a current of 0.5 A. How do you find the resistance $R$?`]: {
    question: r`A passage states that the speed of a wave is $v = f\lambda$, where $f$ is the frequency in hertz (Hz), $\lambda$ is the wavelength in meters, and $v$ is in m/s.

| Wave | Speed (m/s) | Frequency (Hz) |
|---|---|---|
| Sound in air | 340 | 170 |
| Sound in water | 1,500 | 500 |

What is the wavelength of the sound wave in air?`,
    options: [r`0.5 m`, r`170 m`, r`2 m`, r`57,800 m`],
    correctAnswer: 2,
    explanation: r`Put in what you know, then divide: 340 = 170 × λ, so λ = 340 ÷ 170 = 2 m. The value 0.5 m divides the frequency by the speed, the reverse order. The value 170 m subtracts the two numbers, and 57,800 m multiplies the speed by the frequency instead of dividing.`,
  },
  [r`In $KE = \frac{1}{2}mv^{2}$, the mass doubles in one trial and the speed doubles in another. By what factor does the energy change each time?`]: {
    question: r`A passage states that the sound intensity at a distance $d$ from a small speaker is $I = \frac{P}{4\pi d^{2}}$, where $P$ is the speaker's power.

A microphone was placed at two positions in front of the same speaker.

| Position | Distance from speaker (m) |
|---|---|
| 1 | 2 |
| 2 | 6 |

Compared with the intensity at Position 1, the intensity at Position 2 is:`,
    options: [r`one third as great`, r`3 times as great`, r`9 times as great`, r`one ninth as great`],
    correctAnswer: 3,
    explanation: r`The distance triples, and it is squared on the bottom of the fraction, so the intensity is divided by $3^{2}$ = 9: one ninth as great. Answering one third forgets the square. Answering 3 or 9 times as great treats the distance as if it were on the top of the fraction.`,
  },
}
