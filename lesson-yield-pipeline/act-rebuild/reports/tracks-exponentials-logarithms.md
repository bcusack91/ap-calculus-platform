# Tracks report: exponentials-logarithms (Exponentials & Logarithms), section math, n = 10

Regular slug `act-exponentials-logarithms-act`; twins `act-exponentials-logarithms-foundations-act` and `act-exponentials-logarithms-thirty-plus-act`. Id prefix `exl`.

Files:
- src/data/interactive-lessons/act-act-exponentials-logarithms-foundations-act-part1.ts
- src/data/interactive-lessons/act-act-exponentials-logarithms-foundations-act-part2.ts
- src/data/interactive-lessons/act-act-exponentials-logarithms-thirty-plus-act-part1.ts
- src/data/interactive-lessons/act-act-exponentials-logarithms-thirty-plus-act-part2.ts
- src/data/interactive-lessons/act-act-exponentials-logarithms-thirty-plus-act-part3.ts

Gate: `npx tsx scripts/act-rebuild/check-tracks.ts math 10` → `ok math 10 exponentials-logarithms: 20 practice questions`, no ✗. `npx tsx scripts/check-lesson-math.ts act-act-exponentials-logarithms` → 8 files, GARBLE 0, DANGLE 0. No em dashes outside the Part lines, no exclamation marks. Numeric answers (crossover tables, thresholds, change-of-base values) checked with a calculator script.

## Foundations (2 parts)

| Part | Title | Teaching section | Chars |
|---|---|---|---|
| 1 | Growth and Decay Models | exlf1-intro | 2,272 |
| 2 | What a Logarithm Is and the Three Log Rules | exlf2-intro | 2,294 |

Pool EASY items (13) by part:
- Part 1: percent growth model expression (coin, 5%); evaluating $150 \cdot 2^t$; half-life amount remaining (64 g, 5 yr, 15 yr); linear vs exponential situation; simple common-base equation $4^x = 64$ (taught as "when the unknown is the exponent"). Worked examples: 900 dollars at 6% (model), 120 g with 6-hour half-life; inline evaluation $20 \cdot 3^2$ and $2^x = 16$.
- Part 2: log/exponential form conversion ($2^5 = 32$); $\log 10{,}000$ (common log, count zeros); $\log_7 1 = 0$; $\log x = 3$; quotient rule condense; power rule; product rule to a number ($\log_6 2 + \log_6 3$); $\log_2 x = \log_2 7 + \log_2 3$. Worked examples: $\log_3 x = 4$, $\log_3 6 + \log_3 \frac{3}{2}$, $\log_5 x = \log_5 12 - \log_5 4$; special values and $5^x = 25$ vs $\log_5 25$.

Practice questions (all easy):

| Id | Correct option text | Type |
|---|---|---|
| exlf1-q1 | $300(0.9)^t$ | percent decay model expression |
| exlf1-q2 | $360$ | evaluate $40 \cdot 3^t$ at $t = 2$ |
| exlf1-q3 | $12$ | half-life amount remaining |
| exlf1-q4 | A savings account earns 2% interest a year. | linear vs exponential |
| exlf2-q1 | $3^4 = 81$ | log to exponential form |
| exlf2-q2 | $32$ | $\log_2 x = 5$ |
| exlf2-q3 | $2$ | product rule to a number |
| exlf2-q4 | $\log_2 125$ | power rule (backward) |

Correct positions: 0, 2, 1, 3, 1, 3, 0, 2.

## 30+ (3 parts)

| Part | Title | Teaching sections (chars) |
|---|---|---|
| 1 | Rescaled Periods, Thresholds and Crossovers | exlt1-periods 1,631; exlt1-cross 1,624 |
| 2 | Disguised Common Bases and Fractional Logs | exlt2-bases 1,752; exlt2-frac 1,520 |
| 3 | Log Rules in Disguise and Log Equations | exlt3-letters 1,613; exlt3-mixed 1,523 |

Total teaching text: 9,663 characters.

Pool HARD items (14) by part:
- Part 1: first whole year below half (20% loss) → exlt1-cross threshold example (30% loss, below 20%); tripling every 4 months expression → exlt1-periods (units/period exponent); yeast $500 \cdot 2^{t/6}$ time to 16,000 → exlt1-periods time example; half-life from 12.5% remaining → exlt1-periods tracer example. Linear vs exponential crossover also taught (exlt1-cross).
- Part 2: $4^{x+1} = 2^x \cdot 64$ and $(\frac{1}{9})^x = 27^{x+5}$ → exlt2-bases collapse-each-side example; $2^{x+y}$/$2^{x-y}$ system → exlt2-bases system example; $\log_9 27$ → exlt2-frac $\log_{16} 8$ example; $\log_4 x = \frac{3}{2}$ → exlt2-frac $\log_8 x = \frac{5}{3}$ example (plus unknown base and negative values).
- Part 3: $\log_a 28$ in letters → exlt3-letters $\log_b 1.25$ example; extraneous solution set → exlt3-letters example; $\log_2(x+1) = \log_2(x-3) + 1$ → exlt3-mixed constant-as-log example; model time via change of base → exlt3-mixed fund example; nested log → exlt3-mixed "log inside a log".

Practice questions (all hard):

| Id | Correct option text | Type |
|---|---|---|
| exlt1-q1 | $50 \cdot 4^{4d}$ | period exponent with unit change |
| exlt1-q2 | $5$ | half-life from start/end amounts |
| exlt1-q3 | $5$ | first whole year past a threshold |
| exlt1-q4 | $17$ | linear vs exponential crossover |
| exlt2-q1 | $-4$ | fraction base, common-base equation |
| exlt2-q2 | $4$ | system of exponential equations |
| exlt2-q3 | $6$ | fractional-base log ($\log_{\sqrt{2}} 8$) |
| exlt2-q4 | $\frac{1}{9}$ | $\log_{27} x = -\frac{2}{3}$ |
| exlt3-q1 | $p + \frac{q}{2}$ | log in letters with a root |
| exlt3-q2 | $\{2\}$ | extraneous solution set |
| exlt3-q3 | $6$ | constant beside a log, opposite sides |
| exlt3-q4 | $\frac{\log 0.25}{\log 0.75}$ | decay model time via change of base |

Correct positions: 3, 1, 1, 2, 2, 1, 3, 2, 0, 0, 2, 0.

Not given a dedicated practice question (taught with a worked example only): nested log, fractional log with an unknown base.
