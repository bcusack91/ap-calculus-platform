export const actCircAreaPart3Data = {
  topicSlug: 'act-circles-area-volume-act',
  sections: [
    {
      id: 'cav3-equation',
      type: 'text' as const,
      content: `# Circles, Area & Volume

**Part 3 of 3 — Circle Equations, Solids & Scaling**

### Equation of a circle

$$(x - h)^2 + (y - k)^2 = r^2$$

The center is $(h, k)$ and the radius is $r$. The signs **flip**, and the right side is $r^2$, not $r$.

- **Reading.** $(x + 2)^2 + (y - 7)^2 = 48$ has center $(-2, 7)$ and radius $\\sqrt{48} = 4\\sqrt{3}$.
- **Writing.** Center $(3, -5)$ and diameter 8: the radius is 4, so $(x - 3)^2 + (y + 5)^2 = 16$.
- **Tangent to an axis.** A circle with center $(6, -2)$ that touches the $x$-axis has radius 2, its distance from that axis.
- **Point test.** Substitute the point. A left side less than $r^2$ means inside, equal means on the circle, greater means outside.

### Completing the square

If the equation is multiplied out, rebuild the squares.

**Worked example.** What is the radius of $x^2 + y^2 - 8x + 6y - 11 = 0$?

1. Group: $(x^2 - 8x) + (y^2 + 6y) = 11$.
2. Halve each middle coefficient and square it: 16 and 9. Add both to **both sides**: $(x - 4)^2 + (y + 3)^2 = 11 + 16 + 9 = 36$.
3. The center is $(4, -3)$ and the radius is 6.

**Trap:** leaving 16 and 9 off the right side, or answering 36, which is $r^2$.

### Recognizing other graphs

| Equation | Graph |
|---|---|
| $x^2$ and $y^2$ added, same coefficient | circle |
| $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ | ellipse (oval) |
| only one variable squared | parabola |

For an ellipse, take the **square roots** of the denominators: $\\frac{x^2}{25} + \\frac{y^2}{4} = 1$ reaches 5 units left and right of its center and 2 units up and down, so it is wider than tall.`,
    },
    {
      id: 'cav3-q1',
      type: 'quiz' as const,
      question: 'A circle in the standard $(x, y)$ coordinate plane has center $(-4, 3)$ and is tangent to the $y$-axis. Which of the following is an equation of the circle?',
      options: [
        '$(x + 4)^2 + (y - 3)^2 = 16$',
        '$(x + 4)^2 + (y - 3)^2 = 9$',
        '$(x + 4)^2 + (y - 3)^2 = 4$',
        '$(x - 4)^2 + (y + 3)^2 = 16$',
      ],
      correctAnswer: 0,
      explanation: 'The center is 4 units from the $y$-axis, so the radius is 4 and $r^2 = 16$; the center $(-4, 3)$ gives $(x + 4)$ and $(y - 3)$. A right side of 9 uses the distance to the $x$-axis, and 4 forgets to square the radius. The equation with $(x - 4)$ and $(y + 3)$ has its center at $(4, -3)$.',
    },
    {
      id: 'cav3-q2',
      type: 'quiz' as const,
      question: 'What are the center and radius of the circle $x^2 + y^2 + 6x - 10y + 9 = 0$?',
      options: [
        'Center $(3, -5)$, radius $5$',
        'Center $(-3, 5)$, radius $25$',
        'Center $(-6, 10)$, radius $3$',
        'Center $(-3, 5)$, radius $5$',
      ],
      correctAnswer: 3,
      explanation: 'Complete the squares: $(x^2 + 6x + 9) + (y^2 - 10y + 25) = -9 + 9 + 25$, so $(x + 3)^2 + (y - 5)^2 = 25$, with center $(-3, 5)$ and radius 5. The center $(3, -5)$ fails to flip the signs, and a radius of 25 is $r^2$. The center $(-6, 10)$ skips halving the coefficients.',
    },
    {
      id: 'cav3-solids',
      type: 'text' as const,
      content: `### Volume

| Solid | Volume |
|---|---|
| Rectangular box | $lwh$ |
| Cylinder | $\\pi r^2 h$ |
| Cone or pyramid | $\\frac{1}{3}(\\text{base area})(h)$ |
| Sphere | $\\frac{4}{3}\\pi r^3$ |

The ACT usually prints the cone, pyramid and sphere formulas. Know the box and the cylinder.

**Worked example.** A cylindrical tank has a diameter of 10 feet and a height of 6 feet. The radius is 5, so the volume is $\\pi(25)(6) = 150\\pi$ cubic feet. **Trap:** using 10 as the radius gives $600\\pi$.

**Rising water.** An object dropped into water has the volume of the water it pushes up: base area × rise. In a tank with a 20 cm by 15 cm base, a rise of 2 cm means a volume of $20 \\times 15 \\times 2 = 600$ cubic centimeters.

**Pouring.** The volume stays the same. A cone with radius 3 and height 8 holds $\\frac{1}{3}\\pi(9)(8) = 24\\pi$. Poured into a cylinder of radius 2: $\\pi(4)h = 24\\pi$, so the depth is 6.

### Surface area

Add the areas of all the faces. Box: $2lw + 2lh + 2wh$. Cube: $6s^2$. Cylinder: two circles plus the curved side, $2\\pi r^2 + 2\\pi rh$.

**Example.** A box 5 by 4 by 3 has surface area $2(20) + 2(15) + 2(12) = 94$. With no lid, leave out one 5-by-4 face: 74.

### Scaling

If **every** length of a figure is multiplied by $k$:

| Lengths, perimeter | Areas, surface area | Volumes |
|---|---|---|
| × $k$ | × $k^2$ | × $k^3$ |

**Worked example.** Two cans have the same shape, with heights 4 inches and 6 inches. The small can holds 16 ounces. How much does the large can hold?

1. $k = \\frac{6}{4} = 1.5$.
2. Volume: $k^3 = 3.375$, and $16 \\times 3.375 = 54$ ounces.

**Trap:** multiplying by 1.5 (24) or by $1.5^2$ (36).

**One dimension only.** Use the formula. Doubling a cylinder's radius multiplies its volume by 4, because $r$ is squared.`,
    },
    {
      id: 'cav3-q3',
      type: 'quiz' as const,
      question: 'A pile of gravel is shaped like a cone with a diameter of 12 feet and a height of 5 feet. The volume of a cone is $V = \\frac{1}{3}\\pi r^2 h$. What is the volume of the pile, in cubic feet?',
      options: ['$240\\pi$', '$180\\pi$', '$60\\pi$', '$10\\pi$'],
      correctAnswer: 2,
      explanation: 'The radius is 6, so $V = \\frac{1}{3}\\pi(36)(5) = 60\\pi$. Using the diameter 12 as the radius gives $240\\pi$, and leaving out the $\\frac{1}{3}$ gives $180\\pi$, the volume of a cylinder. $10\\pi$ forgets to square the radius.',
    },
    {
      id: 'cav3-q4',
      type: 'quiz' as const,
      question: 'An engineer builds a model of a storage tank in which every length is $\\frac{1}{4}$ of the matching length on the real tank. The outside of the model has a surface area of 30 square feet. What is the surface area of the outside of the real tank, in square feet?',
      options: ['120', '480', '960', '1,920'],
      correctAnswer: 1,
      explanation: 'Each length on the real tank is 4 times as long, and areas scale by the square of that factor: $30 \\times 4^2 = 480$. 120 multiplies by 4, the rule for lengths, and 1,920 multiplies by $4^3 = 64$, the rule for volumes. 960 doubles the correct area.',
    },
  ],
}
