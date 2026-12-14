# Tracks report: Numbers, Fractions & Percents (math 1, prefix nfp)

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 1` → ok, 20 practice questions, no ✗. `scripts/check-lesson-math.ts` on both twins: GARBLE 0, DANGLE 0.

## Files
- src/data/interactive-lessons/act-act-numbers-fractions-percents-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-numbers-fractions-percents-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-numbers-fractions-percents-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-numbers-fractions-percents-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-numbers-fractions-percents-thirty-plus-act-part3.ts

## Foundations (`act-numbers-fractions-percents-foundations-act`)

| Part | Title | Teaching chars |
|---|---|---|
| 1 | Number Rules and Adding Fractions | 2,391 |
| 2 | Fractions, Decimals and Percents | 2,217 |

Pool easy item types covered (11 easy items):
- Part 1: prime identification (101), order of operations (40 - 24 ÷ 4 × 3 + 2), absolute value expression (|4 - 11| - |-3|), adding fractions (3/4 + 1/6). Each has a worked example.
- Part 2: multiplying fractions (2/3 × 9/10), fraction to decimal (3/16), decimal to fraction (0.45), percent of a number (35% of 160), what percent (18 of 120), discount sale price (45 dollars, 20% off), sales tax total (150 dollars, 6%). Each has a worked example (percent of a number, discount and tax each get their own).

| Id | Difficulty | Correct option |
|---|---|---|
| nfpf1-q1 (prime) | easy | 79 (index 3) |
| nfpf1-q2 (order of operations) | easy | 14 (index 1) |
| nfpf1-q3 (absolute value) | easy | 9 (index 0) |
| nfpf1-q4 (adding fractions) | easy | 17/24 (index 3) |
| nfpf2-q1 (multiplying fractions) | easy | 1/4 (index 0) |
| nfpf2-q2 (fraction to decimal) | easy | 0.875 (index 1) |
| nfpf2-q3 (what percent) | easy | 35% (index 3) |
| nfpf2-q4 (discount) | easy | 49 (index 2) |

Practice covers 8 of the 11 easy types. Decimal to fraction, percent of a number and sales tax are taught with worked examples but have no practice question of their own (percent of a number is step 1 of nfpf2-q4).

## 30+ (`act-numbers-fractions-percents-thirty-plus-act`)

| Part | Title | Section 1 | Section 2 |
|---|---|---|---|
| 1 | Factors, Multiples and Primes | nfpt1-lcm 1,461 | nfpt1-primes 1,437 |
| 2 | Fraction Chains and Repeating Decimals | nfpt2-chains 1,705 | nfpt2-repeat 1,592 |
| 3 | Percent Chains and Shifting Bases | nfpt3-multipliers 1,423 | nfpt3-bases 1,417 |

Total teaching text: 9,035 characters.

Pool hard item types covered (12 hard items), each with a worked hard example:
- Part 1: LCM must-divide (4 and 6 → 12), counting common multiples (multiples of 4 and 6 below 100), sum of two primes (45 → 2 × 43), GCF tiling count (84 by 126 floor).
- Part 2: fraction of the remainder (paycheck), change in fullness (tank 1/3 → 3/4), nth digit of a repeating decimal (3/7, 50th digit), "40% of a = 25% of b" (taught here as fraction-equals-fraction plus its percent version).
- Part 3: successive percents (up 40% then down 40%), reverse percent (original price from sale price), base switch (x 60% more than y; y is what percent less), weighted percents of different-size groups.

| Id | Difficulty | Correct option | Pool type |
|---|---|---|---|
| nfpt1-q1 | hard | 9 (index 2) | counting common multiples in a range (LCM 24, 48 to 250 inclusive) |
| nfpt1-q2 | hard | 42 (index 1) | LCM must-divide (14 and 21) |
| nfpt1-q3 | hard | 30 (index 2) | GCF packing count (3-D crate) |
| nfpt1-q4 | hard | $pq$ is even (index 0) | primes with an odd sum (parity) |
| nfpt2-q1 | hard | 825 (index 3) | fraction of the remainder, worked backward with a fixed amount in the middle |
| nfpt2-q2 | hard | 6 (index 1) | change in fullness, then the amount needed to fill |
| nfpt2-q3 | hard | 8 (index 0) | nth digit of 1/14 (a digit before the repeating block) |
| nfpt2-q4 | hard | 5/6 (index 1) | fraction of m = fraction of n (fraction form of the 40%a = 25%b item) |
| nfpt3-q1 | hard | 11 1/9% (index 2) | successive percents, then the rise needed to return |
| nfpt3-q2 | hard | 600.00 (index 1) | reverse of a discount-then-tax chain |
| nfpt3-q3 | hard | 42.9% (index 2) | base switch (30% fewer → what percent greater) |
| nfpt3-q4 | hard | 16% (index 2) | weighted groups, solving for the missing group's rate |

Correct-position spread across all 20: index 0 ×4, index 1 ×6, index 2 ×6, index 3 ×4.
