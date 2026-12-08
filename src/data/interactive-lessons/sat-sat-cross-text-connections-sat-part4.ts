export const satCrossTextConnectionsPart4Data = {
  topicSlug: 'sat-cross-text-connections',
  sections: [
    {
      id: 'ctc4-intro',
      type: 'text' as const,
      content: `# Agreement Questions

**Part 4 of 7 — What Would Both Authors Accept?**

"Based on the texts, both authors would most likely agree with which statement?" Even authors who disagree sharply share **something**.

### The Two-Signature Test

Treat each choice as a statement that needs **two signatures**. Would the author of Text 1 sign it? Would the author of Text 2? If either would refuse, or one text gives no basis for the statement, eliminate it.

### Worked Example

> **Text 1:** Biologist Hannah Cole argues that researchers who post about their findings on social media help build public trust in science.
>
> **Text 2:** A survey found that people trusted scientists more after reading their posts only when the posts acknowledged uncertainty; confident, unqualified posts had no effect. Communication researcher Leo Marsh concludes that how scientists post matters as much as whether they do.

**Question:** Based on the texts, both Cole and Marsh would most likely agree with which statement?

| Choice | Cole | Marsh | Verdict |
|---|---|---|---|
| Scientists' public posts can affect how much people trust science. | Yes | Yes: some posts raised trust | **Correct** |
| Any post by a working scientist increases the public's trust in science. | Probably | No: some had no effect | One author only |
| Scientists should leave public communication to trained journalists. | No | No | Neither author |
| Posts that admit uncertainty make readers trust scientists less. | No | No: reverses his finding | Neither author |

The correct answer is **mild**: "can affect." Agreement answers usually are.`,
    },
    {
      id: 'ctc4-quiz',
      type: 'multiple-choice' as const,
      content: '**Practice: Two Signatures**',
      exercise: {
        questions: [
          {
            question: `Text 1: The four-day school week has spread across many rural districts, largely as a way to save money on transportation and heating. Supporters say students arrive more rested and that teachers appreciate the extra planning day.

Text 2: A study of rural districts that switched to four-day weeks found small declines in students' math scores over several years. The researchers caution that districts adopting the schedule should consider ways to make up the lost instructional time.

Based on the texts, both authors would most likely agree with which statement?`,
            options: [
              `The four-day school week improves students' math scores over several years.`,
              `Rural districts should end the four-day week to protect students' learning.`,
              `Teachers who work four-day weeks spend less time planning their lessons.`,
              `The four-day school week has been adopted in some rural school districts.`,
            ],
            correctAnswer: 3,
            explanation: `Both texts treat the four-day week as a real practice in rural districts, Text 1 by describing its spread and Text 2 by studying districts that switched. Text 2 found math declines, not improvements. Text 2 suggests making up lost time rather than ending the schedule, and Text 1 says teachers gain a planning day.`,
          },
          {
            question: `Text 1: Volcanologist Maria Santos argues that the 1815 eruption of Mount Tambora caused the cold, wet "year without a summer" in Europe in 1816, when crops failed across the continent.

Text 2: Climate historian Owen Radcliffe agrees that Tambora's ash and gases cooled the planet in 1816. He notes, though, that Europe was already in a cool period, and that the poor harvests were worsened by the economic disruption that followed the Napoleonic Wars.

Based on the texts, both Santos and Radcliffe would most likely agree with which statement?`,
            options: [
              `The Napoleonic Wars were the main cause of Europe's crop failures in 1816.`,
              `Europe's climate had been unusually warm in the years just before 1816.`,
              `The eruption of Mount Tambora contributed to cooler weather in 1816.`,
              `The eruption of Mount Tambora had no effect on Europe's harvests in 1816.`,
            ],
            correctAnswer: 2,
            explanation: `Santos credits the eruption with the cold year, and Radcliffe "agrees that Tambora's ash and gases cooled the planet," so both accept that the eruption contributed to cooler weather. Radcliffe says the wars worsened the harvests, not that they were the main cause. He says Europe was already in a cool period, and neither author denies the eruption's effect.`,
          },
        ],
      },
    },
    {
      id: 'ctc4-text2',
      type: 'text' as const,
      content: `## Agreement Inside a Disagreement

- **A background fact** both state before they argue
- **A point one author concedes**: "agrees that," "grants," "does not dispute"
- **Part of a claim**: both accept X and split over how much, or why
- **A problem both see**, though they differ about the fix

### Three Agreement Traps

1. **One author only.** Text 1 says it; Text 2 rejects it or never addresses it.
2. **Neither author.** A plausible idea that neither text supports.
3. **Too strong.** A sweeping version of a mild shared point: "always," "only," "proves."

### Worked Example

> **Text 1:** Translator Greta Corbett holds that a translated poem should keep the original's rhyme and meter, even if some literal meaning is lost. A poem's sound, she argues, is part of what it says.
>
> **Text 2:** Translator Tunde Adeyemi grants that sound matters in poetry, but he argues that forcing an English rhyme usually distorts the poet's images. He prefers unrhymed versions that stay close to the literal meaning.

**Question:** Based on the texts, both Corbett and Adeyemi would most likely agree with which statement?

| Choice | Corbett | Adeyemi | Verdict |
|---|---|---|---|
| The sound of a poem contributes to the poem's effect. | Yes | Yes: he "grants" it | **Correct** |
| A translation should keep rhyme even at some cost to meaning. | Yes | No: rhyme "distorts" | One author only |
| Literal meaning is the only thing a translator must carry over. | No | No: sound matters too | Too strong |
| Poems written in rhyme cannot be translated into English. | No | No | Neither author |

"Grants" marked the shared ground.`,
    },
    {
      id: 'ctc4-quiz2',
      type: 'multiple-choice' as const,
      content: '**Practice: Agreement Inside a Disagreement**',
      exercise: {
        questions: [
          {
            question: `Text 1: Economist Lars Berg argues that a four-day workweek can raise productivity, citing companies whose output stayed the same after employees began working one fewer day each week.

Text 2: Several companies that tried a four-day week reported that employees were less stressed and less likely to quit. Some managers, however, found that customer service suffered on the day the office was closed.

Based on the texts, both authors would most likely agree with which statement?`,
            options: [
              `Some companies have tried having employees work one fewer day each week.`,
              `Employees at companies with four-day workweeks are more likely to quit their jobs.`,
              `A four-day workweek always harms the customer service of the companies that adopt it.`,
              `Output fell at every company that adopted a four-day workweek.`,
            ],
            correctAnswer: 0,
            explanation: `Both texts describe companies that actually tried a four-day week, so both would accept this modest statement. Text 2 says only "some managers" saw customer service suffer, so "always" is too strong. Text 2 says employees were less likely to quit, and Text 1 says output stayed the same.`,
          },
          {
            question: `Text 1: Many nutrition experts have recommended eating breakfast every day. People who eat breakfast, studies show, tend to weigh less than those who skip it, and some experts have suggested that breakfast prevents overeating later in the day.

Text 2: In a controlled trial, researchers assigned some adults to eat breakfast and others to skip it. After sixteen weeks, the two groups had lost about the same amount of weight. The researchers note that earlier studies only observed people's habits, and breakfast eaters may differ from skippers in other ways, such as exercising more.

Based on the texts, both authors would most likely agree with which statement?`,
            options: [
              `Eating breakfast causes people to lose weight by preventing them from overeating later.`,
              `Breakfast eaters have been observed to weigh less, on average, than people who skip it.`,
              `Controlled trials are less reliable than studies that simply observe people's habits.`,
              `Adults who skip breakfast tend to exercise more than adults who eat breakfast.`,
            ],
            correctAnswer: 1,
            explanation: `Text 1 reports that breakfast eaters weigh less, and Text 2 accepts that observed pattern while questioning what causes it, so both would agree it has been observed. The causal claim is exactly what Text 2's trial undercuts. Text 2 relies on a controlled trial, so it would not call such trials less reliable, and it suggests that breakfast eaters, not skippers, may exercise more.`,
          },
        ],
      },
    },
  ],
}
