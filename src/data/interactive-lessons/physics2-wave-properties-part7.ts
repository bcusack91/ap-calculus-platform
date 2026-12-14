export const physics2WavePropertiesPart7Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp7-review',
      type: 'text' as const,
      content: `
# 🎓 Synthesis & AP Review

**Part 7 of 7: Putting Wave Properties Together**

## The Whole Topic on One Page

| Idea | Relationship | What sets it |
|---|---|---|
| Period and frequency | $T = \\dfrac{1}{f}$ | the source |
| Wave speed | $v = f\\lambda = \\dfrac{\\lambda}{T}$ | the medium |
| Speed on a string | $v = \\sqrt{\\dfrac{F_T}{\\mu}}$ | tension and mass per length |
| Energy and power | $E \\propto A^2$, $P \\propto A^2$ | the amplitude |
| Intensity | $I = \\dfrac{P}{\\text{area}}$ | power and spreading |
| Point source | $I = \\dfrac{P}{4\\pi r^2}$ | distance |
| Superposition | $y = y_1 + y_2$ | signs matter |

## Reasoning Habits That Earn AP Points

1. **Say what is fixed.** Before using $v = f\\lambda$, decide which quantity cannot change. On one rope at one tension, $v$ is fixed. Across a boundary, $f$ is fixed.
2. **Use ratios.** "Four times the tension" means $\\sqrt{4} = 2$ times the speed; "three times as far" means $\\frac{1}{9}$ the intensity. Ratios are faster and safer than plugging in numbers.
3. **Read the axis.** A snapshot ($y$ vs. $x$) gives $\\lambda$; a history ($y$ vs. $t$) gives $T$.
4. **Name the physics in words.** A full-credit justification names the principle ("the source sets the frequency", "energy is proportional to amplitude squared") and connects it to the specific change in the question.
      `,
    },
    {
      id: 'wp7-example',
      type: 'text' as const,
      content: `
## Worked Example: An AP-Style Experiment

**Problem.** A student drives one end of a string with an oscillator at 40 Hz. The other end passes over a pulley to a hanging block, as in Figure 6 of Part 4. The student measures the wavelength of the waves on the string as 0.60 m.

- **(a)** Calculate the wave speed.
- **(b)** The student doubles the oscillator frequency and changes nothing else. Predict the new wavelength, and justify your prediction in a sentence.
- **(c)** Instead, the student returns to 40 Hz and replaces the block with one of four times the mass. Predict the new wavelength, and justify it.

Write full answers, including the sentences, before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

$v = f\\lambda = (40\\,\\text{Hz})(0.60\\,\\text{m}) = 24\\,\\text{m/s}$.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

**0.30 m.** The wave speed is set by the string's tension and mass per length, neither of which changed, so $v$ stays $24\\,\\text{m/s}$. With $v$ fixed, $\\lambda = v/f$, so doubling $f$ halves $\\lambda$: $\\frac{24}{80} = 0.30\\,\\text{m}$.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

**1.2 m.** Four times the hanging mass gives four times the tension. Since $v = \\sqrt{F_T/\\mu}$, the speed becomes $\\sqrt{4} = 2$ times as large, $48\\,\\text{m/s}$. The oscillator still sets $f = 40\\,\\text{Hz}$, so $\\lambda = \\frac{48}{40} = 1.2\\,\\text{m}$, twice the original.
</details>
      `,
    },
    {
      id: 'wp7-check1',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A wave on a string has a speed of 18 m/s. The string is replaced by one with the same tension but one-ninth the mass per unit length. What is the new wave speed?',
            options: ['$2.0\\,\\text{m/s}$', '$6.0\\,\\text{m/s}$', '$54\\,\\text{m/s}$', '$162\\,\\text{m/s}$'],
            correctAnswer: 2,
            explanation: '$v \\propto 1/\\sqrt{\\mu}$, so one-ninth the $\\mu$ gives $\\sqrt{9} = 3$ times the speed: $54\\,\\text{m/s}$. 162 m/s forgets the square root, and 6.0 m/s and 2.0 m/s have the speed falling for a lighter string, which is backward.',
          },
          {
            question: 'Sound from a small speaker has an intensity $I$ at 4.0 m. A listener moves to 2.0 m from the speaker. What intensity do they now receive?',
            options: ['$I/4$', '$I/2$', '$2I$', '$4I$'],
            correctAnswer: 3,
            explanation: 'Half the distance gives $\\left(\\frac{4.0}{2.0}\\right)^2 = 4$ times the intensity. $2I$ treats intensity as inversely proportional to distance rather than distance squared, and the smaller values have the intensity dropping as the listener moves closer.',
          },
          {
            question: 'Which statement about a transverse wave on a rope is correct?',
            options: [
              'Each piece of rope moves along with the wave',
              'Each piece of rope moves fastest at a crest',
              'Each piece of rope moves fastest at equilibrium',
              'Each piece of rope moves at the wave speed',
            ],
            correctAnswer: 2,
            explanation: 'Each piece oscillates like a mass on a spring: fastest passing through equilibrium and momentarily at rest at a crest or trough. Pieces move perpendicular to the wave, not along with it, and their speed changes throughout each cycle, so it is not the constant wave speed.',
          },
          {
            question: 'An upward pulse reaches a junction where a thin rope is tied to a much thicker rope. The pulse is traveling on the thin rope. Which pulses leave the junction?',
            options: [
              'An inverted reflected pulse and an upright transmitted pulse',
              'An upright reflected pulse and an upright transmitted pulse',
              'An upright reflected pulse and an inverted transmitted pulse',
              'An inverted reflected pulse and no transmitted pulse at all',
            ],
            correctAnswer: 0,
            explanation: 'Thin into thick is fast into slow, so the thick rope behaves like a partly fixed end and the reflection is inverted; the transmitted pulse is always upright. An upright reflection happens going from thick into thin, a transmitted pulse is never inverted, and some energy always passes into a second rope that can move.',
          },
        ],
      },
    },
    {
      id: 'wp7-input1',
      type: 'input-boxes' as const,
      content: `
**Final Practice** ✏️

A rope wave is shaken at 2.5 Hz with an amplitude of 8.0 cm. Its crests are 1.2 m apart.
      `,
      exercise: {
        inputs: [
          {
            label: 'Wave speed (in m/s)',
            correctAnswer: '3',
            explanation: '$v = f\\lambda = (2.5\\,\\text{Hz})(1.2\\,\\text{m}) = 3.0\\,\\text{m/s}$.',
          },
          {
            label: 'Time for one piece of rope to go from a crest down to a trough (in s)',
            correctAnswer: '0.2',
            explanation: '$T = \\frac{1}{2.5} = 0.40\\,\\text{s}$, and crest to trough is half an oscillation: $0.20\\,\\text{s}$.',
          },
          {
            label: 'Vertical distance traveled by one piece of rope in one full period (in cm)',
            correctAnswer: '32',
            explanation: 'In one period the piece goes from equilibrium up to $+A$, down to $-A$, and back to equilibrium: a total path of $4A = 4(8.0) = 32\\,\\text{cm}$. Its displacement after one period is zero, but the distance traveled is not.',
          },
          {
            label: 'Factor by which the power carried increases if the amplitude becomes 16 cm (same frequency)',
            correctAnswer: '4',
            explanation: 'Power is proportional to amplitude squared: $\\left(\\frac{16}{8.0}\\right)^2 = 4$.',
          },
        ],
        hint1: 'One period is one full oscillation: up, down, and back.',
        hint2: 'Power goes as amplitude squared.',
      },
    },
    {
      id: 'wp7-summary',
      type: 'text' as const,
      content: `
## You Have Finished Wave Properties

You can now:

- classify waves as **transverse** or **longitudinal** and explain why sound needs a medium;
- use $T = 1/f$ and $v = f\\lambda$, and read $\\lambda$, $T$, and $A$ from the right kind of graph;
- explain that the **medium sets the speed** ($v = \\sqrt{F_T/\\mu}$ on a string) and the **source sets the frequency**;
- relate energy to **amplitude squared** and intensity to **inverse distance squared**;
- predict reflections at fixed and free ends, and add overlapping pulses by **superposition**.

**Where next:** the Sound Waves lesson applies all of this to longitudinal waves in air, and the Standing Waves lesson builds standing patterns from reflections.
      `,
    },
  ],
}
