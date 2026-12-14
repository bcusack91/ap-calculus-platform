# Cards: quadratics-polynomials (act-quadratics-polynomials-act)

Seed: `prisma/card-seeds/cards-act-quadratics-polynomials.json` (16 cards, loaded locally: created 16).
Checks: `src/data/flashcard-checks/topics/act-quadratics-polynomials-act.ts` (16) and
`src/data/flashcard-checks/variants/act-quadratics-polynomials-act.p1.ts` (96). 112 check questions in all.

## Card fronts (lesson order)
Part 1, operations
1. calc: Simplify $(5x^2 - 2x + 3) - (2x^2 - 6x + 4)$. What is the trap?
2. calc: Multiply $(3x - 2)(x + 5)$. How do you multiply a binomial by a longer polynomial such as $(x + 2)(x^2 - 3x + 4)$?
3. calc: Expand $(2x - 3)^2$. What is the trap, and how can you check an 'equivalent expression' choice fast?

Part 1, factoring
4. calc: Factor $2x^3 - 18x$ completely. In what order do you look for factors?
5. calc: Factor $x^2 - 3x - 28$. How do the signs of $b$ and $c$ tell you the signs of the two numbers?
6. calc: How do you factor $2x^2 + 7x + 3$, where the first coefficient is not 1?

Part 2, solving
7. calc: Solve $x^2 + 2x = 35$ by factoring. What two traps does the method guard against?
8. calc: Solve $(x - 2)^2 = 49$. What does the square root method need that students forget?

Part 2, formula, discriminant, sum and product
9. calc: Use the quadratic formula on $x^2 - 6x + 2 = 0$. What are the two traps?
10. calc: What does the discriminant $b^2 - 4ac$ tell you, and for what $k$ does $x^2 - 10x + k = 0$ have exactly one real solution?
11. calc: Without solving, what are the sum and the product of the solutions of $2x^2 - 9x + 4 = 0$?

Part 3, vertex, symmetry, models
12. calc: What is the vertex of $y = 2x^2 - 12x + 7$, and how do you read the vertex of $y = (x + 4)^2 - 9$?
13. calc: Where is the axis of symmetry of $y = (x - 1)(x - 7)$? If a parabola with axis $x = 4$ passes through $(1, 6)$, what other point must it pass through?
14. calc: A ball's height in feet is $h = -16t^2 + 64t + 5$ after $t$ seconds. How do you find its starting height, its maximum height, and when it lands?

Part 3, zeros and factors
15. calc: What are the zeros of $y = x(x - 4)(2x + 3)$, and which quadratic has zeros $-2$ and $5$?
16. calc: If $(x - 3)$ is a factor of $x^2 + kx - 12$, what is $k$? What is the remainder when $x^3 - 2x + 5$ is divided by $(x - 2)$?

All 16 cards are math procedure or formula cards, so all are calc (1 + 6 questions each).

## Validators (final lines)
- `validate.ts act-quadratics-polynomials-act`: 16 checks for 16 cards | key positions 4/4/4/4, OK
- `validate-variants.ts act-quadratics-polynomials-act.p1`: 96 further questions for 16 of 16 cards (calc 16, concept 0) | key positions 24/24/23/25, OK

9 similarity warnings remain (0.45 to 0.55). Each is a different question that shares only common words such as "factor", "zeros" or "real solutions" with an existing item. Those words come from the topic and cannot be avoided.

## Notes and items to watch
- Some cards combine two closely linked ideas to stay within 16: card 12 (standard-form vertex plus vertex form), card 15 (reading zeros plus building a polynomial from zeros) and card 16 (factor theorem plus remainder theorem). Their variants mix the two halves.
- The lesson's rectangle word problem ("reread what is asked") and its backsolve tip have no card of their own. Card 14's back covers the trap of answering the wrong quantity.
- Two harder variants could be cut if they seem beyond ACT level: card 16 #5 (two factors give a 2-by-2 system for $a$ and $b$) and card 11 #5 ($r + s + rs$ from the sum and product).
- Card 10 #4 (a ball that never reaches 20 feet) depends on the student setting $h = 20$. The stem gives that equation so the discriminant is the only step left.
