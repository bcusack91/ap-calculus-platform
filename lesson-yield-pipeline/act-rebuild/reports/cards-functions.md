# Cards: act-functions-act

Files: `prisma/card-seeds/cards-act-functions.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-functions-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-functions-act.p1.ts` (92 further questions).
Total check questions: 108 (15 calc x 7 + 1 concept x 3).

## Cards (lesson order)
Part 1
1. calc: If $f(x) = x^2 - 4x + 1$, what is $f(-3)$, and why must the $-3$ go in parentheses?
2. calc: If $f(x) = x^2 + 2x$, which expression equals $f(x - 3)$, and how can you check a choice?
3. calc: If $g(x) = 3x - 5$ and $g(a) = 16$, what is $a$, and what is the trap?
4. calc: Which inputs must be left out of the domain of $\frac{x + 1}{x^2 - 25}$, and of $\sqrt{2x + 10}$?
5. calc: What is the range of $f(x) = x^2 + 3$, and of $h(x) = 4 - |x|$?
6. calc: A graph is the line segment from $(-2, 5)$ to $(4, -1)$, endpoints included. What are its domain and range?

Part 2
7. calc: Let $f(x) = 2x + 1$ and $g(x) = x^2 - 3$. What is $f(g(4))$, and in what order do you work?
8. calc: With $f(x) = 2x + 1$ and $g(x) = x^2 - 3$, which expression equals $g(f(x))$?
9. calc: If $f(x) = \frac{x + 5}{2}$, what is $f^{-1}(x)$, and what is the fastest way to find just $f^{-1}(4)$?
10. calc: A function is $f(x) = x^2 + 1$ for $x < 2$ and $f(x) = 3x - 4$ for $x \geq 2$. What is $f(2)$?
11. calc: For the same piecewise function ($x^2 + 1$ for $x < 2$, $3x - 4$ for $x \geq 2$), how do you solve $f(x) = 17$?

Part 3
12. concept: The highest point on the graph of $y = f(x)$ is $(1, 4)$. What is the maximum value of $f$, and in which values are increasing intervals given?
13. calc: The graph of $y = f(x)$ joins $(-4, 2)$, $(-1, -4)$, $(1, 4)$ and $(5, 2)$ with straight segments. How many solutions does $f(x) = 3$ have?
14. calc: The graph of $y = x^2$ is shifted 3 units right and 2 units down. What is the new equation, and which shifts act opposite to how they look?
15. calc: A function $f$ has zeros at $-1$ and 4 and a maximum value of 6. What are the zeros and the extreme value of $y = -2f(x)$?
16. calc: The point $(1, 3)$ is on $y = f(x)$. Which point is on $y = -2f(x) + 5$, and in what order do the changes act?

## Validators (final lines)
- `validate.ts`: `act-functions-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts`: `act-functions-act.p1: 92 further questions for 16 of 16 cards (calc 15, concept 1) | key positions 22/20/27/23` / `OK`
  - 14 similarity warns left (0.45-0.56). Each is a different question whose short stem shares words like "zeros", "graph" or "domain" with an existing item.
  - 7 uneven-length warns, where a LaTeX fraction or a phrase such as "no solution" sits beside plain integers. The rendered lengths are close.
- The context included the lesson practice and entrance questions (add-lesson-context.ts), plus the foundations and thirty-plus track lessons. The first draft of card 3's check was a 0.75 near-copy of the foundations taxi item, so I replaced it with a plumber's bill.
- KaTeX: all 648 strings in both check files render (scratch check).

## Unsure
- Coverage: the 16-card cap left out two worked examples as cards of their own: the unknown constant ($f(2) = 14$, find $k$; $f(f(3)) = 27$, find $c$) and the garage word problem. The garage fee trap is folded into card 10's back, and card 10's variants include parking, tax and rental fee problems. Card 11's variant #3 (bike rental) runs the word problem in reverse.
- Card 10's back is two sentences plus the fee sentence, so it is slightly long.
- Card 1, variant #4: the calculator keystrokes "-5^2 + 3(-5)" are plain text, not math, on purpose.
- Card 2, variant #4 ($g(-x)$ in algebra) touches the same idea as card 15's $f(-x)$.
- Card 13, variants #2, #3 and #6 use parabolas instead of segment graphs, with the same horizontal-line method.
- Card 15, variant #1 (minimum of $-3f(x)$ given a maximum of 5) is close in spirit to the exit item on the range of $-3f(x) + 1$, but it asks for a different thing.
