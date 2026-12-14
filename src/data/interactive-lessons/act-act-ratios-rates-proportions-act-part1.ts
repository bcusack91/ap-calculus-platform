export const actRatioRatePart1Data = {
  topicSlug: 'act-ratios-rates-proportions-act',
  sections: [
    {
      id: 'rrp1-ratios',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions

**Part 1 of 3 — Ratios and Proportions**

A **ratio** compares quantities. "Juice to seltzer is $2 : 7$" means 2 parts juice for every 7 parts seltzer, not 2 ounces and 7 ounces.

### Parts and the multiplier

The real amounts are $2k$ and $7k$ for one multiplier $k$, and the **whole** is $9k$. Find $k$ and everything follows.

**Worked example.** A 72-ounce drink is juice and seltzer in the ratio $2 : 7$. How many ounces are seltzer?

1. Whole: $9k = 72$, so $k = 8$.
2. Seltzer: $7k = 56$ ounces.

- If the clue is a difference (30 more ounces of seltzer than juice), write $7k - 2k = 30$.
- Three parts work the same way: $2 : 3 : 7$ has a whole of $12k$.
- Because the whole is $9k$, the total must be a multiple of 9.

> **Trap:** $2 : 7$ compares part to part. Juice is $\\frac{2}{9}$ of the drink, not $\\frac{2}{7}$.

### Harder ratio questions

**Linking two ratios.** If $a : b = 2 : 3$ and $b : c = 4 : 5$, make the shared letter match. Scale to $a : b = 8 : 12$ and $b : c = 12 : 15$, so $a : b : c = 8 : 12 : 15$.

**A ratio that changes.** A club has members and guests in the ratio $3 : 4$. After 10 more members arrive, the ratio is $5 : 4$. How many guests are there?

1. Start: $3k$ members and $4k$ guests.
2. After: $\\frac{3k + 10}{4k} = \\frac{5}{4}$.
3. Cross-multiply: $12k + 40 = 20k$, so $k = 5$.
4. Guests: $4k = 20$. Check: $\\frac{25}{20} = \\frac{5}{4}$.

> **Trap:** only the group that changed gets the $+10$. The guests stay at $4k$.`
    },
    {
      id: 'rrp1-q1',
      type: 'quiz' as const,
      question: `A garden center mixes soil and compost in the ratio $5 : 3$. How many pounds of compost are in a 96-pound batch of the mix?`,
      options: [`12`, `36`, `57.6`, `60`],
      correctAnswer: 1,
      explanation: `The whole is $5k + 3k = 8k = 96$, so $k = 12$ and the compost is $3k = 36$ pounds. 12 is the size of one part and 60 is the soil. 57.6 takes $\\frac{3}{5}$ of 96, treating the part-to-part ratio as a fraction of the whole.`
    },
    {
      id: 'rrp1-q2',
      type: 'quiz' as const,
      question: `The ratio of cars to trucks in a parking lot is $7 : 2$. There are 45 more cars than trucks. How many vehicles are in the lot in all?`,
      options: [`18`, `63`, `81`, `405`],
      correctAnswer: 2,
      explanation: `Write the counts as $7k$ and $2k$. The difference is $5k = 45$, so $k = 9$ and the total is $9k = 81$. 63 is the number of cars and 18 is the number of trucks, each only one group. 405 treats 45 as the size of one part and multiplies it by the 9 parts.`
    },
    {
      id: 'rrp1-proportions',
      type: 'text' as const,
      content: `### Proportions

A **proportion** says two ratios are equal. Use one whenever a question says "at this rate" or "in the same ratio".

1. Write both ratios with the **same units in the same places**.
2. Cross-multiply: if $\\frac{a}{b} = \\frac{c}{d}$, then $ad = bc$.
3. Check that the answer is a sensible size.

**Worked example.** A recipe uses 5 cups of flour to make 12 muffins. How many cups of flour are needed for 30 muffins?

$$\\frac{5 \\text{ cups}}{12 \\text{ muffins}} = \\frac{x \\text{ cups}}{30 \\text{ muffins}}$$

$12x = 150$, so $x = 12.5$ cups. Check: 30 muffins is more than double 12, and 12.5 is more than double 5.

> **Trap:** proportions multiply; they never add. Going from 12 to 30 muffins is not "18 more, so 18 more cups".

### Scale drawings and maps

A **scale** is a ratio of drawing length to real length, so every scale question is a proportion.

**Worked example.** On a map, $\\frac{3}{4}$ inch represents 60 miles. Two towns are 2.5 inches apart on the map. How far apart are they?

1. Find what 1 inch represents: $60 \\div 0.75 = 80$ miles.
2. Multiply: $2.5 \\times 80 = 200$ miles.

**Areas use the scale twice.** On a floor plan, 1 inch represents 4 feet. A room that measures 3 inches by 5 inches on the plan is really 12 feet by 20 feet, which is 240 square feet. One square inch on the plan stands for $4 \\times 4 = 16$ square feet, not 4.

> **Trap:** convert each length first, then find the area.`
    },
    {
      id: 'rrp1-q3',
      type: 'quiz' as const,
      question: `A generator uses 14 gallons of fuel to run for 35 hours. At this rate, how many gallons of fuel does it use to run for 85 hours?`,
      options: [`34`, `64`, `99`, `212.5`],
      correctAnswer: 0,
      explanation: `Set up $\\frac{14}{35} = \\frac{x}{85}$, so $35x = 1{,}190$ and $x = 34$. 212.5 comes from a mismatched proportion, $\\frac{35}{14} = \\frac{x}{85}$. 64 adds 50 gallons because 85 is 50 more than 35, and 99 simply adds 14 and 85.`
    },
    {
      id: 'rrp1-q4',
      type: 'quiz' as const,
      question: `On a map, 1.5 centimeters represent 40 kilometers. Two lakes are 6.75 centimeters apart on the map. What is the actual distance between the lakes, in kilometers?`,
      options: [`405`, `270`, `180`, `4.5`],
      correctAnswer: 2,
      explanation: `6.75 centimeters holds $6.75 \\div 1.5 = 4.5$ lengths of 1.5 centimeters, and each stands for 40 kilometers, so the distance is $4.5 \\times 40 = 180$ kilometers. 4.5 stops before multiplying by 40. 270 treats each single centimeter as 40 kilometers, and 405 multiplies by 1.5 instead of dividing by it.`
    }
  ]
}
