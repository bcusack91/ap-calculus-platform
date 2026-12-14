# Cards: act-lines-coordinate-plane-act

Files: `prisma/card-seeds/cards-act-lines-coordinate-plane.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-lines-coordinate-plane-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-lines-coordinate-plane-act.p1.ts` (84 further questions).
Total check questions: 100 (13 calc x 7 + 3 concept x 3).

## Cards (lesson order)
1. concept: The point $(a, b)$ is in Quadrant II. In which quadrant is $(b, a)$, and how do you tell the quadrants apart?
2. calc: What is the distance between $(-3, 4)$ and $(5, -2)$, and what are the traps?
3. calc: The points $(2, 1)$ and $(k, 13)$ are 13 units apart, and $k > 2$. How do you find $k$ quickly?
4. calc: What is the midpoint of the segment from $(-4, 7)$ to $(10, -1)$, and what is the trap?
5. calc: $M(2, -3)$ is the midpoint of $\overline{AB}$, and $A$ is $(-5, 1)$. How do you find $B$?
6. calc: What is the slope of the line through $(-2, 7)$ and $(4, -5)$, and which way up does the fraction go?
7. calc: What is the slope of the line $3x - 4y = 20$, and what is the trap?
8. calc: The line through $(1, k)$ and $(5, 3)$ has slope $-2$. How do you find $k$?
9. calc: How do you write the equation of the line through $(-1, 6)$ and $(3, -2)$?
10. calc: A line is perpendicular to $2x + 3y = 9$. What is its slope, and how do you tell whether two sides of a figure meet at a right angle?
11. calc: How do you find the perpendicular bisector of the segment from $(0, 2)$ to $(4, 10)$?
12. calc: What are the intercepts of $5x - 2y = 20$, and what is the area of the triangle the line forms with the axes?
13. concept: How do you describe the graph of $3x - y \ge 6$: solid or dashed, and shaded above or below?
14. calc: Does $(3, 2)$ satisfy both $y > x - 1$ and $y \le -x + 5$? How do you test a point against a region?
15. concept: A plumber's bill is $C = 65h + 40$, where $C$ is the cost in dollars and $h$ is the number of hours. What do 65 and 40 mean?
16. calc: A candle is 20 cm tall after burning 2 hours and 11 cm tall after 5 hours, at a constant rate. How tall was it when lit, and when is it gone?

## Validators (final lines, context includes lesson practice, entrance quiz and the foundations / 30+ track lessons)
- `validate.ts`: `act-lines-coordinate-plane-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (2 uneven-length warns: numeric options with one fraction).
- `validate-variants.ts`: `act-lines-coordinate-plane-act.p1: 84 further questions for 16 of 16 cards (calc 13, concept 3) | key positions 21/20/22/21` / `OK` (25 warns: 20 uneven option lengths from integer-vs-fraction options, 5 word-overlap warns on genuinely different questions).

## Unsure
- Merges to stay at 16 cards: the right-angle test (slopes multiply to $-1$) lives on card 10 with parallel/perpendicular slopes; horizontal/vertical slopes are the last sentence of card 6; standard form in context (all-one-kind intercepts) is the last sentence of card 12.
- Card 16's x-intercept part ("when is it gone") is tested only by variant #2 (snow-cone ice) because the lesson practice and exit pool already use the "when is it empty" form twice; the other variants test the starting value, the model equation and prediction.
- Card 2 variant #4 (farthest drone) compares squared distances of 49, 50, 52, 53: correct but close; a calculator makes it quick.
- Card 11 variant #4 (bisector meets the x-axis) is the hardest item in the set.
- Card 15 variant #1 distractor $C = 18(g + 150)$ is weaker than the other three.
