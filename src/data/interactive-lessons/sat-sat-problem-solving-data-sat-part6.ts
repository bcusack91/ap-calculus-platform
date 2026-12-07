export const satProbSolvDataPart6Data = {
  topicSlug: 'sat-problem-solving-data-sat',
  sections: [
    {
      id: 'psd6-intro',
      type: 'text' as const,
      content: `# Probability & Predictions

**Part 6 of 7 — SAT Probability Essentials**

### Predicting a Count ("How Many Would You Expect?")

Expected count $=$ (fraction from the sample or table) $\\times$ (size of the new group).

### Relative Frequency

A probability estimated from data is a relative frequency: $\\frac{\\text{times it happened}}{\\text{number of trials}}$. A coin that lands heads $28$ times in $50$ flips has a relative frequency of heads of $\\frac{28}{50} = 0.56$.

### Worked Example 1 — From a Sample to the Whole School

**In a random sample of $80$ students, $28$ prefer the later start time. The school has $1{,}200$ students. About how many would be expected to prefer it?**

| Step | Work |
|------|------|
| Fraction in the sample | $\\frac{28}{80} = 0.35$ |
| Expected count | $0.35 \\times 1200 = 420$ |

### Worked Example 2 — Fill the Missing Entry First

| | Yes | No | Total |
|---|---|---|---|
| Juniors | ? | $88$ | $160$ |
| Seniors | $90$ | $50$ | $140$ |

**What fraction of the students who said Yes are juniors?**

| Step | Work |
|------|------|
| Missing entry | $160 - 88 = 72$ |
| All who said Yes | $72 + 90 = 162$ |
| Fraction | $\\frac{72}{162} = \\frac{4}{9}$ |

> **SAT Tip:** "Of the students who said Yes" names the denominator. The planted answer $\\frac{72}{160}$ uses the junior total instead.`
    },
    {
      id: 'psd6-q1',
      type: 'quiz' as const,
      question: 'A bag has 4 red, 6 blue, and 5 green marbles. What is the probability of NOT drawing a red marble?',
      options: [
        '4/15',
        '11/15',
        '6/15',
        '2/3'
      ],
      correctAnswer: 1,
      explanation: 'Count the non-red marbles directly: 6 + 5 = 11 of the 15 marbles, so the probability of not drawing red is 11/15. (Same as 1 − 4/15.)'
    },
    {
      id: 'psd6-text2',
      type: 'text' as const,
      content: `### "Or" Questions: Add, Then Subtract the Overlap

**In a club of $40$ students, $18$ play soccer, $15$ are in band, and $6$ do both. What is the probability that a randomly chosen student plays soccer or is in band?**

$\\frac{18 + 15 - 6}{40} = \\frac{27}{40}$. The $6$ students who do both were counted twice, so they are subtracted once.

### Two Draws Without Replacement

**A bag has $5$ red and $7$ blue marbles. Two are drawn without replacement. What is the probability that both are red?**

| Step | Work |
|------|------|
| First draw is red | $\\frac{5}{12}$ |
| Second draw is red, one red gone | $\\frac{4}{11}$ |
| Both | $\\frac{5}{12} \\times \\frac{4}{11} = \\frac{5}{33}$ |

### Two Stages: Choose a Box, Then Draw

**Box 1 has $3$ red marbles out of $10$. Box 2 has $6$ red marbles out of $8$. A box is chosen at random, then one marble is drawn from it. What is the probability that it is red?**

| Step | Work |
|------|------|
| Through Box 1 | $\\frac{1}{2} \\times \\frac{3}{10} = \\frac{3}{20}$ |
| Through Box 2 | $\\frac{1}{2} \\times \\frac{6}{8} = \\frac{3}{8}$ |
| Total | $\\frac{3}{20} + \\frac{3}{8} = \\frac{21}{40}$ |

The planted answer pools the marbles: $\\frac{3 + 6}{10 + 8} = \\frac{1}{2}$. That is wrong because the boxes are equally likely, not the marbles.

### Hitting a Target Probability

**A bag has $6$ red and $9$ blue marbles. How many red marbles must be added so that the probability of drawing red is $\\frac{1}{2}$?**

$\\frac{6 + x}{15 + x} = \\frac{1}{2}$ gives $12 + 2x = 15 + x$, so $x = 3$. Adding red marbles changes the top AND the bottom.

### Comparing Two Groups in a Larger Table

| | Bus | Car | Walk | Total |
|---|---|---|---|---|
| Grade 9 | $60$ | $30$ | $30$ | $120$ |
| Grade 10 | $40$ | $60$ | $60$ | $160$ |

**How many times as likely is a Grade 9 student to take the bus as a Grade 10 student?**

Grade 9: $\\frac{60}{120} = 0.5$. Grade 10: $\\frac{40}{160} = 0.25$. So $0.5 \\div 0.25 = 2$ times as likely. Each fraction uses its own ROW total.`
    },
    {
      id: 'psd6-quiz2',
      type: 'multiple-choice' as const,
      content: '**Table Probability Problems** 🎯',
      exercise: {
        questions: [
          {
            question: 'A survey of 60 students: 25 juniors (15 have jobs, 10 do not) and 35 seniors (21 have jobs, 14 do not). If a student is selected at random from the seniors, what is the probability the student has a job?',
            options: ['$\\frac{3}{5}$', '$\\frac{21}{60}$', '$\\frac{21}{36}$', '$\\frac{36}{60}$'],
            correctAnswer: 0,
            explanation: '"From the seniors" makes 35 the denominator: $\\frac{21}{35} = \\frac{3}{5}$.'
          },
          {
            question: 'Using the same survey, if a student is selected at random from ALL 60 students, what is the probability the student is a junior who has a job?',
            options: ['$\\frac{1}{4}$', '$\\frac{15}{25}$', '$\\frac{3}{5}$', '$\\frac{15}{36}$'],
            correctAnswer: 0,
            explanation: 'One cell (15 juniors with jobs) over the grand total (60): $\\frac{15}{60} = \\frac{1}{4}$.'
          },
          {
            question: 'In a survey, 70% of respondents drink coffee, 40% drink tea, and 25% drink both. What percent drink neither coffee nor tea?',
            options: ['$15\\%$', '$10\\%$', '$25\\%$', '$30\\%$'],
            correctAnswer: 0,
            explanation: 'Coffee or tea (or both): 70 + 40 counts the 25% both-drinkers twice, so 70 + 40 − 25 = 85%. Neither: 100 − 85 = 15%.'
          }
        ]
      }
    },
    {
      id: 'psd6-dropdown',
      type: 'dropdown-select' as const,
      content: '**Pick the Right Denominator** — Match each question to the correct setup.',
      exercise: {
        dropdowns: [
          '"Selected at random from all students in the table" → [Cell ÷ grand total|Cell ÷ row total|Row total ÷ column total|Always 1/2]',
          '"Selected at random from those who answered Yes" → [Cell ÷ Yes-column total|Cell ÷ grand total|Yes total ÷ grand total|Cell ÷ No-column total]',
          '"What is the probability the spinner does NOT land on red?" → [Non-red sections ÷ all sections|Red sections ÷ all sections|1 ÷ red sections|Red ÷ non-red]',
          '"58% of a sample supports the plan. How many of 300 residents would you expect to support it?" → [300 × 0.58|300 ÷ 0.58|0.58 ÷ 300|300 − 58]'
        ],
        correctAnswers: ['Cell ÷ grand total', 'Cell ÷ Yes-column total', 'Non-red sections ÷ all sections', '300 × 0.58'],
        hint1: 'No restriction → the whole table is your world.',
        hint2: '"From those who answered Yes" → only the Yes column exists now.',
        hint3: '"NOT" → count the other outcomes. Expected count → total × proportion.',
        explanation: 'Unrestricted → grand total. "From [group]" → that group\'s total. NOT → count the complement. "How many would you expect" → multiply the total by the proportion.'
      }
    },
    {
      id: 'psd6-summary',
      type: 'text' as const,
      content: `## Key Takeaways — Counts and Two-Step Probability

| Question | Move |
|---|---|
| "How many would you expect?" | Fraction from the sample $\\times$ size of the new group |
| A missing table entry | Fill it from a row or column total first |
| "A or B" | Add, then subtract the overlap |
| Two draws without replacement | Multiply; the second fraction has one fewer on top and bottom |
| Choose a box, then draw | Multiply along each path, then add the paths |`
    }
  ]
};
