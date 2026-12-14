# Cards: act-science-math-units-act (ACT Science, Science Math & Units)

Files:
- `prisma/card-seeds/cards-act-science-math-units.json` (16 cards; loaded locally: created 16)
- `src/data/flashcard-checks/topics/act-science-math-units-act.ts` (16 first checks)
- `src/data/flashcard-checks/variants/act-science-math-units-act.p1.ts` (88 further checks)

## Card fronts (lesson order)

Part 1: Units, prefixes and scientific notation
1. [calc] A table column reads 'Length (cm)' and the question asks about a wire 'longer than 2 m'. What do you do before you compare, and which way does the number move?
2. [concept] A table lists 3 × 10⁻⁴ m, 8 × 10⁻⁶ m and 1 × 10⁻⁷ m. Which value is largest, and what do you compare first?
3. [calc] An egg cell is 1 × 10⁻⁴ m wide and a bacterium is 2 × 10⁻⁶ m wide. How do you find how many times as wide the egg cell is?
4. [calc] A stem asks what 412 ÷ 7.9 is 'closest to', and the answer choices are far apart. What is the fastest move, and what rounding mistake do you avoid?

Part 2: Ratios, percents and averages
5. [calc] A unit reads 'g/mL', and a question asks for the ratio of 12 to 6. What does 'per' tell you to do, and does the order of a ratio matter?
6. [calc] Four solutions list salt (g) and water (mL), each with a different amount of water. What is the fast way to find the greatest concentration, and what is the trap?
7. [calc] A solution has 3 g of salt per 100 mL of water. How much salt is needed for 500 mL of water, and why is adding the wrong method?
8. [calc] 20 g of salt is stirred into 80 g of water. What percent of the mixture is salt, and what counts as the whole?
9. [calc] The number of seeds that sprouted rose from 30 to 42. What is the percent change, and which value goes on the bottom?
10. [calc] Three trials total 108 seeds sprouted, and a fourth trial brings the average to 38. How do you find the number in the fourth trial?
11. [concept] In Group A, 30 of 40 seeds sprouted; in Group B, 42 of 60 sprouted. Which group had the higher sprouting rate, and what is the trap?

Part 3: Rates, slope and formulas
12. [calc] A distance (m) against time (s) graph is a straight line from (6, 20) to (10, 50). How do you find the speed, and what is its unit?
13. [calc] A cyclist rides at 5 m/s for 4 s, stops for 2 s, then rides at 7.5 m/s for 4 s. What is the average speed for the whole trip, and why is the mean of the three rates wrong?
14. [calc] A passage gives KE = ½mv², with m in kg and v in m/s. What is the energy of a 4 kg cart at 3 m/s, and what are the three common slips?
15. [calc] A passage gives V = IR. A 12 V battery drives a current of 0.5 A. How do you find the resistance R?
16. [calc] In KE = ½mv², the mass doubles in one trial and the speed doubles in another. By what factor does the energy change each time?

## Check questions

104 in all: 16 first checks + 88 variants (14 calc cards × 6, 2 concept cards × 2). Every item carries its own small markdown table or a fully described graph, and all arithmetic is meant to be done by hand.

## Validators (final lines)

- `validate.ts`: `act-science-math-units-act: 16 checks for 16 cards | key positions 4/4/4/4` then `OK` (1 warn: the first check for card 12 shares the "A graph shows ... (y-axis) against ... (x-axis)" stem frame with a lesson item and an exit item; it is a falling line with a different setting, so it was kept).
- `validate-variants.ts`: `act-science-math-units-act.p1: 88 further questions for 16 of 16 cards (calc 14, concept 2) | key positions 22/22/22/22` then `OK` (9 warns: stem-frame similarity on graph and formula items whose asks differ, and uneven option lengths on two numeric items).

## Unsure

- Card 16 (factor change) is marked calc, not concept. It is a numerical relationship and carries 6 distinct-factor variants, but it could be argued to be a "what happens if" concept card.
- Card 4 variant on the Sun's distance uses powers of ten in the options (1.5 × 10⁹ / 10¹⁰ / 10¹¹ m). That is fair for the estimating card but a little heavier than typical ACT Science arithmetic.
- The first check for card 14 (spring energy) and some of its variants bring in formulas the lesson does not use (spring energy, mgh, mv²/r, ρgh). Each is fully defined in the stem, as ACT passages do.
