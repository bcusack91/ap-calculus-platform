export const lessonData = {
  topicSlug: 'sat-reading-comprehension-advanced',
  sections: [
    {
      id: 'advrc1-intro',
      type: 'text' as const,
      content: `# Reading Comprehension: The 700-800 Patterns

**Part 1 of 3 — What Each Sentence Is Doing**

Hard items here test whether you tracked what each sentence does for the argument. Three forms appear: the function of a sentence, one text's response to another, and overall structure.

**Method for function items.** Before reading the options, answer two questions about the marked sentence. Whose view is it: the author's, or one the author reports? What does the next sentence do with it: build on it, overturn it, or narrow it?

### Pattern 1: The turn

> A 1911 survey marked the Orrin sandbar "impassable at all tides," and sailing guides have repeated the warning ever since. The repetition is not evidence. The surveyors visited once, in March, after winter storms had piled sand across the channel. Harbor logs from that decade record fishing boats crossing every summer. The guides preserve one month's observation as a permanent fact.

**Which choice best describes the function of the sentence "The repetition is not evidence" in the text as a whole?**

- It questions whether the 1911 surveyors ever visited the sandbar.
- It marks a shift from reporting the guides' warning to disputing its basis.
- It introduces the harbor logs that record boats crossing in summer.
- It faults the surveyors for visiting in a month of unusual weather.

### The turn: reasoning and trap

**Reasoning.** Sentence 1 reports what the guides say. The marked sentence adds no fact; it withdraws the author's support, and the rest is the case against the warning. Role: a turn from report to challenge, the second option.

**The trap.** "It faults the surveyors." The passage has a criticism and it has surveyors, and the option joins them. But the target is the guides; the surveyors reported March accurately. Name the target before you read the options.

### Pattern 2: The setup

> Anyone who has kneaded bread knows that dough left overnight rises higher. Bakers credit the yeast's extra hours. Yet when the yeast was cut so that total gas matched a two-hour rise, overnight loaves still rose higher: the long rest strengthens the gluten.

**Function of the first sentence:** it presents a familiar observation whose usual explanation the text then replaces. **The trap:** "it states a misconception that the text refutes." The fact survives; only its explanation is revised.`
    },
    {
      id: 'advrc1-q4',
      type: 'quiz' as const,
      question: `Visitors to the Halden salt works are told that the tall brick chimney was built to carry smoke away from the drying pans. The story is reasonable, and for decades the guides had no cause to doubt it. Then a restoration crew found that the chimney's flue was never connected to the pan house; it served a boiler added thirty years later, after the pans had gone cold. The chimney is the works' most photographed feature and has nothing to do with the salt.

Which choice best describes the function of the second sentence in the text as a whole?`,
      options: [
        `It establishes how plausible and unchallenged the account was before the discovery overturns it.`,
        `It gives the author's own opinion of the chimney, which the crew's discovery goes on to confirm.`,
        `It criticizes the guides for repeating a story about the chimney that they knew to be false.`,
        `It supplies evidence about the flue that explains why the chimney was built beside the pans.`
      ],
      correctAnswer: 0,
      explanation: `The sentence is a setup: it tells the reader the story was sensible and long undisputed, so the crew's finding in the next sentence ("Then...") has something to overturn. The author's-own-view option fails because the discovery contradicts the story instead of confirming it. The criticizes-the-guides option reverses the sentence, which says the guides "had no cause to doubt" the story.`
    },
    {
      id: 'advrc1-q5',
      type: 'quiz' as const,
      question: `The cartographer Ilse Brandt left the interior of her 1784 map of the Varn highlands blank, and later mapmakers, who filled the same region with rivers and ranges, have been praised at her expense. The praise is misplaced. Nearly all of the features they drew were copied from travelers' rumors, and surveys a century later found that most did not exist. Brandt's blank space recorded exactly what was known. Her successors' detail recorded what was hoped.

Which choice best describes the function of the sentence "The praise is misplaced" in the text as a whole?`,
      options: [
        `It concedes that Brandt's map was less useful to travelers than the maps that followed it.`,
        `It introduces the later surveys that found most of the drawn features did not exist.`,
        `It turns from reporting a judgment of the mapmakers to arguing that the judgment is wrong.`,
        `It criticizes Brandt for leaving blank a region that her successors managed to fill.`
      ],
      correctAnswer: 2,
      explanation: `Sentence 1 reports a judgment (the later mapmakers praised, Brandt slighted); the marked sentence rejects it, and the rest is the case for Brandt. The criticizes-Brandt option has the right kind of sentence aimed at the wrong target: the criticism falls on the praise, not on her. The concedes option invents a concession; nothing about usefulness to travelers is granted. The surveys arrive a sentence later and are evidence for the turn, not the turn itself.`
    },
    {
      id: 'advrc1-concede',
      type: 'text' as const,
      content: `### Pattern 3: The concession

The author grants an opponent one point so that the objection which follows lands on a narrower target. Markers: "may be," "is not in dispute," "is real," "to be sure." A concession is never the last word: the sentence after it says what remains wrong.

> The museum's annual report states that attendance rose 30 percent after admission became free. The turnstile count is accurate. What the count records, however, is entries, and a free museum invites nearby residents to drop in several times a month. Whether more people came, or the same people came more often, the turnstile cannot say.

**Which choice best describes the function of the sentence "The turnstile count is accurate" in the text as a whole?**

- It endorses the report's conclusion that free admission brought in more people.
- It accepts the report's figure so that the objection can concern what the figure measures.
- It explains how the museum's turnstiles record each entry into the building.
- It withdraws the doubt about the report that the first sentence raised.

### The concession: reasoning and trap

**Reasoning.** The author agrees with the report on one thing only: the number. The next sentence ("What the count records, however, is entries") moves the dispute from the count to its meaning. Role: grant the data, aim at the inference. That is the second option.

**The trap.** "It endorses the report's conclusion." A strong reader sees agreement and stops, but the agreement covers the figure, not what the report concludes from it. The mirror-image trap says the author "withdraws" a criticism.

### Pattern 4: The objection headed off

The author denies a reading the reader may adopt, then gives the right one.

> The architect placed the library's only windows above head height, so that readers see sky and nothing else. The design is not an oversight. A reader who cannot see the street, she wrote, has one less reason to leave the page.

**Function of the second sentence:** it rules out a likely misreading in order to introduce the design's purpose. **The trap:** "it concedes a flaw," which reverses a sentence that denies one.

### Telling Patterns 1, 3 and 4 apart

- **Turn:** rejects a view someone in the text holds. The author's case against it follows.
- **Concession:** accepts part of someone's view. An attack on the rest follows.
- **Headed-off objection:** rejects a view no one in the text has stated. The author's own reading follows.

Options often offer all three roles for one sentence. The next sentence decides among them.`
    },
    {
      id: 'advrc1-q1',
      type: 'quiz' as const,
      question: `The orchard survey's most-cited finding is that farms with hedgerows host twice the pollinator diversity of open farms. Less cited is the survey's own note on how farms entered the study: hedgerow farms volunteered, and volunteering farms scored high on every unrelated measure of habitat care that the surveyors recorded. The doubling may be real. What the survey's design cannot say is whose work it is: the hedgerows', or the kind of farmer who plants them.

Which choice best describes the function of the sentence "The doubling may be real" in the text as a whole?`,
      options: [
        `It retracts the finding described in the first sentence, conceding that the study's design never measured the doubling.`,
        `It argues that hedgerows have no real effect on pollinator diversity, whatever the survey's figures suggest.`,
        `It concedes the result, leaving the objection that follows to target the study's design rather than its data.`,
        `It summarizes the survey's note on how farms entered the study, restating that the hedgerow farms volunteered.`
      ],
      correctAnswer: 2,
      explanation: `By granting that the measured doubling may be genuine, the author confines the objection to attribution, and the next sentence attacks only "the survey's design." The retracts option mistakes a concession for a withdrawal: "may be real" keeps the finding alive. The no-real-effect option overstates, since the passage questions whether hedgerows caused the diversity, not whether they could.`
    },
    {
      id: 'advrc1-q3',
      type: 'quiz' as const,
      question: `Critics of the chess federation's new rating index observe that it weights recent games so heavily that a player's rating can fall after a victory, if the victory was narrow and the opponent weak. The objection is arithmetically correct. It also mistakes what the index is for. The index exists to forecast the next game, not to reward the last one, and a narrow win over a weak opponent is, for that purpose, genuinely bad news.

Which choice best describes the function of the sentence "The objection is arithmetically correct" in the text as a whole?`,
      options: [
        `It shows that the author accepts the critics' objection and thinks the index should be revised.`,
        `It grants the critics' calculation before shifting the dispute to the index's purpose, where the objection fails.`,
        `It concedes that the index fails at its purpose of forecasting games when a player's results are uneven.`,
        `It explains the formula by which the index weights recent games more heavily than games played long ago.`
      ],
      correctAnswer: 1,
      explanation: `The author gives the critics their arithmetic, and the next sentence ("It also mistakes what the index is for") moves the dispute to purpose, where the author defends the index. The should-be-revised option reads the concession as agreement with the critics' conclusion, which reverses the author's side. The fails-at-forecasting option concedes the wrong thing: forecasting is what the passage says the index does well.`
    },
    {
      id: 'advrc1-closing',
      type: 'text' as const,
      content: `### Pattern 5: The explanation that resolves a puzzle

> A town installed brighter streetlamps to reduce nighttime collisions, and the next year's collision count did not move. Residents called the money wasted. But nearly all of the town's night collisions happen on the unlit county road at its edge, and the new lamps went up only in the center. Light added where drivers could already see does nothing for the stretch where they cannot.

**Which choice best describes the function of the last sentence in the text as a whole?**

- It agrees with residents that the town should not have bought the lamps.
- It raises a further problem with the lamps that the text has not yet mentioned.
- It restates the residents' complaint in more forceful language.
- It accounts for the unchanged count by tying where the lamps are to where collisions occur.

### The explanation: reasoning and trap

**Reasoning.** Sentence 3 gives two facts: where the collisions are and where the lamps are. The last sentence adds no fact; it joins the two into a cause. Role: it explains the null result, the fourth option.

**The trap.** "It restates the residents' complaint." The sentence does sound negative about the lamps. But residents say the purchase failed; the author says the placement missed the problem. Explaining a failure is not siding with the critics.

### Pattern 6: The relabel

A blunt short sentence says what a work is really doing, against its usual description: "The recipes are a pretext." Function: **it signals that the feature everyone notices serves the work's actual subject.**

**The trap.** Options that read the sentence as admitting a defect ("concedes the recipes are unreliable") or as a complaint about the work's author. If the next sentence names the real subject, the short sentence was a signpost.

### Pattern 7: The measured conclusion

> Guides call the bridge at Sarn "the Roman bridge," and its arches are Roman in form. Mortar samples, however, date every arch to a rebuilding of the 1600s. The bridge may stand where a Roman one stood. What travelers cross is a seventeenth-century structure.

**Function of the last two sentences:** they state what the mortar evidence establishes while leaving open that a Roman bridge once stood on the site.

### The measured conclusion: traps

**Overstated:** they "show that no Roman bridge ever stood at Sarn." **Policy:** they "urge guides to stop using the name." The passage makes neither claim.

Final sentences at this level claim exactly as much as the evidence allows. When the passage says "may," the right answer keeps the "may."`
    },
    {
      id: 'advrc1-q6',
      type: 'quiz' as const,
      question: `Tomas Reyle's history of the Dornach clockmakers' guild is usually shelved with books on technology, and its long chapters on gear-cutting explain why. The gears are scaffolding. Reyle describes each technical advance in order to show which families were permitted to learn it, and the second half of the book follows three excluded apprentices through forty years of petitions. His subject is who was allowed to become skilled.

Which choice best describes the function of the sentence "The gears are scaffolding" in the text as a whole?`,
      options: [
        `It admits that Reyle's descriptions of gear-cutting contain a number of technical mistakes.`,
        `It indicates that the technical material is there to support the book's actual subject.`,
        `It explains why the book is usually shelved with other works on the history of technology.`,
        `It suggests that Reyle planned a second volume devoted to the three excluded apprentices.`
      ],
      correctAnswer: 1,
      explanation: `The next sentence says Reyle describes each advance "in order to show" who could learn it, and the last sentence names the real subject, so the short sentence marks the gears as a means. The admits-mistakes option reads a relabel as a confession of error; no error is mentioned. The shelving option describes the first sentence, which the marked sentence pushes against.`
    },
    {
      id: 'advrc1-q7',
      type: 'quiz' as const,
      question: `The diary of the weaver Anna Holt is the main source for the 1838 strike at Carrow Mill, and historians quote it as an eyewitness account. The diary's ink tells a more complicated story. The strike entries are written in an ink that the local stationer did not sell until 1851. Holt may have copied them from notes she made at the time. The text historians quote was set down at least thirteen years after the events.

Which choice best describes the function of the last two sentences in the text as a whole?`,
      options: [
        `They prove that Holt invented her account of the strike long after it had ended.`,
        `They advise historians to stop treating the diary as a source for the strike.`,
        `They repeat the historians' view of the diary in somewhat more careful terms.`,
        `They state what the ink shows while allowing that the account has an earlier basis.`
      ],
      correctAnswer: 3,
      explanation: `The last sentence draws the firm consequence (the quoted text dates from 1851 or later), and the sentence before it leaves open that Holt copied notes made in 1838. The invented option overstates: late writing is established, fabrication is not, and "may have copied" points the other way. The advise option adds a recommendation the text never makes, and the historians' view (a plain eyewitness account) is what these sentences complicate, not what they repeat.`
    },
    {
      id: 'advrc1-cross',
      type: 'text' as const,
      content: `### Pattern 8: Cross-text, the measure does not match the claim

At this level Text 2 almost never says Text 1's numbers are false. It accepts them and attacks the step from the numbers to the conclusion. The right option has two halves: what Text 2 grants and what it questions. Read Text 2's last sentence first; it usually states the limit outright.

> **Text 1.** After a city gave its buses dedicated lanes, on-time performance rose from 71 to 90 percent. Riders now have a service they can rely on.
>
> **Text 2.** When the lanes opened, the agency also added eight minutes to the average scheduled route. The buses meet the schedule more often. Whether a rider's trip is any shorter is not something the on-time figure reports.
>
> **Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 about riders?**

- By denying that on-time performance rose after the dedicated lanes opened.
- By arguing that dedicated lanes made the average bus trip slower than before.
- By noting that the figure tracks a loosened schedule and may not reflect riders' trips.
- By recommending that other cities reject dedicated lanes until trip times are known.

### The measure: reasoning and wrong shapes

**Reasoning.** Text 2 grants that "the buses meet the schedule more often" and limits what that shows: true as measured, but the measure is not the thing claimed. That is the third option.

- **Denial:** "on-time performance did not rise." Text 2 grants the rise.
- **Overcommitment:** "trips became slower." Text 2 says the figure cannot tell us, not which way the truth runs. Strong students pick this one.
- **Policy leap:** "reject dedicated lanes." Text 2 recommends nothing.

### Two variants of the same move

- **The average hides a split.** Text 1 cites a mean gain; Text 2 shows the gain sits in one subgroup. Response: the policy has value, but not the evenly spread effect the average suggests. The trap says it "has no effect."
- **Order is not date.** Text 1 uses evidence to fix a date or a maker; Text 2 shows it fixes only a sequence. Response: the evidence establishes less than Text 1 needs. The trap gives Text 2 a rival date.`
    },
    {
      id: 'advrc1-q2',
      type: 'quiz' as const,
      question: `Text 1
Cities that adopted congestion pricing saw traffic delays inside the charged zone fall by roughly twenty percent within a year. The result shows that drivers respond to prices, and it recommends the policy to any city with a crowded core.

Text 2
Delay is measured where the charge applies and when it applies. In the priced cities, delivery firms moved routes to four in the morning, and ride-hail trips thinned inside the zone while lengthening along the ring roads that border it. The zone's clock improved. What the rest of the day, and the rest of the city, absorbed is the number the twenty percent does not contain.

Based on the texts, how would the author of Text 2 most likely respond to the evidence cited in Text 1?`,
      options: [
        `By accepting that delays fell inside the zone while asking how much traffic was displaced rather than eliminated.`,
        `By denying that traffic delays actually fell inside the charged zone once deliveries and ride-hail trips are counted.`,
        `By arguing that congestion pricing should be repealed in the cities that adopted it because it burdens the ring roads.`,
        `By claiming that drivers do not respond to prices, since traffic simply moved to other hours and other roads.`
      ],
      correctAnswer: 0,
      explanation: `Text 2 grants the measured result ("The zone's clock improved") and objects to the measurement's boundary: the twenty percent leaves out the early-morning deliveries and the ring roads. The denying option contradicts that concession. The do-not-respond option defeats itself, since rerouted deliveries are drivers responding to prices, and the repeal option turns a point about measurement into a policy verdict Text 2 never gives.`
    },
    {
      id: 'advrc1-q8',
      type: 'quiz' as const,
      question: `Text 1
Maize pollen has been recovered from soil trapped behind the lowest stone terraces above Lake Meru, and maize reached the region about 900 years ago. Archaeologists have taken the pollen as a date for the terraces themselves, concluding that the valley's first maize farmers built them.

Text 2
Soil collects behind a terrace wall for as long as the wall stands. Maize pollen in that soil shows that someone grew maize nearby at some time after the wall went up. The pollen is genuine. It would look the same whether it fell in the first maize harvest or in one eight centuries later, and the wall could be older than either.

Based on the texts, how would the author of Text 2 most likely respond to the archaeologists' conclusion described in Text 1?`,
      options: [
        `By disputing that the pollen recovered from behind the terrace walls came from maize plants.`,
        `By arguing that the terraces were built several centuries before maize reached the region.`,
        `By objecting that the pollen shows maize followed the walls but not when the walls were built.`,
        `By agreeing that the pollen dates the terraces to the arrival of the first maize farmers.`
      ],
      correctAnswer: 2,
      explanation: `Text 2 accepts the pollen ("The pollen is genuine") and limits what it proves: maize grew after the wall existed, at a time the pollen cannot fix, so it gives the wall no date. The several-centuries-before option commits Text 2 to a rival date; "could be older" is a possibility, not a claim. The disputing option contradicts the concession, and the agreeing option hands Text 2 the conclusion it is undermining.`
    }
  ]
}
