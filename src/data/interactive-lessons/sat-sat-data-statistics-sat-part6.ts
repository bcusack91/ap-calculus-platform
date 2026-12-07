export const satDataStatsPart6Data = {
  topicSlug: 'sat-data-statistics-sat',
  sections: [
    {
      id: 'ds6-intro',
      type: 'text' as const,
      content: `# Data Analysis & Statistics

**Part 6 of 7 — Sampling and Study Design**

### Types of Studies

| Type | Description | Can show causation? |
|------|-------------|-------------------|
| Observational | Observe without intervention | No (only association) |
| Experiment | Randomly assign treatments | Yes! |
| Survey | Ask questions | No (only opinion) |

### Random Sampling

A sample is **representative** if every member of the population has an equal chance of being selected.

- **Random sample**: conclusions can be generalized to the population
- **Convenience sample** (e.g., only surveying friends): results may be biased

### Bias

- **Selection bias**: sample doesn't represent the population
- **Response bias**: wording of questions influences answers
- **Voluntary response bias**: only people with strong opinions respond

### SAT Wording to Watch For

❌ "The study **proves** that X causes Y" — only experiments with random assignment can suggest causation.

✓ "The study suggests an **association** between X and Y" — appropriate for observational studies.

---

### Worked Example 1 — Is the Conclusion Valid?

**A researcher gives Vitamin C to 50 volunteers and a placebo to 50 others (randomly assigned). The Vitamin C group had fewer colds. Conclusion: "Vitamin C reduces colds."**

| Check | Answer |
|-------|--------|
| Study type | Experiment (random assignment) |
| Random assignment? | Yes |
| Can conclude causation? | Yes — this is valid |

### Worked Example 2 — Why Only Association?

**A study surveys 1,000 adults and finds that coffee drinkers exercise more. Conclusion: "Coffee causes people to exercise."**

| Check | Answer |
|-------|--------|
| Study type | Observational (no intervention) |
| Confound? | Maybe: health-conscious people both drink coffee and exercise |
| Valid conclusion? | "Coffee consumption is **associated** with more exercise" — NOT "causes" |

### Margin of Error

When the SAT says "95% confidence interval is $52\\% \\pm 3\\%$":
- Plausible range: $49\\%$ to $55\\%$
- Larger sample → smaller margin of error
- The margin does NOT mean 3% of people changed their mind`
    },
    {
      id: 'ds6-quiz1',
      type: 'multiple-choice' as const,
      content: '**Study Design** 🎯',
      exercise: {
        questions: [
          {
            question: 'A researcher surveys students in the library about study habits. Why might this sample be biased?',
            options: ['People found there may study more than typical students', 'The number of students surveyed may be too small', 'Students were not randomly assigned to study habits', 'Surveys cannot measure how students study'],
            correctAnswer: 0,
            explanation: 'This is selection bias — library-goers likely study more, making the sample unrepresentative of all students. A small sample makes results less precise but is not the source of this bias, and random assignment matters for experiments, not for choosing whom to survey.'
          },
          {
            question: 'A study finds that ice cream sales and drowning rates are positively correlated. Can we conclude ice cream causes drowning?',
            options: ['No, because a third factor like hot weather may drive both', 'Yes, because the positive correlation is strong and clear', 'Yes, as long as the study used a large enough sample', 'No, because the correlation between them is not perfect'],
            correctAnswer: 0,
            explanation: 'This is an observational study, and correlation ≠ causation. Hot weather is a confounding variable that increases both ice cream sales and swimming (leading to more drownings). A larger sample or a stronger correlation would not fix that; only random assignment could.'
          },
          {
            question: 'Which study design can establish a cause-and-effect relationship?',
            options: ['Randomized controlled experiment', 'Observational study with a large sample', 'Survey with random sampling', 'Any study with a control group'],
            correctAnswer: 0,
            explanation: 'Only a randomized controlled experiment (random assignment to treatment/control groups) can establish causation.'
          }
        ]
      }
    },
    {
      id: 'ds6-text2',
      type: 'text' as const,
      content: `### Generalizability vs. Causation — Two Separate Questions

| Feature | Allows |
|---------|--------|
| Random **sampling** from population | Generalize results to the population |
| Random **assignment** to treatments | Conclude cause and effect |
| Both | Generalize + causation |
| Neither | Only describes the sample |

### SAT Conclusion Wording Guide

| Study Design | Valid Conclusion Wording |
|-------------|------------------------|
| Random sample, observational | "People who [X] tend to [Y]" |
| Random sample + random assignment | "[X] causes [Y] in the population" |
| Convenience sample, observational | "Among these participants, [X] is associated with [Y]" |

### Worked Example 3 — Margin of Error

**A poll of 400 voters: $58\\% \\pm 4\\%$ support a candidate.**

| Question | Answer |
|----------|--------|
| Confidence interval | $54\\%$ to $62\\%$ |
| Can we say majority support? | Yes — even the low end ($54\\%$) exceeds $50\\%$ |
| If interval were $48\\%$ to $62\\%$? | No — the interval includes values below $50\\%$ |`
    },
    {
      id: 'ds6-quiz2',
      type: 'multiple-choice' as const,
      content: '**Evaluating Conclusions** 🎯',
      exercise: {
        questions: [
          {
            question: 'A poll of 1,200 randomly selected adults shows 45% ± 3% favor a new law. Which conclusion is valid?',
            options: ['Between 42% and 48% of all adults likely favor the law', 'Between 45% and 48% of all adults likely favor the law', 'Exactly 45% of all adults in the population favor the law', 'Between 39% and 51% of all adults likely favor the law'],
            correctAnswer: 0,
            explanation: 'The margin of error extends 3 points on BOTH sides of the estimate: $45\\% - 3\\% = 42\\%$ to $45\\% + 3\\% = 48\\%$. A sample cannot show "exactly 45%," and the margin is applied once, not doubled (which would give 39% to 51%).'
          },
          {
            question: 'A study selects volunteers and randomly assigns them to exercise or no-exercise groups. The exercise group has lower blood pressure. Why can\'t we generalize to all adults?',
            options: ['The participants were not a random sample of the whole population', 'The participants were not randomly assigned to the two groups', 'Blood pressure varies too much from day to day', 'The participants were too few to be useful'],
            correctAnswer: 0,
            explanation: 'The volunteers WERE randomly assigned, so the study supports causation for people like them. But volunteers are not a random sample of all adults, so the results cannot be generalized to all adults.'
          },
          {
            question: 'A survey asks: "Don\'t you agree that taxes are too high?" This is an example of:',
            options: ['Response bias', 'Selection bias', 'Voluntary response bias', 'Random sampling'],
            correctAnswer: 0,
            explanation: '"Don\'t you agree..." leads respondents toward one answer. This is response bias from a poorly worded question.'
          }
        ]
      }
    },
    {
      id: 'ds6-text3',
      type: 'text' as const,
      content: `### Experiments: Treatment and Control

In an experiment the researcher GIVES a treatment. To show that the treatment causes a result:

- there is a **control group** that does not get the treatment (or gets a placebo),
- people are put into the groups **at random**, so the groups are alike in every other way,
- the two groups are compared at the end.

### Worked Example 3b — Does the Conclusion Follow?

**$80$ volunteers with headaches are randomly assigned to a new medicine or a placebo. The medicine group reports faster relief. Which conclusion is supported?**

The medicine caused faster relief FOR PEOPLE LIKE THESE VOLUNTEERS. Random assignment supports cause. Volunteers are not a random sample, so the result cannot be generalized to all people with headaches.

### Random Sampling vs. Random Assignment

| | What is random | What it lets you say |
|---|---|---|
| **Random sampling** | WHO is in the study | The result applies to the population the sample was drawn from |
| **Random assignment** | Which GROUP each person is put in | The treatment CAUSED the difference |
| Both | Both | Cause, for the whole population |
| Neither | Nothing | Only that an association was seen in this group |

### Parameter vs. Statistic

A **parameter** describes the whole population (the true percent of all voters). A **statistic** describes the sample (the percent of the $500$ voters polled). A statistic is used to ESTIMATE a parameter.

### Worked Example 4 — Who Does the Result Apply To?

**A researcher randomly selects $150$ juniors at one high school and finds that $62\\%$ sleep less than $7$ hours. To which group can this result be generalized?**

Only to the juniors at that school: that is the population the random sample came from. Not to all students at the school, and not to juniors everywhere.

### Three Ways a Survey Goes Wrong

| Problem | Example | Fix |
|---------|---------|-----|
| Convenience sample | Asking people leaving a gym about exercise | Select at random from the whole population |
| Voluntary response | An online poll anyone can answer | Choose who is asked; do not let people choose themselves |
| Leading wording | "Don't you agree that..." | Ask a neutral question |

A larger sample does NOT fix a biased method. It only gives a more precise wrong answer.`
    },
    {
      id: 'ds6-quiz3',
      type: 'multiple-choice' as const,
      content: '**Sampling and Conclusions** 🎯',
      exercise: {
        questions: [
          {
            question: 'A company randomly selects 200 of its 3,000 employees and asks about remote work. To which group can the results be generalized?',
            options: ['All 3,000 employees of the company', 'Only the 200 employees surveyed', 'All employees in the industry', 'All adults who work remotely'],
            correctAnswer: 0,
            explanation: 'A random sample lets you generalize to the population it was drawn from: the company\'s 3,000 employees. It says nothing about other companies.'
          },
          {
            question: 'A study finds that students who eat breakfast have higher grades. Students chose for themselves whether to eat breakfast. What can be concluded?',
            options: ['There is an association between breakfast and grades, but not that breakfast causes higher grades', 'Eating breakfast causes higher grades', 'Higher grades cause students to eat breakfast', 'There is no relationship between breakfast and grades'],
            correctAnswer: 0,
            explanation: 'With no random assignment, other factors may explain the difference, so only an association can be claimed.'
          },
          {
            question: 'A news site posts a poll that any visitor may answer, and 12,000 people respond. Why might the result not represent all adults?',
            options: ['The people who responded chose themselves, so they may differ from adults in general', 'The sample is too small to represent all adults', 'The poll was conducted online instead of on paper', 'Polls can never estimate what a population thinks'],
            correctAnswer: 0,
            explanation: 'A voluntary-response sample is biased no matter how large it is: people with strong opinions are more likely to answer.'
          }
        ]
      }
    },
    {
      id: 'ds6-text4',
      type: 'text' as const,
      content: `### Reading a Margin of Error

An estimate of $46\\%$ with a margin of error of $4$ percentage points means the true population percent is plausibly anywhere from $42\\%$ to $50\\%$.

| Claim | Supported? |
|-------|-----------|
| "Between $42\\%$ and $50\\%$ of the population agree" | Yes: it is the plausible range |
| "Exactly $46\\%$ of the population agree" | No: $46\\%$ is an estimate |
| "A majority of the population agree" | No: the range includes values below $50\\%$ |
| "$4\\%$ of the people surveyed answered incorrectly" | No: the margin is about sampling, not mistakes |

### Worked Example 5 — From a Percent to a Count

**In a random sample of employees at a company with $1{,}000$ employees, $60\\%$ favor a new schedule, with a margin of error of $5$ percentage points. What is a plausible number of all employees who favor it?**

The plausible percent runs from $55\\%$ to $65\\%$, so the count runs from $550$ to $650$. Any value in that range is plausible; $700$ is not.

### What Changes the Margin of Error

| Change | Margin of error |
|--------|-----------------|
| Larger random sample | Smaller |
| Smaller random sample | Larger |
| More variable population | Larger |

Two polls of the same population, one of $100$ people and one of $1{,}600$: the larger poll has the smaller margin of error, so its estimate is more precise.

### Worked Example 6 — Do Two Estimates Really Differ?

**Poll A estimates $48\\% \\pm 3\\%$ and Poll B estimates $52\\% \\pm 3\\%$ for the same question. Can you conclude that support is higher in B's population?**

Poll A's range is $45\\%$ to $51\\%$ and Poll B's is $49\\%$ to $55\\%$. The ranges overlap, so the data do not show a real difference.`
    },
    {
      id: 'ds6-quiz4',
      type: 'multiple-choice' as const,
      content: '**Margin of Error** 🎯',
      exercise: {
        questions: [
          {
            question: 'A random-sample poll estimates that 37% of voters support a measure, with a margin of error of 4 percentage points. Which is a plausible value for the percent of all voters who support it?',
            options: ['$40\\%$', '$32\\%$', '$42\\%$', '$50\\%$'],
            correctAnswer: 0,
            explanation: 'The plausible range is $33\\%$ to $41\\%$. Only $40\\%$ falls inside it.'
          },
          {
            question: 'A polling firm wants a smaller margin of error for its estimate. Which change would do that?',
            options: ['Survey a larger random sample', 'Survey a smaller random sample', 'Ask the question in a more persuasive way', 'Survey only people who are interested in the topic'],
            correctAnswer: 0,
            explanation: 'A larger random sample gives a more precise estimate. Changing the wording or choosing interested people adds bias; it does not reduce the margin.'
          },
          {
            question: 'In a random sample from a town of 20,000 residents, 30% recycle, with a margin of error of 2 percentage points. Which is a plausible number of residents who recycle?',
            options: ['$6{,}200$', '$5{,}200$', '$6{,}800$', '$600$'],
            correctAnswer: 0,
            explanation: 'The plausible range is $28\\%$ to $32\\%$ of $20{,}000$, which is $5{,}600$ to $6{,}400$. Only $6{,}200$ is inside it.'
          }
        ]
      }
    },
    {
      id: 'ds6-dropdown',
      type: 'dropdown-select' as const,
      content: '**Identify the Study Type** 🔍\n\nClassify each scenario.',
      exercise: {
        dropdowns: [
          { label: 'Researchers track 5,000 people over 10 years, recording diet and heart disease rates', options: ['Observational study', 'Experiment', 'Survey', 'Census'] },
          { label: 'Students are randomly assigned to use flashcards or re-reading, then tested', options: ['Experiment', 'Observational study', 'Survey', 'Case study'] },
          { label: 'A website asks visitors to rate their satisfaction with the product', options: ['Voluntary response survey', 'Random sample survey', 'Experiment', 'Observational study'] },
          { label: 'A doctor prescribes a new drug to patients who ask for it and tracks outcomes', options: ['Observational study', 'Experiment', 'Randomized trial', 'Survey'] }
        ],
        correctAnswers: ['Observational study', 'Experiment', 'Voluntary response survey', 'Observational study'],
        hint1: 'If researchers just observe/record without intervening → observational.',
        hint2: 'Random assignment to groups → experiment.',
        hint3: 'Only people who choose to respond → voluntary response bias. Doctor prescribing based on requests → no random assignment → observational.',
        explanation: 'Tracking without intervention = observational. Random assignment to groups = experiment. Website opt-in = voluntary response (biased — people with strong feelings respond). Doctor prescribing on request = no random assignment = observational.'
      }
    },
    {
      id: 'ds6-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 6

| Concept | Key Rule |
|---------|----------|
| Causation | Only from randomized experiments |
| Generalization | Only from random sampling |
| Association | Observational studies can show this |
| Confounding variable | Third variable explaining a correlation |
| Margin of error | Confidence interval = estimate ± margin |
| Larger sample | Smaller margin of error |

| Bias Type | Example |
|-----------|---------|
| Selection | Surveying only library users |
| Response | Leading questions |
| Voluntary response | Online opt-in polls |

- On the SAT, the wrong answer often claims causation from an observational study — always check!`
    }
  ]
};
