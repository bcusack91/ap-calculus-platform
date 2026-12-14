# Tracks report: math 17, Counting & Probability (`cpr`)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 17` → ok, 20 practice questions, no ✗.
Also `npx tsx scripts/check-lesson-math.ts` on both twins: GARBLE 0, DANGLE 0.

## Files
- src/data/interactive-lessons/act-act-counting-probability-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-counting-probability-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-counting-probability-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-counting-probability-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-counting-probability-thirty-plus-act-part3.ts

## Foundations (`act-counting-probability-foundations-act`)

### Part 1 of 2 — Probability Is a Fraction (teaching text `cprf1-fraction`, 2,316 chars)
Worked examples: die less than 3; pens not blue; senior goalie from a smaller group; expected greens in 60 spins; area of a patch on a board.
Pool easy types covered: single-event probability (die greater than 4; club junior), complement "not" (socks not gray), conditional from words (large dogs that are puppies), two-way table with no condition (grand total; taught as "use the grand total when no group is named"), expected count (warranty buyers; spinner 200 spins), geometric probability by area (rectangle on board).

| id | difficulty | correct option |
|---|---|---|
| cprf1-q1 | easy | 3/4 (index 2) |
| cprf1-q2 | easy | 3/8 (index 1) |
| cprf1-q3 | easy | 10 (index 2) |
| cprf1-q4 | easy | 1/12 (index 0) |

### Part 2 of 2 — Counting Choices and "And" (teaching text `cprf2-counting`, 2,278 chars)
Worked examples: sandwiches 3 × 5 × 2; five lights 2^5; five books 5!; handshakes for 6 people; heads and a 6.
Pool easy types covered: counting principle (breakfast combos), yes-or-no 2^n (7 switches), n! arrangements (trophies), does order matter (volunteer shifts), pairs C(n, 2) (league games), independent "and" (spinner and coin).

| id | difficulty | correct option |
|---|---|---|
| cprf2-q1 | easy | 36 (index 3) |
| cprf2-q2 | easy | 720 (index 3) |
| cprf2-q3 | easy | 28 (index 1) |
| cprf2-q4 | easy | 1/8 (index 0) |

Foundations correct positions: 0 ×2, 1 ×2, 2 ×2, 3 ×2.

## 30+ (`act-counting-probability-thirty-plus-act`)
Teaching text total 9,095 chars.

### Part 1 of 3 — Counting Under Restrictions
- `cprt1-slots` (1,602): restricted slot first, case split on a 0 last digit (even 3-digit numbers with different digits, 328); "at least one repeat" by complement (PINs, 4,960).
- `cprt1-hidden` (1,373): forced order = combination (alphabetical codes, 56; the zero twist for increasing vs decreasing digits); "at least one" across groups by complement (teams with a doctor, 100) and the pick-one-first double count; "at least one of each".
Pool hard types covered: at least one repeated letter (complement), odd 4-digit numbers with different digits (restricted slots), committees with at least one parent (complement), increasing-order lock codes (combination).

| id | difficulty | correct option |
|---|---|---|
| cprt1-q1 | hard | 136 (index 3) |
| cprt1-q2 | hard | 505 (index 2) |
| cprt1-q3 | hard | 210 (index 1) |
| cprt1-q4 | hard | 310 (index 0) |

### Part 2 of 3 — Overlaps, Cases, and Complements
- `cprt2-overlap` (1,440): or-rule with multiples, overlap at the LCM (1 to 100, multiples of 4 or 6, 33/100); Venn backward from "neither" to "exactly one" (16/25).
- `cprt2-cases` (1,508): exactly one of two independent events (0.62); at least one by complement (0.657); several chosen at once with combinations (exactly 2 girls, 5/14) and the one-order-chain trap; same/different color by cases.
Pool hard types covered: multiple of 4 or 10 (inclusion-exclusion), at least one correct guess (complement), exactly 2 of 3 chocolate (combinations), same color without replacement (cases), Venn exactly one pet (backward Venn), rain on exactly one day (cases).

| id | difficulty | correct option |
|---|---|---|
| cprt2-q1 | hard | 2/9 (index 1) |
| cprt2-q2 | hard | 17/24 (index 2) |
| cprt2-q3 | hard | 7/22 (index 2) |
| cprt2-q4 | hard | 8/15 (index 0) |

### Part 3 of 3 — Reversed Conditions, Expected Value Backward, Geometric Twists
- `cprt3-reverse` (1,650): reversed condition from percents via a 1,000-unit table (scanner, 9/28); expected value solved for a missing payout after finding the missing probability (x = 7.5); net gain with cost.
- `cprt3-geometry` (1,522): rings (radii 2, 4, 5, middle ring 12/25); inscribed shapes via shared length, diagonal = diameter (8-by-6 rectangle in a circle, about 0.61); segment clipped at an endpoint.
Pool hard types covered: gym pool users under 25 (reversed condition), dartboard middle ring (ring), outside a circle inscribed in a square (shapes inside shapes), prize wheel unknown payout (expected value backward).

| id | difficulty | correct option |
|---|---|---|
| cprt3-q1 | hard | 15/19 (index 0) |
| cprt3-q2 | hard | 17.5 (index 2) |
| cprt3-q3 | hard | 5/9 (index 3) |
| cprt3-q4 | hard | 0.36 (index 1) |

30+ correct positions: 0 ×3, 1 ×3, 2 ×4, 3 ×2.

## Notes
- Easy types taught but not given their own Foundations practice question (8 questions for 12 types): 2^n yes-or-no choices, order-matters identification, die single events (covered by the "not" spinner item), two-way table with no condition. Each has a worked example or rule in the teaching text.
- `cprt3-q4` (square inside a circle) is the reverse setup of the pool item (circle inside a square); its distractor 0.21 is the pool item's answer, named as the reverse-setup mistake.
