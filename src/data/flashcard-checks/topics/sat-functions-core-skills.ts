import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-functions-core-skills`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What is a function?`]: {
    question: r`A snack machine has buttons numbered 1 to 9. The button is the input and the snack is the output. Which machine works like a function?`,
    options: [r`Button 4 gives pretzels every time it is pressed`, r`Button 4 gives a surprise snack that keeps changing`, r`Button 4 gives pretzels on Monday and chips on Friday`, r`Button 4 gives pretzels one time and gum the next`],
    correctAnswer: 0,
    explanation: r`In a function, the same input always gives the same output, so button 4 must give the same snack every time. The other three machines give different snacks for the same button, which breaks the rule.`,
  },
  [r`What does it mean to evaluate $f(3)$?`]: {
    question: r`Maya wants to evaluate $f(5)$ for the rule $f(x) = 2x + x$. Which line shows the correct first step?`,
    options: [r`$2(5) + 5$`, r`$5(2x + x)$`, r`$2(5) + x$`, r`$2x + x + 5$`],
    correctAnswer: 0,
    explanation: r`To evaluate $f(5)$, put 5 in for every $x$, which gives $2(5) + 5$. The line $2(5) + x$ misses the second $x$. The other two lines multiply the rule by 5 or add 5 to it instead of replacing $x$.`,
  },
  [r`In $f(x) = 2x + 5$, why do you multiply before you add?`]: {
    question: r`A taxi ride costs 4 dollars to start, plus 3 dollars for each mile. A 2-mile ride costs $4 + 3 \times 2$ dollars. How many dollars is that?`,
    options: [r`24`, r`10`, r`9`, r`14`],
    correctAnswer: 1,
    explanation: r`Multiply first: $3 \times 2 = 6$, then $4 + 6 = 10$. Adding first gives $7 \times 2 = 14$. Adding all three numbers gives 9, and multiplying all three gives 24.`,
  },
  [r`What is the y-intercept of a function?`]: {
    question: r`A pool is being filled. The depth of the water, in inches, after $x$ hours is $f(x) = 4x + 10$. What does the y-intercept tell you?`,
    options: [r`The water was 4 inches deep at the start`, r`The water rises by 10 inches every hour`, r`The water was 10 inches deep at the start`, r`The pool takes 10 hours to fill to the top`],
    correctAnswer: 2,
    explanation: r`The y-intercept is the output when the input is zero: $f(0) = 10$, the depth at the start. The water rises 4 inches each hour, not 10. The 10 is a depth, not a time, and the 4 is the rate, not the starting depth.`,
  },
  [r`In a cost function like $C(m) = 20m + 30$, what do the two numbers represent?`]: {
    question: r`A gym charges $C(m) = 15m + 40$ dollars for $m$ months. Which statement is true?`,
    options: [r`Joining costs 55 dollars, and each month costs 0 dollars`, r`Joining costs 40 dollars, and each month costs 15 dollars`, r`Joining costs 0 dollars, and each month costs 55 dollars`, r`Joining costs 15 dollars, and each month costs 40 dollars`],
    correctAnswer: 1,
    explanation: r`The 15 is multiplied by the number of months, so it is the cost per month. The 40 stands alone, so it is paid once at the start. Swapping the two numbers is the common mistake, and adding them to get 55 mixes a monthly cost with a one-time cost.`,
  },
  [r`How do you read $f(x)$, and what does it mean?`]: {
    question: r`The function $T(x)$ gives the temperature in degrees at hour $x$. What does $T(5) = 60$ mean?`,
    options: [r`At hour 60, the temperature is 5 degrees`, r`Multiplying $T$ by 5 gives 60 degrees`, r`At hour 5, the temperature is 60 degrees`, r`The temperature rose 60 degrees in 5 hours`],
    correctAnswer: 2,
    explanation: r`The number in the parentheses is the input (the hour), and the number after the equals sign is the output (the temperature). Reading it as hour 60 swaps them. $T(5)$ is not multiplication, and 60 is the temperature at that hour, not how much it rose.`,
  },
  [r`If $f(x) = 2x + 5$, what is $f(3)$?`]: {
    question: r`A pizza with $x$ toppings costs $f(x) = 2x + 9$ dollars. What does a pizza with 3 toppings cost, in dollars?`,
    options: [r`32`, r`14`, r`24`, r`15`],
    correctAnswer: 3,
    explanation: r`Put in 3: $2(3) + 9 = 6 + 9 = 15$. Adding $2 + 3 + 9$ gives 14. Adding first gives $2 \times 12 = 24$. Writing $2x$ as the number 23 gives 32, but $2x$ means 2 times $x$.`,
  },
  [r`What does slope mean?`]: {
    question: r`The money in a savings account is $S(w) = 12w + 30$ dollars after $w$ weeks. What does the slope tell you about the account?`,
    options: [r`It had 12 dollars in it at the start`, r`It grows by 30 dollars every week`, r`It takes 12 weeks to reach 30 dollars`, r`It grows by 12 dollars every week`],
    correctAnswer: 3,
    explanation: r`The slope is the number multiplied by $w$, so the money goes up 12 dollars each time one week passes. The 30 is the amount at the start, not the weekly change. The 12 is a change per week, not a starting amount or a number of weeks.`,
  },
}
