import { beatsFigure } from './physics2-waves-figures'

export const physics2SoundWavesPart6Data = {
  topicSlug: 'sound-waves',
  sections: [
    {
      id: 'sw6-intro',
      type: 'text' as const,
      content: `
# 🔊 Sound Waves

**Part 6 of 7: Beats and Sound Quality**

When two sound waves reach your ear at the same time, the air responds to both at once: the pressure changes **add**. This is the principle of superposition you met for pulses on a rope. When the two sources are coherent and have the **same** frequency, superposition produces the steady loud and quiet regions studied in the Interference and Diffraction lesson (two speakers, path difference). This part is about what happens when the two frequencies are **slightly different**.

## Beats

Strike two tuning forks, one at $256\\,\\text{Hz}$ and one at $260\\,\\text{Hz}$. You do not hear two separate notes. You hear a single tone whose loudness swells and fades, **wah, wah, wah**, four times every second. These regular pulses of loudness are called **beats**.

**Why it happens.** Because the frequencies differ slightly, the two waves drift in and out of step:

- When their compressions arrive together (in step), the pressure changes add: **loud**.
- A moment later one wave has gained half a cycle on the other, so compressions of one meet rarefactions of the other: nearly **silent**.
- Then they drift back into step, and the cycle repeats.

The number of loud pulses per second, the **beat frequency**, equals the difference of the two frequencies:

$$f_{\\text{beat}} = |f_1 - f_2|$$

For the forks above, $f_{\\text{beat}} = 260 - 256 = 4\\,\\text{Hz}$. The tone you hear has a pitch at the average of the two, $258\\,\\text{Hz}$.

Beats are easy to hear only when the difference is small, a few hertz up to roughly 10 to 15 Hz. With a larger difference, the ear hears two distinct notes (or a rough, buzzing sound) instead of slow pulses.
      `,
    },
    {
      id: 'sw6-figure',
      type: 'figure' as const,
      figure: { ...beatsFigure, caption: 'Figure 4. Two tones with close frequencies drift in and out of step, so the loudness of their sum pulses: beats.' },
      content: `
In Figure 4, tone 1 completes 10 cycles across the graph while tone 2 completes 12. Tone 2 gains 2 full cycles on tone 1 over the whole graph, so the two waves come back into step twice: the sum shows **2 beats** across the window, exactly $12 - 10$. The dashed outline (the **envelope**) shows the loudness rising and falling.
      `,
    },
    {
      id: 'sw6-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: Beat Frequency** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Two flutes play notes of $440\\,\\text{Hz}$ and $444\\,\\text{Hz}$ at the same time. What does a listener hear?',
            options: [
              'A 442 Hz tone that pulses 4 times per second',
              'A 4 Hz tone that pulses 442 times per second',
              'Separate 440 Hz and 444 Hz tones, with no pulsing',
              'An 884 Hz tone that pulses 2 times per second',
            ],
            correctAnswer: 0,
            explanation: 'The listener hears the average frequency, 442 Hz, with loudness pulsing at the difference, $444 - 440 = 4$ beats per second. A 4 Hz tone is below the range of hearing and swaps the two roles. With only 4 Hz between the notes the ear does not separate them, and adding the two frequencies or halving the difference has no physical meaning here.',
          },
          {
            question: 'Two tuning forks produce 3 beats per second. One fork is then filed so that its frequency moves farther from the other fork\'s frequency. The beat frequency:',
            options: [
              'Decreases, because the forks get closer in pitch',
              'Stays at 3 Hz, because the listener sets the beat rate',
              'Increases, because the frequency difference grows',
              'Drops to zero, because filing stops the vibration',
            ],
            correctAnswer: 2,
            explanation: 'The beat frequency equals the difference of the two frequencies, and that difference grew, so the beats get faster. The forks moved apart in pitch, not closer. The beat rate is set by the two frequencies, not by the listener, and filing changes a fork\'s frequency without stopping it from vibrating.',
          },
        ],
      },
    },
    {
      id: 'sw6-tuning',
      type: 'text' as const,
      content: `
## Tuning with Beats

Musicians and piano tuners use beats to match a note to a reference. Play the reference and the string together and listen: the beats slow down as the two frequencies get closer and **disappear** when they match.

**The two-way ambiguity.** If a string and a $440\\,\\text{Hz}$ fork produce 3 beats per second, the string could be at $437\\,\\text{Hz}$ or $443\\,\\text{Hz}$: the beat frequency gives only the **size** of the difference. To decide which, change the string slightly and listen.

- Tightening a string **raises** its frequency (more tension, faster waves on the string).
- If tightening makes the beats **slower**, the string was **below** 440 Hz and is moving toward it.
- If tightening makes the beats **faster**, the string was **above** 440 Hz and is moving away.

## Sound Quality (Timbre)

A flute and a violin playing the same note at the same loudness still sound different. A real instrument does not produce a single pure frequency. It produces a **fundamental** (the lowest frequency, which sets the pitch you name) plus **harmonics** (overtones) at whole-number multiples of it. The **mix** of harmonics, how strong each one is, gives the instrument its **timbre**, or tone quality.

On a pressure graph, two instruments playing the same note have the **same period** but **different wave shapes**. A tuning fork produces an almost pure sine wave, which is why it sounds plain. Where the harmonics come from, standing waves on strings and in air columns, is the subject of the Standing Waves lesson.
      `,
    },
    {
      id: 'sw6-example',
      type: 'text' as const,
      content: `
## Worked Example: Tuning a Piano String

**Problem.** A piano tuner strikes a $262\\,\\text{Hz}$ tuning fork and a piano string together and hears 4 beats per second.

- **(a)** What are the possible frequencies of the string?
- **(b)** The tuner loosens the string slightly, and the beats speed up to 6 per second. What was the string's original frequency? Explain.
- **(c)** What should the tuner do next?

Answer each part before opening its solution.

<details>
<summary><b>Solution to (a)</b></summary>

The difference is 4 Hz, so the string is at $262 - 4 = 258\\,\\text{Hz}$ or $262 + 4 = 266\\,\\text{Hz}$.
</details>

<details>
<summary><b>Solution to (b)</b></summary>

Loosening lowers the string's frequency. The beats sped up, so the difference from 262 Hz grew: lowering the frequency moved it **farther** from 262 Hz. That happens only if the string was already **below** 262 Hz. The original frequency was **258 Hz**, and it is now about 256 Hz (6 Hz below).

If the string had been at 266 Hz, loosening it would have moved it toward 262 Hz and the beats would have slowed.
</details>

<details>
<summary><b>Solution to (c)</b></summary>

**Tighten** the string to raise its frequency. The beats will slow down as the string approaches 262 Hz; stop when the beats disappear.
</details>
      `,
    },
    {
      id: 'sw6-input',
      type: 'input-boxes' as const,
      content: `
**Your Turn: Beats** ✏️
      `,
      exercise: {
        inputs: [
          {
            label: 'Two tones of 498 Hz and 503 Hz sound together. Beat frequency (in Hz)',
            correctAnswer: '5',
            explanation: '$f_{\\text{beat}} = |503 - 498| = 5\\,\\text{Hz}$.',
          },
          {
            label: 'How many beats does a listener hear from those two tones in 3.0 s?',
            correctAnswer: '15',
            explanation: 'Five beats each second for 3.0 s gives $5 \\times 3.0 = 15$ beats.',
          },
          {
            label: 'A 384 Hz fork and a guitar string give 2 beats per second. Tightening the string slightly makes 3 beats per second. Original string frequency (in Hz)',
            correctAnswer: '386',
            explanation: 'The string was at 382 Hz or 386 Hz. Tightening raises its frequency, and the beats sped up, so it moved farther from 384 Hz: it must have started above, at 386 Hz (and is now near 387 Hz).',
          },
        ],
        hint1: 'The beat frequency is the difference of the two frequencies.',
        hint2: 'Tightening raises the string\'s frequency. Faster beats mean the difference grew.',
      },
    },
    {
      id: 'sw6-summary',
      type: 'text' as const,
      content: `
## Key Takeaways

- Two sounds of slightly different frequency produce **beats**: loudness pulsing at $f_{\\text{beat}} = |f_1 - f_2|$, heard at the average pitch.
- Beats vanish when the frequencies match, which is how instruments are tuned. A beat frequency alone cannot tell which note is higher; change one note slightly and see whether the beats speed up or slow down.
- **Timbre** comes from the mix of harmonics: same note means same fundamental frequency (same period), different instruments mean different wave shapes.
- Two-source interference at a single frequency (loud and quiet spots in space) is covered in the Interference and Diffraction lesson.

**Next:** put the whole lesson together with AP-style practice.
      `,
    },
  ],
}
