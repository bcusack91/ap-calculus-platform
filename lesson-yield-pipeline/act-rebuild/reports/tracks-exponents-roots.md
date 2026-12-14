# Tracks report: exponents-roots (Exponents, Roots & Scientific Notation), section math, n = 3

Regular slug `act-exponents-roots-act`; twins `act-exponents-roots-foundations-act` and `act-exponents-roots-thirty-plus-act`. Id prefix `exr`.

Files:
- src/data/interactive-lessons/act-act-exponents-roots-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-exponents-roots-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-exponents-roots-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-exponents-roots-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-exponents-roots-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 3` → `ok math 3 exponents-roots: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts act-act-exponents-roots` → 8 files, GARBLE 0, DANGLE 0. No em dashes outside the Part lines, no exclamation marks.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Exponent Rules and Powers of Ten | exrf1-intro | 2,506 |
| 2 | Square Roots, Cube Roots and Estimating | exrf2-intro | 2,252 |

The split puts scientific notation in Part 1 with the exponent rules (its multiply/divide items are the product and quotient rules applied to powers of ten), and all root items in Part 2, so the two parts carry 9 and 5 easy types.

Pool EASY items (14) by part:
- Part 1: numeric product/quotient $\frac{2^4 \cdot 2^5}{2^3}$; monomial product $4x^3 \cdot 5x^6$; monomial quotient $\frac{15x^8}{3x^2}$; power of a product $(3x^2)^3$; negative exponent $2^{-3}$; standard to scientific notation (93,000,000); negative-exponent scientific notation to decimal ($6.1 \times 10^{-3}$); multiplying $(2 \times 10^4)(3 \times 10^5)$; dividing $\frac{9 \times 10^8}{3 \times 10^2}$. Worked examples: $3x^4 \cdot 5x^2$ (plus a quotient line) and $(4 \times 10^2)(2 \times 10^6)$.
- Part 2: cube root $\sqrt[3]{125}$; simplifying $\sqrt{48}$; multiplying $\sqrt{3} \cdot \sqrt{12}$; meaning of $x^{1/3}$; estimating $\sqrt{95}$ between integers. Worked examples: $\sqrt{98}$ and $\sqrt{40}$ between 6 and 7.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| exrf1-q1 | $3x^{6}$ | monomial quotient |
| exrf1-q2 | $8x^{15}$ | power of a product |
| exrf1-q3 | $\frac{1}{25}$ | negative exponent |
| exrf1-q4 | $4.8 \times 10^{6}$ | standard to scientific notation |
| exrf2-q1 | $6$ | cube root (cube box, volume 216) |
| exrf2-q2 | $5\sqrt{2}$ | simplify $\sqrt{50}$ |
| exrf2-q3 | 7 and 8 | estimate $\sqrt{55}$ |
| exrf2-q4 | $\sqrt[4]{x}$ | meaning of $x^{1/4}$ |

Correct positions: 0, 3, 0, 2, 3, 1, 2, 0.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Hidden Exponents and Mismatched Bases | exrt1-hidden 1,483; exrt1-sums 1,463 |
| 2 | Fractional Exponents in Reverse | exrt2-reverse 1,576; exrt2-indices 1,415 |
| 3 | Scientific Notation With Letters and Leftovers | exrt3-letters 1,655; exrt3-gaps 1,503 |

Total teaching text: 9,095 characters.

Pool HARD items (11) by part:
- Part 1: missing exponent $\frac{(x^a)^4}{x^6} = x^{14}$; equal-power sum $3^n + 3^n + 3^n = 3^{12}$; base matching $\frac{4^{10}}{2^{14}}$; nested negative exponents with outside power $(\ldots)^{-2}$. Worked examples: $\frac{x^{5k}}{(x^3)^2 x^{-2}} = x^{16}$; $\frac{8^5}{4^3} = 2^n$; $4^x$ four times $= 16^5$ (plus factoring $2^{n+3} - 2^n$); $\left(\frac{m^2n^{-5}}{m^{-3}n^{-1}}\right)^{-2}$.
- Part 2: undoing a fractional exponent $x^{3/2} = 64$; radicals to exponent $k$ in $\frac{\sqrt[3]{a^2}}{\sqrt{a}}$; counting integers under two root conditions. Worked examples: $(3x)^{2/3} = 36$; $x^{-3/2} = \frac{1}{125}$; $\frac{y^2\sqrt[3]{y}}{\sqrt{y^3}}$; $5 < \sqrt{n} < 10$ with $3 < \sqrt[3]{n} < 4$.
- Part 3: letter exponents with renormalizing $(6 \times 10^m)(5 \times 10^n) = 3 \times 10^k$; $\frac{x}{y}$ with $x = 3 \times 10^a$, $y = 6 \times 10^{a+2}$; $10^{50} - 10^{48} = k \times 10^{48}$; one-half of $10^{30}$. Worked examples: $(4 \times 10^r)(3.5 \times 10^s)$; $(3 \times 10^n)^3$ and $\frac{w}{u}$ with letter exponents; $10^{21} + 10^{19}$ (plus $7 \times 10^{12} + 3 \times 10^9$); one-fifth of $10^{40}$.

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| exrt1-q1 | $5$ | missing exponent, $\frac{x^{3k}}{(x^2)^4} = x^7$ |
| exrt1-q2 | $4$ | base matching, $\frac{9^4 \cdot 3^5}{27^3} = 3^k$ |
| exrt1-q3 | $11$ | equal-power sum with base change, five copies of $5^x = 25^6$ |
| exrt1-q4 | $\frac{a^{12}}{b^{18}}$ | nested negatives, outside power $-3$ |
| exrt2-q1 | $8$ | undo $(2x)^{3/2} = 64$ |
| exrt2-q2 | $64$ | undo $x^{-2/3} = \frac{1}{16}$ |
| exrt2-q3 | $\frac{7}{12}$ | radicals to exponent, $\frac{x\sqrt[4]{x}}{\sqrt[3]{x^2}}$ |
| exrt2-q4 | $43$ | integers with $9 < \sqrt{n} < 12$ and $4 < \sqrt[3]{n} < 5$ |
| exrt3-q1 | $p - q - 1$ | letter exponents, quotient renormalized down |
| exrt3-q2 | $2.5 \times 10^{2n+1}$ | letter exponent, squaring (tile area) |
| exrt3-q3 | $4.06$ | far-apart powers, $4 \times 10^{15} + 6 \times 10^{13}$ |
| exrt3-q4 | $25.5$ | fraction of a power of ten, one-fourth of $10^{24}$, $a + n$ |

Correct positions: 2, 1, 3, 0, 2, 3, 2, 1, 0, 1, 1, 2.

Across all 20: position 0 ×5, 1 ×5, 2 ×6, 3 ×4.

## Notes
- exrt2-q2 (negative fractional exponent) goes slightly past the pool's hard items (the pool's $x^{3/2} = 64$ has no negative sign), but it is the same "undo a fractional exponent" type, and the regular lesson teaches negative fractional exponents.
- exrt1-q3 combines the equal-power sum with base matching ($25^6 = 5^{12}$), so it is not a copy of the pool's $3^n$ item.
