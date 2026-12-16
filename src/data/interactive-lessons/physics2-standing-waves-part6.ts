import { resonanceTubeFigure } from './physics2-waves-figures'

export const physics2StandingWavesPart6Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw6-intro',
      type: 'text' as const,
      content: `
# 🔔 Standing Waves

**Part 6 of 7: Resonance**

Every string, air column, glass, or bridge has its own **natural frequencies**: the frequencies at which it vibrates on its own once disturbed. For a string or a pipe, these are exactly the harmonics you found in Parts 2 to 5.

## Driving at the Right Frequency

Now push on the object over and over at some **driving frequency**.

- If the driving frequency is **far from** every natural frequency, many pushes arrive at the wrong moment and work against the motion. The object barely responds.
- If the driving frequency **matches** a natural frequency, every push arrives at the right moment and adds energy. The amplitude grows, cycle after cycle, until energy lost to friction and sound balances the energy added each cycle.

That large response at a natural frequency is **resonance**.

## Examples

- **A playground swing:** small pushes timed to the swing's natural rhythm build a large motion. Pushes at a random rhythm do not.
- **A singer and a glass:** a sustained note at the glass's natural frequency can build its vibration until the glass cracks. A louder note at a different pitch does much less.
- **Strings and pipes:** an oscillator or a sound wave drives a string or air column, and a large standing wave appears only at the resonant frequencies. That is why, in the string lab, patterns appear only at certain hanging masses.
- **Structures:** engineers make sure that wind, traffic, or footsteps cannot steadily drive a bridge or building at one of its natural frequencies, and they add damping to limit any vibration that does build up.

**Key idea:** the size of the response depends on **matching the frequency**, not just on how hard each push is.
      `,
    },
    {
      id: 'stw6-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: When Does Resonance Happen?** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A string fixed at both ends has a fundamental frequency of $100\\,\\text{Hz}$. An oscillator drives it at $150\\,\\text{Hz}$ with a steady amplitude. What happens?',
            options: [
              'A large standing wave with one and a half loops forms',
              'The string vibrates only slightly, with no large pattern',
              'A large standing wave forms in the fundamental pattern',
              'The string vibrates strongly at its second harmonic',
            ],
            correctAnswer: 1,
            explanation: 'The natural frequencies are 100, 200, 300 Hz, and so on; $150\\,\\text{Hz}$ matches none of them, so the reflections do not reinforce the driving and the string barely responds. One and a half loops cannot fit, because both ends must be nodes. The string is forced to move at the driving frequency, $150\\,\\text{Hz}$, so it cannot settle into the 100 Hz or 200 Hz pattern.',
          },
          {
            question: 'A singer tries to shatter a glass whose natural frequency is $880\\,\\text{Hz}$. Which change most improves the chance of success?',
            options: [
              'Singing a much louder note at $660\\,\\text{Hz}$',
              'Singing a steady note at exactly $880\\,\\text{Hz}$',
              'Singing a short, sharp note at $1760\\,\\text{Hz}$',
              'Sweeping quickly from $200\\,\\text{Hz}$ to $2000\\,\\text{Hz}$',
            ],
            correctAnswer: 1,
            explanation: 'Resonance needs the driving frequency to match the natural frequency and to keep driving it, so energy builds cycle after cycle: a steady note at $880\\,\\text{Hz}$. A louder note at the wrong frequency mostly works against the motion. A short note does not last long enough to build up a large amplitude, and a quick sweep spends almost no time at $880\\,\\text{Hz}$.',
          },
        ],
      },
    },
    {
      id: 'stw6-tube',
      type: 'figure' as const,
      figure: { ...resonanceTubeFigure, caption: 'Figure 6. A resonance tube: the air column resonates at $L = \\lambda/4$, $3\\lambda/4$, $5\\lambda/4$, and so on.' },
      content: `
## The Resonance-Tube Lab

This classic lab measures the speed of sound. A tube stands in water, and a tuning fork of known frequency $f$ vibrates above the open top. The water surface acts as a **closed end**, so the air column is a pipe closed at one end. Raising or lowering the tube changes the length $L$ of the air column.

As $L$ is changed, the sound gets suddenly loud at certain lengths: the air column is resonating with the fork. Those lengths hold an odd number of quarter wavelengths:

$$L_1 = \\frac{\\lambda}{4}, \\quad L_2 = \\frac{3\\lambda}{4}, \\quad L_3 = \\frac{5\\lambda}{4}, \\ldots$$

**Successive resonant lengths differ by $\\lambda/2$.** So measuring two of them gives the wavelength, and the fork gives the frequency:

$$\\lambda = 2(L_2 - L_1) \\qquad v = f\\lambda = 2f(L_2 - L_1)$$

**Why use the difference?** The displacement antinode actually sits slightly **above** the open top of the tube, so the effective length of every air column is a little longer than the measured length. Using $L_2 - L_1$ makes that extra bit cancel. Using $L_1 = \\lambda/4$ alone would give a wavelength that is slightly too short.
      `,
    },
    {
      id: 'stw6-example',
      type: 'text' as const,
      content: `
## Worked Example: Measuring the Speed of Sound

**Problem.** A $512\\,\\text{Hz}$ tuning fork is held over a resonance tube. The first loud resonance occurs at an air-column length of $0.160\\,\\text{m}$, and the next at $0.495\\,\\text{m}$.

- **(a)** What is the wavelength of the sound?
- **(b)** What is the speed of sound in the room?
- **(c)** Theory predicts the first resonance at $\\lambda/4$. Compare that with the measured $0.160\\,\\text{m}$ and explain the difference.

Work all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

Successive resonances differ by half a wavelength:

$$\\lambda = 2(0.495 - 0.160) = 2(0.335) = 0.670\\,\\text{m}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

$$v = f\\lambda = (512\\,\\text{Hz})(0.670\\,\\text{m}) \\approx 343\\,\\text{m/s}$$
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$\\lambda/4 = 0.670/4 \\approx 0.168\\,\\text{m}$, about $0.008\\,\\text{m}$ longer than the measured $0.160\\,\\text{m}$. The antinode forms slightly above the open top of the tube, so the vibrating air column is a little longer than the part inside the tube. The same extra length is added to every resonance, which is why the difference $L_2 - L_1$ still gives the correct wavelength.
</details>
      `,
    },
    {
      id: 'stw6-check2',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Analyze the Lab Data** ✏️

A class repeats the resonance-tube lab with four tuning forks. For each fork they record $\\Delta L$, the difference between two successive resonant lengths.

| Fork frequency (Hz) | $\\Delta L$ (m) |
|---|---|
| 256 | 0.670 |
| 320 | 0.536 |
| 384 | 0.447 |
| 512 | 0.335 |
      `,
      exercise: {
        inputs: [
          {
            label: 'Wavelength of the 320 Hz fork\'s sound (in m, three significant figures)',
            correctAnswer: '1.072',
            explanation: '$\\lambda = 2\\Delta L = 2(0.536) = 1.072\\,\\text{m}$.',
          },
          {
            label: 'Speed of sound from the 320 Hz data (in m/s, three significant figures)',
            correctAnswer: '343',
            explanation: '$v = f\\lambda = (320)(1.072) \\approx 343\\,\\text{m/s}$. Every row of the table gives about the same value.',
          },
          {
            label: 'Predicted first resonant length for the 512 Hz fork, ignoring the end effect (in m)',
            correctAnswer: '0.1675',
            acceptableAnswers: ['0.17'],
            explanation: 'For $512\\,\\text{Hz}$, $\\lambda = 2(0.335) = 0.670\\,\\text{m}$, so $L_1 = \\lambda/4 = 0.1675\\,\\text{m}$ (about $0.168\\,\\text{m}$).',
          },
        ],
        hint1: 'Successive resonant lengths differ by half a wavelength.',
      },
    },
    {
      id: 'stw6-check3',
      type: 'multiple-choice' as const,
      content: `
**Check: Graphing and Error** 🎯

Use the lab described above.
      `,
      exercise: {
        questions: [
          {
            question: 'To find the speed of sound from all four rows at once, the class wants a straight-line graph. Which choice works, and what does its slope equal?',
            options: [
              'Plot $\\Delta L$ against $f$; the slope is $v/2$',
              'Plot $\\Delta L$ against $1/f$; the slope is $v/2$',
              'Plot $\\Delta L$ against $1/f$; the slope is $2v$',
              'Plot $\\Delta L$ against $f$; the slope is $2v$',
            ],
            correctAnswer: 1,
            explanation: 'Since $v = 2f\\Delta L$, we have $\\Delta L = \\frac{v}{2}\\cdot\\frac{1}{f}$: a straight line through the origin against $1/f$, with slope $v/2$. Plotting against $f$ itself gives a curve, because $\\Delta L$ falls as $f$ rises. A slope of $2v$ inverts the factor of 2.',
          },
          {
            question: 'Partway through the lab, the room warms up noticeably. For a given fork, how do the measured resonant lengths compare with the earlier ones?',
            options: [
              'They are longer, because the wavelength increased',
              'They are shorter, because the wavelength decreased',
              'They are unchanged, because the fork frequency is fixed',
              'They are unchanged, because the tube length is fixed',
            ],
            correctAnswer: 0,
            explanation: 'Warmer air carries sound faster. The fork fixes the frequency, so $\\lambda = v/f$ grows, and every resonant length (a multiple of $\\lambda/4$) grows with it. Shorter lengths would need slower sound. The fork does fix $f$, but not $v$, and the air-column length is what the student adjusts, so it is not fixed.',
          },
        ],
      },
    },
    {
      id: 'stw6-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- **Resonance:** driving an object at one of its natural frequencies builds a large amplitude, because each push adds energy in step with the motion.
- Strings and pipes respond strongly only at their harmonics.
- Resonance tube (closed at one end): $L = \\lambda/4, 3\\lambda/4, 5\\lambda/4, \\ldots$; successive lengths differ by $\\lambda/2$.
- $v = 2f(L_2 - L_1)$, and using the difference cancels the end effect.

**Next:** a full review of standing waves on strings and in pipes.
      `,
    },
  ],
}
