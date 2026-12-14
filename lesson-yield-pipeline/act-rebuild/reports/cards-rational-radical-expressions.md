# Cards: act-rational-radical-expressions-act

16 cards in `prisma/card-seeds/cards-act-rational-radical-expressions.json`, loaded locally (created 16). They follow the lesson's order.

## Card fronts
1. [calc] How do you simplify $\frac{x^2 + 2x - 8}{x^2 - 16}$, and why is $\frac{x + 6}{x + 2}$ not equal to 3?
2. [calc] What do opposite factors such as $5 - x$ and $x - 5$ cancel to? Simplify $\frac{9 - x^2}{x - 3}$.
3. [calc] For what values of $x$ is $\frac{x + 1}{x^2 - 3x - 10}$ undefined, and which two traps should you avoid?
4. [calc] How do you multiply or divide rational expressions? Simplify $\frac{x^2 - 1}{x + 5} \div \frac{x - 1}{2x + 10}$.
5. [concept] You are stuck on a rational question. The choices are either expressions in $x$ or plain numbers that might solve an equation. What is the fallback move for each?
6. [calc] How do you add $\frac{2}{x + 3} + \frac{5}{x}$, and what common denominator do you use for $\frac{3}{2x} + \frac{1}{6x}$?
7. [calc] Simplify $\frac{4}{x - 1} - \frac{3}{x + 2}$. Where does the most common sign error happen?
8. [calc] How do you simplify a big fraction with small fractions inside it, such as $\dfrac{1 + \frac{3}{x}}{1 - \frac{9}{x^2}}$?
9. [calc] How do you solve an equation with $x$ in a denominator, such as $\frac{3}{x + 2} = \frac{5}{x + 6}$ or $\frac{1}{x} + \frac{1}{3} = \frac{5}{6}$?
10. [calc] If $\frac{1}{T} = \frac{1}{a} + \frac{1}{b}$, what is $T$ in terms of $a$ and $b$?
11. [concept] Solving $\frac{x^2}{x - 4} = \frac{16}{x - 4}$ gives $x = 4$ or $x = -4$. Which do you keep, and why?
12. [calc] What are the four steps for solving a radical equation such as $\sqrt{2x + 1} - 3 = 2$?
13. [concept] Squaring $\sqrt{x + 7} = x + 1$ gives $x = 2$ or $x = -3$. Why must you check, and does $\sqrt{x} = -4$ have a solution?
14. [calc] How do you rationalize the denominators of $\frac{6}{\sqrt{3}}$ and $\frac{4}{3 - \sqrt{5}}$?
15. [calc] Where are the vertical asymptotes of $f(x) = \frac{3x^2 - 12}{x^2 - x - 6}$, and what happens at $x = -2$?
16. [calc] How do you find the horizontal asymptote of a rational function, and what are the asymptotes of $y = \frac{5}{x + 4} - 1$?

## Check questions
- First checks: 16 (`src/data/flashcard-checks/topics/act-rational-radical-expressions-act.ts`), key positions 4/4/4/4.
- Variants: 84 (`src/data/flashcard-checks/variants/act-rational-radical-expressions-act.p1.ts`): 13 calc cards x 6, 3 concept cards x 2. Key positions 22/21/22/19.
- Total: 100 questions. All `$...$` render in KaTeX.

## Validator final lines
- `validate.ts`: `act-rational-radical-expressions-act: 16 checks for 16 cards | key positions 4/4/4/4` then `OK`
- `validate-variants.ts`: `act-rational-radical-expressions-act.p1: 84 further questions for 16 of 16 cards (calc 13, concept 3) | key positions 22/21/22/19` then `OK`
- 3 warns left on purpose: two "uneven option lengths" (a short answer such as `$3a$` or `$y = 2$` beside fractions; the correct option is not the outlier), and one similarity warn (0.46) between the numeric thin-lens variant (find $f$ from $p = 30$, $q = 15$) and the exit item that solves the lens formula for $q$ in letters. These are different tasks.

## Unsure
- Card 5 (pick a number / backsolve) is a strategy card that covers two lesson subsections at once. Its first check asks which test value is a poor choice ($x = 3$ makes the denominator 0). That is fair, but it tests the "avoid denominator zeros" part more than the matching step.
- Card 15, variant 4 asks for the coordinates of a hole, $(3, 6)$. The lesson names holes but never computes the hole's height, so this goes one small step past the lesson.
- Card 3, variant 1 ("how many real numbers are excluded" from $\frac{x^2 - 1}{x^2 + 4}$; answer: none). The "one" and "four" distractors have weak reasons behind them.
- Card 10, variant 5 (doubling $a$ and $b$ doubles $T$) is a ratio question. It is fair, but it is the only item of its kind on the topic.
