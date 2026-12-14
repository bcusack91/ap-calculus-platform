# Cards: act-exponents-roots-act

Files: `prisma/card-seeds/cards-act-exponents-roots.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-exponents-roots-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-exponents-roots-act.p1.ts` (96 further questions).
Total check questions: 112 (16 calc x 7).

## Cards (lesson order)
Part 1: Exponent Rules
1. calc: For powers of the same base, when do you add, subtract, or multiply the exponents? Simplify $x^3 \cdot x^5$, $\frac{x^9}{x^4}$ and $(x^3)^4$.
2. calc: Simplify $(2x^3)^4$. What happens to the coefficient, and which two wrong answers should you avoid?
3. calc: How do you simplify $\frac{9^5}{3^4}$, and how do you find $k$ if $(x^k)^3 \cdot x^2 = x^{20}$ for all $x$?
4. calc: What is $2^5 + 2^5$ as a single power of 2? Can $x^3 + x^5$ or $x^3 + x^3$ be combined?
5. calc: What is $4^{-2}$, and how do you rewrite $\frac{x^{-3}}{y^{-2}}$ and $5x^{-2}$ with positive exponents?
6. calc: What are $(-3)^2$ and $-3^2$, and when is a power of a negative base negative?

Part 2: Roots and Fractional Exponents
7. calc: Simplify $\sqrt{72}$, and $\sqrt{18x^6y^3}$ for positive $x$ and $y$. What do you pull out of the radical?
8. calc: Simplify $\sqrt{48} + \sqrt{27} - \sqrt{3}$ and $(2\sqrt{6})(5\sqrt{3})$. When can radicals be added, and how are they multiplied?
9. calc: A square has sides of length $\sqrt{12} + \sqrt{3}$ inches. What is its area, and which two steps avoid the traps?
10. calc: What does $x^{m/n}$ mean? Evaluate $27^{2/3}$ and $16^{-3/4}$.
11. calc: For positive $x$, $\sqrt[4]{x^3} \cdot \sqrt{x} = x^k$. How do you find $k$, and how do you solve $x^{2/3} = 9$?
12. calc: Between which two integers is $\sqrt{70}$, and how do you compare $3\sqrt{5}$ with $4\sqrt{3}$ without a calculator?

Part 3: Scientific Notation
13. calc: Write 149,600,000 and 0.00052 in scientific notation. What do you count, and what is the trap?
14. calc: Which is greater, $2 \times 10^7$ or $9 \times 10^6$? How do you compare numbers in scientific notation?
15. calc: Compute $(3 \times 10^4)(5 \times 10^7)$ and $\frac{8.4 \times 10^9}{2 \times 10^3}$ in scientific notation. What final step is easy to forget?
16. calc: Compute $4.2 \times 10^6 + 3 \times 10^5$. What must be true before you add the front numbers?

## Validators (final lines)
- `validate.ts`: `act-exponents-roots-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (3 warns: two uneven option lengths on short numeric/fraction options, one 0.45 word overlap with a different cube question).
- `validate-variants.ts`: `act-exponents-roots-act.p1: 96 further questions for 16 of 16 cards (calc 16, concept 0) | key positions 24/24/24/24` / `OK` (warns left: uneven lengths where integer options sit beside fractions, and 0.45-0.56 word overlaps of generic stems such as "which expression is equivalent" or "cube ... edge" with mathematically different items).
- The context's existing-questions file holds 78 items: the 40-item exit pool, the 12 lesson practice and 6 entrance questions, plus 20 items from the `act-exponents-roots-foundations-act` and `act-exponents-roots-thirty-plus-act` lessons. The checks were kept clear of all of them.

## Unsure
- Every card is calc (16 x 7 = 112 questions). Card 14 (comparing numbers in scientific notation) could be called concept; it was kept calc because each item needs the numbers converted and ranked, and seven distinct-answer items were fair.
- Cards 3, 5, 8, 10 and 11 hold two related moves each (for example, matching bases AND solving for a missing exponent; adding AND multiplying radicals), to cover the lesson in 16 cards.
- Card 4, variant "$3^{10} - 3^{9}$" uses the matching-powers idea that the lesson teaches in Part 3 ($10^9 - 10^7$), applied to base 3. Fair, but a slight stretch of the card.
- Card 13 has three counting items (zeros after 946 in a light-year, digits in $7.2 \times 10^8$, zeros before 55 in $5.5 \times 10^{-7}$). Different directions, but similar in kind.
- Card 15, the calculator variant writes the keystrokes in plain text (9.6E8 ÷ 3E2) inside the stem.
