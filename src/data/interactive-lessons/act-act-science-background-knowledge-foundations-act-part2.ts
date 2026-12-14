export const lessonData = {
  topicSlug: 'act-science-background-knowledge-foundations-act',
  sections: [
    {
      id: 'sbkf2-teach',
      type: 'text' as const,
      content: `# Science Background Knowledge: Foundations

**Part 2 of 2 — Matter, Motion and Rock Layers**

This part covers the chemistry, physics and earth-science facts the ACT expects you to know. Each one is short. Learn the fact, then use it on the data.

### Atoms

Everything is made of **atoms**. An atom has three kinds of tiny particles.
- **Protons**: positive charge, in the center (the **nucleus**).
- **Neutrons**: no charge, also in the nucleus.
- **Electrons**: negative charge, moving around the nucleus.

The **atomic number** is the number of protons. A **neutral** atom has no overall charge, so its electrons equal its protons. The **mass number** is protons plus neutrons.

**Worked example 1.** Oxygen has atomic number 8 and mass number 16. *How many electrons and neutrons does a neutral oxygen atom have?*
- Step 1. Atomic number 8 means 8 protons.
- Step 2. Neutral means electrons equal protons: **8 electrons**.
- Step 3. Neutrons = mass number − protons = 16 − 8 = **8 neutrons**.

### The pH scale

**pH** tells how acidic or basic a liquid is, on a scale from 0 to 14.
- Below 7: an **acid** (lemon juice, vinegar).
- Exactly 7: **neutral** (pure water).
- Above 7: a **base** (soap, baking soda).

The lower the pH, the stronger the acid.

### Density

**Density** is how much mass is packed into each unit of space: density = mass ÷ volume. Water has a density of 1 g/mL. A solid that is denser than water sinks in it. A solid that is less dense floats.

Example: a stone of 30 g and 10 cm³ has a density of 30 ÷ 10 = 3 g/cm³. That is more than 1, so it sinks.

### Falling and energy

With no air, a heavy object and a light object fall at the same rate. Air slows light, spread-out things such as feathers.
- **Kinetic energy** is energy of motion. Faster means more.
- **Potential energy** is energy stored by height. Higher means more.

**Worked example 2.** A ball is thrown straight up and slows as it rises. *What energy change happens?*
- Step 1. It gets higher, so its potential energy goes up.
- Step 2. It slows down, so its kinetic energy goes down.
- Step 3. So **kinetic energy turns into potential energy**. On the way down, the change reverses.

### Rock layers

**Sedimentary rock** forms in layers as mud and sand settle and harden. New layers settle on top of old ones. So in flat, undisturbed layers, the **bottom layer is the oldest** and the top layer is the youngest. The same goes for the fossils inside them.

### The beginner's trap

Judging by size or weight. Heavier things do not fall faster without air, and a bigger object is not always denser. Density compares mass with volume.`,
    },
    {
      id: 'sbkf2-q1',
      type: 'quiz' as const,
      question: `A reference table lists aluminum with an atomic number of 13 and a mass number of 27.

How many neutrons does an atom of aluminum have?`,
      options: [`13`, `14`, `27`, `40`],
      correctAnswer: 1,
      explanation: `The mass number counts protons plus neutrons, and the atomic number counts protons, so the neutrons are 27 − 13 = 14. The value 13 is the number of protons (and of electrons in a neutral atom), not neutrons. 27 is the whole mass number, and 40 adds the two numbers instead of subtracting.`,
    },
    {
      id: 'sbkf2-q2',
      type: 'quiz' as const,
      question: `A student tested four liquids from a kitchen.

| Liquid | pH |
|---|---|
| Tomato juice | 4.2 |
| Distilled water | 7.0 |
| Black coffee | 5.0 |
| Soapy water | 10.0 |

Which of the liquids are acids?`,
      options: [
        `Soapy water only`,
        `Distilled water and soapy water`,
        `Tomato juice and black coffee`,
        `Distilled water and black coffee`,
      ],
      correctAnswer: 2,
      explanation: `An acid has a pH below 7, which is true of tomato juice (4.2) and black coffee (5.0). Choosing soapy water reverses the scale, since a pH above 7 means a base. Distilled water has a pH of exactly 7, which is neutral, so any choice that includes it treats 7 as acidic.`,
    },
    {
      id: 'sbkf2-q3',
      type: 'quiz' as const,
      question: `A student found that a block of wood had a mass of 40 g and a volume of 50 cm³. The density of water is 1 g/cm³.

What is the density of the wood, and what does the block do when it is placed in water?`,
      options: [
        `1.25 g/cm³, so it sinks`,
        `10.0 g/cm³, so it sinks`,
        `0.8 g/cm³, so it sinks`,
        `0.8 g/cm³, so it floats`,
      ],
      correctAnswer: 3,
      explanation: `Density is mass divided by volume: 40 ÷ 50 = 0.8 g/cm³, which is less than water's 1 g/cm³, so the block floats. 1.25 g/cm³ divides volume by mass, the wrong way round. 10.0 g/cm³ subtracts the two numbers, and "0.8, so it sinks" has the right density but forgets that less dense than water means floating.`,
    },
    {
      id: 'sbkf2-q4',
      type: 'quiz' as const,
      question: `A child on a playground swing is pulled back to the highest point of the swing's path and let go. The swing moves down to the lowest point of its path, where it is moving fastest.

As the swing moves from the highest point to the lowest point, the main energy change is:`,
      options: [
        `potential energy to kinetic energy`,
        `kinetic energy to potential energy`,
        `kinetic energy to chemical energy`,
        `chemical energy to potential energy`,
      ],
      correctAnswer: 0,
      explanation: `The swing loses height, so it loses potential energy, and it gains speed, so it gains kinetic energy. Kinetic to potential is the change on the way back up, so that option runs the process backwards. No food or fuel is being used or stored, so chemical energy plays no part in either remaining option.`,
    },
  ],
}
