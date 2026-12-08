export const lessonData = {
  topicSlug: 'sat-geometry-trigonometry-advanced',
  sections: [
    {
      id: 'geot-adv-p1-intro',
      type: 'text' as const,
      content: `# Geometry & Trigonometry: The 700-800 Patterns

**Part 1 of 3 — The Archetypes Hard-Tier Items Are Built From**

Half of the hard items are right-triangle trigonometry and similar figures. The other half are coordinate geometry. Most come with no figure, so sketch every one. Almost every wrong option is a correct value from the middle of the work.

### Archetype 1: Two Sightings, One Height

Each sighting is a right triangle with the height $h$ opposite the angle, so its ground distance is $\\frac{h}{\\tan\\theta}$.

**From level ground, the top of a mast is sighted at $35^{\\circ}$. From a point $20$ m closer, the angle is $50^{\\circ}$. How tall is the mast?**

The two ground distances differ by the walk: $\\frac{h}{\\tan 35^{\\circ}} - \\frac{h}{\\tan 50^{\\circ}} = 20$, so $h(1.4281 - 0.8391) = 20$ and $h \\approx 34.0$ m.

**Planted:** $48.5$ and $28.5$ (the two ground distances), $14.0$ (from $20\\tan 35^{\\circ}$, which treats the walk as the whole distance), and $40.7$ (subtracting the tangents instead of their reciprocals).

### Opposite Sides, and a Known Height

**A balloon floats above a point between two observers, who stand $300$ m apart on level ground in line with that point. They sight it at $30^{\\circ}$ and $55^{\\circ}$. How high is it?** The distances add: $h(1.7321 + 0.7002) = 300$, so $h \\approx 123.3$ m. Subtracting is the planted slip.

**From a cliff top $40$ m above the sea, a boat is sighted at an angle of depression of $18^{\\circ}$, and later at $33^{\\circ}$. How far did it travel toward the cliff?** An angle of depression equals the angle of elevation from the boat. The height is known, so no equation is needed: $\\frac{40}{\\tan 18^{\\circ}} - \\frac{40}{\\tan 33^{\\circ}} \\approx 123.1 - 61.6 = 61.5$ m. Both distances are options.

### Two Angles of Depression From One Roof

**From the roof of an $80$ m tower, the angle of depression to the base of a nearby building is $50^{\\circ}$, and to that building's roof it is $25^{\\circ}$. How tall is the building?**

| Step | Work |
|------|------|
| Gap between them, from the base sighting | $\\frac{80}{\\tan 50^{\\circ}} \\approx 67.1$ m |
| Drop from the observer to the lower roof | $67.1\\tan 25^{\\circ} \\approx 31.3$ m |
| Height of the building | $80 - 31.3 = 48.7$ m |

**Planted:** $31.3$, the drop, which is how far the lower roof sits BELOW the observer, and $67.1$, the gap. The answer is the tower's height minus the drop.

### The Foot of an Altitude Splits the Figure

An altitude makes two right triangles. Work in each, then add or subtract along the side it lands on.

**In triangle $PQR$, the altitude from $P$ meets $\\overline{QR}$ at $H$, between $Q$ and $R$. $PH = 9$, $QH = 4$, and angle $R$ is $40^{\\circ}$. Find $QR$.** $HR = \\frac{9}{\\tan 40^{\\circ}} \\approx 10.7$, so $QR \\approx 14.7$. Planted: $10.7$ alone, and $14.0$, which is $PR = \\frac{9}{\\sin 40^{\\circ}}$.

**Triangle $ABC$ has a right angle at $B$, $AB = 20$, and angle $A = 35^{\\circ}$. $D$ is the foot of the altitude from $B$. Find $DC$.** $AC = \\frac{20}{\\cos 35^{\\circ}} \\approx 24.4$ and $AD = 20\\cos 35^{\\circ} \\approx 16.4$, so $DC \\approx 8.0$. Planted: $16.4$, and the altitude $11.5$.`
    },
    {
      id: 'geot-adv-p1-q1',
      type: 'quiz' as const,
      question: `The top of a lighthouse is $45$ m above the water. Two boats lie on opposite sides of the lighthouse, in line with its base. From one boat the angle of elevation to the top is $18$ degrees, and from the other it is $31$ degrees. To the nearest tenth of a meter, how far apart are the boats?`,
      options: ['$41.7$', '$63.6$', '$138.5$', '$213.4$'],
      correctAnswer: 3,
      explanation: `The ground distances are $\\frac{45}{\\tan 18^{\\circ}} \\approx 138.5$ and $\\frac{45}{\\tan 31^{\\circ}} \\approx 74.9$. The boats are on opposite sides, so the distances add: $138.5 + 74.9 = 213.4$ m. $63.6$ subtracts them, which is right only for boats on the same side. $138.5$ is one distance alone, and $41.7$ multiplies by the tangents instead of dividing.`
    },
    {
      id: 'geot-adv-p1-q2',
      type: 'quiz' as const,
      question: `From a window $50$ m above level ground, the angle of depression to the base of a monument is $40$ degrees, and the angle of depression to the top of the monument is $15$ degrees. To the nearest tenth of a meter, how tall is the monument?`,
      options: ['$16.0$', '$34.0$', '$36.6$', '$59.6$'],
      correctAnswer: 1,
      explanation: `The sighting to the base gives the horizontal distance: $\\frac{50}{\\tan 40^{\\circ}} \\approx 59.6$ m. The line of sight to the top drops $59.6\\tan 15^{\\circ} \\approx 16.0$ m, so the monument is $50 - 16.0 = 34.0$ m tall. $16.0$ is the drop below the window, not the height, and $59.6$ is the horizontal distance. $36.6$ uses $50$ m as the horizontal distance, which would be true only for a $45$-degree sighting.`
    },
    {
      id: 'geot-adv-p1-ratio',
      type: 'text' as const,
      content: `### Archetype 2: A Trig Ratio Names a Triangle

A ratio gives a shape, not a size. Write the sides as multiples of $k$, find $k$ from the one given length, then answer.

**Right triangle $ABC$ has its right angle at $C$, $\\tan A = \\frac{5}{12}$, and $AB = 39$. Find the perimeter.** The legs are $5k$ and $12k$, and the hypotenuse is $13k = 39$, so $k = 3$. Sides $15$, $36$, $39$: perimeter $90$. Planted: $51$ (legs only), $30$ (the unscaled $5 + 12 + 13$), $270$ (the area).

**A ramp rises at angle $x$, where $\\sin x = 0.6$, and its horizontal run is $12$ ft. Find the rise.** $\\sin x = \\frac{3}{5}$: rise $3k$, ramp $5k$, run $4k = 12$. So $k = 3$ and the rise is $9$ ft. Planted: $7.2$, from $12(0.6)$, which treats the run as the hypotenuse, and $15$, the ramp.

Know $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$, $20$-$21$-$29$.

### When the Ratio Is Not a Triple

**For an acute angle $\\theta$, $\\tan\\theta = \\frac{2}{3}$. What is the value of $\\sin\\theta\\cos\\theta$?**

Draw the triangle: opposite $2$, adjacent $3$, hypotenuse $\\sqrt{2^{2} + 3^{2}} = \\sqrt{13}$. Then

$\\sin\\theta\\cos\\theta = \\frac{2}{\\sqrt{13}} \\cdot \\frac{3}{\\sqrt{13}} = \\frac{6}{13}$

**Planted:** $\\frac{5}{\\sqrt{13}}$ (the ratios added, not multiplied), $\\frac{6}{\\sqrt{13}}$ (one square root lost), and $\\frac{2}{3}$ (the tangent itself). No inverse tangent is needed. The same drawing gives every other ratio of the angle, exactly.

### A Ladder That Slides

**A $25$-foot ladder leans on a vertical wall at $65^{\\circ}$ to level ground. Its base is pulled $3$ feet farther from the wall. How far does the top slide down?**

| Step | Work |
|------|------|
| Base and top at the start | $25\\cos 65^{\\circ} \\approx 10.57$ and $25\\sin 65^{\\circ} \\approx 22.66$ |
| New base | $10.57 + 3 = 13.57$ |
| New top (the ladder is still $25$) | $\\sqrt{25^{2} - 13.57^{2}} \\approx 21.00$ |
| Slide | $22.66 - 21.00 \\approx 1.7$ ft |

**Planted:** $3.0$ (assuming the top drops as far as the base moves), and the two heights. The angle has changed, so the second position is Pythagoras, not trigonometry.

### Two Legs at Two Angles

**A trail climbs $600$ m in a straight line at $10^{\\circ}$ above the horizontal, then $400$ m at $30^{\\circ}$, in the same vertical plane. What is the straight-line distance from start to finish?**

Split each leg into components and add like with like.

- Vertical: $600\\sin 10^{\\circ} + 400\\sin 30^{\\circ} \\approx 104.2 + 200 = 304.2$
- Horizontal: $600\\cos 10^{\\circ} + 400\\cos 30^{\\circ} \\approx 590.9 + 346.4 = 937.3$
- Distance: $\\sqrt{937.3^{2} + 304.2^{2}} \\approx 985$ m

**Planted:** $1000$ (adding the two lengths, right only if the legs were in line), and $937$ and $304$ (one component each).`
    },
    {
      id: 'geot-adv-p1-q3',
      type: 'quiz' as const,
      question: 'In right triangle $ABC$, the right angle is at $C$, $\\tan A = \\dfrac{20}{21}$, and the hypotenuse $AB$ has length $87$. What is the perimeter of triangle $ABC$?',
      options: [
        '$123$',
        '$128$',
        '$210$',
        '$1890$'
      ],
      correctAnswer: 2,
      explanation: 'A tangent of $\\frac{20}{21}$ means the legs are $20k$ and $21k$, so the hypotenuse is $29k$ (the $20$-$21$-$29$ triple). From $29k = 87$, $k = 3$, so the legs are $60$ and $63$ and the perimeter is $60 + 63 + 87 = 210$. $123$ is the sum of the legs only. $128$ uses the ratio numbers $20$ and $21$ as if they were the leg lengths, and $1890$ is the area $\\frac{1}{2}(60)(63)$.'
    },
    {
      id: 'geot-adv-p1-q4',
      type: 'quiz' as const,
      question: `A $25$-foot ladder leans against a vertical wall, making an angle $x$ with the level ground, where $\\sin x = \\dfrac{24}{25}$. The base of the ladder is then pulled $8$ feet farther from the wall, with the top still resting on the wall. How many feet does the top of the ladder slide down the wall?`,
      options: ['$4$', '$8$', '$16$', '$20$'],
      correctAnswer: 0,
      explanation: `With $\\sin x = \\frac{24}{25}$ and a $25$-foot ladder, the top is $24$ feet up and the base is $7$ feet out (a $7$-$24$-$25$ triangle). After the pull the base is $15$ feet out, so the top is at $\\sqrt{25^{2} - 15^{2}} = 20$ feet, a slide of $24 - 20 = 4$ feet. $20$ is the new height, not the change. $8$ assumes the top drops as far as the base moves, and $16$ subtracts the $8$ feet from the original height.`
    },
    {
      id: 'geot-adv-p1-comp-similar',
      type: 'text' as const,
      content: `### Archetype 3: Sine of One Is Cosine of the Other

The acute angles of a right triangle add to $90^{\\circ}$, so $\\sin\\theta = \\cos(90^{\\circ} - \\theta)$.

**$\\sin(a + 5^{\\circ}) = \\cos(2a + 10^{\\circ})$, and both angles are acute. What is $\\sin(a + 5^{\\circ})$?** The angles are complementary: $(a + 5) + (2a + 10) = 90$, so $a = 25$. The angle is $30^{\\circ}$ and its sine is $\\frac{1}{2}$. Planted: $\\frac{\\sqrt{3}}{2}$, the sine of the other angle, and whatever comes from setting the two angles equal.

**The acute angles of a right triangle measure $(3x + 5)^{\\circ}$ and $(4x + 1)^{\\circ}$. Find the smaller.** $7x + 6 = 90$, so $x = 12$ and the angles are $41^{\\circ}$ and $49^{\\circ}$. Planted: $12$, $49$, and $45$.

### Complementary Angles Inside One Triangle

If $D$ and $F$ are the acute angles: $\\sin F = \\cos D$, $\\cos F = \\sin D$, and $\\tan F = \\frac{1}{\\tan D}$.

**Triangle $DEF$ has its right angle at $E$ and $\\cos D = \\frac{3}{5}$. What is $\\sin F \\cdot \\tan D$?** $\\sin F = \\cos D = \\frac{3}{5}$. The sides are $3$-$4$-$5$ with the $4$ opposite $D$, so $\\tan D = \\frac{4}{3}$. The product is $\\frac{3}{5} \\cdot \\frac{4}{3} = \\frac{4}{5}$. Planted: $\\frac{3}{5}$ (stopping at $\\sin F$) and $\\frac{9}{20}$ (the tangent inverted).

**With a letter.** In right triangle $ABC$ with the right angle at $C$, $\\sin B = p$. Then $\\tan A = \\frac{1}{\\tan B} = \\frac{\\cos B}{\\sin B}$, so $\\cos B \\cdot \\tan A = \\frac{\\cos^{2} B}{\\sin B} = \\frac{1 - p^{2}}{p}$.

### Archetype 4: Lengths Scale by $k$, Areas by $k^{2}$

**In triangle $JKL$, $M$ is on $\\overline{JK}$ and $N$ is on $\\overline{JL}$, with $\\overline{MN}$ parallel to $\\overline{KL}$. $JM:MK = 1:2$, and triangle $JMN$ has area $12$. Find the area of quadrilateral $MKLN$.**

| Step | Work |
|------|------|
| Part to whole | $JM:JK = 1:3$, not $1:2$ |
| Area ratio | $\\left(\\frac{1}{3}\\right)^{2} = \\frac{1}{9}$, so triangle $JKL$ has area $108$ |
| Quadrilateral | $108 - 12 = 96$ |

**Planted:** $108$ (the whole triangle), $48$ (from squaring $1:2$), and $24$ (the linear ratio $3$ used for area, then the subtraction).

### Area Differences, and Enlargements Run Backwards

**Two similar triangles have corresponding sides $4$ and $12$. The larger has $160$ square units more area. Find the smaller area.** $k = 3$, so the areas are $A$ and $9A$: $9A - A = 160$ and $A = 20$. Planted: $80$ (from $3A - A$), $180$ (the larger triangle), and $17.8$ (from $160 \\div 9$).

**A $10$ by $14$ inch print is enlarged, same shape, to $1.44$ times the area. Find the new perimeter.** The linear factor is $\\sqrt{1.44} = 1.2$, so the print is $12$ by $16.8$ and its perimeter is $57.6$ inches. Planted: $69.1$ (the old perimeter times $1.44$) and $48$ (the old perimeter).

### Shadows: Find the Lamp First

**A streetlamp casts a $7$-foot shadow of a $5$-foot post that stands $21$ feet from the lamp's base. How long is the shadow of a $4$-foot sign that stands $24$ feet from the base?**

The lamp, the top of the object and the tip of the shadow are in line, so the object's triangle and the lamp's triangle share the tip and are similar.

- Post: the tip is $21 + 7 = 28$ ft from the base, so $\\frac{5}{7} = \\frac{H}{28}$ and the lamp is $H = 20$ ft high.
- Sign: $\\frac{4}{s} = \\frac{20}{s + 24}$, so $4s + 96 = 20s$ and $s = 6$ ft.

**Planted:** $20$ (the lamp), and $4.8$, from $\\frac{4}{20} = \\frac{s}{24}$, which measures to the sign instead of to the tip of its shadow.`
    },
    {
      id: 'geot-adv-p1-q5',
      type: 'quiz' as const,
      question: `For an acute angle measure $t$ in degrees, $\\sin(2t + 6^{\\circ}) = \\cos(3t + 4^{\\circ})$, and both angle expressions are between $0^{\\circ}$ and $90^{\\circ}$. What is the value of $t$?`,
      options: ['$2$', '$16$', '$34$', '$52$'],
      correctAnswer: 1,
      explanation: `Sine and cosine are equal when their angles are complementary, so $(2t + 6) + (3t + 4) = 90$, giving $5t + 10 = 90$ and $t = 16$. $2$ comes from setting the two angles equal ($2t + 6 = 3t + 4$), and $34$ comes from making them add to $180^{\\circ}$. $52$ is the measure of the second angle, $3t + 4$, at the correct $t = 16$.`
    },
    {
      id: 'geot-adv-p1-q6',
      type: 'quiz' as const,
      question: `In triangle $PQR$, point $S$ lies on $\\overline{PQ}$ and point $T$ lies on $\\overline{PR}$ so that $\\overline{ST}$ is parallel to $\\overline{QR}$. The ratio $PS:SQ$ is $2:3$, and the area of quadrilateral $SQRT$ is $147$ square units. What is the area, in square units, of triangle $PST$?`,
      options: ['$28$', '$58.8$', '$65.3$', '$98$'],
      correctAnswer: 0,
      explanation: `$PS:SQ = 2:3$ means $PS:PQ = 2:5$, so triangle $PST$ has $\\frac{4}{25}$ of the area of triangle $PQR$ and the quadrilateral has the other $\\frac{21}{25}$. From $\\frac{21}{25}[PQR] = 147$, $[PQR] = 175$ and $[PST] = 175 - 147 = 28$. $65.3$ squares the part-to-part ratio, taking $\\frac{4}{9}$ of $147$. $58.8$ and $98$ use the unsquared ratios $\\frac{2}{5}$ and $\\frac{2}{3}$.`
    },
    {
      id: 'geot-adv-p1-area',
      type: 'text' as const,
      content: `### Archetype 5: One Area, Three Bases

A triangle has one area, whichever side you call the base. Compute it with the easy base, then solve $\\text{Area} = \\frac{1}{2}(\\text{other base})(h)$ for the altitude you want.

**In triangle $RST$, $RS = RT = 13$ and $ST = 10$. Find the altitude from $S$ to $\\overline{RT}$.**

| Step | Work |
|------|------|
| Altitude from $R$ bisects $\\overline{ST}$ | $\\sqrt{13^{2} - 5^{2}} = 12$ |
| Area | $\\frac{1}{2}(10)(12) = 60$ |
| Same area on base $RT$ | $60 = \\frac{1}{2}(13)h$, so $h = \\frac{120}{13} \\approx 9.23$ |

**Planted:** $12$ (the altitude from the wrong vertex), $60$ (the area), and $4.62$ (the area divided by the base without doubling).

### The Altitude to the Hypotenuse

**A right triangle has legs $15$ and $20$. The altitude to the hypotenuse cuts the hypotenuse into two segments. By how much do the segments differ?**

The hypotenuse is $25$. Area: $\\frac{1}{2}(15)(20) = 150 = \\frac{1}{2}(25)h$, so the altitude is $h = 12$.

Each small triangle is similar to the whole one, so the segment next to a leg is $\\frac{\\text{leg}^{2}}{\\text{hypotenuse}}$: $\\frac{15^{2}}{25} = 9$ and $\\frac{20^{2}}{25} = 16$. They add to $25$, as they must. Pythagoras agrees: $\\sqrt{15^{2} - 12^{2}} = 9$. The difference is $7$.

**Planted:** $9$ and $16$ (the segments), $12$ (the altitude), and $5$ (the difference of the legs).

### Two Right Triangles on One Diagonal

**In quadrilateral $EFGH$, the angles at $F$ and $H$ are right angles, $EF = 7$, $FG = 24$, and $GH = 15$. Find the area.**

Diagonal $\\overline{EG}$ is the hypotenuse of both right triangles.

- Triangle $EFG$: $EG = \\sqrt{7^{2} + 24^{2}} = 25$, area $\\frac{1}{2}(7)(24) = 84$.
- Triangle $EHG$: the missing leg is $EH = \\sqrt{25^{2} - 15^{2}} = 20$, area $\\frac{1}{2}(15)(20) = 150$. Total: $234$.

**Planted:** $84$ (one triangle), $271.5$ (using the diagonal $25$ as a leg of the second triangle), and $468$ (no halves). If the missing leg is not a whole number, keep the square root and round at the end.

### No Figure? Put It on Axes

**An isosceles triangle has base $12$ and an altitude of $8$ to that base. $M$ is the midpoint of one of the equal sides. How far is $M$ from the opposite end of the base?**

Place the base from $(-6, 0)$ to $(6, 0)$ and the apex at $(0, 8)$. Each equal side is $\\sqrt{6^{2} + 8^{2}} = 10$. The midpoint of the side from $(0, 8)$ to $(6, 0)$ is $M = (3, 4)$, and its distance to $(-6, 0)$ is $\\sqrt{9^{2} + 4^{2}} = \\sqrt{97} \\approx 9.8$.

**Planted:** $10$ (the side found on the way), $5$ (half of it), and $8$ (the altitude). A median is not an altitude and not a side: compute it.`
    },
    {
      id: 'geot-adv-p1-q7',
      type: 'quiz' as const,
      question: `A right triangle has legs of length $8$ and $15$. What is the length of the altitude drawn to the hypotenuse, to the nearest hundredth?`,
      options: ['$3.53$', '$3.76$', '$7.06$', '$8.50$'],
      correctAnswer: 2,
      explanation: `The hypotenuse is $17$ and the area is $\\frac{1}{2}(8)(15) = 60$. Using the hypotenuse as the base, $60 = \\frac{1}{2}(17)h$, so $h = \\frac{120}{17} \\approx 7.06$. $3.53$ divides the area by the hypotenuse without doubling. $3.76$ is $\\frac{8^{2}}{17}$, a segment of the hypotenuse, and $8.50$ is half the hypotenuse, the median rather than the altitude.`
    },
    {
      id: 'geot-adv-p1-q8',
      type: 'quiz' as const,
      question: `In quadrilateral $WXYZ$, the angles at $X$ and $Z$ are right angles, $WX = 8$, $XY = 15$, and $YZ = 10$. What is the area of quadrilateral $WXYZ$, to the nearest tenth?`,
      options: ['$60.0$', '$68.7$', '$128.7$', '$145.0$'],
      correctAnswer: 2,
      explanation: `Diagonal $\\overline{WY}$ is the hypotenuse of both right triangles: $WY = \\sqrt{8^{2} + 15^{2}} = 17$, so $WZ = \\sqrt{17^{2} - 10^{2}} = \\sqrt{189} \\approx 13.75$. The areas are $\\frac{1}{2}(8)(15) = 60$ and $\\frac{1}{2}(10)(13.75) \\approx 68.7$, for a total of about $128.7$. $60.0$ and $68.7$ are the two triangles separately. $145.0$ uses the diagonal $17$ as a leg of the second triangle.`
    },
    {
      id: 'geot-adv-p1-coord',
      type: 'text' as const,
      content: `### Archetype 6: A Distance Gives Two Points, a Condition Picks One

**$P(a, 7)$ is $15$ units from $A(4, -2)$, and $a < 0$. Find the midpoint of $\\overline{AP}$.** $(a - 4)^{2} + 9^{2} = 15^{2}$, so $(a - 4)^{2} = 144$ and $a = 16$ or $a = -8$. The condition keeps $a = -8$, and the midpoint is $(-2, 2.5)$. The answer built from $a = 16$ is always an option.

**$A(-2, 3)$ and $B(4, 11)$ are the ends of a diameter of a circle, and $(k, 10)$ is on the circle. Find the sum of the possible values of $k$.** The center is the midpoint $(1, 7)$ and the radius is $\\frac{1}{2}\\sqrt{6^{2} + 8^{2}} = 5$. Then $(k - 1)^{2} + 3^{2} = 25$, so $k = 5$ or $k = -3$, and the sum is $2$. With no condition, both values count. Planted: $5$, and $1$ (the center).

### Midpoints, Three Ways

- **Backwards.** $M(2, 5)$ is the midpoint of $\\overline{AB}$ and $A = (-3, 1)$. Then $B = 2M - A = (7, 9)$. Planted: $M - A = (5, 4)$.
- **On a line.** $A = (0, -2)$, $B = (10, y)$, and the midpoint lies on $y = 2x$. The midpoint is $\\left(5, \\frac{y - 2}{2}\\right)$, so $\\frac{y - 2}{2} = 10$ and $y = 22$. Then $AB = \\sqrt{10^{2} + 24^{2}} = 26$. Planted: $13$, midpoint to endpoint.
- **Ends on the axes.** $M(-6, 2.5)$ is the midpoint of $\\overline{PQ}$, with $P$ on the $x$-axis and $Q$ on the $y$-axis. Each intercept is double a midpoint coordinate: $P = (-12, 0)$, $Q = (0, 5)$, and $PQ = 13$. Planted: $6.5$, half of it.

### Moving a Set Distance Along a Line

**Line $\\ell$ passes through $(1, -4)$ and is perpendicular to $8x + 15y = 30$. Point $Q$ is on $\\ell$, $34$ units from $(1, -4)$ and to its right. Find $Q$.**

The given line has slope $-\\frac{8}{15}$, so $\\ell$ has slope $\\frac{15}{8}$. One step of $8$ right and $15$ up covers $\\sqrt{8^{2} + 15^{2}} = 17$ units, and $34$ units is two steps: $Q = (1 + 16, -4 + 30) = (17, 26)$.

**Planted:** the other coordinate, and $30$, the change in $y$ without the starting $-4$.

**Parallel version.** A line parallel to $y = -\\frac{1}{3}x + 2$ through $(-1, 5)$ reaches $x = 8$ after $9$ right and $3$ down, at $(8, 2)$. The distance is $\\sqrt{9^{2} + 3^{2}} \\approx 9.5$.

### Equidistant Means the Perpendicular Bisector

**$P$ lies on $y = x + 1$ and is equidistant from $A(2, 1)$ and $B(8, 3)$. Find $PA$.**

| Step | Work |
|------|------|
| Midpoint and slope of $\\overline{AB}$ | $(5, 2)$ and $\\frac{1}{3}$ |
| Perpendicular bisector | slope $-3$: $y = -3x + 17$ |
| Meet $y = x + 1$ | $x = 4$, $y = 5$, so $P = (4, 5)$ |
| Distance | $PA = \\sqrt{2^{2} + 4^{2}} \\approx 4.47$ |

**Planted:** $3.16$ (half of $AB$) and $6.32$ (all of $AB$).

**On an axis, skip the bisector.** $C(x, 0)$ equidistant from $(-3, 2)$ and $(5, 6)$: $(x + 3)^{2} + 4 = (x - 5)^{2} + 36$. The squares cancel and $x = 3$. To find where a bisector crosses an axis, set $y = 0$ or $x = 0$ in its equation.

### The Closest Point on a Line

**Which point of $y = \\frac{4}{3}x + 1$ is closest to $P(10, 6)$, and how far away is it?**

The shortest path is perpendicular to the line. Through $P$ it has slope $-\\frac{3}{4}$: $y - 6 = -\\frac{3}{4}(x - 10)$. Set the two lines equal and multiply by $12$: $16x + 12 = -9x + 162$, so $x = 6$ and $y = 9$. The closest point is $(6, 9)$, at distance $\\sqrt{4^{2} + 3^{2}} = 5$.

**Shortcut for the distance:** from $(x_{0}, y_{0})$ to $ax + by + c = 0$ it is $\\frac{|ax_{0} + by_{0} + c|}{\\sqrt{a^{2} + b^{2}}}$. Here $4x - 3y + 3 = 0$ gives $\\frac{|40 - 18 + 3|}{5} = 5$.

**Planted:** $8.33$, the vertical distance, and the other coordinate.`
    },
    {
      id: 'geot-adv-p1-q9',
      type: 'quiz' as const,
      question: `In the $xy$-plane, line $\\ell$ has slope $-\\dfrac{3}{4}$ and passes through $(-3, 7)$. Point $W$ lies on $\\ell$, is $20$ units from $(-3, 7)$, and lies to the left of it. What is the $y$-coordinate of $W$?`,
      options: ['$-5$', '$12$', '$16$', '$19$'],
      correctAnswer: 3,
      explanation: `A slope of $-\\frac{3}{4}$ means each step of $4$ left and $3$ up covers $5$ units. Twenty units is four steps: $16$ left and $12$ up, so $W = (-19, 19)$. $12$ is the change in $y$ without the starting $7$, and $16$ is the size of the change in $x$. $-5$ moves to the right instead, which lowers $y$ by $12$.`
    },
    {
      id: 'geot-adv-p1-q10',
      type: 'quiz' as const,
      question: `In the $xy$-plane, point $P$ lies on the line $y = x + 8$ and is equidistant from $A(-2, 0)$ and $B(4, 2)$. What is the distance from $P$ to $B$, to the nearest hundredth?`,
      options: ['$3.16$', '$6.32$', '$7.07$', '$14.76$'],
      correctAnswer: 2,
      explanation: `$\\overline{AB}$ has midpoint $(1, 1)$ and slope $\\frac{1}{3}$, so its perpendicular bisector is $y - 1 = -3(x - 1)$, or $y = -3x + 4$. Meeting $y = x + 8$ gives $x = -1$ and $y = 7$, so $P = (-1, 7)$ and $PB = \\sqrt{5^{2} + 5^{2}} = \\sqrt{50} \\approx 7.07$. $3.16$ is the distance from the midpoint to $B$, and $6.32$ is $AB$. $14.76$ comes from giving the bisector slope $3$ instead of $-3$.`
    }
  ]
};
