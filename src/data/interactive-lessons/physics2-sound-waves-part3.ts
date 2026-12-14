import { inverseSquareFigure } from './physics2-waves-figures'

export const physics2SoundWavesPart3Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw3-intro',
      type: 'figure' as const,
      figure: { ...inverseSquareFigure, caption: 'Figure 2. The same sound power spreads over 4 times the area at twice the distance and 9 times the area at three times the distance.' },
      content: `
# 🔊 Sound Waves

**Part 3 of 7: Intensity and Loudness**

## Quick Recap: Intensity

A sound wave carries energy. The **intensity** $I$ of a sound is the power it carries through each square meter of area perpendicular to its travel:

$$I = \\frac{P}{A} \\qquad \\text{units: } \\text{W/m}^2$$

A small source that sends sound equally in all directions spreads its power $P$ over a sphere of area $4\\pi r^2$, so

$$I = \\frac{P}{4\\pi r^2}$$

This is an **inverse-square law**: double the distance and the intensity falls to $\\tfrac{1}{4}$; triple it and the intensity falls to $\\tfrac{1}{9}$ (Figure 2). The total power is the same at every distance; it is just spread thinner.

## Intensity and Amplitude

Intensity is proportional to the **square of the pressure amplitude**: $I \\propto (\\Delta P_{\\max})^2$. Double the amplitude and the intensity becomes **4 times** as large. This is the same rule you met for rope waves: wave energy goes as amplitude squared.
      `,
    },
    {
      id: 'sw3-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Intensity Ratios** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A listener sits $2\\,\\text{m}$ from a small speaker that sends sound equally in all directions. The listener moves to $8\\,\\text{m}$ from the speaker. By what factor does the intensity change?',
            options: [
              'It becomes $\\tfrac{1}{4}$ as large',
              'It becomes $\\tfrac{1}{16}$ as large',
              'It becomes $\\tfrac{1}{8}$ as large',
              'It becomes $\\tfrac{1}{2}$ as large',
            ],
            correctAnswer: 1,
            explanation: 'The distance grows by a factor of 4, and intensity goes as $1/r^2$, so the intensity drops by $4^2 = 16$. One quarter treats intensity as $1/r$, one eighth doubles the distance factor instead of squaring it, and one half would mean the intensity barely depends on distance.',
          },
          {
            question: 'The pressure amplitude of a sound at a point is tripled. By what factor does the intensity at that point change?',
            options: [
              'It becomes 3 times as large',
              'It becomes 6 times as large',
              'It becomes 9 times as large',
              'It becomes 27 times as large',
            ],
            correctAnswer: 2,
            explanation: 'Intensity is proportional to the square of the amplitude, so tripling the amplitude multiplies the intensity by $3^2 = 9$. A factor of 3 assumes a linear relationship, 6 doubles the factor instead of squaring it, and 27 cubes it.',
          },
        ],
      },
    },
    {
      id: 'sw3-decibels',
      type: 'text' as const,
      content: `
## Why We Need a Decibel Scale

The human ear handles an enormous range of intensities. The faintest sound a healthy ear can detect is about $10^{-12}\\,\\text{W/m}^2$, called the **threshold of hearing**. Sound starts to become painful near $1\\,\\text{W/m}^2$. That is a range of a **trillion** ($10^{12}$) to one.

Listing intensities like $0.000\\,000\\,001\\,\\text{W/m}^2$ is clumsy, so loudness is usually reported as a **sound level** in **decibels** (dB). The decibel scale counts **factors of 10** in intensity, starting from the threshold of hearing at 0 dB.

## The Pattern You Need

| Change in sound level | Change in intensity |
|---|---|
| $+10\\,\\text{dB}$ | $\\times 10$ |
| $+20\\,\\text{dB}$ | $\\times 100$ |
| $+30\\,\\text{dB}$ | $\\times 1000$ |
| about $+3\\,\\text{dB}$ | $\\times 2$ |
| about $-6\\,\\text{dB}$ | $\\times \\tfrac{1}{4}$ (double the distance) |

Some typical sound levels: a whisper is about 30 dB, conversation about 60 dB, a busy street about 80 dB, and a loud concert about 110 dB. The concert is 50 dB above conversation, so its intensity is $10^5$, or 100,000 times, as great.

**Decibels do not add like ordinary numbers.** Two identical 70 dB machines running together double the intensity, which adds only about 3 dB: the pair measures about **73 dB**, not 140 dB. Ten identical machines multiply the intensity by 10, which adds exactly 10 dB.

This lesson uses the factor-of-10 pattern rather than the logarithm formula behind it; the pattern is enough to compare sound levels and intensities.
      `,
    },
    {
      id: 'sw3-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Decibels** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A leaf blower produces a sound level of 90 dB at a neighbor\'s window, and a conversation produces 60 dB. How many times more intense is the leaf blower\'s sound?',
            options: [
              '30 times as intense',
              '1.5 times as intense',
              '1000 times as intense',
              '300 times as intense',
            ],
            correctAnswer: 2,
            explanation: 'The difference is 30 dB, which is three steps of 10 dB, and each step multiplies the intensity by 10: $10^3 = 1000$. Thirty times treats decibels as a linear scale, 1.5 times divides 90 by 60, and 300 times multiplies 30 by 10 instead of using one factor of 10 for each 10 dB.',
          },
          {
            question: 'One violin plays at a sound level of 50 dB at a listener\'s seat. Ten identical violins then play the same note equally loudly. What sound level does the listener measure?',
            options: [
              '60 dB',
              '500 dB',
              '53 dB',
              '100 dB',
            ],
            correctAnswer: 0,
            explanation: 'Ten violins deliver 10 times the intensity, and a factor of 10 in intensity adds 10 dB, giving 60 dB. Multiplying the decibel value by 10 gives 500 dB, which is far beyond anything physical. About 53 dB is the level for two violins (double the intensity), and 100 dB adds the two decibel values as if they were ordinary numbers.',
          },
          {
            question: 'A small speaker sends sound equally in all directions. At $5\\,\\text{m}$ the sound level is 80 dB. What is the sound level at $10\\,\\text{m}$, to the nearest decibel?',
            options: [
              '40 dB',
              '74 dB',
              '70 dB',
              '77 dB',
            ],
            correctAnswer: 1,
            explanation: 'Doubling the distance cuts the intensity to one quarter. Halving the intensity lowers the level by about 3 dB, so quartering it lowers the level by about 6 dB: $80 - 6 = 74\\,\\text{dB}$. Halving the decibel value gives 40 dB, which treats the scale as linear. 70 dB is the result of a tenfold drop in intensity, and 77 dB is a halving of the intensity, not a quartering.',
          },
        ],
      },
    },
    {
      id: 'sw3-example',
      type: 'text' as const,
      content: `
## Worked Example: A Warning Siren

**Problem.** A warning siren sends sound equally in all directions. At $10\\,\\text{m}$ from the siren the sound level is 100 dB.

- **(a)** How many times more intense is the siren's sound at 10 m than a 70 dB vacuum cleaner?
- **(b)** Estimate the sound level at $20\\,\\text{m}$ from the siren.
- **(c)** A second, identical siren is switched on right beside the first. Estimate the sound level at $10\\,\\text{m}$.

Try each part before opening its solution.

<details>
<summary><b>Solution to (a)</b></summary>

The difference is $100 - 70 = 30\\,\\text{dB}$: three factors of 10, so the siren is $10^3 = 1000$ times as intense.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

Doubling the distance spreads the same power over 4 times the area, so the intensity drops to $\\tfrac{1}{4}$. Each halving of intensity is about $-3\\,\\text{dB}$, so a quarter is about $-6\\,\\text{dB}$: the level is about **94 dB**.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

Two identical sirens double the intensity, which adds about 3 dB: about **103 dB**. It is not 200 dB, because decibels count factors of 10 in intensity rather than adding directly.
</details>
      `,
    },
    {
      id: 'sw3-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Inverse Square and Decibels** ✏️

A small speaker sends sound equally in all directions. At $3.0\\,\\text{m}$ from it, the intensity is $0.040\\,\\text{W/m}^2$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Intensity at 6.0 m from the speaker (in W/m²)',
            correctAnswer: '0.01',
            explanation: 'Twice the distance gives one quarter of the intensity: $\\frac{0.040}{4} = 0.010\\,\\text{W/m}^2$.',
          },
          {
            label: 'Intensity at 1.5 m from the speaker (in W/m²)',
            correctAnswer: '0.16',
            explanation: 'Half the distance gives 4 times the intensity: $4 \\times 0.040 = 0.16\\,\\text{W/m}^2$.',
          },
          {
            label: 'Factor by which a 95 dB sound is more intense than a 75 dB sound',
            correctAnswer: '100',
            explanation: 'The difference is 20 dB, two factors of 10, so the 95 dB sound is $10^2 = 100$ times as intense.',
          },
        ],
        hint1: 'Intensity from a point source goes as $1/r^2$: compare the new distance with 3.0 m and square the ratio.',
        hint2: 'Every 10 dB is one factor of 10 in intensity.',
      },
    },
    {
      id: 'sw3-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Intensity is power per area, $I = P/A$; for a point source $I = P/(4\\pi r^2)$, an **inverse-square** law.
- Intensity grows as the **square of the amplitude**.
- The ear spans about $10^{-12}$ to $1\\,\\text{W/m}^2$, so loudness is reported in **decibels**.
- **Each +10 dB is ×10 intensity.** Doubling intensity adds about 3 dB; doubling the distance from a point source subtracts about 6 dB.
- Decibel values do not add directly: two equal sources give about +3 dB, not twice the decibels.

**Next:** what happens to the sound you hear when the source is moving.
      `,
    },
  ],
}
