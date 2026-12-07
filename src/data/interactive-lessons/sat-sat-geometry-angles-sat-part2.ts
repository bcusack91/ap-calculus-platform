export const satGeometryPart2Data = {
  topicSlug: 'sat-geometry-angles-sat',
  sections: [
    {
      id: 'geo2-pythag',
      type: 'text' as const,
      content: `# Triangle Properties & Theorems

**Part 2 of 7 — Special Triangles, Similarity, Congruence**

### The Pythagorean Theorem

In a right triangle with legs $a$ and $b$ and hypotenuse $c$:

$$a^2 + b^2 = c^2$$

The hypotenuse is the side across from the right angle, and it is always the longest side. Name it first: in triangle $PQR$ with the right angle at $R$, the hypotenuse is $PQ$, so $PR^2 + QR^2 = PQ^2$.

### Worked Example 1 — Find the Hypotenuse

| Step | Work |
|---|---|
| **Problem** | A right triangle has legs $7$ and $9$. Find the hypotenuse. |
| **Set up** | $c^2 = 7^2 + 9^2 = 49 + 81 = 130$ |
| **Answer** | $c = \\sqrt{130} \\approx 11.4$ |

### Worked Example 2 — Find a Leg

| Step | Work |
|---|---|
| **Problem** | A right triangle has hypotenuse $26$ and one leg $10$. Find the other leg. |
| **Set up** | $b^2 = 26^2 - 10^2 = 676 - 100 = 576$ |
| **Answer** | $b = 24$ |

> **SAT Trap:** To find a LEG you subtract. Adding gives $\\sqrt{776} \\approx 27.9$, which is longer than the hypotenuse and is always one of the choices.

### Worked Example 3 — Is It a Right Triangle?

Square the two shorter sides and add. The triangle is a right triangle only if the total equals the square of the longest side.

| Sides | Check | Right triangle? |
|---|---|---|
| $20, 21, 29$ | $400 + 441 = 841 = 29^2$ | Yes |
| $9, 12, 16$ | $81 + 144 = 225 \\neq 256$ | No |

### Worked Example 4 — Hidden Right Triangles

| Situation | Right triangle | Answer |
|---|---|---|
| A $13$-foot ladder with its base $5$ feet from a wall | Legs $5$ and height, hypotenuse $13$ | Reaches $12$ feet |
| Diagonal of a $9$ by $40$ rectangle | Legs $9$ and $40$ | $41$ |
| Diagonal of a square with side $5$ | Legs $5$ and $5$ | $5\\sqrt{2} \\approx 7.1$ |`
    },
    {
      id: 'geo2-quiz0',
      type: 'multiple-choice' as const,
      content: '**Pythagorean Theorem** 🎯',
      exercise: {
        questions: [
          {
            question: 'A right triangle has legs of length $10$ and $24$. What is the length of the hypotenuse?',
            options: ['$26$', '$34$', '$14$', '$28$'],
            correctAnswer: 0,
            explanation: '$c^2 = 10^2 + 24^2 = 100 + 576 = 676$, so $c = 26$. Getting $34$ adds the legs; $14$ subtracts them.'
          },
          {
            question: 'A $25$-foot ladder leans against a wall with its base $7$ feet from the wall. How many feet up the wall does the ladder reach?',
            options: ['$24$', '$18$', '$26$', '$32$'],
            correctAnswer: 0,
            explanation: 'The ladder is the hypotenuse: $h^2 = 25^2 - 7^2 = 625 - 49 = 576$, so $h = 24$. Adding instead of subtracting gives about $26$.'
          },
          {
            question: 'Which of the following could be the side lengths of a right triangle?',
            options: ['$12, 35, 37$', '$10, 20, 30$', '$6, 7, 8$', '$9, 15, 17$'],
            correctAnswer: 0,
            explanation: '$12^2 + 35^2 = 144 + 1225 = 1369 = 37^2$. The others fail: $81 + 225 = 306 \\neq 289$, $36 + 49 = 85 \\neq 64$, and $10, 20, 30$ is not even a triangle.'
          }
        ]
      }
    },
    {
      id: 'geo2-intro',
      type: 'text' as const,
      content: `### Special Right Triangles

The SAT provides these in the reference sheet, but memorizing them saves time:

**45-45-90 Triangle:**
- Legs: $x$, $x$
- Hypotenuse: $x\\sqrt{2}$

**30-60-90 Triangle:**
- Short leg: $x$ (opposite 30°)
- Long leg: $x\\sqrt{3}$ (opposite 60°)
- Hypotenuse: $2x$ (opposite 90°)

### Example

A 30-60-90 triangle has a hypotenuse of 10. Find the legs.

- Hypotenuse $= 2x = 10$ → $x = 5$
- Short leg $= 5$
- Long leg $= 5\\sqrt{3} \\approx 8.66$

### Triangle Inequality Theorem

For any triangle with sides $a$, $b$, $c$:
$$a + b > c$$

The sum of any two sides must exceed the third.

**Example:** Can a triangle have sides 3, 5, and 9?  
$3 + 5 = 8 < 9$ → **No!**

### Similar Triangles (AA Similarity)

If two angles of one triangle equal two angles of another, the triangles are **similar** (same shape, proportional sides).

$$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$$

### SAT Trap ⚠️

In 30-60-90 triangles, students often mix up which leg is which. Remember: the **shortest side** is opposite the **smallest angle** (30°).`
    },
    {
      id: 'geo2-quiz',
      type: 'multiple-choice' as const,
      content: '**Triangle Properties Practice** 🎯',
      exercise: {
        questions: [
          {
            question: 'A 45-45-90 triangle has a hypotenuse of $10\\sqrt{2}$. What is the length of each leg?',
            options: ['$10$', '$10\\sqrt{2}$', '$5\\sqrt{2}$', '$20$'],
            correctAnswer: 0,
            explanation: 'Hypotenuse $= x\\sqrt{2} = 10\\sqrt{2}$, so $x = 10$. Each leg is $10$.'
          },
          {
            question: 'Which set of three lengths CANNOT form a triangle?',
            options: ['$2, 3, 6$', '$3, 4, 5$', '$5, 5, 8$', '$7, 10, 12$'],
            correctAnswer: 0,
            explanation: 'Check: $2 + 3 = 5 < 6$. The sum of the two shorter sides must EXCEED the longest side. Since $5 < 6$, these cannot form a triangle.'
          },
          {
            question: 'Two similar triangles have a scale factor of $3:5$. If the perimeter of the smaller triangle is 24, what is the perimeter of the larger?',
            options: ['$40$', '$30$', '$36$', '$72$'],
            correctAnswer: 0,
            explanation: 'Perimeters of similar triangles are in the same ratio as their sides: $\\frac{24}{P} = \\frac{3}{5}$ → $P = \\frac{24 \\times 5}{3} = 40$.'
          }
        ]
      }
    },
    {
      id: 'geo2-text2',
      type: 'text' as const,
      content: `## Deep Dive: Applying Triangle Properties

### Worked Example 1: Special Triangle → Area

| Step | Work |
|---|---|
| **Problem** | An equilateral triangle has side length 8. Find its area. |
| **Strategy** | Split into two 30-60-90 triangles by drawing the height. |
| **Find height** | Half-base $= 4$ (short leg). Height $= 4\\sqrt{3}$ (long leg of 30-60-90). |
| **Area** | $A = \\frac{1}{2}(8)(4\\sqrt{3}) = 16\\sqrt{3} \\approx 27.7$ |

> **SAT shortcut:** Area of equilateral triangle $= \\frac{s^2\\sqrt{3}}{4}$. Plug in: $\\frac{64\\sqrt{3}}{4} = 16\\sqrt{3}$ ✓

### Worked Example 2: Similar Triangles with Algebra

| Step | Work |
|---|---|
| **Problem** | △ABC ~ △DEF. In △ABC: $AB = 6$, $BC = 9$. In △DEF: $DE = 10$, $EF = ?$ |
| **Set up proportion** | $\\frac{AB}{DE} = \\frac{BC}{EF}$ → $\\frac{6}{10} = \\frac{9}{EF}$ |
| **Cross multiply** | $6 \\cdot EF = 90$ → $EF = 15$ |

### Pythagorean Triples to Memorize

| Triple | Multiples You'll See |
|---|---|
| $3, 4, 5$ | $6, 8, 10$; $9, 12, 15$; $15, 20, 25$ |
| $5, 12, 13$ | $10, 24, 26$ |
| $8, 15, 17$ | Less common but appears |
| $7, 24, 25$ | Rare on SAT |

Recognizing these saves you from using the Pythagorean theorem every time.

### Triangle Inequality: Finding the Range

If two sides are $5$ and $11$, the third side $x$ must satisfy:
$$11 - 5 < x < 11 + 5$$
$$6 < x < 16$$`
    },
    {
      id: 'geo2-quiz2',
      type: 'multiple-choice' as const,
      content: '**Advanced Triangle Problems** 🎯',
      exercise: {
        questions: [
          {
            question: 'A 30-60-90 triangle has a long leg of $9\\sqrt{3}$. What is the hypotenuse?',
            options: ['$18$', '$9$', '$9\\sqrt{2}$', '$18\\sqrt{3}$'],
            correctAnswer: 0,
            explanation: 'Long leg $= x\\sqrt{3} = 9\\sqrt{3}$, so $x = 9$ (short leg). Hypotenuse $= 2x = 18$.'
          },
          {
            question: 'Two sides of a triangle are 7 and 13. Which CANNOT be the third side?',
            options: ['$20$', '$8$', '$10$', '$15$'],
            correctAnswer: 0,
            explanation: 'Third side must satisfy $13 - 7 < x < 13 + 7$, so $6 < x < 20$. Since $20$ is not strictly less than $20$, it cannot form a triangle.'
          },
          {
            question: 'Two similar triangles have corresponding sides in ratio $2:3$. If the area of the larger triangle is 54, what is the area of the smaller?',
            options: ['$24$', '$36$', '$18$', '$12$'],
            correctAnswer: 0,
            explanation: 'Area ratio $= $ (side ratio)$^2 = (2/3)^2 = 4/9$. Smaller area $= 54 \\times \\frac{4}{9} = 24$.'
          }
        ]
      }
    },
    {
      id: 'geo2-text3',
      type: 'text' as const,
      content: `## Similar Triangles and Right Triangles in Context

### The Acute Angles of a Right Triangle

One angle is $90°$, so the other two add to $90°$.

**Example:** The acute angles of a right triangle measure $(3x + 5)°$ and $(2x + 10)°$. Then $5x + 15 = 90$, so $x = 15$ and the angles are $50°$ and $40°$.

### Worked Example 3: Shadows

Sunlight (or a lamp) makes similar triangles: height over shadow is the same ratio for every object.

| Step | Work |
|---|---|
| **Problem** | A person $5$ feet tall stands $12$ feet from the base of a streetlight and casts a $4$-foot shadow. How tall is the streetlight? |
| **Small triangle** | Height $5$, base $4$ (the shadow) |
| **Large triangle** | Height $h$, base $12 + 4 = 16$ (light to the tip of the shadow) |
| **Proportion** | $\\frac{h}{16} = \\frac{5}{4}$ → $h = 20$ feet |

> **SAT Trap:** The large triangle's base runs to the TIP of the shadow. Using $12$ instead of $16$ gives $15$.

### Worked Example 4: The Altitude to the Hypotenuse

| Step | Work |
|---|---|
| **Problem** | A right triangle has legs $15$ and $20$. The altitude to the hypotenuse cuts it into two segments. Find the altitude and the two segments. |
| **Hypotenuse** | $\\sqrt{225 + 400} = 25$ |
| **Altitude (area two ways)** | $\\frac{1}{2}(15)(20) = \\frac{1}{2}(25)h$ → $h = 12$ |
| **Segments (similar triangles)** | $\\frac{15^2}{25} = 9$ and $\\frac{20^2}{25} = 16$ |

The altitude makes two smaller triangles similar to the original, so each leg squared equals the hypotenuse times the segment next to that leg.`
    },
    {
      id: 'geo2-quiz3',
      type: 'multiple-choice' as const,
      content: '**Triangles in Context** 🎯',
      exercise: {
        questions: [
          {
            question: 'A $4$-foot stick casts a $6$-foot shadow at the same time a flagpole casts a $30$-foot shadow. How tall is the flagpole, in feet?',
            options: ['$20$', '$45$', '$28$', '$24$'],
            correctAnswer: 0,
            explanation: 'Height over shadow is the same: $\\frac{h}{30} = \\frac{4}{6}$, so $h = 20$. Getting $45$ flips the ratio.'
          },
          {
            question: 'The acute angles of a right triangle measure $(x + 20)°$ and $(3x - 10)°$. What is the measure of the smaller acute angle?',
            options: ['$40°$', '$50°$', '$20°$', '$45°$'],
            correctAnswer: 0,
            explanation: 'The acute angles add to $90°$: $4x + 10 = 90$, so $x = 20$. The angles are $40°$ and $50°$; the smaller is $40°$. $20$ is $x$, not an angle.'
          },
          {
            question: 'A right triangle has legs $6$ and $8$. What is the length of the altitude drawn to the hypotenuse?',
            options: ['$4.8$', '$5$', '$7$', '$2.4$'],
            correctAnswer: 0,
            explanation: 'The hypotenuse is $10$. Area two ways: $\\frac{1}{2}(6)(8) = \\frac{1}{2}(10)h$, so $h = 4.8$. $5$ is half the hypotenuse, the median, not the altitude.'
          }
        ]
      }
    },
    {
      id: 'geo2-dropdown',
      type: 'dropdown-select' as const,
      content: '**Match the Triangle Property** — Select the correct value for each scenario.',
      exercise: {
        dropdowns: [
          '45-45-90 triangle, leg = 7. Hypotenuse = [$7\\sqrt{2}$|14|$7\\sqrt{3}$|7]',
          '30-60-90 triangle, hypotenuse = 12. Short leg = [6|4|$6\\sqrt{3}$|$12\\sqrt{3}$]',
          'Sides 5 and 12, right angle between them. Hypotenuse = [13|17|$\\sqrt{119}$|10]',
          'Similar triangles, scale factor 1:4. Area ratio = [1:16|1:4|1:8|1:64]'
        ],
        correctAnswers: ['$7\\sqrt{2}$', '6', '13', '1:16'],
        hint1: 'For 45-45-90: hypotenuse = leg  \\times  $\\sqrt{2}$.',
        hint2: 'For 30-60-90: hypotenuse = 2  \\times  short leg.',
        hint3: 'Area ratio = (side ratio)$^{2}$.',
        explanation: '45-45-90: hyp = $7\\sqrt{2}$. 30-60-90: short leg = 12/2 = 6. Pythagorean: $\\sqrt{25+144}$ = $\\sqrt{169}$ = 13 (a 5-12-13 triple). Area scales as the square of the side ratio: $(1/4)^{2}$ = 1/16.'
      }
    },
    {
      id: 'geo2-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Triangle Properties

| Property | Key Facts |
|---|---|
| 45-45-90 | Legs $= x$, hyp $= x\\sqrt{2}$ |
| 30-60-90 | Short $= x$, long $= x\\sqrt{3}$, hyp $= 2x$ |
| Pythagorean theorem | $a^2 + b^2 = c^2$ (right triangles only) |
| Triangle inequality | Sum of two sides $>$ third side |
| Similar triangles | Equal angles → proportional sides |
| Area ratio (similar) | $= $ (side ratio)$^2$ |

**SAT Strategy**
- **Spot Pythagorean triples** (3-4-5, 5-12-13) before computing.
- For special right triangles, identify which angle or side you're given first, then find $x$.
- In similar triangle problems, **match corresponding sides** carefully — order matters.`
    }
  ]
};