# Cards: act-linear-equations-inequalities-act (pilot)

Files: `prisma/card-seeds/cards-act-linear-equations-inequalities.json` (16 cards, loaded locally: created 16),
`src/data/flashcard-checks/topics/act-linear-equations-inequalities-act.ts` (16 first checks),
`src/data/flashcard-checks/variants/act-linear-equations-inequalities-act.p1.ts` (88 further questions).
Total check questions: 104 (14 calc x 7 + 2 concept x 3).

## Cards (lesson order)
1. calc: What are the four moves that solve any linear equation, such as $4(2x - 3) - 5 = 3x + 18$, and in what order?
2. calc: Distribute the $-2$ in $7 - 2(x - 4)$. What does the expression become?
3. calc: You solve an equation and get $x = 6$, but the last line asks for the value of $5x$. What is the answer, and what is the trap?
4. calc: How do you clear the fractions in $\frac{x}{4} + \frac{x}{6} = 10$, and in $\frac{x + 3}{5} = \frac{x - 1}{3}$?
5. calc: After distributing, an equation reads $ax + b = cx + d$. When does it have no solution, exactly one, or infinitely many?
6. calc: Solve the perimeter formula $P = 2L + 2W$ for $W$. What is the trap?
7. calc: If $ax + 3 = bx + 11$, how do you solve for $x$ when it appears in two terms?
8. calc: Solve $5 - 3x \le 17$. When does the inequality sign reverse?
9. concept: How do you graph $x \ge -4$ on a number line, and which words signal $\le$ and $\ge$?
10. calc: A garage charges 6 dollars to enter plus 2.50 dollars per hour, and Kai has 30 dollars. Solving gives $h \le 9.6$. What is the greatest whole number of hours?
11. calc: What are the solutions of $2|x - 3| - 4 = 10$, and what must you do before splitting into two cases?
12. concept: After isolating, an absolute value equals a positive number, 0, or a negative number. How many solutions does each case have?
13. calc: Why must you check both case answers of $|x + 3| = 2x$ in the original equation?
14. calc: Solve the compound inequality $-5 < 2x + 1 \le 9$. What happens to the signs if you divide by a negative?
15. calc: Rewrite $|x - 4| \le 3$ and $|2x + 1| > 5$ without absolute value bars.
16. calc: A scale accepts packages from 12 to 20 ounces, inclusive. How do you write the accepted weights $w$ as an absolute value inequality?

## Validators (final lines)
- `validate.ts`: `act-linear-equations-inequalities-act: 16 checks for 16 cards | key positions 4/4/4/4` / `OK`
- `validate-variants.ts`: `act-linear-equations-inequalities-act.p1: 88 further questions for 16 of 16 cards (calc 14, concept 2) | key positions 23/22/22/21` / `OK` (7 warns left: word overlap of short stems such as "What are all solutions of" with different equations).
- Both also pass (0 errors) against an augmented context that adds the lesson practice and entrance questions (see pipeline note 1).

## Unsure
- Card 4 holds two related moves (LCD for a sum of fractions, cross-multiplying one fraction = one fraction). Could be split if a 17th card were allowed.
- Card 13, variants #1 and #5: both case answers survive the check (to show that checking can keep both). Fair, but the opposite of the card's example.
- Card 1, variant #4 (backsolve): the three wrong choices are simply values that fail, not error-derived.
- Card 3, variant #5 states the supplementary-angle fact in the stem (outside this topic's lesson).

## Pipeline notes (pilot)
1. `dump-context.ts` writes ONLY the exit pool (42 here) into `-existing-questions.json`. The lesson practice questions (12) and the entrance quiz (6) are missing, though the brief forbids near-copies of them. Workaround: a scratch copy of the context with those 18 questions appended, and both validators run against it too. It caught 3 real TOO CLOSE hits the standard context missed (one at 1.00 vs the lesson's `If $ax - 5 = bx + 9$ ... which expression is equal to $x$?`). Fix: have dump-context also read `src/data/interactive-lessons/act-act-<name>-part*.ts` quiz sections and `src/data/entrance-quizzes/<slug>.ts`.
2. The similarity gate compares words only (LaTeX, digits and words under 3 letters are dropped). Short math stems with the same wording ("What is the solution set of ...?") score 1.00 against any exit item whatever the equation, while pure-symbol stems score 0 against everything. Math authors should expect to reword stems, and the gate cannot catch "same form, new numbers" near-copies; that needs the author's own judgement.
3. AUTHOR-BRIEF / VARIANT-BRIEF end with "run register.ts or build-json.ts", which the ACT brief forbids. Followed the ACT brief; `tests/lib/flashcard-checks-json.test.ts` will be stale until the central build-json runs.
4. AUTHOR-BRIEF says "no calculator"; the ACT brief allows one. Kept clean numbers anyway.
