export const lessonData = {
  topicSlug: 'act-science-background-knowledge-thirty-plus-act',
  sections: [
    {
      id: 'sbkt3-forces',
      type: 'text' as const,
      content: `# Science Background Knowledge: 30+

**Part 3 of 3 — Physics: Balanced Forces, Weight and Circuits**

Reminder: net force = mass × acceleration; weight = mass × g, where g is the gravity of the planet.

### Constant velocity means balanced forces

**Constant velocity** (steady speed in a straight line) means zero acceleration, so the **net force is zero** and the forces along the motion cancel exactly. This holds whether the object moves up, down or sideways, fast or slow. Forces are unbalanced only while the object speeds up, slows down or turns.

**Worked example.** An elevator car with a weight of 8,000 N moves **down** at a steady 2 m/s. *What is the upward pull of its cable?*

The speed is steady, so the forces balance: the cable pulls up with exactly **8,000 N**. The trap says "less than 8,000 N, because it is going down". Moving down does not need a leftover downward force. That would make the car speed up. The same trap in reverse says a rising load needs a pull greater than its weight.

### Mass stays, weight changes

**Mass** (kg) is the amount of matter and is the same everywhere. **Weight** (N) is the pull of gravity, mass × g, and changes from planet to planet. Hard items often give the weight first. Divide by Earth's g to get the mass, then multiply by the new g. Shortcut: weight scales by the ratio of the g values, and mass never scales.

**Worked example.** A probe weighs 600 N on Earth (g = 10 m/s²). *What are its mass and weight on a moon where g = 2 m/s²?*

Mass = 600 ÷ 10 = **60 kg**, everywhere. Weight on the moon = 60 × 2 = **120 N**, one-fifth of 600 N. The traps: shrinking the mass to 12 kg along with the weight, or keeping 600 N.`,
    },
    {
      id: 'sbkt3-q1',
      type: 'quiz' as const,
      question: `A crane lifts a 400 kg steel beam straight up at a steady speed of 0.5 m/s. The beam's weight is 4,000 N. Air resistance on the beam is too small to matter.

While the beam rises at this steady speed, the upward pull of the cable on the beam is:`,
      options: [
        `less than 4,000 N, because the beam moves slowly`,
        `0 N, because the beam is not speeding up at all`,
        `exactly 4,000 N, because the forces balance`,
        `more than 4,000 N, because the beam is rising`,
      ],
      correctAnswer: 2,
      explanation: `A steady speed in a straight line means zero acceleration, so the net force is zero and the cable's pull exactly balances the 4,000 N weight. "More than 4,000 N" assumes that upward motion needs a leftover upward force, which would instead make the beam speed up. "0 N" mistakes a zero net force for a zero cable force, and a slow speed says nothing about the size of the forces.`,
    },
    {
      id: 'sbkt3-q2',
      type: 'quiz' as const,
      question: `The table gives the acceleration due to gravity at the surface of two planets.

| Planet | Acceleration due to gravity (m/s²) |
|---|---|
| Earth | 10 |
| Planet K | 4 |

A rover weighs 1,800 N on Earth. On the surface of Planet K, the rover's mass and weight are:`,
      options: [`180 kg and 720 N`, `72 kg and 720 N`, `180 kg and 1,800 N`, `72 kg and 288 N`],
      correctAnswer: 0,
      explanation: `The rover's mass is 1,800 ÷ 10 = 180 kg on any planet, and its weight on Planet K is 180 × 4 = 720 N. "72 kg and 720 N" shrinks the mass along with the weight, and "72 kg and 288 N" shrinks the mass and then multiplies by Planet K's gravity again. "180 kg and 1,800 N" keeps the Earth weight, as if weight did not depend on gravity.`,
    },
    {
      id: 'sbkt3-circuits',
      type: 'text' as const,
      content: `### Series: one path, one current

In a **series** circuit every charge passes through every part, so the current is the **same at every point**, whatever the order of the parts. Bulbs do not use up current. They turn electrical energy into light and heat while the charge keeps flowing.

Brightness is not a current meter. Two different bulbs in series carry the same current, and the one with the **greater resistance** glows **brighter**, because more energy is converted there each second.

**Worked example.** A battery, a meter, a dim Bulb A and a bright Bulb B form one loop. The meter, placed before Bulb A, reads 0.3 A. *What is the current through Bulb B?*

One path, so **0.3 A**. The traps: "less, because Bulb A used some up" and "more, because Bulb B is brighter".

### Parallel: branches add

In a **parallel** circuit the current splits at a junction and rejoins at the next one.
- Current through the battery = the **sum** of the branch currents.
- Each branch gets the full battery voltage, so its current does not depend on how many other branches there are.
- Adding a branch therefore **raises** the battery current. Removing one lowers it, and the other bulbs stay lit at the same brightness.

**Worked example.** Three identical bulbs are wired in parallel, and each branch carries 0.2 A. *What is the battery current, and what happens if one bulb is unscrewed?*

The battery current is 0.2 + 0.2 + 0.2 = **0.6 A**. With one bulb removed, each remaining branch still carries 0.2 A, and the battery current drops to **0.4 A**. The trap treats the battery current as fixed and splits it among however many bulbs remain.`,
    },
    {
      id: 'sbkt3-q3',
      type: 'quiz' as const,
      question: `A student connected a battery, Bulb X and Bulb Y in series in a single loop. The two bulbs were different models, and Bulb Y glowed much more brightly than Bulb X. A meter placed between the battery and Bulb X read 0.30 A.

The current through Bulb Y was:`,
      options: [
        `less than 0.30 A, because Bulb X uses some up`,
        `exactly 0.30 A, because there is only one path`,
        `more than 0.30 A, because Bulb Y is brighter`,
        `0.15 A, because the two bulbs share the current`,
      ],
      correctAnswer: 1,
      explanation: `A series circuit has a single path, so the same 0.30 A passes through Bulb X and Bulb Y. The difference in brightness comes from their different resistances, not from different currents, so "more than 0.30 A" reads brightness as current. "Less than 0.30 A" and "0.15 A" both treat a bulb as using up current, which bulbs do not do.`,
    },
    {
      id: 'sbkt3-q4',
      type: 'quiz' as const,
      question: `Two identical bulbs were connected in parallel to a battery, each on its own branch, and each branch carried a current of 0.25 A. A third identical bulb was then connected to the same battery on a new, separate branch.

The current through the battery is now:`,
      options: [`about 0.17 A`, `0.25 A`, `0.50 A`, `0.75 A`],
      correctAnswer: 3,
      explanation: `Each parallel branch gets the full battery voltage, so each of the three branches carries 0.25 A, and the battery current is their sum: 0.75 A. 0.50 A assumes the battery current stays fixed when a branch is added, and "about 0.17 A" splits that fixed 0.50 A three ways. 0.25 A is the current in one branch, not through the battery.`,
    },
  ],
}
