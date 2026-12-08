export const lessonData = {
  topicSlug: 'sat-circles-advanced',
  sections: [
    {
      id: 'circ-adv-p1-intro',
      type: 'text' as const,
      content: `# Circles: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Almost every hard coordinate item hands you the circle in general form. Nothing can happen until you complete the square, and the difficulty is never the completing. It is what gets asked afterwards.

### Archetype 1: General Form to Center and Radius

**A circle is given by $4x^{2} + 4y^{2} + 16x - 24y - 92 = 0$. What are its center and radius?**

| Step | Work |
|------|------|
| Divide by the leading coefficient | $x^{2} + y^{2} + 4x - 6y - 23 = 0$ |
| Halve and square each linear coefficient | $(x + 2)^{2} + (y - 3)^{2} = 23 + 4 + 9$ |
| Read it off | Center $(-2, 3)$, $r^{2} = 36$, $r = 6$ |

**Planted choices:** anything built from $36$ where $6$ belongs, and the center read as $(2, -3)$. Write "$r = 6$" on your scratch paper, never "$r^{2} = 36$".

### The Leading-Coefficient Trap

Skip the division in that example and the halves become $8$ and $-12$, giving $92 + 64 + 144 = 300$: a "radius" of $\\sqrt{300} \\approx 17.3$, nearly three times too large, and it will be among the choices. Whenever $x^{2}$ and $y^{2}$ carry a coefficient other than $1$, divide every term by it before anything else.

Then check which quantity is wanted. Here the circumference is $2\\pi(6) = 12\\pi$ and the area is $\\pi(6)^{2} = 36\\pi$. Hard items offer both, along with $\\pi r$, which treats the radius as a diameter.

### Archetype 2: The Chord on an Axis or a Horizontal Line

**The same circle crosses the $x$-axis at two points. How far apart are they?**

| Step | Work |
|------|------|
| Set $y = 0$ | $(x + 2)^{2} + 9 = 36$ |
| Solve | $(x + 2)^{2} = 27$, so $x = -2 \\pm 3\\sqrt{3}$ |
| Subtract the two values | $6\\sqrt{3}$ |

**Faster:** the line is $3$ units from the center, and $(\\text{half-chord})^{2} + (\\text{distance})^{2} = r^{2}$. Half-chord $= \\sqrt{36 - 9} = 3\\sqrt{3}$; double it. A line $y = c$ or the $y$-axis works the same way.

**Planted choices:** $3\\sqrt{3}$ (the half-chord), $6$ (the radius) and $12$ (the diameter, which is the chord only when the line passes through the center).

### The Chord-and-Center Triangle

**The two crossing points and the center of that circle form a triangle. What are its perimeter and area?**

Two of the sides are radii, so the perimeter is $6\\sqrt{3} + 6 + 6 = 12 + 6\\sqrt{3}$. The triangle's height is the distance from the center to the line, so the area is $\\frac{1}{2}(6\\sqrt{3})(3) = 9\\sqrt{3}$.

**Planted choices:** the chord alone, the chord plus two diameters, and a perimeter built with $36$ as the radius.

### Parallel Chords

**A circle has radius $17$. Two parallel chords have lengths $16$ and $30$. How far apart are they?**

Each half-chord, the chord's distance from the center, and a radius form a right triangle. The distances are $\\sqrt{17^{2} - 8^{2}} = 15$ and $\\sqrt{17^{2} - 15^{2}} = 8$. Chords on the **same side** of the center are $15 - 8 = 7$ apart; chords on **opposite sides** are $15 + 8 = 23$ apart. Both numbers are offered, and one clause in the stem decides between them.`
    },
    {
      id: 'circ-adv-p1-q1',
      type: 'quiz' as const,
      question: `In the $xy$-plane, a circle is given by $3x^{2} + 3y^{2} - 12x + 30y + 36 = 0$. What is the circumference of this circle, to the nearest tenth?`,
      options: ['$25.9$', '$53.4$', '$94.2$', '$106.8$'],
      correctAnswer: 0,
      explanation: `Divide through by $3$ first: $x^{2} + y^{2} - 4x + 10y + 12 = 0$. Completing the square gives $(x - 2)^{2} + (y + 5)^{2} = -12 + 4 + 25 = 17$, so $r = \\sqrt{17}$ and the circumference is $2\\pi\\sqrt{17} \\approx 25.9$. $94.2$ skips the division and gets the tidy but wrong $r = 15$; $106.8$ uses $r^{2} = 17$ as though it were the radius; $53.4$ is the area $17\\pi$, not the circumference.`
    },
    {
      id: 'circ-adv-p1-q2',
      type: 'quiz' as const,
      question: `In the $xy$-plane, the line $y = 5$ intersects the circle $x^{2} + y^{2} - 10x + 2y - 74 = 0$ at two points. Those two points and the center of the circle form a triangle. What is the area of that triangle?`,
      options: ['$36$', '$48$', '$80$', '$96$'],
      correctAnswer: 1,
      explanation: `Completing the square: $(x - 5)^{2} + (y + 1)^{2} = 74 + 25 + 1 = 100$, so the center is $(5, -1)$ and $r = 10$. The line $y = 5$ is $6$ units from the center, so the half-chord is $\\sqrt{100 - 36} = 8$ and the chord is $16$. The area is $\\frac{1}{2}(16)(6) = 48$. $96$ leaves out the $\\frac{1}{2}$, $80$ uses the radius $10$ as the height, and $36$ is the triangle's perimeter, $16 + 10 + 10$.`
    },
    {
      id: 'circ-adv-p1-position',
      type: 'text' as const,
      content: `### Archetype 3: Inside, On, or Outside

Compare a point's distance $d$ from the center with $r$. Work with squares to skip the root: $d^{2} < r^{2}$ is inside, $d^{2} = r^{2}$ is on the circle, $d^{2} > r^{2}$ is outside.

**Faster:** substitute the point straight into the general form $x^{2} + y^{2} + Dx + Ey + F$. The result equals $d^{2} - r^{2}$, so a negative value means inside, zero means on the circle, and a positive value means outside. No completing the square is needed.

### Interior Example: "On" Is Not "Inside"

**For the circle $x^{2} + y^{2} - 8x + 6y - 75 = 0$, which of $(10, 5)$, $(-4, 3)$, $(12, 3)$, $(11, 2)$ lies in its interior?**

The circle is $(x - 4)^{2} + (y + 3)^{2} = 100$. The four values of $d^{2}$ are $36 + 64$, $64 + 36$, $64 + 36$ and $49 + 25 = 74$. Only $(11, 2)$ is inside. The other three are **on** the circle, and "on" is not "interior": hard items choose their wrong options that way, so test every choice.

### Shortest Distance From a Point to the Circle

**For the same circle, how far is $P(6, 4)$ from the nearest point of the circle?**

$d = \\sqrt{2^{2} + 7^{2}} = \\sqrt{53} \\approx 7.28$, which is less than $10$, so $P$ is inside and the answer is $r - d \\approx 2.72$. For an outside point it is $d - r$. Either way the farthest point of the circle is $d + r$ away.

**Planted choices:** $7.28$ (the distance to the center, which your work produces first), $17.28$ (the far side) and $10$ (the radius).

### Archetype 4: Horizontal and Vertical Tangent Lines

A line $y = c$ that meets a circle at exactly one point touches it at the very top or the very bottom: $c = k \\pm r$. For the circle above (center $(4, -3)$, $r = 10$) those lines are $y = 7$ and $y = -13$, and the vertical tangents are $x = 14$ and $x = -6$. Read the stem for "above", "below" or "the greater value".

### Tangent Example: "Exactly One Point"

**The line $y = c$ meets the circle $x^{2} + y^{2} + 2x - 12y + 21 = 0$ at exactly one point. What is the lesser of the two possible values of $c$?**

Completing the square: $(x + 1)^{2} + (y - 6)^{2} = -21 + 1 + 36 = 16$, so the center is $(-1, 6)$ and $r = 4$. The line touches at the top or the bottom: $c = 6 + 4 = 10$ or $c = 6 - 4 = 2$. The lesser value is $2$.

**Planted choices:** $10$ (the other tangent), $6$ (the line through the center, which cuts the circle twice), $4$ (the radius, which is not a $y$-value) and $-2$ (from subtracting the diameter).

### Two Circles That Touch

**Circle $A$ has center $(2, 1)$ and radius $5$. Circle $B$ has center $(11, 13)$ and radius $10$. Where do they touch?**

The centers are $\\sqrt{9^{2} + 12^{2}} = 15 = 5 + 10$ apart, so the circles are tangent externally and the contact point lies on the segment joining the centers, $5$ units from $A$'s center. That is $\\frac{5}{15} = \\frac{1}{3}$ of the way from $(2, 1)$ to $(11, 13)$: $(2 + 3, 1 + 4) = (5, 5)$.

**Planted choices:** the midpoint $(6.5, 7)$, right only for equal radii, and $(8, 9)$, which measures the wrong circle's radius from $A$.`
    },
    {
      id: 'circ-adv-p1-q4',
      type: 'quiz' as const,
      question: `In the $xy$-plane, the circle $x^{2} + y^{2} - 4x + 12y + 15 = 0$ is tangent to a vertical line that lies to the right of the circle. What is the equation of that line?`,
      options: ['$x = -3$', '$x = 2$', '$x = 7$', '$x = 12$'],
      correctAnswer: 2,
      explanation: `Completing the square: $(x - 2)^{2} + (y + 6)^{2} = -15 + 4 + 36 = 25$, so the center is $(2, -6)$ and $r = 5$. The rightmost point of the circle is at $x = 2 + 5 = 7$. $x = -3$ is the tangent on the left, $x = 2$ passes through the center, and $x = 12$ adds the diameter instead of the radius.`
    },
    {
      id: 'circ-adv-p1-q5',
      type: 'quiz' as const,
      question: `In the $xy$-plane, circle $A$ has center $(-1, 2)$ and radius $4$, and circle $B$ has center $(5, 10)$ and radius $6$. The two circles are tangent to each other. What are the coordinates of the point where they touch?`,
      options: ['$(2.4, 3.2)$', '$(1.4, 5.2)$', '$(2, 6)$', '$(2.6, 6.8)$'],
      correctAnswer: 1,
      explanation: `The centers are $\\sqrt{6^{2} + 8^{2}} = 10 = 4 + 6$ apart, so the contact point is $\\frac{4}{10}$ of the way from $A$'s center to $B$'s: $(-1 + 0.4 \\cdot 6,\\ 2 + 0.4 \\cdot 8) = (1.4, 5.2)$. $(2.4, 3.2)$ is only the displacement, not yet added to $(-1, 2)$. $(2, 6)$ is the midpoint, correct only for equal radii, and $(2.6, 6.8)$ measures $B$'s radius from $A$.`
    },
    {
      id: 'circ-adv-p1-tangents',
      type: 'text' as const,
      content: `### Archetype 5: The Tangent Line at a Given Point

A tangent is **perpendicular to the radius** at the point of contact.

**A circle has center $(-1, 4)$ and passes through $(3, 6)$. Where does the tangent at $(3, 6)$ cross the $x$-axis?**

| Step | Work |
|------|------|
| Slope of the radius | $\\frac{6 - 4}{3 - (-1)} = \\frac{1}{2}$ |
| Slope of the tangent | $-2$ |
| Tangent through $(3, 6)$ | $y - 6 = -2(x - 3)$, so $y = -2x + 12$ |
| Set $y = 0$ | $x = 6$ |

**Planted choices:** $12$ (the $y$-intercept: right line, wrong axis), $-9$ (the $x$-intercept if you keep the radius's slope $\\frac{1}{2}$) and $-2$ (the slope itself).

### Tangent at a Point: Circle in General Form

**The circle $x^{2} + y^{2} - 2x + 4y - 35 = 0$ passes through $(3, 4)$. Where does the tangent at $(3, 4)$ cross the $y$-axis?**

Only the center is needed, and it comes straight from the coefficients: $(1, -2)$. The radius to $(3, 4)$ has slope $\\frac{4 - (-2)}{3 - 1} = 3$, so the tangent has slope $-\\frac{1}{3}$: $y - 4 = -\\frac{1}{3}(x - 3)$, or $y = -\\frac{1}{3}x + 5$. It crosses the $y$-axis at $5$.

**Planted choices:** $15$ (the $x$-intercept), $-5$ (the $y$-intercept of the line with the radius's slope $3$) and $-\\frac{1}{3}$ (the slope).

### Archetype 6: A Tangent Line With an Unknown Constant

No contact point is given, so use the fact that a tangent meets the circle **exactly once**: substitute the line and set the discriminant to $0$.

**The line $y = 3x + k$ is tangent to the circle $x^{2} + y^{2} = 40$. What is the negative value of $k$?**

| Step | Work |
|------|------|
| Substitute | $x^{2} + (3x + k)^{2} = 40$ |
| Collect | $10x^{2} + 6kx + (k^{2} - 40) = 0$ |
| Discriminant zero | $36k^{2} - 40(k^{2} - 40) = 0$ |
| Solve | $k^{2} = 400$, so $k = \\pm 20$; the stem wants $-20$ |

There are always two parallel tangents, so there are two values, and the stem names one. The other is planted.

### Unknown Constant, Center Off the Origin

**The line $y = -x + k$ is tangent to the circle $x^{2} + y^{2} - 6x - 4y + 5 = 0$. What is the greater value of $k$?**

Complete the square first: $(x - 3)^{2} + (y - 2)^{2} = 8$. Substituting $y = -x + k$ gives $(x - 3)^{2} + (k - 2 - x)^{2} = 8$, which collects to $2x^{2} - (2k + 2)x + (k - 2)^{2} + 1 = 0$. Discriminant zero: $(2k + 2)^{2} - 8\\left[(k - 2)^{2} + 1\\right] = 0$ reduces to $k^{2} - 10k + 9 = 0$, so $k = 1$ or $k = 9$. The greater value is $9$.

**Check:** the two values sit equally far from the $k$ that sends the line through the center. Here that is $k = 3 + 2 = 5$, and $1$ and $9$ are each $4$ away. The middle value, $5$, is planted.

### A Tangent Through the Origin

**The line $y = mx$, with $m > 0$, is tangent to $(x - 10)^{2} + y^{2} = 64$. What is the $x$-coordinate of the point of tangency?**

Call the origin $O$, the center $C(10, 0)$ and the contact point $T$. The radius meets the tangent at a right angle, so triangle $OTC$ is right-angled at $T$ with $OC = 10$ and $CT = 8$, which makes $OT = 6$. The angle at $O$ has cosine $\\frac{6}{10}$ and sine $\\frac{8}{10}$, so $T$ is at $x = 6 \\cdot \\frac{6}{10} = 3.6$ and $y = 6 \\cdot \\frac{8}{10} = 4.8$.

### Tangent Through the Origin: Every Version

The same right triangle answers whatever the last sentence asks:

- **The slope:** $m = \\frac{y}{x} = \\frac{4.8}{3.6} = \\frac{4}{3}$, which is also $\\frac{CT}{OT} = \\frac{8}{6}$.
- **The length of the tangent segment** from the origin: $OT = 6$.
- **A check:** $T$ must be $8$ from the center, and $(3.6 - 10)^{2} + 4.8^{2} = 40.96 + 23.04 = 64$.

**Planted choices** when the $x$-coordinate is asked: $4.8$ (the $y$-coordinate), $\\frac{4}{3}$ (the slope), $6$ (the tangent's length) and $10$ (the center). The condition $m > 0$ matters: the mirror-image tangent touches at $(3.6, -4.8)$.`
    },
    {
      id: 'circ-adv-p1-q3',
      type: 'quiz' as const,
      question: `In the $xy$-plane, a circle has center $(-2, 1)$ and passes through the point $(4, 3)$. The line tangent to the circle at $(4, 3)$ crosses the $y$-axis at what value of $y$?`,
      options: ['$-9$', '$\\frac{5}{3}$', '$5$', '$15$'],
      correctAnswer: 3,
      explanation: `The radius to $(4, 3)$ has slope $\\frac{3 - 1}{4 - (-2)} = \\frac{1}{3}$, so the tangent has slope $-3$. Through $(4, 3)$: $y - 3 = -3(x - 4)$, so $y = -3x + 15$ and the $y$-intercept is $15$. $\\frac{5}{3}$ keeps the radius's slope $\\frac{1}{3}$ for the tangent; $-9$ takes the reciprocal but drops the negative sign; $5$ is the $x$-intercept of the correct line.`
    },
    {
      id: 'circ-adv-p1-q6',
      type: 'quiz' as const,
      question: `In the $xy$-plane, the line $y = mx$, where $m > 0$, is tangent to the circle $(x - 13)^{2} + y^{2} = 25$. To the nearest hundredth, what is the $x$-coordinate of the point where the line touches the circle?`,
      options: ['$0.42$', '$4.62$', '$11.08$', '$12.00$'],
      correctAnswer: 2,
      explanation: `The origin, the point of tangency and the center $(13, 0)$ form a right triangle with hypotenuse $13$ and one leg $5$ (the radius), so the tangent segment from the origin has length $12$. The angle at the origin has cosine $\\frac{12}{13}$, so $x = 12 \\cdot \\frac{12}{13} = \\frac{144}{13} \\approx 11.08$. $12.00$ is the length of the tangent segment, not a coordinate; $4.62$ is the $y$-coordinate $\\frac{60}{13}$; $0.42$ is the slope $\\frac{5}{12}$.`
    },
    {
      id: 'circ-adv-p1-sectors',
      type: 'text' as const,
      content: `### Archetype 7: Arcs and Sectors in Mixed Units

Two sets of formulas, and the unit of the angle decides which:

- **Radians:** arc $= r\\theta$, sector area $= \\frac{1}{2}r^{2}\\theta$.
- **Degrees:** arc $= \\frac{\\theta}{360}(2\\pi r)$, sector area $= \\frac{\\theta}{360}(\\pi r^{2})$.

To convert, multiply degrees by $\\frac{\\pi}{180}$. Hard items put a degree angle and a radian angle in the same question.

**A circle has radius $12$. Sector $A$ has a central angle of $50$ degrees and sector $B$ has a central angle of $\\frac{\\pi}{3}$ radians. How much larger is sector $B$?**

Sector $A$: $\\frac{50}{360}(144\\pi) = 20\\pi$. Sector $B$: $\\frac{1}{2}(144)\\left(\\frac{\\pi}{3}\\right) = 24\\pi$. The difference is $4\\pi \\approx 12.57$.

**Planted choices:** each sector's own area ($62.83$ and $75.40$), and $4$, the difference before multiplying by $\\pi$. Putting $50$ into $\\frac{1}{2}r^{2}\\theta$ gives $3600$, a number too large to be a slice of this circle; that size check catches the unit error.

### Sector Perimeter, and Working Back From the Area

**Perimeter.** A sector's perimeter is its arc **plus two radii**. Radius $10$, central angle $\\frac{3\\pi}{4}$ radians: the arc is $10 \\cdot \\frac{3\\pi}{4} \\approx 23.56$ and the perimeter is $23.56 + 20 = 43.56$. The arc alone is planted. So is the area, $\\frac{1}{2}(100)\\left(\\frac{3\\pi}{4}\\right) \\approx 117.81$.

**Area given, arc wanted.** A sector has area $20\\pi$ and a central angle of $72$ degrees. It is $\\frac{72}{360} = \\frac{1}{5}$ of its circle, so $\\frac{1}{5}\\pi r^{2} = 20\\pi$ gives $r = 10$. The arc is $\\frac{1}{5}(2\\pi \\cdot 10) = 4\\pi \\approx 12.57$.

**Planted choices:** $10$ (the radius, found on the way), $32.57$ (the whole perimeter) and $62.83$ (the full circumference). The fraction of the circle is the same for arc and for area: find it once and use it twice.`
    },
    {
      id: 'circ-adv-p1-q7',
      type: 'quiz' as const,
      question: `A sector of a circle has radius $18$ cm and a central angle of $140$ degrees. What is the perimeter of the sector, to the nearest tenth of a centimeter?`,
      options: ['$80.0$', '$44.0$', '$62.0$', '$395.8$'],
      correctAnswer: 0,
      explanation: `The arc is $\\frac{140}{360}(2\\pi \\cdot 18) = 14\\pi \\approx 43.98$ cm, and the perimeter adds two radii: $43.98 + 36 \\approx 80.0$ cm. $44.0$ is the arc alone, $62.0$ adds only one radius, and $395.8$ is the sector's area $126\\pi$, a different quantity.`
    },
    {
      id: 'circ-adv-p1-q8',
      type: 'quiz' as const,
      question: `A sector of a circle has an area of $48\\pi$ square centimeters and a central angle of $\\dfrac{2\\pi}{3}$ radians. What is the length of the sector's arc, to the nearest tenth of a centimeter?`,
      options: ['$12.0$', '$25.1$', '$49.1$', '$75.4$'],
      correctAnswer: 1,
      explanation: `From $\\frac{1}{2}r^{2}\\left(\\frac{2\\pi}{3}\\right) = 48\\pi$, $r^{2} = 144$ and $r = 12$. The arc is $r\\theta = 12 \\cdot \\frac{2\\pi}{3} = 8\\pi \\approx 25.1$ cm. $12.0$ is the radius, the value found on the way; $49.1$ is the sector's whole perimeter, arc plus two radii; $75.4$ is the full circumference $24\\pi$.`
    }
  ]
}
