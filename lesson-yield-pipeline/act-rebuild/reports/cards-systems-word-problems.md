# Cards: act-systems-word-problems-act

Files: `prisma/card-seeds/cards-act-systems-word-problems.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-systems-word-problems-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-systems-word-problems-act.p1.ts` (88 further questions).
Total check questions: 104 (14 calc x 7 + 2 concept x 3).

## Cards (lesson order)
1. calc: Translate "7 less than 4 times a number" and "3 times the sum of a number and 5". What two traps do these phrases set?
2. calc: A van rents for a flat 30 dollars plus 12 dollars per day. Which expression gives the cost for $d$ days, and what is the usual wrong one?
3. calc: Ana is 4 times as old as her son. In 6 years she will be 3 times as old as he is then. What equation do you write, and what is the trap?
4. calc: How do you write three consecutive integers, and three consecutive odd (or even) integers?
5. calc: A 20% cocoa mix and a 60% cocoa mix make 10 pounds of a 30% blend. What equation finds $x$, the pounds of the 20% mix?
6. calc: If $y = 3x - 2$ and $2x + y = 13$, which method is fastest, and what are its two traps?
7. calc: Solve $3x + 4y = 10$ and $2x - y = 14$ by elimination. What must you do before adding, and when do you subtract instead?
8. calc: The choices are ordered pairs, or a system's solution $(x, y)$ is given. What must that pair do, and what is the planted wrong answer?
9. calc: If $3x + 2y = 19$ and $2x + 3y = 16$, how do you find $x + y$ without solving for $x$ or $y$?
10. calc: How do you decide whether a system such as $2x - 3y = 5$ and $6x - 9y = 20$ has one, no, or infinitely many solutions?
11. concept: While solving a system, every variable cancels and you are left with $0 = 0$, or with $0 = 5$. What does each result mean?
12. calc: A food truck sold 90 tacos and burritos; tacos cost 3 dollars, burritos 7 dollars, and sales were 390 dollars. What two equations find the burritos, and what shortcut works?
13. concept: A question asks which system models a count-and-value situation. What do the correct equations look like, and what are the usual wrong patterns?
14. calc: The sum of two numbers is 40 and their difference is 14. What is the fastest route to the larger number, and how do you write "the larger is 4 less than 3 times the smaller"?
15. calc: Company A charges 50 dollars plus 15 dollars per hour, and Company B charges 20 dollars plus 21 dollars per hour. When do they cost the same, and what is the trap?
16. calc: Three notebooks and 2 pens cost 13.50 dollars, and 1 notebook and 4 pens cost 9.50 dollars. How do you find the cost of one notebook, and when does adding the equations finish faster?

## Validators (final lines)
- `validate.ts`: `act-systems-word-problems-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (1 warn: 0.50 word overlap of a consecutive-odd-integers stem with a 30+ lesson item; different relation and numbers).
- `validate-variants.ts`: `act-systems-word-problems-act.p1: 88 further questions for 16 of 16 cards (calc 14, concept 2) | key positions 25/19/20/24` / `OK` (4 warns left, each 0.45-0.50 word overlap with a genuinely different item).
- Context includes the exit pool (38) plus lesson practice and entrance questions of the regular, Foundations and 30+ lessons (76 in all).

## Unsure
- Cards 2, 13 and 14 each carry a main rule plus a short second point (first-unit fee; one unit for coins and negative values; comparison sentences ready for substitution). Kept within 16 cards; could be split if more cards were allowed.
- Age, consecutive-integer, mixture and break-even items share a fixed shape with the exit pool by nature. I varied the relation asked (sum + ratio, years-until, ratio in the past, find a fee, falling candles) and avoided ones that only swapped numbers. The word-only gate cannot confirm this, so it was a judgement call.
- Card 15 first check asks which studio is cheaper past the break-even point rather than for the break-even hour, because the exit pool and lessons already hold five break-even-hour items.
- A few distractors are weaker, not drawn from a classic error: card 5 variant 5 (30%), card 15 variant 4 (60).
