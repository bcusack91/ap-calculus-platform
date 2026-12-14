# Cards: act-angles-triangles-polygons-act

Files: `prisma/card-seeds/cards-act-angles-triangles-polygons.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-angles-triangles-polygons-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-angles-triangles-polygons-act.p1.ts` (96 further questions).
Total check questions: 112 (16 calc x 7).

## Cards (lesson order)
Part 1: Lines, Angles & Triangle Basics
1. calc: Two lines cross. One angle measures $(4x + 6)^\circ$ and the angle beside it measures $(2x + 18)^\circ$. Do you set them equal or add them to 180?
2. calc: A line crosses two parallel lines. How many different angle sizes appear, and how do you use alternate interior angles $(5x - 8)^\circ$ and $(3x + 20)^\circ$?
3. calc: Lines $m$ and $n$ are parallel and point P lies between them. Segment AP makes 28° with $m$ and segment BP makes 41° with $n$, with P to the right of A and B. How do you find angle APB?
4. calc: In triangle ABC, angle A is 48° and angle B is 67°. Side AC is extended past C to D. What is angle BCD, and what is the shortcut?
5. calc: One angle of an isosceles triangle measures 50°. What could the other two angles be, and which angles of an isosceles triangle are equal?
6. calc: Two sides of a triangle are 5 and 12. What lengths can the third side have?

Part 2: Right Triangles
7. calc: A right triangle has hypotenuse 25 and one leg 7. Do you add or subtract the squares, and what is the other leg?
8. calc: Which whole-number right triangles should you know, and do 6, 8 and 11 make a right triangle?
9. calc: A 13-foot ladder leans on a wall with its base 5 feet out. The base is pulled out to 12 feet. How far does the top slide down?
10. calc: A right triangle's shorter leg is 5, and its hypotenuse is 1 more than its longer leg. How do you find the longer leg?
11. calc: What are the sides of a 45°-45°-90° triangle? Find the hypotenuse when a leg is 6, and the leg when the hypotenuse is 10.
12. calc: What are the sides of a 30°-60°-90° triangle, and which side do you find first? Find the other sides when the leg across from 60° is 12.

Part 3: Similar Triangles & Polygons
13. calc: A 5-foot post casts a 3-foot shadow, and at the same time a tree casts a 21-foot shadow. How tall is the tree, and what is the trap?
14. calc: In triangle ABC, D is on AB and E is on AC with DE parallel to BC. If $AD = 4$, $DB = 8$ and $DE = 5$, what is BC?
15. calc: What do the interior and the exterior angles of a polygon add to? How many sides does a regular polygon with 144° interior angles have?
16. calc: In parallelogram ABCD, angle A is $(3x + 10)^\circ$ and angle B is $(2x + 20)^\circ$. Equal or add to 180, and what is angle A?

## Validators (final lines)
- `validate.ts`: `act-angles-triangles-polygons-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (6 warns: two uneven option lengths where plain numbers sit beside radicals, four 0.47-0.50 word overlaps with different items).
- `validate-variants.ts`: `act-angles-triangles-polygons-act.p1: 96 further questions for 16 of 16 cards (calc 16, concept 0) | key positions 24/24/24/24` / `OK` (48 warns: uneven lengths on number-vs-radical options, and 0.45-0.57 word overlaps from shared geometry vocabulary such as "isosceles triangle", "right triangle ... hypotenuse", "regular polygon"; each was checked and asks a different thing).
- The context's existing-questions file holds 72 items: the 34-item exit pool, the 12 lesson practice and 6 entrance questions, and 20 items from the Foundations and 30+ lessons. Twenty-one items that first came out too close (Jaccard 0.6 or more) were rewritten in new settings.

## Unsure
- Section coverage with 16 cards: card 4 joins the triangle angle sum and the exterior angle (one subsection), and card 12 joins 30°-60°-90° and the equilateral altitude (its back mentions the altitude, and variants test it). "Both patterns in one triangle", congruent-triangle letter order and rectangle diagonals have no card of their own. They appear only in variants: crossing segments in card 13, rectangle diagonals in card 16.
- Every card is calc. Card 5 (isosceles) and card 16 (quadrilateral angle rules) could be called concept, but each fairly carried seven items with different numeric answers.
- Card 7, variant "both legs tripled, by what factor does the hypotenuse change" is a light item. Card 13, variant "mirror on the ground" says in the stem that the two triangles are similar, because the lesson does not teach reflection angles.
- Card 5, variant "equilateral triangle, angle BAD = 18°, find angle ADC" also uses the exterior-angle idea from card 4.
- Two kite-string items sit on different cards (card 11 at 45°, card 12 at 60°). They are mathematically different.
