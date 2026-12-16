export const lessonData = {
  topicSlug: 'act-right-triangle-trig-foundations-act',
  sections: [
    {
      id: 'rttf1-intro',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry: Foundations

**Part 1 of 2 — Naming the Sides and Finding a Side**

Trigonometry ("trig") connects the angles of a right triangle to the lengths of its sides. A **right triangle** has one 90° angle, often drawn as a small square in the corner.

### The three side names

Pick one of the two smaller angles. Call it your angle. Now each side gets a name.

- **Hypotenuse:** the side across from the 90° angle. It is always the longest side.
- **Opposite:** the side across from your angle. It does not touch your angle.
- **Adjacent:** the side that touches your angle and is not the hypotenuse.

### SOH-CAH-TOA

Three ratios (fractions) use these names. The word SOH-CAH-TOA helps you remember them.

| Ratio | Fraction | Memory aid |
|---|---|---|
| sine (sin) | opposite ÷ hypotenuse | SOH |
| cosine (cos) | adjacent ÷ hypotenuse | CAH |
| tangent (tan) | opposite ÷ adjacent | TOA |

**Worked example 1.** In right triangle ABC, the right angle is at C. AC = 6, BC = 8, and AB = 10. What is $\\tan A$?

**Step 1.** Stand at angle A. The hypotenuse is AB = 10, across from the right angle.

**Step 2.** The side that does not touch A is BC = 8. It is the opposite side.

**Step 3.** The side that touches A and is not the hypotenuse is AC = 6. It is the adjacent side.

**Step 4.** Tangent is opposite over adjacent: $\\tan A = \\frac{8}{6} = \\frac{4}{3}$.

### Finding a missing side

When you know one angle and one side, trig finds another side.

1. Label the side you know and the side you want: O, A or H.
2. Pick the ratio that uses exactly those two letters.
3. Write the equation and solve it with a calculator in **degree mode**.

**Worked example 2.** A 16-foot wire runs from the top of a pole to the ground and makes a 60° angle with the ground. How tall is the pole?

**Step 1.** The wire is the hypotenuse, so H = 16. The pole is across from the 60° angle, so it is opposite (O).

**Step 2.** O and H go together in sine.

**Step 3.** $\\sin 60^\\circ = \\frac{h}{16}$. Multiply both sides by 16: $h = 16\\sin 60^\\circ \\approx 13.9$ feet.

If the answer choices are expressions, stop at 16 sin 60°.

### Angle of elevation

The **angle of elevation** is the angle you look up from flat ground.

**Worked example 3.** You stand 50 feet from a building. The angle of elevation to the top is 35°. The height is opposite the angle, and the 50 feet is adjacent. O and A go together in tangent: $h = 50\\tan 35^\\circ \\approx 35.0$ feet.

### The beginner trap

Opposite and adjacent depend on which angle you stand at. A side that is opposite one small angle is adjacent to the other. Always mark your angle first, then name the sides. Check your answer: a leg is always shorter than the hypotenuse.`,
    },
    {
      id: 'rttf1-q1',
      type: 'quiz' as const,
      question: `In right triangle MNP, the right angle is at N. MN = 28, NP = 45, and MP = 53. What is $\\sin P$?`,
      options: [`$\\frac{28}{45}$`, `$\\frac{45}{53}$`, `$\\frac{53}{28}$`, `$\\frac{28}{53}$`],
      correctAnswer: 3,
      explanation: `Stand at P. The side that does not touch P is MN = 28 (opposite), and the hypotenuse is MP = 53, so $\\sin P = \\frac{28}{53}$. $\\frac{45}{53}$ uses the adjacent side NP, which gives $\\cos P$. $\\frac{28}{45}$ is $\\tan P$, and $\\frac{53}{28}$ turns the sine upside down, which makes it greater than 1.`,
    },
    {
      id: 'rttf1-q2',
      type: 'quiz' as const,
      question: `A kite flies on a straight string 50 meters long. The string makes a 40° angle with the horizontal at the person's hand. Which expression gives the height of the kite above the person's hand, in meters?`,
      options: [`50 cos 40°`, `50 tan 40°`, `50 sin 40°`, `50 ÷ sin 40°`],
      correctAnswer: 2,
      explanation: `The string is the hypotenuse, and the height is across from the 40° angle, so it is opposite. O and H call for sine: the height is 50 sin 40°. 50 cos 40° is the horizontal distance, the side that touches the angle. 50 ÷ sin 40° is longer than the string itself, and 50 tan 40° treats the string as a leg.`,
    },
    {
      id: 'rttf1-q3',
      type: 'quiz' as const,
      question: `A tent rope 12 feet long runs in a straight line from the top of a vertical tent pole to a stake in level ground. The rope makes a 55° angle with the ground. To the nearest tenth of a foot, how far is the stake from the base of the pole?`,
      options: [`6.9`, `9.8`, `17.1`, `20.9`],
      correctAnswer: 0,
      explanation: `The rope is the hypotenuse, and the ground distance touches the 55° angle, so it is adjacent. A and H call for cosine: 12 cos 55° ≈ 6.9 feet. 9.8 uses sine and gives the height of the pole. 17.1 uses tangent and 20.9 divides by cos 55°; both give a distance longer than the rope.`,
    },
    {
      id: 'rttf1-q4',
      type: 'quiz' as const,
      question: `A drone hovers directly above a marker on a flat field. A student stands 25 meters from the marker and measures the angle of elevation to the drone, from ground level, as 32°. To the nearest meter, how high is the drone?`,
      options: [`13`, `16`, `21`, `40`],
      correctAnswer: 1,
      explanation: `The height is across from the 32° angle (opposite), and the 25 meters touches the angle (adjacent). O and A call for tangent: 25 tan 32° ≈ 15.6, or 16 meters. 13 and 21 come from 25 sin 32° and 25 cos 32°, which treat the 25-meter ground distance as the hypotenuse. 40 divides by tan 32° instead of multiplying.`,
    },
    {
      id: 'rttf1-q5',
      type: 'quiz' as const,
      question: `In right triangle JKL, angle L is the right angle. The legs measure JL = 20 and KL = 21, and the hypotenuse JK = 29. What is $\\tan J$?`,
      options: [`$\\frac{20}{29}$`, `$\\frac{21}{29}$`, `$\\frac{20}{21}$`, `$\\frac{21}{20}$`],
      correctAnswer: 3,
      explanation: `Stand at angle J. The side across from it is KL = 21, and the leg next to it is JL = 20, so $\\tan J = \\frac{21}{20}$. Turning it over gives $\\tan K$, which is $\\frac{20}{21}$. The fractions with 29 use the hypotenuse, so they are $\\sin J$ and $\\cos J$.`,
    },
  ],
}
