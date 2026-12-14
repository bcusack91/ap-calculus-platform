export const lessonData = {
  topicSlug: 'act-science-background-knowledge-foundations-act',
  sections: [
    {
      id: 'sbkf1-teach',
      type: 'text' as const,
      content: `# Science Background Knowledge: Foundations

**Part 1 of 2 — Living Things and Water**

ACT Science is an optional section: 40 questions in 40 minutes. Almost every answer is in the tables and graphs. A few questions also need one fact from school science. This part teaches the facts about living things and about water, one at a time.

### Cells and their parts

A **cell** is the smallest living unit. Each part of a cell has one job.
- **Nucleus**: holds the DNA, the cell's instructions.
- **Mitochondria**: release energy from food. Plant and animal cells both have them.
- **Chloroplasts**: small green parts that make food from light. Only plants and algae have them, and only in parts that get light, such as leaves.

### Photosynthesis

**Photosynthesis** is how a plant makes its own food. It happens in the chloroplasts, and it needs light.
- The plant takes **in** carbon dioxide and water.
- The plant gives **out** sugar and **oxygen**.

**Worked example 1.** A plant sits in a sealed jar in sunlight for a day. One gas in the jar goes up. *Which gas?*
- Step 1. Sunlight means photosynthesis is running.
- Step 2. Photosynthesis gives out oxygen and takes in carbon dioxide.
- Step 3. So **oxygen** goes up, and carbon dioxide goes down.

### Who eats whom

- A **producer** makes its own food from sunlight: grass, trees, algae.
- A **consumer** eats other living things. A **herbivore** eats plants. A **predator** hunts animals.
- A **decomposer** breaks down dead things: fungi and many bacteria.

### Dominant and recessive

A living thing gets two copies of each gene, one from each parent. Each copy is an **allele**, written as a letter.
- A **dominant** allele (capital letter, T) shows whenever it is there.
- A **recessive** allele (small letter, t) shows only in tt.

So TT and Tt look the same. Only tt shows the recessive trait.

**Worked example 2.** In a plant, tall (T) is dominant to short (t). A TT plant is crossed with a tt plant. *What will the offspring look like?*
- Step 1. The TT parent can only pass on T.
- Step 2. The tt parent can only pass on t.
- Step 3. Every offspring is Tt. Each has a T, so **every offspring is tall**.

### Water changing form

Water can be a solid (ice), a liquid or a gas (water vapor).
- **Evaporation**: liquid turns into gas. Heat from the Sun drives it. Puddles dry up this way.
- **Condensation**: gas turns into liquid as it cools. Dew on grass forms this way.

Water that **appears** on a cold surface is condensation. Water that **disappears** into warm air is evaporation.

### The beginner's trap

Running a process backwards. Photosynthesis takes in carbon dioxide and gives out oxygen, not the reverse. Evaporation removes water from a place, and condensation adds it.`,
    },
    {
      id: 'sbkf1-q1',
      type: 'quiz' as const,
      question: `A student grew bean seedlings in a closed box with no light for one week. The seedlings turned pale, and tests showed that their leaves had stopped making sugar.

Which process stopped in the seedlings' leaves?`,
      options: [`Cellular respiration`, `Photosynthesis`, `Decomposition`, `Evaporation`],
      correctAnswer: 1,
      explanation: `Plants make sugar by photosynthesis, and photosynthesis needs light, so it stopped in the dark box. Cellular respiration releases energy from sugar and does not need light, so picking it confuses the two plant processes. Decomposition is the breakdown of dead things, and evaporation is water turning into gas, so neither one makes sugar.`,
    },
    {
      id: 'sbkf1-q2',
      type: 'quiz' as const,
      question: `A student listed how four organisms in a lake get their energy.

| Organism | Source of energy |
|---|---|
| Snails | Eat algae |
| Fish | Eat snails |
| Fungi | Break down dead fish |
| Algae | Sunlight |

Which organism is the producer?`,
      options: [`Snails`, `Fish`, `Fungi`, `Algae`],
      correctAnswer: 3,
      explanation: `A producer makes its own food from sunlight, and only the algae do that. The snails eat the algae, so they are consumers (herbivores), and the fish, which hunt snails, are predators. The fungi break down dead material, which makes them decomposers, not producers.`,
    },
    {
      id: 'sbkf1-q3',
      type: 'quiz' as const,
      question: `In a species of beetle, the allele for a green shell (G) is dominant to the allele for a blue shell (g). A GG beetle is mated with a gg beetle.

What is the genotype of every one of their offspring?`,
      options: [`Gg`, `GG`, `gg`, `half GG, half gg`],
      correctAnswer: 0,
      explanation: `The GG parent can only pass on G, and the gg parent can only pass on g, so every offspring is Gg (and has a green shell). GG and gg would each need the same allele from both parents, which this cross cannot give. "Half GG, half gg" treats each offspring as a copy of one parent instead of a mix of both.`,
    },
    {
      id: 'sbkf1-q4',
      type: 'quiz' as const,
      question: `After a hot shower, a student noticed that the cool bathroom mirror was covered with tiny drops of water. No water had splashed onto the mirror.

The drops formed by which process?`,
      options: [`Evaporation`, `Precipitation`, `Condensation`, `Freezing`],
      correctAnswer: 2,
      explanation: `Warm water vapor from the shower cooled when it touched the cool mirror and turned into liquid drops, which is condensation. Evaporation runs the other way, liquid to gas, so it removes water from a surface. Precipitation is water falling from clouds, and freezing turns liquid water into ice, which did not happen here.`,
    },
  ],
}
