export const actMathPacingPart3Data = {
  topicSlug: 'act-math-pacing-strategy-act',
  sections: [
    {
      id: 'mps3-estimate',
      type: 'text' as const,
      content: `# Math Strategy & Pacing

**Part 3 of 3 — Estimation, the Calculator and Diagrams**

### Estimate, then eliminate

Before you compute, ask how big the answer must be. Round the numbers, work in your head, and cross out choices of the wrong size. If the choices are far apart, that finishes the question.

**Worked example.** A field is 98 meters by 61 meters. One bag of seed covers 290 square meters. Which is closest to the number of bags needed? Choices: 2, 20, 200, 2,000.

Round: $100 \\times 60 = 6{,}000$ square meters, and $6{,}000 \\div 300 = 20$ bags.

**Logic eliminates too:**

- An average lies between the smallest and largest values.
- A leg is shorter than the hypotenuse.
- Two machines working together finish faster than either one alone.

### Calculator do's and don'ts

**Do**

- Put parentheses around any numerator, denominator or radicand with more than one term. Enter $\\frac{8 + 12}{7 - 2}$ as $(8 + 12) \\div (7 - 2) = 4$.
- Enter $(-3)^2$ to get 9. Typing $-3^2$ gives $-9$.
- Use **degree mode** for trig. $40 \\sin 30°$ is 20. If the screen shows about $-39.5$, the mode is radians.
- Turn exact choices into decimals to match them: $\\sqrt{48} \\approx 6.93$ and $4\\sqrt{3} \\approx 6.93$.
- Graph to find a maximum, a zero or an intersection when algebra is slow.

**Don't**

- Don't type a long chain in one line. Write down each intermediate result.
- Don't accept a result that disagrees with your estimate.

**Worked example.** A ball's height, in feet, is $h = -16t^2 + 48t + 6$ after $t$ seconds. What is its maximum height? Graph $y = -16x^2 + 48x + 6$ and use the maximum feature: the top point is $(1.5, 42)$. The maximum height is **42 feet**.`,
    },
    {
      id: 'mps3-q1',
      type: 'quiz' as const,
      question: 'Riya drives from home to work at an average speed of 30 miles per hour and returns along the same route at an average speed of 60 miles per hour. What is her average speed, in miles per hour, for the round trip?',
      options: ['40', '45', '50', '90'],
      correctAnswer: 0,
      explanation: 'Eliminate first: the average must lie between 30 and 60, and she spends more time at the slower speed, so it is below the midpoint of 45. Only 40 fits. To confirm, pick a 60-mile route: 2 hours out and 1 hour back is 120 miles in 3 hours, or 40 miles per hour. 45 averages the two speeds as if the times were equal, and 90 adds the speeds.',
    },
    {
      id: 'mps3-q2',
      type: 'quiz' as const,
      question: 'Which of the following is equal to $\\sqrt{12} + \\sqrt{27}$?',
      options: ['$\\sqrt{39}$', '$13\\sqrt{3}$', '$5\\sqrt{6}$', '$5\\sqrt{3}$'],
      correctAnswer: 3,
      explanation: 'On a calculator, $\\sqrt{12} + \\sqrt{27} \\approx 3.46 + 5.20 = 8.66$, and $5\\sqrt{3} \\approx 8.66$ is the only match (by hand, $2\\sqrt{3} + 3\\sqrt{3}$). $\\sqrt{39} \\approx 6.24$ adds the numbers under the roots, which is not allowed. $13\\sqrt{3} \\approx 22.5$ pulls out 4 and 9 without taking their square roots, and $5\\sqrt{6} \\approx 12.2$ also adds the two 3s under the root.',
    },
    {
      id: 'mps3-diagram',
      type: 'text' as const,
      content: `### Draw it and label it

If a geometry or word problem gives no figure, draw one. A sketch takes ten seconds.

1. Sketch the shape or situation.
2. Write every given number **on** the sketch.
3. Mark the unknown with a question mark.
4. Look for a right triangle, a shared side, or parts that add up to a whole.

If a figure is given, copy the numbers from the text onto it. Figures are not necessarily drawn to scale, so do not measure them.

**Worked example 1.** A hiker walks 9 miles due north and then 12 miles due east. How far is the hiker from the starting point, in miles? Choices: 3, 15, 21, 108.

Sketch a line up labelled 9 and a line to the right labelled 12. They meet at a right angle, and the distance asked for is the hypotenuse: $\\sqrt{81 + 144} = \\sqrt{225} = 15$. Adding to get 21 is the trap.

**Worked example 2: draw both positions.** A 13-foot ladder leans against a wall with its base 5 feet from the wall. The base is pulled out until it is 12 feet from the wall. How far does the top slide down? First sketch: the top is $\\sqrt{169 - 25} = 12$ feet up. Second sketch: $\\sqrt{169 - 144} = 5$ feet up. The top slides $12 - 5 = 7$ feet.

**Worked example 3: overlapping groups.** Of 40 students, 22 play a sport, 15 are in band, and 6 do both. How many do neither? Draw two overlapping circles in a box. Put 6 in the overlap, then put $22 - 6 = 16$ and $15 - 6 = 9$ in the outer parts. The circles hold $16 + 6 + 9 = 31$, so $40 - 31 = 9$ do neither.

**Trap:** adding 22 and 15 counts the 6 students in the overlap twice.

**Shapes inside shapes.** Draw the segment the two shapes share. For a square inside a circle, the diagonal of the square is a diameter of the circle.`,
    },
    {
      id: 'mps3-q3',
      type: 'quiz' as const,
      question: 'A rectangular picture that is 10 inches wide and 14 inches tall is surrounded by a frame that is 2 inches wide on every side. What is the area of the frame alone, in square inches?',
      options: ['48', '52', '96', '112'],
      correctAnswer: 3,
      explanation: 'Sketch the picture inside the frame: the frame adds 2 inches on both sides of each dimension, so the outside measures 14 by 18, and the frame area is $14 \\times 18 - 10 \\times 14 = 252 - 140 = 112$. 52 adds only 2 inches to each dimension ($12 \\times 16 - 140$). 96 multiplies the picture\'s perimeter of 48 by 2 and misses the four corner squares, and 48 is that perimeter.',
    },
    {
      id: 'mps3-q4',
      type: 'quiz' as const,
      question: 'A square is inscribed in a circle of radius 5 centimeters, so that all four corners of the square lie on the circle. What is the area of the square, in square centimeters?',
      options: ['$25$', '$25\\sqrt{2}$', '$50$', '$100$'],
      correctAnswer: 2,
      explanation: 'Draw the diagonal of the square: it is a diameter of the circle, so it is 10. A square with diagonal 10 has side $\\frac{10}{\\sqrt{2}}$ and area $\\frac{100}{2} = 50$. 100 uses the diameter as the side, and 25 uses the radius as the side. $25\\sqrt{2}$ multiplies the side $5\\sqrt{2}$ by 5 instead of by itself.',
    },
  ],
}
