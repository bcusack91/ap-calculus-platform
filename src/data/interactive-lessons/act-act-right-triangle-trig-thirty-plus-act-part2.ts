export const lessonData = {
  topicSlug: 'act-right-triangle-trig-thirty-plus-act',
  sections: [
    {
      id: 'rttt2-angles',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry: 30+

**Part 2 of 3 — Angle Equations and Offset Triangles**

### Complementary angles in equations

Reminder: $\\sin x^\\circ = \\cos(90 - x)^\\circ$. When an equation sets the sine of one expression equal to the cosine of another, and both angles are acute, the two angles **add to 90°**.

**Worked example.** For a value of $x$ that makes both angles acute, $\\sin(3x - 10)^\\circ = \\cos(2x + 25)^\\circ$. What is $x$?

$(3x - 10) + (2x + 25) = 90$, so $5x + 15 = 90$ and $x = 15$. Check: the angles are 35° and 55°, both acute.

**Traps.** Setting the angles equal: $3x - 10 = 2x + 25$ gives $x = 35$, and then both angles are 95°, not even acute. Making the angles add to 180°. Always check that both angles come out acute.

**Contrast.** The same function on both sides, such as $\\sin A = \\sin B$ with both angles acute, means the angles are **equal**, not complementary.

### Triangles that start above the ground

An angle of elevation is measured from the observer's eye, so the right triangle starts at eye level, or at a balcony, a roof or a cliff top. Its vertical leg is the **difference** of the two heights.

**Worked example.** From a window 30 feet above level ground, a person looks up at the top of a 75-foot building that stands 120 feet away, measured horizontally. To the nearest degree, what is the angle of elevation?

1. Vertical leg: 75 − 30 = 45 feet. Horizontal leg: 120 feet.
2. $\\theta = \\tan^{-1}\\left(\\frac{45}{120}\\right) \\approx 20.6^\\circ$, about 21°.

**Traps.** Using the full 75 feet gives 32°. Adding the 30 gives 41°. The other acute angle, 69°, is measured from the vertical. When the angle is given and a height is asked for, add the starting height back at the end.`,
    },
    {
      id: 'rttt2-q1',
      type: 'quiz' as const,
      question: `Angles of $(2k + 12)^\\circ$ and $(3k - 2)^\\circ$ are both acute, and the cosine of the first angle equals the sine of the second. What is the value of $k$?`,
      options: [`34`, `20`, `16`, `14`],
      correctAnswer: 2,
      explanation: `A cosine equals a sine when the acute angles add to 90°: $(2k + 12) + (3k - 2) = 90$, so $5k + 10 = 90$ and $k = 16$, giving angles of 44° and 46°. 14 sets the two angles equal. 34 makes them add to 180°, and 20 moves the 10 to the wrong side ($5k = 100$).`,
    },
    {
      id: 'rttt2-q2',
      type: 'quiz' as const,
      question: `A person standing on a balcony has eyes 24 feet above level ground. They look up at the top of a 90-foot tower that is 150 feet away, measured horizontally. To the nearest degree, what is the angle of elevation from the person's eyes to the top of the tower?`,
      options: [`24°`, `26°`, `31°`, `37°`],
      correctAnswer: 0,
      explanation: `The triangle starts at eye level, so its vertical leg is 90 − 24 = 66 feet and its horizontal leg is 150 feet: $\\tan^{-1}\\left(\\frac{66}{150}\\right) \\approx 24^\\circ$. 31° uses the whole 90 feet, and 37° adds the 24 feet instead of subtracting it. 26° uses $\\sin^{-1}$, which treats the 150-foot horizontal distance as the hypotenuse.`,
    },
    {
      id: 'rttt2-two',
      type: 'text' as const,
      content: `### Two triangles from one point

When one observer sees two things, or two observers see one thing, draw both right triangles and find the side they share. Compute each unknown length separately, then combine **lengths**, never angles.

| Setup | Shared side | Combine |
|---|---|---|
| Two objects on the same side, seen from one height | the height | subtract distances |
| Two objects on opposite sides | the height | add distances |
| Look up to one top and down to its base | the horizontal distance | add heights |

**Worked example.** From the top of a 50-meter tower, the angles of depression to two cars on opposite sides of the tower are 30° and 45°. The cars and the base of the tower lie on one straight, level road. How far apart are the cars?

1. Move each angle of depression down to its car (alternate interior angles).
2. Each distance is adjacent to its angle, with the 50-meter height opposite: $\\frac{50}{\\tan 30^\\circ} \\approx 86.6$ and $\\frac{50}{\\tan 45^\\circ} = 50$.
3. The cars are on opposite sides, so add: about 136.6 meters.

**Traps.** Subtracting gives 36.6, the answer for two cars on the same side. Using the 15° difference of the angles in a single triangle has no meaning, because no right triangle contains that 15° angle with a known side.

### A length that stays the same

A ladder sliding down a wall keeps its length: it is the hypotenuse of both triangles. Find the before and after positions separately, then subtract. If one position is given by a height instead of an angle, the Pythagorean theorem finds the other leg. Read the question for which change it wants: the drop of the top, or the slide of the foot.`,
    },
    {
      id: 'rttt2-q3',
      type: 'quiz' as const,
      question: `From the roof of a 60-foot building, the angle of elevation to the top of a taller building across a street is 28°, and the angle of depression to the base of the taller building is 40°. The ground is level. To the nearest foot, how tall is the taller building?`,
      options: [`149`, `98`, `87`, `38`],
      correctAnswer: 1,
      explanation: `The angle of depression to the base gives the street width: 60 ÷ tan 40° ≈ 71.5 feet. The taller building rises 71.5 tan 28° ≈ 38 feet above the roof, so it is 60 + 38 = 98 feet tall. 38 stops at the part above the roof. 87 uses 60 tan 40° for the width, measuring the 40° from the vertical, and 149 combines the angles into 60 tan 68°.`,
    },
    {
      id: 'rttt2-q4',
      type: 'quiz' as const,
      question: `A 20-foot ladder leans against a vertical wall with its top 18 feet above level ground. The foot of the ladder slides away from the wall until the ladder makes a 50° angle with the ground. To the nearest tenth of a foot, how far did the foot of the ladder slide?`,
      options: [`2.7`, `4.1`, `6.6`, `12.9`],
      correctAnswer: 1,
      explanation: `At first the foot is $\\sqrt{20^2 - 18^2} = \\sqrt{76} \\approx 8.7$ feet from the wall; afterward it is 20 cos 50° ≈ 12.9 feet away, so it slid about 4.1 feet. 12.9 is the new distance, not the change. 2.7 is how far the top dropped (18 − 20 sin 50°), and 6.6 uses 20 sin 50°, the new height on the wall, as the new distance.`,
    },
  ],
}
