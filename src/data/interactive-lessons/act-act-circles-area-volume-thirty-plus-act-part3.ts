export const lessonData = {
  topicSlug: 'act-circles-area-volume-thirty-plus-act',
  sections: [
    {
      id: 'cavt3-similar',
      type: 'text' as const,
      content: `# Circles, Area & Volume: 30+

**Part 3 of 3 — Scaling Solids and Matching Volumes**

Reminder: a cone's volume is $\\frac{1}{3}\\pi r^2 h$ and a sphere's is $\\frac{4}{3}\\pi r^3$; the ACT prints these when it needs them.

### Similar solids: one ratio, three powers

If every length of a solid is multiplied by $k$:

- lengths (height, edge, perimeter) multiply by $k$;
- areas (surface area, paint, labels, fabric) multiply by $k^2$;
- volumes (capacity, water held, weight of a solid made of the same material) multiply by $k^3$.

The hard items give one kind of ratio and ask about another. Convert back to the length ratio first, then go forward. Areas in the ratio 16 to 25 mean lengths in the ratio 4 to 5 (square roots) and volumes in the ratio 64 to 125 (cubes).

**Worked example.** Two similar jars hold 16 ounces and 54 ounces. The smaller jar's label covers 20 square inches. How much does the larger jar's label cover?

- Volume ratio: $\\frac{54}{16} = \\frac{27}{8} = \\left(\\frac{3}{2}\\right)^3$, so $k = \\frac{3}{2}$.
- Area ratio: $k^2 = \\frac{9}{4}$, so the label covers $20 \\times \\frac{9}{4} = 45$ square inches.

Trap one: multiplying by the volume ratio, $20 \\times \\frac{27}{8} = 67.5$. Trap two: taking the square root of the volume ratio instead of the cube root. Weight acts like volume only when both solids are made of the same material all the way through.`
    },
    {
      id: 'cavt3-q1',
      type: 'quiz' as const,
      question: `Two ceramic vases are similar, and their outer surface areas are in the ratio 4 to 9. The smaller vase holds 40 ounces of water. How many ounces of water does the larger vase hold?`,
      options: [`60`, `90`, `135`, `202.5`],
      correctAnswer: 2,
      explanation: `The area ratio $\\frac{9}{4}$ is $\\left(\\frac{3}{2}\\right)^2$, so the length ratio is $\\frac{3}{2}$ and the volume ratio is $\\frac{27}{8}$: $40 \\times \\frac{27}{8} = 135$. Multiplying by the area ratio gives 90, and multiplying by the length ratio gives 60. Squaring the area ratio, $40 \\times \\frac{81}{16}$, gives 202.5.`
    },
    {
      id: 'cavt3-q2',
      type: 'quiz' as const,
      question: `A craft shop sells a small and a large figurine, both solid and made of the same clay, and the two figurines are similar. The large one weighs 64 times as much as the small one. Glazing the outside of the small figurine takes 5 milliliters of glaze. At the same thickness, how many milliliters of glaze does the large figurine need?`,
      options: [`20`, `40`, `80`, `320`],
      correctAnswer: 2,
      explanation: `Weight scales like volume, so $k^3 = 64$ and the length ratio is 4; glaze covers area, which scales by $4^2 = 16$, so the large figurine needs $5 \\times 16 = 80$. Multiplying by 64, the volume rule, gives 320, and multiplying by the length ratio 4 gives 20. Taking the square root of 64 instead of the cube root gives 40.`
    },
    {
      id: 'cavt3-matching',
      type: 'text' as const,
      content: `### Changing one dimension at a time

When dimensions change by different factors, put each factor into the formula. For a cylinder or a cone, the volume depends on $r^2 h$: the radius factor is squared, the height factor is not.

**Worked example 1.** A cylinder's radius is tripled and its height is halved. The volume factor is $3^2 \\times \\frac{1}{2} = 4.5$, so the new volume is 4.5 times the old one.

For percent changes, turn each change into a factor (a 20% increase is 1.2, a 40% decrease is 0.6), multiply, then turn the product back into a percent.

Trap: letting the factors cancel or multiplying them without the square ("tripled and halved, so 1.5 times"). Only the height factor appears once.

### Matching volumes

Melting, pouring and submerging keep the volume the same. Write volume before = volume after, then solve for the missing dimension.

**Worked example 2.** A cone-shaped funnel with radius 3 inches and height 10 inches is full of sand. All of the sand is poured into an empty cylinder with radius 2 inches. How deep is the sand?

- Cone: $\\frac{1}{3}\\pi(3^2)(10) = 30\\pi$.
- Cylinder: $\\pi(2^2)h = 4\\pi h$, so $4\\pi h = 30\\pi$ and $h = 7.5$ inches.

Trap: dropping the $\\frac{1}{3}$ gives $90\\pi \\div 4\\pi = 22.5$. When a formula is printed in the question, every factor in it matters; a sphere's $\\frac{4}{3}$ is just as easy to lose.`
    },
    {
      id: 'cavt3-q3',
      type: 'quiz' as const,
      question: `The radius of a cone is increased by 50%, and its height is decreased by 50%. Which of the following describes the change in the volume of the cone?`,
      options: [`It increases by 12.5%`, `It increases by 125%`, `It decreases by 25%`, `It does not change`],
      correctAnswer: 0,
      explanation: `The volume depends on $r^2 h$, so the factor is $(1.5)^2(0.5) = 1.125$, an increase of 12.5%. Multiplying $1.5 \\times 0.5 = 0.75$ forgets to square the radius factor and gives a 25% decrease. Assuming the two 50% changes cancel gives no change, and ignoring the height change gives $1.5^2 = 2.25$, an increase of 125%.`
    },
    {
      id: 'cavt3-q4',
      type: 'quiz' as const,
      question: `A solid metal sphere with a radius of 6 centimeters is melted down and recast, with no metal lost, into a solid cylinder with a radius of 4 centimeters. The volume of a sphere is $V = \\frac{4}{3}\\pi r^3$. What is the height of the cylinder, in centimeters?`,
      options: [`13.5`, `18`, `54`, `72`],
      correctAnswer: 1,
      explanation: `The sphere's volume is $\\frac{4}{3}\\pi(216) = 288\\pi$, and the cylinder's is $\\pi(16)h$, so $h = 288 \\div 16 = 18$. Dropping the $\\frac{4}{3}$ gives $216 \\div 16 = 13.5$, and dropping only the division by 3 gives $864 \\div 16 = 54$. Forgetting to square the cylinder's radius gives $288 \\div 4 = 72$.`
    }
  ]
}
