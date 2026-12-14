export const lessonData = {
  topicSlug: 'act-science-combining-figures-thirty-plus-act',
  sections: [
    {
      id: 'scft3-filter',
      type: 'text' as const,
      content: `# Combining Data from Several Figures: 30+

**Part 3 of 3 — The Passage Text as a Third Figure**

Reminder: a term that no figure shows is defined in the text. Find it before you touch the data.

### A cutoff at the end of a chain

The hardest cutoff questions put the cutoff on a variable that only the second figure shows. Carry **every** row through the bridge, then apply the cutoff, then count. Two edges catch strong students: a value exactly on the cutoff, and a row whose bridge value is missing from the second table and has to be interpolated.

**Worked example.** *Passage:* A frog species cannot breed in ponds with a pH below 5.5. Table 1 gives each pond's distance from a factory: A 1 km, B 3 km, C 5 km, D 2 km, E 8 km, F 4 km. Table 2 gives the pond pH at each distance: 1 km 4.8, 2 km 5.2, 3 km 5.5, 5 km 6.0, 8 km 6.4. *In how many ponds could the frogs breed?*

Carry each pond: A 4.8, B 5.5, C 6.0, D 5.2, E 6.4. Pond F (4 km) is not in Table 2; it falls between 5.5 and 6.0, so it is about 5.75. Ponds B, C, E and F are not below 5.5: **4**.

### The traps

- **The edge.** "Below 5.5" keeps Pond B. Dropping it gives 3.
- **The missing row.** Skipping Pond F because 4 km is not listed also gives 3.
- **The complement.** Ponds A and D are where the frogs cannot breed. Reread whether the question counts the ones that pass or the ones that fail.

### Starting amounts and groups together

When the text says which group each sample belongs to and how much each started with, build the missing number before adding. *Each of four trays held 50 seeds; Trays 1 and 3 were watered with salt water. Seeds sprouted: 41, 46, 28, 47.* Seeds that failed to sprout in the salt-water trays: (50 − 41) + (50 − 28) = 9 + 22 = **31**.

Check that you counted the complement of what the table counts, kept only the named group, and gave each group its own starting amount.`,
    },
    {
      id: 'scft3-q1',
      type: 'quiz' as const,
      question: `A species of pine cannot grow where the mean July temperature is below 10°C. Table 1 gives the elevation of six sites on a mountain. Table 2 gives the mean July temperature at different elevations on the mountain.

Table 1

| Site | Elevation (m) |
|---|---|
| P | 1,800 |
| Q | 2,600 |
| R | 2,200 |
| S | 3,000 |
| T | 1,400 |
| U | 2,000 |

Table 2

| Elevation (m) | Mean July temperature (°C) |
|---|---|
| 1,400 | 16 |
| 1,800 | 13 |
| 2,200 | 10 |
| 2,600 | 8 |
| 3,000 | 5 |

Based on the passage and Tables 1 and 2, at how many of the six sites could the pine grow?`,
      options: [`5`, `4`, `3`, `2`],
      correctAnswer: 1,
      explanation: `Carry each site into Table 2: T 16°C, P 13°C, R 10°C, Q 8°C and S 5°C, and Site U (2,000 m) lies halfway between 13°C and 10°C, at about 11.5°C. Sites T, P, U and R are not below 10°C, so the answer is 4. Answering 3 drops Site R, which is exactly 10°C, or skips Site U because 2,000 m is not listed. Answering 2 counts the sites where the pine cannot grow.`,
    },
    {
      id: 'scft3-q2',
      type: 'quiz' as const,
      question: `A gardener planted 40 lettuce seedlings in each of Beds A and B and 30 seedlings in each of Beds C and D. Beds A and C were covered with netting, and Beds B and D were left uncovered. The table shows the number of seedlings still undamaged by insects at two times.

| Bed | Undamaged at Week 2 | Undamaged at Week 5 |
|---|---|---|
| A | 38 | 33 |
| B | 29 | 17 |
| C | 27 | 24 |
| D | 22 | 9 |

Based on the passage and the table, by Week 5 how many seedlings in total had been damaged in the uncovered beds?`,
      options: [`13`, `26`, `44`, `54`],
      correctAnswer: 2,
      explanation: `The uncovered beds are B and D, which started with 40 and 30 seedlings. By Week 5, 40 − 17 = 23 were damaged in Bed B and 30 − 9 = 21 in Bed D, a total of 44. The value 26 adds the undamaged seedlings, which is what the table counts, and 54 uses a starting count of 40 for Bed D. The value 13 is the total for the covered beds.`,
    },
    {
      id: 'scft3-rules',
      type: 'text' as const,
      content: `### A definition applied to each column

Half-life, doubling time, lag time, percent change: the text defines it and the table never shows it. Compute it for each data set separately, from that set's **own** starting value, and only then compare.

**Worked example.** A culture's doubling time is the time its population takes to double.

| Time (h) | 0 | 2 | 3 | 4 | 6 |
|---|---|---|---|---|---|
| Culture X (cells/mL) | 200 | 320 | 400 | 500 | 800 |
| Culture Y (cells/mL) | 50 | 100 | 140 | 200 | 400 |

*Compared with Culture Y's doubling time, Culture X's is how many times as long?*

X doubles from 200 to 400 in 3 hours. Y doubles from 50 to 100 in 2 hours. X's doubling time is 3 ÷ 2 = **1.5 times** Y's.

**Traps.** Using one target for both cultures (400 cells, reached by X at 3 h and Y at 6 h) makes X look faster at doubling, the reverse of the truth. Comparing the final counts (800 and 400) answers a question nobody asked.

### A rule that brackets a value

Some passages give an ordering rule: a harder mineral scratches a softer one; an object floats in a liquid denser than itself; a filter holds back particles larger than its pores. Each yes or no in the results table then puts an unknown above or below a known value.

1. Put the known values in order, and find where each unknown's results switch from one answer to the other.
2. The two known values on either side of the switch bracket the unknown.
3. Rank the brackets. They do not overlap when each unknown switches at a different place.

*Bead P floats in a liquid of density 1.2 g/mL but sinks in one of 1.0 g/mL*, so P is between 1.0 and 1.2 g/mL.

**Trap.** Counting "floats" as a sign of high density reverses the ranking: the bead that floats in the most liquids is the least dense.`,
    },
    {
      id: 'scft3-q3',
      type: 'quiz' as const,
      question: `A drug's half-life in the blood is the time its concentration takes to fall to half of its starting value. The table shows the concentration of two drugs in a patient's blood after each was given.

| Time (hours) | Drug P (mg/L) | Drug Q (mg/L) |
|---|---|---|
| 0 | 64 | 96 |
| 2 | 51 | 48 |
| 4 | 40 | 24 |
| 6 | 32 | 12 |
| 8 | 25 | 6 |

Based on the passage and the table, compared with the half-life of Drug P, the half-life of Drug Q is:`,
      options: [`one-quarter as long`, `one-third as long`, `one-half as long`, `3 times as long`],
      correctAnswer: 1,
      explanation: `Use each drug's own start. Drug P falls from 64 to 32 mg/L in 6 hours, and Drug Q falls from 96 to 48 mg/L in 2 hours, so Q's half-life is one-third of P's. "One-half as long" uses 32 mg/L as the target for both drugs, which Q reaches after about 3 hours. "3 times as long" reverses the two drugs, and "one-quarter" compares the concentrations left at 8 hours.`,
    },
    {
      id: 'scft3-q4',
      type: 'quiz' as const,
      question: `An object floats in a liquid that is denser than the object and sinks in a liquid that is less dense than the object. Table 1 gives the densities of four liquids. Table 2 shows whether each of three plastic beads floated or sank in each liquid.

Table 1

| Liquid | Oil | Water | Salt water | Syrup |
|---|---|---|---|---|
| Density (g/mL) | 0.9 | 1.0 | 1.2 | 1.4 |

Table 2

| Bead | Oil | Water | Salt water | Syrup |
|---|---|---|---|---|
| X | sank | sank | floated | floated |
| Y | sank | sank | sank | floated |
| Z | sank | floated | floated | floated |

Based on the passage and Tables 1 and 2, which of the following lists the beads from most dense to least dense?`,
      options: [`Z, X, Y`, `X, Y, Z`, `X, Z, Y`, `Y, X, Z`],
      correctAnswer: 3,
      explanation: `Bracket each bead with Table 1. Y sank in salt water but floated in syrup, so it is between 1.2 and 1.4 g/mL; X is between 1.0 and 1.2; Z is between 0.9 and 1.0. From most dense to least, that is Y, X, Z. The list Z, X, Y treats floating in more liquids as a sign of greater density, which reverses the order, and X, Y, Z is only the order of the rows in Table 2.`,
    },
  ],
}
