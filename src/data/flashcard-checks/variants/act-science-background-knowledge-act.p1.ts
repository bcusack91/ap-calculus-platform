import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-science-background-knowledge-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`An unlabeled cell sample has a cell wall but no nucleus. What kind of organism did it come from, and which cell-part facts decide it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student looked at cells from a pond sample and claimed that they were bacteria. Which observation, if true, would show that the student's claim is wrong?`,
        options: [
          r`The cells each have a cell wall`,
          r`The cells each contain a nucleus`,
          r`The cells each contain ribosomes`,
          r`The cells each lack chloroplasts`,
        ],
        correctAnswer: 1,
        explanation: r`Bacteria have no nucleus, so cells that each contain one cannot be bacteria. Bacteria do have a cell wall and ribosomes, and they lack chloroplasts, so none of those observations rules them out. A nucleus is the one structure on the list that bacteria never have.`,
      },
      {
        question: r`Cells from an unknown sample each had a nucleus, a cell wall and many chloroplasts. The sample most likely came from:`,
        options: [r`the skin of a frog`, r`a colony of yeast`, r`a colony of bacteria`, r`a blade of grass`],
        correctAnswer: 3,
        explanation: r`Chloroplasts carry out photosynthesis and are found in plant cells such as grass, which also have a cell wall and a nucleus. Frog skin cells are animal cells with no wall and no chloroplasts. Yeast has a wall and a nucleus but no chloroplasts, and bacteria have neither a nucleus nor chloroplasts.`,
      },
    ],
  },
  [r`A water plant in a sealed jar makes the oxygen level rise in bright light, but the oxygen level falls in darkness. Why does it fall in the dark?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In darkness, a sealed jar of water holding only a snail lost 3 units of dissolved oxygen per hour. An identical jar holding the same kind of snail and a water plant was also kept in darkness. That jar most likely lost oxygen at a rate of:`,
        options: [r`more than 3 units per hour`, r`exactly 3 units per hour`, r`less than 3 units per hour`, r`0 units per hour`],
        correctAnswer: 0,
        explanation: r`In the dark the plant cannot carry out photosynthesis, but it still respires and uses oxygen, so the jar loses oxygen faster than with the snail alone. "Exactly 3 units" assumes plants do not respire. "Less than 3 units" and "0 units" assume the plant still adds oxygen, which needs light.`,
      },
      {
        question: r`A leafy plant sealed in a clear chamber under bright light made the oxygen level in the chamber rise steadily. A student concluded that the plant was not carrying out respiration while it was in the light. Is the conclusion valid?`,
        options: [
          r`Yes; respiration happens only in darkness`,
          r`Yes; a plant in light only makes oxygen`,
          r`No; it respires, but photosynthesis is faster`,
          r`No; it respires, but it makes no oxygen`,
        ],
        correctAnswer: 2,
        explanation: r`Plants respire day and night; in bright light the oxygen made by photosynthesis simply outweighs the oxygen used by respiration, so the level still rises. Both "Yes" answers repeat the trap that plants stop respiring in light. The plant clearly makes oxygen, since the level rose, so "it makes no oxygen" contradicts the data.`,
      },
    ],
  },
  [r`What are the two steps that take a gene to a finished protein, and what part of the cell carries out the second step?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A mutation changes the DNA of one gene, and the cell then makes an altered version of that gene's protein. In what order does the change carry through the cell's molecules?`,
        options: [
          r`DNA, then mRNA, then protein`,
          r`mRNA, then DNA, then protein`,
          r`DNA, then protein, then mRNA`,
          r`protein, then mRNA, then DNA`,
        ],
        correctAnswer: 0,
        explanation: r`Transcription copies the changed DNA into mRNA, and translation then builds the protein from that mRNA, so the change passes DNA to mRNA to protein. The other orders run a step backward: mRNA is copied from DNA, not the reverse, and proteins are built from mRNA, not used to make it.`,
      },
      {
        question: r`Researchers injected a lab-made mRNA that codes for a glowing jellyfish protein into frog egg cells. The eggs had no gene for this protein, yet they soon began to glow. Which step did the eggs carry out on the injected mRNA?`,
        options: [r`transcription only`, r`translation only`, r`transcription, then translation`, r`DNA copying, then translation`],
        correctAnswer: 1,
        explanation: r`The mRNA was supplied ready-made, so the eggs only had to translate it: their ribosomes read the mRNA and built the glowing protein. Transcription makes mRNA from a gene, and the eggs had no gene for this protein, so neither option with transcription fits. No DNA copying is needed to turn an mRNA into protein.`,
      },
    ],
  },
  [r`In a cross Aa × Aa, what fraction of the offspring show the recessive trait? What fraction in a cross Aa × aa?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In mice, the allele for dark eyes (D) is dominant to the allele for red eyes (d). Over several litters, a Dd mouse and a dd mouse had 48 pups. About how many of the pups are expected to have red eyes?`,
        options: [r`0`, r`12`, r`24`, r`36`],
        correctAnswer: 2,
        explanation: r`Dd × dd gives half Dd and half dd, and only dd mice have red eyes: 48 ÷ 2 = 24. The value 12 uses the one-fourth from a Dd × Dd cross, and 36 is three-fourths of 48. 0 assumes a dark-eyed parent cannot have red-eyed young.`,
      },
      {
        question: r`In a garden flower, the allele for spotted petals (F) is dominant to the allele for plain petals (f). A plant with genotype FF is crossed with a plant with genotype Ff. What percent of the offspring are expected to have plain petals?`,
        options: [r`0%`, r`25%`, r`50%`, r`75%`],
        correctAnswer: 0,
        explanation: r`The FF parent gives F to every offspring, so every offspring is FF or Ff and shows spotted petals; plain petals need ff. 25% is the recessive share of an Ff × Ff cross, and 50% is the result of Ff × ff. 75% is the dominant share of Ff × Ff.`,
      },
      {
        question: r`In one breed of cattle, the allele for no horns (H) is dominant to the allele for horns (h). If two Hh cattle are mated, what fraction of their calves are expected to be Hh, like their parents?`,
        options: [r`1/4`, r`1/2`, r`3/4`, r`all`],
        correctAnswer: 1,
        explanation: r`Hh × Hh gives 1 HH : 2 Hh : 1 hh, so 2 of every 4 calves, or 1/2, are Hh. The value 3/4 counts every hornless calf, including the HH ones. 1/4 is the share of HH or of hh alone, and "all" assumes offspring always match their parents.`,
      },
      {
        question: r`In pea plants, the allele for green pods (G) is dominant to the allele for yellow pods (g). A cross of two pea plants produced 160 offspring: 120 with green pods and 40 with yellow pods. About how many of the 160 offspring are most likely Gg?`,
        options: [r`40`, r`120`, r`160`, r`80`],
        correctAnswer: 3,
        explanation: r`120 to 40 is a 3 : 1 ratio, which comes from crossing two Gg plants, and that cross gives 1 GG : 2 Gg : 1 gg, so half the offspring, 80, are Gg. The value 120 counts every green-podded plant, including the GG ones. 40 is the number of gg plants, and 160 assumes every offspring matches its parents.`,
      },
      {
        question: r`In a plant, two parents that are both Ee are crossed, and 200 of their seeds are grown. About how many of the young plants are expected to have the genotype EE?`,
        options: [r`25`, r`50`, r`100`, r`150`],
        correctAnswer: 1,
        explanation: r`Ee × Ee gives 1 EE : 2 Ee : 1 ee, so one-fourth are EE: 200 ÷ 4 = 50. The value 100 is the number of Ee plants, and 150 counts every plant with at least one E. 25 divides by 8 instead of 4.`,
      },
      {
        question: r`In a species of fish, the allele for blue scales (B) is dominant to the allele for silver scales (b). A fish farm crosses Bb fish with Bb fish and raises 2,000 young. About how many of the young are expected to have blue scales?`,
        options: [r`500`, r`1,000`, r`1,500`, r`2,000`],
        correctAnswer: 2,
        explanation: r`Bb × Bb gives 3/4 with at least one B, and those fish are blue: 3/4 × 2,000 = 1,500. The value 500 is the one-fourth with silver scales, and 1,000 is the half that are Bb. 2,000 assumes two blue parents can have only blue young.`,
      },
    ],
  },
  [r`In the food chain grass → rabbits → foxes, a disease kills most of the foxes. What happens to the rabbits, and then to the grass?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Wolves were returned to a park where deer feed mainly on young willow shrubs.

| Year | 1 | 3 | 5 |
|---|---|---|---|
| Wolves | 0 | 20 | 40 |
| Deer | 900 | 700 | 500 |

From Year 1 to Year 5, the number of young willow shrubs most likely:`,
        options: [
          r`increased, because fewer deer ate them`,
          r`decreased, because more wolves ate them`,
          r`decreased, because fewer deer ate them`,
          r`stayed the same, as wolves eat no plants`,
        ],
        correctAnswer: 0,
        explanation: r`More wolves ate more deer, and fewer deer ate fewer willow shrubs, so the willows increased. Wolves are predators that eat deer, not willows. Fewer deer means less grazing, not more loss, and the willows are affected through the deer even though wolves do not eat plants.`,
      },
      {
        question: r`In a garden, leaves are eaten by caterpillars, and caterpillars are eaten by songbirds. Which change would most likely cause the number of caterpillars to increase?`,
        options: [
          r`a rise in the number of songbirds`,
          r`a drop in the number of leaf plants`,
          r`a disease that kills many caterpillars`,
          r`a drop in the number of songbirds`,
        ],
        correctAnswer: 3,
        explanation: r`Fewer predators means more prey, so a drop in songbirds lets more caterpillars survive. More songbirds would eat more caterpillars, and fewer leaf plants would leave the caterpillars less food. A disease that kills caterpillars lowers their number directly.`,
      },
    ],
  },
  [r`A particle has 16 protons, 16 neutrons and 18 electrons. What are its charge and its mass number?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An ion of magnesium has 12 protons and a charge of +2. How many electrons does the ion have?`,
        options: [r`2`, r`10`, r`12`, r`14`],
        correctAnswer: 1,
        explanation: r`Charge is protons minus electrons, so 12 − electrons = +2 and the ion has 10 electrons. The value 14 treats the +2 as two extra electrons, the reverse of what a positive charge means. 12 is the count for a neutral atom, and 2 is the charge itself.`,
      },
      {
        question: r`A neutral atom of iron has 26 electrons and a mass number of 56. How many neutrons are in the atom's nucleus?`,
        options: [r`56`, r`26`, r`82`, r`30`],
        correctAnswer: 3,
        explanation: r`A neutral atom has as many protons as electrons, so iron has 26 protons, and the mass number counts protons plus neutrons: 56 − 26 = 30 neutrons. The value 56 is the mass number itself, and 26 is the proton (and electron) count. 82 adds the two numbers instead of subtracting.`,
      },
      {
        question: r`A neutral aluminum atom has 13 protons and 13 electrons. When the atom loses 3 electrons, what is the charge of the ion that forms?`,
        options: [r`−3`, r`0`, r`+3`, r`+10`],
        correctAnswer: 2,
        explanation: r`After losing 3 electrons, the ion has 13 protons and 10 electrons, so its charge is 13 − 10 = +3. The value −3 treats losing electrons as gaining negative charge. 0 is the charge of the neutral atom, and +10 is the number of electrons left, not the charge.`,
      },
      {
        question: r`A neutral atom has a mass number of 40 and contains 22 neutrons. What is the atomic number of the element?`,
        options: [r`18`, r`22`, r`40`, r`62`],
        correctAnswer: 0,
        explanation: r`The atomic number is the number of protons, and the mass number is protons plus neutrons, so protons = 40 − 22 = 18. The value 22 is the neutron count, and 40 is the mass number. 62 adds the two given numbers.`,
      },
      {
        question: r`Carbon has an atomic number of 6. Two isotopes of carbon have mass numbers of 12 and 14. How many more neutrons does an atom of the heavier isotope have than an atom of the lighter one?`,
        options: [r`6`, r`0`, r`14`, r`2`],
        correctAnswer: 3,
        explanation: r`Isotopes have the same number of protons, 6, so the difference in mass number is all neutrons: 8 − 6 = 2 more neutrons (14 − 12). The value 0 assumes isotopes have the same neutron count, which is what makes them different. 6 is the proton count, and 14 is the heavier isotope's mass number.`,
      },
      {
        question: r`An ion with a charge of −1 has 18 electrons and 20 neutrons. What is its mass number?`,
        options: [r`35`, r`37`, r`38`, r`39`],
        correctAnswer: 1,
        explanation: r`A charge of −1 means one more electron than protons, so the ion has 17 protons and a mass number of 17 + 20 = 37. The value 38 uses the 18 electrons as if they were protons, and 39 gets the sign backward (19 protons). 35 adds the protons to the electrons instead of the neutrons.`,
      },
    ],
  },
  [r`Solution A has a pH of 2 and solution B has a pH of 5. Which is more acidic, and by what factor?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Over 40 years, the water in a lake became 1,000 times as acidic as it had been. Its pH had been 6.5. What is the pH of the lake water now?`,
        options: [r`3.5`, r`4.5`, r`5.5`, r`9.5`],
        correctAnswer: 0,
        explanation: r`1,000 = 10 × 10 × 10, so the pH drops 3 units: 6.5 − 3 = 3.5. The value 9.5 moves the pH the wrong way, since more acidic means a lower pH. 5.5 and 4.5 drop only one or two units, which would be 10 or 100 times as acidic.`,
      },
      {
        question: r`Household bleach has a pH of 13, and a solution of baking soda has a pH of 9. Which statement about the two liquids is correct?`,
        options: [
          r`Bleach is 4 times as basic`,
          r`Baking soda is 10,000 times as basic`,
          r`Bleach is 10,000 times as basic`,
          r`Bleach is 40 times as basic`,
        ],
        correctAnswer: 2,
        explanation: r`Above 7, a higher pH is more basic, and the 4-unit gap is 10 × 10 × 10 × 10 = 10,000. "4 times" reads the pH gap as the factor, and "40 times" multiplies 4 by 10. Calling baking soda the more basic liquid reads the scale backward on the basic side.`,
      },
      {
        question: r`A student measured the pH of five liquids.

| Liquid | pH |
|---|---|
| Milk | 6.0 |
| Black coffee | 5.0 |
| Tomato juice | 4.0 |
| Orange juice | 3.5 |
| Vinegar | 3.0 |

Which liquid is 10 times as acidic as the black coffee?`,
        options: [r`Milk`, r`Vinegar`, r`Orange juice`, r`Tomato juice`],
        correctAnswer: 3,
        explanation: r`10 times as acidic is exactly 1 pH unit lower: 5.0 − 1 = 4.0, which is tomato juice. Milk is 1 unit higher, so it is one-tenth as acidic. Vinegar is 2 units lower, 100 times as acidic, and orange juice falls between the two.`,
      },
      {
        question: r`A lab found that 1 L of an acid at pH 3 needs 100 mL of a base solution to neutralize it, and that the amount of base needed is proportional to how acidic the acid is. How much of the same base would 1 L of an acid at pH 4 need?`,
        options: [r`1,000 mL`, r`10 mL`, r`75 mL`, r`133 mL`],
        correctAnswer: 1,
        explanation: r`pH 4 is one unit higher than pH 3, so it is one-tenth as acidic and needs one-tenth as much base: 100 ÷ 10 = 10 mL. 1,000 mL treats the higher pH as more acidic. 75 mL and 133 mL scale by 3/4 or 4/3, as if pH were an ordinary linear scale.`,
      },
      {
        question: r`A solution has a pH of 8. Which pH belongs to a solution that is 10 times as basic?`,
        options: [r`pH 9`, r`pH 7`, r`pH 18`, r`pH 80`],
        correctAnswer: 0,
        explanation: r`Above 7, each unit up is 10 times as basic, so 10 times as basic is pH 9. pH 7 moves the wrong way, to neutral. pH 18 adds 10 to the pH and pH 80 multiplies it by 10, but the scale only runs from 0 to 14.`,
      },
      {
        question: r`Solution P is 10 times as acidic as solution Q, and solution Q is 10 times as acidic as solution R. Solution R has a pH of 6. What is the pH of solution P?`,
        options: [r`pH 3`, r`pH 5`, r`pH 8`, r`pH 4`],
        correctAnswer: 3,
        explanation: r`Each step of 10 times as acidic lowers the pH by 1: R is 6, Q is 5 and P is 4. pH 5 stops after one step, and pH 3 takes one step too many. pH 8 raises the pH, which would make P less acidic than R.`,
      },
    ],
  },
  [r`A solid is heated at a steady rate, and its temperature graph has a flat stretch even though heat is still going in. What is happening during the flat stretch?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A solid sample was heated at a steady rate, and its temperature was recorded every 2 minutes.

| Time (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 |
|---|---|---|---|---|---|---|---|
| Temperature (°C) | 10 | 25 | 40 | 40 | 40 | 58 | 76 |

The melting point of the substance is closest to:`,
        options: [r`10°C`, r`25°C`, r`40°C`, r`76°C`],
        correctAnswer: 2,
        explanation: r`The temperature holds at 40°C from minute 4 to minute 8 while heat keeps going in, so the solid is melting there and 40°C is its melting point. 10°C is only the starting temperature, and 25°C lies on a rising stretch. 76°C is the last reading, taken after the sample had melted.`,
      },
      {
        question: r`A beaker of ethanol was heated steadily. Its temperature rose to 78°C, then stayed at 78°C from minute 6 to minute 12 while bubbles of vapor formed throughout the liquid. At minute 9, the ethanol in the beaker was:`,
        options: [
          r`liquid changing to gas at 78°C`,
          r`all liquid, below its boiling point`,
          r`all gas, above its boiling point`,
          r`solid changing to liquid at 78°C`,
        ],
        correctAnswer: 0,
        explanation: r`The temperature stays constant during a phase change, and bubbles of vapor throughout the liquid show it is boiling, so at minute 9 liquid is turning into gas at 78°C. It is at its boiling point, not below it, and it is not yet all gas, which would let its temperature rise again. Melting starts from a solid, and the ethanol began as a liquid.`,
      },
    ],
  },
  [r`A block has a mass of 18 g and a volume of 24 cm³. Will it float or sink in water, and how do you know?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Cooking oil has a density of 0.8 g/mL. What is the mass of 500 mL of the oil?`,
        options: [r`625 g`, r`40 g`, r`400 g`, r`500 g`],
        correctAnswer: 2,
        explanation: r`Mass is density times volume: 0.8 × 500 = 400 g. 625 g divides the volume by the density instead. 500 g treats the oil as if it had water's density of 1.0 g/mL, and 40 g misplaces the decimal.`,
      },
      {
        question: r`Gold has a density of 19 g/cm³. What is the volume of a 38 g gold ring?`,
        options: [r`0.5 cm³`, r`2 cm³`, r`19 cm³`, r`57 cm³`],
        correctAnswer: 1,
        explanation: r`Volume is mass divided by density: 38 ÷ 19 = 2 cm³. 0.5 cm³ divides the density by the mass. 19 cm³ repeats the density, and 57 cm³ adds the two numbers.`,
      },
      {
        question: r`Four solid objects were dropped into a tank of corn syrup, which has a density of 1.3 g/cm³.

| Object | Mass (g) | Volume (cm³) |
|---|---|---|
| P | 30 | 20 |
| Q | 56 | 40 |
| R | 70 | 50 |
| S | 36 | 30 |

Which object floated?`,
        options: [r`Object P`, r`Object Q`, r`Object R`, r`Object S`],
        correctAnswer: 3,
        explanation: r`An object floats if its density is less than the liquid's. S is 36 ÷ 30 = 1.2 g/cm³, below 1.3, so it floats. P has the least mass but a density of 1.5 g/cm³, and Q and R are both 1.4 g/cm³, so all three sink; R has the greatest volume, which does not decide either.`,
      },
      {
        question: r`A 120 g block of plastic has a volume of 100 cm³. It is cut into four equal pieces. What is the density of each piece?`,
        options: [r`1.2 g/cm³`, r`0.3 g/cm³`, r`4.8 g/cm³`, r`0.83 g/cm³`],
        correctAnswer: 0,
        explanation: r`Each piece has a quarter of the mass and a quarter of the volume, 30 g and 25 cm³, so its density is 30 ÷ 25 = 1.2 g/cm³, the same as the block. 0.3 quarters the mass only, and 4.8 quarters the volume only. 0.83 divides volume by mass.`,
      },
      {
        question: r`A 2 kg block of metal has a volume of 500 cm³. What is its density in g/cm³?`,
        options: [r`0.004 g/cm³`, r`0.25 g/cm³`, r`250 g/cm³`, r`4 g/cm³`],
        correctAnswer: 3,
        explanation: r`Convert first: 2 kg = 2,000 g, so the density is 2,000 ÷ 500 = 4 g/cm³. 0.004 divides 2 by 500 without converting kilograms to grams. 250 and 0.25 divide the wrong way, volume by mass or the reverse of the right division.`,
      },
      {
        question: r`Balls P and Q have equal volumes, and ball P has three times the mass of ball Q. Compared with the density of ball Q, the density of ball P is:`,
        options: [r`3 times as great`, r`one-third as great`, r`exactly the same`, r`9 times as great`],
        correctAnswer: 0,
        explanation: r`Density is mass divided by volume, and the volumes are equal, so tripling the mass triples the density. "One-third as great" inverts the relationship, as if mass were in the denominator. "Exactly the same" treats density as fixed for all balls, and "9 times" squares the factor for no reason.`,
      },
    ],
  },
  [r`10 g of substance A reacts completely with substance B to make 26 g of product and nothing else. What mass of B reacted, and what law tells you?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Hydrogen gas reacts with oxygen gas to form water and nothing else. If 2 g of hydrogen reacts completely with 16 g of oxygen, what mass of water forms?`,
        options: [r`14 g`, r`16 g`, r`18 g`, r`32 g`],
        correctAnswer: 2,
        explanation: r`Mass is conserved, so the water's mass equals the reactants' total: 2 + 16 = 18 g. 14 g subtracts the hydrogen from the oxygen, and 32 g multiplies the two masses. 16 g counts only the oxygen.`,
      },
      {
        question: r`A student mixed 50 g of one solution with 70 g of another. A solid formed, and the student filtered it out; the solid had a mass of 8 g. No liquid evaporated. What mass of liquid passed through the filter?`,
        options: [r`112 g`, r`120 g`, r`128 g`, r`62 g`],
        correctAnswer: 0,
        explanation: r`The total mass stays 50 + 70 = 120 g, and 8 g of it is the solid, so 120 − 8 = 112 g of liquid passed through. 120 g forgets that the solid was removed, and 128 g adds the solid instead of subtracting it. 62 g subtracts the solid from only the second solution.`,
      },
      {
        question: r`In a sealed tube, 7 g of iron reacts exactly with 4 g of sulfur to form 11 g of iron sulfide. How much iron sulfide forms when 21 g of iron reacts with exactly enough sulfur?`,
        options: [r`11 g`, r`25 g`, r`32 g`, r`33 g`],
        correctAnswer: 3,
        explanation: r`Three times the iron needs three times the sulfur, 12 g, and mass is conserved, so the product is 21 + 12 = 33 g. 25 g adds the original 4 g of sulfur, and 32 g adds the original 11 g of product to the iron. 11 g is the product of the first trial only.`,
      },
      {
        question: r`In a factory tank, 2.0 kg of substance X reacts completely with 500 g of substance Y, and a single product forms. What is the mass of the product?`,
        options: [r`1.5 kg`, r`2.5 kg`, r`502 kg`, r`7.0 kg`],
        correctAnswer: 1,
        explanation: r`Convert to one unit: 500 g = 0.5 kg, so the product is 2.0 + 0.5 = 2.5 kg. 502 kg adds 2 and 500 without converting grams to kilograms, and 7.0 kg adds 2 to the 5 of 500. 1.5 kg subtracts the masses instead of adding them.`,
      },
      {
        question: r`When 50 g of calcium carbonate is heated strongly in an open dish, it breaks down into solid calcium oxide and carbon dioxide gas. The solid left behind has a mass of 28 g. What mass of carbon dioxide was released?`,
        options: [r`28 g`, r`22 g`, r`50 g`, r`78 g`],
        correctAnswer: 1,
        explanation: r`The 50 g of reactant becomes 28 g of solid plus the gas, so the gas is 50 − 28 = 22 g. 78 g adds the two masses, and 50 g is the mass of the starting solid. 28 g is the solid left behind, not the gas that escaped.`,
      },
      {
        question: r`An electric current splits 45 g of water completely into hydrogen gas and oxygen gas. If 5 g of hydrogen is collected, what mass of oxygen is produced?`,
        options: [r`9 g`, r`45 g`, r`40 g`, r`50 g`],
        correctAnswer: 2,
        explanation: r`Mass is conserved: the two gases together have the water's mass of 45 g, so the oxygen is 45 − 5 = 40 g. 50 g adds the hydrogen to the water, and 45 g gives the oxygen the whole mass. 9 g divides 45 by 5.`,
      },
    ],
  },
  [r`A sled slides across level ice at a constant 3 m/s in a straight line. Is there a net force on it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A test car's speed was recorded as it drove along a straight, level track.

| Time (s) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| Speed (m/s) | 0 | 15 | 25 | 25 | 10 |

During which interval were the forces on the car most likely balanced?`,
        options: [r`0 s to 10 s`, r`10 s to 20 s`, r`20 s to 30 s`, r`30 s to 40 s`],
        correctAnswer: 2,
        explanation: r`Balanced forces mean zero acceleration, so the speed holds steady, as it does from 20 s to 30 s at 25 m/s. The car is speeding up from 0 s to 20 s, which needs a net forward force. From 30 s to 40 s it slows down, which needs a net backward force.`,
      },
      {
        question: r`Which of the following objects has a net force acting on it that is NOT zero?`,
        options: [
          r`a bike speeding up from 2 m/s to 6 m/s`,
          r`a train moving straight at a steady 30 m/s`,
          r`a box resting on a shelf in a closet`,
          r`a crate sliding straight at a steady 1 m/s`,
        ],
        correctAnswer: 0,
        explanation: r`Only the bike is accelerating, and a change in velocity needs a net force. The train and the crate move in straight lines at constant speeds, so the forces on them balance even though they are moving. The box at rest also has balanced forces.`,
      },
    ],
  },
  [r`A ball is dropped from rest with 60 J of potential energy. With no air resistance, what is its kinetic energy when its potential energy has fallen to 15 J?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A 2 kg rock rests on a ledge 10 m above the ground, where its potential energy (measured from the ground) is 200 J. Potential energy is proportional to height. The rock falls from rest. Ignoring air resistance, what is its kinetic energy when it is 2.5 m above the ground?`,
        options: [r`50 J`, r`100 J`, r`150 J`, r`200 J`],
        correctAnswer: 2,
        explanation: r`At 2.5 m, a quarter of the original height, the potential energy is 200 ÷ 4 = 50 J, so the kinetic energy is 200 − 50 = 150 J. 50 J is the potential energy left, not the kinetic energy. 200 J is the kinetic energy only at the ground, and 100 J is the value at the halfway height of 5 m.`,
      },
      {
        question: r`A ball is dropped from rest with 50 J of potential energy. After its first bounce, it rises to a height where it stops for an instant with 32 J of potential energy. How much energy was turned into heat and sound during the fall and the bounce?`,
        options: [r`32 J`, r`18 J`, r`50 J`, r`82 J`],
        correctAnswer: 1,
        explanation: r`Energy is conserved, so the 50 J that the ball started with is either still in the ball (32 J at the top of the bounce) or has become heat and sound: 50 − 32 = 18 J. 32 J and 50 J are the two energies given, and 82 J adds them.`,
      },
      {
        question: r`A ball leaves a student's hand moving straight up with 90 J of kinetic energy. Ignoring air resistance, how much potential energy has it gained, compared with the release point, when it reaches its highest point?`,
        options: [r`90 J`, r`0 J`, r`45 J`, r`180 J`],
        correctAnswer: 0,
        explanation: r`At the highest point the ball is momentarily at rest, so all 90 J of kinetic energy has become potential energy. 45 J converts only half, which is the situation partway up. 0 J ignores the height gained, and 180 J creates energy from nothing.`,
      },
      {
        question: r`A cart released from rest at height h on a frictionless track has 40 J of kinetic energy at the bottom. Potential energy is proportional to height. If the cart is released from rest at a height of 4h instead, what will its kinetic energy be at the bottom?`,
        options: [r`640 J`, r`80 J`, r`44 J`, r`160 J`],
        correctAnswer: 3,
        explanation: r`Four times the height gives four times the potential energy, and all of it becomes kinetic energy at the bottom: 4 × 40 = 160 J. 640 J multiplies by 4 squared, and 80 J only doubles the energy. 44 J adds 4 instead of multiplying by it.`,
      },
      {
        question: r`A roller coaster car starts from rest with 180 kJ of potential energy, measured from the bottom of the track. Friction is negligible. At a point where its potential energy is 60 kJ, what is its kinetic energy in joules?`,
        options: [r`120 J`, r`120,000 J`, r`240,000 J`, r`60,000 J`],
        correctAnswer: 1,
        explanation: r`The total stays 180 kJ, so the kinetic energy is 180 − 60 = 120 kJ, which is 120,000 J. 120 J forgets that 1 kJ is 1,000 J. 240,000 J adds the two values, and 60,000 J gives the potential energy rather than the kinetic energy.`,
      },
      {
        question: r`A spring launcher gives a marble 25 J of kinetic energy on a frictionless track, and the marble then rolls up a ramp. At the point where its potential energy is 10 J, what is its kinetic energy?`,
        options: [r`35 J`, r`10 J`, r`25 J`, r`15 J`],
        correctAnswer: 3,
        explanation: r`The total stays at the 25 J the marble was launched with, so the kinetic energy is 25 − 10 = 15 J. 35 J adds the two energies, and 25 J assumes the kinetic energy does not change on the ramp. 10 J is the potential energy at that point.`,
      },
    ],
  },
  [r`Two sound waves travel through the same air at the same speed, and one has twice the frequency of the other. How do their wavelengths compare?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Sound travels through seawater at about 1,500 m/s. A whale's call has a frequency of 500 Hz. What is the wavelength of the call in seawater?`,
        options: [r`0.33 m`, r`3 m`, r`1,000 m`, r`750,000 m`],
        correctAnswer: 1,
        explanation: r`Wavelength is wave speed divided by frequency: 1,500 ÷ 500 = 3 m. 0.33 m divides the frequency by the speed. 1,000 m subtracts the two numbers, and 750,000 m multiplies them.`,
      },
      {
        question: r`A cell phone signal travels at 3.0 × 10⁸ m/s and has a frequency of 1.5 × 10⁹ Hz. What is the wavelength of the signal?`,
        options: [r`2 m`, r`5 m`, r`0.5 m`, r`0.2 m`],
        correctAnswer: 3,
        explanation: r`Wavelength is speed divided by frequency: (3.0 × 10⁸) ÷ (1.5 × 10⁹) = 2 × 10⁻¹ = 0.2 m. 2 m drops the power of ten in the denominator. 5 m divides frequency by speed, and 0.5 m divides 1.5 by 3 and ignores the powers of ten.`,
      },
      {
        question: r`Two radio stations broadcast waves that travel at the same speed. Station K's frequency is 3 times Station L's frequency. Compared with Station L's wavelength, Station K's wavelength is:`,
        options: [r`one-third as long`, r`one-ninth as long`, r`3 times as long`, r`the same length`],
        correctAnswer: 0,
        explanation: r`Speed equals frequency times wavelength, so at a fixed speed tripling the frequency divides the wavelength by 3. "3 times as long" treats wavelength as rising with frequency. "The same length" confuses equal speed with equal wavelength, and "one-ninth" squares the factor.`,
      },
      {
        question: r`A sound wave in air travels at 340 m/s and has a wavelength of 1.7 m. What is its frequency?`,
        options: [r`578 Hz`, r`338 Hz`, r`200 Hz`, r`0.005 Hz`],
        correctAnswer: 2,
        explanation: r`Frequency is speed divided by wavelength: 340 ÷ 1.7 = 200 Hz. 578 Hz multiplies the two numbers, and 0.005 Hz divides the wavelength by the speed. 338 Hz subtracts the wavelength from the speed.`,
      },
      {
        question: r`Students made water waves in a ripple tank. All the waves traveled at the same speed.

| Frequency (Hz) | 2 | 4 | 8 | ? |
|---|---|---|---|---|
| Wavelength (m) | 0.40 | 0.20 | 0.10 | 0.05 |

What is the missing frequency?`,
        options: [r`16 Hz`, r`12 Hz`, r`1 Hz`, r`32 Hz`],
        correctAnswer: 0,
        explanation: r`The speed is 2 × 0.40 = 0.8 m/s in every column, so the frequency is 0.8 ÷ 0.05 = 16 Hz; halving the wavelength doubles the frequency. 12 Hz adds 4 as if the pattern were a sum. 1 Hz halves the frequency along with the wavelength, and 32 Hz doubles twice.`,
      },
      {
        question: r`A wave on a guitar string has a wavelength of 1.2 m and a frequency of 250 Hz. How fast does the wave travel along the string?`,
        options: [r`208 m/s`, r`251 m/s`, r`0.0048 m/s`, r`300 m/s`],
        correctAnswer: 3,
        explanation: r`Wave speed is frequency times wavelength: 250 × 1.2 = 300 m/s. 208 m/s divides the frequency by the wavelength, and 0.0048 m/s divides the wavelength by the frequency. 251 m/s adds the two numbers.`,
      },
    ],
  },
  [r`Three bulbs are connected in parallel to a battery, and one burns out. What happens to the other two, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Two identical bulbs connected in series to a 6 V battery each have 3 V across them. If the same two bulbs are instead connected in parallel to the same battery, what is the voltage across each bulb?`,
        options: [r`3 V`, r`6 V`, r`12 V`, r`1.5 V`],
        correctAnswer: 1,
        explanation: r`Each branch of a parallel circuit gets the full battery voltage, so each bulb has 6 V across it. 3 V is the series value, where the bulbs share the battery's voltage. 12 V adds the voltages of two bulbs as if each had its own battery, and 1.5 V halves the series value again.`,
      },
      {
        question: r`Bulbs A and B are connected in series on one branch of a circuit. Bulb C is on a second branch, in parallel with that branch, and both branches are connected to the same battery. All three bulbs are lit. If bulb A is removed, which bulbs stay lit?`,
        options: [r`C only`, r`B only`, r`B and C`, r`none of them`],
        correctAnswer: 0,
        explanation: r`Removing A breaks the only path through its own branch, so B, which is in series with it, goes out. C's branch is still a complete path to the battery, so C stays lit. "B only" and "B and C" forget that B shares A's single path, and "none of them" treats the whole circuit as one series loop.`,
      },
    ],
  },
  [r`Earth is closest to the Sun in early January. Why is January winter in the Northern Hemisphere?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sydney, Australia, lies about 34° south of the equator. In July, Sydney most likely has:`,
        options: [
          r`summer, with a high noon Sun and long days`,
          r`summer, with a low noon Sun and long days`,
          r`winter, with a high noon Sun and short days`,
          r`winter, with a low noon Sun and short days`,
        ],
        correctAnswer: 3,
        explanation: r`In July the Southern Hemisphere is tilted away from the Sun, so Sydney has winter: a low noon Sun and short days. The summer options give it the Northern Hemisphere's season, and the two hemispheres always have opposite seasons. A high noon Sun with short days, or a low Sun with long days, mixes up how tilt affects each.`,
      },
      {
        question: r`A student claims that summer happens when Earth is closest to the Sun. Which observation best shows that the claim is wrong?`,
        options: [
          r`Summer days are longer than winter days`,
          r`The noon Sun is higher in summer than winter`,
          r`The hemispheres have opposite seasons at once`,
          r`Earth's path around the Sun is an ellipse`,
        ],
        correctAnswer: 2,
        explanation: r`If distance caused the seasons, the whole Earth would have summer at the same time, so opposite seasons in the two hemispheres rule the claim out. Longer days and a higher noon Sun are true of summer, but they describe the season rather than disprove the distance idea. An elliptical orbit is what makes the distance idea sound plausible in the first place.`,
      },
    ],
  },
  [r`A rock is made of thin layers of cemented sand grains and holds a fossil shell. What type of rock is it, and in an undisturbed stack of such layers, where is the oldest layer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Limestone buried deep beneath a growing mountain range was squeezed and heated for millions of years without melting, and it slowly turned into marble. Marble is best classified as:`,
        options: [
          r`igneous, since heat was involved`,
          r`sedimentary, since it began as limestone`,
          r`metamorphic, since heat and pressure changed it`,
          r`igneous, since it formed underground`,
        ],
        correctAnswer: 2,
        explanation: r`Metamorphic rock is existing rock changed by heat and pressure without melting, which is how limestone becomes marble. Igneous rock forms only when molten rock cools, and this rock never melted, so neither igneous option fits. Marble began as a sedimentary rock, but it has been changed into a new type.`,
      },
      {
        question: r`The wall of a canyon shows five flat, unbroken layers of sedimentary rock, numbered 1 at the top to 5 at the bottom. A fossil fish is found in Layer 2, and a fossil fern is found in Layer 4. Which statement is best supported?`,
        options: [
          r`Layer 4 formed after Layer 2`,
          r`The fern lived before the fish`,
          r`The fish lived before the fern`,
          r`The fish and fern lived at the same time`,
        ],
        correctAnswer: 1,
        explanation: r`In undisturbed layers the oldest is at the bottom, so Layer 4 is older than Layer 2 and the fern lived before the fish. Saying Layer 4 formed after Layer 2, or that the fish came first, reads the stack upside down. Fossils in different layers were laid down at different times.`,
      },
    ],
  },
}
