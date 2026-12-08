export const lessonData = {
  topicSlug: 'sat-reading-comprehension-advanced',
  sections: [
    {
      id: 'advrc2-intro',
      type: 'text' as const,
      content: `# Reading Comprehension: Traps & Speed

**Part 2 of 3 — Cross-Text Traps, Structure, and Pacing**

Part 1's cross-text pattern questioned the measure. Three more accept Text 1's result and question what produced it, where it applies, or whom it leaves out. For each, state what Text 2 grants and what it limits before you read the options.

### Pattern 9: Several things changed at once

> **Text 1.** A hospital that began a six-week mentorship for new nurses saw first-year resignations fall from 24 to 11 percent. Mentorship, its directors conclude, keeps new nurses.
>
> **Text 2.** That year the hospital also raised starting pay and ended mandatory overtime for new staff. Fewer nurses resigned. The record cannot separate the mentorship from the two changes that came with it.
>
> **Based on the texts, how would the author of Text 2 most likely respond to the directors' conclusion?**

- By questioning whether resignations among first-year nurses actually fell.
- By arguing that higher starting pay, not mentorship, kept the nurses from resigning.
- By claiming that mentorship programs have no effect on whether nurses resign.
- By pointing out that other changes coincided, so the drop cannot be credited to mentorship alone.

### Several changes: reasoning and trap

**Reasoning.** Granted: "Fewer nurses resigned." Questioned: which change did it. Text 2's own verb is "cannot separate," and the fourth option says the same.

**The trap.** "Higher starting pay, not mentorship." The pay raise really is in Text 2, so the option survives a quick check. But Text 2 names three candidates and refuses to choose. Any option that picks a winner, or says mentorship did nothing, asserts what Text 2 says the record cannot show.

### Pattern 10: The design does not reach the claim

Text 1 reports a trial and generalizes ("any school could do this"). Text 2 names a condition of the trial that will not hold elsewhere: volunteers, a short span, dedicated staff. Response: **the result holds under the trial's conditions and says nothing about the wider setting.**

**The trap.** An option attacking sample size ("too few participants"). Unless Text 2 makes the number the problem, that is your objection, not Text 2's. A second trap has Text 2 predict the opposite result "certainly."

### Pattern 11: The party left out

> **Text 1.** Seed libraries lend rare vegetable varieties at no cost, and varieties once held by a few collectors now grow in hundreds of gardens.
>
> **Text 2.** Borrowing a seed requires soil to put it in. The varieties spread among people who already had gardens; the library changed what they grow, not who can grow.

Response: **agreeing that the varieties spread while adding that only those with land could benefit.** Both halves are required. "Agrees fully" and "nothing spread" are the planted options.`
    },
    {
      id: 'advrc2-q4',
      type: 'quiz' as const,
      question: `Text 1
After a city painted bicycle lanes on forty of its streets, injuries to cyclists on those streets fell by a third. City engineers credit the lanes, which separate riders from moving cars.

Text 2
In the same season the city lowered the speed limit on those forty streets and banned curbside parking along them. Injuries fell. Whether riders were protected by the paint, by slower traffic, or by the absence of opening car doors is a question the injury count cannot settle.

Based on the texts, how would the author of Text 2 most likely respond to the engineers' explanation in Text 1?`,
      options: [
        `By contending that the lower speed limit did more to protect cyclists than the painted lanes did.`,
        `By noting that the lanes arrived with other changes, so the count cannot credit the lanes alone.`,
        `By doubting that injuries to cyclists on the forty streets fell by as much as a third.`,
        `By concluding that painted bicycle lanes do nothing to reduce the injuries cyclists suffer.`
      ],
      correctAnswer: 1,
      explanation: `Text 2 grants the fall ("Injuries fell") and lists three possible causes that the count "cannot settle" among. The speed-limit option picks one of the three as the winner, which is the choice Text 2 declines to make. The doubting option contradicts the concession, and the do-nothing option turns "cannot be credited alone" into "had no effect."`
    },
    {
      id: 'advrc2-q5',
      type: 'quiz' as const,
      question: `Text 1
In a twelve-week trial, 60 office workers who volunteered for a four-day week completed as many tasks as colleagues working five days. The trial shows that the shorter week costs nothing in output, and the firm should extend it to all 4,000 employees.

Text 2
The 60 chose to join, and they knew the arrangement would be reviewed after twelve weeks. People who ask for a trial and want it to continue have reasons to work hard that a permanent, company-wide schedule would not supply. The volunteers' output held. What happens when the schedule is neither chosen nor on probation is outside anything the trial observed.

Based on the texts, how would the author of Text 2 most likely respond to the recommendation in Text 1?`,
      options: [
        `By agreeing that output will hold across the firm but urging a trial longer than twelve weeks.`,
        `By objecting that 60 workers are too few to support any conclusion about office output.`,
        `By predicting that output will certainly fall once all 4,000 employees work four days.`,
        `By holding that willing, temporary participants cannot show what a permanent rule would do.`
      ],
      correctAnswer: 3,
      explanation: `Text 2 accepts the result ("The volunteers' output held") and says the firm-wide case, "neither chosen nor on probation," lies outside what the trial observed. The too-few option attacks sample size, which Text 2 never raises; its objection is to who the 60 were and what they knew, not how many. The certainly-fall option overcommits: Text 2 says the trial cannot tell us, not that output will drop.`
    },
    {
      id: 'advrc2-structure',
      type: 'text' as const,
      content: `### Pattern 12: Overall structure

> For thirty years the Pell Observatory logged one variable star's brightness by eye. In 1994 the staff reread the logbooks and found that estimates drifted upward whenever a new observer took over, then settled. The star had not changed; the observers had been learning. The observatory now publishes the old record with a correction for each observer's first year, a remedy some astronomers consider too generous to the early data.

**Which choice best describes the overall structure of the text?**

- It reports a criticism of an observatory's remedy and then defends the remedy against it.
- It describes a record, identifies a flaw found in it, and reports how the flaw is now handled.
- It compares observers' estimates of a star and ranks the observers by their reliability.
- It explains why a variable star's brightness changes and argues that the change was misread.

### Structure: reasoning and trap

**Reasoning.** Map the moves before reading the options, one verb and one noun each: thirty years of logs (a record); drift with each new observer (a flaw); corrected publication (the handling). The second option matches, in order.

**The trap.** "Reports a criticism and then defends the remedy." The astronomers' objection is the last thing you read, so it feels important. It sits in a trailing clause, and the passage never replies to it. A structure answer must weight each part as the passage does.

### Checking options, and pacing

**Test the verbs.** "Reports" and "describes" need only content. "Defends," "recommends" and "predicts" need the author to do that on the page. Then check the order of the moves.

**Pacing.** Function items about 60 seconds; structure about 70; cross-text about 80, reading Text 2's last sentence first.

**When two options survive,** pick the one that claims less: "may" over "proves," "cannot say" over "the true cause."`
    },
    {
      id: 'advrc2-q6',
      type: 'quiz' as const,
      question: `Why do the bells of Sant Miró ring seven minutes late? Villagers say a priest set them wrong in protest against a new railway timetable. The parish accounts mention no such protest. A simpler record survives in the clockmaker's invoice of 1887: the mechanism was regulated to local solar time, which at Sant Miró runs seven minutes behind the national standard. No one has reset it since.

Which choice best describes the overall structure of the text?`,
      options: [
        `It poses a question, sets aside a popular answer, and gives a documented one.`,
        `It recounts a priest's protest and traces its effect on a village's bells.`,
        `It contrasts solar time with standard time and argues for restoring the former.`,
        `It presents two explanations of a custom and declines to choose between them.`
      ],
      correctAnswer: 0,
      explanation: `The moves in order: a question (why late), the villagers' story and the accounts that fail to support it, then the invoice that explains the seven minutes. The recounts-a-protest option treats the rejected story as fact. The declines-to-choose option misses that the text does choose, calling the invoice "a simpler record" and offering no support for the protest; nothing in the text argues for restoring solar time.`
    },
    {
      id: 'advrc2-q7',
      type: 'quiz' as const,
      question: `Early reviews of the Lindqvist dictionary praised its 40,000 entries and complained about its price. Neither response touched what was new in it. Earlier dictionaries of the language defined each word by a synonym; Lindqvist defined each by three dated quotations and no synonym at all, so that a reader learned a word from its use. Within a generation every competitor had adopted the practice, and the entry count that reviewers admired had been surpassed many times.

Which choice best describes the overall structure of the text?`,
      options: [
        `It summarizes reviewers' praise and complaints, then sides with those who praised the work.`,
        `It lists a dictionary's features in order of importance, from entry count to quotations.`,
        `It describes an innovation in dictionary making, then reports reviewers' objections to it.`,
        `It notes what reviewers attended to, identifies what they missed, and reports its influence.`
      ],
      correctAnswer: 3,
      explanation: `Map: reviewers noticed size and price; the real novelty was definition by quotation; competitors then adopted it. The sides-with-the-praisers option fails on "Neither response touched what was new": the author sets both reactions aside, and the closing clause shows the admired entry count did not last. The innovation-then-objections option has the moves in the wrong order and invents objections to the quotations, which the reviewers never discussed.`
    }
  ]
}
