export const actSysWordPart3Data = {
  topicSlug: 'act-systems-word-problems-act',
  sections: [
    {
      id: 'swp3-setup',
      type: 'text' as const,
      content: `
# Systems & Linear Word Problems

**Part 3 of 3 — Word Problems with Two Unknowns**

### Two unknowns need two equations

Most of these problems give two totals: a **count** and a **value**.

- **Count equation:** how many items there are in all.
- **Value equation:** (value of each)(how many), added up.

*A food truck sold 90 tacos and burritos in all. Tacos cost 3 dollars, burritos cost 7 dollars, and sales totaled 390 dollars. How many burritos were sold?*

1. Name the unknowns: $t$ tacos, $b$ burritos.
2. Count: $t + b = 90$. Value: $3t + 7b = 390$.
3. Substitute $t = 90 - b$: $3(90 - b) + 7b = 390$, so $270 + 4b = 390$ and $b = 30$.

Check: 60 tacos and 30 burritos give $180 + 210 = 390$.

**Shortcut:** if all 90 were tacos, sales would be 270 dollars. The extra 120 dollars comes from burritos, at 4 dollars more each: $120 \\div 4 = 30$.

**Trap:** 60, the number of tacos, will be a choice. Answer for the item the question names.

### Variations on the same setup

- **Coins:** use one unit throughout. For dimes and quarters worth 4.15 dollars, write $10d + 25q = 415$ in cents.
- **Points lost:** a value can be negative. Five points for each right answer and 2 points off for each wrong one is $5r - 2w$.
- **Blends by price:** pounds times price per pound, added up, equals total pounds times the blend's price.

### Which system models the situation?

Some questions ask only for the equations. In the correct pair, the count equation has plain variables, and the value equation has each price attached to its own item.

For the food truck that is $t + b = 90$ and $3t + 7b = 390$. Wrong choices swap the totals ($t + b = 390$), attach the prices to the wrong letters ($7t + 3b$), or add the prices ($10(t + b)$).
      `,
    },
    {
      id: 'swp3-q1',
      type: 'quiz' as const,
      question: 'A farm has only chickens and goats. Together the animals have 34 heads and 96 legs. Each chicken has 2 legs and each goat has 4 legs. How many chickens are on the farm?',
      options: ['14', '17', '20', '24'],
      correctAnswer: 2,
      explanation: 'With $c + g = 34$ and $2c + 4g = 96$, substitute $c = 34 - g$: $68 + 2g = 96$, so $g = 14$ and $c = 20$. 14 is the number of goats, not chickens. 17 splits the 34 animals evenly, and 24 divides the 96 legs by 4 as if every animal were a goat.',
    },
    {
      id: 'swp3-q2',
      type: 'quiz' as const,
      question: 'A florist sells roses for 4 dollars each and lilies for 6 dollars each. One day the florist sold 55 flowers for a total of 260 dollars. If $r$ is the number of roses and $l$ is the number of lilies, which system models this situation?',
      options: [
        '$r + l = 260$ and $4r + 6l = 55$',
        '$r + l = 55$ and $6r + 4l = 260$',
        '$r + l = 55$ and $10(r + l) = 260$',
        '$r + l = 55$ and $4r + 6l = 260$',
      ],
      correctAnswer: 3,
      explanation: 'The count of flowers is $r + l = 55$, and the money is 4 dollars per rose plus 6 dollars per lily: $4r + 6l = 260$. Setting $r + l = 260$ swaps the two totals. $6r + 4l$ attaches each price to the wrong flower, and $10(r + l)$ adds the two prices as if every flower cost 10 dollars.',
    },
    {
      id: 'swp3-compare',
      type: 'text' as const,
      content: `
### Two numbers

*The sum of two numbers is 40 and their difference is 14. What is the larger number?*

$x + y = 40$ and $x - y = 14$. Add: $2x = 54$, so $x = 27$.

The first equation is not always a total. "Three times as many dimes as quarters" is $d = 3q$, and "the larger number is 4 less than 3 times the smaller" is $L = 3s - 4$. An equation like these is ready for substitution.

### When two plans cost the same

Each plan is a fixed amount plus a rate. Write one expression for each plan and set them equal.

*Company A charges 50 dollars plus 15 dollars per hour. Company B charges 20 dollars plus 21 dollars per hour. For how many hours do the two companies charge the same amount?*

$50 + 15h = 20 + 21h$, so $30 = 6h$ and $h = 5$.

Past 5 hours, the plan with the lower rate (Company A) costs less.

**Trap:** subtract the rates. $30 \\div 6$ is right. $30 \\div 21$ and $30 \\div 36$ are the usual wrong answers.

### Two purchases

*Three notebooks and 2 pens cost 13.50 dollars. One notebook and 4 pens cost 9.50 dollars. What does one notebook cost?*

$3n + 2p = 13.50$ and $n + 4p = 9.50$. Multiply the first equation by 2: $6n + 4p = 27$. Subtract the second: $5n = 17.50$, so $n = 3.50$ dollars.

If a question asks for the cost of one of each, try adding the equations. An equal number of each item means one division finishes the problem.

### Backsolving

When the choices are values of one unknown, test a middle value: find the other unknown from the count, then check the second total. Too large or too small tells you which way to move.
      `,
    },
    {
      id: 'swp3-q3',
      type: 'quiz' as const,
      question: 'Printer A costs 90 dollars and uses 5 cents of ink per page. Printer B costs 150 dollars and uses 2 cents of ink per page. After how many pages is the total cost of the two printers the same?',
      options: ['3,000', '2,000', '1,200', '857'],
      correctAnswer: 1,
      explanation: 'Set the costs equal in dollars: $90 + 0.05p = 150 + 0.02p$, so $0.03p = 60$ and $p = 2{,}000$. 1,200 divides the 60-dollar gap by 0.05 and 3,000 divides it by 0.02, each using only one printer\'s rate. 857 divides by 0.07, which adds the two rates when they should be subtracted.',
    },
    {
      id: 'swp3-q4',
      type: 'quiz' as const,
      question: 'At a lunch stand, 2 sandwiches and 3 drinks cost 19 dollars, and 4 sandwiches and 1 drink cost 23 dollars. What is the cost, in dollars, of one drink?',
      options: ['3.00', '4.20', '5.00', '8.00'],
      correctAnswer: 0,
      explanation: 'With $2s + 3d = 19$ and $4s + d = 23$, multiply the first equation by 2 to get $4s + 6d = 38$, then subtract the second: $5d = 15$, so $d = 3$. 5.00 is the cost of a sandwich, and 8.00 is one sandwich plus one drink. 4.20 adds the two equations and divides 42 by 10, which is not valid because the sum is $6s + 4d$, not 10 of one item.',
    },
  ],
}
