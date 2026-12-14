export const physics2SoundWavesPart5Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw5-intro',
      type: 'text' as const,
      content: `
# 🔊 Sound Waves

**Part 5 of 7: The Doppler Effect: Moving Listeners and Light**

## A Moving Listener

Now hold the source still and let the **listener** move. The crests spread out evenly from the source, so the wavelength in the air is the ordinary $\\lambda = v/f_s$ in every direction. Nothing about the wave in the air has changed.

What changes is how often the listener **meets** crests.

- Moving **toward** the source, the listener runs into the oncoming crests. The crests approach the listener at $v + v_o$, so the listener meets them more often: $f_{\\text{heard}} = \\dfrac{v + v_o}{\\lambda}$, **higher** than $f_s$.
- Moving **away** from the source, the crests catch up at only $v - v_o$, so the listener meets them less often: $f_{\\text{heard}} = \\dfrac{v - v_o}{\\lambda}$, **lower** than $f_s$.

Compare the two cases you have now seen:

| Who moves | Wavelength in the air | Frequency heard when approaching |
|---|---|---|
| Source | Changed (crowded ahead) | Higher |
| Listener | Unchanged | Higher |

Either way, **approaching means a higher frequency and separating means a lower frequency**. Only the motion along the line joining source and listener matters: a source moving straight across your line of sight, neither closer nor farther, produces no shift at that moment.

## Example in Numbers

A speaker at rest emits $500\\,\\text{Hz}$ in air where $v = 340\\,\\text{m/s}$, so $\\lambda = 0.68\\,\\text{m}$. A cyclist rides toward it at $34\\,\\text{m/s}$:

$$f_{\\text{heard}} = \\frac{340 + 34}{0.68} = 550\\,\\text{Hz}$$

Riding away at the same speed gives $\\dfrac{340 - 34}{0.68} = 450\\,\\text{Hz}$.
      `,
    },
    {
      id: 'sw5-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Moving Listeners** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A jogger runs directly away from a stationary speaker playing a steady tone. Compared with someone standing still, the jogger observes:',
            options: [
              'A shorter wavelength and a higher frequency',
              'The same wavelength and a lower frequency',
              'A longer wavelength and a lower frequency',
              'The same wavelength and the same frequency',
            ],
            correctAnswer: 1,
            explanation: 'The source is at rest, so the crests in the air keep their ordinary spacing: the wavelength is unchanged. Running away, the jogger meets the crests less often, so the frequency heard is lower. A changed wavelength would require a moving source, and the jogger\'s motion does change how often crests arrive, so the frequency cannot stay the same.',
          },
          {
            question: 'A speaker at rest emits a 600 Hz tone. In which situation does a listener hear the highest frequency?',
            options: [
              'Listener at rest, 10 m from the speaker',
              'Listener walking toward the speaker at 2 m/s',
              'Listener running toward the speaker at 6 m/s',
              'Listener running away from the speaker at 6 m/s',
            ],
            correctAnswer: 2,
            explanation: 'Moving toward the source raises the frequency heard, and a faster approach raises it more, so the listener running toward the speaker at 6 m/s hears the highest frequency. Walking toward it at 2 m/s gives a smaller increase, the listener at rest hears 600 Hz (distance alone causes no shift), and running away lowers the frequency.',
          },
        ],
      },
    },
    {
      id: 'sw5-passing',
      type: 'text' as const,
      content: `
## What You Hear as a Source Passes

Picture a train blowing a steady horn as it passes you on a platform at a **constant speed**.

1. **While it approaches**, its velocity toward you is constant, so the frequency you hear is **higher than emitted and constant**. The horn grows **louder** as it nears, but its pitch does not keep rising.
2. **As it passes**, the motion switches from toward you to away from you, and the pitch **drops**.
3. **While it recedes**, you hear a **lower, constant** frequency, growing quieter.

A very common error is to say the pitch rises steadily as a source approaches. Rising **loudness** is real; rising **pitch** is not, unless the source is speeding up.

## The Doppler Effect for Light

Light shows a Doppler effect too, but light needs no medium, so only the **relative velocity** of source and observer matters.

- A source moving **away** from you: wavelengths arrive stretched, shifted toward the red end of the spectrum, a **redshift**.
- A source moving **toward** you: wavelengths arrive shortened, a **blueshift**.

For speeds much less than the speed of light $c$, the fractional shift equals the fractional speed:

$$\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}$$

Astronomers measure the shifts of known spectral lines to find how fast stars and galaxies move toward or away from us. Most distant galaxies are redshifted: they are moving away.

## Doppler Tools

Police radar and weather radar bounce waves off moving objects and measure the frequency shift of the echo to find the object's speed. **Doppler ultrasound** does the same with sound reflected from moving blood cells to measure how fast blood flows.
      `,
    },
    {
      id: 'sw5-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Passing Sources and Light** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A truck drives past a person at a steady 25 m/s while sounding its horn. Which best describes the pitch the person hears, from well before the truck arrives until well after it has passed?',
            options: [
              'Rising steadily, then falling steadily after it passes',
              'Constant and high, then dropping to a constant lower pitch',
              'Constant and equal to the emitted pitch the whole time',
              'Constant and low, then jumping to a constant higher pitch',
            ],
            correctAnswer: 1,
            explanation: 'At constant velocity toward the person the shift is constant, so the pitch is steady and higher than emitted; when the truck passes and starts moving away, the pitch drops to a steady lower value. A steady rise mistakes increasing loudness for increasing pitch. The pitch does shift while the truck moves, and a low pitch before passing would mean the truck was moving away.',
          },
          {
            question: 'A hydrogen spectral line that is emitted at 656.3 nm is observed in the light of a distant galaxy at 662.9 nm. What can you conclude?',
            options: [
              'The galaxy is moving toward Earth',
              'The galaxy is moving across our line of sight',
              'The galaxy emits less energetic photons',
              'The galaxy is moving away from Earth',
            ],
            correctAnswer: 3,
            explanation: 'The observed wavelength is longer than the emitted wavelength: a redshift, so the galaxy is moving away. Motion toward Earth would shorten the wavelength (a blueshift). Motion purely across the line of sight gives no shift in this low-speed model, and the hydrogen atoms in the galaxy emit the same line as hydrogen on Earth; the shift comes from the motion.',
          },
        ],
      },
    },
    {
      id: 'sw5-example',
      type: 'text' as const,
      content: `
## Worked Example: A Train and a Galaxy

**Problem.**

- **(a)** A train with a 300 Hz horn approaches a crossing at constant speed. Does a person at the crossing hear a frequency above, below, or equal to 300 Hz? Does it change as the train gets closer?
- **(b)** A passenger sitting on the train hears the horn. What frequency do they hear?
- **(c)** A spectral line emitted at $500.0\\,\\text{nm}$ arrives from a galaxy at $501.0\\,\\text{nm}$. How fast is the galaxy moving, and in which direction? Use $c = 3.0 \\times 10^8\\,\\text{m/s}$.

Try all three parts before opening the solutions.

<details>
<summary><b>Solution to (a)</b></summary>

**Above 300 Hz**, because the source approaches the listener. At constant velocity the shift is constant, so the frequency **does not change** as the train gets closer; only the loudness increases.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

The passenger moves with the horn, so there is no relative motion between source and listener: they hear **300 Hz**.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

$\\Delta\\lambda = 501.0 - 500.0 = 1.0\\,\\text{nm}$, so

$$v \\approx c\\,\\frac{\\Delta\\lambda}{\\lambda} = (3.0 \\times 10^8\\,\\text{m/s})\\left(\\frac{1.0}{500.0}\\right) = 6.0 \\times 10^5\\,\\text{m/s}$$

The observed wavelength is longer (a redshift), so the galaxy is moving **away** from us.
</details>
      `,
    },
    {
      id: 'sw5-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Listener and Light Shifts** ✏️

Use $v = 340\\,\\text{m/s}$ for sound and $c = 3.0 \\times 10^8\\,\\text{m/s}$ for light.
      `,
      exercise: {
        inputs: [
          {
            label: 'A stationary speaker emits 850 Hz. A listener moves toward it at 20 m/s. Frequency heard (in Hz)',
            correctAnswer: '900',
            explanation: 'In the air, $\\lambda = \\frac{340}{850} = 0.40\\,\\text{m}$. The crests approach the listener at $340 + 20 = 360\\,\\text{m/s}$, so $f = \\frac{360}{0.40} = 900\\,\\text{Hz}$.',
          },
          {
            label: 'The same listener moves away from the speaker at 20 m/s. Frequency heard (in Hz)',
            correctAnswer: '800',
            explanation: 'The crests catch up at $340 - 20 = 320\\,\\text{m/s}$: $f = \\frac{320}{0.40} = 800\\,\\text{Hz}$.',
          },
          {
            label: 'A star line emitted at 600.0 nm is observed at 599.4 nm. Speed of the star along the line of sight (in m/s)',
            correctAnswer: '3e5',
            explanation: '$\\frac{\\Delta\\lambda}{\\lambda} = \\frac{0.6}{600.0} = 1.0 \\times 10^{-3}$, so $v \\approx (3.0 \\times 10^8)(1.0 \\times 10^{-3}) = 3.0 \\times 10^5\\,\\text{m/s}$. The wavelength is shorter (a blueshift), so the star is approaching.',
          },
        ],
        hint1: 'For a moving listener, the wavelength in the air is unchanged: find $\\lambda = v/f_s$ first, then divide the relative speed of the crests by $\\lambda$.',
        hint2: 'For light, $v \\approx c\\,\\Delta\\lambda/\\lambda$. Type a number like 3e5 for $3 \\times 10^5$.',
      },
    },
    {
      id: 'sw5-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- A **moving listener** does not change the wavelength in the air; they meet crests more often (approaching) or less often (receding).
- **Approaching means higher frequency; separating means lower frequency**, whoever moves. Only motion along the line between them matters.
- A source passing at constant speed gives a **constant high pitch**, a **drop** as it passes, then a **constant low pitch**. Loudness rises on approach; pitch does not.
- Light: receding sources are **redshifted**, approaching sources **blueshifted**; for $v \\ll c$, $\\Delta\\lambda/\\lambda \\approx v/c$.

**Next:** what happens when two sounds of nearly the same frequency combine.
      `,
    },
  ],
}
