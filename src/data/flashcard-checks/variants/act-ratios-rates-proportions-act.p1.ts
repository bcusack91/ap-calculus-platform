import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-ratios-rates-proportions-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A 72-ounce drink is juice and seltzer in the ratio $2 : 7$. How many ounces are seltzer, and what fraction of the drink is juice?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Lemonade concentrate and water are mixed in the ratio $3 : 5$. What fraction of the finished lemonade is concentrate?`,
        options: [r`$\frac{3}{8}$`, r`$\frac{3}{5}$`, r`$\frac{5}{8}$`, r`$\frac{5}{3}$`],
        correctAnswer: 0,
        explanation: r`The lemonade has $3 + 5 = 8$ equal parts, and 3 of them are concentrate, so the fraction is $\frac{3}{8}$. $\frac{3}{5}$ compares concentrate to water, part to part. $\frac{5}{8}$ is the water's share, and $\frac{5}{3}$ is water to concentrate.`,
      },
      {
        question: r`A trail mix is peanuts, raisins and almonds by weight in the ratio $5 : 2 : 3$. One batch contains 8 pounds of raisins. How many pounds does the whole batch weigh?`,
        options: [r`40`, r`20`, r`12`, r`80`],
        correctAnswer: 0,
        explanation: r`The raisins are $2k = 8$, so $k = 4$ and the whole batch is $5k + 2k + 3k = 10k = 40$ pounds. 20 is the peanuts and 12 is the almonds, each only one part of the mix. 80 treats the 8 pounds as the size of one part and multiplies by the 10 parts.`,
      },
      {
        question: r`In a running club, the ratio of members who race to members who do not race is $4 : 1$. What percent of the members do not race?`,
        options: [r`25%`, r`80%`, r`75%`, r`20%`],
        correctAnswer: 3,
        explanation: r`The club has $4 + 1 = 5$ equal parts, and 1 of them does not race, so $\frac{1}{5} = 20\%$. 25% reads the part-to-part ratio $\frac{1}{4}$ as a fraction of the whole. 80% is the share who race, and 75% subtracts that wrong 25% from 100%.`,
      },
      {
        question: r`A salad dressing uses oil, vinegar and mustard in the ratio $6 : 2 : 1$ by volume. One batch has 20 more milliliters of oil than vinegar. How many milliliters is the whole batch?`,
        options: [r`30`, r`45`, r`180`, r`10`],
        correctAnswer: 1,
        explanation: r`The oil is $6k$ and the vinegar $2k$, so the difference is $4k = 20$ and $k = 5$. The whole batch is $9k = 45$ milliliters. 30 is the oil and 10 is the vinegar, and 180 treats the 20 milliliters as one part and multiplies by 9.`,
      },
      {
        question: r`A soccer team's wins and losses this season were in the ratio $5 : 3$, with no ties. The team played more than 40 games but fewer than 50. How many games did it win?`,
        options: [r`18`, r`25`, r`30`, r`48`],
        correctAnswer: 2,
        explanation: r`Every season total is $8k$, a multiple of 8, and the only one between 40 and 50 is 48. So $k = 6$ and the wins are $5k = 30$. 18 is the losses, 48 is the total number of games, and 25 uses a total of 40, which is not more than 40.`,
      },
      {
        question: r`In an orchard, $\frac{3}{8}$ of the trees are pear trees and the rest are apple trees. What is the ratio of pear trees to apple trees?`,
        options: [r`$3 : 8$`, r`$5 : 3$`, r`$8 : 3$`, r`$3 : 5$`],
        correctAnswer: 3,
        explanation: r`If 3 of every 8 trees are pear trees, the other 5 are apple trees, so pear to apple is $3 : 5$. $3 : 8$ is pear trees to all trees, a part-to-whole ratio. $5 : 3$ is apple to pear, and $8 : 3$ is all trees to pear trees.`,
      },
    ],
  },
  [r`If $a : b = 2 : 3$ and $b : c = 4 : 5$, how do you find $a : b : c$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`On a farm, the ratio of goats to sheep is $5 : 2$ and the ratio of sheep to cows is $3 : 4$. What is the ratio of goats to cows?`,
        options: [r`$5 : 4$`, r`$15 : 8$`, r`$10 : 3$`, r`$15 : 4$`],
        correctAnswer: 1,
        explanation: r`Make the sheep match: goats to sheep is $15 : 6$ and sheep to cows is $6 : 8$, so goats to cows is $15 : 8$. $5 : 4$ strings the outer numbers together without matching the sheep. $10 : 3$ multiplies the wrong pairs, and $15 : 4$ scales the goats but not the cows.`,
      },
      {
        question: r`In a garden, the ratio of roses to tulips is $2 : 5$ and the ratio of tulips to lilies is $3 : 4$. What is the ratio of roses to tulips to lilies?`,
        options: [r`$2 : 5 : 4$`, r`$6 : 15 : 4$`, r`$6 : 15 : 20$`, r`$2 : 15 : 20$`],
        correctAnswer: 2,
        explanation: r`The tulips must match, so scale to $6 : 15$ and $15 : 20$, giving $6 : 15 : 20$. $2 : 5 : 4$ strings the ratios together with tulips as 5 in one and 3 in the other. $6 : 15 : 4$ scales only the first ratio, and $2 : 15 : 20$ scales only the second.`,
      },
      {
        question: r`Three siblings split some prize money. Ava's share to Ben's is $3 : 2$, and Ben's share to Cy's is $4 : 5$. Cy receives 150 dollars. How many dollars does Ava receive?`,
        options: [r`180`, r`90`, r`120`, r`225`],
        correctAnswer: 0,
        explanation: r`Match Ben's share: Ava to Ben is $6 : 4$ and Ben to Cy is $4 : 5$, so the shares are $6 : 4 : 5$. Cy's $5k = 150$ gives $k = 30$, so Ava gets $6k = 180$ dollars. 90 strings the ratios as $3 : 2 : 5$, 120 is Ben's share, and 225 multiplies 150 by $\frac{3}{2}$.`,
      },
      {
        question: r`A delivery fleet has vans and cars in the ratio $4 : 3$, and cars and bikes in the ratio $2 : 7$. What is the ratio of bikes to vans?`,
        options: [r`$7 : 4$`, r`$8 : 21$`, r`$21 : 8$`, r`$21 : 4$`],
        correctAnswer: 2,
        explanation: r`Make the cars match: vans to cars is $8 : 6$ and cars to bikes is $6 : 21$, so vans to bikes is $8 : 21$ and bikes to vans is $21 : 8$. $7 : 4$ strings the outer numbers without matching the cars. $8 : 21$ answers in the wrong order, and $21 : 4$ scales the bikes but not the vans.`,
      },
      {
        question: r`At a swap meet, 3 apples trade for 2 pears, and 4 pears trade for 5 plums. How many plums can be traded for 12 apples?`,
        options: [r`8`, r`10`, r`20`, r`6.4`],
        correctAnswer: 1,
        explanation: r`12 apples is 4 groups of 3, so it trades for $4 \times 2 = 8$ pears. 8 pears is 2 groups of 4, so it trades for $2 \times 5 = 10$ plums. 8 stops at the pears, 20 strings the ratios as $3 : 2 : 5$ without matching the pears, and 6.4 uses the pear-to-plum ratio upside down ($8 \times \frac{4}{5}$).`,
      },
      {
        question: r`At a school, the ratio of juniors to seniors is $5 : 6$, and the ratio of seniors to sophomores is $4 : 3$. There are 36 sophomores. How many juniors are there?`,
        options: [r`40`, r`60`, r`48`, r`30`],
        correctAnswer: 0,
        explanation: r`Match the seniors: juniors to seniors is $10 : 12$ and seniors to sophomores is $12 : 9$, so the three counts are $10 : 12 : 9$. Sophomores $9k = 36$ gives $k = 4$ and 40 juniors. 60 strings the ratios as $5 : 6 : 3$, 48 is the seniors, and 30 multiplies 36 by $\frac{5}{6}$.`,
      },
    ],
  },
  [r`Members to guests is $3 : 4$. After 10 more members arrive, the ratio is $5 : 4$. How do you set up the equation?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A jar holds quarters and dimes in the ratio $2 : 3$. After 15 more quarters are added, the ratio of quarters to dimes is $3 : 2$. How many dimes are in the jar?`,
        options: [r`12`, r`18`, r`27`, r`45`],
        correctAnswer: 1,
        explanation: r`Start with $2k$ quarters and $3k$ dimes. Only the quarters change: $\frac{2k + 15}{3k} = \frac{3}{2}$, so $4k + 30 = 9k$ and $k = 6$, giving 18 dimes (check: $27 : 18 = 3 : 2$). 12 is the original number of quarters, 27 is the quarters after, and 45 is the total after.`,
      },
      {
        question: r`A team has rookies and veterans in the ratio $2 : 3$. Then 5 new rookies and 5 new veterans join, and the ratio becomes $3 : 4$. How many players are on the team after they join?`,
        options: [r`25`, r`10`, r`15`, r`35`],
        correctAnswer: 3,
        explanation: r`Both groups change, so each gets its own $+5$: $\frac{2k + 5}{3k + 5} = \frac{3}{4}$, which gives $8k + 20 = 9k + 15$ and $k = 5$. The team grows from 10 rookies and 15 veterans to 15 and 20, which is 35 players. 25 is the total before, and 10 and 15 are the original rookies and veterans.`,
      },
      {
        question: r`Two classrooms hold students in the ratio $5 : 3$. After 4 students move from the first room to the second, the two rooms hold equal numbers. How many students are there in all?`,
        options: [r`20`, r`16`, r`32`, r`8`],
        correctAnswer: 2,
        explanation: r`A move changes both rooms: $5k - 4 = 3k + 4$, so $k = 4$, and the rooms start with 20 and 12, which is 32 students. 20 is the first room before the move. 16 is the size of each room after the move, and 8 is the starting difference.`,
      },
      {
        question: r`An animal shelter has 40 animals, cats and dogs in the ratio $3 : 5$. Then 5 more cats arrive. What is the ratio of cats to dogs now?`,
        options: [r`$2 : 3$`, r`$8 : 5$`, r`$3 : 5$`, r`$4 : 5$`],
        correctAnswer: 3,
        explanation: r`The whole is $8k = 40$, so $k = 5$: 15 cats and 25 dogs. After 5 cats arrive there are 20 cats and 25 dogs, a ratio of $4 : 5$. $2 : 3$ adds 5 to the dogs too, $8 : 5$ adds 5 to the ratio number instead of the count, and $3 : 5$ ignores the change.`,
      },
      {
        question: r`A pantry holds white rice and brown rice in the ratio $3 : 5$ by weight. After 4 kilograms of white rice are bought, the ratio is $2 : 3$. How many kilograms of brown rice are in the pantry?`,
        options: [r`60`, r`36`, r`40`, r`96`],
        correctAnswer: 0,
        explanation: r`Start with $3k$ white and $5k$ brown, and only the white changes: $\frac{3k + 4}{5k} = \frac{2}{3}$. Cross-multiplying gives $9k + 12 = 10k$, so $k = 12$ and the brown rice is 60 kilograms. 36 is the white rice before, 40 is the white rice after, and 96 is the total before.`,
      },
      {
        question: r`A store stocks large and small boxes in the ratio $4 : 1$. After 10 large boxes are sold and 5 small boxes are delivered, the ratio is $2 : 1$. How many boxes are in stock now?`,
        options: [r`50`, r`40`, r`45`, r`30`],
        correctAnswer: 2,
        explanation: r`Each group gets its own change: $\frac{4k - 10}{k + 5} = \frac{2}{1}$, so $4k - 10 = 2k + 10$ and $k = 10$. The stock goes from 40 large and 10 small to 30 large and 15 small, 45 boxes in all. 50 is the total before, 40 is the large boxes before, and 30 is the large boxes after.`,
      },
    ],
  },
  [r`A recipe uses 5 cups of flour for 12 muffins. How do you find the flour for 30 muffins, and what is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`If $\frac{3}{x - 1} = \frac{9}{12}$, what is the value of $x$?`,
        options: [r`$5$`, r`$4$`, r`$37$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`Cross-multiply: $3 \times 12 = 9(x - 1)$, so $36 = 9x - 9$, $9x = 45$ and $x = 5$. 4 is the value of $x - 1$, not $x$. 37 multiplies the wrong pairs ($3(x - 1) = 108$), and 7 adds instead of multiplying: it makes $x - 1$ fall short of 12 by the same 6 that 3 falls short of 9.`,
      },
      {
        question: r`At the same time of day, a 4-foot fence post casts a 6-foot shadow and a tree casts a 27-foot shadow. How tall is the tree, in feet?`,
        options: [r`40.5`, r`18`, r`25`, r`108`],
        correctAnswer: 1,
        explanation: r`Heights and shadows are in proportion: $\frac{4}{6} = \frac{h}{27}$, so $6h = 108$ and $h = 18$ feet. 40.5 flips one ratio, 25 subtracts 2 because the post is 2 feet shorter than its shadow, and 108 stops at the cross product.`,
      },
      {
        question: r`Kim earns 84 dollars for 7 hours of tutoring. At this rate, how many hours must Kim tutor to earn 132 dollars?`,
        options: [r`12`, r`55`, r`4`, r`11`],
        correctAnswer: 3,
        explanation: r`Set up $\frac{84}{7} = \frac{132}{h}$, so $84h = 924$ and $h = 11$ hours. 12 is the pay per hour, not a number of hours. 55 adds the 48 extra dollars to the 7 hours, and 4 is only the extra hours beyond the first 7.`,
      },
      {
        question: r`In a sample of 60 light bulbs, 4 were defective. At this rate, how many defective bulbs would be expected in a shipment of 2,250 bulbs?`,
        options: [r`37.5`, r`1,500`, r`33,750`, r`150`],
        correctAnswer: 3,
        explanation: r`Set up $\frac{4}{60} = \frac{x}{2{,}250}$, so $60x = 9{,}000$ and $x = 150$. 37.5 divides 2,250 by 60 but never multiplies by 4. 1,500 slips a decimal place, and 33,750 uses the mismatched $\frac{60}{4} = \frac{x}{2{,}250}$.`,
      },
      {
        question: r`A bakery uses 14 pounds of butter to make 280 croissants. At this rate, how many pounds of butter does it need for 90 croissants?`,
        options: [r`45`, r`4.5`, r`0.05`, r`1,800`],
        correctAnswer: 1,
        explanation: r`Set up $\frac{14}{280} = \frac{x}{90}$, so $280x = 1{,}260$ and $x = 4.5$ pounds. 0.05 is the butter for one croissant, not for 90. 45 slips a decimal place, and 1,800 comes from the mismatched $\frac{280}{14} = \frac{x}{90}$.`,
      },
      {
        question: r`A drip line delivers 9 liters of water in 12 minutes. Which equation gives the number of liters, $x$, that it delivers in 50 minutes at this rate?`,
        options: [r`$\frac{9}{12} = \frac{x}{50}$`, r`$\frac{9}{12} = \frac{50}{x}$`, r`$\frac{9}{50} = \frac{x}{12}$`, r`$\frac{12}{9} = \frac{x}{50}$`],
        correctAnswer: 0,
        explanation: r`Keep the same units in the same places: liters over minutes on both sides, $\frac{9}{12} = \frac{x}{50}$. $\frac{9}{12} = \frac{50}{x}$ puts minutes on top on one side only. $\frac{9}{50} = \frac{x}{12}$ pairs 9 liters with 50 minutes, and $\frac{12}{9} = \frac{x}{50}$ is minutes per liter on one side and liters per minute on the other.`,
      },
    ],
  },
  [r`On a map, $\frac{3}{4}$ inch represents 60 miles. Two towns are 2.5 inches apart on the map. How far apart are they?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A map has a scale of $1 : 50{,}000$. Two farms are 6 centimeters apart on the map. How many kilometers apart are they? (1 kilometer = 100,000 centimeters)`,
        options: [r`30`, r`300`, r`0.3`, r`3`],
        correctAnswer: 3,
        explanation: r`6 centimeters on the map is $6 \times 50{,}000 = 300{,}000$ centimeters on the ground, and $300{,}000 \div 100{,}000 = 3$ kilometers. 30 and 0.3 each slip a power of ten in the conversion. 300 divides by 1,000 as if the distance were in meters.`,
      },
      {
        question: r`On a house plan, a wall 24 feet long is drawn 3 inches long. On the same plan, how many inches long is a wall that is 40 feet long?`,
        options: [r`320`, r`5`, r`19`, r`8`],
        correctAnswer: 1,
        explanation: r`The scale is $24 \div 3 = 8$ feet per inch, so a 40-foot wall is $40 \div 8 = 5$ inches. 320 multiplies by 8 instead of dividing. 19 adds 16 inches because the wall is 16 feet longer, and 8 is the scale itself.`,
      },
      {
        question: r`On a road map, $\frac{1}{2}$ inch represents 15 miles. Two cities are 84 miles apart. How far apart are they on the map, in inches?`,
        options: [r`5.6`, r`1.4`, r`2.8`, r`42`],
        correctAnswer: 2,
        explanation: r`1 inch represents $15 \div \frac{1}{2} = 30$ miles, so 84 miles is $84 \div 30 = 2.8$ inches. 5.6 treats each full inch as 15 miles. 1.4 uses 60 miles per inch, doubling the 30 a second time, and 42 divides 84 by 2.`,
      },
      {
        question: r`A model of a 450-foot tower is 18 inches tall. A window on the model is 0.4 inch tall. How many feet tall is the real window?`,
        options: [r`180`, r`7.2`, r`25`, r`10`],
        correctAnswer: 3,
        explanation: r`Each model inch stands for $450 \div 18 = 25$ feet, so the window is $0.4 \times 25 = 10$ feet tall. 25 is the scale itself, not the window. 180 multiplies 0.4 by the tower's 450 feet, and 7.2 multiplies 0.4 by the model's 18 inches.`,
      },
      {
        question: r`A model car is built at a scale of $1 : 24$. The real car is 15 feet long. How many inches long is the model? (1 foot = 12 inches)`,
        options: [r`7.5`, r`0.625`, r`360`, r`4,320`],
        correctAnswer: 0,
        explanation: r`The real car is $15 \times 12 = 180$ inches, and the model is $\frac{1}{24}$ of that: $180 \div 24 = 7.5$ inches. 0.625 divides by 24 but leaves the length in feet. 360 multiplies by 24 instead of dividing, and 4,320 converts to inches and then multiplies by 24.`,
      },
      {
        question: r`Two towns 140 kilometers apart are 7 centimeters apart on a map. A lake is 2.6 centimeters long on the same map. How many kilometers long is the lake?`,
        options: [r`364`, r`52`, r`18.2`, r`0.13`],
        correctAnswer: 1,
        explanation: r`The scale is $140 \div 7 = 20$ kilometers per centimeter, so the lake is $2.6 \times 20 = 52$ kilometers long. 364 multiplies 2.6 by the full 140 kilometers. 18.2 multiplies 2.6 by 7, and 0.13 divides 2.6 by 20.`,
      },
    ],
  },
  [r`On a floor plan, 1 inch represents 4 feet. How many square feet does 1 square inch on the plan represent?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two rectangular gardens are similar, and each side of the larger garden is 3 times as long as the matching side of the smaller one. The smaller garden has an area of 40 square feet. What is the area of the larger garden?`,
        options: [r`120`, r`1,080`, r`360`, r`43`],
        correctAnswer: 2,
        explanation: r`Areas use the scale factor twice: $3 \times 3 = 9$, so the larger garden is $40 \times 9 = 360$ square feet. 120 multiplies by 3 only once. 1,080 multiplies by $3^3 = 27$, a volume factor, and 43 adds 3.`,
      },
      {
        question: r`On a floor plan, a room with an area of 720 square feet covers 20 square inches. How many feet does 1 inch on the plan represent?`,
        options: [r`36`, r`700`, r`6`, r`1,296`],
        correctAnswer: 2,
        explanation: r`1 square inch stands for $720 \div 20 = 36$ square feet, which is a 6-foot by 6-foot square, so 1 inch represents 6 feet. 36 is the area factor, not the length scale. 1,296 squares 36 instead of taking its square root, and 700 subtracts the two numbers.`,
      },
      {
        question: r`A park plan uses 1 inch to represent 10 feet. A lawn on the plan is 4 inches by 6 inches. Sod costs 2 dollars per square foot. How many dollars does sod for the lawn cost?`,
        options: [r`480`, r`48`, r`2,400`, r`4,800`],
        correctAnswer: 3,
        explanation: r`The lawn is 40 feet by 60 feet, or 2,400 square feet, so the sod costs $2{,}400 \times 2 = 4{,}800$ dollars. 2,400 is the area, not the cost. 480 scales the 24 square inches by 10 only once, and 48 prices the plan's square inches as square feet.`,
      },
      {
        question: r`A lake is drawn on two maps. Map A uses 1 centimeter for 5 kilometers, and Map B uses 1 centimeter for 10 kilometers. The lake covers 20 square centimeters on Map A. How many square centimeters does it cover on Map B?`,
        options: [r`10`, r`5`, r`40`, r`80`],
        correctAnswer: 1,
        explanation: r`On Map B every length is half as long, so every area is $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$ as large: $20 \div 4 = 5$ square centimeters. 10 halves the area only once. 40 and 80 make the area larger, though Map B shows more ground per centimeter.`,
      },
      {
        question: r`On a plan, 2 inches represent 5 feet. A patio has a real area of 150 square feet. How many square inches does the patio cover on the plan?`,
        options: [r`60`, r`375`, r`937.5`, r`24`],
        correctAnswer: 3,
        explanation: r`1 inch represents 2.5 feet, so 1 square inch represents $2.5 \times 2.5 = 6.25$ square feet, and the patio covers $150 \div 6.25 = 24$ square inches. 60 divides by 2.5 only once. 375 and 937.5 multiply where they should divide.`,
      },
      {
        question: r`A map uses 1 centimeter to represent 3 kilometers. A square field has a real area of 81 square kilometers. How long is each side of the field on the map, in centimeters?`,
        options: [r`27`, r`3`, r`9`, r`4.5`],
        correctAnswer: 1,
        explanation: r`The real side is $\sqrt{81} = 9$ kilometers, and $9 \div 3 = 3$ centimeters. 27 divides the area by 3, which mixes square units with a length scale. 9 is the real side in kilometers, and 4.5 divides 9 by 2 instead of by 3.`,
      },
    ],
  },
  [r`A pump moves 45 gallons in 6 minutes. How do you find how much it moves in 20 minutes, and which way do you divide?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A typist types $p$ pages in $h$ hours. At this rate, which expression gives the number of minutes the typist takes to type 1 page?`,
        options: [r`$\frac{p}{60h}$`, r`$\frac{60p}{h}$`, r`$\frac{h}{60p}$`, r`$\frac{60h}{p}$`],
        correctAnswer: 3,
        explanation: r`Minutes per page is time divided by pages: $h$ hours is $60h$ minutes, so it is $\frac{60h}{p}$. A check with 2 pages in 1 hour gives 30 minutes. $\frac{p}{60h}$ is pages per minute, $\frac{60p}{h}$ is pages per hour times 60, and $\frac{h}{60p}$ divides by 60 instead of multiplying.`,
      },
      {
        question: r`A faucet fills a 5-gallon bucket in 50 seconds. What is the faucet's flow rate in gallons per minute?`,
        options: [r`10`, r`6`, r`0.1`, r`600`],
        correctAnswer: 1,
        explanation: r`The unit rate is $5 \div 50 = 0.1$ gallon per second, and a minute has 60 seconds, so the faucet runs $0.1 \times 60 = 6$ gallons per minute. 0.1 stops at the per-second rate. 10 divides the wrong way (seconds per gallon), and 600 multiplies that wrong rate by 60.`,
      },
      {
        question: r`A camp uses water at a steady 2.5 liters per minute. How many hours does a full 600-liter tank last?`,
        options: [r`240`, r`25`, r`4`, r`1,500`],
        correctAnswer: 2,
        explanation: r`The tank lasts $600 \div 2.5 = 240$ minutes, and $240 \div 60 = 4$ hours. 240 is the answer in minutes, not hours. 1,500 multiplies 600 by the rate, and 25 is that 1,500 divided by 60.`,
      },
      {
        question: r`Grapes cost 7.20 dollars for 3 pounds. At this price, how many pounds of grapes can be bought for 12 dollars?`,
        options: [r`5`, r`28.8`, r`7.8`, r`2.4`],
        correctAnswer: 0,
        explanation: r`The unit price is $7.20 \div 3 = 2.40$ dollars per pound, so 12 dollars buys $12 \div 2.40 = 5$ pounds. 2.4 stops at the unit price. 28.8 multiplies by the price instead of dividing, and 7.8 adds the 4.80 extra dollars to the 3 pounds.`,
      },
      {
        question: r`A hiker keeps a steady pace of 8 minutes per mile on flat ground. What is the hiker's speed in miles per hour?`,
        options: [r`7.5`, r`480`, r`0.125`, r`52`],
        correctAnswer: 0,
        explanation: r`Miles per hour is miles divided by hours: 1 mile in $\frac{8}{60}$ hour is $60 \div 8 = 7.5$ miles per hour. 0.125 is miles per minute, with no change to hours. 480 multiplies the pace by 60, and 52 subtracts 8 from 60.`,
      },
      {
        question: r`If $c$ candles cost $d$ dollars, which expression gives the number of candles that 10 dollars will buy?`,
        options: [r`$\frac{10d}{c}$`, r`$\frac{cd}{10}$`, r`$\frac{10c}{d}$`, r`$\frac{c}{10d}$`],
        correctAnswer: 2,
        explanation: r`The unit rate is $\frac{c}{d}$ candles per dollar, so 10 dollars buys $\frac{10c}{d}$ candles. A check with 4 candles for 2 dollars gives 20. $\frac{10d}{c}$ uses the rate upside down (dollars per candle), $\frac{cd}{10}$ multiplies the two given numbers, and $\frac{c}{10d}$ divides by 10 instead of multiplying.`,
      },
    ],
  },
  [r`A car travels at 45 miles per hour for 80 minutes. How far does it go, and what must you do first?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A delivery drone must fly 18 kilometers at a steady 40 kilometers per hour. How many minutes does the flight take?`,
        options: [r`45`, r`720`, r`133.3`, r`27`],
        correctAnswer: 3,
        explanation: r`Time is distance over rate: $18 \div 40 = 0.45$ hour, and $0.45 \times 60 = 27$ minutes. 45 reads 0.45 hour as 45 minutes. 720 multiplies the distance by the speed, and 133.3 divides the wrong way ($\frac{40}{18}$ hours) before changing to minutes.`,
      },
      {
        question: r`A sprinter runs at 33 feet per second. How many seconds does the sprinter take to run a quarter mile? (1 mile = 5,280 feet)`,
        options: [r`160`, r`40`, r`1,320`, r`43,560`],
        correctAnswer: 1,
        explanation: r`A quarter mile is $5{,}280 \div 4 = 1{,}320$ feet, so the time is $1{,}320 \div 33 = 40$ seconds. 160 uses the full mile. 1,320 is the distance in feet, not a time, and 43,560 multiplies the distance by the speed.`,
      },
      {
        question: r`A cyclist rides 30 miles, starting at 8:15 a.m. and finishing at 9:27 a.m. What is the cyclist's average speed in miles per hour?`,
        options: [r`25`, r`2.4`, r`36`, r`1.2`],
        correctAnswer: 0,
        explanation: r`From 8:15 to 9:27 is 72 minutes, which is $\frac{72}{60} = 1.2$ hours, so $r = \frac{d}{t} = 30 \div 1.2 = 25$ miles per hour. 2.4 is minutes per mile ($72 \div 30$). 36 multiplies the distance by the time, and 1.2 is the time in hours, not a speed.`,
      },
      {
        question: r`An escalator moves at 1.5 feet per second. How many feet does a rider travel in 4 minutes?`,
        options: [r`6`, r`360`, r`160`, r`90`],
        correctAnswer: 1,
        explanation: r`Change minutes to seconds first: 4 minutes is 240 seconds, so $d = rt = 1.5 \times 240 = 360$ feet. 6 multiplies by 4 as if the time were 4 seconds. 90 uses only one minute, and 160 divides 240 by 1.5 instead of multiplying.`,
      },
      {
        question: r`A hiker walks at 2.4 miles per hour for 1 hour 45 minutes. How many miles does the hiker cover?`,
        options: [r`4.2`, r`3.48`, r`108`, r`252`],
        correctAnswer: 0,
        explanation: r`1 hour 45 minutes is $1\frac{45}{60} = 1.75$ hours, so $d = 2.4 \times 1.75 = 4.2$ miles. 3.48 reads the time as 1.45 hours. 108 multiplies by the 45 minutes alone as if they were hours, and 252 multiplies by all 105 minutes as if they were hours.`,
      },
      {
        question: r`A freight train covers 3 miles every 4 minutes. At this rate, how many hours does it take to travel 135 miles?`,
        options: [r`180`, r`45`, r`3`, r`101.25`],
        correctAnswer: 2,
        explanation: r`The train goes $\frac{3}{4}$ mile per minute, which is $0.75 \times 60 = 45$ miles per hour, so 135 miles takes $135 \div 45 = 3$ hours. 180 is the time in minutes. 45 is the speed in miles per hour, not a time, and 101.25 multiplies 135 by 0.75.`,
      },
    ],
  },
  [r`Lee drives 120 miles at 60 miles per hour and returns the same 120 miles at 40 miles per hour. What is Lee's average speed?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A courier's delivery route has three legs: 30 miles covered at 30 miles per hour, 60 miles at 60, and a final 60 miles at 30. Find the courier's average speed over the route.`,
        options: [r`40`, r`120`, r`4`, r`37.5`],
        correctAnswer: 3,
        explanation: r`The legs take 1, 1 and 2 hours, so the average speed is $150 \div 4 = 37.5$ miles per hour. 40 averages the three speeds, which ignores that three of the four hours are spent at 30 miles per hour. 120 adds the speeds, and 4 is the total time.`,
      },
      {
        question: r`A go-kart completes three laps of equal length, the first at 5 miles per hour, the second at 10 and the third at 30. What is its average speed over the three laps, in miles per hour?`,
        options: [r`9`, r`15`, r`45`, r`30`],
        correctAnswer: 0,
        explanation: r`Choose an easy lap length, such as 30 miles: the laps take 6, 3 and 1 hours, so 90 miles in 10 hours is 9 miles per hour. 15 averages the three speeds. 45 adds them, and 30 is the chosen lap length or the top speed, not the average.`,
      },
      {
        question: r`A family covers 120 miles of highway at 60 miles per hour and 60 miles of mountain road at 20 miles per hour. Find the family's average speed for the journey.`,
        options: [r`40`, r`80`, r`180`, r`36`],
        correctAnswer: 3,
        explanation: r`The legs take $120 \div 60 = 2$ hours and $60 \div 20 = 3$ hours, so the average speed is $180 \div 5 = 36$ miles per hour. 40 averages the two speeds. 80 adds them, and 180 is the total distance, not a speed.`,
      },
      {
        question: r`On a 5-hour trip, a driver averages 48 miles per hour. For the first 3 hours the driver goes 40 miles per hour. What is the driver's average speed for the last 2 hours?`,
        options: [r`56`, r`40`, r`60`, r`120`],
        correctAnswer: 2,
        explanation: r`The whole trip is $48 \times 5 = 240$ miles and the first 3 hours cover 120 miles, so the last 120 miles take 2 hours: 60 miles per hour. 56 assumes the two speeds average to 48. 40 repeats the first speed, and 120 is the distance left, not a speed.`,
      },
      {
        question: r`A ferry travels out at 12 miles per hour and returns along the same route at 8 miles per hour. The round trip takes 5 hours. How many miles is the trip one way?`,
        options: [r`48`, r`50`, r`24`, r`25`],
        correctAnswer: 2,
        explanation: r`Each leg is $d$ miles, so $\frac{d}{12} + \frac{d}{8} = 5$. Over 24 this is $\frac{2d + 3d}{24} = 5$, so $d = 24$ miles (2 hours out and 3 back). 48 is the round trip. 50 uses the average of the speeds for 5 hours, and 25 halves that.`,
      },
      {
        question: r`A driver goes 100 miles in 2 hours, stops for 30 minutes, then drives 80 miles in 1.5 hours. What is the average speed for the whole trip, stop included, in miles per hour?`,
        options: [r`51.4`, r`45`, r`51.7`, r`180`],
        correctAnswer: 1,
        explanation: r`Average speed is total distance over total time, and the stop is part of the time: 180 miles in $2 + 0.5 + 1.5 = 4$ hours is 45 miles per hour. 51.4 leaves out the stop ($180 \div 3.5$). 51.7 averages the two driving speeds, 50 and about 53.3, and 180 is the total distance.`,
      },
    ],
  },
  [r`When two movers travel toward each other, and when one chases the other, do you add or subtract their speeds?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Two cyclists leave the same spot at the same time and ride in opposite directions, one at 14 miles per hour and the other at 18. After how many hours are they 80 miles apart?`,
        options: [r`20`, r`0.4`, r`4.4`, r`2.5`],
        correctAnswer: 3,
        explanation: r`Moving apart, they separate at $14 + 18 = 32$ miles per hour, so 80 miles takes $80 \div 32 = 2.5$ hours. 20 subtracts the speeds, which is right only for the same direction. 0.4 divides the wrong way, and 4.4 uses only the faster rider's speed.`,
      },
      {
        question: r`A patrol boat traveling at 24 miles per hour chases a fishing boat that is 9 miles ahead and moving the same way at 18 miles per hour. How many hours does the patrol boat take to catch up?`,
        options: [r`1.5`, r`0.21`, r`0.375`, r`0.5`],
        correctAnswer: 0,
        explanation: r`In the same direction the gap closes at $24 - 18 = 6$ miles per hour, so the 9-mile gap takes $9 \div 6 = 1.5$ hours. 0.21 adds the speeds ($9 \div 42$), as if the boats were heading toward each other. 0.375 uses only the patrol boat's speed, and 0.5 uses only the fishing boat's.`,
      },
      {
        question: r`Two hikers start 21 miles apart and walk toward each other, one at 3 miles per hour and the other at 4. How many miles from the slower hiker's starting point do they meet?`,
        options: [r`12`, r`10.5`, r`3`, r`9`],
        correctAnswer: 3,
        explanation: r`They close the gap at $3 + 4 = 7$ miles per hour, so they meet after $21 \div 7 = 3$ hours, and the slower hiker has walked $3 \times 3 = 9$ miles. 12 is the faster hiker's distance. 10.5 assumes they meet halfway, and 3 is the time in hours.`,
      },
      {
        question: r`Train A leaves a station at 50 miles per hour. One hour later, train B leaves the same station in the opposite direction at 70 miles per hour. How many hours after train B leaves are the trains 530 miles apart?`,
        options: [r`24`, r`5`, r`4`, r`9.6`],
        correctAnswer: 2,
        explanation: r`Train A's head start is 50 miles, so 480 miles remain, and moving apart the trains separate at $50 + 70 = 120$ miles per hour: $480 \div 120 = 4$ hours. 24 subtracts the speeds. 5 is how long train A has been traveling, and 9.6 uses only train A's speed.`,
      },
      {
        question: r`Two cars start 300 miles apart and drive toward each other, meeting after 2.5 hours. One car travels at 55 miles per hour. How fast does the other car travel, in miles per hour?`,
        options: [r`120`, r`65`, r`175`, r`60`],
        correctAnswer: 1,
        explanation: r`The gap closes at $300 \div 2.5 = 120$ miles per hour, and toward each other the speeds add, so the other car goes $120 - 55 = 65$ miles per hour. 120 is the combined speed. 175 adds 55 to it instead of subtracting, and 60 splits the 120 evenly.`,
      },
      {
        question: r`A runner jogging at 6 miles per hour is 2 miles ahead of a cyclist going the same way. The cyclist catches up in 15 minutes. What is the cyclist's speed in miles per hour?`,
        options: [r`8`, r`14`, r`2`, r`6.13`],
        correctAnswer: 1,
        explanation: r`The gap of 2 miles closes in $\frac{1}{4}$ hour, so it closes at 8 miles per hour. In the same direction the closing speed is the difference, so the cyclist goes $6 + 8 = 14$ miles per hour. 8 is only the closing speed, 2 subtracts 6 from it, and 6.13 divides 2 by 15 without changing minutes to hours.`,
      },
    ],
  },
  [r`A snail crawls 18 inches per minute. How do you convert this speed to feet per hour?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A truck averages 12 miles per gallon of diesel, and diesel costs 3.60 dollars per gallon. What is the fuel cost per mile driven?`,
        options: [r`\$0.30`, r`\$3.33`, r`\$43.20`, r`\$0.03`],
        correctAnswer: 0,
        explanation: r`Chain the rates so gallons cancel: $\frac{1 \text{ gal}}{12 \text{ mi}} \times \frac{3.60 \text{ dollars}}{1 \text{ gal}} = 0.30$ dollar per mile. \$3.33 divides miles per gallon by the price. \$43.20 multiplies the two rates, and \$0.03 slips a decimal place.`,
      },
      {
        question: r`A pump moves 1.2 liters of water per second. What is this rate in cubic meters per hour? (1 cubic meter = 1,000 liters)`,
        options: [r`4.32`, r`4,320`, r`72`, r`0.072`],
        correctAnswer: 0,
        explanation: r`Multiply by 3,600 seconds per hour and divide by 1,000 liters per cubic meter: $1.2 \times 3{,}600 \div 1{,}000 = 4.32$. 4,320 is liters per hour, with no change to cubic meters. 72 is liters per minute, and 0.072 is cubic meters per minute.`,
      },
      {
        question: r`A soup recipe calls for 2.5 cups of broth per batch. How many full batches can be made from 5 quarts of broth? (1 quart = 4 cups)`,
        options: [r`2`, r`50`, r`8`, r`12.5`],
        correctAnswer: 2,
        explanation: r`Match the units first: 5 quarts is $5 \times 4 = 20$ cups, and $20 \div 2.5 = 8$ batches. 2 divides the quarts by 2.5 without converting. 50 multiplies the 20 cups by 2.5, and 12.5 multiplies the 5 quarts by 2.5.`,
      },
      {
        question: r`A cheetah sprints at 30 meters per second. What is this speed in kilometers per hour? (1 kilometer = 1,000 meters)`,
        options: [r`1.8`, r`108`, r`8.33`, r`1,800`],
        correctAnswer: 1,
        explanation: r`Multiply by 3,600 seconds per hour and divide by 1,000 meters per kilometer: $30 \times 3{,}600 \div 1{,}000 = 108$. 1,800 is meters per minute, and 1.8 is kilometers per minute. 8.33 divides by 3.6 instead of multiplying, which flips the conversion.`,
      },
      {
        question: r`A plant grows 0.5 inch per day. How many weeks does it take to grow 1.75 feet? (1 foot = 12 inches)`,
        options: [r`42`, r`3.5`, r`294`, r`6`],
        correctAnswer: 3,
        explanation: r`1.75 feet is $1.75 \times 12 = 21$ inches, which takes $21 \div 0.5 = 42$ days, or $42 \div 7 = 6$ weeks. 42 stops at days. 3.5 divides the feet by 0.5 without converting, and 294 multiplies the days by 7 instead of dividing.`,
      },
      {
        question: r`A file downloads at 2.5 megabytes per second. How many minutes does a 3-gigabyte file take? (1 gigabyte = 1,000 megabytes)`,
        options: [r`1,200`, r`72,000`, r`20`, r`1.2`],
        correctAnswer: 2,
        explanation: r`3 gigabytes is 3,000 megabytes, which takes $3{,}000 \div 2.5 = 1{,}200$ seconds, or $1{,}200 \div 60 = 20$ minutes. 1,200 stops at seconds. 72,000 multiplies by 60 instead of dividing, and 1.2 divides 3 by 2.5 without changing gigabytes to megabytes.`,
      },
    ],
  },
  [r`How many square feet are in a square yard, and how many cubic feet are in a cubic yard? What is the trap?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A dump truck holds 324 cubic feet of gravel. How many cubic yards is that? (1 yard = 3 feet)`,
        options: [r`108`, r`36`, r`12`, r`8,748`],
        correctAnswer: 2,
        explanation: r`1 cubic yard is $3 \times 3 \times 3 = 27$ cubic feet, so 324 cubic feet is $324 \div 27 = 12$ cubic yards. 108 divides by 3, the length factor, and 36 divides by 9, the area factor. 8,748 multiplies by 27 instead of dividing.`,
      },
      {
        question: r`A poster is 2 feet wide and 3 feet tall. What is its area in square inches? (1 foot = 12 inches)`,
        options: [r`72`, r`10,368`, r`0.04`, r`864`],
        correctAnswer: 3,
        explanation: r`The poster is 6 square feet, and 1 square foot is $12 \times 12 = 144$ square inches, so it is $6 \times 144 = 864$ square inches. (Or 24 inches by 36 inches.) 72 multiplies by 12 only once. 10,368 uses the cubic factor of 1,728, and 0.04 divides by 144 instead of multiplying.`,
      },
      {
        question: r`A shipping box measures 18 inches by 12 inches by 8 inches. What is its volume in cubic feet? (1 foot = 12 inches)`,
        options: [r`144`, r`12`, r`1`, r`38`],
        correctAnswer: 2,
        explanation: r`The volume is $18 \times 12 \times 8 = 1{,}728$ cubic inches, and 1 cubic foot is $12^3 = 1{,}728$ cubic inches, so the box holds exactly 1 cubic foot. 144 divides by 12 only once, and 12 divides by 144. 38 adds the three edges instead of multiplying.`,
      },
      {
        question: r`Topsoil costs 30 dollars per cubic yard. How many dollars does 135 cubic feet of topsoil cost? (1 yard = 3 feet)`,
        options: [r`150`, r`450`, r`1,350`, r`4,050`],
        correctAnswer: 0,
        explanation: r`135 cubic feet is $135 \div 27 = 5$ cubic yards, which costs $5 \times 30 = 150$ dollars. 450 divides by 9 instead of 27, and 1,350 divides by 3. 4,050 prices each cubic foot as if it were a cubic yard.`,
      },
      {
        question: r`A tablecloth has an area of 1.5 square meters. What is its area in square centimeters? (1 meter = 100 centimeters)`,
        options: [r`15,000`, r`150`, r`1,500`, r`150,000`],
        correctAnswer: 0,
        explanation: r`1 square meter is $100 \times 100 = 10{,}000$ square centimeters, so 1.5 square meters is $1.5 \times 10{,}000 = 15{,}000$ square centimeters. 150 multiplies by 100 only once. 1,500 and 150,000 each slip a power of ten.`,
      },
      {
        question: r`A rug measures 72 inches by 108 inches. What is its area in square yards? (1 yard = 36 inches)`,
        options: [r`18`, r`54`, r`216`, r`6`],
        correctAnswer: 3,
        explanation: r`Change each length first: 72 inches is 2 yards and 108 inches is 3 yards, so the rug is $2 \times 3 = 6$ square yards. 54 is the area in square feet, and 18 divides those 54 square feet by 3 instead of 9. 216 divides the 7,776 square inches by 36 only once.`,
      },
    ],
  },
  [r`Pipe A fills a tank in 12 hours and pipe B fills it in 4 hours. How long do they take together?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Working together, three pumps drain a pond in 2 hours. Pump A alone takes 6 hours and pump B alone takes 4 hours. How many hours would pump C take alone?`,
        options: [r`8`, r`12`, r`2.4`, r`6`],
        correctAnswer: 1,
        explanation: r`Subtract the known rates from the combined rate: $\frac{1}{2} - \frac{1}{6} - \frac{1}{4} = \frac{6 - 2 - 3}{12} = \frac{1}{12}$, so pump C takes 12 hours. 8 subtracts the times ($6 + 4 - 2$). 2.4 is the time for pumps A and B together, and 6 repeats pump A's time.`,
      },
      {
        question: r`One hose fills a pool in 15 hours and a second hose fills it in 10 hours. Both hoses run together for 4 hours. What fraction of the pool is filled?`,
        options: [r`$\frac{4}{25}$`, r`$\frac{1}{6}$`, r`$\frac{1}{3}$`, r`$\frac{2}{3}$`],
        correctAnswer: 3,
        explanation: r`Together the hoses fill $\frac{1}{15} + \frac{1}{10} = \frac{5}{30} = \frac{1}{6}$ of the pool per hour, so 4 hours fill $4 \times \frac{1}{6} = \frac{2}{3}$. $\frac{1}{6}$ is the work of one hour only. $\frac{1}{3}$ is the part still empty, and $\frac{4}{25}$ adds the times as if they were one hose's time.`,
      },
      {
        question: r`Kai can rake a yard in 10 hours and Lu can rake it in 5 hours. They rake together for 2 hours, then Lu leaves and Kai finishes alone. How many more hours does Kai work?`,
        options: [r`4`, r`8`, r`6`, r`10`],
        correctAnswer: 0,
        explanation: r`Together they rake $\frac{1}{10} + \frac{1}{5} = \frac{3}{10}$ per hour, so 2 hours do $\frac{3}{5}$ and leave $\frac{2}{5}$. At $\frac{1}{10}$ per hour Kai needs $\frac{2}{5} \div \frac{1}{10} = 4$ hours. 8 subtracts 2 from Kai's 10 hours, 6 uses the $\frac{3}{5}$ already done as the part left, and 10 is Kai's time for the whole yard.`,
      },
      {
        question: r`Machine A stuffs 600 envelopes per hour and machine B stuffs 400 per hour. Alone, they would take 10 hours and 15 hours for a 6,000-envelope mailing. How many hours do they take working together?`,
        options: [r`25`, r`6`, r`12.5`, r`30`],
        correctAnswer: 1,
        explanation: r`Rates add: $600 + 400 = 1{,}000$ envelopes per hour, so 6,000 envelopes take 6 hours (check: $\frac{1}{10} + \frac{1}{15} = \frac{1}{6}$). 25 adds the times and 12.5 averages them, and both are slower than machine A alone. 30 subtracts the rates.`,
      },
      {
        question: r`One painting crew paints twice as fast as another. Together, the two crews paint a building in 6 hours. How long would the slower crew need by itself?`,
        options: [r`9`, r`12`, r`3`, r`18`],
        correctAnswer: 3,
        explanation: r`If the slower crew paints $r$ of the building per hour, the faster paints $2r$, so $3r = \frac{1}{6}$ and $r = \frac{1}{18}$: the slower crew takes 18 hours. 9 is the faster crew's time. 12 simply doubles 6, and 3 halves it.`,
      },
      {
        question: r`Rosa can sort a shipment in 4 hours and Tim can sort it in 12 hours. If they sort it together, what fraction of the shipment does Rosa sort?`,
        options: [r`$\frac{1}{4}$`, r`$\frac{1}{3}$`, r`$\frac{3}{4}$`, r`$\frac{1}{2}$`],
        correctAnswer: 2,
        explanation: r`Together they sort $\frac{1}{4} + \frac{1}{12} = \frac{1}{3}$ per hour, so the job takes 3 hours, and Rosa sorts $3 \times \frac{1}{4} = \frac{3}{4}$ of it. $\frac{1}{4}$ is Rosa's hourly rate, or Tim's share. $\frac{1}{3}$ is the combined hourly rate, and $\frac{1}{2}$ assumes they split the work evenly.`,
      },
    ],
  },
  [r`4 machines make 300 parts in 5 hours. How many parts do 6 machines make in 8 hours?`]: {
    kind: 'calc',
    more: [
      {
        question: r`Working at the same rate, 8 identical sewing machines make 240 shirts in 6 hours. How many of these machines are needed to make 300 shirts in 5 hours?`,
        options: [r`10`, r`60`, r`8.3`, r`12`],
        correctAnswer: 3,
        explanation: r`240 shirts took $8 \times 6 = 48$ machine-hours, or 5 shirts per machine-hour, so 300 shirts need 60 machine-hours, and in 5 hours that is $60 \div 5 = 12$ machines. 10 scales for the shirts but ignores the shorter time. 60 stops at machine-hours, and 8.3 lets the shorter time need fewer machines.`,
      },
      {
        question: r`A job takes 12 workers 15 days when they all work at the same rate. How many such workers are needed to finish the same job in 9 days?`,
        options: [r`20`, r`7.2`, r`18`, r`9`],
        correctAnswer: 0,
        explanation: r`The job is $12 \times 15 = 180$ worker-days, so finishing in 9 days takes $180 \div 9 = 20$ workers. 7.2 scales the wrong way, as if fewer days needed fewer workers. 18 adds 6 workers for the 6 fewer days, and 9 repeats the number of days.`,
      },
      {
        question: r`Working at the same rate, 4 identical robots assemble 96 units in 3 hours. How many minutes does one robot take to assemble one unit?`,
        options: [r`8`, r`1.875`, r`7.5`, r`30`],
        correctAnswer: 2,
        explanation: r`The robots worked $4 \times 3 = 12$ robot-hours, which is 8 units per robot-hour, so one unit takes one robot $60 \div 8 = 7.5$ minutes. 8 is units per robot-hour, not a time. 1.875 divides 180 minutes by 96 and forgets there were 4 robots, and 30 multiplies 7.5 by 4.`,
      },
      {
        question: r`A team of identical workers is tripled in size, and the team works for half as long. By what factor does the amount of work done change?`,
        options: [r`1.5 times as much`, r`6 times as much`, r`two-thirds as much`, r`one-sixth as much`],
        correctAnswer: 0,
        explanation: r`Work done is proportional to worker-hours, and $3 \times \frac{1}{2} = 1.5$, so the team does 1.5 times as much. 6 times multiplies by 2 instead of halving. Two-thirds divides by 3 and multiplies by 2, and one-sixth divides by both.`,
      },
      {
        question: r`A project needs 360 worker-hours. A team of 6 workers puts in 7.5 hours each day. How many days does the project take?`,
        options: [r`48`, r`60`, r`8`, r`45`],
        correctAnswer: 2,
        explanation: r`The team puts in $6 \times 7.5 = 45$ worker-hours per day, so 360 worker-hours take $360 \div 45 = 8$ days. 48 divides by the hours per day only, and 60 divides by the number of workers only. 45 is the worker-hours per day, not a number of days.`,
      },
      {
        question: r`Two identical copiers together make 1,500 copies in 25 minutes. How many copies does one copier make in an hour?`,
        options: [r`3,600`, r`1,800`, r`750`, r`30`],
        correctAnswer: 1,
        explanation: r`The two copiers worked 50 copier-minutes, which is 30 copies per copier-minute, so one copier makes $30 \times 60 = 1{,}800$ copies in an hour. 3,600 is the output of both copiers. 750 is one copier's output in only 25 minutes, and 30 is the per-minute rate.`,
      },
    ],
  },
  [r`What stays constant when $y$ varies directly with $x$, and when $y$ varies inversely with $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The value of $y$ varies inversely with $x$. If $x$ is multiplied by 4, what happens to $y$?`,
        options: [r`$y$ is multiplied by 4`, r`$y$ decreases by 4`, r`$y$ is divided by 4`, r`$y$ is divided by 16`],
        correctAnswer: 2,
        explanation: r`Inverse variation keeps the product $xy$ the same, so if $x$ becomes 4 times as large, $y$ must become $\frac{1}{4}$ as large. Multiplying by 4 describes direct variation. Decreasing by 4 treats the change as a fixed amount, and dividing by 16 squares the factor, which fits inverse variation with the square of $x$.`,
      },
      {
        question: r`The cost of gasoline varies directly with the number of gallons bought. 12 gallons cost 42 dollars. How many gallons can be bought for 63 dollars?`,
        options: [r`18`, r`33`, r`8`, r`21`],
        correctAnswer: 0,
        explanation: r`The ratio of cost to gallons stays at $42 \div 12 = 3.5$ dollars per gallon, so 63 dollars buys $63 \div 3.5 = 18$ gallons. 33 adds the 21 extra dollars to the 12 gallons. 8 treats the variation as inverse ($12 \times 42 \div 63$), and 21 is the extra dollars, not gallons.`,
      },
      {
        question: r`The number of days a food supply lasts varies inversely with the number of campers. The supply lasts 12 days for 15 campers. How many campers would make it last 20 days?`,
        options: [r`25`, r`9`, r`7`, r`23`],
        correctAnswer: 1,
        explanation: r`The product stays the same: $12 \times 15 = 180$ camper-days, so 20 days serves $180 \div 20 = 9$ campers. 25 treats the variation as direct. 7 subtracts 8 campers because the days went up by 8, and 23 adds them.`,
      },
      {
        question: r`The value of $y$ varies directly with $x$, and $y = 15$ when $x = 6$. Which of these pairs $(x, y)$ also fits the variation?`,
        options: [r`$(10, 9)$`, r`$(10, 19)$`, r`$(2, 45)$`, r`$(10, 25)$`],
        correctAnswer: 3,
        explanation: r`Direct variation keeps $\frac{y}{x}$ the same: $\frac{15}{6} = 2.5$, and $\frac{25}{10} = 2.5$ too. $(10, 9)$ and $(2, 45)$ keep the product $xy = 90$, which is inverse variation. $(10, 19)$ adds the same 4 to both numbers.`,
      },
      {
        question: r`For a gas kept at constant temperature, the volume varies inversely with the pressure. The volume is 16 liters at a pressure of 2.5 atmospheres. At what pressure, in atmospheres, is the volume 5 liters?`,
        options: [r`0.78`, r`8`, r`13.5`, r`200`],
        correctAnswer: 1,
        explanation: r`The product is constant: $2.5 \times 16 = 40$, so a volume of 5 liters needs a pressure of $40 \div 5 = 8$ atmospheres. 0.78 treats the variation as direct. 13.5 adds 11 to the pressure because the volume dropped by 11, and 200 multiplies 40 by 5 instead of dividing.`,
      },
      {
        question: r`The value of $y$ varies directly with $x$, and $y = 14$ when $x = 4$. Which equation relates $y$ and $x$?`,
        options: [r`$y = \frac{56}{x}$`, r`$y = x + 10$`, r`$y = 3.5x$`, r`$y = \frac{2}{7}x$`],
        correctAnswer: 2,
        explanation: r`Direct variation is $y = kx$, and $k = \frac{y}{x} = \frac{14}{4} = 3.5$, so $y = 3.5x$. $y = \frac{56}{x}$ uses the product, which is inverse variation. $y = x + 10$ adds a fixed amount, and $y = \frac{2}{7}x$ uses $\frac{x}{y}$ for $k$.`,
      },
    ],
  },
  [r`$y$ varies directly with the square of $x$. What happens to $y$ when $x$ is tripled, and what if $y$ varies inversely with the square of $x$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`The value of $y$ varies directly with the square of $x$. If $x$ increases by 50%, by what factor is $y$ multiplied?`,
        options: [r`1.5`, r`1.25`, r`0.44`, r`2.25`],
        correctAnswer: 3,
        explanation: r`Increasing $x$ by 50% multiplies it by 1.5, so $y = kx^2$ is multiplied by $1.5^2 = 2.25$. 1.5 leaves out the square. 1.25 adds half of the 50%, and 0.44 is $\frac{1}{2.25}$, which treats the variation as inverse.`,
      },
      {
        question: r`The number of square tiles needed to cover a floor varies inversely with the square of a tile's side length. With 4-inch tiles, 900 tiles are needed. How many 6-inch tiles are needed?`,
        options: [r`600`, r`400`, r`2,025`, r`1,350`],
        correctAnswer: 1,
        explanation: r`Write $N = \frac{k}{s^2}$: $900 = \frac{k}{16}$, so $k = 14{,}400$ and $N = 14{,}400 \div 36 = 400$. 600 leaves out the square ($3{,}600 \div 6$). 2,025 treats the variation as direct with the square, and 1,350 treats it as direct without the square.`,
      },
      {
        question: r`The load a wooden beam can carry varies directly with the square of its depth and inversely with its length. A beam 2 inches deep and 3 feet long carries 12 units of load. How many units can a beam 4 inches deep and 8 feet long carry?`,
        options: [r`9`, r`128`, r`18`, r`48`],
        correctAnswer: 2,
        explanation: r`Write $L = \frac{kd^2}{\ell}$: $12 = \frac{4k}{3}$, so $k = 9$ and $L = \frac{9 \times 16}{8} = 18$ units. 9 leaves out the square. 128 treats the length as direct ($L = kd^2\ell$), and 48 changes the depth but forgets to change the length.`,
      },
      {
        question: r`The force between two magnets varies inversely with the square of the distance between them. At 2 centimeters the force is 45 units. What is the force at 3 centimeters?`,
        options: [r`30`, r`20`, r`101.25`, r`5`],
        correctAnswer: 1,
        explanation: r`Write $F = \frac{k}{d^2}$: $45 = \frac{k}{4}$, so $k = 180$ and $F = \frac{180}{9} = 20$ units. 30 leaves out the square. 101.25 treats the variation as direct with the square, and 5 divides 45 by $3^2$ without first finding $k$.`,
      },
      {
        question: r`The value of $y$ varies directly with the square of $x$. After $x$ changes, $y$ is 16 times as large as before. What happened to $x$?`,
        options: [r`It was multiplied by 4`, r`It was multiplied by 16`, r`It was multiplied by 8`, r`It was multiplied by 256`],
        correctAnswer: 0,
        explanation: r`With $y = kx^2$, multiplying $x$ by $c$ multiplies $y$ by $c^2$, and $c^2 = 16$ gives $c = 4$. Multiplying by 16 leaves out the square. Multiplying by 8 halves 16 instead of taking its square root, and 256 squares 16 instead.`,
      },
      {
        question: r`The value of $y$ varies directly with $x$ and inversely with the square of $w$. When $x = 3$ and $w = 2$, $y = 6$. Which equation relates $y$, $x$ and $w$?`,
        options: [r`$y = \frac{8x}{w^2}$`, r`$y = \frac{4x}{w}$`, r`$y = \frac{xw^2}{2}$`, r`$y = \frac{2x}{w^2}$`],
        correctAnswer: 0,
        explanation: r`Write $y = \frac{kx}{w^2}$: $6 = \frac{3k}{4}$, so $k = 8$ and $y = \frac{8x}{w^2}$. $y = \frac{4x}{w}$ leaves out the square. $y = \frac{xw^2}{2}$ puts $w^2$ on top, which is direct variation, and $y = \frac{2x}{w^2}$ finds $k$ while ignoring $w$.`,
      },
    ],
  },
}
