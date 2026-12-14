# Cards: act-numbers-fractions-percents-act

Files: `prisma/card-seeds/cards-act-numbers-fractions-percents.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-numbers-fractions-percents-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-numbers-fractions-percents-act.p1.ts` (92 further questions).
Total check questions: 108 (15 calc x 7 + 1 concept x 3).

## Cards (lesson order)
Part 1, integers and number properties
1. calc: How do you test whether a number such as 91 is prime, and what is the only even prime?
2. calc: With $24 = 2^3 \times 3$ and $60 = 2^2 \times 3 \times 5$, what are the GCF and the LCM, and which one does an equal-groups problem want?
3. calc: How many positive integers less than 100 are multiples of both 6 and 8?
4. concept: If $n$ is odd, which of $n^2$, $3n$, $n + 4$ and $7n + 1$ must be even?
5. calc: What is $30 - 18 \div 3 \times 2 + 4$, and what is the order-of-operations trap?
6. calc: What does $|a - b|$ mean on a number line, and which numbers are 5 units from $-2$?

Part 2, fractions and decimals
7. calc: How do you add $\frac{5}{6} + \frac{3}{8}$, and how do you subtract mixed numbers such as $3\frac{1}{4} - 1\frac{2}{3}$?
8. calc: A ribbon $5\frac{1}{4}$ yards long is cut into pieces $\frac{3}{8}$ yard long. Which operation finds the number of pieces, and how is it done?
9. calc: Dev reads $\frac{2}{5}$ of a book, then $\frac{1}{3}$ of the remaining pages, and 80 pages are left. How long is the book?
10. calc: Order $\frac{4}{7}$, $0.56$, $\frac{5}{9}$ and $0.6$ from least to greatest. What is the reliable method?
11. calc: $\frac{1}{7} = 0.142857142857...$, with the block 142857 repeating. What is the 20th digit after the decimal point?

Part 3, percents
12. calc: Translate "42 is 30% of what number?" into an equation. What is the number, and what is the trap?
13. calc: An 80-dollar coat is 25% off, and a 6% tax is charged on the sale price. What is the total, and how do percent changes made one after another combine?
14. calc: A club has 200 members, and 70% are students. 20% of the students and 50% of the other members ran a race. What percent of all members ran?
15. calc: A price rises from 60 dollars to 75 dollars, then falls back to 60 dollars. What are the two percent changes, and why do they differ?
16. calc: After a 15% discount, a bike costs 340 dollars. What was the original price, and what is the trap?

## Validators (final lines, context includes the lesson practice and entrance questions)
- `validate.ts`: `act-numbers-fractions-percents-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (3 warns at 0.50-0.56: the "between" ordering item and the repeating-decimal digit-sum item share stem words with exit/lesson items but ask different things).
- `validate-variants.ts`: `act-numbers-fractions-percents-act.p1: 92 further questions for 16 of 16 cards (calc 15, concept 1) | key positions 23/23/23/23` / `OK` (about 10 similarity warns at 0.45-0.57 from shared short stem words; each question was checked by hand and asks something different).
- All 108 questions: every `$...$` span renders in KaTeX (903 spans, 0 errors).

## Unsure
- Lesson points with no card of their own (16-card cap): "halfway between two numbers = average" and the letters example (20% of $a$ = 50% of $b$). The letters example is in card 12's back; halfway is not carded.
- Card 13 combines the tax/discount multiplier and successive percents. Both use the same chained-multiplier move, but a 17th card could split them.
- Card 6, variant 2 (which choice is exactly 10 units from 6) is close in idea to the exit item "two points 7 units from $-3$, sum of coordinates", but it asks something different.
- Card 2, variant 6 (teams from two classes) and card 11, variant 4 (count the 8s in the first 100 digits of $\frac{1}{7}$) are less standard ACT framings. Their keys are solid.
- Card 13, variant 2 distractor 22.5% ("averages the two discounts") and card 7, variant 3 distractor $3\frac{5}{8}$ (subtracts the smaller fraction from the larger instead of borrowing) are weaker error models than the rest.
