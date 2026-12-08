export const lessonData = {
  topicSlug: 'sat-central-ideas-details-advanced',
  sections: [
    {
      id: 'advci1-intro',
      type: 'text' as const,
      content: `# Central Ideas & Details: The 700-800 Patterns

**Part 1 of 3 — What Hard Main-Idea Passages Look Like**

Hard main-idea texts are built on a **turn**: they grant something, then qualify it. The main idea is both halves. Every wrong answer keeps one half or pushes the qualification too far.

**Archetype 1: concede, then limit.** A remedy works or a result is confirmed, but only in some places, at some times, or less often than it seems. Signals: "yet," "a different matter," "the same data show." The right answer carries the concession and the limit together.

### Worked example

> Painting a warehouse roof white is a cheap way to cool the building. Surveys of forty warehouses confirm that a white roof lowers top-floor temperatures by several degrees on summer afternoons. Yet the same surveys find almost no change on the ground floor, where most staff work, because the heat there enters through loading doors. White roofs, the surveyors conclude, cool the part of the building that needed it least.

**Which choice best states the main idea of the text?**

- White roofs lower top-floor temperatures but do little for the ground floor, where most staff work.
- White roofs have been shown to make no real difference to the temperature inside a warehouse.
- Warehouse owners should stop painting roofs white and spend the money on cooling loading doors.
- Heat entering through loading doors is the main reason that warehouses become hot in summer.

### Reasoning

1. **Find the turn.** "Yet" splits the text: a confirmed benefit before it, a limit after it.
2. **Say both halves in your own words.** It cools the top floor; it barely touches the floor where people work.
3. **Match.** Only the first option holds both. It is correct.

Test each option: could someone have written it after reading only up to the turn, or only the last sentence? If so, it is wrong.

### The trap

- "No real difference" inflates the limit into failure. The text confirms a drop of several degrees upstairs. It tempts because the last sentence sounds dismissive.
- "Should stop painting" is a recommendation. The text describes a limit and gives no advice: no "should" in the text, none in the answer.
- "Loading doors" stretches a mechanism from one clause into a claim about all warehouse heat.
- A related shape: a warning sign is genuine **and** usually a false alarm. The answer again holds both.`
    },
    {
      id: 'advci1-q1',
      type: 'quiz' as const,
      question: `A city that converted its streetlights to LEDs cut lighting energy use per fixture by half, the outcome the conversion was funded to achieve. Satellite images from the following three years, however, show the city's total nighttime brightness unchanged: the money saved per fixture was spent lighting parks, paths, and building facades that had previously been dark. Cheaper light, the study's authors observe, turned out to mean more of it.

Which choice best states the main idea of the text?`,
      options: [
        'The LED conversion failed to cut energy use per fixture, so the city\'s total nighttime brightness was unchanged.',
        'The conversion halved energy per fixture, but the savings paid for new lighting that kept total brightness unchanged.',
        'Because cheaper LED light led to more lighting overall, cities should not convert their streetlights to LEDs at all.',
        'Satellite images proved unreliable for measuring the city\'s brightness, so the conversion\'s real effect remains unknown.'
      ],
      correctAnswer: 1,
      explanation: `Two-part main idea: the passage grants the funded outcome ("cut lighting energy use per fixture by half") and then supplies the limit and its mechanism ("total nighttime brightness unchanged" because savings bought new lighting). Only the choice pairing the per-fixture cut with the savings-financed new lighting carries both halves. The failure choice inflates the limit into a failure the text denies — the per-fixture cut is confirmed in the first sentence. The should-not-convert choice converts a described rebound effect into a recommendation the authors never make; noting that cheaper light meant more light is not advice to keep light expensive. The satellite-unreliability choice attacks the instrument, but the passage treats the satellite record as the reliable evidence that revealed the result.`
    },
    {
      id: 'advci1-q1b',
      type: 'quiz' as const,
      question: `A seaside town installed a tide gate, and flooding from ordinary high tides stopped: in the six years since, the harbor streets have flooded on three days, down from about forty a year. All three floods came during storms that sent rain down the river behind the gate while the gate was shut against the sea. The town's engineers still size its pumps, and insurers still set its premiums, by the worst flood expected in a decade, and that figure has not moved. The gate, one engineer remarked, has changed how often the streets flood, not how badly they can.

Which choice best states the main idea of the text?`,
      options: [
        'The gate has failed, since the harbor streets have continued to flood in the years since it was built.',
        'The gate traps river water during storms, so the town now floods more severely than it did before.',
        'The gate has made floods far less frequent without reducing the worst flood the town must plan for.',
        'The gate has not lowered premiums, because insurers set them by the worst flood expected in a decade.'
      ],
      correctAnswer: 2,
      explanation: `The engineer's closing remark gives both halves: flooding is much rarer (three days in six years, down from about forty a year), yet the worst expected flood "has not moved." The failure option inflates three floods into a verdict the first sentence contradicts. The more-severe option reverses the limit: the worst case is unchanged, not worse. The premiums option narrows the text to one supporting detail.`
    },
    {
      id: 'advci1-hedge',
      type: 'text' as const,
      content: `### Archetype 2: The standard account, complicated

The shape: "X is usually explained by Y. A researcher notes a complication." New evidence weakens the usual reading without replacing it with its opposite.

The author's verbs are small on purpose: "may," "suggests," "partly," "does not dispute," "two of five." The right answer is exactly as strong as the text.

### Worked example

> Bells cast in one foundry hang in thirty village churches, and the usual account takes this as proof that the foundry dominated the region's trade for a century. Halloran notes a complication: parish accounts show that twenty-six of the bells were bought secondhand after 1790, when church closures flooded the market. She does not dispute that the foundry sold widely; she argues that the spread may record a decade of resale, not a century of dominance.

**Which choice best states the main idea of the text?**

- Halloran shows that the foundry never sold bells outside its own town during the century in question.
- Halloran proves that all thirty bells reached their churches through resale after the closures of 1790.
- Halloran argues that church closures did more than any foundry to shape the region's trade in bells.
- Halloran uses purchase records to argue that the bells' wide spread may not reflect long dominance.

### Reasoning

1. **Name the standard account**: wide spread means a century of dominance.
2. **Name the complication**: most of the bells arrived secondhand, and late.
3. **Copy the strength of the claim.** "Does not dispute" and "may record" fix its size. The last option pairs the evidence with a hedged doubt about one inference. It is correct.

### The trap

- "Never sold bells outside its own town" turns a doubt into a **denial**; Halloran "does not dispute" wide sales. It is the most-picked wrong answer: a student who sees the usual account attacked assumes its opposite is being asserted.
- "Proves that all thirty" inflates twice: twenty-six becomes all, and "may" becomes "proves."
- "Did more than any foundry" is a ranking the text never makes.

### Hedges, counts and rival causes

- "Two of five," "most," "in eight of eleven" in the text become "some," "mostly," "not all" in the answer.
- "Proves," "never," "no effect," "always" and "only" need an equally absolute sentence in the text. Hard items rarely have one.
- Sometimes the complication is a **rival cause**: a control group or a closer look at the records shows something else produces part of the result, or decides where it appears. The answer says the usual cause "alone does not explain" it, never that the usual cause does nothing.`
    },
    {
      id: 'advci1-q2',
      type: 'quiz' as const,
      question: `Herbarium sheets collected before 1900 show the alpine gentian flowering in late June; sheets from the past two decades show it flowering in April. The obvious reading is that warming has advanced the flowering date by two months. Kimura notes a complication: nineteenth-century collectors, traveling by rail and mule, reached remote alpine sites weeks later in the season than today's collectors do, and a plant is pressed when a collector arrives, not when it first blooms. The archive may record a change in the flowers, a change in the collectors, or some mixture the sheets alone cannot apportion.

Which choice best states the main idea of the text?`,
      options: [
        'Kimura demonstrates that the gentian\'s flowering date has not changed since 1900, since collectors simply arrived later then.',
        'Kimura suggests that nineteenth-century collectors deliberately skipped early-flowering plants in favor of later blooms.',
        'The herbarium record, despite Kimura\'s concerns, proves that warming has advanced the gentian\'s flowering by two months.',
        'Kimura argues that the apparent shift may partly reflect when collectors arrived, not only when the plants bloomed.'
      ],
      correctAnswer: 3,
      explanation: `The passage's last sentence keeps three possibilities open ("a change in the flowers, a change in the collectors, or some mixture"), and only the collector-arrival choice preserves that hedge ("may partly reflect... not only"). The unchanged-since-1900 choice converts the hedge into the opposite absolute — Kimura shows the record is ambiguous, not that flowering is unchanged; that's the same overreach as the proves-warming choice, just pointed the other way. The proves-warming choice states "the obvious reading" that the complication was introduced to unsettle. The deliberately-skipped choice invents intent: the collectors' late arrivals came from rail and mule travel, a logistical fact, not a sampling preference.`
    },
    {
      id: 'advci1-q2b',
      type: 'quiz' as const,
      question: `Children who take music lessons score higher on tests of reading than children who do not, a pattern often cited as evidence that musical training sharpens the skills reading requires. Varga points out that families who pay for lessons also tend to own more books and to read aloud more often. When her team compared children with and without lessons from households matched on both measures, the reading advantage shrank by about two thirds. A smaller gap remained, and it was widest among children who had begun lessons before the age of seven.

Which choice best states the main idea of the text?`,
      options: [
        'Much of the reading advantage linked to music lessons may come from home life, though some persists.',
        'Music lessons have no effect on reading, since the advantage vanishes once households are matched.',
        'Music lessons improve reading most when begun before the age of seven, as Varga\'s team has proved.',
        'Families that own many books are more likely to pay for music lessons than families that own few.'
      ],
      correctAnswer: 0,
      explanation: `Matching households cut the advantage by about two thirds and left "a smaller gap," so the claim has two parts: mostly home environment, but not entirely. The no-effect option inflates "shrank" into "vanishes." The age-of-seven option promotes the last detail to the main point and adds "proved" to a text that proves nothing. The book-owning option restates a background fact Varga uses on the way.`
    },
    {
      id: 'advci1-measure',
      type: 'text' as const,
      content: `### Archetype 3: The measure was too narrow

The shape: a number improves where it is measured, and a wider measurement shows the gain was moved, borrowed or an artifact.

The main idea names **both** the measured result and what the wider view shows. Look for the sentence that says where or how the measuring was done.

### Worked example

> After a city put a protected bicycle lane on Mercer Street, counters there logged 45 percent more cyclists within a year, which the city cited as evidence of new riders. A university team then placed counters on the two parallel streets. Cycling there had fallen by nearly as many riders as Mercer Street had gained, and most Mercer Street cyclists surveyed said they had simply changed their route. Across all three streets, cycling rose by about 6 percent.

**Which choice best states the main idea of the text?**

- The protected lane had no effect on cycling once the riders on all three streets are counted.
- Most of Mercer Street's gain was cyclists rerouted from nearby streets, so the overall rise was small.
- Cities should build protected lanes on every street, since one lane raised cycling by 45 percent.
- Cyclists surveyed on Mercer Street said that they felt safer in the lane than on parallel streets.

### Reasoning

1. **What was measured first?** One street: up 45 percent.
2. **What did the wider measure show?** The neighbors lost almost what Mercer Street gained. The net rise was about 6 percent.
3. **Join them.** A large local gain, mostly moved from next door, and a small real one. The second option says that.

### The trap

- "No effect" is planted for the student who has understood the twist and overcorrects. Six percent is small, not zero. Check the last number in the text: it usually says how much of the gain was real.
- "Every street" quotes the headline number as if the second half of the text did not exist, and adds advice.
- "Felt safer" is invented. The survey asked about routes, not safety.

### Three variations

- **Shifted, not added.** Sales, riders, revenue or stored carbon move from an unmeasured place to the measured one.
- **The wrong signal.** A test or trained model succeeds by reading a cue beside the thing it was meant to read. With the cue removed it scores lower at home and better elsewhere.
- **The hidden measure.** A curve flattens while a second quantity keeps changing. The plateau is a change of kind, not an end.
- In each, the right answer reports the first measurement **and** the second.`
    },
    {
      id: 'advci1-q3',
      type: 'quiz' as const,
      question: `When the port began requiring docked ships to plug into shore electricity instead of running their diesel auxiliary engines, monitors on the wharf recorded the expected drop in exhaust particulates. Monitors two kilometers inland recorded almost none. Ships anchored offshore awaiting a berth — a queue that lengthened over the same period as traffic grew — burn the same fuel the rule addresses, and the sea breeze carries their exhaust across the same neighborhoods. The regulation, its evaluators concluded, cleaned the air where the compliance measurement was taken.

Which choice best states the main idea of the text?`,
      options: [
        'The shore-power rule cleaned the air at the dock, while the offshore queue left exposure inland largely unchanged.',
        'The shore-power rule had no measurable effect on exhaust particulates, either at the wharf or in the neighborhoods inland.',
        'Ships began anchoring offshore to evade the rule, and their exhaust then drifted over the nearby inland neighborhoods.',
        'The shore-power rule should be extended to waiting vessels, since the offshore queue burns the same diesel fuel.'
      ],
      correctAnswer: 0,
      explanation: `The improvement is real but local ("monitors on the wharf recorded the expected drop"), while the exposure that matters persists because the emitting activity sits outside the rule's reach — and the closing sentence's dry phrasing ("where the compliance measurement was taken") signals that the gap between measured success and experienced air is the point. The no-effect choice inflates the limit into a universal null that the wharf monitors refute. The evade-the-regulation choice invents evasion: the queue lengthened because "traffic grew," and ships at anchor are waiting for berths, not dodging the rule. The extend-the-requirement choice is the recommendation trap — the passage diagnoses a boundary problem without prescribing the fix.`
    },
    {
      id: 'advci1-q3b',
      type: 'quiz' as const,
      question: `A state reading test asks students to answer four-option questions about short passages, and schools have long treated its scores as a measure of comprehension. Okafor gave the questions to 600 students with the passages removed. Guessing alone would yield 25 percent; the students averaged 47 percent, apparently by using general knowledge and the wording of the options. On a rewritten set of questions that could not be answered that way, students who had the passages scored 63 percent, down from 74 percent on the original set.

Which choice best states the main idea of the text?`,
      options: [
        'Okafor\'s results show that the test measures nothing about reading and should no longer be given.',
        'Okafor\'s results show that students who guess do as well as students who read the passages.',
        'Okafor\'s results suggest that the rewritten questions were unfair to students who read slowly.',
        'Okafor\'s results suggest that the test\'s scores partly reflect skills other than comprehension.'
      ],
      correctAnswer: 3,
      explanation: `Students beat chance by 22 points without any passage, and scores fell when that route was closed, so part of the original score came from something beside comprehension. "Partly" matters: students with passages still scored far above 47 percent, which rules out both the measures-nothing option and the guessing-does-as-well option. The unfairness option invents a group and a complaint the text never mentions.`
    },
    {
      id: 'advci1-reframe',
      type: 'text' as const,
      content: `### Archetype 4: The wrong question

The shape: people ask which of two things is better, truer or more original. The text answers that the ranking is the mistake: each does something different, or the result depends on a condition.

Signals: "neither," "better understood as," "not which is right but," "depends." The right answer **refuses the ranking** or **names the condition**.

### Worked example

> Two restorations of the same silent film appeared in one year. Keller's uses the only print with the director's original editing, a worn copy full of scratches. Oyelaran's is built from cleaner export prints, which are sharp but were shortened by distributors. Critics call one version authentic and the other polished. The labels mislead: no surviving print has both the director's cut and an undamaged image, so each restorer chose which loss to accept.

**Which choice best states the main idea of the text?**

- Keller's restoration is the more authentic one, because it follows the director's original editing.
- Silent films cannot be restored, since both of these versions fall short of the original release.
- Each restoration keeps one feature of the original at the cost of another, as no source has both.
- Critics of restored films seldom see the surviving prints and so misjudge which is authentic.

### Reasoning and trap

- **Reasoning.** The text sets up a ranking (authentic versus polished), rejects it ("The labels mislead") and gives the reason: no print has both. The third option has the rejection and the reason.
- "Keller's is the more authentic" **takes a side** in a contest the text has cancelled. It tempts because "original editing" sounds like authenticity. Any option that crowns one of the two is wrong here.
- "Cannot be restored" inflates "cannot keep both." "Critics seldom see the prints" invents a reason for the labels.

### The conditional version

> Schools that moved to a four-day week reported steady scores in the first year. A follow-up found scores still steady where the fifth day offered supervised study and falling where it did not, mostly among the youngest pupils.

The main idea is the condition: **whether scores hold depends on what the fifth day offers, and for whom**.

Wrong answers drop the condition ("four-day weeks work"), add advice ("return to five days"), or blame a group ("younger pupils are less able").`
    },
    {
      id: 'advci1-q4',
      type: 'quiz' as const,
      question: `Two methods are used to date the same lake sediments. Counting annual layers gives exact years for the last three centuries but fails below the depth where the layers blur; radiocarbon dating works at any depth but is uncertain by fifty years or more. Geologists once argued over which method to trust. Sandoval's cores show the two disagreeing only where one of them is known to be weak. The useful question, she writes, is not which clock is right but which clock to read at which depth.

Which choice best states the main idea of the text?`,
      options: [
        'Sandoval holds that layer counting is the better method, because it gives exact years and radiocarbon cannot.',
        'Sandoval holds that each method is reliable under different conditions, so neither is simply the better one.',
        'Sandoval holds that lake sediments cannot be dated with confidence, because the two methods disagree.',
        'Sandoval holds that radiocarbon dating is uncertain by fifty years or more at every depth in the sediments.'
      ],
      correctAnswer: 1,
      explanation: `The last sentence cancels the contest: "not which clock is right but which clock to read at which depth." Each method has a range where it works, so neither outranks the other. The layer-counting option takes a side the text refuses to take. The cannot-be-dated option inflates disagreement in known weak spots into general failure, and the radiocarbon option is a true detail, not the point.`
    },
    {
      id: 'advci1-q4b',
      type: 'quiz' as const,
      question: `Towns that replaced traffic signals with roundabouts recorded fewer injury crashes in the first two years. Lindgren's ten-year review of the same junctions found the reduction intact at roundabouts with a single circulating lane and erased at those with two. At two-lane roundabouts, crashes involving drivers who lived nearby stayed low, while crashes involving visiting drivers rose, most of them during lane changes inside the circle.

Which choice best states the main idea of the text?`,
      options: [
        'Roundabouts reduce injury crashes at every junction, whatever the design and whoever is driving.',
        'Visiting drivers are less skilled than local drivers, particularly when handling two-lane roundabouts.',
        'Whether roundabouts keep crashes down depends on lane design and on drivers\' familiarity with them.',
        'Towns should rebuild two-lane roundabouts as signals, since the early drop in crashes did not last.'
      ],
      correctAnswer: 2,
      explanation: `The review finds the gain kept in one design and lost in another, and within the second design lost only among visiting drivers: two conditions, both in the correct option. The every-junction option keeps the first sentence and drops the review. The less-skilled option turns "visiting" into a judgment of ability, when the text points to unfamiliarity with a particular junction. The rebuild option adds advice the text never gives.`
    }
  ]
}
