import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-percents-variation-mixtures`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`Percent change formula?`]: {
    question: r`A club had $250$ members last year and has $200$ members this year. What is the percent change in membership from last year to this year?`,
    options: [r`A decrease of $25\%$`, r`A decrease of $20\%$`, r`A decrease of $50\%$`, r`An increase of $20\%$`],
    correctAnswer: 1,
    explanation: r`Percent change is $\frac{\text{new} - \text{original}}{\text{original}} = \frac{200 - 250}{250} = -0.20$, a decrease of $20\%$. A decrease of $25\%$ divides by the new value, $200$. A decrease of $50\%$ reports the change in members as if it were a percent, and an increase of $20\%$ subtracts in the wrong order.`,
  },
  [r`What is the difference between 'A is 20% of B' and 'A is 20% more than B'?`]: {
    question: r`Rina's quiz score, $R$, is $25\%$ more than Sam's quiz score, $S$. Which equation shows this relationship?`,
    options: [r`$R = 0.25S$`, r`$S = 1.25R$`, r`$R = S + 0.25$`, r`$R = 1.25S$`],
    correctAnswer: 3,
    explanation: r`"$25\%$ more than $S$" means all of $S$ plus another $0.25S$, so $R = 1.25S$. The equation $R = 0.25S$ says Rina's score is $25\%$ OF Sam's, which makes it smaller. $S = 1.25R$ swaps the two people, and $R = S + 0.25$ adds the number $0.25$ instead of $25\%$ of $S$.`,
  },
  [r`After a 15% discount, a laptop costs 680 dollars. What was the original price?`]: {
    question: r`After a $30\%$ discount, a tent costs 252 dollars. What was the price of the tent before the discount?`,
    options: [r`360.00 dollars`, r`327.60 dollars`, r`840.00 dollars`, r`282.00 dollars`],
    correctAnswer: 0,
    explanation: r`The sale price is $70\%$ of the original, so the original is $\frac{252}{0.70} = 360$ dollars. The value 327.60 adds $30\%$ of the sale price, $252 \times 1.30$, but the discount was taken from the original price. The value 840 divides by $0.30$ instead of $0.70$, and 282 adds 30 dollars instead of working with a percent.`,
  },
  [r`A price rises from 80 dollars to 100 dollars. Why is that a 25% increase, when falling from 100 dollars back to 80 dollars is only a 20% decrease?`]: {
    question: r`A share of stock falls from 50 dollars to 40 dollars, a $20\%$ decrease. What percent increase would bring the share from 40 dollars back to 50 dollars?`,
    options: [r`$20\%$`, r`$10\%$`, r`$25\%$`, r`$80\%$`],
    correctAnswer: 2,
    explanation: r`Percent change divides by the starting value, which is now 40 dollars: $\frac{10}{40} = 25\%$. Answering $20\%$ assumes the same percent undoes the drop, which divides by 50, the wrong starting value. Answering $10\%$ reports the 10 dollar change as a percent, and $80\%$ is 40 as a percent of 50, not a change.`,
  },
  [r`An investment of 1,000 dollars rises 10% one year and falls 10% the next. What is it worth, and why isn't it back to 1,000 dollars?`]: {
    question: r`A monthly rent of 800 dollars is lowered by $25\%$. A year later the lowered rent is raised by $25\%$. What is the rent after the raise?`,
    options: [r`800 dollars`, r`600 dollars`, r`1,000 dollars`, r`750 dollars`],
    correctAnswer: 3,
    explanation: r`Multiply the factors: $800(0.75)(1.25) = 600(1.25) = 750$ dollars. The raise is $25\%$ of the smaller amount, 600 dollars, so it adds back less than the cut removed. Answering 800 dollars cancels the two percents, 600 dollars stops after the cut, and 1,000 dollars applies only the raise to the original rent.`,
  },
  [r`A 45-dollar shirt is 20% off, and 8% sales tax is applied after the discount. What single expression gives the total cost?`]: {
    question: r`A restaurant meal costs 60 dollars. A coupon takes $10\%$ off, and then a $20\%$ tip is added to the reduced amount. Which expression gives the total paid, in dollars?`,
    options: [r`$60(0.90)(1.20)$`, r`$60(0.90 + 0.20)$`, r`$60(0.10)(1.20)$`, r`$60(0.90)(0.20)$`],
    correctAnswer: 0,
    explanation: r`Each change is one multiplier: the coupon keeps $0.90$ of the price and the tip multiplies by $1.20$, so the total is $60(0.90)(1.20)$. The expression $60(0.90 + 0.20)$ nets the two percents into one $10\%$ increase of the full price. Using $0.10$ gives the amount taken off instead of the amount left, and using $0.20$ gives only the tip.`,
  },
  [r`How do you find a percent OF a number, and how do you find what percent one number is of another?`]: {
    question: r`A store sold $60$ umbrellas on Monday, which was $15\%$ of the umbrellas it had in stock that morning. How many umbrellas did it have in stock that morning?`,
    options: [r`$900$`, r`$9$`, r`$400$`, r`$69$`],
    correctAnswer: 2,
    explanation: r`The $60$ umbrellas are $15\%$ of the stock, so the stock is $60 \div 0.15 = 400$. Answering $9$ multiplies, finding $15\%$ of $60$, which would be right only if $60$ were the whole. Answering $900$ multiplies $60$ by $15$ without converting the percent, and $69$ increases $60$ by $15\%$.`,
  },
  [r`What single multiplier gives a $15\%$ increase? A $15\%$ decrease?`]: {
    question: r`A town uses $5{,}000$ kiloliters of water this year, and its use is expected to be $6\%$ lower next year. Which expression gives the expected use next year, in kiloliters?`,
    options: [r`$5{,}000(0.06)$`, r`$5{,}000(0.94)$`, r`$5{,}000(1.06)$`, r`$5{,}000(0.40)$`],
    correctAnswer: 1,
    explanation: r`A $6\%$ decrease keeps $100\% - 6\% = 94\%$ of the amount, so the multiplier is $0.94$. Multiplying by $0.06$ gives only the amount of the decrease, not what is left. The multiplier $1.06$ is a $6\%$ increase, and $0.40$ comes from writing $6\%$ as $0.6$ instead of $0.06$.`,
  },
  [r`Two discounts were applied one after the other and you know the FINAL price. How do you find the original?`]: {
    question: r`A couch is marked $50\%$ off, and then a further $20\%$ is taken off the reduced price. The final price is 60 dollars. What was the original price of the couch?`,
    options: [r`200 dollars`, r`102 dollars`, r`108 dollars`, r`150 dollars`],
    correctAnswer: 3,
    explanation: r`The combined multiplier is $0.50 \times 0.80 = 0.40$, so the original price is $60 \div 0.40 = 150$ dollars. Answering 200 dollars adds the discounts to get $70\%$ off and divides by $0.30$. Answering 108 dollars multiplies $60$ by $1.50$ and $1.20$, and 102 dollars multiplies by $1.70$: neither undoes a discount, because the discounts were taken from the larger earlier prices.`,
  },
  [r`What do direct variation and inverse variation look like as equations?`]: {
    question: r`A table gives three pairs of values $(x, y)$: $(2, 18)$, $(3, 12)$ and $(6, 6)$. Which description fits all three pairs?`,
    options: [r`Direct variation, $y = 9x$`, r`Inverse variation, $y = \frac{36}{x}$`, r`Direct variation, $y = 36x$`, r`Inverse variation, $y = \frac{9}{x}$`],
    correctAnswer: 1,
    explanation: r`The product $xy$ is $36$ for every pair ($2 \times 18$, $3 \times 12$, $6 \times 6$), so $y$ varies inversely with $x$ and $y = \frac{36}{x}$. In a direct variation $\frac{y}{x}$ would be constant, but it is $9$, then $4$, then $1$, so neither direct equation fits. The equation $y = \frac{9}{x}$ uses the ratio $\frac{18}{2}$ as the constant instead of the product.`,
  },
  [r`Two solutions of different strengths are mixed to make a target strength. What equation do you write?`]: {
    question: r`A cook mixes $x$ liters of a drink that is $10\%$ juice with enough of a drink that is $60\%$ juice to make $40$ liters of a drink that is $25\%$ juice. Which equation can be solved for $x$?`,
    options: [r`$0.10x + 0.60(40 - x) = 10$`, r`$0.10x + 0.60(40 - x) = 25$`, r`$0.10x + 0.60(40 + x) = 10$`, r`$10x + 60(40 - x) = 0.25$`],
    correctAnswer: 0,
    explanation: r`Juice in equals juice out: the second drink is $40 - x$ liters, and the mixture holds $0.25 \times 40 = 10$ liters of juice, so $0.10x + 0.60(40 - x) = 10$. Setting the sum equal to $25$ uses the target percent instead of the amount of juice. Writing $40 + x$ makes the total more than $40$ liters, and $10x + 60(40 - x) = 0.25$ mixes whole-number percents on one side with a decimal on the other.`,
  },
  [r`A store marks an item up from its cost, then discounts the marked price. How do you find the profit as a percent of cost?`]: {
    question: r`A store buys a lamp for 40 dollars, marks the price up by $75\%$, and then sells the lamp at $20\%$ off the marked price. The store's profit is what percent of its cost?`,
    options: [r`$55\%$`, r`$16\%$`, r`$40\%$`, r`$140\%$`],
    correctAnswer: 2,
    explanation: r`The selling price is $40 \times 1.75 \times 0.80 = 56$ dollars, so the profit is $16$ dollars and $\frac{16}{40} = 40\%$ of cost. Answering $55\%$ subtracts the percents, $75 - 20$, but the discount is taken from the higher marked price. Answering $16\%$ reports the profit in dollars as a percent, and $140\%$ is the selling price as a percent of cost, without subtracting the cost.`,
  },
}
