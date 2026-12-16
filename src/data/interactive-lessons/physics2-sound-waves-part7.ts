export const physics2SoundWavesPart7Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw7-intro',
      type: 'text' as const,
      content: `
# 🔊 Sound Waves

**Part 7 of 7: Synthesis & AP Review**

## The Whole Lesson on One Page

| Idea | Key relationship | Watch out for |
|---|---|---|
| Sound is a longitudinal pressure wave | Compressions (high pressure), rarefactions (low pressure) | Needs a medium; pressure is greatest where displacement is zero |
| Speed is set by the medium | $v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$; faster in warmer air | Frequency and loudness do not change the speed |
| Wave equation | $v = f\\lambda$ | Crossing a boundary keeps $f$, changes $v$ and $\\lambda$ |
| Echoes | $d = vt/2$ | The sound goes there **and back** |
| Intensity | $I = P/A$; point source $I = P/(4\\pi r^2)$ | Inverse square; $I \\propto$ amplitude squared |
| Decibels | $+10\\,\\text{dB} = \\times 10$ intensity | Two equal sources add about 3 dB, not double the decibels |
| Doppler effect | Approaching: higher $f$; separating: lower $f$ | Speed of sound unchanged; constant velocity gives constant shift |
| Doppler for light | $\\Delta\\lambda/\\lambda \\approx v/c$ | Redshift means moving away |
| Beats | $f_{\\text{beat}} = \\lvert f_1 - f_2 \\rvert$ | A beat rate alone cannot tell which note is higher |

## How AP Questions Test Sound

- **Qualitative reasoning** is common: predict whether a frequency, wavelength, speed, or intensity increases, decreases, or stays the same, and **justify** it with a physical cause.
- In a justification, name what sets each quantity: the **source** sets the frequency, the **medium** sets the speed, and the wavelength follows from $\\lambda = v/f$.
- For the Doppler effect, describe the **spacing of the wavefronts** (for a moving source) or **how often crests are met** (for a moving listener), and say explicitly that the speed of sound in the air does not change.
      `,
    },
    {
      id: 'sw7-check1',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A medical ultrasound probe emits $2.0\\,\\text{MHz}$ waves into soft tissue, where sound travels at $1540\\,\\text{m/s}$. What is the wavelength in the tissue?',
            options: [
              '$0.77\\,\\text{mm}$',
              '$7.7\\,\\text{mm}$',
              '$0.17\\,\\text{mm}$',
              '$3.1\\,\\text{mm}$',
            ],
            correctAnswer: 0,
            explanation: '$\\lambda = \\frac{v}{f} = \\frac{1540}{2.0 \\times 10^6} = 7.7 \\times 10^{-4}\\,\\text{m} = 0.77\\,\\text{mm}$. The value 7.7 mm is off by a factor of 10 in the conversion, 0.17 mm uses the speed of sound in air (343 m/s) instead of in tissue, and 3.1 mm comes from $1540 \\times 2.0 \\times 10^{-6}$, multiplying by the 2.0 instead of dividing by it.',
          },
          {
            question: 'A steady sound measured at 60 dB is replaced by one measured at 80 dB at the same spot. The intensity has been multiplied by:',
            options: [
              '$100$',
              '$20$',
              '$1.33$',
              '$2$',
            ],
            correctAnswer: 0,
            explanation: 'A 20 dB increase is two steps of 10 dB, and each multiplies the intensity by 10: $10 \\times 10 = 100$. The factor 20 treats decibels as a linear scale, 1.33 divides 80 by 60, and 2 treats each 10 dB as a doubling.',
          },
          {
            question: 'A stationary speaker emits a steady tone. Which listener hears the lowest frequency?',
            options: [
              'A listener at rest, 50 m from the speaker',
              'A listener at rest, 5 m from the speaker',
              'A listener walking toward the speaker',
              'A listener driving away from the speaker',
            ],
            correctAnswer: 3,
            explanation: 'Moving away from the source, the driver meets crests less often than a stationary listener, so they hear the lowest frequency. Both listeners at rest hear the emitted frequency, because distance changes the loudness but not the pitch, and walking toward the speaker raises the frequency heard.',
          },
          {
            question: 'Sound passes from air into a steel beam. Which quantity is the same in the steel as in the air?',
            options: [
              'Wavelength',
              'Wave speed',
              'Frequency',
              'Intensity',
            ],
            correctAnswer: 2,
            explanation: 'The boundary is driven at the incoming frequency, so the frequency is unchanged. The speed is much greater in steel, so the wavelength, $\\lambda = v/f$, is much longer. The intensity generally changes too, because only part of the energy is transmitted at the boundary.',
          },
        ],
      },
    },
    {
      id: 'sw7-example',
      type: 'text' as const,
      content: `
## AP-Style Worked Problem

**Problem.** A speaker mounted on a cart emits a steady $680\\,\\text{Hz}$ tone. The speed of sound is $340\\,\\text{m/s}$. Listener 1 stands in front of the cart and Listener 2 stands behind it. A student rides on the cart.

- **(a)** With the cart at rest, what is the wavelength of the sound?
- **(b)** The cart rolls at constant speed toward Listener 1. Rank the frequencies heard by Listener 1, Listener 2, and the riding student, and justify your ranking in terms of the wavefronts.
- **(c)** The cart stops, and the speaker's power is increased by a factor of 4. How do the intensity at Listener 1 and the frequency heard change?
- **(d)** A second speaker at rest beside the first plays $684\\,\\text{Hz}$. Describe what Listener 1 hears.

Write full answers, including the justification in (b), before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

$$\\lambda = \\frac{v}{f} = \\frac{340\\,\\text{m/s}}{680\\,\\text{Hz}} = 0.50\\,\\text{m}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

$f_1 > f_{\\text{student}} > f_2$. Each crest spreads from the point where the cart was when the crest was emitted. Moving toward Listener 1, the cart emits each new crest closer to the previous one, so the crests reaching Listener 1 are closer together. The speed of sound in the air is unchanged, so crests arrive more often and Listener 1 hears a frequency above 680 Hz. Behind the cart the crests are spread out, so Listener 2 receives them less often and hears below 680 Hz. The student moves with the speaker, so there is no relative motion and they hear 680 Hz.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

At a fixed distance, $I \\propto P$, so the intensity becomes **4 times** as large (about 6 dB louder). The frequency is set by the speaker's vibration rate, which did not change, so the frequency **stays 680 Hz**.
</details>

<details>
<summary><b>Solution to (d)</b></summary>

The two tones superpose and drift in and out of step, producing **beats** at $684 - 680 = 4\\,\\text{Hz}$: a tone near 682 Hz whose loudness pulses 4 times per second.
</details>
      `,
    },
    {
      id: 'sw7-input',
      type: 'input-boxes' as const,
      content: `
**Final Practice** ✏️

Use $v = 340\\,\\text{m/s}$ for sound in air.
      `,
      exercise: {
        inputs: [
          {
            label: 'Thunder is heard 4.5 s after a lightning flash. Distance to the lightning (in m, three significant figures)',
            correctAnswer: '1530',
            explanation: 'Light arrives almost instantly, so the delay is the sound\'s travel time one way: $d = vt = (340)(4.5) = 1530\\,\\text{m}$. This is not an echo, so there is no factor of 2.',
          },
          {
            label: 'A small speaker radiates 0.50 W of sound equally in all directions. Intensity 2.0 m away (in W/m²)',
            correctAnswer: '0.00995',
            acceptableAnswers: ['0.0099', '0.010', '9.9e-3', '1.0e-2'],
            explanation: '$I = \\frac{P}{4\\pi r^2} = \\frac{0.50}{4\\pi (2.0)^2} = \\frac{0.50}{50.3} \\approx 9.9 \\times 10^{-3}\\,\\text{W/m}^2$.',
          },
          {
            label: 'Guitar strings at 327 Hz and 330 Hz are plucked together. Beats heard per second',
            correctAnswer: '3',
            explanation: '$f_{\\text{beat}} = |330 - 327| = 3\\,\\text{Hz}$.',
          },
        ],
        hint1: 'For thunder, the sound travels one way only.',
        hint2: 'A point source spreads its power over a sphere of area $4\\pi r^2$.',
      },
    },
    {
      id: 'sw7-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- **Source sets frequency, medium sets speed, wavelength follows:** $\\lambda = v/f$.
- **Loudness** follows intensity: inverse square with distance, amplitude squared, and $+10\\,\\text{dB}$ for each factor of 10.
- **Doppler:** approaching raises the frequency, separating lowers it; the speed of sound stays the same, and constant velocity gives a constant shift.
- **Beats** at $|f_1 - f_2|$ are the tool for tuning.

**Related lessons:** Wave Properties (the general wave toolkit), Standing Waves (harmonics in strings and pipes), and Interference and Diffraction (two-source patterns).
      `,
    },
  ],
}
