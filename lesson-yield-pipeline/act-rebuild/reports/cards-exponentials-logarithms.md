# Cards: act-exponentials-logarithms-act

Files: `prisma/card-seeds/cards-act-exponentials-logarithms.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-exponentials-logarithms-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-exponentials-logarithms-act.p1.ts` (92 further questions).
Total check questions: 108 (15 calc x 7 + 1 concept x 3).

## Cards (lesson order)
Part 1: Exponential Growth and Decay Models
1. calc: In $y = a \cdot b^t$, what is the factor $b$ for a 6% increase and for a 6% decrease each period? What does $y = 800(0.9)^t$ say about the change each period?
2. calc: A car bought for 20,000 dollars loses 15% of its value each year. How do you find its value after 3 years, and what is the trap?
3. calc: In $A = P\left(1 + \frac{r}{n}\right)^{nt}$, what are the factor and the exponent for 6% annual interest compounded monthly for 2 years?
4. calc: A colony of 300 bacteria doubles every 4 hours. How many bacteria are there after 12 hours, and what is the trap?
5. calc: An 80-milligram dose falls to 10 milligrams in 18 hours. How do you find the half-life?
6. calc: A table has $f(1) = 12$, $f(2) = 36$, $f(3) = 108$. Is $f$ linear or exponential, and how do you write its equation?

Part 2: Exponential Equations and What a Logarithm Is
7. calc: Solve $4^{x + 1} = 8^{x - 1}$. What are the steps, and where is the trap?
8. calc: Solve $2^x = \frac{1}{32}$ and $25^x = 125$. What do fractions and mismatched powers do to the exponent?
9. calc: What does $\log_b a = c$ mean? Evaluate $\log_2 8$, $\log 1{,}000$ and $\log_2 \frac{1}{8}$.
10. calc: What is $\log_8 4$, and between which two consecutive integers is $\log_2 20$?
11. calc: If $\log_5 x = 3$, what is $x$? If $\log_x 49 = 2$, what is $x$?

Part 3: Log Rules and Log Equations
12. calc: State the product, quotient and power rules for logs. Find $\log_2 48 - \log_2 3$ and write $2\log a + \log b - \log c$ as one log.
13. calc: If $\log_b 2 = p$ and $\log_b 5 = q$, how do you write $\log_b 50$ in terms of $p$ and $q$?
14. concept: Which of these are log rules: $\log(M + N) = \log M + \log N$, $(\log M)(\log N) = \log(MN)$, $\frac{\log M}{\log N} = \log \frac{M}{N}$?
15. calc: Solve $\log_6 x + \log_6(x - 5) = 2$. What are the four steps, and which root do you reject?
16. calc: An investment is worth $1{,}000(1.05)^t$ dollars after $t$ years. Which expression gives the time when it is worth 2,000 dollars?

## Validators (final lines)
- `validate.ts`: `act-exponentials-logarithms-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns).
- `validate-variants.ts`: `act-exponentials-logarithms-act.p1: 92 further questions for 16 of 16 cards (calc 15, concept 1) | key positions 23/23/23/23` / `OK`. The warns left are uneven lengths where integers sit beside fractions or expressions, and 0.50-0.56 word overlaps of generic stems ("how many cells... doubles every", "what is the value of") with items that are mathematically different.
- The context's existing-questions file holds 79 items: the 41-item exit pool, the 12 lesson practice and 6 entrance questions, plus 20 items from the `-foundations-act` and `-thirty-plus-act` lessons. The checks were kept clear of all of them.

## Unsure
- Card 10 combines two moves that both handle non-whole logs: a fractional log through a common base, and bracketing between powers. This kept the deck at 16 cards.
- Card 4 combines the doubling and half-life forward counts. Card 5 holds the working-backward move, so the two cards' variants (half-lives with a unit conversion vs. finding a time or a period) look alike in kind.
- Card 15, first check: $\log_3(x^2 - 8x) = 2$ has two VALID roots ($-1$ and $9$), so it tests checking the number inside the log rather than the sign of $x$. This is fair but harder than the card's own example. Variant 3 is the opposite case, where $-1$ is rejected.
- Card 16, variant 2 ("about how many years, to the nearest whole year, until it reaches 1,500"): $t \approx 14.27$ is keyed as 14. A student reading "first reaches" could argue for 15, so the stem says "about" and "to the nearest whole year".
- Card 1, first check: the distractor "starts at 45,540" is the value after one year. It is plausible but easier to rule out than the others.
- Several card 7 and 8 items keep the familiar common-base form (unavoidable for the topic). Their stems were reworded and their numbers and traps differ from every existing item.
