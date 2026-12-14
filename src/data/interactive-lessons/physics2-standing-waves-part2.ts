import { stringHarmonicsFigure } from './physics2-waves-figures'

export const physics2StandingWavesPart2Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw2-intro',
      type: 'text' as const,
      content: `
# 🎸 Standing Waves

**Part 2 of 7: Strings Fixed at Both Ends**

A guitar string is clamped at the bridge and at the nut. Those clamped points cannot move, so **both ends must be nodes**. That single requirement decides which standing waves the string can hold.

## Fitting Loops Between the Ends

Each loop of a standing wave stretches from one node to the next, a distance of $\\lambda/2$. With a node at each end, the string must hold a **whole number of loops**:

$$L = n\\,\\frac{\\lambda}{2} \\qquad n = 1, 2, 3, \\ldots$$

Solving for the wavelength gives the allowed wavelengths:

$$\\lambda_n = \\frac{2L}{n}$$

- $n = 1$: one loop, $\\lambda_1 = 2L$. The longest wavelength the string can hold is **twice** its length.
- $n = 2$: two loops, $\\lambda_2 = L$.
- $n = 3$: three loops, $\\lambda_3 = 2L/3$.

A wavelength between these values cannot fit: a half loop would leave an end that is not a node. Waves at other frequencies still travel along the string, but their reflections do not line up with them, so no steady large pattern builds up.

## From Wavelength to Frequency

The speed $v$ of waves on the string is set by the string itself (Part 3), not by $n$. So each allowed wavelength gives an allowed frequency through $f = v/\\lambda$:

$$f_n = \\frac{v}{\\lambda_n} = n\\,\\frac{v}{2L} = n f_1$$

These special frequencies are the string's **resonant frequencies** (or natural frequencies).
      `,
    },
    {
      id: 'stw2-harmonics',
      type: 'figure' as const,
      figure: stringHarmonicsFigure,
      content: `
## Harmonics

- The lowest resonant frequency, $f_1 = \\dfrac{v}{2L}$, is the **fundamental**, or **first harmonic**.
- $f_n = n f_1$ is the **$n$th harmonic**: the second harmonic is $2f_1$, the third is $3f_1$, and so on. A string fixed at both ends has **every** whole-number harmonic.
- Successive harmonics differ by exactly $f_1$: $f_{n+1} - f_n = f_1$. So if you know two **adjacent** resonant frequencies, their difference is the fundamental.

## Counting Nodes and Antinodes

Look at Figure 2. In the $n$th harmonic:

- there are $n$ **antinodes** (one per loop);
- there are $n + 1$ **nodes**, counting both fixed ends.

So a string showing 4 loops is in its 4th harmonic, with 5 nodes and 4 antinodes, and its frequency is $4f_1$.

When a real guitar string is plucked, it vibrates in many harmonics at once. The fundamental sets the pitch you name, and the blend of higher harmonics gives the instrument its tone.
      `,
    },
    {
      id: 'stw2-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Allowed Wavelengths and Harmonics** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A string $1.2\\,\\text{m}$ long is fixed at both ends. What is the wavelength of its third harmonic?',
            options: [
              '$0.40\\,\\text{m}$',
              '$0.80\\,\\text{m}$',
              '$1.2\\,\\text{m}$',
              '$3.6\\,\\text{m}$',
            ],
            correctAnswer: 1,
            explanation: '$\\lambda_3 = 2L/3 = 2(1.2)/3 = 0.80\\,\\text{m}$: three loops, each $0.40\\,\\text{m}$ long. $0.40\\,\\text{m}$ is the length of one loop, which is only half a wavelength. $1.2\\,\\text{m}$ is the wavelength of the second harmonic, and $3.6\\,\\text{m}$ multiplies the length by 3 instead of dividing.',
          },
          {
            question: 'A vibrating string fixed at both ends shows 4 loops. Counting the fixed ends as nodes, which statement describes it?',
            options: [
              'It is the 4th harmonic, with 5 nodes',
              'It is the 4th harmonic, with 4 nodes',
              'It is the 8th harmonic, with 5 nodes',
              'It is the 2nd harmonic, with 4 nodes',
            ],
            correctAnswer: 0,
            explanation: 'The harmonic number equals the number of loops, so this is the 4th harmonic, and it has $n + 1 = 5$ nodes including both fixed ends. Four nodes forgets one of the ends. Calling it the 8th or 2nd harmonic confuses loops with half or double wavelengths.',
          },
          {
            question: 'A string fixed at both ends has a fundamental frequency of $110\\,\\text{Hz}$. At which driving frequency will it NOT form a standing wave?',
            options: [
              '$220\\,\\text{Hz}$',
              '$330\\,\\text{Hz}$',
              '$385\\,\\text{Hz}$',
              '$440\\,\\text{Hz}$',
            ],
            correctAnswer: 2,
            explanation: 'The resonant frequencies are whole-number multiples of $110\\,\\text{Hz}$: 220, 330, and 440 Hz are the 2nd, 3rd, and 4th harmonics. $385\\,\\text{Hz}$ is $3.5f_1$, which would need three and a half loops, so the far end could not be a node.',
          },
        ],
      },
    },
    {
      id: 'stw2-example',
      type: 'text' as const,
      content: `
## Worked Example: A Guitar String

**Problem.** The vibrating part of a guitar string is $0.65\\,\\text{m}$ long, and waves travel along it at $260\\,\\text{m/s}$.

- **(a)** What is the fundamental frequency?
- **(b)** What are the wavelength and frequency of the third harmonic?
- **(c)** The string is driven at $1000\\,\\text{Hz}$. Which harmonic is this, and how many nodes and antinodes does the string show?

Work all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

$$f_1 = \\frac{v}{2L} = \\frac{260\\,\\text{m/s}}{2(0.65\\,\\text{m})} = \\frac{260}{1.3} = 200\\,\\text{Hz}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

$$\\lambda_3 = \\frac{2L}{3} = \\frac{1.3\\,\\text{m}}{3} \\approx 0.43\\,\\text{m} \\qquad f_3 = 3f_1 = 600\\,\\text{Hz}$$

Check: $f_3\\lambda_3 = (600)(0.433) \\approx 260\\,\\text{m/s}$, the wave speed. The speed is the same for every harmonic.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$1000/200 = 5$, so $1000\\,\\text{Hz}$ is the **5th harmonic**. It has 5 loops, so **5 antinodes** and $5 + 1 = $ **6 nodes** (including both ends).
</details>
      `,
    },
    {
      id: 'stw2-check2',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Two Adjacent Resonances** ✏️

A string $0.50\\,\\text{m}$ long, fixed at both ends, is driven by an oscillator whose frequency is slowly raised. Two **adjacent** standing-wave patterns appear at $360\\,\\text{Hz}$ and $480\\,\\text{Hz}$, with no pattern in between.
      `,
      exercise: {
        inputs: [
          {
            label: 'Fundamental frequency (in Hz)',
            correctAnswer: '120',
            explanation: 'Adjacent harmonics of a string differ by $f_1$, so $f_1 = 480 - 360 = 120\\,\\text{Hz}$.',
          },
          {
            label: 'Harmonic number of the 360 Hz pattern',
            correctAnswer: '3',
            explanation: '$360/120 = 3$, so it is the third harmonic (and $480\\,\\text{Hz}$ is the fourth).',
          },
          {
            label: 'Wave speed on the string (in m/s)',
            correctAnswer: '120',
            explanation: '$f_1 = v/(2L)$, so $v = 2Lf_1 = 2(0.50)(120) = 120\\,\\text{m/s}$.',
          },
        ],
        hint1: 'For a string fixed at both ends, every harmonic is present, so neighbors differ by one step of $f_1$.',
      },
    },
    {
      id: 'stw2-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Both ends of the string are **nodes**, so a whole number of half wavelengths must fit: $L = n\\lambda/2$.
- $\\lambda_n = \\dfrac{2L}{n}$ and $f_n = n\\dfrac{v}{2L} = nf_1$, for $n = 1, 2, 3, \\ldots$ (every harmonic).
- The $n$th harmonic has $n$ antinodes and $n + 1$ nodes.
- Adjacent resonant frequencies differ by $f_1$.

**Next:** what sets $v$ on a string, and how tension, length, and string thickness change the pitch.
      `,
    },
  ],
}
