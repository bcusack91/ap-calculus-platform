export const actSciEvaluatePart3Data = {
  topicSlug: 'act-science-evaluating-hypotheses-act',
  sections: [
    {
      id: 'seh3-newinfo',
      type: 'text' as const,
      content: `# Evaluating Hypotheses & Conclusions

**Part 3 of 3 — New Information and Two-Part Claims**

Harder questions add a new finding or a new rule.

### A new finding

The stem says "Suppose a later trial showed..." and asks whether this supports or weakens a hypothesis. Ask what the hypothesis **predicts** for the new situation, then compare: a match **supports** it, and the opposite **weakens** it.

**Worked example.** A student hypothesizes that the leaves of plant species P fold shut only because of darkness. Plants in a dark room at 22°C folded their leaves, and plants in a lit room at 22°C did not. Suppose a later trial finds that plants in a **lit** room cooled to 8°C also folded their leaves. Does this finding support the hypothesis?

- Yes; the leaves folded when the plants were cooled.
- Yes; the leaves stayed open in the lit room at 22°C.
- No; the leaves folded even though the room was lit.
- No; the leaves folded in the dark room at 22°C.

The hypothesis predicts open leaves whenever there is light. The new plants folded in light, so cold can also cause folding: **No**, for the reason in the third choice.

### A new rule

The stem gives a definition to apply to the table. **Worked example.** "A material is a good insulator if less than 5 units of heat pass through it per minute. Material X let 7 units through. Is X a good insulator?" Compare with the cutoff: 7 is not less than 5, so **No**. If the rule is about a ratio ("more than 50 times its mass"), divide first.

### The trap: answering from the old data

The answer turns on the **new** fact. A choice that quotes a true result from the original table but ignores the new finding or rule is a trap.`,
    },
    {
      id: 'seh3-q1',
      type: 'quiz' as const,
      question: `A student hypothesizes that mold can grow on bread only when light is present. In her first test, slices of bread kept under a lamp at 24°C grew mold within 5 days. Suppose a later test finds that slices sealed in a dark box at 24°C also grew mold within 5 days. This new finding:`,
      options: [
        `weakens the hypothesis, because mold grew without any light.`,
        `weakens the hypothesis, because mold grew under the lamp.`,
        `supports the hypothesis, because mold grew in both tests.`,
        `supports the hypothesis, because both tests were run at 24°C.`,
      ],
      correctAnswer: 0,
      explanation: `The hypothesis predicts no mold in the dark, and the new slices grew mold in the dark, so the finding weakens it. Mold under the lamp is the old result, which agrees with the hypothesis. Mold in both tests is exactly the problem for a hypothesis that says light is required, and the shared temperature only shows the tests were fair, not that light matters.`,
    },
    {
      id: 'seh3-q2',
      type: 'quiz' as const,
      question: `A soil is classified as well drained if 100 mL of water passes through a 10 cm column of the soil in less than 60 seconds.

| Soil | Time for 100 mL to pass through (s) |
|---|---|
| P | 35 |
| Q | 58 |
| R | 75 |
| S | 140 |

A student claims that Soil R is well drained. Is the claim correct?`,
      options: [
        `Yes; Soil R drained in less time than Soil S did.`,
        `Yes; Soil R drained in 75 s, which is less than 100.`,
        `No; Soil R took 75 s, which is more than 60 s.`,
        `No; Soil R took more time to drain than Soil S did.`,
      ],
      correctAnswer: 2,
      explanation: `The rule sets the cutoff at 60 seconds, and Soil R took 75 s, so it is not well drained. Draining faster than Soil S is true but is not the test the definition sets. Comparing 75 with 100 mixes up the volume of water (100 mL) with the time limit, and Soil R took less time than Soil S, not more.`,
    },
    {
      id: 'seh3-twopart',
      type: 'text' as const,
      content: `### Claims with two parts

A claim joined by "and" or "both" is supported only if **every part** is true. Check the parts one at a time.

**Worked example.**

| Alloy | Density (g/cm³) | Melting point (°C) |
|---|---|---|
| R | 4.5 | 900 |
| S | 7.8 | 650 |

A student claims that Alloy S is both denser than Alloy R and has a higher melting point. Do the data support the claim?

- Yes; Alloy S has the greater density and melting point.
- Yes; Alloy S has the greater density of the two alloys.
- No; Alloy S is denser but has the lower melting point.
- No; Alloy S has the lower density and melting point.

First half: 7.8 is greater than 4.5, so S is denser. True. Second half: 650 is less than 900. False. One false part sinks the claim: **No**, for the reason in the third choice. The second choice is the trap: a true reason for half of the claim.

Likewise, a claim about "both experiments" fails if it holds in only one.

### Claims with a number in them

"At least twice as great" and "cut in half" need a quick mental check, not a glance at the trend.

**Worked example.** A reaction's rate was 12 units at 20°C and 26 units at 40°C. A student claims the rate at 40°C was more than twice the rate at 20°C. Twice 12 is 24, and 26 is greater than 24, so the claim is supported. A rate of 22 would still be an increase, but the claim would fail.

### The trap: "it went up" is not "it doubled"

"Yes; the value increased" is a true reason for a weaker claim. When the claim names an amount, the right direction is not enough. Also check **which rows** the claim is about: "each time the length doubled" compares 1 m with 2 m and 2 m with 4 m, not 2 m with 3 m.`,
    },
    {
      id: 'seh3-q3',
      type: 'quiz' as const,
      question: `A student tested two brands of paper towel.

| Brand | Water absorbed by one sheet (mL) | Force needed to tear a wet sheet (N) |
|---|---|---|
| J | 42 | 6 |
| K | 35 | 9 |

The student claims that Brand J both absorbs more water and is stronger when wet than Brand K. Do the data support this claim?`,
      options: [
        `Yes; Brand J absorbed more and took more force to tear.`,
        `No; Brand J absorbed more but took less force to tear.`,
        `No; Brand J absorbed less and took less force to tear.`,
        `Yes; Brand J absorbed 42 mL, the larger of the two volumes.`,
      ],
      correctAnswer: 1,
      explanation: `Brand J absorbed more water (42 mL against 35 mL), but a wet sheet of J tore at 6 N while K held until 9 N, so J is weaker when wet. One part of the claim is false, so the claim is not supported. The "Yes" choice that cites 42 mL checks only the first half, and the choices that say J took more force or absorbed less misread the table.`,
    },
    {
      id: 'seh3-q4',
      type: 'quiz' as const,
      question: `A student connected wires of the same metal and thickness, but different lengths, to a battery and measured the current.

| Wire length (m) | Current (A) |
|---|---|
| 1 | 0.60 |
| 2 | 0.30 |
| 3 | 0.20 |
| 4 | 0.15 |

The student claims that each time the length of the wire doubled, the current was cut in half. Do the data support this claim?`,
      options: [
        `No; the current fell by 0.30 A, then 0.10 A, then 0.05 A.`,
        `No; the current at 3 m was not half the current at 2 m.`,
        `Yes; the current fell by the same amount with each meter.`,
        `Yes; the current halved from 1 m to 2 m and from 2 m to 4 m.`,
      ],
      correctAnswer: 3,
      explanation: `The doublings in the table are 1 m to 2 m (0.60 A to 0.30 A) and 2 m to 4 m (0.30 A to 0.15 A), and the current halved both times, so the claim is supported. Going from 2 m to 3 m is not a doubling, so that comparison does not test the claim. The unequal drops are true but are what halving looks like, and the current did not fall by the same amount with each meter.`,
    },
  ],
}
