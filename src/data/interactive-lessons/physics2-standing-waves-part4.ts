import { openPipeFigure } from './physics2-waves-figures'

export const physics2StandingWavesPart4Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw4-intro',
      type: 'text' as const,
      content: `
# 🎺 Standing Waves

**Part 4 of 7: Pipes Open at Both Ends**

A flute has no strings, yet it plays clear notes. The vibrating object is the **column of air** inside the tube. Sound waves travel along the tube, reflect at its ends, and overlap with themselves to form a standing sound wave, just as waves on a string do.

## Describing a Standing Sound Wave

Sound is longitudinal, so the air moves back and forth **along** the tube. We describe the standing wave by how far the air molecules move, the **displacement**. Diagrams of pipes, like Figure 4, draw the displacement amplitude as a curve inside the pipe. The curve is just a picture of "how much the air moves here"; the air itself moves along the pipe, not across it.

## What Happens at the Ends

- At an **open end**, the air connects to the open room and is free to move. The air there swings back and forth the most: an open end is a **displacement antinode**.
- At a **closed end** (Part 5), the air is pressed against a wall and cannot move: a closed end is a **displacement node**.

You may also see standing sound waves described by **pressure**. Pressure and displacement swap roles: where air molecules swing the most, the pressure barely changes, and where they are pinned, the pressure changes the most. So an open end is a **pressure node** (it stays near room pressure) and a closed end is a **pressure antinode**. Unless a problem says "pressure," assume diagrams show displacement.

| End | Displacement | Pressure |
|---|---|---|
| Open | Antinode | Node |
| Closed | Node | Antinode |
      `,
    },
    {
      id: 'stw4-harmonics',
      type: 'figure' as const,
      figure: { ...openPipeFigure, caption: 'Figure 4. Pipe open at both ends: displacement antinodes at both ends, every harmonic present.' },
      content: `
## Fitting Standing Waves in an Open Pipe

A pipe open at both ends has a displacement **antinode at each end**. The distance from one antinode to the next is $\\lambda/2$, so, exactly as for a string, a whole number of half wavelengths must fit in the length $L$:

$$\\lambda_n = \\frac{2L}{n} \\qquad f_n = n\\,\\frac{v}{2L} = nf_1 \\qquad n = 1, 2, 3, \\ldots$$

Here $v$ is the **speed of sound** in the air inside the pipe.

- The fundamental has antinodes at both ends and **one node in the middle**.
- **Every** harmonic is present, just as on a string.
- The $n$th harmonic has $n$ displacement nodes inside the pipe and $n + 1$ antinodes, counting the two ends. (A string has the reverse: $n + 1$ nodes and $n$ antinodes.)

The formulas match a string's because both systems have the **same kind of end at both ends**: two nodes for a string, two antinodes for an open pipe. Either way, the pattern holds whole half wavelengths.
      `,
    },
    {
      id: 'stw4-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Open Pipes** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'In a standing sound wave inside a pipe open at both ends, what is the air at each open end doing?',
            options: [
              'Moving back and forth the most',
              'Staying still at all times',
              'Rising and falling in pressure the most',
              'Flowing steadily out of the pipe',
            ],
            correctAnswer: 0,
            explanation: 'An open end is a displacement antinode: the air there is free to move, so it oscillates with the largest displacement. Staying still describes a closed end. The pressure at an open end stays near room pressure (a pressure node), so it varies the least, not the most. The air oscillates in place; it does not flow steadily out.',
          },
          {
            question: 'A pipe open at both ends is $0.50\\,\\text{m}$ long. The speed of sound is $340\\,\\text{m/s}$. What is its fundamental frequency?',
            options: [
              '$170\\,\\text{Hz}$',
              '$340\\,\\text{Hz}$',
              '$680\\,\\text{Hz}$',
              '$1360\\,\\text{Hz}$',
            ],
            correctAnswer: 1,
            explanation: '$f_1 = v/(2L) = 340/1.0 = 340\\,\\text{Hz}$, since $\\lambda_1 = 2L = 1.0\\,\\text{m}$. $170\\,\\text{Hz}$ uses $\\lambda = 4L$, which belongs to a pipe closed at one end. $680\\,\\text{Hz}$ uses $\\lambda = L$ (the second harmonic), and $1360\\,\\text{Hz}$ uses $\\lambda = L/2$.',
          },
          {
            question: 'How many displacement nodes are inside a pipe open at both ends when it sounds its second harmonic?',
            options: [
              'One',
              'Two',
              'Three',
              'Four',
            ],
            correctAnswer: 1,
            explanation: 'The second harmonic fits one full wavelength in the pipe: antinode, node, antinode, node, antinode. That is 2 nodes and 3 antinodes. One node is the fundamental. Three nodes would be the third harmonic, and four nodes would be the fourth.',
          },
        ],
      },
    },
    {
      id: 'stw4-example',
      type: 'text' as const,
      content: `
## Worked Example: A Simple Flute

**Problem.** Model a flute as a pipe open at both ends, $0.343\\,\\text{m}$ long. The speed of sound is $343\\,\\text{m/s}$.

- **(a)** What is the fundamental frequency?
- **(b)** What are the wavelength and frequency of the third harmonic?
- **(c)** Opening finger holes shortens the effective length of the air column. What effective length gives a fundamental of $686\\,\\text{Hz}$?

Work all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

$$f_1 = \\frac{v}{2L} = \\frac{343\\,\\text{m/s}}{2(0.343\\,\\text{m})} = 500\\,\\text{Hz}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

$$\\lambda_3 = \\frac{2L}{3} = \\frac{0.686\\,\\text{m}}{3} \\approx 0.229\\,\\text{m} \\qquad f_3 = 3f_1 = 1500\\,\\text{Hz}$$
</details>

<details>
<summary><b>Solution to (c)</b></summary>

Solve $f_1 = v/(2L)$ for $L$:

$$L = \\frac{v}{2f_1} = \\frac{343}{2(686)} = 0.25\\,\\text{m}$$

A shorter column gives a higher note, just like a shorter string.
</details>
      `,
    },
    {
      id: 'stw4-check2',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Identify the Pipe's Harmonics** ✏️

A pipe open at both ends resonates at $840\\,\\text{Hz}$ and at $1120\\,\\text{Hz}$, with no resonance in between. The speed of sound is $336\\,\\text{m/s}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Fundamental frequency (in Hz)',
            correctAnswer: '280',
            explanation: 'An open pipe has every harmonic, so adjacent resonances differ by $f_1$: $1120 - 840 = 280\\,\\text{Hz}$.',
          },
          {
            label: 'Harmonic number of the 840 Hz resonance',
            correctAnswer: '3',
            explanation: '$840/280 = 3$: the third harmonic.',
          },
          {
            label: 'Length of the pipe (in m)',
            correctAnswer: '0.6',
            explanation: '$L = v/(2f_1) = 336/560 = 0.60\\,\\text{m}$.',
          },
        ],
        hint1: 'Open pipes, like strings, have every whole-number harmonic.',
      },
    },
    {
      id: 'stw4-check3',
      type: 'multiple-choice' as const,
      content: `
**Check: Strings and Open Pipes Compared** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A string fixed at both ends and a pipe open at both ends have the same length and both sound their fundamental. Which statement is correct?',
            options: [
              'Both hold half a wavelength, but their frequencies can differ',
              'Both hold half a wavelength, so their frequencies must match',
              'The pipe holds a quarter wavelength, so it sounds lower',
              'The pipe holds a full wavelength, so it sounds higher',
            ],
            correctAnswer: 0,
            explanation: 'Both fundamentals hold half a wavelength, so the wavelengths are equal at $2L$. The frequency is $v/(2L)$, and $v$ is the wave speed on the string in one case and the speed of sound in the other, so the frequencies match only if those speeds happen to match. A quarter wavelength describes a pipe closed at one end, and a full wavelength is the second harmonic.',
          },
        ],
      },
    },
    {
      id: 'stw4-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- In a pipe, the standing wave is in the **air column**, and diagrams usually show air displacement.
- **Open end:** displacement antinode (pressure node). **Closed end:** displacement node (pressure antinode).
- Pipe open at both ends: $\\lambda_n = \\dfrac{2L}{n}$, $f_n = n\\dfrac{v}{2L}$, every harmonic present, with $v$ the speed of sound.
- Same formulas as a string, because both systems have matching ends.

**Next:** close off one end, and half of the harmonics disappear.
      `,
    },
  ],
}
