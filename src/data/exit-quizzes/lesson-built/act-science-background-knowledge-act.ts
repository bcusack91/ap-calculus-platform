/**
 * Exit-quiz pool for the ACT Science Background Knowledge lesson (Part 1 life
 * science: cell parts, photosynthesis and respiration, DNA to protein, genetics,
 * ecology; Part 2 chemistry: atoms and ions, pH, phase changes, density,
 * conservation of mass; Part 3 physics and earth & space: force, energy, waves,
 * circuits, water cycle, rocks, plate tectonics, seasons, solar system).
 * Every item gives a short scenario or data set and needs one outside fact the
 * lesson teaches. Tagged by exam-yield tier (see ../lesson-built.ts).
 */
import { makeLessonExitQuiz, type LessonExitItem } from '../lesson-built'

export const EXIT_POOL: LessonExitItem[] = [
  // ───────────────────────── Part 1: Life Science ─────────────────────────
  {
    question: `A student compared cells from two parts of the same bean plant. The leaf cells contained many small, green, oval structures. The root cells, which grow underground, contained none of them.

These structures are most likely:`,
    options: [`mitochondria`, `ribosomes`, `chloroplasts`, `nuclei`],
    correctAnswer: 2,
    explanation: `Chloroplasts are the green structures that carry out photosynthesis, so they are found in leaf cells that receive light and not in roots. Mitochondria, ribosomes and a nucleus are present in both leaf and root cells, so none of them could be missing from the roots.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A water plant was placed in a beaker of water under a lamp. Bubbles of gas rose from its leaves, and a student counted them.

| Distance from lamp (cm) | Bubbles per minute |
|---|---|
| 10 | 40 |
| 20 | 22 |
| 40 | 9 |

The gas in the bubbles is most likely:`,
    options: [`carbon dioxide`, `oxygen`, `nitrogen`, `hydrogen`],
    correctAnswer: 1,
    explanation: `More light gives more bubbles, so the gas is a product of photosynthesis, and photosynthesis releases oxygen. Carbon dioxide is what photosynthesis takes in, and it is released by respiration, which does not speed up with light. Nitrogen and hydrogen are not products of either process.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `A field study recorded how four organisms in a forest obtain their energy.

| Organism | Source of energy |
|---|---|
| W | Sunlight |
| X | Eats W |
| Y | Eats X |
| Z | Breaks down dead W, X and Y |

In this ecosystem, organism Z is best described as a:`,
    options: [`producer`, `herbivore`, `predator`, `decomposer`],
    correctAnswer: 3,
    explanation: `An organism that gets its energy by breaking down dead material is a decomposer. The producer is W, which uses sunlight. X eats the producer, so X is the herbivore, and Y, which eats another consumer, is the predator.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In pea plants, the allele for round seeds (R) is dominant to the allele for wrinkled seeds (r). A plant with genotype RR is crossed with a plant with genotype rr, and the cross produces 200 seeds.

These 200 seeds are expected to be:`,
    options: [`all round`, `all wrinkled`, `half round and half wrinkled`, `three-fourths round`],
    correctAnswer: 0,
    explanation: `Every offspring receives R from one parent and r from the other, so all are Rr, and the dominant R makes every seed round. Half and half is the result of Rr × rr, and three-fourths round is the result of Rr × Rr. Wrinkled seeds need two r alleles, which no offspring of this cross has.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `Two insulated flasks were set up at 20°C. Flask A held living, sprouting bean seeds. Flask B held the same mass of bean seeds that had been boiled and cooled, which killed them. After 24 hours, Flask A was at 27°C and Flask B was still at 20°C.

The temperature rise in Flask A is best explained by which statement?`,
    options: [
      `Living seeds release heat as they carry out respiration`,
      `Living seeds absorb light as they carry out photosynthesis`,
      `Boiled seeds absorb heat from the air as they break down`,
      `Boiled seeds take in oxygen that living seeds give off`,
    ],
    correctAnswer: 0,
    explanation: `Living cells release energy from food by cellular respiration, and part of that energy leaves as heat, which warms the insulated flask. Photosynthesis takes in light energy and would not warm a flask of sprouting seeds. The boiled seeds are dead, so they neither respire nor exchange gases, and their flask did not change at all.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In fruit flies, the allele for normal wings (N) is dominant to the allele for short wings (n). Two flies that are both Nn are mated and produce 80 offspring.

About how many of the offspring are expected to have short wings?`,
    options: [`0`, `20`, `40`, `60`],
    correctAnswer: 1,
    explanation: `The cross Nn × Nn gives 1 NN : 2 Nn : 1 nn, so one-fourth of the offspring are nn with short wings: 80 ÷ 4 = 20. The number 60 is the three-fourths with normal wings. 40 is the number that are Nn, which have normal wings, and 0 assumes two normal-winged parents cannot have a short-winged offspring.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 1,
  },
  {
    question: `The rate of a reaction controlled by an enzyme from a mammal was measured at five temperatures.

| Temperature (°C) | 10 | 25 | 37 | 50 | 70 |
|---|---|---|---|---|---|
| Reaction rate (units/min) | 2 | 5 | 9 | 4 | 0 |

Which statement best explains the result at 70°C?`,
    options: [
      `The enzyme had been used up by the reaction`,
      `The enzyme had been turned into the product`,
      `The reacting molecules were moving too slowly`,
      `The heat had changed the shape of the enzyme`,
    ],
    correctAnswer: 3,
    explanation: `An enzyme is a protein, and heat well above its best temperature changes its shape so that it no longer works. Enzymes are not used up or turned into product by the reactions they speed up. Molecules move faster, not more slowly, at a higher temperature.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In a grassland, grass is eaten by rabbits and rabbits are eaten by foxes. Over one year, the grass in a study plot stored 50,000 kJ of energy.

About how much of that energy would be expected to reach the foxes?`,
    options: [`45,000 kJ`, `5,000 kJ`, `500 kJ`, `50 kJ`],
    correctAnswer: 2,
    explanation: `About 10% of the energy at one level reaches the next: 5,000 kJ reaches the rabbits and 10% of that, 500 kJ, reaches the foxes. The value 5,000 kJ stops after one step. 45,000 kJ is the 90% lost at the first step, not the amount passed on.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A beetle species has a light form and a dark form, and the color is inherited. Birds eat the beetles they can see on tree bark. After a fire blackened the trees in a forest, the beetle population was sampled.

| Years after fire | 0 | 5 | 10 |
|---|---|---|---|
| Dark beetles (%) | 10 | 45 | 80 |

Which statement best explains the change?`,
    options: [
      `Dark beetles were eaten less often and left more offspring`,
      `Light beetles slowly turned dark to match the burned bark`,
      `Soot stained the beetles, and the stain passed to offspring`,
      `Birds chose dark beetles more often after the trees burned`,
    ],
    correctAnswer: 0,
    explanation: `This is natural selection: on black bark the dark beetles are harder to see, so more of them survive, reproduce and pass on the dark allele. Individual beetles do not change an inherited color during their lives, and a stain on the body is not inherited. If birds had eaten more dark beetles, the dark form would have become rarer.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Yeast cells were treated with a new drug, and three quantities were then compared with those in untreated cells.

| Quantity measured | Treated cells (% of untreated) |
|---|---|
| DNA per cell | 100 |
| mRNA per cell | 100 |
| New protein made per hour | 2 |

The drug most likely interferes directly with:`,
    options: [
      `the copying of DNA before cell division`,
      `the transcription of DNA into mRNA`,
      `the translation of mRNA at ribosomes`,
      `the storage of DNA inside the nucleus`,
    ],
    correctAnswer: 2,
    explanation: `The route is DNA to mRNA to protein. DNA and mRNA are both at normal levels, so the steps up to and including transcription still work, and the block must be at translation, where ribosomes build protein from mRNA. Blocking transcription would lower the mRNA level, and a problem with copying or storing DNA would show in the DNA row.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A leafy plant was sealed in a clear chamber, and the change in the carbon dioxide level of the air was measured at five light intensities.

| Light intensity (units) | 0 | 100 | 200 | 400 | 800 |
|---|---|---|---|---|---|
| Carbon dioxide change (ppm/min) | +4 | +2 | 0 | −3 | −5 |

Which statement best describes the plant at a light intensity of 200 units?`,
    options: [
      `It carries out neither photosynthesis nor respiration`,
      `It carries out photosynthesis but no respiration`,
      `It carries out respiration but no photosynthesis`,
      `Its photosynthesis and respiration run at matching rates`,
    ],
    correctAnswer: 3,
    explanation: `Respiration releases carbon dioxide all the time (+4 in the dark), and photosynthesis removes more of it as the light increases. A change of 0 means the two rates are equal, not that either has stopped. Respiration alone is what happens at 0 units, and photosynthesis with no respiration never happens in a living plant.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In one breed of rabbit, the allele for short fur (S) is dominant to the allele for long fur (s). Two short-furred rabbits were mated, and their first offspring had long fur.

What is the probability that their next offspring will have long fur?`,
    options: [`0%`, `25%`, `50%`, `75%`],
    correctAnswer: 1,
    explanation: `A long-furred offspring is ss, so each short-furred parent must carry an s and both are Ss. The cross Ss × Ss gives ss one-fourth of the time, and each birth is a separate event, so the chance is 25%. The value 75% is the chance of short fur. 0% assumes the one long-furred offspring has "used up" the chance, and 50% is the result for Ss × ss.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Identical cylinders cut from one potato were weighed, soaked for two hours in sugar solutions of different concentrations, and weighed again. Sugar cannot cross the cell membranes, but water can.

| Sugar concentration (mol/L) | 0.0 | 0.2 | 0.3 | 0.4 | 0.6 |
|---|---|---|---|---|---|
| Change in mass (%) | +8 | +3 | 0 | −4 | −9 |

The concentration of dissolved solutes inside the potato cells is closest to:`,
    options: [`0.0 mol/L`, `0.2 mol/L`, `0.3 mol/L`, `0.6 mol/L`],
    correctAnswer: 2,
    explanation: `Water moves by osmosis toward the side with more dissolved solute. At 0.3 mol/L the cylinders neither gained nor lost water, so the inside and the outside had the same solute concentration. At 0.0 and 0.2 mol/L the cells gained water, so the inside was more concentrated than those solutions; at 0.6 mol/L they lost water, so the inside was less concentrated.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },

  // ───────────────────────── Part 2: Chemistry ─────────────────────────
  {
    question: `A reference table lists sodium with an atomic number of 11 and a mass number of 23.

How many electrons does a neutral atom of sodium have?`,
    options: [`11`, `12`, `23`, `34`],
    correctAnswer: 0,
    explanation: `The atomic number is the number of protons, 11, and a neutral atom has the same number of electrons as protons. The value 12 is the number of neutrons (23 − 11). 23 is the mass number, and 34 adds the two numbers in the table.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student measured the pH of four liquids.

| Liquid | pH |
|---|---|
| Stomach acid | 2.0 |
| Milk | 6.5 |
| Seawater | 8.0 |
| Ammonia cleaner | 11.0 |

Which of the liquids are basic?`,
    options: [
      `Stomach acid and milk`,
      `Milk and seawater`,
      `Stomach acid and ammonia cleaner`,
      `Seawater and ammonia cleaner`,
    ],
    correctAnswer: 3,
    explanation: `A base has a pH above 7, which is true only of seawater (8.0) and ammonia cleaner (11.0). Stomach acid and milk are both below 7, so they are acidic. Milk and seawater are the two closest to neutral, and stomach acid and ammonia are the two farthest from it, but neither pair is on the basic side together.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `On a humid day with an air temperature of 30°C, a student filled a dry glass with water at 5°C. Within minutes, drops of water had formed on the outside of the glass. The glass did not leak.

The drops formed by which process?`,
    options: [`Evaporation`, `Sublimation`, `Condensation`, `Melting`],
    correctAnswer: 2,
    explanation: `Water vapor in the warm air cooled when it touched the cold glass and changed from gas to liquid, which is condensation. Evaporation is the reverse change, liquid to gas. Sublimation and melting both start from a solid, and no solid is involved here.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student found that a metal cube had a mass of 60 g and a volume of 20 cm³.

What is the density of the metal?`,
    options: [`0.33 g/cm³`, `3 g/cm³`, `40 g/cm³`, `80 g/cm³`],
    correctAnswer: 1,
    explanation: `Density is mass divided by volume: 60 g ÷ 20 cm³ = 3 g/cm³. Dividing the other way, volume by mass, gives 0.33. Subtracting the two numbers gives 40 and adding them gives 80, and neither is a density.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `In a lab, students found that a sugar cube crushed into small grains dissolved in water much faster than an identical whole cube, because the grains exposed more surface to the water. Which everyday practice relies on the same principle?`,
    options: [
      `Stirring iced tea with a spoon so that the ice melts sooner`,
      `Using hot water so instant coffee granules dissolve faster`,
      `Cutting potatoes into small cubes to cook faster`,
      `Putting a lid on a pot so that its water boils sooner`,
    ],
    correctAnswer: 2,
    explanation: `Small potato cubes expose more surface to the hot water, just as crushed grains exposed more surface to the water in the lab. Stirring speeds melting by moving the liquid around, and hot water speeds dissolving by raising the temperature, so both use a different mechanism. A lid speeds boiling by trapping heat, not by adding surface.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A sample of solid substance X at 20°C was heated at a steady rate for 20 minutes. A graph of its temperature against time showed two flat stretches: one at 45°C from minute 3 to minute 6, and one at 120°C from minute 10 to minute 18. Between and after the flat stretches, the temperature rose steadily.

When the sample was at 80°C, substance X was:`,
    options: [`entirely a solid`, `entirely a liquid`, `entirely a gas`, `part liquid and part gas`],
    correctAnswer: 1,
    explanation: `The temperature stays constant during a phase change, so X melts at 45°C and boils at 120°C. At 80°C it is above its melting point and below its boiling point, so it is a liquid. It was solid only below 45°C, and gas appears only once the sample reaches 120°C.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `A student put vinegar and a small paper packet of baking soda in a flask, sealed the flask tightly and found its total mass to be 250.0 g. She then shook the flask so that the two mixed. The mixture fizzed as a gas was produced. The flask stayed sealed.

What was the total mass of the sealed flask after the reaction?`,
    options: [
      `Less than 250.0 g, because a gas was produced`,
      `Less than 250.0 g, because the solid dissolved`,
      `More than 250.0 g, because new substances formed`,
      `Exactly 250.0 g, because no atoms entered or left`,
    ],
    correctAnswer: 3,
    explanation: `A reaction rearranges atoms without creating or destroying them, and the sealed flask kept every atom inside, including the gas, so the mass stayed 250.0 g. A gas has mass, so producing one lowers the reading only if it escapes. Dissolving and forming new substances do not change the total mass either.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 2,
  },
  {
    question: `Two water samples were tested with a pH meter. Sample X had a pH of 3, and Sample Y had a pH of 5.

Compared with Sample Y, the acidity of Sample X is:`,
    options: [`2 times as great`, `20 times as great`, `100 times as great`, `one-hundredth as great`],
    correctAnswer: 2,
    explanation: `The lower pH is the more acidic, and each pH unit is a factor of 10, so two units are 10 × 10 = 100 times. "2 times" reads the pH difference as the factor, and "20 times" multiplies 2 by 10 instead of multiplying 10 by 10. "One-hundredth" has the right factor but takes the higher pH as the more acidic.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `When methane burns, it reacts with oxygen to form carbon dioxide and water and nothing else. In one trial, 16 g of methane reacted completely with 64 g of oxygen, and 44 g of carbon dioxide was collected.

What mass of water was produced?`,
    options: [`20 g`, `36 g`, `44 g`, `80 g`],
    correctAnswer: 1,
    explanation: `Mass is conserved: the reactants total 16 + 64 = 80 g, so the products total 80 g, and the water is 80 − 44 = 36 g. The value 80 g is the total of all the products, not the water alone. 20 g subtracts the carbon dioxide from the oxygen only, leaving out the methane.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Three liquids that do not mix were poured into a tall cylinder and formed layers. A solid plastic bead dropped into the cylinder came to rest at the boundary between the water and the syrup.

| Material | Density (g/mL) |
|---|---|
| Oil | 0.9 |
| Water | 1.0 |
| Syrup | 1.4 |
| Bead | 1.2 |

If the bead were cut into two equal halves and both were dropped in, each half would:`,
    options: [
      `rest between the water and the syrup, as its density is the same`,
      `rest between the oil and the water, because it has half the mass`,
      `float on top of the oil, because it has only half the mass`,
      `sink to the bottom of the syrup, because it has half the volume`,
    ],
    correctAnswer: 0,
    explanation: `Cutting the bead halves both its mass and its volume, so its density stays 1.2 g/mL: still denser than water and less dense than syrup. The options that move the half-bead upward judge by mass alone, and the one that sinks it judges by volume alone. Where an object rests depends on density, not on mass or size.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A table lists the particles in four atoms or ions.

| Particle | Protons | Neutrons | Electrons |
|---|---|---|---|
| P | 17 | 18 | 17 |
| Q | 17 | 20 | 17 |
| R | 18 | 19 | 18 |
| S | 17 | 18 | 18 |

Which two particles are neutral atoms that are isotopes of the same element?`,
    options: [`P and Q`, `P and S`, `Q and R`, `R and S`],
    correctAnswer: 0,
    explanation: `Isotopes have the same number of protons and different numbers of neutrons: P and Q both have 17 protons, with 18 and 20 neutrons, and both are neutral. P and S have identical nuclei; S is simply the ion of P with one extra electron. Q and R share a mass number of 37 but have different proton counts, and R and S share only an electron count.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A student weighed a 10.0 g pad of steel wool, which is mostly iron, and heated it strongly in an open dish in air. The pad glowed and turned dark gray. After it cooled, its mass was 10.8 g. The student claimed that this result violates the law of conservation of mass.

Is the student's claim correct?`,
    options: [
      `Yes; heating the iron created new atoms in the pad`,
      `Yes; a solid cannot gain mass during any reaction`,
      `No; the iron atoms grew heavier as they were heated`,
      `No; oxygen atoms from the air bonded to the iron`,
    ],
    correctAnswer: 3,
    explanation: `The iron reacted with oxygen from the air, and the oxygen atoms that joined the solid account for the extra 0.8 g; the total mass of iron plus oxygen did not change. Atoms are not created in a reaction, and an atom's mass does not change when it is heated. The law applies to all the reactants and products together, not to the solid alone.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `At sea level, two identical open pots each held 1 L of pure water. Pot A was kept boiling on a low flame, and Pot B was kept boiling on a high flame. A thermometer in Pot A read 100°C.

The thermometer in Pot B most likely read:`,
    options: [
      `100°C, with the water boiling away faster`,
      `100°C, with the water boiling away more slowly`,
      `more than 100°C, with the water boiling away faster`,
      `more than 100°C, with the water boiling away at the same rate`,
    ],
    correctAnswer: 0,
    explanation: `The temperature stays constant during a phase change, so boiling water stays at 100°C however strong the flame is. The extra heat from the high flame goes into turning liquid into gas, so the water in Pot B boils away faster. The options above 100°C assume that more heat must always mean a higher temperature.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },

  // ───────────────────────── Part 3: Physics and Earth & Space ─────────────────────────
  {
    question: `On the Moon, where there is no air, an astronaut held a 1.3 kg hammer and a 0.03 kg feather at the same height and released them at the same moment.

Which statement describes what happened?`,
    options: [
      `The hammer landed first, because it has more mass`,
      `The feather landed first, because it has less mass`,
      `They landed together, because there is no air resistance`,
      `Neither one fell, because there is no gravity on the Moon`,
    ],
    correctAnswer: 2,
    explanation: `With no air resistance, all objects fall with the same acceleration whatever their mass, so the two landed together. On Earth the feather falls slowly only because of the air. The Moon does have gravity, weaker than Earth's, so both objects fall.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A roller coaster car starts from rest at the top of a hill and rolls down with very little friction.

| Position | Height (m) | Speed (m/s) |
|---|---|---|
| Top | 30 | 0 |
| Bottom | 0 | 24 |

The main energy change as the car rolls down the hill is:`,
    options: [
      `gravitational potential energy to kinetic energy`,
      `kinetic energy to gravitational potential energy`,
      `thermal energy to gravitational potential energy`,
      `kinetic energy to chemical potential energy`,
    ],
    correctAnswer: 0,
    explanation: `The car loses height, so it loses gravitational potential energy, and it gains speed, so it gains kinetic energy. "Kinetic energy to gravitational potential energy" describes the reverse trip, a car coasting up a hill. No chemical energy is stored, and thermal energy is not turning into height.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `After a rain shower, a student measured the depth of a puddle on a sealed concrete playground on a sunny day. No water drained away or soaked in.

| Time | 9 a.m. | 11 a.m. | 2 p.m. |
|---|---|---|---|
| Depth (mm) | 8 | 5 | 0 |

The water left the puddle mainly by:`,
    options: [`condensation`, `evaporation`, `precipitation`, `transpiration`],
    correctAnswer: 1,
    explanation: `Energy from the Sun turned the liquid water into water vapor, which is evaporation. Condensation is the reverse change, vapor to liquid, and precipitation is water falling from clouds, so both would add water. Transpiration is the release of water vapor by plants.`,
    difficulty: 'easy',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `A cliff shows four flat layers of sedimentary rock that have not been folded or overturned. From top to bottom they are Layer 1 (sandstone), Layer 2 (shale), Layer 3 (limestone) and Layer 4 (shale). Each layer contains fossils.

The oldest fossils are most likely found in:`,
    options: [`Layer 1`, `Layer 2`, `Layer 3`, `Layer 4`],
    correctAnswer: 3,
    explanation: `In undisturbed sedimentary rock, each layer was laid down on top of the one before it, so the bottom layer, Layer 4, is the oldest. Layer 1 is at the top and so holds the youngest fossils. The kind of rock in a layer does not decide its age.`,
    difficulty: 'easy',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Three tuning forks were struck in the same room, where the speed of sound was 340 m/s.

| Fork | Frequency (Hz) |
|---|---|
| A | 220 |
| B | 440 |
| C | 880 |

Which fork produced the sound waves with the longest wavelength?`,
    options: [
      `Fork C, because it has the highest frequency`,
      `Fork B, because it has the middle frequency`,
      `None, because all three waves have the same speed`,
      `Fork A, because it has the lowest frequency`,
    ],
    correctAnswer: 3,
    explanation: `Wave speed equals frequency times wavelength, so at the same speed the lowest frequency has the longest wavelength: Fork A. Choosing Fork C treats wavelength as rising with frequency, the reverse of the true relationship. The same speed does not mean the same wavelength, because the frequencies differ.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A 3 Ω resistor was connected to a 9 V battery, and the current through it was measured as 3 A. The resistor was then replaced with a 6 Ω resistor, and the same battery was used.

The current through the 6 Ω resistor was closest to:`,
    options: [`1.5 A`, `3 A`, `6 A`, `54 A`],
    correctAnswer: 0,
    explanation: `Voltage equals current times resistance, so current = 9 V ÷ 6 Ω = 1.5 A: doubling the resistance halves the current. An answer of 6 A doubles the current instead of halving it, and 3 A assumes resistance has no effect. 54 A multiplies the voltage by the resistance.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `The table shows the hours of daylight at City N, which lies at latitude 45° north.

| Month | March | June | September | December |
|---|---|---|---|---|
| Daylight (hours) | 12.0 | 15.5 | 12.0 | 8.5 |

City S lies at latitude 45° south. In December, City S most likely has about how many hours of daylight?`,
    options: [`8.5 hours`, `12.0 hours`, `15.5 hours`, `24.0 hours`],
    correctAnswer: 2,
    explanation: `The seasons are opposite in the two hemispheres. In December the Southern Hemisphere is tilted toward the Sun, so City S has its long summer days, matching City N's June value of 15.5 hours. 8.5 hours assumes both cities have winter together, and 12.0 hours is the March and September value. Daylight lasting 24 hours occurs only near the poles.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Along one coast, a deep ocean trench runs parallel to the shore. A line of active volcanoes stands about 150 km inland, and strong earthquakes are common in the region.

These features are best explained by which statement?`,
    options: [
      `Two plates are moving apart, and new crust forms along the coast`,
      `An ocean plate is sinking beneath the plate that carries the land`,
      `The coast lies in the middle of a plate, far from any boundary`,
      `Rivers have carried sediment from the volcanoes into the trench`,
    ],
    correctAnswer: 1,
    explanation: `Where two plates collide and an ocean plate sinks under the other, a deep trench forms at the boundary, and the sinking plate feeds a line of volcanoes inland. Plates moving apart make a ridge of new crust, not a trench. The middle of a plate has few earthquakes or volcanoes, and sediment would fill a trench, not create one.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A 1 kg block was released from rest at the top of a rough ramp and slid to the bottom.

| Position | Potential energy (J) | Kinetic energy (J) |
|---|---|---|
| Top | 20 | 0 |
| Bottom | 0 | 16 |

Which statement best accounts for the energy values at the bottom of the ramp?`,
    options: [
      `Friction turned 4 J of the energy into heat`,
      `Friction destroyed 4 J of the block's energy`,
      `The block still stores 4 J as potential energy`,
      `Gravity removed 4 J as the block came down`,
    ],
    correctAnswer: 0,
    explanation: `Energy is conserved, so the 20 J at the top must all be somewhere at the bottom: 16 J is kinetic, and friction on the rough ramp turned the other 4 J into heat. Energy is never destroyed. The table shows 0 J of potential energy at the bottom, and gravity is what converts the potential energy into kinetic energy, not something that removes energy.`,
    difficulty: 'medium',
    yield: 'ULTRA_HIGH',
    part: 3,
  },
  {
    question: `An electric bell and a small lamp were switched on inside a sealed glass jar. A pump then slowly removed the air from the jar.

| Air left in jar (%) | 100 | 50 | 10 | 1 |
|---|---|---|---|---|
| Loudness of bell heard outside (units) | 60 | 41 | 15 | 2 |

The lamp looked equally bright throughout. Which statement best explains these results?`,
    options: [
      `Light and sound both need air in order to travel`,
      `Sound needs a material to travel through, but light does not`,
      `Light needs a material to travel through, but sound does not`,
      `The bell rings at a lower frequency when the air is removed`,
    ],
    correctAnswer: 1,
    explanation: `Sound is carried by vibrations of a material, so with almost no air it can hardly leave the jar, while light crosses empty space and the lamp looks the same. If both needed air, the lamp would have dimmed too. "Light needs a material to travel through, but sound does not" reverses the two kinds of wave, and a lower frequency would change the pitch of the bell, not make it almost silent.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A worker pushes a crate across a level warehouse floor with a steady horizontal force of 50 N. A motion sensor shows that the crate moves in a straight line at a constant 2 m/s.

The force of friction on the crate is:`,
    options: [`0 N`, `between 0 N and 50 N`, `exactly 50 N`, `more than 50 N`],
    correctAnswer: 2,
    explanation: `Constant velocity means zero acceleration, so the net force is zero and friction must exactly balance the 50 N push. If friction were less than 50 N, there would be a net forward force and the crate would speed up, which is the common wrong idea that motion needs a leftover force. If friction were more than 50 N, the crate would slow down.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Two identical bulbs, Bulb 1 and Bulb 2, are connected in series with a battery, so that charge leaving the battery passes through Bulb 1 and then through Bulb 2. A meter placed just before Bulb 1 reads a current of 0.2 A.

A meter placed between Bulb 2 and the battery would read:`,
    options: [
      `0.4 A, because the two bulb currents add together`,
      `0.2 A, because a series circuit has only one path`,
      `0.1 A, because Bulb 1 uses up half of the current`,
      `0 A, because the bulbs use up all of the current`,
    ],
    correctAnswer: 1,
    explanation: `In a series circuit there is one path, so the same current passes through every part: 0.2 A everywhere. Bulbs do not use up current; they convert electrical energy into light and heat while the charge keeps flowing. Currents add only where separate branches of a parallel circuit join.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A probe measures the acceleration due to gravity at the surface of two planets.

| Planet | Acceleration due to gravity (m/s²) |
|---|---|
| Earth | 10 |
| Planet Z | 4 |

An astronaut has a mass of 80 kg on Earth. On the surface of Planet Z, the astronaut's mass and weight are:`,
    options: [`80 kg and 800 N`, `32 kg and 320 N`, `32 kg and 800 N`, `80 kg and 320 N`],
    correctAnswer: 3,
    explanation: `Mass is the amount of matter and does not change with location, so it stays 80 kg. Weight is mass times gravity: 80 × 4 = 320 N on Planet Z. The options with 32 kg scale the mass down as if it were the weight, and 800 N is the astronaut's weight on Earth.`,
    difficulty: 'medium',
    yield: 'HIGH',
    part: 3,
  },
  // ───────────────────────── Last-ten-questions items (Dec 2026): the hardest of the section ─────────────────────────
  {
    question: `Three sealed jars each started with air that was 21% oxygen. After two days the oxygen was measured.

| Jar | Contents | Light | Oxygen (%) |
|---|---|---|---|
| 1 | Plant | Yes | 25 |
| 2 | Plant | No | 19 |
| 3 | Snail | Yes | 17 |

A snail uses oxygen at the same rate in light and in darkness. If a jar with the same kind of plant and the same kind of snail were kept in darkness for two days, the oxygen level would be closest to:`,
    options: [`15%`, `17%`, `19%`, `21%`],
    correctAnswer: 0,
    explanation: `In darkness the plant cannot carry out photosynthesis, but it still respires: Jar 2 fell by 2 points. The snail uses 4 points (Jar 3), and darkness does not change that. Together they lower the oxygen by 6 points, from 21% to 15%. The answer 17% leaves out the plant's respiration, and 19% leaves out the snail. Using the plant's gain in light, +4, to cancel the snail gives 21%, but that gain needs light.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In mice, the allele for black fur (B) is dominant to the allele for brown fur (b). A black mouse and a brown mouse had both black and brown offspring. Two of the black offspring were then mated.

Of the BLACK mice produced by this second mating, about what fraction would be expected to carry the b allele?`,
    options: [`one-fourth`, `one-half`, `two-thirds`, `three-fourths`],
    correctAnswer: 2,
    explanation: `The brown parent is bb, so every black offspring of the first mating received a b and must be Bb. Crossing Bb with Bb gives 1 BB to 2 Bb to 1 bb. The question asks only about the black mice, BB and Bb, and 2 of every 3 of those carry b. One-half is the share of all offspring that are Bb, three-fourths is the share that are black, and one-fourth is the share that are brown.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A drop of 1 pH unit means 10 times the concentration of hydrogen ions. A student slowly added a base to samples of a strong acid until each sample was neutral.

| Sample | Volume of acid (mL) | pH of acid | Volume of base needed (mL) |
|---|---|---|---|
| 1 | 100 | 1 | 40 |
| 2 | 50 | 1 | 20 |
| 3 | 50 | 2 | ? |

How much of the same base was most likely needed for Sample 3?`,
    options: [`2 mL`, `4 mL`, `10 mL`, `40 mL`],
    correctAnswer: 0,
    explanation: `The base must match the number of hydrogen ions. Samples 1 and 2 show that half the volume needs half the base. Going from pH 1 to pH 2 makes the ions 10 times less concentrated, so Sample 3 needs one-tenth of the 20 mL used for Sample 2: 2 mL. Starting from Sample 1 but forgetting the smaller volume gives 4 mL. Treating pH 2 as half as acidic gives 10 mL, and treating it as twice as acidic gives 40 mL.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `The table shows the speed of a skydiver, who opened a parachute at 25 s.

| Time (s) | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 |
|---|---|---|---|---|---|---|---|---|
| Speed (m/s) | 40 | 52 | 55 | 55 | 55 | 6 | 5 | 5 |

At which time was the force of air resistance on the skydiver greater than the force of gravity?`,
    options: [`8 s`, `18 s`, `27 s`, `38 s`],
    correctAnswer: 2,
    explanation: `Read the forces from the change in speed. At 8 s the skydiver is still speeding up, so gravity is larger. At 18 s and at 38 s the speed is constant, so the two forces are equal. Between 25 s and 30 s the skydiver slows sharply while still falling, which takes an upward force larger than gravity. Choosing 18 s links the highest speed with the greatest air resistance, but steady speed means balanced forces, with or without the parachute.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A bag was made of a membrane with tiny pores. Iodine, which turns blue-black when it touches starch, can pass through the membrane. Starch cannot.

In a first test, the bag held starch and water, and the beaker around it held iodine and water. After an hour the liquid in the bag was blue-black, the liquid in the beaker was still amber, and the bag had gained mass.

In a second test, the two liquids were switched: the bag held the iodine mixture and the beaker held the starch mixture. After an hour, what was most likely observed?`,
    options: [`Blue-black liquid in the bag; the bag had gained mass`, `Blue-black liquid in the bag; the bag had lost mass`, `Blue-black liquid in the beaker; the bag had gained mass`, `Blue-black liquid in the beaker; the bag had lost mass`],
    correctAnswer: 3,
    explanation: `Two separate movements must be followed. Iodine moves and starch does not, so the color appears wherever the starch is, which is now the beaker. The first test shows that water moves toward the starch side, since the bag gained mass. With the starch outside, water leaves the bag and the bag loses mass. Keeping the first result for either the color or the mass forgets that both depend on where the starch is.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student put 100 g of water and a 10 g tablet in a flask that has a mass of 140 g and sealed it with a cap that has a mass of 5 g. The tablet fizzed, giving off a gas. With the cap still on, the total mass was 255 g. The student then removed the cap, let all of the gas escape, and put the cap back on. The total mass was then 251 g.

If the student had repeated the experiment but left the cap beside the flask, on the same balance, the whole time, the total mass at the end would have been:`,
    options: [`241 g`, `246 g`, `251 g`, `255 g`],
    correctAnswer: 2,
    explanation: `The reaction neither makes nor destroys mass. In the sealed flask the total stayed at 100 + 10 + 140 + 5 = 255 g, and the drop to 251 g shows that 4 g of gas formed. With the flask open, the same 4 g escapes during the reaction, so the end result is the same, 251 g. The cap is on the balance, so leaving it out, 246 g, is an error. The value 255 g assumes that no gas leaves, and 241 g takes the mass of the whole tablet off as well as the gas.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A 1 kg cart and a 4 kg cart stand at rest on a level track with a compressed spring between them. Friction is too small to matter. When the spring is released it pushes the carts apart, and the 1 kg cart leaves at 8 m/s.

Compared with the 1 kg cart, the 4 kg cart was pushed by the spring with:`,
    options: [`a force 4 times as large, and it left at 8 m/s`, `the same amount of force, and it left at 2 m/s`, `the same amount of force, and it left at 8 m/s`, `a force one-fourth as large, and it left at 2 m/s`],
    correctAnswer: 1,
    explanation: `The spring pushes equally hard on both carts, in opposite directions, and for the same time. The same push gives 4 times as much mass only one-fourth of the speed: 8 ÷ 4 = 2 m/s. Expecting 8 m/s forgets that a heavier cart is harder to speed up, or pairs it with a larger force to make up for that. Seeing the slower cart and deciding that its force was smaller mixes up force with speed.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Planets 1 and 2 orbit the same star. On one planet, seasons occur because its axis is tilted. On the other, the axis is not tilted, and seasons occur because its distance from the star changes a great deal during each orbit. The table gives mean temperatures (°C) at cities in the northern and southern halves of each planet, at two opposite points in the orbit.

| | Planet 1, north | Planet 1, south | Planet 2, north | Planet 2, south |
|---|---|---|---|---|
| First point | 30 | 28 | 25 | −3 |
| Opposite point | −5 | −6 | −2 | 24 |

At the first point, what is most likely true?`,
    options: [`Planet 1 is close to the star; Planet 2's northern half is tilted toward it.`, `Planet 1's northern half is tilted toward the star; Planet 2 is close to it.`, `Planet 1 is far from the star; Planet 2's southern half is tilted toward it.`, `Both planets are close to the star, since their northern cities are warm.`],
    correctAnswer: 0,
    explanation: `A change in distance warms or cools a whole planet at once, while a tilt gives the two halves opposite seasons. On Planet 1 both cities are warm at the first point and cold at the second, so distance is the cause, and the planet is close when it is warm. On Planet 2 the north is warm while the south is cold, so tilt is the cause, with the north leaning toward the star. Looking only at the northern cities, which behave alike, hides the difference.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  // ───────── December 2026: harder items for the 30+ quiz (all parts), added at the end so earlier positions stay put ─────────
  {
    question: `A potted plant was sealed in a clear chamber for one full day. Sensors recorded how the amount of carbon dioxide in the chamber changed.

| Period | Length (h) | Change in carbon dioxide (mL per hour) |
|---|---|---|
| Light | 10 | −6 |
| Dark | 14 | +4 |

The plant carries out cellular respiration at the same rate in light and in darkness. During the whole day, how much carbon dioxide did the plant's photosynthesis take in?`,
    options: [`4 mL`, `60 mL`, `100 mL`, `116 mL`],
    correctAnswer: 2,
    explanation: `Only respiration runs in the dark, so it gives off 4 mL each hour, in the light too. For the level to fall 6 mL per hour in the light, photosynthesis must take in 10 mL per hour, and 10 hours of that is 100 mL. The value 60 mL counts only the drop that the sensor saw. The value 4 mL is the net change for the day (60 − 56), and 116 mL adds the two totals.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In a molecule of DNA, each A on one strand is paired with a T on the other strand, and each G is paired with a C. In a certain molecule, 20% of all the bases, counting both strands, are A. In Strand 1 alone, 30% of the bases are A.

What percent of the bases in Strand 1 are T?`,
    options: [`10%`, `20%`, `30%`, `40%`],
    correctAnswer: 0,
    explanation: `The strands are the same length, so the 20% for the whole molecule is the average of the two strands. Strand 1 is 30% A, so Strand 2 must be 10% A. Each of those A's is paired with a T in Strand 1, so Strand 1 is 10% T. A and T are equal only over the whole molecule, which is why 20% and 30% fail for a single strand. The value 40% is A and T together.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `In a grassland, mice eat only grass, snakes eat only mice, and owls eat both mice and snakes. At every step, about 10% of the energy in the food an animal eats becomes part of the animal's body.

Last year the owls added 100 kJ of energy to their bodies. Half of the energy they ate came from mice and half came from snakes. About how much energy in grass was needed to support this growth?`,
    options: [`5,500 kJ`, `10,000 kJ`, `55,000 kJ`, `100,000 kJ`],
    correctAnswer: 2,
    explanation: `To store 100 kJ, the owls ate 1,000 kJ: 500 kJ of mice and 500 kJ of snakes. The mice took 5,000 kJ of grass. The snakes took 5,000 kJ of mice, which took 50,000 kJ of grass. The total is 55,000 kJ. The value 5,500 kJ leaves out the owls' own 10% step. The values 10,000 kJ and 100,000 kJ treat the owls as eating only mice or only snakes.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `Sprouting seeds use oxygen and give off carbon dioxide. Equal masses of the same sprouting seeds were sealed in two flasks of air. Flask 1 also held a chemical that absorbs all of the carbon dioxide the seeds give off. The temperature did not change.

| Flask | Carbon dioxide absorbed? | Change in gas volume after 1 hour (mL) |
|---|---|---|
| 1 | yes | −6 |
| 2 | no | −2 |

How much carbon dioxide did the seeds in Flask 2 give off in the hour?`,
    options: [`2 mL`, `4 mL`, `6 mL`, `8 mL`],
    correctAnswer: 1,
    explanation: `In Flask 1 the carbon dioxide never adds to the gas, so the 6 mL drop is the oxygen used. The seeds in Flask 2 also used 6 mL of oxygen, but the gas fell by only 2 mL, so 4 mL of carbon dioxide must have been added. The value 6 mL is the oxygen used, 2 mL is the net change, and 8 mL adds numbers that should be subtracted.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 1,
  },
  {
    question: `A student measured the pH of a solution of hydrochloric acid, then diluted samples of it with pure water and measured again.

| Times diluted | pH |
|---|---|
| 1 (not diluted) | 3.0 |
| 10 | 4.0 |
| 100 | 5.0 |
| 1,000 | 6.0 |

If another sample were diluted 100,000 times with pure water, its pH would be closest to:`,
    options: [`5.0`, `6.0`, `7.0`, `8.0`],
    correctAnswer: 2,
    explanation: `Following the pattern of 1 pH unit for each tenfold dilution gives 8.0, but a pH above 7 is basic, and adding neutral water to an acid cannot make a base. As the acid is diluted more and more, the pH gets closer and closer to that of pure water, 7.0. It has already reached 6.0 after a dilution of 1,000 times, so 5.0 and 6.0 are too low.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `An ion of Element Z has a charge of 1− and 17 protons. An ion of Element Y has a charge of 2+, 20 neutrons, and the same number of electrons as the ion of Element Z.

What is the mass number of the ion of Element Y?`,
    options: [`36`, `37`, `38`, `40`],
    correctAnswer: 3,
    explanation: `A charge of 1− means one more electron than protons, so the Z ion has 18 electrons. The Y ion also has 18 electrons, but its 2+ charge means it has two more protons than electrons, or 20 protons. Its mass number is 20 + 20 = 40. The value 36 subtracts the 2 instead of adding it, 37 gives Y the 17 protons of Z, and 38 uses the 18 electrons in place of protons.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Solid W melts at 60°C. A student warms a sample of W until half of it has melted and the mixture of solid and liquid is at 60°C. The student then moves the sample into a sealed chamber in which the air and every surface are kept at exactly 60°C.

A day later, the sample will most likely be:`,
    options: [`all liquid, slightly above 60°C`, `all solid, at 60°C`, `all liquid, at 60°C`, `half solid and half liquid, at 60°C`],
    correctAnswer: 3,
    explanation: `Melting takes in heat, and heat flows only from a warmer object to a cooler one. Here the sample and the chamber are at the same temperature, so no heat flows either way and nothing more melts or freezes. Being at the melting point is not enough to melt the rest: more heat must come in, and that takes surroundings above 60°C. Freezing would need surroundings below 60°C.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `Hydrogen gas and oxygen gas react to form water and nothing else. When 4 g of hydrogen and 32 g of oxygen are sparked in a sealed container, both are used up completely.

If 10 g of hydrogen and 40 g of oxygen were sparked in a sealed container, what would the container hold afterward?`,
    options: [`50 g of water and no gas`, `45 g of water and 5 g of hydrogen`, `45 g of water and 5 g of oxygen`, `36 g of water and 14 g of hydrogen`],
    correctAnswer: 1,
    explanation: `The first trial shows that 8 g of oxygen reacts with each gram of hydrogen. All 40 g of oxygen can react with only 5 g of hydrogen, which makes 45 g of water and leaves 5 g of hydrogen. The total is still 50 g, as it must be, but not all of it is water. Having 5 g of oxygen left would mean that hydrogen ran out first. The 36 g in the first trial is not a limit on how much water can form.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 2,
  },
  {
    question: `A resistor is connected to a battery, and an ammeter beside the battery reads 3 A. A second, identical resistor is then added so that each resistor is joined directly to the two ends of the battery. (The voltage of the battery does not change.) A second ammeter is placed beside the first resistor, where it measures only the current in that resistor.

The ammeter beside the battery and the ammeter beside the first resistor will read:`,
    options: [`3 A and 1.5 A`, `3 A and 3 A`, `1.5 A and 1.5 A`, `6 A and 3 A`],
    correctAnswer: 3,
    explanation: `Each resistor is joined directly to the battery, so each one has the full battery voltage and carries 3 A, just as the first one did alone. The battery supplies both, so the current beside it is 6 A. The readings 3 A and 1.5 A assume that the battery always gives out the same current and splits it. The readings 1.5 A and 1.5 A fit two resistors connected one after the other.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A hiker stands between two tall cliffs that face each other and claps once. The hiker hears an echo from one cliff 1 s after the clap and an echo from the other cliff 3 s after the clap. Sound travels at 340 m/s in air.

About how far apart are the two cliffs?`,
    options: [`340 m`, `510 m`, `680 m`, `1,360 m`],
    correctAnswer: 2,
    explanation: `Each echo travels to a cliff and back, so the one-way times are 0.5 s and 1.5 s. The distances are 170 m and 510 m, and the hiker is between the cliffs, so they add to 680 m. The value 1,360 m forgets that sound makes a round trip, 510 m is the distance to the farther cliff only, and 340 m subtracts the two distances.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `At local noon on four dates, students in City M measured the shadow of an upright stick 1 m tall. The shadow pointed south every time.

| Date | Length of noon shadow (m) |
|---|---|
| March 21 | 0.8 |
| June 21 | 1.9 |
| September 21 | 0.8 |
| December 21 | 0.3 |

In which half of Earth is City M, and near which of these dates are its days longest?`,
    options: [`Northern half; June 21`, `Northern half; December 21`, `Southern half; December 21`, `Southern half; June 21`],
    correctAnswer: 2,
    explanation: `A shadow points away from the sun, so the noon sun is always to the north, and the city is well south of the equator. The noon sun is highest when the shadow is shortest, on December 21, and that is summer in the southern half of Earth, when days are longest. Choosing June 21 mistakes the longest shadow for the longest day. A city well north of the equator would have noon shadows that point north.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A ball is dropped from rest 8 m above the floor in a tall tube with no air in it. Potential energy is measured from the floor.

At what height above the floor is the ball's kinetic energy 3 times its potential energy?`,
    options: [`2 m`, `2.7 m`, `4 m`, `6 m`],
    correctAnswer: 0,
    explanation: `With no air, the total of the two energies stays equal to the starting potential energy. If the kinetic energy is 3 parts and the potential energy is 1 part, the potential energy is one-fourth of the total, so the ball is at one-fourth of 8 m, or 2 m. The value 2.7 m takes one-third of 8 m. At 6 m the ball has fallen only 2 m, so there the potential energy is 3 times the kinetic energy.`,
    difficulty: 'hard',
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `Three balls have the same size and shape but different weights. Each was dropped from a high tower and, after a while, fell at a steady speed. The air resistance on a ball of this size and shape depends only on its speed.

| Ball | Weight (N) | Steady speed (m/s) |
|---|---|---|
| 1 | 1 | 5 |
| 2 | 4 | 10 |
| 3 | 16 | 20 |

As Ball 3 speeds up and passes 10 m/s, the total (net) force on it is:`,
    options: [`0 N`, `4 N`, `12 N`, `16 N`],
    correctAnswer: 2,
    explanation: `At a steady speed the forces balance, so the air resistance on Ball 2 at 10 m/s equals its weight, 4 N. Ball 3 has the same size and shape, so at 10 m/s it also meets 4 N of air resistance. Its net force is 16 − 4 = 12 N downward. The value 4 N is the air resistance alone, 16 N ignores the air, and 0 N is true only once Ball 3 reaches 20 m/s.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
  {
    question: `A chain of islands formed as an ocean plate moved over a hot spot, a source of magma that stays in one place deep below the plate. Each island was an active volcano only while it was over the hot spot. A new volcano is over the hot spot today.

| Island | Distance from the hot spot (km) | Age of the island (millions of years) |
|---|---|---|
| J | 200 | 2 |
| K | 400 | 4 |
| L | 700 | 10 |

About how fast was the plate moving 8 million years ago?`,
    options: [`50 km per million years`, `70 km per million years`, `88 km per million years`, `100 km per million years`],
    correctAnswer: 0,
    explanation: `Eight million years ago falls between the time Island L formed (10) and the time Island K formed (4). In those 6 million years the plate carried Island L from the hot spot to a point 300 km beyond where K formed, so it moved 50 km per million years. The value 70 is the average over all 10 million years, 100 is the speed during the last 4 million years, and 88 divides 700 km by 8.`,
    difficulty: 'hard',
    top: true,
    yield: 'HIGH',
    part: 3,
  },
]

export const generateExitQuiz = makeLessonExitQuiz(EXIT_POOL, 'act-science-background-knowledge-act')
