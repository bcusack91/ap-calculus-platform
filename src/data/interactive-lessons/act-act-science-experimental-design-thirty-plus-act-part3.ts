export const lessonData = {
  topicSlug: 'act-science-experimental-design-thirty-plus-act',
  sections: [
    {
      id: 'sedt3-error',
      type: 'text' as const,
      content: `# Experimental Design: 30+

**Part 3 of 3 — Error, Bias and Engineering**

Reminder: random error scatters readings both ways; systematic error pushes them one way. Hard items ask **which way** a mishap pushed a calculated result.

### Follow the error into the formula

1. Which **measured** quantity did the mishap change, and was it too big or too small?
2. Where does that quantity sit in the calculation: added, subtracted, on top, or on the bottom?
3. Carry the direction through. Too small on the bottom makes the result too **big**. Too big in a subtraction makes the difference too **small**.

Quantities measured **before** the mishap are untouched.

### Worked example

> To find the percent of water in a soil sample, a student weighed the wet soil, dried it in an oven, and weighed it again. Percent water = (wet mass minus dry mass) divided by wet mass, times 100. The oven was switched off early, and some water remained in the soil.

*How did this affect the calculated percent water?*

- Wet mass: measured first, unaffected.
- Dry mass: still holds water, so **too big**.
- Wet minus dry: too big is subtracted, so the water lost is **too small**.
- Same wet mass on the bottom, smaller top: percent water **too low**.

A student who reasons "dry mass too big, so the result is too big" skips step 2.

### Sampling bias has a direction too

Ask which members the method **left out**, and whether they sit above or below the average. Missing the small ones pushes the estimate **up**; missing the large ones pushes it **down**. A bigger biased sample is still biased, and a precise instrument cannot fix who was measured.

### The trap

> Options come in pairs with opposite directions and plausible reasons. Decide the direction from the formula or the missing group before reading them.`,
    },
    {
      id: 'sedt3-q1',
      type: 'quiz' as const,
      question: `A student found the density of a liquid. The student weighed an empty graduated cylinder on a balance, poured in exactly 50.0 mL of the liquid, and weighed the cylinder again. Density was calculated as (full mass minus empty mass) divided by 50.0 mL. When the empty cylinder was weighed, a damp paper towel had been left inside it; the towel was removed before the liquid was poured in.

Compared with the true density, the calculated density was most likely:`,
      options: [
        `too high, because the measured volume was too small.`,
        `too high, because the empty mass was too large.`,
        `too low, because the liquid's mass was too small.`,
        `too low, because the measured volume was too large.`,
      ],
      correctAnswer: 2,
      explanation: `The towel made the empty mass too large, and subtracting a number that is too large leaves the liquid's mass too small, so the density is too low. The volume was read as exactly 50.0 mL after the towel was gone, so both choices that blame the volume are wrong. Choosing "too high" because the empty mass was too large forgets that the empty mass is subtracted.`,
    },
    {
      id: 'sedt3-q2',
      type: 'quiz' as const,
      question: `An ornithologist estimated the mean wingspan of the songbirds in a park. Birds were caught at a feeder enclosed in a wire cage whose gaps were too narrow for the larger species to pass through. Over one season, 400 birds were caught, and each wingspan was measured with the same calipers.

Compared with the true mean wingspan of the park's songbirds, the estimate was most likely:`,
      options: [
        `accurate, since 400 birds is a large enough sample.`,
        `too high, since the caught birds were mostly larger.`,
        `accurate, since one tool measured every bird's wings.`,
        `too low, since large birds could not reach the food.`,
      ],
      correctAnswer: 3,
      explanation: `The cage kept the larger species out, so the sample held only smaller birds and its mean is below the park's true mean. A large sample does not cure sampling bias: 400 birds chosen this way are still the wrong birds. Using one set of calipers prevents measurement error but not this bias, and "too high" reverses which birds were left out.`,
    },
    {
      id: 'sedt3-engineering',
      type: 'text' as const,
      content: `### Best design: filter, then rank

1. Cross out every prototype that breaks **any** constraint or misses **any** criterion. Check every column, including yes/no columns.
2. **Edges pass.** "No more than 8" includes 8; "at least 70" includes 70.
3. Rank the survivors on the stated goal **only**.

### Worked example

> Each solar oven had to cost no more than 8 dollars and reach at least 70°C in 30 minutes. Among ovens meeting both, the goal was the smallest mass.

| Oven | Cost (dollars) | Highest temperature (°C) | Mass (g) |
|---|---|---|---|
| A | 6 | 70 | 900 |
| B | 9 | 85 | 600 |
| C | 7 | 68 | 500 |
| D | 8 | 74 | 1,100 |

*Which oven best meets the requirements?*

- B costs 9 dollars: out, though it is the hottest.
- C reaches only 68°C: out, though it is the lightest.
- A (70°C) and D (8 dollars) pass, each **at an edge**.
- Lighter of the two: **A**.

Treat edges as failures and no oven qualifies, so the student grabs C, the lightest.

### Conclusions from prototype tests

"Which conclusion is justified?" For each choice:
- Find two prototypes that differ **only** in the feature the claim names. No such pair means the claim is unsupported, even if it sounds true.
- Check the **direction** of the change in results.
- Check the **scope**. A fair pair of 30 cm blades supports a claim about 30 cm blades, not about 20 cm blades.

### The trap

> The best performer on the goal column usually breaks a limit, and the claim with the biggest difference in results usually rests on a confounded pair.`,
    },
    {
      id: 'sedt3-q3',
      type: 'quiz' as const,
      question: `Students built capsules to protect a raw egg dropped from 6 m. Each capsule had to have a mass of no more than 150 g, use materials costing no more than 3.00 dollars, and land with the egg uncracked. Among capsules meeting every requirement, the goal was the lowest cost.

| Capsule | Mass (g) | Cost (dollars) | Egg uncracked? |
|---|---|---|---|
| P | 120 | 2.50 | yes |
| Q | 150 | 1.75 | yes |
| R | 95 | 1.25 | no |
| S | 160 | 1.50 | yes |

Which capsule best meets the design requirements?`,
      options: [`Capsule P`, `Capsule Q`, `Capsule R`, `Capsule S`],
      correctAnswer: 1,
      explanation: `Capsule R cracked the egg and Capsule S is 160 g, so both fail even though they are the two cheapest. Capsule Q is exactly 150 g, which meets "no more than 150 g", and it costs less than P, so Q is best. Choosing P treats the edge value as a failure, and choosing R or S ranks on cost before checking the requirements.`,
    },
    {
      id: 'sedt3-q4',
      type: 'quiz' as const,
      question: `A team tested four prototype water filters by pouring the same muddy water through each one and measuring the cloudiness of the water that came out. A lower cloudiness means clearer water.

| Prototype | Sand layer (cm) | Charcoal layer (cm) | Gravel | Cloudiness (units) |
|---|---|---|---|---|
| W | 4 | 2 | fine | 18 |
| X | 8 | 2 | fine | 11 |
| Y | 8 | 2 | coarse | 15 |
| Z | 4 | 4 | coarse | 13 |

Which conclusion is justified by these tests?`,
      options: [
        `Coarse gravel gave cloudier water with an 8 cm sand layer.`,
        `Coarse gravel gave cloudier water with a 4 cm sand layer.`,
        `A thicker charcoal layer gave clearer water than a thin one.`,
        `A thicker sand layer gave cloudier water with fine gravel.`,
      ],
      correctAnswer: 0,
      explanation: `Prototypes X and Y differ only in gravel, both with 8 cm of sand, and the cloudiness rose from 11 to 15, so that claim rests on a fair pair. The only 4 cm prototypes, W and Z, differ in both charcoal and gravel, so neither the 4 cm gravel claim nor the charcoal claim is supported. W and X show that thicker sand gave clearer water, the opposite of "cloudier water with fine gravel."`,
    },
  ],
}
