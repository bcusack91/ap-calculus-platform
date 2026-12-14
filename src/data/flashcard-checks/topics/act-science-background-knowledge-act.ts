import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-science-background-knowledge-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`An unlabeled cell sample has a cell wall but no nucleus. What kind of organism did it come from, and which cell-part facts decide it?`]: {
    question: r`A student viewed cells from a pine needle and cells from a human liver under a microscope. Which of the following structures would be found in the pine needle cells but NOT in the liver cells?`,
    options: [r`a nucleus`, r`mitochondria`, r`a cell wall`, r`ribosomes`],
    correctAnswer: 2,
    explanation: r`Plant cells have a cell wall and animal cells never do, so only the pine needle cells have one. Both kinds of cell have a nucleus that holds the DNA, mitochondria that release energy from food, and ribosomes that build proteins, so none of those separates the two samples.`,
  },
  [r`A water plant in a sealed jar makes the oxygen level rise in bright light, but the oxygen level falls in darkness. Why does it fall in the dark?`]: {
    question: r`A class set up four test tubes of aquarium water, closed each with a stopper, and checked them 3 hours later.

| Tube | Contents | Light |
|---|---|---|
| 1 | Water plant | Bright |
| 2 | Water plant | Dark |
| 3 | Tadpole | Bright |
| 4 | Nothing added | Bright |

Which tubes most likely ended with more carbon dioxide than they started with?`,
    options: [r`Tubes 2 and 3 only`, r`Tube 3 only`, r`Tubes 1 and 3 only`, r`Tube 2 only`],
    correctAnswer: 0,
    explanation: r`Respiration releases carbon dioxide all the time, so it rises in the tadpole's tube and in the plant's dark tube, where photosynthesis cannot run. "Tube 3 only" forgets that plants respire too. In bright light the plant's photosynthesis outpaces its respiration, so Tube 1 loses carbon dioxide, and "Tube 2 only" leaves out the tadpole, which only respires.`,
  },
  [r`What are the two steps that take a gene to a finished protein, and what part of the cell carries out the second step?`]: {
    question: r`Some antibiotics kill bacteria by attaching to the bacteria's ribosomes so that the ribosomes stop working. Which process does such an antibiotic block directly?`,
    options: [r`copying DNA into mRNA`, r`copying DNA before division`, r`releasing energy from food`, r`building proteins from mRNA`],
    correctAnswer: 3,
    explanation: r`Ribosomes carry out translation: they read mRNA and build the protein. Copying DNA into mRNA is transcription, which happens before the ribosome is involved, and copying DNA before division does not use ribosomes either. Releasing energy from food is cellular respiration, which ribosomes do not carry out.`,
  },
  [r`In a cross Aa × Aa, what fraction of the offspring show the recessive trait? What fraction in a cross Aa × aa?`]: {
    question: r`In tomatoes, the allele for red fruit (R) is dominant to the allele for yellow fruit (r). Two plants that are both Rr are crossed, and 120 of their seeds are grown into plants. The expected ratio of red-fruited plants to yellow-fruited plants is:`,
    options: [r`1 red : 1 yellow`, r`3 red : 1 yellow`, r`1 red : 3 yellow`, r`4 red : 0 yellow`],
    correctAnswer: 1,
    explanation: r`Rr × Rr gives 1 RR : 2 Rr : 1 rr, and both RR and Rr are red, so 3 red : 1 yellow (about 90 and 30 of the 120). A 1 : 1 ratio comes from Rr × rr. "1 red : 3 yellow" flips the ratio as if yellow were dominant, and no yellow at all would need an RR parent.`,
  },
  [r`In the food chain grass → rabbits → foxes, a disease kills most of the foxes. What happens to the rabbits, and then to the grass?`]: {
    question: r`In a meadow, seeds are eaten by mice, mice are eaten by snakes, and snakes are eaten by hawks. Hunters remove most of the hawks, and nothing else is affected directly. Over the next year, the snake and mouse populations will most likely change in which way?`,
    options: [
      r`Snakes decrease and mice increase`,
      r`Snakes increase and mice increase`,
      r`Snakes decrease and mice decrease`,
      r`Snakes increase and mice decrease`,
    ],
    correctAnswer: 3,
    explanation: r`With fewer hawks eating them, the snakes increase, and more snakes eat more mice, so the mice decrease. Predicting that snakes decrease reverses the first link, since hawks are the snakes' predators, not their food. Predicting that mice increase skips the second link and treats the mice as if they gained from the hawks' loss directly.`,
  },
  [r`A particle has 16 protons, 16 neutrons and 18 electrons. What are its charge and its mass number?`]: {
    question: r`An instrument detects a single particle made of 35 protons, 45 neutrons and 36 electrons. Which pair gives this particle's electric charge and its mass number?`,
    options: [r`−1 and 80`, r`+1 and 80`, r`−1 and 71`, r`+1 and 116`],
    correctAnswer: 0,
    explanation: r`Charge is protons minus electrons, 35 − 36 = −1, since the extra electron adds negative charge. Mass number is protons plus neutrons, 35 + 45 = 80. A charge of +1 gets the sign backward, 71 adds protons and electrons, and 116 counts all three particles.`,
  },
  [r`Solution A has a pH of 2 and solution B has a pH of 5. Which is more acidic, and by what factor?`]: {
    question: r`A student measured the pH of three liquids: lemon juice (pH 2), tomato juice (pH 4) and pure water (pH 7). Compared with the pure water, the lemon juice is:`,
    options: [r`5 times as acidic`, r`50 times as acidic`, r`100,000 times as acidic`, r`10,000 times as acidic`],
    correctAnswer: 2,
    explanation: r`The pH values differ by 7 − 2 = 5 units, and each unit is a factor of 10, so the factor is 10 × 10 × 10 × 10 × 10 = 100,000. "5 times" uses the pH difference itself as the factor, and "50 times" multiplies 5 by 10. "10,000 times" multiplies one factor of 10 too few.`,
  },
  [r`A solid is heated at a steady rate, and its temperature graph has a flat stretch even though heat is still going in. What is happening during the flat stretch?`]: {
    question: r`Liquid stearic acid at 90°C was left to cool in a room at 20°C. Its temperature fell steadily to 69°C, stayed at 69°C for 6 minutes as the liquid turned into a white solid, and then fell steadily again. During the 6 minutes at 69°C, the stearic acid was:`,
    options: [
      r`cooling no further, as it lost no heat`,
      r`freezing, and giving off heat as it did`,
      r`freezing, and taking in heat as it did`,
      r`melting, and taking in heat as it did`,
    ],
    correctAnswer: 1,
    explanation: r`The flat stretch is a phase change, liquid to solid, which is freezing, and freezing gives off heat; that released heat is what holds the temperature steady while the room keeps drawing heat away. The flat temperature does not mean heat stopped flowing. Taking in heat is what melting does, and melting runs solid to liquid, the reverse of what was seen.`,
  },
  [r`A block has a mass of 18 g and a volume of 24 cm³. Will it float or sink in water, and how do you know?`]: {
    question: r`A student placed a 75 g stone in a graduated cylinder that held 50.0 mL of water. The water level rose to 80.0 mL. What is the density of the stone?`,
    options: [r`2.5 g/mL`, r`0.4 g/mL`, r`1.5 g/mL`, r`0.94 g/mL`],
    correctAnswer: 0,
    explanation: r`The stone's volume is the rise in the water level, 80.0 − 50.0 = 30.0 mL, so its density is 75 ÷ 30 = 2.5 g/mL. The value 0.4 divides volume by mass. 1.5 divides by the starting water level, 50 mL, and 0.94 divides by the final level, 80 mL, instead of by the stone's own volume.`,
  },
  [r`10 g of substance A reacts completely with substance B to make 26 g of product and nothing else. What mass of B reacted, and what law tells you?`]: {
    question: r`A beaker of acid and some marble chips were weighed together: 150 g in all. The chips were dropped into the open beaker, and carbon dioxide gas bubbled out. When the bubbling stopped, the beaker and its contents had a mass of 141 g. What mass of carbon dioxide left the beaker?`,
    options: [r`141 g`, r`0 g`, r`150 g`, r`9 g`],
    correctAnswer: 3,
    explanation: r`Mass is conserved, so the 9 g that the balance lost (150 − 141) is the mass of the gas that escaped from the open beaker. Answering 0 g applies conservation of mass to the beaker alone and forgets the gas that left. 141 g and 150 g are the two balance readings, not the gas.`,
  },
  [r`A sled slides across level ice at a constant 3 m/s in a straight line. Is there a net force on it?`]: {
    question: r`A space probe far from any planet or star coasts in a straight line at 12 km/s with its engines off. No forces act on it. Over the next hour, the probe's speed will:`,
    options: [r`fall slowly to 0 km/s`, r`rise slowly above 12 km/s`, r`stay at 12 km/s`, r`fall to about 6 km/s`],
    correctAnswer: 2,
    explanation: r`With no net force there is no acceleration, so the probe keeps a constant velocity of 12 km/s. Slowing down or stopping would need a force acting against the motion, which is the common wrong idea that moving objects need a force to keep going. Speeding up would need a forward force, and the engines are off.`,
  },
  [r`A ball is dropped from rest with 60 J of potential energy. With no air resistance, what is its kinetic energy when its potential energy has fallen to 15 J?`]: {
    question: r`A skateboarder rolls on a half-pipe with negligible friction. At a point 3 m above the bottom, she has 900 J of potential energy and 300 J of kinetic energy. Taking her potential energy at the bottom as 0 J, what is her kinetic energy at the bottom?`,
    options: [r`600 J`, r`1,200 J`, r`300 J`, r`900 J`],
    correctAnswer: 1,
    explanation: r`Energy is conserved, so her total stays 900 + 300 = 1,200 J, and at the bottom all of it is kinetic. The value 900 J counts the potential energy converted but forgets the 300 J of kinetic energy she already had, and 300 J assumes her kinetic energy does not change. 600 J subtracts the two energies instead of adding them.`,
  },
  [r`Two sound waves travel through the same air at the same speed, and one has twice the frequency of the other. How do their wavelengths compare?`]: {
    question: r`A student shakes one end of a long rope 4 times per second (a frequency of 4 Hz), sending waves along it. The crests of the waves are 0.5 m apart. How fast do the waves travel along the rope?`,
    options: [r`8 m/s`, r`0.125 m/s`, r`4.5 m/s`, r`2 m/s`],
    correctAnswer: 3,
    explanation: r`Wave speed is frequency times wavelength, and the distance between crests is the wavelength: 4 × 0.5 = 2 m/s. The value 8 m/s divides 4 by 0.5, and 0.125 m/s divides 0.5 by 4. 4.5 m/s adds the two numbers.`,
  },
  [r`Three bulbs are connected in parallel to a battery, and one burns out. What happens to the other two, and why?`]: {
    question: r`A string of 50 decorative lights goes completely dark whenever any one of its bulbs is removed. How are the bulbs most likely connected, and why?`,
    options: [
      r`In series, so there is only one path`,
      r`In parallel, so there is only one path`,
      r`In parallel, so each bulb has its own path`,
      r`In series, so each bulb has its own path`,
    ],
    correctAnswer: 0,
    explanation: r`Every bulb going out when one is removed means the circuit is one loop: the bulbs are in series, and the gap breaks the only path. A parallel circuit gives each bulb its own branch, so the others would stay lit. The options that pair "parallel" with "only one path", or "series" with "its own path", mismatch the two arrangements.`,
  },
  [r`Earth is closest to the Sun in early January. Why is January winter in the Northern Hemisphere?`]: {
    question: r`Suppose Earth's axis had no tilt at all, but Earth kept its same nearly circular orbit around the Sun. What would most likely happen to the seasons?`,
    options: [
      r`Seasons would become stronger in both hemispheres`,
      r`Seasons would mostly disappear in both hemispheres`,
      r`The hemispheres would trade their summer months`,
      r`Seasons would stay as they are, set by distance`,
    ],
    correctAnswer: 1,
    explanation: r`Seasons come from the tilt: it makes each hemisphere lean toward the Sun for part of the year and away for the rest. With no tilt, the Sun's height and the length of the day would hardly change through the year, so the seasons would mostly vanish. Distance does not cause the seasons, and nothing about removing the tilt would make them stronger or swap them.`,
  },
  [r`A rock is made of thin layers of cemented sand grains and holds a fossil shell. What type of rock is it, and in an undisturbed stack of such layers, where is the oldest layer?`]: {
    question: r`A geologist found a dark, fine-grained rock made of tiny interlocking crystals in an old lava flow on the slope of a volcano. The rock showed no layers and no fossils. The rock most likely formed when:`,
    options: [
      r`layers of sediment were pressed together`,
      r`existing rock was squeezed and heated`,
      r`molten rock cooled and became solid`,
      r`shells piled up on an ancient seafloor`,
    ],
    correctAnswer: 2,
    explanation: r`Crystals with no layers, found on a volcano, point to igneous rock, which forms when magma or lava cools and hardens. Pressed sediment and piled-up shells form sedimentary rock, which would show layers and often fossils. Existing rock squeezed and heated becomes metamorphic rock, which does not explain the volcanic setting.`,
  },
}
