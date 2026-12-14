export const actRtTrigPart1Data = {
  topicSlug: 'act-right-triangle-trig-act',
  sections: [
    {
      id: 'rtt1-ratios',
      type: 'text' as const,
      content: `# Right-Triangle Trigonometry

**Part 1 of 3 — SOH-CAH-TOA: Ratios and Sides**

### The three ratios

| Ratio | Sides | Memory aid |
|---|---|---|
| $\\sin\\theta$ | opposite ÷ hypotenuse | **SOH** |
| $\\cos\\theta$ | adjacent ÷ hypotenuse | **CAH** |
| $\\tan\\theta$ | opposite ÷ adjacent | **TOA** |

The sides only get their names after you choose the angle you are standing at.

- **Hypotenuse:** across from the right angle. It is the longest side.
- **Opposite:** the leg that does **not** touch your angle.
- **Adjacent:** the leg that **does** touch your angle.

### Worked example: read a ratio

In right triangle ABC, the right angle is at C, AC = 5, BC = 12, and AB = 13. What is $\\cos B$?

1. Stand at B. The leg that touches B is BC = 12, so it is adjacent.
2. The hypotenuse is AB = 13.
3. $\\cos B = \\frac{12}{13}$.

**Trap.** $\\frac{5}{13}$ is $\\cos A$. The same leg is opposite one acute angle and adjacent to the other, so mark the angle before you label anything.

### One ratio gives the whole triangle

A ratio tells you two sides. The Pythagorean theorem gives the third, and then you can write any other ratio.

**Worked example.** In a right triangle, $\\sin\\theta = \\frac{7}{25}$. What is $\\tan\\theta$?

1. Label the opposite leg 7 and the hypotenuse 25.
2. Adjacent leg: $\\sqrt{25^2 - 7^2} = \\sqrt{576} = 24$.
3. $\\tan\\theta = \\frac{7}{24}$.

**Trap.** The numbers in a ratio show the shape, not always the real lengths. If the hypotenuse were really 50, every side would double: 14, 48, 50.`,
    },
    {
      id: 'rtt1-q1',
      type: 'quiz' as const,
      question: 'In right triangle ABC, the right angle is at C, AC = 21, BC = 20, and AB = 29. What is $\\sin A$?',
      options: ['$\\frac{20}{21}$', '$\\frac{20}{29}$', '$\\frac{21}{29}$', '$\\frac{29}{20}$'],
      correctAnswer: 1,
      explanation: 'From angle A, the leg that does not touch A is BC = 20 and the hypotenuse is AB = 29, so $\\sin A = \\frac{20}{29}$. $\\frac{21}{29}$ uses the leg that touches A, which gives $\\cos A$. $\\frac{20}{21}$ is $\\tan A$, and $\\frac{29}{20}$ turns the sine upside down.',
    },
    {
      id: 'rtt1-q2',
      type: 'quiz' as const,
      question: 'In right triangle XYZ, the right angle is at Y and $\\sin X = \\frac{8}{17}$. What is $\\tan X$?',
      options: ['$\\frac{8}{15}$', '$\\frac{15}{17}$', '$\\frac{15}{8}$', '$\\frac{17}{15}$'],
      correctAnswer: 0,
      explanation: 'Label the leg opposite X as 8 and the hypotenuse as 17. The other leg is $\\sqrt{289 - 64} = 15$, so $\\tan X = \\frac{8}{15}$. $\\frac{15}{8}$ is the tangent of the other acute angle, Z, and $\\frac{15}{17}$ is $\\cos X$.',
    },
    {
      id: 'rtt1-sides',
      type: 'text' as const,
      content: `### Finding a side: three steps

1. Mark the given angle. Label the side you **know** and the side you **want** as O, A or H.
2. Pick the ratio that uses those two sides.
3. Write the equation and solve. Unknown on top: multiply. Unknown on the bottom: divide.

### Worked example: unknown on top

A 30-foot wire runs from the top of a pole to the ground and makes a 50° angle with the ground. How far from the base of the pole is the wire anchored?

1. The wire is the hypotenuse. The ground distance touches the 50° angle, so it is adjacent.
2. Adjacent and hypotenuse: cosine.
3. $\\cos 50^\\circ = \\frac{d}{30}$, so $d = 30\\cos 50^\\circ \\approx 19.3$ feet.

If the choices are expressions, the answer is 30 cos 50°.

### Worked example: unknown on the bottom

In a right triangle, the leg opposite a 28° angle is 9. How long is the hypotenuse?

$\\sin 28^\\circ = \\frac{9}{h}$, so $h = \\frac{9}{\\sin 28^\\circ} \\approx 19.2$.

### Two checks

- **Degree mode.** Type sin 30. If you do not see 0.5, change the mode.
- **Size.** A leg is always shorter than the hypotenuse. Dividing by a sine or cosine makes a number bigger, so divide only when the hypotenuse is the unknown. Here, 9 sin 28° ≈ 4.2 would be a hypotenuse shorter than a leg.

### Hidden right triangles

- **Isosceles triangle:** the height to the base cuts the base in half and makes two right triangles.
- **Rectangle:** a diagonal is the hypotenuse, and the two sides are the legs.

**Worked example.** An isosceles triangle has two sides of length 8 and base angles of 35°. How long is the base? Draw the height. In one right triangle the hypotenuse is 8 and half the base is adjacent to 35°, so half the base is 8 cos 35°. The base is 16 cos 35° ≈ 13.1.`,
    },
    {
      id: 'rtt1-q3',
      type: 'quiz' as const,
      question: 'A 40-foot support cable runs from the top of a vertical pole to a point on level ground. The cable makes a 58° angle with the ground. To the nearest foot, how tall is the pole?',
      options: ['21', '34', '47', '64'],
      correctAnswer: 1,
      explanation: 'The cable is the hypotenuse and the pole is opposite the 58° angle, so the height is 40 sin 58° ≈ 33.9, or 34 feet. 21 comes from 40 cos 58°, the distance along the ground. 47 comes from dividing, 40 ÷ sin 58°, which makes the pole longer than the cable, and 64 comes from 40 tan 58°.',
    },
    {
      id: 'rtt1-q4',
      type: 'quiz' as const,
      question: 'A right triangle has an angle that measures 33°. The leg adjacent to that angle is 14 centimeters long. Which expression gives the length of the hypotenuse, in centimeters?',
      options: ['14 cos 33°', '14 sin 33°', '14 ÷ sin 33°', '14 ÷ cos 33°'],
      correctAnswer: 3,
      explanation: 'Adjacent and hypotenuse call for cosine: cos 33° = 14/h, so h = 14 ÷ cos 33°. 14 cos 33° multiplies when the unknown is on the bottom and gives a hypotenuse shorter than the leg. Both sine expressions treat the 14-centimeter leg as opposite the 33° angle.',
    },
  ],
}
