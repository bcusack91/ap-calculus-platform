import { stringApparatusFigure } from './physics2-waves-figures'

export const physics2WavePropertiesPart4Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp4-intro',
      type: 'text' as const,
      content: `
# ⚙️ What Sets the Speed of a Wave?

**Part 4 of 7: The Medium Sets $v$, the Source Sets $f$**

Shake a rope faster and the crests get closer together, but they do **not** travel any faster. This surprises many students, and AP questions test it often.

## The Medium Sets the Speed

A mechanical wave travels by each piece of the medium pulling on its neighbors. How fast the disturbance is handed along depends on two properties of the medium:

- **A restoring property** (how strongly a displaced piece is pulled back): for a string, the **tension**. Stronger restoring forces make faster waves.
- **An inertia property** (how hard it is to get each piece moving): for a string, the **mass per unit length** $\\mu$. More inertia makes slower waves.

For a wave on a stretched string or rope:

$$v = \\sqrt{\\frac{F_T}{\\mu}} \\qquad \\mu = \\frac{m}{L}$$

where $F_T$ is the tension (in newtons) and $\\mu$ is the string's mass divided by its length (in kg/m).

## The Source Sets the Frequency

Whatever shakes the medium (a hand, an oscillator, a speaker) decides how many oscillations happen each second. The medium simply follows.

## The Wavelength Adjusts

Since $v$ is fixed by the medium and $f$ by the source, the wavelength is whatever fits:

$$\\lambda = \\frac{v}{f}$$

So for one rope at one tension, shaking **faster** gives a **shorter** wavelength at the **same** speed. Changing the amplitude does not change the speed either (for the small amplitudes AP problems assume).
      `,
    },
    {
      id: 'wp4-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Cause and Effect** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'The tension in a string is made four times as large, and nothing else changes. What happens to the speed of waves on the string?',
            options: [
              'It becomes four times as large',
              'It becomes twice as large',
              'It becomes half as large',
              'It stays the same',
            ],
            correctAnswer: 1,
            explanation: 'Speed depends on the square root of tension: $v \\propto \\sqrt{F_T}$, so $\\sqrt{4} = 2$ and the speed doubles. Four times as large forgets the square root, half as large inverts the relationship (that is what quadrupling $\\mu$ would do), and the speed must change because the medium changed.',
          },
          {
            question: 'A student shakes the end of a rope at a higher frequency while the tension stays the same. Which describes the new wave?',
            options: [
              'Same speed and a shorter wavelength',
              'Higher speed and the same wavelength',
              'Higher speed and a shorter wavelength',
              'Lower speed and a longer wavelength',
            ],
            correctAnswer: 0,
            explanation: 'The rope and its tension set the speed, so $v$ is unchanged. With $v$ fixed, $\\lambda = v/f$ gets shorter as $f$ rises. A higher speed would require more tension or a lighter rope, and a lower speed would require the reverse.',
          },
          {
            question: 'Two ropes have the same tension. Rope X has four times the mass per unit length of rope Y. How does the wave speed on X compare with that on Y?',
            options: [
              'One-fourth as large',
              'One-half as large',
              'Twice as large',
              'Four times as large',
            ],
            correctAnswer: 1,
            explanation: '$v = \\sqrt{F_T/\\mu}$, so with equal tension $v \\propto 1/\\sqrt{\\mu}$. Four times the $\\mu$ gives $1/\\sqrt{4} = 1/2$ the speed. One-fourth forgets the square root, and the larger values have the dependence upside down: a heavier rope has more inertia and carries waves more slowly.',
          },
        ],
      },
    },
    {
      id: 'wp4-example',
      type: 'figure' as const,
      figure: stringApparatusFigure,
      content: `
## Worked Example: A String Driven by an Oscillator

**Problem.** In the setup of Figure 6, the string between the oscillator and the pulley is 2.0 m long and has a mass of 0.020 kg. The hanging block has a mass of 0.90 kg. The oscillator vibrates at 60 Hz. Use $g = 10\\,\\text{m/s}^2$.

- **(a)** Find the mass per unit length of the string.
- **(b)** Find the speed of waves on the string.
- **(c)** Find the wavelength of the waves.

Try each part on paper first, then check your work.

<details>
<summary><b>Solution to (a)</b></summary>

$\\mu = \\frac{m}{L} = \\frac{0.020\\,\\text{kg}}{2.0\\,\\text{m}} = 0.010\\,\\text{kg/m}$.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

The block hangs at rest, so the tension equals its weight: $F_T = mg = (0.90\\,\\text{kg})(10\\,\\text{m/s}^2) = 9.0\\,\\text{N}$.

$v = \\sqrt{\\frac{F_T}{\\mu}} = \\sqrt{\\frac{9.0\\,\\text{N}}{0.010\\,\\text{kg/m}}} = \\sqrt{900\\,\\text{m}^2/\\text{s}^2} = 30\\,\\text{m/s}$.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$\\lambda = \\frac{v}{f} = \\frac{30\\,\\text{m/s}}{60\\,\\text{Hz}} = 0.50\\,\\text{m}$.
</details>
      `,
    },
    {
      id: 'wp4-input1',
      type: 'input-boxes' as const,
      content: `
**Check: Your Turn with a String** ✏️

A string with mass per unit length $0.040\\,\\text{kg/m}$ is held at a tension of $16\\,\\text{N}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Wave speed on the string (in m/s)',
            correctAnswer: '20',
            explanation: '$v = \\sqrt{\\frac{16\\,\\text{N}}{0.040\\,\\text{kg/m}}} = \\sqrt{400\\,\\text{m}^2/\\text{s}^2} = 20\\,\\text{m/s}$.',
          },
          {
            label: 'Wavelength when the string is driven at 50 Hz (in m)',
            correctAnswer: '0.4',
            explanation: '$\\lambda = \\frac{v}{f} = \\frac{20\\,\\text{m/s}}{50\\,\\text{Hz}} = 0.40\\,\\text{m}$.',
          },
          {
            label: 'Wave speed if the tension is raised to 64 N (in m/s)',
            correctAnswer: '40',
            explanation: 'Tension is 4 times as large, so the speed is $\\sqrt{4} = 2$ times as large: $40\\,\\text{m/s}$. Directly: $\\sqrt{64/0.040} = \\sqrt{1600} = 40\\,\\text{m/s}$.',
          },
        ],
        hint1: 'Use $v = \\sqrt{F_T / \\mu}$.',
        hint2: 'Then $\\lambda = v / f$. For the last box, compare tensions as a ratio.',
      },
    },
    {
      id: 'wp4-other',
      type: 'text' as const,
      content: `
## The Same Idea in Other Media

The string formula is specific to strings, but the reasoning is general: **restoring property up, speed up; inertia up, speed down.**

- **Sound** travels faster in most solids and liquids than in air, because they resist compression far more strongly. You will meet this in the Sound Waves lesson.
- **Water waves** in shallow water slow down as the water gets shallower, which is why waves bunch up and steepen near a beach.

## Changing Media

When a wave passes from one medium into another (a thin string tied to a thick one, or sound passing from air into water), the **frequency does not change**. The junction between the two media is shaken at the incoming frequency, and it shakes the second medium at that same rate. The **speed** changes to suit the new medium, so the **wavelength** changes too, in proportion to the speed:

$$\\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2}{v_1}$$

