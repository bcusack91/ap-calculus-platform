import { reflectionFigure, transmissionFigure, superpositionFigure } from './physics2-waves-figures'

export const physics2WavePropertiesPart6Data = {
  topicSlug: 'wave-properties',
  sections: [
    {
      id: 'wp6-reflect',
      type: 'figure' as const,
      figure: reflectionFigure,
      content: `
# 🔁 Boundaries and Superposition

**Part 6 of 7: Reflection, Transmission, and Overlapping Pulses**

## Reflection at the End of a Rope

When a pulse reaches the end of its medium, it reflects. Whether it comes back **upright** or **inverted** depends on how the end is held.

**Fixed end** (tied to a wall). An upward pulse arrives and pulls up on the wall. By Newton's third law, the wall pulls **down** on the rope, so the reflected pulse is **inverted**.

**Free end** (a light ring that slides on a smooth pole). The end of the rope is free to move, so it overshoots upward and then snaps back, sending a pulse back that is **upright**.

In both cases the reflected pulse travels back at the same speed, because it is on the same rope.

| End | Reflected pulse |
|---|---|
| Fixed | Inverted |
| Free | Upright |

Reflection from a fixed end is the key to standing waves on a guitar string, which you will study in the Standing Waves lesson.
      `,
    },
    {
      id: 'wp6-transmit',
      type: 'figure' as const,
      figure: transmissionFigure,
      content: `
## Partial Reflection at a Junction

Most real boundaries are in between: a light rope tied to a heavy rope, for example. Part of the pulse **reflects** and part is **transmitted** into the second rope.

**Light rope into heavy rope** (fast into slow). The heavy rope acts somewhat like a fixed end:

- the **reflected** pulse is **inverted**;
- the **transmitted** pulse is **upright** and moves more slowly, so it is **narrower** (its wavelength is shorter).

**Heavy rope into light rope** (slow into fast). The light rope acts somewhat like a free end:

- the **reflected** pulse is **upright**;
- the **transmitted** pulse is **upright** and moves faster, so it is **wider**.

The transmitted pulse is **never** inverted. The energy is shared between the two pieces, so the reflected pulse is always shorter than the incoming one. The transmitted pulse is shorter too when the wave goes from a light rope into a heavy one, but going from heavy into light it can come out **taller** than the incoming pulse. It still carries less energy than the incoming pulse, because a light rope carries less energy at the same height. And as you saw in Part 4, a periodic wave keeps its **frequency** across the junction while its speed and wavelength change.
      `,
    },
    {
      id: 'wp6-check1',
      type: 'multiple-choice' as const,
      content: `
**Check: At the Boundary** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'An upright pulse travels along a rope toward the end, which is tied firmly to a post. What returns along the rope?',
            options: [
              'An inverted pulse at the same speed',
              'An upright pulse at the same speed',
              'An inverted pulse at a lower speed',
              'No pulse, since the post absorbs it',
            ],
            correctAnswer: 0,
            explanation: 'At a fixed end the post pulls opposite to the pulse, so the reflection is inverted, and it travels on the same rope, so its speed is unchanged. An upright reflection comes from a free end. The speed cannot drop because the medium is the same, and a firmly tied end reflects the pulse instead of absorbing it.',
          },
          {
            question: 'A pulse on a heavy rope reaches a knot joining it to a much lighter rope. Which describes the reflected and transmitted pulses?',
            options: [
              'Reflected inverted, transmitted upright',
              'Reflected upright, transmitted upright',
              'Reflected upright, transmitted inverted',
              'Reflected inverted, transmitted inverted',
            ],
            correctAnswer: 1,
            explanation: 'Going from slow (heavy) to fast (light), the junction behaves like a free end, so the reflected pulse is upright. The transmitted pulse is always upright. An inverted reflection happens going from light rope into heavy rope, and a transmitted pulse is never inverted.',
          },
          {
            question: 'A pulse passes from a light rope into a heavy rope. Compared with the incoming pulse, the transmitted pulse is:',
            options: [
              'Wider, because it moves faster',
              'Wider, because it moves slower',
              'Narrower, because it moves faster',
              'Narrower, because it moves slower',
            ],
            correctAnswer: 3,
            explanation: 'Waves are slower on the heavier rope, and the front of the pulse slows down before the back reaches the knot, so the pulse gets squeezed narrower. A faster pulse would get wider, and it is slowness, not speed, that narrows it.',
          },
        ],
      },
    },
    {
      id: 'wp6-superpose',
      type: 'figure' as const,
      figure: superpositionFigure,
      content: `
## When Two Pulses Meet: Superposition

Send pulses toward each other from opposite ends of a rope. Where they overlap, the rope's displacement is the **sum** of the displacements each pulse would cause on its own:

$$y_{\\text{total}} = y_1 + y_2$$

This is the **principle of superposition**. Displacements add **with their signs**:

- Two upward pulses add to a taller pulse: **constructive** interference.
- An upward and a downward pulse partly or fully cancel: **destructive** interference.

**After they overlap, each pulse continues on unchanged**, as if the other had never been there. Waves pass through each other; they do not bounce off each other.

**A puzzle.** Two pulses of equal size, one up and one down, fully overlap. For an instant the rope is perfectly flat. Where did the energy go? It is still there: the rope at that instant is **moving** (one side rising, the other falling), so the energy is all kinetic. A moment later the pulses reappear.

The Interference and Diffraction lesson applies this same principle to continuous waves from two sources, such as two speakers or two slits.
      `,
    },
    {
      id: 'wp6-check2',
      type: 'multiple-choice' as const,
      content: `
**Check: Adding Pulses** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'An upward pulse 2.0 cm tall and an upward pulse 3.0 cm tall travel toward each other on a string. At the moment their peaks overlap, how tall is the string\'s displacement at that point?',
            options: ['$1.0\\,\\text{cm}$', '$2.5\\,\\text{cm}$', '$5.0\\,\\text{cm}$', '$6.0\\,\\text{cm}$'],
            correctAnswer: 2,
            explanation: 'Displacements add: $2.0 + 3.0 = 5.0\\,\\text{cm}$. 1.0 cm subtracts them (that would be one upward and one downward pulse), 2.5 cm averages them, and 6.0 cm multiplies them.',
          },
          {
            question: 'Two pulses on a rope pass completely through each other. Afterward, how do they compare with how they were before they met?',
            options: [
              'Each has its original shape and size',
              'Each has swapped shapes with the other',
              'The larger one has absorbed the smaller',
              'Both are smaller, because energy was lost',
            ],
            correctAnswer: 0,
            explanation: 'Superposition only adds displacements while the pulses overlap; afterward each pulse continues exactly as before. They do not swap shapes or merge, and in an ideal rope no energy is lost in the overlap.',
          },
          {
            question: 'Two pulses of equal size, one upward and one downward, overlap exactly and the rope is momentarily flat. At that instant, the energy of the pulses is:',
            options: [
              'Destroyed until the pulses separate',
              'Stored as potential energy in the rope',
              'Entirely kinetic energy of moving rope',
              'Transferred to the ends of the rope',
            ],
            correctAnswer: 2,
            explanation: 'A flat rope has no stretch beyond its usual length, so there is no extra potential energy, but the rope there is moving fast (one half rising, the other falling), so the energy is kinetic. Energy is never destroyed, and the pulses have not yet reached the ends.',
          },
        ],
      },
    },
  ],
}
