export const lessonData = {
  topicSlug: 'act-science-experimental-design-thirty-plus-act',
  sections: [
    {
      id: 'sedt2-pairs',
      type: 'text' as const,
      content: `# Experimental Design: 30+

**Part 2 of 3 — Isolating One Variable**

Reminder: a fair comparison is two trials that differ in the tested variable **only**. Hard tables are built so that the obvious pair is confounded.

### Scan pairs, not rows

1. List every pair of trials in which the tested variable differs.
2. For each pair, name every **other** column that differs.
3. A pair isolates the variable only if that list is empty.

Shortcut: if only one trial has the odd value of the variable, every useful pair must include that trial, so check only those pairs. If all of them are confounded, the answer is "No", even though the variable did change.

### Worked example

| Plot | Fertilizer | Water (L/day) | Shade? | Yield (kg) |
|---|---|---|---|---|
| 1 | none | 2 | no | 4.0 |
| 2 | none | 3 | yes | 3.6 |
| 3 | added | 3 | no | 5.8 |
| 4 | added | 2 | yes | 4.4 |

*Can these plots show the effect of fertilizer alone on yield?*

Fertilizer differs in four pairs: 1 and 3 (water also differs), 1 and 4 (shade), 2 and 3 (shade), 2 and 4 (water). Every pair is confounded, so **no**. The tempting "Yes, compare 1 and 3" sees the biggest jump in yield and forgets the water column. "No, because fertilizer never varied" is false: it did vary.

### Improving a confounded design

For "Which change would most improve the experiment?", name every flaw first: a second variable that changed, groups that differed before the test, too few subjects. The best choice removes all of them at once. Reject choices that make the effect **bigger** (a stronger dose), switch what is measured, add a group with yet another difference, or let subjects pick their own group.

### The trap

> A large difference in results never rescues an unfair comparison. Size of effect and fairness of design are separate questions.`,
    },
    {
      id: 'sedt2-q1',
      type: 'quiz' as const,
      question: `A student poured hot tea into mugs and measured how far its temperature dropped in 10 minutes.

| Trial | Mug material | Lid? | Tea volume (mL) | Temperature drop (°C) |
|---|---|---|---|---|
| 1 | ceramic | no | 250 | 18 |
| 2 | ceramic | yes | 300 | 9 |
| 3 | steel | yes | 300 | 11 |
| 4 | steel | no | 250 | 20 |

Based on these trials, the effect of which variable, acting alone, can be determined?`,
      options: [`The lid only`, `The tea volume only`, `Mug material and the lid`, `Mug material only`],
      correctAnswer: 3,
      explanation: `Trials 1 and 4 differ only in mug material, and so do Trials 2 and 3, so the material's effect can be found. Every pair that differs in the lid also differs in tea volume, because the lid was used only with 300 mL, so neither the lid nor the volume can be isolated. Choosing the lid credits the big drop from 18 to 9 without checking the volume column.`,
    },
    {
      id: 'sedt2-q2',
      type: 'quiz' as const,
      question: `A coach tested whether a new warm-up routine increases long-jump distance. Five jumpers did the routine and then jumped on a Saturday morning after a day of rest. Five other jumpers skipped the routine and jumped on a Wednesday evening, right after a hard practice. The routine group jumped farther on average.

Which change would most improve the experiment?`,
      options: [
        `Test every jumper rested, once with and once without it`,
        `Add a third group whose warm-up routine lasts twice as long`,
        `Record each jumper's sprint speed instead of distance`,
        `Let each jumper choose whether to do the routine`,
      ],
      correctAnswer: 0,
      explanation: `Rest and time of day changed along with the routine, and the two groups held different jumpers, so either could explain the result; testing every jumper under the same rested conditions both ways removes both flaws. A longer routine makes the effect bigger without making the comparison fair. Switching to sprint speed changes the measurement, and letting jumpers choose lets the groups differ before the test even begins.`,
    },
    {
      id: 'sedt2-missing',
      type: 'text' as const,
      content: `### Designing the missing trial

Stem: "Which trial should be added so that, compared with an existing trial, it shows the effect of X alone under conditions Y?"

1. Read the conditions the stem fixes ("at 100 units of light", "for strain Q"). Ignore none of them.
2. Find the **existing trial** that already has every fixed condition.
3. Copy that trial and change **only X**.
4. Check your answer differs from that trial in exactly one column.

### Worked example

A student counted oxygen bubbles from pondweed.

| Trial | Light color | Light intensity (units) | CO2 (%) | Bubbles per min |
|---|---|---|---|---|
| 1 | white | 50 | 1 | 18 |
| 2 | red | 50 | 1 | 15 |
| 3 | red | 100 | 1 | 24 |
| 4 | red | 100 | 3 | 37 |

*Which trial should be added to show the effect of light color alone at 100 units and 3% CO2?*

- white, 100 units, 1%
- white, 50 units, 3%
- red, 100 units, 3%
- white, 100 units, 3%

Only Trial 4 has 100 units and 3%. Copy it and change the color: **white, 100 units, 3%**.

### Why the others fail

- **white, 100, 1%** isolates color against Trial 3, a real fair test, but at the wrong CO2 level. This is the most common wrong answer on hard items.
- **white, 50, 3%** differs from Trial 1 in CO2 only, so it tests CO2.
- **red, 100, 3%** repeats Trial 4. A repeat can reduce random error, but it compares nothing.

### One more twist

If the stem names no conditions, check each option against **every** existing trial: an option may isolate a different variable against a trial you did not look at.

### The trap

> Isolating the right variable is half the task. The partner trial must also sit at the conditions the stem names.`,
    },
    {
      id: 'sedt2-q3',
      type: 'quiz' as const,
      question: `A student launched a ball from a toy catapult and measured how far it landed.

| Trial | Arm length (cm) | Ball mass (g) | Pull-back angle (°) | Range (m) |
|---|---|---|---|---|
| 1 | 20 | 10 | 30 | 2.4 |
| 2 | 30 | 20 | 30 | 2.9 |
| 3 | 30 | 20 | 45 | 3.8 |

The student wants to add one trial that, compared with one of the existing trials, shows the effect of ball mass alone. Which trial should be added?`,
      options: [`20 cm, 10 g, 45°`, `20 cm, 20 g, 45°`, `30 cm, 10 g, 45°`, `20 cm, 15 g, 45°`],
      correctAnswer: 2,
      explanation: `The trial with 30 cm, 10 g and 45° differs from Trial 3 only in ball mass, so the pair isolates mass. The 20 cm, 10 g, 45° trial differs from Trial 1 only in angle, and the 20 cm, 20 g, 45° trial differs from Trial 3 only in arm length, so each tests a different variable. The 20 cm, 15 g, 45° trial differs from every existing trial in at least two columns.`,
    },
    {
      id: 'sedt2-q4',
      type: 'quiz' as const,
      question: `A student measured the carbon dioxide (CO2) given off by yeast in 30 minutes.

| Trial | Sugar (g) | Temperature (°C) | Yeast strain | CO2 (mL) |
|---|---|---|---|---|
| 1 | 5 | 25 | P | 12 |
| 2 | 10 | 25 | P | 21 |
| 3 | 10 | 35 | P | 34 |
| 4 | 10 | 35 | Q | 26 |

The student wants to add one trial that, compared with an existing trial, shows the effect of temperature alone for strain Q. Which trial should be added?`,
      options: [`10 g, 25°C, strain P`, `10 g, 25°C, strain Q`, `5 g, 25°C, strain Q`, `5 g, 35°C, strain Q`],
      correctAnswer: 1,
      explanation: `Trial 4 is the only strain Q trial, so copy it and change only the temperature: 10 g, 25°C, strain Q, which differs from Trial 4 in temperature alone. The 10 g, 25°C, strain P trial repeats Trial 2 and compares nothing new. The 5 g, 35°C, strain Q trial differs from Trial 4 in sugar only, so it tests sugar, and the 5 g, 25°C, strain Q trial differs from Trial 1 in strain only, so it tests strain.`,
    },
  ],
}
