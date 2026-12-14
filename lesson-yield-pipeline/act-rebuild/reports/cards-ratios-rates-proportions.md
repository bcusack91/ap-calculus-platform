# Cards: act-ratios-rates-proportions-act

Files: `prisma/card-seeds/cards-act-ratios-rates-proportions.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-ratios-rates-proportions-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-ratios-rates-proportions-act.p1.ts` (96 further questions).
Total check questions: 112 (16 calc x 7).

## Cards (lesson order)
1. calc: A 72-ounce drink is juice and seltzer in the ratio $2 : 7$. How many ounces are seltzer, and what fraction of the drink is juice?
2. calc: If $a : b = 2 : 3$ and $b : c = 4 : 5$, how do you find $a : b : c$?
3. calc: Members to guests is $3 : 4$. After 10 more members arrive, the ratio is $5 : 4$. How do you set up the equation?
4. calc: A recipe uses 5 cups of flour for 12 muffins. How do you find the flour for 30 muffins, and what is the trap?
5. calc: On a map, $\frac{3}{4}$ inch represents 60 miles. Two towns are 2.5 inches apart on the map. How far apart are they?
6. calc: On a floor plan, 1 inch represents 4 feet. How many square feet does 1 square inch on the plan represent?
7. calc: A pump moves 45 gallons in 6 minutes. How do you find how much it moves in 20 minutes, and which way do you divide?
8. calc: A car travels at 45 miles per hour for 80 minutes. How far does it go, and what must you do first?
9. calc: Lee drives 120 miles at 60 miles per hour and returns the same 120 miles at 40 miles per hour. What is Lee's average speed?
10. calc: When two movers travel toward each other, and when one chases the other, do you add or subtract their speeds?
11. calc: A snail crawls 18 inches per minute. How do you convert this speed to feet per hour?
12. calc: How many square feet are in a square yard, and how many cubic feet are in a cubic yard? What is the trap?
13. calc: Pipe A fills a tank in 12 hours and pipe B fills it in 4 hours. How long do they take together?
14. calc: 4 machines make 300 parts in 5 hours. How many parts do 6 machines make in 8 hours?
15. calc: What stays constant when $y$ varies directly with $x$, and when $y$ varies inversely with $x$?
16. calc: $y$ varies directly with the square of $x$. What happens to $y$ when $x$ is tripled, and what if $y$ varies inversely with the square of $x$?

## Validators (final lines)
- `validate.ts`: `act-ratios-rates-proportions-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (3 warns, all genuinely different questions).
- `validate-variants.ts`: `act-ratios-rates-proportions-act.p1: 96 further questions for 16 of 16 cards (calc 16, concept 0) | key positions 24/24/24/24` / `OK` (15 warns: shared stem words such as "varies directly with", "miles per hour", "identical machines" with different asks).
- Context included the lesson practice, entrance quiz, and the foundations and thirty-plus track lessons (78 existing questions). Three first drafts that copied the form of track questions (an inlet-and-drain tank, a group that leaves to change a ratio, a 2 cm = 5 km scale) were replaced.
- KaTeX check over all 672 question, option and explanation strings: 0 errors. No em dashes or exclamation marks.

## Unsure
- All 16 cards are calc: every section of this lesson is numerical. No card fits concept without forcing it.
- Card 1 holds two linked ideas (the multiplier, and part-to-whole vs part-to-part). Card 13's back also gives "subtract the rates" for finding one worker, and its questions use both.
- Card 3: the "only one group changes" questions share their structure with the lesson and exit items. The checks vary the direction and the end state (equal counts, both groups change, a transfer, a forward new ratio) and the context.
- Card 9, variant 6 counts a 30-minute stop in total time. This follows the lesson's rule (total distance over total time), but the lesson never shows a stop.
- Card 9, variant 6 has two close distractors (51.4 and 51.7), each from a different named mistake.
- Card 7, variants 1 and 6 are letter-expression rates (the card's back covers this).
