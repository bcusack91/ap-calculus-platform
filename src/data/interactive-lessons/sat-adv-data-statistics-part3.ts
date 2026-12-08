export const lessonData = {
  topicSlug: 'sat-data-statistics-advanced',
  sections: [
    {
      id: 'ds-adv-p3-intro',
      type: 'text' as const,
      content: `# Data & Statistics: Timed Drill

**Part 3 of 3 — 4 Questions, About 90 Seconds Each**

Before you divide anything, settle four things:

1. **Which group am I restricted to?** Its total is the denominator. Build it if a category is excluded or the total is blank.
2. **Rate or count?** Groups of different sizes are compared by rates only.
3. **Subtract or divide?** Percentage points subtract. "How many times" divides.
4. **What does the last clause ask for?** The intermediate value is always among the choices.`
    },
    {
      id: 'ds-adv-p3-d1',
      type: 'quiz' as const,
      question: 'A hotel recorded how its 560 bookings were made, by room type. One entry is missing.\n\n| | Website | Phone | Agent | Total |\n|---|---|---|---|---|\n| Standard | 150 | 54 | 46 | 250 |\n| Deluxe | 98 | ? | 40 | 210 |\n| Suite | 52 | 24 | 24 | 100 |\n| Total | 300 | 150 | 110 | 560 |\n\nWhat percent of all 560 bookings were Deluxe bookings made by phone, and what percent of phone bookings were Deluxe bookings? Round each to the nearest tenth of a percent.',
      options: [
        '48.0 percent and 12.9 percent',
        '12.9 percent and 48.0 percent',
        '12.9 percent and 34.3 percent',
        '34.3 percent and 48.0 percent'
      ],
      correctAnswer: 1,
      explanation: 'The missing cell is $210 - 98 - 40 = 72$, which checks against the Phone column, $54 + 72 + 24 = 150$. Out of all bookings, $72/560 = 12.9$ percent; restricted to phone bookings, the denominator is the column total, and $72/150 = 48.0$ percent. The option with 48.0 first reverses the two answers. Both options containing 34.3 percent use the Deluxe row total 210, which answers what percent of Deluxe bookings were made by phone, a quantity the question never asks for.'
    },
    {
      id: 'ds-adv-p3-d2',
      type: 'quiz' as const,
      question: 'A museum recorded which exhibit each of 880 visitors went to first, by ticket type.\n\n| | Fossils | Space | Art | Total |\n|---|---|---|---|---|\n| Adult | 120 | 96 | 144 | 360 |\n| Student | 70 | 168 | 42 | 280 |\n| Senior | 90 | 56 | 94 | 240 |\n| Total | 280 | 320 | 280 | 880 |\n\nConsider two quantities: the percent of students who went to Space first, and the percent of visitors going to Space first who were students. What is the positive difference between these two percentages, to the nearest tenth of a percentage point?',
      options: [
        '$33.4$',
        '$40.9$',
        '$7.5$',
        '$60.0$'
      ],
      correctAnswer: 2,
      explanation: 'The first quantity is restricted to students, so it uses the Student row total: $168/280 = 60.0$ percent. The second is restricted to visitors who chose Space, so it uses the column total: $168/320 = 52.5$ percent. The difference is $7.5$ percentage points. The $40.9$ choice replaces the second quantity with the grand-total share $168/880 = 19.1$ percent, and $33.4$ makes that substitution for the first quantity. The $60.0$ choice is the first percentage alone.'
    },
    {
      id: 'ds-adv-p3-d3',
      type: 'quiz' as const,
      question: 'A cafe recorded the size of 1,020 drink orders, by time of day.\n\n| | Small | Medium | Large | Total |\n|---|---|---|---|---|\n| Morning | 126 | 189 | 105 | 420 |\n| Midday | 66 | 132 | 132 | 330 |\n| Evening | 108 | 81 | 81 | 270 |\n| Total | 300 | 402 | 318 | 1020 |\n\nWhich of the following statements is supported by the table?',
      options: [
        'The percent of morning orders that were small is greater than the percent of evening orders that were small.',
        'Of all the large orders in the table, more than 50 percent were orders that were placed during the midday period.',
        'The percent of evening orders that were large is less than the percent of morning orders that were large.',
        'The percent of midday orders that were large is 15 percentage points above the percent for morning orders.'
      ],
      correctAnswer: 3,
      explanation: 'Midday orders were large at a rate of $132/330 = 40$ percent and morning orders at $105/420 = 25$ percent, a gap of 15 percentage points. The statement about small orders fails because $126/420 = 30$ percent is below $108/270 = 40$ percent, even though 126 is more than 108. The statement about evening large orders fails the same way: $81/270 = 30$ percent is above 25 percent although 81 is less than 105. Midday accounts for $132/318 = 41.5$ percent of the large orders, which is less than half.'
    },
    {
      id: 'ds-adv-p3-d4',
      type: 'quiz' as const,
      question: 'A college recorded the status of 1,160 graduates six months after graduation, by division.\n\n| | Employed in field | Employed out of field | Not employed | Total |\n|---|---|---|---|---|\n| Arts | 96 | 144 | 160 | 400 |\n| Business | 210 | 126 | 84 | 420 |\n| Sciences | 204 | 102 | 34 | 340 |\n| Total | 510 | 372 | 278 | 1160 |\n\nThe employment rate for a division is the number of its graduates who are employed, in or out of their field, divided by the number of its graduates. The employment rate for Sciences is how many times the employment rate for Arts, to the nearest hundredth?',
      options: [
        '$1.50$',
        '$1.28$',
        '$2.50$',
        '$0.67$'
      ],
      correctAnswer: 0,
      explanation: 'Combine the two employed columns first. Sciences: $(204 + 102)/340 = 306/340 = 0.90$. Arts: $(96 + 144)/400 = 240/400 = 0.60$. The ratio is $0.90/0.60 = 1.50$. The $1.28$ choice divides the raw counts, $306/240$, ignoring that Arts has 60 more graduates. The $2.50$ choice uses only the in-field column, $0.60/0.24$, and $0.67$ flips the comparison.'
    }
  ]
};
