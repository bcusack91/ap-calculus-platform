export const lessonData = {
  topicSlug: 'act-ratios-rates-proportions-foundations-act',
  sections: [
    {
      id: 'rrpf1-intro',
      type: 'text' as const,
      content: `# Ratios, Rates & Proportions: Foundations

**Part 1 of 2 — Ratios, Proportions and Unit Rates**

A **ratio** compares two amounts. If a class has 3 boys for every 5 girls, the ratio of boys to girls is $3 : 5$, read "3 to 5". Order matters: girls to boys is $5 : 3$.

### Part to part, part to whole

A team has 12 boys and 20 girls.

- Boys to girls compares **part to part**: $12 : 20$.
- Boys to the whole team compares **part to whole**: $12 : 32$, because $12 + 20 = 32$ players in all.

Simplify a ratio the way you simplify a fraction: divide both numbers by the same number. Dividing by 4 turns $12 : 20$ into $3 : 5$.

### Worked example 1: one amount is given

The ratio of cats to dogs at a shelter is $2 : 3$. There are 15 dogs. How many cats are there?

- **Step 1.** The ratio splits the animals into equal **parts**. The dogs are 3 parts, so one part is $15 \\div 3 = 5$ animals.
- **Step 2.** The cats are 2 parts: $2 \\times 5 = 10$ cats.
- **Check.** $10 : 15$ simplifies to $2 : 3$. It works.

### Proportions

A **proportion** says two ratios are equal, such as $\\frac{2}{3} = \\frac{10}{15}$. To find a missing number, **cross-multiply**: multiply the top of each fraction by the bottom of the other, and set the two products equal.

### Worked example 2: a recipe

A recipe uses 2 cups of oats for 5 servings. How many cups are needed for 12 servings?

- **Step 1.** Put cups on top and servings on the bottom in **both** fractions: $\\frac{2}{5} = \\frac{x}{12}$.
- **Step 2.** Cross-multiply: $5 \\times x = 2 \\times 12$, so $5x = 24$.
- **Step 3.** Divide both sides by 5: $x = 4.8$ cups.
- **Check.** 12 servings is a bit more than double 5, and 4.8 is a bit more than double 2.

### Unit rates

A **rate** compares two different units, such as dollars and pounds. The word **per** means "for each one". A **unit rate** is the amount for exactly one, and you find it by dividing.

If 4 pounds of apples cost 6 dollars, the unit rate is $6 \\div 4 = 1.50$ dollars per pound. Then 7 pounds cost $7 \\times 1.50 = 10.50$ dollars. Miles per gallon works the same way: 300 miles on 10 gallons is $300 \\div 10 = 30$ miles per gallon.

### Maps and scale drawings

A **scale** tells what one length on a map stands for. If 1 inch stands for 20 miles, then 3 inches stand for $3 \\times 20 = 60$ miles. If 2 inches stand for 20 miles, find what 1 inch stands for first: $20 \\div 2 = 10$ miles.

### The beginner trap: adding instead of multiplying

Going from 5 servings to 12 servings is not "7 more servings, so 7 more cups". Ratios grow by **multiplying**. Also watch part versus whole: with cats to dogs $2 : 3$, the cats are $\\frac{2}{5}$ of the animals, not $\\frac{2}{3}$.`
    },
    {
      id: 'rrpf1-q1',
      type: 'quiz' as const,
      question: `A jar holds 10 red marbles and 15 blue marbles and nothing else. What is the ratio of red marbles to the total number of marbles in the jar?`,
      options: [`$2 : 5$`, `$2 : 3$`, `$3 : 5$`, `$3 : 2$`],
      correctAnswer: 0,
      explanation: `The jar holds $10 + 15 = 25$ marbles, so red to total is $10 : 25$, which simplifies to $2 : 5$ after dividing by 5. $2 : 3$ is red to blue, a part-to-part ratio. $3 : 5$ is blue to total, and $3 : 2$ is blue to red.`
    },
    {
      id: 'rrpf1-q2',
      type: 'quiz' as const,
      question: `In a choir, the ratio of altos to sopranos is $3 : 4$. There are 24 sopranos. How many altos are in the choir?`,
      options: [`42`, `32`, `18`, `6`],
      correctAnswer: 2,
      explanation: `The sopranos are 4 parts, so one part is $24 \\div 4 = 6$, and the altos are $3 \\times 6 = 18$. 6 is the size of one part, and 42 is the whole choir. 32 turns the ratio upside down and multiplies 24 by $\\frac{4}{3}$.`
    },
    {
      id: 'rrpf1-q3',
      type: 'quiz' as const,
      question: `A store sells 6 pens for 4.20 dollars. At this price, how many dollars do 10 pens cost?`,
      options: [`42.00`, `7.00`, `2.52`, `0.70`],
      correctAnswer: 1,
      explanation: `The unit rate is $4.20 \\div 6 = 0.70$ dollars per pen, so 10 pens cost $10 \\times 0.70 = 7.00$ dollars. 0.70 stops at the price of one pen. 42.00 multiplies 4.20 by 10 without dividing by 6, and 2.52 multiplies 4.20 by $\\frac{6}{10}$, which is the scale turned upside down.`
    },
    {
      id: 'rrpf1-q4',
      type: 'quiz' as const,
      question: `On a hiking map, 2 centimeters represent 5 kilometers. Two lookout towers are 9 centimeters apart on the map. What is the actual distance between the towers, in kilometers?`,
      options: [`3.6`, `4.5`, `22.5`, `45`],
      correctAnswer: 2,
      explanation: `One centimeter stands for $5 \\div 2 = 2.5$ kilometers, so 9 centimeters stand for $9 \\times 2.5 = 22.5$ kilometers. 4.5 divides 9 by 2 and stops before multiplying by 5. 45 treats each single centimeter as 5 kilometers, and 3.6 uses the scale upside down ($9 \\times 2 \\div 5$).`
    }
  ]
}
