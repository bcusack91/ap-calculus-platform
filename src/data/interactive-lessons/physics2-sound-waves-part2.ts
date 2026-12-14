export const physics2SoundWavesPart2Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw2-intro',
      type: 'text' as const,
      content: `
# 🔊 Sound Waves

**Part 2 of 7: The Speed of Sound**

You see a lightning flash, count a few seconds, and then hear the thunder. Light crosses the distance almost instantly, but sound in air takes about 3 seconds to travel 1 kilometer.

## The Medium Sets the Speed

As for every mechanical wave, the speed of sound is set by the **medium**, not by the source. Two properties of the medium compete:

- **Stiffness** (how strongly the medium resists being squeezed): a stiffer medium pushes back harder on each compression, so the disturbance is handed along **faster**.
- **Density** (inertia): more massive particles are harder to get moving, so for the same stiffness a denser medium is **slower**.

Solids and liquids are much denser than air, but they are far stiffer still, and stiffness wins. So, as a general rule:

$$v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$$

| Medium | Approximate speed of sound |
|---|---|
| Air at 20°C | $343\\,\\text{m/s}$ |
| Water | $1480\\,\\text{m/s}$ |
| Steel | about $5900\\,\\text{m/s}$ |

## Temperature Matters in Air

In a gas, sound is passed along by molecular collisions. Warmer molecules move faster, so they pass the disturbance along faster: the speed of sound in air **increases with temperature**, by roughly $0.6\\,\\text{m/s}$ for each degree Celsius. Problems usually give you the speed to use; $343\\,\\text{m/s}$ (air at about 20°C) and $340\\,\\text{m/s}$ are both common.

## What Does Not Change the Speed

In a given medium, all sounds travel at the same speed, whatever their **frequency** or **loudness**. At a concert, the high notes of a flute and the low notes of a tuba played together reach the back row together. If speed depended on frequency, music heard from far away would be scrambled.
      `,
    },
    {
      id: 'sw2-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: What Sets the Speed of Sound** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A single clap is made at one end of a long steel pipe filled with water and surrounded by air. A listener at the far end hears the clap three times. In what order do the three sounds arrive?',
            options: [
              'Through air, then water, then steel',
              'Through water, then steel, then air',
              'Through steel, then air, then water',
              'Through steel, then water, then air',
            ],
            correctAnswer: 3,
            explanation: 'Sound is fastest in the stiff solid, slower in the liquid, and slowest in the gas, so the arrivals come through steel, then water, then air. The reverse order would mean sound is fastest in air. Placing water before steel or air before water each swaps one pair of speeds.',
          },
          {
            question: 'On a hot afternoon a speaker plays the same 500 Hz tone it played on a cold morning. Compared with the morning, the afternoon sound in the air has:',
            options: [
              'The same speed and a longer wavelength',
              'A greater speed and a longer wavelength',
              'A greater speed and a shorter wavelength',
              'The same speed and a shorter wavelength',
            ],
            correctAnswer: 1,
            explanation: 'Warmer air carries sound faster. The speaker still sets the frequency at 500 Hz, so by $\\lambda = v/f$ the larger speed gives a longer wavelength. The speed cannot stay the same, because the medium changed, and a greater speed with the same frequency cannot make the wavelength shorter.',
          },
          {
            question: 'Why does a tuba note and a flute note, played at the same instant on a stage, reach a distant listener at the same time?',
            options: [
              'Louder notes travel faster, which balances the pitch difference',
              'In a given medium, sound speed does not depend on frequency',
              'Lower notes have longer wavelengths, so they travel faster',
              'The listener hears only the fundamental of each instrument',
            ],
            correctAnswer: 1,
            explanation: 'The speed of sound is set by the air, not by the frequency or loudness of the source, so both notes travel at the same speed. Loudness does not change the speed, and a longer wavelength comes with a lower frequency, so $v = f\\lambda$ stays the same. Which harmonics are heard has nothing to do with arrival time.',
          },
        ],
      },
    },
    {
      id: 'sw2-vfl',
      type: 'text' as const,
      content: `
## Using $v = f\\lambda$ for Sound

The wave equation applies to sound just as it does to a rope wave:

$$v = f\\lambda$$

The **medium** sets $v$, the **source** sets $f$, and the wavelength is whatever fits: $\\lambda = v/f$. A 343 Hz tone in air at 20°C has $\\lambda = 343/343 = 1.0\\,\\text{m}$. Human hearing spans wavelengths from about 17 m (at 20 Hz) down to about 1.7 cm (at 20 kHz).

## Sound Crossing into a New Medium

When sound passes from air into water, the boundary is driven back and forth by the incoming air, at the incoming frequency. So:

- The **frequency stays the same** (the source still sets it).
- The **speed changes** to the speed in the new medium.
- The **wavelength changes** to match: $\\lambda = v/f$.

From air into water, the speed rises about 4.3 times, so the wavelength also grows about 4.3 times.

## Echoes and Ranging

An **echo** is sound reflected from a surface. If a sound travels to a reflector and back in time $t$, it covers the distance $d$ **twice**:

$$2d = vt \\quad \\Rightarrow \\quad d = \\frac{vt}{2}$$

Bats, dolphins, ships' sonar, and medical ultrasound all use this idea: send out a pulse, time the echo, and compute the distance. Forgetting the factor of 2 is the most common mistake.
      `,
    },
    {
      id: 'sw2-example',
      type: 'text' as const,
      content: `
## Worked Example: An Echo from a Cliff

**Problem.** A hiker shouts toward a cliff and hears the echo $1.20\\,\\text{s}$ later. The speed of sound in the air is $343\\,\\text{m/s}$, and the strongest part of the shout has a frequency of $500\\,\\text{Hz}$.

- **(a)** How far away is the cliff?
- **(b)** What is the wavelength of the 500 Hz sound in the air?
- **(c)** Part of the shout enters a lake, where sound travels at $1480\\,\\text{m/s}$. What are its frequency and wavelength in the water?

Try all three parts before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

The sound goes to the cliff and back, so it travels $2d$:

$$d = \\frac{vt}{2} = \\frac{(343\\,\\text{m/s})(1.20\\,\\text{s})}{2} \\approx 206\\,\\text{m}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

$$\\lambda = \\frac{v}{f} = \\frac{343\\,\\text{m/s}}{500\\,\\text{Hz}} \\approx 0.686\\,\\text{m}$$
</details>

<details>
<summary><b>Solution to (c)</b></summary>

The frequency is set by the source and does not change at the boundary: $f = 500\\,\\text{Hz}$. The speed is now $1480\\,\\text{m/s}$, so

$$\\lambda = \\frac{1480\\,\\text{m/s}}{500\\,\\text{Hz}} = 2.96\\,\\text{m}$$

The wavelength in the water is longer, in the same ratio as the speed.
</details>
      `,
    },
    {
      id: 'sw2-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Sonar and Wavelength** ✏️

A ship's sonar sends a $3000\\,\\text{Hz}$ pulse straight down. Sound travels at $1500\\,\\text{m/s}$ in seawater, and the echo from the seafloor returns $0.80\\,\\text{s}$ after the pulse is sent.
      `,
      exercise: {
        inputs: [
          {
            label: 'Depth of the water (in m)',
            correctAnswer: '600',
            explanation: 'The pulse travels down and back: $d = \\frac{vt}{2} = \\frac{(1500)(0.80)}{2} = 600\\,\\text{m}$.',
          },
          {
            label: 'Wavelength of the pulse in the seawater (in m)',
            correctAnswer: '0.5',
            explanation: '$\\lambda = \\frac{v}{f} = \\frac{1500\\,\\text{m/s}}{3000\\,\\text{Hz}} = 0.50\\,\\text{m}$.',
          },
          {
            label: 'Wavelength of a 3000 Hz sound in air where v = 340 m/s (in m)',
            correctAnswer: '0.1133',
            acceptableAnswers: ['0.11'],
            explanation: 'Same frequency, slower medium: $\\lambda = \\frac{340}{3000} \\approx 0.113\\,\\text{m}$, much shorter than in water.',
          },
        ],
        hint1: 'For an echo, the sound covers the distance twice, so $d = vt/2$.',
        hint2: 'Wavelength is speed divided by frequency: $\\lambda = v/f$.',
      },
    },
    {
      id: 'sw2-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Crossing Boundaries** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A sound wave passes from air into water. Which statement describes the wave in the water?',
            options: [
              'Same frequency, greater speed, longer wavelength',
              'Same frequency, greater speed, shorter wavelength',
              'Higher frequency, greater speed, same wavelength',
              'Same frequency, same speed, longer wavelength',
            ],
            correctAnswer: 0,
            explanation: 'The frequency is set by the source and is unchanged at the boundary. Sound is faster in water, and with $f$ fixed, $\\lambda = v/f$ gets longer. A shorter wavelength would need a lower speed, the frequency does not change at a boundary, and the speed must change because the medium changed.',
          },
          {
            question: 'A bat emits an ultrasonic click and hears the echo from a moth 0.020 s later. Taking the speed of sound as $340\\,\\text{m/s}$, how far away is the moth?',
            options: [
              '$3.4\\,\\text{m}$',
              '$6.8\\,\\text{m}$',
              '$1.7\\,\\text{m}$',
              '$0.85\\,\\text{m}$',
            ],
            correctAnswer: 0,
            explanation: 'The click travels to the moth and back: $d = \\frac{vt}{2} = \\frac{(340)(0.020)}{2} = 3.4\\,\\text{m}$. The value $6.8\\,\\text{m}$ is the round-trip distance, forgetting to divide by 2. Dividing by 4 gives $1.7\\,\\text{m}$, and $0.85\\,\\text{m}$ divides by 8.',
          },
        ],
      },
    },
    {
      id: 'sw2-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- The **medium** sets the speed of sound: stiffer is faster, denser (at the same stiffness) is slower. In general $v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$.
- Sound in air is faster in **warmer** air; about $343\\,\\text{m/s}$ at 20°C.
- In one medium, every frequency and every loudness travels at the **same speed**.
- $v = f\\lambda$: the source sets $f$, the medium sets $v$, and $\\lambda$ adjusts. Crossing into a new medium keeps $f$ and changes $v$ and $\\lambda$.
- Echo ranging: $d = vt/2$, because the sound goes there and back.

**Next:** how the energy of sound spreads out, and how loudness is measured in decibels.
      `,
    },
  ],
}
