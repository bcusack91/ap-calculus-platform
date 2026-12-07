import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-circles-coordinate-geometry`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What are the formulas for circumference and area of a circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The lid of a storage drum is a circle measuring $22$ cm straight across through its center. A rubber seal runs once around the edge of the lid. How long is the seal, in centimeters?`,
        options: [r`$11\pi$`, r`$44\pi$`, r`$22\pi$`, r`$121\pi$`],
        correctAnswer: 2,
        explanation: r`The $22$ cm is the diameter, so $C = \pi d = 22\pi$ (or $2\pi(11)$). The answer $44\pi$ uses $22$ as the radius, $121\pi$ is the area of the lid, and $11\pi$ leaves out the factor of $2$ in $2\pi r$.`,
      },
      {
        question: r`A flat metal washer is a disk of radius $7$ mm with a round hole of radius $3$ mm cut from its middle. What is the area of the metal face of the washer, in square millimeters?`,
        options: [r`$8\pi$`, r`$16\pi$`, r`$58\pi$`, r`$40\pi$`],
        correctAnswer: 3,
        explanation: r`Subtract the hole from the full disk: $\pi(7)^2 - \pi(3)^2 = 49\pi - 9\pi = 40\pi$. The answer $16\pi$ squares the difference of the radii, $8\pi$ uses the circumference formula with that difference, and $58\pi$ adds the two areas.`,
      },
      {
        question: r`A large round pizza measures $16$ inches across and a small round pizza measures $8$ inches across. The area of the large pizza is how many times the area of the small pizza?`,
        options: [r`$2$`, r`$16$`, r`$8$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`The radii are $8$ and $4$, so the areas are $64\pi$ and $16\pi$, and $64\pi \div 16\pi = 4$. The answer $2$ is the ratio of the diameters (and of the circumferences), $8$ is the difference of the diameters, and $16$ squares the ratio twice.`,
      },
      {
        question: r`A measuring wheel is $50$ cm across. A groundskeeper rolls it in a straight line through exactly $40$ full turns without slipping. How many meters does the wheel travel?`,
        options: [r`$20\pi$`, r`$2000\pi$`, r`$40\pi$`, r`$2.5\pi$`],
        correctAnswer: 0,
        explanation: r`One turn covers the circumference $\pi d = 50\pi$ cm, which is $0.5\pi$ m, so $40$ turns cover $20\pi$ m. The answer $2000\pi$ is in centimeters, $40\pi$ uses $50$ cm as the radius, and $2.5\pi$ uses the area formula $\pi r^2$ per turn.`,
      },
      {
        question: r`A window is a half disk: the region between a straight bottom edge $12$ feet long and a semicircular arc that has the bottom edge as its diameter. What is the perimeter of the window, in feet?`,
        options: [r`$6\pi + 12$`, r`$12\pi + 12$`, r`$6\pi$`, r`$18\pi + 12$`],
        correctAnswer: 0,
        explanation: r`The radius is $6$, so the arc is half the circumference, $\frac{1}{2}(2\pi)(6) = 6\pi$, and the straight edge adds $12$: $6\pi + 12$. The answer $6\pi$ leaves out the straight edge, $12\pi + 12$ uses the whole circumference, and $18\pi + 12$ uses half the area in place of the arc.`,
      },
      {
        question: r`The largest possible circular tabletop is cut from a square board with sides of $10$ feet. What is the area of the tabletop, in square feet?`,
        options: [r`$5\pi$`, r`$100\pi$`, r`$25\pi$`, r`$10\pi$`],
        correctAnswer: 2,
        explanation: r`The largest circle touches all four sides, so its diameter is $10$ and its radius is $5$: $A = \pi(5)^2 = 25\pi$. The answer $100\pi$ uses the side as the radius, $10\pi$ is the circumference, and $5\pi$ does not square the radius.`,
      },
    ],
  },
  [r`How do you find the area of a sector with central angle $\theta$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A round cake with a radius of $10$ cm is cut from its center into equal slices, each with a central angle of $72^{\circ}$. What is the area of the top of one slice, in square centimeters?`,
        options: [r`$4\pi$`, r`$100\pi$`, r`$20\pi$`, r`$2\pi$`],
        correctAnswer: 2,
        explanation: r`$72^{\circ}$ is $\frac{72}{360} = \frac{1}{5}$ of the circle, so the slice has area $\frac{1}{5} \times \pi(10)^2 = 20\pi$. The answer $100\pi$ is the whole cake, $4\pi$ is the arc length of the slice, and $2\pi$ takes one fifth of $\pi r$.`,
      },
      {
        question: r`A security light covers a sector of a circle with radius $6$ m and a central angle of $\frac{2\pi}{3}$ radians. What area does the light cover, in square meters?`,
        options: [r`$4\pi$`, r`$2\pi$`, r`$12\pi$`, r`$24\pi$`],
        correctAnswer: 2,
        explanation: r`In radians, $A = \frac{1}{2}r^2\theta = \frac{1}{2}(36)\left(\frac{2\pi}{3}\right) = 12\pi$. The answer $24\pi$ leaves out the $\frac{1}{2}$, $4\pi$ is the arc length $r\theta$, and $2\pi$ does not square the radius.`,
      },
      {
        question: r`A pie chart is drawn as a disk that reaches $6$ cm from its middle to its rim. The wedge for one category covers $6\pi$ square centimeters. What angle does that wedge make at the middle of the chart?`,
        options: [r`$30^{\circ}$`, r`$180^{\circ}$`, r`$120^{\circ}$`, r`$60^{\circ}$`],
        correctAnswer: 3,
        explanation: r`The whole circle has area $36\pi$, so the sector is $\frac{6\pi}{36\pi} = \frac{1}{6}$ of it and the angle is $\frac{360^{\circ}}{6} = 60^{\circ}$. The answer $180^{\circ}$ compares $6\pi$ with the circumference $12\pi$, $30^{\circ}$ halves the correct angle, and $120^{\circ}$ doubles it.`,
      },
      {
        question: r`The floor of a corner stage is a quarter of a disk: two straight walls of equal length meet at a right angle, and a curved front joins their far ends. The floor covers $16\pi$ square meters. How long is each straight wall, in meters?`,
        options: [r`$32$`, r`$8$`, r`$4$`, r`$64$`],
        correctAnswer: 1,
        explanation: r`$\frac{90}{360}\pi r^2 = 16\pi$ gives $r^2 = 64$, so each wall, a radius, is $8$. The answer $4$ takes $\sqrt{16}$ and ignores the fraction, $64$ is $r^2$, and $32$ uses the arc-length formula $\frac{1}{4}(2\pi r) = 16\pi$.`,
      },
      {
        question: r`A circular sheet of paper has a radius of $9$ inches. A sector with a central angle of $40^{\circ}$ is cut out and thrown away. What is the area of the paper that remains, in square inches?`,
        options: [r`$9\pi$`, r`$81\pi$`, r`$16\pi$`, r`$72\pi$`],
        correctAnswer: 3,
        explanation: r`The remaining sector has angle $320^{\circ}$, which is $\frac{8}{9}$ of the circle: $\frac{8}{9} \times 81\pi = 72\pi$. The answer $9\pi$ is the piece removed, $81\pi$ is the whole sheet, and $16\pi$ is the arc length of the remaining piece.`,
      },
      {
        question: r`A lighthouse beam lights a wedge-shaped region of sea (a sector) covering $18$ square kilometers. After an upgrade the beam reaches twice as far but sweeps through half the angle. How many square kilometers does the upgraded beam light?`,
        options: [r`$72$`, r`$9$`, r`$18$`, r`$36$`],
        correctAnswer: 3,
        explanation: r`Sector area is proportional to $r^2$ and to the angle, so the new area is $18 \times 2^2 \times \frac{1}{2} = 36$. The answer $18$ lets the doubling and halving cancel (true for arc length, not area), $72$ ignores the halved angle, and $9$ ignores the radius.`,
      },
    ],
  },
  [r`A chord of a circle: how are the radius, the chord and its distance from the center related?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The round glass of a porthole reaches $15$ inches from its middle to its rim. A straight brace $24$ inches long is fixed across the glass with both ends on the rim. How far is the brace from the middle of the glass, in inches?`,
        options: [r`$3\sqrt{41}$`, r`$3$`, r`$12$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`Half the chord is $12$, and the right triangle gives $d = \sqrt{15^2 - 12^2} = \sqrt{81} = 9$. The answer $12$ is the half chord, $3$ just subtracts $15 - 12$, and $3\sqrt{41}$ adds the squares instead of subtracting.`,
      },
      {
        question: r`A straight plank $16$ feet long lies across a circular pool with both ends on the pool's edge. The middle of the plank is $15$ feet from the center of the pool. What is the radius of the pool, in feet?`,
        options: [r`$23$`, r`$17$`, r`$\sqrt{161}$`, r`$\sqrt{481}$`],
        correctAnswer: 1,
        explanation: r`Half the chord is $8$, so $r = \sqrt{15^2 + 8^2} = \sqrt{289} = 17$. The answer $\sqrt{481}$ uses the full chord $16$, $23$ adds $8 + 15$, and $\sqrt{161}$ subtracts the squares as if $15$ were the hypotenuse.`,
      },
      {
        question: r`A drain pipe has a circular cross-section with radius $10$ cm and is less than half full. The flat surface of the water is $16$ cm wide. How deep is the water at its deepest point, in centimeters?`,
        options: [r`$8$`, r`$16$`, r`$4$`, r`$6$`],
        correctAnswer: 2,
        explanation: r`The surface is a chord with half-width $8$, so its distance from the center is $\sqrt{10^2 - 8^2} = 6$. The surface is below the center, so the depth is $10 - 6 = 4$. The answer $6$ stops at the distance from the center, $16$ adds it to the radius (a pipe more than half full), and $8$ is half the chord.`,
      },
      {
        question: r`A straight crack $12$ cm long runs across a round dinner plate from rim to rim. At its closest, the crack passes $8$ cm from the middle of the plate. How wide is the plate, in centimeters?`,
        options: [r`$10$`, r`$28$`, r`$8\sqrt{13}$`, r`$20$`],
        correctAnswer: 3,
        explanation: r`Half the chord is $6$, so $r = \sqrt{8^2 + 6^2} = 10$ and the plate's width, its diameter, is $20$. The answer $10$ is the radius, $8\sqrt{13}$ uses the full chord $12$ in the triangle, and $28$ doubles $6 + 8$.`,
      },
      {
        question: r`A laser beam crosses a round mirror in a straight line, entering at point $P$ on the rim and leaving at point $Q$ on the rim. Every point of the rim is $6$ cm from the mirror's middle, and the beam passes $4$ cm from the middle at its closest. How long is the beam's path from $P$ to $Q$, in centimeters?`,
        options: [r`$4\sqrt{5}$`, r`$4$`, r`$2\sqrt{5}$`, r`$4\sqrt{13}$`],
        correctAnswer: 0,
        explanation: r`Half the chord is $\sqrt{6^2 - 4^2} = \sqrt{20} = 2\sqrt{5}$, so the chord is $4\sqrt{5}$. The answer $2\sqrt{5}$ forgets to double, $4\sqrt{13}$ adds the squares, and $4$ doubles $6 - 4$.`,
      },
      {
        question: r`Points $A$ and $B$ lie on a circle with center $O$ and radius $20$, and chord $AB$ has length $32$. What is the area of triangle $OAB$?`,
        options: [r`$192$`, r`$96$`, r`$384$`, r`$320$`],
        correctAnswer: 0,
        explanation: r`The height from $O$ to the chord is $\sqrt{20^2 - 16^2} = \sqrt{144} = 12$, so the area is $\frac{1}{2}(32)(12) = 192$. The answer $384$ leaves out the $\frac{1}{2}$, $96$ uses half the chord as the base, and $320$ uses the radius as the height.`,
      },
    ],
  },
  [r`Midpoint formula, and how do you find an endpoint from the midpoint?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two friends live at $(-7, 4)$ and $(3, -10)$ on a town grid. They agree to meet at the point exactly halfway between their homes. At which point do they meet?`,
        options: [r`$(-5, 7)$`, r`$(-2, -3)$`, r`$(-4, -6)$`, r`$(2, 3)$`],
        correctAnswer: 1,
        explanation: r`Average the coordinates: $\left(\frac{-7 + 3}{2}, \frac{4 + (-10)}{2}\right) = (-2, -3)$. The point $(-4, -6)$ adds without dividing by $2$, $(-5, 7)$ halves the differences instead of the sums, and $(2, 3)$ has both signs wrong.`,
      },
      {
        question: r`A ferry sails in a straight line between two docks. One dock is at $(-6, 1)$ on the harbor chart, and a buoy at $(2, -5)$ marks the exact halfway point of the trip. Where is the other dock?`,
        options: [r`$(8, -6)$`, r`$(10, -11)$`, r`$(-2, -2)$`, r`$(-14, 7)$`],
        correctAnswer: 1,
        explanation: r`The far endpoint is $2M - A = (2(2) - (-6), 2(-5) - 1) = (10, -11)$. The point $(-2, -2)$ is halfway between the dock and the buoy, $(-14, 7)$ doubles the dock and subtracts the buoy, and $(8, -6)$ is only the difference $M - A$.`,
      },
      {
        question: r`A circular clock face is drawn on a grid so that the points $(-4, -9)$ and $(10, 3)$ lie at opposite ends of one of its diameters. At which point is the center of the clock face?`,
        options: [r`$(3, -3)$`, r`$(7, 6)$`, r`$(14, 12)$`, r`$(6, -6)$`],
        correctAnswer: 0,
        explanation: r`The center is the midpoint of a diameter: $\left(\frac{-4 + 10}{2}, \frac{-9 + 3}{2}\right) = (3, -3)$. The point $(6, -6)$ does not divide by $2$, $(14, 12)$ is the difference of the coordinates, and $(7, 6)$ is half that difference.`,
      },
      {
        question: r`A straight zip line is anchored at $(a, 7)$ and $(9, b)$ on a park map, where $a$ and $b$ are constants. A support tower stands exactly halfway along the line at $(4, -2)$. What is the value of $a + b$?`,
        options: [r`$10$`, r`$2$`, r`$4$`, r`$-12$`],
        correctAnswer: 3,
        explanation: r`$\frac{a + 9}{2} = 4$ gives $a = -1$, and $\frac{7 + b}{2} = -2$ gives $b = -11$, so $a + b = -12$. The answer $10$ takes $b = 11$, $4$ doubles the midpoint's coordinates but never subtracts the known ones, and $2$ just adds the midpoint's coordinates.`,
      },
      {
        question: r`The diagonals of a parallelogram cut each other in half, so they share a midpoint. Parallelogram $ABCD$ has diagonals $\overline{AC}$ and $\overline{BD}$, with $A(1, 2)$, $C(7, 8)$ and $B(6, 1)$. What are the coordinates of $D$?`,
        options: [r`$(8, -3)$`, r`$(2, 9)$`, r`$(-2, 4)$`, r`$(4, 5)$`],
        correctAnswer: 1,
        explanation: r`The midpoint of $\overline{AC}$ is $(4, 5)$, and it is also the midpoint of $\overline{BD}$, so $D = 2(4, 5) - (6, 1) = (2, 9)$. The point $(4, 5)$ is the shared midpoint itself, $(8, -3)$ doubles $B$ and subtracts the midpoint, and $(-2, 4)$ subtracts $B$ without doubling.`,
      },
      {
        question: r`A straight pipeline runs from $A(-8, 6)$ to $B(8, -10)$. Valve $M$ is at the midpoint of the pipeline, and valve $N$ is at the midpoint of the section from $A$ to $M$. Where is valve $N$?`,
        options: [r`$(-4, 2)$`, r`$(4, -6)$`, r`$(4, -4)$`, r`$(0, -2)$`],
        correctAnswer: 0,
        explanation: r`$M = \left(\frac{-8 + 8}{2}, \frac{6 - 10}{2}\right) = (0, -2)$, and $N$ is the midpoint of $A$ and $M$: $\left(\frac{-8 + 0}{2}, \frac{6 - 2}{2}\right) = (-4, 2)$. The point $(0, -2)$ is valve $M$, $(4, -6)$ is halfway from $M$ to $B$, and $(4, -4)$ is a quarter of the difference between the endpoints, not a position.`,
      },
    ],
  },
  [r`How do you find the slope of the line tangent to a circle at a given point?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A stone is whirled on a string along the circle $x^2 + y^2 = 100$ in the $xy$-plane and is released at the point $(6, -8)$, flying off along the line tangent to the circle there. What is the slope of that line?`,
        options: [r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$\frac{3}{4}$`, r`$-\frac{4}{3}$`],
        correctAnswer: 2,
        explanation: r`The center is $(0, 0)$, so the radius to $(6, -8)$ has slope $\frac{-8}{6} = -\frac{4}{3}$, and the tangent has the negative reciprocal, $\frac{3}{4}$. The answer $-\frac{4}{3}$ is the slope of the radius, $-\frac{3}{4}$ flips without changing the sign, and $\frac{4}{3}$ changes the sign without flipping.`,
      },
      {
        question: r`A round table is drawn on a floor plan with its center at $(3, -2)$. A straight wall touches the edge of the table at exactly one point, $(7, 0)$. What is the slope of the wall on the plan?`,
        options: [r`$\frac{1}{2}$`, r`$-2$`, r`$-\frac{1}{2}$`, r`$2$`],
        correctAnswer: 1,
        explanation: r`The radius from $(3, -2)$ to $(7, 0)$ has slope $\frac{0 - (-2)}{7 - 3} = \frac{1}{2}$, so the tangent wall has slope $-2$. The answer $\frac{1}{2}$ is the slope of the radius, $2$ flips without changing the sign, and $-\frac{1}{2}$ changes the sign without flipping.`,
      },
      {
        question: r`A Ferris wheel is drawn on a grid with its hub at $(-1, 4)$, and its highest seat is on the rim at $(-1, 9)$. A straight beam touches the rim only at that seat. Which statement about the beam is true?`,
        options: [r`Its slope is $-\frac{1}{5}$`, r`Its slope is $0$`, r`Its slope is undefined`, r`Its slope is $5$`],
        correctAnswer: 1,
        explanation: r`The radius from $(-1, 4)$ to $(-1, 9)$ is vertical, so the tangent, which is perpendicular to it, is horizontal with slope $0$. An undefined slope describes the vertical radius, not the tangent; $5$ is the length of the radius, and $-\frac{1}{5}$ is the negative reciprocal of that length.`,
      },
      {
        question: r`A skater glides around a ring centered at $(1, -1)$ on a rink diagram, lets go at the point $(3, 5)$ of the ring, and then slides straight along the line that touches the ring only there. Which equation represents the skater's straight path?`,
        options: [r`$y = -3x + 14$`, r`$y = 3x - 4$`, r`$y = -\frac{1}{3}x + 6$`, r`$y = \frac{1}{3}x + 4$`],
        correctAnswer: 2,
        explanation: r`The radius has slope $\frac{5 - (-1)}{3 - 1} = 3$, so the tangent has slope $-\frac{1}{3}$ and passes through $(3, 5)$: $y = -\frac{1}{3}x + 6$. The line $y = 3x - 4$ is the line along the radius, $y = \frac{1}{3}x + 4$ flips without changing the sign, and $y = -3x + 14$ changes the sign without flipping.`,
      },
      {
        question: r`A circular gear on a blueprint has its axle, the middle of the gear, at $(4, k)$, where $k$ is a constant. A straight chain with slope $\frac{2}{3}$ touches the rim of the gear at exactly one spot, $(0, 1)$. What is the value of $k$?`,
        options: [r`$-5$`, r`$\frac{11}{3}$`, r`$7$`, r`$-\frac{5}{3}$`],
        correctAnswer: 0,
        explanation: r`The radius is perpendicular to the tangent, so its slope is $-\frac{3}{2}$: $\frac{k - 1}{4 - 0} = -\frac{3}{2}$ gives $k - 1 = -6$ and $k = -5$. The answer $7$ uses $\frac{3}{2}$ (flipped but with the sign unchanged), $\frac{11}{3}$ gives the radius the tangent's own slope, and $-\frac{5}{3}$ changes the sign without flipping.`,
      },
      {
        question: r`The point $(2, 7)$ lies on the circle $(x + 3)^2 + (y - 2)^2 = 50$ in the $xy$-plane. What is the slope of the line tangent to the circle at $(2, 7)$?`,
        options: [r`$1$`, r`$-1$`, r`$-9$`, r`$\frac{1}{9}$`],
        correctAnswer: 1,
        explanation: r`The center is $(-3, 2)$, so the radius to $(2, 7)$ has slope $\frac{7 - 2}{2 - (-3)} = 1$ and the tangent has slope $-1$. The answer $1$ is the slope of the radius, while $-9$ and $\frac{1}{9}$ are the radius and tangent slopes found from the wrong center $(3, -2)$.`,
      },
    ],
  },
  [r`What is the distance from a point $(x_0, y_0)$ to the line $Ax + By + C = 0$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a field map, a soccer ball rests at $(1, 2)$ and the straight sideline runs along $6x + 8y + 3 = 0$. What is the shortest distance from the ball to the sideline, in map units?`,
        options: [r`$\frac{25}{14}$`, r`$\frac{11}{5}$`, r`$\frac{5}{2}$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`$\frac{|6(1) + 8(2) + 3|}{\sqrt{6^2 + 8^2}} = \frac{25}{10} = \frac{5}{2}$. The answer $25$ leaves out the denominator, $\frac{25}{14}$ divides by $6 + 8$ instead of $\sqrt{36 + 64}$, and $\frac{11}{5}$ drops the constant $3$ from the numerator.`,
      },
      {
        question: r`A straight pipeline follows the line $y = \frac{3}{4}x + 2$ on a survey grid, and a pump station is at $(4, -5)$. What is the shortest distance from the pump station to the pipeline, in grid units?`,
        options: [r`$\frac{32}{5}$`, r`$40$`, r`$8$`, r`$\frac{40}{7}$`],
        correctAnswer: 2,
        explanation: r`Rewrite the line as $3x - 4y + 8 = 0$. Then the distance is $\frac{|3(4) - 4(-5) + 8|}{\sqrt{9 + 16}} = \frac{40}{5} = 8$. The answer $40$ leaves out the denominator, $\frac{40}{7}$ divides by $3 + 4$, and $\frac{32}{5}$ drops the constant $8$.`,
      },
      {
        question: r`A circle centered at the origin of the $xy$-plane is tangent to the line $8x + 15y - 51 = 0$. Which equation represents the circle?`,
        options: [r`$x^2 + y^2 = 9$`, r`$x^2 + y^2 = 17$`, r`$x^2 + y^2 = 51$`, r`$x^2 + y^2 = 3$`],
        correctAnswer: 0,
        explanation: r`The radius equals the distance from the center $(0, 0)$ to the tangent line: $\frac{|-51|}{\sqrt{64 + 225}} = \frac{51}{17} = 3$, so $r^2 = 9$. Writing $3$ puts $r$ where $r^2$ belongs, $51$ is only the numerator, and $17$ is only the denominator.`,
      },
      {
        question: r`A straight fence passes through the point $(-1, 2)$ and runs parallel to a straight road along $3x + 4y - 30 = 0$. Using the point $(-1, 2)$, how far apart are the fence and the road?`,
        options: [r`$25$`, r`$\frac{25}{7}$`, r`$5$`, r`$7$`],
        correctAnswer: 2,
        explanation: r`The gap between parallel lines is the distance from any point of one to the other: $\frac{|3(-1) + 4(2) - 30|}{\sqrt{9 + 16}} = \frac{25}{5} = 5$. The answer $25$ leaves out the denominator, $\frac{25}{7}$ divides by $3 + 4$, and $7$ comes from adding $30$ instead of subtracting it.`,
      },
      {
        question: r`In the $xy$-plane, the distance from the origin to the line $4x - 3y + c = 0$ is $6$, where $c$ is a positive constant. What is the value of $c$?`,
        options: [r`$6$`, r`$30$`, r`$\frac{6}{5}$`, r`$42$`],
        correctAnswer: 1,
        explanation: r`From $(0, 0)$ the distance is $\frac{|c|}{\sqrt{16 + 9}} = \frac{c}{5} = 6$, so $c = 30$. The answer $42$ multiplies by $4 + 3$ instead of $5$, $6$ ignores the denominator, and $\frac{6}{5}$ divides by $5$ instead of multiplying.`,
      },
      {
        question: r`A dog is tied at the point $(3, 1)$ on a beach map, and the straight waterline runs along $x + y - 10 = 0$. What is the shortest leash, in map units, that lets the dog just reach the water?`,
        options: [r`$7\sqrt{2}$`, r`$3$`, r`$6$`, r`$3\sqrt{2}$`],
        correctAnswer: 3,
        explanation: r`$\frac{|3 + 1 - 10|}{\sqrt{1^2 + 1^2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2}$. The answer $6$ leaves out the denominator, $3$ divides by $1 + 1$ instead of $\sqrt{2}$, and $7\sqrt{2}$ adds $10$ in the numerator instead of subtracting it.`,
      },
    ],
  },
  [r`Is a point inside, on or outside a circle, and how far is it from the circle?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A sprinkler at $(2, 3)$ on a garden plan waters every point within $10$ m of it, where each unit is $1$ m. A rose bush stands at $(5, 7)$. Which statement is true?`,
        options: [r`The bush is watered and is $5$ m inside the edge`, r`The bush stays dry and is $5$ m beyond the edge`, r`The bush is watered and is $3$ m inside the edge`, r`The bush stays dry and is $15$ m beyond the edge`],
        correctAnswer: 0,
        explanation: r`The bush is $d = \sqrt{3^2 + 4^2} = 5$ m from the sprinkler, which is less than $r = 10$, so it is inside, and its distance to the edge is $|5 - 10| = 5$ m. Getting $3$ m uses $3 + 4 = 7$ for the distance, and the two dry answers treat a point with $d < r$ as outside.`,
      },
      {
        question: r`On a map, the circular boundary of a no-fly zone satisfies $(x - 4)^2 + (y + 3)^2 = 50$. A drone hovers at $(9, 2)$. Where is the drone relative to the zone?`,
        options: [r`On the boundary, because $25 + 25 = 50$`, r`Outside the zone, because $169 + 1 > 50$`, r`Inside the zone, because $\sqrt{50} < 50$`, r`Inside the zone, because $5 + 5 < 50$`],
        correctAnswer: 0,
        explanation: r`From the center $(4, -3)$ the differences are $5$ and $5$, so $d^2 = 25 + 25 = 50 = r^2$ and $d = r$: the drone is on the boundary. Comparing $5 + 5$ with $50$ skips the squares, $169 + 1$ uses the center $(-4, 3)$, and comparing $\sqrt{50}$ with $50$ sets $d$ against $r^2$ instead of $r$.`,
      },
      {
        question: r`A circular lake on a map has its center at $(-1, 2)$ and a radius of $17$ units. A swimmer is at the point $(5, 10)$. What is the shortest distance from the swimmer to the shore?`,
        options: [r`$3$`, r`$7$`, r`$10$`, r`$27$`],
        correctAnswer: 1,
        explanation: r`The swimmer is $d = \sqrt{6^2 + 8^2} = 10$ units from the center, inside the lake, so the shore is $|10 - 17| = 7$ units away. The answer $10$ is the distance to the center, $27$ adds instead of subtracting, and $3$ uses $6 + 8 = 14$ for $d$.`,
      },
      {
        question: r`A circular reef is modeled in the $xy$-plane by $(x - 3)^2 + y^2 = 36$. A boat is at the point $(9, 8)$. What is the shortest distance from the boat to the reef's circular edge?`,
        options: [r`$10$`, r`$4$`, r`$26$`, r`$16$`],
        correctAnswer: 1,
        explanation: r`The center is $(3, 0)$ and $r = 6$. The boat is $d = \sqrt{6^2 + 8^2} = 10$ from the center, which is outside, so the distance to the edge is $10 - 6 = 4$. The answer $10$ is the distance to the center, $16$ adds the radius, and $26$ uses $36$ as the radius.`,
      },
      {
        question: r`In the $xy$-plane, a circle has its center at $(1, 7)$ and radius $r$. For which values of $r$ does the point $(7, -1)$ lie inside the circle?`,
        options: [r`$r < 10$`, r`$r > 14$`, r`$r > 100$`, r`$r > 10$`],
        correctAnswer: 3,
        explanation: r`The point is $d = \sqrt{6^2 + (-8)^2} = 10$ from the center, and a point is inside when $d < r$, so $r > 10$. The answer $r < 10$ reverses the comparison (that puts the point outside), $r > 14$ uses $6 + 8$ for the distance, and $r > 100$ forgets the square root.`,
      },
      {
        question: r`In the $xy$-plane, a circle has the equation $(x - 8)^2 + (y - 15)^2 = 400$. Where is the origin relative to the circle, and what is the shortest distance from the origin to the circle?`,
        options: [r`Inside, $3$ units from the circle`, r`Outside, $3$ units from the circle`, r`Inside, $37$ units from the circle`, r`Inside, $17$ units from the circle`],
        correctAnswer: 0,
        explanation: r`The origin is $d = \sqrt{8^2 + 15^2} = 17$ from the center $(8, 15)$ and $r = \sqrt{400} = 20$. Since $17 < 20$ the origin is inside, and the shortest distance is $|17 - 20| = 3$. Calling it outside reverses the comparison, $17$ is the distance to the center, and $37$ adds $d$ and $r$.`,
      },
    ],
  },
}
