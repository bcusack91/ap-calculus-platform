import { stringApparatusFigure } from './physics2-waves-figures'

export const physics2StandingWavesPart3Data = {
  topicSlug: 'standing-waves',
  sections: [
    {
      id: 'stw3-intro',
      type: 'text' as const,
      content: `
# 🎸 Standing Waves

**Part 3 of 7: What Sets a String's Pitch**

In Part 2 you found $f_1 = v/(2L)$. The wave speed on a string depends on its tension $F_T$ and its mass per unit length $\\mu$:

$$v = \\sqrt{\\frac{F_T}{\\mu}}$$

Putting the two together:

$$f_1 = \\frac{1}{2L}\\sqrt{\\frac{F_T}{\\mu}}$$

This one equation explains how every string instrument is played and tuned. There are three "knobs."

## Knob 1: Tension

Turning a tuning peg tightens the string, raising $F_T$. That raises $v$, and since the wavelength of each harmonic is fixed by the length ($\\lambda_1 = 2L$), the frequency rises. **Tighter string, higher pitch.** Because of the square root, quadrupling the tension only doubles the frequency.

## Knob 2: Length

Pressing a string against a fret shortens the part that vibrates. A shorter $L$ means a shorter $\\lambda_1 = 2L$ with the same $v$, so $f_1$ rises. **Shorter string, higher pitch.** Halving the length doubles the frequency: pressing at the exact middle of a string raises it one octave.

## Knob 3: Mass per Length

The low strings on a guitar or piano are thicker or wrapped in wire, giving a larger $\\mu$. A heavier string responds more sluggishly, so $v$ is smaller and the pitch is lower. **Heavier string, lower pitch.** Four times the $\\mu$ (at the same tension and length) halves the frequency.

## What Does Not Change

For a given harmonic, the **wavelength on the string** depends only on $L$. Changing tension or $\\mu$ changes the speed and the frequency together, while $\\lambda_n = 2L/n$ stays put.
      `,
    },
    {
      id: 'stw3-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Tension, Length, and Mass** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A string\'s tension is increased to 4 times its original value, with nothing else changed. Its fundamental frequency becomes:',
            options: [
              'Half as large',
              'Twice as large',
              'Four times as large',
              'Sixteen times as large',
            ],
            correctAnswer: 1,
            explanation: '$f_1 \\propto \\sqrt{F_T}$, so 4 times the tension gives $\\sqrt{4} = 2$ times the frequency. Four times as large forgets the square root, and sixteen times squares the factor instead of taking its root. Half as large has the direction backward: more tension means faster waves and a higher pitch.',
          },
          {
            question: 'A violinist presses a string down at a point that leaves $\\tfrac{2}{3}$ of its original length free to vibrate. The fundamental frequency changes by a factor of:',
            options: [
              '$\\tfrac{2}{3}$',
              '$\\tfrac{4}{9}$',
              '$\\tfrac{3}{2}$',
              '$\\tfrac{9}{4}$',
            ],
            correctAnswer: 2,
            explanation: 'With the same tension and string, $v$ is unchanged and $f_1 = v/(2L) \\propto 1/L$. Two thirds of the length gives $\\tfrac{3}{2}$ the frequency. The factor $\\tfrac{2}{3}$ would mean a shorter string sounds lower, and $\\tfrac{4}{9}$ and $\\tfrac{9}{4}$ square the length ratio, which the formula does not do.',
          },
          {
            question: 'A guitarist replaces a string with one of the same length and tension but 4 times the mass per length. Compared with the old string, the new string\'s fundamental has:',
            options: [
              'The same wavelength and half the frequency',
              'Half the wavelength and half the frequency',
              'The same wavelength and twice the frequency',
              'Twice the wavelength and the same frequency',
            ],
            correctAnswer: 0,
            explanation: 'The fundamental wavelength is $2L$ for any string of length $L$, so it does not change. The wave speed $\\sqrt{F_T/\\mu}$ falls by $\\sqrt{4} = 2$, so the frequency halves. Changing the wavelength would require a different length. Twice the frequency has the effect of mass backward: heavier strings sound lower.',
          },
        ],
      },
    },
    {
      id: 'stw3-lab',
      type: 'figure' as const,
      figure: { ...stringApparatusFigure, caption: 'Figure 3. The hanging weight sets the tension $F_T$; the string itself sets $\\mu$.' },
      content: `
## The Standing-Wave Lab

A common AP lab uses the setup in Figure 3. An oscillator shakes one end of a string at a **fixed frequency** $f$. The string runs over a pulley to a hanging mass $m$, so the tension is $F_T = mg$. The length $L$ between the oscillator and the pulley is fixed.

Because $f$ and $L$ are fixed, a pattern with $n$ loops forms only when the wave speed is exactly right:

$$f = n\\,\\frac{v}{2L} \\quad \\Rightarrow \\quad v = \\frac{2Lf}{n}$$

So a **larger** hanging mass (faster waves) gives **fewer** loops, and a smaller mass gives more loops. Because $F_T = \\mu v^2$, the tension needed for $n$ loops is proportional to $1/n^2$: the 2-loop pattern needs one quarter of the tension of the 1-loop pattern.

For a hanging mass between these special values, the reflections do not line up with the oncoming waves, and the string just jiggles with a small, messy motion.
      `,
    },
    {
      id: 'stw3-example',
      type: 'text' as const,
      content: `
## Worked Example: Choosing the Hanging Mass

**Problem.** In the setup of Figure 3, $L = 1.0\\,\\text{m}$, $\\mu = 0.0010\\,\\text{kg/m}$, and the oscillator runs at $60\\,\\text{Hz}$. Use $g = 10\\,\\text{m/s}^2$.

- **(a)** What hanging mass produces the fundamental (one loop)?
- **(b)** What hanging mass produces two loops?
- **(c)** A student hangs $0.90\\,\\text{kg}$. Explain whether a clear standing wave forms.

Work all three parts before you open the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

One loop needs $v = 2Lf/1 = 2(1.0)(60) = 120\\,\\text{m/s}$. Then

$$F_T = \\mu v^2 = (0.0010)(120)^2 = 14.4\\,\\text{N} \\qquad m = \\frac{F_T}{g} = 1.44\\,\\text{kg}$$
</details>

<details>
<summary><b>Solution to (b)</b></summary>

Two loops need $v = 2Lf/2 = 60\\,\\text{m/s}$, so $F_T = (0.0010)(60)^2 = 3.6\\,\\text{N}$ and $m = 0.36\\,\\text{kg}$, one quarter of the mass in (a), as the $1/n^2$ rule predicts.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$F_T = (0.90)(10) = 9.0\\,\\text{N}$, so $v = \\sqrt{9.0/0.0010} \\approx 95\\,\\text{m/s}$. A pattern with $n$ loops needs $v = 120/n\\,\\text{m/s}$: 120, 60, 40, ... m/s. Since $95\\,\\text{m/s}$ is not on that list ($n$ would be about 1.3, not a whole number), **no clear standing wave forms**.
</details>
      `,
    },
    {
      id: 'stw3-check2',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Tuning a String** ✏️

A string $0.60\\,\\text{m}$ long with $\\mu = 0.0050\\,\\text{kg/m}$ is fixed at both ends under a tension of $72\\,\\text{N}$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Wave speed on the string (in m/s)',
            correctAnswer: '120',
            explanation: '$v = \\sqrt{F_T/\\mu} = \\sqrt{72/0.0050} = \\sqrt{14400} = 120\\,\\text{m/s}$.',
          },
          {
            label: 'Fundamental frequency (in Hz)',
            correctAnswer: '100',
            explanation: '$f_1 = v/(2L) = 120/1.2 = 100\\,\\text{Hz}$.',
          },
          {
            label: 'Tension needed to raise the fundamental to 150 Hz (in N, three significant figures)',
            correctAnswer: '162',
            explanation: '$f_1 \\propto \\sqrt{F_T}$, so $F_T$ must grow by $(150/100)^2 = 2.25$: $F_T = 2.25(72) = 162\\,\\text{N}$.',
          },
        ],
        hint1: 'Find $v$ first, then use $f_1 = v/(2L)$. For the last box, frequency scales with the square root of tension.',
      },
    },
    {
      id: 'stw3-graph',
      type: 'text' as const,
      content: `
## Making a Straight-Line Graph

AP questions often ask how to graph lab data so it forms a straight line. For the fundamental of a string,

$$f_1 = \\left(\\frac{1}{2L\\sqrt{\\mu}}\\right)\\sqrt{F_T}$$

With $L$ and $\\mu$ held fixed, the quantity in parentheses is a constant. So a graph of $f_1$ (vertical) against $\\sqrt{F_T}$ (horizontal) is a **straight line through the origin** with

$$\\text{slope} = \\frac{1}{2L\\sqrt{\\mu}}$$

A graph of $f_1$ against $F_T$ itself would curve, bending over as tension grows. Once you have the slope $s$ and know $L$, you can solve for the string's mass per length: $\\sqrt{\\mu} = \\dfrac{1}{2Ls}$, so $\\mu = \\dfrac{1}{4L^2s^2}$.
      `,
    },
    {
      id: 'stw3-check3',
      type: 'multiple-choice' as const,
      content: `
**Check: Graphing String Data** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A student measures the fundamental frequency $f_1$ of a string of fixed length and mass per length at several tensions $F_T$. Which graph should be a straight line through the origin?',
            options: [
              '$f_1$ versus $F_T$',
              '$f_1$ versus $\\sqrt{F_T}$',
              '$f_1$ versus $F_T^{2}$',
              '$f_1$ versus $1/F_T$',
            ],
            correctAnswer: 1,
            explanation: 'Since $f_1 = \\frac{1}{2L}\\sqrt{F_T/\\mu}$, the frequency is proportional to $\\sqrt{F_T}$, so that graph is linear through the origin. Plotting against $F_T$ gives a curve that flattens, plotting against $F_T^2$ curves even more, and $1/F_T$ would suit a frequency that falls as tension rises, which is backward.',
          },
          {
            question: 'For a string of length $L$, the graph of $f_1$ versus $\\sqrt{F_T}$ has slope $s$. What is the mass per length of the string?',
            options: [
              '$\\mu = \\dfrac{1}{4L^2s^2}$',
              '$\\mu = \\dfrac{1}{2Ls}$',
              '$\\mu = 4L^2s^2$',
              '$\\mu = \\dfrac{2L}{s^2}$',
            ],
            correctAnswer: 0,
            explanation: 'The slope is $s = \\frac{1}{2L\\sqrt{\\mu}}$, so $\\sqrt{\\mu} = \\frac{1}{2Ls}$ and squaring gives $\\mu = \\frac{1}{4L^2s^2}$. The expression $\\frac{1}{2Ls}$ is $\\sqrt{\\mu}$, not $\\mu$. $4L^2s^2$ is the reciprocal of the right answer, and $\\frac{2L}{s^2}$ does not follow from the slope at all.',
          },
        ],
      },
    },
    {
      id: 'stw3-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- $f_1 = \\dfrac{1}{2L}\\sqrt{\\dfrac{F_T}{\\mu}}$: more tension raises the pitch, more length or more mass per length lowers it.
- Frequency goes as $\\sqrt{F_T}$, as $1/L$, and as $1/\\sqrt{\\mu}$.
- The wavelength of each harmonic on the string is fixed by $L$ alone.
- With fixed $f$ and $L$, an $n$-loop pattern needs $v = 2Lf/n$, so the tension needed goes as $1/n^2$.
- Plot $f_1$ against $\\sqrt{F_T}$ for a straight line.

**Next:** standing sound waves in air columns, starting with pipes open at both ends.
      `,
    },
  ],
}
