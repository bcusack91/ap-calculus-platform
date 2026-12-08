export const lessonData = {
  topicSlug: 'sat-geometry-basics-advanced',
  sections: [
    {
      id: 'geob-adv-p2-rates',
      type: 'text' as const,
      content: `# Geometry Basics: Traps & Speed

**Part 2 of 3 — Distractor Autopsy and Efficient Setups**

### Archetype 5: Volume, Rate and Time

Time $=$ volume $\\div$ rate, once both are in the same unit. Hard items add a cross-section that is not a rectangle, a unit conversion, or time already passed.

A prism's volume is its cross-section area times its length: a trapezoid, $\\frac{b_{1} + b_{2}}{2}h$, or a triangle, $\\frac{1}{2}bh$.

### Rate Example 1: A Trapezoid, Liters and Hours

**A drainage ditch is a prism $40$ m long. Its cross-section is a trapezoid $3$ m wide at the top, $1$ m wide at the bottom and $1.5$ m deep. Water is pumped in at $500$ liters per minute. ($1$ cubic meter $= 1000$ liters.) How many hours does it take to fill the ditch?**

| Step | Work |
|------|------|
| Cross-section | $\\frac{3 + 1}{2}(1.5) = 3$ square meters |
| Volume | $3 \\times 40 = 120$ cubic meters |
| Rate | $500$ L/min $= 0.5$ cubic meters per minute |
| Time | $120 \\div 0.5 = 240$ minutes $= 4$ hours |

**Planted choices:** $240$ (minutes), $6$ (the top width used all the way down), $8$ (the $\\frac{1}{2}$ left out).

### Rate Example 2: "How Much Longer"

**An empty cylindrical cistern has a diameter of $10$ feet and a height of $7$ feet. A pump adds water at $5$ cubic feet per minute. To the nearest minute, how much longer after the first $30$ minutes will it take to fill the cistern?**

Radius $5$: capacity $= \\pi(5)^{2}(7) = 175\\pi \\approx 549.8$ cubic feet. The first $30$ minutes add $150$, leaving $399.8$, and $399.8 \\div 5 \\approx 80$ minutes.

**Planted choices:** $110$ (the whole fill time), $410$ and $440$ (diameter $10$ used as the radius, which multiplies the volume by $4$).

### Rate Example 3: Cubic Units

**A wooden beam is $9$ feet long with a rectangular cross-section $4$ inches by $6$ inches. The wood weighs $40$ pounds per cubic foot. What does the beam weigh?**

Convert each length before multiplying: $\\frac{4}{12} \\times \\frac{6}{12} \\times 9 = 1.5$ cubic feet, so $1.5 \\times 40 = 60$ pounds. **Planted choices:** $720$ (cubic inches divided by $144$), $5$ (the length left as $9$ inches).

### Unit Facts for Volume

- $1$ cubic foot $= 12^{3} = 1728$ cubic inches, not $144$.
- $1$ cubic meter $= 1000$ liters, and $1$ liter $= 1000$ cubic centimeters.
- Convert the rate before dividing, and minutes to hours last.`
    },
    {
      id: 'geob-adv-p2-s1-q1',
      type: 'quiz' as const,
      question: 'A livestock trough is a prism $3$ meters long. Its cross-section is a trapezoid with parallel sides of $60$ cm and $40$ cm and a height of $30$ cm. The trough is empty when a hose starts adding water at a constant $9$ liters per minute. ($1$ liter $= 1000$ cubic centimeters.) How many more minutes after the first $20$ minutes does it take to fill the trough?',
      options: [
        '$30$',
        '$50$',
        '$80$',
        '$100$'
      ],
      correctAnswer: 0,
      explanation: 'The cross-section is $\\frac{60 + 40}{2}(30) = 1500$ square centimeters and the length is $300$ cm, so the trough holds $450{,}000$ cubic centimeters, or $450$ liters. Filling takes $450 \\div 9 = 50$ minutes in all, so $30$ more after the first $20$. $50$ is the total time, and $100$ and $80$ are the total and remaining times when the $\\frac{1}{2}$ is left out of the trapezoid area.'
    },
    {
      id: 'geob-adv-p2-s1-q2',
      type: 'quiz' as const,
      question: 'A settling basin has the shape of an inverted right circular cone: the opening at the top has a radius of $3$ meters, and the basin is $12$ meters deep at its center. The basin is full when a valve at the bottom opens and water drains at a constant $1.5$ cubic meters per minute. To the nearest minute, how long is it until the water is $8$ meters deep?',
      options: [
        '$22$',
        '$25$',
        '$53$',
        '$75$'
      ],
      correctAnswer: 2,
      explanation: 'Full, the basin holds $\\frac{1}{3}\\pi(3)^{2}(12) = 36\\pi$. At a depth of $8$ the surface radius is $3 \\times \\frac{8}{12} = 2$, so $\\frac{1}{3}\\pi(2)^{2}(8) = \\frac{32\\pi}{3}$ remains; the water drained is $36\\pi - \\frac{32\\pi}{3} = \\frac{76\\pi}{3} \\approx 79.6$ cubic meters, which takes $79.6 \\div 1.5 \\approx 53$ minutes. $22$ is the time to drain the water that is still in the basin, and $75$ empties the basin completely. $25$ assumes that one-third of the depth is one-third of the volume.'
    },
    {
      id: 'geob-adv-p2-surface',
      type: 'text' as const,
      content: `### Archetype 6: Surfaces, Purchases and Hidden Lengths

List the faces that count before computing anything. For a purchase, round up at the end.

### Surface Example 1: Count the Faces, Round Up

**A cylindrical grain bin has a radius of $5$ m, a wall $6$ m high and a flat roof. The wall and roof are to be painted, not the floor. A can of paint covers $40$ square meters, cans are sold only whole, and each costs $30$ dollars. What is the least the paint can cost?**

| Step | Work |
|------|------|
| Wall | $2\\pi(5)(6) = 60\\pi$ |
| Roof (one circle) | $\\pi(5)^{2} = 25\\pi$ |
| Cans | $85\\pi \\div 40 \\approx 267.0 \\div 40 \\approx 6.7$, so buy $7$ |
| Cost | $7 \\times 30 = 210$ dollars |

**Planted choices:** $180$ (rounded down), $150$ (wall only), $270$ (both circles counted).

### Surface Example 2: Hidden Faces and Slant Height

**A stone marker is a square prism, $10$ inches by $10$ inches at the base and $20$ inches tall, topped by a pyramid $12$ inches high whose base exactly covers the top of the prism. It stands on the ground. What is its exposed area?**

The prism shows only its four sides: $4(10)(20) = 800$. Each triangular face needs the slant height, to the middle of a base edge: $\\sqrt{12^{2} + 5^{2}} = 13$. Pyramid: $4 \\times \\frac{1}{2}(10)(13) = 260$. Total: $1060$ square inches.

**Planted choices:** $1040$ (height $12$ used as the slant height), $1160$ (the bottom counted).

### Surface Example 3: A Sloped Face

**A loading wedge is a prism $3$ m wide whose cross-section is a right triangle with a rise of $0.6$ m and a run of $0.8$ m. Fill costs $200$ dollars per cubic meter and surfacing the sloped face costs $15$ dollars per square meter. What is the total?**

Fill: $\\frac{1}{2}(0.8)(0.6)(3) = 0.72$ cubic meters, $144$ dollars. Slope: $\\sqrt{0.6^{2} + 0.8^{2}} = 1$ m, so $3$ square meters, $45$ dollars. Total: $189$. The run used as the slope gives $180$.

### Hidden Length: The Space Diagonal

The longest rod that fits in a box is its space diagonal, $\\sqrt{l^{2} + w^{2} + h^{2}}$. For a cube of edge $e$ that is $e\\sqrt{3}$; $e\\sqrt{2}$ is only a face diagonal.

### Space Diagonal Example

**A box with a square base is $7$ inches tall, and the longest rod that fits inside is $11$ inches. What is its volume?** $2a^{2} + 49 = 121$, so $a^{2} = 36$ and the volume is $36 \\times 7 = 252$. You need $a^{2}$, not $a$. **Planted:** $36$ (the base area), $504$ (the base diagonal used as the edge).`
    },
    {
      id: 'geob-adv-p2-s2-q1',
      type: 'quiz' as const,
      question: 'A display pedestal is made of two solid cubes: a cube with edges of $4$ feet is centered on top of a cube with edges of $6$ feet, which rests on the floor. Every exposed surface is to be painted. The face against the floor and the region where the two cubes touch are not painted. What is the total painted area, in square feet?',
      options: [
        '$228$',
        '$244$',
        '$260$',
        '$280$'
      ],
      correctAnswer: 1,
      explanation: 'The large cube shows four sides, $4(36) = 144$, plus the part of its top not covered, $36 - 16 = 20$. The small cube shows four sides and its top, $5(16) = 80$. Total: $144 + 20 + 80 = 244$. $260$ counts the whole top of the large cube, including the part under the small cube. $280$ also paints the face on the floor, and $228$ leaves out the top of the small cube.'
    },
    {
      id: 'geob-adv-p2-s2-q2',
      type: 'quiz' as const,
      question: 'A closed rectangular shipping crate has a base that measures $9$ feet by $12$ feet. The longest straight pole that fits entirely inside the crate is $17$ feet long. What is the total surface area of the crate, in square feet?',
      options: [
        '$552$',
        '$336$',
        '$444$',
        '$864$'
      ],
      correctAnswer: 0,
      explanation: 'The pole lies along the space diagonal: $9^{2} + 12^{2} + h^{2} = 17^{2}$ gives $h^{2} = 289 - 225 = 64$, so $h = 8$. Surface area $= 2(9 \\cdot 12 + 9 \\cdot 8 + 12 \\cdot 8) = 2(276) = 552$. $864$ is the volume, $9 \\times 12 \\times 8$. $336$ counts only the four sides, and $444$ counts the sides and one of the two $9$-by-$12$ faces.'
    }
  ]
};
