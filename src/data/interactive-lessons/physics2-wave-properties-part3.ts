import { positionGraphFigure, timeGraphFigure, particleMotionFigure } from './physics2-waves-figures'

export const physics2WavePropertiesPart3Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp3-intro',
      type: 'text' as const,
      content: `
# 📈 Reading Wave Graphs

**Part 3 of 7: Snapshots, Histories, and Particle Motion**

AP questions often give a wave as a graph. Two kinds of graph look almost identical, both sine curves, but they answer different questions. **Always read the horizontal axis first.**

## Graph 1: Displacement vs. Position (a Snapshot)

Freeze the wave at one instant and plot the displacement $y$ of every point along the medium against its position $x$. This is a **photograph** of the wave.

- The distance from one crest to the next along the $x$ axis is the **wavelength** $\\lambda$.
- The height of a crest above the axis is the **amplitude** $A$.
- A snapshot tells you **nothing** about time, so it cannot give the period by itself.

## Graph 2: Displacement vs. Time (a History)

Pick **one** point in the medium and plot its displacement $y$ against time $t$. This is a **movie of a single spot**.

- The time from one peak to the next along the $t$ axis is the **period** $T$.
- The height of a peak is again the **amplitude** $A$.
- A history of one point tells you **nothing** about the spacing of crests, so it cannot give the wavelength by itself.

**Combine them:** the snapshot gives $\\lambda$, the history gives $T$, and together they give the speed, $v = \\lambda / T$.

The two figures below show the **same** wave both ways. Read each one carefully, then answer the questions.
      `,
    },
    {
      id: 'wp3-input1',
      type: 'input-boxes' as const,
      figure: [positionGraphFigure, timeGraphFigure],
      content: `
**Check: Read Both Graphs** ✏️

Figure 3 is a snapshot of a wave on a rope. Figure 4 is the history of one point on the same rope.
      `,
      exercise: {
        inputs: [
          {
            label: 'Amplitude of the wave (in cm)',
            correctAnswer: '3',
            explanation: 'Both graphs peak at 3 cm above the equilibrium line, so $A = 3\\,\\text{cm}$.',
          },
          {
            label: 'Wavelength (in m), read from the snapshot',
            correctAnswer: '4',
            explanation: 'On the displacement versus position graph, crests sit at $x = 1\\,\\text{m}$ and $x = 5\\,\\text{m}$, so $\\lambda = 4\\,\\text{m}$.',
          },
          {
            label: 'Period (in s), read from the history',
            correctAnswer: '0.2',
            explanation: 'On the displacement versus time graph, peaks occur at $t = 0.05\\,\\text{s}$ and $t = 0.25\\,\\text{s}$, so $T = 0.2\\,\\text{s}$.',
          },
          {
            label: 'Wave speed (in m/s)',
            correctAnswer: '20',
            explanation: '$v = \\frac{\\lambda}{T} = \\frac{4\\,\\text{m}}{0.2\\,\\text{s}} = 20\\,\\text{m/s}$. Equivalently $f = 5\\,\\text{Hz}$ and $v = f\\lambda = 20\\,\\text{m/s}$.',
          },
        ],
        hint1: 'Read the horizontal axis first: position gives wavelength, time gives period.',
        hint2: 'Speed is wavelength divided by period.',
      },
    },
    {
      id: 'wp3-particle',
      type: 'text' as const,
      content: `
## How Does One Piece of the Medium Move?

In a transverse wave, each piece of rope moves only up and down. The wave shape slides sideways, and the rope moves vertically to keep up with it.

**The "shift the wave" method.** To find which way a point is moving right now:

1. Redraw the wave shifted a tiny distance in its direction of travel.
2. See whether the shifted curve is above or below the point's current position.
3. The point is moving toward the shifted curve.

An equivalent shortcut: a point is about to take on the displacement of the point just **upstream** of it (on the side the wave is coming from).

**Speed of a piece of rope.** Each point oscillates like a mass on a spring:

- At a **crest or trough** (maximum displacement), the point is **momentarily at rest**, about to turn around.
- At **equilibrium** (zero displacement), the point moves **fastest**.

Do not confuse this oscillation speed of the medium with the **wave speed** $v$. The wave speed is how fast the pattern travels and is set by the medium; the medium's own speed changes continuously during each cycle.
      `,
    },
    {
      id: 'wp3-check2',
      type: 'multiple-choice' as const,
      figure: particleMotionFigure,
      content: `
**Check: Motion of the Medium** 🎯

Use Figure 5. The wave is moving to the right.
      `,
      exercise: {
        questions: [
          {
            question: 'At the instant shown, how is point P moving?',
            options: [
              'It is momentarily at rest',
              'It moves up at top speed',
              'It moves down at top speed',
              'It moves right with the wave',
            ],
            correctAnswer: 0,
            explanation: 'P is at a crest, its maximum displacement, so it is momentarily at rest as it turns around. Points move fastest at equilibrium, not at a crest, and no point on a transverse wave moves sideways with the wave.',
          },
          {
            question: 'At the instant shown, which way is point Q moving?',
            options: ['Straight up', 'Straight down', 'To the right', 'To the left'],
            correctAnswer: 0,
            explanation: 'Shift the wave slightly to the right: the crest that is just to the left of Q moves toward Q, so Q is about to rise. Equivalently, the point just upstream of Q (to its left) is higher than Q. Points on a transverse wave move only up and down, never left or right.',
          },
          {
            question: 'At the instant shown, which way is point R moving?',
            options: ['Straight up', 'Straight down', 'To the right', 'To the left'],
            correctAnswer: 1,
            explanation: 'The trough just to the left of R is moving toward it, so R is about to drop. The point just upstream of R is lower than R. As with every point on this rope, R moves only vertically.',
          },
        ],
      },
    },
    {
      id: 'wp3-example',
      type: 'text' as const,
      content: `
## Worked Example: Which Graph Is Which?

**Problem.** A student is given a sine-shaped graph with a peak-to-peak horizontal spacing of 0.50 and a peak height of 2.0 cm. The student writes "$\\lambda = 0.50\\,\\text{m}$."

- **(a)** What must the horizontal axis show for the student's statement to be correct?
- **(b)** If instead the horizontal axis is time in seconds, what can be found from the graph, and what is its value?
- **(c)** In the situation of (b), the wave speed is 6.0 m/s. Find the wavelength.

Work out each part before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

The horizontal axis must be **position in meters**, so the graph is a snapshot. Only then is peak-to-peak spacing a wavelength.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

A displacement versus time graph gives the **period**: $T = 0.50\\,\\text{s}$ (and $A = 2.0\\,\\text{cm}$). The frequency is $f = \\frac{1}{0.50\\,\\text{s}} = 2.0\\,\\text{Hz}$. It gives no wavelength.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$\\lambda = vT = (6.0\\,\\text{m/s})(0.50\\,\\text{s}) = 3.0\\,\\text{m}$. Reading "0.50" straight off a time axis and calling it a wavelength would have been wrong by a factor of 6.
</details>
      `,
    },
    {
      id: 'wp3-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- **Check the horizontal axis.** $y$ vs. $x$ (snapshot) gives $\\lambda$ and $A$. $y$ vs. $t$ (one point's history) gives $T$ and $A$.
- Combine a snapshot and a history to get $v = \\lambda / T$.
- To find how a point moves, shift the wave slightly in its travel direction, or look at the point just upstream.
- Points at crests and troughs are momentarily at rest; points at equilibrium move fastest. That oscillation speed is **not** the wave speed.

**Next:** what decides how fast a wave travels.
      `,
    },
  ],
}
