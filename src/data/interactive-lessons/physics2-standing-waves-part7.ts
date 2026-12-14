export const physics2StandingWavesPart7Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw7-intro',
      type: 'text' as const,
      content: `
# 🎼 Standing Waves

**Part 7 of 7: Synthesis & AP Review**

Every standing-wave problem comes down to one question: **what kind of end is at each end?** Draw the ends first, then fit loops.

## The Three Systems

| System | Ends | Allowed wavelengths | Resonant frequencies | Harmonics |
|---|---|---|---|---|
| String fixed at both ends | Node, node | $\\lambda_n = \\dfrac{2L}{n}$ | $f_n = n\\dfrac{v}{2L}$ | All $n$ |
| Pipe open at both ends | Antinode, antinode | $\\lambda_n = \\dfrac{2L}{n}$ | $f_n = n\\dfrac{v}{2L}$ | All $n$ |
| Pipe closed at one end | Node, antinode | $\\lambda_n = \\dfrac{4L}{n}$ | $f_n = n\\dfrac{v}{4L}$ | Odd $n$ only |

For a string, $v = \\sqrt{F_T/\\mu}$. For a pipe, $v$ is the speed of sound in the air inside it.

## A Problem-Solving Routine

1. **Mark the ends.** Fixed string end or closed pipe end: node. Open pipe end: antinode.
2. **Fit the pattern.** Node to node or antinode to antinode is $\\lambda/2$; node to antinode is $\\lambda/4$. Count the pieces to relate $L$ and $\\lambda$.
3. **Find the speed.** Use $v = \\sqrt{F_T/\\mu}$ for a string or the given speed of sound for a pipe.
4. **Get the frequency.** $f = v/\\lambda$.
5. **Check the harmonic list.** If two adjacent resonances are given, their gap is $f_1$ (string or open pipe) or $2f_1$ (closed pipe).

## Common Mistakes

- Calling one loop a full wavelength. One loop is $\\lambda/2$.
- Giving a closed pipe a second harmonic. Its resonances are $f_1, 3f_1, 5f_1, \\ldots$
- Thinking tension changes the wavelength on a string. For a given harmonic, $\\lambda$ is set by $L$; tension changes $v$ and $f$.
- Forgetting that a warmer room raises a pipe's resonant frequencies.
      `,
    },
    {
      id: 'stw7-check1',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review: Patterns and Harmonics** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A pipe closed at one end sounds its fifth harmonic. Counting the ends, how many displacement nodes and antinodes does the air column have?',
            options: [
              '3 nodes and 3 antinodes',
              '5 nodes and 5 antinodes',
              '6 nodes and 5 antinodes',
              '2 nodes and 3 antinodes',
            ],
            correctAnswer: 0,
            explanation: 'The fifth harmonic fits five quarter wavelengths: node at the closed end, then antinode, node, antinode, node, antinode at the open end. That is 3 nodes and 3 antinodes. Six nodes and five antinodes is a string in its fifth harmonic. Five of each, or two nodes with three antinodes, do not fit five quarter wavelengths between a node and an antinode.',
          },
          {
            question: 'A string vibrates in a 3-loop pattern while driven at a fixed frequency. The tension is then increased until a new clear pattern appears, with the frequency unchanged. How many loops can the new pattern have?',
            options: [
              'More than 3 loops',
              'Fewer than 3 loops',
              'Exactly 3 loops',
              'Any number of loops',
            ],
            correctAnswer: 1,
            explanation: 'More tension means faster waves, and at a fixed frequency a faster wave has a longer wavelength, $\\lambda = v/f$. Longer wavelengths mean fewer half wavelengths fit in the same length, so the pattern has fewer loops (2 or 1). More loops would need slower waves. Exactly 3 loops is impossible once $v$ changes, and the number cannot be arbitrary, because each pattern needs one exact speed.',
          },
          {
            question: 'Three systems each have length $0.50\\,\\text{m}$: a pipe open at both ends, a pipe closed at one end (both with sound speed $340\\,\\text{m/s}$), and a string with wave speed $170\\,\\text{m/s}$. Rank their fundamental frequencies from highest to lowest.',
            options: [
              'Open pipe > closed pipe > string',
              'Open pipe > closed pipe = string',
              'Closed pipe > open pipe = string',
              'String > open pipe > closed pipe',
            ],
            correctAnswer: 1,
            explanation: 'Open pipe: $340/(2 \\times 0.50) = 340\\,\\text{Hz}$. Closed pipe: $340/(4 \\times 0.50) = 170\\,\\text{Hz}$. String: $170/(2 \\times 0.50) = 170\\,\\text{Hz}$. So the open pipe is highest, and the closed pipe and the string tie. Placing the closed pipe above the open pipe gets the quarter-wavelength fit backward, and putting the string first ignores its slower wave speed.',
          },
        ],
      },
    },
    {
      id: 'stw7-example',
      type: 'text' as const,
      content: `
## AP-Style Worked Example: Evaluate a Claim

**Problem.** Pipe X is closed at one end and has length $L$. Pipe Y is open at both ends and has length $2L$. A student claims: "Pipes X and Y have the same fundamental frequency, so they resonate at exactly the same set of frequencies."

- **(a)** Show whether the two fundamentals are equal.
- **(b)** Evaluate the student's full claim. Support your answer with a specific frequency.
- **(c)** The air in both pipes warms by the same amount. Does the ratio of their fundamental frequencies change? Explain.

Write a short paragraph for each part before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

Pipe X fits a quarter wavelength: $f_X = \\dfrac{v}{4L}$. Pipe Y fits a half wavelength in length $2L$: $f_Y = \\dfrac{v}{2(2L)} = \\dfrac{v}{4L}$. The fundamentals **are equal**.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

The claim is **incorrect**. Call the shared fundamental $f_1$. Pipe Y, open at both ends, has every harmonic: $f_1, 2f_1, 3f_1, \\ldots$ Pipe X, closed at one end, has only odd harmonics: $f_1, 3f_1, 5f_1, \\ldots$ For example, $2f_1$ is a resonance of pipe Y but not of pipe X, because a closed pipe cannot hold a whole number of half wavelengths with a node at one end and an antinode at the other.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

**No.** Both fundamentals equal $v/(4L)$, so both rise by the same factor when the speed of sound increases, and their ratio stays 1. The wavelengths are fixed by the pipe lengths; only the shared speed of sound changes.
</details>
      `,
    },
    {
      id: 'stw7-check2',
      type: 'input-boxes' as const,
      content: `
**Mixed Review: Calculations** ✏️

Use $v_{\\text{sound}} = 340\\,\\text{m/s}$ for the pipes.
      `,
      exercise: {
        inputs: [
          {
            label: 'A string 0.80 m long, fixed at both ends, carries waves at 192 m/s. Frequency of its third harmonic (in Hz)',
            correctAnswer: '360',
            explanation: '$f_1 = v/(2L) = 192/1.6 = 120\\,\\text{Hz}$, so $f_3 = 3(120) = 360\\,\\text{Hz}$.',
          },
          {
            label: 'Length of a pipe closed at one end whose fundamental is 85 Hz (in m)',
            correctAnswer: '1',
            explanation: '$L = v/(4f_1) = 340/340 = 1.0\\,\\text{m}$.',
          },
          {
            label: 'Second-harmonic frequency of a pipe open at both ends, 0.85 m long (in Hz)',
            correctAnswer: '400',
            explanation: '$f_1 = v/(2L) = 340/1.7 = 200\\,\\text{Hz}$, so $f_2 = 400\\,\\text{Hz}$. (An open pipe does have a second harmonic.)',
          },
        ],
        hint1: 'Mark the ends first, then decide whether $\\lambda_1$ is $2L$ or $4L$.',
      },
    },
    {
      id: 'stw7-check3',
      type: 'multiple-choice' as const,
      content: `
**Mixed Review: Reasoning** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A guitar string and the air around it both carry waves at the string\'s fundamental frequency. Compared with the wave on the string, the sound wave in the air has:',
            options: [
              'The same frequency and the same wavelength',
              'A different frequency and the same wavelength',
              'The same frequency and a different wavelength',
              'A different frequency and a different wavelength',
            ],
            correctAnswer: 2,
            explanation: 'The vibrating string drives the air, so the sound has the same frequency. The wave speeds on the string and in air are different, so $\\lambda = v/f$ differs too. The frequency cannot change when one wave drives another, which rules out both choices with a different frequency, and equal wavelengths would require equal speeds.',
          },
          {
            question: 'Two adjacent resonances of a system are $300\\,\\text{Hz}$ and $500\\,\\text{Hz}$. Which system could produce them?',
            options: [
              'A string fixed at both ends, with $f_1 = 200\\,\\text{Hz}$',
              'A pipe open at both ends, with $f_1 = 200\\,\\text{Hz}$',
              'A pipe closed at one end, with $f_1 = 100\\,\\text{Hz}$',
              'A pipe open at both ends, with $f_1 = 100\\,\\text{Hz}$',
            ],
            correctAnswer: 2,
            explanation: 'A gap of $200\\,\\text{Hz}$ means $f_1 = 200\\,\\text{Hz}$ for a string or open pipe, but $300\\,\\text{Hz}$ is not a whole multiple of 200, so neither works. For a closed pipe the gap is $2f_1$, giving $f_1 = 100\\,\\text{Hz}$, and $300 = 3f_1$, $500 = 5f_1$ are consecutive odd harmonics. An open pipe with $f_1 = 100\\,\\text{Hz}$ would also resonate at $400\\,\\text{Hz}$, between the two.',
          },
        ],
      },
    },
    {
      id: 'stw7-summary',
      type: 'text' as const,
      content: `
## Key Takeaways for the Whole Lesson

- Standing waves come from two identical waves traveling in opposite directions; nodes are $\\lambda/2$ apart.
- **Mark the ends**: fixed string end and closed pipe end are nodes; open pipe ends are antinodes.
- Matching ends (string, open pipe): $\\lambda_n = 2L/n$, all harmonics. Mismatched ends (closed pipe): $\\lambda_n = 4L/n$, odd harmonics only.
- A string's pitch rises with tension and falls with length and mass per length: $f_1 = \\frac{1}{2L}\\sqrt{F_T/\\mu}$.
- **Resonance** is a large response when the driving frequency matches a natural frequency; in a resonance tube, successive resonant lengths differ by $\\lambda/2$.
      `,
    },
  ],
}
