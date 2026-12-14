export const lessonData = {
  topicSlug: 'act-science-tables-graphs-thirty-plus-act',
  sections: [
    {
      id: 'stgt1-ranges',
      type: 'text' as const,
      content: `# Reading Tables & Graphs: 30+

**Part 1 of 3 — Tables with Conditions, Totals and Symbols**

Reminder: column by header and units, row by condition, answer where they meet. Hard table items stack filters on top of that.

### Range tables: pass every column

Some tables give each row a **range** or a **limit** ("6.0 to 7.5", "minimum 40"). The stem supplies one site and asks which rows, or how many, fit it. A row fits only if the site passes **every** column.

- Work one column at a time down all the rows, crossing out failures. Start with the column most likely to fail.
- **Edges count.** "6.0 to 7.5" includes 6.0 and 7.5, and "minimum 40" includes 40. "Below 40" and "more than 40" do not.
- A second condition in the stem ("in both spring and summer") doubles the checks: the row must pass each time.

### Worked example

| Variety | Soil pH range | Minimum rain (cm/yr) | Temperature range (°C) |
|---|---|---|---|
| J | 5.5 to 7.0 | 40 | 10 to 25 |
| K | 6.0 to 7.5 | 60 | 15 to 30 |
| L | 6.5 to 8.0 | 35 | 12 to 28 |
| M | 5.0 to 6.5 | 30 | 8 to 22 |

*A field has a soil pH of 6.5, 50 cm of rain per year and a mean temperature of 22°C. How many of the varieties can grow there?*

- Rain: K needs 60 cm, so K is out. J, L and M pass.
- pH 6.5: J passes; L and M pass **at the edge** of their ranges.
- 22°C: J and L pass; M passes at its upper edge.

**Three** varieties: J, L and M.

### The trap

> A student who treats an edge value as outside the range gets 1. A student who checks only pH gets 4. Neither slip feels careless, which is why both numbers are always among the choices.`
    },
    {
      id: 'stgt1-q1',
      type: 'quiz' as const,
      question: `The table gives the conditions under which five varieties of grass stay healthy.

**Table 1**

| Variety | Soil pH range | Temperature range (°C) | Maximum salt in soil (g/kg) |
|---|---|---|---|
| A | 5.5 to 7.0 | 10 to 30 | 2 |
| B | 6.0 to 8.0 | 15 to 35 | 5 |
| C | 6.5 to 7.5 | 5 to 25 | 4 |
| D | 7.0 to 8.5 | 12 to 32 | 3 |
| E | 6.0 to 7.0 | 18 to 28 | 6 |

A park has a soil pH of 7.0, a mean temperature of 26°C and 4 g/kg of salt in its soil. Based on Table 1, how many of the five varieties would stay healthy in the park?`,
      options: [`5`, `4`, `2`, `1`],
      correctAnswer: 2,
      explanation: `Salt rules out A (maximum 2) and D (maximum 3), and temperature rules out C, since 26°C is above 25°C. B and E pass all three columns, E at the edge of its pH range, so the answer is 2. Answering 4 skips the salt column, and 5 checks the pH column only. Answering 1 treats the edge value 7.0 as outside E's range.`
    },
    {
      id: 'stgt1-q2',
      type: 'quiz' as const,
      question: `A salamander survives only where the water temperature is from 8°C to 16°C and the dissolved oxygen is at least 7 mg/L. Table 1 gives measurements from five streams in two seasons.

**Table 1**

| Stream | Spring temperature (°C) | Spring oxygen (mg/L) | Summer temperature (°C) | Summer oxygen (mg/L) |
|---|---|---|---|---|
| 1 | 10 | 9 | 18 | 6 |
| 2 | 12 | 8 | 16 | 7 |
| 3 | 7 | 11 | 14 | 9 |
| 4 | 14 | 7 | 15 | 8 |
| 5 | 9 | 6 | 13 | 8 |

Based on Table 1, in how many of the streams could the salamander survive in both spring and summer?`,
      options: [`0`, `2`, `3`, `4`],
      correctAnswer: 1,
      explanation: `Stream 3 fails in spring (7°C), Stream 5 fails in spring (6 mg/L) and Stream 1 fails in summer (18°C). Streams 2 and 4 pass both seasons, each with a value exactly at a limit, so the answer is 2. Answering 3 checks spring only and 4 checks summer only. Answering 0 treats the limits 16°C and 7 mg/L as outside the safe range.`
    },
    {
      id: 'stgt1-totals',
      type: 'text' as const,
      content: `### Two running-total columns

When two columns are both running totals, **turn each into per-interval amounts before you compare them**. A total that stays the same means nothing happened in that interval.

**Worked example.** Total gas collected (mL) from two beakers:

| Minute | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Beaker A | 0 | 6 | 14 | 14 | 20 |
| Beaker B | 0 | 2 | 2 | 9 | 15 |

*During which minute did Beaker B produce more gas than Beaker A?*

Per minute, A made 6, 8, 0 and 6 mL, and B made 2, 0, 7 and 6 mL. Only from minute 2 to minute 3 did B make more: **7 mL against 0**. The trap: B's total is never above A's, so a student who compares totals answers "never".

### Symbol tables

Some tables use symbols explained by a key. A hard item gives raw numbers and asks which row they match. Turn each number into its symbol, column by column, then match the whole pattern.

**Worked example.** Key: ● = more than 100 per mL, ○ = 10 to 100 per mL, blank = fewer than 10 per mL.

| Sample | Diatoms | Green algae | Copepods | Rotifers |
|---|---|---|---|---|
| 1 | ● |  | ○ | ● |
| 2 | ● |  | ○ | ○ |
| 3 | ○ |  | ● | ○ |

*A new sample has 150 diatoms, 8 green algae, 40 copepods and 100 rotifers per mL. Its row would match which sample?*

Symbols: ●, blank, ○, ○. That is **Sample 2**. Sample 1 is the trap: it reads 100 rotifers as ●, but "more than 100" excludes 100.

### The trap

> The trap row differs from the right one in a single symbol, almost always the one at an edge of the key. Check that cell last and carefully.`
    },
    {
      id: 'stgt1-q3',
      type: 'quiz' as const,
      question: `Two light traps in a field recorded the total number of moths caught since sunset.

**Table 1**

| Hours after sunset | Trap 1 total | Trap 2 total |
|---|---|---|
| 0 | 0 | 0 |
| 1 | 12 | 5 |
| 2 | 20 | 15 |
| 3 | 26 | 28 |
| 4 | 30 | 40 |

Based on Table 1, during which hour did Trap 2 first catch more moths than Trap 1 caught in that same hour?`,
      options: [`Hour 0 to hour 1`, `Hour 1 to hour 2`, `Hour 2 to hour 3`, `Hour 3 to hour 4`],
      correctAnswer: 1,
      explanation: `Per hour, Trap 1 caught 12, 8, 6 and 4 moths and Trap 2 caught 5, 10, 13 and 12, so Trap 2 first caught more from hour 1 to hour 2 (10 against 8). Hour 2 to hour 3 is when Trap 2's total first passed Trap 1's, which compares totals instead of hourly catches. Hour 3 to hour 4 has the largest gap but is not the first, and in hour 0 to hour 1 Trap 1 caught more.`
    },
    {
      id: 'stgt1-q4',
      type: 'quiz' as const,
      question: `Table 1 shows four minerals in four soil samples. Key: ■ = more than 20% of the sample's mass, □ = from 5% to 20%, blank = less than 5%.

**Table 1**

| Sample | Quartz | Clay | Iron oxide | Organic matter |
|---|---|---|---|---|
| 1 | ■ | □ |  | □ |
| 2 | ■ | ■ | □ |  |
| 3 | □ | ■ |  | □ |
| 4 | ■ | □ | □ |  |

A fifth sample is 45% quartz, 20% clay, 8% iron oxide and 3% organic matter by mass. If it were added to Table 1, its row would match the row for:`,
      options: [`Sample 1`, `Sample 2`, `Sample 3`, `Sample 4`],
      correctAnswer: 3,
      explanation: `With the key, the fifth sample is ■ for quartz, □ for clay (20% is inside 5% to 20%), □ for iron oxide and blank for organic matter, which is the Sample 4 row. Sample 2 reads the 20% clay as "more than 20%". Sample 1 swaps the iron oxide and organic matter columns, and Sample 3 has the quartz and clay symbols reversed.`
    }
  ]
}
