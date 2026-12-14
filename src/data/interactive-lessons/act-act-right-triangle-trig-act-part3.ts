export const actRtTrigPart3Data = {
  topicSlug: 'act-right-triangle-trig-act',
  sections: [
    {
      id: 'rtt3-sines',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry

**Part 3 of 3 — Triangles Without a Right Angle**

SOH-CAH-TOA works only in right triangles. For any other triangle the ACT uses two laws, and it usually prints the formula in the question.

Naming: side $a$ is across from angle $A$, side $b$ is across from angle $B$, and side $c$ is across from angle $C$.

### Law of sines

$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$

Use it when you know **an angle and the side across from it** (a matched pair), plus one more angle.

**Worked example.** In triangle ABC, angle A measures 40°, angle B measures 60°, and $a = 10$. What is $b$?

1. Matched pair: $a = 10$ with 40°. The side you want, $b$, pairs with 60°.
2. $\\frac{10}{\\sin 40^\\circ} = \\frac{b}{\\sin 60^\\circ}$
3. $b = \\frac{10\\sin 60^\\circ}{\\sin 40^\\circ} \\approx 13.5$

**Check.** The larger angle faces the longer side.

### Find the third angle first

Sometimes the side you are given faces an angle that is not listed.

**Worked example.** In triangle ABC, angle A measures 50°, angle B measures 100°, and $c = 12$. What is $a$?

1. Side $c$ faces angle C, and $C = 180^\\circ - 50^\\circ - 100^\\circ = 30^\\circ$.
2. $\\frac{a}{\\sin 50^\\circ} = \\frac{12}{\\sin 30^\\circ}$
3. $a = \\frac{12\\sin 50^\\circ}{\\sin 30^\\circ} \\approx 18.4$

**Trap.** Pairing the 12 with the 100° angle. A side always pairs with the angle **across** from it.

### Sides named by two letters

Side AB faces the vertex whose letter is missing from its name: angle C. So in a word problem where points A and B are 500 feet apart and C is a point across a river, the 500 feet pairs with angle C.`,
    },
    {
      id: 'rtt3-q1',
      type: 'quiz' as const,
      question: 'The law of sines states that $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$. In triangle ABC, angle A measures 42°, angle C measures 68°, and side $a$ is 15 units long. Which expression gives the length of side $c$?',
      options: ['15 sin 68° ÷ sin 42°', '15 sin 42° ÷ sin 68°', '15 sin 70° ÷ sin 42°', '15 sin 68° ÷ sin 70°'],
      correctAnswer: 0,
      explanation: 'Side $a$ pairs with 42° and side $c$ pairs with 68°: 15/sin 42° = c/sin 68°, so c = 15 sin 68° ÷ sin 42°. Swapping the two sines turns the proportion upside down and gives a side shorter than 15 across from the larger angle. The expressions with 70° use angle B, which faces side $b$.',
    },
    {
      id: 'rtt3-q2',
      type: 'quiz' as const,
      question: 'The law of sines states that $\\frac{d}{\\sin D} = \\frac{e}{\\sin E} = \\frac{f}{\\sin F}$. In triangle DEF, angle D measures 55°, angle E measures 95°, and side $e$ is 20 units long. To the nearest tenth of a unit, how long is side $f$?',
      options: ['6.3', '10.0', '16.4', '39.8'],
      correctAnswer: 1,
      explanation: 'Angle F is 180° − 55° − 95° = 30°. Then f/sin 30° = 20/sin 95°, so f = 20 sin 30° ÷ sin 95° ≈ 10.0. 16.4 uses 55° and is the length of side $d$. 39.8 turns the proportion upside down, and 6.3 uses the angle measures themselves, 20(30)/95, in place of their sines.',
    },
    {
      id: 'rtt3-cosines',
      type: 'text' as const,
      content: `### Law of cosines

$$c^2 = a^2 + b^2 - 2ab\\cos C$$

Angle $C$ sits **between** sides $a$ and $b$, across from side $c$. Use this law when you know:

- two sides and the angle between them (find the third side), or
- all three sides (find an angle).

**Worked example: third side.** Two sides of a triangle are 7 and 10, and the angle between them is 50°. What is the third side?

$c^2 = 7^2 + 10^2 - 2(7)(10)\\cos 50^\\circ \\approx 149 - 90.0 = 59.0$, so $c \\approx 7.7$.

**Traps.**
- Stopping at $c^2$. Take the square root.
- Leaving off $-2ab\\cos C$. That is the Pythagorean theorem, which needs a 90° angle.
- Subtracting before multiplying: $(149 - 140)\\cos 50^\\circ$ is wrong.

For an angle larger than 90° the cosine is negative, so the last term ends up added. The calculator handles the sign.

**Worked example: an angle.** A triangle has sides 5, 6 and 7. What is the angle across from the 7?

$49 = 25 + 36 - 2(5)(6)\\cos C$, so $60\\cos C = 12$, $\\cos C = 0.2$, and $C = \\cos^{-1}(0.2) \\approx 78^\\circ$.

The side across from the angle you want goes alone on the left.

### Area from two sides and the angle between them

$$\\text{Area} = \\frac{1}{2}ab\\sin C$$

**Worked example.** Two sides of a triangle are 6 and 9, and the angle between them is 40°. Area $= \\frac{1}{2}(6)(9)\\sin 40^\\circ \\approx 17.4$.

Three more uses:

- **Backward.** If the area is given, solve for $\\sin C$, then use $\\sin^{-1}$.
- **Parallelogram.** A diagonal cuts it into two equal triangles, so its area is $ab\\sin C$.
- **Wrong angle given.** The angle must sit between the two sides. If it does not, find the angle that does (angles add to 180°).

**Trap.** Forgetting the $\\frac{1}{2}$, or using cosine. Worth knowing: $\\sin 30^\\circ = \\frac{1}{2}$.`,
    },
    {
      id: 'rtt3-q3',
      type: 'quiz' as const,
      question: 'The law of cosines states that $c^2 = a^2 + b^2 - 2ab\\cos C$. Two sides of a triangle measure 9 and 12, and the angle between them measures 75°. To the nearest tenth, what is the length of the third side?',
      options: ['13.0', '14.0', '15.0', '16.8'],
      correctAnswer: 0,
      explanation: 'c² = 81 + 144 − 2(9)(12) cos 75° ≈ 225 − 55.9 = 169.1, so c ≈ 13.0. 15.0 leaves off the cosine term, which is the Pythagorean theorem and needs a right angle. 16.8 adds the term, and 14.0 forgets the 2 in 2ab.',
    },
    {
      id: 'rtt3-q4',
      type: 'quiz' as const,
      question: 'A triangular sail has two edges of length 7 meters and 10 meters, and the angle between those edges measures 65°. Using Area = $\\frac{1}{2}ab\\sin C$, what is the area of the sail to the nearest tenth of a square meter?',
      options: ['14.8', '31.7', '35.0', '63.4'],
      correctAnswer: 1,
      explanation: 'Area = (1/2)(7)(10) sin 65° = 35 sin 65° ≈ 31.7 square meters. 63.4 forgets the 1/2, and 14.8 uses cos 65° in place of sin 65°. 35.0 leaves out the sine, which would be right only if the edges met at a right angle.',
    },
  ],
}
