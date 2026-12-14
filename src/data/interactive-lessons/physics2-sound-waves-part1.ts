import { compressionPressureFigure } from './physics2-waves-figures'

export const physics2SoundWavesPart1Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw1-intro',
      type: 'text' as const,
      content: `
# 🔊 Sound Waves

**Part 1 of 7: Sound as a Pressure Wave**

Strike a drum and its skin snaps outward, shoving the air next to it. That air pushes on the air beyond it, which pushes on the next layer, and a moment later the push reaches your eardrum. No air traveled from the drum to you. A **disturbance** traveled, and it carried energy.

## Sound Is a Longitudinal Mechanical Wave

- **Mechanical:** sound is handed along by molecules pushing on their neighbors, so it needs a **medium** (a gas, a liquid, or a solid). In a vacuum there is nothing to push, and sound cannot travel.
- **Longitudinal:** the molecules oscillate back and forth **along** the direction the sound travels.

A vibrating source (a speaker cone, a guitar string, your vocal folds) moves forward and back over and over. Each forward stroke squeezes the nearby air into a **compression**; each backward stroke leaves a thinned-out region, a **rarefaction**. A steady tone sends out a steady train of compressions and rarefactions.

## Sound Is a Pressure Wave

A compression is a region where the air is slightly **denser** and its pressure slightly **higher** than normal atmospheric pressure. A rarefaction is slightly **less dense** with slightly **lower** pressure. The changes are tiny: even a loud sound changes air pressure by far less than one percent. Your eardrum is pushed in and out by these small pressure changes, and that is what you hear.

Because the pressure rises and falls in a repeating pattern, we can graph a sound wave as **gauge pressure** (pressure above or below normal) versus position. The graph looks like the familiar wave shape, even though the air itself moves along the direction of travel, not up and down.
      `,
    },
    {
      id: 'sw1-figure',
      type: 'figure' as const,
      figure: { ...compressionPressureFigure, caption: 'Figure 1. Compressions (C) are high-pressure regions; rarefactions (R) are low-pressure regions.' },
      content: `
## Reading the Pressure Graph

Line up the molecules with the graph below them in Figure 1.

- Where the molecules are bunched together (C), the gauge pressure is at its **maximum**.
- Where they are spread apart (R), the gauge pressure is at its **minimum** (below atmospheric).
- The distance from one compression to the next compression is one **wavelength** $\\lambda$, just as crest to crest is one wavelength for a rope wave.

**A subtle point.** At the center of a compression, the molecules have been pushed in from both sides, but the molecules right at the center are back at their equilibrium positions. The molecules that are displaced the **most** sit halfway between a compression and a rarefaction. So a graph of molecule **displacement** is shifted a quarter wavelength from the graph of **pressure**: pressure is greatest where displacement is zero. You will use this idea again for standing waves in pipes.
      `,
    },
    {
      id: 'sw1-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Compressions and Rarefactions** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'At a compression in a sound wave traveling through air, the air is:',
            options: [
              'Denser than normal, at higher pressure',
              'Less dense than normal, at lower pressure',
              'Denser than normal, at lower pressure',
              'At normal density, at higher pressure',
            ],
            correctAnswer: 0,
            explanation: 'A compression is where the molecules are squeezed together, so the air is denser and its pressure is above atmospheric. Less dense air at lower pressure describes a rarefaction. In a sound wave the density and the pressure rise and fall together, so denser air at lower pressure, or normal density at higher pressure, cannot occur.',
          },
          {
            question: 'A speaker plays a steady tone. How does a single air molecule a few meters in front of the speaker move?',
            options: [
              'It drifts steadily away from the speaker at the speed of sound',
              'It moves up and down, perpendicular to the direction of the sound',
              'It oscillates back and forth along the line from the speaker',
              'It stays completely still while the pressure around it changes',
            ],
            correctAnswer: 2,
            explanation: 'Sound is longitudinal, so each molecule oscillates back and forth about its equilibrium position along the direction the sound travels. It does not drift away with the sound, since only the disturbance travels. Up-and-down motion would make the wave transverse, and the pressure changes happen precisely because molecules move toward and away from each other.',
          },
          {
            question: 'In a sound wave, where are the air molecules displaced the most from their equilibrium positions?',
            options: [
              'At the center of each compression',
              'At the center of each rarefaction',
              'Halfway between compression and rarefaction',
              'Equally at every point along the wave',
            ],
            correctAnswer: 2,
            explanation: 'Molecules at the center of a compression or a rarefaction have been pushed in or pulled out from both sides equally, so they sit at equilibrium. The largest displacement occurs halfway between a compression and a rarefaction, a quarter wavelength from each. The displacement varies along the wave, so it is not the same everywhere.',
          },
        ],
      },
    },
    {
      id: 'sw1-pitch',
      type: 'text' as const,
      content: `
## What You Hear: Pitch and Loudness

Two properties of a sound wave map onto two things you perceive.

| Wave property | What you perceive |
|---|---|
| **Frequency** $f$ | **Pitch** (high or low note) |
| **Amplitude** (size of the pressure change), and so **intensity** | **Loudness** |

- A higher frequency means more compressions reach your ear each second, and you hear a **higher pitch**. Frequency is measured in hertz: $1\\,\\text{Hz} = 1$ cycle per second.
- A larger pressure amplitude carries more energy each second, so the sound is **louder**. Turning up the volume of a single note changes the amplitude, not the frequency.

## The Range of Human Hearing

A healthy young person hears frequencies from about **20 Hz to 20,000 Hz** (20 kHz). The upper limit usually drops with age.

- **Infrasound:** below 20 Hz. Elephants communicate with it, and large storms and earthquakes produce it.
- **Ultrasound:** above 20 kHz. Bats and dolphins use it to locate objects by echoes, and medical ultrasound imaging uses frequencies in the millions of hertz.

Infrasound and ultrasound are ordinary sound waves; they are simply outside the human range of hearing.
      `,
    },
    {
      id: 'sw1-example',
      type: 'text' as const,
      content: `
## Worked Example: A Tuning Fork

**Problem.** A tuning fork vibrates at $440\\,\\text{Hz}$ (the note A above middle C).

- **(a)** How many compressions leave the fork each second?
- **(b)** How much time passes between two compressions reaching a listener's ear?
- **(c)** The fork is struck harder. Which property of the sound changes, and which stays the same?

Work out all three parts before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

Each vibration of a prong sends out one compression, so **440 compressions** leave each second. Frequency counts cycles per second.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

The time between compressions is the period:

$$T = \\frac{1}{f} = \\frac{1}{440\\,\\text{Hz}} \\approx 2.27 \\times 10^{-3}\\,\\text{s} = 2.27\\,\\text{ms}$$
</details>

<details>
<summary><b>Solution to (c)</b></summary>

Striking harder makes the prongs swing farther, so the **amplitude** of the pressure variation grows and the sound is **louder**. The fork still vibrates at its own natural frequency, so the **frequency** (and the pitch) stays $440\\,\\text{Hz}$.
</details>
      `,
    },
    {
      id: 'sw1-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Frequency and Period** ✏️

A smoke alarm emits a tone of $3200\\,\\text{Hz}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Time between successive compressions (in ms)',
            correctAnswer: '0.3125',
            acceptableAnswers: ['0.31'],
            explanation: '$T = \\frac{1}{f} = \\frac{1}{3200\\,\\text{Hz}} = 3.125 \\times 10^{-4}\\,\\text{s} = 0.3125\\,\\text{ms}$.',
          },
          {
            label: 'Number of compressions that reach a listener in 0.50 s',
            correctAnswer: '1600',
            explanation: 'At 3200 compressions per second, half a second delivers $3200 \\times 0.50 = 1600$ compressions.',
          },
        ],
        hint1: 'Period and frequency are reciprocals: $T = 1/f$. Convert seconds to milliseconds by multiplying by 1000.',
      },
    },
    {
      id: 'sw1-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Pitch, Loudness, and Hearing** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A musician plays the same note twice, the second time much louder. Compared with the first sound, the second sound has:',
            options: [
              'A larger amplitude and the same frequency',
              'A larger amplitude and a higher frequency',
              'The same amplitude and a higher frequency',
              'A smaller amplitude and a lower frequency',
            ],
            correctAnswer: 0,
            explanation: 'The same note means the same pitch, so the frequency is unchanged; louder means a larger pressure amplitude. A higher frequency would raise the pitch, which the musician did not do, and a smaller amplitude would make the note quieter.',
          },
          {
            question: 'A dog whistle produces sound at 25,000 Hz. Why can the dog hear it while its owner cannot?',
            options: [
              'The sound is too quiet for any human ear',
              'The frequency is above the range of human hearing',
              'The frequency is below the range of human hearing',
              'The whistle produces a wave that is transverse',
            ],
            correctAnswer: 1,
            explanation: 'Humans hear up to about 20,000 Hz, so 25,000 Hz is ultrasound for us, while dogs hear higher frequencies. The issue is frequency, not loudness: making the whistle louder would not help the owner. Below the range would be under 20 Hz, and sound in air is longitudinal, not transverse.',
          },
        ],
      },
    },
    {
      id: 'sw1-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Sound is a **longitudinal mechanical wave**: molecules oscillate along the travel direction, and sound needs a medium.
- **Compressions** are high-pressure regions and **rarefactions** are low-pressure regions; one wavelength is compression to compression.
- Pressure variation is greatest where molecule displacement is zero, a quarter wavelength away from the points of greatest displacement.
- **Frequency** sets **pitch**; **amplitude** (intensity) sets **loudness**.
- Humans hear about **20 Hz to 20 kHz**; below is infrasound, above is ultrasound.

**Next:** how fast sound travels, and what the speed depends on.
      `,
    },
  ],
}
