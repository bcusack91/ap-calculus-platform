export const physics2KineticTheoryPart3Data = {
  topicSlug: 'kinetic-theory',
  sections: [
    {
      id: 'kt3-intro',
      type: 'text' as const,
      content: `
# RMS Speed

**Part 3 of 7: A Typical Molecular Speed**

Gas particles move in every direction, so their average **velocity** is zero: for every particle moving left, another moves right. To describe how fast the particles typically move, kinetic theory uses the **root-mean-square speed**, $v_{\\text{rms}}$.

## Root-Mean-Square, Step by Step

The name gives the recipe, read right to left:

1. **Square** each particle's speed.
2. Take the **mean** (average) of the squares.
3. Take the square **root** of that mean.

**Example:** four particles have speeds $2$, $4$, $4$, and $6\\,\\text{m/s}$.

- Average speed: $(2 + 4 + 4 + 6)/4 = 4.0\\,\\text{m/s}$.
- Squares: $4, 16, 16, 36$. Mean of squares: $72/4 = 18$.
- $v_{\\text{rms}} = \\sqrt{18} \\approx 4.24\\,\\text{m/s}$.

The rms speed is a little larger than the average speed, because squaring gives the fast particles extra weight.

## Why Use the RMS Speed?

Kinetic energy depends on $v^2$. The average kinetic energy of identical particles is $\\tfrac{1}{2}m$ times the **mean of $v^2$**, which is exactly $\\tfrac{1}{2}m v_{\\text{rms}}^2$:

$$K_{\\text{avg}} = \\frac{1}{2}m v_{\\text{rms}}^2$$

So the rms speed is the speed a particle would need to carry exactly the average kinetic energy.
      `
    },
    {
      id: 'kt3-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Computing an RMS Speed**
      `,
      exercise: {
        questions: [
          {
            question: `Three particles have speeds of $1$, $2$, and $5\\,\\text{m/s}$. What is their rms speed?`,
            options: [`$3.16\\,\\text{m/s}$`, `$2.67\\,\\text{m/s}$`, `$10.0\\,\\text{m/s}$`, `$5.48\\,\\text{m/s}$`],
            correctAnswer: 0,
            explanation: `Squares: $1, 4, 25$; mean $= 30/3 = 10$; $v_{\\text{rms}} = \\sqrt{10} \\approx 3.16\\,\\text{m/s}$. The value $2.67\\,\\text{m/s}$ is the ordinary average speed, $10.0$ is the mean of the squares before the square root, and $5.48$ is the root of the sum without dividing by 3.`
          },
          {
            question: `For any collection of particles that do not all have the same speed, how does the rms speed compare with the average speed?`,
            options: [`It is larger`, `It is smaller`, `It is equal`, `It is zero`],
            correctAnswer: 0,
            explanation: `Squaring weights the faster particles more heavily, so the rms speed comes out larger than the plain average. They are equal only if every particle has the same speed. Zero is the average velocity, not a speed.`
          }
        ]
      }
    },
    {
      id: 'kt3-formula',
      type: 'text' as const,
      content: `
## The RMS Speed From Temperature

Set the two expressions for average kinetic energy equal:

$$\\frac{1}{2}m v_{\\text{rms}}^2 = \\frac{3}{2}k_BT \\quad\\Rightarrow\\quad v_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} = \\sqrt{\\frac{3RT}{M}}$$

Here $m$ is the mass of **one** particle in kilograms, and $M$ is the **molar mass in kg/mol** (oxygen gas, $\\text{O}_2$: $32\\,\\text{g/mol} = 0.032\\,\\text{kg/mol}$). Forgetting to convert grams to kilograms is the most common error; it makes the answer too small by a factor of $\\sqrt{1000} \\approx 32$.

## Scaling

$$v_{\\text{rms}} \\propto \\sqrt{\\frac{T}{m}}$$

- **Quadruple** the kelvin temperature to **double** the rms speed.
- At the **same temperature**, lighter particles move faster: $\\dfrac{v_1}{v_2} = \\sqrt{\\dfrac{m_2}{m_1}}$.
- Helium ($4\\,\\text{g/mol}$) versus oxygen ($32\\,\\text{g/mol}$): $\\sqrt{32/4} = \\sqrt{8} = 2\\sqrt{2} \\approx 2.83$. Helium atoms move about 2.8 times as fast, yet carry the same average kinetic energy.

This is why light gases such as hydrogen and helium leak out of balloons faster and why Earth's atmosphere has lost most of its hydrogen and helium to space over billions of years.
      `
    },
    {
      id: 'kt3-worked',
      type: 'text' as const,
      content: `
## Worked Example: Try It First

Nitrogen gas, $\\text{N}_2$, has molar mass $28\\,\\text{g/mol}$.

**(a)** Find the rms speed of nitrogen molecules at $300\\,\\text{K}$.

**(b)** To what temperature must the gas be heated to double that speed?

**(c)** Hydrogen gas, $\\text{H}_2$, has molar mass $2.0\\,\\text{g/mol}$. At the same temperature, how many times faster are hydrogen molecules than nitrogen molecules?

<details>
<summary><b>Solution (a)</b></summary>

$v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3(8.31)(300)}{0.028}} = \\sqrt{2.67 \\times 10^{5}} \\approx 517\\,\\text{m/s}$, faster than the speed of sound in air.
</details>

