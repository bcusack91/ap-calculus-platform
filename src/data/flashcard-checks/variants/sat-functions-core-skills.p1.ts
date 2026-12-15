import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-functions-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What is a function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each list shows pairs written as (input, output). Which list could come from a function?`,
        options: [r`$(4, 1), (6, 2), (4, 3)$`, r`$(1, 5), (2, 5), (3, 8)$`, r`$(1, 5), (1, 6), (3, 8)$`, r`$(2, 4), (3, 7), (2, 9)$`],
        correctAnswer: 1,
        explanation: r`In $(1, 5), (2, 5), (3, 8)$ each input has just one output. It is fine for two different inputs to share the output 5. Each of the other lists repeats an input (1, 2 or 4) with two different outputs, so none of them is a function.`,
      },
      {
        question: r`A rule is a function. When you put in 6, it gives 10. Later you put in 6 again. What must happen?`,
        options: [r`The output is more than 10`, r`The output is 6 this time`, r`The output is 10 again`, r`The output can be any number`],
        correctAnswer: 2,
        explanation: r`A function gives the same output whenever the input is the same, so 6 must give 10 again. The output does not grow with each use, it does not turn into the input, and it cannot change at random.`,
      },
    ],
  },
  [r`What does it mean to evaluate $f(3)$?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The function $h(d)$ gives the height of a plant, in inches, after $d$ days. What are you finding when you evaluate $h(10)$?`,
        options: [r`The height of 10 plants after one day`, r`The number of days to reach 10 inches`, r`The height of the plant times 10 days`, r`The height of the plant after 10 days`],
        correctAnswer: 3,
        explanation: r`The 10 goes in for $d$, the number of days, and the output is the height at that time. Finding the days to reach 10 inches would make 10 the output instead. The parentheses do not mean multiply, and $d$ counts days, not plants.`,
      },
      {
        question: r`Sam evaluates $p(4)$ for $p(x) = x^{2} + 3x$. He writes $4^{2} + 3x$. What is his mistake?`,
        options: [r`He should also put 4 in for the second $x$`, r`He should also put 4 in for the exponent 2`, r`He should put 3 in for the first $x$ instead`, r`He should multiply the whole rule by 4`],
        correctAnswer: 0,
        explanation: r`Evaluating means replacing every $x$ with the input, so the line should be $4^{2} + 3(4)$. The exponent 2 is part of the rule and stays. The input is 4, not 3, and $p(4)$ does not mean the rule times 4.`,
      },
    ],
  },
  [r`In $f(x) = 2x + 5$, why do you multiply before you add?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An online order has a 6 dollar fee plus 2 tickets at 5 dollars each. The total is $6 + 2 \times 5$ dollars. What is the total?`,
        options: [r`13`, r`60`, r`40`, r`16`],
        correctAnswer: 3,
        explanation: r`Multiply first: $2 \times 5 = 10$, then $6 + 10 = 16$. Adding first gives $8 \times 5 = 40$. Adding all three numbers gives 13, and multiplying all three gives 60.`,
      },
      {
        question: r`The rule $f(x) = 7 + 3x$ gives the number of stickers Ana has after $x$ days. How many stickers does she have after 4 days?`,
        options: [r`14`, r`40`, r`19`, r`84`],
        correctAnswer: 2,
        explanation: r`Put in 4 and multiply first: $3 \times 4 = 12$, then $7 + 12 = 19$. Adding $7 + 3$ first gives $10 \times 4 = 40$. Adding all three numbers gives 14, and multiplying them all gives 84.`,
      },
      {
        question: r`Leo works out $1 + 4 \times 6$ and gets 30 because he added first. What should he get?`,
        options: [r`25`, r`10`, r`24`, r`11`],
        correctAnswer: 0,
        explanation: r`Multiplication comes before addition: $4 \times 6 = 24$, then $1 + 24 = 25$. Stopping at 24 forgets the 1. Adding all three numbers gives 11, and $1 \times 4 + 6$ swaps the two operations and gives 10.`,
      },
      {
        question: r`Which number goes in the box to make $3 + 2 \times \square = 15$ true?`,
        options: [r`3`, r`6`, r`12`, r`10`],
        correctAnswer: 1,
        explanation: r`The multiplication happens first, so $2 \times \square$ must be 12, and the box is 6. Check: $3 + 12 = 15$. Choosing 3 comes from adding first to get $5 \times 3$. Choosing 10 comes from adding everything, and 12 is the product, not the number in the box.`,
      },
      {
        question: r`Jo has 20 dollars and buys 3 snacks for 4 dollars each. She has $20 - 3 \times 4$ dollars left. How much is left?`,
        options: [r`8`, r`13`, r`12`, r`68`],
        correctAnswer: 0,
        explanation: r`Multiply first: $3 \times 4 = 12$, then $20 - 12 = 8$. Subtracting first gives $17 \times 4 = 68$. Subtracting 3 and then 4 gives 13, and 12 is what she spent, not what is left.`,
      },
      {
        question: r`For $3 + 2 \times 4$, Kim correctly multiplies first. Dan adds first by mistake. How much bigger is Dan's answer than Kim's?`,
        options: [r`20`, r`11`, r`9`, r`31`],
        correctAnswer: 2,
        explanation: r`Kim gets $3 + 8 = 11$. Dan gets $5 \times 4 = 20$. The difference is $20 - 11 = 9$. The numbers 11 and 20 are the two answers themselves, and 31 comes from adding them instead of subtracting.`,
      },
    ],
  },
  [r`What is the y-intercept of a function?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A table for a function shows input 0 with output 7, input 1 with output 9, and input 7 with output 21. What is the y-intercept?`,
        options: [r`9`, r`7`, r`21`, r`2`],
        correctAnswer: 1,
        explanation: r`The y-intercept is the output when the input is zero, and the table shows input 0 with output 7. The 2 is how much the output goes up each step. The 9 goes with input 1, and the 21 goes with input 7.`,
      },
      {
        question: r`Which function has an output of 3 when the input is zero?`,
        options: [r`$f(x) = x - 3$`, r`$f(x) = 3x$`, r`$f(x) = 3x + 5$`, r`$f(x) = 5x + 3$`],
        correctAnswer: 3,
        explanation: r`Put in 0: $5(0) + 3 = 3$. In $3x + 5$ the 3 is the rate, and the output at zero is 5. The rule $3x$ gives 0 at zero, and $x - 3$ gives $-3$.`,
      },
    ],
  },
  [r`In a cost function like $C(m) = 20m + 30$, what do the two numbers represent?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A bike shop charges a one-time fee of 8 dollars, plus 5 dollars for each hour. Which function gives the cost of $h$ hours?`,
        options: [r`$C(h) = 8h + 5$`, r`$C(h) = 5h - 8$`, r`$C(h) = 13h$`, r`$C(h) = 5h + 8$`],
        correctAnswer: 3,
        explanation: r`The 5 is paid for every hour, so it is multiplied by $h$. The 8 is paid once, so it is added at the end. The rule $8h + 5$ swaps the two, $13h$ charges the fee every hour, and $5h - 8$ takes the fee away instead of adding it.`,
      },
      {
        question: r`A plumber charges $C(h) = 50h + 25$ dollars for $h$ hours. A job takes one hour longer than planned. What happens to the bill?`,
        options: [r`It goes up by 50 dollars`, r`It does not change at all`, r`It goes up by 25 dollars`, r`It goes up by 75 dollars`],
        correctAnswer: 0,
        explanation: r`The 50 is the cost of each hour, so one more hour adds 50 dollars. The 25 is the one-time starting cost and is already on the bill. Adding 75 would charge the starting cost again.`,
      },
    ],
  },
  [r`How do you read $f(x)$, and what does it mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Someone writes $g(4) = 9$ on the board. Which part is the input of the function?`,
        options: [r`The letter $g$`, r`The number 9`, r`The number 4`, r`The number 36`],
        correctAnswer: 2,
        explanation: r`The input is the number inside the parentheses, which is 4. The 9 is the output and $g$ is the name of the function. The number 36 comes from multiplying 4 and 9, but this notation does not mean multiply.`,
      },
      {
        question: r`A classmate sees $f(2) = 10$ and says that $f$ must be 5, because $5 \times 2 = 10$. What is the mistake?`,
        options: [r`$f$ is the output of the rule, so $f$ should be 10`, r`$f$ is the name of a rule, not a number to multiply`, r`$f$ is the input of the rule, so $f$ should be 2`, r`$f$ is a number to add, so $f$ should be 8`],
        correctAnswer: 1,
        explanation: r`In $f(2) = 10$, the letter $f$ names the rule, 2 is the input and 10 is the output. Nothing is being multiplied or added. The output is all of $f(2)$, not $f$ alone, and the input is the number in the parentheses.`,
      },
    ],
  },
  [r`If $f(x) = 2x + 5$, what is $f(3)$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Find the output of $f(x) = 6x + 2$ when the input is 4.`,
        options: [r`66`, r`12`, r`36`, r`26`],
        correctAnswer: 3,
        explanation: r`Put in 4: $6(4) + 2 = 24 + 2 = 26$. Adding all the numbers gives 12. Adding first gives $6 \times 6 = 36$. Writing $6x$ as 64 gives 66, but $6x$ means 6 times 4.`,
      },
      {
        question: r`A babysitter earns $p(h) = 10h + 5$ dollars for $h$ hours of work. How many dollars does she earn for 3 hours?`,
        options: [r`35`, r`18`, r`45`, r`80`],
        correctAnswer: 0,
        explanation: r`Put in 3: $10(3) + 5 = 30 + 5 = 35$. Adding all the numbers gives 18. Adding first gives $10 \times 8 = 80$. Getting 45 comes from counting the 5 three times, but it is added only once.`,
      },
      {
        question: r`A plant is $h(x) = 2x + 4$ inches tall after $x$ weeks. After how many weeks is it 18 inches tall?`,
        options: [r`11`, r`7`, r`40`, r`14`],
        correctAnswer: 1,
        explanation: r`The output is 18, so $2x + 4 = 18$, which means $2x = 14$ and $x = 7$. Stopping at 14 forgets to divide by 2. Using 18 as the input gives 40. Adding 4 instead of subtracting it gives 11.`,
      },
      {
        question: r`A tank holds $w(x) = 50 - 5x$ gallons of water after $x$ minutes. How many gallons are left after 6 minutes?`,
        options: [r`39`, r`270`, r`20`, r`30`],
        correctAnswer: 2,
        explanation: r`Put in 6: $50 - 5(6) = 50 - 30 = 20$. The 30 is the water that drained out, not the water left. Subtracting 5 and then 6 gives 39. Subtracting first gives $45 \times 6 = 270$.`,
      },
      {
        question: r`For the rule $f(x) = 3x + 8$, how much bigger is $f(4)$ than $f(2)$?`,
        options: [r`3`, r`20`, r`2`, r`6`],
        correctAnswer: 3,
        explanation: r`$f(4) = 12 + 8 = 20$ and $f(2) = 6 + 8 = 14$, so the difference is 6. The 2 is how far apart the inputs are. The 3 is the change for just one step, and 20 is $f(4)$ itself.`,
      },
      {
        question: r`A rule is $f(x) = 5x + b$, and $f(2) = 13$. What is the value of $b$?`,
        options: [r`8`, r`23`, r`3`, r`10`],
        correctAnswer: 2,
        explanation: r`Put in 2: $5(2) + b = 13$, so $10 + b = 13$ and $b = 3$. The 10 is only the $5x$ part. Getting 8 comes from subtracting 5 without multiplying it by 2. Getting 23 comes from adding 10 and 13.`,
      },
    ],
  },
  [r`What does slope mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For a straight-line function, input 1 gives 5, input 2 gives 9, and input 3 gives 13. What is the slope?`,
        options: [r`1`, r`4`, r`13`, r`5`],
        correctAnswer: 1,
        explanation: r`The slope is how much the output changes when the input goes up by one: from 5 to 9 is 4, and from 9 to 13 is 4. The 1 is the change in the input. The 5 and the 13 are outputs, not changes.`,
      },
      {
        question: r`The height of a candle is $h(x) = 10 - 2x$ inches after $x$ hours. What does the slope of $-2$ mean?`,
        options: [r`The candle gets 2 inches shorter each hour`, r`The candle is 2 inches tall at the start`, r`The candle burns out after just 2 hours`, r`The candle gets 2 inches taller each hour`],
        correctAnswer: 0,
        explanation: r`The slope is the change in height for each hour, and the negative sign means the height goes down. So the candle loses 2 inches each hour. It starts at 10 inches, not 2, and after 2 hours it is still 6 inches tall.`,
      },
    ],
  },
}
