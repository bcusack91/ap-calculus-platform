export const actSciDesignPart3Data = {
  topicSlug: 'act-science-experimental-design-act',
  sections: [
    {
      id: 'sed3-improve',
      type: 'text' as const,
      content: `# Experimental Design

**Part 3 of 3 — Improving a Design, Error and Engineering**

### Fix the flaw

For "Which change would most improve the experiment?", find the flaw, then pick the choice that removes it without adding a new variable.

| Flaw | Fix |
|---|---|
| Two things changed at once | Hold the extra one constant |
| Very few subjects, or one trial each | Use more subjects; repeat and average |
| Groups differed before the test began | **Random assignment** to groups |
| Nothing to compare with | Add a control group |
| Sample drawn from an unusual subset (**sampling bias**) | Sample the whole population at random |

Another team **replicates** a finding only by repeating the same procedure on the same material.

### Sources of error

- **Random error** scatters readings both high and low, like reaction time on a stopwatch. Averaging repeated trials shrinks it.
- **Systematic error** (measurement bias) pushes every reading the same way, like a balance that reads 2 g high. Averaging does not help; fix the setup. Know the direction: heat escaping from an open cup makes a measured temperature rise **too small**.

### Worked example

> To test whether a mouthwash reduces bacteria, a student had 3 friends rinse with the mouthwash in the morning and 3 other friends rinse with water at night, then counted the bacterial colonies grown from a swab of each mouth. The mouthwash group had fewer.

Which change would most improve the experiment?

- Swab the mouthwash group twice instead of once
- Use larger groups that all rinse at the same time of day
- Use a stronger mouthwash so that the gap is bigger
- Weigh the colonies, not count them

Two flaws: the time of day changed along with the rinse, and 3 people per group is too few. Only the second choice removes both.

### The trap

A stronger mouthwash makes the result bigger, not fairer.`,
    },
    {
      id: 'sed3-q1',
      type: 'quiz' as const,
      question: `A student tested whether a sports drink improves sprint times. Members of the track team drank the sports drink and members of the chess club drank water. Everyone then ran 100 m, and the track team's times were faster.

Which change would best fix the main flaw in this experiment?`,
      options: [
        `Have every student sprint 200 m instead of 100 m`,
        `Assign students to the two drinks at random`,
        `Give the track team a larger serving of the drink`,
        `Time every sprint with two stopwatches`,
      ],
      correctAnswer: 1,
      explanation: `The groups differed before the test began: track athletes would outrun chess players with any drink. Random assignment spreads fast and slow runners across both drinks, so the drink is the only planned difference. A longer sprint or a larger serving keeps the same unequal groups, and a second stopwatch improves the timing without making the comparison fair.`,
    },
    {
      id: 'sed3-q2',
      type: 'quiz' as const,
      question: `A student burned a peanut under an uncovered metal can holding 100 g of water and used the water's temperature rise to calculate the energy released by the peanut. Much of the heat from the flame escaped into the air around the can.

Compared with the true value, the energy the student calculated was most likely:`,
      options: [
        `too low, because the water gained less heat than the peanut released.`,
        `too high, because the water gained more heat than the peanut released.`,
        `too high, because the escaping heat also warmed the thermometer.`,
        `correct, because the same heat escaped in every trial that was run.`,
      ],
      correctAnswer: 0,
      explanation: `The calculation counts only the heat that reached the water. Heat that escaped to the air was released by the peanut but never counted, so the temperature rise and the calculated energy are too small. Both "too high" choices get the direction backward. Losing heat in every trial is a systematic error: it makes every result low, it does not cancel.`,
    },
    {
      id: 'sed3-engineering',
      type: 'text' as const,
      content: `### Engineering passages

Some passages build and test a device instead of testing a hypothesis.

| Term | Meaning | Signal words |
|---|---|---|
| **Criteria** | What the design must achieve | "must hold at least", "the goal was" |
| **Constraints** | Limits the design must stay within | "no more than", "only"; cost, mass, size, materials |
| **Prototype** | A test version of the design | "Design A" |

### Choosing the best design

1. Cross out every prototype that breaks a constraint or fails a criterion.
2. Among the rest, choose the one that is best on the stated goal.

### Worked example

> Students built bridges from craft sticks. Each bridge had to hold at least 5 kg, and could use no more than 60 sticks. The goal was the lowest bridge mass.

| Design | Sticks | Mass (g) | Load held (kg) |
|---|---|---|---|
| A | 48 | 70 | 4.5 |
| B | 55 | 82 | 6.0 |
| C | 60 | 90 | 7.5 |
| D | 66 | 96 | 9.0 |

Which design best meets the requirements?

D holds the most but uses 66 sticks: it breaks the constraint. A is lightest but holds only 4.5 kg: it fails the criterion. B and C pass, and 82 g beats 90 g, so the answer is **B**.

### Testing and redesign

A prototype test is an experiment.

- Test every design the same way.
- Change **one feature** per redesign. If two change and the result improves, neither can be given the credit.
- Know what each test measures. Loading a bridge until it breaks measures "load held".

### The trap

"Holds the most" is not "best". The top performer often breaks a constraint, so check the limits first.`,
    },
    {
      id: 'sed3-q3',
      type: 'quiz' as const,
      question: `Students designed insulating sleeves for a drink can. Each sleeve had to cost no more than 2.00 dollars and be no thicker than 10 mm. The goal was the smallest temperature rise of a cold drink in 30 minutes.

| Sleeve | Cost (dollars) | Thickness (mm) | Temperature rise (°C) |
|---|---|---|---|
| W | 1.20 | 6 | 7.5 |
| X | 1.80 | 9 | 5.0 |
| Y | 1.90 | 12 | 3.5 |
| Z | 2.40 | 8 | 4.0 |

Which sleeve best meets the design requirements?`,
      options: ['Sleeve W', 'Sleeve X', 'Sleeve Y', 'Sleeve Z'],
      correctAnswer: 1,
      explanation: `Check the limits first. Sleeve Y is 12 mm thick and Sleeve Z costs 2.40 dollars, so each breaks a constraint even though they have the two smallest temperature rises. W and X both pass, and X has the smaller rise (5.0°C against 7.5°C), so X is best. Choosing Y picks the top performer without checking thickness; choosing W picks the cheapest, which was not the goal.`,
    },
    {
      id: 'sed3-q4',
      type: 'quiz' as const,
      question: `Engineers tested a bicycle helmet by dropping it, strapped to a test head, from 2 m onto a steel plate. Prototype 1 let too much force reach the head. For Prototype 2 the team used thicker foam and also switched to a different shell plastic. Prototype 2 passed the same test.

Which statement about the redesign is justified by these tests?`,
      options: [
        `The thicker foam alone caused the improvement.`,
        `The new shell plastic alone caused the improvement.`,
        `Neither change had any effect on the force.`,
        `The improvement cannot be credited to either change alone.`,
      ],
      correctAnswer: 3,
      explanation: `Two features changed between Prototype 1 and Prototype 2, so the comparison is confounded: the foam, the shell, or both together could explain the lower force. Crediting the foam alone or the shell alone ignores the other change. Saying neither change mattered is contradicted, because the result did improve.`,
    },
  ],
}
