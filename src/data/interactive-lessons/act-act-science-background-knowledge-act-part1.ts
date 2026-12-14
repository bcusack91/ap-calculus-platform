export const actSciKnowledgePart1Data = {
  topicSlug: 'act-science-background-knowledge-act',
  sections: [
    {
      id: 'sbk1-cells',
      type: 'text' as const,
      content: `# Science Background Knowledge

**Part 1 of 3 — Life Science**

Almost every answer in the optional ACT Science section is in the passage. A few questions per test also need one school-science fact the passage never states. The method: **read the data, then add the one fact**.

### Cell parts

| Part | Job |
|---|---|
| **Nucleus** | holds the DNA |
| **Mitochondria** | release energy from food (cellular respiration) |
| **Chloroplasts** | carry out photosynthesis (plants, algae) |
| **Ribosomes** | build proteins |
| **Cell wall** | stiff outer layer (plants, fungi, bacteria; never animals) |

Bacteria have no nucleus. Water crosses the cell membrane toward the side with more dissolved solute (**osmosis**).

### Photosynthesis and respiration

- **Photosynthesis**: carbon dioxide + water + light → glucose + oxygen
- **Cellular respiration**: glucose + oxygen → carbon dioxide + water + usable energy (some is lost as heat)

Plants do **both**. Animals only respire.

### Worked example

A water plant sits in a sealed jar. In one hour, the dissolved oxygen changes by +4 mg/L in bright light, +1 in dim light and −2 in darkness.

*Why does the oxygen level fall in darkness?*

1. **Data**: oxygen rises in light and falls in the dark.
2. **Fact**: photosynthesis needs light, but respiration runs all the time and uses oxygen.
3. **Answer**: in darkness the plant makes no oxygen and keeps using it for respiration.

### The trap

Plants respire too, day and night. In light, photosynthesis is simply the faster process.`,
    },
    {
      id: 'sbk1-q1',
      type: 'quiz' as const,
      question: `A student examined three unlabeled cell samples under a microscope and recorded which structures were present.

| Sample | Cell wall | Chloroplasts | Nucleus |
|---|---|---|---|
| 1 | Yes | Yes | Yes |
| 2 | No | No | Yes |
| 3 | Yes | No | No |

Based on the table, Sample 3 most likely came from:`,
      options: [`a leaf of a plant`, `a muscle of an animal`, `a colony of bacteria`, `a root of a plant`],
      correctAnswer: 2,
      explanation: `Bacteria have a cell wall but no nucleus, which matches Sample 3. A plant root cell also has a wall and no chloroplasts, but every plant cell has a nucleus, so the root is ruled out by the last column. A leaf cell would match Sample 1, and an animal cell, with no wall, would match Sample 2.`,
    },
    {
      id: 'sbk1-q2',
      type: 'quiz' as const,
      question: `Four sealed tubes of pond water were kept in bright light for two hours. The change in the carbon dioxide level of the water was then measured.

| Tube | Contents | Carbon dioxide change |
|---|---|---|
| A | Water plant | −3 units |
| B | Snail | +2 units |
| C | Water plant and snail | −1 unit |
| D | Nothing added | 0 units |

The change in Tube B was caused mainly by a process that takes place in the snail's:`,
      options: [`chloroplasts`, `mitochondria`, `ribosomes`, `cell walls`],
      correctAnswer: 1,
      explanation: `Carbon dioxide rose in Tube B, and carbon dioxide is released by cellular respiration, which takes place in mitochondria. Chloroplasts carry out photosynthesis, which removes carbon dioxide (as in Tube A), and animal cells have neither chloroplasts nor cell walls. Ribosomes build proteins and do not release carbon dioxide.`,
    },
    {
      id: 'sbk1-genes',
      type: 'text' as const,
      content: `### DNA to protein

A **gene** is a stretch of DNA that codes for a protein: **DNA → mRNA → protein**. **Transcription** copies the gene into mRNA. In **translation**, a ribosome reads the mRNA and builds the protein.

**Enzymes** are proteins that speed up reactions without being used up. Too much heat changes an enzyme's shape, and it stops working.

### Genetics

Each organism has two **alleles** of each gene, one from each parent.

- A **dominant** allele (A) shows whenever it is present: AA and Aa look the same.
- A **recessive** allele (a) shows only in aa.
- Cross Aa × Aa: offspring are 1 AA : 2 Aa : 1 aa, so **3/4 show the dominant trait and 1/4 the recessive**.
- Cross Aa × aa: half show each trait.

### Ecology terms

- **Producers** make food by photosynthesis. **Consumers** eat other organisms. **Decomposers** break down dead material.
- In a food chain, only about **10%** of the energy at one level reaches the next.
- Fewer predators, more prey. Fewer prey, fewer predators.
- **Natural selection**: individuals with helpful inherited traits survive and reproduce more, so those traits become more common.

### Worked example

In pea plants, purple flowers (P) are dominant to white flowers (p). Two purple plants are crossed and produce 302 purple and 98 white offspring. *What are the parents' genotypes?*

1. **Data**: about 3 purple for every 1 white.
2. **Fact**: white offspring must be pp, so each parent gave a p. Each parent is purple, so each also has a P.
3. **Answer**: both are Pp, the cross that gives 3 to 1.

### The trap

Dominant does not mean "more common". Two parents that show the dominant trait can have a recessive offspring if both are Aa.`,
    },
    {
      id: 'sbk1-q3',
      type: 'quiz' as const,
      question: `In guinea pigs, the allele for black fur (B) is dominant to the allele for brown fur (b). A black guinea pig was mated several times with a brown guinea pig. Of their 12 offspring, 6 had black fur and 6 had brown fur.

The genotype of the black parent is most likely:`,
      options: [`bb`, `BB`, `either BB or Bb`, `Bb`],
      correctAnswer: 3,
      explanation: `Brown offspring are bb, so each got a b from the black parent, which must therefore be Bb. The cross Bb × bb gives half black and half brown, matching 6 and 6. A BB parent would give only black offspring, so "either BB or Bb" is not left open, and bb is a brown animal, not a black one.`,
    },
    {
      id: 'sbk1-q4',
      type: 'quiz' as const,
      question: `In a pond, algae are eaten by water fleas, water fleas are eaten by minnows, and minnows are eaten by herons. A chemical spill kills most of the water fleas but does not harm the other organisms directly.

Over the next few weeks, the populations of algae and minnows will most likely change in which way?`,
      options: [
        `Algae increase and minnows decrease`,
        `Algae decrease and minnows increase`,
        `Algae increase and minnows increase`,
        `Algae decrease and minnows decrease`,
      ],
      correctAnswer: 0,
      explanation: `With few water fleas left, fewer algae are eaten, so algae increase; the minnows lose their food, so minnows decrease. Predicting a decrease in algae reverses the first link (algae are the food of the fleas, not their predator). Predicting an increase in minnows forgets that minnows depend on water fleas for food.`,
    },
  ],
}
