export const lessonData = {
  topicSlug: 'sat-linear-inequalities-graphs-advanced',
  sections: [
    {
      id: 'advlig2-traps',
      type: 'text' as const,
      content: `# Traps & Speed: Linear Inequalities & Graphs

**Part 2 of 3 — Boundary Games and Test-Point Discipline**

### Archetype 7: Which Point Is a Solution?

Do not graph. Substitute each point into both inequalities and stop as soon as one fails. The test places at least one point exactly on a boundary line, so every time the two sides come out equal, look at the symbol: $\\le$ and $\\ge$ accept equality, $<$ and $>$ reject it.

**Which ordered pair is a solution to the system $y \\le 3x - 2$ and $x + 4y > 12$?**

| Point | $y \\le 3x - 2$ | $x + 4y > 12$ | Result |
|------|------|------|------|
| $(1, 3)$ | $3 \\le 1$ is false | not needed | fails |
| $(6, 1)$ | $1 \\le 16$ is true | $10 > 12$ is false | fails |
| $(4, 2)$ | $2 \\le 10$ is true | $12 > 12$ is false | fails |
| $(2, 4)$ | $4 \\le 4$ is true | $18 > 12$ is true | solution |

**The trap:** $(4, 2)$ passes the first inequality easily and lands exactly on the second boundary, which is strict. $(2, 4)$ also lands on a boundary, but that one includes equality. The point where the two boundary lines cross is a favorite planted choice: it is a solution only when **neither** inequality is strict.

### Order of Attack

Test the choice that looks like a boundary point first, since one usually is. If a point fails, stop: it does not need the second inequality. When a choice has fractions or large numbers, leave it for last, because the answer is often found before you reach it.

### Reading a Graph Described in Words

A **solid** line means the boundary is included ($\\le$ or $\\ge$). A **dashed** line means it is excluded ($<$ or $>$). With $y$ alone on the left, shading above the line means $y$ is greater and shading below means $y$ is less. For a line given in standard form, test $(0, 0)$: if it makes the inequality true, the shading is on the origin's side.

### From a Described Line to an Inequality

**A dashed line passes through $(0, 5)$ and $(2, 1)$, and the region above it is shaded.**

| Step | Work |
|------|------|
| Slope | $\\frac{1 - 5}{2 - 0} = -2$ |
| Boundary | $y = -2x + 5$ |
| Dashed, shaded above | $y > -2x + 5$ |
| Test $(2, 1)$ | $1 > 1$ is false: a point on a dashed line is not a solution |

### Word Problems With Pairs as Choices

The same method works when the choices are combinations. **At most $\\$60$ and at least $12$ items, with mugs at $\\$7$ and coasters at $\\$2.50$:** check cost and count for each pair. $(6, 6)$ costs $42 + 15 = 57$ dollars with $12$ items, so it works, and equality with the minimum is allowed. $(8, 4)$ has $12$ items but costs $66$ dollars. $(4, 7)$ costs $45.50$ dollars but has only $11$ items. Each wrong pair passes one condition comfortably and fails the other.`
    },
    {
      id: 'advlig2-q1',
      type: 'quiz' as const,
      question: `Which ordered pair $(x, y)$ is a solution to the system $y > 0.5x + 1$ and $2x + 3y < 24$?`,
      options: [`$(0, 8)$`, `$(2, 3)$`, `$(6, 4)$`, `$(9, 6)$`],
      correctAnswer: 1,
      explanation: `For $(2, 3)$: $3 > 0.5(2) + 1 = 2$ is true and $2(2) + 3(3) = 13 < 24$ is true. $(0, 8)$ gives $2(0) + 3(8) = 24$, which is not less than $24$. $(6, 4)$ gives $4 > 4$, which is false, and $(9, 6)$ gives $18 + 18 = 36$, well above $24$.`
    },
    {
      id: 'advlig2-q1b',
      type: 'quiz' as const,
      question: `In the $xy$-plane, a region is shaded. It lies below a dashed line that passes through $(0, 8)$ and $(4, 0)$, and it lies on or above a solid line that passes through $(0, -1)$ with a slope of $1$. Points on the solid line are part of the region and points on the dashed line are not. Which point lies in the shaded region?`,
      options: [`$(0, -3)$`, `$(3, 2)$`, `$(5, 4)$`, `$(2, 1)$`],
      correctAnswer: 3,
      explanation: `The dashed line is $y = -2x + 8$ and the solid line is $y = x - 1$, so the region is $y < -2x + 8$ and $y \\ge x - 1$. For $(2, 1)$: $1 < 4$ is true and $1 \\ge 1$ is true, since the solid line is included. $(3, 2)$ is where the two lines cross, and it fails because $2 < 2$ is false on the dashed line. $(5, 4)$ is on the solid line but above the dashed one, and $(0, -3)$ is below the solid line.`
    },
    {
      id: 'advlig2-translate',
      type: 'text' as const,
      content: `### Archetype 8: Writing the System

These items are won one phrase at a time. Translate a phrase, strike every choice that disagrees, and move to the next phrase. The wrong choices each differ from the right one in a single symbol or a single coefficient.

| Phrase | Symbol |
|------|------|
| at least, no fewer than, a minimum of | $\\ge$ |
| at most, no more than, cannot exceed | $\\le$ |
| more than, exceeds | $>$ |
| fewer than, less than | $<$ |

**A nursery plants $m$ maples and $p$ pines. It can plant at most $120$ trees. A maple needs $6$ gallons of water a week and a pine needs $4$ gallons, and no more than $560$ gallons are available. It must plant at least $25$ pines.**

| Phrase | Inequality |
|------|------|
| at most $120$ trees | $m + p \\le 120$ |
| $6$ gallons per maple, $4$ per pine, no more than $560$ | $6m + 4p \\le 560$ |
| at least $25$ pines | $p \\ge 25$ |

**Planted choices:** $4m + 6p \\le 560$ gives each tree the other tree's rate. $p \\le 25$ turns a minimum into a maximum. $m + p \\ge 120$ turns the cap into a minimum. A system can mix directions, so decide each line separately: a weight that must reach a minimum takes $\\ge$ even when the count beside it takes $\\le$.

### "At Least Three Times as Many"

**A shipment must contain at least three times as many small boxes, $s$, as large boxes, $l$.**

The quantity being described is $s$, so $s$ stands alone: $s \\ge 3l$. Test it with numbers. With $10$ large boxes the rule demands at least $30$ small ones, and $s \\ge 3l$ gives $s \\ge 30$.

**The trap** is $3s \\ge l$, which copies the words in order ("three times ... small"). With $l = 10$ it would allow $s = 4$, far too few. The multiplier belongs to the **smaller** group, because that is the one that needs scaling up to match. The other planted choice, $s \\le 3l$, keeps the multiplier in the right place and reverses "at least".`
    },
    {
      id: 'advlig2-q3',
      type: 'quiz' as const,
      question: `A hiker packs $g$ granola bars and $t$ packets of trail mix. Each granola bar weighs $2$ ounces and supplies $190$ calories, and each packet of trail mix weighs $3$ ounces and supplies $420$ calories. The food must weigh no more than $48$ ounces and must supply at least $5{,}000$ calories. Which system of inequalities represents these conditions?`,
      options: [
        `$2g + 3t \\ge 48$ and $190g + 420t \\le 5{,}000$`,
        `$3g + 2t \\le 48$ and $420g + 190t \\ge 5{,}000$`,
        `$2g + 3t \\le 48$ and $190g + 420t \\le 5{,}000$`,
        `$2g + 3t \\le 48$ and $190g + 420t \\ge 5{,}000$`
      ],
      correctAnswer: 3,
      explanation: `Weight is $2g + 3t$ and "no more than $48$" gives $\\le 48$. Calories are $190g + 420t$ and "at least $5{,}000$" gives $\\ge 5{,}000$. The system with $3g + 2t$ and $420g + 190t$ gives each food the other one's numbers. The system with two $\\le$ signs caps the calories instead of requiring them, and the remaining one reverses both conditions.`
    },
    {
      id: 'advlig2-q3b',
      type: 'quiz' as const,
      question: `A school orders $s$ student desks at $\\$65$ each and $t$ teacher desks at $\\$180$ each. It can spend no more than $\\$9{,}000$, it must order at least $100$ desks in all, and the number of student desks must be at least $8$ times the number of teacher desks. Which system of inequalities represents these conditions?`,
      options: [
        `$65s + 180t \\le 9{,}000$, $s + t \\ge 100$, $s \\ge 8t$`,
        `$65s + 180t \\le 9{,}000$, $s + t \\ge 100$, $8s \\ge t$`,
        `$65s + 180t \\le 9{,}000$, $s + t \\le 100$, $s \\ge 8t$`,
        `$65s + 180t \\le 9{,}000$, $s + t \\ge 100$, $s \\le 8t$`
      ],
      correctAnswer: 0,
      explanation: `"No more than $9{,}000$" gives $65s + 180t \\le 9{,}000$, "at least $100$ desks" gives $s + t \\ge 100$, and student desks at least $8$ times teacher desks gives $s \\ge 8t$. With $t = 5$ that requires $s \\ge 40$, as the wording says. $8s \\ge t$ puts the multiplier on the wrong variable and would allow $1$ student desk for $5$ teacher desks. $s \\le 8t$ reverses "at least", and $s + t \\le 100$ turns the minimum order into a cap.`
    }
  ]
};
