# Cards: statistics-data (act-statistics-data-act)

16 cards in `prisma/card-seeds/cards-act-statistics-data.json`, applied locally (created 16).

## Card fronts (lesson order)
1. calc: A player scored 14, 6, 21, 9, 6 and 16 points in six games. How do you find the median, and what is the trap?
2. calc: The list 6, 6, 9, 14, 16, 21 has mean 12 and median 11.5. The 21 is corrected to 51. What happens to the mean and to the median?
3. calc: After 4 rounds a bowler's mean score is 150. What must the bowler score in round 5 for the mean of all 5 rounds to be 156?
4. calc: A store sold 30 shirts at 12 dollars each and 10 shirts at 20 dollars each. What was the mean price per shirt, and why is 16 wrong?
5. calc: A line graph shows the temperature at 8 a.m. (54°), 10 a.m. (60°), noon (71°) and 2 p.m. (75°). Between which two readings did the temperature rise the most?
6. calc: A circle graph shows the favorite sports of 200 students, and the tennis sector is 15%. How many students chose tennis, and what is the sector's central angle?
7. calc: A frequency table shows 0, 1, 2 and 3 absences for 5, 8, 4 and 3 students. How do you find the mean and the median?
8. calc: 6 customers rate a product 1 and $x$ customers rate it 3. The mean rating is 2.5. How do you find $x$?
9. calc: In a stem-and-leaf plot, what values does the row 2 | 0 3 3 7 stand for, and how do you find the median of the whole plot?
10. concept: A histogram of 20 ages has bars of height 3 (ages 10-19), 9 (20-29), 6 (30-39) and 2 (40-49). What can you find from it, and what can't you?
11. calc: A box plot of 60 wait times has minimum 20, $Q_1 = 32$, median 40, $Q_3 = 46$ and maximum 70. What is the IQR, and about how many times are between 32 and 40?
12. concept: Each list has mean 10: 9, 10, 10, 11 and 2, 4, 16, 18. Which has the larger standard deviation, and what decides it?
13. calc: What happens to the mean, the range and the standard deviation when the same number is added to every value? When every value is multiplied by 3?
14. concept: On a scatterplot, the points fall from left to right and lie close to a straight line. What association does it show?
15. calc: The line of best fit for plant height $y$, in cm, $x$ weeks after planting is $y = 3.5x + 6$. What does it predict at week 8, and where does a plant measuring 31 cm at week 8 lie?
16. calc: A line of best fit passes through $(2, 40)$ and $(6, 60)$. What does it predict at $x = 10$, and what is the trap?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-statistics-data-act.ts`), key positions 4/4/4/4.
- Variants: 84 (`src/data/flashcard-checks/variants/act-statistics-data-act.p1.ts`): 13 calc x 6 + 3 concept x 2, key positions 17/24/22/21.
- Total: 100.

## Validators (final lines)
- `validate.ts act-statistics-data-act`: `act-statistics-data-act: 16 checks for 16 cards | key positions 4/4/4/4` ... `OK` (2 warns at 0.50, different tasks).
- `validate-variants.ts act-statistics-data-act.p1`: `84 further questions for 16 of 16 cards (calc 13, concept 3) | key positions 17/24/22/21` ... `OK` (17 warns at 0.45-0.58; all are different tasks sharing topic vocabulary such as "data set", "mean", "standard deviation").

## Unsure
- Card 16 (two-point prediction): variants #4 and #6 are forward predictions, the same task as the exit item through (2, 30) and (10, 54). They differ in setting, direction (one falls) and distractors, but the form is close.
- Card 7 merges the frequency-table mean and median into one card (the lesson teaches them together); card 5 covers only line graphs, so the bar-graph "share of total / days above the mean" example has no card of its own.
- Card 11 first check and variants use "five-number summary" wording in places to keep clear of the many existing box-plot stems.
