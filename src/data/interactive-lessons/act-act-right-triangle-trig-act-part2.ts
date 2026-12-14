export const actRtTrigPart2Data = {
  topicSlug: 'act-right-triangle-trig-act',
  sections: [
    {
      id: 'rtt2-angles',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry

**Part 2 of 3 — Finding Angles and Real-World Setups**

### Inverse trig finds the angle

When you know two sides and want the **angle**, use an inverse function on the same ratio.

If $\\sin\\theta = k$, then $\\theta = \\sin^{-1}(k)$, and the same goes for $\\cos^{-1}$ and $\\tan^{-1}$. Read $\\sin^{-1}$ as "the angle whose sine is". It does not mean 1 divided by sine.

**Worked example.** A 13-foot ramp rises 4 feet. To the nearest degree, what angle does the ramp make with the ground?

1. At the ground angle, the 4-foot rise is opposite and the 13-foot ramp is the hypotenuse.
2. Opposite and hypotenuse: $\\sin\\theta = \\frac{4}{13}$.
3. $\\theta = \\sin^{-1}\\left(\\frac{4}{13}\\right) \\approx 18^\\circ$.

**Trap.** $\\cos^{-1}\\left(\\frac{4}{13}\\right) \\approx 72^\\circ$ is the angle at the top of the ramp. Check: the smaller angle faces the shorter side.

### Complementary angles: sin x = cos(90° − x)

The two acute angles of a right triangle add to 90°. The leg opposite one of them is the leg adjacent to the other, so the sine of one equals the cosine of the other.

$$\\sin x^\\circ = \\cos(90 - x)^\\circ$$

**Worked example 1.** $\\sin 20^\\circ = \\cos 70^\\circ$. In right triangle ABC with the right angle at C, if $\\cos B = 0.31$, then $\\sin A = 0.31$.

**Worked example 2.** If $\\sin(2x)^\\circ = \\cos(x + 30)^\\circ$ and both angles are acute, what is $x$? A sine equals a cosine when the angles **add to 90°**: $2x + x + 30 = 90$, so $x = 20$.

**Trap.** Setting the two angles equal ($2x = x + 30$) gives 30.`,
    },
    {
      id: 'rtt2-q1',
      type: 'quiz' as const,
      question: 'A straight wire is attached to a vertical pole at a point 24 feet above level ground and is anchored to the ground 10 feet from the base of the pole. To the nearest degree, what angle does the wire make with the ground?',
      options: ['23°', '25°', '65°', '67°'],
      correctAnswer: 3,
      explanation: 'At the ground angle, the 24-foot height is opposite and the 10-foot distance is adjacent, so the angle is $\\tan^{-1}\\left(\\frac{24}{10}\\right) \\approx 67^\\circ$. 23° is $\\tan^{-1}\\left(\\frac{10}{24}\\right)$, the angle the wire makes with the pole. 25° and 65° come from $\\sin^{-1}$ and $\\cos^{-1}$ of $\\frac{10}{24}$, which treat the 24-foot height as a hypotenuse.',
    },
    {
      id: 'rtt2-q2',
      type: 'quiz' as const,
      question: 'Which of the following is equal to cos 18°?',
      options: ['sin 18°', 'cos 72°', 'sin 72°', '1 − sin 18°'],
      correctAnswer: 2,
      explanation: 'The cosine of an angle equals the sine of its complement, and 90° − 18° = 72°, so cos 18° = sin 72°. sin 18° keeps the angle and changes only the function, and cos 72° changes the angle but keeps the function; both equal about 0.31, while cos 18° is about 0.95. Subtracting from 1 is not a trig relationship.',
    },
    {
      id: 'rtt2-elev',
      type: 'text' as const,
      content: `### Angles of elevation and depression

Both are measured from a **horizontal** line at the observer's eye. Elevation looks **up** from it. Depression looks **down** from it.

### Elevation

From a point on level ground 60 feet from the base of a tower, the angle of elevation to the top is 40°. How tall is the tower?

The height is opposite the angle and the 60 feet is adjacent, so use tangent: $h = 60\\tan 40^\\circ \\approx 50.3$ feet.

**Eye height.** If the 40° is measured from eyes 5 feet above the ground, the triangle starts at eye level. Add the 5 feet at the end: 55.3 feet.

### Depression

The horizontal line at the top and the ground are parallel, so the angle of depression at the top **equals** the angle of elevation at the bottom. Move the angle down to the ground end.

**Worked example.** From the top of a 90-foot lighthouse, the angle of depression to a boat is 15°. How far is the boat from the base of the lighthouse?

1. Put the 15° at the boat.
2. From the boat, the 90-foot lighthouse is opposite and the distance $d$ is adjacent.
3. $\\tan 15^\\circ = \\frac{90}{d}$, so $d = \\frac{90}{\\tan 15^\\circ} \\approx 336$ feet.

**Trap.** Placing the 15° between the lighthouse and the line of sight measures from the vertical. That gives 90 tan 15° ≈ 24 feet.

### Two triangles, one shared side

An antenna stands on the roof of a building. From a point 100 feet from the building, the angle of elevation to the roof is 35° and to the top of the antenna is 42°. How tall is the antenna?

Both right triangles share the 100-foot leg. Find each height and subtract:

$$100\\tan 42^\\circ - 100\\tan 35^\\circ \\approx 90.0 - 70.0 = 20.0 \\text{ feet}$$

**Trap.** Subtract the lengths, never the angles. 100 tan 7° ≈ 12.3 is wrong. The same rule covers two objects on the ground seen from one height: find each distance, then subtract.`,
    },
    {
      id: 'rtt2-q3',
      type: 'quiz' as const,
      question: 'From the top of a 200-foot cliff, the angle of depression to a boat on the water is 24°. To the nearest foot, what is the horizontal distance from the base of the cliff to the boat?',
      options: ['89', '183', '449', '492'],
      correctAnswer: 2,
      explanation: 'Move the 24° angle to the boat. The 200-foot cliff is opposite and the distance is adjacent, so tan 24° = 200/d and d = 200 ÷ tan 24° ≈ 449 feet. 89 comes from 200 tan 24°, which measures the angle from the vertical cliff. 492 is 200 ÷ sin 24°, the length of the line of sight, not the horizontal distance.',
    },
    {
      id: 'rtt2-q4',
      type: 'quiz' as const,
      question: 'A surveyor sets an instrument 5 feet above level ground at a point 80 feet from a building. The angle of elevation from the instrument to the top of the building is 42°. To the nearest foot, how tall is the building?',
      options: ['67', '72', '77', '94'],
      correctAnswer: 2,
      explanation: 'The part of the building above the instrument is 80 tan 42° ≈ 72 feet, and adding the 5-foot instrument height gives 77 feet. 72 leaves out the instrument height, and 67 subtracts it. 94 divides by tan 42° before adding 5, which treats the 80 feet as the side opposite the angle.',
    },
  ],
}
