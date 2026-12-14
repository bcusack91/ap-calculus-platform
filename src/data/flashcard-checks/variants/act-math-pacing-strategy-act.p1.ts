import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-math-pacing-strategy-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`First pass on ACT Math: you have read a question twice, or spent about 90 seconds, and still have no plan. What do you do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`It is minute 48 of a 50-minute math test. Sam has three circled questions left and cannot solve any of them in the time remaining. What should Sam do?`,
        options: [r`Leave all three blank to avoid losing points`, r`Work the first one until time runs out`, r`Recheck earlier answers and skip the three`, r`Bubble a guess on each of the three now`],
        correctAnswer: 3,
        explanation: r`A wrong answer costs nothing, so every blank is a lost chance: bubble a guess on all three before time is called. Leaving them blank to "avoid losing points" misreads the scoring. Working only the first one, or rechecking old answers, still leaves blanks behind.`,
      },
      {
        question: r`On the second pass, Mia has three circled questions: 12, which she had half solved; 27, for which she had a plan but ran out of time; and 38, which she never understood. In which order should she take them?`,
        options: [r`12, then 27, then 38`, r`38, then 27, then 12`, r`38, then 12, then 27`, r`27, then 38, then 12`],
        correctAnswer: 0,
        explanation: r`The second pass goes easiest first, so the half-solved 12 and the planned 27 come before 38, which she never understood. Any order that puts 38 early spends the last minutes on the question least likely to pay off. Starting with 38 or putting it in the middle can leave the two nearly finished questions unanswered.`,
      },
    ],
  },
  [r`ACT Math gives 45 questions in 50 minutes. About how long is that per question, and which question should you have reached by minutes 19, 31 and 43?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The pacing checkpoints on a 45-question, 50-minute math test put question 20 at minute 19. Ana finishes question 20 at minute 25. How many minutes behind that checkpoint is she?`,
        options: [r`5`, r`6`, r`25`, r`20`],
        correctAnswer: 1,
        explanation: r`The checkpoint is minute 19, so finishing at minute 25 is $25 - 19 = 6$ minutes behind. 5 measures from minute 20, treating the question number as the minute. 25 is her finishing time and 20 is the question number, neither of which is the gap.`,
      },
      {
        question: r`Jo finishes question 30 exactly 31 minutes into a 50-minute, 45-question test. If Jo spreads the remaining time evenly over the last 15 questions, about how many seconds does each one get?`,
        options: [r`67`, r`60`, r`38`, r`76`],
        correctAnswer: 3,
        explanation: r`Jo has $50 - 31 = 19$ minutes, or 1,140 seconds, for 15 questions: $1{,}140 \div 15 = 76$ seconds each. 67 is the average for the whole test. 60 assumes only 15 minutes are left, and 38 spreads the 1,140 seconds over 30 questions.`,
      },
      {
        question: r`To keep the last 5 minutes of a 50-minute, 45-question math test for circled questions, Rosa plans to finish a first pass of all 45 in the first 45 minutes. How many seconds per question is that?`,
        options: [r`67`, r`54`, r`60`, r`73`],
        correctAnswer: 2,
        explanation: r`45 minutes is 2,700 seconds, and $2{,}700 \div 45 = 60$ seconds per question. 67 ignores the 5 minutes set aside, and 54 divides 2,700 by 50 instead of by the 45 questions. 73 uses 55 minutes, adding the 5 minutes instead of setting them aside.`,
      },
      {
        question: r`With 9 minutes left on a math test, Rae has 6 circled questions to revisit. If she splits the time evenly, how many seconds can she give each question?`,
        options: [r`90`, r`40`, r`54`, r`67`],
        correctAnswer: 0,
        explanation: r`9 minutes is 540 seconds, and $540 \div 6 = 90$ seconds per question. 40 divides the other way ($6 \times 60 \div 9$), and 54 multiplies 9 by 6. 67 is the average pace for the whole test, not for the time Rae has left.`,
      },
      {
        question: r`Eli spends 90 seconds on each of the first 20 questions of a 45-question, 50-minute math test. When he finishes question 20, how many minutes behind the checkpoint of question 20 by minute 19 is he?`,
        options: [r`30`, r`19`, r`10`, r`11`],
        correctAnswer: 3,
        explanation: r`20 questions at 90 seconds is 1,800 seconds, or 30 minutes, and the checkpoint is minute 19, so he is $30 - 19 = 11$ minutes behind. 30 is the minute he finishes, a partial answer, and 19 is the checkpoint itself. 10 measures from minute 20 instead of minute 19.`,
      },
      {
        question: r`The checkpoints give the first 30 questions of a 50-minute math test 31 minutes and the last 15 questions 19 minutes. About how many more seconds per question does each of the last 15 get?`,
        options: [r`62`, r`14`, r`76`, r`9`],
        correctAnswer: 1,
        explanation: r`The first 30 get $1{,}860 \div 30 = 62$ seconds each, and the last 15 get $1{,}140 \div 15 = 76$ seconds each, a difference of 14 seconds. 62 and 76 are the two paces, not the difference the question asks for. 9 compares 76 with the overall average of 67 instead of with the first 30.`,
      },
    ],
  },
  [r`A rectangle problem asks for the area, and the width and length you find on the way are both answer choices. How do you avoid the partial answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Nia's book has 360 pages. She reads 85 pages on Monday and twice as many on Tuesday. How many pages remain unread?`,
        options: [r`170`, r`255`, r`105`, r`190`],
        correctAnswer: 2,
        explanation: r`She reads 85 and then 170, a total of 255 pages, so $360 - 255 = 105$ remain. 255 is the number read, the opposite of what "remain" asks for, and 170 is Tuesday's reading alone. 190 subtracts only Tuesday's 170 from 360.`,
      },
      {
        question: r`Lia jogs a 3-mile route to the park at 6 miles per hour and walks back the same way at 3 miles per hour. How many more minutes does the walk back take than the jog?`,
        options: [r`60`, r`90`, r`0.5`, r`30`],
        correctAnswer: 3,
        explanation: r`The jog takes $\frac{3}{6} = 0.5$ hour, or 30 minutes, and the walk takes 1 hour, or 60 minutes, so the walk takes 30 more minutes. 60 is the walking time and 90 is the total time, both found on the way. 0.5 is the difference in hours, not minutes.`,
      },
    ],
  },
  [r`The question gives $3x + 1 = 13$ and asks for the value of $3x - 5$. Do you solve for $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Given $3p + 2q = 11$, compute $12p + 8q - 5$ without finding $p$ or $q$.`,
        options: [r`44`, r`39`, r`6`, r`49`],
        correctAnswer: 1,
        explanation: r`$12p + 8q = 4(3p + 2q) = 44$, so $12p + 8q - 5 = 39$. 44 forgets to subtract the 5, and 49 adds it instead. 6 subtracts 5 from 11 without multiplying by 4 first.`,
      },
      {
        question: r`Two numbers satisfy $(x + y)^2 = 49$ and $xy = 6$. Find $x^2 + y^2$.`,
        options: [r`43`, r`61`, r`37`, r`55`],
        correctAnswer: 2,
        explanation: r`$(x + y)^2 = x^2 + 2xy + y^2$, so $x^2 + y^2 = 49 - 2(6) = 37$, with no need to find $x$ or $y$. 43 subtracts $xy$ once and forgets the 2. 61 adds $2xy$ instead of subtracting it, and 55 adds $xy$.`,
      },
      {
        question: r`The number $k$ satisfies $\frac{k}{4} - 3 = 5$. Find $\frac{k}{2}$ in as few steps as you can.`,
        options: [r`16`, r`32`, r`8`, r`4`],
        correctAnswer: 0,
        explanation: r`Add 3: $\frac{k}{4} = 8$, and $\frac{k}{2}$ is twice $\frac{k}{4}$, so it is 16. 32 is $k$ itself, one step too far. 8 is $\frac{k}{4}$, one step short, and 4 halves 8 instead of doubling it.`,
      },
      {
        question: r`Real numbers $x$ and $y$ satisfy $x^2 - y^2 = 45$ and $x - y = 5$. What does $x + y$ equal?`,
        options: [r`7`, r`40`, r`50`, r`9`],
        correctAnswer: 3,
        explanation: r`$x^2 - y^2 = (x + y)(x - y)$, so $45 = 5(x + y)$ and $x + y = 9$. 7 is $x$ alone ($x = 7$, $y = 2$), a partial answer. 40 subtracts 5 from 45 and 50 adds them, instead of dividing.`,
      },
      {
        question: r`A weight $w$ satisfies $0.4w = 6$. Find $1.2w$ without solving for $w$.`,
        options: [r`15`, r`18`, r`7.2`, r`2.4`],
        correctAnswer: 1,
        explanation: r`$1.2w$ is 3 times $0.4w$, so it is $3 \times 6 = 18$. 15 is $w$ itself, a stop short of the expression. 7.2 multiplies 6 by 1.2, and 2.4 multiplies 6 by 0.4, both treating 6 as $w$.`,
      },
      {
        question: r`Suppose $5^x = 4$. Evaluate $5^{x + 2}$ without finding $x$.`,
        options: [r`6`, r`16`, r`25`, r`100`],
        correctAnswer: 3,
        explanation: r`$5^{x + 2} = 5^x \cdot 5^2 = 4 \times 25 = 100$. 6 adds 2 to 4 as if the exponent rule were addition of results. 16 squares 4, and 25 is $5^2$ alone without the factor $5^x$.`,
      },
    ],
  },
  [r`1 yard = 3 feet. How many square feet are in 1 square yard, and how many cubic feet are in 1 cubic yard?`]: {
    kind: 'calc',
    more: [
      {
        question: r`How many square inches are in 2 square feet? (1 foot = 12 inches)`,
        options: [r`24`, r`288`, r`144`, r`576`],
        correctAnswer: 1,
        explanation: r`1 square foot is $12^2 = 144$ square inches, so 2 square feet is 288 square inches. 24 uses the length factor 12 instead of 144. 144 is only 1 square foot, and 576 squares the 2 as well as the 12.`,
      },
      {
        question: r`A sandbox holds 54 cubic feet of sand. How many cubic yards of sand is that? (1 yard = 3 feet)`,
        options: [r`18`, r`6`, r`1,458`, r`2`],
        correctAnswer: 3,
        explanation: r`1 cubic yard is $3^3 = 27$ cubic feet, so $54 \div 27 = 2$ cubic yards. 18 divides by 3, the length factor, and 6 divides by 9, the area factor. 1,458 multiplies by 27 instead of dividing.`,
      },
      {
        question: r`Square tiles 20 centimeters on a side cover a floor of 6 square meters with no gaps. How many tiles are needed? (1 meter = 100 centimeters)`,
        options: [r`1.5`, r`15`, r`150`, r`1,500`],
        correctAnswer: 2,
        explanation: r`1 square meter is $100^2 = 10{,}000$ square centimeters, so the floor is 60,000 square centimeters, and each tile is 400, so $60{,}000 \div 400 = 150$ tiles. 1.5 uses 100 square centimeters per square meter, the length factor. 15 and 1,500 put the decimal point in the wrong place, and a quick estimate rules them out.`,
      },
      {
        question: r`A hose fills a pit at 3 cubic feet per minute. How many minutes does it take to fill a pit that holds 2 cubic yards? (1 yard = 3 feet)`,
        options: [r`18`, r`6`, r`2`, r`54`],
        correctAnswer: 0,
        explanation: r`2 cubic yards is $2 \times 27 = 54$ cubic feet, and $54 \div 3 = 18$ minutes. 6 converts with 9, the area factor, and 2 converts with 3, the length factor. 54 is the volume in cubic feet, a partial answer.`,
      },
      {
        question: r`Every length on a model ship is $\frac{1}{10}$ of the matching length on the real ship. The real ship's hull holds how many times the volume of the model's hull?`,
        options: [r`10`, r`100`, r`30`, r`1,000`],
        correctAnswer: 3,
        explanation: r`Volumes scale by the length factor cubed: $10^3 = 1{,}000$. 10 is the length factor and 100 is the area factor. 30 multiplies the factor by 3 instead of cubing it.`,
      },
      {
        question: r`Sod costs 3 dollars per square foot. What does sod for a lawn of 10 square yards cost, in dollars? (1 yard = 3 feet)`,
        options: [r`90`, r`270`, r`30`, r`810`],
        correctAnswer: 1,
        explanation: r`10 square yards is $10 \times 9 = 90$ square feet, and $90 \times 3 = 270$ dollars. 90 converts with the length factor 3 (30 square feet at 3 dollars). 30 never converts, and 810 uses 27, the volume factor.`,
      },
    ],
  },
  [r`A question asks which choice is NOT a solution (or uses EXCEPT or LEAST). How do you work it, and what is the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Three of these expressions equal $2(x + 3)$ for every $x$. Which one does NOT?`,
        options: [r`$2x + 6$`, r`$2x + 3$`, r`$2(3 + x)$`, r`$x + x + 6$`],
        correctAnswer: 1,
        explanation: r`Test each against $2x + 6$: $2(3 + x)$ only reorders the sum, and $x + x + 6$ splits $2x$ into two copies, so both pass, as does $2x + 6$ itself. $2x + 3$ fails because the 2 was not distributed to the 3. Picking any of the others answers as if the NOT were missing.`,
      },
      {
        question: r`On a question asking which choice is NOT a solution, Ty tests the first choice and finds that it IS a solution. What should Ty do next?`,
        options: [r`Cross it out and test the next choice`, r`Bubble it, since it passed the test`, r`Assume the other three all fail the test`, r`Skip the question, since it has no answer`],
        correctAnswer: 0,
        explanation: r`In a NOT question, three choices pass and the answer is the one that fails, so a choice that passes is crossed out and the testing goes on. Bubbling it is the classic trap of answering as if the NOT were missing. Only one choice fails, so the other three cannot all fail, and nothing suggests the question lacks an answer.`,
      },
    ],
  },
  [r`The choices are plain numbers and the question asks for one value, such as how many adult tickets were sold. What is the backsolving method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A farm has only chickens and goats, with 40 heads and 112 legs in all. How many goats are on the farm?`,
        options: [r`12`, r`20`, r`24`, r`16`],
        correctAnswer: 3,
        explanation: r`Test a middle choice, 20 goats: $80 + 2(20) = 120$ legs, too many, so there are fewer goats. Test 16: $64 + 2(24) = 112$, a match. 24 is the number of chickens, a partial answer, and 12 goats give $48 + 56 = 104$ legs, too few.`,
      },
      {
        question: r`For which of these questions is backsolving the best first move?`,
        options: [r`Number of dimes in a jar; choices 8, 11, 14, 17`, r`Cost in terms of $n$ and $p$; choices in $n$ and $p$`, r`Slope of the line through $(1, 4)$ and $(3, 10)$`, r`Which statement must be true when $x$ is negative`],
        correctAnswer: 0,
        explanation: r`Backsolving fits when the choices are plain numbers and the question asks for one value, like a count of dimes. Choices written in $n$ and $p$ call for plugging in numbers, and so does a "must be true" question. The slope is quicker to compute directly from the two points.`,
      },
    ],
  },
  [r`The choices are solution sets for an equation with a square root, such as $\sqrt{x + 12} = x$. Why test each value in the original equation?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Clearing the denominators in $\frac{x^2}{x - 3} = \frac{9}{x - 3}$ gives $x^2 = 9$. Which values of $x$ satisfy the original equation?`,
        options: [r`$3$ only`, r`$-3$ and $3$`, r`$-3$ only`, r`No value of $x$`],
        correctAnswer: 2,
        explanation: r`$x^2 = 9$ gives 3 and $-3$, but $x = 3$ makes both denominators zero, so it cannot satisfy the original. $x = -3$ gives $\frac{9}{-6}$ on both sides, so it works. Keeping both skips the check, keeping only 3 keeps the impossible value, and "no value" throws out the true one.`,
      },
      {
        question: r`Isolating the root in $x + \sqrt{x} = 12$ and squaring gives $x^2 - 25x + 144 = 0$, with roots 9 and 16. What is the solution set of the original equation?`,
        options: [r`$\{9, 16\}$`, r`$\{16\}$`, r`$\{3, 4\}$`, r`$\{9\}$`],
        correctAnswer: 3,
        explanation: r`Test in the original: $9 + \sqrt{9} = 12$ works, but $16 + \sqrt{16} = 20$, so 16 is extraneous, created by squaring. $\{9, 16\}$ skips the check, and $\{16\}$ keeps the wrong root. $\{3, 4\}$ lists the square roots of the two values instead of the values themselves.`,
      },
    ],
  },
  [r`The choices contain variables, or the question says 'in terms of'. How do you plug in numbers, and which numbers do you avoid?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A question about positive numbers $x$ and $y$, with $x > y$, uses the number 4 in its stem and has variables in its answer choices. Which pair is the best to plug in?`,
        options: [r`$x = 4$, $y = 2$`, r`$x = 3$, $y = 3$`, r`$x = 5$, $y = 2$`, r`$x = 1$, $y = 0$`],
        correctAnswer: 2,
        explanation: r`$x = 5$ and $y = 2$ obey the conditions and avoid 0, 1 and the 4 already in the problem. $x = 4$ reuses a number from the stem, which can make a wrong choice match by accident. $x = y = 3$ breaks $x > y$ and gives two variables the same value, and $y = 0$ is not positive.`,
      },
      {
        question: r`A jacket costs $d$ dollars. It is marked 25% off, and then a 6-dollar coupon is taken off the sale price. Which expression gives the final price, in dollars?`,
        options: [r`$0.25d - 6$`, r`$0.75(d - 6)$`, r`$0.75d + 6$`, r`$0.75d - 6$`],
        correctAnswer: 3,
        explanation: r`Pick $d = 40$: the sale price is 30 and the coupon leaves 24, and $0.75(40) - 6 = 24$. $0.25d - 6 = 4$ uses the discount instead of the price that remains. $0.75(d - 6) = 25.5$ takes the coupon off before the discount, and $0.75d + 6 = 36$ adds the coupon.`,
      },
    ],
  },
  [r`A price is raised 20% and then cut 20%. What is the overall change, and what number do you start with?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A bookstore lowers the price of a calendar from 60 dollars to 45 dollars. By what percent was the price reduced?`,
        options: [r`33.3%`, r`15%`, r`25%`, r`75%`],
        correctAnswer: 2,
        explanation: r`The drop is 15 dollars, measured from the original 60: $\frac{15}{60} = 25\%$. 33.3% divides by the new price of 45. 15% reads the 15-dollar drop as a percent, and 75% is the new price as a percent of the old one.`,
      },
      {
        question: r`A car loses 20% of its value each year. After two years, its value is what percent of its original value?`,
        options: [r`60%`, r`64%`, r`36%`, r`40%`],
        correctAnswer: 1,
        explanation: r`Start at 100: after one year it is 80, and 20% of 80 is 16, so after two years it is 64, or 64% of the original. 60% subtracts 20 twice from 100, as if both drops were taken of the original. 36% is the total loss, and 40% is the loss if the percents simply added.`,
      },
      {
        question: r`After a 25% price increase, a bike helmet costs 50 dollars. What was the price, in dollars, before the increase?`,
        options: [r`37.50`, r`62.50`, r`25`, r`40`],
        correctAnswer: 3,
        explanation: r`The new price is 125% of the old one, so the old price is $50 \div 1.25 = 40$; check: 25% of 40 is 10, and $40 + 10 = 50$. 37.50 takes 25% of 50, but the increase was measured from the old price. 62.50 adds 25% instead, and 25 subtracts 25 dollars.`,
      },
      {
        question: r`A shirt is sold at 20% off, and then a 5% sales tax is added to the sale price. The final price is what percent of the original price?`,
        options: [r`84%`, r`85%`, r`76%`, r`80%`],
        correctAnswer: 0,
        explanation: r`Start at 100: 20% off gives 80, and 5% tax on 80 is 4, so the final price is 84, or 84% of the original. 85% adds and subtracts the percents from 100. 76% treats the tax as a further 5% off, and 80% leaves the tax out.`,
      },
      {
        question: r`In a class, 60% of the students are girls, and 25% of the girls play chess. What percent of the whole class is girls who play chess?`,
        options: [r`35%`, r`85%`, r`15%`, r`25%`],
        correctAnswer: 2,
        explanation: r`Start with 100 students: 60 are girls, and 25% of 60 is 15, so 15% of the class is girls who play chess. 35% subtracts the percents and 85% adds them. 25% is the share of the girls, not of the whole class.`,
      },
      {
        question: r`A shop's sales rose 20% from February to March and then 25% from March to April. By what percent did sales grow from February to April?`,
        options: [r`45%`, r`150%`, r`25%`, r`50%`],
        correctAnswer: 3,
        explanation: r`Start at 100: March sales are 120, and 25% of 120 is 30, so April sales are 150, a 50% increase. 45% adds the two percents, ignoring that the second rise is taken of the larger number. 150% is April's sales as a percent of February's, and 25% is the April rise alone.`,
      },
    ],
  },
  [r`If $0 < x < 1$, which is greatest: $x$, $x^2$, $x^3$ or $\sqrt{x}$? How do you decide fast?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Real numbers $x$ and $y$ satisfy $x > y$. Which inequality holds for every such pair?`,
        options: [r`$x^2 > y^2$`, r`$x > 2y$`, r`$x - y > 0$`, r`$xy > 0$`],
        correctAnswer: 2,
        explanation: r`Subtracting $y$ from both sides of $x > y$ gives $x - y > 0$, so it always holds. Try a negative to break the others: $x = 1$, $y = -2$ gives $x^2 = 1 < 4$, and $x = 1$, $y = -1$ gives $xy = -1$. A large pair such as $x = 3$, $y = 2$ breaks $x > 2y$.`,
      },
      {
        question: r`Pick a test value to decide: for a number $x$ strictly between 0 and 1, which of these expressions is smallest?`,
        options: [r`$x$`, r`$x^2$`, r`$2x$`, r`$1/x$`],
        correctAnswer: 1,
        explanation: r`Try $x = \frac{1}{2}$: $x = 0.5$, $x^2 = 0.25$, $2x = 1$ and $\frac{1}{x} = 2$, so $x^2$ is smallest. Squaring a number between 0 and 1 makes it smaller, so $x^2$ beats $x$ itself. Doubling and taking the reciprocal both make it larger.`,
      },
    ],
  },
  [r`The choices are 2, 20, 200 and 2,000. What do you do before you compute?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Pipe A alone fills a tank in 6 hours, and pipe B alone fills it in 3 hours. Without solving, which choice could be the time for both pipes working together?`,
        options: [r`4.5 hours`, r`9 hours`, r`2 hours`, r`3 hours`],
        correctAnswer: 2,
        explanation: r`Two pipes together finish faster than either one alone, so the time must be under 3 hours, and only 2 hours fits (indeed $\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$ tank per hour). 4.5 hours averages the two times, and 9 hours adds them. 3 hours is pipe B alone, which ignores pipe A's help.`,
      },
      {
        question: r`A driver covers part of a trip at 40 miles per hour and the rest at 70 miles per hour. Which choice could be the average speed for the whole trip, in miles per hour?`,
        options: [r`55`, r`35`, r`110`, r`75`],
        correctAnswer: 0,
        explanation: r`An average lies between the smallest and largest values, so it must be between 40 and 70, and only 55 fits. 35 is below the slower speed and 75 is above the faster one. 110 adds the two speeds.`,
      },
    ],
  },
  [r`You type $8 + 12 \div 7 - 2$ for $\frac{8 + 12}{7 - 2}$, type $-3^2$ for $(-3)^2$, and get about $-39.5$ for $40 \sin 30^{\circ}$. What fixes each?`]: {
    kind: 'concept',
    more: [
      {
        question: r`To evaluate $x^2 - 3x$ at $x = -4$, Tara types $-4^2 - 3(-4)$ with no parentheses around the first $-4$. What is the correct value of the expression?`,
        options: [r`$-4$`, r`$28$`, r`$4$`, r`$-28$`],
        correctAnswer: 1,
        explanation: r`$(-4)^2 = 16$ and $-3(-4) = 12$, so the value is 28. Tara's entry squares only the 4 and then negates it, giving $-16 + 12 = -4$. 4 comes from $16 - 12$, a sign error on $-3x$, and $-28$ negates the whole answer.`,
      },
      {
        question: r`In degree mode, $\cos 60^{\circ} = 0.5$. Lee's calculator returns about $-0.95$ for $\cos 60$. What is the most likely cause?`,
        options: [r`The angle needs parentheses`, r`Sine should be used, not cosine`, r`The memory needs to be cleared`, r`The calculator is in radian mode`],
        correctAnswer: 3,
        explanation: r`$\cos 60$ in radians is about $-0.95$, so the calculator is reading 60 as radians; switch to degree mode. Parentheses around a single number change nothing. Sine gives about 0.87 in degrees, not $-0.95$, and stored memory does not affect a fresh calculation.`,
      },
    ],
  },
  [r`Your answer is $\sqrt{48}$ but the choices are in simplest radical form, or a question asks for a maximum height. How can the calculator settle it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Using a graph, estimate the real solution of $x^3 + x = 5$ to the nearest hundredth.`,
        options: [r`1.71`, r`1.52`, r`2.24`, r`1.25`],
        correctAnswer: 1,
        explanation: r`Graph $y = x^3 + x$ and $y = 5$ and find the intersection: about $x = 1.52$, and $1.52^3 + 1.52 \approx 5.03$. 1.71 is the cube root of 5, which ignores the $+x$. 2.24 is $\sqrt{5}$, and 1.25 is $\frac{5}{4}$.`,
      },
      {
        question: r`Ian's estimate for a problem is about 50, but his calculator shows 0.48. What should he do?`,
        options: [r`Rework it in steps and write down each result`, r`Bubble 0.48, since the calculator is exact`, r`Average 50 and 0.48 and take the nearest choice`, r`Bubble the choice closest to 0.48 and move on`],
        correctAnswer: 0,
        explanation: r`A result that disagrees with the estimate signals an entry error, so he should redo the calculation in steps, writing down each intermediate result. The calculator is only as good as the entry, so trusting 0.48 is the trap. Averaging a wrong result with an estimate produces a number nobody computed.`,
      },
    ],
  },
  [r`A word or geometry problem gives no figure, or a ladder's base slides out. What do you draw, and what do you never do with a given figure?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A circle passes through every vertex of a 6-by-8-inch rectangle. Find the circle's area, in square inches.`,
        options: [r`$25\pi$`, r`$100\pi$`, r`$16\pi$`, r`$49\pi$`],
        correctAnswer: 0,
        explanation: r`Draw the shared segment: the rectangle's diagonal is a diameter of the circle, and it is $\sqrt{36 + 64} = 10$, so the radius is 5 and the area is $25\pi$. $100\pi$ uses the diameter as the radius. $16\pi$ uses half the 8-inch side, and $49\pi$ uses 7, the average of the sides.`,
      },
      {
        question: r`A figure is labeled "not drawn to scale." Angle $P$ looks like a right angle, and two sides look equal, but the text gives only two side lengths. What should you do?`,
        options: [r`Use only the numbers and facts that are stated`, r`Measure the angle against the edge of the page`, r`Treat any angle that looks square as 90 degrees`, r`Treat sides that look equal as equal sides`],
        correctAnswer: 0,
        explanation: r`A figure not drawn to scale can mislead, so work only from the stated numbers and facts, copying them onto the figure. Measuring with the page edge, or assuming a right angle or equal sides from appearance, uses information the question never gave. Any of those can turn a wrong choice into one that looks right.`,
      },
    ],
  },
  [r`Of 40 students, 22 play a sport, 15 are in band and 6 do both. How many do neither, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`In a group of 50 people, 30 drink coffee, 25 drink tea and 10 drink both. How many drink coffee but not tea?`,
        options: [r`30`, r`20`, r`15`, r`5`],
        correctAnswer: 1,
        explanation: r`Put 10 in the overlap of the two circles; the coffee-only part is $30 - 10 = 20$. 30 is everyone who drinks coffee, including the 10 who also drink tea. 15 is the tea-only part, and 5 is the number who drink neither ($50 - 45$).`,
      },
      {
        question: r`A survey of 120 voters found that 70 read news online, 55 read a print paper and 30 do both. How many voters read neither?`,
        options: [r`95`, r`40`, r`25`, r`30`],
        correctAnswer: 2,
        explanation: r`At least one: $70 + 55 - 30 = 95$, so $120 - 95 = 25$ read neither. 95 is the at-least-one count, an intermediate step. 40 is the online-only part ($70 - 30$), and 30 is the overlap.`,
      },
      {
        question: r`In a club, 14 members play chess only, 9 play checkers only, 6 play both games and 5 play neither. How many members does the club have?`,
        options: [r`34`, r`40`, r`29`, r`28`],
        correctAnswer: 0,
        explanation: r`The four regions of the diagram do not overlap, so add them once: $14 + 9 + 6 + 5 = 34$. 40 counts the 6 who play both twice. 29 leaves out the 5 outside both circles, and 28 leaves out the 6 in the overlap.`,
      },
      {
        question: r`Each of 45 students takes art, music or both. If 30 take art and 27 take music, how many take both?`,
        options: [r`12`, r`57`, r`3`, r`18`],
        correctAnswer: 0,
        explanation: r`$30 + 27 = 57$ counts the overlap twice, and everyone is in at least one circle, so the overlap is $57 - 45 = 12$. 57 is the double-counted total. 3 subtracts the two group sizes, and 18 is the art-only count if 27 were the overlap ($45 - 27$).`,
      },
      {
        question: r`In a neighborhood, 60% of households own a dog, 50% own a cat and 20% own both. What percent of households own neither?`,
        options: [r`90%`, r`10%`, r`20%`, r`30%`],
        correctAnswer: 1,
        explanation: r`At least one pet: $60 + 50 - 20 = 90\%$, so $100 - 90 = 10\%$ own neither. 90% is the at-least-one share, an intermediate step. 20% is the overlap, and 30% subtracts only the cat owners and the overlap from 100%.`,
      },
      {
        question: r`Of 80 students, 50 take biology, 40 take chemistry and 15 take both. How many students take exactly one of the two subjects?`,
        options: [r`75`, r`90`, r`60`, r`65`],
        correctAnswer: 2,
        explanation: r`Biology only is $50 - 15 = 35$ and chemistry only is $40 - 15 = 25$, so $35 + 25 = 60$ take exactly one. 75 is the at-least-one count, which still includes the 15 in both. 90 adds the two groups and counts the overlap twice, and 65 is $80 - 15$.`,
      },
    ],
  },
}