<details>
<summary><b>Solution (b)</b></summary>

$v_{\\text{rms}} \\propto \\sqrt{T}$, so doubling the speed requires $4T = 1200\\,\\text{K}$.
</details>

<details>
<summary><b>Solution (c)</b></summary>

$\\sqrt{28/2.0} = \\sqrt{14} \\approx 3.7$ times faster.
</details>
      `
    },
    {
      id: 'kt3-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn** (use $R = 8.31\\,\\text{J/(mol}\\cdot\\text{K)}$)

1) Rms speed of oxygen molecules ($M = 0.032\\,\\text{kg/mol}$) at $320\\,\\text{K}$, in m/s (three significant figures):

2) Five particles have speeds $1$, $2$, $3$, $4$, and $5\\,\\text{m/s}$. Their rms speed, in m/s (three significant figures):

3) A gas is heated from $250\\,\\text{K}$ to $1000\\,\\text{K}$. By what factor does its rms speed increase?
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['499', '3.32', '2'],
        hint1: `$v_{\\text{rms}} = \\sqrt{3RT/M} = \\sqrt{3(8.31)(320)/0.032}$.`,
        hint2: `Squares add to $55$; divide by $5$, then take the square root.`,
        hint3: `$v_{\\text{rms}} \\propto \\sqrt{T}$, and the temperature is multiplied by $4$.`,
        explanation: `1) $\\sqrt{2.493 \\times 10^{5}} \\approx 499\\,\\text{m/s}$. 2) $\\sqrt{55/5} = \\sqrt{11} \\approx 3.32\\,\\text{m/s}$ (the average speed is $3.00\\,\\text{m/s}$). 3) $\\sqrt{1000/250} = \\sqrt{4} = 2$.`
      }
    },
    {
      id: 'kt3-exit',
      type: 'multiple-choice' as const,
      content: `
**Part 3 Exit Check**
      `,
      exercise: {
        questions: [
          {
            question: `Helium ($4\\,\\text{g/mol}$) and oxygen ($32\\,\\text{g/mol}$) are at the same temperature. What is $v_{\\text{rms,He}}/v_{\\text{rms,O}_2}$?`,
            options: [`$2\\sqrt{2}$`, `$8$`, `$\\sqrt{2}$`, `$1$`],
            correctAnswer: 0,
            explanation: `$v_{\\text{rms}} \\propto 1/\\sqrt{M}$, so the ratio is $\\sqrt{32/4} = \\sqrt{8} = 2\\sqrt{2}$. The value $8$ forgets the square root, and $1$ is the ratio of average kinetic energies, not speeds.`
          },
          {
            question: `The absolute temperature of an ideal gas doubles. By what factor does the rms speed of its molecules change?`,
            options: [`$\\sqrt{2}$`, `$2$`, `$4$`, `$\\tfrac{1}{2}$`],
            correctAnswer: 0,
            explanation: `$v_{\\text{rms}} = \\sqrt{3k_BT/m}$, so doubling $T$ multiplies the speed by $\\sqrt{2}$. The factor $2$ applies to the average kinetic energy, not the speed.`
          }
        ]
      }
    },
    {
      id: 'kt3-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- $v_{\\text{rms}}$ = square root of the mean of the squared speeds; it is slightly larger than the average speed.
- $K_{\\text{avg}} = \\tfrac{1}{2}mv_{\\text{rms}}^2$, so $v_{\\text{rms}} = \\sqrt{3k_BT/m} = \\sqrt{3RT/M}$, with $M$ in kg/mol.
- $v_{\\text{rms}} \\propto \\sqrt{T/m}$: quadruple $T$ to double the speed; lighter particles are faster at the same temperature.
      `
    }
  ]
}
