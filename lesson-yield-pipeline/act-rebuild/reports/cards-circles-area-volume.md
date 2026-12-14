# Cards: act-circles-area-volume-act

Files: `prisma/card-seeds/cards-act-circles-area-volume.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-circles-area-volume-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-circles-area-volume-act.p1.ts` (92 further questions).
Total check questions: 108 (15 calc x 7 + 1 concept x 3).

## Cards (lesson order)
1. calc: A trapezoid has parallel sides 9 and 15, slanted sides 5 and 5, and height 4. What is its area, and what is the trap?
2. calc: A right triangle has hypotenuse 25 and one leg 7. What is its area, and which side can never be the height?
3. calc: How many 6-inch square tiles cover a 9-foot by 12-foot floor, and how many square inches are in one square foot?
4. calc: A 20-foot by 30-foot pool has a deck 4 feet wide all the way around. What is the area of the deck, and what is the trap?
5. calc: A 12-by-8 rectangle has a semicircle attached on one 8-unit side. What is the perimeter of the figure?
6. calc: A circular rug has a circumference of $14\pi$ feet. What is its area, and what is the trap?
7. calc: A circle has radius 9 and a central angle of 80°. What are the arc length and the sector area?
8. calc: A circle inside a square touches all four sides; a square inside a circle has its corners on the circle. Which length is the circle's diameter in each?
9. calc: An inscribed angle measures 35°. What arc does it cut off, and what happens when one side of an inscribed triangle is a diameter?
10. calc: In a chord problem and in a tangent problem, where is the right angle and which side is the hypotenuse?
11. calc: What are the center and radius of $(x + 2)^2 + (y - 7)^2 = 48$, and what are the two traps?
12. calc: What is the radius of $x^2 + y^2 - 8x + 6y - 11 = 0$, and how do you find it?
13. concept: How do you tell from its equation whether a graph is a circle, an ellipse or a parabola, and how far does $\frac{x^2}{25} + \frac{y^2}{4} = 1$ reach?
14. calc: A full cone with radius 3 and height 8 is poured into an empty cylinder of radius 2. How deep is the water, and what stays the same?
15. calc: A box is 5 by 4 by 3. What is its surface area, and what is it with no lid?
16. calc: Two cans have the same shape, with heights 4 inches and 6 inches. The small can holds 16 ounces. How much does the large can hold?

## Validators (final lines)
- `validate.ts`: `act-circles-area-volume-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (8 warns: shared circle-equation vocabulary or uneven numeric/radical option lengths; each question asks something different from the flagged item).
- `validate-variants.ts`: `act-circles-area-volume-act.p1: 92 further questions for 16 of 16 cards (calc 15, concept 1) | key positions 23/24/21/24` / `OK` (43 warns, same kinds: shared words such as "tangent", "sector", "in the standard (x, y) coordinate plane", or uneven lengths between numbers and radicals).
- Context held 80 existing questions (exit pool, lesson practice, entrance quiz, and the Foundations and 30+ lessons). 22 first-draft stems flagged TOO CLOSE (mostly because circle-equation stems share almost all their words) were reworded into new settings (harbor buoys, fountain basin, ripple, coin, drone, island sightline, cake cut, floodlight, archway, gallery platform, gift box).
- KaTeX and style check over all 648 question, option and explanation strings: 0 problems. No em dashes or exclamation marks.

## Unsure
- To stay within 16 cards, some cards hold two linked ideas: card 4 (add and subtract pieces, plus the border rule), card 10 (chords and tangents), card 11 (read, write, tangent to an axis, point test), card 14 (volume formulas, pouring and rising water), card 16 (scaling all lengths and one-dimension changes). Their checks are spread over both ideas.
- Card 13 (graph recognition) is the only concept card; the ellipse is a small part of the lesson.
- Card 1, variant 4 ("base doubled, height tripled") has a weak distractor, 3 (applying the 1/2 to the factor).
- Card 3, variant 5: the 1,200 distractor comes from using 1,000 square centimeters per square meter, a less common slip.
- Card 9, variant 3 (C on the minor arc, angle 130°) and card 10, variant 3 (solve for the radius from the tangent and the nearest distance) are harder than most ACT items on these ideas.
- Card 10, variant 5 uses two tangent segments from one point; the lesson treats one tangent at a time, but each segment is found with the lesson's right triangle.
