export const lessonData = {
  topicSlug: 'sat-geometry-trigonometry-advanced',
  sections: [
    {
      id: 'geot-adv-p3-intro',
      type: 'text' as const,
      content: `# Geometry & Trigonometry: Timed Drill

**Part 3 of 3 — Four Items at Test Pace**

Allow about **90 seconds per question**. Sketch first, even roughly: every item here describes its figure in words. Name the archetype, pick the short route (a triple, a step along the slope, the box), and before you choose, reread the last line of the question. A height or a distance? An area or a cost? One coordinate or the other? The value you found one step earlier is among the options.`
    },
    {
      id: 'geot-adv-p3-q1',
      type: 'quiz' as const,
      question: `From a point on level ground, the angle of elevation to the top of a monument is $34$ degrees. From a second point $30$ m farther from the monument, along the same straight line, the angle of elevation is $21$ degrees. To the nearest tenth of a meter, how tall is the monument?`,
      options: ['$11.5$', '$20.2$', '$26.7$', '$103.2$'],
      correctAnswer: 2,
      explanation: `Let $h$ be the height. The near distance is $\\frac{h}{\\tan 34^{\\circ}}$ and the far distance is $\\frac{h}{\\tan 21^{\\circ}}$, and they differ by $30$: $h(2.6051 - 1.4826) = 30$, so $h = \\frac{30}{1.1225} \\approx 26.7$ m. $103.2$ subtracts the tangents instead of their reciprocals. $20.2$ is $30\\tan 34^{\\circ}$ and $11.5$ is $30\\tan 21^{\\circ}$, both of which treat the $30$ m as the full distance to the monument.`
    },
    {
      id: 'geot-adv-p3-q2',
      type: 'quiz' as const,
      question: `In right triangle $JKL$, the right angle is at $K$ and $\\tan J = \\dfrac{8}{15}$. What is the value of $\\sin L - \\sin J$?`,
      options: ['$\\dfrac{7}{17}$', '$\\dfrac{7}{15}$', '$\\dfrac{23}{17}$', '$-\\dfrac{7}{17}$'],
      correctAnswer: 0,
      explanation: `$\\tan J = \\frac{8}{15}$ gives an $8$-$15$-$17$ triangle with the $8$ opposite $J$, so $\\sin J = \\frac{8}{17}$. Angles $J$ and $L$ are complementary, so $\\sin L = \\cos J = \\frac{15}{17}$, and the difference is $\\frac{7}{17}$. $-\\frac{7}{17}$ swaps the two sines, and $\\frac{23}{17}$ adds them. $\\frac{7}{15}$ divides by a leg instead of the hypotenuse.`
    },
    {
      id: 'geot-adv-p3-q3',
      type: 'quiz' as const,
      question: `A paddock is the polygon with corners at $(0, 0)$, $(12, 0)$, $(12, 5)$, $(8, 8)$, and $(0, 8)$, listed in order, where each unit is $1$ meter. Fencing costs $15$ dollars per meter. What is the cost, in dollars, of fencing the entire paddock?`,
      options: ['$38$', '$570$', '$600$', '$1350$'],
      correctAnswer: 1,
      explanation: `The sides are $12$, $5$, $\\sqrt{4^{2} + 3^{2}} = 5$, $8$, and $8$, so the perimeter is $38$ m and the cost is $38 \\times 15 = 570$ dollars. $38$ is the perimeter in meters, not the cost. $600$ prices the perimeter of the enclosing $12$ by $8$ rectangle, and $1350$ prices the area, $90$ square meters, instead of the perimeter.`
    },
    {
      id: 'geot-adv-p3-q4',
      type: 'quiz' as const,
      question: `In the $xy$-plane, $P$ is the point $(9, 7)$. What is the shortest distance from $P$ to the line $y = -\\dfrac{1}{2}x + 4$, to the nearest tenth?`,
      options: ['$6.7$', '$7.5$', '$11.2$', '$15.0$'],
      correctAnswer: 0,
      explanation: `The shortest path is perpendicular to the line, so it has slope $2$: $y - 7 = 2(x - 9)$. Meeting $y = -\\frac{1}{2}x + 4$ gives $x = 6$ and $y = 1$, and the distance from $(9, 7)$ to $(6, 1)$ is $\\sqrt{3^{2} + 6^{2}} = \\sqrt{45} \\approx 6.7$. $7.5$ is the vertical distance to the line and $15.0$ is the horizontal distance. $11.2$ uses slope $-2$, the reciprocal without the sign change.`
    }
  ]
}
