import { transverseLongitudinalFigure } from './physics2-waves-figures'

export const physics2WavePropertiesPart1Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp1-intro',
      type: 'text' as const,
      content: `
# 🌊 Mechanical Waves

**Part 1 of 7: Transverse and Longitudinal Waves**

Flick one end of a long rope and a bump runs to the far end. The rope itself does not travel across the room: each piece of rope moves a little and then settles back. What travels is the **disturbance**, and with it, **energy**.

## What Is a Wave?

A **wave** is a disturbance that carries energy (and momentum) from one place to another without carrying the material along with it.

- A **mechanical wave** needs a **medium**: a rope, a spring, water, air, or a solid. Each bit of the medium pulls on its neighbors, and that is how the disturbance is handed along.
- Light and other **electromagnetic waves** need no medium, which is why sunlight crosses empty space. This lesson is about mechanical waves.

## Pulses and Periodic Waves

- A **pulse** is a single disturbance: one flick of the rope.
- A **periodic wave** is a repeating train of disturbances: keep moving your hand up and down at a steady rate and the rope carries a steady pattern of crests and troughs.

In both cases the medium is only **displaced** from its resting position (its **equilibrium** position) and then returns. A cork on a pond bobs up and down as ripples pass; it is not carried to shore by them.
      `,
    },
    {
      id: 'wp1-types',
      type: 'figure' as const,
      figure: transverseLongitudinalFigure,
      content: `
## Two Ways a Medium Can Move

Waves are classified by comparing **how the medium moves** with **the direction the wave travels**.

**Transverse wave:** the medium moves **perpendicular** to the direction of travel. A wave on a rope or a guitar string is transverse: the wave runs along the string while each piece of string moves sideways.

**Longitudinal wave:** the medium moves **parallel** to the direction of travel. Push and pull the end of a stretched spring along its length and the coils bunch together and spread apart.

- A region where the coils (or molecules) are squeezed together is a **compression**.
- A region where they are spread apart is a **rarefaction**.

Sound in air is a longitudinal wave: the air molecules move back and forth along the direction the sound travels, producing compressions and rarefactions.

**A quick test:** ask "Which way does a single piece of the medium move, compared with the way the wave moves?" Perpendicular means transverse; parallel means longitudinal.
      `,
    },
    {
      id: 'wp1-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Classifying Waves** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A long spring lies on a table. A student moves one end quickly toward the far end and back, sending a disturbance along the spring. How do the coils move as the disturbance passes them?',
            options: [
              'Back and forth along the spring',
              'Side to side across the spring',
              'Along with the pulse to the far end',
              'In circles around the spring axis',
            ],
            correctAnswer: 0,
            explanation: 'The hand moved along the spring, so each coil is pushed and pulled along the spring: the coils oscillate parallel to the travel direction, which makes this a longitudinal pulse. Side-to-side motion would be a transverse pulse. The coils do not ride to the far end; only the disturbance and its energy travel there.',
          },
          {
            question: 'Fans in a stadium stand up and sit down in turn, and the "wave" travels around the stadium. Which statement is correct?',
            options: [
              'It is longitudinal, since the fans move upward',
              'It is transverse, and each fan stays in place',
              'It is transverse, and the fans travel with it',
              'It is longitudinal, and it needs no medium',
            ],
            correctAnswer: 1,
            explanation: 'Each fan moves up and down, perpendicular to the horizontal direction the wave travels, so the wave is transverse. Every fan stays at their own seat while the disturbance moves around the stadium. A longitudinal wave would need the fans to lean along the direction of travel, and this wave plainly needs a medium: the fans.',
          },
          {
            question: 'An astronaut floating outside a space station hammers on the hull. A second astronaut, floating nearby and touching nothing, hears nothing. Why?',
            options: [
              'Sound travels too slowly to cross the gap',
              'The hull absorbs all of the energy of the blow',
              'Sound is a mechanical wave and needs a medium',
              'Sound is transverse and cannot cross a vacuum',
            ],
            correctAnswer: 2,
            explanation: 'Sound is a mechanical wave: it is handed along by molecules pushing on their neighbors, and there are almost no molecules between the astronauts. The hull does vibrate (an astronaut touching it could hear the blow through the metal), and sound in air is longitudinal, not transverse.',
          },
        ],
      },
    },
    {
      id: 'wp1-more',
      type: 'text' as const,
      content: `
## Waves Inside the Earth

Earthquakes send out both kinds of wave, and seismologists use the difference.

- **P waves** (primary waves) are **longitudinal**. They compress and stretch the rock along their direction of travel. They are fastest, so they arrive first.
- **S waves** (secondary waves) are **transverse**. They shake the rock sideways. They are slower, so they arrive second.

A transverse wave needs a medium that springs back when it is **sheared** (pushed sideways). Solids do; liquids do not, because the layers of a liquid simply slide past one another. So **S waves cannot travel through a liquid**. Seismometers on the far side of the Earth from an earthquake record P waves but no S waves, which is one piece of evidence that the Earth's outer core is liquid.

## Only Transverse Waves Can Be Polarized

A transverse wave has a direction of oscillation that is perpendicular to its travel, and that direction can be filtered: a rope wave passing through a picket fence gets through only if the rope shakes parallel to the slats. A longitudinal wave oscillates along its travel direction, so there is nothing to filter. That is why light (transverse) can be polarized and sound in air cannot.
      `,
    },
    {
      id: 'wp1-example',
      type: 'text' as const,
      content: `
## Worked Example: Classify and Explain

**Problem.** A guitarist plucks a string, and a listener across the room hears the note.

- **(a)** Is the wave on the string transverse or longitudinal? Explain.
- **(b)** Is the sound wave in the air transverse or longitudinal? Explain.
- **(c)** A friend says "the air near the guitar is pushed across the room to your ear." Correct the friend's statement.

Write your own answers to all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

**Transverse.** Each small piece of the string moves sideways, perpendicular to the length of the string, while the wave travels along the string.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

**Longitudinal.** The vibrating string and guitar body push and pull on the nearby air, so the air molecules move back and forth **along** the direction the sound travels, forming compressions and rarefactions.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

The air near the guitar only oscillates about its equilibrium position; it does not travel across the room. What travels is the **disturbance**: each layer of air pushes on the next, so **energy** is passed from the guitar to the listener's ear.
</details>
      `,
    },
    {
      id: 'wp1-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Media and Polarization** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A seismometer far from an earthquake records strong P waves but no S waves. What does this suggest about the material between the earthquake and the seismometer?',
            options: [
              'Part of the path passes through a liquid',
              'The entire path is through solid rock',
              'Part of the path passes through a vacuum',
              'The rock along the path is unusually stiff',
            ],
            correctAnswer: 0,
            explanation: 'S waves are transverse, and a liquid cannot spring back from a sideways shear, so a liquid region blocks S waves while P waves (longitudinal) pass through. An all-solid path would carry both kinds. A vacuum would block P waves too, since they are mechanical, and stiff rock carries S waves well.',
          },
          {
            question: 'Which wave could be blocked by a filter that passes only one direction of oscillation?',
            options: [
              'A sound wave traveling through air',
              'A wave traveling along a guitar string',
              'A compression pulse sent down a spring',
              'A P wave traveling through solid rock',
            ],
            correctAnswer: 1,
            explanation: 'Only transverse waves can be polarized, and the wave on a guitar string is transverse. Sound in air, a compression pulse on a spring, and a P wave are all longitudinal: they oscillate along the travel direction, so there is no perpendicular direction for a filter to select.',
          },
        ],
      },
    },
    {
      id: 'wp1-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- A wave carries **energy and momentum**, not matter. The medium oscillates about equilibrium and stays put on average.
- **Mechanical waves need a medium**; electromagnetic waves do not.
- **Transverse:** medium moves perpendicular to the travel direction (strings, ropes, S waves, light).
- **Longitudinal:** medium moves parallel to the travel direction, making **compressions** and **rarefactions** (sound, spring pushes, P waves).
- Only transverse waves can be **polarized**.

**Next:** the quantities that describe a periodic wave, and the equation that links them, $v = f\\lambda$.
      `,
    },
  ],
}
