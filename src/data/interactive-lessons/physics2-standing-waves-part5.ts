import { closedPipeFigure } from './physics2-waves-figures'

export const physics2StandingWavesPart5Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw5-intro',
      type: 'text' as const,
      content: `
# 🎺 Standing Waves

**Part 5 of 7: Pipes Closed at One End**

Blow across the top of an empty bottle and it hums. The bottle is a pipe **closed at one end** (the bottom) and open at the other. Clarinets and the pipes of some organs behave the same way. Closing one end changes which standing waves fit.

## Mismatched Ends

- The **closed end** is a displacement **node**: the air there is pinned against the wall.
- The **open end** is a displacement **antinode**: the air there moves the most.

The distance from a node to the nearest antinode is $\\lambda/4$. So the shortest pattern that fits is a **quarter wavelength**:

$$L = \\frac{\\lambda_1}{4} \\quad \\Rightarrow \\quad \\lambda_1 = 4L$$

To fit a longer pattern you must add a whole half wavelength (one more loop), which keeps a node at the closed end and an antinode at the open end. The next patterns are $L = 3\\lambda/4$, then $L = 5\\lambda/4$, and so on: always an **odd** number of quarter wavelengths.

$$\\lambda_n = \\frac{4L}{n} \\qquad f_n = n\\,\\frac{v}{4L} = nf_1 \\qquad n = 1, 3, 5, \\ldots$$

## Only Odd Harmonics

A pipe closed at one end has **only odd harmonics**: $f_1$, $3f_1$, $5f_1$, .... There is no second harmonic, because $L = 2\\lambda/4 = \\lambda/2$ would need the same kind of end at both ends.

**Naming carefully:** the resonance just above the fundamental is the **third harmonic**, $3f_1$. Some books call it the "second resonance" or "first overtone," but its harmonic number is 3. Adjacent resonances of a closed pipe differ by $2f_1$, not $f_1$.

In the $n$th harmonic of a closed pipe there are $(n+1)/2$ displacement nodes (counting the closed end) and $(n+1)/2$ antinodes (counting the open end).
      `,
    },
    {
      id: 'stw5-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Closed-Pipe Patterns** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A test tube $0.17\\,\\text{m}$ deep acts as a pipe closed at one end. The speed of sound is $340\\,\\text{m/s}$. What is its fundamental frequency?',
            options: [
              '$250\\,\\text{Hz}$',
              '$500\\,\\text{Hz}$',
              '$1000\\,\\text{Hz}$',
              '$1500\\,\\text{Hz}$',
            ],
            correctAnswer: 1,
            explanation: 'The fundamental fits a quarter wavelength, so $\\lambda_1 = 4L = 0.68\\,\\text{m}$ and $f_1 = 340/0.68 = 500\\,\\text{Hz}$. $1000\\,\\text{Hz}$ uses $\\lambda = 2L$, the open-pipe fundamental. $1500\\,\\text{Hz}$ is the third harmonic, and $250\\,\\text{Hz}$ uses $\\lambda = 8L$.',
          },
          {
            question: 'A pipe closed at one end has a fundamental frequency of $120\\,\\text{Hz}$. Which of these is NOT one of its resonant frequencies?',
            options: [
              '$240\\,\\text{Hz}$',
              '$360\\,\\text{Hz}$',
              '$600\\,\\text{Hz}$',
              '$840\\,\\text{Hz}$',
            ],
            correctAnswer: 0,
            explanation: 'A closed pipe has only odd harmonics. $360 = 3(120)$, $600 = 5(120)$, and $840 = 7(120)$ are odd multiples, so they resonate. $240 = 2(120)$ is an even multiple, which a closed pipe cannot hold.',
          },
          {
            question: 'Which pattern describes the third harmonic of a pipe closed at one end?',
            options: [
              'Three quarter wavelengths, with 2 nodes',
              'Three half wavelengths, with 3 nodes',
              'Three quarter wavelengths, with 3 nodes',
              'One and a half wavelengths, with 2 nodes',
            ],
            correctAnswer: 0,
            explanation: 'For $n = 3$, $L = 3\\lambda/4$: node at the closed end, antinode, node, antinode at the open end. That is $(3+1)/2 = 2$ nodes. Three half wavelengths (one and a half wavelengths) would put the same kind of end at both ends, as in a string or open pipe. Three nodes would need more length than three quarter wavelengths.',
          },
        ],
      },
    },
    {
      id: 'stw5-compare',
      type: 'figure' as const,
      figure: { ...closedPipeFigure, caption: 'Figure 5. Pipe closed at one end: node at the closed end, antinode at the open end, odd harmonics only.' },
      content: `
## Open vs. Closed: Same Length

| | Open at both ends | Closed at one end |
|---|---|---|
| Ends | Antinode, antinode | Node, antinode |
| Fundamental wavelength | $2L$ | $4L$ |
| Fundamental frequency | $\\dfrac{v}{2L}$ | $\\dfrac{v}{4L}$ |
| Harmonics present | All: $1, 2, 3, \\ldots$ | Odd only: $1, 3, 5, \\ldots$ |
| Gap between resonances | $f_1$ | $2f_1$ |

For pipes of the **same length**, the closed pipe's fundamental is **half** the open pipe's: closing one end of a pipe drops its lowest note by an octave.

## Warm Air Raises the Pitch

The wavelength of each resonance is set by the **length** of the pipe. The frequency is $f = v/\\lambda$, where $v$ is the speed of sound. Warmer air carries sound faster, so as a wind instrument warms up, $v$ rises with $\\lambda$ unchanged, and **every resonant frequency rises**. Players tune after warming up for this reason.
      `,
    },
    {
      id: 'stw5-example',
      type: 'text' as const,
      content: `
## Worked Example: Open or Closed?

**Problem.** A pipe of unknown type resonates at $450\\,\\text{Hz}$, $750\\,\\text{Hz}$, and $1050\\,\\text{Hz}$, with no resonances in between. The speed of sound is $340\\,\\text{m/s}$.

- **(a)** Is the pipe open at both ends or closed at one end? Justify your answer.
- **(b)** What is its fundamental frequency?
- **(c)** How long is the pipe?

Work all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

The resonances are $300\\,\\text{Hz}$ apart. If the pipe were open, the gap would equal $f_1$, so $f_1 = 300\\,\\text{Hz}$ and every resonance would be a whole multiple of 300. But $450\\,\\text{Hz}$ is $1.5 \\times 300$, so the pipe **cannot be open**.

For a closed pipe the gap is $2f_1$, giving $f_1 = 150\\,\\text{Hz}$. Then $450 = 3f_1$, $750 = 5f_1$, and $1050 = 7f_1$: consecutive **odd** harmonics. The pipe is **closed at one end**.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

$f_1 = \\tfrac{1}{2}(\\text{gap}) = \\tfrac{1}{2}(300) = 150\\,\\text{Hz}$.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$$L = \\frac{v}{4f_1} = \\frac{340}{4(150)} \\approx 0.57\\,\\text{m}$$
</details>
      `,
    },
    {
      id: 'stw5-check2',
      type: 'input-boxes' as const,
      content: `
**Your Turn: A Closed Pipe from Two Resonances** ✏️

A pipe closed at one end resonates at $210\\,\\text{Hz}$ and at $350\\,\\text{Hz}$, with no resonance in between. The speed of sound is $336\\,\\text{m/s}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Fundamental frequency (in Hz)',
            correctAnswer: '70',
            explanation: 'Adjacent resonances of a closed pipe differ by $2f_1$: $350 - 210 = 140\\,\\text{Hz}$, so $f_1 = 70\\,\\text{Hz}$.',
          },
          {
            label: 'Harmonic number of the 350 Hz resonance',
            correctAnswer: '5',
            explanation: '$350/70 = 5$, the fifth harmonic (and $210\\,\\text{Hz}$ is the third).',
          },
          {
            label: 'Length of the pipe (in m)',
            correctAnswer: '1.2',
            explanation: '$L = v/(4f_1) = 336/280 = 1.2\\,\\text{m}$.',
          },
        ],
        hint1: 'In a closed pipe, neighboring resonances skip the even harmonics, so the gap is $2f_1$.',
      },
    },
    {
      id: 'stw5-check3',
      type: 'multiple-choice' as const,
      content: `
**Check: Comparing Pipes** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A pipe open at both ends has a fundamental of $400\\,\\text{Hz}$. One end is then capped, with nothing else changed. What is the new fundamental?',
            options: [
              '$100\\,\\text{Hz}$',
              '$200\\,\\text{Hz}$',
              '$800\\,\\text{Hz}$',
              '$1200\\,\\text{Hz}$',
            ],
            correctAnswer: 1,
            explanation: 'Capping one end changes the fundamental wavelength from $2L$ to $4L$, which halves the frequency: $200\\,\\text{Hz}$. $800\\,\\text{Hz}$ doubles it instead, $1200\\,\\text{Hz}$ is three times the open fundamental, and $100\\,\\text{Hz}$ divides by 4.',
          },
          {
            question: 'An organ pipe closed at one end is tuned in a cold church. Later the air warms up. How do its fundamental wavelength and frequency change?',
            options: [
              'The wavelength grows and the frequency stays the same',
              'The wavelength stays the same and the frequency rises',
              'The wavelength stays the same and the frequency falls',
              'The wavelength shrinks and the frequency stays the same',
            ],
            correctAnswer: 1,
            explanation: 'The fundamental wavelength is $4L$, fixed by the pipe, and warm air carries sound faster, so $f = v/\\lambda$ rises. A growing or shrinking wavelength would need the pipe length to change. A falling frequency would need sound to slow down as the air warms, which is backward.',
          },
        ],
      },
    },
    {
      id: 'stw5-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Closed end: displacement node. Open end: displacement antinode. The fundamental fits $\\lambda/4$.
- Pipe closed at one end: $\\lambda_n = \\dfrac{4L}{n}$, $f_n = n\\dfrac{v}{4L}$, with **odd** $n$ only.
- The resonance above $f_1$ is the **third** harmonic. Adjacent resonances differ by $2f_1$.
- Same length: the closed pipe's fundamental is half the open pipe's.
- Warmer air means faster sound, so every pipe resonance rises in frequency.

**Next:** resonance, and the lab that uses it to measure the speed of sound.
      `,
    },
  ],
}
