import { inverseSquareFigure } from './physics2-waves-figures'

export const physics2WavePropertiesPart5Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp5-intro',
      type: 'text' as const,
      content: `
# ⚡ Energy, Amplitude, and Intensity

**Part 5 of 7: How Much Energy a Wave Carries, and How It Spreads**

A gentle ripple and a storm wave can have the same wavelength and speed. What makes the storm wave dangerous is its **amplitude**, and with it, its **energy**.

## Energy Depends on Amplitude Squared

Each piece of the medium oscillates like a mass on a spring. For a spring, the energy of oscillation is $\\frac{1}{2}kA^2$: it depends on the **square** of the amplitude. The same is true of a wave. For a given medium and frequency:

$$E \\propto A^2$$

- Double the amplitude: **4 times** the energy.
- Triple the amplitude: **9 times** the energy.
- Halve the amplitude: **one-fourth** of the energy.

The rate at which a wave carries energy, its **power** $P$ (in watts), follows the same rule: $P \\propto A^2$.

## Intensity: Power per Area

When a wave spreads out (sound from a speaker, light from a bulb), what matters to a listener or a detector is how much power arrives on each square meter. That is the **intensity**:

$$I = \\frac{P}{A}$$

Here $A$ means the **area** the power passes through (be careful: the same letter is used for amplitude). Intensity is measured in **watts per square meter** ($\\text{W/m}^2$).

Intensity is also proportional to the amplitude squared, $I \\propto A_{\\text{amp}}^2$, so a wave with twice the amplitude at a point delivers four times the intensity there.
      `,
    },
    {
      id: 'wp5-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Amplitude and Energy** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The amplitude of a wave on a rope is cut in half while the frequency stays the same. By what factor does the energy it carries change?',
            options: ['$\\frac{1}{8}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$', '$2$'],
            correctAnswer: 1,
            explanation: 'Energy is proportional to amplitude squared: $(\\frac{1}{2})^2 = \\frac{1}{4}$. A factor of $\\frac{1}{2}$ treats energy as proportional to amplitude, $\\frac{1}{8}$ cubes the ratio, and 2 has the change going the wrong way.',
          },
          {
            question: 'A speaker delivers 2.0 W of sound power evenly through a window with an area of 0.50 square meters. What is the intensity at the window?',
            options: ['$1.0\\,\\text{W/m}^2$', '$2.5\\,\\text{W/m}^2$', '$4.0\\,\\text{W/m}^2$', '$0.25\\,\\text{W/m}^2$'],
            correctAnswer: 2,
            explanation: '$I = P/A = 2.0\\,\\text{W} \\div 0.50\\,\\text{m}^2 = 4.0\\,\\text{W/m}^2$. Multiplying instead of dividing gives 1.0, dividing area by power gives 0.25, and adding the numbers gives 2.5.',
          },
          {
            question: 'To make a wave carry 9 times as much power at the same frequency in the same medium, the amplitude must be multiplied by:',
            options: ['$3$', '$9$', '$81$', '$\\sqrt{3}$'],
            correctAnswer: 0,
            explanation: 'Power is proportional to amplitude squared, so the amplitude must grow by $\\sqrt{9} = 3$. Multiplying the amplitude by 9 would give 81 times the power, by 81 would give 6561 times, and by $\\sqrt{3}$ would give only 3 times.',
          },
        ],
      },
    },
    {
      id: 'wp5-spread',
      type: 'figure' as const,
      figure: inverseSquareFigure,
      content: `
## Spreading Out: The Inverse-Square Law

A small source that sends power out **equally in all directions** (a point source) spreads that power over a sphere. A sphere of radius $r$ has area $4\\pi r^2$, so at distance $r$:

$$I = \\frac{P}{4\\pi r^2}$$

The total power crossing every sphere is the same (no energy is lost, it is just spread thinner), so the intensity falls off as $1/r^2$:

| Distance | Area of sphere | Intensity |
|---|---|---|
| $r$ | $4\\pi r^2$ | $I$ |
| $2r$ | 4 times as large | $I/4$ |
| $3r$ | 9 times as large | $I/9$ |
| $r/2$ | one-fourth as large | $4I$ |

**Ratio form.** For two distances from the same source,

$$\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^2$$

Because $I \\propto A_{\\text{amp}}^2$ and $I \\propto 1/r^2$, the **amplitude** of a spreading wave falls off as $1/r$: twice as far away, half the amplitude.

This law assumes the wave spreads freely in three dimensions. Sound in a narrow hallway, or light in a laser beam, does not spread this way.
      `,
    },
    {
      id: 'wp5-example',
      type: 'text' as const,
      content: `
## Worked Example: A Small Speaker

**Problem.** A small speaker sends out 0.20 W of sound power equally in all directions.

- **(a)** Find the intensity 2.0 m from the speaker.
- **(b)** Find the intensity 6.0 m from the speaker.
- **(c)** How far from the speaker is the intensity one-fourth of the value in (a)?

Solve all three yourself, then compare.

<details>
<summary><b>Solution to (a)</b></summary>

$I = \\frac{P}{4\\pi r^2} = \\frac{0.20\\,\\text{W}}{4\\pi (2.0\\,\\text{m})^2} = \\frac{0.20}{50.3}\\,\\text{W/m}^2 = 4.0 \\times 10^{-3}\\,\\text{W/m}^2$.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

6.0 m is 3 times as far, so the intensity is $\\frac{1}{3^2} = \\frac{1}{9}$ as large: $\\frac{4.0 \\times 10^{-3}}{9} = 4.4 \\times 10^{-4}\\,\\text{W/m}^2$. No need to recompute $4\\pi r^2$.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

One-fourth the intensity needs $\\left(\\frac{r_1}{r_2}\\right)^2 = \\frac{1}{4}$, so $r_2 = 2r_1 = 4.0\\,\\text{m}$.
</details>
      `,
    },
    {
      id: 'wp5-input1',
      type: 'input-boxes' as const,
      content: `
**Check: Inverse-Square Practice** ✏️

A point source has an intensity of $0.36\\,\\text{W/m}^2$ at a distance of $1.0\\,\\text{m}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Intensity at 3.0 m from the source (in W/m²)',
            correctAnswer: '0.04',
            explanation: 'Three times as far gives $\\frac{1}{9}$ the intensity: $\\frac{0.36}{9} = 0.040\\,\\text{W/m}^2$.',
          },
          {
            label: 'Intensity at 0.50 m from the source (in W/m², three significant figures)',
            correctAnswer: '1.44',
            explanation: 'Half the distance gives $2^2 = 4$ times the intensity: $4(0.36) = 1.44\\,\\text{W/m}^2$.',
          },
          {
            label: 'By what factor is the wave amplitude at 3.0 m smaller than at 1.0 m? (Enter the factor, such as 2 for "half")',
            correctAnswer: '3',
            explanation: 'The intensity is $\\frac{1}{9}$ as large and $I \\propto A^2$, so the amplitude is $\\sqrt{1/9} = \\frac{1}{3}$ as large: smaller by a factor of 3.',
          },
        ],
        hint1: 'Use $\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^2$.',
        hint2: 'Amplitude goes as the square root of intensity.',
      },
    },
    {
      id: 'wp5-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- For a given medium and frequency, wave energy and power go as **amplitude squared**.
- **Intensity** is power per area, $I = P/A$, in $\\text{W/m}^2$.
- A point source spreads its power over spheres: $I = \\dfrac{P}{4\\pi r^2}$, so $I \\propto 1/r^2$ and amplitude $\\propto 1/r$.
- In ratio form, $\\dfrac{I_2}{I_1} = \\left(\\dfrac{r_1}{r_2}\\right)^2$.

**Next:** what happens when a wave reaches the end of its medium, and when two pulses meet.
      `,
    },
  ],
}
