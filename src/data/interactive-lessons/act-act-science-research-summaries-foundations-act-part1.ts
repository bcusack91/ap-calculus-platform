export const lessonData = {
  topicSlug: 'act-science-research-summaries-foundations-act',
  sections: [
    {
      id: 'srsf1-teach',
      type: 'text' as const,
      content: `# Research Summaries: Foundations

**Part 1 of 2 — What Each Experiment Changed**

ACT Science is an optional section: 40 questions in 40 minutes. Many of its passages describe two or three experiments on one topic. This part shows you how to tell the experiments apart.

### Four words to know

- A **trial** is one run of an experiment. In a table, one row is one trial.
- A **condition** is something the scientists set before a trial, such as the temperature or the number of fans.
- A condition is **varied** if it changes from trial to trial. It is **held constant** (fixed) if it has the same value in every trial.
- The **result** is what the scientists measure at the end, such as a time or a height. They do not set it. They only record it.

### Where to look

The heading of each experiment lists what was held constant, often in brackets: "Experiment 2 (2 fans)". The left column of its table lists the condition that was varied. The right column is the result.

**Worked example 1.** Students timed a toy boat crossing a tub of water.

- Experiment 1 (sail area 100 cm²): the boat was pushed by 1, 2 or 3 fans.
- Experiment 2 (2 fans): the boat had a sail area of 50, 100 or 150 cm².

*How did Experiment 2 differ from Experiment 1?*

- Step 1. Experiment 1: the fans were varied, and the sail was fixed at 100 cm².
- Step 2. Experiment 2: the sail was varied, and the fans were fixed at 2.
- Step 3. So in Experiment 2 the sail area was varied and the number of fans was held constant.

Write a short map like this next to each experiment. It answers most questions of this kind.

### Which experiment answers a question

An experiment can only tell you about a condition it **varied**. To learn what more fans do, you need the experiment in which the number of fans changed.

**Worked example 2.** Here are the results.

| Experiment 1 (sail 100 cm²) | Time (s) |
|---|---|
| 1 fan | 30 |
| 2 fans | 20 |
| 3 fans | 15 |

| Experiment 2 (2 fans) | Time (s) |
|---|---|
| Sail 50 cm² | 26 |
| Sail 100 cm² | 20 |
| Sail 150 cm² | 17 |

*A student predicts that a bigger sail makes the boat cross faster. Which results best support this?*

- Step 1. The prediction is about sail size.
- Step 2. Sail size was varied only in Experiment 2.
- Step 3. There the time fell from 26 s to 17 s as the sail grew. A shorter time means a faster crossing, so Experiment 2 supports the prediction.

The times in Experiment 1 fall too, but that is the fans at work. The sail never changed there.

### The beginner's trap

> A wrong choice often quotes true numbers from the wrong experiment. First ask which condition the question is about. Then use only the experiment that varied it. And remember: the result is never "varied". It is only measured.`
    },
    {
      id: 'srsf1-q1',
      type: 'quiz' as const,
      question: `Experiment 1: Students shone a lamp through a jar of water containing 2 drops of blue dye. The lamp was placed 10 cm, 20 cm or 30 cm from the jar, and the students measured how much light passed through.

Experiment 2: The procedure of Experiment 1 was repeated, except that the lamp was always 10 cm from the jar and the water contained 2, 4 or 6 drops of blue dye.

How did Experiment 2 differ from Experiment 1?`,
      options: [
        `The lamp distance was varied, and the dye was held at 2 drops.`,
        `The number of dye drops was varied, and the lamp was held at 10 cm.`,
        `The light passing through was varied, and the lamp was held at 10 cm.`,
        `The lamp distance and the number of drops were both varied together.`
      ],
      correctAnswer: 1,
      explanation: `The "except" sentence fixes the lamp at 10 cm and changes the number of drops, so the dye was varied in Experiment 2. Varying the lamp distance with 2 drops describes Experiment 1, not Experiment 2. The light passing through is the result the students measured, so it was never set, and no trial changed both conditions at once.`
    },
    {
      id: 'srsf1-q2',
      type: 'quiz' as const,
      question: `Students measured how far paper airplanes flew.

Experiment 1 (printer paper, launched from 1 m high): planes with wings 4 cm, 6 cm and 8 cm wide flew 3.0 m, 4.2 m and 5.0 m.

Experiment 2 (printer paper, wings 6 cm wide): planes launched from 1 m, 1.5 m and 2 m high flew 4.2 m, 5.1 m and 6.0 m.

Experiment 3 (wings 6 cm wide, launched from 1 m high): planes made of printer paper, card and tissue paper flew 4.2 m, 3.6 m and 2.5 m.

Which condition was varied in Experiment 3 but was the same in every trial of Experiment 1?`,
      options: [`Wing width`, `Launch height`, `Type of paper`, `Distance flown`],
      correctAnswer: 2,
      explanation: `Experiment 3 used printer paper, card and tissue paper, while every plane in Experiment 1 was printer paper. Wing width is the reverse: varied in Experiment 1 and fixed at 6 cm in Experiment 3. Launch height was 1 m in both experiments, and the distance flown is the result, not a condition the students set.`
    },
    {
      id: 'srsf1-q3',
      type: 'quiz' as const,
      question: `Students timed how long a fizzing tablet fizzed in a glass of water.

Experiment 1 (water at 20°C, not stirred): 1, 2 and 3 tablets fizzed for 60 s, 75 s and 90 s.

Experiment 2 (1 tablet, not stirred): in water at 10°C, 20°C and 40°C, the tablet fizzed for 90 s, 60 s and 30 s.

Experiment 3 (1 tablet, water at 20°C): in still water and in stirred water, the tablet fizzed for 60 s and 40 s.

A student wants to know whether the temperature of the water changes how long a tablet fizzes. The results of which experiment should the student use?`,
      options: [`Experiment 2 only`, `Experiment 1 only`, `Experiment 3 only`, `Experiments 1 and 3 only`],
      correctAnswer: 0,
      explanation: `Water temperature was varied only in Experiment 2, where the fizzing time fell from 90 s to 30 s as the water got warmer. Experiment 1 changed the number of tablets and Experiment 3 changed the stirring, and both kept the water at 20°C, so neither can show what temperature does. Adding them together does not help, because neither one varied the temperature.`
    },
    {
      id: 'srsf1-q4',
      type: 'quiz' as const,
      question: `Students planted 20 lettuce seeds in each tray and counted how many sprouted in one week.

| Experiment 1 (watered every day) | Seeds sprouted |
|---|---|
| Soil at 10°C | 4 |
| Soil at 20°C | 12 |
| Soil at 30°C | 18 |

| Experiment 2 (soil at 20°C) | Seeds sprouted |
|---|---|
| Watered every day | 12 |
| Watered every 2 days | 9 |
| Watered every 4 days | 3 |

A student predicts that more lettuce seeds sprout in warmer soil. Which results best support this prediction?`,
      options: [
        `Experiment 2: sprouting fell from 12 to 3 as watering became rarer.`,
        `Experiment 1: every tray in this experiment was watered each day.`,
        `Experiment 2: every tray in this experiment was kept at 20°C.`,
        `Experiment 1: sprouting rose from 4 to 18 as the soil got warmer.`
      ],
      correctAnswer: 3,
      explanation: `Soil temperature was varied in Experiment 1, and the number of seeds that sprouted rose at every step from 4 to 18, which is what the prediction says. The Experiment 2 drop from 12 to 3 is true, but it shows what watering does at a fixed 20°C. Daily watering and the fixed 20°C are conditions that were held constant, not results.`
    }
  ]
}
