import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-area-volume`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
export const variants: Record<string, CardCheckVariants> = {
  ["Area of a triangle?"]: {
    kind: "calc",
    more: [
      {
        question: "A triangular garden bed has one edge $18$ meters long. The corner opposite that edge is $7$ meters from it, measured at a right angle to the edge. What is the area of the bed, in square meters?",
        options: ["$126$", "$25$", "$63$", "$31.5$"],
        correctAnswer: 2,
        explanation: "$A = \\frac{1}{2}(18)(7) = 63$. The value $126$ leaves out the $\\frac{1}{2}$, $25$ adds the base and height instead of multiplying, and $31.5$ takes half twice.",
      },
      {
        question: "A triangular window pane has an area of $54$ square inches. Its bottom edge is $12$ inches long. How many inches above the bottom edge, measured straight up at a right angle, is the top corner?",
        options: ["$4.5$", "$9$", "$18$", "$42$"],
        correctAnswer: 1,
        explanation: "$54 = \\frac{1}{2}(12)h = 6h$, so $h = 9$. The value $4.5$ divides the area by the whole base and forgets the $\\frac{1}{2}$, $18$ doubles twice, and $42$ subtracts the base from the area.",
      },
      {
        question: "A triangular park has sides of $13$ m, $20$ m and $21$ m. The corner opposite the $21$ m side is $12$ m from that side, measured perpendicular to it. What is the area of the park, in square meters?",
        options: ["$126$", "$130$", "$252$", "$136.5$"],
        correctAnswer: 0,
        explanation: "The base is $21$ and the perpendicular height to it is $12$: $A = \\frac{1}{2}(21)(12) = 126$. The value $130$ multiplies the two slanted sides, $\\frac{1}{2}(13)(20)$, and $136.5$ uses the side $13$ as if it were the height. $252$ leaves out the $\\frac{1}{2}$.",
      },
      {
        question: "A metal bracket is a right triangle with sides of $9$ cm, $40$ cm and $41$ cm. What is the area of one face of the bracket, in square centimeters?",
        options: ["$360$", "$184.5$", "$820$", "$180$"],
        correctAnswer: 3,
        explanation: "The two shorter sides meet at the right angle, so one is the base and the other the height: $A = \\frac{1}{2}(9)(40) = 180$. $360$ leaves out the $\\frac{1}{2}$. $184.5$ and $820$ pair a leg with the $41$ cm side, which is slanted and is not a height.",
      },
      {
        question: "A triangular pennant has a base of $3$ feet and a height of $16$ inches, measured perpendicular to the base. What is its area in square inches? ($1$ foot $= 12$ inches)",
        options: ["$24$", "$576$", "$48$", "$288$"],
        correctAnswer: 3,
        explanation: "The base is $3 \\times 12 = 36$ inches, so $A = \\frac{1}{2}(36)(16) = 288$ square inches. $24$ uses the base as $3$ without converting, $576$ converts but leaves out the $\\frac{1}{2}$, and $48$ makes both mistakes.",
      },
      {
        question: "A triangular flag has an area of $75$ square inches. Its tip is $10$ inches from the flag's short edge, measured perpendicular to that edge. How long is the short edge, in inches?",
        options: ["$15$", "$7.5$", "$30$", "$65$"],
        correctAnswer: 0,
        explanation: "$75 = \\frac{1}{2}b(10) = 5b$, so $b = 15$. The value $7.5$ divides the area by the height and forgets the $\\frac{1}{2}$, $30$ doubles twice, and $65$ subtracts the height from the area.",
      },
    ],
  },
  ["Volume of a cylinder?"]: {
    kind: "calc",
    more: [
      {
        question: "A section of water pipe is a right circular cylinder with an inside radius of $4$ inches and a length of $9$ inches. How many cubic inches of water fill the section?",
        options: ["$72\\pi$", "$36\\pi$", "$324\\pi$", "$144\\pi$"],
        correctAnswer: 3,
        explanation: "$V = \\pi r^2 h = \\pi(16)(9) = 144\\pi$. $72\\pi$ is $2\\pi rh$, the area of the curved side. $36\\pi$ does not square the radius, and $324\\pi$ squares the length instead of the radius.",
      },
      {
        question: "A cake tin shaped like a right circular cylinder is $3$ inches deep and holds exactly $147\\pi$ cubic inches. How many inches wide is the tin, measured straight across its circular top?",
        options: ["$14$", "$7$", "$49$", "$24.5$"],
        correctAnswer: 0,
        explanation: "$147\\pi = \\pi r^2(3)$ gives $r^2 = 49$, so $r = 7$ and the diameter is $14$. The value $7$ stops at the radius, $49$ stops at $r^2$, and $24.5$ halves $49$ instead of taking a square root.",
      },
      {
        question: "A straight copper rod is a right circular cylinder with a radius of $3$ cm and a length of $2$ meters. What is its volume, in cubic centimeters? ($1$ meter $= 100$ cm)",
        options: ["$18\\pi$", "$1800\\pi$", "$600\\pi$", "$1200\\pi$"],
        correctAnswer: 1,
        explanation: "The length is $200$ cm, so $V = \\pi(3^2)(200) = 1800\\pi$. $18\\pi$ leaves the length as $2$, $600\\pi$ does not square the radius, and $1200\\pi$ is $2\\pi rh$, the area of the curved side.",
      },
      {
        question: "A cylindrical water tank has a radius of $5$ feet and a height of $12$ feet. It is filled to two thirds of its height. How many cubic feet of water are in the tank?",
        options: ["$300\\pi$", "$200\\pi$", "$80\\pi$", "$100\\pi$"],
        correctAnswer: 1,
        explanation: "The water is $\\frac{2}{3}(12) = 8$ feet deep, so $V = \\pi(25)(8) = 200\\pi$. $300\\pi$ is the full tank, $100\\pi$ is the empty third, and $80\\pi$ uses $2\\pi rh$ with the depth $8$.",
      },
      {
        question: "A candle is a right circular cylinder. The distance around its circular base is $8\\pi$ cm and it is $10$ cm tall. What is its volume, in cubic centimeters?",
        options: ["$640\\pi$", "$80\\pi$", "$40\\pi$", "$160\\pi$"],
        correctAnswer: 3,
        explanation: "A circumference of $8\\pi = 2\\pi r$ gives $r = 4$, so $V = \\pi(16)(10) = 160\\pi$. $640\\pi$ uses $8$ as the radius, $80\\pi$ uses $8$ in place of $r^2$, and $40\\pi$ does not square the radius.",
      },
      {
        question: "Water with a volume of $360\\pi$ cubic centimeters is poured into an empty cylindrical glass that is $12$ cm across on the inside and tall enough not to overflow. How deep is the water, in centimeters?",
        options: ["$2.5$", "$30$", "$10$", "$60$"],
        correctAnswer: 2,
        explanation: "The radius is $6$, so $360\\pi = \\pi(36)h$ and $h = 10$. The value $2.5$ uses the $12$ cm width as the radius, $30$ divides by $12$ without squaring anything, and $60$ divides by the radius $6$ without squaring it.",
      },
    ],
  },
  ["Area formulas: rectangle, parallelogram and trapezoid?"]: {
    kind: "calc",
    more: [
      {
        question: "A parking space is painted as a parallelogram with sides of $12$ feet and $7$ feet. The two $12$-foot sides are $5$ feet apart, measured at a right angle to them. What is the area of the space, in square feet?",
        options: ["$84$", "$60$", "$30$", "$35$"],
        correctAnswer: 1,
        explanation: "A parallelogram's area is base times perpendicular height: $12 \\times 5 = 60$. $84$ multiplies the two side lengths, using the slanted $7$ as a height. $30$ takes half as if it were a triangle, and $35$ multiplies the slanted side by the height.",
      },
      {
        question: "A trapezoid has an area of $80$ square centimeters. Its parallel sides are $6$ cm and $10$ cm long. How far apart are the parallel sides, in centimeters?",
        options: ["$10$", "$5$", "$8$", "$20$"],
        correctAnswer: 0,
        explanation: "$80 = \\frac{1}{2}(6 + 10)h = 8h$, so $h = 10$. The value $5$ forgets the $\\frac{1}{2}$ and divides by $16$, $8$ divides by the longer base alone, and $20$ doubles twice.",
      },
      {
        question: "A rectangular rug is $3$ times as long as it is wide, and the distance around it is $48$ feet. What is the area of the rug, in square feet?",
        options: ["$432$", "$144$", "$108$", "$27$"],
        correctAnswer: 2,
        explanation: "With width $w$ the perimeter is $2(w + 3w) = 8w = 48$, so $w = 6$, the length is $18$ and $A = 18 \\times 6 = 108$. $432$ sets $4w = 48$ (one length and one width only), $27$ sets $16w = 48$, and $144$ treats the rug as a square of side $12$.",
      },
      {
        question: "A parallelogram has an area of $96$ square centimeters. Two of its sides are $16$ cm long and the other two are $10$ cm long. What is the perpendicular distance, in centimeters, between the two $16$-cm sides?",
        options: ["$9.6$", "$12$", "$6$", "$3$"],
        correctAnswer: 2,
        explanation: "$A = bh$ with the $16$-cm side as base: $96 = 16h$, so $h = 6$. $9.6$ divides by the $10$-cm side, which gives the distance between the other pair of sides. $12$ and $3$ bring in a factor of $\\frac{1}{2}$ that a parallelogram does not have.",
      },
      {
        question: "A trapezoid has an area of $54$ square inches. Its parallel sides are $6$ inches apart, and one of them is $7$ inches long. How long is the other parallel side, in inches?",
        options: ["$11$", "$2$", "$9$", "$18$"],
        correctAnswer: 0,
        explanation: "$54 = \\frac{1}{2}(7 + b)(6) = 3(7 + b)$, so $7 + b = 18$ and $b = 11$. The value $18$ is the sum of both parallel sides, $9$ is their average, and $2$ comes from leaving out the $\\frac{1}{2}$: $54 \\div 6 - 7$.",
      },
      {
        question: "A plot of land is a trapezoid with two right angles. Its parallel sides are $10$ m and $16$ m long. The side that meets both of them at right angles is $8$ m long, and the fourth side is $10$ m long. What is the area of the plot, in square meters?",
        options: ["$130$", "$104$", "$208$", "$128$"],
        correctAnswer: 1,
        explanation: "The $8$ m side is perpendicular to the parallel sides, so it is the height: $A = \\frac{1}{2}(10 + 16)(8) = 104$. $130$ uses the slanted fourth side, $10$, as the height. $208$ leaves out the $\\frac{1}{2}$, and $128$ is a $16$ by $8$ rectangle.",
      },
    ],
  },
  ["What is the sum of the interior angles of a polygon with $n$ sides?"]: {
    kind: "calc",
    more: [
      {
        question: "A surveyor measures every corner angle inside a many-sided plot of land, and the measurements add up to exactly $2340^{\\circ}$. How many sides does the plot have?",
        options: ["$13$", "$11$", "$26$", "$15$"],
        correctAnswer: 3,
        explanation: "$(n - 2) \\times 180 = 2340$ gives $n - 2 = 13$, so $n = 15$. The value $13$ stops at $n - 2$, $11$ subtracts $2$ when it should be added back, and $26$ divides by $90$.",
      },
      {
        question: "Four of the interior angles of a pentagon measure $100^{\\circ}$, $120^{\\circ}$, $95^{\\circ}$ and $115^{\\circ}$. What is the measure of the fifth angle?",
        options: ["$290^{\\circ}$", "$470^{\\circ}$", "$110^{\\circ}$", "$108^{\\circ}$"],
        correctAnswer: 2,
        explanation: "A pentagon's angles total $(5 - 2) \\times 180 = 540^{\\circ}$, and the four given add to $430^{\\circ}$, leaving $110^{\\circ}$. $290^{\\circ}$ uses a total of $720^{\\circ}$ (subtracting $1$, not $2$), $470^{\\circ}$ uses $5 \\times 180$, and $108^{\\circ}$ is the angle of a regular pentagon, which this is not.",
      },
      {
        question: "Every interior angle of a regular polygon measures $160^{\\circ}$. How many sides does the polygon have?",
        options: ["$18$", "$9$", "$16$", "$20$"],
        correctAnswer: 0,
        explanation: "$\\frac{(n - 2) \\times 180}{n} = 160$ gives $180n - 360 = 160n$, so $20n = 360$ and $n = 18$. The value $16$ is $n - 2$, $20$ is the measure of each exterior angle, and $9$ halves the correct count.",
      },
      {
        question: "A hexagonal floor tile has two right angles, and its other four interior angles are all equal. What is the measure of each of those four angles?",
        options: ["$180^{\\circ}$", "$225^{\\circ}$", "$135^{\\circ}$", "$120^{\\circ}$"],
        correctAnswer: 2,
        explanation: "A hexagon's angles total $4 \\times 180 = 720^{\\circ}$. Removing the two right angles leaves $540^{\\circ}$, and $540 \\div 4 = 135^{\\circ}$. $180^{\\circ}$ starts from a total of $5 \\times 180$, $225^{\\circ}$ from $6 \\times 180$, and $120^{\\circ}$ is the angle of a regular hexagon.",
      },
      {
        question: "By how many degrees does the sum of the interior angles of an octagon exceed the sum of the interior angles of a pentagon?",
        options: ["$180^{\\circ}$", "$360^{\\circ}$", "$1080^{\\circ}$", "$540^{\\circ}$"],
        correctAnswer: 3,
        explanation: "Octagon: $6 \\times 180 = 1080^{\\circ}$. Pentagon: $3 \\times 180 = 540^{\\circ}$. The difference is $540^{\\circ}$, which is $180^{\\circ}$ for each of the $3$ extra sides. $180^{\\circ}$ counts one extra side, $360^{\\circ}$ counts two, and $1080^{\\circ}$ is the octagon's own total.",
      },
      {
        question: "Drawing every diagonal from one corner of a polygon cuts it into exactly $7$ triangles. What is the sum of the polygon's interior angles?",
        options: ["$1260^{\\circ}$", "$1620^{\\circ}$", "$1440^{\\circ}$", "$900^{\\circ}$"],
        correctAnswer: 0,
        explanation: "The number of triangles is $n - 2$, and each holds $180^{\\circ}$, so the sum is $7 \\times 180 = 1260^{\\circ}$ (the polygon has $9$ sides). $1620^{\\circ}$ multiplies by the $9$ sides, $1440^{\\circ}$ by $8$, and $900^{\\circ}$ treats $7$ as the number of sides.",
      },
    ],
  },
  ["How do you find the area of a shaded region?"]: {
    kind: "calc",
    more: [
      {
        question: "A flat metal washer is a circle of radius $7$ mm with a circular hole of radius $3$ mm cut from its center. What is the area of one face of the washer, in square millimeters?",
        options: ["$16\\pi$", "$58\\pi$", "$8\\pi$", "$40\\pi$"],
        correctAnswer: 3,
        explanation: "Whole minus hole: $\\pi(7^2) - \\pi(3^2) = 49\\pi - 9\\pi = 40\\pi$. $16\\pi$ subtracts the radii first and then squares, $58\\pi$ adds the two areas, and $8\\pi$ subtracts the two circumferences.",
      },
      {
        question: "A rectangular board is $8$ cm by $6$ cm. A half circle whose straight edge is one of the $8$-cm sides is cut out of the board. What is the area of the board that remains, in square centimeters?",
        options: ["$48 - 8\\pi$", "$48 - 16\\pi$", "$48 - 32\\pi$", "$48 - 4\\pi$"],
        correctAnswer: 0,
        explanation: "The half circle has diameter $8$, so radius $4$ and area $\\frac{1}{2}\\pi(16) = 8\\pi$. The remainder is $48 - 8\\pi$. $48 - 16\\pi$ removes a full circle, $48 - 32\\pi$ uses $8$ as the radius, and $48 - 4\\pi$ subtracts half the circumference.",
      },
      {
        question: "A photograph $10$ inches by $14$ inches is surrounded by a flat frame that is $2$ inches wide on every side. What is the area of the frame alone, in square inches?",
        options: ["$52$", "$96$", "$112$", "$392$"],
        correctAnswer: 2,
        explanation: "The outer rectangle is $14$ by $18$, area $252$. Subtract the photograph, $140$, to get $112$. $52$ adds the $2$ inches to each dimension only once ($12 \\times 16$), $96$ multiplies the photo's perimeter by $2$ and misses the four corner squares, and $392$ adds the two areas.",
      },
      {
        question: "A square sheet of plywood is $12$ inches on a side. One corner is sawn off along a straight cut, removing a right triangle whose two legs are $6$ inches and $8$ inches. What is the area of the piece that remains, in square inches?",
        options: ["$120$", "$96$", "$168$", "$130$"],
        correctAnswer: 0,
        explanation: "Square minus triangle: $144 - \\frac{1}{2}(6)(8) = 144 - 24 = 120$. $96$ subtracts $6 \\times 8$ without the $\\frac{1}{2}$, $168$ adds the triangle, and $130$ subtracts the sum of the legs.",
      },
      {
        question: "A circular tabletop has a radius of $10$ inches. A square opening $4$ inches on a side is cut through it, entirely inside the circle. What is the area of the top surface that remains, in square inches?",
        options: ["$20\\pi - 16$", "$400\\pi - 16$", "$100\\pi + 16$", "$100\\pi - 16$"],
        correctAnswer: 3,
        explanation: "Circle minus square: $\\pi(10^2) - 4^2 = 100\\pi - 16$. $20\\pi - 16$ uses the circumference, $400\\pi - 16$ uses the diameter $20$ as the radius, and $100\\pi + 16$ adds the opening.",
      },
      {
        question: "A ring-shaped flower bed lies between two circles with the same center. The outer circle has a radius of $10$ m, and the bed has an area of $64\\pi$ square meters. What is the radius of the inner circle, in meters?",
        options: ["$8$", "$36$", "$6$", "$4$"],
        correctAnswer: 2,
        explanation: "$\\pi(10^2) - \\pi r^2 = 64\\pi$ gives $r^2 = 100 - 64 = 36$, so $r = 6$. The value $8$ is $\\sqrt{64}$, the radius of a circle with the bed's area, $36$ stops at $r^2$, and $4$ is the width of the bed, $10 - 6$.",
      },
    ],
  },
  ["How do you find the area of a slanted polygon on the coordinate plane?"]: {
    kind: "calc",
    more: [
      {
        question: "A triangle on a coordinate grid has corners at $(1, 2)$, $(6, 3)$ and $(3, 8)$. None of its sides is horizontal or vertical. What is its area, in square units?",
        options: ["$16$", "$14$", "$15$", "$28$"],
        correctAnswer: 1,
        explanation: "Box it: $x$ from $1$ to $6$ and $y$ from $2$ to $8$ gives a $5$ by $6$ rectangle, area $30$. The corner triangles are $\\frac{1}{2}(5)(1) = 2.5$, $\\frac{1}{2}(3)(5) = 7.5$ and $\\frac{1}{2}(2)(6) = 6$, total $16$, so the area is $30 - 16 = 14$. $16$ is the part cut away, $15$ is half the box, and $28$ is double the answer.",
      },
      {
        question: "A kite-shaped quadrilateral has corners at $(0, 3)$, $(4, 0)$, $(8, 3)$ and $(4, 6)$. What is its area, in square units?",
        options: ["$48$", "$36$", "$20$", "$24$"],
        correctAnswer: 3,
        explanation: "The surrounding rectangle is $8$ by $6$, area $48$. Each of the four corner triangles has legs $4$ and $3$, area $6$, so the quadrilateral is $48 - 24 = 24$. $48$ is the whole box, $36$ removes only two of the corners, and $20$ is the perimeter (four sides of $5$).",
      },
      {
        question: "A garden plan on a coordinate grid has corners at $(1, 0)$, $(1, 8)$, $(7, 6)$ and $(7, 2)$, joined in that order. What is the area of the garden, in square units?",
        options: ["$48$", "$72$", "$24$", "$36$"],
        correctAnswer: 3,
        explanation: "Two sides are vertical: one at $x = 1$ of length $8$ and one at $x = 7$ of length $4$. They are parallel and $6$ apart, so it is a trapezoid: $\\frac{1}{2}(8 + 4)(6) = 36$. $72$ leaves out the $\\frac{1}{2}$, $48$ uses only the long side ($8 \\times 6$), and $24$ only the short side ($4 \\times 6$).",
      },
      {
        question: "A triangle has corners at $(-3, 2)$, $(7, 2)$ and $(10, 8)$. What is its area, in square units?",
        options: ["$60$", "$39$", "$30$", "$78$"],
        correctAnswer: 2,
        explanation: "The side from $(-3, 2)$ to $(7, 2)$ is horizontal with length $10$, and the third corner is $8 - 2 = 6$ above that line, so $A = \\frac{1}{2}(10)(6) = 30$. $60$ leaves out the $\\frac{1}{2}$. $39$ and $78$ use $13$, the full spread of $x$ values from $-3$ to $10$, as the base.",
      },
      {
        question: "A quadrilateral has corners at $(0, 3)$, $(4, 0)$, $(7, 4)$ and $(3, 7)$, joined in that order. What is its area, in square units?",
        options: ["$49$", "$25$", "$37$", "$24$"],
        correctAnswer: 1,
        explanation: "The surrounding box runs from $0$ to $7$ in both directions, area $49$. Each of the four corner triangles has legs $3$ and $4$, area $6$, so the quadrilateral is $49 - 24 = 25$. $49$ is the box, $24$ is the part cut away, and $37$ subtracts $\\frac{1}{2}(4)(6)$, half of what should be removed.",
      },
      {
        question: "A triangle has corners at $(4, -1)$, $(4, 5)$ and $(-2, 3)$. What is its area, in square units?",
        options: ["$36$", "$12$", "$18$", "$24$"],
        correctAnswer: 2,
        explanation: "The side from $(4, -1)$ to $(4, 5)$ is vertical with length $6$. The third corner is $4 - (-2) = 6$ units to the left of it, so $A = \\frac{1}{2}(6)(6) = 18$. $36$ leaves out the $\\frac{1}{2}$. $12$ and $24$ use a height of $4$, the difference of $y$ values $3 - (-1)$, where a horizontal distance is needed.",
      },
    ],
  },
  ["How do you find an altitude of a triangle when you know a different base and height?"]: {
    kind: "calc",
    more: [
      {
        question: "The three edges of a triangular sail measure $10$ feet, $17$ feet and $21$ feet. The corner opposite the $21$-foot edge is $8$ feet from that edge, measured perpendicular to it. How many feet is the corner opposite the $10$-foot edge from the line containing that edge, measured the same way?",
        options: ["$8.4$", "$33.6$", "$16.8$", "$10.5$"],
        correctAnswer: 2,
        explanation: "Area $= \\frac{1}{2}(21)(8) = 84$. Then $\\frac{1}{2}(10)h = 84$ gives $h = 16.8$. $8.4$ divides the area by $10$ and forgets the $\\frac{1}{2}$, $33.6$ doubles twice, and $10.5$ divides the area by the known altitude.",
      },
      {
        question: "A triangular field has corners $A$, $B$ and $C$. Side $AB$ is $28$ m long, and corner $C$ is $9$ m from side $AB$, measured perpendicular to it. Side $BC$ is $12$ m long. How far is corner $A$ from side $BC$ (extended if necessary), measured perpendicular to it?",
        options: ["$10.5$ m", "$42$ m", "$14$ m", "$21$ m"],
        correctAnswer: 3,
        explanation: "Area $= \\frac{1}{2}(28)(9) = 126$. With $BC$ as base, $\\frac{1}{2}(12)d = 126$ gives $d = 21$ m. $10.5$ m divides the area by $12$ without undoing the $\\frac{1}{2}$, $42$ m doubles twice, and $14$ m is just half of $AB$.",
      },
      {
        question: "A roof truss is a triangle made of two rafters, each $25$ feet long, and a bottom beam $14$ feet long. The peak is $24$ feet above the beam. A brace runs from one end of the bottom beam to the opposite rafter, meeting that rafter at a right angle. How long is the brace, in feet?",
        options: ["$6.72$", "$13.44$", "$24$", "$12.5$"],
        correctAnswer: 1,
        explanation: "Area $= \\frac{1}{2}(14)(24) = 168$. Then $\\frac{1}{2}(25)h = 168$ gives $h = \\frac{336}{25} = 13.44$. $6.72$ divides the area by $25$ and forgets the $\\frac{1}{2}$, $24$ assumes all the altitudes are equal, and $12.5$ is half of the side.",
      },
      {
        question: "One side of a triangle is $12$ cm long and the altitude to it is $10$ cm. The altitude to a second side of the same triangle is $8$ cm. How long is that second side, in centimeters?",
        options: ["$7.5$", "$15$", "$9.6$", "$30$"],
        correctAnswer: 1,
        explanation: "Area $= \\frac{1}{2}(12)(10) = 60$. Then $\\frac{1}{2}(s)(8) = 60$ gives $s = 15$. A shorter altitude goes with a longer side. $9.6$ scales the wrong way ($12 \\times 8 \\div 10$), $7.5$ forgets the $\\frac{1}{2}$, and $30$ doubles twice.",
      },
      {
        question: "A park is a right triangle with sides of $30$ m, $40$ m and $50$ m. A straight path runs from the right-angle corner to the $50$ m side and meets that side at a right angle. How long is the path, in meters?",
        options: ["$25$", "$35$", "$12$", "$24$"],
        correctAnswer: 3,
        explanation: "Using the legs, the area is $\\frac{1}{2}(30)(40) = 600$. Using the $50$ m side as base, $\\frac{1}{2}(50)h = 600$ gives $h = 24$. $25$ is half of the long side, $35$ is the average of the legs, and $12$ divides $600$ by $50$ without undoing the $\\frac{1}{2}$.",
      },
      {
        question: "In a triangle, the altitude drawn to side $a$ is $3$ times as long as the altitude drawn to side $b$. Side $b$ is $24$ units long. How long is side $a$?",
        options: ["$8$", "$72$", "$27$", "$21$"],
        correctAnswer: 0,
        explanation: "Both products give twice the area: $a \\cdot h_a = b \\cdot h_b$. With $h_a = 3h_b$, $3a = 24$ and $a = 8$. The longer altitude goes to the shorter side. $72$ scales the wrong way, and $27$ and $21$ add or subtract $3$ where a ratio is needed.",
      },
    ],
  },
  ["Volume of a cone, a pyramid and a sphere?"]: {
    kind: "calc",
    more: [
      {
        question: "A pile of sand is a right circular cone. Its circular base has a radius of $6$ feet and its top is $7$ feet above the ground. What is the volume of the pile, in cubic feet?",
        options: ["$252\\pi$", "$84\\pi$", "$28\\pi$", "$126\\pi$"],
        correctAnswer: 1,
        explanation: "$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(36)(7) = 84\\pi$. $252\\pi$ leaves out the $\\frac{1}{3}$ and is the cylinder, $126\\pi$ uses $\\frac{1}{2}$ in its place, and $28\\pi$ uses $2r$ where $r^2$ belongs.",
      },
      {
        question: "A solid glass marble is a sphere that measures $6$ cm across at its widest. What is the volume of the marble, in cubic centimeters?",
        options: ["$288\\pi$", "$27\\pi$", "$12\\pi$", "$36\\pi$"],
        correctAnswer: 3,
        explanation: "The radius is $3$, so $V = \\frac{4}{3}\\pi(3^3) = \\frac{4}{3}\\pi(27) = 36\\pi$. $288\\pi$ uses the $6$ cm width as the radius, $27\\pi$ leaves out the $\\frac{4}{3}$, and $12\\pi$ squares the radius when it should be cubed.",
      },
      {
        question: "A paperweight is a pyramid whose base is a square $5$ cm on each side. Its volume is $150$ cubic centimeters. How tall is the pyramid, in centimeters?",
        options: ["$18$", "$6$", "$30$", "$12$"],
        correctAnswer: 0,
        explanation: "$150 = \\frac{1}{3}(25)h$ gives $h = \\frac{450}{25} = 18$. The value $6$ leaves out the $\\frac{1}{3}$, $12$ uses $\\frac{1}{2}$ in its place, and $30$ divides the volume by the side $5$ and not by the base area.",
      },
      {
        question: "A paper cup is a right circular cone that holds $100\\pi$ cubic centimeters when full. The radius of its circular opening is $5$ cm. How deep is the cup, in centimeters?",
        options: ["$4$", "$20$", "$6$", "$12$"],
        correctAnswer: 3,
        explanation: "$100\\pi = \\frac{1}{3}\\pi(25)h$ gives $h = \\frac{300}{25} = 12$. The value $4$ leaves out the $\\frac{1}{3}$ (the cylinder formula), $6$ uses $\\frac{1}{2}$ in its place, and $20$ divides by the radius without squaring it.",
      },
      {
        question: "A serving bowl is half of a sphere with an inside radius of $6$ inches. How many cubic inches does the bowl hold when filled to the brim?",
        options: ["$144\\pi$", "$288\\pi$", "$72\\pi$", "$216\\pi$"],
        correctAnswer: 0,
        explanation: "A full sphere of radius $6$ has volume $\\frac{4}{3}\\pi(216) = 288\\pi$, and the bowl is half of that: $144\\pi$. $288\\pi$ is the whole sphere, $216\\pi$ is $\\pi r^3$ with no fraction, and $72\\pi$ is $2\\pi r^2$, an area and not a volume.",
      },
      {
        question: "A tent is a pyramid with a rectangular floor $2$ meters by $3$ meters. Its peak is $150$ cm above the floor. What is the volume of the tent, in cubic meters? ($1$ meter $= 100$ cm)",
        options: ["$9$", "$3$", "$300$", "$4.5$"],
        correctAnswer: 1,
        explanation: "The height is $1.5$ m and the base area is $6$ square meters, so $V = \\frac{1}{3}(6)(1.5) = 3$. The value $9$ leaves out the $\\frac{1}{3}$, $4.5$ uses $\\frac{1}{2}$ in its place, and $300$ leaves the height as $150$.",
      },
    ],
  },
  ["Surface area of a rectangular box, a cylinder and a sphere?"]: {
    kind: "calc",
    more: [
      {
        question: "A closed steel drum is a right circular cylinder with a radius of $5$ dm and a height of $7$ dm. What is its total outside surface area, in square decimeters, including the top and bottom?",
        options: ["$70\\pi$", "$120\\pi$", "$95\\pi$", "$175\\pi$"],
        correctAnswer: 1,
        explanation: "$2\\pi r^2 + 2\\pi rh = 2\\pi(25) + 2\\pi(5)(7) = 50\\pi + 70\\pi = 120\\pi$. $70\\pi$ is the curved side alone, $95\\pi$ counts only one circular end, and $175\\pi$ is the volume $\\pi r^2 h$.",
      },
      {
        question: "A closed gift box is $2$ inches by $5$ inches by $9$ inches. What is the least amount of wrapping paper, in square inches, that covers all six faces with no overlap?",
        options: ["$73$", "$90$", "$64$", "$146$"],
        correctAnswer: 3,
        explanation: "$2(lw + lh + wh) = 2(10 + 18 + 45) = 146$. The value $73$ counts each pair of matching faces only once, $90$ is the volume, and $64$ is the total length of the $12$ edges.",
      },
      {
        question: "A globe is a sphere that measures $14$ inches across at its widest. What is the area of its surface, in square inches?",
        options: ["$784\\pi$", "$49\\pi$", "$98\\pi$", "$196\\pi$"],
        correctAnswer: 3,
        explanation: "The radius is $7$, so the surface area is $4\\pi(7^2) = 196\\pi$. $784\\pi$ uses the $14$-inch width as the radius, $49\\pi$ is the area of one flat circle, and $98\\pi$ uses $2\\pi r^2$.",
      },
      {
        question: "A cube-shaped crate has a total surface area of $294$ square feet. How long is each edge of the crate, in feet?",
        options: ["$49$", "$73.5$", "$7$", "$24.5$"],
        correctAnswer: 2,
        explanation: "$6s^2 = 294$ gives $s^2 = 49$, so $s = 7$. The value $49$ stops at the area of one face, $73.5$ divides by $4$ faces, and $24.5$ halves $49$ instead of taking the square root.",
      },
      {
        question: "A drinking cup is a right circular cylinder with a circular bottom and no lid. Its radius is $3$ cm and its height is $10$ cm. What is the area of its outside surface, bottom included, in square centimeters?",
        options: ["$78\\pi$", "$69\\pi$", "$60\\pi$", "$90\\pi$"],
        correctAnswer: 1,
        explanation: "One circle plus the side: $\\pi(3^2) + 2\\pi(3)(10) = 9\\pi + 60\\pi = 69\\pi$. $78\\pi$ counts a lid that is not there, $60\\pi$ leaves out the bottom, and $90\\pi$ is the volume.",
      },
      {
        question: "A closed can is a right circular cylinder with a radius of $4$ cm. Its total surface area, both circular ends included, is $80\\pi$ square centimeters. How tall is the can, in centimeters?",
        options: ["$10$", "$8$", "$6$", "$5$"],
        correctAnswer: 2,
        explanation: "$2\\pi(4^2) + 2\\pi(4)h = 80\\pi$ gives $32\\pi + 8\\pi h = 80\\pi$, so $8h = 48$ and $h = 6$. The value $10$ ignores both circular ends, $8$ subtracts only one of them, and $5$ divides $80\\pi$ by $\\pi r^2$.",
      },
    ],
  },
  ["What is the volume of any prism, whatever the shape of its end?"]: {
    kind: "calc",
    more: [
      {
        question: "A metal bar is $10$ cm long. Each of its two identical ends is a trapezoid with parallel sides of $4$ cm and $6$ cm that are $2$ cm apart. What is the volume of the bar, in cubic centimeters?",
        options: ["$200$", "$480$", "$100$", "$240$"],
        correctAnswer: 2,
        explanation: "The end has area $\\frac{1}{2}(4 + 6)(2) = 10$, and $10 \\times 10 = 100$. The value $200$ leaves out the $\\frac{1}{2}$, $240$ multiplies $4 \\times 6 \\times 10$ as if the end were a rectangle, and $480$ multiplies all four numbers.",
      },
      {
        question: "A steel beam is $50$ cm long. Its cross-section is an L shape that splits exactly into a $6$ cm by $2$ cm rectangle and a $4$ cm by $2$ cm rectangle, with no overlap. What is the volume of the beam, in cubic centimeters?",
        options: ["$1200$", "$1000$", "$500$", "$2400$"],
        correctAnswer: 1,
        explanation: "The cross-section has area $12 + 8 = 20$, and $20 \\times 50 = 1000$. The value $1200$ counts two $6$ by $2$ rectangles, $2400$ multiplies $6 \\times 4 \\times 2 \\times 50$, and $500$ halves the answer as if the end were a triangle.",
      },
      {
        question: "A tent has two identical triangular ends, each $6$ feet wide at the ground and $4$ feet high, joined by a straight ridge. The tent encloses $180$ cubic feet. How long is the tent from one end to the other, in feet?",
        options: ["$15$", "$7.5$", "$30$", "$18$"],
        correctAnswer: 0,
        explanation: "Each end has area $\\frac{1}{2}(6)(4) = 12$, and $180 \\div 12 = 15$. The value $7.5$ uses $24$ for the end and forgets the $\\frac{1}{2}$, $30$ halves the end twice, and $18$ divides by $6 + 4$.",
      },
      {
        question: "A straight steel rod has the same cross-section all along its length, with a cross-sectional area of $3$ square centimeters. The rod is $2$ meters long. What is its volume, in cubic centimeters? ($1$ meter $= 100$ cm)",
        options: ["$6$", "$200$", "$600$", "$60$"],
        correctAnswer: 2,
        explanation: "Volume is cross-section area times length, with the length in centimeters: $3 \\times 200 = 600$. The value $6$ leaves the length as $2$, $60$ converts with $10$ in place of $100$, and $200$ takes one third as if the rod came to a point.",
      },
      {
        question: "A feed trough is $9$ feet long, and each of its two identical ends is a half circle of radius $2$ feet. How many cubic feet does the trough hold when full?",
        options: ["$36\\pi$", "$18\\pi$", "$9\\pi$", "$12\\pi$"],
        correctAnswer: 1,
        explanation: "The end has area $\\frac{1}{2}\\pi(2^2) = 2\\pi$, and $2\\pi \\times 9 = 18\\pi$. $36\\pi$ uses a full circle, $9\\pi$ does not square the radius, and $12\\pi$ takes one third of the full cylinder, as for a cone.",
      },
      {
        question: "An attic is $20$ m long. Each of its two identical ends is an isosceles triangle with a base of $10$ m, two slanted sides of $13$ m, and a height of $12$ m. What is the volume of the attic, in cubic meters?",
        options: ["$1300$", "$2400$", "$400$", "$1200$"],
        correctAnswer: 3,
        explanation: "The end has area $\\frac{1}{2}(10)(12) = 60$, and $60 \\times 20 = 1200$. The value $1300$ uses the slanted side $13$ as the height, $2400$ leaves out the $\\frac{1}{2}$, and $400$ takes one third of $1200$, as for a pyramid.",
      },
    ],
  },
  ["All lengths of a figure are multiplied by $k$. What happens to its area and its volume?"]: {
    kind: "calc",
    more: [
      {
        question: "Painting a statue takes $2$ liters of paint. A second statue has exactly the same shape but is $3$ times as tall. With the same thickness of paint, how many liters does the second statue take?",
        options: ["$6$", "$54$", "$18$", "$12$"],
        correctAnswer: 2,
        explanation: "Paint covers surface area, which is multiplied by $k^2 = 3^2 = 9$: $2 \\times 9 = 18$. The value $6$ scales by $k$ as if paint were a length, $54$ scales by $k^3$ as if it were a volume, and $12$ uses $2k$.",
      },
      {
        question: "Two bottles have the same shape, and their volumes are in the ratio $8 : 125$. The smaller bottle is $12$ cm tall. How tall is the larger bottle, in centimeters?",
        options: ["$75$", "$30$", "$187.5$", "$4.8$"],
        correctAnswer: 1,
        explanation: "Volumes in ratio $8 : 125$ mean lengths in ratio $2 : 5$ (cube roots), so the height is $12 \\times \\frac{5}{2} = 30$. $187.5$ scales the height by the volume ratio, $75$ by the area ratio $4 : 25$, and $4.8$ applies $2 : 5$ the wrong way round.",
      },
      {
        question: "Two solid statues have the same shape, and their volumes are in the ratio $27 : 64$. The smaller statue has a surface area of $108$ square inches. What is the surface area of the larger, in square inches?",
        options: ["$144$", "$256$", "$192$", "$81$"],
        correctAnswer: 2,
        explanation: "Volumes $27 : 64$ mean lengths $3 : 4$ and areas $9 : 16$, so the area is $108 \\times \\frac{16}{9} = 192$. $144$ scales by the length ratio, $256$ by the volume ratio, and $81$ applies $3 : 4$ the wrong way round.",
      },
      {
        question: "A solid metal ball weighs $3$ kg. A second solid ball of the same metal has twice the diameter. How much does the second ball weigh, in kilograms?",
        options: ["$24$", "$6$", "$12$", "$9$"],
        correctAnswer: 0,
        explanation: "Weight follows volume, which is multiplied by $k^3 = 2^3 = 8$: $3 \\times 8 = 24$. The value $6$ scales by $k$, $12$ by $k^2$ as for an area, and $9$ cubes nothing and just multiplies $3$ by $3$.",
      },
      {
        question: "A company enlarges its logo so that every length is $10\\%$ greater, keeping the shape the same. By what percent does the area of the logo increase?",
        options: ["$21\\%$", "$10\\%$", "$20\\%$", "$33.1\\%$"],
        correctAnswer: 0,
        explanation: "Lengths are multiplied by $1.1$, so the area is multiplied by $1.1^2 = 1.21$, a $21\\%$ increase. $10\\%$ treats area like a length, $20\\%$ doubles the percent and misses the extra $1\\%$, and $33.1\\%$ is the change in a volume, $1.1^3$.",
      },
      {
        question: "Two cans have the same shape. The larger holds $8$ times as much as the smaller. The label that wraps around the smaller can has an area of $30$ square inches. What is the area of the matching label on the larger can, in square inches?",
        options: ["$240$", "$120$", "$60$", "$480$"],
        correctAnswer: 1,
        explanation: "Volume $\\times 8$ means every length $\\times 2$, so areas are $\\times 4$: $30 \\times 4 = 120$. $240$ scales the area by the volume factor $8$, $60$ by the length factor $2$, and $480$ by $16$.",
      },
    ],
  },
  ["A cylinder's radius and height change by different percents. How do you get the percent change in volume?"]: {
    kind: "calc",
    more: [
      {
        question: "A cylindrical storage tank is rebuilt with its radius $10\\%$ greater and its height $10\\%$ greater. How does the volume of the new tank compare with the volume of the old one?",
        options: ["It is $20\\%$ more", "It is $30\\%$ more", "It is $33.1\\%$ more", "It is $21\\%$ more"],
        correctAnswer: 2,
        explanation: "$(1.1)^2(1.1) = 1.331$, so the volume rises $33.1\\%$. $20\\%$ adds the two percents, $30\\%$ adds the radius percent twice plus the height percent, and $21\\%$ is $(1.1)(1.1)$ with the radius factor not squared.",
      },
      {
        question: "A cylindrical mug is redesigned so that its radius is $10\\%$ smaller and its height is $20\\%$ greater. How does the amount the new mug holds compare with the amount the old one holds?",
        options: ["It is $10\\%$ more", "It is $8\\%$ more", "It is $29.6\\%$ more", "It is $2.8\\%$ less"],
        correctAnswer: 3,
        explanation: "$(0.9)^2(1.2) = (0.81)(1.2) = 0.972$, so the mug holds $2.8\\%$ less. $10\\%$ more adds the percents, $8\\%$ more is $(0.9)(1.2)$ with the radius factor not squared, and $29.6\\%$ more squares the height factor by mistake.",
      },
      {
        question: "A cylindrical pillar is redesigned so that its radius is doubled and its height is reduced by $75\\%$. How does the volume of the new pillar compare with the volume of the old one?",
        options: ["It is the same", "It is $25\\%$ more", "It is $50\\%$ less", "It is $75\\%$ less"],
        correctAnswer: 0,
        explanation: "Doubling the radius is a factor of $2$, and $75\\%$ off the height is a factor of $0.25$: $(2)^2(0.25) = 1$, so the volume is unchanged. $25\\%$ more adds $+100\\%$ and $-75\\%$, $50\\%$ less is $(2)(0.25)$ with the radius factor not squared, and $75\\%$ less ignores the radius.",
      },
      {
        question: "A cylindrical glass is replaced by one with a radius $50\\%$ smaller and a height $3$ times as great. How does the amount the new glass holds compare with the amount the old one held?",
        options: ["It is $50\\%$ more", "It is $25\\%$ less", "It is $150\\%$ more", "It is $75\\%$ less"],
        correctAnswer: 1,
        explanation: "$(0.5)^2(3) = 0.75$, so the new glass holds $25\\%$ less. $50\\%$ more is $(0.5)(3)$ with the radius factor not squared, $150\\%$ more adds $-50\\%$ and $+200\\%$, and $75\\%$ less uses the radius change alone.",
      },
      {
        question: "The radius of a cylindrical can is increased by $25\\%$. By what percent must the height be decreased so that the can holds exactly the same amount as before?",
        options: ["$20\\%$", "$25\\%$", "$50\\%$", "$36\\%$"],
        correctAnswer: 3,
        explanation: "The radius factor squared is $(1.25)^2 = 1.5625$, so the height factor must be $\\frac{1}{1.5625} = 0.64$, a $36\\%$ decrease. $20\\%$ comes from $\\frac{1}{1.25}$ with no square, $25\\%$ just matches the radius percent, and $50\\%$ doubles it.",
      },
      {
        question: "A cylindrical jar holds $500$ mL. A new jar has a radius $40\\%$ greater and a height $50\\%$ smaller. How many milliliters does the new jar hold?",
        options: ["$490$", "$450$", "$350$", "$175$"],
        correctAnswer: 0,
        explanation: "$(1.4)^2(0.5) = (1.96)(0.5) = 0.98$, and $0.98 \\times 500 = 490$. The value $450$ adds the percents to get $10\\%$ less, $350$ is $(1.4)(0.5)$ with the radius factor not squared, and $175$ squares the height factor by mistake.",
      },
    ],
  },
  ["How long is the longest rod that fits in a box, and how do you get a cone's height from its slant height?"]: {
    kind: "calc",
    more: [
      {
        question: "A storage locker is a rectangular box $2$ feet by $6$ feet by $9$ feet. What is the length, in feet, of the longest straight pole that fits inside it?",
        options: ["$17$", "$11$", "$\\sqrt{117}$", "$\\sqrt{40}$"],
        correctAnswer: 1,
        explanation: "$d = \\sqrt{2^2 + 6^2 + 9^2} = \\sqrt{4 + 36 + 81} = \\sqrt{121} = 11$. The value $17$ adds the three edges, and $\\sqrt{117}$ and $\\sqrt{40}$ are diagonals of a single face, which use only two of the three dimensions.",
      },
      {
        question: "A party hat is a right circular cone. Its slant height, measured along the side from the tip to the rim, is $10$ inches, and the radius of its circular rim is $6$ inches. How tall is the hat, in inches, measured straight up from the center of the rim to the tip?",
        options: ["$4$", "$16$", "$8$", "$\\sqrt{136}$"],
        correctAnswer: 2,
        explanation: "Radius, height and slant height form a right triangle with the slant height as hypotenuse: $h = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$. $\\sqrt{136}$ adds the squares as if the height were the hypotenuse, $4$ subtracts without squaring, and $16$ adds without squaring.",
      },
      {
        question: "A right circular cone has a base radius of $9$ cm and a slant height of $15$ cm. What is the volume of the cone, in cubic centimeters?",
        options: ["$324\\pi$", "$405\\pi$", "$972\\pi$", "$1215\\pi$"],
        correctAnswer: 0,
        explanation: "The height is $\\sqrt{15^2 - 9^2} = \\sqrt{144} = 12$, so $V = \\frac{1}{3}\\pi(81)(12) = 324\\pi$. $405\\pi$ puts the slant height $15$ in the formula as the height, $972\\pi$ leaves out the $\\frac{1}{3}$, and $1215\\pi$ makes both mistakes.",
      },
      {
        question: "A conical tent is $24$ feet tall at its center, and its circular floor has a radius of $7$ feet. How long is a straight seam that runs along the side of the tent from the tip to the edge of the floor, in feet?",
        options: ["$31$", "$25$", "$17$", "$\\sqrt{527}$"],
        correctAnswer: 1,
        explanation: "The seam is the slant height, the hypotenuse of a right triangle with legs $7$ and $24$: $\\sqrt{49 + 576} = \\sqrt{625} = 25$. $\\sqrt{527}$ subtracts the squares as if $24$ were the hypotenuse, $31$ adds the lengths, and $17$ subtracts them.",
      },
      {
        question: "A crate is a rectangular box whose floor is $8$ inches by $9$ inches. The longest straight rod that fits inside the crate is exactly $17$ inches long. How tall is the crate, in inches?",
        options: ["$12$", "$15$", "$\\sqrt{208}$", "$\\sqrt{434}$"],
        correctAnswer: 0,
        explanation: "$17^2 = 8^2 + 9^2 + h^2$ gives $h^2 = 289 - 64 - 81 = 144$, so $h = 12$. $15$ and $\\sqrt{208}$ each subtract only one of the floor's dimensions, and $\\sqrt{434}$ adds all three squares together.",
      },
      {
        question: "A cube-shaped box has edges of $5$ inches. A straight wire runs through the inside of the box from one corner to the corner farthest from it. How long is the wire, in inches?",
        options: ["$5\\sqrt{2}$", "$15$", "$5\\sqrt{3}$", "$10$"],
        correctAnswer: 2,
        explanation: "$d = \\sqrt{5^2 + 5^2 + 5^2} = \\sqrt{75} = 5\\sqrt{3}$. $5\\sqrt{2}$ is the diagonal of one face, $15$ adds the three edges, and $10$ adds only two of them.",
      },
    ],
  },
  ["Mass from density, time to fill a tank, pouring from one solid into another: what is the extra step?"]: {
    kind: "calc",
    more: [
      {
        question: "A solid metal block is $4$ cm by $5$ cm by $10$ cm. The metal has a density of $8$ grams per cubic centimeter. What is the mass of the block, in grams?",
        options: ["$1600$", "$25$", "$152$", "$208$"],
        correctAnswer: 0,
        explanation: "Volume first: $4 \\times 5 \\times 10 = 200$ cubic centimeters. Then mass $= 8 \\times 200 = 1600$ grams. $25$ divides the volume by the density, $152$ adds the three edges before multiplying by $8$, and $208$ adds the density to the volume.",
      },
      {
        question: "An empty rectangular tank is $2$ m long, $3$ m wide and $1.5$ m deep. A hose adds water at a constant $0.5$ cubic meters per minute. How many minutes does it take to fill the tank to the top?",
        options: ["$4.5$", "$12$", "$13$", "$18$"],
        correctAnswer: 3,
        explanation: "The volume is $2 \\times 3 \\times 1.5 = 9$ cubic meters, and $9 \\div 0.5 = 18$ minutes. $4.5$ multiplies by the rate when it should divide, $12$ uses only the floor area $2 \\times 3$, and $13$ adds the three dimensions and divides that by the rate.",
      },
      {
        question: "A solid metal cube with edges of $6$ cm is melted and recast, with no metal lost, into a straight bar whose cross-section is a $2$ cm by $9$ cm rectangle. How long is the bar, in centimeters?",
        options: ["$6$", "$12$", "$24$", "$108$"],
        correctAnswer: 1,
        explanation: "The volumes are equal: $6^3 = 216 = (2 \\times 9) \\times L$, so $L = 216 \\div 18 = 12$. The value $6$ assumes the length does not change, $24$ divides by $9$ alone, and $108$ divides by $2$ alone.",
      },
      {
        question: "A cylindrical pitcher with radius $4$ cm is filled with water to a depth of $9$ cm. All of the water is poured into an empty cylindrical bowl with radius $6$ cm and height $10$ cm. How deep is the water in the bowl, in centimeters?",
        options: ["$4$", "$6$", "$13.5$", "$20.25$"],
        correctAnswer: 0,
        explanation: "Set the volumes equal: $\\pi(4^2)(9) = \\pi(6^2)h$, so $144 = 36h$ and $h = 4$. The value $6$ scales the depth by the ratio of the radii without squaring, and $13.5$ and $20.25$ scale the wrong way, making the water deeper in the wider bowl.",
      },
      {
        question: "A solid rectangular bar has a mass of $540$ grams and is made of a metal with a density of $2.7$ grams per cubic centimeter. Its base is $5$ cm by $8$ cm. How tall is the bar, in centimeters?",
        options: ["$13.5$", "$200$", "$36.45$", "$5$"],
        correctAnswer: 3,
        explanation: "Volume $=$ mass $\\div$ density $= 540 \\div 2.7 = 200$ cubic centimeters. Then $200 = (5 \\times 8)h$ gives $h = 5$. $200$ stops at the volume, $13.5$ divides the mass by the base area and never uses the density, and $36.45$ multiplies by the density when it should divide.",
      },
      {
        question: "A rectangular fish tank is $50$ cm long, $30$ cm wide and $40$ cm tall on the inside. It is filled to the top using a bucket that carries $8$ liters each trip. What is the smallest number of trips needed? ($1$ liter $= 1000$ cubic centimeters)",
        options: ["$7$", "$7.5$", "$8$", "$75$"],
        correctAnswer: 2,
        explanation: "The volume is $50 \\times 30 \\times 40 = 60{,}000$ cubic centimeters, or $60$ liters, and $60 \\div 8 = 7.5$. Trips come in whole numbers, so round up to $8$. $7$ rounds down and leaves the tank short, $7.5$ is not a whole number of trips, and $75$ converts with $100$ in place of $1000$.",
      },
    ],
  },
}
