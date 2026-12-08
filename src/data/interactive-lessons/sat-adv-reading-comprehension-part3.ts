export const lessonData = {
  topicSlug: 'sat-reading-comprehension-advanced',
  sections: [
    {
      id: 'advrc3-intro',
      type: 'text' as const,
      content: `# Reading Comprehension: Timed Drill

**Part 3 of 3 — Four Items at Full Difficulty**

Four items, mixed types. Target: five minutes for the set.

Function: name the sentence's role and its target from the sentences on either side, then match. Cross-text: read Text 2's last sentence first, say what it grants and what it limits, and strike any option that denies the data or recommends a policy. Structure: map the moves in order, then test each verb in the option against a sentence.

If two options survive, take the one that claims less.`
    },
    {
      id: 'advrc3-q1',
      type: 'quiz' as const,
      question: `For a century the falls were the reason the town existed: the mills took their power from the drop, and the town took its wages from the mills. The dam that submerged the falls in 1931 is therefore remembered as the end of something, and the memorial beside the spillway encourages the memory. The town's population, though, peaked in 1948. Whatever ended in 1931, it was not the town, and the memorial marks the death of an explanation as much as the death of a waterfall.

Which choice best describes the function of the sentence "The town's population, though, peaked in 1948" in the text as a whole?`,
      options: [
        'It supplies the fact that unsettles the memorial\'s account of 1931 as the end of the town.',
        'It establishes that the dam improved the town\'s economy by drawing new workers after 1931.',
        'It explains why the memorial beside the spillway was built long after the falls disappeared.',
        'It corrects the date at which the falls were submerged, moving it from 1931 to 1948.'
      ],
      correctAnswer: 0,
      explanation: `The sentence is the turn, marked by "though": a town said to have ended in 1931 kept growing for seventeen more years, and the last sentence draws the consequence ("it was not the town"). The improved-economy option turns the fact into a causal claim the passage never makes; the growth is used only to break the ending story. The corrects-the-date option invents a dispute: 1931 stands, and 1948 is a population peak, not a new date for the dam.`
    },
    {
      id: 'advrc3-q2',
      type: 'quiz' as const,
      question: `Text 1
Students who take notes by hand recall lecture material better than students who type, a result replicated across laboratories. Typists transcribe nearly verbatim, while writers must compress ideas into fewer words, and compression is the processing that fixes material in memory. Schools should accordingly steer students toward handwritten notes.

Text 2
The replicated studies observe each participant once, comparing lifelong writers with lifelong typists on a single unfamiliar task. Students who type notes daily develop compression habits of their own (abbreviating, restructuring, flagging) that a one-session design has no chance to observe. The laboratory gap is real. The one study that followed students across a full term found it narrowing month by month.

Based on the texts, how would the author of Text 2 most likely respond to the recommendation in Text 1?`,
      options: [
        'By denying that handwritten notes have ever produced better recall than typed notes, even in single sessions.',
        'By arguing that laptops should be banned from classrooms until longer studies of note-taking are complete.',
        'By agreeing that schools should steer typists toward handwriting, since the lab results are so consistent.',
        'By noting that a gap found in single sessions may shrink as typists adapt, so the advice outruns the data.'
      ],
      correctAnswer: 3,
      explanation: `Text 2 grants the data ("The laboratory gap is real") and limits it by design: one session on an unfamiliar task cannot observe habits that daily typists develop, and the term-long study found the gap narrowing. So the recommendation goes further than the evidence. The denying option contradicts the concession, and the ban option answers an over-strong recommendation with a stronger one that Text 2 never makes.`
    },
    {
      id: 'advrc3-q3',
      type: 'quiz' as const,
      question: `The proposal to reintroduce the lynx has now failed at two referendums, and after each defeat the campaign blamed public misinformation. Panel surveys collected before both votes tell a plainer story. Voters answered factual questions about the lynx correctly at high rates in both campaigns; in the second, opponents outscored supporters. What divides the sides, the surveys find, is not information but stakes: opposition concentrates in the small fraction of voters whose herds and livelihoods the animal would touch. A campaign that spends its budget correcting facts is speaking to the voters it already has.

Which choice best describes the overall structure of the text?`,
      options: [
        'It praises the campaign for the lynx, reviews its two defeats, and blames opponents for spreading misinformation.',
        'It describes two referendum campaigns, compares their survey results, and predicts the outcome of a third vote.',
        'It reports the campaign\'s explanation for defeat, offers survey evidence against it, and locates the divide in stakes.',
        'It notes that voters knew little about the lynx, argues this divided them, and proposes a campaign to correct facts.'
      ],
      correctAnswer: 2,
      explanation: `Three moves in order: the campaign's stated cause (misinformation), the survey evidence against it (high factual accuracy, opponents outscoring supporters), and the divide placed elsewhere ("not information but stakes"). The voters-knew-little option asserts the claim the surveys refute, taking the campaign's excuse for the passage's finding. The third-vote option adds a prediction the text never makes, and the praises option imposes advocacy on a passage that faults the campaign's strategy.`
    },
    {
      id: 'advrc3-q4',
      type: 'quiz' as const,
      question: `Text 1
Ancient DNA recovered from fourteenth-century plague victims shows that the medieval strain differs remarkably little from strains circulating today, which respond readily to antibiotics. Some historians conclude that the Black Death's staggering lethality owed less to the pathogen itself than to the medieval world: its crowding, its malnutrition, its absence of effective medicine.

Text 2
Similarity is scored across the whole genome, and virulence can turn on a handful of genes; how strongly those genes are expressed cannot be read from sequence at all. The medieval genomes are authentic and beautifully recovered. What they cannot yet tell us is how the strain behaved in a living host, which is the very thing the lethality debate is about.

Based on the texts, how would the author of Text 2 most likely respond to the conclusion described in Text 1?`,
      options: [
        'By denying that the medieval plague genomes were accurately recovered and sequenced from fourteenth-century victims.',
        'By objecting that genome-wide similarity cannot show how the strain behaved in hosts, so it does not settle the question.',
        'By agreeing that the medieval world\'s crowding, malnutrition, and lack of medicine fully explain the Black Death\'s lethality.',
        'By arguing that the medieval strain, despite its similarity to today\'s strains, would have resisted modern antibiotics.'
      ],
      correctAnswer: 1,
      explanation: `Text 2 grants the data ("authentic and beautifully recovered") and attacks the inference: whole-genome similarity cannot show virulence, which can turn on a few genes and on expression that sequence does not reveal. So the genomes do not settle whether the pathogen or the conditions made the plague lethal. The denying option contradicts the concession, and the fully-explain option puts Text 2 on one side of a debate it says the evidence cannot yet decide.`
    }
  ]
}
