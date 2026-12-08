export const lessonData = {
  topicSlug: 'sat-probability-two-way-tables-advanced',
  sections: [
    {
      id: 'prob-adv-p3-intro',
      type: 'text' as const,
      content: `# Probability & Two-Way Tables: Timed Drill

**Part 3 of 3 — Four Items at Test Pace**

Allow about **90 seconds each**. These tables take longer to read than most hard items, so spend the first 20 seconds on the selection sentence alone and write the pool ("out of ___") before reading the choices. With two selections, write two pools. Carry three decimal places and round once, then reread the last sentence: "not", "how many more" and "how many times" each change the answer.`
    },
    {
      id: 'prob-adv-p3-q1',
      type: 'quiz' as const,
      question: `The table shows $900$ orders at a print shop by product and turnaround.

| | Rush | Standard | Economy | Total |
|---|---|---|---|---|
| Posters | 81 | 144 | 75 | 300 |
| Flyers | 54 | 216 | 180 | 450 |
| Banners | 45 | 60 | 45 | 150 |
| Total | 180 | 420 | 300 | 900 |

One order is selected at random from the rush orders, and one order is selected at random from the economy orders. The probability that the rush order is for posters is how many times the probability that the economy order is for posters, to the nearest tenth?`,
      options: ['$1.8$', '$1.1$', '$0.6$', '$0.2$'],
      correctAnswer: 0,
      explanation: `Each selection is made inside a turnaround column, so each uses that column's total: rush $\\frac{81}{180} = 0.45$ and economy $\\frac{75}{300} = 0.25$, and $\\frac{0.45}{0.25} = 1.8$. The value $1.1$ is $\\frac{81}{75}$, the ratio of the raw counts (dividing both by the Posters row total gives the same thing). $0.6$ is the ratio upside down, and $0.2$ is the difference of the two probabilities.`
    },
    {
      id: 'prob-adv-p3-q2',
      type: 'quiz' as const,
      question: `A clinic recorded the outcome of $800$ appointments.

| | Kept | Rescheduled | Missed | Total |
|---|---|---|---|---|
| Physician | 252 | 63 | 45 | 360 |
| Nurse practitioner | 168 | 48 | 24 | 240 |
| Therapist | 120 | 50 | 30 | 200 |
| Total | 540 | 161 | 99 | 800 |

Next month the clinic expects $1{,}200$ physician appointments and $1{,}200$ therapist appointments. If each type of appointment is missed at the rate shown in the table, about how many more therapist appointments than physician appointments would be expected to be missed?`,
      options: ['$15$', '$30$', '$150$', '$180$'],
      correctAnswer: 1,
      explanation: `Physician: $\\frac{45}{360} = 0.125$, so $0.125(1{,}200) = 150$ missed. Therapist: $\\frac{30}{200} = 0.15$, so $0.15(1{,}200) = 180$ missed. The difference is $30$. The values $150$ and $180$ are the two expected counts before subtracting, and $15$ is the difference of the raw counts in the table, $45 - 30$, which even points the wrong way.`
    },
    {
      id: 'prob-adv-p3-q3',
      type: 'quiz' as const,
      question: `The table shows the $50$ instruments in a school's three music rooms. One entry is missing.

| | Violins | Cellos | Flutes | Total |
|---|---|---|---|---|
| Room 1 | 5 | 2 | 3 | 10 |
| Room 2 | 6 | ? | 6 | 24 |
| Room 3 | 7 | 6 | 3 | 16 |
| Total | 18 | 20 | 12 | 50 |

One of the three rooms is selected at random, and then one instrument is selected at random from that room. What is the probability that the selected instrument is a cello, to the nearest thousandth?`,
      options: ['$0.400$', '$0.333$', '$0.358$', '$0.500$'],
      correctAnswer: 2,
      explanation: `The missing entry is $24 - 6 - 6 = 12$. Each room is equally likely, so the probability is $\\frac{1}{3}\\left(\\frac{2}{10} + \\frac{12}{24} + \\frac{6}{16}\\right) = \\frac{1}{3}(0.200 + 0.500 + 0.375) \\approx 0.358$. The value $0.400$ is $\\frac{20}{50}$, which treats all $50$ instruments as equally likely. $0.500$ is the rate in Room 2 alone, and $0.333$ is only the probability of choosing a particular room.`
    },
    {
      id: 'prob-adv-p3-q4',
      type: 'quiz' as const,
      question: `The table shows $1{,}000$ movie tickets by type and day sold.

| | Weekday | Saturday | Sunday | Total |
|---|---|---|---|---|
| Adult | 150 | 260 | 190 | 600 |
| Child | 40 | 120 | 90 | 250 |
| Senior | 110 | 20 | 20 | 150 |
| Total | 300 | 400 | 300 | 1000 |

One ticket is selected at random from those sold on a weekday, and a second ticket is selected at random from those not sold on a weekday. Which statement about the probability that each selected ticket is a senior ticket is true?`,
      options: [
        'The first is about 0.73 and the second is about 0.27.',
        'The first is about 0.11 and the second is about 0.04.',
        'The first is about 0.37 and the second is about 0.05.',
        'The first is about 0.37 and the second is about 0.06.'
      ],
      correctAnswer: 3,
      explanation: `Weekday pool: $\\frac{110}{300} \\approx 0.37$. The second pool is $400 + 300 = 700$ tickets with $20 + 20 = 40$ senior tickets, so $\\frac{40}{700} \\approx 0.06$. The pair $0.73$ and $0.27$ divides both counts by the Senior row total, $150$, and the pair $0.11$ and $0.04$ divides both by $1{,}000$. The value $0.05$ is $\\frac{20}{400}$, which uses Saturday alone for the second selection.`
    }
  ]
}
