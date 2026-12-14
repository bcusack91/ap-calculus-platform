import { standingWaveFormationFigure } from './physics2-waves-figures'

export const physics2StandingWavesPart1Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw1-intro',
      type: 'text' as const,
      content: `
# 🎸 Standing Waves

**Part 1 of 7: How Standing Waves Form**

Pluck a guitar string and look closely: the string becomes a blur that is widest in the middle, yet the two ends never move. Nothing seems to travel along the string. The pattern just stands there, vibrating in place. That is a **standing wave**.

## Two Waves, Opposite Directions

A standing wave is not a new kind of wave. It is what you get when **two identical waves** (same frequency, same wavelength, same amplitude) travel through the same medium in **opposite directions**.

Usually the second wave is the **reflection** of the first. A wave runs down a string, reflects from the fixed end, and comes back through the oncoming wave. The two overlap everywhere on the string.

## Superposition Does the Work

Recall the principle of superposition: where waves overlap, the displacement of the medium is the **sum** of the displacements the waves would cause on their own.

- At some points the two waves **always cancel**: whenever one wave pulls the string up, the other pulls it down by the same amount. Those points never move.
- Halfway between them, the two waves **always reinforce**: they push the string the same way at the same time, so the string swings with twice the amplitude of either wave.

Because both waves move at the same speed in opposite directions, these special points stay **fixed in place**. The crests do not march along the string; the whole pattern just grows, shrinks, flips, and repeats.
      `,
    },
    {
      id: 'stw1-nodes',
      type: 'figure' as const,
      figure: standingWaveFormationFigure,
      content: `
## Nodes and Antinodes

Figure 1 draws one standing wave at several instants on top of each other.

- A **node** (N) is a point that **never moves**: its displacement is always zero.
- An **antinode** (A) is a point that oscillates with the **largest amplitude**.

Every point between the nodes oscillates at the **same frequency** as the two traveling waves, but with an amplitude that depends on where the point is: zero at a node, largest at an antinode.

## The Spacing Rules

The positions of nodes and antinodes are set by the wavelength $\\lambda$ of the traveling waves:

$$\\text{node to next node} = \\frac{\\lambda}{2} \\qquad \\text{node to next antinode} = \\frac{\\lambda}{4}$$

Antinode to next antinode is also $\\lambda/2$. One "loop" of the pattern (from one node to the next) is half a wavelength.

**Watch out:** a full wavelength is **two loops**, not one. Measuring node to node and calling it $\\lambda$ is the most common mistake in this topic.
      `,
    },
    {
      id: 'stw1-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Nodes, Antinodes, and Spacing** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'On a string carrying a standing wave, what is true at a node?',
            options: [
              'The string never moves there',
              'The string moves the most there',
              'The string moves only half the time',
              'The crests pass through it fastest',
            ],
            correctAnswer: 0,
            explanation: 'At a node the two traveling waves always cancel, so the displacement stays zero at every instant. The point of largest motion is an antinode, not a node. No point moves only part of the time; every point except the nodes oscillates continuously. In a standing wave the crests do not travel along the string at all.',
          },
          {
            question: 'Adjacent nodes of a standing wave on a rope are $0.45\\,\\text{m}$ apart. What is the wavelength of the traveling waves that form it?',
            options: [
              '$0.23\\,\\text{m}$',
              '$0.45\\,\\text{m}$',
              '$0.90\\,\\text{m}$',
              '$1.80\\,\\text{m}$',
            ],
            correctAnswer: 2,
            explanation: 'Node to next node is half a wavelength, so $\\lambda = 2(0.45) = 0.90\\,\\text{m}$. Taking $0.45\\,\\text{m}$ treats one loop as a full wavelength. $0.23\\,\\text{m}$ halves instead of doubling, and $1.80\\,\\text{m}$ treats the node spacing as a quarter wavelength, which is the node-to-antinode spacing.',
          },
          {
            question: 'The traveling waves that form a standing wave have wavelength $40\\,\\text{cm}$. How far is a node from the nearest antinode?',
            options: [
              '$10\\,\\text{cm}$',
              '$20\\,\\text{cm}$',
              '$40\\,\\text{cm}$',
              '$80\\,\\text{cm}$',
            ],
            correctAnswer: 0,
            explanation: 'Node to nearest antinode is a quarter wavelength: $40/4 = 10\\,\\text{cm}$. $20\\,\\text{cm}$ is half a wavelength, the node-to-node spacing. $40\\,\\text{cm}$ is a full wavelength (two loops), and $80\\,\\text{cm}$ doubles the wavelength.',
          },
        ],
      },
    },
    {
      id: 'stw1-compare',
      type: 'text' as const,
      content: `
## Standing Waves vs. Traveling Waves

| | Traveling wave | Standing wave |
|---|---|---|
| Does the pattern move? | Yes, crests travel at speed $v$ | No, nodes and antinodes stay put |
| Amplitude of each point | The same everywhere | Zero at nodes, largest at antinodes |
| Timing of neighboring points | Each point lags the one before it | Points within one loop move together |

Two more features are worth knowing:

- **Loops alternate.** All points inside one loop move up together and down together. Points in the neighboring loop move the **opposite** way at the same time. When one loop is a hump, its neighbors are dips.
- **The string goes flat twice per cycle.** Twice in every period, every point passes through equilibrium at the same instant and the string is momentarily straight. The energy has not vanished: at that instant the string is moving fastest, so the energy is all kinetic. At the extremes the string is momentarily at rest and fully stretched, so the energy is stored in the stretch.

Because energy sloshes back and forth within each loop instead of flowing steadily along the string, a standing wave does not carry energy from one end to the other the way a single traveling wave does.

In Parts 2 to 5 you will see that a string or an air column of fixed length can hold a standing wave only at **particular frequencies**. That one idea explains how every string and wind instrument picks its notes.
      `,
    },
    {
      id: 'stw1-example',
      type: 'text' as const,
      content: `
## Worked Example: Reading a Standing Wave

**Problem.** An oscillator drives a string at $50\\,\\text{Hz}$, producing a standing wave. The distance from the 1st node to the 4th node (counting along the string) is $0.90\\,\\text{m}$.

- **(a)** What is the wavelength of the traveling waves?
- **(b)** What is the speed of the traveling waves on the string?
- **(c)** How much time passes between two successive instants when the string is perfectly straight?

Work all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

From the 1st node to the 4th node there are **three** node-to-node gaps (1 to 2, 2 to 3, 3 to 4), not four. Each gap is $\\lambda/2$:

$$3\\left(\\frac{\\lambda}{2}\\right) = 0.90\\,\\text{m} \\quad \\Rightarrow \\quad \\lambda = 0.60\\,\\text{m}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

The traveling waves have the oscillator's frequency, so

$$v = f\\lambda = (50\\,\\text{Hz})(0.60\\,\\text{m}) = 30\\,\\text{m/s}$$
</details>

<details>
<summary><b>Solution to (c)</b></summary>

The period is $T = 1/f = 1/50 = 0.020\\,\\text{s}$. The string is straight twice per period (once on the way up, once on the way down), so the time between straight instants is

$$\\frac{T}{2} = 0.010\\,\\text{s}$$
</details>
      `,
    },
    {
      id: 'stw1-check2',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Spacing to Speed** ✏️

A standing wave on a stretched cord has adjacent **antinodes** $12\\,\\text{cm}$ apart. The cord is driven at $200\\,\\text{Hz}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Wavelength of the traveling waves (in cm)',
            correctAnswer: '24',
            explanation: 'Antinode to next antinode is half a wavelength, so $\\lambda = 2(12) = 24\\,\\text{cm}$.',
          },
          {
            label: 'Speed of the traveling waves (in m/s)',
            correctAnswer: '48',
            explanation: '$v = f\\lambda = (200\\,\\text{Hz})(0.24\\,\\text{m}) = 48\\,\\text{m/s}$. Convert centimeters to meters first.',
          },
          {
            label: 'Distance from an antinode to the nearest node (in cm)',
            correctAnswer: '6',
            explanation: 'Node to antinode is a quarter wavelength: $24/4 = 6\\,\\text{cm}$, which is also half the antinode spacing.',
          },
        ],
        hint1: 'Antinode to antinode is the same spacing as node to node.',
      },
    },
    {
      id: 'stw1-check3',
      type: 'multiple-choice' as const,
      content: `
**Check: How a Standing Wave Moves** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'At one instant, the middle of one loop of a standing wave on a string is at its highest point. What is the middle of the neighboring loop doing at that instant?',
            options: [
              'It is also at its highest point',
              'It is at its lowest point',
              'It is passing through equilibrium',
              'It is at rest at zero displacement',
            ],
            correctAnswer: 1,
            explanation: 'Neighboring loops always move in opposite directions, so when one loop is a hump at its peak, the next is a dip at its lowest point. Moving together with it would be true only for points inside the same loop. Points in loops never sit at rest at zero displacement (only nodes do), and the loop middles pass through equilibrium at the same instant, a quarter period later.',
          },
          {
            question: 'At the instant a standing wave on a string is perfectly straight, where is the energy of the wave?',
            options: [
              'It has all been carried off the string',
              'It is stored in the stretch of the string',
              'It is in the motion of the moving string',
              'It is concentrated at the two fixed ends',
            ],
            correctAnswer: 2,
            explanation: 'When the string is straight, every point is passing through equilibrium at its top speed, so the energy is kinetic, in the motion of the string. Energy is stored in the stretch at the extremes, when the string is momentarily at rest. The energy has not left the string, and the fixed ends do not move, so they hold no energy of motion.',
          },
        ],
      },
    },
    {
      id: 'stw1-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- A **standing wave** forms when two identical waves travel in opposite directions through the same medium, usually a wave and its reflection.
- **Nodes** never move; **antinodes** oscillate with the largest amplitude.
- Node to node (and antinode to antinode) $= \\lambda/2$. Node to nearest antinode $= \\lambda/4$.
- Points in one loop move together; neighboring loops move oppositely. The pattern does not travel.

**Next:** why a string fixed at both ends can only hold standing waves at certain frequencies, its **harmonics**.
      `,
    },
  ],
}