Part 6 looks at what happens at the junction itself.
      `,
    },
    {
      id: 'wp4-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Crossing a Boundary** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A 5.0 Hz wave travels at 20 m/s on a thin string, then passes onto a thick string where it travels at 10 m/s. What is its wavelength on the thick string?',
            options: ['$0.50\\,\\text{m}$', '$2.0\\,\\text{m}$', '$4.0\\,\\text{m}$', '$8.0\\,\\text{m}$'],
            correctAnswer: 1,
            explanation: 'The frequency stays 5.0 Hz in the new string, so $\\lambda = v/f = 10/5.0 = 2.0\\,\\text{m}$. 4.0 m is the wavelength on the thin string, 8.0 m doubles it instead of halving it, and 0.50 m divides the frequency by the speed.',
          },
          {
            question: 'A wave passes from one medium into a second medium in which it travels faster. Which quantity stays the same?',
            options: ['The frequency', 'The wavelength', 'The wave speed', 'The amplitude'],
            correctAnswer: 0,
            explanation: 'The boundary oscillates at the incoming frequency and drives the second medium at that same rate, so frequency is unchanged. The speed changes by assumption, the wavelength changes in proportion to it, and the amplitude generally changes because part of the energy reflects at the boundary.',
          },
        ],
      },
    },
    {
      id: 'wp4-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- **The medium sets $v$.** For a string, $v = \\sqrt{F_T / \\mu}$: more tension, faster; more mass per length, slower.
- **The source sets $f$.** The wavelength adjusts: $\\lambda = v / f$.
- Changing the frequency or the amplitude does not change the speed.
- Crossing into a new medium keeps $f$; $v$ and $\\lambda$ change together.

**Next:** the energy a wave carries, and how it spreads out.
      `,
    },
  ],
}
