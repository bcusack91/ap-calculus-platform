import { labelledWaveFigure } from './physics2-waves-figures'

export const physics2WavePropertiesPart2Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp2-intro',
      type: 'text' as const,
      content: `
# 📏 Describing a Periodic Wave

**Part 2 of 7: Amplitude, Wavelength, Period, Frequency, and Speed**

A periodic wave repeats in two ways at once: it repeats in **space** (the pattern along the rope at one instant) and in **time** (the motion of one spot on the rope). Five quantities describe it.

## Repeating in Time

- **Period** $T$: the time for one complete oscillation of any point in the medium (up, down, and back to where it started). Unit: seconds.
- **Frequency** $f$: the number of complete oscillations per second. Unit: hertz, where $1\\,\\text{Hz} = 1\\,\\text{s}^{-1}$.

They are reciprocals:

$$T = \\frac{1}{f} \\qquad f = \\frac{1}{T}$$

A speaker cone that vibrates 500 times each second has $f = 500\\,\\text{Hz}$ and $T = \\frac{1}{500} = 0.002\\,\\text{s}$.

The frequency of a wave is set by the **source**. Every point in the medium oscillates at the frequency of whatever is shaking it.

## Repeating in Space

- **Wavelength** $\\lambda$: the length of one complete cycle of the pattern, for example crest to the next crest, or compression to the next compression. Unit: meters.
- **Amplitude** $A$: the maximum displacement of the medium from equilibrium. It is measured from the **equilibrium line to a crest**, not from a crest to a trough.

A common slip: if crests are 40 cm above troughs, the amplitude is **20 cm**, half the crest-to-trough distance.
      `,
    },
    {
      id: 'wp2-speed',
      type: 'figure' as const,
      figure: labelledWaveFigure,
      content: `
## Wave Speed: $v = f\\lambda$

Watch one crest. In one period $T$, every point completes one oscillation, and the pattern moves forward by exactly one wavelength: the crest ends up where the next crest was. Speed is distance over time, so

$$v = \\frac{\\lambda}{T} = f\\lambda$$

This relationship holds for **every** periodic wave: strings, sound, water, and light. You will often see it rearranged as $\\lambda = \\dfrac{v}{f}$.

**Reading it correctly.** The equation links three quantities but does not say which one causes the others. In Part 4 you will see that $v$ is set by the medium and $f$ by the source, so $\\lambda$ is what adjusts.

**Counting crests.** Frequency also equals the number of crests passing a fixed point each second. If 6 crests pass a dock in 2.0 s, then $f = 3.0\\,\\text{Hz}$ and $T = 0.33\\,\\text{s}$.
      `,
    },
    {
      id: 'wp2-input1',
      type: 'input-boxes' as const,
      content: `
**Check: Period, Frequency, and Speed** ✏️

Type each answer as a number in the unit shown.
      `,
      exercise: {
        inputs: [
          {
            label: 'A tuning fork vibrates at 400 Hz. What is its period (in s)?',
            correctAnswer: '0.0025',
            explanation: '$T = \\frac{1}{f} = \\frac{1}{400\\,\\text{Hz}} = 0.0025\\,\\text{s}$.',
          },
          {
            label: 'Water waves with a wavelength of 0.80 m pass a post at a frequency of 15 Hz. What is the wave speed (in m/s)?',
            correctAnswer: '12',
            explanation: '$v = f\\lambda = (15\\,\\text{Hz})(0.80\\,\\text{m}) = 12\\,\\text{m/s}$.',
          },
          {
            label: 'A wave travels at 3.0 m/s and has a period of 0.50 s. What is its wavelength (in m)?',
            correctAnswer: '1.5',
            explanation: '$\\lambda = vT = (3.0\\,\\text{m/s})(0.50\\,\\text{s}) = 1.5\\,\\text{m}$. In one period the wave moves one wavelength.',
          },
        ],
        hint1: 'Period and frequency are reciprocals.',
        hint2: 'Use $v = f\\lambda$, or equivalently $\\lambda = vT$.',
      },
    },
    {
      id: 'wp2-example',
      type: 'text' as const,
      content: `
## Worked Example: Ocean Swells at a Buoy

**Problem.** Ocean swells pass a moored buoy. The buoy rises from its lowest point to its highest point in 1.5 s, and the vertical distance between those two points is 1.6 m. The crests are 12 m apart.

- **(a)** What is the amplitude of the swells?
- **(b)** What is the period?
- **(c)** How fast do the swells travel?

Try all three parts before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

Lowest to highest is trough to crest, which is twice the amplitude: $A = \\frac{1.6\\,\\text{m}}{2} = 0.80\\,\\text{m}$.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

Lowest to highest is only **half** an oscillation (a full one returns to the lowest point). So $\\frac{T}{2} = 1.5\\,\\text{s}$ and $T = 3.0\\,\\text{s}$.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

Crest to crest is one wavelength, $\\lambda = 12\\,\\text{m}$. Then $v = \\frac{\\lambda}{T} = \\frac{12\\,\\text{m}}{3.0\\,\\text{s}} = 4.0\\,\\text{m/s}$.

Check: $f = \\frac{1}{3.0\\,\\text{s}} = 0.33\\,\\text{Hz}$ and $f\\lambda = (0.33)(12) = 4.0\\,\\text{m/s}$, which matches.
</details>
      `,
    },
    {
      id: 'wp2-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Reading the Definitions** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The crests of a rope wave are 30 cm above its troughs. What is the amplitude of the wave?',
            options: ['$7.5\\,\\text{cm}$', '$15\\,\\text{cm}$', '$30\\,\\text{cm}$', '$60\\,\\text{cm}$'],
            correctAnswer: 1,
            explanation: 'Amplitude is measured from equilibrium to a crest, which is half the crest-to-trough distance: 30 cm ÷ 2 = 15 cm. 30 cm is the full crest-to-trough distance, 60 cm doubles it again, and 7.5 cm halves it twice.',
          },
          {
            question: 'A fisher counts 10 complete waves passing the end of a pier in 25 s. What is the frequency of the waves?',
            options: ['$0.40\\,\\text{Hz}$', '$2.5\\,\\text{Hz}$', '$10\\,\\text{Hz}$', '$250\\,\\text{Hz}$'],
            correctAnswer: 0,
            explanation: 'Frequency is complete waves per second: 10 ÷ 25 s = 0.40 Hz. The value 2.5 Hz divides the wrong way (that is the period in seconds, 2.5 s), 10 Hz ignores the 25 s, and 250 Hz multiplies the two numbers.',
          },
          {
            question: 'Two waves travel at the same speed along the same rope. Wave 1 has twice the frequency of wave 2. How does the wavelength of wave 1 compare with that of wave 2?',
            options: [
              'It is one-fourth as long',
              'It is one-half as long',
              'It is the same length',
              'It is twice as long',
            ],
            correctAnswer: 1,
            explanation: 'With $v$ the same, $\\lambda = v/f$, so doubling $f$ halves $\\lambda$. The wavelength would stay the same only if the speed doubled too. Twice as long would require halving the frequency, and one-fourth would require quadrupling it.',
          },
        ],
      },
    },
    {
      id: 'wp2-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

| Quantity | Symbol | Meaning | SI unit |
|---|---|---|---|
| Amplitude | $A$ | equilibrium to crest | m |
| Wavelength | $\\lambda$ | crest to next crest | m |
| Period | $T$ | time for one oscillation | s |
| Frequency | $f$ | oscillations per second | Hz |
| Speed | $v$ | how fast the pattern moves | m/s |

- $T = \\dfrac{1}{f}$ and $v = f\\lambda = \\dfrac{\\lambda}{T}$.
- Trough to crest is $2A$ and takes $\\tfrac{T}{2}$.

**Next:** two kinds of wave graph that look alike but answer different questions.
      `,
    },
  ],
}
