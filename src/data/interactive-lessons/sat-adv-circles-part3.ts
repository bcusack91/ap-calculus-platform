export const lessonData = {
  topicSlug: 'sat-circles-advanced',
  sections: [
    {
      id: 'circ-adv-p3-intro',
      type: 'text' as const,
      content: `# Circles: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Allow about **90 seconds each**. In the first ten seconds, name the archetype and write down the center and $r$ (not $r^{2}$). Before you click, reread the last sentence of the question: the half-chord, the distance to the center, the single arc and the other tangent value are all waiting among the choices.

If a question runs past two minutes, mark it, guess from the choices you have not eliminated, and move on.`
    },
    {
      id: 'circ-adv-p3-q1',
      type: 'quiz' as const,
      question: `A circle has radius $25$. Two parallel chords lie on opposite sides of the center; one has length $14$ and the other has length $48$. What is the distance between the two chords?`,
      options: ['$17$', '$24$', '$31$', '$34$'],
      correctAnswer: 2,
      explanation: `The chord of length $14$ is $\\sqrt{25^{2} - 7^{2}} = 24$ from the center, and the chord of length $48$ is $\\sqrt{25^{2} - 24^{2}} = 7$ from it. On opposite sides of the center the distances add: $24 + 7 = 31$. $17$ subtracts them, which is the answer for chords on the same side; $24$ is one chord's distance from the center; $34$ subtracts the chord lengths.`
    },
    {
      id: 'circ-adv-p3-q2',
      type: 'quiz' as const,
      question: `In the $xy$-plane, the line $y = x + k$ is tangent to the circle $x^{2} + y^{2} - 2x - 4y - 3 = 0$. What is the positive value of $k$?`,
      options: ['$1$', '$3$', '$4$', '$5$'],
      correctAnswer: 3,
      explanation: `The circle is $(x - 1)^{2} + (y - 2)^{2} = 8$. Substituting $y = x + k$ and collecting gives $2x^{2} + (2k - 6)x + (k - 2)^{2} - 7 = 0$, and setting the discriminant to $0$ reduces to $k^{2} - 2k - 15 = 0$, so $k = 5$ or $k = -3$. $3$ comes from reading the center as $(-1, -2)$; $1$ sends the line through the center, which cuts the circle twice; $4$ is the distance of $k$ from $1$, one step short of $k$.`
    },
    {
      id: 'circ-adv-p3-q3',
      type: 'quiz' as const,
      question: `A gate arm $4$ m long swings up through an angle of $75$ degrees and later swings back down through an angle of $1.3$ radians. To the nearest tenth of a meter, what total distance does the tip of the arm travel?`,
      options: ['$5.2$', '$10.4$', '$20.9$', '$305.2$'],
      correctAnswer: 1,
      explanation: `The first arc is $4 \\cdot \\frac{75\\pi}{180} \\approx 5.24$ m and the second is $4(1.3) = 5.2$ m, for a total of about $10.4$ m. $5.2$ is one arc alone; $20.9$ uses $8$ m, the diameter of the tip's circle, as the radius; $305.2$ puts $75$ into $s = r\\theta$ as though it were in radians.`
    },
    {
      id: 'circ-adv-p3-q4',
      type: 'quiz' as const,
      question: `In the $xy$-plane, a circle is given by $x^{2} + y^{2} - 2x + 10y - 23 = 0$, and $P$ is the point $(3, -2)$. What is the shortest distance from $P$ to the circle itself, to the nearest hundredth?`,
      options: ['$1.06$', '$3.61$', '$10.61$', '$3.39$'],
      correctAnswer: 3,
      explanation: `Completing the square: $(x - 1)^{2} + (y + 5)^{2} = 23 + 1 + 25 = 49$, so the center is $(1, -5)$ and $r = 7$. The distance from $P$ to the center is $\\sqrt{2^{2} + 3^{2}} = \\sqrt{13} \\approx 3.61$, less than $7$, so $P$ is inside and the shortest distance is $7 - 3.61 = 3.39$. $3.61$ is the distance to the center; $10.61$ is the distance to the far side; $1.06$ reads the center as $(-1, 5)$.`
    }
  ]
}
