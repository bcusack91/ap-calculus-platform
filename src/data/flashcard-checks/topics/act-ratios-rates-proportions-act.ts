import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-ratios-rates-proportions-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`A 72-ounce drink is juice and seltzer in the ratio $2 : 7$. How many ounces are seltzer, and what fraction of the drink is juice?`]: {
    question: r`A craft box holds 84 beads, each glass or wooden, with glass to wooden in the ratio $5 : 9$. How many more wooden beads than glass beads does the box hold?`,
    options: [r`30`, r`54`, r`24`, r`6`],
    correctAnswer: 2,
    explanation: r`The whole is $5k + 9k = 14k = 84$, so $k = 6$: 30 glass and 54 wooden, a difference of $4k = 24$. 30 and 54 are the two kinds' counts, not the gap between them, and 6 is the size of one part.`,
  },
  [r`If $a : b = 2 : 3$ and $b : c = 4 : 5$, how do you find $a : b : c$?`]: {
    question: r`In a school band, the ratio of flutes to clarinets is $3 : 4$ and the ratio of clarinets to trumpets is $6 : 5$. What is the ratio of flutes to trumpets?`,
    options: [r`$9 : 10$`, r`$3 : 5$`, r`$5 : 8$`, r`$9 : 5$`],
    correctAnswer: 0,
    explanation: r`Make the clarinets match: flutes to clarinets is $9 : 12$ and clarinets to trumpets is $12 : 10$, so flutes to trumpets is $9 : 10$. $3 : 5$ strings the ratios together without matching the clarinets. $5 : 8$ multiplies the wrong pairs, and $9 : 5$ scales the flutes but not the trumpets.`,
  },
  [r`Members to guests is $3 : 4$. After 10 more members arrive, the ratio is $5 : 4$. How do you set up the equation?`]: {
    question: r`A shelf holds fiction and nonfiction books in the ratio $2 : 5$. After 18 fiction books are added and nothing else changes, the shelf holds equal numbers of the two kinds. How many nonfiction books are on the shelf?`,
    options: [r`12`, r`42`, r`60`, r`30`],
    correctAnswer: 3,
    explanation: r`Start with $2k$ fiction and $5k$ nonfiction. Only the fiction changes, so $2k + 18 = 5k$, which gives $k = 6$: 30 nonfiction books (check: $12 + 18 = 30$). 12 is the original fiction count, 42 is the original total, and 60 is the total after the books are added.`,
  },
  [r`A recipe uses 5 cups of flour for 12 muffins. How do you find the flour for 30 muffins, and what is the trap?`]: {
    question: r`A 6-pound bag of birdseed lasts a backyard feeder 4 weeks. At this rate, how many pounds of birdseed does the feeder use in 18 weeks?`,
    options: [r`20`, r`27`, r`12`, r`108`],
    correctAnswer: 1,
    explanation: r`Set up $\frac{6 \text{ lb}}{4 \text{ wk}} = \frac{x \text{ lb}}{18 \text{ wk}}$, so $4x = 108$ and $x = 27$ pounds. 20 adds 14 pounds because 18 weeks is 14 more than 4, but proportions never add. 12 comes from the mismatched $\frac{4}{6} = \frac{x}{18}$, and 108 stops at the cross product.`,
  },
  [r`On a map, $\frac{3}{4}$ inch represents 60 miles. Two towns are 2.5 inches apart on the map. How far apart are they?`]: {
    question: r`A model railroad is built to a scale on which 3 centimeters represent 8 meters. A real station platform is 60 meters long. How long is the model platform, in centimeters?`,
    options: [r`7.5`, r`22.5`, r`20`, r`160`],
    correctAnswer: 1,
    explanation: r`Every 8 meters of platform becomes 3 centimeters, and 60 meters holds $60 \div 8 = 7.5$ of those lengths, so the model is $7.5 \times 3 = 22.5$ centimeters. 7.5 counts the 8-meter lengths but never multiplies by 3. 20 treats each centimeter as 3 meters, and 160 multiplies by $\frac{8}{3}$ instead of dividing.`,
  },
  [r`On a floor plan, 1 inch represents 4 feet. How many square feet does 1 square inch on the plan represent?`]: {
    question: r`A map uses 1 centimeter to represent 3 kilometers. A rectangular nature reserve is 12 kilometers long and 9 kilometers wide. How many square centimeters does it cover on the map?`,
    options: [r`36`, r`108`, r`324`, r`12`],
    correctAnswer: 3,
    explanation: r`Change each length first: 12 kilometers is 4 centimeters and 9 kilometers is 3 centimeters, so the reserve covers $4 \times 3 = 12$ square centimeters. 36 divides the 108 square kilometers by 3 only once, though 1 square centimeter stands for $3 \times 3 = 9$ square kilometers. 108 is the real area, and 324 multiplies by 3 instead of dividing.`,
  },
  [r`A pump moves 45 gallons in 6 minutes. How do you find how much it moves in 20 minutes, and which way do you divide?`]: {
    question: r`A cyclist burns 330 calories in 30 minutes of steady riding. At this rate, how many minutes of riding does it take to burn 550 calories?`,
    options: [r`50`, r`11`, r`250`, r`18`],
    correctAnswer: 0,
    explanation: r`The unit rate is $330 \div 30 = 11$ calories per minute, so 550 calories take $550 \div 11 = 50$ minutes. 11 stops at the unit rate. 250 adds 220 minutes for the 220 extra calories, and 18 sets up the proportion upside down ($330 \times 30 \div 550$).`,
  },
  [r`A car travels at 45 miles per hour for 80 minutes. How far does it go, and what must you do first?`]: {
    question: r`A commuter rail line departs at 9:40 a.m. and pulls in at 11:05 a.m., moving at a steady 72 miles per hour the whole way. What distance does it cover, in miles?`,
    options: [r`90`, r`118.8`, r`102`, r`6,120`],
    correctAnswer: 2,
    explanation: r`From 9:40 to 11:05 is 1 hour 25 minutes, which is $1\frac{25}{60} = \frac{17}{12}$ hours, so $d = rt = 72 \times \frac{17}{12} = 102$ miles. 90 reads 1 hour 25 minutes as 1.25 hours. 118.8 subtracts the clock times as decimals ($11.05 - 9.40 = 1.65$), and 6,120 multiplies by the 85 minutes as if they were hours.`,
  },
  [r`Lee drives 120 miles at 60 miles per hour and returns the same 120 miles at 40 miles per hour. What is Lee's average speed?`]: {
    question: r`A runner trains for 2 hours at 9 miles per hour and then for 1 more hour at 6 miles per hour. What is the runner's average speed for the whole session, in miles per hour?`,
    options: [r`7.5`, r`15`, r`24`, r`8`],
    correctAnswer: 3,
    explanation: r`Average speed is total distance over total time: $2 \times 9 + 1 \times 6 = 24$ miles in 3 hours is 8 miles per hour. 7.5 averages the two speeds, ignoring that twice as much time is spent at 9 miles per hour. 15 adds the speeds, and 24 is the total distance, not a speed.`,
  },
  [r`When two movers travel toward each other, and when one chases the other, do you add or subtract their speeds?`]: {
    question: r`Two trains leave stations 330 miles apart at the same time and travel toward each other on parallel tracks, one at 50 miles per hour and the other at 60 miles per hour. After how many hours do they meet?`,
    options: [r`33`, r`5.5`, r`3`, r`6.6`],
    correctAnswer: 2,
    explanation: r`Moving toward each other, the gap closes at $50 + 60 = 110$ miles per hour, so they meet after $330 \div 110 = 3$ hours. 33 subtracts the speeds, which is right only for movers going the same direction. 6.6 and 5.5 each use only one train's speed.`,
  },
  [r`A snail crawls 18 inches per minute. How do you convert this speed to feet per hour?`]: {
    question: r`A garden hose delivers water at 3 gallons per minute. What is this rate in quarts per second? (1 gallon = 4 quarts)`,
    options: [r`720`, r`0.2`, r`45`, r`0.05`],
    correctAnswer: 1,
    explanation: r`Chain fractions equal to 1 so the units cancel: $3 \times \frac{4 \text{ qt}}{1 \text{ gal}} \times \frac{1 \text{ min}}{60 \text{ s}} = 0.2$ quart per second. 720 multiplies by 60 instead of dividing, which gives quarts per hour. 0.05 is gallons per second with no change to quarts, and 45 turns both fractions upside down.`,
  },
  [r`How many square feet are in a square yard, and how many cubic feet are in a cubic yard? What is the trap?`]: {
    question: r`A store sells carpet for 27 dollars per square yard. What is the price of the carpet per square foot, in dollars? (1 yard = 3 feet)`,
    options: [r`3`, r`9`, r`81`, r`243`],
    correctAnswer: 0,
    explanation: r`1 square yard is $3 \times 3 = 9$ square feet, so 27 dollars per square yard is $27 \div 9 = 3$ dollars per square foot. 9 divides by 3, the length factor, instead of 9. 81 and 243 multiply where they should divide, but a square foot is smaller than a square yard and must cost less.`,
  },
  [r`Pipe A fills a tank in 12 hours and pipe B fills it in 4 hours. How long do they take together?`]: {
    question: r`Three paving crews can each pave a parking lot alone, in 6 hours, 9 hours and 18 hours. Working together at these rates, how many hours do the three crews take to pave the lot?`,
    options: [r`3`, r`3.6`, r`11`, r`33`],
    correctAnswer: 0,
    explanation: r`Add all three rates: $\frac{1}{6} + \frac{1}{9} + \frac{1}{18} = \frac{3 + 2 + 1}{18} = \frac{1}{3}$ of the lot per hour, so together they take 3 hours. 3.6 leaves out the slowest crew, but its work still helps. 33 adds the times and 11 averages them, and both are slower than the fastest crew alone.`,
  },
  [r`4 machines make 300 parts in 5 hours. How many parts do 6 machines make in 8 hours?`]: {
    question: r`Working at the same constant rate, 5 identical label machines turn out 1,200 labels in 6 minutes. How many minutes would 3 of these machines take to turn out 1,800 labels?`,
    options: [r`9`, r`15`, r`45`, r`5.4`],
    correctAnswer: 1,
    explanation: r`1,200 labels took $5 \times 6 = 30$ machine-minutes, or 40 labels per machine-minute. 1,800 labels need $1{,}800 \div 40 = 45$ machine-minutes, and 3 machines share that in 15 minutes. 45 stops at the machine-minutes, 9 scales for the labels but not the fewer machines, and 5.4 lets fewer machines take less time.`,
  },
  [r`What stays constant when $y$ varies directly with $x$, and when $y$ varies inversely with $x$?`]: {
    question: r`Three pairs of values of $x$ and $y$ are $(3, 20)$, $(5, 12)$ and $(6, y)$, and $y$ varies either directly or inversely with $x$. What is the missing value of $y$?`,
    options: [r`8`, r`40`, r`10`, r`14.4`],
    correctAnswer: 2,
    explanation: r`The first two pairs have the same product, $3 \times 20 = 5 \times 12 = 60$, so the variation is inverse and $y = 60 \div 6 = 10$. 40 and 14.4 treat it as direct, each using the ratio from one pair. 8 continues the drop of 4 per unit of $x$, as if $y$ fell by a fixed amount.`,
  },
  [r`$y$ varies directly with the square of $x$. What happens to $y$ when $x$ is tripled, and what if $y$ varies inversely with the square of $x$?`]: {
    question: r`The price of a circular rug varies directly with the square of its diameter. A rug 4 feet across costs 48 dollars. What is the diameter, in feet, of a rug that costs 108 dollars?`,
    options: [r`9`, r`36`, r`2.25`, r`6`],
    correctAnswer: 3,
    explanation: r`Write $P = kd^2$: $48 = 16k$, so $k = 3$. Then $108 = 3d^2$ gives $d^2 = 36$ and $d = 6$ feet. 36 stops at $d^2$, 9 treats the price as varying directly with the diameter alone, and 2.25 is the price ratio $108 \div 48$, not a diameter.`,
  },
}
