# Cards: act-unit-circle-trig-graphs-act

Files: `prisma/card-seeds/cards-act-unit-circle-trig-graphs.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-unit-circle-trig-graphs-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-unit-circle-trig-graphs-act.p1.ts` (88 further questions).
Total check questions: 104 (14 calc x 7 + 2 concept x 3).

## Cards (lesson order)
Part 1: Radians, the Unit Circle & Reference Angles
1. calc: How do you convert $150^\circ$ to radians, and $\frac{4\pi}{3}$ radians to degrees?
2. calc: What is $\sin\frac{5\pi}{2}$? Which coordinate of a unit-circle point is the sine, and what do you do with an angle past $2\pi$ or below 0?
3. concept: Which trig functions are positive in each quadrant, and in which quadrant is θ if $\cos\theta < 0$ and $\tan\theta > 0$?
4. calc: What is $\cos\frac{7\pi}{6}$? Give the three steps, and say how the reference angle is found in each quadrant.
5. calc: Which other angle between 0° and 360° has the same sine as 40°? Which two angles in that range have $\cos\theta = -\frac{1}{2}$?

Part 2: One Trig Value from Another & Identities
6. calc: Angle θ is in Quadrant III and $\sin\theta = -\frac{8}{17}$. What is $\tan\theta$, and what are the three steps?
7. calc: The terminal side of θ passes through $(-3, 4)$. What are $\sin\theta$, $\cos\theta$ and $\tan\theta$?
8. calc: If $\sin x = k$ for an acute angle $x$, what are $\cos x$ and $\tan x$ in terms of $k$?
9. calc: If $\cos\theta = -\frac{2}{7}$, what is $\sec\theta$? Which function is the reciprocal of which?
10. calc: What is $\sin^2 23^\circ + \cos^2 23^\circ$? What are the rearranged forms of the Pythagorean identity?
11. calc: Simplify $\cot\theta\,(1 - \cos^2\theta)$. What are the three steps, and what is the calculator backup?

Part 3: Sine & Cosine Graphs and Models
12. calc: For $y = -3\cos(4x) + 5$, what are the amplitude, period, midline, maximum and minimum?
13. calc: How far, and in which direction, is $y = \sin\left(2x - \frac{\pi}{3}\right)$ shifted from $y = \sin(2x)$?
14. calc: A graph of $y = A\cos(Bx) + D$ has a maximum at $(0, 9)$ and its next minimum at $(4, 1)$. What are A, B and D?
15. concept: In a model $y = A\cos(Bt) + D$ or $A\sin(Bt) + D$ with A > 0, which form matches each starting point at t = 0: maximum, minimum, average and rising, average and falling?
16. calc: The depth at a pier is at its low of 5 feet at t = 0, its high is 13 feet, and one cycle takes 12 hours. When is the depth 9 feet and rising, 13 feet, and 9 feet and falling?

## Validators (final lines)
- `validate.ts`: `act-unit-circle-trig-graphs-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns).
- `validate-variants.ts`: `act-unit-circle-trig-graphs-act.p1: 88 further questions for 16 of 16 cards (calc 14, concept 2) | key positions 23/21/21/23` / `OK` (3 warns, all uneven option lengths where a short option such as `$9\pi$`, `$3\pi$` or `$1$` sits beside fractions or longer expressions; no length tells).
- The context's existing-questions file holds 74 items: the 36-item exit pool, the 12 lesson practice and 6 entrance questions, plus 20 items from the `-foundations-act` and `-thirty-plus-act` lessons. Several short stems were reworded to stay clear of them (the similarity check sees only words of 3+ letters, so short trig stems collide easily).
- All 104 questions' math was rendered through KaTeX with no errors; no em dashes or exclamation marks.

## Unsure
- Card 4 merges the reference-angle rules into the three-step card (to stay at 16 cards); its back is four sentences, slightly over the "at most 3" guide.
- Card 14 also carries the Ferris-wheel radius/center idea in its back; two of its variants (lowest point from diameter and center, diameter from center and top) test that half rather than the graph half.
- Card 8 (value given as a letter) has seven questions; one (secant of x when $\sin x = k$) also leans on the reciprocal card, and one is numeric ($k = 0.6$).
- Card 11 identity-simplification distractors are plausible slips rather than single named traps in a few places (for example $\cos\theta$ in the $\frac{\tan\theta}{\sec\theta}$ item).
- Card 9 variant "obtuse angle with $\csc\theta = 2$" mixes reciprocal and working-backward ideas; fair, but not purely a reciprocal item.
