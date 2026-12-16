export const lessonData = {
  topicSlug: 'act-right-triangle-trig-foundations-act',
  sections: [
    {
      id: 'rttf2-intro',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry: Foundations

**Part 2 of 2 — Finding Angles and Using the Given Formulas**

### Finding an angle

In Part 1 you knew an angle and found a side. Now you know two sides and want the angle. Use an **inverse** button: $\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$. On most calculators it is 2nd, then sin, cos or tan. Read $\\sin^{-1}(0.5)$ as "the angle whose sine is 0.5." That angle is 30°.

**Worked example 1.** A right triangle has legs 5 and 9. To the nearest degree, what is the angle across from the 5?

**Step 1.** Stand at that angle. The 5 is opposite. The 9 is adjacent.

**Step 2.** O and A go together in tangent: $\\tan\\theta = \\frac{5}{9}$.

**Step 3.** $\\theta = \\tan^{-1}\\left(\\frac{5}{9}\\right) \\approx 29^\\circ$.

Check: the smaller angle sits across from the shorter side.

### The two small angles

The two small angles of a right triangle always add to 90°. They are called **complementary**. The side opposite one of them is adjacent to the other. So the sine of one small angle equals the cosine of the other.

$$\\sin x^\\circ = \\cos(90 - x)^\\circ$$

Examples: $\\sin 25^\\circ = \\cos 65^\\circ$, and $\\cos 10^\\circ = \\sin 80^\\circ$. If one small angle has a cosine of 0.7, the other small angle has a sine of 0.7. No calculator is needed.

### Triangles without a right angle

SOH-CAH-TOA works only when there is a 90° angle. For other triangles the ACT usually prints the formula in the question. Your job is to put the right numbers in the right places. Side $a$ sits across from angle $A$, side $b$ across from angle $B$, and side $c$ across from angle $C$.

**Area:** $\\frac{1}{2}ab\\sin C$, where $C$ is the angle **between** sides $a$ and $b$.

**Worked example 2.** Two sides of a triangle are 6 and 10, and the angle between them is 30°. Since $\\sin 30^\\circ = \\frac{1}{2}$, the area is $\\frac{1}{2}(6)(10)\\left(\\frac{1}{2}\\right) = 15$.

**Law of sines:** $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. Each side goes over the sine of the angle across from it. If angle A is 50°, angle B is 70° and $a = 8$, the equation is $\\frac{8}{\\sin 50^\\circ} = \\frac{b}{\\sin 70^\\circ}$.

**Law of cosines:** $c^2 = a^2 + b^2 - 2ab\\cos C$, where $C$ is the angle between sides $a$ and $b$.

**Worked example 3.** Two sides are 4 and 6, with a 60° angle between them. Then $c^2 = 16 + 36 - 2(4)(6)\\cos 60^\\circ = 52 - 24 = 28$, so $c = \\sqrt{28} \\approx 5.3$.

### The beginner trap

The law of cosines gives $c^2$, not $c$. Take the square root at the end. In the area formula, do not forget the $\\frac{1}{2}$.`,
    },
    {
      id: 'rttf2-q1',
      type: 'quiz' as const,
      question: `A straight 15-foot board leans against a fence. The bottom of the board rests on level ground 11 feet from the fence. To the nearest degree, what angle does the board make with the ground?`,
      options: [`36°`, `43°`, `47°`, `54°`],
      correctAnswer: 1,
      explanation: `At the ground angle, the 11-foot distance touches the angle (adjacent) and the board is the hypotenuse, so the angle is $\\cos^{-1}\\left(\\frac{11}{15}\\right) \\approx 43^\\circ$. 47° uses $\\sin^{-1}$, which treats the 11 as opposite and gives the angle at the top of the board. 36° and 54° use $\\tan^{-1}$, which treats the 15-foot board as a leg.`,
    },
    {
      id: 'rttf2-q2',
      type: 'quiz' as const,
      question: `In right triangle GHK, angle H is the right angle and $\\sin G = 0.6$. What is $\\cos K$?`,
      options: [`1.67`, `0.8`, `0.6`, `0.4`],
      correctAnswer: 2,
      explanation: `G and K are the two small angles, so they are complementary. The side opposite G is the side adjacent to K, and both ratios use the same hypotenuse, so $\\cos K = \\sin G = 0.6$. 0.8 is $\\cos G$, the cosine of the same angle. 0.4 is 1 − 0.6, which is not a trig rule, and 1.67 is 1 ÷ 0.6, larger than any cosine can be.`,
    },
    {
      id: 'rttf2-q3',
      type: 'quiz' as const,
      question: `A triangular garden bed has two sides of 10 feet and 14 feet, and the angle between those sides measures 30°. Using Area = $\\frac{1}{2}ab\\sin C$, what is the area of the bed, in square feet?`,
      options: [`$35$`, `$35\\sqrt{3}$`, `$70$`, `$140$`],
      correctAnswer: 0,
      explanation: `Since $\\sin 30^\\circ = \\frac{1}{2}$, the area is $\\frac{1}{2}(10)(14)\\left(\\frac{1}{2}\\right) = 35$. 70 forgets one of the two halves. 140 only multiplies the two sides, and $35\\sqrt{3}$ uses $\\cos 30^\\circ$ in place of $\\sin 30^\\circ$.`,
    },
    {
      id: 'rttf2-q4',
      type: 'quiz' as const,
      question: `The law of cosines states that $c^2 = a^2 + b^2 - 2ab\\cos C$. Two straight paths start at a fountain. One path is 40 meters long, the other is 25 meters long, and the angle between them measures 75°. Which expression gives the straight-line distance, in meters, between the far ends of the two paths?`,
      options: [`$\\sqrt{40^2 + 25^2}$`, `$40^2 + 25^2 - 2(40)(25)\\cos 75^\\circ$`, `$\\sqrt{40^2 + 25^2 + 2(40)(25)\\cos 75^\\circ}$`, `$\\sqrt{40^2 + 25^2 - 2(40)(25)\\cos 75^\\circ}$`],
      correctAnswer: 3,
      explanation: `Put a = 40, b = 25 and C = 75° into the formula, then take the square root, because the formula gives $c^2$. The expression with no square root stops at $c^2$. The one with a plus sign adds the cosine term instead of subtracting it, and $\\sqrt{40^2 + 25^2}$ is the Pythagorean theorem, which needs a 90° angle.`,
    },
    {
      id: 'rttf2-q5',
      type: 'quiz' as const,
      question: `The law of sines states that $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. In triangle ABC, angle A measures 64°, angle B measures 38°, and side $a$, opposite angle A, is 12 units long. Which equation can be used to find side $b$, opposite angle B?`,
      options: [`$\\frac{12}{\\sin 38^\\circ} = \\frac{b}{\\sin 64^\\circ}$`, `$\\frac{12}{\\sin 64^\\circ} = \\frac{b}{\\sin 38^\\circ}$`, `$\\frac{12}{\\sin 64^\\circ} = \\frac{b}{\\sin 78^\\circ}$`, `$12 \\sin 64^\\circ = b \\sin 38^\\circ$`],
      correctAnswer: 1,
      explanation: `Each side goes over the sine of the angle across from it. Side 12 is across from 64°, and side $b$ is across from 38°, so $\\frac{12}{\\sin 64^\\circ} = \\frac{b}{\\sin 38^\\circ}$. Pairing 12 with 38° crosses the sides and angles. The angle 78° belongs to C, not B, and multiplying instead of dividing changes the rule.`,
    },
  ],
}
