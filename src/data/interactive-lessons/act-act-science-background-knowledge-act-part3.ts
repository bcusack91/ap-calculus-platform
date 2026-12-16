export const actSciKnowledgePart3Data = {
  topicSlug: 'act-science-background-knowledge-act',
  sections: [
    {
      id: 'sbk3-physics',
      type: 'text' as const,
      content: `# Science Background Knowledge

**Part 3 of 3 — Physics and Earth & Space**

### Motion and force

- **speed = distance ÷ time**. **Acceleration** is how fast the velocity changes.
- **net force = mass × acceleration**. If the forces on an object balance (net force zero), it stays at rest or keeps moving at **constant velocity**.
- With no air resistance, all objects fall with the same acceleration, about 10 m/s², whatever their mass.
- **weight = mass × gravity**. Mass is the same everywhere; weight changes with the planet.

### Energy

- **Kinetic energy** rises with mass and speed. **Gravitational potential energy** rises with height.
- **Conservation of energy**: energy changes form but the total stays the same. A falling object trades potential for kinetic. Friction turns some into heat.

### Waves

**wave speed = frequency × wavelength**. At a fixed speed, a higher frequency means a shorter wavelength. Sound needs a material to travel through. Light does not, and it is far faster.

### Circuits

**voltage = current × resistance**. For the same battery, more resistance means less current.

- **Series** (one loop): the same current everywhere. Remove one bulb and all go out.
- **Parallel** (branches): each branch gets the full battery voltage. Remove one bulb and the rest stay lit.

### Worked example

A cart is released from rest at the top of a frictionless track. Its potential energy is 80 J at a height of 4 m, 40 J at 2 m and 0 J at the bottom.

*What is the cart's kinetic energy at a height of 2 m?*

1. **Data**: at the top, 80 J potential and no kinetic (at rest). Total: 80 J.
2. **Fact**: with no friction, the total stays at 80 J.
3. **Answer**: 80 − 40 = **40 J**.

### The trap

Steady speed means the forces **balance**, not that a forward force is left over.`,
    },
    {
      id: 'sbk3-q1',
      type: 'quiz' as const,
      question: `A sensor recorded the downward speed of a skydiver after she left a plane.

| Time (s) | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| Speed (m/s) | 0 | 40 | 52 | 55 | 55 |

Between 15 s and 20 s, the net force on the skydiver is:`,
      options: [
        `downward, because gravity still pulls on her`,
        `upward, because air resistance exceeds weight`,
        `zero, because air resistance balances weight`,
        `zero, because gravity has stopped acting`,
      ],
      correctAnswer: 2,
      explanation: `Her speed is constant at 55 m/s, so her acceleration is zero and the net force is zero: the upward air resistance equals her weight. Gravity still acts, so the reason "gravity has stopped" is false even though "zero" is right. A net downward force would keep increasing her speed, and a net upward force would slow her down.`,
    },
    {
      id: 'sbk3-q2',
      type: 'quiz' as const,
      question: `A student built two circuits, each with one battery and two identical bulbs. In Circuit 1 the bulbs were connected in series, in a single loop. In Circuit 2 the bulbs were connected in parallel, each on its own branch. All four bulbs were lit. The student then unscrewed one bulb from each circuit.

What happened to the bulb that remained in each circuit?`,
      options: [
        `It stayed lit in Circuit 1 and went out in Circuit 2`,
        `It went out in Circuit 1 and stayed lit in Circuit 2`,
        `It stayed lit in both Circuit 1 and Circuit 2`,
        `It went out in both Circuit 1 and Circuit 2`,
      ],
      correctAnswer: 1,
      explanation: `A series circuit has only one path, so removing a bulb opens the loop and the other bulb goes out. In a parallel circuit the other branch is still a complete path to the battery, so its bulb stays lit. "Stayed lit in Circuit 1 and went out in Circuit 2" swaps the two circuit types, and the two "both" answers treat the circuits as if they were the same kind.`,
    },
    {
      id: 'sbk3-earth',
      type: 'text' as const,
      content: `### The water cycle

**Evaporation** (liquid water to vapor, powered by the Sun) → **condensation** (vapor cools into droplets: clouds, dew) → **precipitation** (rain, snow) → **runoff** or **groundwater**.

### Rocks

| Type | How it forms |
|---|---|
| **Igneous** | magma or lava cools |
| **Sedimentary** | layers of sediment are pressed and cemented |
| **Metamorphic** | existing rock is changed by heat and pressure |

Fossils are found in sedimentary rock. In undisturbed layers, the **oldest layer is at the bottom**.

### Plate tectonics

Earth's outer shell is broken into slowly moving plates. Most earthquakes, volcanoes and mountain ranges lie along plate boundaries.

- Plates **move apart**: new crust forms at mid-ocean ridges, so the youngest seafloor is at the ridge.
- Plates **collide**: mountains rise, or one plate sinks under the other (deep trenches, volcanoes).
- Plates **slide past**: earthquakes.

### Seasons and the solar system

- Seasons come from the **tilt** of Earth's axis, not from distance to the Sun. The hemisphere tilted toward the Sun has summer: higher Sun, longer days. The two hemispheres have opposite seasons.
- From the Sun: Mercury, Venus, Earth, Mars (small, rocky), then Jupiter, Saturn, Uranus, Neptune (large, mostly gas).

### Worked example

City Q has 12.1 hours of daylight in March, 9.4 in June, 12.0 in September and 14.9 in December.

*In which hemisphere is City Q?*

1. **Data**: the longest days are in December.
2. **Fact**: long days mean that hemisphere is tilted toward the Sun, and in December that is the Southern Hemisphere.
3. **Answer**: City Q is in the Southern Hemisphere.

### The trap

"Summer is when Earth is closest to the Sun" is false. If it were true, both hemispheres would have summer together.`,
    },
    {
      id: 'sbk3-q3',
      type: 'quiz' as const,
      question: `A geologist recorded this description of a rock sample: "Thin, flat layers of sand-sized grains cemented together. The imprint of a fossil leaf lies between two of the layers."

The sample is which type of rock, and how did it form?`,
      options: [
        `Igneous; it formed as lava cooled at the surface`,
        `Metamorphic; it formed under heat and pressure`,
        `Sedimentary; it formed under heat and pressure`,
        `Sedimentary; it formed as sediment was cemented`,
      ],
      correctAnswer: 3,
      explanation: `Layers of cemented grains and a fossil both point to sedimentary rock, which forms when sediment is pressed and cemented together. Heat and pressure describe how metamorphic rock forms, so the option pairing "sedimentary" with that process mixes two rock types. Lava would destroy a leaf, and intense heat and pressure would usually erase a fossil imprint.`,
    },
    {
      id: 'sbk3-q4',
      type: 'quiz' as const,
      question: `Scientists drilled rock samples from the seafloor at several distances east of a mid-ocean ridge and measured the age of each sample.

| Distance from ridge (km) | 0 | 50 | 100 | 150 |
|---|---|---|---|---|
| Age of rock (million years) | 0 | 2 | 4 | 6 |

The pattern in the table is best explained by which statement?`,
      options: [
        `New crust forms at the ridge and moves outward`,
        `Two plates collide and pile up at the ridge`,
        `Old crust sinks into the mantle at the ridge`,
        `Sediment from land builds up near the ridge`,
      ],
      correctAnswer: 0,
      explanation: `The youngest rock is at the ridge and the rock gets steadily older with distance, which is what happens when plates move apart and new crust forms at the ridge. Colliding plates or sinking crust would not leave brand-new rock at the ridge itself. Sediment from land does not account for the age of the seafloor rock increasing evenly with distance.`,
    },
  ],
}
