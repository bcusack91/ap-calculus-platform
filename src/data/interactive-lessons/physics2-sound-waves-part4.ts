import { dopplerFigure } from './physics2-waves-figures'

export const physics2SoundWavesPart4Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw4-intro',
      type: 'text' as const,
      content: `
# 🔊 Sound Waves

**Part 4 of 7: The Doppler Effect: Moving Sources**

An ambulance races toward you with its siren on: the pitch is high. It passes, and the pitch suddenly drops. The siren itself never changed its tone. What changed is the **relative motion** between the source and you. A change in the observed frequency caused by motion of the source or the observer is called the **Doppler effect**.

## A Stationary Source

Start with a source at rest that emits a crest (a compression) once every period $T$. Each crest spreads out from the source as a circle (a sphere, in three dimensions) at the speed of sound $v$. Successive crests are evenly spaced, one wavelength $\\lambda = vT$ apart, in every direction. Every listener, wherever they stand, receives crests at the source frequency $f_s = 1/T$.

## A Moving Source

Now let the source move to the right at speed $v_s$ (slower than sound). Each crest still spreads out at speed $v$, but from the spot where the source **was** when it emitted that crest. Between one crest and the next, the source moves forward a distance $v_s T$, chasing the crest it just sent ahead.

- **Ahead of the source**, each new crest is emitted closer to the previous one. The crests are **crowded together**: the wavelength is shorter.
- **Behind the source**, each new crest is emitted farther from the previous one. The crests are **spread apart**: the wavelength is longer.

The speed of the sound through the air is still $v$ in both directions; the air, not the source, sets the wave speed. So a listener ahead receives the shorter-wavelength crests more often (higher frequency, $f = v/\\lambda$), and a listener behind receives them less often (lower frequency).
      `,
    },
    {
      id: 'sw4-figure',
      type: 'figure' as const,
      figure: { ...dopplerFigure, caption: 'Figure 3. A source moving to the right at half the speed of sound. Each circle is a crest, centered where the source was when it emitted that crest.' },
      content: `
## Reading the Wavefront Picture

In Figure 3, the largest circle is the oldest crest; the smallest is the newest. The centers march to the right because the source moved right between emissions.

- **Listener A (ahead):** the crests are packed close together. Shorter $\\lambda$, higher observed frequency, **higher pitch**.
- **Listener B (behind):** the crests are spread out. Longer $\\lambda$, lower observed frequency, **lower pitch**.
- **The driver of the source** moves along with it, so to the driver the siren sounds normal.

**The faster the source moves, the bigger the shift.** A faster source crowds the crests ahead more tightly and spreads the crests behind more widely.

**What the Doppler effect is not:** it is not a change in what the source emits, and it is not a change in the speed of sound. It is also not about loudness: a source getting closer gets louder because you are nearer, but its pitch shift comes from its motion.
      `,
    },
    {
      id: 'sw4-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Moving Sources** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A police car with its siren on drives toward a person standing on the sidewalk. Compared with the sound the siren emits, the sound reaching the person has:',
            options: [
              'A shorter wavelength and a higher frequency',
              'A longer wavelength and a lower frequency',
              'A shorter wavelength and the same frequency',
              'The same wavelength and a higher frequency',
            ],
            correctAnswer: 0,
            explanation: 'Ahead of a moving source the crests are crowded together, so the wavelength is shorter. The wave speed in the air is unchanged, so $f = v/\\lambda$ is higher. A longer wavelength and lower frequency describe a listener behind the source. With the speed fixed, a shorter wavelength cannot leave the frequency unchanged, and the wavelength does change because the crests are crowded.',
          },
          {
            question: 'In the situation of Figure 3, how does the speed of the sound reaching listener A compare with the speed of the sound reaching listener B?',
            options: [
              'Faster at A, by the speed of the source',
              'Slower at A, by the speed of the source',
              'The same at both listeners',
              'Faster at A, by twice the source speed',
            ],
            correctAnswer: 2,
            explanation: 'Once a crest leaves the source, it moves through the still air at the speed of sound set by the air, in every direction. The source changes where each crest starts, which changes the spacing of the crests, not their speed. The answers that add or subtract the source speed treat the sound like a ball thrown from a moving car.',
          },
          {
            question: 'A drone carries a speaker that emits a steady tone. Which change would increase the frequency heard by a person directly ahead of the approaching drone?',
            options: [
              'Making the drone fly away from the person',
              'Turning up the volume of the speaker',
              'Making the drone fly toward the person faster',
              'Making the drone hover in place',
            ],
            correctAnswer: 2,
            explanation: 'A faster approaching source crowds the crests ahead of it more tightly, so the wavelength reaching the person is shorter and the frequency higher. Flying away lowers the observed frequency, hovering removes the shift altogether, and the volume changes the amplitude, not the frequency.',
          },
        ],
      },
    },
    {
      id: 'sw4-example',
      type: 'text' as const,
      content: `
## Worked Example: Reasoning from the Wavefronts

**Problem.** A source emits sound of frequency $f_s$ and period $T$. It moves toward listener A at half the speed of sound, $v_s = \\tfrac{1}{2}v$, as in Figure 3. When the source is at rest, the wavelength is $\\lambda_0 = vT$.

- **(a)** In one period, how far does a crest travel, and how far does the source travel?
- **(b)** What is the wavelength reaching listener A, in terms of $\\lambda_0$? What frequency does A hear, in terms of $f_s$?
- **(c)** What wavelength and frequency reach listener B, behind the source?

Try the reasoning yourself before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

In one period a crest travels $vT = \\lambda_0$. The source travels $v_s T = \\tfrac{1}{2}vT = \\tfrac{1}{2}\\lambda_0$ in the same direction.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

When the next crest is emitted, the previous crest has traveled $\\lambda_0$ from the point where it was emitted, but the source has also moved $\\tfrac{1}{2}\\lambda_0$ toward it. The gap between crests ahead is

$$\\lambda_A = \\lambda_0 - \\tfrac{1}{2}\\lambda_0 = \\tfrac{1}{2}\\lambda_0$$

The crests still move at $v$, so $f_A = \\dfrac{v}{\\lambda_A} = \\dfrac{v}{\\tfrac{1}{2}\\lambda_0} = 2f_s$. Listener A hears **twice** the emitted frequency.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

Behind the source, the source has moved $\\tfrac{1}{2}\\lambda_0$ **away** from the previous crest, so

$$\\lambda_B = \\lambda_0 + \\tfrac{1}{2}\\lambda_0 = \\tfrac{3}{2}\\lambda_0, \\qquad f_B = \\frac{v}{\\tfrac{3}{2}\\lambda_0} = \\tfrac{2}{3}f_s$$

These match Figure 3: the crest spacing ahead is one third of the spacing behind.
</details>
      `,
    },
    {
      id: 'sw4-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: A Moving Horn** ✏️

A car horn emits $400\\,\\text{Hz}$ while the car moves at $34\\,\\text{m/s}$ toward a listener standing ahead of it. The speed of sound is $340\\,\\text{m/s}$. Use the reasoning from the worked example: the spacing between crests ahead is $(v - v_s)T$.
      `,
      exercise: {
        inputs: [
          {
            label: 'Wavelength of the horn when the car is at rest (in m)',
            correctAnswer: '0.85',
            explanation: '$\\lambda_0 = \\frac{v}{f_s} = \\frac{340}{400} = 0.85\\,\\text{m}$.',
          },
          {
            label: 'Wavelength reaching the listener ahead of the moving car (in m, three significant figures)',
            correctAnswer: '0.765',
            explanation: 'The period is $T = 1/400 = 0.0025\\,\\text{s}$, so the spacing ahead is $(340 - 34)(0.0025) = 0.765\\,\\text{m}$.',
          },
          {
            label: 'Frequency heard by the listener ahead (in Hz, three significant figures)',
            correctAnswer: '444.4',
            explanation: 'The crests still travel at $340\\,\\text{m/s}$: $f = \\frac{340}{0.765} \\approx 444\\,\\text{Hz}$, higher than the 400 Hz emitted.',
          },
        ],
        hint1: 'The period is $T = 1/f_s$. In one period the source closes the gap on the crest ahead by $v_s T$.',
        hint2: 'Frequency heard = (speed of sound) / (wavelength reaching the listener).',
      },
    },
    {
      id: 'sw4-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- The **Doppler effect** is a change in observed frequency caused by relative motion of source and observer.
- A moving source **crowds** the crests ahead of it (shorter $\\lambda$, higher $f$) and **spreads** the crests behind it (longer $\\lambda$, lower $f$).
- The speed of sound in the air does **not** change; the source changes only the spacing of the crests.
- A faster source gives a bigger shift. The source still emits its own frequency, and someone riding with it hears no shift.

**Next:** what happens when the listener moves instead, what you hear as a source passes you, and the Doppler effect for light.
      `,
    },
  ],
}
