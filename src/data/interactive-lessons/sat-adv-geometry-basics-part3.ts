export const lessonData = {
  topicSlug: 'sat-geometry-basics-advanced',
  sections: [
    {
      id: 'geob-adv-p3-intro',
      type: 'text' as const,
      content: `# Geometry Basics: Timed Drill

**Part 3 of 3 — Four Questions at Full Difficulty**

Budget about **90 seconds per question**. These items are long to read and short to solve, so spend the first fifteen seconds reading.

1. **Name the solid:** every piece added, every piece removed.
2. **Write the final unit:** grams, dollars, hours, whole loads.
3. **Find the last multiplier:** density, price, coverage. The number before it is a trap.
4. **Check the hidden length:** radius or diameter, height or slant height.`
    },
    {
      id: 'geob-adv-p3-q1',
      type: 'quiz' as const,
      question: 'A block of solid resin has a mass of $1620$ grams and a density of $1.2$ grams per cubic centimeter. It is heated until it becomes a liquid with a density of $0.9$ grams per cubic centimeter, and all of the liquid is poured into a cylindrical beaker with an inner radius of $6$ cm. To the nearest tenth of a centimeter, how deep is the liquid in the beaker?',
      options: [
        '$4.0$',
        '$11.9$',
        '$14.3$',
        '$15.9$'
      ],
      correctAnswer: 3,
      explanation: 'Mass is conserved, so the liquid has volume $1620 \\div 0.9 = 1800$ cubic centimeters. The base area is $\\pi(6)^{2} \\approx 113.1$, so the depth is $1800 \\div 113.1 \\approx 15.9$ cm. $11.9$ uses the volume of the solid block, $1620 \\div 1.2 = 1350$, as if volume were conserved. $14.3$ uses the mass $1620$ as a volume, and $4.0$ uses $12$ as the radius.'
    },
    {
      id: 'geob-adv-p3-q2',
      type: 'quiz' as const,
      question: 'A toy company makes a small solid resin figure. The resin for one figure costs $2.00$ dollars and the paint for its entire surface costs $0.50$ dollars. A display version is similar in shape, with every length $3$ times as great, and uses the same resin and paint at the same unit prices. What is the total cost, in dollars, of resin and paint for the display version?',
      options: [
        '$22.50$',
        '$31.50$',
        '$58.50$',
        '$67.50$'
      ],
      correctAnswer: 2,
      explanation: 'Resin fills a volume, so its cost scales by $3^{3} = 27$: $2.00 \\times 27 = 54$. Paint covers a surface, so its cost scales by $3^{2} = 9$: $0.50 \\times 9 = 4.50$. Total: $58.50$. $67.50$ uses the factor $27$ for both, $22.50$ uses $9$ for both, and $31.50$ swaps the two factors.'
    },
    {
      id: 'geob-adv-p3-q3',
      type: 'quiz' as const,
      question: 'A fuel tank is a right circular cylinder of radius $3$ m and length $10$ m with a hemisphere of radius $3$ m attached to each end. The tank is empty, and fuel arrives in trucks that each deliver $30$ cubic meters. What is the least number of full truckloads that must be ordered to fill the tank completely?',
      options: [
        '$10$',
        '$12$',
        '$13$',
        '$14$'
      ],
      correctAnswer: 3,
      explanation: 'Cylinder: $\\pi(3)^{2}(10) = 90\\pi$. The two hemispheres make one sphere: $\\frac{4}{3}\\pi(3)^{3} = 36\\pi$. Total $126\\pi \\approx 395.8$ cubic meters, and $395.8 \\div 30 \\approx 13.2$, so $14$ loads are needed. $13$ rounds down and leaves the tank short. $10$ uses the cylinder alone, and $12$ counts only one of the two hemispheres.'
    },
    {
      id: 'geob-adv-p3-q4',
      type: 'quiz' as const,
      question: 'The roof of a gazebo is a right pyramid with a square base. Each edge of the base is $16$ feet and the height of the pyramid is $6$ feet. Copper sheeting costs $12$ dollars per square foot. What is the cost, in dollars, of covering the four triangular faces of the roof with copper?',
      options: [
        '$2304$',
        '$3840$',
        '$6912$',
        '$7680$'
      ],
      correctAnswer: 1,
      explanation: 'The slant height runs from the top to the middle of a base edge: $\\sqrt{6^{2} + 8^{2}} = 10$ feet. The four faces have area $4 \\times \\frac{1}{2}(16)(10) = 320$ square feet, costing $320 \\times 12 = 3840$ dollars. $2304$ uses the height $6$ as the slant height. $7680$ leaves out the $\\frac{1}{2}$ in the triangle area, and $6912$ also covers the square base, which is not part of the roof surface.'
    }
  ]
};
