export const actSciPacingPart1Data = {
  topicSlug: 'act-science-pacing-strategy-act',
  sections: [
    {
      id: 'sps1-first',
      type: 'text' as const,
      content: `# Science Strategy & Pacing

**Part 1 of 3 — Questions First on Data Passages**

The Science section is optional on the Enhanced ACT: **40 questions in 40 minutes**, so about one minute per question, reading included. The questions come in sets, each attached to a passage, and the passages come in three formats.

| Format | What you see | First move |
|---|---|---|
| Data representation | Tables and graphs with a short introduction | Go to the questions |
| Research summaries | Two or three experiments and their results | Go to the questions |
| Conflicting viewpoints | Two or more explanations in paragraphs | Read it all (Part 2) |

### Let the stem send you

On a data passage, do not study the figures first. Glance at what each one measures, then read the first question. The stem is a set of directions:

1. **Which figure:** "According to Table 2..."
2. **Which row or line:** the condition it names, such as "at 30°C" or "for Soil B".
3. **Which column or axis:** the quantity asked for, with its **unit**.

Put a finger on the row and on the column, and read the cell where they cross.

### Worked example

Table 1 describes seedlings of three grasses after 14 days.

| Grass | Height (cm) | Root length (cm) | Leaves |
|---|---|---|---|
| Fescue | 9 | 12 | 4 |
| Rye | 14 | 9 | 5 |
| Brome | 12 | 14 | 3 |

According to Table 1, what was the root length of the rye seedlings?

- 5 cm
- 9 cm
- 12 cm
- 14 cm

Row: **Rye**. Column: **Root length**. The cell is **9 cm**. 14 cm is the rye height (right row, wrong column). 12 cm is the fescue root length (wrong row). 5 is the rye leaf count.

### The trap

Every wrong choice is a number that really is in the table. Check that it sits in the row **and** the column the stem names.`
    },
    {
      id: 'sps1-q1',
      type: 'quiz' as const,
      question: `Table 1 shows four metal samples that were each given the same amount of heat.

| Metal | Starting temperature (°C) | Final temperature (°C) | Temperature rise (°C) |
|---|---|---|---|
| Aluminum | 20 | 30 | 10 |
| Iron | 22 | 42 | 20 |
| Copper | 21 | 44 | 23 |
| Lead | 20 | 89 | 69 |

According to Table 1, what was the final temperature of the iron sample?`,
      options: [`20°C`, `22°C`, `42°C`, `44°C`],
      correctAnswer: 2,
      explanation: `The stem names the row (iron) and the column (final temperature); the cell where they cross is 42°C. 22°C and 20°C are in the iron row but in the wrong columns: the starting temperature and the temperature rise. 44°C is in the right column but belongs to copper, one row down.`
    },
    {
      id: 'sps1-q2',
      type: 'quiz' as const,
      question: `Figure 1 is a line graph of time (min) on the x-axis, from 0 to 8, against temperature (°C) on the y-axis for two hot liquids left to cool. According to the key, the solid line is Liquid A and the dashed line is Liquid B. The solid line falls from 80°C at 0 min to 62°C at 4 min and 50°C at 8 min. The dashed line falls from 80°C at 0 min to 50°C at 4 min and 34°C at 8 min.

Based on Figure 1, at what time did Liquid A reach 50°C?`,
      options: [`2 min`, `4 min`, `6 min`, `8 min`],
      correctAnswer: 3,
      explanation: `The stem names Liquid A, and the key says Liquid A is the solid line. The solid line is at 50°C at 8 min. 4 min is when the dashed line (Liquid B) reached 50°C, the answer for the wrong line. At 2 min and 6 min the solid line is still above 50°C.`
    },
    {
      id: 'sps1-locate',
      type: 'text' as const,
      content: `### When there are several figures

Most stems name the figure. When one does not, match the **quantity and unit in the stem** to a column header or an axis label. Only one figure will carry it.

- The stem asks "how long": look for a header in seconds or minutes.
- The stem names a condition (a temperature, a species, a group): find the title, key or column that carries it.
- On a graph, read the **key** before any point. It says which line is which.

### Worked example

A student hung masses on a spring.

Table 1

| Mass (g) | Stretch (cm) |
|---|---|
| 100 | 4 |
| 200 | 8 |
| 300 | 12 |

Table 2

| Mass (g) | Time for 10 bounces (s) |
|---|---|
| 100 | 4 |
| 200 | 6 |
| 300 | 7 |

With the 300 g mass, how long did 10 bounces take?

- 4 s
- 7 s
- 12 s
- 30 s

"How long" asks for a time, and only Table 2 has a column in seconds. Row 300 g: **7 s**. The 12 comes from Table 1: the right row of the wrong table. 4 s is the 100 g row, and 30 s divides 300 by 10, arithmetic nobody asked for.

### Two-step stems

Some stems hide the row: "For the mass that stretched the spring 8 cm, how long did 10 bounces take?" Find the row in the table that lists the clue (Table 1: 8 cm is 200 g). Then carry that label to the table with the answer (Table 2: 200 g gives **6 s**).

### The trap

The same number often sits in two figures with different units. Here 4 is a stretch in centimeters and a time in seconds. Check the unit in the header, not just the digits.`
    },
    {
      id: 'sps1-q3',
      type: 'quiz' as const,
      question: `Students sampled three sites along a stream.

Table 1

| Site | Water speed (m/s) | Depth (cm) |
|---|---|---|
| 1 | 0.2 | 60 |
| 2 | 0.5 | 35 |
| 3 | 0.9 | 15 |

Table 2

| Site | Dissolved oxygen (mg/L) | Nitrate (mg/L) |
|---|---|---|
| 1 | 6 | 0.9 |
| 2 | 8 | 0.5 |
| 3 | 11 | 0.2 |

What was the nitrate concentration at Site 3?`,
      options: [`0.2 mg/L`, `0.9 mg/L`, `11 mg/L`, `15 mg/L`],
      correctAnswer: 0,
      explanation: `Nitrate appears only in Table 2, so go there, take the Site 3 row and read the nitrate column: 0.2 mg/L. 0.9 is Site 3 in Table 1 (a speed in m/s) and also Site 1 in the nitrate column, so it tempts twice. 11 mg/L is the dissolved oxygen at Site 3, the right row and the wrong column, and 15 is the depth in centimeters.`
    },
    {
      id: 'sps1-q4',
      type: 'quiz' as const,
      question: `Researchers measured moths from three populations. Figure 1 is a bar graph of average wing length (mm): Hill 18, Valley 22, Coast 25. Figure 2 is a bar graph of average body mass (mg) for the same populations: Hill 25, Valley 18, Coast 22.

Which population had the greatest average body mass?`,
      options: [`The Coast population`, `The Hill population`, `The Valley population`, `Hill and Coast were equal`],
      correctAnswer: 1,
      explanation: `The stem asks about body mass, and only Figure 2 has an axis in milligrams. Its tallest bar is Hill, at 25 mg. Coast has the tallest bar in Figure 1, but that figure shows wing length. Hill and Coast both show a 25, but in different figures with different units, so they are not equal in mass.`
    }
  ]
}
