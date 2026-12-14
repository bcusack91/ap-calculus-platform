export const englangSynthesisPart7Data = {
  topicSlug: 'englang-synthesis',
  sections: [
    {
      id: 'englangs7-intro',
      type: 'text' as const,
      content: `
# 🧷 Synthesis Writing

**Part 7 of 7 — Synthesis Review: From Source Set to Line of Reasoning**

---

| Section |
|---------|
| The Skills Map |
| Key Vocabulary |
| A Checklist for Every Source You Use |
| Transfer: New Pairings in the Parks Set |

> 🔑 **Key Concept:** Synthesis is a chain of decisions: read each source for what it claims and cannot show, map how the sources relate, group them by idea, integrate them accurately, and explain how each one advances **your** claim. A weak link anywhere, such as a misread source, a dropped quotation, or an overclaimed statistic, weakens the whole argument.

## The Skills Map

| Part | Skill | The one thing to remember |
|---|---|---|
| 1 | Synthesis vs. summary | Organize by your claims, not by source letter |
| 2 | Reading a source set | Log position, evidence, purpose, and **limits** for each source |
| 3 | Mapping relationships | Corroborate, extend, qualify, complicate, contradict; find the hinge phrase |
| 4 | Visual and quantitative sources | Say what the data measured, how strongly it supports you, and what it leaves out |
| 5 | Integration | Accurate signal verbs, short embedded quotations, a citation for every borrowed idea |
| 6 | Exam practice | Row B 4 needs specific evidence for every claim and consistent commentary |
`
    },
    {
      id: 'englangs7-vocab',
      type: 'text' as const,
      content: `
## Key Vocabulary

| Term | Meaning |
|---|---|
| **Question at issue** | The prompt's debate restated as one question you can hold each source against |
| **Source-introduction line** | The note giving author, title, publication, date, and genre before each source |
| **Position** | What a source holds on the question, or on the part of it the source addresses |
| **Purpose** | Why a source was written, and for whom |
| **Currency** | How up to date a source's information is |
| **Limits** | The edge of what a source can support: scope, stake, date, evidence type, silence |
| **Corroborate** | Independently support the same point |
| **Extend** | Carry another source's point to a new case, place, or consequence |
| **Qualify** | Set a condition or limit on another source's claim |
| **Complicate** | Raise a factor that makes another source's claim harder to accept as stated |
| **Contradict** | Make a claim incompatible with another source's claim |
| **Idea cluster** | A group of sources addressing the same part of the question, the core of one body paragraph |
| **Signal verb** | The verb that introduces a source and characterizes its stance |
| **Paraphrase / summary** | One idea restated at similar length / a main point condensed |
| **Cherry-picking** | Using only the parts of a source that help, while hiding the parts that undercut |
| **Overclaiming** | Saying evidence proves more than it measured |
| **Percentage points** | The difference between two percentages, found by subtraction |
`
    },
    {
      id: 'englangs7-quiz1',
      type: 'multiple-choice' as const,
      content: `
**Check Your Understanding** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'A student\'s source log records Riis\'s stance as "pro-park." Which revision makes the entry most useful for writing?',
            options: [
              'Backs parks of every kind in every part of the city',
              'Backs small parks inside tenement districts',
              'Opposes Central Park because it lies too far uptown',
              'Takes no stance, since the book is mainly about housing'
            ],
            correctAnswer: 1,
            explanation: 'Riis calls for "the small parks system" in "tenement districts," so the precise entry names the kind of park and where. He does not endorse every park, never attacks Central Park, and clearly takes a stance.'
          },
          {
            question: 'Riis credits a new park with ending riots, and Addams hopes small parks will keep young people out of the courts. Why is this pair weaker corroboration than Addams paired with Practice Source F?',
            options: [
              'The two are reformers\' judgments rather than separate kinds of evidence.',
              'Riis and Addams wrote about two different cities in two different decades.',
              'Addams\'s court figures prove what Riis could only assert about the riots.',
              'Neither of the two sources mentions parks or any other kind of green space.'
            ],
            correctAnswer: 0,
            explanation: 'Corroboration is strongest when sources differ in author, date, and evidence type; two reformers offering similar judgments add less than a memoir and a budget memo naming the same cost. Different cities and decades would add independence, the court figures prove no causal link, and both sources discuss parks.'
          },
          {
            question: 'Which signal verb most accurately introduces Olmsted\'s remark that a large park "will seriously interrupt cross-town communication wherever it occurs"?',
            options: [
              'grants',
              'celebrates',
              'disputes',
              'demonstrates'
            ],
            correctAnswer: 0,
            explanation: 'Olmsted is admitting a drawback of the kind of park he champions, so a conceding verb fits. He does not praise the interruption, argue against anyone, or offer proof.'
          }
        ]
      }
    },
    {
      id: 'englangs7-checklist',
      type: 'text' as const,
      content: `
## A Checklist for Every Source You Use

### Before You Cite It

- Did I read the introduction line **and** the excerpt?
- Is this the author's own view, or a view the author is quoting or describing?
- What part of the question does it address, and what does it leave out?

### When You Cite It

- Does my sentence lead with **my** claim, with the source in support?
- Does my signal verb match the source's stance (reports, argues, admits, warns, urges)?
- Am I quoting only the words that matter, embedded in my own sentence?
- For data: have I named the exact figure and its scope, and chosen a verb no stronger than the evidence?
- Is there a citation, for paraphrase and summary as well as quotation?

### After You Cite It

- Have I explained **how** this evidence supports my claim, in my own words?
- Does a second source in the paragraph corroborate, qualify, complicate, or extend this one?
- If the source cuts against me, have I conceded and responded rather than leaving it out?
`
    },
    {
      id: 'englangs7-checklist-2',
      type: 'text' as const,
      content: `
## Transfer: New Pairings in the Parks Set

The relationships in Part 3 are not the only ones. Strong writers keep finding links. Three more:

| Pair | Relationship | The link |
|---|---|---|
| **A and F** (a second look) | Corroborate, on costs | Olmsted himself grants that a large park "will seriously interrupt cross-town communication"; Source F counts costs in dollars. Even a park's champion admits it has costs, so weighing them is not hostility to parks. |
| **D and F** | Extend | Thoreau fears green land "partitioned off" for "a few"; Source F's tenants fear a park that raises rents and pushes them out. Exclusion can come from prices, not just fences. |
| **A and E** | Extend, with caution | Olmsted claims "Air is disinfected by sunlight and foliage"; Source E shows the least-shaded neighborhoods running hottest. The two concern different effects of trees (air quality vs. surface heat), and Olmsted's science is from 1870, so the link must be stated carefully. |

Notice that Sources A and F appeared in Part 3 as a **contradiction** (Olmsted dismissing tax-wary opponents) and appear here as **corroboration** (Olmsted admitting a cost). The same pair can stand in different relationships depending on which passage you use, so name the passage, not just the pair.

> 🔑 **AP Connection:** Whatever the topic of the synthesis prompt on exam day, the moves are the same: log each source, find the hinge phrases, cluster by idea, integrate accurately, and let your commentary, not the sources, carry the argument.
`
    },
    {
      id: 'englangs7-input',
      type: 'input-boxes' as const,
      content: `
**Applied Recall** ✍️

1) A source that raises a factor making another source's claim harder to accept as stated, without denying it outright, _______ that claim.

2) Saying a single data source "proves" a cause it did not measure is called _______.

3) Sources grouped because they address the same part of the question form an idea _______.
      `,
      exercise: {
        boxes: 3,
        correctAnswers: ['complicates', 'overclaiming', 'cluster'],
        hint1: 'Not contradicts; it makes the claim messier.',
        hint2: 'Claiming more than the evidence supports.',
        hint3: 'A bunch, a group, a ___.',
        explanation: 'A source that makes a claim harder to accept complicates it, stretching evidence past what it measured is overclaiming, and sources grouped by idea form an idea cluster.'
      }
    },
    {
      id: 'englangs7-quiz2',
      type: 'multiple-choice' as const,
      content: `
**AP-Style Practice** 🎯
      `,
      exercise: {
        questions: [
          {
            question: 'Thoreau fears land "partitioned off" for "a few"; Practice Source F reports tenants\' fear that a new park will raise rents and push them out. Read together, the two sources most nearly suggest that',
            options: [
              'tenants in the Mill District oppose any new green space nearby',
              'Thoreau would have backed the budget office\'s spending plan',
              'high rents can bar the poor from green space, like fences',
              'rising rents are the main reason private land gets fenced off'
            ],
            correctAnswer: 2,
            explanation: 'Thoreau warns of green land fenced for a few, and Source F describes a park that could push out the people near it, so together they show exclusion working through prices. The tenants fear displacement rather than green space, and neither source supports the other two readings.'
          },
          {
            question: 'Which sentence best synthesizes Olmsted\'s remark about cross-town traffic with Practice Source F?',
            options: [
              'Olmsted and the budget office both oppose new parks, citing traffic and money (Sources A, F).',
              'Olmsted proves parks block traffic, and the budget office proves they cost too much (Sources A, F).',
              'Even Olmsted granted that large parks carry costs (Source A), so weighing them is not hostility to parks (Source F).',
              'Olmsted wrote about traffic in 1870, and the budget office wrote about money in 2025 (Sources A, F).'
            ],
            correctAnswer: 2,
            explanation: 'This sentence relates the sources and draws an inference: if a park\'s champion admits costs, a budget office weighing them is not anti-park. The other sentences misstate both positions, overclaim with "proves," or place the sources side by side without a link.'
          },
          {
            question: 'A writer links Olmsted\'s claim that foliage disinfects air with Source E\'s data on canopy and heat. What caution matters most?',
            options: [
              'The two sources address different effects of trees, and Olmsted\'s science dates from 1870.',
              'Olmsted\'s lecture is too long to quote, so it should be summarized in a single short line.',
              'Source E is a visual source, so it cannot be paired with a prose source like Olmsted.',
              'Olmsted designed parks, so nothing he says about trees can be cited in an essay.'
            ],
            correctAnswer: 0,
            explanation: 'Air purity and surface heat are different effects, and an 1870 scientific claim needs a note about currency, so the link must be stated with care. Length does not bar quotation, visual sources pair well with prose, and a stake calls for caution, not exclusion.'
          }
        ]
      }
    }
  ]
};
